// Invoked by regional-scene-check.mjs --autopilot. No pose corrections or
// waypoint warps. Exercise actual road levels, traffic and scene contacts.
import assert from 'node:assert/strict'
import {traffic} from './traffic.js'
import {namedItinerary} from './regional-journeys.js'
import {fleet,equip} from './fleet.js'
import {makePlayerVehicle} from './vehicles.js'
import {contactWorld} from './contact.js'
import {autopilot} from './autopilot.js'
import {advance} from './dynamics.js'
import {verticalStep} from './flight.js'
import {playerLevel} from './decks.js'
import {roadPose} from './grade.js'
export async function testDrive({scene,world,net,data,surfaceAt,ground,streets,city,viaducts,decks,cross,green,canopy,walk,tram,signs,lrt}){
 const {start,end,route,from,to}=namedItinerary(net,process.env.FROM||'Central',process.env.TO||'Causeway Bay')
 const {e,t}=start,p={e,...net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2),t))}
 equip(p,fleet.find(s=>s.id==='ev'))
 const pilot=autopilot(net,p,console.log,q=>contact.blocked({spec:p.spec,e:q.e},q.x,q.z,q.ang,!!q.e.r.tunnel))
 const contact=contactWorld(scene,makePlayerVehicle('ev'),surfaceAt,{exterior:world,onStrike:(v,pt,type)=>{
  if(v>1)console.log('Impact',p.e.r.en,p.x,p.z,v,type)
  if(v>3)pilot.cancel('Take over')
 }})
 p.onImpact=v=>{if(v>3)pilot.cancel('Traffic impact')}
 const sim=traffic(scene,net,p,surfaceAt,contact,data.busStops)
 if(process.env.DENSITY)sim.setDensity(Number(process.env.DENSITY))
 sim.init(start)
 let near=start,arrived=false,lastX=Infinity,lastZ=Infinity,previousTube,wait=0
 assert(pilot.engage(start,end,route))
 const dt=1/40
 for(let i=0;i<40*(route.len/2+180)&&pilot.active;i++){
  const time=i*dt,{x,z}=p,under=!!p.e.r.tunnel
  if(Math.hypot(x-lastX,z-lastZ)>12||under!==previousTube){
   lastX=x;lastZ=z;previousTube=under
   await data.areas?.prime(x,z)
   ground(x,z);streets(x,z,time,Infinity);viaducts(x,z);decks(x,z);city.update(x,z,Infinity)
   green(x,z);canopy(x,z);walk(x,z,time);tram(x,z,time);signs(x,z);lrt(x,z)
   cross(p,near,world,sim);contact.refresh(x,z,under,true,p.e)
  }
  pilot.plan()
  const cmd=pilot.command(dt,time,sim.cars)
  if(!cmd||cmd.arrived){arrived=!!cmd?.arrived;break}
  const prev=advance(p,dt,cmd.steer,cmd.w,cmd.s,0)
  sim.update(dt,time,p.e)
  const hit=sim.collide(p.e)
  if(hit>1)console.log('Traffic contact',p.e.r.en,time,x,z,hit)
  const next=playerLevel(net,p,near,prev)
  p.e=next.e
  if(under!==!!p.e.r.tunnel){cross(p,next,world,sim);contact.refresh(p.x,p.z,!under,true,p.e)}
  contact.move(p,prev,!!p.e.r.tunnel,dt)
  near=playerLevel(net,p,near,prev);p.e=near.e
  const pose=roadPose(p,!!p.e.r.tunnel)
  p.grade=pose.tilt;verticalStep(p,dt,pose)
  wait=p.v<.25?wait+dt:0
  if(i%1200===0)console.log('Drive',time,p.e.r.en,Math.round(x),Math.round(z),pilot.status,Math.round(pilot.remaining()?.len))
  if(wait>21&&i%400===0)console.log('Waiting',pilot.status,sim.cars.filter(c=>Math.hypot(c.x-x,c.z-z)<20).map(c=>[c.kind,c.x-x,c.z-z,c.ang,p.ang,c.v,c.e.r.en,c.stuck,c.e.ang,c.plan?.turn]))
 }
 console.log(from,to,{arrived,speed:p.v,distance:Math.hypot(p.x-end.x,p.z-end.z),road:p.e.r.en,x:p.x,z:p.z})
 assert(arrived)
}
