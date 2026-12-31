import {allPlaces,placeRegion} from './places.js'
import {namedItinerary} from './regional-journeys.js'

// Seeded shuffle without replacement. Include at least one cross-harbour
// journey when available and avoid repeating either endpoint.
export function randomTrips(net,{seed,count,minKm}){
 if(!Number.isInteger(seed)||!Number.isInteger(count)||count<1||!(minKm>0))throw Error('Invalid seed, count or minimum distance')
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const pool=[]
 for(const a of allPlaces)for(const b of allPlaces){
  if(a[0]===b[0]||Math.hypot(a[3]-b[3],a[4]-b[4])<minKm*1000)continue
  pool.push({a,b,cross:(placeRegion(a)===0)!==(placeRegion(b)===0),rank:random()})
 }
 pool.sort((a,b)=>a.rank-b.rank)
 const trips=[],used=new Set()
 // Prefer a harbour trip, then a land trip. Fall back to any reachable pair.
 function pick(filter){
  for(const pair of pool){
   if(!filter(pair))continue
   const {a,b}=pair
   if(used.has(a[0])||used.has(b[0]))continue
   const trip=namedItinerary(net,a[0],b[0])
   if(!trip||trip.distance<minKm*1000||Math.hypot(trip.start.x-trip.end.x,trip.start.z-trip.end.z)<minKm*1000)continue
   used.add(a[0]);used.add(b[0]);trips.push(trip)
   return true
  }
 }
 pick(p=>p.cross)
 if(trips.length<count)pick(p=>!p.cross)
 while(trips.length<count){
  if(!pick(()=>true))throw Error('Insufficient routable pairs for these constraints')
 }
 return trips
}
