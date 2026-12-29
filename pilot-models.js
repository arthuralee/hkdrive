import * as T from 'three'
import {gunzipSync,strFromU8} from 'fflate'
import {height} from './elevation.js'
import selection from './pilot-data/selection.json' with {type:'json'}

// Preserve the glTF image origin and repeated UVs on curtain walls.
async function decode(bytes){
 const image=new Image()
 const url=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}))
 try{
  image.src=url
  await image.decode()
 }finally{URL.revokeObjectURL(url)}
 const map=new T.Texture(image)
 map.flipY=false
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 map.needsUpdate=true
 const material=new T.MeshLambertMaterial({map,side:T.DoubleSide})
 // Photogrammetry already captures sun and ambient shadow. Lift dark mids,
 // then blend directional shading with the original radiance in daylight.
 material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float day = smoothstep(.25,1.20,hemisphereLights[0].skyColor.g);
   vec3 imageColor = max(diffuseColor.rgb,vec3(0.0001));
   diffuseColor.rgb = mix(imageColor, pow(imageColor,vec3(.79,.80,.78)),day);
  `).replace('#include <opaque_fragment>',`
   outgoingLight = mix(outgoingLight,diffuseColor.rgb,day*.58);
   #include <opaque_fragment>
  `)
 }
 return material
}

async function district(name,models){
 const r=await fetch('pilot-data/'+name+'.bin')
 if(!r.ok)throw Error('Missing survey for '+name)
 const data=gunzipSync(new Uint8Array(await r.arrayBuffer()))
 const start=4+new DataView(data.buffer,data.byteOffset).getUint32(0,true)
 const parts=JSON.parse(strFromU8(data.subarray(4,start)))
 if(!models.every(id=>parts.some(p=>p.model===id)))throw Error('Incomplete survey for '+name)
 const array=(Type,[offset,size])=>new Type(data.buffer,data.byteOffset+start+offset,size/Type.BYTES_PER_ELEMENT)
 const textures=new Map()
 const meshes=await Promise.all(parts.map(async part=>{
  const key=part.image[0]
  if(!textures.has(key))textures.set(key,decode(array(Uint8Array,part.image)))
  const material=await textures.get(key)
  const xyz=array(Float32Array,part.v)
  for(let i=0;i<xyz.length;i+=3){
   // Extend only the base ring over small differences between survey and DEM.
   if(xyz[i+1]>part.base+.08)continue
   const ground=height(xyz[i],xyz[i+2])
   if(Math.abs(part.base-ground)<4)xyz[i+1]=Math.min(xyz[i+1],ground-.18)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(xyz,3))
  geo.setAttribute('uv',new T.BufferAttribute(array(Float32Array,part.uv),2))
  geo.setIndex(new T.BufferAttribute(array(Uint16Array,part.idx),1))
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,material)
  mesh.name=part.model
  mesh.castShadow=mesh.receiveShadow=mesh.userData.solid=true
  return mesh
 }))
 const group=new T.Group()
 group.name='LandsD '+name
 group.add(...meshes)
 return group
}

export async function pilotModels(world,buildings,fullSurvey){
 const replaced=new Set()
 const installed=new Set()
 // Commit a whole district together. Retain its original landmarks on any failure.
 await Promise.all(Object.entries(selection).map(async ([name,{replace,models,optional}])=>{
  if(optional&&!fullSurvey)return
  try{
   const group=await district(name,models)
   world.add(group)
   for(const index of replace)replaced.add(buildings[index])
   installed.add(name)
  }catch(error){console.warn('Retaining base map for '+name,error)}
 }))
 return {replaced,installed}
}
