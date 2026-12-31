import {sceneryQueue} from './stream-budget.js'
import {tunnelStarts} from './tunnel-starts.js'
import {fleet} from './fleet.js'
import {keepSouthBuilding} from './match-south.js'
import {omitKowloon} from './match-kowloon.js'
import {deckStarts} from './deck-starts.js'
import {islandFootbridges} from './match-island.js'
import {streetDetails} from './street-details.js'
import {floorFor,atLevel} from './decks.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from 'three'
import {network} from './net.js'
import {places,locate} from './places.js'
import {photoStops,profiles} from './photo-roads.js'
import {contactWorld} from './contact.js'
import {medianSurface} from './medians.js'
import {setTerrain} from './elevation.js'
import {surface,foliage} from './world.js'
import {roadside} from './roadside.js'
import {landmarks} from './landmarks.js'
import {junctions} from './junctions.js'
import {trams} from './trams.js'
import {streetTiles} from './streets.js'
import {shopRecords} from './shop-records.js'
import {buildCity,unpackRetail} from './buildings.js'
import {crossing} from './tunnel.js'
import {makeVehicle,makePlayerVehicle} from './vehicles.js'

const packed=process.argv.includes('--packed')
const data=JSON.parse(packed?gunzipSync(readFileSync('dist/kowloon.bin')):readFileSync('data.json'))
const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
// The climb crosses stacked roads near Mount Kellett. Use the same
// graph and elevation fit as main.js, keeping core scenery in this test.
let graph=data
if(packed&&process.argv.includes('--peak')){
 const {setRegionalTerrain}=await import('./elevation.js')
 const read=name=>gunzipSync(readFileSync('dist/'+name+'.bin'))
 const region=JSON.parse(read('regional-roads')),dem=read('regional-terrain')
 setRegionalTerrain(new Int16Array(dem.buffer,dem.byteOffset,dem.length/2))
 graph={...data}
 for(const k of ['roads','signals','bans'])graph[k]=data[k].concat(region[k])
}
const net=network(graph),stops=photoStops(net)
if(graph!==data){
 data.roads=graph.roads.filter(r=>!r.regional)
 const {registerNetwork}=await import('./ramp-openings.js')
 registerNetwork(data,net)
}
assert.equal(stops.length,profiles.length)
for(const field of ['road','url'])assert.equal(new Set(profiles.map(p=>p[field])).size,profiles.length)
for(const stop of stops){
 const p=stop.profile
 assert(stop.d<55&&stop.e.r.en===p.road,p.road)
 assert.equal(new URL(p.url).protocol,'https:')
 assert(p.features.length>=3&&p.note&&p.spot&&p.sign.length===2,p.road)
 for(const c of [p.wall,p.glass,p.accent])assert(/^#[\da-f]{6}$/i.test(c))
 if(p.latitude!=null){
  assert.equal(p.x,(p.longitude-114.17)*103034)
  assert.equal(p.z,(22.31-p.latitude)*110740)
  assert(stop.d<33,p.road+' camera position from the playable lane')
 }
}
console.log(profiles.length+' photo sources, road positions and scenery profiles checked')
if(!process.argv.includes('--scene'))process.exit(0)
// Geometry smoke test without a GPU. No image assertions use this mock canvas.
const ctx=new Proxy({measureText:()=>({width:80}),getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get(t,k){return t[k]??(()=>{})}})
globalThis.document={createElement:()=>({width:1,height:1,getContext:()=>ctx})}
const world=new T.Group(),scene=new T.Scene()
scene.add(world)
if(process.argv.includes('--stream-map')){
 const {surfaceStream}=await import('./surface-stream.js')
 data.areas=surfaceStream(JSON.parse(gunzipSync(readFileSync('dist/stream/areas.bin'))),async id=>readFileSync('dist/stream/area-'+id+'.bin'))
 data.regionalChunk=data.areas.chunk
 data.chunks=[]
}
const ground=surface(world,data),green=foliage(world,data.canopy),streets=streetTiles(world,data)
const walk=junctions(world,{...data,bridges:islandFootbridges(data.bridges)}),tram=trams(world,data,net),signs=roadside(world,data,stops)
const viaducts=streetDetails(world,data,stops,net)
const omitted=landmarks(world,data)
for(const b of omitKowloon(data,stops))omitted.add(b)
const city=buildCity(world,data.buildings.filter(b=>!omitted.has(b)&&keepSouthBuilding(b)),data.roads.filter(r=>!r.tunnel),packed?{retail:unpackRetail(data)}:{signals:data.signals,records:shopRecords})
const cross=crossing(scene,data),hero=process.argv.includes('--taxi')?makePlayerVehicle('taxi'):makeVehicle('player'),surfaceAt=medianSurface(net,data),collisions=contactWorld(scene,hero,surfaceAt)
let total=0,blocked=[],worst=0
import {comparisonViews} from './comparisons.js'
import {cityViews,junctionViews} from './city-views.js'
const views=cityViews(net)
import {sources} from './street-photos.js'
// CPU-only streaming benchmark. Traverse dense districts in half-metre
// increments and omit the first 50 m after each teleport from timings.
if(process.argv.includes('--stream')){
 const stats={}
 function measure(k,fn){
  const before=performance.now()
  fn()
  ;(stats[k]??=[]).push(performance.now()-before)
 }
 const stream=sceneryQueue([
  (x,z,t,ms)=>measure('streets',()=>streets(x,z,0,ms)),
  (x,z,t,ms)=>measure('buildings',()=>city.update(x,z,1,ms)),
  (x,z,t,ms)=>measure('ground',()=>ground(x,z,1,ms))
 ])
 const samples=[]
 for(const [x1,z1,x2,z2] of [[1510,3310,750,3340],[-1300,3110,-1860,3130],[32,-405,-70,-1140]]){
  const length=Math.hypot(x2-x1,z2-z1)
  await data.areas?.prime(x1,z1)
  for(let t=0;t<length;t+=.5){
   const x=x1+(x2-x1)*t/length,z=z1+(z2-z1)*t/length
   const e=net.nearest(x,z,0,e=>!e.r.tunnel&&!e.r.deck,net.around(x,z))?.e
   if(!e)continue
   const before=performance.now()
   if(data.areas)measure('prefetch',()=>data.areas.update(x,z,Math.atan2(x2-x1,z1-z2),30))
   stream(x,z,0,1/60,before)
   measure('other',()=>{green(x,z);walk(x,z);tram(x,z,0);signs(x,z);viaducts(x,z)})
   measure('contacts',()=>collisions.refresh(x,z,false,false,e,1.25))
   if(t>=50)samples.push(performance.now()-before)
   else for(const k in stats)stats[k].pop()
   if(data.areas&&t%10===0)await new Promise(r=>setImmediate(r))
  }
 }
 assert(samples.length>3500)
 stats.sum=samples
 console.log(samples.length,'updates (ms), excludes GPU, UI and driving physics')
 for(const [key,v] of Object.entries(stats)){
  v.sort((a,b)=>a-b)
  const quantile=p=>+v[Math.floor(v.length*p)].toFixed(2)
  console.log(key,'p98, p99, max, >8ms, >16ms',quantile(.98),quantile(.99),
   +v.at(-1).toFixed(2),v.filter(n=>n>8).length,v.filter(n=>n>16).length)
 }
 process.exit(0)
}
if(process.argv.includes('--compare')){
 const used=new Set()
 world.traverse(mesh=>{
  if(!mesh.userData.source)return
  const key=mesh.userData.source
  used.add(key)
  const {sourceUV:uv,position}=mesh.geometry.attributes
  assert.equal(uv.count,position.count)
  for(let i=0;i<uv.count;i++){
   const z=uv.getZ(i),x=uv.getX(i)/z,y=uv.getY(i)/z
   assert(z>0&&x>=0&&x<=1&&y>=0&&y<=1,'Invalid projective crop for '+mesh.name)
  }
 })
 assert.deepEqual(used,new Set(Object.keys(sources)))
 for(const key of used){
  const file='shop-photos/'+key+'.webp',bytes=readFileSync(file)
  assert.equal(bytes.toString('ascii',8,12),'WEBP')
  if(packed)assert(bytes.equals(readFileSync('dist/'+file)),file)
 }
}

// Trace through the full streamed scenery. A correctly placed camera can
// still land behind a shop wall, footbridge, tree or bus shelter.
function inspectCamera({view:{eye,aim,fov},key}){
 const source=sources[key],aspect=source?source.size[0]/source.size[1]:16/9
 const cam=new T.PerspectiveCamera(fov,aspect,.16,150)
 cam.position.fromArray(eye);cam.lookAt(...aim);cam.updateMatrixWorld()
 world.updateMatrixWorld(true)
 const meshes=[],sphere=new T.Sphere()
 world.traverseVisible(o=>{
  if(!o.isMesh)return
  const g=o.isInstancedMesh?o:o.geometry
  if(!g.boundingSphere)g.computeBoundingSphere()
  sphere.copy(g.boundingSphere).applyMatrix4(o.matrixWorld)
  if(sphere.distanceToPoint(cam.position)<85)meshes.push(o)
 })
 const rc=new T.Raycaster()
 let hits=0
 // A thin, foreshortened fascia can fall between the seven storefront
 // samples. Resolve the approach more finely on both sides of the horizon.
 const steps=source?3:10
 for(let i=-steps;i<=steps;i++)for(const j of (source?[-2,-1,0,1,2]:[-1,-.75,-.5,-.25,0,.25,.5])){
  rc.setFromCamera({x:i*.75/steps,y:j*.34},cam)
  const subject=rc.intersectObjects(meshes,false)[0]?.object
  if(source?subject?.userData.source===key:
     key.startsWith('justice-')?subject?.userData.deck:['Slab','Abutment'].includes(subject?.name))hits++
 }
 console.log(key,'visible samples',hits)
 assert(hits>=(source?4:2),'Obscured comparison at '+key)
}
const samples=process.argv.includes('--compare')?Object.values(comparisonViews(net)).flat():process.argv.includes('--junctions')?junctionViews(net,city.userData.retail):process.argv.includes('--city')?[...views.shops,...views.skyline]:process.argv.includes('--portals')?tunnelStarts(net):process.argv.includes('--peak')?[]:process.argv.includes('--raised')?[]:process.argv.includes('--drive')?[]:process.argv.includes('--all')?[...stops,...deckStarts(net),...places.map(p=>locate(net,p))]:stops
for(const n of samples){
 const {e,t}=n
 const p={e,spec:process.argv.includes('--taxi')?fleet[0]:undefined,...net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2))),v:5,len:4.63,side:0,spin:0}
 const {x,z}=p
 ground(x,z);green(x,z);streets(x,z,0);city.update(x,z,5);walk(x,z);tram(x,z,0);signs(x,z);viaducts(x,z)
 const under=cross(p,n,world,{cars:[]})
 if(n.view?.eye)inspectCamera(n)
 const start=performance.now()
 collisions.refresh(x,z,under,true,e)
 const elapsed=performance.now()-start
 const init=collisions.blocked(p,x,z,p.ang,under)
 if(init)blocked.push(n.key||n.profile?.road||e.r.en)
 const t0=performance.now()
 for(let j=0;j<30;j++){
  const prev={...p}
  p.x+=e.dx*.065;p.z+=e.dz*.065
  collisions.move(p,prev,under,1/75)
 }
 const dt=(performance.now()-t0)/30
 total+=dt;worst=Math.max(worst,dt)
 console.log(n.profile?.road||e.r.en,init?'BLOCKED':'ok',Math.hypot(p.x-x,p.z-z).toFixed(2),elapsed.toFixed(1),dt.toFixed(3))
}
if(samples.length)console.log('Blocked starts',blocked,'avg/max ms',total/samples.length,worst)
assert.equal(blocked.length,0)

