import {writeFileSync} from 'node:fs'
import {Group} from 'three'
import {regionalDecks} from './decks.js'
import {deckJoints,deckSpan,sections} from './deck-joins.js'
import {height} from './elevation.js'
import {drapedDeck} from './ramp-grade.js'
import {auditNetwork} from './audit-network.mjs'

const {data,net}=auditNetwork()
const stats={core:{},regional:{}},failures=[]
const joints=deckJoints(net),roadSections=new WeakMap()
const joins={checked:0,probes:0,buriedProbes:0,failures:0},pendingJoins=new Map(),roadIds=new Map()
const make=()=>({ways:0,spans:0,length:0,topTriangles:0,bottomTriangles:0,sideTriangles:0,degenerateTriangles:0,deckProbes:0,wallProbes:0,capProbes:0,minDepth:Infinity,maxDepth:0})
for(const key of Object.keys(stats))stats[key]=make()

const depthColor=Math.fround(((0x78/255+.055)/1.055)**2.4)
const xyz=(a,i)=>[Math.fround(a[i]),Math.fround(a[i+1]),Math.fround(a[i+2])]
const key=p=>p.join(',')
const horizontal=p=>p[0]+','+p[2]
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[2]-b[2])
function area(a,b,c){
 const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],X=c[0]-a[0],Y=c[1]-a[1],Z=c[2]-a[2]
 return Math.hypot(y*Z-z*Y,z*X-x*Z,x*Y-y*X)
}
// Intersect the GPU triangles with a vertical line, or with a horizontal
// line normal to an outside edge. Account for up to 4 mm of world-space
// clipping and Float32 rounding on the terrain-following deck.
const tolerance=.004
function triangleValue([[x,y,z],[X,Y,Z],[a,b,c]],px,py){
 px-=x;py-=y
 const dx=X-x,dy=Y-y,ex=a-x,ey=b-y
 const determinant=dx*ey-dy*ex
 if(Math.abs(determinant)<1e-8)return
 const u=(px*ey-py*ex)/determinant,v=(dx*py-dy*px)/determinant
 const epsilon=tolerance/Math.abs(determinant)
 if(u< -epsilon*Math.hypot(ex,ey)||v< -epsilon*Math.hypot(dx,dy)||
    u+v>1+epsilon*Math.hypot(dx-ex,dy-ey))return
 return z+u*(Z-z)+v*(c-z)
}
const above=([x,y,z])=>[x,z,y]
function interpolate(a,b,t){
 return a.map((p,k)=>p+(b[k]-p)*t)
}
function profileLevel({profile},param){
 const position=param*(profile.length-1)
 const j=Math.min(profile.length-2,Math.floor(position))
 const a=profile[j],b=profile[j+1]
 return a&&b?interpolate(a,b,position-j):null
}

function matchCap(r,nodeIndex,section,l,rim,profile,report){
 const endpoint=nodeIndex===0||nodeIndex===r.p.length-1
 const node=section.nodes[nodeIndex]
 if(!roadIds.has(r))roadIds.set(r,roadIds.size)
 const join=endpoint?joints.ends.get(node):null
 if(endpoint&&(!join||join.a===join.b))return
 const id=endpoint?node:roadIds.get(r)+'/'+nodeIndex
 const cap={l,rim,profile}
 const previous=pendingJoins.get(id)
 if(!previous){pendingJoins.set(id,cap);return}
 pendingJoins.delete(id)
 joins.checked++
 const width=dist(l,rim),otherWidth=dist(previous.l,previous.rim)
 const length=Math.min(width,otherWidth)
 const base=width<=otherWidth?cap:previous
 const other=width<=otherWidth?previous:cap
 const dx=other.rim[0]-other.l[0],dz=other.rim[2]-other.l[2]
 const scale=dx*dx+dz*dz
 const count=Math.ceil(length)
 let failed=false
 for(let j=0;j<count;j++){
  const t=(j+.5)/count
  const p=interpolate(base.l,base.rim,t)
  const s=((p[0]-other.l[0])*dx+(p[2]-other.l[2])*dz)/scale
  if(s<0||s>1)continue
  joins.probes++
  const q=interpolate(other.l,other.rim,s)
  const a=profileLevel(base,t),b=profileLevel(other,s)
  const ground=height(p[0],p[2])
  if(dist(p,q)>tolerance||!a||!b){
   failed=true
   report('misaligned deck joint',{p,q,a,b})
  }else{
   const gapTop=Math.max(a[1],b[1]),gapBottom=Math.min(a[0],b[0])
   if(gapTop>gapBottom+tolerance){
    if(gapTop<=ground+tolerance)joins.buriedProbes++
    else{failed=true;report('exposed deck joint gap',{p,q,a,b,ground})}
   }
  }
 }
 if(failed)joins.failures++
}

