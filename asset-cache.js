// Content versions are embedded in both bundles. Stable storage keys let
// updates replace individual objects without invalidating an entire city.
const versions=typeof ASSET_VERSIONS==='undefined'?{}:ASSET_VERSIONS
const pending=new Map()
let assets,models
async function open(name){
 try{return await globalThis.caches?.open('hkdrive-'+name+'-1')}catch{return null}
}
async function match(cache,key,version,size){
 try{
  const hit=await cache?.match(key)
  if(hit?.headers.get('x-hkdrive-version')===version){
   const buffer=await hit.arrayBuffer()
   if(buffer.byteLength===size)return buffer
  }
 }catch{} // Quota limits and private browsing must not block a drive.
}
async function save(cache,key,version,bytes){
 try{
  await cache?.put(key,new Response(bytes,{headers:{'x-hkdrive-version':version}}))
 }catch{}
}
async function download(path,version,size,options){
 const cache=await (assets??=open('assets'))
 const key=new URL(path,location.href).href
 const bytes=await match(cache,key,version,size)
 if(bytes)return bytes
 const response=await fetch(path+'?v='+version,options)
 if(!response.ok)throw Error('Could not download '+path)
 const buffer=await response.arrayBuffer()
 if(buffer.byteLength!==size)throw Error('Incomplete '+path)
 if(globalThis.crypto?.subtle){
  const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',buffer))
  const actual=Array.from(hash.subarray(0,10),n=>n.toString(16).padStart(2,'0')).join('')
  if(actual!==version)throw Error('Outdated '+path)
 }
 void save(cache,key,version,buffer)
 return buffer
}
export async function asset(path,options){
 const spec=versions[path]
 if(!spec)return fetch(path,options)
 // Cancellable survey jobs cannot share another caller's abort signal.
 let task=options?.signal?null:pending.get(path)
 if(!task){
  task=download(path,...spec,options)
  if(!options?.signal){
   pending.set(path,task)
   const clear=()=>pending.delete(path)
   task.then(clear,clear)
  }
 }
 const bytes=await task
 return new Response(bytes,{headers:{'Content-Type':path.endsWith('.webp')?'image/webp':'application/octet-stream'}})
}
// Cache Storage rejects HTTP 206 responses. Store only validated individual
// model slices as complete objects, with a separate bounded FIFO budget.
export async function modelSlice(url,start,end,load){
 if(!versions['pilot-data/index.bin'])return load()
 const cache=await (models??=open('models'))
 if(!cache)return load()
 const key=url+'?slice='+start+'-'+end,version=versions['pilot-data/index.bin'][0]
 const hit=await match(cache,key,version,end-start)
 if(hit)return new Uint8Array(hit)
 const bytes=await load()
 if(bytes.length===end-start&&bytes.length<=3000000){
  await save(cache,key,version,bytes)
  try{
   const keys=await cache.keys()
   let size=0
   for(const old of keys.reverse()){
    const [lo,hi]=new URL(old.url).searchParams.get('slice').split('-').map(Number)
    size+=hi-lo
    if(size>40000000)await cache.delete(old)
   }
  }catch{}
 }
 return bytes
}
