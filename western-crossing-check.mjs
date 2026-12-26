import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {atLevel,floorFor} from './decks.js'
import {setTerrain} from './elevation.js'
import {network} from './net.js'
import {locate,places} from './places.js'

const terrain=gunzipSync(readFileSync(new URL('terrain.bin',import.meta.url)))
setTerrain(new Int16Array(terrain.buffer,terrain.byteOffset,terrain.length/2))
const net=network(JSON.parse(readFileSync(new URL('data.json',import.meta.url))))
const kennedy=locate(net,places.find(p=>p[0]==='Kennedy Town'))
const mongKok=locate(net,places.find(p=>p[0]==='Mong Kok'))

for(const [start,end,bore] of [
 [kennedy,mongKok,'western-harbour-crossing-681882521'],
 [mongKok,kennedy,'western-harbour-crossing-30343323']
]){
 const route=net.route(start,end)
 assert(route,'No GPS route across Western Harbour Crossing')
 for(const lane of [null,0,1]){
  let current=route.path[0],inside=0
  for(const [i,e] of route.path.entries()){
   const from=i===0?(e===start.e?start.t:e.len-start.t):0
   const to=i===route.path.length-1?(e===end.e?end.t:e.len-end.t):e.len
   const count=Math.ceil((to-from)/.7)
   for(let j=0;j<count;j++){
    const t=from+(j+.5)*(to-from)/count
    const point=net.pose(e,t,lane===null?0:net.lane(e,lane))
    const next=atLevel(net,point,current,net.driveable(point.x,point.z,current))
    assert(next,`No road selected on ${e.r.id} at ${t.toFixed(2)} m`)
    const jump=Math.abs(floorFor(e)(point.x,point.z)-floorFor(next.e)(point.x,point.z))
    assert(jump<1.1,`${e.r.id} selected ${next.e.r.id}, ${jump.toFixed(2)} m from the route floor`)
    if(e.r.bore===bore){
     assert.equal(next.e.r.bore,bore,'Lost the Western Harbour Crossing tunnel layer')
     inside++
    }
    current=next.e
   }
  }
  assert(inside>2000,'Did not drive the full crossing')
 }
 console.log(bore, Math.round(route.len), 'm, continuous selection from start to destination')
}
