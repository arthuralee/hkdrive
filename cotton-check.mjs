import {auditNetwork} from './audit-network.mjs'
import assert from 'node:assert/strict'
import {cottonRoute,adjacentWays} from './cotton-route.mjs'
import {routeDeckGeometry,routeCollisionTrace} from './regional-route-geometry.mjs'
import {floorFor} from './decks.js'
const {data,net}=auditNetwork(),trip=cottonRoute(net,true)
const spans=trip.spans.filter(s=>s.d<1450)
const uphill=new Set(spans.filter(s=>s.e.r.deck).map(s=>s.e.r.id))
assert.equal(uphill.size,18)
assert.equal(trip.sample(1450).e.r.en,'Magazine Gap Road')
assert.equal(trip.sample(720).e.r.lanes,3)
const links=adjacentWays
const distances=new Map()
for(const e of net.links){
 if(!links.has(e.r.id)||e.rev&&e.id>e.rev.id)continue
 const d=distances.get(e.r.id)||0
 spans.push({e,t:0,d,length:e.len,branch:true})
 distances.set(e.r.id,d+e.len)
}
const geom=routeDeckGeometry(data,net,[{spans}]),trace=routeCollisionTrace(net)
const tests=new Map()
for(const [i,{e,t,length,d}] of spans.entries()){
 if(!e.r.deck&&!spans[i].branch)continue
 for(let l=0;l<e.r.lanes;l++){
  const count=Math.ceil(length*2)
  for(let j=0;j<count;j++){
   const u=t+(j+.5)*length/count,off=e.r.one?net.lane(e,l,u,true):e.r.w*(.5-(l+.5)/e.r.lanes)
   const p=trace(e,spans[i].branch?e.before:spans[i-1]?.e,spans[i].branch?e.after:spans[i+1]?.e,off)({...net.pose(e,u,off),t:u,e})
   const y=floorFor(e)(p.x,p.z)
   const obs=geom.obstacle(p,y)
   const gap=e.r.deck?geom.pavement(p.x,y,p.z):0
   if(!tests.has(e.r.id))tests.set(e.r.id,{n:0,gap:0,bad:{}})
   const test=tests.get(e.r.id);test.n++;test.gap=Math.max(test.gap,gap)
   for(const q of obs){
    const k=l+' '+[q.spec.id,q.road?.id,q.kind].join(" ")
    const range=test.bad[k]??=[1e5,0]
    const station=Math.round(d+u-t)
    range[0]=Math.min(range[0],station);range[1]=Math.max(range[1],station)
   }
  }
 }
}
let main=0,total=0,worst=0
const other=[]
for(const [id,{n,gap,bad}] of tests){
 total+=n
 if(uphill.has(id)){
  main+=n
  worst=Math.max(worst,gap)
 }
 assert(gap<.08,'Pavement height mismatch on '+id+' at '+gap+' m')
 for(const [key,range] of Object.entries(bad)){
  // Off-route height limitations on Tramway Lane and Plunkett’s Road
  // are reported separately. All taxi contacts and all bridge contacts
  // on the climb or its approach lanes fail the run.
  if((id===42255303||id===156335575)&&key.split(' ')[1]==='bus')other.push({id,key,range})
  else assert.fail('Contact on '+id+' at '+range+' m, lane/vehicle/structure '+key)
 }
}
assert(main>5800&&total>13000)
console.log({uphill:uphill.size,main,vehiclePoses:main*2,worst,ways:tests.size,total,other})
