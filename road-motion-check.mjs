// Exercise the tyre support, launch and landing on mapped pavement. Sample
// each direction at the same physical station irrespective of frame rate.
import {auditNetwork} from './audit-network.mjs'
import {roadPose} from './grade.js'
import {verticalStep} from './flight.js'
import {fleet,equip} from './fleet.js'
import assert from 'node:assert/strict'
const {data,net}=auditNetwork()
function traverse(e,v,dt){
 const p={}
 equip(p,fleet[4]);p.e=e;p.v=v
 let max=0,takeoff,land
 for(let t=2;t<e.len-2;t+=v*dt){
  Object.assign(p,net.pose(e,t))
  const surface=roadPose(p,false)
  const airborne=p.flight?.air;verticalStep(p,dt,surface)
  if(airborne&&!p.flight.air)land=t
  if(p.flight.air){
   max=Math.max(max,p.flight.y-surface.y)
   takeoff??=t
  }
 }
 return {max,takeoff,land}
}
// Sha Wan Drive. The crest is 126 m into this mapped segment.
const crest=net.links.find(e=>e.r.id===26175408&&Math.abs(e.len-211.725)<.1)
assert(crest)
console.log(data.curveStats,crest.r.en,crest.r.id,crest.len)
for(const dt of [1/75,1/100,1/120]){
 const slow=traverse(crest,8,dt),fast=traverse(crest,34,dt)
 console.log(dt,slow,fast)
 assert(slow.max===0&&fast.max>.06&&fast.land>fast.takeoff)
}
