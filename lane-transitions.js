import {fittedJoins} from './fitted-joins.js'
import {laneLayout,roadTags,express} from './road-markings.js'

// Signed distances are positive to the right in the way's native direction.
// Only pair mutual continuations. At a fork a slip road must not realign all
// the lanes on a motorway which carries straight through with unchanged width.
// Surveyed forks where a steep change of grade otherwise begins inside
// the shared carriageway. Keep the first few metres at a common elevation.
const shortMouths=new Set([1207943282,282868463,813593899,842724516,864155276,962408432,
 1128468449,1265781514,1343460362,1489776283,1490222659])
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const dot=(a,b)=>a.dx*b.dx+a.dz*b.dz
const cross=(a,b)=>a.dx*b.dz-a.dz*b.dx
const direction=a=>a.start?1:-1
const sameFlow=(a,b)=>!a.r.one||!b.r.one||a.start!==b.start
function continuation(a,list){
 let best,score=-Infinity
 for(const b of list){
  if(a.r===b.r||!sameFlow(a,b)||dot(a,b)>-.7)continue
  const rank=-dot(a,b)+(a.r.en&&a.r.en===b.r.en?.13:0)+(a.r.kind===b.r.kind?.05:0)
   +(a.r.one===b.r.one?.12:0)-Math.abs(a.lanes-b.lanes)*.03
  if(rank>score){score=rank;best=b}
 }
 return best
}
function changeSide(a,b,list){
 const flip=a.start===b.start?-1:1
 if(!a.r.one&&!b.r.one){
  // Adding a forward lane moves the outside edge on the left in HK.
  const forward=flip===1?a.forward:a.lanes-a.forward
  return [(b.forward>forward?-1:1)*flip,'direction']
 }
 // A ramp flowing in the same direction as the narrow arm identifies
 // the diverging side. Use its angle relative to that arm, not north.
 const fork=list.filter(c=>c!==a&&c!==b&&c.start===a.start&&dot(a,c)>.35&&c.r.one&&a.r.one)
   .sort((p,q)=>dot(a,q)-dot(a,p))[0]
 if(fork&&Math.abs(cross(a,fork))>.003)return [Math.sign(cross(a,fork))*direction(a),'fork',fork]
 const turns=(roadTags(b.r)['turn:lanes']||'').split('|')
 if(turns.length===b.lanes){
  const l=/left/.test(turns[0])&&!/through/.test(turns[0])
  const r=/right/.test(turns.at(-1))&&!/through/.test(turns.at(-1))
  if(l!==r)return [(l?-1:1)*flip,'turn']
 }
 if(!b.r.one)return [1,'opposing']
 const arm=list.find(c=>c!==a&&c!==b&&Math.abs(cross(a,c))>.38)
 if(arm)return [Math.sign(cross(a,arm))*direction(a),'junction']
 // If the mapped centreline already steps sideways, use that side:
 // the through lanes then compensate for the deflection instead of doubling it.
 const bend=cross(a,b)*direction(a)
 if(Math.abs(bend)>.045)return [Math.sign(bend),'alignment']
 return [-flip,'default']
}
function install(a,entry){
 const r=a.r
 if(!r.transition){
  let length=0
  for(let i=1;i<r.p.length;i++)length+=Math.hypot(r.p[i][0]-r.p[i-1][0],r.p[i][1]-r.p[i-1][1])
  r.transition={length}
 }
 r.transition[a.start?'start':'end']=entry
}
export function planTransitions(data){
 if(data.laneStats)return
 const ends=new Map(),stats=data.laneStats={pairs:0,matched:0,unchangedWidth:0,alternatives:0}
 for(const r of data.roads){
  const {lanes,forward}=laneLayout(r)
  for(const start of [true,false]){
   const [x,z]=r.p.at(start?0:-1),[X,Z]=r.p.at(start?1:-2),d=Math.hypot(X-x,Z-z)
   if(!d)continue
   const key=x+','+z
   if(!ends.has(key))ends.set(key,[])
   ends.get(key).push({r,start,dx:(X-x)/d,dz:(Z-z)/d,lanes,forward})
  }
 }
 for(const list of ends.values()){
  if(list.length<2)continue
  for(const a of list)a.next=continuation(a,list)
  for(const a of list)for(const b of list){
   if(a.lanes+1!==b.lanes||!sameFlow(a,b)||dot(a,b)>-.7||a.r===b.r)continue
   stats.pairs++
   if(a.next!==b||b.next!==a){stats.alternatives++;continue}
   const growth=(b.r.w-a.r.w)/2
   if(growth<.4||growth>2.5){stats.unchangedWidth++;continue}
   stats.matched++
   const [side,source,fork]=changeSide(a,b,list)
   const pitch=b.r.w/b.lanes,flip=a.start===b.start?-1:1
   const reach=express(b.r)?54:a.r.deck||b.r.deck?40:30
   const common={source,reach,side,pitch,lanes:a.lanes,growth,arms:list.length}
   // A common cut keeps the lines coincident even on a curved join.
   const k=direction(a)/(1-dot(a,b)),nx=(b.dz-a.dz)*k,nz=(a.dx-b.dx)*k
   const narrow={...common,nx,nz,other:b.r.id,narrow:true}
   const wide={...common,nx:nx*flip,nz:nz*flip,side:side*flip,other:a.r.id,narrow:false}
   install(a,narrow);install(b,wide)
   if(fork&&a.r.deck&&fork.r.deck){
    narrow.branch=fork.r.id
    // Keep the inner edge of the fork paved a little longer. The outer
    // parapets still follow the slab. An opening requires adjoining floor.
    for(const [arm,s] of [[a,side],[fork,-side]]){
     const branch=arm.r
     ;(branch.throats??=[]).push({start:arm.start,side:s,reach:14,level:shortMouths.has(a.r.id),main:arm===a})
    }
   }
  }
 }
 for(const r of data.roads){
  const t=r.transition
  if(!t)continue
  for(const [entry,other] of [[t.start,t.end],[t.end,t.start]]){
   if(entry)entry.run=Math.min(entry.reach,t.length*(other?.5:1))
  }
 }
 // Split the lateral shift over both sides of very short connectors.
 // The new outside stripe still meets exactly the same divider at the seam.
 for(const list of ends.values())for(const a of list){
  const b=a.next,n=a.r.transition?.[a.start?'start':'end']
  if(!n?.narrow)continue
  const w=b.r.transition[b.start?'start':'end']
  // Constrained forks cannot move their outer rail into the slip. Carry
  // the lateral shift on the side with the available shoulder instead.
  const fixed=fittedJoins.has(a.r.id)
  const usableShoulder=(a.lanes>=3||a.r.id===813593899)&&n.source==='fork'
  const span=n.run+Math.min(w.run,Math.max(0,n.reach-n.run))
  const share=fixed?Number(usableShoulder):n.run/Math.max(.001,span)
  n.shift=-n.side*n.pitch*.5*share
  w.shift=w.side*w.pitch*.5*(1-share)
  // At Cotton Tree the surface lanes run alongside the left edge of
  // the merge. Carry a little more of the shift into the wider deck so
  // the double-decker clears the parapet on both levels.
  if(a.r.id===85243299&&b.r.id===88822725){n.shift+=.36;w.shift+=.36}
  n.scale=n.pitch*n.lanes/a.r.w-1
  w.scale=0
 }
 // A short auxiliary lane can span multiple OSM ways. A positive fork
 // identification outweighs an inferred bend at its other end. Interpolate
 // across the pocket once so the through lanes don't reset at each split.
 for(const r of data.roads){
  const entry=r.transition?.start
  if(!r.deck||!r.one||entry?.source!=='alignment'||entry.narrow||entry.arms!==2)continue
  const arms=ends.get(r.p[0].join(','))
  const before=arms.find(a=>a.r.id===entry.other&&!a.start)?.r.transition?.end
  if(!before||before.other!==r.id||fittedJoins.has(entry.other))continue
  const cut=ends.get(r.p.at(-1).join(','))
  if(!cut||cut.length!==2||r.transition.end)continue
  const next=cut.find(a=>a.r!==r&&a.start)?.r
  const exit=next?.transition?.end
  if(!next?.deck||!next.one||next.transition?.start||next.lanes!==r.lanes||
     Math.abs(next.w-r.w)>.05||exit?.source!=='fork'||exit.narrow)continue
  const length=r.transition.length+next.transition.length
  if(length>24||Math.abs(exit.shift)>1.1||Math.abs(entry.shift)>1.1)continue
  if(entry.side!==exit.side){
   entry.side=before.side=exit.side
   entry.shift*=-1
   before.shift*=-1
  }
  const pocket={a:entry.shift,b:exit.shift,length}
  r.transition.pocket={...pocket,from:0}
  next.transition.pocket={...pocket,from:r.transition.length}
 }
}
export function transitionAt(r,s){
 const t=r.transition
 if(!t)return
 if(t.start&&s<=t.start.run)return t.start
 if(t.end&&s>=t.length-t.end.run)return t.end
}
export const distanceToJoin=(r,s,q)=>r.transition.start===q?s:r.transition.length-s
export function laneAxis(r,s,offset){
 const pocket=r.transition?.pocket
 if(pocket)return offset+pocket.a+(pocket.b-pocket.a)*smooth((pocket.from+s)/pocket.length)
 const q=transitionAt(r,s)
 const blend=q?smooth(1-distanceToJoin(r,s,q)/q.run):0
 const axis=q?offset+blend*(q.shift+q.scale*offset):offset
 const shape=r.squeeze
 if(shape&&s>shape.length-shape.run){
  const lane=(offset/r.w+.5)*r.lanes-shape.left
  const target=(lane-shape.m*.5)*shape.pitch
  const u=smooth(1-(shape.length-s)/shape.run)
  return axis+(target-axis)*u
 }
 return axis
}
export function widening(r,s,side){
 const q=transitionAt(r,s)
 if(!q?.narrow)return 0
 // The continuing edge starts easing earlier. Delay the opposite edge so
 // that the additional strip of pavement opens on one side only.
 const run=q.run*(side===q.side?.68:1)
 return q.growth*smooth(1-distanceToJoin(r,s,q)/run)
}
export function extraDividers(r){
 const t=r.transition,out=[]
 if(!t)return out
 for(const q of [t.start,t.end]){
  if(!q?.narrow||fittedJoins.has(r.id)&&!q.shift)continue
  const start=q===t.start,offset=q.side*r.w/2
  let lo=0,hi=q.run
  for(let i=0;i<12;i++){
   const d=(lo+hi)*.5,s=start?d:t.length-d
   if(r.w/2+widening(r,s,q.side)-q.side*laneAxis(r,s,offset)>.97)lo=d
   else hi=d
  }
  if(lo>.35)out.push({offset,from:start?0:t.length-lo,to:start?lo:t.length,style:q.source==='opposing'?'long':'dash'})
 }
 return out
}
export function nextLane(e,next,index){
 const q=transitionAt(e.r,e.station+e.dir*e.len)
 if(!q||distanceToJoin(e.r,e.station+e.dir*e.len,q)>.01||q.other!==next.r.id||q.side*e.dir!==-1||!next.r.one||!e.r.one)return index
 return Math.max(0,Math.min(next.r.lanes-1,index+(q.narrow?1:-1)))
}

