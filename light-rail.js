import * as T from 'three'
import lines from './light-rail-lines.js'
import {height} from './elevation.js'

// Surface track in the NW new towns only. Bucket the mapped alignments
// once, then instance the steel, sleepers and ballast around the driver.
export function lightRail(world,net){
 const tiles=new Map(),grid=200
 const box=new T.BoxGeometry(),material=new T.MeshLambertMaterial()
 const v=new T.Vector3(),up=new T.Vector3(0,1,0),q=new T.Quaternion(),m=new T.Matrix4()
 for(const line of lines)for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[X,Z]=line[i],length=Math.hypot(X-x,Z-z)
  if(length<.1)continue
  const n=Math.ceil(length/4),dx=(X-x)/n,dz=(Z-z)/n
  for(let j=0;j<n;j++){
   const a=x+j*dx,b=z+j*dz,key=Math.floor(a/grid)+4096*Math.floor(b/grid)
   if(!tiles.has(key))tiles.set(key,{runs:[]})
   tiles.get(key).runs.push([a,b,dx,dz,length/n])
  }
 }
 function build(tile){
  const parts=[]
  function segment(x,y,z,X,Y,Z,w,h,color){
   v.set(X-x,Y-y,Z-z)
   const len=v.length()
   q.setFromUnitVectors(up,v.normalize())
   m.compose(v.set((x+X)/2,(y+Y)/2,(z+Z)/2),q,new T.Vector3(w,len+.012,h))
   parts.push([m.clone(),color])
  }
  let mast=0
  for(const [x,z,dx,dz,l] of tile.runs){
   const X=x+dx,Z=z+dz,sx=dz/l,sz=-dx/l
   const a=height(x,z),b=height(X,Z)
   const mx=x+dx/2,mz=z+dz/2
   let onRoad=false,under=false
   for(const e of net.around(mx,mz)){
    if(e.r.tunnel)continue
    const t=Math.max(0,Math.min(e.len,(mx-e.a.x)*e.dx+(mz-e.a.z)*e.dz))
    if(Math.hypot(mx-e.a.x-t*e.dx,mz-e.a.z-t*e.dz)>e.r.w/2+1.7)continue
    if(e.r.deck)under=true
    else onRoad=true
   }
   // Extrude a horizontal box with local X across the track and Z along it.
   function strip(offset,rise,width,h,color){
    q.setFromEuler(new T.Euler(-Math.atan2(b-a,l),Math.atan2(dx,dz),0,'YXZ'))
    m.compose(v.set(mx+offset*sx,(a+b)/2+rise,mz+offset*sz),q,new T.Vector3(width,h,Math.hypot(l,b-a)+.024))
    parts.push([m.clone(),color])
   }
   if(!onRoad){
    strip(0,.085,2.86,.165,0x6d6963)
    const ties=Math.ceil(l/.78)
    for(let i=0;i<ties;i++){
     const t=(i+.5)/ties,px=x+t*dx,pz=z+t*dz,y=a+t*(b-a)+.176
     segment(px-sx*1.13,y,pz-sz*1.13,px+sx*1.13,y,pz+sz*1.13,.10,.10,0x4c443f)
    }
   }
   for(const side of [-1,1]){
    strip(side*.7175,onRoad?.012:.222,.13,onRoad?.016:.09,0x59443a)
    strip(side*.7175,onRoad?.026:.273,.073,.016,0xa9a6a0)
   }
   if(under)continue
   strip(0,5.95,.028,.028,0x423f39)
   mast+=l
   if(!onRoad&&mast>=36){
    mast=0
    const px=x+sx*1.35,pz=z+sz*1.35
    segment(px,a,pz,px,a+6.45,pz,.14,.14,0x65716b)
    segment(px,a+6.03,pz,x-sx*.32,a+6.03,z-sz*.32,.065,.065,0x5d6662)
   }
  }
  const mesh=new T.InstancedMesh(box,material,parts.length),c=new T.Color()
  for(const [i,[matrix,color]] of parts.entries()){mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,c.setHex(color))}
  mesh.receiveShadow=true;mesh.name='Light Rail · surface reservation'
  world.add(mesh);return mesh
 }
 let last,active=new Set()
 return (x,z)=>{
  const col=Math.floor(x/grid),row=Math.floor(z/grid),id=col+4096*row
  if(last===id)return
  last=id
  const next=new Set()
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const tile=tiles.get(id+i+j*4096)
   if(!tile)continue
   next.add(tile)
   tile.mesh??=build(tile)
  }
  for(const tile of active)if(!next.has(tile)){
   world.remove(tile.mesh);tile.mesh.dispose();delete tile.mesh
  }
  active=next
 }
}
