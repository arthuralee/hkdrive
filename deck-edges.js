// Test whether the edge continues onto actual adjacent pavement. A centreline
// radius cannot distinguish an overlapping flyover from a usable lane split.
import {sections,deckSpan} from './deck-joins.js'
import {height} from './elevation.js'
import {drapedDeck,rampLevel} from './ramp-grade.js'
const cache=new WeakMap(),joinCache=new WeakMap()
const drivableStep=.32
function outline(r,net,joints){
 let roads=cache.get(joints)
 if(!roads)cache.set(joints,roads=new WeakMap())
 if(roads.has(r))return roads.get(r)
 const section=sections(r,net,joints),w=r.w*.5+.34
 const spans=new Map()
 for(let i=1;i<r.p.length;i++){
  const at=deckSpan(r,i,section),start=section.nodes[i-1],end=section.nodes[i]
  const a=at(0,-w),b=at(0,w),c=at(1,w),d=at(1,-w)
  const xs=[a[0],b[0],c[0],d[0]],zs=[a[2],b[2],c[2],d[2]]
  spans.set(start,{a,b,c,d,at,i,minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs),
   start,end,landing:drapedDeck(start,end)})
 }
 roads.set(r,spans)
 return spans
}
function sharedNodes(r,other,net,joints){
 let roads=joinCache.get(r)
 if(!roads){roads=new WeakMap();joinCache.set(r,roads)}
 if(roads.has(other))return roads.get(other)
 const nodes=[]
 for(const p of r.p){
  const node=net.nodes.get(p.join(','))
  if((joints.legs.get(node)??[]).some(({e})=>e.r===other))nodes.push(node)
 }
 roads.set(other,nodes)
 return nodes
}
// Barycentric interpolation over the same diagonal used to tessellate the deck.
function across(x,y,z,s,a,b,c,first){
 const dx=b[0]-a[0],dz=b[2]-a[2],ex=c[0]-a[0],ez=c[2]-a[2]
 const det=dx*ez-dz*ex
 if(Math.abs(det)<1e-9)return
 const u=((x-a[0])*ez-(z-a[2])*ex)/det,v=(dx*(z-a[2])-dz*(x-a[0]))/det
 if(u<-.00001||v<-.00001||u+v>1.00001)return
 if(!s.landing)return a[1]+(b[1]-a[1])*u+(c[1]-a[1])*v-y
 const t=first?v:u+v,{start,end}=s
 const floor=start.fitted+(end.fitted-start.fitted)*t
 return rampLevel(start,end,t,x,z,floor)+.012-y
}
export function adjoiningDecks(net,joints,r,i,at,around){
 const w=r.w*.5+.34,candidates=[],ground=[]
 const A=net.nodes.get(r.p[i-1].join(',')),B=net.nodes.get(r.p[i].join(','))

 const a=at(0,-w),b=at(0,w),c=at(1,w),d=at(1,-w)
 const length=Math.hypot(B.x-A.x,B.z-A.z)
 if(length>40){
  const nearby=new Set(around)
  const steps=Math.ceil(length/40)
  for(let j=0;j<=steps;j++){
   const [x,,z]=at(j/steps,0)
   for(const edge of net.around(x,z))nearby.add(edge)
  }
  around=nearby
 }
 const padding=.55
 const l=Math.min(a[0],b[0],c[0],d[0])-padding,h=Math.max(a[0],b[0],c[0],d[0])+padding
 const t=Math.min(a[2],b[2],c[2],d[2])-padding,u=Math.max(a[2],b[2],c[2],d[2])+padding
 for(const edge of around){
  if(edge.r.tunnel||edge.rev&&edge.id>edge.rev.id)continue
  if(!edge.r.deck){
   ground.push(edge)
   continue
  }
  if(edge.r===r&&(edge.a===A||edge.b===A||edge.a===B||edge.b===B))continue
  const p=outline(edge.r,net,joints).get(edge.a)
  if(!p||p.end!==edge.b||p.maxX<l||p.minX>h||p.maxZ<t||p.minZ>u)continue
  const joins=edge.r===r?[]:sharedNodes(r,edge.r,net,joints).filter(n=>
   n.x>l-36&&n.x<h+36&&n.z>t-36&&n.z<u+36)
  candidates.push({p,joins})
 }
 return (x,y,z)=>{
  for(const {p,joins} of candidates){
   if(x<p.minX||x>p.maxX||z<p.minZ||z>p.maxZ)continue
   const level=across(x,y,z,p,p.a,p.b,p.c,true)??across(x,y,z,p,p.a,p.c,p.d,false)
   if(level===undefined)continue
   // A joined uphill branch may occupy the rail envelope before its
   // floor matches this span. Keep the tighter limit on a downward step.
   if(level>=-drivableStep&&level<=drivableStep)return true
   if(level>drivableStep&&level<=.78&&joins.some(n=>Math.hypot(x-n.x,z-n.z)<36))return true
  }
  for(const e of ground){
   const dx=x-e.a.x,dz=z-e.a.z
   const along=dx*e.dx+dz*e.dz
   if(along<-.04||along>e.len+.04||Math.abs(dx*e.dz-dz*e.dx)>e.r.w/2)continue
   if(Math.abs(height(x,z)-y)<=drivableStep)return true
  }
  return false
 }
}
export function edgeState(at,other,r,s,t){
 const w=r.w*.5+.34
 const [x,y,z]=at(t,w*s),[cx,,cz]=at(t,0)
 const cross=Math.max(.01,Math.hypot(x-cx,z-cz))
 const dx=(x-cx)/cross,dz=(z-cz)/cross
 // A banked approach needs a rail where the outside verge drops away.
 const lip=.16,vergeGrade=.18
 const gradeAt=d=>y-height(x+dx*d,z+dz*d)<=lip+vergeGrade*d
 if(gradeAt(0)&&gradeAt(.35)&&gradeAt(.7))return 'grade'
 // The asphalt inside the barrier belongs to this span. Check the seam
 // and the continuation past it to keep the parapet on the outside.
 if(other(x,y,z)&&other(x+dx*.04,y,z+dz*.04))return 'merge'
 // Both faces of the parapet must be clear of a connecting carriageway.
 // At a skewed merge its wheel envelope can reach the rail before the
 // neighbouring slab overlaps the far edge of this section.
 const [ix,iy,iz]=at(t,(r.w*.5+.06)*s)
 if(other(ix,iy,iz)&&other((x+ix)*.5,(y+iy)*.5,(z+iz)*.5))return 'merge'
 return 'rail'
}

