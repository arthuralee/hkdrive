import {gravity,incline} from './grade.js'
import {contactFloor} from './decks.js'
import {clamp,lerp} from './net.js'

function parkingSteering(spec,speed){
  if(!spec?.turnRadius)return 0
  const t=clamp((13-speed)/9,0,1)
  return t*t*(3-2*t)
}

function steeringAngle(spec,speed,steer,parking){
  const roadLock=(spec?.steer??.635)/(1+speed*.046)
  if(!parking)return steer*roadLock
  // The specified radius is measured to the outside front tyre.
  const rearRadius=Math.sqrt(spec.turnRadius**2-spec.wheelbase**2)-spec.track
  const parkingLock=Math.atan(spec.wheelbase/rearRadius)
  return steer*lerp(roadLock,parkingLock,parking)
}

export function frontWheelAngle(p,wheelX){
  const {spec,steer}=p,speed=Math.abs(p.v),parking=parkingSteering(spec,speed)
  const delta=steeringAngle(spec,speed,steer,parking)
  if(!parking)return delta
  // Both front tyres point around the same rear-axle pivot when parking.
  const tangent=Math.tan(delta)
  return Math.atan2(tangent,1-parking*wheelX*tangent/spec.wheelbase)
}

function smoothStep(t){
  t=clamp(t,0,1)
  return t*t*(3-2*t)
}

function roadAssist(speed){
  return smoothStep((speed*3.6-28)/22)
}

// Blend the held pedal into coasting only at the outer edge of the stick.
// Reverse, braking, low-speed manoeuvres and keyboard input retain full control.
export function cornerThrottle(velocity,travel){
  return 1-roadAssist(velocity)*smoothStep((travel-.85)/.15)
}

// Steering, throttle, grade and tyre slip before vehicle and scene contacts.
export function advance(p,dt,steer,w,s,hand,analog=false){
  const speed=Math.abs(p.v),spec=p.spec,health=1-(p.damage||0)*.005
  const initial=p.v,heavy=spec?.len>6,wet=p.rain&&!p.e?.r.tunnel
  const grip=wet?.78-.12*clamp(speed/32,0,1):1
  const accel=spec?.accel??7.7,brake=(spec?.brake??12.4)*grip
  // Balance drive and drag at the rated speed. A negative linear drag
  // coefficient would make a high top speed increase drive force with speed.
  const aero=spec?.id==='sport'?.00136:.0024
  if(p.flight?.air){
    const prev={x:p.x,z:p.z,ang:p.ang}
    p.v*=Math.exp(-speed*aero*dt)
    p.x+=dt*(Math.sin(p.ang+p.slip)*p.v+Math.cos(p.ang+p.slip)*p.side)
    p.z+=dt*(-Math.cos(p.ang+p.slip)*p.v+Math.sin(p.ang+p.slip)*p.side)
    p.bodyRoll*=Math.exp(-dt*4)
    p.bodyPitch*=Math.exp(-dt*4)
    return prev
  }
  const top=(spec?.top||155)/3.6
  const drag=spec?Math.max(0,accel/top-aero*top):.129
  const coast=(spec?.id==='ev'?1.54:.63)+.032*speed
  if(hand)p.v=Math.sign(p.v)*Math.max(0,speed-12.2*grip*dt)
  else if(w&&p.v<0||s&&p.v>0){p.v=Math.sign(p.v)*Math.max(0,speed-brake*dt*(s||1));p.reverseWait=.27}
  else if(w){
    const drive=Math.min(9.8*grip,accel*health-speed*drag)
    p.v+=dt*lerp(-coast,drive,w)
    p.reverseWait=0
  }
  else if(s){if(p.reverseWait<=0)p.v=Math.max(spec?.len>6?-6:-10,p.v-dt*Math.min(5,accel));else p.reverseWait-=dt}
  else{p.reverseWait=0;p.v=Math.sign(p.v)*Math.max(0,speed-dt*coast)}
  const thrust=(p.v-initial)/Math.max(dt,.0001)
  const grade=incline(p,contactFloor(p.e,p.x,p.z,p.flight))
  p.v=gravity(p.v,grade,dt)
  const dragVelocity=spec?.id==='sport'&&w&&!hand&&initial>0?initial:p.v
  p.v-=dragVelocity*speed*aero*dt
  if(spec?.id==='sport')p.v=Math.min(top,p.v)
  const parking=parkingSteering(spec,speed)
  const assist=roadAssist(speed)
  const wheelbase=spec?.wheelbase??2.77
  const lock=steeringAngle(spec,speed,1,parking)
  const yawLimit=lerp(1.33,1.75,parking)
  // Reserve grip for coasting as the stick lifts the throttle. Otherwise
  // regen can briefly widen the turn as the pedal passes through neutral.
  const load=analog&&initial>0?Math.max(coast,Math.abs(thrust)):Math.abs(thrust)
  const braking=clamp(load/brake,0,1)
  const base=heavy?5.8:spec?.id==='sport'?11:9.7
  const lateral=base*(1+assist*(heavy?.75:.68))*grip*Math.sqrt(1-.66*braking**2)
  const limit=lateral/Math.max(1,speed)

  // A stick requests a fraction of usable curvature. Solve for the actual
  // wheel angle BEFORE smoothing so excess lock never delays recentring.
  let target=steer
  if(analog&&steer){
    const curvature=Math.min(Math.tan(lock)/wheelbase,
      Math.min(yawLimit,limit)/Math.max(.001,Math.abs(p.v)))
    target=Math.atan(steer*curvature*wheelbase)/lock
  }
  const keyRate=lerp(steer?6.7:10.5,steer?11:13.5,parking)+assist*(steer?1.1:4)
  const responseRate=analog&&steer?18:keyRate
  p.steer=lerp(p.steer,target,1-Math.exp(-dt*responseRate))
  const requested=clamp(p.v*Math.tan(lock*p.steer)/wheelbase,-yawLimit,yawLimit)
  const omega=clamp(requested,-limit,limit)
  const slide=hand?clamp(-omega*.55,-.64,.64):wet?clamp((omega-requested)*.10,-.082,.082):0
  p.slip=lerp(p.slip,slide,1-Math.exp(-dt*(hand?5:wet?3.3:4.6)))
  // Body attitude remains independent of the ground contact plane.
  const response=1-Math.exp(-dt*(heavy?4.5:7.2))
  p.bodyPitch=lerp(p.bodyPitch||0,clamp(thrust*(heavy?.002:.0031),-.032,.026),response)
  p.bodyRoll=lerp(p.bodyRoll||0,omega*p.v*(heavy?.009:.004),response)
  p.side*=Math.exp(-dt*3.6);p.spin*=Math.exp(-dt*3.8)
  const prev={x:p.x,z:p.z,ang:p.ang}
  p.ang+=dt*(omega*(hand?1.45:1)+p.spin)
  p.x+=dt*(Math.sin(p.ang+p.slip)*p.v+Math.cos(p.ang+p.slip)*p.side)
  p.z+=dt*(-Math.cos(p.ang+p.slip)*p.v+Math.sin(p.ang+p.slip)*p.side)
  if(parking&&!hand){
    // At parking speeds the rear axle follows the heading. Carry the body
    // centre around it as the car turns, in either forward or reverse.
    const offset=-spec.rear*parking*omega*dt
    p.x+=offset*Math.cos(p.ang)
    p.z+=offset*Math.sin(p.ang)
  }
  return prev
}
