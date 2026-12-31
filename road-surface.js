import * as T from 'three'
import {roadStone} from './street-materials.js'
import {wetness} from './weather.js'
import {nightFactor,skylineMap} from './world.js'
import {roadLayoutSamples,roadLayoutStep} from './road-layout.js'

let grain
function roadGrain(){
 if(grain)return grain
 const size=128, data=new Uint8Array(size*size*4)
 let seed=0x4127a61
 const random=()=>{
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5
  return (seed>>>0)/4294967296
 }
 const layers=[4,8,16,32].map(n=>({n,data:Float32Array.from({length:n*n},random)}))
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  let value=0, amplitude=.55
  for(const {n,data} of layers){
   const u=x*n/size,v=y*n/size,a=Math.floor(u),b=Math.floor(v),aa=(a+1)%n,bb=(b+1)%n
   const t=u-a,s=v-b,fx=t*t*(3-2*t),fy=s*s*(3-2*s)
   const near=data[b*n+a]*(1-fx)+data[b*n+aa]*fx
   const far=data[bb*n+a]*(1-fx)+data[bb*n+aa]*fx
   value+=amplitude*(near*(1-fy)+far*fy)
   amplitude*=.5
  }
  const k=(y*size+x)*4, tiny=random()
  data[k]=Math.round(value*255)
  data[k+1]=Math.round(random()*255)
  data[k+2]=tiny>.93?255:tiny>.3?128:0
  data[k+3]=255
 }
 grain=new T.DataTexture(data,size,size)
 grain.wrapS=grain.wrapT=T.RepeatWrapping
 grain.magFilter=T.LinearFilter
 grain.minFilter=T.LinearMipmapLinearFilter
 grain.generateMipmaps=true
 grain.needsUpdate=true
 return grain
}

const positionDeclaration='varying vec3 roadPosition;\n'
const setPosition='#include <begin_vertex>\nroadPosition=(modelMatrix*vec4(transformed,1.)).xyz;'

function install(material,key,source,{vertex='',assignment='',fragment='',uniforms={}}={}){
 material.onBeforeCompile=shader=>{
  shader.uniforms.roadGrain={value:roadGrain()}
  shader.uniforms.roadWetness=wetness
  shader.uniforms.roadNight=nightFactor
  Object.assign(shader.uniforms,uniforms)
  shader.vertexShader=positionDeclaration+vertex+shader.vertexShader.replace('#include <begin_vertex>',setPosition+assignment)
  shader.fragmentShader=positionDeclaration+fragment+
   'uniform sampler2D roadGrain; uniform float roadWetness; uniform float roadNight;\n'+
   shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n'+source)
 }
 material.customProgramCacheKey=()=>key
}

const layoutFunctions=`
 float roadHash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float roadLine(float distanceToLine,float width,float aa){
  return 1.-smoothstep(width,width+aa,distanceToLine);
 }
 float roadRepeat(float value,float period){
  return abs(fract(value/period+.5)-.5)*period;
 }
`

