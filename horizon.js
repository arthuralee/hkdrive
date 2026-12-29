import {towers} from './towers.js'
import * as T from 'three'
import {height,regionalTerrainBounds} from './elevation.js'
import {compact} from './mobile-profile.js'

// Use world coordinates for the skyline, so towers and ridgelines keep
// their relative bearings from the harbour, across valleys and on the Peak.
function backdropMaterial(cutoff){
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 horizonPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nhorizonPoint=position;')
  shader.fragmentShader='varying vec3 horizonPoint;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(length(cameraPosition.xz-horizonPoint.xz)<'+cutoff+'.0)discard;')
 }
 mat.customProgramCacheKey=()=>String(cutoff)
 return mat
}
function batch(tile,material,points,colors,indices){
 if(!indices.length)return
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 tile.add(new T.Mesh(geometry,material))
}
// The DTM includes bridge surfaces above water. Mask distant terrain
// against the shoreline so a bridge never appears to cross a ridge.
function shoreline(polygons,x0,z0,step){
 if(!polygons)return ()=>true
 const rows=new Map()
 for(const polygon of polygons)for(const ring of polygon){
  let [a,b]=ring.at(-1)
  for(const [x,z] of ring){
   const first=Math.ceil((Math.min(z,b)-z0)/step)
   const last=Math.ceil((Math.max(z,b)-z0)/step)
   for(let j=first;j<last;j++){
    if(!rows.has(j))rows.set(j,[])
    rows.get(j).push((a+(x-a)*(j*step+z0-b)/(z-b)-x0)/step)
   }
   a=x;b=z
  }
 }
 for(const row of rows.values())row.sort((a,b)=>a-b)
 return (i,j)=>{
  const row=rows.get(j)
  if(!row)return false
  let a=0,b=row.length
  while(a<b){
   const mid=(a+b)>>1
   if(row[mid]<i)a=mid+1
   else b=mid
  }
  return a%2===1
 }
}
export function horizon(world,data){
 const land=backdropMaterial(compact?285:395),city=backdropMaterial(compact?315:460)
 const green=new T.Color(0x456846),urban=new T.Color(0x93958a),c=new T.Color()
 const step=30,n=30,size=step*n
 const originX=-5800,originZ=-3000,visible=compact?3600:4800,retain=visible+(compact?size/2:size)
 const onLand=shoreline(data.regionalLand,originX,originZ,step)
 const tileKey=(i,j)=>i+128*j
 const blocks=new Map()
 for(const b of data.buildings){
  if(b.h<(b.regional?16:13)||towers.has(b.name))continue
  const [x,z]=b.p[0],key=tileKey(Math.floor((x-originX)/size),Math.floor((z-originZ)/size))
  if(!blocks.has(key))blocks.set(key,[])
  blocks.get(key).push(b)
 }
 function build({i,j,key}){
  const tile=new T.Group()
  tile.name='Distant scenery'
  const x0=originX+i*size,z0=originZ+j*size,points=[],colors=[],indices=[]
  for(let v=0;v<=n;v++)for(let u=0;u<=n;u++){
   const x=x0+u*step,z=z0+v*step,h=onLand(i*n+u,j*n+v)?height(x,z):0
   points.push(x,h-2.6,z)
   c.copy(urban).lerp(green,Math.min(1,h/68)).multiplyScalar(.9+.1*Math.sin(.042*x+.071*z))
   colors.push(c.r,c.g,c.b)
   if(u&&v){
    const d=v*(n+1)+u,a=d-n-2,b=a+1,f=d-1
    if([a,b,d,f].some(k=>points[3*k+1]>-1))indices.push(a,f,d,a,d,b)
   }
  }
  batch(tile,land,points,colors,indices)
  points.length=colors.length=indices.length=0
  for(const {p,h} of blocks.get(key)??[]){
   // Orient each distant mass along its longest facade.
   let dx=1,dz=0,longest=0,prev=p.at(-1),base=0
   for(const [x,z] of p){
    const l=Math.hypot(x-prev[0],z-prev[1])
    if(l>longest){longest=l;dx=(x-prev[0])/l;dz=(z-prev[1])/l}
    prev=[x,z];base=Math.max(base,height(x,z))
   }
   let left=Infinity,right=-Infinity,near=Infinity,far=-Infinity
   for(const [x,z] of p){
    const u=x*dx+z*dz,v=-x*dz+z*dx
    left=Math.min(left,u);right=Math.max(right,u);near=Math.min(near,v);far=Math.max(far,v)
   }
   const inset=Math.min(3,(right-left)*.075,(far-near)*.075)
   left+=inset;right-=inset;near+=inset;far-=inset
   c.setHex(h>100?0x78939f:0xb1aea7).multiplyScalar(.74+.23*Math.sin(left))
   const k=points.length/3
   for(const y of [base-24,base+h-.8]){
    for(const [u,v] of [[left,near],[right,near],[right,far],[left,far]]){
     points.push(u*dx-v*dz,y,v*dx+u*dz)
     colors.push(c.r,c.g,c.b)
    }
   }
   for(let a=0;a<4;a++){
    const b=(a+1)%4
    indices.push(k+a,k+a+4,k+b+4,k+a,k+b+4,k+b)
   }
   indices.push(k+4,k+7,k+6,k+4,k+6,k+5)
  }
  batch(tile,city,points,colors,indices)
  if(tile.children.length)world.add(tile)
  return tile
 }

 const {minX,maxX,minZ,maxZ}=regionalTerrainBounds
 const minI=Math.floor((minX-originX)/size),maxI=Math.floor((maxX-originX)/size)
 const minJ=Math.floor((minZ-originZ)/size),maxJ=Math.floor((maxZ-originZ)/size)
 const tiles=new Map(),pending=[]
 let lastX=Infinity,lastZ=Infinity
 return (x,z)=>{
  if(Math.hypot(x-lastX,z-lastZ)>95){
   lastX=x
   lastZ=z
   pending.length=0
   for(const [key,{tile,cx,cz}] of tiles){
    const distance=Math.hypot(x-cx,z-cz)
    if(distance>retain){
     world.remove(tile)
     for(const mesh of tile.children)mesh.geometry.dispose()
     tiles.delete(key)
    }else tile.visible=distance<=visible
   }
   const left=Math.max(minI,Math.floor((x-visible-originX)/size))
   const right=Math.min(maxI,Math.floor((x+visible-originX)/size))
   const top=Math.max(minJ,Math.floor((z-visible-originZ)/size))
   const bottom=Math.min(maxJ,Math.floor((z+visible-originZ)/size))
   for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++){
    const key=tileKey(i,j)
    if(tiles.has(key))continue
    const cx=originX+(i+.5)*size,cz=originZ+(j+.5)*size
    const distance=Math.hypot(x-cx,z-cz)
    if(distance<=visible)pending.push({i,j,key,cx,cz,distance})
   }
   pending.sort((a,b)=>b.distance-a.distance)
  }
  // Nearby hills are needed immediately after a spawn or location change.
  // Stream the remaining meshes across frames to avoid a long upload stall.
 let budget=compact?1:3
  while(pending.length&&(budget>0||pending.at(-1).distance<1450)){
   const next=pending.pop()
   tiles.set(next.key,{...next,tile:build(next)})
   budget--
  }
 }
}
