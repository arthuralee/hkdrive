import {dividerEnd,mergePaint} from './lane-drops.js'
import {canalCrossing} from './canal-crossing.js'
import {deckWalk} from './cotton-fit.js'
import {extraDividers,laneAxis} from './lane-transitions.js'
import {adjoiningDecks,edgeState,joinedRail} from './deck-edges.js'
import {drapeDeckBand} from './ramp-openings.js'
import {deckNetworks,drapedDeck,hasGroundShoulder,rampLevel} from './ramp-grade.js'
// Shared deck heights from tools/flyovers.py and tools/landsd_fit.py. Keep bridge
// lanes separate from the street underneath even where they share an x/z.
import * as T from 'three'
import {height} from './elevation.js'
import {aberdeenFloor} from './aberdeen.js'
import {deckJoints,sections,deckSpan} from './deck-joins.js'
import {deckAbutments} from './deck-abutments.js'
import {boreHeight} from './bore.js'
import {edgeMarking, laneBoundaries, markedIntervals, pairedOffsets} from './road-markings.js'
import {roadSurface,wornPaint,bridgeConcrete} from './road-surface.js'
import {laneStyleCode} from './road-layout.js'
import {compact} from './mobile-profile.js'

// Match the two triangles of the rendered wearing surface, including mitres
// and flares. A centreline projection gives the wrong station at a mitre.
const deckProfiles=new WeakMap(),deckFootprints=new WeakMap()
function deckFootprint(e){
 const net=deckNetworks.get(e)
 if(!net)return
 let profile=deckProfiles.get(e.r)
 if(profile?.net!==net){
  const section=sections(e.r,net,deckJoints(net))
  const spans=new Map()
  section.nodes.forEach((node,i)=>{
   if(i)spans.set(node.x+','+node.z+':'+section.nodes[i-1].x+','+section.nodes[i-1].z,i)
  })
  profile={net,section,spans}
  deckProfiles.set(e.r,profile)
 }
 const {section,spans}=profile
 const i=spans.get(e.b.x+','+e.b.z+':'+e.a.x+','+e.a.z)??spans.get(e.a.x+','+e.a.z+':'+e.b.x+','+e.b.z)
 if(!i)return
 const at=deckSpan(e.r,i,section),w=e.r.w/2+.34
 const A=section.nodes[i-1],B=section.nodes[i]
 function face(p,q,r,first,lo,hi){
  const ux=q[0]-p[0],uz=q[2]-p[2],vx=r[0]-p[0],vz=r[2]-p[2]
  const den=ux*vz-uz*vx
  if(Math.abs(den)<1e-9)return ()=>undefined
  return (x,z)=>{
   const dx=x-p[0],dz=z-p[2]
   const u=(dx*vz-dz*vx)/den,v=(ux*dz-uz*dx)/den
   if(u < -1e-6||v < -1e-6||u+v>1.000001)return
   if(lo===undefined)return p[1]+u*(q[1]-p[1])+v*(r[1]-p[1])-.012
   const t=lo+(hi-lo)*(first?v:1-v)
   const y=A.fitted+(B.fitted-A.fitted)*t
   return e.landing?rampLevel(A,B,t,x,z,y):y
  }
 }
 const strips=[]
 function add(bounds,first,second){
  const xs=bounds.map(p=>p[0]),zs=bounds.map(p=>p[2])
  strips.push({minX:Math.min(...xs)-1e-6,maxX:Math.max(...xs)+1e-6,
   minZ:Math.min(...zs)-1e-6,maxZ:Math.max(...zs)+1e-6,first,second})
 }
 if(hasGroundShoulder(A,B)){
  // The crossfall blend can turn within a terrain cell. Use the
  // interpolated wearing mesh, which the contact patches actually see.
  drapeDeckBand(at,A,B,e.len,!!e.r.regional,-w,w,0,0,0,1,true,piece=>{
   const vertices=piece.map(p=>[p[0],Math.fround(p[1]),p[2]])
   for(let j=2;j<vertices.length;j++){
    const triangle=[vertices[0],vertices[j-1],vertices[j]]
    add(triangle,face(...triangle))
   }
  })
 }else{
  const count=e.landing?Math.ceil(e.len/(e.r.regional?2.6:1.35)):1
  for(let j=0;j<count;j++){
   const lo=j/count,hi=(j+1)/count
   const a=at(lo,-w),b=at(lo,w),c=at(hi,w),d=at(hi,-w)
   add([a,b,c,d],face(a,b,c,true,lo,hi),face(c,d,a,false,lo,hi))
  }
 }
 const support=(x,z)=>{
  let y=-Infinity
  for(const {minX,maxX,minZ,maxZ,first,second} of strips){
   if(x<minX||x>maxX||z<minZ||z>maxZ)continue
   y=Math.max(y,first(x,z)??-Infinity,second?.(x,z)??-Infinity)
  }
  return y===-Infinity?undefined:y
 }
 deckFootprints.set(e,support)
 if(e.rev)deckFootprints.set(e.rev,support)
 // The direction of the pavement at a wheel position changes across
 // a taper. Interpolate the two mitres to recover the local tangent.
 const [ax,,az]=at(0,0),[bx,,bz]=at(1,0)
 const [u,,v]=at(0,w-.34),[U,,V]=at(1,w-.34)
 const dx=bx-ax,dz=bz-az,ux=u-ax,uz=v-az,hx=U-bx-ux,hz=V-bz-uz
 support.course=(x,z)=>{
  const a=x-ax,b=z-az
  let t=(a*dx+b*dz)/(dx*dx+dz*dz),f=0
  for(let j=0;j<3;j++){
   const ex=ux+t*hx,ez=uz+t*hz
   f=(a*dz-b*dx)/(ex*dz-ez*dx)
   const X=dx+f*hx,Z=dz+f*hz
   t=((a-f*ux)*X+(b-f*uz)*Z)/(X*X+Z*Z)
  }
  return Math.atan2(dx+f*hx,-dz-f*hz)
 }
 return support
}
function deckFloor(e,x,z){
 return (deckFootprints.get(e)||deckFootprint(e))?.(x,z)
}
export function roadY(e,x,z,extend=0){
 if(e?.r.bore)return aberdeenFloor(e.r)(x,z)
 if(!e?.r.deck)return e?.r.tunnel?boreHeight(x,z):height(x,z)
 const covered=deckFloor(e,x,z)
 if(covered!==undefined)return covered
 const t=Math.min(e.len+extend,Math.max(-extend,(x-e.a.x)*e.dx+(z-e.a.z)*e.dz))
 if(e.landing&&(t<0&&e.a.atGrade||t>e.len&&e.b.atGrade))return height(x,z)
 return e.landing?rampLevel(e.a,e.b,t/e.len,x,z,e.y0+t*e.slope):e.y0+t*e.slope
}
function deckSupport(e,x,z){
  const cover=deckFloor(e,x,z)
  if(cover!==undefined)return cover
  // An axle can reach a neighbouring section while the centre of the
  // vehicle is still on this section or even two short spans back.
  const t=(x-e.a.x)*e.dx+(z-e.a.z)*e.dz
  let node=t<e.len/2?e.a:e.b,span=e
  for(let i=0;i<5;i++){
   const next=node===span.a?span.before||span.supportBefore:span.after||span.supportAfter
   if(!next)break
   const y=deckFloor(next,x,z)
   if(y!==undefined)return y
   node=next.a===node?next.b:next.a
   span=next
  }
  const other=t<e.len/2?e.b:e.a
  const next=other===e.a?e.before||e.supportBefore:e.after||e.supportAfter
  return next&&deckFloor(next,x,z)
}
export function floorFor(e){
 if(e?.r.bore)return aberdeenFloor(e.r)
 if(!e?.r.deck)return e?.r.tunnel?boreHeight:height
 return (x,z)=>deckSupport(e,x,z)??roadY(e,x,z,7)
}
// Allow for grade between two physics steps without snapping up onto
// a different layer. Flight positions are measured at the tyre contact.
function reach(flight,x,z){
 return flight?flight.y+.08+.28*Math.hypot(x-(flight.x??x),z-(flight.z??z)):Infinity
}

