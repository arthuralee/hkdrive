import {clamp,wrap} from './net.js'
import {phase} from './signals.js'
import {roadY} from './decks.js'

const speedLimit=r=>r.kind==='motorway'?22.2:r.kind==='trunk'?19.4:
 r.kind?.endsWith('_link')?11.1:/^(service|residential|living_street)$/.test(r.kind)?7.5:13.9
const along=(p,e)=>(p.x-e.a.x)*e.dx+(p.z-e.a.z)*e.dz
const sameLevel=(a,b)=>{
 if(a.e.r===b.e.r)return true
 if(a.e.r.bore&&b.e.r.bore&&a.e.r.bore!==b.e.r.bore)return false
 if(!a.e.r.deck&&!b.e.r.deck&&!a.e.r.tunnel&&!b.e.r.tunnel)return true
 return Math.abs(roadY(a.e,a.x,a.z)-roadY(b.e,b.x,b.z))<3.2
}

// Track distance along the directed route. Only search the next few metres,
// so crossing an interchange or passing a later leg can't skip a whole loop.
function course(net,route){
 const {path,points}=route
 const s=new Float64Array(points.length)
 for(let i=0;i<path.length;i++)s[i+1]=s[i]+Math.hypot(points[i+1].x-points[i].x,points[i+1].z-points[i].z)
 const length=s[path.length],start=along(points[0],path[0])
 let index=0,pos=0
 function project(p){
  let best=Infinity,at=pos
  for(let i=index;i<path.length&&s[i]<pos+14;i++){
   const e=path[i],a=points[i]
   const d=clamp((p.x-a.x)*e.dx+(p.z-a.z)*e.dz,0,s[i+1]-s[i])
   const x=p.x-a.x-d*e.dx,z=p.z-a.z-d*e.dz
   const score=x*x+z*z+2*(1-Math.cos(p.ang-e.ang))
   if(score<best){best=score;at=s[i]+d}
  }
  pos=Math.max(pos,at)
  while(index+1<path.length&&pos>=s[index+1]-.001)index++
  return Math.sqrt(best)
 }
 function sample(distance,offset=true,bias=0){
  const at=Math.min(length,pos+distance)
  let i=index
  while(i+1<path.length&&at>=s[i+1])i++
  const e=path[i],t=at-s[i]+(i?0:start)
  const lane=Math.floor((e.r.lanes-1)/2)
  if(!offset)return net.pose(e,t,0)
  // Follow shifting lane centres through tapers. Keep room for the outer
  // front corner when an approach narrows or a kerb projects into a lane.
  const half=Math.max(0,e.r.w*.5-1.45)
  const center=net.lane(e,lane,t,true)
  const off=bias===0?center:clamp(center+bias,e.r.one?-half:Math.min(half,e.r.lanes>1?1.1:0),half)
  const point=net.pose(e,t,off)
  point.e=e
  return point
 }
 function remaining(){
  const e=path[index],t=pos-s[index]+(index?0:start)
  return {path:path.slice(index),points:[{e,t,...net.pose(e,t,0)},...points.slice(index+1)],len:length-pos}
 }
 function speed(p,time){
  const rain=p.rain&&!p.e.r.tunnel
  const decel=rain?2.8:3.6
  let limit=speedLimit(path[index].r)*(rain?.84:1),signal=false
  // Brake in advance of changes in heading, even when the bend consists
  // of many very short segments. Read the same signal clock as NPCs.
  let firstLight=true
  for(let i=index;i<path.length&&s[i]-pos<100;i++){
   const e=path[i],d=s[i+1]-pos
   if(firstLight&&e.b.signal&&i+1<path.length&&d>1.4){
    const light=phase(Math.abs(e.dz)>=Math.abs(e.dx),time)
    const room=d-p.len/2-1.3
    firstLight=false
    if(light!==2&&room>-.7&&room>p.v*p.v/16-.7&&(light===0||room>p.v*.9)){
     limit=Math.min(limit,stopSpeed(room,decel));signal=true
    }
   }
   if(i+1>=path.length)break
   const next=path[i+1]
   const bend=Math.abs(wrap(next.ang-e.ang))
   const corner=bend>.28?Math.max(3.1,5.1/Math.sqrt(bend)):Infinity
   limit=Math.min(limit,Math.sqrt(Math.min(corner,speedLimit(next.r))**2+2*decel*Math.max(0,d-6)))
  }
  let a=sample(0,false),b=sample(5,false)
  for(let d=10;d<Math.min(length-pos+2,100);d+=5){
   const c=sample(d,false)
   const turn=Math.abs(wrap(Math.atan2(c.x-b.x,b.z-c.z)-Math.atan2(b.x-a.x,a.z-b.z)))
   if(turn>.035)limit=Math.min(limit,Math.sqrt(Math.max(10,(rain?14:19)/turn)+2*decel*Math.max(0,d-12)))
   a=b;b=c
  }
  return {limit:Math.min(limit,stopSpeed(length-pos-1.4,decel)),signal}
 }
 return {sample,project,remaining,speed,get left(){return length-pos},get edge(){return path[index]}}
}
function stopSpeed(room,decel){
 return Math.min(Math.max(0,room*1.3),Math.sqrt(2*decel*Math.max(0,room)))
}
function trafficLimit(p,cars){
 const dx=Math.sin(p.ang),dz=-Math.cos(p.ang)
 let limit=Infinity
 for(const car of cars){
  const x=car.x-p.x,z=car.z-p.z
  const ahead=x*dx+z*dz,side=x*dz-z*dx
  if(ahead<.1||ahead>72||Math.abs(side)>9||!sameLevel(p,car))continue
  const turn=car.ang-p.ang,cos=Math.cos(turn),sin=Math.sin(turn)
  const span=(car.width||1.9)/2,half=car.len/2
  if(cos<-.35&&Math.abs(side)>1.7)continue
  const across=Math.abs(cos)*span+Math.abs(sin)*half
  const speed=Math.max(0,car.v*cos)
  const crossing=side*sin>0&&Math.abs(cos)<.65
  const predicted=crossing?Math.max(0,Math.abs(side)-Math.abs(sin)*car.v*Math.min(1.3,ahead/Math.max(3,p.v))):Math.abs(side)
  if(predicted>p.width/2+across+.23)continue
  const room=ahead-p.len/2-Math.abs(cos)*half-Math.abs(sin)*span-2.3
  limit=Math.min(limit,Math.max(0,room*.83),Math.sqrt(Math.max(0,speed*speed+8*room)))
 }
 return limit
}

