import routes from './corridors.json' with {type:'json'}

// Project surveyed distances back onto the smoothed, directed driving network.
// The same station is used by bookmarks and offline comparisons.
const cache=new WeakMap()
export function corridorPose(net,id,metres){
 const route=routes.find(r=>r.id===id)
 if(!route||!Number.isFinite(+metres))return
 let links=cache.get(net)
 if(!links){
  links=new Map(routes.map(r=>[r.name,[]]))
  for(const e of net.links)if(!e.r.deck&&!e.r.tunnel)links.get(e.r.en)?.push(e)
  cache.set(net,links)
 }
 let m=Math.max(0,+metres)
 for(const line of route.lines)for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],dx=line[i][0]-x,dz=line[i][1]-z,len=Math.hypot(dx,dz)
  if(m>len&&i<line.length-1){m-=len;continue}
  const u=Math.min(1,m/len),px=x+dx*u,pz=z+dz*u
  let best=100,pose
  for(const e of links.get(route.name)){
   if(e.dx*dx+e.dz*dz<len*.5)continue
   const a=px-e.a.x,b=pz-e.a.z,t=Math.max(0,Math.min(e.len,a*e.dx+b*e.dz))
   const error=(a-e.dx*t)**2+(b-e.dz*t)**2
   if(error>=best)continue
   best=error
   pose={e,t,...net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2),t))}
  }
  return pose
 }
}
