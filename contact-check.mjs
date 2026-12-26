import * as T from 'three'
import assert from 'node:assert/strict'
import {makeVehicle} from './vehicles.js'
import {contactWorld} from './contact.js'
const hero=makeVehicle('player',0xff0000)
const scene=new T.Scene()
function box(x,y,z,w,h,d){
 const mesh=new T.Mesh(new T.BoxGeometry(w,h,d))
 mesh.position.set(x,y,z)
 mesh.userData.solid=true
 scene.add(mesh)
 return mesh
}
const step=.135
box(0,step/2,-5,18,step,10)
box(0,3,-5,14,.2,1)
box(0,1,-10,14,2,.12)
const curb={heightAt:(x,z)=>z<0?step:0}
const physics=contactWorld(scene,hero,curb)
const car=()=>({x:0,z:4,ang:0,v:6,len:4.63,width:1.94,side:0,spin:0,lift:0,roll:0,pitch:0})
const p=car()
physics.refresh(0,0,false)
const drive=(body,dz,dx=0)=>{
 const last={x:body.x,z:body.z,ang:body.ang}
 body.x+=dx
 body.z+=dz
 return physics.move(body,last,false,1/90)
}
let highPitch=0
for(let i=0;i<160;i++){
 assert.equal(drive(p,-.06),0)
 highPitch=Math.max(highPitch,p.pitch)
}
assert(Math.abs(p.lift-step)<1e-4&&highPitch>.04)
assert(p.v>4&&p.v<6)
assert(p.z< -5)
const speed=p.v
assert(drive(p,-8)>4)
assert(p.z< -7.3&&p.z> -7.9)
drive(p,.25)
assert(p.z> -7.55)
for(let i=0;i<170;i++)drive(p,.07)
assert(p.lift<.001)
console.log('Low curb, axle pitch, overhead clearance, wall impact and reverse passed',speed)
const wall=box(0,.28,0,9,.56,.02)
physics.refresh(0,0,false,true)
const hit=car()
assert(drive(hit,-8)>0)
assert(hit.z>2.3&&hit.z<2.55)
scene.remove(wall)
const pole=box(1.8,1,0,.1,2,.1)
physics.refresh(0,0,false,true)
const narrow=car()
assert.equal(drive(narrow,-7),0)
pole.position.x=.65
physics.refresh(0,0,false,true)
const direct=car()
assert(drive(direct,-7)>0)
const npc={...car(),kind:'taxi',model:makeVehicle('taxi'),vx:0,vz:-7}
scene.remove(pole)
physics.refresh(0,0,false,true)
for(let i=0;i<130;i++)drive(npc,-.075)
assert(npc.z< -5&&npc.lift>.13)
console.log('High ledge, thin pole, open gap and displaced traffic passed')
// This surface exists only as a mesh. The map marks the entire area flat.
curb.heightAt=()=>0
const ramp=car()
for(let i=0;i<160;i++)assert.equal(drive(ramp,-.06),0)
assert(Math.abs(ramp.lift-step)<.001)
console.log('Unlabelled 135 mm mesh lifted all four wheels')
// The nominal 1.94 m and 1.88 m vehicle widths overlap at this offset.
// The rounded corners of their rendered bodies still clear each other.
const player=car()
const taxi={...npc,ang:0,z:player.z-4.55,x:1.8,pitch:0,roll:0,lift:0}
assert.equal(physics.touching(player,taxi),false)
taxi.x=0
assert.equal(physics.touching(player,taxi),true)
console.log('Body contact distinguished from overlapping vehicle bounds')

// Streaming may change visibility or unload a tile before the next spatial
// rebuild. No residual body, tyre, or camera collision may survive it.
const tile=new T.Group()
scene.add(tile)
const fence=box(0,1,2,5,2,.1)
tile.add(fence)
physics.refresh(0,0,false,true)
const eye=new T.Vector3(0,1,4),ahead=new T.Vector3(0,0,-1)
assert(physics.cameraDistance(eye,ahead,5)<2)
assert(physics.blocked(player,0,4,0,false))
tile.visible=false
assert.equal(physics.cameraDistance(eye,ahead,5),5)
assert(!physics.blocked(player,0,4,0,false))
tile.visible=true
scene.remove(tile)
assert(!physics.blocked(player,0,4,0,false))
assert.equal(physics.cameraDistance(eye,ahead,5),5)
console.log('Hidden and unloaded scenery ignored between collision rebuilds')

// A zero budget yields after the candidate pass. Keep the previous geometry
// active meanwhile, and discard the unfinished work on a long teleport.
scene.add(tile)
physics.refresh(0,0,false,true)
physics.refresh(11,0,false,false,undefined,0)
assert(physics.blocked(player,0,4,0,false))
scene.remove(tile)
assert(!physics.blocked(player,0,4,0,false))
box(89,1,2,5,2,.1)
physics.refresh(89,0,false,false,undefined,0)
assert(physics.blocked(player,89,4,0,false))
assert(!physics.blocked(player,0,4,0,false))
console.log('Sliced collision refresh retains the live scene and cancels safely on warp')
