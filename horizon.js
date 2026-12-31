import {towers} from './towers.js'
import * as T from 'three'
import earcut from 'earcut'
import {height,regionalTerrainBounds} from './elevation.js'
import {compact} from './mobile-profile.js'
import {forestColor} from './terrain-color.js'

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
export function shoreline(polygons,x0,z0,step){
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
 const urban=new T.Color(0x93958a),c=new T.Color()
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
   forestColor(c,x,z,h).lerp(urban,1-T.MathUtils.smoothstep(h,7,74))
   colors.push(c.r,c.g,c.b)
   if(u&&v){
    const d=v*(n+1)+u,a=d-n-2,b=a+1,f=d-1
    if([a,b,d,f].some(k=>points[3*k+1]>-1))indices.push(a,f,d,a,d,b)
   }
  }
  batch(tile,land,points,colors,indices)
  points.length=colors.length=indices.length=0
  for(const {p,h} of blocks.get(key)??[]){
   // Retain the footprint rather than a bounding box, which would project
   // through courtyards or angled corners when detailed façades stream in.
   let footprint=p.filter((point,i)=>Math.hypot(point[0]-p.at(i-1)[0],point[1]-p.at(i-1)[1])>.04)
   let area=0,base=0
   for(let i=0;i<footprint.length;i++){
    const [x,z]=footprint[i],[X,Z]=footprint.at(i-1)
    area+=X*z-x*Z
    base=Math.max(base,height(x,z))
   }
   if(footprint.length<3||Math.abs(area)<1)continue
   if(area<0)footprint.reverse()
   footprint=footprint.map(([x,z],i)=>{
    const [a,b]=footprint.at(i-1),[X,Z]=footprint[(i+1)%footprint.length]
    const prev=Math.hypot(x-a,z-b),next=Math.hypot(X-x,Z-z)
    const dx=(x-a)/prev,dz=(z-b)/prev,DeltaX=(X-x)/next,DeltaZ=(Z-z)/next
    const amount=Math.min(.58,prev*.14,next*.14)/Math.max(.5,1+dx*DeltaX+dz*DeltaZ)
    return [x-(dz+DeltaZ)*amount,z+(dx+DeltaX)*amount]
   })
   const shade=.85+.14*Math.sin(footprint[0][0])
   c.setHex(h>100?0x78939f:0xb1aea7).multiplyScalar(shade)
   const k=points.length/3,n=footprint.length
   for(const y of [base-24,base+h-1.6]){
    for(const [x,z] of footprint){
     points.push(x,y,z)
     colors.push(c.r,c.g,c.b)
    }
   }
   for(let i=0;i<n;i++){
    const j=(i+1)%n
    indices.push(k+i,k+i+n,k+j+n,k+i,k+j+n,k+j)
   }
   const roof=earcut(footprint.flat())
   for(let i=0;i<roof.length;i+=3)indices.push(k+n+roof[i],k+n+roof[i+2],k+n+roof[i+1])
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