export function joinedRail(net,joints,r,i,at,side,t,green){
 const node=net.nodes.get(r.p[i-1+t].join(','))
 const legs=joints.legs.get(node)
 if(legs?.length!==2)return false
 const from=net.nodes.get(r.p[i-1].join(',')),to=net.nodes.get(r.p[i].join(','))
 const next=legs.find(({e})=>e.r!==r||e.a!==from||e.b!==to)?.e
 if(!next)return false
 const way=next.r,sameHeight=green===(way.id===46766849||/Wong Chuk Hang|Ocean Park Road/.test(way.en))
 if(!sameHeight)return false
 const span=outline(way,net,joints).get(next.a)
 if(!span||span.end!==next.b)return false
 const end=next.a===node?0:1
 const outside=at(t,side*(r.w*.5+.34)),inside=at(t,side*(r.w*.5+.06))
 function matches(p,q){return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<.005}
 for(const s of [-1,1]){
  if(!matches(outside,span.at(end,s*(way.w*.5+.34)))||!matches(inside,span.at(end,s*(way.w*.5+.06))))continue
  const around=net.around(node.x,node.z)
  const adjacent=adjoiningDecks(net,joints,way,span.i,span.at,around)
  const distance=1/(6*Math.ceil(next.len))
  return edgeState(span.at,adjacent,way,s,end?1-distance:distance)==='rail'
 }
 return false
}
