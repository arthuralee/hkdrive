import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {network} from './net.js'
import {allPlaces as places,locate,placeRegion,roadRegion} from './places.js'
import {destinations,findSight} from './sights.js'
import {regionStarts,regionSights} from './regional-places.js'
import {regionalMap} from './regions.js'
import {setTerrain,height} from './elevation.js'
import {gunzipSync} from 'node:zlib'
import {medianSurface} from './medians.js'
const load=path=>readFileSync('dist/'+path)
const data=JSON.parse(gunzipSync(load('kowloon.bin')))
const bytes=gunzipSync(load('terrain.bin'))
setTerrain(new Int16Array(bytes.buffer,bytes.byteOffset,bytes.length/2))
await regionalMap(data,load)
const regional=data.roads.filter(r=>r.regional)
const net=network(data),surface=medianSurface(net,data)
assert.equal(regional.length,30727)
assert.equal(data.buildings.filter(b=>b.regional).length,77470)
const length=regional.reduce((sum,r)=>sum+r.p.slice(1).reduce((total,[x,z],i)=>total+Math.hypot(x-r.p[i][0],z-r.p[i][1]),0),0)
console.log((length/1000).toFixed(2),'km of new roads')
assert(length>3086000)

for(const r of regional){
 const levels=r.y||r.profile
 if(levels){
  assert.equal(levels.length,r.p.length)
  assert.ok(levels.every(Number.isFinite))
 }
 for(const portal of r.portals||[]){
  const i=portal.end?r.p.length-1:0
  assert.ok(Math.abs(r.profile[i]-(portal.deck?.[0]??height(...r.p[i])))<.02)
 }
}
const home=locate(net,places[0])
const list=destinations(net)
assert.equal(list.filter(s=>s.poi.regional).length,regionSights.length)
assert.equal(new Set(list.map(s=>s.poi.name)).size,list.length)
const starts=regionStarts.map(p=>[p[0],locate(net,p),placeRegion(p)])
let km=0
for(const [label,s,region] of starts.concat(list.filter(s=>s.poi.regional).map(s=>[s.poi.name,s]))){
 assert.ok(s,label)
 if(!s.e.r.deck&&!s.e.r.tunnel)assert.equal(surface.heightAt(s.x,s.z),0,label)
 const there=net.route(home,s),back=net.route(s,home)
 assert.ok(there&&back,'Through route missing for '+label)
 if(region!=null)assert.equal(region,roadRegion(s,s.e.r),label)
 km=Math.max(km,there.len/1000,back.len/1000)
}
assert.equal(findSight(net,'HKIA')?.poi.name,'Hong Kong International Airport')
console.log(regionStarts.length,'starts and',regionSights.length,'POIs routable both ways from Causeway Bay. Longest route',km.toFixed(1),'km')
