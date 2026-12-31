import {asset} from './asset-cache.js'
import * as T from 'three'
import {unzipSync} from 'fflate'
import {sheet,hkGrid,parse} from './survey-archive.js'
import {surveyMaterial} from './survey-material.js'
import {fit,footprint} from './survey-fit.js'
import localRows from './pilot-data/local.json' with {type:'json'}

// The local warm starts also work in deployments without cross-origin data.
// Only a desktop on a non-metered connection requests individual sheet ranges.
function reader(enabled){
 if(!enabled||typeof Worker==='undefined'||navigator.connection?.saveData||navigator.connection?.type==='cellular'||
   /(^|-)2g|3g/.test(navigator.connection?.effectiveType||''))return
 let worker
 try{worker=new Worker('survey-worker.js')}catch{return}
 let seq=0
 const pending=new Map()
 const stop=()=>{
  for(const {reject} of pending.values())reject(Error('Stream offline'))
  pending.clear();worker?.terminate();worker=null
 }
 worker.onerror=stop
 worker.onmessage=({data})=>{
  const task=pending.get(data.seq)
  if(!task)return
  pending.delete(data.seq)
  if(data.error)task.reject(Error(data.error))
  else task.resolve(data.rows||data.model)
 }
 return (key,entry,signal,refresh=false)=>new Promise((resolve,reject)=>{
  if(!worker||signal.aborted)return reject(Error('Offline'))
  const id=++seq
  pending.set(id,{resolve,reject})
  signal.addEventListener('abort',()=>{
   if(pending.delete(id)){worker?.postMessage({seq:id,cancel:true});reject(Error('Cancelled'))}
  },{once:true})
  worker.postMessage({seq:id,key,entry,refresh})
 })
}

async function mapFor(bytes,size){
 const blob=new Blob([bytes],{type:bytes[0]===82?'image/webp':bytes[0]===137?'image/png':'image/jpeg'})
 let image
 if(typeof createImageBitmap==='function'){
  image=await createImageBitmap(blob,{resizeWidth:size,resizeHeight:size,resizeQuality:'high'})
 }else{
  const url=URL.createObjectURL(blob)
  image=new Image()
  try{
   image.src=url;await image.decode()
   if(image.width>size||image.height>size){
    const c=document.createElement('canvas')
    c.width=c.height=size;c.getContext('2d').drawImage(image,0,0,size,size)
    image=c
   }
  }finally{URL.revokeObjectURL(url)}
 }
 const map=new T.Texture(image)
 map.addEventListener('dispose',()=>image.close?.())
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.flipY=false;map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4;map.needsUpdate=true
 return map
}
function release(group){
 group.removeFromParent()
 const materials=new Set()
 for(const child of group.children){child.geometry.dispose();materials.add(child.material)}
 for(const m of materials){m.map.dispose();m.dispose()}
}
async function assemble(id,m,offset,compact,signal){
 const group=new T.Group(),materials=new Map()
 group.name='Survey '+id
 group.position.y=offset
 const count=new Set(m.result.map(p=>p.image)).size
 const side=Math.floor((compact?448:896)/Math.sqrt(count))
 try{
  for(const {image,v,idx,uv} of m.result){
   if(signal.aborted)throw Error('Cancelled')
   if(!materials.has(image))materials.set(image,surveyMaterial(await mapFor(image,side)))
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.BufferAttribute(v,3))
   g.setAttribute('uv',new T.BufferAttribute(uv,2))
   g.setIndex(new T.BufferAttribute(idx,1))
   g.computeVertexNormals();g.computeBoundingSphere()
   const mesh=new T.Mesh(g,materials.get(image))
   mesh.name=id;mesh.userData.solid=true
   mesh.castShadow=mesh.receiveShadow=true;group.add(mesh)
  }
  return group
 }catch(e){release(group);throw e}
}

