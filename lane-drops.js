import {express,laneLayout,roadTags} from './road-markings.js'

const dir=e=>e.r.one||e.rev?1:-1
export function laneCount(e){
 if(e.r.one)return e.r.lanes
 if(e.r.lanes<3)return 1
 const {lanes,forward}=laneLayout(e.r)
 return Math.max(1,e.rev?forward:lanes-forward)
}
const angle=(a,b)=>Math.atan2(a.dx*b.dz-a.dz*b.dx,a.dx*b.dx+a.dz*b.dz)
const lengthOf=r=>r.transition?.length??r.p.slice(1).reduce((s,[x,z],i)=>
 s+Math.hypot(x-r.p[i][0],z-r.p[i][1]),0)

// Partition the approach into left exits, through lanes and right exits.
// Use the same signed side as the stripe renderer at fitted N -> N-1 joins.
// Else use lane tags and the order of the actual legal outgoing arms.
function layout(edge,net){
 const r=edge.r,n=laneCount(edge),forward=dir(edge)>0
 const join=forward?r.transition?.end:r.transition?.start
 const exits=net.options(edge).filter(e=>e.r!==r&&Math.abs(angle(edge,e))<2.69)
 const straight=exits.filter(e=>Math.cos(e.ang-edge.ang)>.7)
 const score=e=>Math.abs(angle(edge,e))+(r.en&&r.en===e.r.en?0:.16)
 const next=straight.find(e=>e.r.id===join?.other)??straight.sort((a,b)=>score(a)-score(b))[0]
 if(!next)return
 const m=laneCount(next),loss=n-m
 if(loss<1||straight.some(e=>e!==next&&laneCount(e)>=n))return
 const tags=roadTags(r),turns=(tags[r.one?'turn:lanes':forward?'turn:lanes:forward':'turn:lanes:backward']||'').split('|')
 const exact=exits.reduce((s,e)=>s+laneCount(e),0)===n
 const fixed=join?.other===next.r.id&&loss===1
 const routes=Array(n),side= fixed?join.side*dir(edge):0
 let l=0,h=n
 for(const sign of [-1,1]){
  if(side&&side!==sign)continue
  const arms=exits.filter(e=>e!==next&&angle(next,e)*sign>.003)
    .sort((a,b)=>sign*(angle(next,b)-angle(next,a)))
  for(const arm of arms){
   let slots=0
   const count=laneCount(arm)
   while(slots<count&&h-l>m){
    const turn=turns.length===n?turns[sign<0?l:h-1]:''
    const dedicated=turn.includes(sign<0?'left':'right')&&!turn.includes('through')
    if(!exact&&!dedicated&&!(join?.source==='fork'&&fixed))break
    routes[sign<0?l++:--h]={next:arm,lane:sign<0?slots:count-1-slots}
    slots++
   }
  }
 }
 const spare=h-l-m
 // Two lanes disappearing together generally close from both shoulders.
 // A single unmarked loss follows the bend, defaulting to the HK kerb side.
 const left=l+(side>0?0:side<0?spare:Math.floor(spare/2)+(spare%2&&angle(edge,next)>=-.045?1:0))
 const closing=[]
 for(let i=l;i<h;i++){
  const target=Math.max(left,Math.min(left+m-1,i))
  routes[i]={next,lane:target-left,target}
  if(i!==target)closing.push(i)
 }
 return {edge,next,n,m,routes,closing,left,reach:express(r)?105:r.deck?75:60,run:0}
}

