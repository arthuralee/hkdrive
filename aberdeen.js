import {height} from './elevation.js'

const cache=new WeakMap()
const limit=(t,a,b)=>Math.min(b,Math.max(a,t))

function blend(a,b,slopeA,slopeB,t,length){
 const u=t/length,v=1-u
 return (1+2*u)*v*v*a+u*v*v*length*slopeA+u*u*(3-2*u)*b-u*u*v*length*slopeB
}

function alignment(road){
 if(cache.has(road))return cache.get(road)
 let length=0
 const segments=road.p.slice(1).map(([x,z],i)=>{
  const [ax,az]=road.p[i],len=Math.hypot(x-ax,z-az)
  const section={x:ax,z:az,dx:(x-ax)/len,dz:(z-az)/len,s:length,len,index:i}
  length+=len
  return section
 })
 const portals=road.portals.map(({approach,outside,deck,end},i)=>{
  i=end??i
  const [x,z]=i?road.p.at(-1):road.p[0]
  const e=i?segments.at(-1):segments[0],dir=i?-1:1
  const dx=e.dx*dir,dz=e.dz*dir
  const outsideLength=Math.hypot(outside[0]-x,outside[1]-z)
  const y=deck?.[0]??height(x,z)
  const slope=deck?(deck[0]-deck[1])/outsideLength:
   (y-height(x-3*dx,z-3*dz))/3
  return {x,z,dx,dz,y,slope,approach,entry:i===0,deck:!!deck}
 })
 const [start,end]=portals
 const grade=road.profile?0:(end.y-start.y)/length,ease=140
 function elevation(s,section){
  if(road.profile){
   const e=section??segments.find(e=>s<=e.s+e.len)??segments.at(-1)
   const i=e.index,t=(s-e.s)/e.len
   return road.profile[i]+t*(road.profile[i+1]-road.profile[i])
  }
  if(s<=0)return start.y+s*start.slope
  if(s>=length)return end.y+(length-s)*end.slope
  if(s<ease)return blend(start.y,start.y+grade*ease,start.slope,grade,s,ease)
  if(s>length-ease)return blend(end.y,end.y-grade*ease,end.slope,-grade,length-s,ease)
  return start.y+grade*s
 }
 function floor(x,z){
  // At the seams the full surface grid remains authoritative on the
  // southern approach, including crossfall under the front and rear axles.
  for(const mouth of portals){
   const inward=(x-mouth.x)*mouth.dx+(z-mouth.z)*mouth.dz
   if(inward<0&&(!road.profile||Math.hypot(x-mouth.x,z-mouth.z)<14))return mouth.deck?mouth.y+inward*mouth.slope:height(x,z)
  }
  let best=Infinity,s=0,section
  for(const e of segments){
   const t=limit((x-e.x)*e.dx+(z-e.z)*e.dz,0,e.len)
   const d=(e.x+t*e.dx-x)**2+(e.z+t*e.dz-z)**2
   if(d<best){best=d;s=e.s+t;section=e}
  }
  return elevation(s,section)
 }
 const result={segments,portals,length,elevation,floor}
 cache.set(road,result)
 return result
}

export const aberdeenAlignment=alignment
export const aberdeenFloor=road=>alignment(road).floor
