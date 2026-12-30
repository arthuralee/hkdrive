import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Object3D} from 'three'
import {network} from './net.js'
import {height,setTerrain} from './elevation.js'
import {floorFor,playerLevel,contactFloor} from './decks.js'
import {roadPose,seat} from './grade.js'
import {verticalStep} from './flight.js'
import {tyreContact} from './contact.js'

const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const net=network(JSON.parse(readFileSync('data.json')))
const model=new Object3D()
const tick=1/120
let drops=0,stacked=0,roads=new Set()
for(const e of net.links){
 if(!e.r.deck||e.len<2||roads.has(e.r))continue
 const t=e.len/2,start=net.pose(e,t,0)
 const high=floorFor(e)(start.x,start.z)
 if(high-height(start.x,start.z)<6)continue
 for(const sign of [-1,1]){
  const side=net.pose(e,t,sign*(e.r.w/2+6))
  const {x,z}=side
  if(contactFloor(e,x,z)!==height||high-height(x,z)<5)continue
  const street=net.nearest(x,z,e.ang,a=>!a.r.deck&&!a.r.tunnel)
  if(!street)continue
  const p={...start,e,v:0}
  verticalStep(p,tick,roadPose(p,false))
  const initial=p.flight.y
  Object.assign(p,side)
  // A stopped vehicle with stale route data must leave the old level.
  let near={e,t},landings=0
  for(let i=0;i<600;i++){
   near=playerLevel(net,p,near,p)
   p.e=near.e
   const support=roadPose(p,false)
   const impact=verticalStep(p,tick,support)
   if(impact>0)landings++
   assert.equal(seat(model,p,false),p.flight.y)
   if(!p.flight.air)break
   assert(Math.abs(initial-4.905*((i+1)*tick)**2-p.flight.y)<1e-7)
   tyreContact({heightAt(){assert.fail('Airborne tyre probe')}},p,false,tick)
  }
  const floor=roadPose(p,false).y
  if(initial-floor<1)continue
  assert.equal(landings,1)
  assert.equal(p.flight.air,false)
  assert.equal(p.flight.y,floor)
  if(near.e.r.deck){
   assert(floor>height(x,z))
   stacked++
  }else assert.equal(floor,roadPose({...p,e:street.e},false).y)
  drops++
  roads.add(e.r)
  break
 }
 if(drops>=120&&stacked>=5)break
}
assert(drops>=120&&stacked>=5)
console.log(drops,'flyover departures including',stacked,'lower deck landings')

// Airborne on a surface road directly below an overpass. Its overhead
// slab must not lift either the render model or the collision shape.
let under=0
for(const e of net.links){
 if(!e.r.deck)continue
 const p={...net.pose(e,e.len/2,0),v:5}
 const {x,z,ang}=p
 const q=net.nearest(x,z,ang,a=>!a.r.deck&&!a.r.tunnel)
 if(!q||q.d>5||floorFor(e)(x,z)-height(x,z)<5)continue
 p.e=q.e
 const base=roadPose(p,false).y
 verticalStep(p,tick,{y:base+1,tilt:0,camber:0})
 p.flight.air=true
 for(let i=0;i<80;i++){
  const near=playerLevel(net,p,q,p)
  assert(!near.e.r.deck)
  verticalStep(p,tick,roadPose(p,false))
  assert.equal(seat(model,p.flight.air?{...p,e}:p,false),p.flight.y)
  if(!p.flight.air)break
 }
 assert.equal(p.flight.y,base)
 if(++under===25)break
}
assert.equal(under,25)
console.log(under,'overhead decks ignored')
