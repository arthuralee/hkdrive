// Offline constrained fit on the same full-width cross sections as the
// renderer. Run with empty offsets, after flyover-headroom-check --sweep.
import {auditNetwork} from './audit-network.mjs'
import {roadY} from './decks.js'
import {deckJoints,sections,deckSpan} from './deck-joins.js'
import {readFileSync,writeFileSync} from 'node:fs'
const {data,net}=auditNetwork(),joints=deckJoints(net)
console.log(data.curveStats)
const flags=JSON.parse(readFileSync(process.argv[2])),pairs=new Set(flags.map(h=>[h.upper,h.lower].join('/')))
const edges=net.links.filter(e=>!e.r.tunnel&&(!e.rev||e.id<e.rev.id))
const decks=edges.filter(e=>e.r.deck)
const locked=new Set(net.links.filter(e=>e.r.tunnel).flatMap(e=>[e.a,e.b]))
const sectionsByRoad=new Map(),corridor=new Map(),nodes=[]
for(const n of joints.legs.keys()){
 n.shift=0
 n.move=!n.atGrade&&!locked.has(n)&&n.seam>1
 nodes.push(n)
}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
function span(e){
 if(corridor.has(e))return corridor.get(e)
 let at
 const w=e.r.w*.5+(e.r.deck?.34:-.42)
 if(e.r.deck){
  if(!sectionsByRoad.has(e.r)){
   const section=sections(e.r,net,joints)
   sectionsByRoad.set(e.r,{section,indices:new Map(section.nodes.map((n,i)=>[n,i]))})
  }
  const {section,indices}=sectionsByRoad.get(e.r)
  const i=section.nodes.findIndex((n,i)=>n===e.a&&section.nodes[i+1]===e.b||n===e.b&&section.nodes[i+1]===e.a)
  if(i>=0)at=deckSpan(e.r,i+1,section)
 }if(!at)at=(t,s)=>[e.a.x+t*e.dx*e.len-s*e.dz,0,e.a.z+t*e.dz*e.len+s*e.dx]
 const points=[at(0,-w),at(1,-w),at(1,w),at(0,w)]
 corridor.set(e,points);return points
}
function clip(poly,other){
 for(let j=0;j<4&&poly.length;j++){
  const [x,,z]=other[j],[X,,Z]=other[(j+1)%4]
  const side=([a,,b])=>(X-x)*(b-z)-(Z-z)*(a-x)
  let p=poly.at(-1),s=side(p),out=[]
  for(const q of poly){
   const d=side(q)
   if((d>0)!==(s>0))out.push(p.map((v,i)=>v+(q[i]-v)*s/(s-d)))
   if(d>=0)out.push(q)
   p=q;s=d
  }
  poly=out
 }
 return poly
}
const hard=[],soft=[],previous=[],grades=[]
function constrain(e,f,x,z,gap,target,list){
 const w=new Map()
 for(const [edge,sign] of [[e,1],[f,-1]]){
  if(!edge.r.deck)continue
  const t=clamp(((x-edge.a.x)*edge.dx+(z-edge.a.z)*edge.dz)/edge.len,0,1)
  for(const [n,k] of [[edge.a,1-t],[edge.b,t]])if(n.move)w.set(n,(w.get(n)||0)+k*sign)
 }
 const weights=[...w],den=weights.reduce((s,[n,v])=>s+v*v,0)
 if(den<.001)return
 list.push({weights,den,gap,target})
}
let crossing=0
for(const e of decks){
 const x=(e.a.x+e.b.x)/2,z=(e.a.z+e.b.z)/2
 for(const f of net.around(x,z,Math.ceil((e.len*.5+18)/40))){
  if(f.r.tunnel||f.rev&&f.id>f.rev.id||f.r.deck&&e.id>=f.id)continue
  if(e.a===f.a||e.a===f.b||e.b===f.a||e.b===f.b)continue
  const near=(e.r.w+f.r.w)*.55+1
  if(Math.abs((x-f.a.x)*f.dz-(z-f.a.z)*f.dx)>near+e.len*.5)continue
  const poly=clip(span(e),span(f))
  if(poly.length<3)continue
  const det=e.dx*f.dz-e.dz*f.dx,dx=f.a.x-e.a.x,dz=f.a.z-e.a.z
  const t=(dx*f.dz-dz*f.dx)/det,u=(dx*e.dz-dz*e.dx)/det
  const center=Math.abs(det)>=.05&&t>.01&&t<e.len-.01&&u>.01&&u<f.len-.01&&e.r!==f.r
  if(center){poly.push([e.a.x+t*e.dx,0,e.a.z+t*e.dz]);crossing++}
  const fix=pairs.has(e.r.id+'/'+f.r.id)||pairs.has(f.r.id+'/'+e.r.id)
  const samples=poly.map(([x,,z])=>[x,z,roadY(e,x,z)-roadY(f,x,z)])
  const mean=samples.reduce((v,p)=>v+p[2],0)/samples.length
  const invert=mean<0&&f.r.deck,a=invert?f:e,b=invert?e:f
  const split=center||Math.abs(mean)>2.35
  for(const [x,z,d] of samples){
   const gap=invert?-d:d
   if(center||gap>=5.65)constrain(a,b,x,z,gap,center?5.78:Math.min(5.73,gap),hard)
   else if(fix&&split)constrain(a,b,x,z,gap,5.79,soft)
   else if(fix||Math.abs(gap)<.36)constrain(a,b,x,z,gap,0,fix?soft:previous)
  }
 }
}
for(const e of decks){
 const {a,b,len}=e
 if(!a.move&&!b.move)continue
 grades.push({a,b,dy:b.fitted-a.fitted,max:Math.max(.118*len,Math.abs(b.fitted-a.fitted)+.003*len)})
}
function apply(list,k,zero=false){
 for(const {weights,den,gap,target} of list){
  let d=target-gap
  for(const [n,v] of weights)d-=n.shift*v
  if(target&&d<=0)continue
  if(zero&&Math.abs(d)<Math.max(.11,Math.abs(gap)))continue
  d=clamp(d/den,-.8,.8)*k
  for(const [n,v] of weights)n.shift=clamp(n.shift+d*v,Math.max(-3.5,n.base-n.fitted-.06<0?n.base-n.fitted-.06:0),4.5)
 }
}
console.log({crossing,hard:hard.length,soft:soft.length,previous:previous.length})
for(let step=0;step<135;step++){
 if(step<85){
  for(const n of nodes)n.shift*=.976
  apply(soft,.34*(1-step/109))
 }
 apply(previous,.35,true)
 for(const {a,b,dy,max} of grades){
  const diff=dy+b.shift-a.shift
  const adjust=(diff-clamp(diff,-max,max))/(a.move+b.move)
  if(a.move)a.shift+=adjust
  if(b.move)b.shift-=adjust
 }
 apply(hard,.89)
}
const out={}
const {throats}=await import('./fit-followup.mjs')
for(const n of nodes){
 const d=Math.min(...throats.map(([x,z])=>Math.hypot(x-n.x,z-n.z)))
 n.shift*=clamp((d-33)/32,0,1)
}
for(const n of nodes)if(Math.abs(n.shift)>.003)out[n.x+','+n.z]=+n.shift.toFixed(4)
console.log(Object.keys(out).length)
writeFileSync('overlap-levels.js','// Offline vertical corrections in metres from overlap-fit.mjs\nexport default '+JSON.stringify(out)+'\n')
