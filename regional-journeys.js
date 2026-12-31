import {clamp} from './net.js'
import {tunnelStarts} from './tunnel-starts.js'
import {places,locate} from './places.js'
import {regionStarts} from './regional-places.js'

export const regionalJourneys=[
 ['Sham Shui Po','Wong Tai Sin'],
 ['Mei Foo','Kwun Tong'],
 ['Kowloon Tong','Sha Tin'],
 ['Tai Wai','Kowloon City'],
 ['Diamond Hill','Ma On Shan'],
 ['Kowloon Bay','Tseung Kwan O'],
 ['LOHAS Park','Lam Tin'],
 ['Yau Tong','Clear Water Bay'],
 ['Clear Water Bay','Sai Kung'],
 ['Sai Kung','Pak Tam Chung'],
 ['Tai Wai','Tai Mei Tuk'],
 ['Ma On Shan','Tai Po'],
 ['Tai Po','Sha Tau Kok'],
 ['Sheung Shui','Lok Ma Chau'],
 ['Fanling','Yuen Long'],
 ['Lam Tsuen','Kam Tin'],
 ['Tin Shui Wai','Tuen Mun'],
 ['Tuen Mun','Pak Nai'],
 ['Lau Fau Shan','Tsuen Wan'],
 ['Tsuen Wan','Sha Tin'],
 ['Kwai Chung','Tsing Yi'],
 ['Tsing Yi',"Penny's Bay"],
 ['West Kowloon','Hong Kong International Airport'],
 ['Hong Kong International Airport','Tuen Mun'],
 ['Tung Chung','Ngong Ping'],
 ['Ngong Ping','Tai O'],
 ['Mui Wo','Tung Chung'],
 ['Cheung Sha Wan','Lei Yue Mun'],
 ['To Kwa Wan','Tai Po'],
 ['Hung Shui Kiu','Fo Tan'],
 ['Ma Wan','Tsuen Wan'],
 ['Cheung Sha Wan','Fo Tan'],
 ['Ho Man Tin','LOHAS Park'],
 ['Tseung Kwan O','Jordan'],
 ['North Point','Tseung Kwan O'],
 ['Tsing Yi','Kam Tin'],
 ['Cheung Tsing Tunnel','Yuen Long']
]

export function regionalItinerary(net,index){
 const trip=namedItinerary(net,...regionalJourneys[index])
 if(!trip)throw Error("Unroutable regional journey "+regionalJourneys[index].join(" → "))
 return trip
}

export function namedItinerary(net,from,to){
 const find=name=>name==='Cheung Tsing Tunnel'
  ?tunnelStarts(net).find(s=>s.key==='tunnel-23358342')
  :locate(net,regionStarts.find(p=>p[0]===name)??places.find(p=>p[0]===name))
 const start=find(from),end=find(to)
 if(!start||!end)return null
 const route=net.route(start,end)
 if(!route)return null
 let distance=0
 const spans=[]
 for(const [i,e] of route.path.entries()){
  const a=route.points[i],b=route.points[i+1]
  const length=Math.hypot(a.x-b.x,a.z-b.z)
  const t=clamp((a.x-e.a.x)*e.dx+(a.z-e.a.z)*e.dz,0,e.len)
  if(length>.001)spans.push({e,t,length,d:distance})
  distance+=length
 }
 if(!spans.length)throw Error('Empty regional journey '+from+' → '+to)
 function sample(d){
  d=clamp(d,0,distance)
  let left=0,right=spans.length
  while(left+1<right){
   const middle=(left+right)>>1
   if(spans[middle].d>d)right=middle
   else left=middle
  }
  const span=spans[left],e=span.e,t=clamp(span.t+d-span.d,0,e.len)
  const offset=net.lane(e,Math.floor((e.r.lanes-1)/2),t,true)
  return {e,t,d,...net.pose(e,t,offset)}
 }
 return {from,to,start:{...start,e:spans[0].e,t:spans[0].t},end,distance,route,spans,sample}
}
