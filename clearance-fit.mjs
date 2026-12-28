import {auditNetwork} from './audit-network.mjs'
import {height} from './elevation.js'
import {roadY} from './decks.js'
import {writeFileSync} from 'node:fs'
const {data,net}=auditNetwork("fit")
const decks=net.links.filter(e=>e.r.deck&&(!e.rev||e.id<e.rev.id))
const canonical=e=>!e.rev||e.id<e.rev.id
const lerp=(a,b,t)=>a+(b-a)*t
const point=(e,s)=>[e.a.x+e.dx*s,e.a.z+e.dz*s]
const axis=(e,x,z)=>(x-e.a.x)*e.dx+(z-e.a.z)*e.dz
const crossings=[]
for(const e of decks){
 const [cx,cz]=point(e,e.len*.5)
 for(const f of net.around(cx,cz,Math.ceil((e.len/2+12)/40))){
  if(!canonical(f)||e.r===f.r||f.r.tunnel||f.r.deck&&e.id>f.id)continue
  const sin=e.dx*f.dz-e.dz*f.dx
  if(Math.abs(sin)<.0001)continue
  const X=f.a.x-e.a.x,Z=f.a.z-e.a.z
  const s=(X*f.dz-Z*f.dx)/sin,t=(X*e.dz-Z*e.dx)/sin
  if(s<-.0001||s>e.len+.0001||t<-.0001||t>f.len+.0001)continue
  if(e.a===f.a||e.a===f.b||e.b===f.a||e.b===f.b)continue
  const [x,z]=point(e,s),a=roadY(e,x,z),b=roadY(f,x,z)
  const invert=f.r.deck&&([e.r.id,f.r.id].includes(-1000150)&&[e.r.id,f.r.id].some(i=>i===40529336||i===297494082)?e.r.id===-1000150:Math.abs(a-b)<3.5&&f.r.layer&&e.r.layer&&f.r.layer!==e.r.layer?f.r.layer>e.r.layer:a<b)
  const upper=invert?f:e,lower=invert?e:f
  const hi=invert?b:a,lo=invert?a:b
  crossings.push({upper,lower,x,z,s:invert?t:s,t:invert?s:t,sin:Math.abs(sin),hi,lo,gap:hi-lo})
 }
}
function row(c){
 const {upper:u,lower:l,x,z,gap,sin,hi,lo}=c
 return [u.r.id,l.r.id,u.r.en,l.r.en,+gap.toFixed(2),+hi.toFixed(2),+lo.toFixed(2),+x.toFixed(1),+z.toFixed(1),+sin.toFixed(2),!!u.r.regional,!!l.r.deck,u.r.layer,l.r.layer,Math.min(999,u.a.apron,u.b.apron)]
}
const list=crossings.map(row).sort((a,b)=>a[4]-b[4])
writeFileSync('../initial-x.json',JSON.stringify(list))
console.log({crossings:list.length,low:list.filter(q=>q[4]<5.7).length,flags:new Set(list.filter(q=>q[4]<5.7).map(q=>q[0])).size})
// Fit a common vertical alignment for both directions and across way splits.
// Keep a hollow envelope around the whole crossing, including outer lanes.
const byNode=new Map(),common=new Map(),tunnel=new Set(),index=new Map()
for(const e of net.links){
 if(!canonical(e))continue
 if(e.r.tunnel){tunnel.add(e.a);tunnel.add(e.b);continue}
 for(const n of [e.a,e.b]){
  if(!byNode.has(n))byNode.set(n,[])
  byNode.get(n).push(e)
 }
 if(!index.has(e.r))index.set(e.r,[])
 index.get(e.r).push(e)
}
for(const [n,legs] of byNode){
 const ground=height(n.x,n.z)
 const base=n.fitted??ground
 common.set(n,{base,y:base,ground,legs,cap:tunnel.has(n)?base:base+22})
}
// Four tightly wound turns of a single Tsing Yi service ramp run above
// themselves. Treat them as a single climb, not dozens of independent
// intersections of almost coincident projected centrelines.
const spiral=[1382199581,1382199580,1382199579,1382199578]
const ribbons=[]
function ribbon(root,s,reach){
 const result=new Map([[root,-Math.min(s,root.len-s)]])
 const pending=[[root.a,s],[root.b,root.len-s]]
 const seen=new Map()
 for(let i=0;i<pending.length;i++){
  const [node,d]=pending[i]
  if(d>reach||d>=(seen.get(node)??Infinity))continue
  seen.set(node,d)
  const legs=byNode.get(node)
  for(const e of legs){
   if(e===root||e.r!==root.r&&(root.r.kind==="service"||legs.length>2&&e.r.en!==root.r.en||Math.abs(root.dx*e.dx+root.dz*e.dz)<.78))continue
   if((result.get(e)??Infinity)<=d)continue
   result.set(e,d);pending.push([node===e.a?e.b:e.a,d+e.len])
  }
 }
 return [...result.keys()]
}
// At very shallow crossings the edges can overlap well away from the
// intersection of the axes. Extend clearance runs at the measured corners.
for(const [a,b,x,z] of [
 [226085325,208989816,-2247.26,-16860.47],
 [1093825085,157803696,-8983.71,-21230.2],
 [1120933221,561312086],[46890315,845593333]
]){
 let best=Infinity,pair
 for(const e of decks.filter(e=>e.r.id===a))for(const f of net.links.filter(f=>f.r.id===b&&canonical(f))){
  for(let i=0;i<=e.len;i+=1){
   const p=point(e,i),t=Math.max(0,Math.min(f.len,axis(f,...p))),q=point(f,t)
   const d=Math.hypot(p[0]-q[0],p[1]-q[1])+(x==null?0:Math.hypot(p[0]-x,p[1]-z))
   if(d<best){best=d;pair={upper:e,lower:f,s:i,t,sin:.25,lo:roadY(f,...q)}}
  }
 }
 if(pair&&best<16)crossings.push(pair)
}
for(const c of crossings){
 const {upper:u,lower:l,s,t,sin}=c
 if(spiral.includes(u.r.id)&&spiral.includes(l.r.id))continue
 const run=Math.min(55,((u.r.w+l.r.w)/2+3)/sin)
 const uppers=ribbon(u,s,run),lowers=ribbon(l,t,run)
 const pairs=[]
 for(const e of uppers)for(const f of lowers){
  if(e.r===f.r||e.a===f.a||e.a===f.b||e.b===f.a||e.b===f.b)continue
  const mid=point(e,e.len/2),mid2=point(f,f.len/2)
  if(Math.abs(axis(e,...mid2)-e.len/2)>(e.len+f.len)/2+f.r.w/2+2||
    Math.abs(axis(f,...mid)-f.len/2)>(e.len+f.len)/2+e.r.w/2+2)continue
  const width=e.r.w*.5+.64
  const samples=[]
  const count=Math.ceil(f.len/2)
  for(let k=0;k<=count;k++){
   const d=k/count
   const [px,pz]=point(f,d*f.len)
   for(const off of [-.48,0,.48]){
    const x=px+off*f.dz*f.r.w,z=pz-off*f.dx*f.r.w
    const a=axis(e,x,z)
    if(a< -1.0||a>e.len+1.0||Math.abs((x-e.a.x)*e.dz-(z-e.a.z)*e.dx)>width)continue
    samples.push([Math.max(0,Math.min(1,a/e.len)),d,roadY(f,x,z)])
   }
  }
  if(e===u&&f===l)samples.push([s/e.len,t/f.len,c.lo])
  if(samples.length)pairs.push([e,f,samples])
 }
 ribbons.push({c,pairs})
}
const target=5.8
const pending=[]
function lift(n,h){
 const q=common.get(n)
 h=Math.min(q.cap,h)
 if(h<=q.y+.002)return
 q.y=h;pending.push(n)
}
// The full width of an elevated junction must meet one shared plane.
// The lane offset on a wide fork can put one vehicle several metres
// along another arm before its centre even enters the junction.
const junctions=[
 [1521180824,1375528337],[-1000222,-1000223,249895714],
 [30343614,250783717],[30343634,263838961],[33277081,843154077],
 [167154616,87349837],[875712337,804640655]
]
const shallow=new Set()
for(const [node,legs] of byNode){
 if(!junctions.some(ids=>ids.every(id=>legs.some(e=>e.r.id===id))))continue
 for(const e of legs){
  shallow.add(e)
  if(e.len<4)for(const f of byNode.get(e.a===node?e.b:e.a))shallow.add(f)
 }
}
function spread(){
 for(let i=0;i<pending.length;i++){
  const n=pending[i],a=common.get(n)
  for(const e of a.legs){
   const m=e.a===n?e.b:e.a,b=common.get(m)
   // Never amplify a terrain step that was already present on a hillside.
   const fall=shallow.has(e)?e.len*.016:e.r.id===111310240?e.len*.028:
     Math.max(e.len*.112,a.base-b.base+e.len*.045)
   lift(m,a.y-fall)
  }
 }
 pending.length=0
}
// Shared fork at Castle Peak Road. Keep the two carriageways on one
// plane while a bus can straddle both, even with unequal OSM sampling.
const fork=data.roads.filter(r=>[1087483657,1087483658].includes(r.id))
// Fung Mo Street is mapped as two opposing one-lane ways. The two
// sides occupy one bridge, including the first long approach span.
const waysById=new Map(data.roads.map(r=>[r.id,r]))
const fungPairs=[]
for(const [u,v,count] of [[831749629,152359876,7],[1014436949,111048531,2]]){
 const left=waysById.get(u).p,right=waysById.get(v).p
 for(let i=0;i<count;i++)fungPairs.push([left[i],right.at(-1-i)].map(p=>net.nodes.get(String(p))))
}
function joinFork(){
 for(const [a,b] of fungPairs){
  const h=Math.max(common.get(a).y,common.get(b).y)
  lift(a,h);lift(b,h)
 }
 for(let i=1;i<fork[0].p.length;i++){
  const nodes=fork.map(r=>net.nodes.get(String(r.p[i])))
  const level=Math.max(...nodes.map(n=>common.get(n).y))
  for(const n of nodes)lift(n,level)
 }
}
// Sceneway is a tight roundabout on a hillside. Fit its entire ring to
// the upper edge, rather than sampling each corner of a steep DTM cell.
for(const [r,edges] of index)if(r.id===111310240){
 const peak=Math.max(...edges.map(e=>common.get(e.a).base))
 for(const e of edges)lift(e.a,peak+.04)
}
let base
for(const id of spiral){
 const edges=index.get(data.roads.find(r=>r.id===id))
 base??=common.get(edges[0].a).base
 const distance=edges.reduce((sum,e)=>sum+e.len,0)
 for(const e of edges){
  base+=6.05*e.len/Math.min(52,distance)
  lift(e.b,base)
 }
}
spread()
for(let pass=0;pass<12;pass++){
 let worst=0
 for(const {pairs} of ribbons)for(const [e,f,samples] of pairs){
  const A=common.get(e.a),B=common.get(e.b),C=common.get(f.a),D=common.get(f.b)
  for(const [t,d,y] of samples){
   const floor=y+lerp(C.y-C.base,D.y-D.base,d)
   const deficit=floor+target-lerp(A.y,B.y,t)
   if(deficit<.006)continue
   worst=Math.max(worst,deficit)
   const m=deficit/Math.max(.96,(1-t)**2+t*t)
   lift(e.a,A.y+m*Math.min(1,2*(1-t)));lift(e.b,B.y+m*Math.min(1,2*t))
  }
 }
 joinFork();spread()
 console.log(pass,worst)
 if(worst<.01)break
}
const out=[]
let max=0,clamped=0
for(const [r,edges] of index){
 const points=r.p.map(p=>common.get(net.nodes.get(String(p))))
 if(!points.some(a=>a&&a.y>a.base+.005))continue
 const y=points.map(n=>{
  const raised=n.y-n.base
  max=Math.max(max,raised)
  if(raised>21.9)clamped++
  return +n.y.toFixed(3)
 })
 out.push([r.id,r.deck?1:0,y])
}
console.log('ways',out.length,'extended',out.filter(r=>!r[1]).length,'max lift',max,'clamped',clamped)
writeFileSync('../grade25.json',JSON.stringify(out))
const bad=[]
for(const {c,pairs} of ribbons)for(const [e,f,samples] of pairs){
 const A=common.get(e.a),B=common.get(e.b),C=common.get(f.a),D=common.get(f.b)
 const gap=Math.min(...samples.map(([t,d,y])=>lerp(A.y,B.y,t)-y-lerp(C.y-C.base,D.y-D.base,d)))
 if(gap<5.6)bad.push([e.r.id,f.r.id,+gap.toFixed(2),e.r.en,f.r.en])
}
console.log("conflicts",bad.length,bad.slice(0,6))
writeFileSync('../bad25.json',JSON.stringify(bad))
const rows=[]
for(const [r,edges] of index){
 const pts=r.p.map(p=>common.get(net.nodes.get(String(p))))
 if(!pts.some(a=>a&&a.y>a.base+.005))continue
 const y=pts.map(a=>+(a.y.toFixed(3)))
 const cuts=r.deck?null:pts.map(a=>+(a.y>a.base+.005))
 rows.push([r.id+'/'+r.p[0],y,cuts])
}
writeFileSync('crossing-levels.js','// Inferred minimum-clearance profiles. Generated by clearance-fit.mjs.\nexport default '+JSON.stringify(rows)+'\n')
