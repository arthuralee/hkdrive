import assert from 'node:assert/strict'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {advance} from './dynamics.js'
import {equip,fleet} from './fleet.js'
import {setTerrain} from './elevation.js'
import {towers,buildTower} from './towers.js'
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
