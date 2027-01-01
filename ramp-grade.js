import verticalCurves from "./deck-profiles.js"
import {tonkinGrades,lamTinGrades} from './junction-grades.js'
import {fitForks} from './flyover-fit.js'
import {fitCottonGrades} from './cotton-fit.js'
import offsets from './overlap-levels.js'
import {fitLandings} from './landing-fit.js'
// Keep the shared part of a fork on the through street. Distances are
// measured along deck links, independent of way direction and way splits.
import {height,terrainVersion} from './elevation.js'

const prepared=new WeakMap()
const groundShoulders=new WeakMap()
const shoulderReach=.65
const shoulderRise=1.35
function shoulderCoverage(road,x,z){
 const dx=x-road.a.x,dz=z-road.a.z
 const along=dx*road.dx+dz*road.dz
 const across=Math.abs(dx*road.dz-dz*road.dx)-road.r.w/2
 const outside=Math.max(0,across,-along,along-road.len)
 const t=Math.max(0,1-outside/shoulderReach)
 return t*t*(3-2*t)
}
// Only blend at verified shallow overlaps. Elsewhere a near-parallel
// street can belong to a different level, e.g. the far side of a cutting.
const banked=new Set([
 85201064,85243299,25604844,
 736516642,829702264,837569414,1306575662,875712329,
 1120727254,1120933223,-1000047,-1000102,-1000105,-1000106,
 -1000052,-1000164,-1000165,-1000166,-1000135
])
function markGroundShoulder(net,e){
 if(!banked.has(e.r.id))return
 // Retain a suspended approach even when a street passes underneath.
 if(Math.min(e.a.fitted-e.a.base,e.b.fitted-e.b.base)>4.15)return
 const {a,b}=e,half=e.r.w/2+.34
 const probes=[],samples=Math.max(2,Math.ceil(e.len/4))
 for(let j=0;j<=samples;j++){
  const t=j/samples
  const y=a.fitted+t*(b.fitted-a.fitted)
  const x=a.x+t*(b.x-a.x),z=a.z+t*(b.z-a.z)
  for(const side of [-1,1]){
   const X=x+side*half*e.dz,Z=z-side*half*e.dx
   const rise=y-height(X,Z)
   if(rise>-.20&&rise<shoulderRise)probes.push([X,Z])
  }
 }
 if(!probes.length)return
 const near=new Set(),steps=Math.max(1,Math.ceil(e.len/35))
 for(let j=0;j<=steps;j++){
  const t=j/steps
  for(const street of net.around(a.x+t*(b.x-a.x),a.z+t*(b.z-a.z))){
   if(!street.r.deck&&!street.r.tunnel&&(!street.rev||street.id<street.rev.id)&&
      Math.abs(e.dx*street.dx+e.dz*street.dz)>.48)near.add(street)
  }
 }
 const shoulders=[...near].filter(street=>probes.some(([x,z])=>shoulderCoverage(street,x,z)>0))
 if(!shoulders.length)return
 for(const n of [a,b]){
  if(!groundShoulders.has(n))groundShoulders.set(n,new Set())
  for(const street of shoulders)groundShoulders.get(n).add(street)
 }
}
export function hasGroundShoulder(a,b){
 return groundShoulders.has(a)||groundShoulders.has(b)
}
export function drapedDeck(a,b){
 return Math.min(a.apron,b.apron)<16||hasGroundShoulder(a,b)
}
export const deckNetworks=new WeakMap()
export function fitRamps(net) {
 if(!terrainVersion || prepared.get(net)===terrainVersion)return
 prepared.set(net,terrainVersion)
 const legs=new Map(), edges=[],queue=[]
 function add(node,edge,other,sign){
  if(!legs.has(node))legs.set(node,[])
  legs.get(node).push({edge,other,sign})
 }
 for(const e of net.links){
  if(!e.r.deck || !e.r.one&&!e.rev)continue
  edges.push(e)
  add(e.a,e,e.b,1);add(e.b,e,e.a,-1)
  e.a.design=e.designA??=e.y0
  e.b.design=e.designB??=e.y0+e.slope*e.len
 }
 for(const [n,list] of legs){
  n.fitted=n.design; n.base=height(n.x,n.z)
  groundShoulders.delete(n)
  n.seam=Infinity
  n.apron=Infinity
  // A through deck can share an OSM node with the street far below it.
  // Only actual near-grade connections should slope into the ground.
  n.mappedGrade??=!!n.atGrade
  n.atGrade=n.mappedGrade&&!(list.length>1&&n.design-n.base>=4.15)
  // The Lam Tin feeder terminates on the deck. Its old design level is
  // over five metres above the smoothed street, but there is no lower exit.
  if(n.mappedGrade&&n.x===6225.73&&n.z===1105.77)n.atGrade=true
  if(!n.atGrade)continue
  n.seam=0
  // At a fork, a shoulder of one arm can reach several metres along
  // the other. Keep their shared footprint at street level.
  n.apron=0
  for(const a of list)for(const b of list)if(a!==b){
   const cross=Math.abs(a.edge.dx*b.edge.dz-a.edge.dz*b.edge.dx)
   n.apron=Math.min(n.apron,-Math.min(5,(a.edge.r.w*.5+1.25)*cross))
  }
  const feeds=net.around(n.x,n.z).filter(e=>!e.r.deck&&!e.r.tunnel&&(e.a===n||e.b===n))
  for(const {edge:e,sign} of list)for(const f of feeds){
   // A crossing that ends at the foot of the ramp is not a parallel lane.
   const dot=(e.dx*f.dx+e.dz*f.dz)*sign*(f.a===n?1:-1)
   if(dot<.16||!feeds.some(g=>(e.dx*g.dx+e.dz*g.dz)*sign*(g.a===n?1:-1)<-.25))continue
   const overlap=(f.r.w*.5+Math.min(2.1,e.r.w*.5))/Math.sqrt(Math.max(.001,1-dot*dot))
   n.apron=Math.min(n.apron,-Math.min(26,overlap,f.len))
  }
  queue.push(n)
 }
 for(let i=0;i<queue.length;i++){
  const n=queue[i]
  for(const {edge,other} of legs.get(n)){
   const d=n.apron+edge.len
   const s=n.seam+edge.len
   if((d>=other.apron||d>35)&&(s>=other.seam||s>12))continue
   other.apron=Math.min(d,other.apron)
   other.seam=Math.min(s,other.seam)
   queue.push(other)
  }
 }
 // Preserve overhead crossings. Only refit the low end of the approach,
 // and propagate the grade constraint so the original deck is met gradually.
 const lower=[]
 fitLandings(net,lower)
 for(const n of legs.keys()){
  if(n.apron>5)continue
  const h=n.base
  // The seam always sits on the street. Propagate the full height
  // difference up the approach before blending the edges. Otherwise a
  // 2.4–4.15 m mismatch is compressed into the last 3.5 metres.
  if(n.design-h>2.4&&!n.atGrade)continue
  const t=Math.min(1,Math.max(0,(n.apron-2)/3))
  n.fitted=h+Math.max(0,n.design-h)*t*t*(3-2*t)
  if(n.fitted<n.design)lower.push(n)
 }
 for(let i=0;i<lower.length;i++){
  const n=lower[i]
  for(const {edge,other} of legs.get(n)){
   if(other.atGrade)continue
   const y=n.fitted+edge.len*.158
   if(y<other.fitted-.00001){
    other.fitted=y
    lower.push(other)
   }
  }
 }
 // Work back from spans with overhead clearance. Never lower one of
 // those spans to meet a proposed approach, even on a short connector.
 const fixed=[]
 for(const n of legs.keys())if(!n.atGrade&&n.fitted<n.design&&n.design-n.base>=4.15){
  n.fitted=n.design
  fixed.push(n)
 }
 for(let i=0;i<fixed.length;i++){
  const n=fixed[i]
  for(const {edge,other} of legs.get(n)){
   const y=Math.min(other.design,n.fitted-edge.len*.18)
   if(!other.atGrade&&y>other.fitted+.00001){
    other.fitted=y
    fixed.push(other)
   }
  }
 }
 // Continue the wheel plane through name and width changes. A long
 // wheelbase may already be on the next way while its centre is not.
 function continuation(leg,node,direction){
  let best,score=.4
  for(const {edge,sign} of legs.get(node)){
   if(edge===leg||edge.rev===leg)continue
   const dot=(leg.dx*edge.dx+leg.dz*edge.dz)*sign*direction
   if(dot>score){score=dot;best=edge}
  }
  return best
 }
 if(net.regionalFit)for(const n of legs.keys())n.fitted+=offsets[net.original?.get(n.x+","+n.z)??n.x+","+n.z]||0
 // At Boundary Street the two surface lanes converge on the landing
 // from both sides. End the descent before they reach the parapets.
 // Spread the drop back toward the last overhead crossing.
 for(const [key,y] of [['33.953,-1840.747',11.57],['42.367,-1841.113',10.04],['50.78,-1841.48',8.52],['59.06,-1841.79',7.05]]){
  const n=net.nodes.get(key)
  if(legs.has(n))n.fitted=Math.max(n.base,y)
 }
 // The level correction at the Kai Fuk fork stopped at the OSM way
 // split and left a 9 m step over a single car length. Carry it down
 // the long approach, keeping the parallel lanes on the same grade.
 const kai=net.nodes.get('4959.56,-605.92')
 if(kai?.fitted!=null&&net.regionalFit)kai.fitted=Math.max(kai.fitted,20.45)
 const sampled=new Set()
 for(const {r} of edges)if(r.taperControls&&!sampled.has(r)){
  sampled.add(r)
  for(const {a,b,point,t} of r.taperControls){
   const at=p=>net.nodes.get(p.join(','))
   const n=at(point),A=at(a),B=at(b)
   if(!n.atGrade)n.fitted=A.fitted+(B.fitted-A.fitted)*t
  }
  for(const f of r.throats||[]){
   if(!f.level||[-1000184,1128468449,813593899,539649030].includes(r.id))continue
   const points=f.start?r.p:[...r.p].reverse()
   const root=net.nodes.get(points[0].join())
   let d=0,prev=root
   for(const p of points.slice(1,-1)){
    const n=net.nodes.get(p.join())
    d+=Math.hypot(n.x-prev.x,n.z-prev.z)
    if(d>=12||n.atGrade||legs.get(n).length!==2)break
    const hold=[1343460362,1343460363,813593899,539649030,-1000184,1128468449].includes(r.id)?6:3.6
    const u=Math.max(0,(d-hold)/(12-hold))
    n.fitted=root.fitted+(n.fitted-root.fitted)*u*u*(3-2*u)
    prev=n
   }
  }
 }
 // Upper deck clearance at the two Lam Tin ramp crossings and the
 // Chatham Road bus approaches. Taper along connected deck spans, never
 // transfer the elevation to a different road underneath the crossing.
 // Keep the two Cha Kwo Ling grades together over the shared nose
 // and recover the mapped vertical separation by the next station.
 if(net.regionalFit)for(const n of legs.keys()){
  const d=Math.hypot(n.x-6078.18,n.z-8.34)
  if(d>6||!legs.get(n).some(l=>l.edge.r.id===813593899||l.edge.r.id===539649030))continue
  const u=Math.max(0,(d-2.8)/3.2)
  n.fitted=17.247+(n.fitted-17.247)*u*u*(3-2*u)
 }
 const clearance=new Map([
  [561312062,[6512,843,19.9,11]],[561312081,[6565,805,36.2,13]],
  [45729482,[1533,1,24.4,10]],[53470404,[884,477,18.7,8]],[53470396,[875,475,18.6,9]]
 ])
 const repair=[]
 for(const {r,a,b} of edges){
  const spec=clearance.get(r.id)
  if(!spec)continue
  const [x,z,y,reach]=spec
  for(const n of [a,b]){
   const target=y-Math.max(0,Math.hypot(n.x-x,n.z-z)-reach)*.18
   if(!n.atGrade&&n.fitted<target){n.fitted=target;repair.push(n)}
  }
 }
 for(let i=0;i<repair.length;i++){
  const n=repair[i]
  for(const {other,edge} of legs.get(n)){
   const y=n.fitted-edge.len*.19
   if(!other.atGrade&&other.fitted<y-.001){other.fitted=y;repair.push(other)}
  }
 }
 if(net.regionalFit){
  fitForks(net,legs,edges)
  fitCottonGrades(net,edges)
  // The Garden Road slip ends inside the full width of the main
  // carriageway. Drape the whole shared apron over the same terrain.
  for(const e of edges)if(e.r.id===1593247573||e.r.id===42255308||e.r.id===284648294){
   for(const n of [e.a,e.b]){n.apron=0;n.seam=0;n.fitted=n.base}
  }
 }
 tonkinGrades(net,legs)
 lamTinGrades(net,legs)
 // Later clearance corrections must not float a street junction. Keep
 // the fitted node shared by all incident sections at the pavement.
 for(const n of legs.keys())if(n.atGrade&&n.seam===0)n.fitted=n.base
 // The portal at Po Lam Road North was joined to the high point of
 // the viaduct in a single span. Spread the rise across the crossing
 // and keep the deepest beams clear of the road underneath.
 if(net.regionalFit){
  const profiles=new Map([[8259,68.02],[8269,69.21],[8279,69.42],
   [8257,69.31],[8265,70.52],[8272,71.36]])
  for(const n of legs.keys()){
   if(n.x<8256||n.x>8280||n.z< -1240||n.z> -1210||n.atGrade)continue
   const y=profiles.get(Math.round(n.x))
   if(y!=null&&legs.get(n).some(l=>l.edge.r.en==='Tseung Kwan O Tunnel Road'))n.fitted=y
  }
 }
 // A restored approach may span several consecutive at-grade side
 // streets. Suppress the isolated hump between them, and soften the
 // short touchdown on either side without moving elevated crossings.
 for(const [n,list] of legs){
  if(n.atGrade||list.length!==2||n.fitted-n.base>=4.15||!list.every(l=>l.edge.r.tunnelApproach))continue
  const [left,right]=list
  if(left.other.atGrade&&right.other.atGrade){
   n.fitted=n.base
   n.apron=n.seam=0
  }else for(const {other,edge} of list)if(other.atGrade&&edge.len>=10){
   n.fitted=Math.max(n.base,Math.min(n.fitted,other.base+.125*edge.len))
  }
 }
 // Offline vertical curves share one control across every incident span.
 if(net.regionalFit&&!net.skipVerticalCurves)for(const [key,y] of verticalCurves){
  const n=net.nodes.get(key)
  if(n&&!n.atGrade&&n.seam>0)n.fitted=y
 }
 for(const e of edges)markGroundShoulder(net,e)
 for(const e of edges){
  for(const leg of e.rev?[e,e.rev]:[e]){
   deckNetworks.set(leg,net)
   if(!leg.before&&!leg.a.atGrade)leg.supportBefore=continuation(leg,leg.a,-1)
   if(!leg.after&&!leg.b.atGrade)leg.supportAfter=continuation(leg,leg.b,1)
   leg.y0=leg.a.fitted
   leg.slope=(leg.b.fitted-leg.a.fitted)/leg.len
   leg.landing=drapedDeck(leg.a,leg.b)
  }
 }
}

