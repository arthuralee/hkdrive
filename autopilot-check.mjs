import assert from 'node:assert/strict'
import {auditNetwork} from './audit-network.mjs'
import {autopilot} from './autopilot.js'
import {fleet,equip} from './fleet.js'
import {advance} from './dynamics.js'
import {itinerary} from './journeys.js'
import {namedItinerary} from './regional-journeys.js'
import {incline} from './grade.js'
import {floorFor} from './decks.js'
const {net}=auditNetwork()
const ev=fleet.find(s=>s.id==='ev')
const trips=[['Central','Causeway Bay'],['Admiralty','The Peak'],['Tsim Sha Tsui','Mong Kok'],0,8,14]
let failures=0
for(const trip of trips){
 const {start,end,route,from,to}=typeof trip==='number'?itinerary(net,trip):namedItinerary(net,...trip)
 const {e,t}=start
 const p={e,...net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2),t))}
 equip(p,ev)
 const pilot=autopilot(net,p,console.log)
 assert(pilot.engage(start,end,route))
 const dt=1/40
 let arrived=false,time=0,progress=0,wait=0
 for(let i=0;i<(route.len/2+150)*40;i++){
  time+=dt
  const cmd=pilot.command(dt,time,[])
  if(!cmd||cmd.arrived||!pilot.active){arrived=!!cmd?.arrived;break}
  if(i%5===0){
   const r=pilot.remaining()
   if(!r){pilot.plan();continue}
   p.e=r.path[0]
   progress=route.len-r.len
   p.grade=incline(p,floorFor(p.e))
  }
  if(pilot.status==='Red light')wait+=dt
  advance(p,dt,cmd.steer,cmd.w,cmd.s,0)
 }
 console.log(from,to,arrived?'arrived':'FAIL',Math.round(progress),Math.round(route.len),'time',time.toFixed(1),'waiting',wait.toFixed(1),'end distance',Math.hypot(p.x-end.x,p.z-end.z).toFixed(1),'v',p.v.toFixed(2),p.e.r.en,p.x.toFixed(1),p.z.toFixed(1))
 if(!arrived)failures++
}
assert.equal(failures,0)

// Isolate following, restarting and handover from route curvature.
const road={one:true,lanes:1,w:4,kind:'primary'}
const edge={r:road,dx:0,dz:-1,ang:0,len:160,a:{x:0,z:0},b:{x:0,z:-160}}
const a={...edge.a,e:edge,t:0},b={...edge.b,e:edge,t:160}
const route={path:[edge],points:[a,b],len:160}
const car={...a,ang:0}
const controller=autopilot(net,car)
for(const spec of fleet.filter(s=>s!==ev)){
 equip(car,spec)
 assert(!controller.engage(a,b,route))
}
equip(car,ev)
assert(!controller.engage(a,null,null))
assert(controller.engage(a,b,route))
const stopped={x:0,z:-40,ang:0,e:edge,width:2,len:5,v:0}
function simulate(seconds,cars){
 for(let i=0;i<seconds*80;i++){
  const {steer,w,s}=controller.command(1/80,i/80,cars)
  advance(car,1/80,steer,w,s,0)
 }
}
simulate(12,[stopped])
assert(controller.active&&controller.status==='Traffic'&&car.v===0&&car.z> -35&&car.z< -28)
simulate(1,[])
assert(car.v>1)
controller.cancel()
assert(!controller.active&&!controller.command(.02,0,[]))
console.log('EV restriction, queue stop, resumption and handover passed')

// A route starting in the opposite direction must request a forward
// departure without changing the player's pose or blocking the frame.
let planned=false
const forward=autopilot({...net,*routeSteps(start,dest,directed){
 assert(directed)
 planned=true
 yield
 return route
}},car)
Object.assign(car,a,{ang:0})
equip(car,ev)
assert(forward.engage(a,b,{...route,path:[{...edge,ang:Math.PI}]}))
assert.equal(forward.command(.01,0,[]).w,0)
while(forward.status==='Routing'&&!forward.remaining())forward.plan()
assert(planned&&forward.remaining().path[0]===edge)
forward.cancel()
const signal={x:0,z:-35,signal:true}
const approach={...edge,b:signal,len:35},exit={...edge,a:signal,len:125}
const withLight={path:[approach,exit],points:[a,signal,b],len:160}
assert(controller.engage(a,b,withLight))
for(let i=0;i<80*14;i++){
 const {steer,w,s}=controller.command(1/80,16+i/80,[])
 advance(car,1/80,steer,w,s,0)
}
assert.equal(controller.status,'Red light')
assert(car.z> -33&&car.z< -29&&car.v===0)
simulate(2,[])
assert(car.v>2&&controller.active)
controller.cancel()
console.log('Directed departure and stopping for a red signal passed')