// Extra sections control the curved slab outline. Fit their heights from the
// two surveyed stations after the elevation and clearance corrections run.
export function taperSections(r){
 if(fittedJoins.has(r.id)&&!r.throats?.some(f=>f.level)||!r.deck||!r.transition&&!r.throats||r.id===249578516||r.taperControls)return
 const length=r.transition?.length??r.p.slice(1).reduce((s,[x,z],i)=>s+Math.hypot(x-r.p[i][0],z-r.p[i][1]),0)
 const p=[r.p[0]],y=[r.y[0]],controls=r.taperControls=[]
 let s=0
 for(let i=1;i<r.p.length;i++){
  const a=r.p[i-1],b=r.p[i],dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz)
  const start=r.transition?.start,end=r.transition?.end
  const head=Math.max(start?.narrow?start.run:0,r.throats?.some(q=>q.start)?14:0)
  const tail=Math.max(end?.narrow?end.run:0,r.throats?.some(q=>!q.start)?14:0)
  const steps=Math.ceil(d/(r.throats?.some(f=>f.level)?1.4:3))
  for(let j=1;j<steps;j++){
   const t=j/steps,at=s+d*t
   if(at>head+3&&at<length-tail-3)continue
   if((i===1&&at<r.w*.27||i===r.p.length-1&&length-at<r.w*.27)&&!r.throats?.some(f=>f.level))continue
   const point=[a[0]+dx*t,a[1]+dz*t]
   p.push(point);y.push(r.y[i-1]+t*(r.y[i]-r.y[i-1]))
   controls.push({a,b,point,t})
  }
  s+=d;p.push(b);y.push(r.y[i])
 }
 r.p=p;r.y=y
}
