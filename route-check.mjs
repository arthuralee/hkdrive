import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {network} from './net.js'
import {setTerrain} from './elevation.js'
import {journeys,itinerary} from './journeys.js'
import {verticalStep} from './flight.js'
import {roadPose} from './grade.js'
import {atLevel,playerLevel,contactFloor,floorFor} from './decks.js'
import {crossing} from './tunnel.js'
import {checkPortal} from './portal-view-check.mjs'
import {Scene,Group} from 'three'

const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const data=JSON.parse(readFileSync('data.json'))
const net=network(data)
const scene=new Scene(),world=new Group()
scene.add(world)
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})}
const selectTunnel=crossing(scene,data)
const report=[],physics=process.argv.includes('--flight')
assert.equal(journeys.length,20)
let views=0
function checkExit(trip){
 const street=trip.sample(trip.exit+8)
 const approach=trip.sample(trip.entry-18)
 if(trip.crossing!=='Cross-Harbour Tunnel'){
  selectTunnel(approach,approach,world,{cars:[]})
  assert.equal(world.userData.entrance?.id,trip.sample(trip.entry+1).e.r.bore,
    'Missing or incorrect view into '+trip.crossing+' from '+trip.from)
 }
 for(const back of [6,12,19,25,45,66,100,140]){
  const p=trip.sample(trip.exit-back)
  assert(selectTunnel(p,p,world,{cars:[]}))
  checkPortal(scene,world,p,street,true)
  const enter=trip.sample(trip.entry+back)
  assert(selectTunnel(enter,enter,world,{cars:[]}))
  checkPortal(scene,world,enter,approach,false)
  views+=2
 }
}
const observations=[]
for(const [i] of journeys.entries()){
 const trip=itinerary(net,i)
 const {from,to,distance,entry,exit,crossing,spans}=trip
 const row={number:i+1,from,to,crossing,metres:Math.round(distance),entry:Math.round(entry),exit:Math.round(exit),poses:0,decks:0,tunnel:0,failures:0}
 report.push(row)
 checkExit(trip)
 const bad=(why,p,actual,err)=>{
  row.failures++
  const prior=observations.at(-1)
  if(prior?.number===i+1&&prior.why===why&&prior.id===p.e.r.id&&prior.actual===actual?.r.id){
   prior.last=Math.round(p.d);prior.max=Math.max(prior.max,err);return
  }
  observations.push({number:i+1,why,id:p.e.r.id,road:p.e.r.en,d:Math.round(p.d),actual:actual?.r.id,other:actual?.r.en,x:p.x,z:p.z,max:err})
 }
 let current=spans[0].e,prev,last,flight
 for(const span of spans){
  const {e}=span
  if(prev){
   assert(prev.b===e.a&&net.options(prev).includes(e),'Route disconnected '+e.r.id)
   const jump=Math.abs(floorFor(prev)(e.a.x,e.a.z)-floorFor(e)(e.a.x,e.a.z))
   if(jump>.16)bad('seam',trip.sample(span.d+.001),prev,jump)
  }
  prev=e
  const n=Math.ceil(span.length/(physics?.4:1.5))
  for(let k=0;k<n;k++){
   const p=trip.sample(span.d+span.length*(k+.5)/n)
   let q
   if(physics){
    p.flight=flight
    q=playerLevel(net,p,{e:current},last||p)
    const car={...p,e:q.e,v:32}
    verticalStep(car,span.length/n/car.v,roadPose(car,!!q.e.r.tunnel))
    flight=car.flight;last=p
   }else q=atLevel(net,p,current,net.driveable(p.x,p.z,current))
   const y=floorFor(e)(p.x,p.z)
   const dy=q?Math.abs((physics?contactFloor(q.e,p.x,p.z,flight):floorFor(q.e))(p.x,p.z)-y):Infinity
   row.poses++
   if(e.r.deck)row.decks++
   if(e.r.tunnel)row.tunnel++
   if(!q||dy>1.1||!Number.isFinite(y)){
    bad('level',p,q?.e,dy)
   }
   if(q)current=q.e
   // Test the exact surface selected by the game, carrying it forward
   // through each intersection, including when another deck crosses.
   if(e.r.tunnel&&q&&!q.e.r.tunnel&&p.d>entry+3&&p.d<exit-3&&e.r.en===crossing)bad('bore',p,q.e,dy)
  }
 }
 console.log(row.number,from,'→',to,row.metres,'m',row.poses,'poses',row.failures,'issues')
}
console.log(views,'portal visibility checks')
console.log('Route total',report.reduce((s,r)=>s+r.metres,0),'m',report.reduce((s,r)=>s+r.poses,0),'poses')
const output=process.argv.slice(2).find(arg=>arg!=='--flight')
if(output)writeFileSync(output,JSON.stringify({report,observations}))
if(observations.length){console.log(observations.slice(0,3));process.exitCode=1}
