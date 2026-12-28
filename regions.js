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
 const [region,buildings,land,samples,{entries,count},paths]=await Promise.all([
  load('roads'),load('buildings'),load('land'),read('regional-terrain.bin'),load('tiles'),load('paths')
 ])
 const pages=await Promise.all(Array.from({length:count},(_,i)=>read('surface-'+i+'.bin')))
 const bytes=gunzipSync(samples)
 setRegionalTerrain(new Int16Array(bytes.buffer,bytes.byteOffset,bytes.length/2))
 for(const field of ['roads','signals','bans','busStops'])data[field]=(data[field]||[]).concat(region[field])
 data.buildings=data.buildings.concat(buildings.map(([p,h,type,name])=>({p,h,type,name,regional:true})))
 data.regionalLand=land
 for(const field of ['walkPaths','canopy'])data[field]=(data[field]||[]).concat(paths[field])
 data.canopy.push(...planting)
 // Leave the surface archive compressed except for a bounded neighbourhood.
 const key=(x,z)=>Math.floor(x/200)+1000*Math.floor(z/200)
 const index=new Map(entries.map(entry=>[key(...entry),entry])),recent=new Map()
 data.regionalChunk=(x,z)=>{
  const k=key(x,z),entry=index.get(k)
  if(!entry)return
  let tile=recent.get(k)
  if(tile)recent.delete(k)
  else{
   const [,,page,offset,length]=entry
   tile=unpack(pages[page].subarray(offset,offset+length))
   if(recent.size>=160)recent.delete(recent.keys().next().value)
  }
  recent.set(k,tile)
  return tile
 }
}
