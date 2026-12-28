// Fit profiles as connected graphs so OSM way splits never reset the grade.
// Heights outside the surveyed city viaducts are inferred, not surveyed.
import fs from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {height,setTerrain,setRegionalTerrain} from '../elevation.js'
function samples(name){
 const b=gunzipSync(fs.readFileSync(name+'.bin'))
 return new Int16Array(b.buffer,b.byteOffset,b.length/2)
}
setTerrain(samples('terrain'))
setRegionalTerrain(samples('regional/regional-terrain'))
const region=JSON.parse(fs.readFileSync('../regions.json'))
const base=JSON.parse(fs.readFileSync('data.json'))
const fixed=new Map(),mouths=new Map(),legacy=new Map()
const spans=region.roads.filter(r=>r.bridge&&!r.covered)
const tunnels=region.roads.filter(r=>r.covered)
const round=x=>Math.round(x*100)/100
function index(r){
 r.p.forEach((p,i)=>{
  const key=String(p)
  if(r.bore){legacy.set(key,r);return}
  if(r.tunnel)return
  fixed.set(key,r.y?.[i]??height(...p))
  if(!mouths.has(key))mouths.set(key,[])
  mouths.get(key).push([r,i])
 })
}
base.roads.forEach(index)
region.roads.filter(r=>!r.bridge&&!r.covered).forEach(index)
function graph(roads){
 const nodes=new Map
 for(const r of roads){
  const line=[r.p[0]]
  for(let i=1;i<r.p.length;i++){
   const [x,z]=r.p[i-1],[u,v]=r.p[i],steps=Math.ceil(Math.hypot(u-x,v-z)/14)
   for(let k=1;k<steps;k++)line.push([round(x+(u-x)*k/steps),round(z+(v-z)*k/steps)])
   if(steps)line.push(r.p[i])
  }
  r.p=line
  let prev
  for(const p of line){
   const key=String(p)
   if(!nodes.has(key))nodes.set(key,{p,key,base:height(...p),edges:[],roads:[],anchor:fixed.get(key)})
   const n=nodes.get(key)
   n.roads.push(r)
   if(prev){
    const d=Math.hypot(prev.p[0]-p[0],prev.p[1]-p[1])
    n.edges.push([prev,d]);prev.edges.push([n,d])
   }
   prev=n
  }
 }
 return nodes
}
function propagate(nodes,field,rate){
 const queue=nodes.filter(n=>Number.isFinite(n[field]))
 for(let i=0;i<queue.length;i++){
  const n=queue[i]
  for(const [q,d] of n.edges){
   const y=n[field]+d*rate
   if(y<q[field]-.00001){q[field]=y;queue.push(q)}
  }
 }
}
const deck=graph(spans),nodes=[...deck.values()]
const tall={'Stonecutters Bridge':76,'Ting Kau Bridge':65,'Tsing Ma Bridge':68,'Kap Shui Mun Bridge':50}
for(const n of nodes){
 const target=Math.max(...n.roads.map(r=>tall[r.en]||0))
 n.hi=n.anchor??Infinity
 n.lo=n.anchor==null?-target||Infinity:-n.anchor
 // The DTM already captures the high roadway across the major sea
 // crossings. Adding a full OSM layer stack would double count that rise.
 n.target=target?Math.max(target,n.base+1.8):n.base+6.1*Math.max(1,...n.roads.map(r=>Math.min(3,r.layer||1)))
}
propagate(nodes,'hi',.078);propagate(nodes,'lo',.062)
for(const n of nodes)n.y=n.anchor??Math.min(n.hi,Math.max(-n.lo,n.target))
// Smooth local terrain samples without introducing steps at forks.
for(let i=0;i<45;i++){
 for(const n of nodes){
  let y=0,w=0
  for(const [q,d] of n.edges){y+=q.y/d;w+=1/d}
  n.next=n.anchor??(.22*n.y+.78*y/w)
 }
 for(const n of nodes)n.y=n.next
}
for(const r of spans){
 r.deck=1;r.ramp=true
 r.y=r.p.map(p=>round(deck.get(String(p)).y))
 index(r)
}
const bores=graph(tunnels)
let count=0
for(const node of bores.values()){
 if(node.group)continue
 const group=[node],roads=new Set
 node.group=++count
 let id='region-'+node.group
 for(const n of group){
  n.roads.forEach(r=>roads.add(r))
  const old=legacy.get(n.key)
  if(old){id=old.bore;n.anchor=old.profile?.[old.p.findIndex(p=>String(p)===n.key)]??n.base}
  for(const [q] of n.edges)if(!q.group){q.group=count;group.push(q)}
 }
 const ends=group.filter(n=>n.anchor!=null)
 for(const n of group){n.total=0;n.weight=0;n.shore=Infinity}
 for(const source of ends){
  for(const n of group)n.distance=Infinity
  source.distance=0;propagate(group,'distance',1)
  for(const n of group){
   const w=1/Math.max(.001,n.distance)
   n.weight+=w;n.total+=w*source.anchor
   n.shore=Math.min(n.shore,n.distance)
  }
 }
 for(const r of roads){
  r.bore=id;r.tunnel=true;r.restoredTunnel=true;r.portals=[]
  r.profile=r.p.map(p=>{
   const n=bores.get(String(p))
   const dive=r.en.includes('Chek Lap Kok Tunnel')?Math.min(36,n.shore*.032):0
   return round(n.anchor??(n.weight?n.total/n.weight-dive:node.base))
  })
  for(const end of [0,1]){
   const point=r.p.at(end?-1:0)
   const candidates=mouths.get(String(point))||[]
   for(const [a,i] of candidates){
    const j=i?i-1:1
    const portal={end,approach:a.id,outside:a.p[j]}
    if(a.deck)portal.deck=[a.y[i],a.y[j]]
    r.portals.push(portal)
   }
  }
 }
 if(!ends.length)console.log('isolated tube',node.p,[...roads].map(r=>r.en))
}
console.log(spans.length,'bridges',tunnels.length,'tunnel ways',count,'groups',tunnels.flatMap(r=>r.portals).length,'portals')
fs.writeFileSync('regional/regional-roads.bin',gzipSync(JSON.stringify(region),{level:8}))
