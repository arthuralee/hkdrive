import {fleet,equip} from './fleet.js'
import {advance} from './dynamics.js'
import assert from 'node:assert/strict'
import {places,locate} from './places.js'
import {floorFor,atLevel} from './decks.js'
import {wrap,clamp} from './net.js'
import {seat} from './grade.js'
import {traffic} from './traffic.js'

// Follow the live navigation route with an 80 Hz pursuit controller.
// Targets are one metre apart. The car moves via the same dynamics,
// contact triangles, wheel support and layer selection as in the game.
export function climb({scene,net,hero,collisions,surfaceAt,load},withCars,trip){
 const [start,end]=trip?[trip.start]:['Admiralty','The Peak'].map(n=>locate(net,places.find(p=>p[0]===n)))
 const route=trip?.route??net.route(start,end)
 const points=[]
 let length=0
 for(const [i,e] of route.path.entries()){
  const a=route.points[i],b=route.points[i+1],d=Math.hypot(a.x-b.x,a.z-b.z)
  while(points.length<length+d){
   const t=(a.x-e.a.x)*e.dx+(a.z-e.a.z)*e.dz+points.length-length
   const offset=net.lane(e,Math.floor((e.r.lanes-1)/2),t,true)
   points.push({...net.pose(e,t,offset),e})
  }
  length+=d
 }
 if(trip&&!trip.full)points.length=Math.min(points.length,1451)
 // Choosing the middle lane by index can switch lanes at an even/odd
 // change. Keep the pursuit targets continuous through that manoeuvre.
 const raw=points.slice()
 for(let j=1;j<raw.length;j++){
  const a=raw[j-1],b=raw[j]
  if(a.e.r.lanes===b.e.r.lanes||Math.hypot(b.x-a.x,b.z-a.z)<1.45)continue
  for(let i=Math.max(j-7,7);i<Math.min(j+7,raw.length-7);i++){
   let x=0,z=0
   for(let k=i-7;k<=i+7;k++){x+=raw[k].x;z+=raw[k].z}
   points[i]={...raw[i],x:x/15,z:z/15}
  }
 }
 const dt=1/80,p={...points[0],v:0,steer:0,side:0,spin:0,slip:0,len:4.63,lift:0,pitch:0,roll:0}
 p.reverseWait=0;p.mass=1690;p.width=1.94
 const vehicle=fleet.find(v=>v.id===hero.name)
 if(vehicle)equip(p,vehicle)
 const flow=withCars?traffic(scene,net,p,surfaceAt,collisions):null
 flow?.init(start)
 let bumps=0
 let last,near=start,i=0,hit=0,steps=0,maxErr=0,prevY=0,maxJump=0,initialY=0
 const roads=new Set()
 while(i<points.length-5&&steps++<100000){
  const dist=q=>Math.hypot(p.x-q.x,p.z-q.z)
  for(let k=i+1;k<=Math.min(i+10,points.length-1);k++)if(dist(points[k])<dist(points[i]))i=k
  if(!last||dist(last)>54){
   const {x,z}=p
   load(x,z)
   last={x,z}
  }
  collisions.refresh(p.x,p.z,false)
  const target=points[Math.min(i+5,points.length-1)]
  const angle=wrap(Math.atan2(target.x-p.x,p.z-target.z)-p.ang)
  const steer=clamp(Math.atan(2*(vehicle?.wheelbase??2.77)*Math.sin(angle)/Math.max(1,dist(target)))*(1+p.v*.046)/(vehicle?.steer??.635),-1,1)
  const speed=Math.abs(p.v);let goal=Math.abs(wrap(points[Math.min(i+13,points.length-1)].ang-p.ang))>.36?5:8
  for(const q of flow?.cars||[]){
   const d=dist(q)
   if(d>27||Math.abs(floorFor(q.e)(q.x,q.z)-floorFor(p.e)(p.x,p.z))>2.5)continue
   const a=(q.x-p.x)*Math.sin(p.ang)-(q.z-p.z)*Math.cos(p.ang)
   if(a<=0)continue
   const side=Math.abs((q.x-p.x)*Math.cos(p.ang)+(q.z-p.z)*Math.sin(p.ang))
   const sameDirection=Math.cos(q.ang-p.ang)>.55
   // Yield before the next lane drop, while a long vehicle alongside
   // is still travelling parallel. Use the actual widths on hairpins.
   const narrow=points[Math.min(i+29,points.length-1)].e.r.lanes<p.e.r.lanes
   const merging=narrow&&sameDirection&&p.e.r.one&&q.e.r.en===p.e.r.en&&side<5.1
   const room=(q.width+p.width)/2+(sameDirection?.6:.16)
   if(merging||side<room)goal=Math.min(goal,Math.max(0,(a-4.3-(q.len+p.len)/2)*1.35))
  }
  const prev=advance(p,dt,steer,speed<goal,speed>goal&&speed>.16,speed<=.16&&goal===0)
  flow?.update(dt,steps*dt,near.e)
  const bump=flow?.collide(near.e)||0
  if(bump>0){
   bumps++
   console.log('Traffic contact at',i,'m',bump,p.e.r.id,flow.cars.filter(q=>dist(q)<10).map(q=>[q.kind,q.e.r.id,q.v,dist(q)]))
  }
  if(i>0&&steps%8000===0)console.log('Progress',i,p.v,goal,flow?.cars.filter(q=>dist(q)<12).map(q=>[q.e.r.id,q.v,dist(q)]))
  const edges=net.driveable(p.x,p.z,near.e)
  p.e=atLevel(net,p,near.e,edges)?.e||near.e
  const impact=collisions.move(p,prev,false,dt)
  if(impact){
   console.log('hit',i,p.e.r.id,p.x,p.z,impact,p.e.r.en)
   hit++;break
  }
  near=atLevel(net,p,near.e,edges)||near;p.e=near.e
  const y=seat(hero,p,false)
  if(!roads.has(p.e.r.en)){console.log('at',i,p.e.r.en,y);roads.add(p.e.r.en)}
  if(steps===1)prevY=initialY=y
  const jump=Math.abs(y-prevY)
  if(jump>.12)console.log('jump',i,p.e.r.id,points[i].e.r.id,y,prevY)
  maxJump=Math.max(maxJump,jump)
  prevY=y;maxErr=Math.max(maxErr,dist(points[i]))
  if(dist(points[i])>7){console.log('off route',i,p.x,p.z,p.e.r.id,points[i].e.r.id);break}
 }
 console.log({i,bumps,steps,hit,maxErr,maxJump,initialY,prevY})
 assert(!hit&&i>=points.length-5)
 if(trip){
  assert(initialY<12&&prevY>125&&maxJump<.15&&maxErr<2)
  assert.deepEqual([...roads].filter(Boolean),['Cotton Tree Drive','Garden Road','Magazine Gap Road',...(trip.full?['Peak Road']:[])])
  return
 }
 assert(initialY<12&&prevY>380)
 if(withCars)assert.equal(bumps,0)
 else{
  assert(maxErr<1.6&&maxJump<.15)
  assert.deepEqual([...roads].filter(Boolean),['Queensway','Cotton Tree Drive','Garden Road','Magazine Gap Road','Peak Road'])
 }
}
