import assert from 'node:assert/strict'
import {touchDrive} from './touch-drive.js'
import {advance,cornerThrottle} from './dynamics.js'
import {equip,fleet} from './fleet.js'

function control(key){
 let owner=null
 return {
  dataset:{key},style:{},classList:new Set(),offsetWidth:56,
  getBoundingClientRect:()=>({width:142,height:142,left:29,top:29}),
  setPointerCapture(id){assert.equal(owner,null);owner=id},
  hasPointerCapture(id){return owner===id},
  releasePointerCapture(id){assert.equal(owner,id);owner=null},
  setAttribute(key,value){this[key]=value}
 }
}
const pad=control(),knob=control(),go=control('KeyW'),brake=control('KeyS')
for(const node of [pad,go,brake])node.classList.remove=node.classList.delete
const input=touchDrive(pad,knob,[go,brake],()=>{})
const event=(pointerId,x=0,y=0)=>({pointerId,clientX:100+x,clientY:100+y,button:0,preventDefault(){}})
const press=(node,id,x=0)=>node.onpointerdown(event(id,x))
const move=(id,x,y)=>pad.onpointermove(event(id,x,y))
const release=(node,id)=>node.onpointerup({...event(id),type:'pointerup'})

press(go,1)
press(pad,2)
assert(input.pressed('KeyW'))
move(2,3,70)
assert.equal(input.steer,0)
move(2,20,0)
const light=input.steer
assert(light>.2&&light<.5)
move(2,20,180)
assert.equal(input.steer,light)
press(pad,3,-65)
move(3,-80,20)
release(pad,3)
assert.equal(input.steer,light)
move(2,-20,0)
assert.equal(input.steer,-light)
move(2,-250,-50)
assert.equal(input.steer,-1)
move(2,250,100)
assert.equal(input.steer,1)
release(pad,2)
assert.equal(input.steer,0)
assert(input.pressed('KeyW'))
assert(!pad.hasPointerCapture(2))
assert.equal(pad['aria-valuenow'],'0')
release(go,1)
assert(!input.pressed('KeyW'))

press(pad,1,-55)
press(brake,2)
assert.equal(input.steer,-1)
assert(input.pressed('KeyS'))
brake.onpointercancel(event(2))
assert(!input.pressed('KeyS'))
assert.equal(input.steer,-1)
pad.onlostpointercapture(event(1))
assert.equal(input.steer,0)
press(pad,4,20)
press(go,5)
input.reset()
move(4,-50,0)
assert.equal(input.steer,0)
assert(!go.hasPointerCapture(5)&&!pad.hasPointerCapture(4))
assert(!input.pressed('KeyW'))

for(const spec of fleet){
 function turn(x){
  const car={x:0,z:0,ang:0}
  equip(car,spec)
  press(pad,6,x);press(go,7)
  for(let i=0;i<60;i++)advance(car,1/120,input.steer,input.pressed('KeyW')*cornerThrottle(car.v,input.travel),false,false,true)
  input.reset()
  assert(car.v>0)
  return car.ang
 }
 assert(turn(-40)<turn(-20)&&turn(-20)<turn(0)&&turn(0)<turn(20)&&turn(20)<turn(40))
}
console.log('Passed simultaneous pedal and stick input, pointer cancellation, recentering and proportional turns for',fleet.length,'vehicles')

// Sweep the real stick through the physics at fixed speed. Check each
// percent of drag, including the transition from drive to coasting.
function heldTurn(spec,kph,rain,travel,accelerate=false,hz=120){
 const car={x:0,z:0,ang:0,rain}
 equip(car,spec)
 const v=kph/3.6,dt=1/hz
 press(pad,8,55*travel)
 const pedal=accelerate?cornerThrottle(v,input.travel):0
 function tick(){
  car.v=v
  const a=car.ang
  advance(car,dt,input.steer,pedal,false,false,!!input.steer)
  return (car.ang-a)/dt
 }
 let yaw
 for(let i=0;i<hz;i++)yaw=tick()
 release(pad,8)
 assert.equal(input.travel,0)
 return {yaw,radius:car.v/yaw,tick}
}

for(const spec of fleet){
 for(const kph of [50,80,110,150,200,245].filter(k=>k<=spec.top)){
  const dry=heldTurn(spec,kph,false,1)
  const wet=heldTurn(spec,kph,true,1)
  assert(wet.radius>dry.radius)
  for(const rain of [false,true]){
   let previous=0
   for(let percent=10;percent<=100;percent++){
    const {yaw}=heldTurn(spec,kph,rain,percent/100,true)
    assert(yaw>previous,spec.id+' '+kph+' km/h, rain='+rain+', '+percent+'%')
    previous=yaw
   }
  }
 }
}
const taxi=fleet[0]
for(const [kph,expected] of [[50,12],[80,30],[110,58]]){
 const full=heldTurn(taxi,kph,false,1)
 assert(Math.abs(full.radius-expected)<.6)
 for(const [travel,share] of [[.125,.013],[.25,.105],[.5,.432],[.75,.793],[1,1]]){
  const ratio=heldTurn(taxi,kph,false,travel).yaw/full.yaw
  assert(Math.abs(ratio-share)<.002)
 }
 assert(Math.abs(heldTurn(taxi,kph,false,-1).yaw+full.yaw)<1e-8)
 console.log(kph,'km/h touch radius',full.radius.toFixed(2),'m')
}
for(const hz of [30,60,120,240]){
 const {yaw,tick}=heldTurn(taxi,80,false,1,false,hz)
 let frames=1
 while(tick()>yaw/2)assert(++frames<hz)
 assert(frames/hz>=.04&&frames/hz<.052+1/hz)
 console.log(hz,'Hz, time to half steering after release',Math.round(frames*1000/hz),'ms')
}
assert.equal(cornerThrottle(25,.85),1)
assert(Math.abs(cornerThrottle(25,.925)-.5)<1e-8)
assert.equal(cornerThrottle(25,1),0)
assert.equal(cornerThrottle(7,1),1)
assert.equal(cornerThrottle(-9,1),1)
assert.equal(cornerThrottle(25,input.travel),1)
console.log('Dry and wet steering sweeps, release timing and throttle easing passed')