export function planLaneDrops(net){
 const back=new Map(),ends=[],drops=[]
 for(const e of net.links){
  if(laneCount(e)<2)continue
  const r=e.r
  const prior=back.get(e.b)
  if(!prior)back.set(e.b,e)
  else if(Array.isArray(prior))prior.push(e)
  else back.set(e.b,[prior,e])
  const last=r.p.at(dir(e)>0?-1:0)
  if(e.b.x===last[0]&&e.b.z===last[1]){
   delete r.mergePaint
   delete r.squeeze
   ends.push(e)
  }
 }
 function upstream(e){
  const entries=back.get(e.a)
  if(!Array.isArray(entries))return entries?.a===e.b?null:entries
  // The return direction of an undivided road also arrives at this node.
  const incoming=entries.filter(p=>p.a!==e.b)
  return incoming.length===1?incoming[0]:incoming.find(p=>p.r===e.r)
 }
 for(const edge of ends){
  const drop=layout(edge,net)
  if(!drop)continue
  drops.push(drop)
  const {reach,n,m,left,closing,next}=drop
  if(!closing.length){edge.drop={drop,distance:edge.len};continue}
  // Continue the approach through short shape segments and way splits.
  // Do not reserve lanes upstream of an independent route decision.
  let e=edge,d=0
  while(e&&d<reach&&!e.drop){
   e.drop={drop,distance:d+e.len}
   d+=e.len
   const prev=upstream(e)
   if(!prev||prev.r!==e.r&&(laneCount(prev)!==n||e.a.signal||net.options(prev).length!==1||
       net.options(prev)[0]!==e||Math.cos(prev.ang-e.ang)<.91))break
   e=prev
  }
  drop.run=Math.min(reach*.55,d)
  const r=edge.r
  if(r.one&&next.r.one&&!r.transition?.end&&closing.length===n-m&&r.w>next.r.w){
   const length=lengthOf(r),run=Math.min(drop.run,length)
   if(run>3)r.squeeze={length,run,left,m,pitch:next.r.w/m}
  }
  let remaining=Math.min(d,reach),toEnd=0
  for(let p=edge;p?.drop?.drop===drop&&remaining>.001;){
   const road=p.r,sign=dir(p)
   let length=0
   while(p?.r===road&&p.drop?.drop===drop){
    length+=p.len
    const prev=upstream(p)
    p=prev?.drop?.distance>p.drop.distance?prev:null
   }
   const total=lengthOf(road),end=total+toEnd
   const arrows=[]
   for(const at of [Math.min(drop.run*.72,d*.5),reach*.76]){
    const center=end-at
    if(at<remaining+toEnd-2.5&&center>2.5&&center<total-2.5&&
       (!arrows.length||arrows[0]-center>10))arrows.push(center)
   }
   const pitch=road.w/road.lanes
   for(const i of closing){
    if(pitch<2.15||roadTags(road).lane_markings==='no')continue
    const side=i<left?-1:1
    ;(road.mergePaint??=[]).push({side,sign,total,offset:pitch*(i+.5)-road.w/2,arrows})
   }
   remaining-=length;toEnd+=length
  }
 }
 return drops
}

// Station at which the inward guide reaches this divider. In this frame
// both the guide and the divider pass through the same fitted lane axis.
export function dividerEnd(r, offset) {
 const shape=r.squeeze
 if(!shape||!offset)return Infinity
 const {length,run,left,m}=shape
 const loss=offset<0?left:r.lanes-left-m
 if(loss<=0)return Infinity
 const travel=(r.w*.5-.31-Math.abs(offset)-.16)/(loss*r.w/r.lanes)
 if(travel>=1)return Infinity
 const start=length-run*.66
 let lo=0,hi=1
 for(let i=0;i<12;i++){
  const t=(lo+hi)*.5
  if(t*t*(3-2*t)<travel)lo=t
  else hi=t
 }
 return start+(length-start)*lo
}

// Compare nominal lane axes before the taper moves them into their fitted
// positions. Leave room for the full head and shaft of both arrows.
export function mergeArrowNear(road, station, axis, pitch, clearance = 6) {
 return Number.isFinite(station) && road.mergePaint?.some(({sign,total,offset,arrows}) =>
  Math.abs(sign*offset-axis)<pitch*.5 &&
  arrows.some(center=>Math.abs((sign>0?center:total-center)-station)<clearance))
}

// Clip the diagonal merge arrows to each rendered span so they follow grade.
export function mergePaint(r,lo,hi,strip,arrowAllowed){
 if(!r.mergePaint)return
 // Where several lanes end, carry a solid edge inward from each
 // closing shoulder, behind the merge arrows. Offsets are in the same
 // pre-taper frame as the lane dividers, including across a deck span.
 if(r.squeeze){
  const {length,run,left,m}=r.squeeze
  const start=length-run*.66
  for(const side of [-1,1]){
   const loss=side<0?left:r.lanes-left-m
   if(loss<=0)continue
   const edge=s=>{
    const u=(s-start)/(length-start)
    return side*(r.w*.5-.31-loss*r.w/r.lanes*u*u*(3-2*u))
   }
   for(let a=Math.max(start,lo);a<Math.min(hi,length)-.001;){
    const b=Math.min(a+1.25,hi,length),l=edge(a),h=edge(b)
    strip(a,b,l-.075,l+.075,h-.075,h+.075,true)
    a=b
   }
  }
 }
 for(const {side,sign,total,offset,arrows} of r.mergePaint){
  for(const s of arrows){
   const station=sign>0?s:total-s
   if(station+2.4<=lo||station-2.4>=hi)continue
   if(arrowAllowed && !arrowAllowed(station,sign*offset))continue
   function band(a,b,h,k){
    const l=Math.max(lo,station+(sign>0?a:-b)),u=Math.min(hi,station+(sign>0?b:-a))
    if(u<=l)return
    const center=t=>sign*offset-side*.31*(t-station)
    const width=t=>h+(k-h)*(sign*(t-station)-a)/(b-a)
    strip(l,u,center(l)-width(l),center(l)+width(l),center(u)-width(u),center(u)+width(u))
   }
   band(-2.4,1,.145,.145)
   band(1,2.4,.57,.015)
  }
 }
}
