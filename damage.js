import * as T from 'three'
import {clamp} from './net.js'
const original=new WeakMap()
function prepare(mesh){
 const geo=mesh.geometry=mesh.geometry.clone()
 const attr=geo.attributes.position
 const raw=attr.array.slice(),color=new Float32Array(raw.length)
 const source=geo.attributes.color
 color.fill(1)
 if(source)for(let i=0;i<attr.count;i++){
  color[3*i]=source.getX(i);color[3*i+1]=source.getY(i);color[3*i+2]=source.getZ(i)
 }
 geo.setAttribute('color',new T.BufferAttribute(color.slice(),3))
 const paint=m=>{const mat=m.clone();mat.vertexColors=true;return mat}
 mesh.material=Array.isArray(mesh.material)?mesh.material.map(paint):paint(mesh.material)
 const data={raw,color}
 original.set(mesh,data)
 return data
}
// A local crumple field acts on the rendered shell, preserving the hub positions.
export function dent(hero,spec,point,lostSpeed){
 if(lostSpeed<1.45)return false
 const severity=clamp((lostSpeed-1.25)/19,0,1),depth=.035+severity*.46
 const range=.56+severity*1.34
 const side=Math.abs(point.x)/(spec.width*.5),end=Math.abs(point.z)/(spec.len*.5)
 const dx=side>end?Math.sign(point.x):0,dz=dx?0:Math.sign(point.z)||-1
 const root=hero.children[0]
 const world=new T.Vector3(),m=new T.Matrix4(),inv=m.clone()
 root.updateWorldMatrix(false,true)
 const local=hero.matrixWorld.clone().invert()
 root.traverse(mesh=>{
  if(!mesh.isMesh)return
  const {raw,color}=original.get(mesh)||prepare(mesh)
  const geo=mesh.geometry,pos=geo.attributes.position,col=geo.attributes.color
  m.multiplyMatrices(local,mesh.matrixWorld);inv.copy(m).invert()
  let changed=false
  for(let i=0;i<pos.count;i++){
   world.fromBufferAttribute(pos,i).applyMatrix4(m)
   const {x,y,z}=world,r=Math.hypot(x-point.x,(y-point.y)*.91,z-point.z)
   if(r>range||y<.13)continue
   const weight=(1-r/range)**1.42,crease=Math.sin(x*13+y*9+z*16)
   const press=depth*weight*(.88+.12*crease)
   world.x-=press*dx;world.z-=press*dz
   world.y+=press*(.12+.28*crease)
   world.applyMatrix4(inv)
   const k=i*3
   pos.setXYZ(i,raw[k]+clamp(world.x-raw[k],-.51,.51),raw[k+1]+clamp(world.y-raw[k+1],-.26,.26),raw[k+2]+clamp(world.z-raw[k+2],-.58,.58))
   const shade=1-weight*(.54+.32*severity)
   col.setXYZ(i,Math.min(col.getX(i),color[k]*shade),Math.min(col.getY(i),color[k+1]*shade),Math.min(col.getZ(i),color[k+2]*shade))
   changed=true
  }
  if(changed){
   pos.needsUpdate=col.needsUpdate=true
   geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere()
  }
 })
 hero.userData.damage=clamp((hero.userData.damage||0)+Math.max(1,Math.round(67*severity**1.22)),0,100)
 return true
}
export function repair(hero){
 hero.children[0].traverse(mesh=>{
  const saved=original.get(mesh)
  if(!saved)return
  const geo=mesh.geometry
  for(const [name,data] of [['position',saved.raw],['color',saved.color]]){
   geo.attributes[name].array.set(data);geo.attributes[name].needsUpdate=true
  }
  geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere()
 })
 hero.userData.damage=0
}
