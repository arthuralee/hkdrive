import * as T from 'three'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {network} from './net.js'
import {setTerrain} from './elevation.js'
import {destinations,findSight} from './sights.js'
import {places,locate} from './places.js'
import {pedestrians} from './people.js'
import {landmarks} from './landmarks.js'
import {makePlayerVehicle} from './vehicles.js'
import {contactWorld} from './contact.js'
import {equip,fleet} from './fleet.js'

const data=JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin')))
const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const net=network(data),start=locate(net,places[0])
const list=destinations(net)
assert.equal(list.length,139)
assert.equal(findSight(net,'香港摩天輪'),list[0])
assert.equal(findSight(net,'M+'),list[3])
assert.equal(new Set(list.map(s=>s.poi.name)).size,list.length)
const world=new T.Group(),walk=pedestrians(world,data),shadows=world.children[1]
let count=0
for(const [,,road,x,z] of places){
 if(Math.hypot(x-1508,z-3307)<130)continue // painted East Point crossing
 const paths=data.walkPaths.filter(([,a,b,c,d])=>Math.min(a,c)<x+120&&Math.max(a,c)>x-120&&Math.min(b,d)<z+120&&Math.max(b,d)>z-120)
 for(const time of [0,6,19,45]){
  walk(x,z,time)
  for(let i=0;i<shadows.count;i++){
   const X=shadows.instanceMatrix.array[16*i+12],Z=shadows.instanceMatrix.array[16*i+14]
   assert(paths.some(([,a,b,c,d])=>{
    const t=Math.min(1,Math.max(0,((X-a)*(c-a)+(Z-b)*(d-b))/((c-a)**2+(d-b)**2)))
    return Math.hypot(X-a-t*(c-a),Z-b-t*(d-b))<.002
   }),road+' walker off path '+[X,Z])
   const normals=[]
   for(const e of net.around(X,Z)){
    if(e.r.tunnel||e.r.deck)continue
    const s=(X-e.a.x)*e.dx+(Z-e.a.z)*e.dz
    if(s<0||s>e.len)continue
    const off=(X-e.a.x)*e.dz-(Z-e.a.z)*e.dx
    if(Math.abs(off)>e.r.w*.5+8)continue
    assert(Math.abs(off)>e.r.w*.5,road+' walker on carriageway')
    const a=e.dz*Math.sign(off),b=-e.dx*Math.sign(off)
    assert(!normals.some(([u,v])=>a*u+b*v<-.85),road+' walker on median')
    normals.push([a,b])
   }
   count++
  }
 }
}
assert(count>1000)
const empty=new T.Group()
pedestrians(empty,{busStops:data.busStops})(-382,3532,14)
assert.equal(empty.children[1].count,0)
console.log(count,'pedestrian positions verified against footpaths and road corridors')
const ctx=new Proxy({measureText:()=>({width:80}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get(t,k){return t[k]??(()=>{})}})
globalThis.document={createElement:()=>({width:1,height:1,getContext:()=>ctx})}
const city=new T.Group()
landmarks(city,data)
const hero=makePlayerVehicle('taxi'),contact=contactWorld(city,hero,{heightAt:()=>0})
for(const s of list.slice(0,7)){
 const {name,x,z}=s.poi
 const group=city.children.find(b=>b.name.startsWith(name))
 assert(group,name)
 const bounds=new T.Box3().setFromObject(group)
 assert(bounds.min.x<x&&bounds.max.x>x&&bounds.min.z<z&&bounds.max.z>z,name)
 assert(Number.isFinite(bounds.max.y)&&bounds.max.y-bounds.min.y>18)
 const p={...net.pose(s.e,s.t),e:s.e}
 equip(p,fleet[0])
 contact.refresh(p.x,p.z,false,true,p.e)
 assert(!contact.blocked(p,p.x,p.z,p.ang,false),name+' blocks arrival')
 console.log(name,'on',s.e.r.en,'clear')
}
for(const s of list){
 assert(!s.e.r.tunnel&&!s.e.r.deck&&s.d<.02)
 assert(net.route(start,s),'no way to '+s.poi.name)
 assert(net.route(s,start),'no way back from '+s.poi.name)
}
console.log(list.length,'destinations routable both ways from Causeway Bay')
