import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {laneStyleCode,roadLayout,roadLayoutSamples as n,roadLayoutStep as step} from './road-layout.js'

const road={en:'Aberdeen Reservoir Road',p:[[-225,6],[0,6],[275,6]],w:7,lanes:2}
const layout=roadLayout([road])
const reverse=roadLayout([{...road,p:road.p.slice().reverse()}])
const code=laneStyleCode(road)
assert.equal(Math.floor(code/4),5)
assert.equal(Math.floor(laneStyleCode({...road,en:'Chater Road'})/4),3)
assert.equal(Math.floor(laneStyleCode({...road,en:'Johnston Road'})/4),4)
assert.equal(Math.floor(laneStyleCode(road,true)/4),1)
assert.equal(roadLayout([{...road,deck:true},{...road,tunnel:true}])(0,0),null)
for(const x of [-200,0]){
 const samples=layout(x,0).image.data
 assert.deepEqual(samples,reverse(x,0).image.data)
 for(let i=0;i<n;i++){
  const start=4*(n+i)
  assert.equal(samples[start],x+(i+.5)*step)
  assert.equal(samples[start+1],0)
  assert(Math.abs(samples[start+3]-code)<.00001)
 }
}
// A perpendicular street straddling the tile cut should fade the same
// corners on either side. Low five bits and the fractional pitch survive.
const crossing=roadLayout([road,{...road,en:'Chater Road',p:[[202,-100],[202,100]]}])
const west=crossing(0,0).image.data,east=crossing(200,0).image.data
const mask=(a,x,z)=>Math.floor(a[4*(z*n+x)+3]/32)
assert.equal(mask(west,n-1,1)&10,10)
assert.equal(mask(east,0,1)&5,5)
assert(Math.abs(west[4*(2*n-1)+3]%32-code)<.0001)
const {roads}=JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin')))
const fields=roadLayout(roads)
const tiles=new Set()
for(const r of roads){
 if(r.tunnel||r.deck)continue
 for(const [x,z] of r.p)tiles.add([Math.floor(x/200)*200,Math.floor(z/200)*200].join(','))
}
let cells=0
for(const id of tiles){
 const tex=fields(...id.split(',').map(Number))
 assert(tex,id)
 const a=tex.image.data
 assert(a.every(Number.isFinite),id)
 for(let i=3;i<a.length;i+=4)if(a[i]){
  const pitch=(a[i]%1)*16
  assert(pitch>=1.49&&pitch<=7.01,id)
  cells++
 }
 tex.dispose()
}
console.log(tiles.size,'road tiles and',cells,'oriented surface samples verified')
