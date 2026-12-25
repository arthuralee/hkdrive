// Shared deck heights from tools/flyovers.py and tools/landsd_fit.py. Keep bridge
// lanes separate from the street underneath even where they share an x/z.
import * as T from 'three'
import {height} from './elevation.js'
import {boreHeight} from './bore.js'

export function roadY(e,x,z,extend=0){
 if(!e?.r.deck)return e?.r.tunnel?boreHeight(x,z):height(x,z)
 const t=Math.min(e.len+extend,Math.max(-extend,(x-e.a.x)*e.dx+(z-e.a.z)*e.dz))
 return e.y0+t*e.slope
}
export function floorFor(e){
 if(!e?.r.deck)return e?.r.tunnel?boreHeight:height
 return (x,z)=>{
  // Follow the adjoining slab under the front or rear axle instead of
  // extending a single tangent across changes of grade.
  const t=(x-e.a.x)*e.dx+(z-e.a.z)*e.dz
  const h=height(x,z)
  const section=t<0&&e.before||t>e.len&&e.after||e
  let y=roadY(section,x,z,7)
  const seam=Math.min(e.a.atGrade?t:Infinity,e.b.atGrade?e.len-t:Infinity)
  // Generated approach ramps are already feathered into the terrain grid.
  if(!e.r.ramp&&seam<3 && Math.abs(h-y)<.8)y=h+Math.max(0,seam/3)*(y-h)
  return Math.max(h,y)
 }
}
export function atLevel(net,p,from,edges){
 // Select the nearest reachable surface at the current elevation, with a preference for staying on the current street.
 const y=roadY(from,p.x,p.z,1.2)
 let cost=Infinity,result
 for(const e of edges){
  const q=net.nearest(p.x,p.z,p.ang,null,[e])
  if(!q)continue
  const delta=from.r.deck||e.r.deck?Math.abs(roadY(q.e,q.x,q.z)-y):0
  const heading=1-Math.cos(p.ang-q.e.ang)
  const link=(e.a===from.a||e.a===from.b||e.b===from.a||e.b===from.b)
  if((from.r.deck||e.r.deck)&&!link&&delta>1.1&&q.d<e.r.w/2+2)continue
  const continuity=from.r.en&&e.r.en===from.r.en&&q.d<e.r.w/2&&heading<.28
  const score=q.d+(link&&continuity?0:Math.min(2.6,delta*2.8))+2.35*heading-(link?.12:0)-(continuity?2.05:0)
  if(score<cost){result=q;cost=score}
 }
 return result
}

