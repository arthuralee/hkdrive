import {asset,modelSlice} from './asset-cache.js'
// Secondary desktop stream. Decompress and transform one model off-thread.
// An old sheet directory can never substitute a different building, as both
// the ZIP paths and the actual model footprint must match.
import {catalog,range,source,files,parse,local} from './survey-archive.js'
import {strFromU8,gunzipSync,unzipSync} from 'fflate'
let index
const controllers=new Map()
async function lookup(key,signal,refresh){
 index??=asset('pilot-data/index.bin').then(r=>r.arrayBuffer())
   .then(b=>JSON.parse(strFromU8(gunzipSync(new Uint8Array(b))))).catch(()=>({}))
 const packed=(await index)[key]
 if(!packed||refresh)return catalog(key,signal)
 return packed.map(([id,start,end])=>{
  const [x,z]=local(800000+Number(id.slice(1,6)),800000+Number(id.slice(6,11)))
  return {id,start,end,x,z}
 })
}
self.onmessage=async ({data:{seq,key,entry,cancel,refresh}})=>{
 if(cancel){controllers.get(seq)?.abort();return}
 const c=new AbortController()
 controllers.set(seq,c)
 const timer=setTimeout(()=>c.abort(),entry?17000:35000)
 try{
  if(!entry){
   const rows=await lookup(key,c.signal,refresh)
   postMessage({seq,rows})
  }else{
   const {start,end,id}=entry
   let content
   if(entry.local){
    const response=await asset('pilot-data/local/'+id+'.bin',{signal:c.signal})
    if(!response.ok)throw Error('Missing local model')
    content=new Map(Object.entries(unzipSync(new Uint8Array(await response.arrayBuffer()))))
   }else content=files(await modelSlice(source(key),start,end,()=>range(source(key),start,end,c.signal)),id)
   const model=parse(content,id)
   const buffers=new Set(model.result.flatMap(p=>[p.v.buffer,p.uv.buffer,p.idx.buffer,p.image.buffer]))
   postMessage({seq,model},[...buffers])
  }
 }catch(e){postMessage({seq,error:e.message})}
 finally{clearTimeout(timer);controllers.delete(seq)}
}
