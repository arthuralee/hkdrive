import {places,locate} from './places.js'
import {floorFor} from './decks.js'
export function cottonRoute(net,main=false) {
 let [start,end]=['Admiralty','The Peak'].map(name=>locate(net,places.find(p=>p[0]===name)))
 if(main){
  const e=net.links.find(e=>e.r.id===85201064)
  start={x:e.a.x,z:e.a.z,e,t:0}
 }
 const route=net.route(start,end)
 const spans=[]
 let length=0
 for(const [i,e] of route.path.entries()){
  const a=route.points[i],b=route.points[i+1],l=Math.hypot(b.x-a.x,b.z-a.z)
  const t=(a.x-e.a.x)*e.dx+(a.z-e.a.z)*e.dz
  if(l>.001)spans.push({e,d:length,length:l,t})
  length+=l
 }
 const sample=d=>{
  const s=spans.find(s=>s.d+s.length>d)??spans.at(-1)
  const {e}=s,t=s.t+Math.max(0,Math.min(s.length,d-s.d))
  const p=net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2),t,true))
  return {...p,e,t,d,y:floorFor(e)(p.x,p.z)}
 }
 return {sample,spans,length,start,route}
}


// Signed stations are metres from the foot of the uphill carriageway.
// Negative IDs request the elevated inspection camera at that distance.
export const cottonViews=[0,20,42,-48,64,85,116,148,-157,170,193,220,240,265,290,-298,312,-574,580,592,602,672,-701,708,720,759,859,888,1088,1260,1298]
export const adjacentWays=new Set([
 148784057,42255288,42255312,31821589,84832500,31821616,42257929,
 42258229,42258238,131023315,42258231,84809517,42258213,699907679,
 94271372,156335562,951194438,42255303,284648294,42255308,84832499,
 246660552,1559012525,156335575
])
