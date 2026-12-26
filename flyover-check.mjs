import {keepSouthBuilding} from './match-south.js'
import {omitKowloon} from './match-kowloon.js'
import {islandFootbridges} from './match-island.js'
import {streetDetails} from './street-details.js'
import {floorFor,roadY,atLevel} from './decks.js'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from 'three'
import {journeys,itinerary} from './journeys.js'
import {network,wrap} from './net.js'
import {photoStops} from './photo-roads.js'
import {contactWorld,tyreContact} from './contact.js'
import {medianSurface} from './medians.js'
import {setTerrain} from './elevation.js'
import {environment,surface,foliage} from './world.js'
import {roadside} from './roadside.js'
import {landmarks} from './landmarks.js'
import {junctions} from './junctions.js'
import {trams} from './trams.js'
import {streetTiles} from './streets.js'
import {shopRecords} from './shop-records.js'
import {buildCity} from './buildings.js'
import {crossing} from './tunnel.js'
import {fleet,equip} from './fleet.js'
import {dent} from './damage.js'
import {advance} from './dynamics.js'
import {makeVehicle,makePlayerVehicle} from './vehicles.js'

const data=JSON.parse(readFileSync('data.json'))
const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const net=network(data),stops=photoStops(net)
// Geometry smoke test without a GPU. No image assertions use this mock canvas.
const ctx=new Proxy({measureText:()=>({width:80}),getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get(t,k){return t[k]??(()=>{})}})
globalThis.document={createElement:()=>({width:1,height:1,getContext:()=>ctx})}
const world=new T.Group(),scene=new T.Scene()
scene.add(world)
environment(scene,world,data)
const ground=surface(world,data),green=foliage(world,data.canopy),streets=streetTiles(world,data)
const walk=junctions(world,{...data,bridges:islandFootbridges(data.bridges)}),tram=trams(world,data,net),signs=roadside(world,data,stops)
const viaducts=streetDetails(world,data,stops,net)
const omitted=landmarks(world,data)
for(const b of omitKowloon(data,stops))omitted.add(b)
const city=buildCity(world,data.buildings.filter(b=>!omitted.has(b)&&keepSouthBuilding(b)),data.roads.filter(r=>!r.tunnel),{signals:data.signals,records:shopRecords})
const spec=fleet.find(v=>process.argv.includes('--vehicle='+v.id))
const landings=process.argv.includes('--landings')
const allRoads=process.argv.includes('--all-roads')
const cross=crossing(scene,data),hero=spec?makePlayerVehicle(spec.id):makeVehicle('player'),surfaceAt=medianSurface(net,data)

// Bucket travel by position so all lanes share the same streamed geometry and BVH.
const option=(name,fallback)=>process.argv.find(arg=>arg.startsWith('--'+name+'='))?.split('=')[1]??fallback
const spacing=Number(option('step',.5)),tileSize=54
const poseOnly=process.argv.includes('--pose-only')
assert(spacing>0&&spacing<=2)
const output=option('output','/tmp/flyover-check.json')
const limit=Number(option('tiles',Infinity))
const selected=new Set(option('ways','').split(',').filter(Boolean).map(Number))
if(process.argv.includes('--journeys')){
 for(const [i] of journeys.entries())for(const {e} of itinerary(net,i).spans)
  if(!e.r.tunnel)selected.add(e.r.id)
 assert(selected.size>0)
}
const tiles=new Map(),ways=new Map()
let contact
const collisions=contactWorld(scene,hero,surfaceAt,{
 onContact(mesh,triangle,p){
  const color=mesh.material?.color?.getHexString()
  const root=[]
  for(let o=mesh;o&&o!==scene;o=o.parent)if(o.name)root.unshift(o.name)
  contact??={
   mesh:mesh.name||mesh.geometry.type,
   root,color,deck:!!mesh.userData.deck,triangle,x:p.x,z:p.z,angle:p.ang
  }
 }
})

