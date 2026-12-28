import {writeFileSync} from 'node:fs'
import {Group} from 'three'
import {auditNetwork} from './audit-network.mjs'
import {regionalDecks,roadY} from './decks.js'
import {deckJoints,deckSpan,sections} from './deck-joins.js'
import {drapeDeckBand} from './ramp-openings.js'
import {drapePolygon} from './drape.js'
import {drapedDeck} from './ramp-grade.js'
import {fleet} from './fleet.js'

const args=new Map(process.argv.slice(2).map(arg=>arg.slice(2).split('=')))
const output=args.get('output')??'../headroom25.json'
const selected=new Set((args.get('ways')??'').split(',').filter(Boolean).map(Number))
const lowerIds=new Set((args.get('lower-ways')??'').split(',').filter(Boolean).map(Number))
const kinds=new Set((args.get('kinds')??'').split(',').filter(Boolean))
const bus=fleet.find(({id})=>id==='bus'),required=Number((bus.height+.3).toFixed(2))
const floorTolerance=.08,edgeInset=.42,cellSize=24
const {data,net}=auditNetwork(args.has('raw')),joints=deckJoints(net)
const profiles=new WeakMap(),spanLists=new WeakMap(),cells=new Map(),atNode=new Map()
const cross=(ax,az,bx,bz)=>ax*bz-az*bx
const point=(a,i)=>[Math.fround(a[i]),Math.fround(a[i+1]),Math.fround(a[i+2])]
const key=(x,z)=>x+8192*z
const report={input:{raw:args.has('raw'),region:args.get('region')??'all',ways:[...selected],
 lowerWays:[...lowerIds],kinds:[...kinds]},required,floorTolerance,edgeInset,core:coverage(),regional:coverage(),byKind:{},byRelationship:{},worst:{},failures:[],shared:[]}
const issues=new Map(),shared=new Map(),sweeps=new Map()
// Clip the contact itself to the full swept width of each lane. In
// particular two vertices on opposite shoulders can straddle a lane.
function sweep(upper,lower,kind,contact,axis,floor,relationship){
 const {r}=lower, n=Math.max(1,r.lanes||1)
 for(let lane=0;lane<n;lane++){
  const mid=((lane+.5)/n-.5)*r.w
  for(const vehicle of [bus,fleet[0]]){
   const h=vehicle.width*.5
   let band=clip(clip(contact,p=>axis(p)-mid+h),p=>mid+h-axis(p))
   if(band.length<2)continue
   band=clip(band,p=>floor(p)+vehicle.height+.035-p[1])
   if(kind==='deck'||kind==='deck-side'||kind==='beam')
    band=clip(band,p=>roadY(upper.e,p[0],p[2])-floor(p)-.18)
   if(band.length<2)continue
   const b=bounds(band)
   if(Math.max(b.X-b.x,b.Z-b.z)<.035)continue
   for(const p of band){
    const y=floor(p),top=roadY(upper.e,p[0],p[2]),gap=top-y
    const relation=relationship(p,gap)
    if(relation==='connected transition')continue
    const key=[upper.r.id,lower.r.id,kind,relation,vehicle.id,upper.i,lower.i,lane].join('/')
    const d=p[1]-y
    const q=sweeps.get(key)
    if(q&&q.clearance<=d)continue
    sweeps.set(key,{upper:upper.r.id,lower:r.id,kind,relation,vehicle:vehicle.id,i:upper.i,j:lower.i,lane,x:round(p[0]),z:round(p[2]),gap:round(gap),clearance:round(d),offset:round(axis(p)),deck:!!r.deck})
   }
  }
 }
}
function coverage(){
 return {deckWays:0,deckSpans:0,groundSpans:0,checkedDeckSpans:0,triangles:{},candidatePairs:0,
  overlappingPairs:0,clearPairs:0,minPassingClearance:null,centerlineCrossings:0,centerlineBelow5_7:0}
}
function stats(r){return r.regional?report.regional:report.core}
function bounds(points){
 let x=Infinity,z=Infinity,X=-Infinity,Z=-Infinity
 for(const p of points){
  x=Math.min(x,p[0]);X=Math.max(X,p[0]);z=Math.min(z,p[2]);Z=Math.max(Z,p[2])
 }
 return {x,z,X,Z}
}
function overlap(a,b){return a.x<=b.X&&b.x<=a.X&&a.z<=b.Z&&b.z<=a.Z}
function visit(b,fn){
 for(let z=Math.floor(b.z/cellSize);z<=Math.floor(b.Z/cellSize);z++)
  for(let x=Math.floor(b.x/cellSize);x<=Math.floor(b.X/cellSize);x++)fn(key(x,z))
}
function corners(at,w){
 return [at(0,-w),at(0,w),at(1,w),at(1,-w)]
}
for(const r of data.roads){
 if(r.tunnel)continue
 const list=new Map()
 spanLists.set(r,list)
 const profile=r.deck?sections(r,net,joints):null
 if(profile){profiles.set(r,profile);stats(r).deckWays++}
 for(let i=1;i<r.p.length;i++){
  const a=net.nodes.get(r.p[i-1].join(',')),b=net.nodes.get(r.p[i].join(','))
  const e=a.out.find(e=>e.r===r&&e.b===b)
  if(!e)continue
  const at=profile?deckSpan(r,i,profile):(t,s)=>[a.x+e.len*t*e.dx-e.dz*s,0,a.z+e.len*t*e.dz+e.dx*s]
  const w=r.w/2
  const extent=corners(at,profile?w+.38:w)
  const box=bounds(extent)
  const span={r,e,i,box}
  list.set(i,span)
  for(const n of [a,b]){
   if(!atNode.has(n))atNode.set(n,[])
   atNode.get(n).push(span)
  }
  visit(box,k=>{
   if(!cells.has(k))cells.set(k,[])
   cells.get(k).push(span)
  })
  stats(r)[profile?'deckSpans':'groundSpans']++
 }
}

