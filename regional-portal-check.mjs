import {Group,Scene} from 'three'
import {crossing,renderCrossing} from './tunnel.js'

export function routePortals(data,net){
 const ctx=new Proxy({measureText:()=>({width:80}),getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get:(target,key)=>target[key]??(()=>{})})
 globalThis.document??={createElement:()=>({getContext:()=>ctx})}
 const scene=new Scene(),world=new Group(),traffic={cars:[]}
 scene.add(world)
 const select=crossing(scene,data,net)
 const audited=new Map()
 return function check(trip,issue){
  let tests=0
  for(const [i,span] of trip.spans.entries()){
   const {d,e}=span,id=e.r.bore
   if(!id||trip.spans[i-1]?.e.r.bore===id)continue
   let last=i
   while(trip.spans[last+1]?.e.r.bore===id)last++
   const tail=trip.spans[last],exit=tail.d+tail.length
   if(exit-d<60)continue
   let known=audited.get(id+':'+e.id)
   if(!known){
    known=[]
    const record=(reason,p)=>known.push({reason,p})
    const approach=trip.sample(d-12),inside=trip.sample(d+12),after=trip.sample(exit+6)
    if(d>=12&&!approach.e.r.tunnel){
     select(approach,approach,world,traffic)
     if(world.userData.entrance?.id!==id)record('entrance view selects wrong bore',approach)
    }
    if(!select(inside,inside,world,traffic)||!scene.children.find(o=>o.name===id)?.visible){
     record('missing bore lining',inside)
    }
    if(!after.e.r.tunnel){
     for(const back of [8,24,50]){
      const p=trip.sample(exit-back)
      select(p,p,world,traffic)
      let cityPass=false,clipped=false
      const renderer={autoClear:true,clippingPlanes:[],render(){
       if(!world.visible)return
       cityPass=true
       clipped||=this.clippingPlanes.some(plane=>plane.distanceToPoint({...after,y:0})<0)
      }}
      renderCrossing(renderer,scene,null,world)
      if(!cityPass||clipped||!renderer.autoClear||renderer.clippingPlanes.length)
       record('exit view clips the road ahead',p)
     }
    }
    audited.set(id+':'+e.id,known)
   }
   tests++
   for(const {reason,p} of known){
    // Rebase any cached portal pose to the route currently being audited.
    const direction=p.e.r.bore===id?trip.spans.slice(i,last+1).find(s=>s.e===p.e):undefined
    const at=direction?direction.d+p.t-direction.t:Math.max(0,d-12)
    issue(reason,{...p,d:at})
   }
  }
  return tests
 }
}