if(process.argv.includes('--drive')){
 function load(x,z){
  ground(x,z);green(x,z);streets(x,z,0);city.update(x,z,5);walk(x,z);tram(x,z,0);signs(x,z);viaducts(x,z)
 }
 let failures=0
 for(const [x,z,inward] of [[1091.82,1092.61,true],[1322.13,2915.56,true],[1082.03,1095.89,false],[1333.98,2922.32,false]]){
  load(x,z)
  const {e,t}=net.nearest(x,z,null,e=>e.r.tunnel)
  let q,failed=false
  for(let i=-32;i<=32;i+=.1){
   const pose=net.pose(e,t+i,net.lane(e,0))
   const under=inward?i>=0:i<=0
   cross(pose,{e:{r:{tunnel:under,en:'Cross-Harbour Tunnel'}}},world,{cars:[]})
   collisions.refresh(pose.x,pose.z,under,i===-32)
   const p={v:8,len:4.63,side:0,spin:0,...q,...pose}
   const impact=collisions.move(p,q||pose,under,1/80)
   if(impact>0||Math.hypot(pose.x-p.x,pose.z-p.z)>.03){
    console.log('Blocked at portal',x,z,i,pose,impact)
    failed=true;failures++;break
   }
   q=p
  }
  if(!failed)console.log('Portal clear',x,z)
 }
 // Drive from an actual road across a low urban pavement and back.
 const stop=stops[0]
 load(stop.x,stop.z)
 cross(stop,stop,world,{cars:[]})
 let success=false
 for(const e of net.around(stop.x,stop.z).filter(e=>e.r.en==='Nathan Road'&&e.len>8)){
  if(success)break
  for(let offset=2;offset<e.len;offset+=2){
   const start=net.pose(e,offset,0)
   collisions.refresh(start.x,start.z,false,true)
   const p={...start,v:6,side:0,len:4.63,spin:0,ang:e.ang-Math.PI/2}
   let peak=0,hit=false
   const n=Math.ceil((e.r.w/2+2.55)/.075)
   for(let i=0;i<2*n;i++){
    const prev={...p},direction=i<n?1:-1
    p.x+=direction*e.dz*.075;p.z-=direction*e.dx*.075
    if(collisions.move(p,prev,false,1/80)||Math.hypot(p.x-prev.x,p.z-prev.z)<.074){hit=true;break}
    peak=Math.max(peak,p.lift)
   }
   if(!hit&&peak>.127&&p.lift<.003){
    success=true
    console.log('Nathan Road sidewalk round trip',start,'lift',peak,'distance each way',n*.075)
    break
   }
  }
 }
 assert(success)
 assert.equal(failures,0)
}

