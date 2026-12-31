import {height} from './elevation.js'
import {approachDistances,approachLength} from './deck-joins.js'
import {fleet} from './fleet.js'

const concrete=0xaaa79c,inside=0x908d84
const panelLength=.8
const roadClearance=Math.max(...fleet.map(vehicle=>vehicle.height))+.3
const vehicleReach=Math.max(...fleet.map(vehicle=>vehicle.len))/2

export function deckAbutments(data,net,joints,roadY,deckFloor){
 const distance=approachDistances(joints),caps=new Map(),tracks=new Map(),turns=new WeakMap()
 const cell=(x,z)=>Math.floor(x/40)+1000*Math.floor(z/40)
 for(const {p} of data.tracks||[])for(let i=1;i<p.length;i++){
  const [x,z]=p[i-1],[X,Z]=p[i],len=Math.hypot(X-x,Z-z)
  if(!len)continue
  const track={a:{x,z},dx:(X-x)/len,dz:(Z-z)/len,len,track:true}
  const n=Math.ceil(len/28)
  for(let j=0;j<=n;j++){
   const key=cell(x+(X-x)*j/n,z+(Z-z)*j/n)
   if(!tracks.has(key))tracks.set(key,[])
   const list=tracks.get(key)
   if(list.at(-1)!==track)list.push(track)
  }
 }

 function cap(points,quad){
  const key=[points[0],points.at(-1)].map(({top:[x,,z]})=>Math.round(x*1000)+','+Math.round(z*1000)).sort().join('/')
  if(caps.has(key))caps.delete(key)
  else caps.set(key,{points,quad})
 }

 function turnReach(edge){
  if(!edge)return 0
  if(!turns.has(edge)){
   let reach=0
   for(const next of net.options(edge)){
    if(next.r.tunnel||next.b===edge.a)continue
    const alignment=edge.dx*next.dx+edge.dz*next.dz
    reach=Math.max(reach,Math.sqrt(Math.max(0,(1-alignment)/2)))
   }
   turns.set(edge,reach)
  }
  return turns.get(edge)
 }

 function span(r,i,pt,length,around,quad){
  if(r.easternTunnelLink&&!r.mappedBridge)return
  const a=distance.get(net.nodes.get(r.p[i-1].join(',')))??Infinity
  const b=distance.get(net.nodes.get(r.p[i].join(',')))??Infinity
  if(Math.min(a,b)>=approachLength)return
  const half=r.w/2
  const [cx,,cz]=pt(.5,0,0),key=cell(cx,cz)
  // The adjoining span shares our mitre. Its rounded endpoint otherwise
  // clips a notch out of both walls at a road ID change on a straight.
  const joins=[r.p[i-1],r.p[i]].map(p=>net.nodes.get(p.join(','))).filter(n=>{
   const j=joints.ends.get(n)
   return j&&(j.a===r||j.b===r)&&joints.legs.get(n).length===2
  })
  const routes=around.filter(edge=>edge.r!==r)
  const continuation=new Set(routes.filter(edge=>edge.r.deck&&joins.some(n=>
   (edge.a===n||edge.b===n)&&Math.abs(edge.dx*(r.p[i][0]-r.p[i-1][0])+edge.dz*(r.p[i][1]-r.p[i-1][1]))>.96*length)))
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
   const list=tracks.get(key+dx+dz*1000)
   if(list)routes.push(...list)
  }

  function clear({top:[x,y,z],foot:[X,Y,Z]}){
   function clearAt(x,z){
    return routes.every(edge=>{
     const u=(x-edge.a.x)*edge.dx+(z-edge.a.z)*edge.dz
     const t=Math.max(0,Math.min(edge.len,u))
     const px=edge.a.x+t*edge.dx,pz=edge.a.z+t*edge.dz
     let radius=edge.track?1.85:edge.r.w/2+(continuation.has(edge)?0:.43)
     if(!edge.track&&!edge.r.deck&&!edge.r.tunnel){
      // A long body swings into the verge while its front takes a turn.
      // Reserve room for the mapped exits on either end of the street.
      const enter=turnReach(edge.rev)*Math.max(0,vehicleReach-t)
      const leave=turnReach(edge)*Math.max(0,vehicleReach-edge.len+t)
      radius+=Math.max(enter,leave)
     }
     const pavement=edge.r?.deck?deckFloor(edge,x,z):undefined
     if(pavement===undefined&&(x-px)**2+(z-pz)**2>=radius**2){
      if(edge.track||edge.r.deck)return true
      // The nose and rear overhang still occupy the street at a junction.
      const lateral=(x-edge.a.x)*edge.dz-(z-edge.a.z)*edge.dx
      if(Math.abs(lateral)>=radius||Math.abs(u-t)>vehicleReach)return true
     }
     const floor=edge.track||!edge.r.deck&&!edge.r.tunnel?height(x,z):pavement??roadY(edge,x,z)
     // A mitred pavement can extend beyond the nominal road width. Its
     // actual running surface also governs the safe height at a curved seam.
     const line=edge.landing?edge.y0+t*edge.slope:floor
     return y<Math.min(floor,line)+.075||Y>Math.max(floor,line)+roadClearance
    })
   }
   return clearAt(x,z)&&(x===X&&z===Z||clearAt(X,Z)&&clearAt((x+X)*.5,(z+Z)*.5))
  }

  // A swept shoulder or recessed wing can turn back under this same
  // road. Test its own grade too, including the inward batter at the foot.
  const own=around.filter(edge=>edge.r===r)
  function point(t,s,batter=0,recess=0){
   const top=pt(t,s,-recess),foot=pt(t,s-Math.sign(s)*batter,0)
   for(const e of own){
    for(const p of [top,foot]){
     const x=p[0]-e.a.x,z=p[2]-e.a.z
     const d=Math.max(0,Math.min(e.len,x*e.dx+z*e.dz))
     if((x-e.dx*d)**2+(z-e.dz*d)**2<(half-.025)**2)
      top[1]=Math.min(top[1],e.y0+d*e.slope-.08)
    }
   }
   foot[1]=Math.min(top[1]-.06,height(foot[0],foot[2])-.23)
   return {top,foot}
  }

  function wing(t,side,inset=0){
   const top=pt(t,side*(half+.34),0)
   const above=top[1]-height(top[0],top[2])
   const batter=continuation.size?0:Math.min(.24,Math.max(0,above)*.065)
   // A recessed wing has the wearing surface above it. Finish it
   // below the slab so it cannot protrude into the banked lane.
   const recess=Math.min(.24,inset*.2)
   return {outer:point(t,side*(half+.34-inset),batter,recess),
    inner:point(t,side*(half+.02-inset),batter,recess),above}
  }

  // A ramp may meet its feeder at a shallow angle. Recess the outer wall
  // along that feeder's kerb, then stop when there is no space left.
  const feeders=routes.filter(e=>!e.track&&!e.r.deck&&!e.r.tunnel&&
   [e.a,e.b].some(node=>joints.legs.get(node)?.some(leg=>leg.e.r===r)))
  function tapered(t,side){
   const edge=wing(t,side)
   if(clear(edge.outer)&&clear(edge.inner))return edge
   const [x,,z]=edge.outer.top
   if(!feeders.some(e=>{
    const u=(x-e.a.x)*e.dx+(z-e.a.z)*e.dz
    const d=(x-e.a.x)*e.dz-(z-e.a.z)*e.dx
    return u>=0&&u<=e.len&&Math.abs(d)<e.r.w/2+.44
   }))return null
   let lo=0,hi=Math.min(half-.36,3.4)
   const safe=d=>{
    const w=wing(t,side,d)
    return clear(w.outer)&&clear(w.inner)
   }
   if(!safe(hi))return null
   for(let k=0;k<9;k++){
    const mid=(lo+hi)/2
    if(safe(mid))hi=mid
    else lo=mid
   }
   return wing(t,side,hi)
  }

  const n=Math.ceil(length/panelLength),width=Math.ceil((r.w+.68)/1.1)
  for(let j=0;j<n;j++){
   const t=j/n,u=(j+1)/n,m=(t+u)/2
   if(Math.min(a+m*length,b+(1-m)*length)>=approachLength)continue
   const [mx,my,mz]=pt(m,0,0)
   if(my-height(mx,mz)>3.15)continue
   let sides=0
   for(const side of [-1,1]){
    const start=tapered(t,side),end=tapered(u,side)
    if(!start||!end)continue
    const middle=wing(m,side)
    if(Math.max(start.above,middle.above,end.above)<.065)continue
    const mid=(a,b)=>a.map((v,i)=>(v+b[i])*.5)
    if(!['outer','inner'].every(k=>clear({top:mid(start[k].top,end[k].top),foot:mid(start[k].foot,end[k].foot)})))continue
    const startEdge=pt(t,side*(half+.34),0),endEdge=pt(u,side*(half+.34),0)
    const inset=(e,p)=>Math.hypot(e[0]-p[0],e[2]-p[2])
    if(Math.abs(inset(startEdge,start.outer.top)-inset(endEdge,end.outer.top))>.85)continue
    const {outer:A,inner:B}=start,{outer:C,inner:D}=end
    quad(3,A.foot,A.top,C.top,C.foot,concrete)
    quad(3,D.foot,D.top,B.top,B.foot,inside)
    cap([A,B],quad)
    cap([C,D],quad)
    sides++
   }
   // Close the end of the retained fill across the width only where the
   // whole footprint has room. Shared sections cancel inside a ramp.
   if(sides!==2)continue
   function row(t){
    const points=Array.from({length:width+1},(_,k)=>point(t,(half+.34)*(2*k/width-1)))
    // A cross-wall sits below the lowest running surface across this
    // mitre. On a banked landing the two shoulders can be considerably
    // higher than the tyre track between them.
    const reach=vehicleReach/length
    const running=[Math.max(0,t-reach),t,Math.min(1,t+reach)]
    const ceiling=Math.min(...running.map(s=>pt(s,0)[1]),...points.map(({top})=>top[1]))-.18
    for(const {top,foot} of points){
     top[1]=Math.min(top[1],ceiling)
     foot[1]=Math.min(foot[1],top[1]-.01)
    }
    return points
   }
   const start=row(t),end=row(u)
   if([start,row(m),end].every(row=>row.every(clear))){
    cap(start,quad)
    cap(end,quad)
   }
  }
 }

 function finish(){
  for(const {points,quad} of caps.values())for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i]
   quad(3,a.top,a.foot,b.foot,b.top,inside)
  }
 }

 return {span,finish}
}
