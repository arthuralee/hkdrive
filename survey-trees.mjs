// Inferred planting only in the photographed corridor. Preserve open
// city blocks and use the original mapped canopy wherever available.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {auditNetwork} from './audit-network.mjs'
import {height} from './elevation.js'
import {regionalStops} from './regional-cameras.js'
import tracks from './light-rail-lines.js'
const {net}=auditNetwork()
const read=n=>JSON.parse(gunzipSync(readFileSync('dist/'+n+'.bin')))
const existing=read('regional-paths').canopy,trees=[]
const buildings=read('regional-buildings').map(([p])=>{
 const x=p.map(a=>a[0]),z=p.map(a=>a[1])
 return [Math.min(...x)-2,Math.max(...x)+2,Math.min(...z)-2,Math.max(...z)+2]
})
const styles={
 'wong-tai-sin-road':[15,10,'street'],'hoi-bun-road':[23,10,'street'],
 'castle-peak-road-tsuen-wan':[18,11,'street'],'tai-chung-kiu-road':[13,11,'street'],
 'ma-on-shan-road':[12,12,'street'],'tai-po-tai-wo-road':[20,9,'street'],
 'lam-kam-road':[9,12,'wood'],'sha-tau-kok-road-shek-chung-au':[6,13,'wood'],
 'ngong-ping-road':[10,10,'wood'],'hirams-highway':[16,10,'street'],
 'kam-tin-road':[27,10,'banyan'],'tai-mong-tsai-road':[12,10,'wood']
}
let seed=123425
function random(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
for(const {profile:p,e,x,z} of regionalStops(net)){
 const style=styles[p.id]
 if(!style)continue
 const [step,h,type]=style,start=trees.length
 const theta=p.heading*Math.PI/180
 const near=net.around(x,z,5).filter(f=>!f.r.deck&&!f.r.tunnel&&f.r.en===e.r.en)
 const blocks=buildings.filter(([a,b,c,d])=>x>=a-180&&x<=b+180&&z>=c-180&&z<=d+180)
 for(const side of [-1,1])for(let s=9+random()*step;s<146;s+=step*(.7+random()*.6)){
  const a=x+s*Math.sin(theta),b=z-s*Math.cos(theta)
  const q=net.nearest(a,b,theta,null,near)
  if(!q||q.d>44)continue
  const wood=type==='wood',off=q.e.r.w/2+(wood?3+random()*4:1.85+random()*.85)
  const X=+(q.x+side*q.e.dz*off).toFixed(2),Z=+(q.z-side*q.e.dx*off).toFixed(2)
  if(height(X,Z)<1||Math.hypot(X-x,Z-z)<8||blocks.some(([a,b,c,d])=>X>a&&X<b&&Z>c&&Z<d))continue
  const gap=net.nearest(X,Z,null,null,net.around(X,Z),true)
  if(!gap||gap.d<gap.e.r.w/2+1.7)continue
  if(tracks.some(line=>line.some(([a,b])=>Math.hypot(a-X,b-Z)<12)))continue
  if([existing,trees].some(list=>list.some(([a,b])=>Math.hypot(X-a,Z-b)<(wood?4.8:8))))continue
  trees.push([X,Z,Math.round(h*(.8+random()*.34)),type])
 }
 console.log(p.id,trees.length-start)
}
writeFileSync('survey-planting.js','// Derived by survey-trees.mjs. Approximate visual placements.\nexport default '+JSON.stringify(trees)+'\n')
