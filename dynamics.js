import {gravity,incline} from './grade.js'
import {floorFor} from './decks.js'
import {clamp,lerp} from './net.js'

// Steering, throttle, grade and tyre slip before vehicle and scene contacts.
export function advance(p,dt,steer,w,s,hand){
  const speed=Math.abs(p.v),spec=p.spec,health=1-(p.damage||0)*.005
  const accel=spec?.accel??7.7,brake=spec?.brake??12.4
  const drag=spec?accel/(spec.top/3.6)-.0024*(spec.top/3.6):.129
  if(hand)p.v=Math.sign(p.v)*Math.max(0,speed-14.2*dt)
  else if(w&&p.v<0||s&&p.v>0){p.v=Math.sign(p.v)*Math.max(0,speed-brake*dt);p.reverseWait=.27}
  else if(w){p.v+=dt*(accel*health-speed*drag);p.reverseWait=0}
  else if(s){if(p.reverseWait<=0)p.v=Math.max(spec?.len>6?-6:-10,p.v-dt*Math.min(5,accel));else p.reverseWait-=dt}
  else{p.reverseWait=0;p.v=Math.sign(p.v)*Math.max(0,speed-dt*((spec?.id==="ev"?1.54:.63)+.032*speed))}
  const grade=incline(p,floorFor(p.e))
  p.v=gravity(p.v,grade,dt)
  p.v-=p.v*speed*.0024*dt
  const damp=1-Math.exp(-dt*(steer?6.7:10.5))
  p.steer=lerp(p.steer,steer,damp)
  let delta=p.steer*((spec?.steer??.635)/(1+speed*.046)),omega=clamp(p.v*Math.tan(delta)/(spec?.wheelbase??2.77),-1.33,1.33)
  p.slip=lerp(p.slip,hand?clamp(-omega*.45,-.64,.64):0,1-Math.exp(-dt*(hand?5:3.9)))
  p.side*=Math.exp(-dt*3.6);p.spin*=Math.exp(-dt*3.8)
  const prev={x:p.x,z:p.z,ang:p.ang}
  p.ang+=dt*(omega*(hand?1.45:1)+p.spin)
  p.x+=dt*(Math.sin(p.ang+p.slip)*p.v+Math.cos(p.ang+p.slip)*p.side)
  p.z+=dt*(-Math.cos(p.ang+p.slip)*p.v+Math.sin(p.ang+p.slip)*p.side)
  return prev
}
