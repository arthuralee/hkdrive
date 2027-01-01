// Apply the sparse fit once before building both versions of the wire map.
import {readFileSync,writeFileSync,renameSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {height,setTerrain,setRegionalTerrain} from '../elevation.js'

const read=name=>gunzipSync(readFileSync(name+'.bin'))
function save(name,bytes){
 const path='dist/regional-'+name+'.bin'
 writeFileSync(path+'.tmp',gzipSync(bytes,{level:6}))
 renameSync(path+'.tmp',path)
}
const terrain=read('regional/regional-terrain')
const patch=read('tools/surface-fit')
for(let i=0;i<patch.length;i+=8){
 const offset=patch.readUInt32LE(i)*2
 terrain.writeInt16LE(terrain.readInt16LE(offset)+patch.readInt32LE(i+4),offset)
}
save('terrain',terrain)
const samples=buf=>new Int16Array(buf.buffer,buf.byteOffset,buf.length/2)
setTerrain(samples(read('terrain')))
setRegionalTerrain(samples(terrain))
// The original Kwun Tong bores were fitted above the station road.
// Match both ends to the corrected street. Use a shallow sag to put the
// mid-bore below the junction, with no step at any of the four portals.
const map=JSON.parse(read('regional/regional-roads'))
for(const r of map.roads){
 if(r.id!==24208344&&r.id!==40530041)continue
 const a=height(...r.p[0]),b=height(...r.p.at(-1))
 const s=[0]
 for(let i=1;i<r.p.length;i++)s.push(s[i-1]+Math.hypot(r.p[i][0]-r.p[i-1][0],r.p[i][1]-r.p[i-1][1]))
 r.profile=s.map(d=>{
  const t=d/s.at(-1)
  return +(a+(b-a)*t-5.8*Math.sin(Math.PI*t)).toFixed(3)
 })
}
// Fit both ends of the other street portals to the final packed grid.
// Keep the interior controls of multi-piece tunnels and deck mouths fixed.
for(const r of map.roads){
 if(!r.profile||!r.portals)continue
 const last=r.p.length-1
 for(const [i,portal] of r.portals.entries()){
  if(portal.deck)continue
  const end=(portal.end??i)?last:0,dir=end?-1:1
  const delta=height(...r.p[end])-r.profile[end]
  if(Math.abs(delta)<.025)continue
  let d=0
  for(let j=end;j>=0&&j<=last;j+=dir){
   if(j!==end)d+=Math.hypot(r.p[j][0]-r.p[j-dir][0],r.p[j][1]-r.p[j-dir][1])
   if(d>=36||Math.abs(j-end)===last)break
   const u=Math.max(d/36,Math.abs(j-end)/last)
   r.profile[j]=+(r.profile[j]+delta*(1-u)**2*(1+2*u)).toFixed(3)
  }
 }
}
save('roads',JSON.stringify(map))
