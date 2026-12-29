// Reserve the actual vehicle envelope in both the render and contact mesh.
// A 2D footprint can include a whole tunnel portal or bridge underpass.
import {aberdeenAlignment} from './aberdeen.js'
import {boreHeight} from './bore.js'
import {deckJoints,sections,deckSpan} from './deck-joins.js'

const clearancePrism={
 get planes(){
  let result=planesFor.get(this)
  if(result)return result
  const {dx,dz,lo,hi,sideA,sideB,slope,base,roof}=this
  result=[[dx,0,dz,lo],[-dx,0,-dz,hi],[-dz,0,dx,sideA],[dz,0,-dx,sideB],
          [-slope*dx,1,-slope*dz,base],[slope*dx,-1,slope*dz,roof]]
  if(planesFor.size>=1024)planesFor.delete(planesFor.keys().next().value)
  planesFor.set(this,result)
  return result
 }
}
const planesFor=new Map()
export function buildingClearance(roads,net){
 const grid=new Map(),portals=[],joints=deckJoints(net)
 function cells(l,r,b,t,visit){
  for(let i=Math.floor(l/48);i<=Math.floor(r/48);i++)
   for(let j=Math.floor(b/48);j<=Math.floor(t/48);j++)visit(i+j*10000)
 }
 function add(x,z,y,dx,dz,len,slope,w,start,end,top,portal){
  const a=x+dx*start,b=x+dx*(len+end),c=z+dz*start,d=z+dz*(len+end)
  const X=Math.abs(dz)*w,Z=Math.abs(dx)*w
  const s=x*dx+z*dz,u=z*dx-x*dz,h=y-slope*s
  // Keep bounds hot, and expand the six exact planes only for nearby
  // building footprints. Far tunnels should not allocate arrays per face.
  const box={__proto__:clearancePrism,l:Math.min(a,b)-X,r:Math.max(a,b)+X,b:Math.min(c,d)-Z,t:Math.max(c,d)+Z,
   dx,dz,lo:-s-start,hi:s+len+end,sideA:w-u,sideB:w+u,slope,base:1.2-h,roof:h+top,portal}
  if(portal)portals.push({...portal,box})
  cells(box.l,box.r,box.b,box.t,k=>{
   if(!grid.has(k))grid.set(k,[])
   grid.get(k).push(box)
  })
 }
 const ch=new Map()
 for(const r of roads){
  if(!r.deck&&!r.tunnel)continue
  const bore=r.tunnel&&r.bore?aberdeenAlignment(r):null
  const section=r.deck&&!r.tunnel?sections(r,net,joints):null
  const last=r.p.length-1
  function mouth(p){
   add(p.x,p.z,p.y,p.dx,p.dz,0,0,r.w/2+1.9,-14,18,7.2,{...p,id:r.id,name:r.en,w:r.w})
  }
  if(bore)for(const p of bore.portals)mouth(p)
  for(let i=1;i<=last;i++){
   const [x,z]=r.p[i-1],[X,Z]=r.p[i]
   const len=Math.hypot(X-x,Z-z),dx=(X-x)/len,dz=(Z-z)/len
   if(!len)continue
   let y,Y,w=r.w/2+.65
   if(section){
    const at=deckSpan(r,i,section)
    y=at(0,0)[1];Y=at(1,0)[1]
    w=Math.max(section.widths[i-1],section.widths[i])+.65
   }else if(bore){
    const e=bore.segments[i-1]
    y=bore.elevation(e.s,e);Y=bore.elevation(e.s+len,e)
   }else{
    y=boreHeight(x,z);Y=boreHeight(X,Z)
    const endpoint=(x,z,y,sign)=>{
     const k=x+','+z
     if(ch.has(k))ch.delete(k)
     else ch.set(k,()=>mouth({x,z,y,dx:sign*dx,dz:sign*dz}))
    }
    if(i===1)endpoint(x,z,y,1)
    if(i===last)endpoint(X,Z,Y,-1)
   }
   add(x,z,y,dx,dz,len,(Y-y)/len,w,-.65,.65,5.55)
  }
 }
 for(const mouth of ch.values())mouth()
 function near(points,margin=6){
  let l=Infinity,b=Infinity,r=-Infinity,t=-Infinity
  for(const [x,z] of points){l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,z);t=Math.max(t,z)}
  l-=margin;r+=margin;b-=margin;t+=margin
  let found
  cells(l,r,b,t,k=>{
   const boxes=grid.get(k)
   if(boxes)for(const box of boxes){
    if(box.r<l||box.l>r||box.t<b||box.b>t)continue
    found??=new Set()
    found.add(box)
   }
  })
  return found
 }
 return {near,portals}
}

// Subtract an oriented prism. Keep the original UVs at new vertices by
// interpolating all five components. Adjacent exterior pieces share a seam.
function subtract(poly,planes,out){
 for(const [a,b,c,d] of planes){
  if(poly.every(p=>a*p[0]+b*p[1]+c*p[2]+d<=0)){out.push(poly);return}
 }
 for(const [a,b,c,d] of planes){
  let p=poly.at(-1),u=a*p[0]+b*p[1]+c*p[2]+d
  const inside=[],outside=[]
  for(const q of poly){
   const v=a*q[0]+b*q[1]+c*q[2]+d
   if((v<0)!==(u<0)){
    const t=u/(u-v),cut=p.map((x,i)=>x+t*(q[i]-x))
    inside.push(cut);outside.push(cut)
   }
   ;(v<0?outside:inside).push(q)
   p=q;u=v
  }
  if(outside.length>=3)out.push(outside)
  if(inside.length<3)return
  poly=inside
 }
}
export function cutFaces(points,boxes,u,v){
 let pieces
 for(const box of boxes){
  if(points.every(p=>p[0]<box.l)||points.every(p=>p[0]>box.r)||
     points.every(p=>p[2]<box.b)||points.every(p=>p[2]>box.t))continue
  pieces??=[points.map((p,i)=>[...p,i===1||i===2?u:0,i>=2?v:0])]
  const next=[]
  for(const poly of pieces)subtract(poly,box.planes,next)
  pieces=next
  if(!pieces.length)break
 }
 return pieces
}
