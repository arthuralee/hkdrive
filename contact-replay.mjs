// Replay the original lane trace around previously flagged poses. This is
// a fast diagnostic. The full audit still scans every metre after changes.
import {auditNetwork} from './audit-network.mjs'
import {regionalJourneys,regionalItinerary} from './regional-journeys.js'
import {routeCollisionTrace,routeDeckGeometry} from './regional-route-geometry.mjs'
import {floorFor} from './decks.js'
import {height} from './elevation.js'
import fs from 'node:fs'
const {data,net}=auditNetwork()
const observations=JSON.parse(fs.readFileSync(process.argv[2]||'references/regional/route-baseline.json')).observations
const jobs=[],ways=new Set(),trace=routeCollisionTrace(net),trips=[]
for(const [i] of regionalJourneys.entries()){
 const marks=observations.filter(o=>o.number===i+1)
 if(!marks.length)continue
 const trip=regionalItinerary(net,i)
 const spans=[]
 for(const [k,span] of trip.spans.entries()){
  const {e,length,d}=span
  const close=marks.filter(o=>o.d<=d+length+4&&o.last>=d-4)
  if(!close.length)continue
  const pose=trace(e,trip.spans[k-1]?.e,trip.spans[k+1]?.e)
  for(let j=0;j<Math.ceil(length);j++){
   const station=d+length*(j+.5)/Math.ceil(length)
   if(!close.some(o=>station>=o.d-3&&station<=o.last+3))continue
   const p=pose(trip.sample(station))
   jobs.push([i+1,p])
   for(const edge of net.around(p.x,p.z))if(edge.r.deck)ways.add(edge.r)
  }
  spans.push(span)
 }
 trips.push({spans})
}
const probe=routeDeckGeometry({...data,roads:[...ways]},net,trips)
const hits=[]
for(const [number,p] of jobs){
 const {x,z,ang,e,d}=p,y=floorFor(e)(x,z)
 for(const {spec,road,kind,triangle} of probe.obstacle(p,y)){
  hits.push({number,id:e.r.id,road:e.r.en,other:road?.id,otherRoad:road?.en,kind,vehicle:spec.id,x,y,z,ang,d,t:p.t,len:e.len,w:e.r.w,deck:!!e.r.deck,ground:height(x,z),triangle})
 }
}
console.log(jobs.length,ways.size,hits.length)
fs.writeFileSync(process.argv[3]||'../contacts.json',JSON.stringify(hits))
