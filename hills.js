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
 // On the Peak the 10 m mask spreads paving across entire road cuts.
 // Build the bank margins at 1 m and leave clear strips beside roads.
 const width=2048,depth=1536,edge=new Uint8Array(width*depth)
 for(const r of data.roads){
  if(r.tunnel)continue
  const spine=(r.en==='Peak Road'||r.en==='Magazine Gap Road')&&r.kind==='secondary'
  const radius=Math.ceil(r.w/2+5)
  for(let l=1;l<r.p.length;l++){
   const [x,z]=r.p[l-1],[X,Z]=r.p[l]
   if(Math.max(x,X)<-2240||Math.min(x,X)>-130||Math.min(z,Z)>5350||Math.max(z,Z)<3780)continue
   const len=Math.hypot(X-x,Z-z)
   for(let k=0;k<=len;k+=1.5){
    const a=x+(X-x)*k/len+2200,b=z+(Z-z)*k/len-3800
    for(let j=Math.max(0,Math.floor(b)-radius);j<Math.min(depth,b+radius);j++)
    for(let i=Math.max(0,Math.floor(a)-radius);i<Math.min(width,a+radius);i++){
     let d=Math.hypot(i-a,j-b)-r.w/2
     const u=j*width+i
     if(d<2.4)edge[u]=255
     else if(spine&&edge[u]!==255)edge[u]=190
    }
   }
  }
 }
 const verge=new Uint8Array(edge.length)
 for(let j=0;j<depth;j++)for(let i=0;i<width;i++){
  const k=j*width+i
  if(edge[k]!==190)continue
  const x=i-2200,z=j+3800
  if(height(x,z)<115)continue
  if(random()<.012)woods.push([x,z,2.5+random()*3.4])
  for(let dj=-8;dj<=8;dj++)for(let di=-8;di<=8;di++){
   if(i+di<0||i+di>=width)continue
   const u=k+dj*width+di
   if(edge[u]!==255&&u>=0&&u<edge.length)verge[u]=Math.max(verge[u],Math.min(255,Math.max(0,8-Math.hypot(di,dj))*64))
  }
 }
 const banks=new T.DataTexture(verge,width,depth,T.RedFormat)
 banks.magFilter=banks.minFilter=T.LinearFilter;banks.needsUpdate=true
 const texture=new T.DataTexture(cover,w,h,T.RedFormat)
 texture.magFilter=texture.minFilter=T.LinearFilter
 texture.needsUpdate=true
 material.onBeforeCompile=shader=>{
  shader.uniforms.banks={value:banks}
  shader.uniforms.bankCover={value:texture}
  shader.uniforms.grass={value:grass}
  shader.fragmentShader='uniform sampler2D grass; uniform sampler2D bankCover; uniform sampler2D banks;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 grid=(vMapUv*.5+vec2(580.5,300.5))/vec2(1521.,1401.);
   float amount=smoothstep(.14,.85,texture2D(bankCover,grid).r);
   vec2 shoulder=(vMapUv*5.+vec2(2200.5,-3799.5))/vec2(2048.,1536.);
   if(all(greaterThan(shoulder,vec2(0.)))&&all(lessThan(shoulder,vec2(1.))))
     amount=max(amount,smoothstep(.1,.8,texture2D(banks,shoulder).r));
   vec3 turf=texture2D(grass,vMapUv*.77).rgb;
   float patches=sin(vMapUv.x*.87+sin(vMapUv.y*.83))*sin(vMapUv.y*1.41);
   diffuseColor.rgb=mix(diffuseColor.rgb,turf*(.53+.19*patches),amount);
  `)
 }
 return woods
}
