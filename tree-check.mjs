import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from 'three'
import {setTerrain} from './elevation.js'
import {network} from './net.js'
import {photoStops} from './photo-roads.js'
import {foliage} from './trees.js'

const data=JSON.parse(readFileSync('data.json'))
const raw=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(raw.buffer,raw.byteOffset,raw.byteLength/2))
const net=network(data),stops=photoStops(net)
const active=data.canopy
assert.equal(data.trees.length,0,'legacy roadside scatter was regenerated')
assert.equal(Object.values(data.treeCounts).reduce((a,b)=>a+b),active.length)
const cells=new Map()
let verge=0,minimum=Infinity
for(const [x,z,h,style] of active){
 assert.ok(Number.isFinite(x+z+h)&&h>0)
 assert.ok(['banyan','street','palm','park','wood'].includes(style))
 const i=Math.floor(x/3),j=Math.floor(z/3)
 for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++)
  for(const [X,Z] of cells.get(u+','+v)||[])assert.ok(Math.hypot(x-X,z-Z)>=2.499,'overlapping stems')
 const key=i+','+j
 if(!cells.has(key))cells.set(key,[])
 cells.get(key).push([x,z])
 const near=net.nearest(x,z,null,e=>!e.r.tunnel,net.around(x,z),true)
 if(!near)continue
 const gap=near.d-near.e.r.w/2
 assert.ok(gap>=1.199,'trunk encroaching on '+near.e.r.en+' at '+x+','+z)
 if(gap<=6)verge++
 minimum=Math.min(minimum,gap)
}
const stop=name=>stops.find(s=>s.profile.road===name)
const count=({x,z},radius,kind)=>active.filter(([X,Z,h,s])=>(!kind||kind===s)&&Math.hypot(x-X,z-Z)<radius).length
for(const name of ['Argyle Street','Apliu Street','Hennessy Road','Nathan Road'])
 assert.equal(count(stop(name),45),0,name+' shopping frontage')
// The photo tour covers Mong Kok. Check the Kowloon Park banyans separately.
const banyans=net.nearest(193,820,null,e=>e.r.en==='Nathan Road'&&e.dz>0)
assert.ok(count(banyans,90,'banyan')>=8)
assert.ok(count(stop('Hung Luen Road'),80,'palm')>=3)
assert.ok(count(stop('Magazine Gap Road'),75,'wood')>=20)
assert.ok(count(stop('Peak Road'),80,'wood')>=5)
const scene=new T.Scene(),update=foliage(scene,active)
for(const p of [banyans,stop('Hung Luen Road'),stop('Magazine Gap Road'),stop('Argyle Street'),banyans]){
 update(p.x,p.z)
 scene.updateMatrixWorld(true)
 let trunks=0
 scene.traverse(o=>{
  if(!o.isInstancedMesh)return
  assert.equal(!!o.userData.solid,o.name==='Tree trunks')
  if(o.userData.solid)trunks+=o.count
  o.computeBoundingBox()
  assert.ok(Number.isFinite(o.boundingBox.max.y))
 })
 assert.ok(trunks>=count(p,180))
}
console.log({total:active.length,verge,minimum,counts:data.treeCounts})
