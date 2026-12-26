import * as T from 'three'
import {wetness} from './weather.js'
import {nightFactor} from './world.js'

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

function install(material,key,source,extra=''){
 material.onBeforeCompile=shader=>{
  shader.uniforms.roadGrain={value:roadGrain()}
  shader.uniforms.roadWetness=wetness
  shader.uniforms.roadNight=nightFactor
  shader.vertexShader=positionDeclaration+extra+shader.vertexShader.replace('#include <begin_vertex>',setPosition)
  shader.fragmentShader=positionDeclaration+
   'uniform sampler2D roadGrain; uniform float roadWetness; uniform float roadNight;\n'+
   shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n'+source)
 }
 material.customProgramCacheKey=()=>key
}

export function roadSurface(material){
 install(material,'detailed-asphalt',`
  vec2 pos=roadPosition.xz;
  vec4 detail=texture2D(roadGrain,pos*.72);
  float age=texture2D(roadGrain,vec2(pos.x+pos.y*.41,pos.y-pos.x*.41)*.023).r;
  float work=texture2D(roadGrain,pos*.091+vec2(.74,.54)).r;
  float aggregate=(detail.g-.5)*.15+(detail.b-.43)*.17;
  float wash=smoothstep(.23,.75,age);
  float darker=smoothstep(.56,.72,work);
  diffuseColor.rgb *= vec3(.96,1.00,1.015)*(.75+.40*wash-.15*darker+aggregate);
  if(roadWetness>.001){
   float puddles=smoothstep(.38,.64,work+detail.r*.14);
   vec3 eye=normalize(cameraPosition-roadPosition);
   float grazing=pow(1.-abs(eye.y),3.8);
   vec3 ray=reflect(-eye,vec3(0.,1.,0.));
   float sun=max(0.,dot(ray,normalize(vec3(.395,.88,.295))));
   float glint=pow(sun,mix(21.,100.,puddles))*mix(.09,.27,puddles);
   vec3 sky=mix(vec3(.34,.40,.48),vec3(.030,.060,.122),roadNight);
   diffuseColor.rgb=mix(diffuseColor.rgb,
    diffuseColor.rgb*(.52-.15*puddles)+sky*grazing*(.19+.24*puddles)+
    glint*vec3(.85,.80,.71)*(1.-roadNight),roadWetness);
  }
 `)
}

export function wornPaint(material){
 install(material,'worn-road-paint',`
  vec2 pos=roadPosition.xz;
  vec4 chips=texture2D(roadGrain,pos*1.25);
  float age=texture2D(roadGrain,pos*.14).r;
  float missing=smoothstep(.57,.86,chips.b)*smoothstep(.47,.78,age);
  diffuseColor.rgb*=max(.42,(.78+chips.g*.24)-missing*.62)*mix(.97,.77,roadWetness);
  if(chips.b>.86 && age>.68)discard;
 `)
}

export function roadFurniture(material){
 material.onBeforeCompile=shader=>{
  shader.uniforms.roadGrain={value:roadGrain()}
  shader.uniforms.roadWetness=wetness
  shader.vertexShader=positionDeclaration+'attribute float finish; varying float wallFinish;\n'+
   shader.vertexShader.replace('#include <begin_vertex>',setPosition+'\nwallFinish=finish;')
  shader.fragmentShader=positionDeclaration+
   'uniform sampler2D roadGrain; uniform float roadWetness; varying float wallFinish;\n'+
   shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    if(wallFinish>.5){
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
