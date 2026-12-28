import {aprons} from './merge-aprons.js'
import {shoulders} from './swept-shoulders.js'
import {drapedDeck,fitRamps,rampLevel} from './ramp-grade.js'
// One cross section per degree-two node, even where OSM splits names, lane
// counts or directions. The two ends meet on the same mitre in world space.
// Long vehicles sweep the outside of the tight Lam Tin bridge curves.
// Share the enlarged section at a join and taper both sides into it.
const pavedHalf=r=>r.w*.5+(r.easternTunnelLink&&r.mappedBridge?.95:0)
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
 return {normals,widths,flare,lengths,start,end,nodes:pts.map((_,i)=>node(i))}
}

// Taper the lanes, keeping the parapet and its rail the same thickness
// on both sides of a change in carriageway width.
export function deckOffset(offset,half,width){
 return Math.abs(offset)>=half?offset+Math.sign(offset)*(width-half):offset*width/half
}

export function deckSpan(r,i,{normals,widths,flare,nodes}){
 const [x,z]=r.p[i-1],[X,Z]=r.p[i],w=r.w/2
 const a=normals[i-1],b=normals[i],A=nodes[i-1],B=nodes[i]
 const y=A.fitted??r.y[i-1],slope=(B.fitted??r.y[i])-y
 const near=drapedDeck(A,B)
 return (t,s,h=0)=>{
  // The short Cotton Tree connector fans back into three lanes.
  if(r.id===249578516)s*=1+1.49*((i-1+t)/(r.p.length-1))**2
  const side=s<0?0:1
  const margin=Math.sign(s)*Math.min(1,Math.max(0,(Math.abs(s)-w+.42)/.42))
  const left=(deckOffset(s,w,widths[i-1])+margin*flare[i-1][side])*(1-t)
  const right=(deckOffset(s,w,widths[i])+margin*flare[i][side])*t
  const px=x+(X-x)*t+left*a[0]+right*b[0],pz=z+(Z-z)*t+left*a[1]+right*b[1]
  const level=near?rampLevel(A,B,t,px,pz,y+slope*t):y+slope*t
  return [px,level+h+.012,pz]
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
