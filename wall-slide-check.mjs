import assert from 'node:assert/strict'
import * as T from 'three'
import {contactWorld} from './contact.js'
import {advance} from './dynamics.js'
import {equip,fleet} from './fleet.js'
import {makeVehicle} from './vehicles.js'

const dt=1/90
function scenario(id,height=2,seams=false){
 const spec=fleet.find(car=>car.id===id)
 const scene=new T.Scene()
 function box(x,z,width,depth,h=height){
  const body=new T.Mesh(new T.BoxGeometry(width,h,depth))
  body.position.set(x,h/2,z)
  body.userData.solid=true
  scene.add(body)
 }
 if(seams){
  for(let z=-60;z<=20;z+=4)box(.1,z,.2,4)
 }else box(.1,-20,.2,84)
 const strikes=[]
 const contact=contactWorld(scene,makeVehicle(id),{heightAt:()=>0},{onStrike:(speed,point,type)=>strikes.push({speed,type})})
 function driver({x=-3,z=0,ang=.2,v=13}={}){
  const car={x,z,ang}
  equip(car,spec)
  car.v=v
  return car
 }
 function tick(car,steer=0,throttle=1,reverse=0){
  contact.refresh(car.x,car.z,false)
  const last=advance(car,dt,steer,throttle,reverse,0)
  const impact=contact.move(car,last,false,dt)
  assert(!contact.blocked(car,car.x,car.z,car.ang,false),'accepted pose intersects the wall')
  return impact
 }
 return {box,driver,tick,strikes,contact}
}

for (const [id,height,seams,steer] of [
 ['taxi',2,false,0],
 ['taxi',2,true,1],
 ['sport',.53,true,1],
 ['bus',.66,true,1]
]){
 const {driver,tick,strikes}=scenario(id,height,seams)
 const car=driver()
 for(let i=0;i<190;i++)tick(car,steer)
 const label=`${id} against ${height} m wall, seams=${seams}, steering=${steer}`
 assert(car.z< -18&&car.v>7,label)
 assert(Math.abs(car.ang)<.12,label)
 assert(strikes.length===1,label)
}

{
 const {driver,tick,strikes}=scenario('taxi')
 const car=driver({x:-6,ang:Math.PI/2,v:20})
 for(let i=0;i<60;i++)tick(car)
 assert(car.x< -2&&Math.abs(car.v)<.1)
 assert.equal(strikes.length,1)
 assert(strikes[0].speed>15)
 const stop=car.x
 for(let i=0;i<60;i++)tick(car,0,0,1)
 assert(car.x<stop-.7)
}

{
 const {box,driver,tick}=scenario('taxi',2,true)
 box(-5,-13,10,.2)
 const car=driver()
 for(let i=0;i<150;i++)tick(car,1)
 assert(car.z> -11&&Math.abs(car.v)<.1)
}

{
 const {contact,driver,strikes}=scenario('taxi')
 const car=driver({x:-1.08,z:0,ang:0,v:12})
 contact.refresh(car.x,car.z,false)
 assert(!contact.blocked(car,car.x,car.z,car.ang,false))
 const previous={x:car.x,z:car.z,ang:car.ang}
 car.z-=.12
 car.ang=.16
 assert(contact.blocked(car,car.x,car.z,car.ang,false))
 // Hold world velocity exactly tangent while the nose attempts to turn in.
 car.v=12*Math.cos(car.ang)
 car.side=-12*Math.sin(car.ang)
 assert.equal(contact.move(car,previous,false,dt),0)
 assert(Math.abs(car.z+.12)<1e-6&&car.v>11.9)
 assert.equal(strikes.length,0)
}

console.log('Grazing and tangential wall slides, held steering, low barriers, seams, corner stop and reverse passed')
