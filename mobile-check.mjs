import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
globalThis.matchMedia=()=>({matches:true})
const store=new Map()
globalThis.sessionStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}
const {compact,beginBoot,endBoot}=await import('./mobile-profile.js')
assert(compact)
assert.equal(beginBoot(),false)
assert.equal(beginBoot(),true)
endBoot()
assert.equal(beginBoot(),false)
const {textureStream}=await import('./texture-stream.js')
const entries=[]
for(const [name,selection] of Object.entries(JSON.parse(readFileSync('pilot-data/selection.json')))){
 const bytes=gunzipSync(readFileSync('pilot-data/'+name+'.bin'))
 const parts=JSON.parse(bytes.subarray(4,4+bytes.readUInt32LE()))
 for(const [i,{detail:[key,size]}] of parts.entries()){
  assert(existsSync('pilot-data/near/'+key+'.webp'))
  if(size>640)assert(existsSync('pilot-data/eco/'+key+'.webp'))
  const base={},x0=entries.length*5
  entries.push({key,size,material:{map:base},base,x0,x1:x0+6,z0:0,z1:4,floor:6})
 }
 assert.equal(new Set(parts.map(p=>p.model)).size,selection.models.length)
}
for(const small of [true,false]){
 let pending=0,peak=0,released=0,created=0
 const stream=textureStream(entries,async path=>{
  assert(existsSync(path))
  pending++
  peak=Math.max(peak,pending)
  await new Promise(r=>setImmediate(r))
  pending--;created++
  return {dispose:()=>released++}
 },small)
 for(const x of [0,450,12,40,270,510,98,442,0]){
  stream.update(x,1)
  if(x===450||x===270)continue
  await stream.settled()
  const area=entries.reduce((s,e)=>s+(!e.active?0:(e.level===2?e.size:Math.min(640,e.size))**2),0)
  assert(area>0&&area<=(small?3.4e6:35e6))
  for(const e of entries)assert.equal(e.material.map,e.active||e.base)
 }
 stream.update(5000,0)
 await stream.settled()
 assert.equal(created,released)
 assert(peak<=(small?1:3))
 console.log(small?'Compact':'Full',created,'loads,',released,'released,',peak,'max in flight')
}
