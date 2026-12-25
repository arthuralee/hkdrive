import * as T from 'three'
import {height} from './elevation.js'

// The street map labels all land outside roads and parks as pavement.
// Keep paving around road edges and buildings, then blend into vegetation.
export function hills(data,material,grass){
 const w=1521,h=1401,cover=new Uint8Array(w*h),woods=[]
 let seed=372
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const y=height(i*10-5800,j*10-3000)
  cover[j*w+i]=Math.max(0,Math.min(255,(y-12)*8))
 }
 for(const {p} of data.buildings){
  let l=w,r=0,t=h,b=0
  for(const [x,z] of p){
   const i=(x+5800)/10,j=(z+3000)/10
   l=Math.min(l,i);r=Math.max(r,i);t=Math.min(t,j);b=Math.max(b,j)
  }
  for(let j=Math.floor(t);j<=Math.ceil(b);j++)cover.fill(0,j*w+Math.floor(l),j*w+Math.ceil(r)+1)
 }
 for(const r of data.roads){
  if(r.tunnel)continue
  let [x,z]=r.p[0]
  for(const [X,Z] of r.p.slice(1)){
   const n=Math.max(1,Math.ceil(Math.hypot(X-x,Z-z)/5))
   for(let a=0;a<=n;a++){
    const u=(x+(X-x)*a/n+5800)/10,v=(z+(Z-z)*a/n+3000)/10
    for(let j=Math.floor(v)-2;j<=v+3;j++)for(let i=Math.floor(u)-2;i<=u+3;i++){
     const d=Math.hypot(i-u,j-v)*10-r.w/2
     cover[j*w+i]=Math.min(cover[j*w+i],Math.max(0,(d-5)*34))
    }
   }
   x=X;z=Z
  }
 }
 for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
  if(cover[j*w+i]<210||random()>.35)continue
  const x=i*10-5800,z=j*10-3000
  if(z<1700&&(x< -1600||x>2400))continue
  woods.push([x+random()*7-3.5,z+random()*7-3.5])
 }
 const texture=new T.DataTexture(cover,w,h,T.RedFormat)
 texture.magFilter=texture.minFilter=T.LinearFilter
 texture.needsUpdate=true
 material.onBeforeCompile=shader=>{
  shader.uniforms.bankCover={value:texture}
  shader.uniforms.grass={value:grass}
  shader.fragmentShader='uniform sampler2D grass; uniform sampler2D bankCover;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 grid=(vMapUv*.5+vec2(580.5,300.5))/vec2(1521.,1401.);
   float amount=smoothstep(.14,.85,texture2D(bankCover,grid).r);
   vec3 turf=texture2D(grass,vMapUv*.77).rgb;
   float patches=sin(vMapUv.x*.87+sin(vMapUv.y*.83))*sin(vMapUv.y*1.41);
   diffuseColor.rgb=mix(diffuseColor.rgb,turf*(.53+.19*patches),amount);
  `)
 }
 return woods
}
