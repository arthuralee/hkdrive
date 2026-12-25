import kowloon from './photos-kowloon.js'
import island from './photos-island.js'
import south from './photos-south.js'

export const profiles=[...kowloon,...island,...south].map((p,index)=>({
 ...p,index,
 has:name=>p.features.includes(name),
 wallColor:parseInt(p.wall.slice(1),16),
 glassColor:parseInt(p.glass.slice(1),16),
 accentColor:parseInt(p.accent.slice(1),16)
}))
const lookup=new Map(profiles.map(p=>[p.road,p]))
export const profileFor=name=>lookup.get(name)

// Snap each reference to a legal lane on the named road. Opposite carriageways
// can be metres apart and the photographer may have been on the pavement.
export function photoStops(net){
 const links=new Map(profiles.map(p=>[p.road,[]]))
 for(const e of net.links)if(!e.r.tunnel)links.get(e.r.en)?.push(e)
 const stops=[]
 for(const profile of profiles){
  const {x,z,heading,road}=profile
  const candidates=links.get(road)
  const dir=heading*Math.PI/180
  let best=Infinity,stop
  for(const e of candidates){
   const t=Math.max(0,Math.min(e.len,(x-e.a.x)*e.dx+(z-e.a.z)*e.dz))
   const px=e.a.x+t*e.dx,pz=e.a.z+t*e.dz
   const d=Math.hypot(px-x,pz-z)
   const score=d+24*(1-Math.cos(e.ang-dir))+(e.len<3?2:0)
   if(score<best){best=score;stop={e,t,x:px,z:pz,d,profile}}
  }
  if(stop)stops.push(stop)
 }
 return stops
}
