import {floorFor} from './decks.js'
import {height} from './elevation.js'
import {boreHeight} from './bore.js'

// A car faces local -Z. Sample the contact patch separately from curb suspension.
export function incline(p,ground=height,d=3){
 const dx=Math.sin(p.ang)*d,dz=-Math.cos(p.ang)*d
 return (ground(p.x+dx,p.z+dz)-ground(p.x-dx,p.z-dz))/(2*d)
}
export function seat(model,p,under){
 const ground=under?boreHeight:floorFor(p.e)
 const dx=Math.cos(p.ang)*.86,dz=Math.sin(p.ang)*.86
 const camber=(ground(p.x+dx,p.z+dz)-ground(p.x-dx,p.z-dz))/1.72
 const tilt=incline(p,ground,p.kind==='bus'?3.2:1.45)
 // The two axles can straddle a ramp seam. Use their support plane where
 // the lane rises away from a sag, preserving chassis clearance at a crest.
 let y=ground(p.x,p.z)+(under?.045:p.e?.r.deck?.035:0)
 if(!under){
  const d=p.kind==='bus'?3.2:1.45,a=Math.sin(p.ang)*d,b=-Math.cos(p.ang)*d
  // Evaluate all four contact patches, including diagonal grade changes
  // across the two terrain triangles under each axle.
  const front=ground(p.x+a+dx,p.z+b+dz)+ground(p.x+a-dx,p.z+b-dz)
  const rear=ground(p.x-a+dx,p.z-b+dz)+ground(p.x-a-dx,p.z-b-dz)
  y=Math.max(y,(p.e?.r.deck?.035:0)+.25*(front+rear))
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
