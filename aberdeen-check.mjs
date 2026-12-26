import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Object3D,Group,Scene} from 'three'
import {aberdeenAlignment} from './aberdeen.js'
import {contactWorld} from './contact.js'
import {atLevel,floorFor} from './decks.js'
import {setTerrain,height} from './elevation.js'
import {incline,seat} from './grade.js'
import {medianSurface} from './medians.js'
import {network} from './net.js'
import {locate,places} from './places.js'
import {crossing} from './tunnel.js'
import {makeVehicle} from './vehicles.js'
import {foliage,surface} from './world.js'
import {streetTiles} from './streets.js'
import {streetDetails} from './street-details.js'
import {shopRecords} from './shop-records.js'
import {buildCity} from './buildings.js'
import {keepSouthBuilding} from './match-south.js'
import {omitKowloon} from './match-kowloon.js'
import {islandFootbridges} from './match-island.js'
import {landmarks} from './landmarks.js'
import {junctions} from './junctions.js'
import {roadside} from './roadside.js'
import {trams} from './trams.js'
import {photoStops} from './photo-roads.js'

const terrain=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(terrain.buffer,terrain.byteOffset,terrain.length/2))
const data=JSON.parse(readFileSync(process.argv[2]||'data.json'))
const net=network(data)
const roads=data.roads.filter(r=>r.bore?.startsWith('aberdeen-'))
assert.equal(roads.length,2)

const ctx=new Proxy({measureText:()=>({width:80}),getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get(t,k){return t[k]??(()=>{})}})
globalThis.document={createElement(){return {getContext(){return ctx}}}}
const scene=new Scene(),world=new Group(),hero=makeVehicle('player',0xe02c19)
scene.add(world,hero)
const stops=photoStops(net),show=crossing(scene,data)
const ground=surface(world,data),green=foliage(world,data.canopy)
const streets=streetTiles(world,data),details=streetDetails(world,data,stops,net)
const walk=junctions(world,{...data,bridges:islandFootbridges(data.bridges)})
const tram=trams(world,data,net),signs=roadside(world,data,stops)
const omitted=landmarks(world,data)
for(const b of omitKowloon(data,stops))omitted.add(b)
const city=buildCity(world,data.buildings.filter(b=>!omitted.has(b)&&keepSouthBuilding(b)),data.roads.filter(r=>!r.tunnel),{signals:data.signals,records:shopRecords})
function load(x,z){
 ground(x,z);green(x,z);streets(x,z,0);city.update(x,z,5);walk(x,z);tram(x,z,0);signs(x,z);details(x,z)
}
const detector=contactWorld(scene,hero,medianSurface(net,data))
const seatModel=new Object3D()
const starts=places.filter(p=>p[0].startsWith('Aberdeen Tunnel (')).map(p=>locate(net,p))
assert.equal(starts.length,2)
assert(starts.every(q=>q&&!q.e.r.tunnel))

for(const road of roads){
 const {portals,length}=aberdeenAlignment(road)
 const tube=net.links.filter(e=>e.r===road),tubeModel=scene.getObjectByName(road.bore)
 const before=net.links.find(e=>e.b===tube[0].a&&e.r.id===portals[0].approach)
 const after=net.links.find(e=>e.a===tube.at(-1).b&&e.r.id===portals[1].approach)
 assert(before&&after)
 assert(net.options(before).includes(tube[0]))
 assert(net.options(tube.at(-1)).includes(after))
 assert(length>1900&&length<2100)
 const start=starts.find(q=>net.route(q,{e:tube[0],...tube[0].a,t:0})?.len<100)
 assert(start,road.bore+' has no direct entrance spawn')
 const route=net.route(start,{e:after,...net.pose(after,2,0),t:2})
 const surfaceCar={e:before,model:new Object3D()},tunnelCar={e:tube[0],model:new Object3D()}
 const traffic={cars:[surfaceCar,tunnelCar]}
 const distant=locate(net,places[0])
 show(distant,distant,world,traffic)
 assert(!tubeModel.visible&&!tunnelCar.model.visible&&world.visible)
 show(start,start,world,traffic)
 assert(tubeModel.visible&&tunnelCar.model.visible&&world.visible)
 assert.deepEqual(route.path.filter(e=>e.r.tunnel),tube)
 assert(Math.abs(floorFor(before)(...road.p[0])-floorFor(tube[0])(...road.p[0]))<.015)
 assert(Math.abs(floorFor(after)(...road.p.at(-1))-floorFor(tube.at(-1))(...road.p.at(-1)))<.015)
 const main=tube.reduce((a,b)=>a.len>b.len?a:b)
 const core=net.pose(main,main.len/2,0)
 assert(height(core.x,core.z)-floorFor(main)(core.x,core.z)>50)
 for(const lane of [0,1]){
  let current=before,maxGrade=0,count=0,lastSolid,previous
  for(const e of [before,...tube,after]){
   const n=Math.ceil(e.len/2)
   for(let i=0;i<n;i++){
    const t=e.len*(i+.25)/n,p={...net.pose(e,t,net.lane(e,lane)),len:4.63,v:14,side:0,spin:0}
    const found=atLevel(net,p,current,net.driveable(p.x,p.z,current))
    assert(found&&found.e.r===e.r,`${road.bore} wrong lane at ${e.r.id}+${t.toFixed(3)}: ${found?.e.r.id}`)
    current=p.e=found.e
    const under=show(p,found,world,traffic)
    assert.equal(under,e.r===road)
    assert(tubeModel.visible&&world.visible&&surfaceCar.model.visible&&tunnelCar.model.visible)
    const floor=floorFor(current)
    const slope=incline(p,floor,1.45)
    if(under)maxGrade=Math.max(maxGrade,Math.abs(slope))
    const y=seat(seatModel,p,under)
    assert(Number.isFinite(y)&&y>=20&&y<=33)
    if(!under)load(p.x,p.z)
    detector.refresh(p.x,p.z,under,lastSolid!==under,current)
    assert(!detector.blocked(p,p.x,p.z,p.ang,under),`collision at ${e.r.id}+${t.toFixed(3)} lane ${lane}`)
    if(previous){
     const expected={x:p.x,z:p.z}
     const impact=detector.move(p,previous,under,1/30)
     assert(!impact&&Math.hypot(p.x-expected.x,p.z-expected.z)<.05,
      `blocked sweep at ${e.r.id}+${t.toFixed(3)} lane ${lane}`)
    }
    previous={x:p.x,z:p.z,ang:p.ang}
    if(under)count++
    lastSolid=under
   }
  }
  assert(count>950&&maxGrade<.075)
  const wall={...net.pose(main,main.len/2,road.w/2-.18),e:main}
  show(wall,{e:main},world,{cars:[]})
  detector.refresh(wall.x,wall.z,true,true,main)
  assert(detector.blocked(wall,wall.x,wall.z,wall.ang,true),'Tunnel wall must be solid')
 }
 console.log(road.bore,Math.round(length)+' m', 'two lanes, two connected portals, solid walls')
}
