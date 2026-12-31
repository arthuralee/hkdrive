import assert from 'node:assert/strict'
import {sceneryQueue} from './stream-budget.js'
import {guidance} from './navigation.js'
import {Group,MeshLambertMaterial} from 'three'
import {footwayTile,footwayIndex} from './footways.js'

// Force a long task in each frame. Other queues must still get a critical
// update, and their chance to do background work must rotate.
const clock=globalThis.performance
let now=0
try{
 globalThis.performance={now:()=>now}
 const records=[]
 const update=sceneryQueue(Array.from({length:6},(_,i)=>(x,z,t,ms)=>{
  records.push([t,i,ms])
  if(ms>0)now+=10
 }))
 for(let i=0;i<12;i++)update(0,0,i,.035,now)
 assert.equal(records.length,72)
 assert.deepEqual(records.filter(r=>r[2]>0).map(r=>r[1]),Array.from({length:12},(_,i)=>i%6))
 assert(records.every(r=>r[2]>=0&&r[2]<=1.35))
 let cancelled=false
 const guide=guidance({*routeSteps(){try{for(;;){now++;yield}}finally{cancelled=true}}})
 guide({}, {}, null, true)
 guide({}, null, null, false)
 assert(cancelled)
}finally{globalThis.performance=clock}

const index=footwayIndex({roads:[{p:[[0,11],[100,11]],w:4}]})
const material=new MeshLambertMaterial()
const ring=Array.from({length:48},(_,i)=>[20+8*Math.cos(i*Math.PI/24),17+8*Math.sin(i*Math.PI/24)])
function geometry(sliced){
 const group=new Group(),t=footwayTile(index,0,0,null,material)
 if(sliced){
  let slices=0
  for(const _ of t.ringSteps(ring,false)){slices++;assert.equal(group.children.length,0)}
  assert(slices>1)
 }else t.ring(ring,false)
 t.addTo(group)
 return group.children[0].geometry
}
const a=geometry(true),b=geometry(false)
assert.deepEqual(a.index.array,b.index.array)
for(const name of Object.keys(a.attributes))assert.deepEqual(a.attributes[name].array,b.attributes[name].array)
console.log('Budget rotation, cancellation, and identical incremental kerbs passed')
