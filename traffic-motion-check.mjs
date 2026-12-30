import {traffic} from './traffic.js'
import {network,wrap} from './net.js'
import {Scene} from 'three'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {setTerrain} from './elevation.js'
import assert from 'node:assert/strict'
const data=JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin')))
const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const net=network(data)
for(const [x,z] of [[-382,3532],[1397,3304],[-82,-1010],[-700,4920]]){
 const n=net.nearest(x,z),scene=new Scene()
 const player={...net.pose(n.e,n.t),e:n.e,len:4.77,v:0}
 const sim=traffic(scene,net,player,undefined,undefined,data.busStops)
 const sizes=[]
 for(const density of [1,.75,.5,.25,0]){
  sim.setDensity(density)
  sim.init(n)
  sizes.push(sim.cars.length)
  assert.equal(scene.children.length,sim.cars.length)
 }
 assert.equal(sizes.at(-1),0)
 assert(sizes[0]>0&&sizes.every((a,i)=>!i||a<=sizes[i-1]))
 for(let j=0;j<180;j++)sim.update(1/60,j/60,n.e)
 assert.equal(sim.cars.length,0)
 sim.setDensity(1)
 assert(sim.cars.length>0)
 console.log(n.e.r.en,sizes)
}
const e={r:{one:true,lanes:2,w:7,kind:'primary'},a:{x:0,z:0},b:{x:0,z:-300,out:[]},dx:0,dz:-1,len:300,ang:0}
const local={...net,around:()=>[],options:()=>[]}
const player={x:50,z:0,e,len:5,ang:0,v:0}
function test(blocked){
 const sim=traffic(new Scene(),local,player)
 function driver(t,lane,v){
  return {...net.pose(e,t,net.lane(e,lane)),e,t,lane,v,cruise:v,kind:'car',width:1.8,len:4.7,stuck:0,free:0}
 }
 const car=driver(12,0,10)
 sim.cars.push(car,driver(32,0,6))
 if(blocked)sim.cars.push(driver(10,1,11))
 let maxAngle=0,peak=0
 for(let i=0;i<360;i++){
  const {x,z,ang}=car
  sim.update(1/60,i/60,e)
  const d=Math.hypot(car.x-x,car.z-z)
  assert(Math.abs(d-car.v/60)<.00001)
  assert(Math.abs(wrap(Math.atan2(car.x-x,z-car.z)-(ang+car.ang)/2))<.001)
  maxAngle=Math.max(maxAngle,Math.abs(car.ang))
  peak=Math.max(peak,Math.abs(car.x-x)*60)
  if(blocked&&i<80)assert.equal(car.lane,0)
 }
 console.log({blocked,x:car.x,maxAngle,peak})
 if(!blocked){
  assert(Math.abs(car.x-1.75)<.08)
  assert(maxAngle>.08&&maxAngle<.32&&Math.abs(car.ang)<.015)
 }
}
test(false)
test(true)

// Sample tight corners against the union of nearby carriageways.
for(const [x,z] of [[-382,3532],[1397,3304],[-82,-1010],[-700,4920]]){
 const n=net.nearest(x,z),scene=new Scene()
 const player={...net.pose(n.e,n.t),e:n.e,len:4.77,v:0}
 const sim=traffic(scene,net,player,undefined,undefined,data.busStops)
 sim.init(n)
 let off=0,total=0,worst=0
 for(let j=0;j<1200;j++){
  sim.update(1/30,j/30,n.e)
  if(j%15!==0)continue
  for(const q of sim.cars){
   if(q.kill||q.parked)continue
   const dist=net.nearest(q.x,q.z,null,null,[q.e]).d-q.e.r.w/2
   total++
   if(dist>.25){
    const d=net.nearest(q.x,q.z,null,null,net.around(q.x,q.z),true)
    if(!d)continue
    let delta=d.d-d.e.r.w/2
    if(delta>.25)off++
    worst=Math.max(worst,delta)
   }
  }
 }
 console.log(n.e.r.en,{off,total,worst})
 assert(worst<1&&off/total<.005,'Cars overshot a junction on '+n.e.r.en)
}

// Chatham Court's mapped curb bays stream in outside the travel lanes.
const court=net.nearest(576,896,null,e=>e.r.en==='Chatham Court')
const parkedScene=new Scene()
const driver={...net.pose(court.e,court.t),e:court.e,len:4.77,width:1.76,
 mass:1520,v:0,side:0,slip:0,spin:0}
const parkedSim=traffic(parkedScene,net,driver,{heightAt:()=>.135})
parkedSim.init(court)
const parked=parkedSim.cars.filter(q=>q.parked)
assert(parked.length>1&&parked.length<=5)
const bay=parked[0]
const {x:bayX,z:bayZ}=bay
for(let i=0;i<120;i++)parkedSim.update(1/30,i/30,court.e)
assert.equal(bay.x,bayX)
assert.equal(bay.z,bayZ)
assert.equal(bay.v,0)
assert.equal(bay.lift,.135)

Object.assign(driver,{x:bayX-4.65*Math.sin(bay.ang),z:bayZ+4.65*Math.cos(bay.ang),ang:bay.ang,v:8})
assert(parkedSim.collide(court.e)>0)
assert(bay.free>0&&bay.v>0)
parkedSim.setDensity(0)
assert.equal(parkedSim.cars.length,0)
assert.equal(parkedScene.children.length,0)