// A route may follow an edge beyond its endpoint. Only a triangle under
// the vehicle can support it. During a fall, query every local layer at
// the new XZ, even if the previous road has no connection to that layer.
export function playerLevel(net,p,near,previous){
 const {x,z,ang,flight}=p,from=near.e
 const edges=net.driveable(x,z,from)
 const airborne=flight?.air
 const q=airborne&&!from.r.tunnel ? null : atLevel(net,p,from,edges,previous)
 // Only the portal selector can admit a car to a bore. Terrain above
 // the lining is never a candidate while travelling underground.
 if(from.r.tunnel||q?.e.r.tunnel)return q||near
 const limit=reach(flight,x,z)
 if(!airborne){
  if(q?.e.r.deck){
   const y=deckFloor(q.e,x,z)
   if(y!==undefined&&y<=limit)return q
  }else if(q||!from.r.deck){
   // A surveyed approach can share its first metres with a shorter
   // street centreline. Join the rising pavement while it is still level.
   if(q){
    const {a,b}=q.e
    for(const node of [a,b])for(const e of node.out){
     if(!e.r.deck)continue
     // A duplicate line shares the same start. A continuation goes
     // through the far end, where the centreline may change name.
     if(node===a){
      if(!e.r.en||e.r.en!==q.e.r.en||e.dx*q.e.dx+e.dz*q.e.dz<.99999)continue
     }else if(q.t<q.e.len-.2||Math.cos(ang-e.ang)<.998)continue
     const y=deckFloor(e,x,z)
     if(y!==undefined&&y<=limit&&(e.r===from.r||Math.abs(y-height(x,z))<.17))
      return net.nearest(x,z,ang,null,[e])
    }
   }
   if(!from.r.deck||deckFloor(from,x,z)!==undefined)return q||near
  }
 }
 let top=height(x,z),best
 for(const e of edges){
  if(!e.r.deck||e.r.tunnel)continue
  const y=deckFloor(e,x,z)
  if(y===undefined||y<top||y>limit)continue
  if(airborne&&!from.r.deck&&y>flight.y+.01)continue
  if(y===top&&best&&best.r===from.r)continue
  best=e;top=y
 }
 if(best)return net.nearest(x,z,ang,null,[best])
 const street=e=>!e.r.deck&&!e.r.tunnel
 // In open terrain the nearest graph link may still be a bridge. The
 // contact surface below handles that case separately from navigation.
 return net.nearest(x,z,ang,street,edges)||near
}