export function surveyStream({world,city,buildings,net,clearance,compact,live,changed,request=reader(live&&!compact)}){
 const warm=new Map(localRows.map(([k,id,key])=>[buildings[k],{id,key,local:true}]))
 const active=new Map(),failed=new Set(),pending=new Map(),cache=new Map(),loading=new Map()
 const limit=compact?3:13,radius=compact?125:190
 let x=Infinity,z=Infinity,plan=[],nextTime=0,lastRequest=0,prevX=Infinity,prevZ=Infinity,dirty=true
 let candidates=[],wanted=new Set(),attempts=0
 const stats={active:0,installed:0,evicted:0,rejected:0,failed:0}
 const distance=a=>Math.hypot(a.x-x,a.z-z)
 function remove(b,entry){
  release(entry.group)
  city.replaceBuilding(b,false);active.delete(b)
  stats.active=active.size;stats.evicted++;changed(entry.a)
 }
 function loadDirectory(key,refresh=false){
  if(loading.has(key)||loading.size>=2)return
  const c=new AbortController()
  loading.set(key,c)
  request(key,null,c.signal,refresh).catch(()=>[]).then(rows=>{
   rows.refreshed=refresh
   if(cache.size>=12)cache.delete(cache.keys().next().value)
   cache.set(key,rows)
  }).finally(()=>{loading.delete(key);dirty=true})
 }
 function choose(a){
  const direct=warm.get(a.b)
  if(direct&&!failed.has(direct.id))return direct
  if(!request)return
  const key=sheet(...hkGrid(a.x,a.z))
  if(!key)return
  if(!cache.has(key)){loadDirectory(key);return}
  let best,dist=Math.min(3.6,.7+Math.sqrt(a.w*a.d)*.079)
  for(const row of cache.get(key)){
   if(Math.abs(row.x-a.x)>dist||row.end-row.start>2750000||failed.has(row.id))continue
   const d=Math.hypot(row.x-a.x,row.z-a.z)
   if(d<dist){best=row;dist=d}
  }
  return best&&{...best,key}
 }
 async function load(a,entry,c,victim){
  const {b}=a,{signal}=c,{id,key}=entry
  try{
   let model
   if(entry.local&&!request){
    const r=await asset('pilot-data/local/'+id+'.bin',{signal})
    if(!r.ok)throw Error('Missing local model')
    model=parse(new Map(Object.entries(unzipSync(new Uint8Array(await r.arrayBuffer())))),id)
   }else model=await request(key,entry,signal)
   if(signal.aborted||!wanted.has(b))return
   const checks=fit(model,a,net,clearance)
   if(!checks){failed.add(id);stats.rejected++;return}
   const group=await assemble(id,model,checks.offset,compact,signal)
   // Never swap a collider while the driver's vehicle is touching it.
   if(signal.aborted||!wanted.has(b)||distance(a)>radius+25||tooClose(a)||
      (victim&&tooClose(victim.a))||!city.replaceBuilding(b,true)){
    release(group)
    if(!signal.aborted&&wanted.has(b))failed.add(id)
    return
   }
   if(victim&&active.has(victim.a.b))remove(victim.a.b,victim)
   world.add(group);active.set(b,{a,group,id});stats.active=active.size;stats.installed++;changed(a)
  }catch(e){
   if(!signal.aborted){
    failed.add(id);stats.failed++
    if(!entry.local&&/Malformed building|Missing building/.test(e.message)&&!cache.get(key)?.refreshed){
     const rows=cache.get(key)
     if(rows)rows.refreshed=true
     loadDirectory(key,true)
    }
   }
  }finally{pending.delete(b);dirty=true}
 }
 function tooClose(a){return Math.hypot(Math.max(a.l-x,0,x-a.r),Math.max(a.f-z,0,z-a.g))<6}
 function update(X,Z,force=false){
  if(failed.size>768)failed.delete(failed.values().next().value)
  x=X;z=Z
  const now=performance.now()
  if(Math.hypot(prevX-x,prevZ-z)>13||force){
   attempts=0;prevX=x;prevZ=z;dirty=true
   candidates=city.nearbyBuildings(x,z,radius+80).map(footprint).filter(a=>a&&distance(a)<radius)
   for(const a of candidates)a.score=distance(a)-(warm.has(a.b)?110:0)-Math.min(20,a.b.h*.25)
   candidates.sort((a,b)=>a.score-b.score)
   for(const [b,entry] of active)if(distance(entry.a)>radius+65)remove(b,entry)
   for(const [b,c] of pending)if(!candidates.some(a=>a.b===b))c.abort()
  }
  if(!dirty||pending.size||!force&&now<nextTime)return
  nextTime=now+160;dirty=false
  plan=[];wanted=new Set(active.keys())
  for(const a of candidates){
   if(active.has(a.b)||tooClose(a))continue
   const entry=choose(a)
   if(entry&&![...active.values()].some(rec=>rec.id===entry.id)&&!plan.some(p=>p.entry.id===entry.id)){
    plan.push({a,entry});wanted.add(a.b)
    if(plan.length>=limit)break
   }
  }
  if(!plan.length)return
  const {a,entry}=plan[0]
  let worst
  if(active.size>=limit){
   for(const rec of active.values())if(!tooClose(rec.a)&&(!worst||distance(rec.a)>distance(worst.a)))worst=rec
   if(!worst||distance(worst.a)<distance(a)+42)return
  }
  if(!entry.local){
   if(attempts>=18||now-lastRequest<1800){dirty=attempts<18;return}
   lastRequest=now;attempts++
  }
  const c=new AbortController()
  pending.set(a.b,c)
  c.done=load(a,entry,c,worst)
 }
 async function settled(X,Z){
  // Drain local warm starts only. Live network results never gate gameplay.
  update(X,Z,true)
  for(let i=0;i<limit*2&&pending.size;i++){
   await Promise.all([...pending.values()].map(c=>c.done))
   update(X,Z,true)
  }
 }
 return {update,stats,settled}
}
