// LandsD HP1C 1:1000 sheets. Cubic fits to EPSG:2326 via PROJ on the
// driving map. Maximum residual <1 mm on an independent 500 m grid.
import {inflateSync,strFromU8} from 'fflate'
export function hkGrid(x,z){
 x/=1e4;z/=1e4
 return [835559.692168+10000.221633*x-.452481*z-.000937*x*x+6.430592*x*z+.001081*z*z+.003423*x*x*x-.000011*x*x*z-.012382*x*z*z+.000001*z*z*z,
 819003.099611-.452518*x-9999.508286*z+3.215489*x*x+.001869*x*z+.055396*z*z-.000004*x*x*x-.010271*x*x*z+.000009*x*z*z-.00006*z*z*z]
}
export function local(e,n){
 const x=(e-835560)/1e4,z=(819003-n)/1e4
 return [.307838+9999.778331*x+.452322*z+.001367*x*x-6.430488*x*z-.001365*z*z-.0055*x*x*x-.000013*x*x*z+.0165*x*z*z+.000004*z*z*z,
 .099515-.452341*x+10000.491781*z+3.215484*x*x+.002438*x*z+.055496*z*z+.000004*x*x*x-.014388*x*x*z-.000005*x*z*z-.000059*z*z*z]
}
export function sheet(e,n){
 const x=e-800000,y=848000-n
 if(x<0||x>=67500||y<0||y>=48000)return
 const c=Math.floor(x/15000),r=Math.floor(y/12000)
 const quadrant=(y%12000<6000?'N':'S')+(x%15000<7500?'W':'E')
 const zone=1+Math.floor(x%7500/1500)+5*Math.floor(y%6000/1200)
 return (c===4?17+r:r*4+c+1)+'-'+quadrant+'-'+zone+'ABCD'[Math.floor(x%1500/750)+2*Math.floor(y%1200/600)]
}
const view=bytes=>new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
export function directory(bytes,offset=0){
 const v=view(bytes),u=i=>v.getUint32(i,true),w=i=>v.getUint16(i,true)
 const rows=[]
 let last
 for(let i=offset;i+46<=bytes.length&&u(i)===0x02014b50;){
  const name=strFromU8(bytes.subarray(i+46,i+46+w(i+28)))
  const match=/^BUILDING\/(B\d{10}\w*)\/.+/.exec(name)
  const start=u(i+42)
  if(last&&last.id!==match?.[1]){last.end=start;last=null}
  if(match&&!last){
   const id=match[1],[x,z]=local(800000+Number(id.slice(1,6)),800000+Number(id.slice(6,11)))
   last={id,x,z,start};rows.push(last)
  }
  i+=46+w(i+28)+w(i+30)+w(i+32)
 }
 return rows.filter(a=>a.end>a.start&&a.end-a.start<=3000000)
}
// Require bounded single-range responses. Never read a full sheet in memory.
export async function range(url,start,end,signal){
 if(start<0||end<=start||end-start>3000000)throw Error('Invalid sheet range')
 const r=await fetch(url,{headers:{Range:'bytes='+start+'-'+(end-1)},signal,credentials:'omit',referrerPolicy:'no-referrer'})
 if(r.status!==206||Number(r.headers.get('Content-Length'))!==end-start){
  await r.body?.cancel();throw Error('Unusable range')
 }
 const data=new Uint8Array(await r.arrayBuffer())
 if(data.length!==end-start)throw Error('Incomplete model')
 return data
}
export const source=s=>'https://download.map.gov.hk/api/3d-zip/GLTF/'+s+'.zip'
export async function catalog(s,signal){
 const url=source(s)
 const head=await fetch(url,{method:'HEAD',signal,credentials:'omit',referrerPolicy:'no-referrer'})
 const size=Number(head.headers.get('Content-Length'))
 if(!head.ok||size<22||size>4294967295)return []
 const start=Math.max(0,size-100000)
 const bytes=await range(url,start,size,signal),v=view(bytes)
 if(v.getUint32(bytes.length-22,true)!==0x06054b50)return []
 const pos=v.getUint32(bytes.length-6,true)
 if(pos>=start)return directory(bytes,pos-start)
 return directory(await range(url,pos,size-22,signal))
}
export function files(bytes,id){
 const v=view(bytes),u=i=>v.getUint32(i,true),w=i=>v.getUint16(i,true)
 const data=new Map()
 let remaining=8e6
 for(let i=0;i+30<=bytes.length&&u(i)===0x04034b50;){
  const name=strFromU8(bytes.subarray(i+30,i+30+w(i+26)))
  const start=i+30+w(i+26)+w(i+28),end=start+u(i+18)
  if((remaining-=u(i+22))<0||end>bytes.length||!name.startsWith('BUILDING/'+id+'/')||(w(i+6)&9))throw Error('Malformed building')
  const block=bytes.subarray(start,end)
  const raw=w(i+8)===8?inflateSync(block,{out:new Uint8Array(u(i+22))}):block
  if(raw.length!==u(i+22))throw Error('Incomplete entry')
  data.set(name.split('/').pop(),raw)
  i=end
 }
 if(!data.has(id+'.gltf'))throw Error('Missing building')
 return data
}
export function parse(data,id){
 const j=JSON.parse(strFromU8(data.get(id+'.gltf')))
 const matrix=j.nodes[0].matrix, buffer=data.get(j.buffers[0].uri)
 if(matrix.slice(0,12).join()!=='1,0,0,0,0,0,-1,0,0,1,0,0'||!buffer)throw Error('Unknown model transform')
 function attr(i){
  const a=j.accessors[i],v=j.bufferViews[a.bufferView]
  const Type=({5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array})[a.componentType]
  const len=a.count*({SCALAR:1,VEC2:2,VEC3:3})[a.type],start=(v.byteOffset||0)+(a.byteOffset||0)
  if(!len||start+len*Type.BYTES_PER_ELEMENT>buffer.length||v.byteStride)throw Error('Unknown glTF layout')
  return new Type(buffer.slice(start,start+len*Type.BYTES_PER_ELEMENT).buffer)
 }
 const result=[]
 let base=Infinity,top=-Infinity,left=Infinity,right=-Infinity,front=Infinity,back=-Infinity
 for(const m of j.meshes)for(const p of m.primitives){
  const v=attr(p.attributes.POSITION),idx=attr(p.indices),uv=attr(p.attributes.TEXCOORD_0)
  if(v.length>210000||!(v instanceof Float32Array)||idx.length%3||uv.length*3!==v.length*2)throw Error('Unsupported model')
  for(let i=0;i<v.length;i+=3){
   const [x,z]=local(matrix[12]+v[i],-matrix[14]+v[i+1]),y=matrix[13]+v[i+2]
   v[i]=x;v[i+1]=y;v[i+2]=z
   base=Math.min(y,base);top=Math.max(y,top)
   left=Math.min(left,x);right=Math.max(right,x);front=Math.min(front,z);back=Math.max(back,z)
  }
  const t=j.materials[p.material].pbrMetallicRoughness.baseColorTexture.index
  const uri=j.images[j.textures[t].source].uri
  const image=data.get(uri)||data.get([...data.keys()].find(k=>k.toLowerCase()===uri.toLowerCase()))
  if(!image)throw Error('Missing texture')
  result.push({v,idx,uv,image})
 }
 if(!Number.isFinite(base+top+left+right+front+back)||!result.length||result.length>6)throw Error('Unsupported dimensions')
 return {result,base,top,left,right,front,back}
}
