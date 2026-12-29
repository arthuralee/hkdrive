// Each prop retains the ranges that belong to it inside the render batches.
// The same ranges identify its collision triangles. No proximity triggers.
import * as T from 'three'
const lost=new Set(),falling=new Set()
const resistance={lamp:155,signal:98,sign:32,stop:42,rail:62,cabinet:85,mast:195}
export function fixture(type,p,y){
 const key=type+':'+Math.round(p.x*100)+':'+Math.round(p.z*100)
 return {key,type,x:p.x,y,z:p.z,broken:lost.has(key),parts:[]}
}
export function bindRange(mesh,item,first,last){
 if(!item)return
 const ranges=mesh.userData.fragile??=[]
 const part={mesh,item,first,last}
 ranges.push(part)
 item.parts.push(part)
 if(item.broken)hide(part)
}
export function bindObject(mesh,item){
 mesh.userData.fragileItem=item
 item.parts.push({mesh,whole:true})
 if(item.broken)mesh.visible=false
}
export function unbindRanges(mesh){
 for(const part of mesh.userData.fragile??[]){
  const {item}=part
  const i=item.parts.indexOf(part)
  if(i!==-1)item.parts.splice(i,1)
  if(!item.parts.length)falling.delete(item)
 }
 delete mesh.userData.fragile
}
function hide({mesh,first,last,whole}){
 if(whole)mesh.visible=false
 else if(mesh.isInstancedMesh){
  mesh.setMatrixAt(first,new T.Matrix4().makeScale(0,0,0));mesh.instanceMatrix.needsUpdate=true
 }else{
  const pos=mesh.geometry.attributes.position
  for(let i=first+1;i<last;i++)pos.setXYZ(i,pos.getX(first),pos.getY(first),pos.getZ(first))
  pos.needsUpdate=true
 }
}
const tmp=new T.Vector3(),mat=new T.Matrix4(),rot=new T.Matrix4()
export function fell(item,p){
 if(!item||item.broken)return 0
 const a=p.ang+(p.slip||0),s=Math.sin(a),c=Math.cos(a)
 const vx=p.kind?p.vx:s*p.v+c*p.side,vz=p.kind?p.vz:-c*p.v+s*p.side
 const speed=Math.hypot(vx,vz)
 if(speed<.01)return 0
 lost.add(item.key)
 item.broken=true;item.elapsed=0
 item.axis=new T.Vector3(vz/speed,0,-vx/speed)
 item.direction=new T.Vector3(vx/speed,0,vz/speed)
 item.rate=.84+Math.min(1.45,speed*.054)
 for(const part of item.parts){
  const {mesh,first,last,whole}=part
  mesh.updateWorldMatrix(true,false)
  part.space=whole?mesh.parent.matrixWorld.clone():mesh.matrixWorld.clone()
  part.inv=part.space.clone().invert()
  if(whole)part.base=mesh.matrix.clone()
  else if(mesh.isInstancedMesh){part.base=new T.Matrix4();mesh.getMatrixAt(first,part.base)}
  else part.base=mesh.geometry.attributes.position.array.slice(first*3,last*3)
 }
 falling.add(item)
 // Effective mass of the breakaway fitting and pole. Keep forward inertia.
 const mass=p.mass||1600
 const keep=mass/(mass+resistance[item.type]*1.7)
 p.v*=keep;p.side=(p.side||0)*keep
 if(p.kind){p.vx*=keep;p.vz*=keep}
 return speed*(1-keep)
}
export function stepDebris(dt){
 for(const o of falling){
  o.elapsed+=dt
  if(o.elapsed>9){
   for(const part of o.parts){hide(part);delete part.base}
   falling.delete(o);continue
  }
  if(o.settled)continue
  const t=o.elapsed*o.rate,u=Math.min(1,t)
  const bounce=t>1?Math.sin((t-1)*12)*.13*Math.exp(-5*(t-1)):0
  const angle=(.39*u+.61*u*u)*1.56-Math.abs(bounce)
  const shift=.55*u+.3*Math.min(1,t*.56)
  rot.makeRotationAxis(o.axis,angle)
  tmp.set(-o.x,-o.y,-o.z).applyMatrix4(rot)
  tmp.addScaledVector(o.direction,shift)
  rot.setPosition(tmp.x+o.x,tmp.y+o.y+.09*u,tmp.z+o.z)
  for(const part of o.parts){
   const {mesh,first,last,whole,base}=part
   mat.multiplyMatrices(part.inv,rot).multiply(part.space)
   if(whole)mat.multiply(base).decompose(mesh.position,mesh.quaternion,mesh.scale)
   else if(mesh.isInstancedMesh){
    mesh.setMatrixAt(first,mat.multiply(base));mesh.instanceMatrix.needsUpdate=true
   }else{
    const pos=mesh.geometry.attributes.position
    for(let i=first;i<last;i++){
     tmp.fromArray(base,(i-first)*3).applyMatrix4(mat)
     pos.setXYZ(i,tmp.x,tmp.y,tmp.z)
    }
    pos.needsUpdate=true
   }
  }
  if(t>1.85){
   o.settled=true
   for(const part of o.parts){delete part.base;delete part.inv;delete part.space}
  }
 }
}
