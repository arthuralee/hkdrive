// Follow each physical road through shape points and straight continuations.
// A 10% climb followed by a 10% descent is a sharp crest even though both
// individual grades look normal. Check several wheelbase-to-block scales.
import {readFileSync,writeFileSync} from 'node:fs'
import {auditNetwork} from './audit-network.mjs'
import {roadY} from './decks.js'
const exportTo=process.argv.find(v=>v.startsWith('--export='))?.slice(9)
const deckFit=process.argv.find(v=>v.startsWith("--decks="))?.slice(8)
const {net}=auditNetwork(false,!!exportTo,!!(exportTo||deckFit))
const tunnelNodes=new Set()
const incidents=new Map(),links=[],events=[],samples=[],spans=[]
function add(node,e){
 if(!incidents.has(node))incidents.set(node,[])
 incidents.get(node).push(e)
}
for(const e of net.links){
 if(e.r.tunnel){tunnelNodes.add(e.a);tunnelNodes.add(e.b);continue}
 if(e.rev&&e.rev.id<e.id)continue
 add(e.a,e);add(e.b,e)
 links.push(e)
}
function continuation(e,n){
 const sign=e.a===n?-1:1
 let best=.71,next
 for(const f of incidents.get(n)){
  if(f===e||(!!e.r.deck!==!!f.r.deck&&!n.atGrade))continue
  const dot=sign*(f.a===n?1:-1)*(e.dx*f.dx+e.dz*f.dz)
  if(dot<.71)continue
  const score=dot+(e.r===f.r ? .15 : 0)
  if(score>best){best=score;next=f}
 }
 return next
}
// Offline deck constraints. Interpolate only the heights of movable deck
// joints; keep street landings, tunnel ends and crossing headroom fixed.
const keys=[],ids=new Map(),limits=[],curves=[]
function index(n){
 if(n.atGrade||n.seam===0||tunnelNodes.has(n))return -1
 if(!ids.has(n)){
  ids.set(n,keys.length)
  keys.push([n.x+','+n.z,n.fitted])
 }
 return ids.get(n)
}
function clearance(e){
 const a=index(e.a),b=index(e.b)
 if(a<0&&b<0)return
 const count=Math.ceil(e.len/5)
 const nearby=net.around((e.a.x+e.b.x)/2,(e.a.z+e.b.z)/2,Math.ceil((e.len/2+20)/40))
 for(let i=0;i<=count;i++){
  const t=i/count,x=e.a.x+e.dx*t*e.len,z=e.a.z+e.dz*t*e.len
  const y=roadY(e,x,z)
  let lo=-4,hi=4
  for(const f of nearby){
   if(f.r.tunnel||f.r===e.r||f.rev&&f.rev.id<f.id)continue
   const dx=x-f.a.x,dz=z-f.a.z,s=dx*f.dx+dz*f.dz
   if(s<-.5||s>f.len+.5||Math.abs(dx*f.dz-dz*f.dx)>f.r.w/2+.6)continue
   const gap=y-roadY(f,x,z)
   if(gap>=4)lo=Math.max(lo,Math.min(0,6.25-gap))
   if(f.r.deck&&gap<=-4)hi=Math.min(hi,Math.max(0,-6.25-gap))
  }
  if(lo>-4||hi<4)limits.push([a,b,t,lo,hi])
 }
}

function walk(e,d){
 for(let i=0;i<80;i++){
  if(d>=0&&d<=e.len){
   const x=e.a.x+e.dx*d,z=e.a.z+e.dz*d
   const point={x,z,y:roadY(e,x,z),deck:!!e.r.deck,id:e.r.id}
   if(deckFit)point.nodes=e.r.deck?[index(e.a),index(e.b),d/e.len]:[-1,-1,0]
   return point
  }
  const n=d<0?e.a:e.b,remain=d<0?-d:d-e.len
  e=continuation(e,n)
  if(!e)return
  d=e.a===n?remain:e.len-remain
 }
}
let checks=0
for(const e of links){
 let worst
 if(deckFit&&e.r.deck){
  spans.push([index(e.a),index(e.b),e.len,e.b.fitted-e.a.fitted])
  clearance(e)
 }
 const count=Math.ceil(e.len/2)
 for(let j=0;j<=count;j++){
  const d=e.len*j/count,b=walk(e,d)
  for(const radius of [5,10,20]){
   const a=walk(e,d-radius),c=walk(e,d+radius)
   if(!a||!c)continue
   checks++
   const left=b.y-a.y,right=b.y-c.y
   const prominence=Math.min(Math.abs(left),Math.abs(right))
   const deck=a.deck||b.deck||c.deck
   if(deckFit&&deck&&j<count&&Math.abs(left+right)>.02*radius)
    curves.push([...a.nodes,...b.nodes,...c.nodes,radius,left+right])
   if(exportTo&&!deck&&radius>=10&&Math.abs(left+right)>.065*radius&&j<count){
    samples.push([a.x,a.z,b.x,b.z,c.x,c.z,radius])
   }
   if(left*right<=0||prominence<Math.max(.45,.075*radius)||Math.abs(left+right)<.18*radius)continue
   if(!worst||worst.prominence<prominence)worst={deck,name:e.r.en,way:e.r.id,radius,prominence,left,right,a,b,c}
  }
 }
 if(worst){
  const {a,b}=worst
  worst.replay='?inspect='+[a.id,a.x.toFixed(2),a.z.toFixed(2),Math.atan2(b.x-a.x,a.z-b.z).toFixed(4)].join(',')
  events.push(worst)
 }
}
events.sort((a,b)=>b.prominence-a.prominence)
if(deckFit)writeFileSync(deckFit,JSON.stringify({spans,keys,curves,limits}))
if(exportTo)writeFileSync(exportTo+'.profiles',JSON.stringify({samples,spans}))
const out=process.argv.find(v=>v.startsWith('--report='))?.slice(9)
if(out)writeFileSync(out,JSON.stringify(events))
console.log({links:links.length,checks,events:events.length,decks:events.filter(e=>e.deck).length,samples:samples.length})
for(const e of events.slice(0,10))console.log(e.name,e.way,e.b.x.toFixed(1),e.b.z.toFixed(1),e.radius,e.left.toFixed(2),e.right.toFixed(2))
// A sign change can be a genuine summit, so retain the measured outliers
// for review. Fail CI on a new location, reversed sign or higher prominence.
if(process.argv.includes('--baseline')){
 const baseline=JSON.parse(readFileSync('profile-baseline.json'))
 const worse=events.filter(e=>!baseline.some(([way,x,z,h,radius])=>
  way===e.way&&Math.hypot(e.b.x-x,e.b.z-z)<1&&e.radius===radius&&
  Math.sign(h)===Math.sign(e.left)&&e.prominence<=Math.abs(h)+.025))
 if(worse.length){
  console.error('New or sharper vertical reversals',worse.length,worse.slice(0,4))
  process.exitCode=1
 }
}

// Optional paired readings from the same way and world coordinates as
// an earlier report. Never substitute a parallel road or the lower layer.
const previous=process.argv.find(v=>v.startsWith('--compare='))?.slice(10)
if(previous&&out){
 const matched=JSON.parse(readFileSync(previous))
 for(const e of matched){
  e.updated=[e.a,e.b,e.c].map(({x,z,id})=>{
   const p=net.nearest(x,z,null,edge=>edge.r.id===id)
   return p&&p.d<.02?roadY(p.e,x,z):null
  })
 }
 writeFileSync(out+'.paired.json',JSON.stringify(matched))
}
