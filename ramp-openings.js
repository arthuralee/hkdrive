// The same ramp footprints cut the raised pavement, kerbs and edge paint,
// keep fixtures out of the throat and give the tyres an uninterrupted lane.
import {deckJoints,sections,deckSpan} from './deck-joins.js'
import {drapePolygon} from './drape.js'
import {wearingOffset,drapedDeck,rampLevel,hasGroundShoulder} from './ramp-grade.js'
import {height,terrainVersion} from './elevation.js'

// Use the same tessellation for the wearing surface and the cutting planes.
export function drapeDeckBand(pt,A,B,length,regional,u,v,h,g,t0,t1,weld,emit){
 // Resolve the non-linear crossfall at a shared shoulder. A single
 // triangle across the whole deck can put a lane well below its paint.
 const banked=hasGroundShoulder(A,B)
 const steps=Math.ceil((t1-t0)*length/(banked ? .39 : regional ? 2.6 : 1.35))
 const across=banked?Math.ceil(Math.abs(v-u)/.33):1
 const vertices=weld?new Map():null
 function vertex(t,s,offset){
  const [x,,z]=pt(t,s)
  // Weld corners on the terrain diagonal before clipping. Sub-millimetre
  // slivers otherwise collapse in Float32 on one side of the split only.
  const d=x-z,diagonal=Math.round(d/10)*10
  if(banked&&weld&&Math.abs(d-diagonal)<.001)return [z+diagonal,0,z,t,offset,s]
  return [x,0,z,t,offset,s]
 }
 function gridPoint(value){
  const nearest=Math.round(value/10)*10
  return Math.fround(Math.abs(value-nearest)<.0025?nearest:value)
 }
 for(let j=0;j<steps;j++){
  const a=t0+(t1-t0)*j/steps,b=t0+(t1-t0)*(j+1)/steps
  for(let k=0;k<across;k++){
   const l=u+(v-u)*k/across,r=u+(v-u)*(k+1)/across
   const H=h+(g-h)*k/across,G=h+(g-h)*(k+1)/across
   drapePolygon([vertex(a,l,H),vertex(a,r,G),vertex(b,r,G),vertex(b,l,H)],piece=>{
    for(const p of piece){
     const t=p[3],offset=p[4]
     if(vertices){
      p[0]=gridPoint(p[0])
      p[2]=gridPoint(p[2])
     }
     const [x,,z]=p
     const y=rampLevel(A,B,t,x,z,A.fitted+(B.fitted-A.fitted)*t)+wearingOffset(A,B,t)+offset
     if(vertices){
      // Cuts can reach one grid corner from different directions. Keep
      // their rendered heights exactly shared after Float32 rounding.
      const id=x+','+z,shared=vertices.get(id)
      if(shared!==undefined&&Math.abs(shared-y)<.005)p[1]=shared
      else{vertices.set(id,y);p[1]=y}
     }else p[1]=y
    }
    emit(piece)
   })
  }
 }
}
const maps=new WeakMap()
export function registerNetwork(data,net){ maps.set(data,{net}) }
export function rampOpenings(data){
 const map=maps.get(data)
 if(!map)return
 if(map.version===terrainVersion)return map.cache
 const {net}=map,joints=deckJoints(net),grid=new Map()
 const key=(x,z)=>Math.floor(x/20)+10000*Math.floor(z/20)
 // Hundreds of thousands of ramp triangles used to retain five arrays of
 // coefficients each. Store the same planes in contiguous Float64 pages.
 // Only the nearby cells expand to the array interface used for clipping.
 const pages=[],decoded=new Map(),stride=26,perPage=2048
 let used=0
 function patchAt(id){
  let patch=decoded.get(id)
  if(patch)return patch
  const page=pages[Math.floor(id/perPage)],start=id%perPage*stride
  const n=page[start+4],planes=[]
  for(let i=0;i<n;i++){
   const j=start+5+i*4
   planes.push([page[j],page[j+1],page[j+2],page[j+3]])
  }
  patch={left:page[start],right:page[start+1],low:page[start+2],high:page[start+3],cut:n===5,planes,perimeter:page[start+25]}
  if(decoded.size>=2048)decoded.delete(decoded.keys().next().value)
  decoded.set(id,patch)
  return patch
 }
 function add(points,cut=false,half=0,head=false,tail=false){
  let area=0
  for(let i=0;i<points.length;i++){
   const [x,,z]=points[i],[X,,Z]=points[(i+1)%points.length]
   area+=x*Z-z*X
  }
  if(area>0)points=points.slice().reverse()

  const xs=points.map(p=>p[0]),zs=points.map(p=>p[2])
  const left=Math.min(...xs),right=Math.max(...xs),low=Math.min(...zs),high=Math.max(...zs)
  let perimeter=0
  const planes=points.map(([x,,z,t,,s],i)=>{
   const [X,,Z]=points[(i+1)%points.length],dx=X-x,dz=Z-z
   const [,,,T,,S]=points[(i+1)%points.length]
   if(cut&&(Math.abs(s-S)<1e-7&&Math.abs(Math.abs(s)-half)<1e-7||
      Math.abs(t-T)<1e-7&&(head&&t<1e-7||tail&&t>1-1e-7)))perimeter|=1<<i
   const len=Math.hypot(dx,dz)||1
   return [dz/len,-dx/len,(dx*z-dz*x)/len]
  })
  // In a hillside cutting, remove only terrain above this deck. Preserve
  // any lower road underneath it and a separate road with overhead clearance.
  if(cut){
   const [[x,y,z],[X,Y,Z],[u,v,w]]=points
   const det=(X-x)*(w-z)-(Z-z)*(u-x)
   if(Math.abs(det)<1e-7)return
   const dx=((Y-y)*(w-z)-(v-y)*(Z-z))/det
   const dz=((X-x)*(v-y)-(Y-y)*(u-x))/det
   const c=y-dx*x-dz*z
   planes.push([-dx,-dz,.0005-c,1],[dx,dz,c+5.25,-1])
  }
  const patch=used++,start=patch%perPage*stride
  if(!start)pages.push(new Float64Array(perPage*stride))
  const page=pages.at(-1)
  page.set([left,right,low,high,planes.length],start)
  for(let i=0;i<planes.length;i++)page.set(planes[i],start+5+i*4)
  page[start+25]=perimeter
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
   const pt=deckSpan(r,i,section),w=r.w*.5+.34
   const landing=drapedDeck(a,b)
   const head=i===1&&!joints.ends.has(a),tail=i===r.p.length-1&&!joints.ends.has(b)
   const cut=tri=>{
    const levels=tri.map(([x,y,z,...profile])=>[Math.fround(x),Math.fround(y),Math.fround(z),...profile])
    let high=-Infinity,low=Infinity
    const record=y=>{
     high=Math.max(y,high);low=Math.min(y,low)
    }
    if(landing){
     for(const [x,y,z] of levels)record(height(x,z)-y)
    }else{
     // On a terrain cell the height difference is affine. Include
     // ridges inside the wearing surface and the raised pavement.
     drapePolygon(levels.map(([x,y,z])=>[x,-y,z]),piece=>{
      for(const [,y] of piece)record(y)
     })
    }
    if(high>-.16&&low<5.25)add(levels,true,w,head,tail)
   }
   if(landing){
    const length=section.lengths[i]-section.lengths[i-1]
    drapeDeckBand(pt,a,b,length,!!r.regional,-w,w,0,0,0,1,true,piece=>{
     for(let j=2;j<piece.length;j++)cut([piece[0],piece[j-1],piece[j]])
    })
   }else{
    const A=[...pt(0,-w),0,0,-w],B=[...pt(0,w),0,0,w]
    const C=[...pt(1,w),1,0,w],D=[...pt(1,-w),1,0,-w]
    cut([A,B,C]);cut([C,D,A])
    continue
   }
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
  return candidates?.some(id=>patchAt(id).planes.every(([dx,dz,c,dy])=>dx*x+dz*z+c+(dy?dy*(height(x,z)+.15):0)>=-margin))
 }
 // Subtract a convex patch by retaining the portion outside each plane in
 // succession. The interior remainder alone advances to the next edge.
 function subtract(poly,planes,margin,out,coplanar,bed){
  if(planes.some(([dx,dz,c,dy=0],i)=>poly.every(([x,y,z])=>dx*x+dz*z+c+dy*y+margin+(i===3?coplanar:0)<=0))){
   out.push(poly);return
  }
  for(let i=0;i<planes.length;i++){
   const [dx,dz,c,dy=0]=planes[i],offset=c+margin+(i===3?coplanar:0)
   let a=poly.at(-1),d=dx*a[0]+dz*a[2]+dy*a[1]+offset
   const inside=[],outside=[]
   for(const b of poly){
    const e=dx*b[0]+dz*b[2]+dy*b[1]+offset
    if((d<0)!==(e<0)){
     const t=d/(d-e),p=a.map((v,i)=>v+t*(b[i]-v))
     inside.push(p);outside.push(p)
    }
    ;(e<0?outside:inside).push(b)
    a=b;d=e
   }
   if(outside.length>=3)out.push(outside)
   if(inside.length<3)return
   poly=inside
  }
  if(bed){
   // Keep a recessed course under shallow joins. It closes hairline
   // cracks between the terrain cut and the tiled wearing surface.
   const [dx,dz,c]=planes[3]
   const underside=[]
   for(const [x,y,z] of poly){
    const deck=-dx*x-dz*z-c
    if(y-deck>.36)return
    underside.push([x,Math.min(y,deck)-.058,z])
   }
   bed(underside)
  }
 }
 // The surface renderer supplies the layer flag and absolute elevations.
 // Paint and fixture layouts omit it and still use the flat apron footprint.
 function clip(poly,emit,margin=0,surfaceLayer=null,sidewall,bed){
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
  const cutEdges=sidewall?[]:null
  // Give the wearing surface ownership of the near-coplanar asphalt
  // at the landing without touching roads underneath a raised crossing.
  const coplanar=surfaceLayer===true?.018:0
  for(const id of patches){
   const patch=patchAt(id)
   if(patch.cut!==(surfaceLayer!==null))continue
   if(x>patch.right+margin||z>patch.high+margin||X<patch.left-margin||Z<patch.low-margin)continue
   const next=[]
   for(const p of pieces)subtract(p,patch.planes,margin,next,coplanar,patch.cut?bed:null)
   if(cutEdges&&patch.perimeter&&next.some(p=>!pieces.includes(p)))cutEdges.push(patch)
   pieces=next
   if(!pieces.length)return
  }
  for(const p of pieces){
   emit(p)
   if(!cutEdges?.length)continue
   for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length]
    if(Math.hypot(a[0]-b[0],a[2]-b[2])<.001)continue
    const mid=a.map((v,j)=>(v+b[j])*.5)
    for(const {planes,perimeter} of cutEdges){
     const distance=([dx,dz,c,dy=0],[x,y,z])=>dx*x+dz*z+c+dy*y
     const clippedDistance=(plane,p,j)=>distance(plane,p)+margin+(j===3?coplanar:0)
     // A height-plane cut can expose a narrow step between the lower
     // approach and the wearing surface, just like a footprint edge.
     // Only the actual footprint can have a retaining wall. Edges
     // introduced by the tessellator leave stripes across the carriageway.
     const planeIndex=planes.findIndex((plane,j)=>(perimeter&(1<<j))&&Math.abs(clippedDistance(plane,a,j))<1e-6&&
        Math.abs(clippedDistance(plane,b,j))<1e-6)
     if(planeIndex<0||
        !planes.every((plane,j)=>clippedDistance(plane,mid,j)>=-1e-6))continue
     const toe=p=>[p[0],Math.min(p[1]-.0245,p[1]-distance(planes[3],p)-.0245),p[2]]
     sidewall([a,b,toe(b),toe(a)])
     break
    }
   }
  }
 }
 map.version=terrainVersion
 return map.cache={contains,clip,intersects}
}
