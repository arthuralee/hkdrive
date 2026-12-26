import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {network} from './net.js'
import {setTerrain} from './elevation.js'
import {atLevel,roadY,floorFor} from './decks.js'
import {deckStarts} from './deck-starts.js'
import {places,locate} from './places.js'

const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const net=network(JSON.parse(readFileSync('data.json')))
const target=locate(net,places.find(p=>p[0]==='The Peak'))
for (const stop of deckStarts(net)){
 const route=net.route(stop,target)
 assert(route,stop.key+' has no route to The Peak')
 console.log(stop.key,'to The Peak',Math.round(route.len),'m')
}
const cross=(a,b,c,d)=>a*d-b*c
let checked=0,minimum=Infinity
for(const e of net.links){
 if(!e.r.deck||e.a.x< -1900||e.a.x> -300||e.a.z<2900||e.a.z>4150)continue
 for(const f of net.around(e.a.x,e.a.z)){
  if(f.r===e.r||f.r.tunnel||f.r.deck&&f.id<e.id)continue
  const det=cross(e.dx,e.dz,f.dx,f.dz)
  if(Math.abs(det)<.05)continue
  const dx=f.a.x-e.a.x,dz=f.a.z-e.a.z
  const t=cross(dx,dz,f.dx,f.dz)/det,u=cross(dx,dz,e.dx,e.dz)/det
  if(t<.01||t>e.len-.01||u<.01||u>f.len-.01)continue
  const x=e.a.x+t*e.dx,z=e.a.z+t*e.dz
  const gap=Math.abs(roadY(e,x,z)-roadY(f,x,z))
  minimum=Math.min(minimum,gap)
  assert(gap>3.4,`Insufficient separation at ${e.r.id} and ${f.r.id}`)
  for(const edge of [e,f]){
   const q=atLevel(net,{x,z,ang:edge.ang},edge,net.driveable(x,z,edge))
   assert(q&&Math.abs(roadY(q.e,x,z)-roadY(edge,x,z))<.1)
  }
  checked++
 }
}
console.log('Both levels checked at',checked,'intersections of road centre lines','minimum separation',minimum.toFixed(2))
assert(checked>10)

// Probe oblique headings, including approaches along the pavement, wherever a
// surface road runs next to or below a raised road. A deck outside the lane
// used to win the heading comparison and lift the car onto its railing.
let angled=0
for(const e of net.links){
 if(e.r.deck||e.r.tunnel||(!e.r.one&&!e.rev))continue
 for(let t=0;t<e.len;t+=10){
  const candidates=net.around(e.a.x+t*e.dx,e.a.z+t*e.dz)
  if(!candidates.some(q=>q.r.deck))continue
  for(const offset of [-1,0,1]){
   const p=net.pose(e,t,offset*(e.r.w/2+.6))
   const edges=net.driveable(p.x,p.z,e)
   for(const a of [0,.65,1.4,Math.PI]){
    p.ang=e.ang+a
    const pick=atLevel(net,p,e,edges)
    assert(pick)
    if(pick.e.r.deck){
     assert(pick.d<=pick.e.r.w/2+.36,'Selected a deck outside its footprint')
     assert(Math.abs(floorFor(pick.e)(p.x,p.z)-floorFor(e)(p.x,p.z))<=1.1,'Vertical jump')
    }
    angled++
   }
  }
 }
}
console.log(angled,'surface and verge headings near flyovers checked')