// Lower-road support comes from the production deck tessellation or the
// production terrain triangulation intersected with the mapped road ribbon.
const floors=new Map()
function floorTriangles(s){
 if(floors.has(s))return floors.get(s)
 const {r,e,i}=s,profile=profiles.get(r),w=r.w/2
 const inset=Math.min(edgeInset,w*.2),results=[]
 const at=profile?deckSpan(r,i,profile):(t,s)=>[e.a.x+e.len*t*e.dx-e.dz*s,0,e.a.z+e.len*t*e.dz+e.dx*s]
 const [a,b,c,d]=corners(at,w-inset)
 const triangles=piece=>{
  for(let j=2;j<piece.length;j++){
   const p=[piece[0],piece[j-1],piece[j]].map(q=>q.slice(0,3).map(Math.fround))
   const f=plane(p)
   if(!f)continue
   results.push({p,box:bounds(p),f})
  }
 }
 if(profile){
  const A=profile.nodes[i-1],B=profile.nodes[i]
  if(drapedDeck(A,B))
   drapeDeckBand(at,A,B,e.len,!!r.regional,-w-.34,w+.34,0,0,0,1,true,triangles)
  else triangles(corners(at,w+.34))
  const ribbon=[[a,b,c],[a,c,d]].map(poly=>({poly,f:plane(poly)})).filter(o=>o.f)
  if(ribbon.length===2){
   for(let j=results.length-1;j>=0;j--){
    const item=results[j]
    const polygons=ribbon.map(({poly,f})=>clipPolygon(item.p,poly,f.sign)).filter(p=>p.length>=3)
    results.splice(j,1,...polygons.map(p=>({p,box:bounds(p),f:item.f})))
   }
  }
 }else drapePolygon([a,b,c,d],triangles)
 floors.set(s,results)
 if(floors.size>384)floors.delete(floors.keys().next().value)
 return results
}

