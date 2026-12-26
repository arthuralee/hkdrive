import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Raycaster,Scene,Vector3} from 'three'
import {aberdeenAlignment} from './aberdeen.js'
import {aberdeenTubes} from './aberdeen-render.js'
import {setTerrain} from './elevation.js'

const terrain=gunzipSync(readFileSync(new URL('./terrain.bin',import.meta.url)))
setTerrain(new Int16Array(terrain.buffer,terrain.byteOffset,terrain.length/2))
const data=JSON.parse(readFileSync(new URL('./data.json',import.meta.url)))
const context={fillRect(){},fillText(){}}
globalThis.document={createElement:()=>({getContext:()=>context})}
const scene=new Scene()
const roots=aberdeenTubes(scene,data)
scene.updateMatrixWorld(true)
const ray=new Raycaster()
const up=new Vector3(0,1,0),down=new Vector3(0,-1,0)
const failures=[]
let stations=0,lanes=0

// These bores have continuous linings. Interchange ramps can have deliberate
// openings in their walls where their travel lanes join another branch.
const corridors=[
 ['Western Harbour Crossing',['western-harbour-crossing-30343323','western-harbour-crossing-681882521']],
 ['Eastern Harbour Crossing',['eastern-harbour-crossing-157811791','eastern-harbour-crossing-157811794','eastern-harbour-crossing-157811796']],
 ['Central Kowloon Bypass',['central-kowloon-bypass-504423497','central-kowloon-bypass-504427562']],
 ['Tseung Kwan O–Lam Tin Tunnel',['tseung-kwan-o-lam-tin-tunnel-561197789','tseung-kwan-o-lam-tin-tunnel-561197790']]
]
const bores=corridors.flatMap(([,ids])=>ids)
const roads=data.roads.filter(r=>r.restoredTunnel&&bores.includes(r.bore))
for(const bore of bores)assert(roads.some(r=>r.bore===bore),`Missing bore ${bore}`)
for(const road of roads){
 const {segments,elevation}=aberdeenAlignment(road)
 const meshes=roots.get(road.bore).tube.children
 for(const e of segments){
  const steps=Math.ceil(e.len/2)
  const samples=Array.from({length:steps},(_,i)=>e.len*(i+.5)/steps)
  samples.push(Math.min(.05,e.len/4),e.len-Math.min(.05,e.len/4))
  for(const t of samples){
   const x=e.x+t*e.dx,z=e.z+t*e.dz,y=elevation(e.s+t,e)
   const center=new Vector3(x,y+2.25,z)
   const right=new Vector3(e.dz,0,-e.dx)
   function check(origin,direction,min,max,label){
    ray.set(origin,direction)
    ray.far=max
    const hit=ray.intersectObjects(meshes)[0]
    if(!hit||hit.distance<min)failures.push(
     `${road.id} segment ${e.index} at ${t.toFixed(2)} m: ${label} ${hit?hit.distance.toFixed(3)+' m away':'missing'}`)
   }
   stations++
   for(const side of [-1,1]){
    check(center,right.clone().multiplyScalar(side),road.w/2,road.w/2+2.65,`wall ${side}`)
   }
   for(let lane=0;lane<road.lanes;lane++){
    lanes++
    const origin=center.clone().addScaledVector(right,((road.lanes-1)/2-lane)*road.w/road.lanes)
    check(origin,down,2.19,2.31,`lane ${lane} floor`)
    check(origin,up,2.55,3.3,`lane ${lane} ceiling`)
   }
  }
 }
}
if(failures.length)console.error(failures.slice(0,40).join('\n'))
assert.equal(failures.length,0,'Continuous tunnel lining')
console.log(`Tunnel lining checked in ${bores.length} bores across ${corridors.length} corridors at ${stations} stations and ${lanes} lane positions.`)
