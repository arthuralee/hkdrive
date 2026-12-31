// Build the driving payload from the same published source archives used by
// the offline audits. Only the wire representation changes.
import fs from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
const read=name=>fs.readFileSync('dist/'+name+'.bin')
const json=name=>JSON.parse(gunzipSync(read(name)))
const gzip=b=>gzipSync(b,{level:9})
const folder='dist/stream/'
function save(name,b){
 fs.writeFileSync(folder+name+'.bin',b)
}
function writer(){
 const bytes=[]
 function put(d){
  if(!Number.isInteger(d)||Math.abs(d)>0x7fffffff)throw Error('Invalid coordinate '+d)
  let v=((d<<1)^(d>>31))>>>0
  while(v>=128){bytes.push(v&127|128);v>>>=7}
  bytes.push(v)
 }
 return {put,finish:()=>Buffer.from(bytes)}
}
// Use the preceding row and column as a predictor, preserving every 2cm
// sample. Restart the predictor at the boundary of the core correction grid.
function terrain(name,width){
 const b=gunzipSync(read(name))
 const a=new Int16Array(b.buffer,b.byteOffset,b.length/2)
 for(let i=0;i<a.length;){
  const w=i?1521:width,end=i? a.length:Math.min(a.length,w*2036)
  const low=i
  for(let part=0;i<end;part++){
   const stop=Math.min(end,i+w*(w===3101?1024:1401)),{put,finish}=writer()
   for(;i<stop;i++){
    const left=(i-low)%w,above=i-low>=w
    put(a[i]-(left?a[i-1]:0)-(above?a[i-w]:0)+(above&&left?a[i-1-w]:0))
   }
   save(name+'-'+(low?'delta-':'')+part,gzip(finish()))
  }
 }
}
function pack(name,data,rows,scale){
 const {put,finish}=writer()
 let x=0,z=0
 for(const row of rows){
  const p=row.p
  for(const [a,b] of p){
   const u=Math.round(a*scale),v=Math.round(b*scale)
   if(u/scale!==a||v/scale!==b)throw Error('Non-exact '+name+' '+[a,b])
   put(u-x);put(v-z);x=u;z=v
  }
  row.p=p.length
 }
 const meta=Buffer.from(JSON.stringify(data)),header=Buffer.alloc(4)
 header.writeUInt32LE(meta.length)
 save(name,gzip(Buffer.concat([header,meta,finish()])))
}
function surfaces(chunks){
 const tiles=new Map()
 for(const c of chunks)tiles.set(c[0]+','+c[1],{x:c[0],z:c[1],bytes:gzip(JSON.stringify(c))})
 const {entries,count}=json('regional-tiles')
 const pages=Array.from({length:count},(_,i)=>read('surface-'+i))
 // Match the renderer's precedence in the 470 overlapping cells.
 for(const [x,z,page,off,len] of entries)tiles.set(x+','+z,{x,z,bytes:pages[page].subarray(off,off+len)})
 const index=[]
 function split(list){
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity,total=0
  for(const {x,z,bytes} of list){
   l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);b=Math.max(b,z);total+=bytes.length
  }
  if(total>350000&&list.length>1){
   const axis=r-l>b-t?'x':'z'
   list.sort((a,b)=>a[axis]-b[axis])
   let i=0,sum=0
   while(sum<total/2&&i<list.length-1)sum+=list[i++].bytes.length
   split(list.slice(0,i));split(list.slice(i));return
  }
  list.sort((a,b)=>a.z-b.z||a.x-b.x)
  save('area-'+index.length,Buffer.concat(list.map(a=>a.bytes)))
  index.push(list.flatMap(({x,z,bytes})=>[x/200,z/200,bytes.length]))
 }
 split([...tiles.values()])
 save('areas',gzip(JSON.stringify(index)))
}
export function packMap(){
 fs.rmSync(folder,{recursive:true,force:true})
 fs.mkdirSync(folder)
 const {buildings,chunks,roads,canopy,walkPaths,...other}=json('kowloon')
 surfaces(chunks)
 // Mini-map green space is independent of the 3D surface residency.
 other.chunks=chunks.filter(c=>c[4].length).map(([x,z,,,green])=>[x,z,[],[],green])
 save('city',gzip(JSON.stringify(other)))
 save('roads',gzip(JSON.stringify(roads)))
 save('paths',gzip(JSON.stringify({canopy,walkPaths})))
 pack('blocks',buildings,buildings,1000)
 const region=json('regional-roads')
 pack('network',region,region.roads,100)
 const blocks=json('regional-buildings').map(([p,h,type,name])=>({p,h,type,name,regional:true}))
 pack('districts',blocks,blocks,10)
 terrain('terrain',1521);terrain('regional-terrain',3101)
}
export function assetVersions(){
 const files=['traffic-paint.bin','regional-land.bin','regional-paths.bin']
 for(const dir of ['stream','materials','sfx','pilot-data','shop-eco','shop-photos']){
  for(const path of fs.readdirSync('dist/'+dir,{recursive:true}).sort()){
   if(/\.(bin|wav|webp)$/.test(path))files.push(dir+'/'+path)
  }
 }
 return Object.fromEntries(files.map(path=>{
  const bytes=fs.readFileSync('dist/'+path)
  return [path,[createHash('sha256').update(bytes).digest('hex').slice(0,20),bytes.length]]
 }))
}
