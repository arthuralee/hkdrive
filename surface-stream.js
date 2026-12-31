import {asset} from './asset-cache.js'
import {gunzipSync,strFromU8} from 'fflate'
const cell=(x,z)=>Math.floor(x/200)+1000*Math.floor(z/200)
const request=async id=>{
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),18000)
 try{
  const r=await asset('stream/area-'+id+'.bin',{priority:'high',signal:controller.signal})
  if(!r.ok)throw Error('Missing surface area '+id)
  return new Uint8Array(await r.arrayBuffer())
 }finally{clearTimeout(timer)}
}

// The whole compressed archive is under 14 MB. Keep visited pages resident,
// and bound the larger decoded polygon data to the immediate neighbourhood.
export function surfaceStream(index,read=request){
 const cells=new Map(),recent=new Map()
 index.forEach((list,id)=>{
  const area={id,size:0,retry:0}
  for(let i=0;i<list.length;i+=3){
   const length=list[i+2]
   cells.set(list[i]+1000*list[i+1],{area,offset:area.size,length})
   area.size+=length
  }
 })
 let revision=0,lastX=Infinity,lastZ=Infinity,lastTime=-Infinity,lastDX=0,lastDZ=0
 let busy=0,queue=[]
 function pump(){
  while(busy<3&&queue.length){
   const a=queue.shift()
   if(a.bytes||a.loading||a.retry>performance.now())continue
   busy++
   a.loading=read(a.id).then(bytes=>{
    if(bytes.length!==a.size)throw Error('Truncated surface area '+a.id)
    // No bulk parsing, mesh creation or GPU work on download completion.
    a.bytes=bytes;revision++
   }).catch(()=>{
    a.retry=performance.now()+4000
   }).finally(()=>{busy--;a.loading=null;pump()})
  }
 }
 function neighbourhood(x,z,radius,set){
  for(let i=Math.floor((x-radius)/200);i<=Math.floor((x+radius)/200);i++)
   for(let j=Math.floor((z-radius)/200);j<=Math.floor((z+radius)/200);j++){
    if(Math.max(Math.abs(i*200+100-x),Math.abs(j*200+100-z))>radius)continue
    const a=cells.get(i+j*1000)?.area
    if(a&&!a.bytes)set.add(a)
   }
 }
 async function prime(x,z){
  const near=new Set()
  neighbourhood(x,z,570,near)
  // Only used behind the startup cover. Don't wait indefinitely for detail.
  let timer
  const until=new Promise(done=>{timer=setTimeout(done,12000)})
  async function start(){
   queue=[...near];pump()
   while([...near].some(a=>a.loading)){
    await Promise.all([...near].map(a=>a.loading))
   }
  }
  try{await Promise.race([start(),until])}finally{clearTimeout(timer)}
 }
 function update(x,z,angle,speed){
  const now=performance.now(),lead=Math.min(1650,22*Math.abs(speed))
  const dx=lead*Math.sin(angle)*Math.sign(speed),dz=-lead*Math.cos(angle)*Math.sign(speed)
  if(now-lastTime<1200&&Math.hypot(x-lastX,z-lastZ)<60&&Math.hypot(dx-lastDX,dz-lastDZ)<210)return
  lastTime=now;lastX=x;lastZ=z;lastDX=dx;lastDZ=dz
  const need=new Set()
  neighbourhood(x,z,570,need)
  if(lead>0){
   neighbourhood(x,z,Math.min(1100,700+Math.abs(speed)*8),need)
   for(let i=1;i<=3;i++)neighbourhood(x+dx*i/3,z+dz*i/3,690,need)
  }
  queue=[...need];pump()
 }
 function chunk(x,z){
  const k=cell(x,z),entry=cells.get(k)
  if(!entry?.area.bytes)return
  let c=recent.get(k)
  if(c)recent.delete(k)
  else{
   const {area,offset,length}=entry
   c=JSON.parse(strFromU8(gunzipSync(area.bytes.subarray(offset,offset+length))))
   if(recent.size>=160)recent.delete(recent.keys().next().value)
  }
  recent.set(k,c)
  return c
 }
 return {prime,update,chunk,get revision(){return revision},
  missing:k=>cells.has(k)&&!cells.get(k).area.bytes}
}
