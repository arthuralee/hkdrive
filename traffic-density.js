import {posted} from './speed.js'
// Representative two-way daily counts, Hong Kong Transport Department,
// Annual Traffic Census 2025, Appendix C. These are corridor proxies.
const daily=new Map([
 ['Queensway',56640],                   // 1007
 ['Nathan Road',28110],                 // 3817
 ['Hennessy Road',27500],               // 1029
 ['Gloucester Road',104110],            // 1028
 ['Cross-Harbour Tunnel',94180],        // 1022
 ['Western Harbour Crossing',103950],   // 1026
 ['Aberdeen Tunnel',61330]              // 1004
])
// Local stock = hourly flow / journey speed × length. Estimate a busy
// hour at 6.6% of AADT (Central cordon weekday outbound 16650/251790).
export function vehiclesPerKm(r){
 const express=r.tunnel||/^(motorway|trunk)/.test(r.kind)
 // A fixed 49 km/h assumed journey speed overcrowds 100–110 km/h
 // routes. Retain the congested tunnel estimate for counted crossings.
 const speed=express?(daily.has(r.en)?49:Math.max(49,posted(r)*.72)):r.p[0][1]>2300?24.9:23.3
 const count=daily.get(r.en)
 const perLane=express?17400:({primary:11600,secondary:7450,tertiary:4100,residential:1750})[r.kind]||2200
 const volume=count?(r.one?count*.5:count):perLane*r.lanes
 return Math.min(volume*.066/speed,r.lanes*32)
}
export function trafficPlan(net,player){
 const choices=[]
 let total=0
 // Clip long segments to the streaming circle. Each physical segment
 // occurs once in around(), even on a two-way street.
 for(const e of net.around(player.x,player.z,5)){
  if(e.len<2||(!e.r.one&&e.r.w<5.7))continue
  const dx=player.x-e.a.x,dz=player.z-e.a.z
  const t=dx*e.dx+dz*e.dz
  const radius=Math.sqrt(Math.max(0,185**2-(dx*e.dz-dz*e.dx)**2))
  const start=Math.max(0,t-radius),end=Math.min(e.len,t+radius)
  if(end<=start)continue
  const weight=(end-start)*vehiclesPerKm(e.r)/1000
  total+=weight
  choices.push({e,start,end,total})
 }
 return {choices,total,capacity:Math.min(105,Math.round(total))}
}

// Use curb pickup and bus-stop coverage where available, and taper the
// urban taxi mix on residential roads and controlled-access corridors.
export function trafficKind(road,pickup,busService,sample){
 const bus=busService ? .18:road.w>7&&road.kind==='primary' ? .1:0
 const taxi=pickup ? .42:road.tunnel||/^(motorway|trunk)/.test(road.kind) ? .19:
  road.kind==='residential' ? .13:road.kind==='service' ? .08:.27
 return sample<bus?'bus':sample<bus+taxi?'taxi':'car'
}
