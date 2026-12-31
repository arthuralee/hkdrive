// The active route is immutable: the map preview can still own the old one.
// Match the directed road ahead, including the router's legal opposite edge
// at the start of a two-way street. Stop at the first lap through a loop.
export function progress(route,near,lookAhead=160){
 if(!route||!near)return null
 const {path,points}=route
 let remaining=route.len
 for(let i=0;i<path.length&&route.len-remaining<lookAhead;i++){
  const e=path[i],next=points[i+1]
  remaining-=Math.hypot(next.x-points[i].x,next.z-points[i].z)
  if(e.id!==near.e.id&&(e.r.one||e.a!==near.e.b||e.b!==near.e.a))continue
  if(i===path.length-1&&(next.x-near.x)*e.dx+(next.z-near.z)*e.dz<0)return null
  return {path:i?path.slice(i):path,points:[near,...points.slice(i+1)],len:remaining+Math.hypot(next.x-near.x,next.z-near.z)}
 }
 return null
}

export function guidance(net){
 let search,target
 return (near,goal,route,refresh,ms=1.2)=>{
  if(target!==goal||!goal){
   search?.return()
   search=null;target=goal
  }
  if(!goal)return null
  if(!search){
   if(!refresh)return route
   const advanced=progress(route,near)
   if(advanced)return advanced
   search=net.routeSteps(near,goal)
  }
  const deadline=performance.now()+ms
  do{
   const step=search.next()
   if(step.done){
    search=null
    return progress(step.value,near,Infinity)
   }
  }while(performance.now()<deadline)
  return null
 }
}