// The grade extrapolation in floorFor is useful for axle pitch at a seam,
// but must never create an infinite supporting plane beyond a flyover.
export function contactFloor(e,x,z,flight){
 if(!e?.r.deck)return floorFor(e)
 const y=deckSupport(e,x,z)
 if(y===undefined||y>reach(flight,x,z))return height
 return floorFor(e)
}

export function atLevel(net,p,from,edges,previous){
 // Select the nearest reachable surface at the current elevation, with a preference for staying on the current street.
 // Compare both supports directly beneath the car. Measuring the height at
 // a distant centreline can promote a street car onto an overhead deck
 // while crossing a verge, even if the deck is well outside its footprint.
 const {x,z}=p
 const fromDeck=from.r.deck?deckFloor(from,x,z):undefined
 const floor=floorFor(from)
 const current=fromDeck??floor(x,z)
 // At a staggered regional split the projection onto the previous edge can
 // already be on the lower branch. Bound that estimate by actual travel.
 // The surveyed core has steep short landings that use the exact deck grade.
 const track=from.r.regional&&from.r.deck&&previous
 const prior=track?floor(previous.x,previous.z):current
 const reach=track ? .075+.24*Math.hypot(x-previous.x,z-previous.z) : Infinity
 const y=Math.max(prior-reach,Math.min(prior+reach,current))
 // At a fork, two ramps can occupy the same pavement for several
 // metres while their gradients diverge. Actual travel direction resolves
 // the branch earlier than proximity to a centreline, especially for
 // vehicles in an outside lane of a wide carriageway.
 const vx=x-previous?.x,vz=z-previous?.z,travel=Math.hypot(vx,vz)
 const direction=travel>.01?Math.atan2(vx,-vz):p.ang
 const navigating=from.r.deck||edges.some(e=>e.r.deck&&deckFloor(e,x,z)!==undefined)
 const moving=navigating&&direction!=null
 const forward=navigating?net.options(from):[]
 const remaining=from.len-((x-from.a.x)*from.dx+(z-from.a.z)*from.dz)
 let cost=Infinity,result
 for(const e of edges){
  const q=net.nearest(p.x,p.z,p.ang,null,[e])
  if(!q||q.d>cost+2.17+(navigating?e.r.w/2:0))continue
  const stacked=from.r.deck||e.r.deck
  const deck=e.r.deck?deckFloor(q.e,x,z):undefined
  // A flared mitre may extend past the nominal rail. It can support a
  // car already on the deck but cannot admit a car from the street.
  if(e.r.deck&&!from.r.deck&&q.d>e.r.w/2+.36)continue
  const delta=stacked?Math.abs((deck??floorFor(q.e)(x,z))-y):0
  const heading=1-Math.cos(p.ang-q.e.ang)
  const link=(e.a===from.a||e.a===from.b||e.b===from.a||e.b===from.b)
  const joins=forward.includes(q.e)
  // Hold the incoming road until the car reaches a fork. A nearby
  // outgoing deck can overlap the end of an approach before its grade
  // begins to diverge from the surface branch.
  if(fromDeck!==undefined&&remaining>.02&&forward.length>1&&joins&&q.e.r!==from.r&&
     Math.cos(p.ang-from.ang)>.999&&q.t<.7)continue
  // Even roads that share an endpoint can be many metres apart at the
  // other end. A connection in the graph is not evidence of local contact.
  const adjoiningDeck=from.r.deck&&e.r.deck&&link&&deck!==undefined&&typeof fromDeck!=='number'
  if(stacked&&delta>1.1&&!adjoiningDeck)continue
  // Stay on a physically supported deck through parallel and skew
  // overlaps. A real split is level at the transfer, even along its edge.
  const fork=link&&from.r!==e.r&&delta<.5&&heading<.17&&(fromDeck!==undefined||deck!==undefined)
  if(fromDeck!==undefined&&Math.abs(current-y)<.001&&from.r!==e.r&&delta>.24&&!fork)continue
  const changesLevel=!!from.r.deck!==!!e.r.deck
  // Staying on a surface approach beyond its endpoint lets a rising deck
  // get above the tyres. Use the same continuity score through the seam
  // when a bend has only one legal continuation and there is no fork.
  const single=changesLevel&&from.b===q.e.a&&delta<.45&&heading<.12&&
   from.r.en&&from.r.en===q.e.r.en&&net.options(from).length===1&&net.options(from)[0]===q.e
  const sameStreet=from.r===e.r||from.r.en&&e.r.en===from.r.en
  const continuity=(!changesLevel||heading<.01||single)&&sameStreet&&(deck!==undefined||q.d<e.r.w/2)&&heading<.28
  // At the foot of a ramp, heading predicts which branch the car will
  // follow while both pavements are still at almost the same elevation.
  const drift=!single&&e.r.deck&&!from.r.deck&&link?6*Math.abs(Math.sin(p.ang-q.e.ang)):0
  // Prefer the deck whose actual cross section covers the vehicle. Near
  // joins an adjacent link's centreline can be closer on the map.
  const footprint=navigating?(e.r.deck?(deck===undefined?4:0):fromDeck!==undefined?1.5:0):0
  // Stay with the covered branch at a shallow fork unless the vehicle
  // has moved measurably closer to the adjoining lane. Heading still
  // admits crossings and deliberate lane changes across a level merge.
  const weave=fromDeck!==undefined&&Math.abs(current-y)<.001&&e.r.deck&&from.r!==e.r&&heading<.12?.75:0
  const smooth=track?delta*3.8:0
  const axis=deck!==undefined&&travel>.01?deckFootprints.get(q.e).course(x,z):q.e.ang
  const along=direction-axis
  const course=moving?Math.min(7,42*Math.abs(Math.sin(along))):0
  // A wider deck can have an outer lane a long way from its centre.
  const lateral=navigating?Math.max(q.d*.15,q.d-e.r.w/2+1):q.d
  const diverging=travel>.01&&fromDeck!==undefined&&from.a.out.length>1&&from.a===e.a
  const held=from.r===e.r&&deck!==undefined?1.3:0
  // Keep a straight connection where independently surveyed roads touch
  // at grade. At a split, use the heading to break a tie when lateral
  // movement through the join saturates the course penalty.
  const aligned=forward.length===1?heading<.04:course>=7&&heading<.015
  const follows=joins&&aligned&&remaining<.65&&
   (deck!==undefined||(!q.e.r.deck&&q.d<q.e.r.w/2))&&delta<.45
  const score=diverging&&deck!==undefined?course+lateral+.5*delta:course+lateral-held-(follows?3:0)+(adjoiningDeck||link&&continuity?0:Math.min(2.6,delta*2.8))+2.35*heading+drift+footprint+weave+smooth-(link?.12:0)-(continuity?2.05:0)
  if(score<cost){result=q;cost=score}
 }
 return result
}

