// Shared deck heights from tools/flyovers.py and tools/landsd_fit.py. Keep bridge
// lanes separate from the street underneath even where they share an x/z.
import * as T from 'three'
import {height} from './elevation.js'
import {aberdeenFloor} from './aberdeen.js'
import {deckJoints,sections,deckOffset} from './deck-joins.js'
import {boreHeight} from './bore.js'

export function roadY(e,x,z,extend=0){
 if(e?.r.bore)return aberdeenFloor(e.r)(x,z)
 if(!e?.r.deck)return e?.r.tunnel?boreHeight(x,z):height(x,z)
 const t=Math.min(e.len+extend,Math.max(-extend,(x-e.a.x)*e.dx+(z-e.a.z)*e.dz))
 return e.y0+t*e.slope
}
export function floorFor(e){
 if(e?.r.bore)return aberdeenFloor(e.r)
 if(!e?.r.deck)return e?.r.tunnel?boreHeight:height
 return (x,z)=>{
  // Follow the adjoining slab under the front or rear axle instead of
  // extending a single tangent across changes of grade.
  const t=(x-e.a.x)*e.dx+(z-e.a.z)*e.dz
  const h=height(x,z)
  const section=t<0&&e.before||t>e.len&&e.after||e
  let y=roadY(section,x,z,7)
  const seam=Math.min(e.a.atGrade?t:Infinity,e.b.atGrade?e.len-t:Infinity)
  // Generated approach ramps are already feathered into the terrain grid.
  if(!e.r.ramp&&seam<3){
   const side=Math.min(1,Math.abs((x-e.a.x)*e.dz-(z-e.a.z)*e.dx)/1.4)
   y+=(h-y)*(1-Math.max(0,seam/3))*side
  }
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

export function carriageways(world,data,net,audit){
 const joints=deckJoints(net)
 const tiles=new Map(),C=new T.Color()
 function group(x,z){
  const k=Math.floor(x/185)+1000*Math.floor(z/185)
  if(!tiles.has(k))tiles.set(k,[[],[],[]])
  return tiles.get(k)
 }
 const asphalt=0x575961,white=0xe0dfd6,yellow=0xe5b748,concrete=0xb8b6ae
 for(const r of data.roads){
  if(!r.deck)continue
  const pts=r.p,w=r.w/2
  const {normals,widths,start,end}=sections(r,net,joints)
  let traveled=0
  for(let i=1;i<pts.length;i++){
   const [x,z]=pts[i-1],[X,Z]=pts[i],length=Math.hypot(X-x,Z-z)
   if(!length)continue
   const cx=(x+X)/2,cz=(z+Z)/2,cy=(r.y[i-1]+r.y[i])/2,clear=cy-height(cx,cz)
   const parts=group(cx,cz)
   function pt(t,s,h){
    const a=normals[i-1],b=normals[i]
    // The short Cotton Tree connector fans back into three lanes.
    // Carry the asphalt to the adjoining edges across the fork.
    if(r.id===249578516)s*=1+1.49*((i-1+t)/(pts.length-1))**2
    const left=deckOffset(s,w,widths[i-1])*(1-t),right=deckOffset(s,w,widths[i])*t
    return [x+(X-x)*t+left*a[0]+right*b[0],r.y[i-1]+(r.y[i]-r.y[i-1])*t+h+.035,z+(Z-z)*t+left*a[1]+right*b[1]]
   }
   function quad(k,a,b,c,d,color){
    C.setHex(color)
    for(const p of [a,b,c,c,d,a])parts[k].push(...p,C.r,C.g,C.b)
   }
   function band(k,u,v,h,g,color,t0=0,t1=1){
    quad(k,pt(t0,u,h),pt(t0,v,g),pt(t1,v,g),pt(t1,u,h),color)
   }
   const around=net.around(cx,cz)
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
   const count=Math.ceil(length/.85)
   for(const s of [-1,1]){
    let begin=-1
    const u=s*(w+.06),v=s*(w+.34)
    for(let j=0;j<=count;j++){
     let state='end'
     if(j<count){
      const t=(j+.5)/count,[px,py,pz]=pt(t,u,0)
      const drop=py-height(px,pz)
      const rise=r.y[i-1]+(r.y[i]-r.y[i-1])*t-height(x+(X-x)*t,z+(Z-z)*t)
      const exposed=(drop>.42||rise>.44)&&(!r.easternTunnelLink||r.mappedBridge)
      const opening=conflict(px,pz,.54,false,py)
      state=opening?'merge':exposed?'rail':'grade'
      if(audit)audit(r,i,s,t,state,length/count,px,py,pz)
     }
     if(state==='rail'&&begin<0)begin=j
     if(begin<0||state==='rail')continue
     const f=begin/count,g=j/count
     begin=-1
     const strip=(k,a,b,h,H,col)=>band(k,a,b,h,H,col,f,g)
     strip(0,s*(w-.19),s*(w-.08),.014,.014,r.one?white:yellow)
     // Shallow edge girders above a lower lane preserve headroom under
     // oblique crossings. The centre girder can remain deeper.
     let fascia=depth
     for(let k=Math.round(f*count);k<=j;k++){
      const [px,py,pz]=pt(k/count,v,0)
      if(conflict(px,pz,1.25,false,py)){fascia=Math.min(.2,depth);break}
     }
     strip(1,v,v,-fascia,0,concrete)
     strip(2,u,u,0,high,green?0x75ab92:0xa3a29b)
     strip(2,v,v,high,-.15,green?0x55957d:0xcac7bc)
     strip(2,u,v,high,high,0xd3d1c8)
     strip(2,u-s*.02,u-s*.02,.14,.21,0x6b6966)
     for(const t of [f,g])quad(2,pt(t,u,0),pt(t,v,0),pt(t,v,high),pt(t,u,high),concrete)
     if(!green){
      strip(2,u,u,1.02,1.105,0x8a8d8c)
      strip(2,u,u+s*.085,1.105,1.105,0xccccca)
      const n=Math.ceil((g-f)*length/3.25)
      for(let a=0;a<n;a++){
       const t=f+a*(g-f)/n
       band(2,u,u,.83,1.073,0x6a7072,t,Math.min(g,t+.08/length))
      }
     }
    }
   }
   for(let lane=1;lane<r.lanes;lane++){
    const s=lane*r.w/r.lanes-w
    if(!r.one&&lane===r.lanes/2)band(0,s-.075,s+.075,.014,.014,white)
    else for(let a=-(traveled%6);a<length;a+=6){
     if(a+2>0)band(0,s-.065,s+.065,.014,.014,white,Math.max(0,a/length),Math.min(1,(a+2)/length))
    }
   }
   if(clear>3.6&&traveled%29<length&&!conflict(cx,cz,1.9,true)){
    const low=height(cx,cz)-.24
    for(let j=0;j<10;j++){
     const q=(k,y,rad)=>[cx+Math.cos(.2*Math.PI*k)*rad,y,cz+Math.sin(.2*Math.PI*k)*rad]
     const top=cy-depth-1.15
     quad(2,q(j,low,.86),q(j+1,low,.86),q(j+1,top,.86),q(j,top,.86),concrete)
     quad(2,q(j,top,.86),q(j+1,top,.86),q(j+1,cy-depth+.35,1.64),q(j,cy-depth+.35,1.64),0xaaa9a4)
    }
   }
   traveled+=length
  }
 }
 const meshes=[]
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 for(const parts of tiles.values())for(let i=0;i<parts.length;i++){
  const values=parts[i]
  if(!values.length)continue
  const geo=new T.BufferGeometry(),v=new T.InterleavedBuffer(new Float32Array(values),6)
  geo.setAttribute('position',new T.InterleavedBufferAttribute(v,3,0))
  geo.setAttribute('color',new T.InterleavedBufferAttribute(v,3,3))
  geo.computeVertexNormals();geo.computeBoundingSphere()
  const m=new T.Mesh(geo,mat);m.receiveShadow=m.castShadow=true
  m.name=['Surface','Soffit','Beam'][i];m.userData.solid=i!==0;m.userData.deck=true;m.visible=false
  world.add(m);meshes.push(m)
 }
 return (x,z)=>{for(const m of meshes){
  const b=m.geometry.boundingSphere
  m.visible=Math.hypot(x-b.center.x,z-b.center.z)<500+b.radius
 }}
}
