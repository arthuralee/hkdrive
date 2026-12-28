// Test whether the edge continues onto actual adjacent pavement. A centreline
// radius cannot distinguish an overlapping flyover from a usable lane split.
import {sections,deckSpan} from './deck-joins.js'
import {height} from './elevation.js'
const cache=new WeakMap(),joinCache=new WeakMap()
function outline(r,net,joints){
 let roads=cache.get(joints)
 if(!roads)cache.set(joints,roads=new WeakMap())
 if(roads.has(r))return roads.get(r)
 const section=sections(r,net,joints),w=r.w*.5+.34
 const spans=new Map()
 for(let i=1;i<r.p.length;i++){
  const at=deckSpan(r,i,section)
  const a=at(0,-w),b=at(0,w),c=at(1,w),d=at(1,-w)
  const xs=[a[0],b[0],c[0],d[0]],zs=[a[2],b[2],c[2],d[2]]
  spans.set(section.nodes[i-1],{a,b,c,d,minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs),
   landing:Math.min(section.nodes[i-1].apron,section.nodes[i].apron)<16,at,w})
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
 const h=s.landing?s.at(first?v:u+v,s.w*(2*(first?u+v:u)-1))[1]:a[1]+(b[1]-a[1])*u+(c[1]-a[1])*v
 return h-y
}
export function adjoiningDecks(net,joints,r,i,at,around){
 const w=r.w*.5+.34,candidates=[],ground=[]
 const A=net.nodes.get(r.p[i-1].join(',')),B=net.nodes.get(r.p[i].join(','))
 const joinedToRoad=node=>(joints.legs.get(node)??[]).some(({e})=>e.r===r)

 const a=at(0,-w),b=at(0,w),c=at(1,w),d=at(1,-w)
 const padding=.55
 const l=Math.min(a[0],b[0],c[0],d[0])-padding,h=Math.max(a[0],b[0],c[0],d[0])+padding
 const t=Math.min(a[2],b[2],c[2],d[2])-padding,u=Math.max(a[2],b[2],c[2],d[2])+padding
 for(const edge of around){
  if(edge.r.tunnel)continue
  if(!edge.r.deck){
   if(joinedToRoad(edge.a)||joinedToRoad(edge.b))ground.push(edge)
   continue
  }
  if(edge.r===r&&(edge.a===A||edge.b===A||edge.a===B||edge.b===B))continue
  const p=outline(edge.r,net,joints).get(edge.a)
  if(!p||p.maxX<l||p.minX>h||p.maxZ<t||p.minZ>u)continue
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
   if(level>=-.29&&level<=.29)return true
   if(level>.29&&level<=.78&&joins.some(n=>Math.hypot(x-n.x,z-n.z)<36))return true
  }
  for(const e of ground){
   const dx=x-e.a.x,dz=z-e.a.z
   const along=dx*e.dx+dz*e.dz
   if(along<-.04||along>e.len+.04||Math.abs(dx*e.dz-dz*e.dx)>e.r.w/2)continue
   if(Math.abs(height(x,z)-y)<.21)return true
  }
  return false
 }
}
export function edgeState(at,other,r,s,t){
 const w=r.w*.5+.34
 const [x,y,z]=at(t,w*s),[cx,cy,cz]=at(t,0)
 // The rendered surface has a 12 mm anti-flicker offset at ground level.
 // A ramp is no longer flush as soon as either its centre or edge rises.
 if(y-height(x,z)<=.0121&&cy-height(cx,cz)<=.0121)return 'grade'
 const cross=Math.max(.01,Math.hypot(x-cx,z-cz))
 const dx=(x-cx)/cross,dz=(z-cz)/cross
 // Check the seam and the continuation on the far side. The driving
 // surface inside the barrier already belongs to this span.
 if(other(x,y,z)&&other(x+dx*.12,y,z+dz*.12))return 'merge'
 return 'rail'
}
