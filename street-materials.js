import * as T from 'three'
import {asset} from './asset-cache.js'

// Original texture artwork. Projection and texel scale are shared across
// the whole city, so there is no material streaming during a drive.
export const cloudMap={value:null}
export const streetProbe={value:null}, roadStone={value:null}
export const probeStrength={value:1}

async function decode(file,width,signal){
 const response=await asset('materials/'+file+'.webp',{signal})
 if(!response.ok)throw Error('Material unavailable')
 const url=URL.createObjectURL(await response.blob())
 try{
  const img=new Image()
  img.src=url
  await img.decode()
  const canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=Math.round(width*img.height/img.width)
  canvas.getContext('2d').drawImage(img,0,0,width,canvas.height)
  const map=new T.CanvasTexture(canvas)
  map.wrapS=T.RepeatWrapping
  return map
 }finally{URL.revokeObjectURL(url)}
}

export async function loadStreetMaterials(compact){
 // Optional detail must not leave the loading screen waiting on a stalled image.
 const abort=new AbortController()
 const timer=setTimeout(()=>abort.abort(),8000)
 const load=(file,width)=>decode(file,width,abort.signal).catch(()=>null)
 const [panorama,stone,clouds]=await Promise.all([
  load('central',compact?768:1536),
  load('asphalt',compact?512:768),
  load('sky',compact?768:1536)
 ])
 clearTimeout(timer)
 if(clouds){
  clouds.colorSpace=T.SRGBColorSpace
  cloudMap.value=clouds
 }
 if(panorama){
  panorama.colorSpace=T.SRGBColorSpace
  panorama.mapping=T.EquirectangularReflectionMapping
  streetProbe.value=panorama
 }
 if(stone){
  stone.wrapT=T.RepeatWrapping
  stone.anisotropy=compact?2:4
  roadStone.value=stone
 }
}

// The filtered environment used by the physical material supplies soft
// light. Use the unfiltered panorama for the sharper outer coat on glass.
export function lacquer(material,window=false){
 material.onBeforeCompile=shader=>{
  if(window){
   shader.vertexShader='varying vec3 cabinPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncabinPoint=position;')
   shader.fragmentShader='varying vec3 cabinPoint;\n'+shader.fragmentShader
  }
  shader.uniforms.cityLight=streetProbe
  shader.uniforms.cityExposure=probeStrength
  shader.fragmentShader='uniform sampler2D cityLight; uniform float cityExposure;\n'+shader.fragmentShader
   .replace('#include <opaque_fragment>',`
    vec3 viewDir=normalize(vViewPosition);
    vec3 ray=inverseTransformDirection(reflect(-viewDir,normal),viewMatrix);
    // In the street canyon even a steep rear screen catches parts of
    // the facing wall. Keep the sky at grazing angles on the bonnet.
    ray.y*=${window?'.38':'.68'};
    vec2 sphere=equirectUv(normalize(ray));
    vec3 sky=textureLod(cityLight,sphere,${window?'0.55':'1.25'}).rgb;
    float graze=pow(1.-abs(dot(normal,viewDir)),3.);
    float light=cityExposure;
    ${window?`
     outgoingLight=outgoingLight*.36+sky*vec3(.78,.89,.93)*(.195+.31*graze)*light;
     // Keep the rear shelf and the pair of head restraints legible
     // through the reflections without adding another transparent pass.
     if(cabinPoint.z>.935&&cabinPoint.z<1.44&&abs(cabinPoint.x)<.66){
       vec2 d=abs(vec2(abs(cabinPoint.x)-.345,cabinPoint.y-1.187))-vec2(.103,.068);
       float mask=1.-smoothstep(.015,.039,length(max(d,0.)));
       float parcel=1.-smoothstep(1.10,1.125,cabinPoint.y);
       outgoingLight=mix(outgoingLight*.74,outgoingLight*.28+vec3(.008,.01,.012),max(mask,parcel));
     }
     float filament=abs(fract(cabinPoint.y*19.)-.5);
     float w=max(fwidth(cabinPoint.y*19.),.025);
     if(cabinPoint.z>.89&&cabinPoint.z<1.44&&abs(cabinPoint.x)<.58&&cabinPoint.y>1.06&&cabinPoint.y<1.52)
       outgoingLight*=1.-.115*(1.-smoothstep(.01,w+.02,filament))*(1.-smoothstep(.32,.85,w));
    `:`
     outgoingLight=outgoingLight*.94+sky*(.055+.22*graze)*light;
    `}
    #include <opaque_fragment>`)
 }
 material.customProgramCacheKey=()=>window?'laminated-city':'clearcoat-city'
 return material
}