export function roadSurface(material,{layout,x,z,deck=false}={}){
 const options=deck?{
  vertex:'attribute vec4 roadCoordinates; varying vec4 roadLocal;\n',
  assignment:'\nroadLocal=roadCoordinates;',
  fragment:'varying vec4 roadLocal;\n'+layoutFunctions
 }:layout?{
  fragment:'uniform sampler2D roadLayout; uniform vec2 roadOrigin;\n'+layoutFunctions,
  uniforms:{roadLayout:{value:layout},roadOrigin:{value:new T.Vector2(x,z)}}
 }:{fragment:layoutFunctions}
 if(roadStone.value){
  options.fragment+='uniform sampler2D crushedStone;\n'
  options.uniforms={...options.uniforms,crushedStone:roadStone}
 }
 options.fragment+='uniform sampler2D roadSkyline;\n'
 options.uniforms={...options.uniforms,roadSkyline:skylineMap}
 install(material,deck?'deck-surface':layout?'surveyed-road':'unmapped-road',`
  vec2 pos=roadPosition.xz;
  vec4 grain=texture2D(roadGrain,pos*.64);
  float weathering=texture2D(roadGrain,pos*.153+vec2(.73,.51)).r;
  float age=texture2D(roadGrain,vec2(pos.x+pos.y*.41,pos.y-pos.x*.41)*.021).r;
  float fleck=(grain.g-.5)*.23+(grain.b-.45)*.21;
  vec3 local=vec3(0.);
  ${deck?'local=roadLocal.xyz;':layout?`
   vec2 tile=(pos-roadOrigin)/${roadLayoutStep.toFixed(1)};
   vec4 cell=texture2D(roadLayout,tile/${roadLayoutSamples.toFixed(1)});
   vec4 weights=1.-mod(floor(floor(cell.w/32.)/vec4(1.,2.,4.,8.)),2.);
   vec2 blend=smoothstep(vec2(0.),vec2(1.),fract(tile));
   vec2 edges=mix(weights.xz,weights.yw,blend.x);
   float continuity=mix(edges.x,edges.y,blend.y);
   cell.w=mod(cell.w,32.);
   vec2 offset=(fract(tile)-.5)*${roadLayoutStep.toFixed(1)};
   vec2 dir=vec2(cos(cell.z),sin(cell.z));
   local=vec3(cell.xy+vec2(dot(offset,dir),dot(offset,vec2(-dir.y,dir.x))),cell.w);
  `:''}
  float profile=floor(local.z*.25);
  vec3 asphalt=vec3(.080,.082,.088);
  if(profile==1.)asphalt=vec3(.057,.061,.066);
  if(profile==2.)asphalt=vec3(.104,.102,.099);
  if(profile==5.)asphalt=vec3(.075,.078,.084);
  float aggregate=(grain.r-.46)*.31+fleck;
  float mottling=1.+.42*(age-.46)+.38*(weathering-.46)+aggregate;
  vec3 roadColor=asphalt*mottling;
  float concrete=step(2.5,profile)*(1.-step(3.5,profile));
  if(profile==4.)concrete=(1.-smoothstep(1.9,2.1,abs(local.y)))*.86;
  float pitch=fract(local.z)*16.;
  float aligned=step(.1,pitch);
  float footprint=max(length(dFdx(pos)),length(dFdy(pos)));
  float detailFade=1.-smoothstep(.16,.72,footprint);
  float wheelWear=0.;
  if(aligned>.5){
   float along=local.x;
   float across=local.y;
   float centerLane=step(1.5,mod(floor(local.z),4.));
   float laneNumber=across/pitch+centerLane*.5;
   float lane=fract(laneNumber)-.5;
   float laneIndex=floor(laneNumber);
   float lateral=abs(lane)*pitch;
   float aa=clamp(footprint*.46,.006,.19);
   // Discontinuous grid samples at a junction do not define a continuous
   // coordinate frame. Blend lane-relative finishes out at those seams.
   float frameFade=1.-smoothstep(.24,.85,max(abs(dFdx(along))+abs(dFdx(across)),
    abs(dFdy(along))+abs(dFdy(across)))-footprint);
   float tyre=1.-smoothstep(.10,.47,abs(lateral-min(.77,pitch*.29)));
   wheelWear=tyre*(.25+.75*weathering)*frameFade;
   float seamNoise=(grain.r-.46)*.025;
   float longSeam=roadLine(abs((.5-abs(lane))*pitch+seamNoise),.018,aa);
   float transverse=roadRepeat(along+laneIndex*.13,5.1);
   float joint=roadLine(abs(transverse+seamNoise),.024,aa);
   float panel=roadHash(vec2(floor((along+laneIndex*.13+2.55)/5.1),laneIndex));
   vec3 cement=vec3(.223,.220,.201)*(.92+.18*panel+.15*age+fleck*.61);
   cement*=1.-.49*max(joint,longSeam)*detailFade*frameFade-.18*wheelWear;
   roadColor=mix(roadColor*(1.-wheelWear*(.17+aggregate*.23)-.09*longSeam*detailFade*frameFade),
                 cement,concrete);

   // Whole-lane paving varies over longer runs than utility reinstatement.
   float resurfacing=floor(along/47.);
   float pave=roadHash(vec2(resurfacing,laneIndex+41.));
   float cut=roadRepeat(along,47.);
   ${deck?'roadColor*=1.-.42*roadLine(roadRepeat(along,29.),.036,aa)*detailFade;':''}
   roadColor=mix(roadColor,roadColor*(.68+.50*pave),
    (1.-concrete)*step(.73,pave)*smoothstep(.0,.13,cut)*frameFade);
   roadColor*=1.-.20*roadLine(cut,.014,aa)*step(.73,pave)*detailFade*frameFade;

   if(detailFade>.001){
    float station=floor(along/23.);
    float repair=roadHash(vec2(station+29.,laneIndex));
    float busy=profile==5.? .44 : .75;
    float patchX=mod(along,23.)-(4.+repair*14.);
    float patchY=lane*pitch-(repair-.62)*.86;
    float torn=(weathering-.45)*.52+(grain.r-.46)*.16;
    float patchWidth=min(1.18,pitch*.38)*(.48+.55*repair);
    float patchLength=1.0+5.4*repair;
    float patchEdge=max(abs(patchX)-patchLength,abs(patchY+patchX*.029)-patchWidth)+torn;
    float patchFace=(1.-smoothstep(-aa,aa,patchEdge))*step(busy,repair)*detailFade*frameFade;
    float bitumen=roadLine(abs(patchEdge),.048,aa)*step(busy,repair)*detailFade*frameFade;
    vec3 reinstated=mix(roadColor*.66,roadColor*1.42,step(.85,repair)*(1.-concrete));
    roadColor=mix(roadColor,reinstated,patchFace*.82);
    roadColor*=1.-bitumen*.32;

   }
  }
  ${deck?'':`
    ${layout?`
    roadColor=mix(vec3(.080,.082,.088)*mottling,roadColor,continuity);
    wheelWear*=continuity;
    `:''}
    // The lid is rigid in world space even when its road changes at a junction.
    vec2 coverCell=floor(pos/5.5);
    float aa=clamp(footprint*.46,.006,.19);
    float coverSeed=roadHash(coverCell+vec2(72.,19.));
    if(coverSeed>.80 && detailFade>.001){
     vec2 origin=5.5*coverCell+vec2(1.+3.5*coverSeed,1.+3.5*roadHash(coverCell));
     vec2 cover=pos-origin;
     float roundCover=step(.82,coverSeed);
     float edge=mix(max(abs(cover.x)*.81,abs(cover.y)),length(cover),roundCover)-.325;
     float lid=1.-smoothstep(-aa,aa,edge);
     float rim=roadLine(abs(edge),.024,aa);
     float pattern=roadLine(roadRepeat(cover.x+cover.y,.085),.009,aa)
                  *roadLine(roadRepeat(cover.x-cover.y,.085),.015,aa);
     vec3 iron=vec3(.043,.044,.042)*(.64+.65*grain.g+.50*pattern);
     roadColor=mix(roadColor,iron,lid*detailFade);
     roadColor*=1.-rim*.33*detailFade;
    }
  `}
  ${deck?`
  // Packed as 2 * type + rise (0..1). Mid-gap thresholds keep interpolation
  // roundoff on flat landings from flipping pixels to the previous surface.
  float streetType=floor(roadLocal.w*.5+.25);
  vec3 streetColor=vec3(.080,.082,.088);
  if(streetType==1.)streetColor=vec3(.057,.061,.066);
  if(streetType==2.)streetColor=vec3(.104,.102,.099);
  if(streetType==3.)streetColor=vec3(.223,.220,.201);
  if(streetType==5.)streetColor=vec3(.075,.078,.084);
  streetColor*=mottling;
  roadColor=mix(streetColor,roadColor,smoothstep(.0,1.,roadLocal.w-2.*streetType));
  `:''}
  ${roadStone.value?`
  vec2 stoneUV=mat2(.283,.107,-.107,.283)*pos;
  float grit=texture2D(crushedStone,stoneUV).r;
  float binder=texture2D(crushedStone,stoneUV.yx*.224+vec2(.057,.36)).r;
  roadColor*=clamp(.99+1.48*(grit-.335)+.76*(binder-.335),.48,1.76);
  `:''}
  vec3 eye=normalize(cameraPosition-roadPosition);
  float horizon=1.-abs(eye.y);
  float grazing=horizon*horizon;
  // Dry mineral aggregate and polished wheel paths catch a little sky at low angles.
  roadColor*=1.+grazing*grazing*(.082+.19*wheelWear+.14*aggregate)*(1.-roadWetness);
  diffuseColor.rgb*=roadColor;
  if(roadWetness>.001){
   float waterFilm=smoothstep(.37,.68,.68*weathering+.32*age+.11*wheelWear);
   float puddles=smoothstep(.25,.84,waterFilm-.18*(grain.r-.46));
   // Rough damp patches scatter the sky while smoother water reflects it at grazing angles.
   float fresnel=.028+.72*grazing*grazing*horizon;
   // Use the existing blurred city panorama, perturbed by aggregate.
   // No reflection camera or offscreen render, and no lookup on dry roads.
   vec3 ray=vec3(-eye.x,abs(eye.y),-eye.z);
   vec2 uv=equirectUv(ray)+.017*(grain.gr-.46);
   vec3 city=textureLod(roadSkyline,uv,3.7-2.1*puddles).rgb;
   vec3 sky=mix(vec3(.34,.40,.48),city,.76)*mix(vec3(1.),vec3(.14,.19,.27),roadNight);
   float coverage=fresnel*(.09+.64*puddles);
   // The skyline contribution remains visible beyond the local light pool.
   totalEmissiveRadiance+=sky*coverage*roadNight*roadWetness*.86;
   #if NUM_POINT_LIGHTS > 0
   if(roadNight>.001){
    // Project each fixture into the film on the road. Micro-roughness
    // stretches the reflection along the line of sight and breaks it up.
    vec2 axis=normalize(ray.xz+vec2(1.e-5));
    for(int i=0;i<NUM_POINT_LIGHTS;i++){
      vec3 delta=(pointLights[i].position+vViewPosition)*mat3(viewMatrix);
      float along=dot(delta.xz,axis);
      float lateral=dot(delta.xz,vec2(-axis.y,axis.x));
      float slope=delta.y*length(ray.xz)-along*ray.y;
      float blur=.30+.043*abs(along)+.52*(1.-puddles);
      vec2 lobe=vec2(lateral+slope*.035,slope*.24)/blur;
      float sheen=1./(1.+dot(lobe,lobe));
      totalEmissiveRadiance+=pointLights[i].color*sheen*sheen*step(0.,along)
           *(.002+.022*puddles)*roadWetness*(.7+.6*grain.g);
    }
   }
   #endif
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*(.61-.26*waterFilm)+sky*coverage,roadWetness);
  }
 `,options)
}

