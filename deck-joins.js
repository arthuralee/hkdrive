import {cottonSections} from './cotton-fit.js'
import {fittedJoins} from './fitted-joins.js'
import {widening,transitionAt,laneAxis} from './lane-transitions.js'
import {aprons} from './merge-aprons.js'
import {shoulders} from './swept-shoulders.js'
import {wearingOffset,drapedDeck,fitRamps,rampLevel} from './ramp-grade.js'
// One cross section per degree-two node, even where OSM splits names, lane
// counts or directions. The two ends meet on the same mitre in world space.
// Long vehicles sweep the outside of the tight Lam Tin bridge curves.
// Share the enlarged section at a join and taper both sides into it.
const pavedHalf=r=>r.w*.5+(r.easternTunnelLink&&r.mappedBridge?.95:0)
// x, z, additional paved width, taper length and full-width radius (metres)
const tsingFung=[2378.59,2678.19,1.65,15,5]
const wanChai=[990.06,3143.22,1.45,8,4]
const lamTin=[6681.87,936.74,.52,10,4]
const corridor=[2014.99,2520.54,.6,11,4,1]
const linCheung=[-1949.42,-1966.1,.65,9,3]
const tonkinSlip=[-1896.06,-1998.15,.78,13,7,2]
const sweptBends=new Map([
 [295892925,tonkinSlip],[295892928,tonkinSlip],
 [282868480,linCheung],[217285966,linCheung],
 [896170075,tsingFung],[46890665,tsingFung],
 [1215855369,wanChai],[1194686510,wanChai],
 [-1000218,lamTin],[-1000217,lamTin],
 [-1000208,[6361.63,1127.81,.45,12,3,2]],
 [909080858,corridor],[909080854,corridor]
])
const jointCache=new WeakMap()
export function deckJoints(net){
 fitRamps(net)
 if(jointCache.has(net))return jointCache.get(net)
 const legs=new Map(),ends=new Map()
 function add(n,e,sign){
  let list=legs.get(n)
  if(!list)legs.set(n,list=[])
  list.push({e,dx:e.dx*sign,dz:e.dz*sign})
 }
 for(const e of net.links){
  if(!e.r.deck||!e.r.one&&!e.rev)continue
  add(e.a,e,1);add(e.b,e,-1)
 }
 for(const [n,list] of legs){
  if(list.length!==2)continue
  const [a,b]=list
  const dot=a.dx*b.dx+a.dz*b.dz
  if(dot>-.25)continue
  const dx=(a.dx-b.dx)/(1-dot),dz=(a.dz-b.dz)/(1-dot)
  // Give the swept nose and rear overhang room at abrupt bends.
  const turn=Math.acos(Math.min(1,-dot))
  const w=Math.max(pavedHalf(a.e.r),pavedHalf(b.e.r))+Math.min(1.25,Math.max(0,turn-.22)*1.42)
  ends.set(n,{dx,dz,w,a:a.e.r,b:b.e.r})
 }
 // San Shan Road changes from two to three lanes over a 2 m connector.
 // Start its flare on the preceding span to clear the vehicle overhang
 // in both outside lanes. Both neighbouring rails share this section.
 for(const [n,joint] of ends){
  if([joint.a.id,joint.b.id].includes(-1000064)&&[joint.a.id,joint.b.id].includes(-1000063)){
   const link=legs.get(n).find(({e})=>e.r.id===-1000064).e
   const next=ends.get(link.a===n?link.b:link.a)
   if(next)joint.w=Math.max(joint.w,next.w)
  }
 }
 const joints={legs,ends}
 jointCache.set(net,joints)
 return joints
}
export function sections(r,net,joints){
 const pts=r.p,lengths=[0]
 const dirs=pts.slice(1).map(([x,z],i)=>{
  let a=x-pts[i][0],b=z-pts[i][1],l=Math.hypot(a,b)
  lengths.push(lengths[i]+l)
  return [-b/l,a/l]
 })
 const last=pts.length-1
 const node=i=>net.nodes.get(pts[i].join(','))
 const start=joints.ends.get(node(0)),end=joints.ends.get(node(last))
 const base=pavedHalf(r)
 const taper=(joint,d)=>joint?Math.max(0,1-d/Math.max(9,4*(joint.w-base)))*(joint.w-base):0
 const widths=[],normals=pts.map((p,i)=>{
  const a=dirs[i-1]||dirs[0],b=dirs[i]||a
  const k=1/Math.max(1.45,1+a[0]*b[0]+a[1]*b[1])
  const joint=i===0?start:i===last?end:null
  widths[i]=base+Math.max(taper(start,lengths[i]),taper(end,lengths[last]-lengths[i]))
  // At the tight upper Cotton Tree bend the front and rear corners of
  // a double-decker sweep past the lane edge. Flare the deck and its
  // parapets together, tapering back before either shared section.
  if(r.id===85243300){
   const fromBend=Math.abs(lengths[i]-22)
   widths[i]+=.60*Math.max(0,Math.min(1,(16-fromBend)/10))
  }
  if(joint){
   const sign=(-joint.dz*a[0]+joint.dx*a[1])<0?-1:1
   widths[i]=joint.w
   return [-joint.dz*sign,joint.dx*sign]
  }
  if(i===0||i===last){
   // The two faces of a flared main line must share the same cut even
   // when a third arm meets it at a shallow angle.
   const q=i===0?r.transition?.start:r.transition?.end
   if(q&&[1343460362,151705949,1128468449,-1000183,813593899,255259364,915917701,909080858].includes(r.id)&&q.source==='fork'){
    widths[i]=base+(q.narrow?q.growth:0)+.35
    return [q.nx,q.nz]
   }
   const branches=joints.legs.get(node(i))
   if(branches.length>1||node(i).atGrade)widths[i]+=Math.min(.9,3.8/base)
  }
  return [(a[0]+b[0])*k,(a[1]+b[1])*k]
 })
 // Preserve the lane axes. Only the shoulder, slab edges and parapets
 // flare around tight corners. Both spans use the same joint in world space.
 const flare=pts.map((p,i)=>{
  const offsets=shoulders[p.join(',')]
  const apron=aprons[p.join(",")]||0
  if(!offsets)return [apron,apron]
  const [a,b]=normals[i]
  return [-1,1].map(side=>Math.max(apron,...offsets.map(([x,z,width])=>
   side*(x*a+z*b)>.85?width:0)))
 })
 // Taper the outside shoulder through surveyed tight bends. Both ways
 // at a shared cut use the same extra width, leaving the lane axes fixed.
 const bend=sweptBends.get(r.id)
 if(bend){
  const [x,z,extra,reach,hold,side=0]=bend
  for(let i=0;i<=last;i++){
   const d=Math.hypot(pts[i][0]-x,pts[i][1]-z)
   const u=Math.min(1,Math.max(0,(reach-d)/(reach-hold)))
   const width=extra*u*u*(3-2*u)
   if(side!==1)flare[i][0]+=width
   if(side!==0)flare[i][1]+=width
  }
 }
 // Flare the outer strips independently, never scale the through lanes
 // across the new lane. The slab, collision mesh and deckSupport all
 // consume this same section. Preserve the swept-vehicle clearances.
 if(!fittedJoins.has(r.id))for(let i=0;i<=last;i++){
  const s=lengths[i],q=transitionAt(r,s)
  if(q?.narrow){
   const l=widening(r,s,-1),h=widening(r,s,1)
   widths[i]=Math.max(widths[i],base+Math.min(l,h))
   flare[i][0]=Math.max(flare[i][0],base+l-widths[i])
   flare[i][1]=Math.max(flare[i][1],base+h-widths[i])
  }
  // Spread the former single-station fork shoulder along both arms.
  // A shoulder at the node alone otherwise produces a sawtooth in the rail.
  if(q?.source==='fork'){
   const d=q===r.transition.start?s:lengths[last]-s
   const u=Math.max(0,1-d/Math.min(14,q.run))
   const w=base+(q.narrow?q.growth:0)
   const shoulder=Math.min(.9,3.8/w)*u*u*(3-2*u)
   widths[i]=Math.max(widths[i],base+Math.min(widening(r,s,-1),widening(r,s,1))+shoulder)
  }
  for(const f of r.throats||[]){
   const d=f.start?s:lengths[last]-s
   if(d>=f.reach)continue
   const u=1-d/f.reach,j=f.side>0?1:0
   const extent=Math.min(lengths[last]/2,4)
   const tip=Math.min(1,d/extent,(lengths[last]-d)/extent)
   // Keep the inside of the slip paved while it overlaps the main
   // deck. Avoid pushing the main parapet out past the slip road.
   if(!f.main)flare[i][j]+=1.25*u*u*(3-2*u)*tip
  }
 }
 // On a constrained three-lane split, carry only the far-side
 // shoulder out to the through lane. The inner edge already meets the slip.
 if(fittedJoins.has(r.id))for(let i=0;i<=last;i++){
  const q=transitionAt(r,lengths[i])
  if(!q?.narrow||!q.shift)continue
  const j=q.side>0?0:1
  flare[i][j]=Math.max(flare[i][j],base+widening(r,lengths[i],-q.side)-widths[i])
 }
 // Allow the rear corner of a bus to clear the last Waterloo bend.
 if(r.separated&&(r.id===66348978||r.id===1593247573))for(let i=0;i<=last;i++){
  const d=r.id===66348978?lengths[last]-lengths[i]:lengths[i]
  flare[i][1]+=.38*Math.max(0,1-d/9)
 }
 // Widen the mouths at Sham Mong Road for turning bus overhangs.
 if(net.regionalFit&&[104292066,446822817,786489064,151705892,494454992,446822811,103533614].includes(r.id)){
  for(let i=0;i<=last;i++){
   const [x,z]=pts[i]
   const d=Math.min(Math.hypot(x+2180.74,z+2395.14),Math.hypot(x+2185.27,z+2383.82))
   widths[i]+=.85*Math.max(0,Math.min(1,(13-d)/6))
  }
 }
 // Keep the bus lane axis fixed while flaring only the two shoulders.
 if(net.regionalFit&&r.id===494454992)for(let i=0;i<=last;i++){
  const d=lengths[last]-lengths[i],extra=.5*Math.max(0,1-Math.abs(d-9)/8)
  flare[i][0]+=extra;flare[i][1]+=extra
 }
 cottonSections(r,pts,normals,widths,flare,lengths,joints.legs,node)
 return {normals,widths,flare,lengths,start,end,nodes:pts.map((_,i)=>node(i))}
}