function plane([a,b,c]){
 const ux=b[0]-a[0],uz=b[2]-a[2],vx=c[0]-a[0],vz=c[2]-a[2]
 const det=cross(ux,uz,vx,vz)
 if(Math.abs(det)<1e-8)return
 const uy=b[1]-a[1],vy=c[1]-a[1]
 const dx=(uy*vz-vy*uz)/det,dz=(ux*vy-vx*uy)/det
 return {sign:Math.sign(det),y:p=>a[1]+dx*(p[0]-a[0])+dz*(p[2]-a[2])}
}
function clip(points,axis){
 if(!points.length)return []
 const next=[]
 let a=points.at(-1),d=axis(a)
 for(const b of points){
  const f=axis(b)
  if((d<0)!==(f<0)){
   const t=d/(d-f)
   next.push(a.map((v,k)=>v+(b[k]-v)*t))
  }
  if(f>=0)next.push(b)
  a=b;d=f
 }
 return next
}
function clipPolygon(points,polygon,sign){
 for(let i=0;i<polygon.length&&points.length;i++){
  const a=polygon[i],b=polygon[(i+1)%polygon.length]
  points=clip(points,p=>sign*cross(b[0]-a[0],b[2]-a[2],p[0]-a[0],p[2]-a[2]))
 }
 return points
}
function polygonDirection(p){
 let area=0
 for(let j=2;j<p.length;j++)
  area+=cross(p[j-1][0]-p[0][0],p[j-1][2]-p[0][2],p[j][0]-p[0][0],p[j][2]-p[0][2])
 return Math.sign(area)
}

function centerline(a,b){
 const det=cross(a.dx,a.dz,b.dx,b.dz)
 if(Math.abs(det)<.05)return
 const x=b.a.x-a.a.x,z=b.a.z-a.a.z
 const t=cross(x,z,b.dx,b.dz)/det,u=cross(x,z,a.dx,a.dz)/det
 if(t<=.01||t>=a.len-.01||u<=.01||u>=b.len-.01)return
 return [a.a.x+a.dx*t,a.a.z+a.dz*t]
}
// A short span often starts within the footprint of a crossing whose
// actual axis intersection lies on the next span. Examine both neighbour
// chains and keep only crossings close to the measured obstruction.
const neighbours=new WeakMap()
function adjacent(s){
 if(!neighbours.has(s)){
  const list=spanLists.get(s.r),spans=[]
  for(let i=s.i-2;i<=s.i+2;i++){
   const segment=list.get(i)
   if(segment)spans.push(segment)
  }
  neighbours.set(s,spans)
 }
 return neighbours.get(s)
}
function roadRelationship(upper,lower){
 const radius=Math.max(7,(upper.r.w+lower.r.w)*.55)
 const crossings=[],junctions=new Set()
 const angle=Math.abs(cross(upper.e.dx,upper.e.dz,lower.e.dx,lower.e.dz))
 for(const a of adjacent(upper))for(const b of adjacent(lower)){
  const p=centerline(a.e,b.e)
  if(p)crossings.push(p)
  for(const n of [a.e.a,a.e.b]){
   if(n===b.e.a||n===b.e.b){
    junctions.add(n)
    continue
   }
   if(angle>.52)continue
   // Separate IDs around a fork are often split by a short connector.
   for(const span of atNode.get(n)){
    if(span.e.len>=6)continue
    const m=span.e.a===n?span.e.b:span.e.a
    if(m===b.e.a||m===b.e.b)junctions.add(m)
   }
  }
 }
 const entrances=[...junctions]
 return (p,gap)=>{
  const near=(x,z)=>Math.hypot(x-p[0],z-p[2])<radius
  const junction=entrances.some(n=>near(n.x,n.z))
  if(junction&&Math.abs(gap)<1&&(angle<.52||Math.abs(gap)<.3))return 'connected transition'
  if(crossings.some(([x,z])=>near(x,z)))return 'centerline crossing'
  if(junction&&angle<.52)return 'fork overlap'
  return angle<.26?'parallel overlap':'skew ribbon crossing'
 }
}