export function wornPaint(material,survey=false){
 const stripe=survey?{
  vertex:'attribute float stripeDistance; varying float boxDistance;\n',
  assignment:'\nboxDistance=stripeDistance;',
  fragment:'varying float boxDistance;\n'
 }:{}
 install(material,survey?'surveyed-road-paint':'worn-road-paint',`
  ${survey?`
  // The clipped triangles still carry signed metres from the source
  // stripe. Integrate coverage even if the pixel centre misses the line.
  float radius=clamp(fwidth(boxDistance)*.5,.001,.46);
  float distanceToLine=abs(boxDistance);
  float widthInPixel=min(.16,distanceToLine+radius)-max(-.16,distanceToLine-radius);
  if(widthInPixel<=.0)discard;
  diffuseColor.rgb=mix(vec3(.08,.082,.088),diffuseColor.rgb,clamp(widthInPixel/(2.*radius),0.,1.));
  `:''}
  vec2 pos=roadPosition.xz;
  vec4 grit=texture2D(roadGrain,pos*1.45);
  float coverage=texture2D(roadGrain,pos*.46+vec2(.31,.73)).r;
  float fading=texture2D(roadGrain,pos*.115).r;
  float paintWear=smoothstep(.35,.64,coverage)*smoothstep(.35,.66,fading);
  float chipFade=1.-smoothstep(.08,.28,max(length(dFdx(pos)),length(dFdy(pos))));
  float chip=smoothstep(.59,.84,grit.b)*smoothstep(.24,.55,coverage)*chipFade;
  diffuseColor.rgb*=max(.50,.93+grit.g*.13-paintWear*.36-chip*.27)
    *mix(.98,.77,roadWetness);
  if(chip>.68 && fading>.43)discard;
 `,stripe)
}

