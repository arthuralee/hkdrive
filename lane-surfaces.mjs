// Offline only. Cut the same curved edge into all three pavement layers;
// both the renderer and tyre / kerb contact read the resulting tile.
import {execFileSync} from 'node:child_process'
import {auditNetwork} from './audit-network.mjs'
import {widening} from './lane-transitions.js'

const {data}=auditNetwork()
const serviceOnly=process.argv.includes('--argyle')
const additions=new Map()
const key=(x,z)=>Math.floor(x/200)+1000*Math.floor(z/200)
const norm=([x,z],[X,Z])=>{const d=Math.hypot(X-x,Z-z);return [(z-Z)/d,(X-x)/d]}
const round=x=>Math.round(x*1000)/1000
for(const r of data.roads){
 if((serviceOnly?!r.divided:!r.transition&&!r.divided)||r.deck||r.tunnel)continue
 const {start,end,length}=r.transition||{}
 const pts=r.p,dist=[0]
 const normals=pts.map((p,i)=>{
  if(i)dist.push(dist[i-1]+Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1]))
  const q=i===0?start:i===pts.length-1?end:null
  if(q)return [q.nx,q.nz]
  if(!i)return norm(p,pts[1])
  if(i===pts.length-1)return norm(pts[i-1],p)
  const [a,b]=norm(pts[i-1],p),[c,d]=norm(p,pts[i+1])
  const k=Math.max(1.28,1+a*c+b*d)
  return [(a+c)/k,(b+d)/k]
 })
 // The two ground carriageways beside the Argyle ramps moved outward.
 // Recut the paved edge for their full length, including constant widths.
 const intervals=r.divided?[[0,dist.at(-1)]]:[start,end].filter(q=>q?.narrow)
  .map(q=>q===start?[0,q.run]:[length-q.run,length])
 for(const [lo,hi] of intervals){
  const edges=[[],[]]
  for(let i=1;i<pts.length;i++){
   const l=Math.max(lo,dist[i-1]),h=Math.min(hi,dist[i])
   if(h<=l)continue
   const steps=Math.ceil((h-l)/1.4)
   for(let j=edges[0].length?1:0;j<=steps;j++){
    const s=l+(h-l)*j/steps,u=(s-dist[i-1])/(dist[i]-dist[i-1])
    for(const side of [-1,1]){
     const w=side*(r.w/2+widening(r,s,side))
     edges[side===1?1:0].push([0,1].map(k=>round((1-u)*(pts[i-1][k]+normals[i-1][k]*w)+u*(pts[i][k]+normals[i][k]*w))))
    }
   }
  }
  const ring=edges[0].concat(edges[1].reverse())
  if(ring.length<4)continue
  ring.push(ring[0])
  const xs=ring.map(a=>a[0]),zs=ring.map(a=>a[1])
  for(let x=Math.floor(Math.min(...xs)/200)*200;x<=Math.max(...xs);x+=200)
   for(let z=Math.floor(Math.min(...zs)/200)*200;z<=Math.max(...zs);z+=200){
    const k=key(x,z)
    if(!additions.has(k))additions.set(k,[])
    additions.get(k).push([ring])
   }
 }
}
console.log('Lane transitions',data.laneStats)
execFileSync('python3',['-P','lane-surfaces.py',...(serviceOnly?['--argyle']:[])],{input:JSON.stringify(Object.fromEntries(additions)),stdio:['pipe','inherit','inherit']})