function lanes(e){
 const {lanes,one}=e.r
 if(one)return Array.from({length:lanes},(_,i)=>net.lane(e,i))
 if(lanes===1)return [0]
 // The left-hand side of a two-way way is its positive lateral axis.
 const count=e.rev?Math.ceil(lanes/2):Math.floor(lanes/2)
 if(!e.r.deck)return Array.from({length:count},(_,i)=>(i+.5)*e.r.w/(2*count))
 const first=lanes%2?(e.rev?0:1):.5
 return Array.from({length:count},(_,i)=>(i+first)*e.r.w/lanes)
}

function offsetAt(e,off,neighbor){
 if(!neighbor)return [off*e.dz,-off*e.dx]
 const k=off/Math.max(1.45,1+e.dx*neighbor.dx+e.dz*neighbor.dz)
 return [(e.dz+neighbor.dz)*k,-(e.dx+neighbor.dx)*k]
}

function drive(e,t,off){
 const u=t/e.len,turn=Math.min(2.4,e.len/2)
 const [ax,az]=offsetAt(e,off,e.before),[bx,bz]=offsetAt(e,off,e.after)
 return {
  x:e.a.x+t*e.dx+ax+(bx-ax)*u,
  z:e.a.z+t*e.dz+az+(bz-az)*u,
  ang:e.ang+
   (e.before?wrap(e.before.ang-e.ang)*.5*Math.max(0,1-t/turn):0)+
   (e.after?wrap(e.after.ang-e.ang)*.5*Math.max(0,1-(e.len-t)/turn):0)
 }
}

function queue(e,kind,start=0,end=e.len){
 const id=e.r.id
 if(!ways.has(id))ways.set(id,{id,name:e.r.en||e.r.name||'',kind,samples:0,obstructions:0,levelErrors:0,lanes:{},failures:[]})
 for(const [lane,off] of lanes(e).entries()){
  const n=Math.max(1,Math.ceil((end-start)/spacing))
  let previous
  for(let i=0;i<=n;i++){
   const t=start+(end-start)*i/n
   const {x,z}=drive(e,t,off)
   const tx=Math.floor(x/tileSize),tz=Math.floor(z/tileSize),key=tx+','+tz
   if(!tiles.has(key))tiles.set(key,{tx,tz,runs:[]})
   if(previous?.key===key){previous.last=i;continue}
   previous={key,e,lane,off,n,start,end,first:i,last:i,kind}
   tiles.get(key).runs.push(previous)
  }
 }
}

