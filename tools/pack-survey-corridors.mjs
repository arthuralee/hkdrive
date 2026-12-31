// Run from the game directory: node tools/pack-survey-corridors.mjs [cache directory].
// Keep the range cache outside the game directory for repeat runs.
import {execFile} from 'node:child_process'
import {existsSync,mkdirSync,mkdtempSync,readFileSync as read,renameSync,rmSync,writeFileSync as write} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {promisify} from 'node:util'
import {gunzipSync} from 'node:zlib'
import {zipSync} from 'fflate'
import {directory,files,hkGrid,local,parse,sheet,source} from '../survey-archive.js'
import {closestSurveyCorridor} from '../survey-corridors.js'
import {footprint,fit} from '../survey-fit.js'
import {buildingClearance} from '../building-clearance.js'
import {network} from '../net.js'
import {setTerrain} from '../elevation.js'

const run=promisify(execFile),readJSON=path=>JSON.parse(read(path))
const temporary=!process.argv[2]
const cache=process.argv[2]||mkdtempSync(join(tmpdir(),'hk-corridor-survey-'))
mkdirSync(cache,{recursive:true})
const rawBudget=120_000_000,packedBudget=5_000_000
const mtime=new Date(2020,0,1),stored={level:0,mtime}

async function fetchRange(key,range,maximum){
 const {stdout}=await run('curl',['-fsSL','--retry','1','--max-time','16','--max-filesize',String(maximum),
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
   const {stdout}=await run('convert',[path,'-resize','896x896>','-strip','-quality','81','webp:-'],{encoding:'buffer',maxBuffer:4_000_000})
   packed[name]=[stdout,stored]
  }finally{rmSync(path,{force:true})}
 }
 return zipSync(packed,{level:6,mtime})
}

async function main(){
 const grid=gunzipSync(read('terrain.bin'))
 setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
 const data=readJSON('data.json'),net=network(data),clearance=buildingClearance(data.roads,net)
 const previous=JSON.parse(gunzipSync(read('pilot-data/index.bin')))
 const existing=[...readJSON('pilot-data/nathan.json'),...readJSON('pilot-data/local.json')]
 const selections=Object.values(readJSON('pilot-data/selection.json'))
 const excluded=new Set([...existing.map(r=>r[0]),...selections.flatMap(s=>s.replace)])
 const occupied=new Set([...existing.map(r=>r[1]),...selections.flatMap(s=>s.models)])
 const bySheet=new Map()
 for(const [k,b] of data.buildings.entries()){
  if(excluded.has(k))continue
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
 await pool(bySheet.keys(),8,async key=>{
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
 candidates.sort((a,b)=>rank(a)-rank(b)||a.k-b.k||a.id.localeCompare(b.id))
 const rowsByModel=groupBy(candidates,row=>row.id)
 const block=row=>row.corridor.id+'-'+Math.floor(row.corridor.station/250)
 const modelSize=row=>row.end-row.start
 const downloads=selectUnderBudget(groupBy([...rowsByModel.values()].map(rows=>rows[0]),block),rawBudget,modelSize)
 console.log(downloads.length,'ranges',downloads.reduce((sum,row)=>sum+modelSize(row),0),'bytes')
 const matches=[]
 let errors=0
 await pool(downloads,12,async row=>{
  try{
   const raw=await modelFiles(row),model=parse(raw,row.id)
   for(const candidate of rowsByModel.get(row.id)){
    const {a}=candidate,mw=model.right-model.left,md=model.back-model.front
    const widthRatio=mw/a.w,depthRatio=md/a.d
    const overlap=(Math.min(model.right,a.r)-Math.max(model.left,a.l))*(Math.min(model.back,a.g)-Math.max(model.front,a.f))
    if(widthRatio<.8||widthRatio>1.2||depthRatio<.8||depthRatio>1.2||overlap/(mw*md+a.w*a.d-overlap)<.7)continue
    if(!fit(model,a,net,clearance))continue
    const center=Math.hypot((model.left+model.right)*.5-a.x,(model.back+model.front)*.5-a.z)
    const score=Math.abs(Math.log(widthRatio))+Math.abs(Math.log(depthRatio))+.15*center
    matches.push({...candidate,score,raw})
   }
  }catch(error){errors++;console.warn(row.id,error.message.split('\n')[0])}
 })
 console.log(matches.length,'fits',errors,'unavailable or unsupported models')
 const unique=[]
 const footprints=new Set(),models=new Set()
 for(const row of matches.sort((a,b)=>a.score-b.score||rank(a)-rank(b)||a.k-b.k||a.id.localeCompare(b.id))){
  if(footprints.has(row.k)||models.has(row.id))continue
  footprints.add(row.k);models.add(row.id);unique.push(row)
 }
 const compressed=[]
 await pool(unique,6,async row=>{
  try{compressed.push({...row,bytes:await compress(row.id,row.raw)})}
  catch(error){console.warn(row.id,error.message.split('\n')[0])}
 })
 compressed.sort((a,b)=>rank(a)-rank(b)||a.k-b.k)
 // ZIP headers and the few bytes separating model archives are included in this estimate.
 const selected=selectUnderBudget(groupBy(compressed,block),packedBudget-2_000,row=>row.bytes.length+160)
 const grouped=groupBy(selected,block),manifest=[]
 const packedRoads=new Set(selected.map(row=>row.corridor.name))
 for(const {name} of readJSON('corridors.json'))if(!packedRoads.has(name)){
  throw Error('No usable survey models on '+name+'. Existing bundles preserved.')
 }
 let packed=0
 for(const [section,items] of grouped){
  const bundle='street-'+section
  const bytes=zipSync(Object.fromEntries(items.map(row=>[row.id+'.bin',[row.bytes,stored]])),stored)
  const path='pilot-data/nathan/'+bundle+'.bin'
  write(path+'.tmp',bytes);renameSync(path+'.tmp',path)
  packed+=bytes.length
  for(const {k,id,key,corridor,a} of items)manifest.push([k,id,key,corridor.name,Math.round(a.x*10)/10,Math.round(a.z*10)/10,bundle])
  console.log(bundle,items.length,bytes.length)
 }
 write('pilot-data/corridors.json.tmp',JSON.stringify(manifest))
 renameSync('pilot-data/corridors.json.tmp','pilot-data/corridors.json')
 console.log({models:manifest.length,bundles:grouped.size,packed})
}
try{await main()}finally{if(temporary)rmSync(cache,{recursive:true,force:true})}
