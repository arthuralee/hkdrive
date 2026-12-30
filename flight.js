// Vertical position is in HKPD metres. The tyres can supply a positive
// normal force, but cannot pull the chassis down over a convex crest.
const g=9.81
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export function verticalStep(p,dt,support){
 const {y,tilt,camber}=support,speed=Math.abs(p.v)
 const pitch=Math.atan(tilt),roll=Math.atan(camber)
 const f=p.flight??={y,vy:0,pitch,roll,air:false,compression:0,up:0}
 const alpha=1-Math.exp(-dt*18)
 const dy=y-(f.ground??y),distance=Math.hypot(p.x-(f.x??p.x),p.z-(f.z??p.z))
 f.x=p.x;f.z=p.z;f.ground=y
 // At a join the offset between two meshes is not a launch ramp.
 // Bound upward momentum by the slope measured across the wheelbase.
 const climb=Math.min(.22*speed,Math.abs(tilt)*speed+.12)
 const rate=distance>1e-5&&dt>0?clamp(dy/dt,-.22*speed,climb):0
 const free=f.y+dt*(f.vy-.5*g*dt)
 // Integrate the normal impulse across multiple substeps. Ignore kerbs,
 // teleportation and single-sample gaps smaller than tyre compliance.
 const candidate=speed>11&&f.up>0&&distance>.05&&Math.abs(dy)<.28*distance+.035&&
  !p.e?.r.tunnel&&free>y
 // Losing support is independent of throttle, speed and launch grade.
 // In particular, a stopped car above a lower road must still fall.
 const dropped=free-y>.06
 if(f.air||candidate||dropped){
  f.y=free;f.vy-=g*dt
  if(f.y>y){
   if(f.y-y>.024)f.air=true
   if(f.air){
    f.pitch+=(Math.atan2(f.vy,Math.max(6,speed))-.018-f.pitch)*(1-Math.exp(-dt*2.6))
    f.roll*=Math.exp(-dt*2)
    f.compression=0
   }
   return 0
  }
 }
 let impact=0
 if(f.air){
  impact=Math.max(0,rate-f.vy)
  f.compression=Math.min(.069,impact*.012)
  p.v*=1-Math.min(.15,Math.max(0,impact-2)*.011)
  f.up=0
 }else if(rate>.35&&dy>0)f.up=.22
 else f.up=Math.max(0,f.up-dt)
 f.air=false;f.y=y;f.vy=rate
 f.pitch+=clamp((pitch-f.pitch)*alpha,-dt*1.25,dt*1.25)
 f.roll+=clamp((roll-f.roll)*alpha,-dt,dt)
 f.compression*=Math.exp(-dt*13)
 return impact
}
