// km/h in the source data, m/s in the simulation. Keep the sparse lookup
// outside the graph so mobile does not need another field on every edge.
import groups from './speed-zones.json' with {type:'json'}
const zones=new Map()
for(const [kmh,ids] of Object.entries(groups))for(const id of ids)zones.set(id,Number(kmh))
export const posted=r=>zones.get(r.id)??50

// These are comfortable clear-road targets, distinct from posted limits.
// Narrow local streets and short links rarely support the legal maximum.
export function freeSpeed(r,kind='car'){
 let cap=posted(r)
 if(kind==='bus')cap=Math.min(cap,70)
 switch(r.kind){
  case 'living_street':cap=Math.min(cap,15);break
  case 'service':cap=Math.min(cap,22);break
  case 'residential':cap=Math.min(cap,30);break
  case 'unclassified':cap=Math.min(cap,36);break
  case 'tertiary':cap=Math.min(cap,43);break
  default:if(r.kind?.endsWith('_link')&&cap<=50)cap=Math.min(cap,44)
 }
 return cap/3.6
}

export function cruiseSpeed(r,kind,style){
 const top=freeSpeed(r,kind)
 const lower=kind==='bus'?.84:top>15?.87:kind==='taxi'?.82:.73
 return top*(lower+(1-lower)*style)
}

// Look far enough ahead to slow comfortably before the next zone, even
// when the mapped centreline has many short edges. At forks use the
// selected exit, then only follow unambiguous continuations.
export function approachSpeed(net,q){
 const decel=q.kind==='bus'?2.2:3.1
 const horizon=12+Math.max(q.v,q.cruise)**2/(2*decel)
 let e=q.e,d=e.len-q.t,limit=q.cruise
 for(let i=0;i<48&&d<horizon;i++){
  let next
  if(i===0&&q.plan?.source===e)next=q.plan.next
  else{
   const exits=net.options(e)
   if(exits.length!==1)break
   next=exits[0]
  }
  if(!next)break
  const turn=Math.abs(Math.atan2(e.dx*next.dz-e.dz*next.dx,e.dx*next.dx+e.dz*next.dz))
  let target=next.r===e.r?Infinity:cruiseSpeed(next.r,q.kind,q.style)
  if(turn>.055){
   const radius=(e.len+next.len)*.5/turn
   const curve=turn>.36?(q.kind==='bus'?4.4:4.9):Math.sqrt(Math.max(18,(q.kind==='bus'?1.95:2.65)*radius))
   target=Math.min(target,curve)
  }
  if(target<limit)limit=Math.min(limit,Math.sqrt(target**2+2*decel*Math.max(0,d-5)))
  e=next;d+=e.len
 }
 return limit
}