export function roadFurniture(material){
 material.onBeforeCompile=shader=>{
  shader.uniforms.roadGrain={value:roadGrain()}
  shader.uniforms.roadWetness=wetness
  shader.uniforms.roadNight=nightFactor
  shader.vertexShader=positionDeclaration+'attribute float finish; varying float wallFinish;\n'+
   shader.vertexShader.replace('#include <begin_vertex>',setPosition+'\nwallFinish=finish;')
  shader.fragmentShader=positionDeclaration+
   'uniform sampler2D roadGrain; uniform float roadWetness; uniform float roadNight; varying float wallFinish;\n'+
   shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    if(wallFinish>3.5){
      totalEmissiveRadiance+=vec3(1.6,1.22,.76)*roadNight;
    }else if(wallFinish>.5){
     vec2 pos=roadPosition.xz;
     float along=dot(pos,vec2(.78,.62));
     vec2 face=vec2(along,roadPosition.y);
     vec4 grit=texture2D(roadGrain,face*.72);
     if(wallFinish>2.5){
      float zinc=texture2D(roadGrain,face*2.2).b;
      diffuseColor.rgb*=.89+.20*zinc+.09*grit.r;
      diffuseColor.rgb+=vec3(.011,.016,.018)*roadWetness;
     }else{
      float stain=texture2D(roadGrain,face*vec2(.29,.075)).r;
      float variation=.79+.27*grit.r+(grit.g-.5)*.20;
      if(wallFinish>1.5){
       float row=floor(face.y/.45),h=fract(face.y/.45);
       float column=face.x/.71+row*.49;
       float vertical=fract(column+(grit.r-.5)*.07);
       float mortar=max(1.-smoothstep(.024,.067,h),1.-smoothstep(.024,.068,vertical));
       float drain=1.-smoothstep(.035,.08,length(vec2((vertical-.54)*1.6,h-.45)));
       vec4 masonry=texture2D(roadGrain,vec2(floor(column),row)*.016);
       variation*=mix(.89,1.14,masonry.g)*(1.-.46*mortar)*(1.-.63*drain*step(.71,masonry.r));
      }
      float runoff=smoothstep(.53,.73,stain);
      diffuseColor.rgb*=variation*mix(vec3(1.03,1.02,.98),vec3(.69,.72,.65),runoff*.75)
       *mix(1.,.76,roadWetness);
     }
    }
   `)
 }
 material.customProgramCacheKey=()=>'weathered-street-furniture'
}

// Cast-in-place concrete. Use metre-scale projections so abutments, bridge
// sides, undersides and piers share scale regardless of triangle size.
export function bridgeConcrete(material){
 install(material,'bridge-formwork',`
  vec3 p=roadPosition;
  vec3 face=abs(normalize(cross(dFdx(p),dFdy(p))));
  float up=step(max(face.x,face.z),face.y);
  vec2 uv=mix(vec2(face.x>face.z?p.z:p.x,p.y),p.xz,up);
  vec2 pixel=max(fwidth(uv),vec2(.003));
  vec2 form=vec2(2.48,1.16);
  vec2 panel=floor(uv/form);
  vec2 seam=abs(fract(uv/form+.5)-.5)*form;
  vec2 reveal=(1.-smoothstep(vec2(.008),vec2(.014)+pixel*.68,seam))
              *min(vec2(1.),.033/pixel);
  float tint=roadHash(panel);
  vec4 grit=texture2D(roadGrain,uv*1.27);
  float cloud=texture2D(roadGrain,uv*.107).r;
  float bleed=texture2D(roadGrain,uv*vec2(.55,.052)).r;
  float streak=texture2D(roadGrain,uv*vec2(2.7,.09)).r;
  float rain=(1.-up)*smoothstep(.42,.74,bleed*.56+streak*.44);
  float damp=rain*(.24+.26*roadWetness)+.10*(1.-up)*exp(-seam.x*7.);
  float variation=.95+.15*(tint-.5)+.43*(cloud-.45)+.36*(grit.r-.45)
                   +.23*(grit.g-.5)+.12*(grit.b-.48);
  vec2 hole=abs(fract(uv/(form*.5))-.5)*form*.5;
  float aa=max(pixel.x,pixel.y);
  float tie=(1.-smoothstep(.012,.019+aa,length(hole)))*min(1.,.03/aa);
  float groove=max(reveal.x,reveal.y*.73)*.54+tie*.56;
  diffuseColor.rgb*=max(.24,variation-damp-groove)*vec3(1.,.995,.98);
  diffuseColor.rgb*=1.-roadWetness*.19;
 `,{fragment:layoutFunctions})
}
