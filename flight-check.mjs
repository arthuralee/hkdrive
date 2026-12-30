import assert from 'node:assert/strict'
import {verticalStep} from './flight.js'
import {advance} from './dynamics.js'
import {equip,fleet} from './fleet.js'
function test(speed,grade,dt,under=false){
 const p={x:0,z:0,ang:0,e:{r:{tunnel:under}}}
 equip(p,fleet[4]);p.v=speed
 let peak=0,land=0,air=0
 for(let t=-1;t<3;t+=dt){
  p.z=-t*speed
  const x=-p.z,u=Math.min(4,Math.max(-4,x))
  const y=grade*(Math.abs(x)>4?-Math.abs(x):-2-x*x/8)
  const impact=verticalStep(p,dt,{y,tilt:-grade*u/4,camber:0})
  if(p.flight.air){
   air+=dt;peak=Math.max(peak,p.flight.y-y)
   const q={...p}
   advance(q,dt,1,false,true,true)
   assert.equal(q.ang,0);assert(q.v>p.v*.99)
  }
  if(impact)land++
  assert(p.flight.y>=y-1e-7)
 }
 assert(!p.flight.air)
 return {peak,air,land}
}
for(const dt of [1/75,1/120,1/200]){
 for(const [speed,g,tunnel] of [[9,.14],[20,.04],[60,0],[45,.10,true]])assert.equal(test(speed,g,dt,tunnel).peak,0)
 const fast=test(36,.09,dt),faster=test(46,.09,dt)
 console.log(dt,fast,faster)
 assert(fast.peak>.4&&faster.peak>fast.peak&&fast.land===1&&faster.land===1)
}

// An 8 cm approach seam at highway speed must not launch the car.
for(const dt of [1/75,1/120,1/200]){
 const p={x:0,z:0,v:32}
 for(let i=-3;i<=90;i++){
  p.x+=p.v*dt
  verticalStep(p,dt,{y:i<0?0:.08,tilt:0,camber:0})
  assert(!p.flight.air)
 }
}