function probeSpan(r,i,length,tops,bottoms,sides,boundary,stats,report){
 if(!roadSections.has(r))roadSections.set(r,sections(r,net,joints))
 const section=roadSections.get(r),pt=deckSpan(r,i,section),w=r.w/2+.34
 const landing=drapedDeck(section.nodes[i-1],section.nodes[i])
 const segments=landing?Math.ceil(length/(r.regional?2.6:1.35)):1
 const from=r.p[i-1],to=r.p[i]
 const direction=[(to[0]-from[0])/length,(to[1]-from[1])/length]
 function coordinate([x,,z]){return (x-from[0])*direction[0]+(z-from[1])*direction[1]}
 function indexed(triangles){
  if(triangles.length<48)return ()=>triangles
  const bins=new Map()
  for(const triangle of triangles){
   const values=triangle.map(coordinate)
   const lo=Math.floor((Math.min(...values)-tolerance)/5),hi=Math.floor((Math.max(...values)+tolerance)/5)
   for(let b=lo;b<=hi;b++){
    if(!bins.has(b))bins.set(b,[])
    bins.get(b).push(triangle)
   }
  }
  return p=>bins.get(Math.floor(coordinate(p)/5))||[]
 }
 const topAt=indexed(tops),bottomAt=indexed(bottoms),wallAt=indexed(sides)
 const projected=new Map()
 for(const triangle of [...tops,...bottoms])projected.set(triangle,triangle.map(above))
 function planePoint(triangles,p,near){
  let result
  for(const triangle of triangles(p)){
   const y=triangleValue(projected.get(triangle),p[0],p[2])
   if(y!==undefined&&(result===undefined||Math.abs(y-near)<Math.abs(result-near)))result=y
  }
  return result
 }
 function profileAt(p){
  let best=tolerance,result
  for(const [a,b,A,B] of boundary){
   const dx=b[0]-a[0],dz=b[2]-a[2],length=dx*dx+dz*dz
   if(!length)continue
   const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[2]-a[2])*dz)/length))
   const x=a[0]+dx*t,z=a[2]+dz*t,d=Math.hypot(x-p[0],z-p[2])
   if(d>best)continue
   best=d
   result=[a[1]+(b[1]-a[1])*t,A[1]+(B[1]-A[1])*t]
  }
  return result
 }
 function check(p,kind,edge){
  const profile=edge?profileAt(p):[planePoint(topAt,p,p[1]),planePoint(bottomAt,p,p[1]-.5)]
  const [top,base]=profile||[]
  stats.deckProbes++
  if(top===undefined||base===undefined){report('missing '+kind+' top or underside',p);return}
  if(!edge)return
  const [a,b]=edge,span=dist(a,b)
  const dx=(b[0]-a[0])/span,dz=(b[2]-a[2])/span
  const onEdge=([x,y,z])=>[dx*(x-p[0])+dz*(z-p[2]),y,dx*(z-p[2])-dz*(x-p[0])]
  const triangles=wallAt(p).map(triangle=>triangle.map(onEdge))
  for(const q of [.08,.4,.85]){
   const y=base+(top-base)*q
   if(kind==='cap')stats.capProbes++
   else stats.wallProbes++
   if(!triangles.some(triangle=>{
    const d=triangleValue(triangle,0,y)
    return d!==undefined&&Math.abs(d)<=tolerance
   }))report('missing '+kind+' face',[p[0],y,p[2]])
  }
 }
 for(let j=0;j<segments;j++){
  const a=pt(j/segments,-w),b=pt(j/segments,w)
  const c=pt((j+1)/segments,-w),d=pt((j+1)/segments,w)
  const count=Math.max(1,Math.ceil(Math.max(length/segments,dist(a,c),dist(b,d))))
  for(let k=0;k<count;k++){
   const t=(k+.5)/count,l=interpolate(a,c,t),r=interpolate(b,d,t)
   check(l,'left wall',[a,c])
   check(r,'right wall',[b,d])
   const across=Math.ceil(dist(l,r))
   for(let q=0;q<across;q++)check(interpolate(l,r,(q+.5)/across),'deck')
  }
  const cap=(l,rim,nodeIndex)=>{
   const across=Math.ceil(dist(l,rim)),profile=[]
   for(let q=0;q<=across;q++){
    const u=q/across,p=interpolate(l,rim,u)
    profile.push(profileAt(p))
    if(q<across)check(interpolate(l,rim,(q+.5)/across),'cap',[l,rim])
   }
   matchCap(r,nodeIndex,section,l,rim,profile,report)
  }
  if(j===0)cap(a,b,i-1)
  if(j===segments-1)cap(c,d,i)
 }
}
const seen=new Map()
function audit(r,i,top,topStart,slab,slabStart){
 const s=stats[r.regional?'regional':'core']
 if(!seen.has(r)){seen.set(r,new Set());s.ways++}
 const spans=seen.get(r)
 if(spans.has(i))throw Error('Duplicate audit span '+r.id+'/'+i)
 spans.add(i)
 const length=Math.hypot(r.p[i][0]-r.p[i-1][0],r.p[i][1]-r.p[i-1][1])
 s.spans++
 s.length+=length
 const edges=new Map(),boundary=new Map(),tops=[],bottoms=[],sides=[],issues=[],probeExamples={}
 function face(buf,j){
  const tri=[xyz(buf,j),xyz(buf,j+6),xyz(buf,j+12)]
  if(!tri.flat().every(Number.isFinite))issues.push('non-finite position')
  if(area(...tri)<1e-8)s.degenerateTriangles++
  for(let k=0;k<3;k++){
   const a=key(tri[k]),b=key(tri[(k+1)%3])
   if(a===b)continue
   const id=a<b?a+'/'+b:b+'/'+a
   edges.set(id,(edges.get(id)||0)+1)
  }
  return tri
 }
 for(let j=slabStart;j<slab.length;j+=18){
  const tri=face(slab,j)
  if(Math.abs(slab[j+3]-depthColor)<1e-6){bottoms.push(tri);s.bottomTriangles++}
  else {sides.push(tri);s.sideTriangles++}
 }
 if(!bottoms.length||bottoms.length!==(top.length-topStart)/18)issues.push('missing top or underside')
 for(let j=topStart;j<top.length;j+=18){
  const tri=face(top,j),base=bottoms[(j-topStart)/18]
  tops.push(tri)
  s.topTriangles++
  if(!base)continue
  const k=base.findIndex(p=>horizontal(p)===horizontal(tri[0]))
  if(k===-1||tri.some((p,l)=>horizontal(p)!==horizontal(base[(k+3-l)%3]))){issues.push('underside footprint mismatch');continue}
  for(let l=0;l<3;l++){
   const a=tri[l],b=tri[(l+1)%3],A=base[(k+3-l)%3],B=base[(k+5-l)%3]
   const aKey=key(a),bKey=key(b),id=aKey<bKey?aKey+'/'+bKey:bKey+'/'+aKey
   if(aKey!==bKey&&!boundary.delete(id))boundary.set(id,[a,b,A,B])
   const depth=a[1]-A[1]
   s.minDepth=Math.min(s.minDepth,depth)
   s.maxDepth=Math.max(s.maxDepth,depth)
   if(depth<.239||depth>.911)issues.push('slab thickness out of bounds')
  }
 }
 const open=[...edges].filter(([,count])=>count%2)
 if(open.length)issues.push('open triangle edges')
 probeSpan(r,i,length,tops,bottoms,sides,[...boundary.values()],s,(issue,p)=>{
  if(probeExamples[issue])return
  issues.push(issue)
  probeExamples[issue]=p
 })
 if(issues.length)failures.push({id:r.id,name:r.en,regional:!!r.regional,span:i,at:r.p[i-1],length,issues:[...new Set(issues)],open:open.length,edgeExamples:open.slice(0,8),probeExamples})
}

for(const regional of [false,true]){
 const world=new Group(),update=regionalDecks(world,data,net,regional,null,audit)
 update.auditAll()
 if(world.children.length)throw Error('Geometry retained after streaming audit')
 update.dispose()
}
for(const r of data.roads){
 if(!r.deck)continue
 for(let i=1;i<r.p.length;i++){
  if(r.p[i][0]===r.p[i-1][0]&&r.p[i][1]===r.p[i-1][1])continue
  if(!seen.get(r)?.has(i))failures.push({id:r.id,name:r.en,regional:!!r.regional,span:i,issues:['untested span']})
 }
}
const issues={}
for(const failure of failures)for(const issue of failure.issues) issues[issue]=(issues[issue]||0)+1
const summary={...stats,joins:{...joins,unpaired:pendingJoins.size},failed:failures.length,issues,failures}
writeFileSync(process.argv[2]||'../slab24.json',JSON.stringify(summary,null,2)+'\n')
console.log({...stats,failed:failures.length,issues,examples:failures.slice(0,3)})
if(failures.length||pendingJoins.size)process.exitCode=1
