// Bound resident image area as well as concurrent decodes. A small overview
// stays on every mesh so a fast warp never exposes unloaded walls.
import {compact} from './mobile-profile.js'
export function textureStream(entries,load,small=compact){
 const limit=small?3.4e6:35e6, maxInFlight=small?1:3
 const side=(e,level)=>level===2?e.size:Math.min(640,e.size)
 const path=(e,level)=>'pilot-data/'+(level===1&&e.size>640?'eco/':'near/')+e.key+'.webp'
 let lastX=Infinity,lastZ=Infinity,queue=[],busy=0
 const waiting=[]
 function release(e){
  if(!e.active)return
  e.material.map=e.base
  e.active.dispose()
  e.active=null
  e.level=0
 }
 function pump(){
  while(queue.length&&busy<maxInFlight){
   const entry=queue.shift(),level=entry.wanted
   if(!level||entry.level===level||entry.pending||entry.failed)continue
   entry.pending=true;busy++
   load(path(entry,level)).then(texture=>{
    if(entry.wanted!==level){texture.dispose();return}
    release(entry)
    entry.material.map=entry.active=texture
    entry.level=level
   }).catch(err=>{
    entry.failed=true
    console.warn('Using overview instead of '+path(entry,level),err)
   }).finally(()=>{
    busy--;entry.pending=false
    if(entry.wanted&&!entry.failed&&entry.wanted!==entry.level)queue.push(entry)
    pump()
   })
  }
  if(!busy&&!queue.length)for(const done of waiting.splice(0))done()
 }
 function update(x,z){
  if(Math.hypot(x-lastX,z-lastZ)<8)return
  lastX=x;lastZ=z
  let available=limit
  for(const e of entries){
   const d=Math.hypot(Math.max(0,e.x0-x,x-e.x1),Math.max(0,e.z0-z,z-e.z1))
   e.score=d+.45*Math.max(0,e.floor-8)-(e.active||e.pending?6:0)
  }
  entries.sort((a,b)=>a.score-b.score||a.key.localeCompare(b.key))
  queue=[]
  // Allocate the middle level across a whole block before spending the
  // remaining budget on high-resolution storefronts closest to the car.
  for(const e of entries){
   const cost=side(e,1)**2
   e.wanted=0
   if(!e.failed&&cost<=available&&e.score<(small?95:180)){
    e.wanted=1
    available-=cost
   }
  }
  for(const e of entries){
   const cost=side(e,2)**2-side(e,1)**2
   if(!small&&e.wanted&&e.score<95&&cost>0&&cost<=available){
    e.wanted=2
    available-=cost
   }
   if(!e.wanted||e.level>e.wanted)release(e)
   if(e.wanted&&e.wanted!==e.level&&!e.pending)queue.push(e)
  }
  pump()
 }
 return {update,settled:()=>busy||queue.length?new Promise(resolve=>waiting.push(resolve)):Promise.resolve()}
}
