// High profile only. Composite the existing view (including the portal
// renderer) once. No second scene traversal, history buffer or GPU readback.
import * as T from 'three'
import {roadStone} from './street-materials.js'
import {renderCrossing} from './tunnel.js'

const vertexShader=`
 varying vec2 v;
 void main(){v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}
`
const luma=`float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}`
const bright=`
 varying vec2 v;
 uniform sampler2D image;
 uniform vec2 pixel;
 uniform float dark;
 ${luma}
 vec3 source(vec2 uv){
  vec3 c=texture2D(image,uv).rgb;
  float level=mix(luma(c),max(c.r,max(c.g,c.b)),dark*.6);
  return c*smoothstep(mix(.55,.22,dark),mix(.95,.70,dark),level);
 }
 void main(){
  vec2 d=pixel*1.33;
  gl_FragColor=vec4((source(v+d)+source(v-d)+source(v+vec2(d.x,-d.y))+source(v-vec2(d.x,-d.y)))*.25,1.);
 }
`
const finish=`
 uniform sampler2D image, highlights, drops;
 uniform highp sampler2D depthMap;
 uniform vec3 up, cameraOrigin;
 uniform mat3 toWorld;
 uniform float roadHeight;
 uniform vec2 pixel, spread, lens, planes;
 uniform float dark, outdoor, wet;
 varying vec2 v;
 ${luma}
 float distanceAt(vec2 uv){
  float d=texture2D(depthMap,uv).x;
  return planes.x/(1.-d*planes.y);
 }
 vec3 point(vec2 uv,float z){return vec3((2.*uv-1.)*lens,-1.)*z;}
 vec3 tangent(vec3 here,vec2 offset){
  vec3 plus=point(v+offset,distanceAt(v+offset))-here;
  vec3 minus=here-point(v-offset,distanceAt(v-offset));
  return abs(plus.z)<abs(minus.z)?plus:minus;
 }
 // Sample solid angle in view space. Use the shallow side of depth
 // discontinuities to preserve the silhouettes of mirrors and railings.
 float occlusion(float z,out vec3 normal){
  normal=vec3(0.,0.,1.);
  if(z>135.)return 0.;
  vec3 here=point(v,z);
  vec3 dx=tangent(here,vec2(pixel.x,0.)),dy=tangent(here,vec2(0.,pixel.y));
  normal=normalize(cross(dx,dy));
  float radius=min(2.6,.96+.021*z);
  vec2 stepUV=.5*radius/(z*lens);
  vec2 axis=vec2(.92388,.38268);
  float sum=0.;
  for(int i=0;i<12;i++){
   float t=(float(i)+.9)/12.;
   vec2 s=v+axis*(pixel*1.5+stepUV*t*t);
   vec3 diff=point(s,distanceAt(s))-here;
   float len=length(diff);
   float bias=.006+.0006*z;
   sum+=max(0.,(dot(diff,normal)-bias)/max(.001,len)-.055)
    *(1.-smoothstep(.08*radius,radius,len));
   axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
  }
  return min(.56,sum*.205)*(1.-smoothstep(65.,135.,z));
 }
 // Reflect nearby vehicles, signs and lit shop windows in wet pavement.
 // A miss leaves the ground material's blurred sky reflection untouched.
 vec3 wetRoad(vec3 base,float z,vec3 normal){
  vec3 here=point(v,z);
  float level=dot(here,up)+roadHeight;
  float onRoad=smoothstep(.935,.986,dot(normal,up))*(1.-smoothstep(.26,.45+z*.06,abs(level)));
  if(onRoad<.02)return base;
  vec3 incident=normalize(here);
  vec3 ray=reflect(incident,normal);
  if(ray.z>-.06)return base;
  float grain=texture2D(drops,(toWorld*here+cameraOrigin).xz*.51).r-.335;
  ray.xy+=vec2(.029,.076)*grain;
  float prior=.12;
  for(int i=1;i<=16;i++){
   float t=float(i);
   float travel=.14+t*(.14+.096*t);
   vec3 pos=here+travel*ray;
   vec2 sampleUV=.5-.5*pos.xy/(pos.z*lens);
   if(max(abs(sampleUV.x-.5),abs(sampleUV.y-.5))>=.499)break;
   float delta=-pos.z-distanceAt(sampleUV);
   if(delta>0.){
    float a=prior,b=travel;
    for(int j=0;j<4;j++){
     float m=(a+b)*.5;
     vec3 hit=here+ray*m;
     sampleUV=.5-.5*hit.xy/(hit.z*lens);
     if(-hit.z>distanceAt(sampleUV))b=m;else a=m;
    }
    vec3 hit=here+ray*b;
    sampleUV=.5-.5*hit.xy/(hit.z*lens);
    float err=abs(-hit.z-distanceAt(sampleUV));
    float weight=(1.-smoothstep(.23,1.6,err))*(1.-smoothstep(16.,27.,b))
      *(1.-smoothstep(.425,.50,max(abs(sampleUV.x-.5),abs(sampleUV.y-.5))));
    vec3 tint=texture2D(image,sampleUV).rgb;
    float angle=pow(1.-abs(dot(incident,normal)),3.);
    return mix(base,tint,weight*onRoad*(.13+.46*angle)*(.95+grain));
   }
   prior=travel;
  }
  return base;
 }
 vec3 sampleGlow(vec2 d){return texture2D(highlights,v+spread*d).rgb;}
 vec3 glow(){
  vec3 a=sampleGlow(vec2(0.))*.2;
  vec2 d=vec2(1.,0.);
  for(int i=0;i<4;i++){
   a+=.125*sampleGlow(d)+.075*sampleGlow((d+vec2(-d.y,d.x))*1.84);
   d=vec2(-d.y,d.x);
  }
  return a;
 }
 // Directional subpixel antialiasing with neighbourhood clipping.
 vec3 resolve(){
  vec3 c=texture2D(image,v).rgb;
  vec2 a=pixel*.69,b=vec2(a.x,-a.y);
  float h=luma(c);
  vec4 n=sqrt(vec4(luma(texture2D(image,v+a).rgb),luma(texture2D(image,v+b).rgb),
                   luma(texture2D(image,v-a).rgb),luma(texture2D(image,v-b).rgb)));
  float lo=min(min(n.x,n.y),min(n.z,n.w)),hi=max(max(n.x,n.y),max(n.z,n.w));
  if(hi-lo<max(.027,hi*.11))return c;
  vec2 dir=vec2(n.x+n.w-n.y-n.z,n.z+n.w-n.x-n.y);
  dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+.055),-4.,4.)*pixel;
  vec3 m=.5*(texture2D(image,v+dir*.21).rgb+texture2D(image,v-dir*.21).rgb);
  vec3 e=.5*m+.25*(texture2D(image,v+dir*.55).rgb+texture2D(image,v-dir*.55).rgb);
  float l=sqrt(luma(e));
  return mix(c,l<lo||l>hi?m:e,.84);
 }
 void main(){
  float z=distanceAt(v);
  vec3 c=resolve();
  vec3 normal;
  float ao=occlusion(z,normal);
  if(wet>.5&&z<36.)c=wetRoad(c,z,normal);
  c*=1.-ao*vec3(1.03,1.,.94);
  // Aerial perspective is deliberately short in humid daylight and
  // disabled in the bore, where the portal may use oblique depth.
  float air=(1.-exp(-.00103*max(0.,z-18.)))*(1.-smoothstep(1200.,4700.,z));
  c=mix(c,vec3(.54,.65,.74),air*.72*outdoor*(1.-dark));
  vec3 scatter=glow();
  c+=scatter*(.107+dark*.31+wet*.046);
  vec2 uv=(v-.5);
  float falloff=1.-.42*dot(uv,uv);
  c*=falloff*mix(1.25,1.13,dark);
  // A modest toe on the darkest surfaces with a soft highlight shoulder.
  c=max(c,vec3(0.));
  float y=luma(c);
  c=mix(vec3(y),c,.94);
  c*=mix(vec3(.88,.96,1.025),vec3(1.045,1.015,.976),smoothstep(.018,.36,y));
  c=c*(.76+1.05*c)/(1.+.82*c);
  c=1.12*c/(.89+.34*c);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }
`