const round=n=>+n.toFixed(3)
function record(upper,lower,kind,p,below,top,clearance,relation){
 const map=relation==='connected transition'?shared:issues
 const key=[upper.r.id,lower.r.id,kind,relation].join('/')
 const old=map.get(key)
 const offset=cross(lower.e.dx,lower.e.dz,p[0]-lower.e.a.x,p[2]-lower.e.a.z)
 const score=kind==='deck'?clearance:Math.max(floorTolerance,clearance)
 if(old){
  old.hits++
  old.nearLowerAxis||=Math.abs(offset)<=.35
  if(score>=old.score)return
 }
 map.set(key,{upper:upper.r.id,upperName:upper.r.en,upperRegional:!!upper.r.regional,upperSpan:upper.i,
  lower:lower.r.id,lowerName:lower.r.en,lowerRegional:!!lower.r.regional,lowerDeck:!!lower.r.deck,lowerSpan:lower.i,
  kind,relation,score,clearance:round(clearance),x:round(p[0]),z:round(p[2]),roadY:round(below),obstructionY:round(p[1]),
  deckY:round(top),lowerOffset:round(offset),lowerWidth:lower.r.w,nearLowerAxis:!!old?.nearLowerAxis||Math.abs(offset)<=.35,hits:(old?.hits??0)+1})
}
function inspect(upper,lower,item,tri,pair){
 const sign=polygonDirection(item.p)
 if(!sign)return
 const {kind}=tri
 const points=clipPolygon(tri.p,item.p,sign)
 if(points.length<2)return
 const spread=bounds(points)
 if(Math.max(spread.X-spread.x,spread.Z-spread.z)<.035)return
 pair.overlap=true
 const floor=item.f.y
 const delta=p=>p[1]-floor(p)
 const roof=kind==='deck'||kind==='beam'
 if(roof){
  for(const p of points){
   const below=floor(p),d=p[1]-below
   if(d>=required)pair.pass=Math.min(pair.pass,d)
  }
 }
 const hits=clip(points,p=>required-delta(p))
 if(!hits.length)return
 // A deck underside can start below the street and still block it with
 // solid slab above. Other obstacles must actually enter the swept height.
 const contact=kind==='deck'?hits:clip(hits,p=>delta(p)-floorTolerance)
 if(!contact.length)return
 const hitBox=bounds(contact)
 if(Math.max(hitBox.X-hitBox.x,hitBox.Z-hitBox.z)<.035)return
 // Include exact axis intersections with the clipped contact polygon so an
 // edge-only obstruction can be distinguished from one in a through lane.
 const {a,dx,dz}=lower.e
 const axis=p=>cross(dx,dz,p[0]-a.x,p[2]-a.z)
 if(args.has('sweep'))sweep(upper,lower,kind,contact,axis,floor,pair.relationship??=roadRelationship(upper,lower))
 let previous=contact.at(-1),lastOffset=axis(previous)
 const onAxis=[]
 for(const p of contact){
  const offset=axis(p)
  if((lastOffset<0)!==(offset<0)){
   const t=lastOffset/(lastOffset-offset)
   onAxis.push(previous.map((v,k)=>v+(p[k]-v)*t))
  }
  previous=p;lastOffset=offset
 }
 contact.push(...onAxis,contact.reduce((m,p)=>m.map((v,k)=>v+p[k]/contact.length),[0,0,0]))
 for(const p of contact){
  const below=floor(p),top=roadY(upper.e,p[0],p[2])
  const tops=top-below,clearance=delta(p)
  // Lower deck rails can obstruct a deck just above them. Test rails and
  // piers directly, including nearly vertical faces, without ordering.
  if((kind==='deck'||kind==='deck-side'||kind==='beam')&&tops<=floorTolerance)continue
  const relation=(pair.relationship??=roadRelationship(upper,lower))(p,tops)
  if(kind==='deck'&&tops<.18&&relation!=='connected transition')continue
  if(relation!=='connected transition')pair.fail=true
  record(upper,lower,kind,p,below,top,clearance,relation)
 }
}