// Pure pursuit drives the usual vehicle integrator. Never write to the
// player's position, heading, velocity, road layer or collision state.
export function autopilot(net,p,notify=()=>{},blocked){
 let bias=0,scanIn=0,hold=0,obstacle=Infinity
 // Probe the EV chassis against the already-resident scene BVH at 6 Hz.
 // An alternative must clear both the obstruction and the approach to it.
 function checkAhead(dt,cars){
  if(!blocked)return
  scanIn-=dt;hold-=dt
  obstacle-=Math.max(0,p.v)*dt
  if(scanIn>0)return
  scanIn=.16
  const horizon=Math.min(track.left,Math.max(12,Math.min(23,7+p.v)))
  function clear(shift,through){
   for(let d=3;d<=horizon;d+=3){
    const q=track.sample(d,true,shift)
    if(blocked(q))return d
    if(through&&cars.some(o=>Math.abs(o.x-q.x)<6&&Math.abs(o.z-q.z)<6&&
     Math.hypot(o.x-q.x,o.z-q.z)<(o.width+p.width)*.5+.45&&sameLevel(q,o)))return d
   }
   return Infinity
  }
  const distance=clear(0,false)
  if(distance===Infinity&&hold<=0){bias=0;obstacle=Infinity;return}
  if(bias&&clear(bias,false)===Infinity){obstacle=Infinity;return}
  for(const shift of [-1,1,-1.85,1.85,-3.3,3.3]){
   if(clear(shift,true)!==Infinity)continue
   bias=shift;hold=1.3;obstacle=Infinity;return
  }
  obstacle=distance
 }
 let track,goal,search,stalled=0,waiting=0,lost=0,status='',braking=false
 function cancel(message){
  const wasActive=!!goal
  search?.return()
  goal=track=search=null;waiting=stalled=lost=0;status='';braking=false
  bias=scanIn=hold=0;obstacle=Infinity
  if(message&&wasActive)notify(message)
 }
 function engage(near,dest,route){
  cancel()
  if(p.spec.id!=='ev'||!dest||!near||!route?.path?.length)return false
  if(p.v<-.2||Math.cos(p.ang-near.e.ang)<-.1){notify('Face the direction of travel first');return false}
  goal=dest
  if(Math.cos(p.ang-route.path[0].ang)<0)search=net.routeSteps(near,goal,true)
  else track=course(net,route)
  status=search?'Routing':'Driving'
  return true
 }
 function plan(){
  if(!search)return
  const deadline=performance.now()+1
  do{
   const step=search.next()
   if(step.done){
    search=null
    if(!step.value){cancel('No forward route · Take control');return}
    track=course(net,step.value)
    return
   }
  }while(performance.now()<deadline)
 }
 function command(dt,time,cars){
  if(!goal||p.spec.id!=='ev'){cancel();return}
  braking=false
  if(!track){braking=true;return {steer:0,w:0,s:p.v>0?1:0}}
  const error=track.project(p)
  const left=track.left
  if(left<2&&Math.abs(p.v)<.08&&Math.hypot(p.x-goal.x,p.z-goal.z)<Math.max(8,goal.e.r.w/2+3)){
   cancel();return {arrived:true,steer:0,w:0,s:p.v>0?1:0}
  }
  checkAhead(dt,cars)
  const {limit,signal}=track.speed(p,time)
  const traffic=trafficLimit(p,cars)
  let target=Math.min(limit,traffic,stopSpeed(obstacle-3,5),bias?8:Infinity)
  // Look further down a fast road, and shorten the aim for a tight turn.
  const look=clamp(3.2+.57*p.v,4.2,17)
  const aim=track.sample(look,true,bias),early=track.sample(look*.72,true,bias),late=track.sample(look*1.28,true,bias)
  const x=(early.x+2*aim.x+late.x)*.25-p.x,z=(early.z+2*aim.z+late.z)*.25-p.z
  const bearing=wrap(Math.atan2(x,-z)-p.ang)
  const k=2*Math.sin(bearing)/Math.max(2,Math.hypot(x,z))
  const steer=clamp(Math.atan(k*p.spec.wheelbase)*(1+.046*Math.abs(p.v))/p.spec.steer,-1,1)
  target=Math.min(target,Math.sqrt((p.rain?3.4:4.6)/Math.max(.001,Math.abs(k))))
  if(Math.abs(bearing)>1.35)target=Math.min(target,2.6)
  const off=error>Math.max(8,track.edge.r.w/2+3)||left<2&&Math.hypot(p.x-goal.x,p.z-goal.z)>Math.max(8,goal.e.r.w/2+3)
  lost=off?lost+dt:0
  stalled=p.v<.3&&(target>=.5||obstacle<=3.5)?stalled+dt:0
  waiting=p.v<.3&&traffic<.5?waiting+dt:0
  if(lost>1||stalled>4||waiting>70){
   cancel('Autopilot paused · Take control')
   return {steer:0,w:0,s:p.v>0?1:0}
  }
  status=target<1.5?(left<3?'Arriving':signal&&limit<traffic?'Red light':'Traffic'):'Driving'
  const v=Math.max(0,p.v),a=clamp((target-v)*2.2,-10,2.9)
  const coast=1.54+.032*v,grade=9.81*clamp(p.grade||0,-.25,.25)
  const need=a+grade+.0024*v*v
  const drive=p.spec.accel*(1-(p.damage||0)*.005)-v*.042
  const stop=target<.12
  const w=stop?0:clamp((need+coast)/(drive+coast),0,1)
  const s=v>0&&(stop||need< -coast)?(stop?1:clamp(-need/p.spec.brake,0,1)):0
  braking=!!s||stop
  return {steer,w,s}
 }
 return {engage,cancel,plan,command,get active(){return !!goal},get goal(){return goal},
  get status(){return status},get braking(){return braking},remaining:()=>track?.remaining()||null}
}
