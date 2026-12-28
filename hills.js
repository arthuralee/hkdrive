import * as T from 'three'
import {height} from './elevation.js'
import {wetness} from './weather.js'

// The street map labels all land outside roads and parks as pavement.
// Keep paving around road edges and buildings, then blend into vegetation.
export function hills(data,material,grass){
 const w=1521,h=1401,cover=new Uint8Array(w*h)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const y=height(i*10-5800,j*10-3000)
  cover[j*w+i]=Math.max(0,Math.min(255,(y-12)*8))
 }
 for(const {p} of data.buildings){
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
  for(const [x,z] of p){
   const i=(x+5800)/10,j=(z+3000)/10
   l=Math.min(l,i);r=Math.max(r,i);t=Math.min(t,j);b=Math.max(b,j)
  }
  if(r<0||b<0||l>=w||t>=h)continue
  const left=Math.max(0,Math.floor(l)),right=Math.min(w,Math.ceil(r)+1)
  for(let j=Math.max(0,Math.floor(t));j<Math.min(h,Math.ceil(b)+1);j++){
   cover.fill(0,j*w+left,j*w+right)
  }
 }
 for(const r of data.roads){
  if(r.tunnel||r.covered)continue
  let [x,z]=r.p[0]
  for(const [X,Z] of r.p.slice(1)){
   if(Math.max(x,X)<-5890||Math.min(x,X)>9490||Math.max(z,Z)<-3090||Math.min(z,Z)>11090){
    x=X;z=Z
    continue
   }
   const n=Math.max(1,Math.ceil(Math.hypot(X-x,Z-z)/5))
   for(let a=0;a<=n;a++){
    const u=(x+(X-x)*a/n+5800)/10,v=(z+(Z-z)*a/n+3000)/10
    for(let j=Math.max(0,Math.floor(v)-2);j<h&&j<=v+3;j++)
    for(let i=Math.max(0,Math.floor(u)-2);i<w&&i<=u+3;i++){
     const d=Math.hypot(i-u,j-v)*10-r.w/2
     cover[j*w+i]=Math.min(cover[j*w+i],Math.max(0,(d-1.5)*38))
    }
   }
   x=X;z=Z
  }
 }
 // On the Peak the 10 m mask spreads paving across entire road cuts.
 // Build the bank margins at 1 m and leave clear strips beside roads.
 const width=2048,depth=1536,edge=new Uint8Array(width*depth)
 for(const r of data.roads){
  if(r.tunnel||r.covered)continue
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
 const verge=new Uint8Array(edge.length*2)
 for(let j=0;j<depth;j++)for(let i=0;i<width;i++){
  const k=j*width+i
  if(edge[k]!==190)continue
  const x=i-2200,z=j+3800
  if(height(x,z)<115)continue
  const slopeX=height(x+2,z)-height(x-2,z)
  const slopeZ=height(x,z+2)-height(x,z-2)
  const slope=Math.hypot(slopeX,slopeZ)/4
  const cut=Math.max(0,Math.min(1,(slope-.33)*2.8))
  for(let dj=-8;dj<=8;dj++)for(let di=-8;di<=8;di++){
   if(i+di<0||i+di>=width)continue
   const u=k+dj*width+di
   if(edge[u]===255||u<0||u>=edge.length)continue
   const radius=Math.hypot(di,dj)
   verge[u*2]=Math.max(verge[u*2],Math.min(255,Math.max(0,8-radius)*64))
   if(cut>0)verge[u*2+1]=Math.max(verge[u*2+1],cut*Math.min(255,Math.max(0,6-radius)*53))
  }
 }
 const banks=new T.DataTexture(verge,width,depth,T.RGFormat)
 banks.magFilter=banks.minFilter=T.LinearFilter;banks.needsUpdate=true
 const texture=new T.DataTexture(cover,w,h,T.RedFormat)
 texture.magFilter=texture.minFilter=T.LinearFilter
 texture.needsUpdate=true
 material.onBeforeCompile=shader=>{
  shader.uniforms.banks={value:banks}
  shader.uniforms.terrainWetness=wetness
  shader.uniforms.bankCover={value:texture}
  shader.uniforms.grass={value:grass}
  shader.fragmentShader='uniform sampler2D grass; uniform sampler2D bankCover; uniform sampler2D banks; uniform float terrainWetness;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 grid=(vMapUv*.5+vec2(580.5,300.5))/vec2(1521.,1401.);
   float amount=0.;
   if(all(greaterThanEqual(grid,vec2(0.)))&&all(lessThanEqual(grid,vec2(1.)))){
     amount=smoothstep(.14,.85,texture2D(bankCover,grid).r);
   }
   vec2 shoulder=(vMapUv*5.+vec2(2200.5,-3799.5))/vec2(2048.,1536.);
   vec2 bank=vec2(0.);
   if(all(greaterThan(shoulder,vec2(0.)))&&all(lessThan(shoulder,vec2(1.)))){
     bank=texture2D(banks,shoulder).rg;
     amount=max(amount,smoothstep(.1,.8,bank.r));
   }
   vec3 turf=texture2D(grass,vMapUv*.77).rgb;
   float patches=sin(vMapUv.x*.87+sin(vMapUv.y*.83))*sin(vMapUv.y*1.41);
   vec3 shrubs=turf*(.49+.15*patches);
   float shade=sin(vMapUv.x*.16+vMapUv.y*.45)*sin(vMapUv.y*.23-vMapUv.x*.16);
   shrubs*=.95+.18*shade;
   float exposure=smoothstep(.22,.77,bank.g+patches*.18);
   if(exposure>.005){
     vec2 q=vMapUv*vec2(11.,7.);
     float mottled=texture2D(grass,q*.39).g;
     float runoff=smoothstep(.54,.88,sin(q.x*.75+q.y*.63+.45*sin(q.y*.21))*.5+.5);
     vec3 shotcrete=mix(vec3(.16,.162,.135),vec3(.31,.301,.263),.46+.4*patches);
     shotcrete*=.78+.31*mottled-.14*runoff;
     shrubs=mix(shrubs,shotcrete,exposure*.91);
   }
   diffuseColor.rgb=mix(diffuseColor.rgb,shrubs,amount)*mix(1.,.80,terrainWetness);
  `)
 }
 material.customProgramCacheKey=()=>'vegetated-terrain-and-cut-slopes'
}
