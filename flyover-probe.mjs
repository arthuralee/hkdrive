// Replay suspected sites against the actual deck meshes. Keep the same
// reference coordinates when comparing two builds, including cleared cases.
import {auditNetwork} from './audit-network.mjs'
import {routeDeckGeometry,routeCollisionTrace} from './regional-route-geometry.mjs'
import {floorFor} from './decks.js'
import {readFileSync,writeFileSync} from 'node:fs'
const {data,net}=auditNetwork(),trace=routeCollisionTrace(net)
const scan=JSON.parse(readFileSync(process.argv[2]))
const targets=new Map()
function add(way,at){
 if(!targets.has(way))targets.set(way,[])
 targets.get(way).push(at)
}
for(const h of scan.hits){add(h.way,h.at);add(h.rail,h.at)}
for(const h of scan.pinches)for(const way of h.ids)add(way,h.at)
for(const h of scan.spikes)for(const way of h.ids)add(way,h.at)
const lower=new Set([249539937,1593247571,249573042,1593247572,442790120,104806430,813663018,813663005,1205891510])
const sites=[]
for(const e of net.links){
 const points=targets.get(e.r.id)
 if(e.rev&&e.rev.id<e.id)continue
 if(process.argv.includes('--lower')&&lower.has(e.r.id)){sites.push({e,t:0,length:e.len});continue}
 if(!points||!e.r.deck)continue
 if(!points.some(([x,z])=>{
  const t=Math.max(0,Math.min(e.len,(x-e.a.x)*e.dx+(z-e.a.z)*e.dz))
  return Math.hypot(x-e.a.x-t*e.dx,z-e.a.z-t*e.dz)<32
 }))continue
 sites.push({e,t:0,length:e.len})
}
const geom=routeDeckGeometry(data,net,[{spans:sites}]),contacts=new Map()
const gaps={}
let poses=0,unsupported=0
for(const {e,length} of sites){
 const steps=Math.ceil(length*2),r=e.r
 for(let j=0;j<steps;j++)for(let lane=0;lane<r.lanes;lane++){
  const t=length*(j+.5)/steps
  const off=r.one?net.lane(e,lane,t,true):r.w*(.5-(lane+.5)/r.lanes)
  const p=trace(e,e.before||e.supportBefore,e.after||e.supportAfter,off)({...net.pose(e,t,off),e,t})
  const y=floorFor(e)(p.x,p.z)
  poses++
  if(r.deck&&geom.pavement(p.x,y,p.z)>.08){unsupported++;gaps[r.id]=(gaps[r.id]||0)+1}
  for(const {spec,road,kind} of geom.obstacle(p,y)){
   const key=[r.id,road.id,kind,spec.id,lane].join('/')
   if(!contacts.has(key))contacts.set(key,{way:r.id,name:r.en,other:road.id,kind,vehicle:spec.id,lane,n:0,at:[+p.x.toFixed(2),+p.z.toFixed(2)]})
   contacts.get(key).n++
  }
 }
}
const rows=[...contacts.values()].sort((a,b)=>b.n-a.n)
const result={ways:new Set(sites.map(s=>s.e.r.id)).size,poses,unsupported,contacts:rows.length,affected:new Set(rows.map(r=>r.way)).size}
console.log(result)
writeFileSync(process.argv[3],JSON.stringify({...result,gaps,rows}))
