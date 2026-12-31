import * as T from 'three'
import {sheet,hkGrid} from './survey-archive.js'
import {surveyMaterial} from './survey-material.js'
import {fit,footprint} from './survey-fit.js'
import {localModel} from './survey-local.js'
import localRows from './pilot-data/local.json' with {type:'json'}
import nathanRows from './pilot-data/nathan.json' with {type:'json'}
import corridorRows from './pilot-data/corridors.json' with {type:'json'}
import {closestSurveyCorridor} from './survey-corridors.js'

function reader(){
 if(typeof Worker==='undefined')return
 let worker
 try{worker=new Worker('survey-worker.js')}catch{return}
 let seq=0
 const pending=new Map()
 worker.onerror=()=>{
  for(const {reject,cleanup} of pending.values()){cleanup();reject(Error('Stream offline'))}
  pending.clear();worker.terminate();worker=null
 }
 worker.onmessage=({data})=>{
  const task=pending.get(data.seq)
  if(!task)return
  task.cleanup();pending.delete(data.seq)
  if(data.error)task.reject(Error(data.error))
  else task.resolve(data.rows||data.model)
 }
 return (key,entry,signal,refresh=false)=>new Promise((resolve,reject)=>{
  if(!worker||signal.aborted)return reject(Error('Stream offline'))
  const id=++seq
  const cancel=()=>{
   if(pending.delete(id)){worker?.postMessage({seq:id,cancel:true});reject(Error('Cancelled'))}
  }
  pending.set(id,{resolve,reject,cleanup:()=>signal.removeEventListener('abort',cancel)})
  signal.addEventListener('abort',cancel,{once:true})
  worker.postMessage({seq:id,key,entry,refresh})
 })
}

function canFetchLive(){
 const connection=globalThis.navigator?.connection
 return !connection?.saveData&&connection?.type!=='cellular'&&
 !/(^|-)2g|3g/.test(connection?.effectiveType||'')
}

async function mapFor(bytes,size,anisotropy){
 const blob=new Blob([bytes],{type:bytes[0]===82?'image/webp':bytes[0]===137?'image/png':'image/jpeg'})
 let image
 if(typeof createImageBitmap==='function'){
  image=await createImageBitmap(blob)
  const scale=size/Math.max(image.width,image.height)
  if(scale<1){
   const original=image
   try{
    image=await createImageBitmap(original,{resizeWidth:Math.max(1,Math.round(original.width*scale)),
     resizeHeight:Math.max(1,Math.round(original.height*scale)),resizeQuality:'high'})
   }finally{original.close()}
  }
 }else{
  const url=URL.createObjectURL(blob)
  image=new Image()
  try{
   image.src=url;await image.decode()
   const scale=size/Math.max(image.width,image.height)
   if(scale<1){
    const c=document.createElement('canvas')
    c.width=Math.max(1,Math.round(image.width*scale))
    c.height=Math.max(1,Math.round(image.height*scale))
    c.getContext('2d').drawImage(image,0,0,c.width,c.height)
    image=c
   }
  }finally{URL.revokeObjectURL(url)}
 }
 const map=new T.Texture(image)
 map.addEventListener('dispose',()=>image.close?.())
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.flipY=false;map.colorSpace=T.SRGBColorSpace
 map.anisotropy=anisotropy;map.needsUpdate=true
 return map
}

function release(record){
 record.group.removeFromParent()
 record.disposed=true
 for(const child of record.group.children)child.geometry.dispose()
 for(const {material,base,detail} of record.materials.values()){
  detail?.dispose();base.dispose();material.dispose()
 }
}

