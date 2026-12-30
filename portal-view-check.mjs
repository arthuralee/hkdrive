import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from 'three'
import {renderCrossing} from './tunnel.js'
import {floorFor} from './decks.js'

// Use the production projection and near plane. Catch hidden city draws,
// shader variant changes and clipped exit lanes independently of a GPU.
export function checkPortal(scene,world,p,street,exit){
 const camera=new PerspectiveCamera(60,16/9,.16,6300)
 const y=floorFor(p.e)(p.x,p.z)+2
 camera.position.set(p.x,y,p.z)
 camera.lookAt(p.x+Math.sin(p.ang),y,p.z-Math.cos(p.ang))
 const open=world.visible
 const original=camera.projectionMatrix.clone(),layers=[]
 const renderer={autoClear:true,clippingPlanes:[],clearDepth(){},render(){
  layers.push(world.visible)
  assert.equal(this.clippingPlanes.length,0)
  if(open||!world.visible)return
  const beyond=new Vector3(street.x,y,street.z).project(camera)
  assert(beyond.z>=-1,'Road beyond exit is clipped')
  const inside=new Vector3(p.x+Math.sin(p.ang),y,p.z-Math.cos(p.ang)).project(camera)
  assert(inside.z< -1,'Terrain above bore is visible')
 }}
 renderCrossing(renderer,scene,camera,world)
 assert(camera.projectionMatrix.equals(original))
 assert(renderer.autoClear&&world.visible===open)
 assert.deepEqual(layers,open?[true]:exit?[true,false]:[false])
}