// Taper the lanes, keeping the parapet and its rail the same thickness
// on both sides of a change in carriageway width.
export function deckOffset(offset,half,width){
 return Math.abs(offset)>=half?offset+Math.sign(offset)*(width-half):offset*width/half
}

export function deckSpan(r,i,{normals,widths,flare,nodes,lengths},paint=false){
 const [x,z]=r.p[i-1],[X,Z]=r.p[i],w=r.w/2
 const a=normals[i-1],b=normals[i],A=nodes[i-1],B=nodes[i]
 const y=A.fitted??r.y[i-1],slope=(B.fitted??r.y[i])-y
 const near=drapedDeck(A,B)
 return (t,s,h=0)=>{
  const side=s<0?0:1
  const margin=Math.sign(s)*Math.min(1,Math.max(0,(Math.abs(s)-w+.42)/.42))
  const axis=paint==='axis'?s:paint?laneAxis(r,lengths[i-1]+(lengths[i]-lengths[i-1])*t,s):0
  const left=paint?axis*(1-t):(deckOffset(s,w,widths[i-1])+margin*flare[i-1][side])*(1-t)
  const right=paint?axis*t:(deckOffset(s,w,widths[i])+margin*flare[i][side])*t
  const px=x+(X-x)*t+left*a[0]+right*b[0],pz=z+(Z-z)*t+left*a[1]+right*b[1]
  const level=near?rampLevel(A,B,t,px,pz,y+slope*t):y+slope*t
  return [px,level+h+wearingOffset(A,B,t),pz]
 }
}

// Allow for gentler 3% approaches and the flat portion of a merge.
export const approachLength=135

// Extend the grade join through way splits, but stop before the open spans.
const distanceCache=new WeakMap()
export function approachDistances({legs}){
 if(distanceCache.has(legs))return distanceCache.get(legs)
 const distances=new Map()
 let front=[]
 for(const node of legs.keys()){
  if(!node.atGrade)continue
  front.push(node)
  distances.set(node,0)
 }
 while(front.length){
  const next=[]
  for(const node of front){
   for(const {e} of legs.get(node)){
    const other=e.a===node?e.b:e.a
    const distance=distances.get(node)+e.len
    if(distance>approachLength||distance>=(distances.get(other)??Infinity))continue
    distances.set(other,distance)
    next.push(other)
   }
  }
  front=next
 }
 distanceCache.set(legs,distances)
 return distances
}