// Keep the photographed upper survey above a modelled shopfront. Split
// each crossing triangle at the shared seam and preserve its texture mapping.
function above({v,idx,uv,image},cutoff){
 if(cutoff===undefined)return {v,idx,uv,image}
 const count=v.length/3,newV=[],newUV=[],indices=[],intersections=new Map()
 const intersect=(a,b)=>{
  const key=Math.min(a,b)*count+Math.max(a,b)
  if(intersections.has(key))return intersections.get(key)
  const ai=a*3,bi=b*3,t=(cutoff-v[ai+1])/(v[bi+1]-v[ai+1])
  const i=count+newV.length/3
  intersections.set(key,i)
  newV.push(v[ai]+(v[bi]-v[ai])*t,cutoff,v[ai+2]+(v[bi+2]-v[ai+2])*t)
  newUV.push(uv[2*a]+(uv[2*b]-uv[2*a])*t,uv[2*a+1]+(uv[2*b+1]-uv[2*a+1])*t)
  return i
 }
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],c=idx[i+2]
  const pa=v[a*3+1]>=cutoff,pb=v[b*3+1]>=cutoff,pc=v[c*3+1]>=cutoff
  if(pa&&pb&&pc){indices.push(a,b,c);continue}
  if(!pa&&!pb&&!pc)continue
  const corners=[a,b,c],keep=[pa,pb,pc],poly=[]
  for(let p=0;p<3;p++){
   const q=(p+1)%3
   if(keep[p])poly.push(corners[p])
   if(keep[p]!==keep[q])poly.push(intersect(corners[p],corners[q]))
  }
  indices.push(poly[0],poly[1],poly[2])
  if(poly.length===4)indices.push(poly[0],poly[2],poly[3])
 }
 if(!indices.length)return
 const coords=new Float32Array(v.length+newV.length),texcoords=new Float32Array(uv.length+newUV.length)
 coords.set(v);coords.set(newV,v.length)
 texcoords.set(uv);texcoords.set(newUV,uv.length)
 return {v:coords,uv:texcoords,idx:coords.length/3<=65536?Uint16Array.from(indices):Uint32Array.from(indices),image}
}

async function assemble(id,m,offset,compact,signal,cutoff){
 const group=new T.Group(),materials=new Map(),record={group,materials,id}
 group.name='Survey '+id
 group.position.y=offset
 const parts=cutoff===undefined?m.result:m.result.map(part=>above(part,cutoff-offset)).filter(Boolean)
 if(!parts.length)throw Error('Survey is below the shopfront')
 const count=new Set(parts.map(p=>p.image)).size
 const baseSize=Math.floor((compact?320:512)/Math.sqrt(count))
 const detailSize=Math.floor((compact?640:1152)/Math.sqrt(count))
 try{
  for(const {image,v,idx,uv} of parts){
   if(signal.aborted)throw Error('Cancelled')
   if(!materials.has(image)){
    const base=await mapFor(image,baseSize,compact?2:4)
    materials.set(image,{base,material:surveyMaterial(base)})
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.BufferAttribute(v,3))
   g.setAttribute('uv',new T.BufferAttribute(uv,2))
   g.setIndex(new T.BufferAttribute(idx,1))
   g.computeVertexNormals();g.computeBoundingSphere()
   const mesh=new T.Mesh(g,materials.get(image).material)
   mesh.name=id;mesh.userData.solid=true
   mesh.castShadow=mesh.receiveShadow=true;group.add(mesh)
  }
  record.baseSize=baseSize;record.detailSize=detailSize
  return record
 }catch(e){release(record);throw e}
}

// Nathan Road curves west across the Mong Kok blocks in these local metres.
function alongNathan(x,z){return z>=-1425&&z<=-650&&Math.abs(x+20-.185*(z+780))<=130}

