import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group,MeshLambertMaterial} from 'three'
import {footwayIndex,footwayTile,roundedFootwayCorners} from './footways.js'

const material=new MeshLambertMaterial()
const ring=[[2,2],[38,2],[38,10],[2,10]]
const index=footwayIndex({
 roads:[{p:[[2,15],[38,15]],w:10,en:'Shau Kei Wan Road',kind:'secondary'}],
 paint:[[0,[[18,10.25],[18.48,10.25],[18.48,15],[18,15]]],
        [0,[[18.85,10.25],[19.33,10.25],[19.33,15],[18.85,15]]]],
})
const tile=footwayTile(index,0,0,null,material)
tile.ring(ring,false)
const group=new Group()
tile.addTo(group)
const geometry=group.getObjectByName('Kerbs and footways').geometry
assert(geometry.index.count>0)
const {position,footwayLayer}=geometry.attributes
const layers=new Set(footwayLayer.array)
for(const layer of [0,1,2,4,5])assert(layers.has(layer),`Atlas layer ${layer}`)
assert(position.array.every(Number.isFinite))
assert(footwayLayer.array.some((layer,i)=>layer===5&&position.getY(i)<.134))
let totalArea=0
tile.pavement([[2,.135,2],[38,.135,10],[2,.135,10]],poly=>{
 for(let i=2;i<poly.length;i++){
  const [x,,z]=poly[0],[a,,b]=poly[i-1],[c,,d]=poly[i]
  totalArea+=Math.abs((a-x)*(d-z)-(b-z)*(c-x))/2
 }
})
assert(totalArea<143&&totalArea>141)

const clipped=footwayTile(index,0,0,{clip(){}},material)
clipped.ring(ring,false)
const empty=new Group()
clipped.addTo(empty)
assert.equal(empty.children.length,0)

const acute=[[20,20],[40,20],[40,24]]
const wedge=[0,0,[[acute]],[[[...acute].reverse()]],[]]
const softened=roundedFootwayCorners(wedge)
assert.notEqual(softened,wedge)
assert.equal(softened[2][0][0].length,15)
assert.deepEqual(softened[2][0][0],[...softened[3][0][0]].reverse())
const grassy=[...wedge.slice(0,4),[[[[19,19],[41,19],[41,25],[19,25]]]]]
assert.equal(roundedFootwayCorners(grassy),grassy)
assert.equal(roundedFootwayCorners(wedge,{contains:()=>true}),wedge)

const data=JSON.parse(readFileSync(new URL('./data.json',import.meta.url)))
const chunk=data.chunks.find(([x,z])=>x===-2200&&z===6600)
const rounded=roundedFootwayCorners(chunk)
const arc=polys=>polys.flat(2).filter(([x,z])=>Math.hypot(x+2188.18,z-6743.05)<2.7)
assert.equal(arc(rounded[2]).length,7)
assert.deepEqual(arc(rounded[2]).map(p=>p.map(v=>v.toFixed(5))),arc(rounded[3]).reverse().map(p=>p.map(v=>v.toFixed(5))))
assert.equal(arc(chunk[2]).length,1)
console.log('Footway geometry, crossing drops, ramp clipping and shared Aberdeen fillet passed.')
