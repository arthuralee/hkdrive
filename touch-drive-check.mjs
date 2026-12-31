import assert from 'node:assert/strict'
import {touchDrive} from './touch-drive.js'
import {advance} from './dynamics.js'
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

press(pad,1,-40)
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
  for(let i=0;i<60;i++)advance(car,1/120,input.steer,input.pressed('KeyW'),false,false)
  input.reset()
  assert(car.v>0)
  return car.ang
 }
 assert(turn(-40)<turn(-20)&&turn(-20)<turn(0)&&turn(0)<turn(20)&&turn(20)<turn(40))
}
console.log('Passed simultaneous pedal and stick input, pointer cancellation, recentering and proportional turns for',fleet.length,'vehicles')