function deckMaterials(world){
 const concrete=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 const asphalt=world.userData.asphalt?.clone()||new T.MeshLambertMaterial({side:T.DoubleSide})
 roadSurface(asphalt,{deck:true})
 const paint=concrete.clone()
 wornPaint(paint)
 bridgeConcrete(concrete)
 return {asphalt,paint,concrete}
}

const regionalTileSize=260

function* deckSteps(world,data,net,joints,materials,spanGroups,audit,regional=false,slabAudit,geometryAudit){
 const streamed=Boolean(spanGroups)
 const abutments=regional?null:deckAbutments(data,net,joints,roadY,deckFloor)
 const tiles=new Map(),C=new T.Color(),size=regional?regionalTileSize:185
 function group(x,z){
  const k=Math.floor(x/size)+1000*Math.floor(z/size)
  if(!tiles.has(k))tiles.set(k,[[],[],[],[],[],[],[]])
  return tiles.get(k)
 }
 const asphalt=0x575961,white=0xe0dfd6,yellow=0xe5b748,concrete=0xb8b6ae
 for(const r of (streamed?spanGroups.keys():data.roads)){
  if(!r.deck)continue
  const pts=r.p,w=r.w/2
  const edges=[edgeMarking(r,-1),edgeMarking(r,1)], boundaries=laneBoundaries(r),code=laneStyleCode(r,true)
  const section=sections(r,net,joints),{widths,start,end}=section
  const extra=extraDividers(r)
  const spanCount=pts.length-1
  const spanIndices=streamed?spanGroups.get(r):null
  for(let j=0;j<(spanIndices?.length??spanCount);j++){
   const i=spanIndices?spanIndices[j]:j+1
   const traveled=section.lengths[i-1]
   const [x,z]=pts[i-1],[X,Z]=pts[i],length=Math.hypot(X-x,Z-z)
   if(!length)continue
   const cx=(x+X)/2,cz=(z+Z)/2
   const parts=group(cx,cz)
   const starts=geometryAudit&&parts.map(part=>part.length)
   let complete=false
   const topStart=parts[0].length,beamStart=parts[2].length,slabStart=parts[6].length
   const pt=deckSpan(r,i,section)
   // Centre dividers follow the traffic axes. Only edge paint follows the
   // full shoulder flare at a merge or a tight turn.
   const paint=r.transition||r.squeeze||widths[i-1]!==w||widths[i]!==w?deckSpan(r,i,section,true):pt
   const cy=pt(.5,0)[1]-.012,clear=cy-height(cx,cz)
   const landing=drapedDeck(section.nodes[i-1],section.nodes[i])
   const dx=(X-x)/length,dz=(Z-z)/length
   const around=net.around(cx,cz)
   // The flat apron overlaps the through street. Carry its asphalt type
   // into the join and blend in the bridge finish as the slab rises.
   const feeder=landing&&net.nearest(cx,cz,null,e=>!e.r.deck&&!e.r.tunnel,around,true)
   const street=feeder?Math.floor(laneStyleCode(feeder.e.r)/4):0
   function push(k,p){
    parts[k].push(p[0],p[1],p[2],C.r,C.g,C.b)
    if(k===0){
     const ox=p[0]-x,oz=p[2]-z
     const rise=landing?Math.max(0,Math.min(1,(p[1]-height(p[0],p[2])-.024)/.43)):1
     parts[5].push(traveled+ox*dx+oz*dz,oz*dx-ox*dz-laneAxis(r,traveled+ox*dx+oz*dz,0),code,street*2+rise)
    }
   }
   function quad(k,a,b,c,d,color){
    C.setHex(color)
    const delayed=geometryAudit&&complete?parts.map(part=>part.length):null
    for(const p of [a,b,c,c,d,a])push(k,p)
    if(delayed)geometryAudit(r,i,parts,delayed,parts[2].length)
   }
   // Always extrude the actual wearing surface, even through a gap in
   // the crash barrier. Carry the parametric edge through terrain splits
   // so the slab lip cannot separate from the asphalt on banked ground.
   function slab(piece){
    const bottom=piece.map(([x,y,z])=>{
     const drop=y-height(x,z)
     // A solid toe below the terrain, a shallower web at low crossings,
     // and a full-depth edge beam where there is overhead clearance.
     const depth=drop<3.6?Math.min(Math.max(.42,drop+.13),.91,.24+(3.6-drop)*.45):
      .24+Math.min(.57,Math.max(0,drop-4.68)*.84)
     return [x,y-depth,z]
    })
    C.setHex(0x78756d)
    for(let j=2;j<bottom.length;j++)
     for(const p of [bottom[0],bottom[j],bottom[j-1]])push(6,p)
    for(let j=0;j<piece.length;j++){
     const k=(j+1)%piece.length,a=piece[j],b=piece[k]
     const outer=Math.abs(a[5]-b[5])<1e-7&&Math.abs(Math.abs(a[5])-w-.34)<1e-7
     const end=Math.abs(a[3]-b[3])<1e-7&&(a[3]<1e-7||a[3]>1-1e-7)
     if(!outer&&!end)continue
     // Give the exposed slab a narrow bituminous course above concrete.
     const lip=p=>[p[0],p[1]-.059,p[2]]
     const l=lip(a),r=lip(b)
     quad(6,a,b,r,l,0x555453)
     quad(6,l,r,bottom[k],bottom[j],0xb1aca1)
    }
   }
   const outer=pt
   function band(k,u,v,h,g,color,t0=0,t1=1,pt=outer){
    // Road and paint batches have separate material finishes.
    if(k===0 && color!==asphalt)k=4
    if(!landing||k!==0&&k!==4){
     const a=pt(t0,u,h),b=pt(t0,v,g),c=pt(t1,v,g),d=pt(t1,u,h)
     quad(k,a,b,c,d,color)
     if(k===0)slab([[...a,t0,h,u],[...b,t0,g,v],[...c,t1,g,v],[...d,t1,h,u]])
     return
    }
    // Follow the same terrain cuts as the street and its openings.
    const A=section.nodes[i-1],B=section.nodes[i]
    C.setHex(color)
    drapeDeckBand(pt,A,B,length,regional,u,v,h,g,t0,t1,k===0,piece=>{
     for(let l=2;l<piece.length;l++)for(const p of [piece[0],piece[l-1],piece[l]])push(k,p)
     if(k===0){slab(piece);C.setHex(color)}
    })
   }
   abutments?.span(r,i,pt,length,around,quad)
   const depth=Math.max(.12,Math.min(.78,clear*.29))
   band(0,-w-.34,w+.34,0,0,asphalt)
   deckWalk(r,i,pt,quad)
   canalCrossing(r,i,pt,quad)
   // Only open a parapet where another drivable surface actually reaches
   // the edge at this level. A parallel ground road is not a slip lane.
   function conflict(x,z,margin,ground=false,y=cy){
    for(const edge of around){
     if(edge.r===r||edge.r.tunnel)continue
     const u=(x-edge.a.x)*edge.dx+(z-edge.a.z)*edge.dz
     const t=Math.min(edge.len,Math.max(0,u))
     const px=edge.a.x+t*edge.dx,pz=edge.a.z+t*edge.dz
     if((px-x)**2+(pz-z)**2>=(edge.r.w/2+margin)**2)continue
     if(ground)return true
     if(!ground&&margin<1&&(start?.a===edge.r||start?.b===edge.r||end?.a===edge.r||end?.b===edge.r)&&
        Math.abs(edge.dx*(X-x0)+edge.dz*(Z-z0))>.84*length)continue
     const dy=roadY(edge,px,pz)-y
     if(dy> (margin>1?-3.45:-2.35)&&dy<2.1)return true
    }
    return false
   }
   const x0=x,z0=z
   // A merge has a common cap. Split the underside into longitudinal
   // strips, leaving space for the intersecting bridge instead of placing
   // an end face across the neighbouring lanes.
   const spans=Math.ceil((2*w+.68)/2.2)
   const half=Math.max(widths[i-1],widths[i])
   if(clear>.42){
    let first=-1
    for(let k=0;k<=spans;k++){
     const u=(w+.33)*((k+.5)*2/spans-1)
     const safe=k<spans&&[0,.33,.67,1].every(t=>{
      const [px,py,pz]=pt(t,u,0)
      return !conflict(px,pz,(half+.4)/spans+1.1,false,py)
     })
     if(safe&&first===-1)first=k
     if(!safe&&first!==-1){
      band(1,(w+.33)*(2*k/spans-1),(w+.33)*(2*first/spans-1),-depth,-depth,0x797872)
      first=-1
     }
    }
   }
   const green=r.id===46766849||/Wong Chuk Hang|Ocean Park Road/.test(r.en)
   const high=green?2.35:.84
   const adjacent=adjoiningDecks(net,joints,r,i,pt,around)
   function mark(offset, width, style, colour, from=0, to=1, surface=paint){
    for(const [a,b] of markedIntervals(traveled+from*length,traveled+to*length,style)){
     for(const delta of pairedOffsets(style)){
      const steps=surface===pt?1:Math.ceil((b-a)/1.6)
      for(let k=0;k<steps;k++)
       band(4,offset+delta-width/2,offset+delta+width/2,.014,.014,colour,
        (a-traveled+(b-a)*k/steps)/length,(a-traveled+(b-a)*(k+1)/steps)/length,surface)
     }
    }
   }
   for(const s of [-1,1]){
    const marking=edges[s<0?0:1]
    const edge=(f,g)=>{
     if(!marking)return
     const offset=s*(w-.42),guide=r.squeeze&&(s<0?r.squeeze.left:r.lanes-r.squeeze.left-r.squeeze.m)>0
     if(guide)g=Math.min(g,(r.squeeze.length-r.squeeze.run*.66-traveled)/length)
     if(g<=f)return
     const steps=Math.max(1,Math.ceil((g-f)*length/1.1))
     for(let j=0;j<steps;j++){
      const a=f+(g-f)*j/steps,b=f+(g-f)*(j+1)/steps
      const [x,y,z]=pt((a+b)*.5,offset)
      if(!conflict(x,z,-.10,false,y))mark(offset,.12,marking.style,marking.colour==='yellow'?yellow:white,a,b,pt)
     }
    }
    let begin=-1
    const u=s*(w+.06),v=s*(w+.34)
    // Protect the entire edge, not just its centre. Subdivide the longer
    // of the outer edge and centreline, including on the outside of a bend.
    const a=pt(0,v),b=pt(1,v)
    const count=3*Math.ceil(Math.max(length,Math.hypot(a[0]-b[0],a[2]-b[2])))
    const elevations=landing?Array.from({length:count+1},(_,j)=>pt(j/count,v)[1]):null
    let openStart=false
    for(let j=0;j<=count;j++){
     let state='end'
     if(j<count){
      const t=(j+.5)/count,[px,py,pz]=pt(t,u,0)
      state=edgeState(pt,adjacent,r,s,t)
      if(landing && state==='grade' && !conflict(px,pz,.88,false,py))
       edge(j/count,(j+1)/count)
      if(audit)audit(r,i,s,t,state,length/count,px,py,pz)
     }
     if(state==='rail'&&begin<0){begin=j;openStart=true}
     // End a panel at a sharp change in grade so the straight face
     // stays seated on the edge of the landing.
     if(begin<0)continue
     if(state==='rail'){
      if(!elevations||j===begin)continue
      const bending=j>0&&j<count&&Math.abs(elevations[j-1]-2*elevations[j]+elevations[j+1])>.055
      if(!bending&&j-begin<3&&Math.abs(elevations[j]-elevations[begin])<.2)continue
     }
     const f=begin/count,g=j/count
     begin=state==='rail'?j:-1
     // The bottom course of the rail overlaps the edge lip for a closed
     // join. Keep its outer face ahead of the lip to avoid coplanar faces.
     const outside=v+s*.013
     const strip=(k,a,b,h,H,col)=>band(k,a,b,h,H,col,f,g)
     edge(f,g)
     // The underlying slab continues beyond the rail ends.
     strip(2,u,u,-.045,high,green?0x75ab92:0xa3a29b)
     strip(2,outside,outside,high,-.045,green?0x55957d:0xcac7bc)
     strip(2,v,outside,-.045,-.045,0x969287)
     strip(2,u,outside,high,high,0xd3d1c8)
     strip(2,u-s*.02,u-s*.02,.14,.21,0x6b6966)
     if(openStart&&(f>0||!joinedRail(net,joints,r,i,pt,s,0,green)))
      quad(2,pt(f,u,-.045),pt(f,outside,-.045),pt(f,outside,high),pt(f,u,high),concrete)
     if(state!=='rail'&&(g<1||!joinedRail(net,joints,r,i,pt,s,1,green)))
      quad(2,pt(g,u,-.045),pt(g,outside,-.045),pt(g,outside,high),pt(g,u,high),concrete)
     openStart=false
     if(!green){
      strip(2,u,u,1.02,1.105,0x8a8d8c)
      strip(2,u,u+s*.085,1.105,1.105,0xccccca)
      const n=Math.ceil((g-f)*length/(regional?5:3.25))
      for(let a=0;a<n;a++){
       const t=f+a*(g-f)/n
       band(2,u,u,.83,1.073,0x6a7072,t,Math.min(g,t+.08/length))
      }
     }
    }
   }
   if(r.mergePaint)mergePaint(r,traveled,traveled+length,(l,u,a,b,c,d)=>{
    const start=(l-traveled)/length,end=(u-traveled)/length
    quad(4,paint(start,a,.018),paint(start,b,.018),paint(end,d,.018),paint(end,c,.018),white)
   })
   // Keep the lateral part of an at-grade junction clear. A through
   // divider painted to the node can otherwise run across a second arm.
   function setback(node){
    if(!node.atGrade)return 0
    let gap=0
    for(const e of around){
     if(e.r===r||e.r.tunnel||e.a!==node&&e.b!==node)continue
     const angle=Math.abs(dx*e.dz-dz*e.dx)
     if(angle>.54)gap=Math.max(gap,Math.min(12,e.r.w*.5/angle+.6))
    }
    return gap
   }
   const from=Math.min(1,setback(section.nodes[i-1])/length)
   const until=Math.max(0,1-setback(section.nodes[i])/length)
   for(const {offset,style} of boundaries){
    // A dashed line meeting the inward solid guide needs a visible gap.
    const to=Math.min(until,(dividerEnd(r,offset)-traveled-1.6)/length)
    if(to>from)mark(offset,.13,style,white,from,to)
   }
   for(const {offset,from,to,style} of extra){
    if(to<=traveled||from>=traveled+length)continue
    const a=Math.max(setback(section.nodes[i-1])/length,(from-traveled)/length)
    const b=Math.min(until,(to-traveled)/length)
    if(b>a)mark(offset,.13,style,white,a,b)
   }
   // Cable-supported main spans have no repeated concrete piers.
   const pierStart=parts[2].length
   const suspended=regional&&/^(Tsing Ma|Stonecutters|Kap Shui Mun|Ting Kau) Bridge$/.test(r.en)
   if(!suspended&&clear>3.6&&traveled%29<length&&!conflict(cx,cz,1.9,true)){
    const low=height(cx,cz)-.24
    for(let j=0;j<10;j++){
     const q=(k,y,rad)=>[cx+Math.cos(.2*Math.PI*k)*rad,y,cz+Math.sin(.2*Math.PI*k)*rad]
     const top=cy-depth-1.15
     quad(2,q(j,low,.86),q(j+1,low,.86),q(j+1,top,.86),q(j,top,.86),concrete)
     quad(2,q(j,top,.86),q(j+1,top,.86),q(j+1,cy-depth+.35,1.64),q(j,cy-depth+.35,1.64),0xaaa9a4)
    }
   }
   geometryAudit?.(r,i,parts,starts,pierStart)
   complete=true
   if(slabAudit)slabAudit(r,i,parts[0],topStart,parts[6],slabStart)
   audit?.span?.(r,i,parts[2],beamStart)
   if(streamed)yield
  }
 }
 abutments?.finish()
 const meshes=[]
 for(const parts of tiles.values())for(const i of [0,1,2,3,4,6]){
  const values=parts[i]
  if(!values.length)continue
  const geo=new T.BufferGeometry(),v=new T.InterleavedBuffer(new Float32Array(values),6)
  geo.setAttribute('position',new T.InterleavedBufferAttribute(v,3,0))
  geo.setAttribute('color',new T.InterleavedBufferAttribute(v,3,3))
  geo.computeVertexNormals();geo.computeBoundingSphere()
  if(i===0)geo.setAttribute('roadCoordinates',new T.Float32BufferAttribute(parts[5],4))
  const m=new T.Mesh(geo,i===0?materials.asphalt:i===4?materials.paint:materials.concrete)
  m.receiveShadow=true
  // The closed slab casts the deck's shadow. Adding the wearing face
  // to the shadow pass can project that near-coplanar face back onto itself.
  m.castShadow=i!==0&&i!==4
  // The asphalt and its exterior finish follow the tyre surface. Keep
  // the clearance-tested load-bearing soffits, walls and rails as solids.
  m.name=['Surface','Soffit','Beam','Abutment','Deck paint',null,'Slab'][i]
  m.userData.solid=i===1||i===2||i===3
  m.userData.deck=true;m.visible=streamed
  meshes.push(m)
  if(streamed)yield
 }
 // Never display an asphalt sheet before its supporting walls and rails.
 for(const m of meshes)world.add(m)
 return meshes
}

