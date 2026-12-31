import assert from 'node:assert/strict'
import {auditNetwork} from './audit-network.mjs'
import {randomTrips} from './route-sampler.mjs'
import {guidance,progress} from './navigation.js'

const {net}=auditNetwork()
const [trip,other]=randomTrips(net,{seed:41,count:2,minKm:5})
const {start,end,route}=trip
let searches=0
const update=guidance({routeSteps(...args){searches++;return net.routeSteps(...args)}})
let active=route
const time=performance.now()
for(let d=0;d<trip.distance-1;d+=10){
 const {e,t}=trip.sample(d)
 const near={e,t,...net.pose(e,t,0)}
 active=update(near,end,active,true)
 assert(active&&Math.abs(active.len-(trip.distance-d))<.05,'Wrong remaining distance at '+d)
 assert.equal(active.points.length,active.path.length+1)
}
assert.equal(searches,0)
console.log(trip.from,trip.to,Math.round(trip.distance),'m guided in 10 m steps without searches in',Math.round(performance.now()-time),'ms')
assert.equal(progress(active,other.start),null)
assert.equal(update(other.start,other.end,null,true,0),null)
assert.equal(update(null,null,null,false),null)
const t0=performance.now()
const expected=net.route(start,end)
console.log('One synchronous search',Math.round(performance.now()-t0),'ms')
let peak=0,frames=0
active=null
while(!active){
 const before=performance.now()
 active=update(start,end,active,frames===0)
 peak=Math.max(peak,performance.now()-before)
 assert(++frames<20000)
}
assert.equal(searches,2)
assert.deepEqual(active.path.map(e=>e.id),expected.path.map(e=>e.id))
assert(Math.abs(active.len-expected.len)<.01)
console.log('Reroute identical after',frames,'slices, longest',peak.toFixed(2),'ms')
