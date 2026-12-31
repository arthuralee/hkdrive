import {driveStarts,resolveStart,randomStart} from './drive-starts.js'
import {regionalCanopy} from './regional-canopy.js'
import {lightRail} from './light-rail.js'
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

import {drivingMap} from './stream-map.js'
import {regionalMap} from './regions.js'
import {regionalDecks} from './decks.js'
import {regionStarts} from './regional-places.js'
import {registerNetwork} from './ramp-openings.js'
const log=(label)=>console.log(label,performance.now().toFixed(),Math.round(process.memoryUsage().rss/1e6))
let data,core
if(process.argv.includes('--stream-map')){
 globalThis.fetch=async path=>new Response(readFileSync('dist/'+path))
 ;({data,core}=await drivingMap())
}else{
 data=JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin')))
 const grid=gunzipSync(readFileSync('terrain.bin'))
 setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
 core={...data}
 await regionalMap(data,url=>readFileSync('dist/'+url))
}
log('loaded')
const net=network(data),stops=photoStops(net)
core.roads=data.roads.filter(r=>!r.regional)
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
const decks=regionalDecks(world,data,net),canopy=regionalCanopy(world,net),lrt=lightRail(world,net)
if(process.argv.includes('--autopilot')){
 const {testDrive}=await import('./autopilot-scene.mjs')
 await testDrive({scene,world,net,data,surfaceAt,ground,streets,city,viaducts,decks,cross,green,canopy,walk,tram,signs,lrt})
 process.exit(0)
}
const checkStarts=process.argv.includes('--starts')
const vehicles=checkStarts?fleet.map(spec=>[spec,contactWorld(scene,makePlayerVehicle(spec.id),surfaceAt)]):[[fleet[0],collisions]]
const failures=[]
if(checkStarts){
 let stored='invalid'
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>stored,setItem:(_,s)=>stored=s}})
 let last
 for(let i=0;i<5;i++){
  const seen=new Set()
  for(const row of driveStarts){
   const name=randomStart(net).e.r.en
   assert.notEqual(name,last)
   seen.add(name);last=name
  }
  assert.equal(seen.size,driveStarts.length)
 }
 delete globalThis.localStorage
 assert(randomStart(net))
}
if(!process.argv.includes("--photos"))for(const start of checkStarts?driveStarts:[places[0],...regionStarts]){
 const {e,t}=checkStarts?resolveStart(net,start):locate(net,start)
 const driver={...net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2),t)),e}
 equip(driver,fleet[0])
 const {x,z}=driver
 await data.areas?.prime(x,z)
 skyline(x,z)
 cross({x,z,ang:e.ang},{e},world,{cars:[]});ground(x,z);green(x,z);walk(x,z);tram(x,z,0);signs(x,z);viaducts(x,z);decks(x,z);canopy(x,z);lrt(x,z);streets(x,z,0,Infinity);city.update(x,z,5)
 if(checkStarts){
  city.update(x,z,Infinity)
  if(surfaceAt.heightAt(x,z)!==0)failures.push([start[0],'off pavement'])
  assert(net.options(e).some(next=>Math.cos(e.ang-next.ang)>.85))
 }
 for(const [spec,contact] of vehicles){
  equip(driver,spec)
  contact.refresh(x,z,false,true,e,Infinity)
  if(contact.blocked(driver,x,z,driver.ang,false))failures.push([start[0],spec.id])
 }
 log(start[0])
}

assert.deepEqual(failures,[])
if(checkStarts)console.log(driveStarts.length,'streets ×',vehicles.length,'vehicles clear')
for(const name of ['Lion Rock Tunnel','Cheung Tsing Tunnel','Tuen Mun – Chek Lap Kok Tunnel']){
 const e=net.links.find(e=>e.r.en===name&&e.r.bore&&e.r.regional)
 assert(e,name)
 const pose=net.pose(e,e.len*.5)
 assert(cross(pose,{e},world,{cars:[]}))
 assert(scene.children.find(o=>o.name===e.r.bore)?.visible)
 log(name)
}
import {regionalStops,surveyEye} from './regional-cameras.js'
import {height} from './elevation.js'
import {floorFor} from './decks.js'
import {cameraFor} from './road-review.js'
if(process.argv.includes('--photos')){
 const survey=regionalStops(net)
 assert.equal(stops.length,83)
 for(const stop of survey){
  const {e,t,profile:p}=stop
  const pos=net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2)))
  const {x,z}=pos,view=cameraFor(p,p),eye=surveyEye(stop,pos,view,height,floorFor(e))
  assert(eye.every(Number.isFinite)&&Number.isFinite(view.fov))
  ground(x,z);green(x,z);viaducts(x,z);decks(x,z);canopy(x,z);lrt(x,z);streets(x,z,0,Infinity);city.update(x,z,Infinity)
  cross({x,z,ang:e.ang},{e},world,{cars:[]});world.visible=true
  world.updateMatrixWorld(true)
  const meshes=[]
  scene.traverseVisible(o=>{if(o.isMesh)meshes.push(o)})
  assert(meshes.length>0,"No visible geometry for "+p.id)
  const folder=process.argv.find(v=>v.startsWith("--depth="))?.slice(8)
  if(folder)(await import("./survey-depth.mjs")).depthPreview(p,eye,view,meshes,folder)
  const hits=[]
  for(const yaw of [-15,0,15]){
   const angle=(view.heading+yaw)*Math.PI/180
   const ray=new T.Raycaster(new T.Vector3(...eye),new T.Vector3(Math.sin(angle),Math.tan(view.pitch*Math.PI/180),-Math.cos(angle)).normalize(),.05,4)
   const hit=ray.intersectObjects(meshes,false)[0]
   if(hit)hits.push([yaw,+hit.distance.toFixed(2),hit.object.name])
  }
  console.log('PHOTO',p.id,JSON.stringify(hits))
 }
}
