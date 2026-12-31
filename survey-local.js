import {unzipSync} from 'fflate'
import {asset} from './asset-cache.js'
import {parse} from './survey-archive.js'

// Adjacent survey models share a small archive. Keep compressed bundles in
// memory through a block transition; release their decoded geometry separately.
const bundles=new Map()
async function bundleFor(path){
 let task=bundles.get(path)
 if(!task){
  task=asset(path).then(async response=>{
   if(!response.ok)throw Error('Missing local survey bundle')
   return unzipSync(new Uint8Array(await response.arrayBuffer()))
  }).catch(error=>{
   if(bundles.get(path)===task)bundles.delete(path)
   throw error
  })
 }
 bundles.delete(path)
 bundles.set(path,task)
 if(bundles.size>3)bundles.delete(bundles.keys().next().value)
 return task
}

export async function localModel({id,bundle},signal){
 let bytes
 if(bundle){
  bytes=(await bundleFor('pilot-data/nathan/'+bundle+'.bin'))[id+'.bin']
  if(!bytes)throw Error('Missing local model')
 }else{
  const response=await asset('pilot-data/local/'+id+'.bin',{signal})
  if(!response.ok)throw Error('Missing local model')
  bytes=new Uint8Array(await response.arrayBuffer())
 }
 if(signal.aborted)throw Error('Cancelled')
 return parse(new Map(Object.entries(unzipSync(bytes))),id)
}
