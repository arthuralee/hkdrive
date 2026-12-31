// Run after node build.mjs. No live services or browser profile required.
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {assetVersions} from './stream-pack.mjs'
import {driveStarts} from './drive-starts.js'
const versions=globalThis.ASSET_VERSIONS=assetVersions()
const archives=name=>gunzipSync(read('dist/'+name+'.bin'))
const json=name=>JSON.parse(archives(name))
const cache=new Map(),requests=[]
globalThis.location={href:'https://test.invalid/?start=Central'}
globalThis.caches={open:async name=>({
 match:async key=>cache.get(name+key)?.clone(),
 put:async (key,r)=>cache.set(name+key,r),
 keys:async()=>[...cache.keys()].filter(k=>k.startsWith(name)).map(k=>new Request(k.slice(name.length))),
 delete:async key=>cache.delete(name+key.url)
})}
globalThis.fetch=async url=>{
 const [path,version]=url.split('?v=')
 assert.equal(version,versions[path][0])
 requests.push(path)
 return new Response(read('dist/'+path))
}
const {grids,drivingMap}=await import('./stream-map.js')
const {asset,modelSlice}=await import('./asset-cache.js')
const {surfaceStream}=await import('./surface-stream.js')
const original=json('kowloon')
const {regionalMap}=await import('./regions.js')
const [small,large]=await grids()
for(const [a,k] of [[small,'terrain'],[large,'regional-terrain']])assert(Buffer.from(a.buffer).equals(archives(k)))
const {data,areas}=await drivingMap()
assert(!requests.some(k=>k.includes('area-')))
const cold=[...requests]
const size=list=>list.reduce((v,f)=>v+versions[f][1],0)
assert.equal(cold.length,new Set(cold).size)
await regionalMap(original,url=>read('dist/'+url))
for(const key of Object.keys(original)){
 if(key==='chunks'||key==='regionalChunk')continue
 // Spatial coordinates have only one zero in the delta format.
 if(key==='buildings'||key==='roads')for(const row of original[key])for(const point of row.p)for(let i=0;i<2;i++)if(row.regional&&Object.is(point[i],-0))point[i]=0
 assert.deepEqual(data[key],original[key],key)
}
const index=json('stream/areas')
const table=new Map(original.chunks.map(c=>[c[0]+','+c[1],c]))
let count=0
const costs=[]
for(const [street,,x,z] of driveStarts){
 const list=[]
 const stream=surfaceStream(index,async id=>{
  const file='stream/area-'+id+'.bin'
  list.push(file)
  return new Uint8Array(await (await asset(file)).arrayBuffer())
 })
 await stream.prime(x,z)
 costs.push(size(list))
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
  const u=200*(Math.floor(x/200)+i),v=200*(Math.floor(z/200)+j)
  assert.deepEqual(stream.chunk(u,v),original.regionalChunk(u,v)||table.get(u+','+v),street)
 }
}
costs.sort((a,b)=>a-b)
console.log('Base bytes',size(cold),'surface bytes min/median/max across',costs.length,'starts',costs[0],costs[costs.length>>1],costs.at(-1))
for(const list of index){
 await areas.prime(list[0]*200+100,list[1]*200+100)
 for(let i=0;i<list.length;i+=3){
  const x=list[i]*200,z=list[i+1]*200
  const c=areas.chunk(x,z)
  assert(c)
  assert.deepEqual(c,original.regionalChunk(x,z)||table.get(x+','+z))
  count++
 }
}
assert.equal(count,new Set([...table.keys(),...json('regional-tiles').entries.map(([x,z])=>x+','+z)]).size)
console.log('Exact grids, graph, footprints and',count,'surface tiles')
const firstCount=requests.length
const again=await import('./asset-cache.js?fresh')
for(const path of new Set(requests))await again.asset(path)
assert.equal(requests.length,firstCount)
console.log('Warm start + all regions, network requests',requests.length-firstCount)
const single='sfx/hit.wav'
await Promise.all([asset(single),asset(single)])
assert.equal(requests.length,firstCount+1)
const stored=[...cache.keys()].find(k=>k.endsWith(single))
cache.set(stored,new Response('old',{headers:{'x-hkdrive-version':'old'}}))
await again.asset(single)
assert.equal(requests.length,firstCount+2)
let loads=0
for(let i=0;i<2;i++)await modelSlice('https://example.invalid/archive',0,2,async()=>{loads++;return new Uint8Array([1,2])})
assert.equal(loads,1)
globalThis.caches.open=async()=>{throw Error('denied')}
const privateTab=await import('./asset-cache.js?private')
assert((await privateTab.asset(single)).ok)
const download=globalThis.fetch
globalThis.fetch=async url=>new Response(new Uint8Array(versions[single][1]))
await assert.rejects(privateTab.asset(single),/Outdated/)
globalThis.fetch=download
// Hold the forward page in flight through 600 simulated frames, then
// release it without moving the car. Reverse and check the opposite side.
const sample=gzipSync('[0,0,[],[],[]]'),n=sample.length
const queue=[]
const stream=surfaceStream([[0,0,n],[9,0,n],[-9,0,n]],id=>new Promise(resolve=>queue.push({id,resolve})))
const next=()=>new Promise(r=>setImmediate(r))
stream.update(0,0,Math.PI/2,70)
assert.deepEqual(queue.map(o=>o.id),[0,1])
queue[0].resolve(sample);await next()
for(let i=0;i<600;i++){
 stream.update(i,0,Math.PI/2,70)
 assert(stream.chunk(0,0))
 assert(!stream.chunk(1800,0))
}
assert.equal(queue.length,2)
const rev=stream.revision
queue[1].resolve(sample);await next()
assert(stream.chunk(1800,0))
assert.equal(stream.revision,rev+1)
stream.update(0,0,Math.PI/2,-70)
assert.equal(queue[2].id,2)
queue[2].resolve(sample);await next()
console.log('Delayed requests, direction changes, cache invalidation, corrupt downloads and storage denial passed')
