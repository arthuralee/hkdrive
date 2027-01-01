// Run from the game directory: node tools/pack-survey-corridors.mjs [cache directory].
// Keep the range cache outside the game directory for repeat runs.
import {execFile} from 'node:child_process'
import {existsSync,mkdirSync,mkdtempSync,readFileSync as read,renameSync,rmSync,writeFileSync as write} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {promisify} from 'node:util'
import {gunzipSync} from 'node:zlib'
import {unzipSync,zipSync} from 'fflate'
import {Group} from 'three'
import {directory,files,hkGrid,local,parse,sheet,source} from '../survey-archive.js'
import {closestSurveyCorridor} from '../survey-corridors.js'
import {footprint,fit} from '../survey-fit.js'
import {buildingClearance} from '../building-clearance.js'
import {network} from '../net.js'
import {setTerrain} from '../elevation.js'
import {regionalMap} from '../regions.js'
import {prepareRuralBuildings} from '../visual-rural.js'
import {landmarks} from '../landmarks.js'
import {omitKowloon} from '../match-kowloon.js'
import {keepSouthBuilding} from '../match-south.js'
import {corridorBuildingExcluded} from '../buildings.js'
import {corridorFrontPlan} from '../corridor-fronts.js'
import {nathanFrontPlan} from '../nathan-fronts.js'

const run=promisify(execFile),readJSON=path=>JSON.parse(read(path))
const temporary=!process.argv[2]
const cache=process.argv[2]||mkdtempSync(join(tmpdir(),'hk-corridor-survey-'))
mkdirSync(cache,{recursive:true})
const rawBudget=720_000_000,packedBudget=10_000_000,modelBudget=180,bundleBudget=480_000
const prefix='street-area-'
const mtime=new Date(2020,0,1),stored={level:0,mtime}

async function fetchRange(key,range,maximum){
 const {stdout}=await run('curl',['-fsSL','--retry','1','--max-time','24','--max-filesize',String(maximum),
  '-r',range,'-w','%{http_code}',source(key)],{encoding:'buffer',maxBuffer:maximum+3})
 if(stdout.toString('ascii',stdout.length-3)!=='206')throw Error('Unusable range')
 const bytes=stdout.subarray(0,-3)
 if(bytes.length!==maximum)throw Error('Incomplete range')
 return bytes
}

async function readCatalog(key,previous){
 let bytes
 try{
  const path=join(cache,key+'.dir')
  if(existsSync(path))bytes=read(path)
  else{
   const tail=await fetchRange(key,'-100000',100000)
   const eocd=tail.length-22
   if(tail.readUInt32LE(eocd)!==0x06054b50)throw Error('Missing ZIP directory')
   const start=tail.readUInt32LE(eocd+16),size=tail.readUInt32LE(eocd+12)
   if(size>3_000_000||!size)throw Error('Unsupported ZIP directory')
   bytes=size<=eocd?tail.subarray(eocd-size,eocd):await fetchRange(key,start+'-'+(start+size-1),size)
   write(path,bytes)
  }
  const rows=directory(bytes)
  if(rows.length)return rows
 }catch(error){
  console.warn(key,error.message.split('\n')[0])
 }
 return (previous[key]||[]).map(([id,start,end])=>{
  const [x,z]=local(800000+Number(id.slice(1,6)),800000+Number(id.slice(6,11)))
  return {id,start,end,x,z}
 })
}

async function pool(items,count,process){
 const queue=items[Symbol.iterator]()
 await Promise.all(Array.from({length:count},async()=>{
  for(const item of queue)await process(item)
 }))
}

function selectUnderBudget(groups,budget,cost){
 const queues=[...groups.values()].map(items=>items.values())
 const result=[]
 let available=true
 while(available){
  available=false
  for(const queue of queues){
   let next=queue.next()
   while(!next.done&&cost(next.value)>budget)next=queue.next()
   if(next.done)continue
   available=true
   const item=next.value
   budget-=cost(item)
   result.push(item)
  }
 }
 return result
}

function groupBy(items,keyFor){
 const groups=new Map()
 for(const item of items){
  const key=keyFor(item)
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(item)
 }
 return groups
}

async function modelFiles(row){
 const {id,key,start,end}=row
 const path=join(cache,id+'.part')
 if(existsSync(path)){
  const bytes=read(path)
  if(bytes.length===end-start)return files(bytes,id)
 }
 const bytes=await fetchRange(key,start+'-'+(end-1),end-start)
 const raw=files(bytes,id)
 write(path+'.tmp',bytes);renameSync(path+'.tmp',path)
 return raw
}

async function compress(id,raw){
 const packed={}
 for(const [name,bytes] of raw){
  if(!/\.(jpg|png|jpeg)$/i.test(name)){packed[name]=bytes;continue}
  const path=join(cache,id+'-'+name)
  write(path,bytes)
  try{
   const {stdout}=await run('convert',['-limit','thread','1',path,'-resize','896x896>','-strip','-quality','81','webp:-'],
    {encoding:'buffer',maxBuffer:4_000_000})
   packed[name]=[stdout,stored]
  }finally{rmSync(path,{force:true})}
 }
 return zipSync(packed,{level:6,mtime})
}

