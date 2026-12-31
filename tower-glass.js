import * as T from 'three'
import {sunset,wetness} from './weather.js'
import {height} from './elevation.js'
import {nightFactor} from './world.js'

// A radial depth profile of the surrounding blocks in three distance bands.
// An angular lookup at shading time lets a reflection change with the eye
// and the height of the pane, without rendering six extra views per frame.
function surroundings(data,cx,cz){
 const n=1536,table=new Uint8Array(n*3*4),tau=Math.PI*2
 for(const b of data.buildings){
  const [x,z]=b.p[0],d=Math.hypot(x-cx,z-cz)
  if(d<46||d>1850||b.h<9)continue
  const top=height(x,z)+(b.name==='Bank of China Tower'?277:b.h)
  const layer=d<205?0:d<540?1:2
  const radius=[256,640,2048][layer]
  let prev=b.p.at(-1)
  for(const end of b.p){
   const u=prev[0]-cx,v=prev[1]-cz,dx=end[0]-prev[0],dz=end[1]-prev[1]
   prev=end
   const a=Math.atan2(v,u),delta=Math.atan2(u*dz-v*dx,u*(u+dx)+v*(v+dz))
   const lo=Math.ceil(Math.min(a,a+delta)*n/tau),hi=Math.floor(Math.max(a,a+delta)*n/tau)
   for(let j=lo;j<=hi;j++){
    const theta=j*tau/n,cos=Math.cos(theta),sin=Math.sin(theta)
    const depth=(u*dz-v*dx)/(cos*dz-sin*dx)
    if(!(depth>=39&&depth<=radius))continue
    const k=4*(layer*n+(j+n)%n)
    if(table[k]*2>top)continue
    table[k]=Math.min(255,Math.round(top*.5))
    table[k+1]=Math.round(depth/radius*255)
    table[k+2]=Math.round(Math.abs(cos*dz-sin*dx)/Math.hypot(dx,dz)*255)
    table[k+3]=Math.round(116+107*Math.sin(x*.2+z*.17))
   }
  }
 }
 const tex=new T.DataTexture(table,n,3)
 tex.wrapS=T.RepeatWrapping
 tex.needsUpdate=true
 return tex
}

export const glazing=['ifc','boc','plaza','dark','lobby','blue']

