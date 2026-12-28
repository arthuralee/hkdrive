// Offline framing check. This projects the streamed triangle geometry,
// without simulation, lights, textures, or the browser's WebGL renderer.
import * as T from 'three'
import {writeFileSync} from 'node:fs'
export function depthPreview(profile,eye,view,meshes,dir){
 const W=240,H=Math.round(W*profile.height/profile.width)
 const camera=new T.PerspectiveCamera(view.fov,W/H,.1,430)
 camera.position.set(...eye)
 camera.rotation.set(view.pitch*Math.PI/180,-view.heading*Math.PI/180,0,'YXZ')
 camera.updateMatrixWorld(true)
 const projection=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 const frustum=new T.Frustum().setFromProjectionMatrix(projection)
 const depth=new Float32Array(W*H),img=Buffer.alloc(W*H*3)
 const a=new T.Vector3(),b=a.clone(),c=a.clone(),u=a.clone(),v=a.clone()
 const mat=new T.Matrix4(),instance=mat.clone(),model=mat.clone()
 const sphere=new T.Sphere(),color=new T.Color(),base=new T.Color()
 function project(v,p,i){
  v.fromBufferAttribute(p,i).applyMatrix4(mat)
  v.x=(v.x+1)*W/2;v.y=(1-v.y)*H/2
  v.z=1-v.z
 }
 for(const o of meshes){
  const g=o.geometry,p=g.attributes.position,j=g.index
  if(!p)continue
  if(!g.boundingSphere)g.computeBoundingSphere()
  const count=o.isInstancedMesh?o.count:1
  for(let k=0;k<count;k++){
   if(o.isInstancedMesh){o.getMatrixAt(k,instance);model.multiplyMatrices(o.matrixWorld,instance)}
   else model.copy(o.matrixWorld)
   if(!frustum.intersectsSphere(sphere.copy(g.boundingSphere).applyMatrix4(model)))continue
   mat.multiplyMatrices(projection,model)
   base.copy(o.material.color??new T.Color(0xb9b5ad))
   if(o.instanceColor)o.getColorAt(k,base)
   for(let i=0,n=(j||p).count;i<n;i+=3){
    const ix=j?j.getX(i):i
    project(a,p,ix);project(b,p,j?j.getX(i+1):i+1);project(c,p,j?j.getX(i+2):i+2)
    if(Math.min(a.z,b.z,c.z)<=0||Math.max(a.z,b.z,c.z)>2)continue
    const x0=Math.max(0,Math.ceil(Math.min(a.x,b.x,c.x))),x1=Math.min(W-1,Math.max(a.x,b.x,c.x))
    if(x0>x1)continue
    const y0=Math.max(0,Math.ceil(Math.min(a.y,b.y,c.y))),y1=Math.min(H-1,Math.max(a.y,b.y,c.y))
    if(y0>y1)continue
    u.subVectors(b,a);v.subVectors(c,a)
    const den=u.x*v.y-u.y*v.x
    if(Math.abs(den)<1e-7)continue
    color.copy(base)
    if(g.attributes.color)color.fromBufferAttribute(g.attributes.color,ix)
    if(color.r+color.g+color.b>2.97)color.setHex(o.material.map?0x878680:0xcbc4b9)
    color.convertLinearToSRGB()
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
     const s=((x-a.x)*v.y-(y-a.y)*v.x)/den,t=(u.x*(y-a.y)-u.y*(x-a.x))/den
     if(s<0||t<0||s+t>1)continue
     const index=x+y*W,d=a.z+u.z*s+v.z*t
     if(d<=depth[index])continue
     depth[index]=d
     const light=Math.min(1,.23+.002/d),m=1-light
     img[index*3]=Math.min(255,205*m*color.r+light*170)
     img[index*3+1]=Math.min(255,205*m*color.g+light*188)
     img[index*3+2]=Math.min(255,205*m*color.b+light*200)
    }
   }
  }
 }
 for(let i=0;i<depth.length;i++)if(!depth[i])img.set([200,229,250],i*3)
 if(!depth.some(v=>v>0))throw new Error("Empty projection for "+profile.id)
 writeFileSync(dir+'/'+profile.id+'.ppm',Buffer.concat([Buffer.from('P6\n'+W+' '+H+'\n255\n'),img]))
}
