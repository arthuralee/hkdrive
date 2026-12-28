import assert from 'node:assert/strict'
import {Scene,BoxGeometry,Mesh} from 'three'
import {contactWorld} from './contact.js'
import {advance} from './dynamics.js'
import {fleet,equip} from './fleet.js'
import {makePlayerVehicle} from './vehicles.js'
import {dent,repair} from './damage.js'
import {writeFileSync} from 'node:fs'

const dt=1/90
const results={tests:0,failures:[],maxCorrection:0}
for(const spec of fleet){
 const model=makePlayerVehicle(spec.id)
 for(const scenario of ['hard','steer','repair','corner','reverse','low','stream']){
  const scene=new Scene(),rear=scenario==='reverse'
  const h=scenario==='low'?.63:1.25
  function add(x,z,w,d){
   const wall=new Mesh(new BoxGeometry(w,h,d))
   wall.position.set(x,h/2,z);wall.userData.solid=true;wall.name='Barrier';scene.add(wall)
   return wall
  }
  const wall=add(.12,0,.24,80)
  if(scenario==='corner')add(-8,-.2,16,.24)
  const car={x:-spec.len/2-4,z:scenario==='corner'?spec.width/2+spec.len*.18+1.35:0,ang:(rear?-1:1)*Math.PI/2-(scenario==='corner'?.35:0)}
  equip(car,spec)
  car.v=(rear?-1:1)*spec.top/3.6
  let dirty=false,strikes=0
  const contacts=contactWorld(scene,model,{heightAt:()=>0},{onStrike:(speed,point)=>{
   if(speed>1)strikes++
   if(dent(model,spec,point,speed)){dirty=true;car.damage=model.userData.damage}
  }})
  function tick(steer,forward,back){
   contacts.refresh(car.x,car.z,false)
   const prev=advance(car,dt,steer,forward,back,0)
   contacts.move(car,prev,false,dt)
   if(dirty){contacts.setPlayer(model);dirty=false}
   if(Math.hypot(car.x-prev.x,car.z-prev.z)<.0001&&Math.abs(car.v)>.025)car.v=car.side=car.spin=0
   if(car.x>0)throw new Error('passed through barrier')
  }
  for(let i=0;i<105;i++)tick(0,+!rear,+rear)
  const stop=car.x,speed=car.v
  if(scenario==='repair'){repair(model);contacts.setPlayer(model)}
  // A streamed adjacent rail can project into the last accepted position.
  if(scenario==='stream'){
   wall.position.x-=.09
   contacts.refresh(car.x,car.z,false,true)
  }
  const overlap=contacts.blocked(car,car.x,car.z,car.ang,false)
  for(let i=0;i<145;i++){
   const x=car.x
   tick(scenario==='steer'||scenario==='corner'?1:0,+rear,+!rear)
   results.maxCorrection=Math.max(results.maxCorrection,Math.abs(x-car.x))
  }
  const stuck=contacts.blocked(car,car.x,car.z,car.ang,false)
  results.tests++
  if(car.x>stop-.75||stuck||!strikes||Math.abs(speed)>.1)
   results.failures.push({vehicle:spec.id,scenario,overlap,stuck,speed,stop,x:car.x,strikes})
  repair(model)
 }
}
console.log(results)
writeFileSync(process.argv[2]||'../barrier24.json',JSON.stringify(results,null,2))
assert.equal(results.failures.length,0)