export function carriageways(world,data,net){
 const tiles=new Map(),C=new T.Color()
 function group(x,z){
  const k=Math.floor(x/185)+1000*Math.floor(z/185)
  if(!tiles.has(k))tiles.set(k,[[],[],[]])
  return tiles.get(k)
 }
 const asphalt=0x575961,white=0xe0dfd6,yellow=0xe5b748,concrete=0xb8b6ae
 for(const r of data.roads){
  if(!r.deck)continue
  const pts=r.p,w=r.w/2
  const dirs=pts.slice(1).map(([x,z],i)=>{
   let a=x-pts[i][0],b=z-pts[i][1],l=Math.hypot(a,b)
   return [-b/l,a/l]
  })
  const normals=pts.map((p,i)=>{
   const a=dirs[i-1]||dirs[0],b=dirs[i]||a
   const k=1/Math.max(1.45,1+a[0]*b[0]+a[1]*b[1])
   return [(a[0]+b[0])*k,(a[1]+b[1])*k]
  })
  let traveled=0
  for(let i=1;i<pts.length;i++){
   const [x,z]=pts[i-1],[X,Z]=pts[i],length=Math.hypot(X-x,Z-z)
   if(!length)continue
   const cx=(x+X)/2,cz=(z+Z)/2,cy=(r.y[i-1]+r.y[i])/2,clear=cy-height(cx,cz)
   const parts=group(cx,cz)
   function pt(t,s,h){
    const a=normals[i-1],b=normals[i]
    // The short Cotton Tree connector fans back into three lanes.
    // Carry the asphalt to the adjoining edges across the fork.
    if(r.id===249578516)s*=1+1.49*((i-1+t)/(pts.length-1))**2
    return [x+(X-x)*t+s*(a[0]+(b[0]-a[0])*t),r.y[i-1]+(r.y[i]-r.y[i-1])*t+h+.035,z+(Z-z)*t+s*(a[1]+(b[1]-a[1])*t)]
   }
   function quad(k,a,b,c,d,color){
    C.setHex(color)
    for(const p of [a,b,c,c,d,a])parts[k].push(...p,C.r,C.g,C.b)
   }
   function band(k,u,v,h,g,color,t0=0,t1=1){
    quad(k,pt(t0,u,h),pt(t0,v,g),pt(t1,v,g),pt(t1,u,h),color)
   }
   const around=net.around(cx,cz)
   const depth=Math.max(.12,Math.min(1.1,clear*.29))
   band(0,-w-.34,w+.34,0,0,asphalt)
   if(clear>1.3 && !conflict(cx,cz,w+.45)){
    band(1,w+.33,-w-.33,-depth,-depth,0x797872)
    for(let s of [-1,1])band(1,s*(w+.33),s*(w+.33),-depth,0,concrete)
   }
   function conflict(x,z,margin,ground=false){
    for(const edge of around){
     if(edge.r===r||edge.r.tunnel)continue
     const t=Math.min(edge.len,Math.max(0,(x-edge.a.x)*edge.dx+(z-edge.a.z)*edge.dz))
     const px=edge.a.x+t*edge.dx,pz=edge.a.z+t*edge.dz
     if(Math.abs(roadY(edge,px,pz)-cy)>(ground?40:3.6))continue
     if(Math.hypot(px-x,pz-z)<edge.r.w/2+margin)return true
    }
    return false
   }
   for(const s of [-1,1]){

    if([.02,.5,.98].some(t=>{const [x,,z]=pt(t,s*w,0);return conflict(x,z,.64)}))continue
    band(0,s*(w-.19),s*(w-.08),.014,.014,r.one?white:yellow)
    if(clear<.62)continue
    const u=s*(w+.06),v=s*(w+.34)
    const green=r.id===46766849||/Wong Chuk Hang|Ocean Park Road/.test(r.en)
    const high=green?2.35:.84
    band(2,u,u,0,high,green?0x75ab92:0xa3a29b)
    band(2,v,v,high,-.15,green?0x55957d:0xcac7bc)
    band(2,u,v,high,high,0xd3d1c8)
    band(2,u-s*.02,u-s*.02,.14,.21,0x6b6966)
    if(!green){
     band(2,u,u,1.02,1.105,0x8a8d8c)
     for(let a=0;a<length;a+=3.25)band(2,u,u,.83,1.073,0x6a7072,a/length,Math.min(1,(a+.08)/length))
    }
   }
   for(let lane=1;lane<r.lanes;lane++){
    const s=lane*r.w/r.lanes-w
    if(!r.one&&lane===r.lanes/2)band(0,s-.075,s+.075,.014,.014,white)
    else for(let a=-(traveled%6);a<length;a+=6){
     if(a+2>0)band(0,s-.065,s+.065,.014,.014,white,Math.max(0,a/length),Math.min(1,(a+2)/length))
    }
   }
   if(clear>3.6&&traveled%29<length&&!conflict(cx,cz,1.9,true)){
    const low=height(cx,cz)-.24
    for(let j=0;j<10;j++){
     const q=(k,y,rad)=>[cx+Math.cos(.2*Math.PI*k)*rad,y,cz+Math.sin(.2*Math.PI*k)*rad]
     const top=cy-depth-1.15
     quad(2,q(j,low,.86),q(j+1,low,.86),q(j+1,top,.86),q(j,top,.86),concrete)
     quad(2,q(j,top,.86),q(j+1,top,.86),q(j+1,cy-depth+.35,1.64),q(j,cy-depth+.35,1.64),0xaaa9a4)
    }
   }
   traveled+=length
  }
 }
 const meshes=[]
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 for(const parts of tiles.values())for(let i=0;i<parts.length;i++){
  const values=parts[i]
  if(!values.length)continue
  const geo=new T.BufferGeometry(),v=new T.InterleavedBuffer(new Float32Array(values),6)
  geo.setAttribute('position',new T.InterleavedBufferAttribute(v,3,0))
  geo.setAttribute('color',new T.InterleavedBufferAttribute(v,3,3))
  geo.computeVertexNormals();geo.computeBoundingSphere()
  const m=new T.Mesh(geo,mat);m.receiveShadow=m.castShadow=true
  m.name=['Surface','Soffit','Beam'][i];m.userData.solid=i!==0;m.userData.deck=true;m.visible=false
  world.add(m);meshes.push(m)
 }
 return (x,z)=>{for(const m of meshes){
  const b=m.geometry.boundingSphere
  m.visible=Math.hypot(x-b.center.x,z-b.center.z)<500+b.radius
 }}
}
