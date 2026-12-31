import {asset} from './asset-cache.js'
import {textureStream} from './texture-stream.js'
import {surveyMaterial} from './survey-material.js'
import {compact} from './mobile-profile.js'
import * as T from 'three'
import {gunzipSync,strFromU8} from 'fflate'
import {height} from './elevation.js'
import selection from './pilot-data/selection.json' with {type:'json'}

// Preserve the glTF image origin and repeated UVs on curtain walls.
async function decode(bytes){
 const image=new Image()
 const external=typeof bytes==='string'
 const url=URL.createObjectURL(external?await (await asset(bytes)).blob():new Blob([bytes],{type:'image/webp'}))
 try{
  image.src=url
  await image.decode()
 }finally{URL.revokeObjectURL(url)}
 const map=new T.Texture(image)
 map.flipY=false
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=compact?2:6
 map.needsUpdate=true
 return map
}

async function district(name,models){
 const r=await asset('pilot-data/'+name+'.bin')
 if(!r.ok)throw Error('Missing survey for '+name)
 const data=gunzipSync(new Uint8Array(await r.arrayBuffer()))
 const start=4+new DataView(data.buffer,data.byteOffset).getUint32(0,true)
 const parts=JSON.parse(strFromU8(data.subarray(4,start)))
 if(!models.every(id=>parts.some(p=>p.model===id)))throw Error('Incomplete survey for '+name)
 const array=(Type,[offset,size])=>new Type(data.buffer,data.byteOffset+start+offset,size/Type.BYTES_PER_ELEMENT)
 const textures=new Map()
 const meshes=[]
 for(const part of parts){
  const key=part.image[0]
  if(!textures.has(key)){
   const base=await decode(array(Uint8Array,part.image))
   const [id,size]=part.detail
   textures.set(key,{base,material:surveyMaterial(base),key:id,size,
    x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity,floor:Infinity})
  }
  const entry=textures.get(key)
  const {material}=entry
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
  geo.computeBoundingBox()
  const {min,max}=geo.boundingBox
  entry.x0=Math.min(entry.x0,min.x);entry.x1=Math.max(entry.x1,max.x)
  entry.z0=Math.min(entry.z0,min.z);entry.z1=Math.max(entry.z1,max.z)
  entry.floor=Math.min(entry.floor,min.y)
  const mesh=new T.Mesh(geo,material)
  mesh.name=part.model
  mesh.castShadow=mesh.receiveShadow=mesh.userData.solid=true
  meshes.push(mesh)
 }
 const group=new T.Group()
 group.name='LandsD '+name
 group.add(...meshes)
 return {group,entries:textures.values()}
}

export async function pilotModels(world,buildings,fullSurvey){
 const replaced=new Set()
 const installed=new Set(),entries=[]
 // Commit a whole district together. Retain its original landmarks on any failure.
 await Promise.all(Object.entries(selection).map(async ([name,{replace,models,optional}])=>{
  if(optional&&!fullSurvey)return
  try{
   const {group,entries:added}=await district(name,models)
   entries.push(...added)
   world.add(group)
   for(const index of replace)replaced.add(buildings[index])
   installed.add(name)
  }catch(error){console.warn('Retaining base map for '+name,error)}
 }))
 return {replaced,installed,...textureStream(entries,decode)}
}
