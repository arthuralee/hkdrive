import {gunzipSync,strFromU8} from 'fflate'
import {asset} from './asset-cache.js'
import {setRegionalTerrain,setTerrain} from './elevation.js'
import {joinRegion} from './regions.js'
import {surfaceStream} from './surface-stream.js'

async function inflate(name){
 const r=await asset(name+'.bin')
 if(!r.ok)throw Error('Missing '+name)
 return gunzipSync(new Uint8Array(await r.arrayBuffer()))
}
const json=async name=>JSON.parse(strFromU8(await inflate(name)))
function reader(bytes,i=0){
 return ()=>{
  let v=0
  for(let shift=0;shift<=28;shift+=7){
   if(i>=bytes.length)break
   const b=bytes[i++]
   v|=(b&127)<<shift
   if(b<128)return (v>>>1)^-(v&1)
  }
  throw Error('Invalid compressed map')
 }
}
async function geometry(name,scale){
 const bytes=await inflate('stream/'+name)
 const end=4+new DataView(bytes.buffer,bytes.byteOffset).getUint32(0,true)
 const data=JSON.parse(strFromU8(bytes.subarray(4,end))),next=reader(bytes,end)
 let x=0,z=0
 for(const row of data.roads||data){
  const p=new Array(row.p)
  for(let j=0;j<p.length;j++)p[j]=[(x+=next())/scale,(z+=next())/scale]
  row.p=p
 }
 return data
}
function restore(a,w,offset,bytes){
 const next=reader(bytes)
 for(let i=offset;i<a.length;i++){
  const left=i%w,above=i>=w
  a[i]=next()+(left?a[i-1]:0)+(above?a[i-w]:0)-(above&&left?a[i-1-w]:0)
 }
}
export async function grids(){
 const [core,first,second,delta]=await Promise.all(['terrain-0','regional-terrain-0','regional-terrain-1','regional-terrain-delta-0'].map(n=>inflate('stream/'+n)))
 const local=new Int16Array(1521*1401),size=3101*2036,wide=new Int16Array(size+local.length)
 restore(local,1521,0,core)
 restore(wide.subarray(0,3101*1024),3101,0,first)
 restore(wide.subarray(0,size),3101,3101*1024,second)
 restore(wide.subarray(size),1521,0,delta)
 return [local,wide]
}
export async function drivingMap(){
 const [data,roads,buildings,paths,region,blocks,land,walks,index,[local,wide]]=await Promise.all([
  json('stream/city'),json('stream/roads'),geometry('blocks',1000),json('stream/paths'),
  geometry('network',100),geometry('districts',10),json('regional-land'),json('regional-paths'),json('stream/areas'),grids()
 ])
 setTerrain(local);setRegionalTerrain(wide)
 Object.assign(data,{roads,buildings},paths)
 const core={...data},areas=surfaceStream(index)
 joinRegion(data,region,blocks,land,areas.chunk,walks)
 data.areas=areas
 return {core,data,areas}
}
