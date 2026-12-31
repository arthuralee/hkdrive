import * as T from 'three'
import {height} from './elevation.js'

// The road graph starts the underpass at the grade break. The covered
// part starts farther in, at the last straight section before cross traffic.
// Keep the routing nodes and surveyed tyre heights unchanged.
export function openCut(road,alignment,end){
 if(road.en!=='Pedder Street Underpass'||!road.profile)return
 const {segments,length,elevation}=alignment
 const sign=end.entry?1:-1
 const e=end.entry?segments[2]:segments.at(-3)
 const station=end.entry?e.s+e.len:e.s
 const run=end.entry?station:length-station
 const x=e.x+(end.entry?e.dx*e.len:0), z=e.z+(end.entry?e.dz*e.len:0)
 const dx=(x-end.x)/run,dz=(z-end.z)/run
 const gate={...end,x,z,dx,dz,y:elevation(station,e),slope:sign*(road.profile[e.index+1]-road.profile[e.index])/e.len}
 return {gate,run,end,station}
}

export function inCut(cuts,p){
 return cuts?.some(({gate:g})=>(p.x-g.x)*g.dx+(p.z-g.z)*g.dz<0)
}

// The trench is real geometry in the exterior scene. Only the covered
// portion beyond the headwall needs an interior projection.
export function buildCut(group,cut,road,alignment,half){
 const {gate:g,end,run}=cut
 const origin=new T.Group()
 origin.name=road.en+' open approach'
 origin.position.set(end.x,end.y,end.z)
 origin.rotation.y=Math.atan2(-g.dx,-g.dz)
 group.add(origin)
 const point=(u,s,h)=>[u,h,-s]
 const floor=s=>alignment.elevation(end.entry?s:alignment.length-s)-end.y
 const rim=(side,s)=>Math.max(floor(s)+.38,height(end.x+s*g.dx-side*g.dz*half,end.z+s*g.dz+side*g.dx*half)-end.y+.44)
 const pos=[],colors=[],c=new T.Color()
 function quad(a,b,d,e,color){
  c.setHex(color)
  for(const p of [a,b,d,a,d,e]){
   pos.push(...p)
   colors.push(c.r,c.g,c.b)
  }
 }
 function beam(a,b,u,v,h,k,tint){
  const f=(s,x,y)=>point(x,s,y(s))
  quad(f(a,u,h),f(a,v,h),f(b,v,h),f(b,u,h),tint)
  quad(f(a,u,k),f(b,u,k),f(b,v,k),f(a,v,k),tint)
  for(const x of [u,v])quad(f(a,x,h),f(b,x,h),f(b,x,k),f(a,x,k),tint)
  for(const s of [a,b])quad(f(s,u,h),f(s,u,k),f(s,v,k),f(s,v,h),tint)
 }
 const n=Math.ceil(run/1.9)
 for(let i=0;i<n;i++){
  const a=i*run/n,b=(i+1)*run/n
  function paint(u,v,y,tint){
   const pt=(s,x)=>point(x,s,floor(s)+y)
   quad(pt(a,u),pt(a,v),pt(b,v),pt(b,u),tint)
  }
  if(i===0){
   const pt=(u,t)=>point(u,t,floor(0)+.009)
   quad(pt(-half,-.23),pt(half,-.23),pt(half,.02),pt(-half,.02),0x414247)
  }
  paint(-half,half,.007,0x414247)
  if(i%3!==2)paint(-.072,.072,.019,0xe3e1d5)
  for(const side of [-1,1]){
   const u=side*half,r=s=>rim(side,s)
   paint(u-side*.64,u-side*.51,.02,0xe9e6d4)
   beam(a,b,u-side*.33,u,s=>floor(s)-.06,s=>floor(s)+.16,0x898984)
   beam(a,b,u,u+side*.37,s=>floor(s)-.15,r,i%2?0x96948c:0x98968d)
   beam(a,b,u-side*.05,u+side*.41,r,s=>r(s)+.083,0xbeb8a7)
   const rail=u+side*.18
   beam(a,a+.073,rail-.04,rail+.04,r,s=>r(s)+.87,0x4b5351)
   for(const h of [.39,.83])beam(a,b,rail-.035,rail+.035,s=>r(s)+h,s=>r(s)+h+.06,0x626966)
   for(let j=1;j<6;j++){
    const t=a+j*(b-a)/6
    beam(t,t+.024,rail-.016,rail+.016,s=>r(s)+.07,s=>r(s)+.4,0x525c59)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 mesh.receiveShadow=true
 mesh.userData.bore=road.bore
 mesh.userData.solid=true
 origin.add(mesh)
 cut.mesh=mesh
}

// One hollow concrete return per entrance. Follow the bank back until
// the first crossing street. There is no end face across the carriageway.
export function portalShell(portal,blocked,half,crown,slope,cut){
 const coords=[],colors=[],c=new T.Color()
 function face(a,b,d,e,tint){
  c.setHex(tint)
  for(const p of [a,b,d,a,d,e]){
   coords.push(...p)
   colors.push(c.r,c.g,c.b)
  }
 }
 const outside=half+.76
 const rise=s=>Math.min(.12,Math.max(-.15,slope))*s
 const top=s=>crown+rise(s)-.013*s
 for(let i=0;i<14;i++){
  const a=.55+.9*i,b=a+.9
  const collision=[a,(a+b)*.5,b].some(d=>[-outside,-half,0,half,outside].some(u=>{
   for(let h=0;h<=top(d)+.25;h+=.75)if(blocked(u,h,-d))return true
   return false
  }))
  if(collision)break
  for(const sign of [-1,1]){
   const x=outside*sign,u=half*sign
   face([x,-.3,-a],[x,top(a),-a],[x,top(b),-b],[x,-.3,-b],i%4===0?0x898881:0x909088)
   face([u,-.3,-a],[u,-.3,-b],[u,top(b)-.48,-b],[u,top(a)-.48,-a],0x626258)
   face([u,-.3,-b],[x,-.3,-b],[x,top(b),-b],[u,top(b),-b],0x77766c)
   face([x,top(a)-.21,-a],[x+sign*.07,top(a),-a],[x+sign*.07,top(b),-b],[x,top(b)-.21,-b],0x646660)
  }
  for(const h of [0,-.48])
   face([-outside,top(a)+h,-a],[outside,top(a)+h,-a],[outside,top(b)+h,-b],[-outside,top(b)+h,-b],h?0x434441:0x82827b)
  face([-outside,top(b)-.48,-b],[outside,top(b)-.48,-b],[outside,top(b),-b],[-outside,top(b),-b],0x72716a)
 }
 if(cut){
  for(const y of [.28,.99])face([-outside,crown+y,.35],[outside,crown+y,.35],[outside,crown+y+.05,.35],[-outside,crown+y+.05,.35],0x4b5552)
  for(let i=0;i<=60;i++){
   const x=outside*(i/30-1),w=i%10===0?.073:.026
   face([x,crown,.35],[x+w,crown,.35],[x+w,crown+1,.35],[x,crown+1,.35],0x4a504d)
  }
 }
 if(!coords.length)return
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals()
 const shell=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 shell.userData.backfill=true
 shell.receiveShadow=true
 portal.add(shell)
}
