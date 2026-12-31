import planting from './survey-planting.js'
import {gunzipSync,strFromU8} from 'fflate'
import {setRegionalTerrain} from './elevation.js'
const unpack=bytes=>JSON.parse(strFromU8(gunzipSync(bytes)))
async function download(name){
 const response=await fetch(name)
 if(!response.ok)throw Error('Unable to load '+name)
 return new Uint8Array(await response.arrayBuffer())
}
export async function regionalMap(data,read=download){
 const load=async name=>unpack(await read('regional-'+name+'.bin'))
 const [region,buildings,land,samples,regionalChunk,paths]=await Promise.all([
  load('roads'),
  load('buildings').then(rows=>rows.map(([p,h,type,name])=>({p,h,type,name,regional:true}))),
  load('land'),
  read('regional-terrain.bin'),
  load('tiles').then(({entries,count})=>{
   const index=surfaceIndex(entries)
   return Promise.all(Array.from({length:count},(_,i)=>read('surface-'+i+'.bin'))).then(pages=>surfaceLookup(index,pages))
  }),
  load('paths'),
 ])
 const bytes=gunzipSync(samples)
 setRegionalTerrain(new Int16Array(bytes.buffer,bytes.byteOffset,bytes.length/2))
 joinRegion(data,region,buildings,land,regionalChunk,paths)
}
export function joinRegion(data,region,buildings,land,regionalChunk,paths){
 for(const field of ['roads','signals','bans','busStops'])data[field]=(data[field]||[]).concat(region[field])
 data.buildings=data.buildings.concat(buildings)
 data.regionalLand=land
 for(const field of ['walkPaths','canopy'])data[field]=(data[field]||[]).concat(paths[field])
 data.canopy.push(...planting)
 data.regionalChunk=regionalChunk
}
const key=(x,z)=>Math.floor(x/200)+1000*Math.floor(z/200)
function surfaceIndex(entries){
 const locations=new Map(),table=new Uint32Array(3*entries.length)
 for(const [i,[x,z,page,offset,length]] of entries.entries()){
  locations.set(key(x,z),3*i)
  table[3*i]=page
  table[3*i+1]=offset
  table[3*i+2]=length
 }
 return {locations,table}
}
// Leave the surface archive compressed except for a bounded neighbourhood.
function surfaceLookup({locations,table},pages){
 const recent=new Map()
 return (x,z)=>{
  const k=key(x,z),entry=locations.get(k)
  if(entry===undefined)return
  let tile=recent.get(k)
  if(tile)recent.delete(k)
  else{
   const page=table[entry],offset=table[entry+1],length=table[entry+2]
   tile=unpack(pages[page].subarray(offset,offset+length))
   if(recent.size>=160)recent.delete(recent.keys().next().value)
  }
  recent.set(k,tile)
  return tile
 }
}
