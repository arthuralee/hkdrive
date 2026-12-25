import * as T from 'three'
import {aberdeenAlignment} from './aberdeen.js'

export function aberdeenTubes(scene,data){
 const roots=new Map(),material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const color=new T.Color()
 for(const road of data.roads.filter(r=>r.bore)){
  const {segments,portals,elevation}=aberdeenAlignment(road)
  const tube=new T.Group(),mouths=new T.Group()
  tube.name=road.bore
  scene.add(tube,mouths)
  roots.set(road.bore,{tube,portals})
  const half=road.w/2+.64
  const profile=[
   [-half,.02],[-half,3.95],[-half+.48,4.94],[-half+1.25,5.45],
   [half-1.25,5.45],[half-.48,4.94],[half,3.95],[half,.02]
  ]
  const tiles=new Map()
  function quad(tile,a,b,c,d,shade){
   if(!tiles.has(tile))tiles.set(tile,[])
   const coords=tiles.get(tile)
   color.setHex(shade)
   for(const v of [a,b,c,c,d,a])coords.push(...v,color.r,color.g,color.b)
  }
  for(const [i,e] of segments.entries()){
   const previous=segments[i-1]||e,next=segments[i+1]||e
   function frame(a,b){
    const scale=1+Math.max(.86,a.dx*b.dx+a.dz*b.dz)
    return [(a.dz+b.dz)/scale,-(a.dx+b.dx)/scale]
   }
   const start=frame(previous,e),end=frame(e,next)
   function pt(t,side,y){
    const f=t/e.len
    return [e.x+e.dx*t+side*(start[0]+f*(end[0]-start[0])),
     elevation(e.s+t)+y,e.z+e.dz*t+side*(start[1]+f*(end[1]-start[1]))]
   }
   const n=Math.ceil(e.len/6)
   for(let j=0;j<n;j++){
    const a=j*e.len/n,b=(j+1)*e.len/n,station=e.s+a,tile=Math.floor(station/96)
    function band(u,w,v,y,shade,left=a,right=b){
     quad(tile,pt(left,u,w),pt(left,v,y),pt(right,v,y),pt(right,u,w),shade)
    }
    band(-half,0,half,0,0x454448)
    for(let k=1;k<profile.length;k++){
     const [u,h]=profile[k-1],[v,y]=profile[k]
     band(u,h,v,y,k===1||k===7?0xc0bba5:k===4?0x444649:0x78776d)
    }
    for(const s of [-1,1]){
     band(s*(half-.34),0,s*(half-.34),.15,0x58554f)
     band(s*(half-.34),.15,s*half,.15,0x77746a)
     band(s*(half-.014),.15,s*(half-.014),1.18,0x888778)
     band(s*(half-.035),1.24,s*(half-.035),1.33,0xb3a66b)
     band(s*(half-.5),.013,s*(half-.59),.013,0xeee8d8)
     for(let h=1.68;h<3.9;h+=.45)
      band(s*(half-.012),h,s*(half-.012),h+.012,0x9d998b)
     band(s*(half-1.15),4.93,s*(half-1.31),4.93,0xffeec9,a,b-.35)
     if(j%5===0){
      band(s*(half-.04),1.6,s*(half-.04),2.4,0x26765f,a+.1,Math.min(b,a+.85))
      band(s*(half-.055),2.05,s*(half-.055),2.19,0xedf3df,a+.19,Math.min(b,a+.74))
     }
    }
    band(-.075,.012,.075,.012,0xf3eed9,a,Math.min(b,a+2.5))
   }
  }
  for(const vertices of tiles.values()){
   const geometry=new T.BufferGeometry(),v=new T.InterleavedBuffer(new Float32Array(vertices),6)
   geometry.setAttribute('position',new T.InterleavedBufferAttribute(v,3,0))
   geometry.setAttribute('color',new T.InterleavedBufferAttribute(v,3,3))
   const mesh=new T.Mesh(geometry,material)
   mesh.userData.solid=true
   mesh.userData.bore=road.bore
   tube.add(mesh)
  }
  for(const portal of portals)portalFront(mouths,portal,half,road)
 }
 return roots
}

function portalFront(group,p,half,road){
 const portal=new T.Group()
 portal.position.set(p.x,p.y,p.z)
 portal.rotation.y=Math.atan2(-p.dx,-p.dz)
 group.add(portal)
 function slab(x,y,z,w,h,d,color){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.92}))
  m.position.set(x,y,z)
  m.userData.solid=true
  m.userData.bore=road.bore
  portal.add(m)
 }
 for(const side of [-1,1]){
  slab(side*(half+.41),2.97,.02,.84,5.95,1.24,0x9e9a88)
  slab(side*(half+1.02),1.7,-1.14,.78,3.4,3.42,0x898675)
 }
 slab(0,5.92,.03,2*half+1.67,1.6,1.24,0xb5ad98)
 slab(0,6.77,.08,2*half+1.94,.17,1.36,0x837c70)
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=192
 const c=canvas.getContext('2d')
 c.fillStyle='#e3dfcb';c.fillRect(0,0,1024,192)
 c.fillStyle='#171e1c';c.textAlign='center'
 c.font='bold 65px Arial';c.fillText('ABERDEEN TUNNEL',512,75)
 c.font='bold 66px sans-serif';c.fillText('香港仔隧道',512,156)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const sign=new T.Mesh(new T.PlaneGeometry(7,.98),new T.MeshBasicMaterial({map}))
 sign.position.set(0,6.15,.659)
 portal.add(sign)
 for(const x of [-road.w/4,road.w/4]){
  const lamp=document.createElement('canvas')
  lamp.width=72;lamp.height=72
  const context=lamp.getContext('2d')
  context.fillStyle='#181f1d';context.fillRect(0,0,72,72)
  context.font='bold 58px sans-serif';context.textAlign='center'
  context.fillStyle=p.entry?'#69eb8d':'#f36a68'
  context.fillText(p.entry?'↓':'×',36,55)
  const panel=new T.CanvasTexture(lamp);panel.colorSpace=T.SRGBColorSpace
  const arrow=new T.Mesh(new T.PlaneGeometry(.68,.68),new T.MeshBasicMaterial({map:panel}))
  arrow.position.set(x,5.05,.69)
  portal.add(arrow)
 }
}