function createLens(){
 const frame=new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
 const bloom=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const uniforms={image:{value:frame.texture},depthMap:{value:frame.depthTexture},highlights:{value:bloom.texture},
  drops:roadStone,up:{value:new T.Vector3()},cameraOrigin:{value:new T.Vector3()},toWorld:{value:new T.Matrix3()},roadHeight:{value:0},
  pixel:{value:new T.Vector2()},spread:{value:new T.Vector2()},lens:{value:new T.Vector2()},planes:{value:new T.Vector2()},
  dark:{value:0},outdoor:{value:1},wet:{value:0}}
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
 const pass=fragmentShader=>{
  const mesh=new T.Mesh(geometry,new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,depthWrite:false,depthTest:false,toneMapped:false}))
  mesh.frustumCulled=false
  return mesh
 }
 const highlight=pass(bright),composite=pass(finish),screen=new T.OrthographicCamera(-1,1,1,-1,0,1)
 return {
  dispose(){
   frame.dispose();bloom.dispose();geometry.dispose()
   highlight.material.dispose();composite.material.dispose()
  },
  draw(renderer,scene,camera,world,p,under){
   const {width:w,height:h}=renderer.domElement
   frame.setSize(w,h)
   bloom.setSize(Math.max(1,w>>2),Math.max(1,h>>2))
   uniforms.pixel.value.set(1/w,1/h)
   uniforms.spread.value.set(5/w,5/h)
   const m=camera.projectionMatrix.elements
   uniforms.lens.value.set(1/m[0],1/m[5])
   uniforms.planes.value.set(camera.near,1-camera.near/camera.far)
   uniforms.dark.value=p.night?1:p.sunset?.4:0
   uniforms.wet.value=p.rain&&!under&&roadStone.value?1:0
   if(uniforms.wet.value){
    camera.updateMatrixWorld()
    uniforms.toWorld.value.setFromMatrix4(camera.matrixWorld)
    uniforms.up.value.setFromMatrixColumn(camera.matrixWorldInverse,1)
    uniforms.cameraOrigin.value.copy(camera.position)
    uniforms.roadHeight.value=camera.position.y-p.altitude
   }
   uniforms.outdoor.value=under?0:p.sunset?.35:1
   const prior=renderer.getRenderTarget()
   try{
    renderer.setRenderTarget(frame)
    renderCrossing(renderer,scene,camera,world)
    renderer.setRenderTarget(bloom)
    renderer.render(highlight,screen)
    renderer.setRenderTarget(prior)
    renderer.render(composite,screen)
   }finally{renderer.setRenderTarget(prior)}
  }
 }
}

export function streetCamera(renderer,scene,camera,world){
 let lens
 return (high,player,under)=>{
  if(!high){
   if(lens){lens.dispose();lens=null}
   renderCrossing(renderer,scene,camera,world)
   return
  }
  lens??=createLens()
  lens.draw(renderer,scene,camera,world,player,under)
 }
}
