import {places,locate} from './places.js'
import {tunnelStarts} from './tunnel-starts.js'
import {clamp} from './net.js'

export const crossings=['Western Harbour Crossing','Cross-Harbour Tunnel','Eastern Harbour Crossing']
export const journeys=[
 ['Ho Man Tin','Cyberport',0],['Cyberport','Prince Edward',0],
 ['Mong Kok','The Peak',0],['The Peak','Tai Kok Tsui',0],
 ['Tai Kok Tsui','Aberdeen',0],['Pok Fu Lam','Ho Man Tin',0],
 ['Yau Ma Tei','Pok Fu Lam',0],['Kennedy Town','Mong Kok',0],
 ['Prince Edward','Ap Lei Chau',1],['Repulse Bay','Mong Kok',1],
 ['Tsim Sha Tsui','Tai Tam',1],['Stanley','Tai Kok Tsui',1],
 ['Yau Ma Tei','Wong Chuk Hang',1],['Chung Hom Kok','Ho Man Tin',1],
 ['Lam Tin','Stanley',2],['Chai Wan','Kai Tak',2],
 ['Lam Tin','The Peak',2],['Tai Tam','Kai Tak',2],
 ['Lam Tin','Repulse Bay',2],['Moreton Terrace','Kai Tak',2]
]
const endpoints={'Lam Tin':'tunnel-157811796','Kai Tak':'tunnel-504427563'}
export function itinerary(net,index){
 const [from,to,k]=journeys[index]
 const find=name=>endpoints[name]?tunnelStarts(net).find(s=>s.key===endpoints[name]):locate(net,places.find(p=>p[0]===name))
 let start=find(from),end=find(to)
 const route=net.route(start,end)
 if(!route)throw Error('Unroutable journey '+(index+1))
 const spans=[]
 let distance=0
 for(const [i,e] of route.path.entries()){
  const a=route.points[i],b=route.points[i+1]
  const length=Math.hypot(a.x-b.x,a.z-b.z)
  const t=clamp((a.x-e.a.x)*e.dx+(a.z-e.a.z)*e.dz,0,e.len)
  if(length>.001)spans.push({e,t,length,d:distance})
  distance+=length
 }
 // A signed route can also pass through a separate, shorter underpass
 // with the same name. Use the longest continuous covered run.
 const runs=[]
 let run
 for(const s of spans){
  if(!s.e.r.tunnel||s.e.r.en!==crossings[k]){run=null;continue}
  if(!run){run={spans:[],length:0};runs.push(run)}
  run.spans.push(s);run.length+=s.length
 }
 const tube=runs.sort((a,b)=>b.length-a.length)[0]?.spans??[]
 const entry=tube[0]?.d,exit=tube.at(-1)?.d+tube.at(-1)?.length
 if(!tube.length||exit-entry<1200)throw Error('Wrong crossing '+from+' to '+to)
 function sample(d){
  d=clamp(d,0,distance)
  let l=0,h=spans.length
  while(l+1<h){const m=(l+h)>>1;if(spans[m].d>d)h=m;else l=m}
  const span=spans[l],e=span.e,t=clamp(span.t+d-span.d,0,e.len)
  const offset=net.lane(e,Math.floor((e.r.lanes-1)/2))
  return {e,t,d,...net.pose(e,t,offset)}
 }
 // Orient a two-way start in the direction chosen by the router.
 start={...start,e:spans[0].e,t:spans[0].t}
 return {from,to,start,end,distance,route,spans,entry,exit,sample,crossing:crossings[k]}
}
