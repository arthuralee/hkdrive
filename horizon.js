import {towers} from './towers.js'
import * as T from 'three'
import {height} from './elevation.js'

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
function batch(world,material,points,colors,indices){
 if(!indices.length)return
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 world.add(new T.Mesh(geometry,material))
}
export function horizon(world,data){
 const land=backdropMaterial(395),city=backdropMaterial(460)
 const green=new T.Color(0x456846),urban=new T.Color(0x93958a),c=new T.Color()
 const step=30,n=30,size=step*n
 const blocks=new Map()
 for(const b of data.buildings){
  if(b.h<13||towers.has(b.name))continue
  const [x,z]=b.p[0],key=Math.floor((x+5800)/size)+100*Math.floor((z+3000)/size)
  if(!blocks.has(key))blocks.set(key,[])
  blocks.get(key).push(b)
 }
 for(let j=0;j<16;j++)for(let i=0;i<17;i++){
  const x0=-5800+i*size,z0=-3000+j*size,points=[],colors=[],indices=[]
  for(let v=0;v<=n;v++)for(let u=0;u<=n;u++){
   const x=x0+u*step,z=z0+v*step,h=height(x,z)
   points.push(x,h-2.6,z)
   c.copy(urban).lerp(green,Math.min(1,h/68)).multiplyScalar(.9+.1*Math.sin(.042*x+.071*z))
   colors.push(c.r,c.g,c.b)
   if(u&&v){
    const d=v*(n+1)+u,a=d-n-2,b=a+1,f=d-1
    if([a,b,d,f].some(k=>points[3*k+1]>-1))indices.push(a,f,d,a,d,b)
   }
  }
  batch(world,land,points,colors,indices)
  const towers=blocks.get(i+100*j)
  if(!towers)continue
  points.length=colors.length=indices.length=0
  for(const {p,h} of towers){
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
  batch(world,city,points,colors,indices)
 }
}
