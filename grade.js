import {floorFor} from './decks.js'
import {height} from './elevation.js'
import {boreHeight} from './bore.js'

// A car faces local -Z. Sample the contact patch separately from curb suspension.
export function incline(p,ground=height,d=3){
 const dx=Math.sin(p.ang)*d,dz=-Math.cos(p.ang)*d
 return (ground(p.x+dx,p.z+dz)-ground(p.x-dx,p.z-dz))/(2*d)
}
export function roadPose(p,under){
 const ground=under&&!p.e?boreHeight:floorFor(p.e)
 const dx=Math.cos(p.ang)*.86,dz=Math.sin(p.ang)*.86
 let camber=(ground(p.x+dx,p.z+dz)-ground(p.x-dx,p.z-dz))/1.72
 const axle=p.spec?.wheelbase?p.spec.wheelbase/2:p.kind==='bus'?3.2:1.45
 let tilt=incline(p,ground,axle)
 // The two axles can straddle a ramp seam. Use their support plane where
 // the lane rises away from a sag, preserving chassis clearance at a crest.
 let y=ground(p.x,p.z)+(under?.045:p.e?.r.deck?.035:0)
 if(!under){
  const d=axle,a=Math.sin(p.ang)*d,b=-Math.cos(p.ang)*d
  // Evaluate all four contact patches, including diagonal grade changes
  // across the two terrain triangles under each axle.
  const fr=ground(p.x+a+dx,p.z+b+dz),fl=ground(p.x+a-dx,p.z+b-dz)
  const rr=ground(p.x-a+dx,p.z-b+dz),rl=ground(p.x-a-dx,p.z-b-dz)
  if(p.e?.r.deck){
   // The loaded diagonal supports the car on a twisted ramp transition.
   camber=(fr+rr-fl-rl)/3.44
   tilt=(fr+fl-rr-rl)/(4*d)
   y=Math.max(y,.035+.5*Math.max(fr+rl,fl+rr))
  }else y=Math.max(y,.25*(fr+fl+rr+rl))
 }
 return {y,tilt,camber}
}
export function seat(model,p,under){
 const f=p.flight
 let {y,tilt,camber}=roadPose(p,under)
 if(f){
  if(f.air)y=Math.max(y,f.y)
  model.position.set(p.x,y+.017+(f.air?0:p.lift||0)-f.compression,p.z)
  model.rotation.set(f.pitch+(f.air?0:p.pitch||0),-p.ang,f.roll+(f.air?0:p.roll||0),'YXZ')
  return y
 }
 model.position.set(p.x,y+.017+(p.lift||0),p.z)
 model.rotation.set(Math.atan(tilt)+(p.pitch||0),-p.ang,Math.atan(camber)+(p.roll||0),'YXZ')
 return y
}
// Automatic hill hold at rest. Gravity opposes positive grades in either gear.
export function gravity(v,slope,dt){
 if(!v)return 0
 const next=v-9.81*slope/Math.hypot(1,slope)*dt
 return v*next>0?next:0
}
