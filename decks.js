import {drapePolygon} from './drape.js'
import {rampLevel} from './ramp-grade.js'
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

export function roadY(e,x,z,extend=0){
 if(e?.r.bore)return aberdeenFloor(e.r)(x,z)
 if(!e?.r.deck)return e?.r.tunnel?boreHeight(x,z):height(x,z)
 const t=Math.min(e.len+extend,Math.max(-extend,(x-e.a.x)*e.dx+(z-e.a.z)*e.dz))
 if(e.landing&&(t<0&&e.a.atGrade||t>e.len&&e.b.atGrade))return height(x,z)
 return e.landing?rampLevel(e.a,e.b,t/e.len,x,z,e.y0+t*e.slope):e.y0+t*e.slope
}
export function floorFor(e){
 if(e?.r.bore)return aberdeenFloor(e.r)
 if(!e?.r.deck)return e?.r.tunnel?boreHeight:height
 return (x,z)=>{
  // Follow the adjoining slab under the front or rear axle instead of
  // extending a single tangent across changes of grade.
  const t=(x-e.a.x)*e.dx+(z-e.a.z)*e.dz
  const h=height(x,z)
  const section=t<0&&(e.before||e.supportBefore)||t>e.len&&(e.after||e.supportAfter)||e
  let y=roadY(section,x,z,7)
  return Math.max(h,y)
 }
}
export function atLevel(net,p,from,edges){
 // Select the nearest reachable surface at the current elevation, with a preference for staying on the current street.
 // Compare both supports directly beneath the car. Measuring the height at
 // a distant centreline can promote a street car onto an overhead deck
 // while crossing a verge, even if the deck is well outside its footprint.
 const y=floorFor(from)(p.x,p.z)
 let cost=Infinity,result
 for(const e of edges){
  const q=net.nearest(p.x,p.z,p.ang,null,[e])
  if(!q)continue
  const stacked=from.r.deck||e.r.deck
  if(e.r.deck&&!from.r.deck&&q.d>e.r.w/2+.36)continue
  const delta=stacked?Math.abs(floorFor(q.e)(p.x,p.z)-y):0
  const heading=1-Math.cos(p.ang-q.e.ang)
  const link=(e.a===from.a||e.a===from.b||e.b===from.a||e.b===from.b)
  // Even roads that share an endpoint can be many metres apart at the
  // other end. A connection in the graph is not evidence of local contact.
  if(stacked&&delta>1.1)continue
  const changesLevel=!!from.r.deck!==!!e.r.deck
  // Staying on a surface approach beyond its endpoint lets a rising deck
  // get above the tyres. Use the same continuity score through the seam
  // when a bend has only one legal continuation and there is no fork.
  const single=changesLevel&&from.b===q.e.a&&delta<.45&&heading<.12&&
   from.r.en&&from.r.en===q.e.r.en&&net.options(from).length===1&&net.options(from)[0]===q.e
  const continuity=(!changesLevel||heading<.01||single)&&from.r.en&&e.r.en===from.r.en&&q.d<e.r.w/2&&heading<.28
  // At the foot of a ramp, heading predicts which branch the car will
  // follow while both pavements are still at almost the same elevation.
  const drift=!single&&e.r.deck&&!from.r.deck&&link?6*Math.abs(Math.sin(p.ang-q.e.ang)):0
  const score=q.d+(link&&continuity?0:Math.min(2.6,delta*2.8))+2.35*heading+drift-(link?.12:0)-(continuity?2.05:0)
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

function bakeDecks(world,data,net,joints,materials,spanGroups,audit,regional=false){
 const streamed=Boolean(spanGroups)
 const abutments=regional?null:deckAbutments(data,net,joints,roadY)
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
  const spanCount=pts.length-1
  const spanIndices=streamed?spanGroups.get(r):null
  for(let j=0;j<(spanIndices?.length??spanCount);j++){
   const i=spanIndices?spanIndices[j]:j+1
   const traveled=section.lengths[i-1]
   const [x,z]=pts[i-1],[X,Z]=pts[i],length=Math.hypot(X-x,Z-z)
   if(!length)continue
   const cx=(x+X)/2,cz=(z+Z)/2
   const parts=group(cx,cz)
   const pt=deckSpan(r,i,section)
   const cy=pt(.5,0)[1]-.012,clear=cy-height(cx,cz)
   const landing=Math.min(section.nodes[i-1].apron,section.nodes[i].apron)<16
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
     parts[5].push(traveled+ox*dx+oz*dz,oz*dx-ox*dz,code,street*2+rise)
    }
   }
   function quad(k,a,b,c,d,color){
    C.setHex(color)
    for(const p of [a,b,c,c,d,a])push(k,p)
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
   function band(k,u,v,h,g,color,t0=0,t1=1){
    // Road and paint batches have separate material finishes.
    if(k===0 && color!==asphalt)k=4
    if(!landing||k!==0&&k!==4){
     const a=pt(t0,u,h),b=pt(t0,v,g),c=pt(t1,v,g),d=pt(t1,u,h)
     quad(k,a,b,c,d,color)
     if(k===0)slab([[...a,t0,h,u],[...b,t0,g,v],[...c,t1,g,v],[...d,t1,h,u]])
     return
    }
    // Split at the same terrain triangle boundaries as the street below.
    // A flat quad spanning multiple cells can hover even with perfect ends.
    const A=section.nodes[i-1],B=section.nodes[i]
    const steps=Math.ceil((t1-t0)*length/(regional?2.6:1.35))
    function vertex(t,s,offset){
     const [px,,pz]=pt(t,s)
     return [px,0,pz,t,offset,s]
    }
    C.setHex(color)
    for(let j=0;j<steps;j++){
     const a=t0+(t1-t0)*j/steps,b=t0+(t1-t0)*(j+1)/steps
     drapePolygon([vertex(a,u,h),vertex(a,v,g),vertex(b,v,g),vertex(b,u,h)],piece=>{
      for(const p of piece){
       const [px,,pz,t,offset]=p
       p[1]=rampLevel(A,B,t,px,pz,A.fitted+(B.fitted-A.fitted)*t)+.012+offset
      }
      for(let l=2;l<piece.length;l++)for(const p of [piece[0],piece[l-1],piece[l]])
       push(k,p)
      if(k===0){slab(piece);C.setHex(color)}
     })
    }
   }
   abutments?.span(r,i,pt,length,around,quad)
   const depth=Math.max(.12,Math.min(1.1,clear*.29))
   band(0,-w-.34,w+.34,0,0,asphalt)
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
   const count=Math.ceil(length/(regional?2.2:.85))
   function mark(offset, width, style, colour, from=0, to=1){
    for(const [a,b] of markedIntervals(traveled+from*length,traveled+to*length,style)){
     for(const delta of pairedOffsets(style)){
      band(4,offset+delta-width/2,offset+delta+width/2,.014,.014,colour,(a-traveled)/length,(b-traveled)/length)
     }
    }
   }
   for(const s of [-1,1]){
    const marking=edges[s<0?0:1]
    const edge=(f,g)=>{
     if(marking)mark(s*(w-.42),.12,marking.style,marking.colour==='yellow'?yellow:white,f,g)
    }
    let begin=-1
    const u=s*(w+.06),v=s*(w+.34)
    for(let j=0;j<=count;j++){
     let state='end'
     if(j<count){
      const t=(j+.5)/count,[px,py,pz]=pt(t,u,0)
      const drop=py-height(px,pz)
      const rise=pt(t,0)[1]-height(x+(X-x)*t,z+(Z-z)*t)
      const exposed=(drop>.42||rise>.44)&&(!r.easternTunnelLink||r.mappedBridge)
      const opening=conflict(px,pz,.54,false,py)
      state=opening?'merge':exposed?'rail':'grade'
      if(landing && state==='grade' && !conflict(px,pz,.88,false,py))
       edge(j/count,(j+1)/count)
      if(audit)audit(r,i,s,t,state,length/count,px,py,pz)
     }
     if(state==='rail'&&begin<0)begin=j
     if(begin<0||state==='rail')continue
     const f=begin/count,g=j/count
     begin=-1
     const strip=(k,a,b,h,H,col)=>band(k,a,b,h,H,col,f,g)
     edge(f,g)
     // The underlying slab continues beyond the rail ends.
     strip(2,u,u,0,high,green?0x75ab92:0xa3a29b)
     strip(2,v,v,high,0,green?0x55957d:0xcac7bc)
     strip(2,u,v,high,high,0xd3d1c8)
     strip(2,u-s*.02,u-s*.02,.14,.21,0x6b6966)
     for(const t of [f,g])quad(2,pt(t,u,0),pt(t,v,0),pt(t,v,high),pt(t,u,high),concrete)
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
   for(const {offset,style} of boundaries)mark(offset,.13,style,white)
   // Cable-supported main spans have no repeated concrete piers.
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
  m.receiveShadow=true;m.castShadow=i!==4
  // The asphalt and its exterior finish follow the tyre surface. Keep
  // the clearance-tested load-bearing soffits, walls and rails as solids.
  m.name=['Surface','Soffit','Beam','Abutment','Deck paint',null,'Slab'][i]
  m.userData.solid=i===1||i===2||i===3
  m.userData.deck=true;m.visible=streamed
  world.add(m);meshes.push(m)
 }
 return meshes
}

export function carriageways(world,data,net,audit){
 const meshes=bakeDecks(world,data,net,deckJoints(net),deckMaterials(world),null,audit)
 return (x,z)=>{for(const m of meshes){
  const b=m.geometry.boundingSphere
  m.visible=Math.hypot(x-b.center.x,z-b.center.z)<500+b.radius
 }}
}

export function regionalDecks(world,data,net,regional=true){
 const size=regional?regionalTileSize:140,active=new Map(),tiles=new Map(),coverage=new Map()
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
 function build(owner){
  materials??=deckMaterials(world)
  joints??=deckJoints(net)
  active.set(owner,bakeDecks(world,data,net,joints,materials,tiles.get(owner),null,regional))
 }
 function update(x,z){
  if(!tiles.size)return
  if(Math.hypot(x-lastX,z-lastZ)>=40){
   lastX=x;lastZ=z
   const nearby=new Map(),retained=new Set()
   for(let i=cell(x-700);i<=cell(x+700);i++)
    for(let j=cell(z-700);j<=cell(z+700);j++){
     const owners=coverage.get(key(i,j))
     if(!owners)continue
     const distance=Math.hypot(Math.max(i*size-x,0,x-(i+1)*size),Math.max(j*size-z,0,z-(j+1)*size))
     for(const owner of owners){
      if(distance<700)retained.add(owner)
      if(distance<520&&!active.has(owner)&&distance<(nearby.get(owner)??Infinity))nearby.set(owner,distance)
     }
    }
   for(const [owner,meshes] of active)if(!retained.has(owner))remove(owner,meshes)
   pending=[...nearby].sort((a,b)=>b[1]-a[1])
   while(pending.length&&pending.at(-1)[1]<65)build(pending.pop()[0])
  }
  // Build distant scenery incrementally while the closest road is already usable.
  if(pending.length)build(pending.pop()[0])
 }
 update.dispose=()=>{
  for(const [owner,meshes] of active)remove(owner,meshes)
  if(materials)for(const material of Object.values(materials))material.dispose()
  materials=joints=null
  pending=[]
  lastX=lastZ=Infinity
 }
 return update
}
