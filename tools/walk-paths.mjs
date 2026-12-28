// Run after tools/walkways.py. Keep only public segments on rendered pavement.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {network} from '../net.js'
import {setTerrain} from '../elevation.js'
import {rampOpenings} from '../ramp-openings.js'
import {roundedFootwayCorners,footwayIndex} from '../footways.js'
const data=JSON.parse(readFileSync('data.json'))
const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const net=network(data),openings=rampOpenings(data),index=footwayIndex(data)
const tile=(x,z)=>Math.floor(x/200)+1000*Math.floor(z/200)
const chunks=new Map(data.chunks.map(c=>[tile(c[0],c[1]),c]))
const grounds=new Map()
function polygon(p){
 const xs=p[0].map(q=>q[0]),zs=p[0].map(q=>q[1])
 return {p,l:Math.min(...xs),r:Math.max(...xs),a:Math.min(...zs),b:Math.max(...zs)}
}
function inside(ring,x,z){
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[c,d]=ring[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
 }
 return hit
}
function has(list,x,z){
 return list?.some(({p,l,r,a,b})=>x>=l&&x<=r&&z>=a&&z<=b&&inside(p[0],x,z)&&!p.some((ring,i)=>i&&inside(ring,x,z)))
}
const bin=(x,z)=>Math.floor(x/20)+2000*Math.floor(z/20)
function add(map,item,l,r,a,b){
 for(let x=Math.floor(l/20);x<=Math.floor(r/20);x++)
  for(let z=Math.floor(a/20);z<=Math.floor(b/20);z++){
   const k=x+2000*z
   if(!map.has(k))map.set(k,[])
   map.get(k).push(item)
  }
}
const buildings=new Map(),roads=new Map()
for(const {p} of data.buildings)if(p?.length>2){
 const box=polygon([p]);add(buildings,box,box.l,box.r,box.a,box.b)
}
function corridor(x,z,X,Z,w){
 const len=Math.hypot(X-x,Z-z),s=w+10
 if(len>.01)add(roads,{x,z,dx:(X-x)/len,dz:(Z-z)/len,len,w},Math.min(x,X)-s,Math.max(x,X)+s,Math.min(z,Z)-s,Math.max(z,Z)+s)
}
for(const e of net.links)if(!e.r.deck&&!e.r.tunnel) corridor(e.a.x,e.a.z,e.b.x,e.b.z,e.r.w/2)
for(const {p} of data.tracks)for(let i=1;i<p.length;i++)corridor(...p[i-1],...p[i],1.55)
function paved(x,z){
 const k=tile(x,z)
 if(!chunks.has(k)||openings.contains(x,z,.28)||has(buildings.get(bin(x,z)),x,z))return false
 if(!grounds.has(k)){
  const [,,walk,road,grass]=roundedFootwayCorners(chunks.get(k),openings,index)
  grounds.set(k,[walk.map(polygon),road.concat(grass).map(polygon)])
 }
 const [walk,blocked]=grounds.get(k)
 return has(walk,x,z)&&!has(blocked,x,z)
}
let medians=0
function safe(x,z,dx,dz){
 if(!paved(x,z)||!paved(x-dz*.36,z+dx*.36)||!paved(x+dz*.36,z-dx*.36))return false
 if(x> -514&&x< -319&&Math.abs(z-(3063+(x+415)*.104))<11)return false
 const near=[]
 for(const r of roads.get(bin(x,z))||[]){
  const u=x-r.x,v=z-r.z,t=u*r.dx+v*r.dz
  if(t< -1.4||t>r.len+1.4)continue
  const d=u*r.dz-v*r.dx
  if(Math.abs(d)<r.w+.3)return false
  if(Math.abs(d)>r.w+9)continue
  // Parallel road or tram corridors on opposite sides enclose an island.
  const nx=r.dz*Math.sign(d),nz=-r.dx*Math.sign(d)
  if(near.some(q=>q.nx*nx+q.nz*nz<-.83)){medians++;return false}
  near.push({nx,nz})
 }
 return true
}
const walks=[]
for(const [id,p] of JSON.parse(readFileSync(process.argv[2]))){
 for(let i=1;i<p.length;i++){
  const [x,z]=p[i-1],[X,Z]=p[i],len=Math.hypot(X-x,Z-z)
  if(len<4)continue
  const dx=(X-x)/len,dz=(Z-z)/len,n=Math.ceil(len/.4)
  let first=-1
  for(let j=0;j<=n+1;j++){
   const d=len*j/n
   if(j<=n&&safe(x+dx*d,z+dz*d,dx,dz)){if(first<0)first=j;continue}
   if(first<0)continue
   const a=first*len/n+.25,b=(j-1)*len/n-.25
   first=-1
   if(b-a<3.5)continue
   walks.push([id,...[x+dx*a,z+dz*a,x+dx*b,z+dz*b].map(v=>Math.round(v*100)/100)])
  }
 }
}
console.log({walks:walks.length,ways:new Set(walks.map(w=>w[0])).size,medians})
if(!walks.length)throw Error('No mapped footpaths')
writeFileSync('walk-paths.json',JSON.stringify(walks))
