// Regression cameras from the 51-route audit. Measure the actual
// packed ground at both sides of a 2 m vehicle, in the direction driven.
import assert from 'node:assert/strict'
import {auditNetwork} from './audit-network.mjs'
import {height} from './elevation.js'
const {net}=auditNetwork()
const samples=[
 ['04-16',6341.81,113.62,131],
 ['24-20',5705.26,-319.07,113],
 ['42-02',5979.07,-140.39,138],
 ['42-01',5723.84,-311.25,113],
 ['04-15',6180.22,-4.03,125],
 ['42-03',6180.36,-3.93,125],
 ['04-12',5272.04,-486.72,111],
]
for(const [id,x,z,heading] of samples){
 const a=heading*Math.PI/180,dx=Math.cos(a),dz=Math.sin(a)
 const roll=Math.atan(Math.abs(height(x+dx,z+dz)-height(x-dx,z-dz))/2)*180/Math.PI
 console.log(id,roll.toFixed(2),'degrees')
 assert(roll<6.2,'Crossfall at '+id)
}
let count=0
const approaches=new Set([832119282,830808882,852393023,852393024])
for(const {r,a,b,len} of net.links){
 if(!r.deck)continue
 if(approaches.has(r.id)){
  count++
  assert(Math.abs(a.fitted-b.fitted)/len<.155,'Portal ramp grade on '+r.id)
 }
 if(a.atGrade&&a.seam===0)assert(Math.abs(a.fitted-a.base)<.01,'Floating landing on '+r.id)
}
assert(count>=8)
console.log(count,'portal spans and all street joins checked')
// The street between the two station ramps must climb gradually
// and meet both approaches without a step.
const street=[[5780.16,-244.87],[5779.33,-251.61],[5779.92,-260.62],[5781.96,-266.73],[5785.52,-273.47]]
for(let i=1;i<street.length;i++){
 const [x,z]=street[i-1],[X,Z]=street[i]
 const grade=Math.abs(height(X,Z)-height(x,z))/Math.hypot(X-x,Z-z)
 assert(grade<.16,'Kwun Tong Road surface grade '+grade)
}
// The old absolute portal values were estimates above the flyover.
const mouths=[]
for(const id of [24208344,40530041]){
 const r=net.links.find(e=>e.r.id===id).r
 for(const k of [0,-1]){
  const y=height(...r.p.at(k))
  assert(Math.abs(y-r.profile.at(k))<.01,'Underpass seam '+id)
  mouths.push(y)
 }
 for(let i=1;i<r.p.length;i++){
  const [x,z]=r.p[i-1],[X,Z]=r.p[i]
  assert(Math.abs(r.profile[i]-r.profile[i-1])<.14*Math.hypot(x-X,z-Z),'Underpass grade '+id)
 }
}
assert(Math.abs(mouths[1]-mouths[2])<.6&&Math.abs(mouths[0]-mouths[3])<.6)
for(const key of ['5780.16,-244.87','5825.75,-208.45','5833.39,-210.34']){
 const n=net.nodes.get(key)
 assert(n.atGrade&&Math.abs(n.fitted-n.base)<.01,'Kwun Tong junction '+key)
}
// A one-way exit also has an incoming bore. Never move its endpoint
// when smoothing deck nodes on the far side of the tunnel.
const exit=net.nodes.get('8242.4,-1233.88')
const tube=net.links.find(e=>e.r.id===28109408&&e.b===exit)
assert(Math.abs(exit.fitted-tube.r.profile.at(-1))<.16,'Tseung Kwan O east portal seam')
assert(net.nodes.get('6225.73,1105.77').atGrade,'Lam Tin feeder must remain connected')
