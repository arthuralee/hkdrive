// Validate local warm starts with the same road and footprint tests used live.
import {files,parse} from '../survey-archive.js'
import {footprint,fit} from '../survey-fit.js'
import {readFileSync as read,writeFileSync as write,existsSync,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {gunzipSync} from 'node:zlib'
import {zipSync} from 'fflate'
import {setTerrain} from '../elevation.js'
import {regionalMap} from '../regions.js'
import {network} from '../net.js'
import {buildingClearance} from '../building-clearance.js'
const grid=gunzipSync(read('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const data=JSON.parse(read('data.json'))
await regionalMap(data,x=>Promise.resolve(read('regional/'+x)))
const net=network(data),clearance=buildingClearance(data.roads,net)
const seeds=JSON.parse(read('../seeds.json')),protectedIds=new Set(Object.values(JSON.parse(read('pilot-data/selection.json'))).flatMap(d=>d.replace))
const done=new Set(),rows=[],dir='pilot-data/local/'
mkdirSync(dir,{recursive:true})
let total=0,tried=0
for(const [,id,s,,,k,,,road] of Object.values(seeds)){
 const f='../cache/'+id+'.part'
 if(!existsSync(f)||protectedIds.has(k)||done.has(k))continue
 tried++
 try{
  const raw=files(new Uint8Array(read(f)),id)
  const model=parse(raw,id),a=footprint(data.buildings[k])
  if(!fit(model,a,net,clearance))continue
  const path=dir+id+'.bin'
  if(!existsSync(path)){
   const compressed={}
   for(const [name,bytes] of raw){
    const tex=/\.(jpg|png|jpeg)$/i.test(name)
    compressed[name]=tex?[execFileSync('convert',['-','-resize','896x896>','-unsharp','0x.65+.45+.02','-strip','-quality','84','webp:-'],{input:bytes}),{level:0,mtime:new Date(2020,0,1)}]:bytes
   }
   write(path,zipSync(compressed,{level:6,mtime:new Date(2020,0,1)}))
  }
  const size=read(path).length
  total+=size
  rows.push([k,id,s,road,Math.round(a.x*10)/10,Math.round(a.z*10)/10])
  done.add(k)
 }catch(e){if(e.message!=='Unsupported dimensions')console.error(id,e.message)}
}
write('pilot-data/local.json',JSON.stringify(rows))
console.log({tried,packed:rows.length,roads:new Set(rows.map(r=>r[3])).size,total})
