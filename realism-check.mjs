import assert from 'node:assert/strict'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {advance} from './dynamics.js'
import {equip,fleet} from './fleet.js'
import {setTerrain} from './elevation.js'
import {towers,buildTower} from './towers.js'
import {streetCamera} from './optics.js'
import {atmosphere,wetness,sunset} from './weather.js'

const dt=1/90
for(const spec of fleet){
 function drive(rain,turn){
  const p={x:0,z:0,ang:0,rain}
  equip(p,spec);p.v=19
  for(let i=0;i<600&&p.v>0;i++){
   advance(p,dt,turn,false,!turn,false)
   if(turn&&i===54)break
  }
  assert([p.ang,p.v,p.bodyPitch,p.bodyRoll].every(Number.isFinite))
  return p
 }
 const dry=drive(false,0),wet=drive(true,0)
 assert.equal(dry.v,0);assert.equal(wet.v,0)
 assert(wet.z<dry.z && dry.bodyPitch<0)
 const dryTurn=drive(false,1),wetTurn=drive(true,1)
 assert(wetTurn.ang<dryTurn.ang && wetTurn.bodyRoll>0)
 console.log(spec.id,'braking from 68 km/h, dry / rain (m)',(-dry.z).toFixed(1),(-wet.z).toFixed(1))
}
const p={x:0,z:0,altitude:1,ang:0,spec:fleet[0],rain:true,sunset:true}
const scene=new T.Scene(),weather=atmosphere(scene)
const draw=under=>weather({},p,{domElement:{style:{}}},under,.1,1)
draw(false);assert.equal(wetness.value,1);assert.equal(sunset.value,1)
draw(true);assert.equal(wetness.value,0)

// Exercise the driving camera with a pre-existing render target, including
// an Eco round trip and a failed frame. A portal must never get drawn twice.
{
 const prior={},passes=[]
 let target=prior,released=false
 const renderer={
  domElement:{width:960,height:540},
  getRenderTarget:()=>target,setRenderTarget:t=>{target=t},
  render(view){passes.push({view,target})}
 }
 const shoot=streetCamera(renderer,scene,new T.PerspectiveCamera(60,16/9,.16,6300),new T.Group())
 shoot(true,p,false)
 const frame=passes[0].target
 assert(frame.depthTexture)
 assert.equal(passes.filter(pass=>pass.view===scene).length,1)
 assert.equal(passes.at(-1).target,prior)
 renderer.domElement.width=1280
 shoot(true,p,true)
 assert.equal(frame.width,1280)
 assert.equal(passes.at(-1).view.material.uniforms.wet.value,0)
 frame.addEventListener('dispose',()=>{released=true})
 passes.length=0
 shoot(false,p,false)
 assert(released)
 assert.equal(passes.length,1)
 assert.equal(passes[0].target,prior)
 assert.equal(passes[0].view,scene)
 renderer.render=()=>{throw Error('interrupted')}
 assert.throws(()=>shoot(true,p,false),/interrupted/)
 assert.equal(target,prior)
}
const data=JSON.parse(readFileSync('data.json'))
const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const expected=[416,368,374]
for(const [i,name] of [...towers.keys()].entries()){
 const matches=data.buildings.filter(b=>b.name===name)
 assert.equal(matches.length,1)
 const group=buildTower(scene,data,matches[0])
 const bounds=new T.Box3().setFromObject(group)
 const h=bounds.max.y-group.position.y
 assert(Math.abs(h-expected[i])<4,name+' height '+h)
 assert(group.getObjectByName('Plinth').userData.solid)
 assert(group.getObjectByName('Architectural lighting').count>0)
 for(const object of group.children){
  for(const a of Object.values(object.geometry.attributes))assert(a.array.every(Number.isFinite))
  if(object.instanceMatrix)assert(object.instanceMatrix.array.every(Number.isFinite))
 }
 console.log(name,'height above base',h.toFixed(1),'m')
}
