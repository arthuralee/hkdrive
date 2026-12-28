// Replay the actual solid scene against both vehicle collision meshes in
// all mapped lanes around every previously reported overlap and new flag.
import {auditNetwork} from './audit-network.mjs'
import {floorFor} from './decks.js'
import {routeDeckGeometry,routeCollisionTrace} from './regional-route-geometry.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
const {data,net}=auditNetwork(),trace=routeCollisionTrace(net)
const entries=process.argv.slice(3).flatMap(f=>JSON.parse(readFileSync(f)).failures)
const lower=Map.groupBy(entries,h=>h.lower),ids=new Set(entries.map(h=>h.upper))
const spans=[]
for(const e of net.links){
 if(e.r.tunnel||e.rev&&e.id>e.rev.id||!lower.has(e.r.id))continue
 const marks=[]
 for(const {x,z} of lower.get(e.r.id)){
  const t=(x-e.a.x)*e.dx+(z-e.a.z)*e.dz
  if(t< -10||t>e.len+10||Math.abs((x-e.a.x)*e.dz-(z-e.a.z)*e.dx)>e.r.w*.5+6)continue
  marks.push(t)
 }
 if(marks.length)spans.push({e,t:0,length:e.len,marks})
}
const probe=routeDeckGeometry({...data,roads:data.roads.filter(r=>ids.has(r.id))},net,[{spans}])
let checks=0
const hits=new Map()
for(const {e,marks} of spans){
 const n=e.r.lanes||1, ground=floorFor(e)
 for(let i=0;i<n;i++){
  const off=e.r.w*(.5-(i+.5)/n)
  const pose=trace(e,e.before||e.supportBefore,e.after||e.supportAfter,off)
  const m=Math.ceil(e.len)
  for(let j=0;j<m;j++){
   const t=(j+.5)*e.len/m
   if(!marks.some(v=>Math.abs(t-v)<9))continue
   const p=pose({...net.pose(e,t,off),e,t})
   checks++
   for(const {spec,road,kind} of probe.obstacle(p,ground(p.x,p.z))){
    if(!road||!lower.get(e.r.id).some(h=>h.upper===road.id))continue
    const k=[e.r.id,road.id,kind,spec.id].join('/')
    if(hits.has(k)){hits.get(k).samples++;continue}
    hits.set(k,{lower:e.r.id,upper:road.id,kind,vehicle:spec.id,lane:i,x:p.x,z:p.z,samples:1})
   }
  }
 }
}
console.log(checks,hits.size)
writeFileSync(process.argv[2],JSON.stringify({checks,hits:[...hits.values()]}))