function bakeDecks(...args){
 const job=deckSteps(...args)
 let step
 do{step=job.next()}while(!step.done)
 return step.value
}

export function carriageways(world,data,net,audit){
 const meshes=bakeDecks(world,data,net,deckJoints(net),deckMaterials(world),null,audit)
 return (x,z)=>{for(const m of meshes){
  const b=m.geometry.boundingSphere
  m.visible=Math.hypot(x-b.center.x,z-b.center.z)<500+b.radius
 }}
}

export function regionalDecks(world,data,net,regional=true,audit=null,slabAudit=null,geometryAudit=null){
 const size=regional?regionalTileSize:140,active=new Map(),tiles=new Map(),coverage=new Map()
 const loadDistance=compact?380:520,retainDistance=compact?475:700
 const key=(x,z)=>x+','+z
 const cell=p=>Math.floor(p/size)
 for(const road of data.roads){
  if(Boolean(road.regional)!==regional||!road.deck)continue
  for(let i=1;i<road.p.length;i++){
   const [x,z]=road.p[i-1],[X,Z]=road.p[i]
   const owner=key(cell((x+X)/2),cell((z+Z)/2))
   if(!tiles.has(owner))tiles.set(owner,new Map())
   const spans=tiles.get(owner)
   if(!spans.has(road))spans.set(road,[])
   spans.get(road).push(i)
   // Cross-cell spans are indexed along their full length but have one owner.
   const steps=Math.max(1,Math.ceil(Math.hypot(X-x,Z-z)/(size/2)))
   for(let j=0;j<=steps;j++){
    const id=key(cell(x+(X-x)*j/steps),cell(z+(Z-z)*j/steps))
    if(!coverage.has(id))coverage.set(id,new Set())
    coverage.get(id).add(owner)
   }
  }
 }
 let materials,joints,pending=[],lastX=Infinity,lastZ=Infinity
 function remove(owner,meshes){
  for(const mesh of meshes){
   mesh.removeFromParent()
   mesh.geometry.dispose()
  }
  active.delete(owner)
 }
 let current
 function build(owner,deadline=Infinity){
  if(current&&current.owner!==owner){current.job.return();current=null}
  materials??=deckMaterials(world)
  joints??=deckJoints(net)
  current??={owner,job:deckSteps(world,data,net,joints,materials,tiles.get(owner),audit,regional,slabAudit,geometryAudit)}
  do{
   const step=current.job.next()
   if(step.done){
    active.set(owner,step.value)
    current=null
    return true
   }
  }while(performance.now()<deadline)
  return false
 }
 function update(x,z,ms=Infinity){
  if(!tiles.size)return
  const deadline=performance.now()+ms
  if(Math.hypot(x-lastX,z-lastZ)>=40){
   lastX=x;lastZ=z
   const nearby=new Map(),retained=new Set()
   for(let i=cell(x-retainDistance);i<=cell(x+retainDistance);i++)
    for(let j=cell(z-retainDistance);j<=cell(z+retainDistance);j++){
     const owners=coverage.get(key(i,j))
     if(!owners)continue
     const distance=Math.hypot(Math.max(i*size-x,0,x-(i+1)*size),Math.max(j*size-z,0,z-(j+1)*size))
     for(const owner of owners){
      if(distance<retainDistance)retained.add(owner)
      if(distance<loadDistance&&!active.has(owner)&&distance<(nearby.get(owner)??Infinity))nearby.set(owner,distance)
     }
    }
   for(const [owner,meshes] of active)if(!retained.has(owner))remove(owner,meshes)
   pending=[...nearby].sort((a,b)=>b[1]-a[1])
   if(current){
    const i=pending.findIndex(([owner])=>owner===current.owner)
    if(i<0){current.job.return();current=null}
    else if(pending.at(-1)[1]>=65)pending.push(...pending.splice(i,1))
   }
   while(pending.length&&pending.at(-1)[1]<65)build(pending.pop()[0])
  }
  // Build distant scenery incrementally while the closest road is already usable.
  if(pending.length&&performance.now()<deadline&&build(pending.at(-1)[0],deadline))pending.pop()
 }
 // Audit the actual streamed partition, including any spans that cross
 // tile boundaries, once per owner and without retaining the entire city.
 update.auditAll=()=>{
  for(const owner of tiles.keys()){
   if(!active.has(owner))build(owner)
   remove(owner,active.get(owner))
  }
 }
 update.dispose=()=>{
  for(const [owner,meshes] of active)remove(owner,meshes)
  if(materials)for(const material of Object.values(materials))material.dispose()
  materials=joints=null
  current?.job.return();current=null
  pending=[]
  lastX=lastZ=Infinity
 }
 return update
}