export function surveyStream({world,city,buildings,net,clearance,compact,live,nathanOnly=false,changed,request=reader()}){
 const warm=new Map([...localRows,...nathanRows].map(([k,id,key,,,,bundle])=>[buildings[k],{id,key,local:true,bundle}]))
 for(const [k,id,key,,,,bundle] of corridorRows)warm.set(buildings[k],{id,key,local:true,bundle,corridor:true})
 const active=new Map(),failed=new Set(),pending=new Map(),cache=new Map(),loading=new Map(),delayed=new Map()
 const liveRequest=live&&!compact&&canFetchLive()&&request
 let x=Infinity,z=Infinity,heading,fx=0,fz=0,candidates=[],radius=0,limit=0,dirty=true,expandedStreet=false
 let prevX=Infinity,prevZ=Infinity,prevHeading,lastRequest=-Infinity,nextTime=0,retryAt=Infinity,attempts=0,detailTask
 const stats={active:0,installed:0,evicted:0,rejected:0,failed:0,local:0,live:0,nathan:0,corridor:0,hybrid:0}
 const distance=a=>Math.hypot(Math.max(a.l-x,0,x-a.r),Math.max(a.f-z,0,z-a.g))
 const score=(a,entry)=>distance(a)+44*(1-(fx*(a.x-x)+fz*(a.z-z))/Math.max(1,Math.hypot(a.x-x,a.z-z)))-
   Math.min(18,a.b.h*.23)-(entry?.bundle?22:0)
 const tooClose=a=>distance(a)<6
 const failureKey=(a,entry)=>a.x+','+a.z+':'+entry.id+':'+(entry.start??'local')
 function remove(b,entry){
  release(entry);city.replaceBuilding(b,false);active.delete(b)
  stats.active=active.size;stats.evicted++;changed(entry.a,null)
 }
 function loadDirectory(key,refresh=false){
  if(!liveRequest||loading.has(key)||loading.size>=2)return
  const c=new AbortController()
  loading.set(key,c)
  liveRequest(key,null,c.signal,refresh).catch(()=>[]).then(rows=>{
   if(cache.size>=12&&!cache.has(key))cache.delete(cache.keys().next().value)
   const cells=new Map()
   for(const row of rows){
    const cell=Math.floor(row.x/12)+','+Math.floor(row.z/12)
    if(!cells.has(cell))cells.set(cell,[])
    cells.get(cell).push(row)
   }
   cache.set(key,{cells,refreshed:refresh})
  }).finally(()=>{loading.delete(key);dirty=true})
 }
 function choose(a,now,localOnly){
  const direct=warm.get(a.b)
  const allowed=entry=>!failed.has(failureKey(a,entry))&&(delayed.get(failureKey(a,entry))??0)<=now
  if(direct&&allowed(direct))return direct
  if(localOnly||!liveRequest||expandedStreet&&(nathanOnly||distance(a)>190)||city.surveyCutoff?.(a.b)!==undefined)return
  const drift=Math.min(4.5,.9+Math.sqrt(a.w*a.d)*.095)
  const primary=sheet(...hkGrid(a.x,a.z))
  const keys=new Set([primary])
  if(alongNathan(a.x,a.z))for(const [dx,dz] of [[drift,0],[-drift,0],[0,drift],[0,-drift]])keys.add(sheet(...hkGrid(a.x+dx,a.z+dz)))
  let best,dist=drift
  for(const key of keys){
   if(!key)continue
   const directory=cache.get(key)
   if(!directory){loadDirectory(key);continue}
   for(let i=Math.floor((a.x-drift)/12);i<=Math.floor((a.x+drift)/12);i++){
    for(let j=Math.floor((a.z-drift)/12);j<=Math.floor((a.z+drift)/12);j++){
     for(const row of directory.cells.get(i+','+j)||[]){
      if(Math.abs(row.x-a.x)>dist||row.end-row.start>3000000)continue
      const d=Math.hypot(row.x-a.x,row.z-a.z)
      if(d<dist&&allowed(row)){best={...row,key};dist=d}
     }
    }
   }
  }
  return best
 }
 function victimFor(a,entry){
  let worst
  if(active.size<limit)return null
  for(const rec of active.values())if(!tooClose(rec.a)&&(!worst||score(rec.a,rec)>score(worst.a,worst)))worst=rec
  return worst&&score(worst.a,worst)>=score(a,entry)+14?worst:undefined
 }
 async function readModel(key,entry,signal){
  if(!entry.local)return liveRequest(key,entry,signal)
  if(request){
   try{return await request(key,entry,signal)}catch(error){
    if(signal.aborted||error.message!=='Stream offline')throw error
   }
  }
  return localModel(entry,signal)
 }
 async function load(a,entry,job){
  const {b}=a,{signal}=job.controller,{id,key}=entry,retryKey=failureKey(a,entry)
  try{
   const model=await readModel(key,entry,signal)
   if(signal.aborted||distance(a)>radius+12)return
   const checks=fit(model,a,net,clearance)
   if(!checks){failed.add(retryKey);stats.rejected++;return}
   const cutoff=entry.bundle?city.surveyCutoff?.(b):undefined
   if(cutoff!==undefined&&model.top+checks.offset<cutoff+.8){
    failed.add(retryKey);stats.rejected++;return
   }
   const record=await assemble(id,model,checks.offset,compact,signal,cutoff)
   const victim=victimFor(a,entry)
   // The terrain tile and any collider touching the vehicle can change while the worker runs.
   if(signal.aborted||distance(a)>radius+12||tooClose(a)||victim===undefined){
    release(record);return
   }
   if(!city.replaceBuilding(b,true,cutoff)){
    release(record);delayed.set(retryKey,performance.now()+1100);return
   }
   if(victim)remove(victim.a.b,victim)
   record.a=a;record.bundle=entry.bundle;record.corridor=entry.corridor
   world.add(record.group);active.set(b,record)
   stats.active=active.size;stats.installed++
   if(entry.local){
    stats.local++
    if(entry.corridor)stats.corridor++
    else if(entry.bundle)stats.nathan++
   }else stats.live++
   if(cutoff!==undefined)stats.hybrid++
   changed(a,record.group)
  }catch(error){
   if(signal.aborted)return
   const stale=/Malformed building|Missing building|Unknown model|Unsupported|Missing texture/.test(error.message)
   if(entry.local||stale)failed.add(retryKey)
   else delayed.set(retryKey,performance.now()+15000)
   stats.failed++
   if(!entry.local&&stale&&!cache.get(key)?.refreshed){
    const directory=cache.get(key)
    if(directory)directory.refreshed=true
    loadDirectory(key,true)
   }
  }finally{pending.delete(b);dirty=true}
 }
 async function upgrade(record){
  const decoded=[]
  try{
   for(const [image,layer] of record.materials){
    if(Math.max(layer.base.image.width,layer.base.image.height)<record.baseSize)continue
    decoded.push([layer,await mapFor(image,record.detailSize,compact?4:8)])
    if(record.disposed||!record.wantDetail)return
   }
   for(const [layer,map] of decoded){layer.material.map=layer.detail=map}
   record.detail=true
  }catch{record.detailFailed=true}
  finally{if(!record.detail)for(const [,map] of decoded)map.dispose()}
 }
 function textureDetail(updateOnly=false){
  const near=[...active.values()].sort((a,b)=>score(a.a,a)-score(b.a,b))
  const close=new Set(near.filter(r=>distance(r.a)<(compact?62:105)+(r.detail?12:0)).slice(0,compact?3:8))
  for(const rec of near){
   rec.wantDetail=close.has(rec)
   if(rec.wantDetail||!rec.detail)continue
   rec.detail=false
   for(const layer of rec.materials.values()){
    layer.material.map=layer.base;layer.detail?.dispose();layer.detail=null
   }
  }
  if(updateOnly||detailTask)return detailTask
  const record=near.find(r=>r.wantDetail&&!r.detail&&!r.detailFailed)
  if(record)detailTask=upgrade(record).finally(()=>{detailTask=null})
  return detailTask
 }
 function schedule(now,localOnly){
  let localJobs=0,liveJobs=0
  const used=new Set([...active.values()].map(rec=>rec.id))
  for(const job of pending.values()){
   used.add(job.entry.id)
   if(job.entry.local)localJobs++;else liveJobs++
  }
  let canLocal=localJobs<(compact?1:2)
  let canLive=!localOnly&&!(expandedStreet&&nathanOnly)&&!liveJobs&&liveRequest&&attempts<18&&now-lastRequest>=900
  for(const a of candidates){
   if(!canLocal&&!canLive)break
   if(active.has(a.b)||pending.has(a.b)||tooClose(a))continue
   const ready=city.surveyBuilding?.(a.b)
   if(ready===null&&(warm.has(a.b)||canLive))retryAt=Math.min(retryAt,now+500)
   if(ready===false||ready===null)continue
   const entry=choose(a,now,!canLive)
   if(!entry||used.has(entry.id)||entry.local&&!canLocal||victimFor(a,entry)===undefined)continue
   const job={entry,controller:new AbortController()}
   pending.set(a.b,job);used.add(entry.id)
   if(entry.local){
    localJobs++;canLocal=localJobs<(compact?1:2)
   }else{
    canLive=false;lastRequest=now;attempts++
   }
   job.done=load(a,entry,job)
  }
 }
 function update(X,Z,force=false,bearing=heading,localOnly=false){
  x=X;z=Z;heading=bearing
  const now=performance.now()
  const moved=Math.hypot(prevX-x,prevZ-z)>11
  const turned=bearing!==undefined&&(prevHeading===undefined||Math.cos(bearing-prevHeading)<.92)
  if(moved||turned||force){
   if(moved||force)attempts=0
   prevX=x;prevZ=z;prevHeading=bearing
   fx=bearing===undefined?0:Math.sin(bearing);fz=bearing===undefined?0:-Math.cos(bearing)
   const nathan=alongNathan(x,z)
   const corridor=closestSurveyCorridor(x,z,75)
   expandedStreet=Boolean(corridor)&&!nathan
   const street=nathan||expandedStreet
   radius=street?(compact?165:240):nathanOnly?0:(compact?125:190)
   limit=street?(compact?11:26):nathanOnly?0:(compact?3:13)
   const eligible=a=>{
    const entry=warm.get(a.b)
    if(entry?.corridor)return Boolean(corridor||nathan)
    if(expandedStreet)return Boolean(entry)||!nathanOnly&&distance(a)<(compact?125:190)
    return !nathanOnly||nathan&&alongNathan(a.x,a.z)
   }
   candidates=radius?city.nearbyBuildings(x,z,radius+65).map(footprint).filter(a=>
    a&&distance(a)<radius&&eligible(a)):[]
   candidates.sort((a,b)=>score(a,warm.get(a.b))-score(b,warm.get(b.b)))
   for(const [b,entry] of active)if((!eligible(entry.a)&&!tooClose(entry.a))||
      distance(entry.a)>radius+(entry.corridor?30:58))remove(b,entry)
   if(active.size>limit){
    const sorted=[...active.values()].sort((a,b)=>score(b.a,b)-score(a.a,a))
    for(const entry of sorted)if(active.size>limit&&!tooClose(entry.a))remove(entry.a.b,entry)
   }
   const nearby=new Set(candidates.map(a=>a.b))
   for(const [b,job] of pending)if(!nearby.has(b))job.controller.abort()
   dirty=true
  }
  if(!force&&now<nextTime)return
  nextTime=now+125
  textureDetail(localOnly)
  for(const [key,time] of delayed)if(time<=now){delayed.delete(key);dirty=true}
  if(failed.size>768)failed.delete(failed.values().next().value)
  if(dirty||now>=retryAt||!(expandedStreet&&nathanOnly)&&liveRequest&&attempts<18&&now-lastRequest>=900){
   if(now>=retryAt)retryAt=Infinity
   dirty=false;schedule(now,localOnly)
  }
 }
 async function settled(X,Z,bearing=heading){
  // Drain local survey geometry without waiting for a remote sheet.
  update(X,Z,true,bearing,true)
  for(let i=0;i<limit*2;i++){
   const jobs=[...pending.values()].filter(job=>job.entry.local)
   if(!jobs.length)break
   await Promise.all(jobs.map(job=>job.done))
   update(X,Z,true,bearing,true)
  }
  for(let task=textureDetail();task;task=textureDetail())await task
 }
 return {update,stats,settled}
}
