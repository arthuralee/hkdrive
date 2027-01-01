import {planLaneDrops,laneCount} from './lane-drops.js'
import {divideDecks} from './flyover-fit.js'
import {planTransitions,taperSections,laneAxis,transitionAt} from './lane-transitions.js'
import {roundRoads} from './road-curves.js'
import {fitCrossings,prepareCrossings} from './crossing-fit.js'
import {registerNetwork} from './ramp-openings.js'
import {fitRamps} from './ramp-grade.js'
import {compact} from './mobile-profile.js'
export const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)), wrap=x=>Math.atan2(Math.sin(x),Math.cos(x)), lerp=(a,b,f)=>a+(b-a)*f;
// The interpolated Cotton Tree exit cut into Queensway's outer through
// lane while still 1.25 m above it. Move only the internal shape points,
// leaving both surveyed junctions fixed. The same centreline drives the
// lane graph, tyres, abutments, street cut and rendering.
export function separateQueensway(r){
 if(r.id!==85243293&&r.id!==85243300)return
 const lower=r.id===85243293
 const end=lower?r.p[0]:r.p.at(-1)
 // Both halves share a shape point. Keep the adjustment idempotent
 // when the runtime opens a network already processed during packing.
 if(end[0]!==-837.75||end[1]!==3370.62)return
 const offsets=lower?[.99,1.19,1.39,1.54,1.67,1.55,1.04,.53,.16,0]:[.13,.41,.73,.99]
 const start=lower?0:r.p.length-offsets.length
 r.p=r.p.map(([x,z],i)=>{
  const shift=offsets[i-start]||0
  return [x-.36*shift,z+.933*shift]
 })
}
export function network(data,raw=false,lanes=true){
 if(raw!==true)prepareCrossings(data)
 if(!raw)fitCrossings(data)
 for(const r of data.roads){
  separateQueensway(r)
  // The 16 m link between two three-lane decks was tagged as a single
  // lane. Carry the adjacent section through the split for tyres, paint,
  // traffic and rails instead of scaling only its rendered end.
  if(!raw&&r.id===249578516&&r.deck){r.lanes=3;r.w=10.34}
 }
 const combined=!raw&&data.roads.some(r=>r.regional)
 if(combined)for(const r of data.roads){
  // Carry the three continuing lanes across the pair of intersections.
  if(r.id===446822809&&r.deck){r.lanes=3;r.w=9.92}
 }
 let original
 if(!raw){
  roundRoads(data)
  if(combined)original=divideDecks(data)
  if(lanes)planTransitions(data)
  if(lanes)for(const r of data.roads)taperSections(r)
 }
 const nodes=new Map, grid=new Map, links=[],rules=new Map, portals=new Map, exits=new Map;
 function node([x,z]){
  const k=x+','+z
  let n=nodes.get(k)
  if(!n){n={x,z,out:[],atGrade:undefined};nodes.set(k,n)}
  return n
 }
 for(const [a,b,r] of data.bans){
  if(!rules.has(a))rules.set(a,{no:new Set,only:new Set})
  rules.get(a)[r.startsWith('only')?'only':'no'].add(b)
 }
 // Move the four read-only numeric values off each link on touch devices.
 // Float64 preserves the same road position, grade and heading arithmetic.
 const geometry=compact?new Float64Array(4*data.roads.reduce((n,r)=>n+(r.p.length-1)*(r.one?1:2),0)):null
 class CompactLink{
  constructor(a,b,r,id,len,dx,dz,ang){
   this.a=a
   this.b=b
   this.r=r
   this.id=id
   this.rev=undefined
   const i=4*id
   geometry[i]=len
   geometry[i+1]=dx
   geometry[i+2]=dz
   geometry[i+3]=ang
  }
  get len(){return geometry[4*this.id]}
  get dx(){return geometry[4*this.id+1]}
  get dz(){return geometry[4*this.id+2]}
  get ang(){return geometry[4*this.id+3]}
 }
 function edge(a,b,r){
  const X=b.x-a.x,Z=b.z-a.z,len=Math.hypot(X,Z)
  const dx=X/len,dz=Z/len,ang=Math.atan2(X,-Z),id=links.length
  const e=geometry?new CompactLink(a,b,r,id,len,dx,dz,ang):{a,b,r,len,dx,dz,ang,id,rev:undefined}
  // Most nodes only have one or two outgoing links. Reserve exactly
  // those slots instead of keeping a growable backing array per node.
  if(a.out.length===0)a.out=[e]
  else if(a.out.length===1)a.out=[a.out[0],e]
  else a.out.push(e)
  links.push(e)
  return e
 }
 const cell=(x,z)=>Math.floor(x/40)+Math.floor(z/40)*4096;
 function indexEdge(e,visit){
  const {a,b,len}=e,steps=Math.ceil(len/15)
  let prior
  for(let i=0;i<=steps;i++){
   const k=cell(lerp(a.x,b.x,i/steps),lerp(a.z,b.z,i/steps))
   if(k!==prior){visit(k,e.id);prior=k}
  }
 }
 const cellCounts=[]
 function countCell(k){
  let i=grid.get(k)
  if(i===undefined){i=cellCounts.length;grid.set(k,i);cellCounts.push(0)}
  cellCounts[i]++
 }
 for(const r of data.roads){
  if(r.bore)r.portals.forEach(({approach,end},i)=>{
   i=end??i
   const [x,z]=i?r.p.at(-1):r.p[0],[nx,nz]=i?r.p.at(-2):r.p[1]
   const length=Math.hypot(nx-x,nz-z)
   const portal={road:r,approach,x,z,dx:(nx-x)/length,dz:(nz-z)/length,half:r.w/2+1.2}
   if(!portals.has(approach))portals.set(approach,[])
   if(!exits.has(r.bore))exits.set(r.bore,[])
   portals.get(approach).push(portal)
   exits.get(r.bore).push(portal)
  })
  if(r.deadEnd)node(r.deadEnd).deadEnd=true
  let a=node(r.p[0]),prior,station=0
  for(let i=1;i<r.p.length;i++){
   const p=r.p[i]
   const b=node(p);if(a===b)continue;
   const e=edge(a,b,r);if(!r.one)e.rev=edge(b,a,r)
   if(r.transition){
    e.station=station;e.dir=1;station+=e.len
    if(e.rev){e.rev.station=station;e.rev.dir=-1}
   }
   if(!r.deck&&!r.tunnel)a.atGrade=b.atGrade=true
   if(r.deck){
    if(prior){
     prior.after=e;e.before=prior
     if(e.rev){e.rev.after=prior.rev;prior.rev.before=e.rev}
    }
    prior=e
    e.y0=r.y[i-1];e.slope=(r.y[i]-e.y0)/e.len
    if(e.rev){e.rev.y0=r.y[i];e.rev.slope=-e.slope}
   }
   indexEdge(e,countCell)
   a=b
  }
 }
 // Pack the spatial index into one buffer while retaining the original
 // link order within every cell for nearest-road tie breaks.
 const cellOffsets=new Uint32Array(cellCounts.length+1)
 for(let i=0;i<cellCounts.length;i++)cellOffsets[i+1]=cellOffsets[i]+cellCounts[i]
 const cellLinks=new Uint32Array(cellOffsets.at(-1))
 const cellCursor=cellOffsets.slice(0,-1)
 const putCell=(k,id)=>{cellLinks[cellCursor[grid.get(k)]++]=id}
 for(const e of links)if(e.rev||e.r.one)indexEdge(e,putCell)
 for(let p of data.signals||[]){const n=nodes.get(p.join(','));if(n)n.signal=true}
 function around(x,z,n=1){
  const k=cell(x,z),list=new Set
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){
   const c=grid.get(k+j*4096+i)
   if(c!==undefined)for(let p=cellOffsets[c];p<cellOffsets[c+1];p++)list.add(links[cellLinks[p]])
  }
  return [...list]
 }
 function nearest(x,z,angle,filter,list=around(x,z),surface=false){
  let best=Infinity,result
  for(let e of list){
   if(filter&&!filter(e))continue;
   if(angle!=null&&e.rev&&Math.cos(angle-e.ang)<0)e=e.rev;
   let t=clamp((x-e.a.x)*e.dx+(z-e.a.z)*e.dz,0,e.len),px=e.a.x+t*e.dx,pz=e.a.z+t*e.dz;
   const d=Math.hypot(px-x,pz-z)
   const score=d-(surface?e.r.w*.5:0)+(angle==null?0:1.5*(1-Math.cos(angle-e.ang)))
   if(score<best){best=score;result={e,t,x:px,z:pz,d}}
  }
  return result
 }
 // Keep a vehicle on its own tube where surface roads overlap it.
 function driveable(x,z,from){
  function atPortal(p){
   return Math.abs((x-p.x)*p.dz-(z-p.z)*p.dx)<p.half
  }
  function inward(p){
   return (x-p.x)*p.dx+(z-p.z)*p.dz
  }
  const edges=around(x,z)
  if(from.r.bore){
   const exit=(exits.get(from.r.bore)||[]).find(p=>p.road===from.r&&inward(p)<0&&atPortal(p))
   return exit?edges.filter(e=>e.r.id===exit.approach):edges.filter(e=>e.r.bore===from.r.bore)
  }
  const entry=portals.get(from.r.id)?.find(p=>inward(p)>=0&&inward(p)<25&&atPortal(p))
  if(entry){
   const tube=edges.filter(e=>e.r.bore===entry.road.bore)
   if(tube.length)return tube
  }
  return edges.filter(e=>{
   if(e.r.bore)return false
   if(!from.r.tunnel&&!e.r.tunnel)return true
   return e.dz*from.dz>0&&e.r.en==='Cross-Harbour Tunnel'&&from.r.en===e.r.en
  })
 }
 function options(e){
  if(e.options)return e.options
  let rule=rules.get(e.r.id)
  let out=e.b.out.filter(q=>(q.b!==e.a||e.b.deadEnd)&&!rule?.no.has(q.r.id))
  // At the end of a two-way road facing only incoming one-way lanes,
  // route back along the same street instead of sending cars against traffic.
  if(!out.length&&e.b.out.length===1&&e.b.out[0].b===e.a&&e.b.out[0].r===e.r&&!e.r.one&&!rule?.no.has(e.r.id))out=[e.b.out[0]]
  if(rule?.only.size&&out.some(q=>rule.only.has(q.r.id)))out=out.filter(q=>rule.only.has(q.r.id))
  return e.options=out
 }
 function route(start,dest){
  const job=routeSteps(start,dest)
  let step
  do{step=job.next()}while(!step.done)
  return step.value
 }
 function* routeSteps(start,dest,forwardOnly=false){
  let visits=0
  if(!start||!dest)return null
  let heap=[],dist=new Map,prev=new Map;
  function push(e,d,p){
   if(dist.has(e)&&dist.get(e)<=d)return
   dist.set(e,d);prev.set(e,p);
   let i=heap.length,v={e,d,f:d+Math.hypot(dest.x-e.b.x,dest.z-e.b.z)}
   while(i>0&&heap[(i-1)>>1].f>v.f){heap[i]=heap[(i-1)>>1];i=(i-1)>>1}heap[i]=v
  }
  let initial=start.e
  if(initial===dest.e&&dest.t<start.t){
   const {len,dx,dz,ang}=initial
   initial={...initial,len,dx,dz,ang}
  }
  push(initial,start.e.len-start.t,null);
  if(!forwardOnly&&!start.e.r.one){let q=start.e.b.out.find(q=>q.b===start.e.a);if(q)push(q,start.t,null)}
  while(heap.length){
   if(++visits%64===0)yield
   const {e,d}=heap[0],last=heap.pop()
   if(heap.length){let i=0;while(2*i+1<heap.length){
    let j=2*i+1;if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++
    if(heap[j].f>=last.f)break;heap[i]=heap[j];i=j
   }heap[i]=last}
   if(d>dist.get(e))continue
   if((e===dest.e||(!e.r.one&&e.b===dest.e.a&&e.a===dest.e.b))&&
    (prev.get(e)||(e===start.e?dest.t>=start.t:dest.t<=start.t))){
    let path=[];for(let q=e;q;q=prev.get(q))path.push(q)
    path.reverse();let points=[start,...path.slice(1).map(q=>q.a),dest]
    return {path,points,len:points.slice(1).reduce((s,p,i)=>s+Math.hypot(p.x-points[i].x,p.z-points[i].z),0)}
   }
   for(const q of options(e)){
    // Discourage shortcuts through slower residential streets and driveways.
    const cost=q.r.kind==="residential"||q.r.kind==="service"?1.6:1
    push(q,d+q.len*cost+Math.abs(wrap(e.ang-q.ang))*4,e)
   }
  }
  return null
 }
 function nominalLane(e,index=0){
  const n=e.r.lanes
  if(!e.r.one&&n>2)return e.r.w*(.5-(clamp(index,0,laneCount(e)-1)+.5)/n)
  return e.r.one?((n-1)/2-clamp(index,0,n-1))*e.r.w/n:n>1?e.r.w/Math.max(n,2)*.5:0
 }
 function lane(e,index=0,t=0,through=false){
  const offset=nominalLane(e,index),n=e.r.lanes
  // The lining follows the surveyed centreline and lane pitch. Applying
  // the outside taper again inside a fixed-width tube sends the outside
  // lane into the portal column, particularly on single-lane ramps.
  if(e.r.tunnel)return offset
  if(e.r.squeeze&&e.drop?.drop.edge.r===e.r){
   const s=e.r.squeeze.length-e.drop.distance+t
   if(s>=e.r.squeeze.length-e.r.squeeze.run)return -laneAxis(e.r,s,-offset)
  }
  if(!e.r.transition)return offset
  const s=e.station+t*e.dir,q=transitionAt(e.r,s)
  if(!q)return offset
  const lat=-e.dir*laneAxis(e.r,s,-e.dir*offset)
  // A dropping lane must merge before its usable width falls below a
  // car width. The neighbouring through lane keeps its own centre.
  if(!q.narrow&&q.side*e.dir*offset<0&&Math.abs(offset)>=e.r.w/2-e.r.w/n*.51){
   const d=q===e.r.transition.start?s:e.r.transition.length-s
   const partial=(offset+lat)*.5
   // On a street retain the option to take a turn lane. For a through
   // itinerary move into the continuing lane in advance of the split.
   if(!e.r.one||!e.r.deck&&!through||q.source==='fork'&&Math.abs(q.shift)<.5)return partial
   const u=clamp(1-d/Math.min(q.run,28),0,1)
   const adjacent=-e.dir*laneAxis(e.r,s,-e.dir*offset-q.side*e.r.w/n)
   return lerp(partial,adjacent,u*u*(3-2*u))
  }
  return lat
 }
 function pose(e,t,off=lane(e,0,t)){
  return {x:e.a.x+t*e.dx+e.dz*off,z:e.a.z+t*e.dz-e.dx*off,ang:e.ang}
 }
 const net={skipVerticalCurves:data.skipVerticalCurves,regionalFit:combined,original,nodes,links,around,driveable,nearest,options,route,routeSteps,pose,lane}
 if(!raw&&lanes)net.drops=planLaneDrops(net)
 fitRamps(net)
 registerNetwork(data,net)
 return net
}
