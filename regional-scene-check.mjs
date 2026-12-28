import {keepSouthBuilding} from './match-south.js'
import {omitKowloon} from './match-kowloon.js'
import {islandFootbridges} from './match-island.js'
import {streetDetails} from './street-details.js'
import {fleet,equip} from './fleet.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from 'three'
import {network} from './net.js'
import {places,locate} from './places.js'
import {photoStops} from './photo-roads.js'
import {contactWorld} from './contact.js'
import {medianSurface} from './medians.js'
import {setTerrain} from './elevation.js'
import {horizon} from './horizon.js'
import {regionalBridges} from './regional-bridges.js'
import {surface,foliage} from './world.js'
import {roadside} from './roadside.js'
import {landmarks} from './landmarks.js'
import {junctions} from './junctions.js'
import {trams} from './trams.js'
import {streetTiles} from './streets.js'
import {buildCity,unpackRetail} from './buildings.js'
import {crossing} from './tunnel.js'
import {makePlayerVehicle} from './vehicles.js'

const data=JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin')))
const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
import {regionalMap} from './regions.js'
import {regionalDecks} from './decks.js'
import {regionStarts} from './regional-places.js'
import {registerNetwork} from './ramp-openings.js'
const core={...data}
const log=(label)=>console.log(label,performance.now().toFixed(),Math.round(process.memoryUsage().rss/1e6))
await regionalMap(data,url=>readFileSync('dist/'+url))
log('loaded')
const net=network(data),stops=photoStops(net)
registerNetwork(core,net)
log('network')
// Geometry smoke test without a GPU. No image assertions use this mock canvas.
const ctx=new Proxy({measureText:()=>({width:80}),getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get(t,k){return t[k]??(()=>{})}})
globalThis.document={createElement:()=>({width:1,height:1,getContext:()=>ctx})}
const world=new T.Group(),scene=new T.Scene()
scene.add(world)
const skyline=horizon(world,data)
const structures=regionalBridges(world,data.roads)
assert.equal(structures.length,2)
assert(structures.every(m=>m.instanceMatrix.array.every(Number.isFinite)))
const ground=surface(world,data,net),green=foliage(world,data.canopy),streets=streetTiles(world,data)
log("ground")
const walk=junctions(world,{...core,bridges:islandFootbridges(data.bridges)}),tram=trams(world,core,net),signs=roadside(world,core,stops)
log("junctions")
const viaducts=streetDetails(world,core,stops,net,true)
log("decks")
const omitted=landmarks(world,core)
for(const b of omitKowloon(core,stops))omitted.add(b)
log("details")
const city=buildCity(world,data.buildings.filter(b=>!omitted.has(b)&&(b.regional||keepSouthBuilding(b))),data.roads.filter(r=>!r.tunnel),{retail:unpackRetail(data)})
log("city")
const cross=crossing(scene,data,net),hero=makePlayerVehicle('taxi'),surfaceAt=medianSurface(net,data),collisions=contactWorld(scene,hero,surfaceAt)

log('tunnel')
const decks=regionalDecks(world,data,net)
for(const start of [places[0],...regionStarts]){
 const {e,t}=locate(net,start)
 const driver={...net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2))),e}
 equip(driver,fleet[0])
 const {x,z}=driver
 skyline(x,z)
 cross({x,z,ang:e.ang},{e},world,{cars:[]});ground(x,z);green(x,z);walk(x,z);tram(x,z,0);signs(x,z);viaducts(x,z);decks(x,z);streets(x,z,0,Infinity);city.update(x,z,5)
 collisions.refresh(x,z,false,true,e,Infinity)
 assert(!collisions.blocked(driver,x,z,driver.ang,false),start[0]+" blocks the taxi")
 log(start[0])
}

for(const name of ['Lion Rock Tunnel','Cheung Tsing Tunnel','Tuen Mun – Chek Lap Kok Tunnel']){
 const e=net.links.find(e=>e.r.en===name&&e.r.bore&&e.r.regional)
 assert(e,name)
 const pose=net.pose(e,e.len*.5)
 assert(cross(pose,{e},world,{cars:[]}))
 assert(scene.children.find(o=>o.name===e.r.bore)?.visible)
 log(name)
}
