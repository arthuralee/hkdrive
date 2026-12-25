import * as T from 'three'
import {height} from './elevation.js'

// Both bridge carriageways are part of the asphalt mesh. Add edge beams,
// railings and piers underneath the raised span over Aberdeen Channel.
export function bridge(world,roads){
 const parts=[],dummy=new T.Object3D()
 function box(x,y,z,w,h,l,angle,color,rise=0){
  dummy.position.set(x,y,z)
  dummy.scale.set(w,h,l)
  dummy.rotation.y=angle
  dummy.updateMatrix()
  dummy.matrix.elements[9]=rise
  parts.push([dummy.matrix.clone(),color])
 }
 for(const road of roads){
  if(road.en!=='Ap Lei Chau Bridge')continue
  let previous=road.p[0],run=0
  for(const pt of road.p.slice(1)){
   const [x,z]=previous,[X,Z]=pt
   previous=pt
   const length=Math.hypot(X-x,Z-z)
   if(!length||x< -1210||x> -923||z<6994||z>7240)continue
   const n=Math.ceil(length/3),l=length/n,dx=(X-x)/length,dz=(Z-z)/length,a=Math.atan2(dx,dz)
   for(let i=0;i<n;i++){
    const cx=x+dx*(i+.5)*l,cz=z+dz*(i+.5)*l
    const h=height(cx,cz),rise=height(cx+dx*l/2,cz+dz*l/2)-height(cx-dx*l/2,cz-dz*l/2)
    box(cx,h-1,cz,road.w+.35,1.62,l+.1,a,0x878780,rise)
    if(run++%14===7)box(cx,(h-2.4)/2,cz,4.7,h-.4,2.4,a,0x9c9d96)
    for(const sign of [-1,1]){
     const side=sign*(road.w/2+.04),u=cx+dz*side,v=cz-dx*side,base=height(u,v)
     box(u,base-.13,v,.35,.82,l+.12,a,0xbabcb8,rise)
     box(u,base+.59,v,.095,.83,.095,a,0x667375)
     for(const y of [.54,.96])box(u,base+y,v,.105,.085,l+.1,a,0x829396,rise)
    }
   }
  }
 }
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length)
 parts.forEach(([matrix,tint],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,new T.Color(tint))})
 mesh.userData.solid=true
 mesh.receiveShadow=true
 world.add(mesh)
 return mesh
}
