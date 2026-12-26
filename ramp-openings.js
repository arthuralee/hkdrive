// The same ramp footprints cut the raised pavement, kerbs and edge paint,
// keep fixtures out of the throat and give the tyres an uninterrupted lane.
import {deckJoints,sections,deckSpan} from './deck-joins.js'
import {height,terrainVersion} from './elevation.js'

const maps=new WeakMap()
export function registerNetwork(data,net){ maps.set(data,{net}) }
export function rampOpenings(data){
 const map=maps.get(data)
 if(!map)return
 if(map.version===terrainVersion)return map.cache
 const {net}=map,joints=deckJoints(net),grid=new Map()
 const key=(x,z)=>Math.floor(x/20)+10000*Math.floor(z/20)
 function add(points){
  const xs=points.map(p=>p[0]),zs=points.map(p=>p[2])
  const left=Math.min(...xs),right=Math.max(...xs),low=Math.min(...zs),high=Math.max(...zs)
  const planes=points.map(([x,,z],i)=>{
   const [X,,Z]=points[(i+1)%4],dx=X-x,dz=Z-z
   const len=Math.hypot(dx,dz)||1
   return [dz/len,-dx/len,(dx*z-dz*x)/len]
  })
  const patch={left,right,low,high,planes}
  for(let i=Math.floor((left-3)/20);i<=Math.floor((right+3)/20);i++)
   for(let j=Math.floor((low-3)/20);j<=Math.floor((high+3)/20);j++){
    const k=i+10000*j
    if(!grid.has(k))grid.set(k,[])
    grid.get(k).push(patch)
   }
 }
 for(const r of data.roads){
  if(!r.deck)continue
  const section=sections(r,net,joints)
  for(let i=1;i<r.p.length;i++){
   const a=section.nodes[i-1],b=section.nodes[i]
   if(Math.min(a.apron,b.apron)>=16)continue
   const pt=deckSpan(r,i,section),w=r.w*.5+.34
   // Cut only where the slab is still at pavement level. Elevated crossings
   // retain the sidewalk, road markings and furniture underneath.
   const low=t=>[-w,0,w].some(s=>{const [x,y,z]=pt(t,s);return y-height(x,z)<.34})
   if(!low(0)&&!low(.5)&&!low(1))continue
   let f=0,g=1
   while(f<.9&&!low(f))f+=.1
   while(g>.1&&!low(g))g-=.1
   f=Math.max(0,f-.1);g=Math.min(1,g+.1)
   if(g>f)add([pt(f,-w),pt(f,w),pt(g,w),pt(g,-w)])
  }
 }
 function intersects(x,z,size){
  for(let i=Math.floor(x/20);i<=Math.floor((x+size)/20);i++)
   for(let j=Math.floor(z/20);j<=Math.floor((z+size)/20);j++)
    if(grid.has(i+10000*j))return true
  return false
 }
 function contains(x,z,margin=0){
  const candidates=grid.get(key(x,z))
  return candidates?.some(p=>p.planes.every(([dx,dz,c])=>dx*x+dz*z+c>=-margin))
 }
 // Subtract a convex quad by retaining the portion outside each edge in
 // succession. The interior remainder alone advances to the next edge.
 function subtract(poly,{planes},margin,out){
  if(planes.some(([dx,dz,c])=>poly.every(([x,,z])=>dx*x+dz*z+c+margin<=0))){
   out.push(poly);return
  }
  for(const [dx,dz,c] of planes){
   let a=poly.at(-1),d=dx*a[0]+dz*a[2]+c+margin
   const inside=[],outside=[]
   for(const b of poly){
    const e=dx*b[0]+dz*b[2]+c+margin
    if((d<0)!==(e<0)){
     const t=d/(d-e),p=a.map((v,i)=>v+t*(b[i]-v))
     inside.push(p);outside.push(p)
    }
    ;(e<0?outside:inside).push(b)
    a=b;d=e
   }
   if(outside.length>=3)out.push(outside)
   if(inside.length<3)break
   poly=inside
  }
 }
 function clip(poly,emit,margin=0){
  let x=Infinity,z=Infinity,X=-Infinity,Z=-Infinity
  for(const p of poly){
   x=Math.min(x,p[0]);z=Math.min(z,p[2]);X=Math.max(X,p[0]);Z=Math.max(Z,p[2])
  }
  const a=key(x,z),b=key(X,Z)
  let patches=grid.get(a)
  if(a!==b){
   let all
   for(let i=Math.floor(x/20);i<=Math.floor(X/20);i++)
    for(let j=Math.floor(z/20);j<=Math.floor(Z/20);j++){
     const list=grid.get(i+10000*j)
     if(list){all??=new Set();for(const p of list)all.add(p)}
    }
   patches=all
  }
  if(!patches)return emit(poly)
  let pieces=[poly]
  for(const patch of patches){
   if(x>patch.right+margin||z>patch.high+margin||X<patch.left-margin||Z<patch.low-margin)continue
   const next=[]
   for(const p of pieces)subtract(p,patch,margin,next)
   pieces=next
   if(!pieces.length)return
  }
  for(const p of pieces)emit(p)
 }
 map.version=terrainVersion
 return map.cache={contains,clip,intersects}
}
