import {flush} from './landing-fit.js'
import {aprons} from './merge-aprons.js'
import {shoulders} from './swept-shoulders.js'
// Closely interleaved deck edges at Lam Tin, Tuen Mun, Sha Tin and
// Kai Tak have hand-fitted bus overhangs. Preserve their section stations.
const mitres=new Set([1493402891,1573924267,804640654,49709065,804640655,849473499,116287429,40530038,252480879,158972989,136991507,1264819562,1265763716,-1000026,-1000025,-1000024,-1000023])
// Keep the vertical displacement of LandsD survey controls under 6 mm.
const surveyed=new Set([25604844, 28110765, 31821589, 31821593, 32551365, 32551371, 42255288, 42255312, 42257929, 42258229, 42258231, 42258238, 42293372, 42293388, 42293389, 84809517, 84832500, 85243293, 85243294, 85243299, 85243300, 85392422, 85392426, 88822725, 131023315, 148784057, 156335550, 156335556, 245302408, 246508407, 249578516, 266507730, 492673700, 494518834, 495249764, 722645931, 1115566093, 1115566094, 1115566100, 1115566102, 1115566103, 1115566104])
const fitted=new WeakSet()
const key=p=>p.join(',')
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
// Round the 3-D polyline, preserving graph identity at every junction.
// A quadratic with tangent controls on the original chords is C1 at
// both ends. Bound the cut by the mapped pavement and vertical tolerance.
export function roundRoads(data){
 if(fitted.has(data))return
 fitted.add(data)
 const seen=new Set(),fixed=new Set((data.signals||[]).map(key))
 for(const r of data.roads)for(const p of r.p){
  const k=key(p)
  if(seen.has(k))fixed.add(k)
  else seen.add(k)
 }
 let curves=0,added=0,graded=0
 for(const r of data.roads){
  const old=r.p,y=r.deck?r.y:r.profile,pts=[old[0]],levels=y?[y[0]]:null
  if(mitres.has(r.id)||old.length<3||r.id===249578516||y&&y.length!==old.length)continue
  for(let i=1;i<old.length-1;i++){
   const a=old[i-1],b=old[i],c=old[i+1],k=key(b)
   const l=len(a,b),m=len(b,c)
   if(Math.min(l,m)<1.3||fixed.has(k)||flush.has(k)||aprons[k]||shoulders[k]||r.bore&&(i===1||i===old.length-2)){
    pts.push(b);levels?.push(y[i]);continue
   }
   const u=(a[0]-b[0])/l+(c[0]-b[0])/m,v=(a[1]-b[1])/l+(c[1]-b[1])/m
   const bend=Math.hypot(u,v),grade=y?(y[i-1]-y[i])/l+(y[i+1]-y[i])/m:0
   if(bend<.024&&Math.abs(grade)<.009||bend>1.4){
    pts.push(b);levels?.push(y[i]);continue
   }
   const d=Math.min(l*.42,m*.42,10,(r.deck?.84:1.16)/bend,(surveyed.has(r.id)?.024:.26)/Math.abs(grade))
   // Dense survey samples already have enough stations. Fair these
   // in place, also avoiding reversed inner kerbs on a tight corner.
   if(d<3.25||bend<.124&&Math.abs(grade)<.035||d<bend*(r.w*.5+2)){
    const t=d*.25
    pts.push([b[0]+u*t,b[1]+v*t])
    levels?.push(y[i]+grade*t)
   }else{
    const count=d>5?4:2
    for(let j=0;j<=count;j++){
     const t=j/count,L=d*(1-t)**2/l,R=d*t*t/m
     const mix=(x,y,z)=>y+(x-y)*L+(z-y)*R
     pts.push([mix(a[0],b[0],c[0]),mix(a[1],b[1],c[1])])
     levels?.push(mix(y[i-1],y[i],y[i+1]))
    }
    added+=count
   }
   curves++;if(Math.abs(grade)>.009)graded++
  }
  pts.push(old.at(-1));r.p=pts
  if(y){levels.push(y.at(-1));if(r.deck)r.y=levels;else r.profile=levels}
 }
 data.curveStats={curves,added,graded}
}
