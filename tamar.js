import * as T from 'three'
import {height} from './elevation.js'
// The surveyed horizontal portals correspond to OSM ways 142227298/296.
// Vertical clearance is an estimate. Both approaches use the draped city grid.
export function tamar(world){
 const root=new T.Group(),block=new T.BoxGeometry()
 const items=[],m=new T.Object3D()
 function box(x,y,z,w,h,d,tint,angle=0,pitch=0){
  m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.set(0,-angle,pitch,'YXZ')
  m.updateMatrix();items.push([m.matrix.clone(),tint])
 }
 const wall=0xb9b7a9,lid=0xd7d3c7
 function run(x,z,X,Z){
  const dx=X-x,dz=Z-z,L=Math.hypot(dx,dz),a=Math.atan2(dz,dx),s=Math.sin(a),c=Math.cos(a)
  const n=Math.ceil(L/3)
  for(let j=0;j<n;j++){
   const k=(j+.5)/n,u=x+dx*k,v=z+dz*k
   const center=height(u,v)
   const roof=8.05,top=Math.max(center+.74,roof-2.35*Math.max(0,Math.max(-445-u,u+383))/65)
   for(const side of [-1,1]){
    // The westbound carriageway gains a third lane at the west portal.
    // The Tim Wa slip road leaves through the south side of the cut.
    if(side===1&&u< -489)continue
    const r=side*(10.42+(side===1?2.4*Math.min(1,Math.max(0,(-u-432)/12)):0)),px=u-s*r,pz=v+c*r,y=height(px,pz)-.7
    box(px,y+(top-y)/2,pz,L/n+.09,top-y,.72,wall,a)
    box(px,top,pz,L/n+.1,.23,.89,lid,a)
    box(px,top+.39,pz,L/n+.1,.68,.71,j%3===0?0x647739:0x536832,a)
    box(px+s*side*.38,top-.5,pz-c*side*.38,.09,.89,.13,0x737776,a)
    if(j%6===0&&(u< -445||u> -382)){
     box(px,top+3.45,pz,.12,7.2,.12,0x707a7a)
     box(px+s*side,top+7,pz-c*side,.19,.15,2.2,0x868886,a)
    }
   }
   const high=u< -445||u> -383?.7:roof-center-.64
   if(u> -501)box(u,center+high*.5-.12,v,L/n+.055,high+.26,.84,0xa4a397,a)
   if(u> -446&&u< -382){
    box(u,7.61,v,L/n+.2,1.03,23,0xb7b4a9,a)
    box(u,8.31,v,L/n+.2,.45,23,0x71864a,a)
    for(const side of [-1,1])box(u-s*side*6,7.05,v+c*side*6,L/n*.79,.07,.23,0xffd595,a)
   }
  }
 }
 const route=[[-513,3050.43],[-481,3055.55],[-445,3060.04],[-383,3065.86],[-319,3070.5]]
 for(let i=1;i<route.length;i++)run(...route[i-1],...route[i])
 for(const [x,z] of route.slice(2,4)){
  for(let j=-5;j<=5;j++){
   box(x-.1*j*2,8.96,z+j*2,1,.85,2.05,0x607839,.1)
   box(x-.1*j*2,7.45,z+j*2,1.44,.97,2.05,lid,.1)
  }
  box(x,4.35,z,1.65,5.42,1.06,0xc0bfb4,.1)
 }
 const mesh=new T.InstancedMesh(block,new T.MeshLambertMaterial(),items.length)
 items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))})
 mesh.name='Tamar underpass';mesh.userData.solid=true;mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);world.add(root)
 return (x,z)=>root.visible=Math.hypot(x+415,z-3061)<510
}