const canonical=new Set(net.links.filter(e=>e.r.one||e.rev))
const isFlyover=r=>r.deck||/\bFlyover\b/i.test(r.en)||r.en==='Ap Lei Chau Bridge'
const lowerSpans=new Map()
for(const e of canonical){
 if(e.r.deck)continue
 const next=e.b.out.find(f=>f.r===e.r&&f.b!==e.a)
 if(next){
  e.after=next
  next.before=e
  if(next.rev&&e.rev){
   next.rev.after=e.rev
   e.rev.before=next.rev
  }
 }
}
for(const e of canonical){
 if(e.r.tunnel||(selected.size?!selected.has(e.r.id):!allRoads&&!isFlyover(e.r)))continue
 if(landings&&(!e.r.deck||Math.min(e.a.apron,e.b.apron)>36))continue
 const kind=e.r.deck?'deck':isFlyover(e.r)?'flyover':'lower'
 queue(e,kind)
 if(e.rev)queue(e.rev,kind)
 if(allRoads||!e.r.deck||process.argv.includes('--deck-only'))continue
 for(let t=0;t<=e.len;t+=Math.min(e.len/2,6)){
  const x=e.a.x+t*e.dx,z=e.a.z+t*e.dz
  for(const f of net.around(x,z)){
   if(f.r===e.r||f.r.tunnel)continue
   const s=Math.max(0,Math.min(f.len,(x-f.a.x)*f.dx+(z-f.a.z)*f.dz))
   const px=f.a.x+s*f.dx,pz=f.a.z+s*f.dz
   const reach=(e.r.w+f.r.w)/2+2.5
   if(Math.hypot(x-px,z-pz)>reach||!landings&&roadY(e,x,z)-roadY(f,px,pz)<1.25)continue
   // The swept lane width, including edge and skew crossings, extends past
   // the centreline intersection. Check the nearby approach and exit too.
   const a=Math.max(0,s-reach),b=Math.min(f.len,s+reach)
   if(b-a<.05)continue
   if(!lowerSpans.has(f))lowerSpans.set(f,[])
   lowerSpans.get(f).push([a,b])
  }
 }
}
for(const [e,spans] of lowerSpans){
 // Deck ways are already driven for their entire length on every lane.
 if((!landings||e.landing)&&ways.has(e.r.id)&&ways.get(e.r.id).kind!=='lower')continue
 spans.sort((a,b)=>a[0]-b[0])
 let [a,b]=spans[0]
 for(const [u,v] of spans.slice(1).concat([[Infinity,Infinity]])){
  if(u<=b){b=Math.max(b,v);continue}
  queue(e,'lower',a,b)
  if(e.rev)queue(e.rev,'lower',e.len-b,e.len-a)
  a=u;b=v
 }
}

function load(x,z){
 ground(x,z);green(x,z);streets(x,z,0);city.update(x,z,1)
 walk(x,z);tram(x,z,0);signs(x,z);viaducts(x,z)
 cross({x,z},{e:{r:{}}},world,{cars:[]})
}

// Recreate the reported diagonal crossing at the Tai Hang flyover. Testing
// the road centrelines alone misses the change of support at the median.
function moreton(){
 const origin=net.links.find(e=>e.r.id===569668760)
 const direction=net.links.find(e=>e.r.id===569668761).ang
 const bridge=net.links.find(e=>e.r.id===46615959)
 load(origin.a.x,origin.a.z)
 collisions.refresh(origin.a.x,origin.a.z,false,true,origin)
 let traversals=0,samples=0
 for(const damaged of [false,true]){
  if(damaged){
   dent(hero,spec,new T.Vector3(.8,.28,-2.3),21)
   dent(hero,spec,new T.Vector3(-.8,.2,2.3),12)
   assert(hero.userData.damage>=90)
   collisions.setPlayer(hero)
  }
  for(const turn of [0,.18,.39]){
   for(let side=-3.25;side<=2.75;side+=.25){
    const ang=direction+turn
    const axis={a:origin.a,dx:Math.sin(ang),dz:-Math.cos(ang),ang}
    const p={...net.pose(axis,-19,side),e:origin}
    equip(p,spec,hero.userData.damage||0)
    p.v=22
    // Stop the straight trace before the real pier on the far pavement.
    for(let i=0;i<180;i++){
     const prev=advance(p,1/90,0,true,false,false)
     const q=atLevel(net,p,p.e,net.driveable(p.x,p.z,p.e))
     assert(q&&!q.e.r.deck,'Street vehicle jumped onto the flyover')
     p.e=q.e
     const hit=collisions.move(p,prev,false,1/90)
     assert.equal(hit,0,'Unexpected contact at '+p.x+','+p.z)
     samples++
     if(p.x>1937)break
    }
    assert(p.x>1937&&p.v>15)
    traversals++
   }
  }
 }
 assert(bridge.r.deck)
 console.log('Moreton Terrace',traversals,'angled taxi crossings,',samples,'physics steps, no deck jumps or stops')
}
if(process.argv.includes('--moreton')){
 assert.equal(spec?.id,'taxi')
 moreton()
 process.exit(0)
}