if(process.argv.includes('--raised')){
 assert.equal(deckStarts(net).length,4)
 let samples=0,levelErrors=0,last,fail=new Set()
 // Probe the lower road, including the width of the overhanging structure.
 const lower = new Set([1204074027,863710750,85392444,501135808,882502505])
 let below=0
 const ways=new Set()
 for(const e of net.links){
  if(!(lower.has(e.r.id)||(e.r.deck&&['Magazine Gap Road','Cotton Tree Drive','Harcourt Road Flyover','Harcourt Road','Garden Road','Robinson Road','May Road'].includes(e.r.en))||(e.r.en==='Lung Wo Road'&&e.a.x>-535&&e.a.x<-300)))continue
  ways.add(e.r.id)
  for(let t=0;t<e.len;t+=1.5){
   const p={e,...net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2))),v:7,len:4.63,side:0,spin:0}
   const {x,z,ang}=p
   if(!last||Math.hypot(last.x-x,last.z-z)>62){
    ground(x,z);green(x,z);streets(x,z,0);city.update(x,z,5);walk(x,z);tram(x,z,0);signs(x,z);viaducts(x,z)
    last=p
   }
   collisions.refresh(x,z,false)
   const q=atLevel(net,p,e,net.driveable(x,z,e))
   if(!q||Math.abs(floorFor(q.e)(x,z)-floorFor(e)(x,z))>1.6)levelErrors++
   samples++
   if(lower.has(e.r.id))below++
   if(collisions.blocked(p,x,z,ang,false)&&!fail.has(e.r.id)){
    console.log('Blocked',e.r.en,e.r.id,x.toFixed(2),z.toFixed(2),floorFor(e)(x,z).toFixed(2))
    fail.add(e.r.id)
   }
  }
 }
 console.log('Raised roads and Tamar',ways.size,'ways',samples,'samples including',below,'lower road positions',levelErrors,'level errors',fail.size,'obstructions')
 assert.equal(levelErrors,0)
 assert.equal(fail.size,0)
}

if(process.argv.includes('--peak')){
 const {climb}=await import('./peak-check.js')
 climb({scene,net,hero,collisions,surfaceAt,load(x,z){
  ground(x,z);green(x,z);streets(x,z,0);city.update(x,z,5);walk(x,z);tram(x,z,0);signs(x,z);viaducts(x,z)
 }},process.argv.includes('--traffic'))
}
