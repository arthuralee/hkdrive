import {floorFor} from './decks.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {height,setTerrain} from './elevation.js'
import {boreHeight} from './bore.js'
import {gravity,seat,incline} from './grade.js'
import {network} from './net.js'
import {places,locate} from './places.js'
import {Object3D,Vector3} from 'three'

const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const data=JSON.parse(readFileSync('data.json')),net=network(data)
const spawn=name=>{const n=locate(net,places.find(p=>p[0]===name));return net.pose(n.e,n.t,net.lane(n.e,Math.floor((n.e.r.lanes-1)/2)))}
const car=new Object3D
for(const [name,min,max] of [['Central',2,10],['Mid-Levels',75,135],['The Peak',370,435],['Causeway Bay',2,10],['Victoria Harbour',-26,-18]]){
 const p=spawn(name),under=name==='Victoria Harbour'
 const alt=seat(car,p,under)
 console.log(name,alt.toFixed(1)+'m', (100*incline(p,under?boreHeight:height,6)).toFixed(1)+'%')
 assert(alt>=min&&alt<=max)
 const front=new Vector3(0,0,-1).applyQuaternion(car.quaternion)
 assert(Math.abs(front.y/Math.hypot(front.x,front.z)-incline(p,under?boreHeight:height,1.45))<1e-6)
}
assert(gravity(10,.1,.1)<10&&gravity(10,-.1,.1)>10&&gravity(-10,.1,.1)<-10)
assert.equal(gravity(0,.12,.1),0)
assert.equal(gravity(.01,.12,.1),0)
for(const [x,z] of [[1091.82,1092.61],[1082.03,1095.89],[1322.13,2915.56],[1333.98,2922.32]])assert.equal(boreHeight(x,z),height(x,z))
const grades=[]
let worst={},minY=Infinity
for(const e of net.links){
 if(e.rev&&e.id>e.rev.id)continue
 const sample=floorFor(e)
 for(let t=0;t<e.len;t+=4){
   const x=e.a.x+t*e.dx,z=e.a.z+t*e.dz
   const slope=Math.abs(incline({x,z,ang:e.ang},sample,2))
   if(!e.r.tunnel)minY=Math.min(minY,sample(x,z))
   assert(Number.isFinite(slope))
   if(slope>(worst.slope||0))worst={slope,x,z,road:e.r.en}
   grades.push(slope)
 }
}
grades.sort((a,b)=>a-b)
console.log(grades.length,'samples, p50/p95/p99', [.5,.95,.99].map(q=>(grades[Math.floor(q*grades.length)]*100).toFixed(1)+'%'),'worst',worst,'minimum surface',minY)
assert(worst.slope<.22&&minY>1)
const peak=locate(net,places.find(p=>p[0]==='The Peak'))
const chater=locate(net,places.find(p=>p[0]==='Central'))
const descent=net.route(peak,chater)
assert(descent&&descent.path[0]===peak.e)
assert(height(peak.x,peak.z)-height(chater.x,chater.z)>365)
assert(height(-1067,7136)>15)
console.log('Peak Road to Central',Math.round(descent.len),'m. Bridge elevation',height(-1067,7136).toFixed(1),'m.')
