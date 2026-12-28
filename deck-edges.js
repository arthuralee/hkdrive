// Test whether the edge continues onto actual adjacent pavement. A centreline
// radius cannot distinguish an overlapping flyover from a usable lane split.
import {sections,deckSpan} from './deck-joins.js'
import {height} from './elevation.js'
const cache=new WeakMap()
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
// Barycentric interpolation over the same diagonal used to tessellate the deck.
function across(x,y,z,s,a,b,c,first){
 const dx=b[0]-a[0],dz=b[2]-a[2],ex=c[0]-a[0],ez=c[2]-a[2]
 const det=dx*ez-dz*ex
 if(Math.abs(det)<1e-9)return false
 const u=((x-a[0])*ez-(z-a[2])*ex)/det,v=(dx*(z-a[2])-dz*(x-a[0]))/det
 if(u<-.00001||v<-.00001||u+v>1.00001)return false
 const h=s.landing?s.at(first?v:u+v,s.w*(2*(first?u+v:u)-1))[1]:a[1]+(b[1]-a[1])*u+(c[1]-a[1])*v
 return Math.abs(y-h)<.29
}
export function adjoiningDecks(net,joints,r,i,at,around){
 const w=r.w*.5+.34,candidates=[]
 const a=at(0,-w),b=at(0,w),c=at(1,w),d=at(1,-w)
 const l=Math.min(a[0],b[0],c[0],d[0])-.1,h=Math.max(a[0],b[0],c[0],d[0])+.1
 const t=Math.min(a[2],b[2],c[2],d[2])-.1,u=Math.max(a[2],b[2],c[2],d[2])+.1
 for(const edge of around){
  if(!edge.r.deck||edge.r===r)continue
  const p=outline(edge.r,net,joints).get(edge.a)
  if(!p||p.maxX<l||p.minX>h||p.maxZ<t||p.minZ>u)continue
  candidates.push(p)
 }
 return (x,y,z)=>{
  for(const s of candidates){
   if(x<s.minX||x>s.maxX||z<s.minZ||z>s.maxZ)continue
   if(across(x,y,z,s,s.a,s.b,s.c,true)||across(x,y,z,s,s.a,s.c,s.d,false))return true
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
 const back=.04/Math.max(.01,Math.hypot(x-cx,z-cz))
 if(other(x+(x-cx)*back,y,z+(z-cz)*back))return 'merge'
 return 'rail'
}
