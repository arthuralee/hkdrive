import * as T from 'three'
import earcut from 'earcut'
import {buildBOC} from './tower-boc.js'
import {buildIFC} from './tower-ifc.js'
import {buildPlaza} from './tower-plaza.js'
import {glassMaterial,glazing} from './tower-glass.js'
import {height} from './elevation.js'
import {nightFactor} from './world.js'

export const towers=new Map([
 ['Two International Finance Centre',buildIFC],
 ['Bank of China Tower',buildBOC],
 ['Central Plaza',buildPlaza]
])

function matrixBatch(){
 const cubes=[],colors=[],lit=[]
 function push(o,c,night){
  o.updateMatrix()
  cubes.push(o.matrix.clone())
  colors.push(new T.Color(c))
  if(night!==undefined)lit.push(...new T.Color(night).toArray())
 }
 function finish(group){
  if(!cubes.length)return
  const material=lit.length?new T.MeshBasicMaterial():new T.MeshPhongMaterial({shininess:36,specular:0x535a62})
  const geometry=new T.BoxGeometry()
  if(lit.length){
   geometry.setAttribute('afterDark',new T.InstancedBufferAttribute(new Float32Array(lit),3))
   material.onBeforeCompile=shader=>{
    shader.uniforms.evening=nightFactor
    shader.vertexShader='attribute vec3 afterDark; uniform float evening;\n'+shader.vertexShader.replace('#include <color_vertex>',
     '#include <color_vertex>\nvColor.rgb=mix(vColor.rgb,afterDark*1.7,evening);')
   }
  }
  const mesh=new T.InstancedMesh(geometry,material,cubes.length)
  cubes.forEach((matrix,i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,colors[i])})
  mesh.name=lit.length?'Architectural lighting':'Steelwork'
  group.add(mesh)
 }
 return {push,finish}
}

export function buildTower(world,data,b,build=towers.get(b.name)){
 const cx=b.p.reduce((v,p)=>v+p[0],0)/b.p.length,cz=b.p.reduce((v,p)=>v+p[1],0)/b.p.length
 const group=new T.Group(),o=new T.Object3D(),axis=new T.Vector3(),up=new T.Vector3(0,1,0)
 const frame=matrixBatch(),lamps=matrixBatch(),glass=[],wall=[],base=[],uv=[],tone=[],stone=[]
 group.name=b.name
 group.position.y=height(cx,cz)
 function beam(a,b,w,c,d=w,night){
  axis.set(b[0]-a[0],b[1]-a[1],b[2]-a[2])
  const len=axis.length()
  if(len<.001)return
  o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2)
  o.scale.set(w,len,d)
  o.quaternion.setFromUnitVectors(up,axis.divideScalar(len))
  const batch=night===undefined?frame:lamps
  batch.push(o,c,night)
 }
 function box(x,y,z,w,h,d,color,yaw=0){
  o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,yaw,0)
  frame.push(o,color)
 }
 function quad(a,b,c,d,color,solid=false){
  const tint=new T.Color(color)
  for(const p of d?[a,b,c,a,c,d]:[a,b,c]){
   const pos=solid?base:wall,col=solid?stone:tone
   pos.push(...p);col.push(tint.r,tint.g,tint.b)
  }
 }
 function slab(ring,lo,hi,color,solid=false){
  const point=(i,y)=>[ring[i][0],y,ring[i][1]]
  for(let i=0;i<ring.length;i++){
   const j=(i+1)%ring.length
   let bottom=lo
   if(solid)bottom=Math.min(lo,height(...ring[i])-group.position.y-1,height(...ring[j])-group.position.y-1)
   quad(point(i,bottom),point(j,bottom),point(j,hi),point(i,hi),color,solid)
  }
  const triangles=earcut(ring.flat())
  for(let i=0;i<triangles.length;i+=3){
   const [a,b,c]=triangles.slice(i,i+3)
   quad(point(a,hi),point(c,hi),point(b,hi),null,color,solid)
   if(!solid)quad(point(a,lo),point(b,lo),point(c,lo),null,color)
  }
 }
 function pane(a,b,c,d,style,bay=1.5,floor=4.1){
  const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz)||1
  const id=glazing.indexOf(style)
  if(id<0)throw Error('Unknown glazing '+style)
  for(const p of d?[a,b,c,a,c,d]:[a,b,c]){
   glass.push(...p)
   uv.push(((p[0]-a[0])*dx+(p[2]-a[2])*dz)/(len*bay),p[1]/floor,id)
  }
 }
 build({beam,box,slab,quad,glass:pane,solid:(...args)=>slab(...args,true),
  light:(a,b,w,c,n)=>beam(a,b,w,c,w,n)},b)
 function surface(name,pos,attribute,values,material,solid=false){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute(attribute,new T.Float32BufferAttribute(values,3))
  g.computeVertexNormals()
  const mesh=new T.Mesh(g,material)
  mesh.name=name;mesh.userData.solid=solid
  mesh.castShadow=true;mesh.receiveShadow=true
  group.add(mesh)
 }
 surface('Curtain wall',glass,'panelUV',uv,glassMaterial(data,cx,cz))
 const cladding=new T.MeshPhongMaterial({side:T.DoubleSide,vertexColors:true,shininess:25})
 surface('Cladding',wall,'color',tone,cladding)
 surface('Plinth',base,'color',stone,cladding,true)
 frame.finish(group);lamps.finish(group)
 world.add(group)
 return group
}
