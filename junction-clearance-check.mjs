// Seed 41 regressions. Sweep the other lanes as well as the GPS route.
// Include the intersecting approaches, both sides of the canal and the
// full length of the selected ways, even outside the contact clusters.
import assert from 'node:assert/strict'
import {auditNetwork} from './audit-network.mjs'
import {floorFor} from './decks.js'
import {routeCollisionTrace,routeDeckGeometry} from './regional-route-geometry.mjs'

const ids=new Set([
 896170075,46890665,1215855369,1194686510, // Tsing Fung and Wan Chai
 41706607,41711195, // Yuen Long
 295892919,295892920,295892924,295892929,26408966,282868477,282868480,295892928, // Tonkin
 693937370,-1000219,-1000218,-1000217,-1000208, // Lam Tin and EHC
 915917701,909080857,909080858 // Island Eastern Corridor
])
const {data,net}=auditNetwork()
const spans=net.links.filter(e=>ids.has(e.r.id)).map(e=>({e,t:0,length:e.len}))
assert.deepEqual(new Set(spans.map(s=>s.e.r.id)),ids)
const geo=routeDeckGeometry(data,net,[{spans}]),trace=routeCollisionTrace(net)
let poses=0
for(const {e,length} of spans){
 const count=Math.ceil(length*4)
 for(let l=0;l<e.r.lanes;l++)for(let i=0;i<count;i++){
  const t=(i+.5)*length/count,off=net.lane(e,l,t,true)
  const p=trace(e,e.before,e.after,off)({...net.pose(e,t,off),e,t})
  const y=floorFor(e)(p.x,p.z)
  const location='way '+e.r.id+' lane '+(l+1)+' at '+p.x.toFixed(2)+','+p.z.toFixed(2)
  for(const {road,spec,kind} of geo.obstacle(p,y))
   assert.fail(location+' touches '+road.id+' '+kind+' with '+spec.id)
  if(e.r.deck)assert(geo.pavement(p.x,y,p.z)<=.24,'Pavement missing at '+location)
  poses++
 }
}
console.log(ids.size,'ways,',poses,'poses at ≤25 cm intervals, taxi and double-decker clear')
