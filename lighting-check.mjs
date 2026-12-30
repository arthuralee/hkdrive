import assert from 'node:assert/strict'
import * as T from 'three'
import {makeOcclusionAtlas,placeSun,pilotSunOffset} from './pilot-lighting.js'

// A fixed point should move by a whole number of texels on each refresh.
for(const resolution of [768,1536])for(const offset of [pilotSunOffset,new T.Vector3(-142,53,54),new T.Vector3(72,161,54)]){
 const sun=new T.DirectionalLight()
 sun.shadow.mapSize.setScalar(resolution)
 const size=offset===pilotSunOffset?89:62
 Object.assign(sun.shadow.camera,{left:-size,right:size,bottom:-size,top:size,far:495})
 sun.shadow.camera.updateProjectionMatrix()
 let last
 for(let i=0;i<100;i++){
  const anchor=new T.Vector3(-14200+i*12.8,50+.9*i,-14880+i*1.9)
  placeSun(sun,anchor,offset)
  assert(sun.target.position.distanceTo(anchor)<size*2/resolution)
  assert(sun.position.clone().sub(sun.target.position).distanceTo(offset)<1e-8)
  sun.updateMatrixWorld()
  sun.target.updateMatrixWorld()
  sun.shadow.updateMatrices(sun)
  const uv=new T.Vector3(-14163,52,-14877).applyMatrix4(sun.shadow.matrix).multiplyScalar(resolution)
  if(last)for(const d of [uv.x-last.x,uv.y-last.y])assert(Math.abs(d-Math.round(d))<1e-6)
  last=uv
 }
}

// A raised deck across a cell boundary shades the road below it. Neither
// tunnel segments nor flush landings should leave a mark on the pavement.
const span={p:[[-48,0],[48,0]],w:12,y:[7,7],deck:true}
for(const [r,expected] of [[span,true],[{...span,y:[0,0]},false],[{...span,tunnel:true},false],[{...span,deck:false},false]]){
 const atlas=makeOcclusionAtlas([],[],[r])
 const {data,width}=atlas.texture.image
 for(const x of [0,260,-260,0]){
  atlas.update(x,0)
  assert.equal(data[0]>150,expected)
  assert.equal(data[0],data[width-1])
  assert.equal(data[width*12],0)
 }
 atlas.update(0,0,true)
 assert(data.every(p=>!p))
}
console.log('Shadow alignment, deck shade, atlas seams and day/night reset passed')