// The deck's render offset must vanish at a flush street connection.
// Otherwise the exposed 12 mm slab face aliases into black dots across
// the carriageway. Keep full separation elsewhere, including crossings.
export function wearingOffset(a,b,t){
 const u=a.atGrade&&a.seam===0?0:1
 const v=b.atGrade&&b.seam===0?0:1
 return .012*((1-t)*u+t*v)
}

// Blend out crossfall over the first exposed metres rather than placing a
// horizontal slab on a sloping kerb. Rendering and wheel support share this.
export function rampLevel(a,b,t,x,z,y){
 const ground=height(x,z)

 const along=Math.max(0,(1-t)*Math.min(36,a.apron)+t*Math.min(36,b.apron))
 const d=Math.min(1,along/11)
 const center=a.base+(b.base-a.base)*t
 // Ease in the rise so staggered carriageways meet without a lip.
 const seam=(1-t)*Math.min(14,a.seam)+t*Math.min(14,b.seam)
 // Finish at the design profile even when a coarse terrain cell projects
 // above it. Clamping here leaves a vertical crack at the first open span.
 const rise=y-center+(center-ground)*d*d*(3-2*d)
 const blend=Math.min(1,Math.max(along,seam-3.5)/3.5)
 // A flush control can itself have been raised to respect headroom.
 // Preserve that solved height right through the seam instead of dropping
 // the entire correction in the last two metres of a span.
 const endRise=n=>n.seam===0&&!n.atGrade&&n.fitted>n.base+.15?n.fitted-n.base:0
 const forced=(1-t)*endRise(a)+t*endRise(b)
 const floor=ground+rise-(rise-forced)*(1-blend)**2
 const start=groundShoulders.get(a),end=groundShoulders.get(b)
 const exposure=floor-ground
 if((!start&&!end)||exposure<=0||exposure>=shoulderRise)return floor
 // Bring the edge into a verified ground carriageway. A nearby low
 // shoulder can meet the street across the bank without lowering a
 // grade-separated span. Interpolate support from shared nodes so the
 // two adjoining meshes agree at their mitre.
 let before=0,after=0
 if(start)for(const street of start)before=Math.max(before,shoulderCoverage(street,x,z))
 if(end)for(const street of end)after=Math.max(after,shoulderCoverage(street,x,z))
 const cover=before+(after-before)*t
 const taper=Math.max(0,Math.min(1,(shoulderRise-exposure)/(shoulderRise-.52)))
 return floor-exposure*cover*taper*taper*(3-2*taper)
}