const report={vehicle:spec?.id,allRoads,spacing,poseOnly,tiles:tiles.size,processed:0,samples:0,obstructions:0,levelErrors:0,ways:[...ways.values()].sort((a,b)=>a.id-b.id)}
const ordered=[...tiles.values()].sort((a,b)=>Math.floor(a.tz/5)-Math.floor(b.tz/5)||
 (Math.floor(a.tz/5)%2?b.tx-a.tx:a.tx-b.tx)||a.tz-b.tz)
console.log('Audit planned',ways.size,'ways',tiles.size,'tiles')
const started=performance.now()
for(const {tx,tz,runs} of ordered.slice(0,limit)){
 const x=(tx+.5)*tileSize,z=(tz+.5)*tileSize
 load(x,z)
 collisions.refresh(x,z,false,true)
 for(const {e,lane,off,n,start,end,first,last,kind} of runs){
  const way=ways.get(e.r.id)
  const direction=canonical.has(e)?'forward':'reverse'
  const coverage=way.lanes[direction+':'+lane]??={samples:0,obstructions:0,levelErrors:0}
  let previous
  for(let i=first;i<=last;i++){
   const t=start+(end-start)*i/n
   const target=drive(e,t,off)
   const p={...target,e,spec,len:spec?.len||4.63,v:8,side:0,spin:0,patches:previous?.patches,lift:previous?.lift,pitch:previous?.pitch,roll:previous?.roll}
   contact=null
   let blocked
   if(previous&&!poseOnly){
    const dt=Math.hypot(target.x-previous.x,target.z-previous.z)/p.v
    const impact=collisions.move(p,previous,false,dt)
    blocked=impact>0||Math.hypot(target.x-p.x,target.z-p.z)>.02||Math.abs(wrap(target.ang-p.ang))>.02
    // Retry from the lane centre after recording a blockage so one
    // obstacle cannot prevent the remaining road from being checked.
    Object.assign(p,target)
   }else{
    if(!e.r.deck)tyreContact(surfaceAt,p,false,previous?spacing/8:1)
    blocked=collisions.blocked(p,p.x,p.z,p.ang,false)
   }
   const y=floorFor(e)(p.x,p.z)
   let level
   if(i%Math.max(1,Math.round(2/spacing))===0){
    const q=atLevel(net,p,e,net.driveable(p.x,p.z,e))
    const delta=q?floorFor(q.e)(p.x,p.z)-y:null
    if(delta===null||Math.abs(delta)>1.6)level={otherWay:q?.e.r.id,delta}
   }
   if(blocked||level){
    const failure={kind,direction,lane,edge:e.id,t,x:p.x,y,z:p.z,angle:p.ang,contact,level}
    const lastFailure=way.failures.at(-1)
    if(!lastFailure||lastFailure.edge!==e.id||lastFailure.lane!==lane||
       lastFailure.contact?.mesh!==contact?.mesh||t-lastFailure.end>spacing*1.02||
       !!lastFailure.level!==!!level){
     way.failures.push({...failure,end:t,count:1})
    }else{lastFailure.end=t;lastFailure.count++}
   }
   way.samples++;coverage.samples++;report.samples++
   if(blocked){way.obstructions++;coverage.obstructions++;report.obstructions++}
   if(level){way.levelErrors++;coverage.levelErrors++;report.levelErrors++}
   previous=p
  }
 }
 report.processed++
 if(report.processed%50===0)console.log('Progress',report.processed+'/'+report.tiles,report.samples,'poses',report.obstructions,'obstructions',((performance.now()-started)/1000).toFixed(1)+'s')
 if(report.processed%250===0)writeFileSync(output+'.partial',JSON.stringify(report))
}
writeFileSync(output,JSON.stringify(report))
console.log('Audit completed',report.processed+'/'+report.tiles,report.samples,'poses',report.obstructions,'obstructions',report.levelErrors,'level errors',output)
process.exitCode=report.obstructions||report.levelErrors?1:0