async function main(){
 const grid=gunzipSync(read('terrain.bin'))
 setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
 const data=readJSON('data.json'),core={...data}
 // The two retail plans in build.mjs each adjust the core road network.
 const baked=readJSON('data.json')
 network(baked,false,false)
 network(baked,false,false)
 const runtime=JSON.parse(JSON.stringify(baked))
 await regionalMap(data,async name=>read('regional/'+name))
 prepareRuralBuildings(data)
 const net=network(data),clearance=buildingClearance(data.roads,net)
 const previous=JSON.parse(gunzipSync(read('pilot-data/index.bin')))
 const current=readJSON('pilot-data/corridors.json')
 // Keep the original survey archives intact. Regenerate only area bundles.
 const legacy=current.filter(row=>!row[6].startsWith(prefix))
 const existing=[...readJSON('pilot-data/nathan.json'),...readJSON('pilot-data/local.json'),...legacy]
 const districts=readJSON('pilot-data/selection.json'),selections=Object.values(districts)
 const excluded=new Set([...existing.map(r=>r[0]),...selections.flatMap(s=>s.replace)])
 const occupied=new Set([...existing.map(r=>r[1]),...selections.flatMap(s=>s.models)])
 const installed=new Set(Object.keys(districts)),omitted=omitKowloon(core)
 for(const b of landmarks(new Group(),core,installed))omitted.add(b)
 for(const b of landmarks(new Group(),core))omitted.add(b)
 const exclude=b=>omitted.has(b)||corridorBuildingExcluded(b)||(!b.regional&&!keepSouthBuilding(b))
 const seams=new Map(corridorFrontPlan(data,{exclude,records:[]}).fronts.map(({raw,top})=>[raw,top]))
 for(const fronts of [nathanFrontPlan(data),nathanFrontPlan(data,installed)]){
  for(const {raw,top,mural} of fronts){
   if(raw&&!mural)seams.set(raw,Math.max(top,seams.get(raw)??-Infinity))
  }
 }
 const bySheet=new Map()
 for(const [k,b] of data.buildings.entries()){
  if(excluded.has(k)||exclude(b))continue
  const a=footprint(b)
  if(!a)continue
  const corridor=closestSurveyCorridor(a.x,a.z,60)
  if(!corridor)continue
  const drift=Math.min(5,1.1+Math.sqrt(a.w*a.d)*.12)
  const keys=new Set([[0,0],[-drift,-drift],[-drift,drift],[drift,-drift],[drift,drift]]
   .map(([x,z])=>sheet(...hkGrid(a.x+x,a.z+z))).filter(Boolean))
  for(const key of keys){
   if(!bySheet.has(key))bySheet.set(key,[])
   bySheet.get(key).push({k,a,drift,corridor})
  }
 }
 const candidates=[]
 await pool(bySheet.keys(),12,async key=>{
  const rows=await readCatalog(key,previous)
  console.log(key,rows.length,'catalog entries')
  for(const row of rows){
   if(occupied.has(row.id))continue
   for(const candidate of bySheet.get(key)){
    const {a,drift}=candidate
    const delta=Math.hypot(row.x-a.x,row.z-a.z)
    if(delta>drift)continue
    candidates.push({...candidate,...row,key,delta})
   }
  }
 })
 const rank=item=>item.corridor.distance+item.delta*9
 const order=(a,b)=>rank(a)-rank(b)||a.k-b.k||a.id.localeCompare(b.id)||a.key.localeCompare(b.key)||a.start-b.start
 candidates.sort(order)
 const rowsByModel=groupBy(candidates,row=>row.id)
 const block=row=>row.corridor.id+'-'+Math.floor(row.corridor.station/600)
 const modelSize=row=>row.end-row.start
 const downloads=selectUnderBudget(groupBy([...rowsByModel.values()].map(rows=>rows[0]),block),rawBudget,modelSize)
 console.log(downloads.length,'ranges',downloads.reduce((sum,row)=>sum+modelSize(row),0),'bytes')
 const matches=[]
 let errors=0
 await pool(downloads,18,async row=>{
  try{
   const raw=await modelFiles(row),model=parse(raw,row.id)
   if(model.result.some(({v,uv,idx})=>!uv.every(Number.isFinite)||idx.some(i=>i*3>=v.length))){
    throw Error('Invalid model indices or texture coordinates')
   }
   for(const candidate of rowsByModel.get(row.id)){
    const {a}=candidate,mw=model.right-model.left,md=model.back-model.front
    const widthRatio=mw/a.w,depthRatio=md/a.d
    const overlap=Math.max(0,Math.min(model.right,a.r)-Math.max(model.left,a.l))*
      Math.max(0,Math.min(model.back,a.g)-Math.max(model.front,a.f))
    if(widthRatio<.8||widthRatio>1.2||depthRatio<.8||depthRatio>1.2||overlap/(mw*md+a.w*a.d-overlap)<.7)continue
    const checks=fit(model,a,net,clearance),seam=seams.get(a.b)
    if(!checks||seam!==undefined&&model.top+checks.offset<seam+1.1)continue
    const center=Math.hypot((model.left+model.right)*.5-a.x,(model.back+model.front)*.5-a.z)
    const score=Math.abs(Math.log(widthRatio))+Math.abs(Math.log(depthRatio))+.15*center
    matches.push({...candidate,key:row.key,start:row.start,end:row.end,score})
   }
  }catch(error){errors++;console.warn(row.id,error.message.split('\n')[0])}
 })
 console.log(matches.length,'fits',errors,'unavailable or unsupported models')
 const unique=[]
 const footprints=new Set(),models=new Set()
 for(const row of matches.sort((a,b)=>a.score-b.score||order(a,b))){
  if(footprints.has(row.k)||models.has(row.id))continue
  footprints.add(row.k);models.add(row.id);unique.push(row)
 }
 const compressed=[]
 await pool(unique,6,async row=>{
  try{compressed.push({...row,bytes:await compress(row.id,await modelFiles(row))})}
  catch(error){console.warn(row.id,error.message.split('\n')[0])}
 })
 compressed.sort(order)
 // Allow for each ZIP member header and its directory entry.
 const archiveSize=row=>row.bytes.length+150
 const eligible=compressed.filter(row=>archiveSize(row)+22<=bundleBudget)
 const selected=selectUnderBudget(groupBy(eligible,block),packedBudget,row=>archiveSize(row)+22).slice(0,modelBudget)
 if(selected.length<100){
  throw Error('Insufficient usable models. Existing bundles preserved.')
 }
 const nearby=(a,b)=>Math.hypot(a.a.x-b.a.x,a.a.z-b.a.z)
 const archiveSpan=440,manifest=[...legacy],bundles=new Map(),suffixes=new Map()
 const remaining=new Set(selected.toSorted((a,b)=>a.a.z-b.a.z||a.a.x-b.a.x||a.k-b.k))
 for(const anchor of remaining){
  remaining.delete(anchor)
  const items=[anchor]
  let size=22+archiveSize(anchor)
  const neighbors=[...remaining].filter(row=>nearby(row,anchor)<=archiveSpan)
   .sort((a,b)=>nearby(a,anchor)-nearby(b,anchor)||a.k-b.k)
  for(const row of neighbors){
   if(items.length===5)break
   const bytes=archiveSize(row)
   if(size+bytes>bundleBudget||items.some(item=>nearby(row,item)>archiveSpan))continue
   remaining.delete(row)
   items.push(row);size+=bytes
  }
  const area=Math.floor(anchor.a.x/archiveSpan)+'_'+Math.floor(anchor.a.z/archiveSpan)
  const suffix=suffixes.get(area)??0
  suffixes.set(area,suffix+1)
  bundles.set(prefix+area+'-'+suffix,items)
 }
 // Use the published road positions for a final check after grouping.
 await regionalMap(runtime,async name=>read('regional/'+name))
 prepareRuralBuildings(runtime)
 const runtimeNet=network(runtime),runtimeClearance=buildingClearance(runtime.roads,runtimeNet)
 for(const [bundle,items] of bundles){
  const kept=items.filter(row=>{
   const model=parse(new Map(Object.entries(unzipSync(row.bytes))),row.id)
   const valid=fit(model,footprint(runtime.buildings[row.k]),runtimeNet,runtimeClearance)
   if(!valid)console.warn(row.id,'Rejected against the published road geometry')
   return valid
  })
  if(kept.length)bundles.set(bundle,kept)
  else bundles.delete(bundle)
 }
 const packedModels=[...bundles.values()].flat()
 if(packedModels.length<100)throw Error('Insufficient published-map fits. Existing bundles preserved.')
 let packed=0
 for(const [bundle,items] of bundles){
  const bytes=zipSync(Object.fromEntries(items.map(row=>[row.id+'.bin',[row.bytes,stored]])),stored)
  const path='pilot-data/nathan/'+bundle+'.bin'
  if(!existsSync(path)||!read(path).equals(bytes)){
   write(path+'.tmp',bytes);renameSync(path+'.tmp',path)
  }
  packed+=bytes.length
  for(const {k,id,key,corridor,a} of items)manifest.push([k,id,key,corridor.name,Math.round(a.x*10)/10,Math.round(a.z*10)/10,bundle])
  console.log(bundle,items.length,bytes.length)
 }
 write('pilot-data/corridors.json.tmp',JSON.stringify(manifest))
 renameSync('pilot-data/corridors.json.tmp','pilot-data/corridors.json')
 for(const bundle of new Set(current.filter(row=>row[6].startsWith(prefix)).map(row=>row[6]))){
  if(!bundles.has(bundle))rmSync('pilot-data/nathan/'+bundle+'.bin')
 }
 console.log({models:packedModels.length,bundles:bundles.size,packed,regional:packedModels.filter(row=>row.a.b.regional).length})
}
try{await main()}finally{if(temporary)rmSync(cache,{recursive:true,force:true})}