const fragment=`
uniform float evening,twilight,storm;
uniform sampler2D cityDepth;
uniform vec2 core;
varying vec3 facadePoint;
varying vec3 facadeNormal;
varying vec3 moduleUV;

float randomPane(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float skyNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(randomPane(i),randomPane(i+vec2(1,0)),f.x),
            mix(randomPane(i+vec2(0,1)),randomPane(i+1.),f.x),f.y);
}
vec3 mirrorCity(vec3 ray){
 float alt=clamp(ray.y,0.,1.);
 vec2 uv=ray.xz/(alt+.12)*2.7;
 float cloud=.56*skyNoise(uv)+.27*skyNoise(uv*2.3)+.17*skyNoise(uv*6.);
 vec3 sky=mix(vec3(.86,.90,.94),vec3(.13,.36,.66),pow(alt,.54));
 sky=mix(sky,vec3(1.,.976,.94),smoothstep(.47,.8,cloud)*smoothstep(.01,.23,alt)*.91);
 float sun=max(0.,dot(ray,normalize(vec3(.47,.97,.36))));
 sky+=vec3(1.,.87,.66)*(.27*pow(sun,9.)+1.9*pow(sun,240.));
 sky=mix(sky,mix(vec3(.97,.47,.21),vec3(.13,.19,.41),pow(alt,.46))*(.76+.52*cloud),twilight*.94);
 sky=mix(sky,vec3(.35,.41,.47)*(.69+.52*cloud),storm*.9);
 if(ray.y>.89)return sky;
 vec3 reflected=mix(vec3(.26,.27,.265),sky,smoothstep(-.32,.01,ray.y));
 vec2 dir=normalize(ray.xz+vec2(.0001));
 float tilt=ray.y/max(.001,length(ray.xz));
 for(int i=2;i>=0;i--){
  float range=i==0?256.:(i==1?640.:2048.);
  vec2 bearing=dir*(range*.51)+facadePoint.xz-core;
  float u=atan(bearing.y,bearing.x)*.159154943;
  vec4 block=texture2D(cityDepth,vec2(u,(float(i)+.5)/3.));
  float distanceToWall=block.g*range-dot(dir,facadePoint.xz-core);
  float y=facadePoint.y+distanceToWall*tilt;
  if(distanceToWall>0. && y>=0. && y<block.r*510.){
   vec2 reflectedUV=vec2(u*range*2.,y*.285);
   float fl=fract(reflectedUV.y);
   float shade=.32+.38*block.b+.17*block.a+.13*randomPane(floor(reflectedUV));
   shade*=.52+.48*smoothstep(.15,.32,fl);
   vec3 other=mix(vec3(.105,.141,.163),vec3(.57,.595,.6),block.a);
   reflected=mix(other*shade,sky,min(.82,distanceToWall*.00057));
  }
 }
 return reflected;
}
// Integrate narrow lines over the pixel footprint to suppress shimmer.
float bars(float x,float width,float dx){
 float d=abs(fract(x+.5)-.5);
 return mix(min(clamp((width*.5+.5*dx-d)/dx,0.,1.),width/dx),width,smoothstep(.28,.75,dx));
}
vec3 curtain(){
 vec2 grid=moduleUV.xy,fw=max(fwidth(grid),vec2(.0001)),cell=floor(grid),sub=fract(grid);
 float type=moduleUV.z;
 bool silver=type<.5,bronze=abs(type-2.)<.5,lobby=abs(type-4.)<.5;
 vec3 N=normalize(facadeNormal),V=normalize(cameraPosition-facadePoint);
 float angle=abs(dot(V,N)),grazing=pow(1.-angle,4.);
 vec2 stable=cell+floor(abs(N.xz)*48.);
 float rnd=randomPane(stable),section=randomPane(floor(stable/vec2(2.,1.)));
 float detail=1.-smoothstep(.16,.93,max(fw.x,fw.y));
 vec3 R=reflect(-V,N);
 R=normalize(R+.004*detail*vec3(rnd-.5,section-.5,.5-rnd)+.003*detail*vec3(sub.x,sub.y,sub.x)-.0015*detail);
 vec3 reflection=mirrorCity(R);
 vec3 tint=silver?vec3(.54,.675,.78):bronze?vec3(.96,.635,.33):
  type<1.5?vec3(.32,.535,.69):type<3.5?vec3(.163,.29,.365):lobby?vec3(.26,.395,.425):vec3(.41,.61,.81);
 vec3 metal=bronze?vec3(.76,.52,.275):vec3(.55,.625,.68);
 vec3 face=mix(vec3(.19),reflection,.76)*mix(tint,vec3(.95),grazing*.72);
 float floorTone=randomPane(vec2(6.,cell.y));
 float vision=1.-bars(grid.y,lobby?.045:.19,fw.y);
 float blind=smoothstep(.73,.79,section)*smoothstep(.18,.32,sub.y)*step(sub.y,.55+section*.38);
 vec3 interior=mix(vec3(.016,.024,.03),vec3(.064,.067,.065),blind);
 float fins=bars(grid.x,silver?.092:.044,fw.x);
 float rails=bars(grid.y,.028,fw.y);
 float gasket=bars(grid.y-.11,.016,fw.y);
 float glassLight=.65+.11*detail*(rnd-.5)+.14*(floorTone-.5)*detail;
 face=face*(glassLight+.12*grazing)+interior*detail*(1.-grazing);
 face*=mix(silver?.68:.81,1.,vision);
 face*=.91+.18*abs(dot(N,normalize(vec3(.7,.2,.46))));
 face=mix(face,metal*(.48+reflection*.68),max(fins,rails));
 face*=1.-.37*gasket;
 float light=smoothstep(.47,.57,section*.66+floorTone*.34);
 float occupied=mix(.25,light,detail);
 vec3 lamp=mix(vec3(1.,.64,.33),vec3(.72,.88,1.),step(.52,section));
 float ceiling=bars(grid.y+.23,.042,fw.y);
 vec3 nightGlass=vec3(.008,.016,.033)+reflection*tint*.07+
    lamp*occupied*(.08+.18*rnd+.38*ceiling)*vision*(1.-fins);
 nightGlass+=metal*(.038*fins+.023*rails);
 return mix(face,nightGlass,evening);
}
`

export function glassMaterial(data,x,z){
 const mat=new T.MeshBasicMaterial({side:T.DoubleSide})
 const profile=surroundings(data,x,z)
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{evening:nightFactor,twilight:sunset,storm:wetness,cityDepth:{value:profile},core:{value:new T.Vector2(x,z)}})
  shader.vertexShader='attribute vec3 panelUV; varying vec3 facadePoint, facadeNormal, moduleUV;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   facadePoint=(modelMatrix*vec4(position,1.)).xyz;
   facadeNormal=mat3(modelMatrix)*normal;
   moduleUV=panelUV;`)
  shader.fragmentShader=fragment+shader.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=curtain();')
 }
 mat.customProgramCacheKey=()=> 'hk-curtain-1'
 return mat
}