const slabBottomColor=Math.fround(((0x78/255+.055)/1.055)**2.4)
const seen=new Set()
function audit(r,i,parts,starts,pierStart){
 if(selected.size&&!selected.has(r.id))return
 const upper=spanLists.get(r)?.get(i)
 if(!upper)return
 const s=stats(r),piece=[],first=!seen.has(upper)
 if(first){seen.add(upper);s.checkedDeckSpans++}
 for(const bin of [1,2,3,6]){
  for(let k=starts[bin];k<parts[bin].length;k+=18){
   const buf=parts[bin],p=[point(buf,k),point(buf,k+6),point(buf,k+12)],box=bounds(p)
   const kind=bin===1?'beam':bin===2?(k>=pierStart?'pier':'rail'):bin===3?'retaining-side':
    Math.abs(buf[k+3]-slabBottomColor)<1e-6?'deck':'deck-side'
   s.triangles[kind]=(s.triangles[kind]??0)+1
   if(!kinds.size||kinds.has(kind))piece.push({p,box,kind})
  }
 }
 if(!piece.length)return
 const candidates=new Set()
 const box=bounds(piece.flatMap(tri=>tri.p))
 visit(box,k=>{
  for(const lower of cells.get(k)??[]){
   if(upper===lower||lower.r===r&&Math.abs(i-lower.i)<2)continue
   if(lowerIds.size&&!lowerIds.has(lower.r.id))continue
   candidates.add(lower)
  }
 })
 for(const lower of candidates){
  if(!overlap(box,lower.box))continue
  s.candidatePairs++
  const counters=piece.filter(tri=>overlap(tri.box,lower.box))
  if(!counters.length)continue
  const floors=floorTriangles(lower)
  const pair={overlap:false,pass:Infinity}
  for(const item of floors)for(const tri of counters)
   if(overlap(item.box,tri.box))inspect(upper,lower,item,tri,pair)
  if(first&&r!==lower.r&&(!lower.r.deck||upper.e.id<lower.e.id)){
   const crossing=centerline(upper.e,lower.e)
   if(crossing){
    s.centerlineCrossings++
    if(Math.abs(roadY(upper.e,...crossing)-roadY(lower.e,...crossing))<5.7)s.centerlineBelow5_7++
   }
  }
  if(pair.overlap)s.overlappingPairs++
  if(!pair.fail&&Number.isFinite(pair.pass)){
   s.clearPairs++
   s.minPassingClearance=Math.min(s.minPassingClearance??Infinity,pair.pass)
  }
 }
}
for(const regional of [false,true]){
 if(args.has('region')&&args.get('region')!==(regional?'regional':'core'))continue
 const world=new Group(),stream=regionalDecks(world,data,net,regional,null,null,audit)
 stream.auditAll()
 stream.dispose()
}
report.uncheckedSpans=[]
for(const r of data.roads){
 if(!r.deck||selected.size&&!selected.has(r.id))continue
 if(args.has('region')&&args.get('region')!==(r.regional?'regional':'core'))continue
 for(const s of spanLists.get(r)?.values()??[]){
  if(!seen.has(s))report.uncheckedSpans.push({way:r.id,span:s.i,regional:!!r.regional})
 }
}
report.failures=[...issues.values()].sort((a,b)=>a.score-b.score)
report.shared=[...shared.values()].sort((a,b)=>a.score-b.score)
for(const hit of report.failures){
 const {kind,relation}=hit
 report.byKind[kind]=(report.byKind[kind]??0)+1
 const counts=report.byRelationship[relation]??={}
 counts[kind]=(counts[kind]??0)+1
 if(kind!=='deck'||hit.deckY-hit.roadY<=1.4)continue
 const area=hit.upperRegional?'regional':'core'
 const examples=(report.worst[area]??={})[relation]??=[]
 if(examples.length<5)examples.push(hit)
}
if(args.has('sweep'))writeFileSync(args.get('sweep'),JSON.stringify([...sweeps.values()]))
writeFileSync(output,JSON.stringify(report,null,2)+'\n')
console.log(JSON.stringify({...report,worst:undefined,failures:report.failures.length,shared:report.shared.length}))
if(issues.size||report.uncheckedSpans.length)process.exitCode=1
