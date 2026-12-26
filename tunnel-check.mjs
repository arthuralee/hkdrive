import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Scene} from 'three'
import {aberdeenAlignment} from './aberdeen.js'
import {contactWorld} from './contact.js'
import {atLevel,floorFor} from './decks.js'
import {setTerrain} from './elevation.js'
import {network} from './net.js'
import {crossing} from './tunnel.js'
import {makeVehicle,makePlayerVehicle} from './vehicles.js'
import {fleet} from './fleet.js'
import {tunnelStarts} from './tunnel-starts.js'

const samples=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(samples.buffer,samples.byteOffset,samples.length/2))
const data=JSON.parse(readFileSync('data.json'))
const net=network(data)
const starts=tunnelStarts(net)
assert.equal(new Set(starts.map(s=>s.key)).size,starts.length,'Duplicate tunnel link')
assert.equal(new Set(starts.map(s=>s.label+s.sub)).size,starts.length,'Duplicate tunnel label')
const busMode=process.argv.includes('--bus')
const taxiMode=process.argv.includes('--taxi')
const roads=data.roads.filter(r=>taxiMode||busMode?r.tunnel:r.restoredTunnel)
const ctx=new Proxy({},{get:()=>()=>{}})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const scene=new Scene(),world=new Group(),hero=makeVehicle('player',0xe02c19)
scene.add(world,hero)
const show=crossing(scene,data),traffic={cars:[]}
let obstruction
const collision=contactWorld(scene,hero,{heightAt:()=>0},{onContact:(mesh,triangle)=>{obstruction=[mesh.name,triangle]}})
let spec
if(busMode||taxiMode){
 const id=busMode?'bus':'taxi'
 collision.setPlayer(makePlayerVehicle(id))
 spec=fleet.find(v=>v.id===id)
}
const failures=[]
const central=net.nearest(90,3650,null,e=>!e.r.tunnel)
const reverse=new Map()
for(const edge of net.links)for(const next of net.options(edge)){
 if(!reverse.has(next))reverse.set(next,[])
 reverse.get(next).push(edge)
}
function reachable(seed,options){
 const visited=new Set(seed),queue=[...seed]
 for(let i=0;i<queue.length;i++)for(const edge of options(queue[i])){
  if(visited.has(edge))continue
  visited.add(edge)
  queue.push(edge)
 }
 return visited
}
const departing=reachable([central.e],edge=>net.options(edge))
const returning=reachable([central.e],edge=>reverse.get(edge)||[])
// These approaches used to be dropped as separate components. Reachability
// includes every on-ramp and return slip, not only the tunnel centreline.
for(const id of [561219902,561312058,564254469,1112652863,1426458113,561219905,561776896,1112652862]){
 assert(roads.some(r=>r.id===id),'Missing eastern tunnel way '+id)
}
const eastLinks=net.links.filter(e=>e.r.easternTunnelLink)
assert(eastLinks.length>0)
for(const e of eastLinks){
 assert(departing.has(e)&&returning.has(e),'No return path for eastern approach '+e.r.id)
}
const kaiTak=starts.find(s=>s.tube.r.id===1112652863)
const tko=starts.find(s=>s.tube.r.id===1120940584)
for(const [from,to] of [[kaiTak,tko],[tko,kaiTak]]){
 const route=net.route(from,to)
 for(const name of ['Central Kowloon Bypass','Tseung Kwan O-Lam Tin Tunnel']){
  assert(route?.path.some(e=>e.r.tunnel&&e.r.en===name),'Missing through route via '+name)
 }
}
console.log('Round trips via Kai Tak, Lam Tin and Tseung Kwan O verified.')
const groups=new Set(roads.map(r=>r.bore))
function record(ok,message){
 if(!ok)failures.push(message)
}
// Resolve the travel direction across both axles on polygonal bends.
function heading(edge,t){
 function axle(delta){
  let e=edge,d=t+delta
  for(let i=0;i<8&&(d<0||d>e.len);i++){
   const back=d<0
   const all=back?reverse.get(e)||[]:net.options(e)
   const q=all.filter(o=>o.r===e.r&&(back?o.a!==e.b:o.b!==e.a))[0]
   if(!q)break
   d+=back?q.len:-e.len;e=q
  }
  return net.pose(e,d,0)
 }
 const a=axle(spec.rear),b=axle(spec.front)
 return Math.atan2(b.x-a.x,a.z-b.z)
}
for(const road of roads){
 const alignment=road.bore?aberdeenAlignment(road):{portals:[],length:road.p.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-road.p[i][0],p[1]-road.p[i][1]),0)}
 const {length,portals}=alignment
 const tube=net.links.filter(e=>e.r===road)
 const forward=tube.filter(e=>road.one||e.rev)
 record(length>1,`Zero length tube ${road.id}`)
 for(const portal of portals){
  const e=portal.entry?forward[0]:forward.at(-1),node=portal.entry?e.a:e.b
  const surface=portal.entry?net.links.find(q=>q.b===node&&q.r.id===portal.approach):
   node.out.find(q=>q.r.id===portal.approach)
  record(surface,`Missing approach ${road.id} / ${portal.approach}`)
  if(!surface)continue
  record(net.options(portal.entry?surface:e).includes(portal.entry?e:surface),
   `Disconnected portal ${road.id} / ${portal.approach}`)
  record(Math.abs(floorFor(e)(portal.x,portal.z)-floorFor(surface)(portal.x,portal.z))<.09,
   `Vertical seam at portal ${road.id} / ${portal.approach}`)
  const t=portal.entry?Math.min(1,e.len/2):Math.max(e.len-1,e.len/2)
  const touching=net.pose(e,t,0)
  record(atLevel(net,touching,surface,net.driveable(touching.x,touching.z,surface))?.e.r.bore===road.bore,
   `Street-to-tunnel selector missed portal ${road.id}`)
  const outside=net.pose(surface,portal.entry?Math.max(surface.len-1,surface.len/2):Math.min(1,surface.len/2),0)
  record(atLevel(net,outside,e,net.driveable(outside.x,outside.z,e))?.e.r===surface.r,
   `Tunnel-to-street selector missed portal ${road.id}`)
 }
 for(const e of tube){
  record(departing.has(e)&&returning.has(e),`No complete GPS path through ${e.r.id}`)
  const next=net.options(e).filter(q=>q.r.tunnel&&q.r.bore===road.bore)
  for(const q of next)record(Math.abs(floorFor(e)(e.b.x,e.b.z)-floorFor(q)(e.b.x,e.b.z))<.04,
   `Vertical seam ${e.r.id} → ${q.r.id}`)
  const n=Math.max(1,Math.ceil(e.len/2))
  for(let i=0;i<n;i++){
   const t=e.len*(i+.5)/n
   for(let lane=0;lane<(road.one?road.lanes:1);lane++){
    const center=net.pose(e,t,net.lane(e,lane))
    // Approach up to the physical end wall with room for the front overhang.
    if(road.deadEnd&&Math.abs((center.x-road.deadEnd[0])*e.dx+(center.z-road.deadEnd[1])*e.dz)<(spec?.len||4.8)/2+.1)continue
    const p={...center,e,spec}
    if(spec)p.ang=heading(e,t)
    const under=show(p,{e},world,traffic)
    collision.refresh(p.x,p.z,under,false,e)
    record(!collision.blocked(p,p.x,p.z,p.ang,under),
     `Blocked lane ${lane} on ${road.name} ${road.id} at ${p.x.toFixed(1)},${p.z.toFixed(1)} ${JSON.stringify(obstruction)}`)
   }
  }
 }
}
if(failures.length)console.error(failures.slice(0,45).join('\n'))
assert.equal(failures.length,0)
console.log(taxiMode?`Taxi cleared ${roads.length} tunnel sections.`:busMode?
 `Double-decker cleared ${roads.length} tunnel sections.`:
 `${roads.length} restored tunnel road sections in ${groups.size} bores or connected groups. All mapped lanes, approach transitions and grade seams checked.`)
