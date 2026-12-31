import {fell} from './breakaway.js'
import * as T from 'three'
import {MeshBVH,ExtendedTriangle} from 'three-mesh-bvh'
import {height} from './elevation.js'
import {boreHeight} from './bore.js'
import {seat} from './grade.js'
import {floorFor} from './decks.js'
import {wrap} from './net.js'

// Both acceleration trees are built from render geometry. Bounds only reject
// distant candidates. A contact requires the two triangles to intersect.
function tree(vertices,indirect=false){
 if(!vertices.length)return null
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 return new MeshBVH(g,{maxLeafTris:5,indirect})
}
const a=new T.Vector3(),b=a.clone(),c=a.clone(),matrix=new T.Matrix4(),instance=matrix.clone()
const identity=new T.Matrix4()
function collect(mesh,output,transform,x,z,r,y,vehicle=false,fragile,instanceId,start=0,end=Infinity,offset=0){
 const g=mesh.geometry,pos=g.attributes.position,ix=g.index
 const n=Math.min(end,ix?ix.count:pos.count)
 const worldSpace=!mesh.isInstancedMesh&&transform.equals(identity)
 const spans=mesh.userData?.fragile
 const fixed=mesh.userData?.fragileItem||spans&&instanceId!=null&&spans.find(t=>t.first===instanceId)?.item
 if(fixed?.broken)return
 let j=0
 for(let i=start;i<n;i+=3){
  if(ix&&ix.getX(i)===ix.getX(i+1))continue
  a.fromBufferAttribute(pos,ix?ix.getX(i):i)
  b.fromBufferAttribute(pos,ix?ix.getX(i+1):i+1)
  c.fromBufferAttribute(pos,ix?ix.getX(i+2):i+2)
  if(!worldSpace){
   a.applyMatrix4(transform);b.applyMatrix4(transform);c.applyMatrix4(transform)
  }
  if(Math.min(a.x,b.x,c.x)>x+r||Math.max(a.x,b.x,c.x)<x-r||
     Math.min(a.z,b.z,c.z)>z+r||Math.max(a.z,b.z,c.z)<z-r||
     Math.min(a.y,b.y,c.y)>y+r||Math.max(a.y,b.y,c.y)<y-r)continue
  // Rolling contact is resolved by the tyre solver, not a rigid rim.
  if(vehicle&&g.userData.rolling?.some(([start,end])=>i>=start&&i<end))continue
  if(fragile&&(fixed||spans&&instanceId==null)){
   const k=ix?ix.getX(i):i
   while(spans&&j<spans.length&&spans[j].last<=k)j++
   const item=fixed||(spans?.[j]?.first<=k&&spans[j].item)
   if(item?.broken)continue
   if(item)fragile.set(offset+output.length/9,item)
  }
  output.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
 }
}
function chassis(model){
 const vertices=[]
 // The first child is the merged coachwork. Wheels and contact shadows
 // are separate siblings on the player vehicle.
 const shell=model.children[0]
 shell.updateMatrixWorld(true)
 shell.traverse(o=>{if(o.isMesh)collect(o,vertices,o.matrix,0,0,10,0,true)})
 return tree(vertices)
}
const neutral=new T.Object3D()
const sphere=new T.Sphere()
function live(mesh,scene){
 if(mesh.material?.visible===false||mesh.material?.opacity===0)return false
 for(let o=mesh;o;o=o.parent){
  if(!o.visible)return false
  if(o===scene)return true
 }
 return false
}
// Build independent spatial trees in small batches. A work slice may end
// between batches, never halfway through replacing the active collision set.
function* localScene(scene,x,z,y,r,under,exterior){
 const sources=[],fragile=new Map(),parts=[],meshes=[]
 let vertices=[],offset=0
 function flush(){
  if(!vertices.length)return
  const bvh=tree(vertices,true)
  parts.push({bvh,offset,box:bvh.geometry.boundingBox})
  offset+=vertices.length/9
  vertices=[]
 }
 function nearby(){
  const dx=sphere.center.x-x,dz=sphere.center.z-z,range=sphere.radius+r*1.42
  return dx*dx+dz*dz<=range*range
 }
 function visit(o){
  // The exterior contains surface scenery only, even when a portal exposes it.
  if(!o.visible||under&&o===exterior)return
  if(o.isMesh&&o.userData.solid&&(!under||o.userData.bore===under)&&live(o,scene)){
   const g=o.isInstancedMesh?o:o.geometry
   if(!g.boundingSphere)g.computeBoundingSphere()
   o.updateWorldMatrix(true,false)
   sphere.copy(g.boundingSphere).applyMatrix4(o.matrixWorld)
   if(Math.abs(sphere.center.y-y)<=sphere.radius+r&&nearby())meshes.push(o)
  }
  // Snapshot child references before yielding. Streaming can detach or
  // append siblings during a refresh, so a live child index can skip walls.
  for(let i=o.children.length-1;i>=0;i--)stack.push(o.children[i])
 }
 const stack=[scene]
 let scanned=0
 while(stack.length){
  visit(stack.pop())
  if(++scanned%192===0)yield
 }
 yield
 for(const o of meshes){
  if(!live(o,scene))continue
  const first=offset+vertices.length/9
  const geo=o.geometry
  if(o.isInstancedMesh){
   if(!geo.boundingSphere)geo.computeBoundingSphere()
   for(let i=0;i<o.count;i++){
    o.getMatrixAt(i,instance)
    matrix.multiplyMatrices(o.matrixWorld,instance)
    sphere.copy(geo.boundingSphere).applyMatrix4(matrix)
    if(nearby())
     collect(o,vertices,matrix,x,z,r,y,false,fragile,i,0,Infinity,offset)
    if(vertices.length>=5400){flush();yield}
    else if((i&511)===511)yield
   }
  }else{
   const n=geo.index?.count??geo.attributes.position.count
   for(let i=0;i<n;i+=2304){
    collect(o,vertices,o.matrixWorld,x,z,r,y,false,fragile,null,i,i+2304,offset)
    if(vertices.length>=5400)flush()
    yield
   }
  }
  if(offset+vertices.length/9>first)sources.push({first,mesh:o})
 }
 flush()
 return {parts,sources,fragile}
}

// Wheel positions and radius are shared with the coupe in vehicles.js.
// Sample the tyre's circular envelope to start lifting before the axle
// reaches the vertical face. Curb energy loss is paid only on the way up.
export function tyreContact(surface,p,under,dt,probe){
 const patches=p.patches??=[0,0,0,0]
 if(p.flight?.air){
  p.lift=p.pitch=p.roll=p.wet=0
  return patches.fill(0)
 }
 const s=Math.sin(p.ang),c=Math.cos(p.ang)
 const bus=p.kind==='bus',radius=p.spec?.radius??(bus?.465:p.kind?.336:.351)
 const half=p.spec?.track??(bus?1.146:p.kind?.839:.863)
 const front=p.spec?.front??(bus?3.3:p.kind?1.49:1.46),rear=p.spec?.rear??(bus?-3.3:p.kind?-1.46:-1.43)
 let rise=0,grass=0,wet=0
 for(let i=0;i<4;i++){
  const u=i<2?front:rear,v=i%2?half:-half
  const x=p.x+s*u+c*v,z=p.z-c*u+s*v
  let h=under?0:surface.heightAt(x,z)
  if(h==null){wet++;h=0}
  if(h===.145)grass++
  const off=radius*.55,drop=radius-Math.sqrt(radius*radius-off*off)
  if(!under){
   const support=(x,z)=>Math.max(surface.heightAt(x,z)??0,probe?.(x,z,radius)??0)
   h=Math.max(h,probe?.(x,z,radius)??0,support(x+s*off,z-c*off)-drop,support(x-s*off,z+c*off)-drop)
  }
  rise+=Math.max(0,h-patches[i])
  patches[i]=h
 }
 const [fl,fr,rl,rr]=patches
 const lift=(fl+fr+rl+rr)/4,blend=1-Math.exp(-dt*32)
 p.lift=(p.lift||0)+(lift-(p.lift||0))*blend
 p.pitch=(p.pitch||0)+((fl+fr-rl-rr)/(2*(front-rear))-(p.pitch||0))*blend
 p.roll=(p.roll||0)+((fr+rr-fl-rl)/(4*half)-(p.roll||0))*blend
 if(!p.kind){
  const speed=Math.abs(p.v)
  const loss=Math.min(speed*.085,9.81*rise/(4*Math.max(1,speed)))
  p.v=Math.sign(p.v)*(speed-loss)*Math.exp(-dt*grass*.045)
  p.wet=wet
 }
 return patches
}

export function contactWorld(scene,hero,surface,{onContact,onStrike,exterior}={}){
 let fragile=new Map(),sources=[],pending,faceBase=0
 const point=new T.Vector3(),origin=new T.Vector3(0,.82,0)
 let struck,contacts,overlap
 const wallContact=new WeakMap()
 const bodies=new Map([['player',chassis(hero)]])
 const normal=new T.Vector3(),ray=new T.Ray()
 let world,lastX=Infinity,lastZ=Infinity,lastTube=false
 function refresh(x,z,under,force=false,edge,budget=Infinity){
  const tube=edge?.r.bore||under
  const distance=Math.hypot(x-lastX,z-lastZ)
  // A warp or a layer change cannot use the previous set for even one tick.
  if(force||tube!==lastTube||distance>18){
   // An overdue incremental rebuild is still useful when its centre is
   // nearby. Finish it instead of throwing its work away and starting over.
   if(force||tube!==lastTube||!pending||Math.hypot(x-pending.x,z-pending.z)>10){
    pending?.job.return()
    pending=null
   }
   budget=Infinity
  }else if(!pending&&distance<10)return
  const deadline=performance.now()+budget
  if(!pending){
   const y=(edge?floorFor(edge):under?boreHeight:height)(x,z)
   pending={x,z,job:localScene(scene,x,z,y,35,tube,exterior)}
  }
  do{
   const step=pending.job.next()
   if(step.done){
    ;({parts:world,sources,fragile}=step.value)
    lastX=pending.x;lastZ=pending.z;lastTube=tube
    pending=null
    return
   }
  }while(performance.now()<deadline)
 }
 // Transform only nearby triangles into the frame of the coachwork.
 // Large pavement triangles below the sill are rejected before a mesh walk.
 const inverse=new T.Matrix4(),bounds=new T.Box3(),local=new ExtendedTriangle()
 let carTree
 const narrow={
  intersectsBounds:box=>box.intersectsTriangle(local),
  intersectsTriangle:face=>face.intersectsTriangle(local)
 }
 // Use the original face index, including for indirect BVHs. Streamed
 // tiles and broken street furniture can disappear between rebuilds.
 function visibleSource(index){
  if(fragile.get(index)?.broken)return null
  let lo=0,hi=sources.length
  while(lo+1<hi){
   const mid=(lo+hi)>>1
   if(sources[mid].first>index)hi=mid
   else lo=mid
  }
  const mesh=sources[lo]?.mesh
  return mesh&&live(mesh,scene)?mesh:null
 }
 function firstVisibleHit(limit){
  let next=null
  for(const {bvh,box,offset} of world){
   if(!ray.intersectsBox(box))continue
   const hit=bvh.raycastFirst(ray,T.DoubleSide,0,limit)
   if(!hit)continue
   if(visibleSource(hit.faceIndex+offset)){next=hit;limit=hit.distance;continue}
   for(const h of bvh.raycast(ray,T.DoubleSide,0,limit))
    if(h.distance<=limit&&visibleSource(h.faceIndex+offset)){next=h;limit=h.distance}
  }
  return next
 }
 const test={
  intersectsBounds:box=>bounds.intersectsBox(box),
  intersectsTriangle:(wall,index)=>{
   index+=faceBase
   const item=fragile.get(index)
   if(item?.broken)return false
   local.a.copy(wall.a).applyMatrix4(inverse)
   local.b.copy(wall.b).applyMatrix4(inverse)
   local.c.copy(wall.c).applyMatrix4(inverse)
   local.needsUpdate=true
   if(!carTree.geometry.boundingBox.intersectsTriangle(local)||!carTree.shapecast(narrow))return false
   const mesh=visibleSource(index)
   if(!mesh)return false
   if(overlap){
    // The shell may be wider after repair, or a newly loaded barrier
    // may have appeared while the suspension was settling.
    if(overlap.allowed)return !overlap.allowed.has(mesh)
    overlap.sources.add(mesh)
    wall.getNormal(normal)
    const h=Math.hypot(normal.x,normal.z)
    if(h>.5){
     const side=normal.x*(pose.x-wall.a.x)+normal.z*(pose.z-wall.a.z)
     const f=(Math.sign(side)||1)/h
     overlap.add(normal.x*f,normal.z*f)
    }else{
     point.set(pose.x,neutral.position.y,pose.z)
     wall.closestPointToPoint(point,point)
     overlap.add(pose.x-point.x,pose.z-point.z)
    }
    return false
   }
   if(contacts){
    wall.getNormal(normal)
    const horizontal=Math.hypot(normal.x,normal.z)
    if(horizontal<.5)return false
    const nx=normal.x/horizontal,nz=normal.z/horizontal
    local.closestPointToPoint(origin,point)
    contacts.push({nx,nz,plane:nx*wall.a.x+nz*wall.a.z,point:point.clone()})
    return false
   }
   onContact?.(mesh,[wall.a.toArray(),wall.b.toArray(),wall.c.toArray()],pose)
   struck=item
   local.closestPointToPoint(origin,point)
   return true
  }
 }
 function coachwork(p){
  const kind=p.kind||'player'
  if(!bodies.has(kind))bodies.set(kind,chassis(p.model))
  return bodies.get(kind)
 }
 const pair={intersectsTriangles:(a,b)=>a.intersectsTriangle(b)}
 function touching(a,b){
  const first=coachwork(a),second=coachwork(b)
  seat(neutral,a,!!a.e?.r.tunnel)
  neutral.updateMatrix()
  inverse.copy(neutral.matrix).invert()
  seat(neutral,b,!!b.e?.r.tunnel)
  neutral.updateMatrix()
  inverse.multiply(neutral.matrix)
  return first.bvhcast(second,inverse,pair)
 }
 const pose={}
 function blocked(p,x,z,angle,under){
  struck=undefined
  if(!world)return false
  const body=coachwork(p)
  if(!body)return false
  Object.assign(pose,{x,z,ang:angle,e:p.e,kind:p.kind,spec:p.spec,pitch:p.pitch,roll:p.roll,lift:p.lift,flight:p.flight})
  seat(neutral,pose,under)
  neutral.updateMatrix()
  carTree=body
  inverse.copy(neutral.matrix).invert()
  bounds.copy(body.geometry.boundingBox).applyMatrix4(neutral.matrix)
  for(const part of world){
   if(!bounds.intersectsBox(part.box))continue
   faceBase=part.offset
   if(part.bvh.shapecast(test))return true
  }
  return false
 }
 // A tyre can roll onto a surface within reach below its axle. A taller
 // obstruction has to clear the bumper and chassis before it reaches a tyre.
 function probe(x,z,radius){
  if(!world)return 0
  const base=height(x,z)
  ray.origin.set(x,base+radius,z)
  ray.direction.set(0,-1,0)
  const hit=firstVisibleHit(radius)
  return hit?radius-hit.distance:0
 }
 // Only resolve an existing overlap. Sweep away from the contacted faces,
 // stopping at the first clear pose. Never cross a second wall to escape.
 function separate(p,from,under,previous,attempt){
  const {x,z,ang}=from,sources=new Set(),directions=[]
  function add(a,b){
   const l=Math.hypot(a,b)
   if(l<1e-6||directions.some(([u,v])=>a*u+b*v>.995*l))return
   directions.push([a/l,b/l])
  }
  try{
   overlap={sources,add}
   blocked(p,x,z,ang,under)
   // A mirror or a detached bumper can sit on the far side of a
   // thin face even when the chassis is clear. Only release it in
   // the requested direction if the vehicle is already moving away.
   const caught=!sources.size
   if(caught){
    if(!attempt)return false
    blocked(p,attempt.x,attempt.z,ang,under)
    if(!sources.size)return false
   }
   const [a,b]=directions.reduce(([ax,az],[u,v])=>[ax+u,az+v],[0,0])
   add(a,b)
   if(previous)add(-previous.nx,-previous.nz)
   if(!directions.length)return false
   const paths=directions.filter(([u,v])=>{
    if(u*a+v*b< -1e-5)return false
    if(!caught)return true
    const dx=attempt.x-x,dz=attempt.z-z
    return u*dx+v*dz>.25*Math.hypot(dx,dz)&&a*dx+b*dz>0
   })
   // Checking in order of distance gives the smallest correction, including
   // at corners. The limit covers the maximum visual crumple depth.
   for(let i=1;i<=32&&paths.length;i++){
    for(let j=paths.length-1;j>=0;j--){
     const [u,v]=paths[j],sx=x+i*.025*u,sz=z+i*.025*v
     overlap={allowed:sources}
     if(blocked(p,sx,sz,ang,under)){paths.splice(j,1);continue}
     overlap=undefined
     if(blocked(p,sx,sz,ang,under))continue
     // Avoid accepting a narrow gap between the bumper and the body.
     if(blocked(p,sx+.015*u,sz+.015*v,ang,under)||blocked(p,sx+.045*u,sz+.045*v,ang,under))continue
     p.x=sx;p.z=sz;p.ang=ang
     p.v=p.side=p.spin=p.slip=p.reverseWait=0
     wallContact.delete(p)
     return true
    }
   }
   return false
  }finally{overlap=undefined}
 }
 function move(p,from,under,dt){
  const contact=wallContact.get(p)
  // While scraping, a held turn into the wall can undo the heading
  // correction on the very next frame. Limit only that inward rotation.
  // Steering away and reversing remain free, and the swept test still
  // checks the actual body at every step.
  if(contact&&!p.kind&&contact.age<.065&&Math.abs(p.v)>2){
   const into=a=>Math.sign(p.v)*(Math.sin(a)*contact.nx-Math.cos(a)*contact.nz)
   const prior=into(from.ang)
   if(prior>=0&&prior<.55&&into(p.ang)>prior)p.ang=from.ang
  }
  const dx=p.x-from.x,dz=p.z-from.z,da=wrap(p.ang-from.ang)
  const distance=Math.hypot(dx,dz)+Math.abs(da)*p.len/2
  // Travel well under a tyre radius per test even for a crash displacement.
  const steps=Math.max(1,Math.ceil(distance/.14))
  let x=from.x,z=from.z,ang=from.ang,impact=0
  const recent=wallContact.get(p)
  if(recent){
   recent.age+=dt
   if(recent.age>=.16)wallContact.delete(p)
  }
  for(let i=1;i<=steps;i++){
   const u=i/steps,tx=from.x+dx*u,tz=from.z+dz*u,ta=from.ang+da*u
   let obstruction=blocked(p,tx,tz,ta,under)
   while(obstruction&&struck){
    const item=struck
    const loss=fell(item,p)
    if(!item.broken)break
    if(!p.kind)onStrike?.(loss,point,item.type)
    obstruction=blocked(p,tx,tz,ta,under)
   }
   if(!obstruction){x=tx;z=tz;ang=ta;continue}
   let where=point.clone()
   if(i===1&&!p.kind){
    // A damaged vehicle that already intersects the scene would reject even
    // the first millimetre of reverse travel and keep reporting impacts.
    if(separate(p,from,under,recent,Math.abs(p.v)<2?{x:tx,z:tz}:null))return 0
    // At parking speed the outer corner may swing into the rail before
    // the tyres can pull clear. Unwind just that blocked steering step.
    if(Math.abs(p.v)<2&&Math.abs(da)>1e-8){
     const s=Math.sin(ang),c=Math.cos(ang),travel=(tx-x)*s-(tz-z)*c
     const sx=x+s*travel,sz=z-c*travel
     if(Math.abs(travel)>1e-6&&!blocked(p,sx,sz,ang,under)){
      x=sx;z=sz;p.steer=p.spin=p.side=0
      break
     }
    }
   }
   const previous=wallContact.get(p)
   const faces=[]
   contacts=faces
   blocked(p,tx,tz,ta,under)
   // A low barrier can touch the underside at its upper edge first.
   // Inspect the next rejected pose for the upright face at that edge.
   if(!faces.length)blocked(p,tx+(tx-x),tz+(tz-z),ta+wrap(ta-ang),under)
   contacts=undefined
   let nx=0,nz=0,best=-Infinity
   for(const face of faces){
    // Two neighboring wall sections can both have a cap at their seam.
    // Opposed faces on the same plane are inside the joined sections.
    if(faces.some(other=>face.nx*other.nx+face.nz*other.nz<-.9999&&
       Math.abs(face.plane+other.plane)<.00025))continue
    const separation=face.plane-face.nx*x-face.nz*z
    const sign=Math.sign(separation)||Math.sign(face.nx*dx+face.nz*dz)||1
    const fx=sign*face.nx,fz=sign*face.nz
    const into=fx*dx+fz*dz
    const continuity=previous&&fx*previous.nx+fz*previous.nz>.98
    const score=into+(continuity?Math.hypot(dx,dz):0)
    if(score<=best)continue
    best=score;nx=fx;nz=fz;where=face.point
   }
   const s=Math.sin(p.ang+(p.slip||0)),c=Math.cos(p.ang+(p.slip||0))
   let vx=p.kind?p.vx:s*p.v+c*(p.side||0),vz=p.kind?p.vz:-c*p.v+s*(p.side||0)
   const before=Math.hypot(vx,vz)
   if(!nx&&!nz&&previous&&previous.age<.12){nx=previous.nx;nz=previous.nz}
   if(!nx&&!nz){
    const length=Math.hypot(dx,dz)
    if(length){nx=dx/length;nz=dz/length}
   }
   const closing=vx*nx+vz*nz
   const inward=closing>1e-6?closing:0
   vx-=nx*inward;vz-=nz*inward
   const tangential=Math.hypot(vx,vz)
   const slide=tangential>=Math.max(.04,.055*before)
   let pinned=false
   if(slide){
    // The tangential route starts from the last clear pose and is swept
    // in the same increments as the approach, including any steering.
    const remainingX=p.x-x,remainingZ=p.z-z
    const into=Math.max(0,remainingX*nx+remainingZ*nz)
    const alongX=remainingX-nx*into,alongZ=remainingZ-nz*into
    const startX=x,startZ=z,startAngle=ang
    const tangent=Math.atan2(vx,-vz)+(p.v<0?Math.PI:0)
    const turn=wrap(tangent-ang)
    const correction=p.kind||Math.abs(turn)>Math.PI/3?0:turn*(1-Math.exp(-dt*12))
    const slices=Math.max(1,Math.ceil((Math.hypot(alongX,alongZ)+Math.abs(correction)*p.len/2)/.14))
    for(let j=1;j<=slices;j++){
     const t=j/slices,sx=startX+alongX*t,sz=startZ+alongZ*t,sa=startAngle+correction*t
     if(correction&&!blocked(p,sx,sz,sa,under))ang=sa
     else if(blocked(p,sx,sz,ang,under)){pinned=true;break}
     x=sx;z=sz
    }
   }
   if(!slide||pinned){vx=vz=0;p.spin=0;p.slip=0}
   if(!p.kind&&inward>5&&(!slide||pinned)){
    // Let the chassis settle a few centimetres off the face on a hard
    // stop. Sweep the recoil as well, so a wall behind still stops it.
    const recoil=Math.min(.065,.0014*inward)
    for(let j=0;j<4;j++){
     const sx=x-nx*recoil/4,sz=z-nz*recoil/4
     if(blocked(p,sx,sz,ang,under))break
     x=sx;z=sz
    }
    p.reverseWait=0
   }
   const same=previous&&previous.age<.16&&previous.nx*nx+previous.nz*nz>.98
   const stopped=pinned&&tangential>.04
   impact=same&&(!stopped||previous.pinned)?0:stopped?before:inward
   wallContact.set(p,{nx,nz,age:0,pinned:stopped})
   if(!p.kind&&impact>0)onStrike?.(impact,where,'solid')
   if(p.kind){p.vx=vx;p.vz=vz;p.v=Math.hypot(vx,vz)}
   else{
    // Re-express the retained world-space velocity in the corrected heading.
    const s=Math.sin(ang+(p.slip||0)),c=Math.cos(ang+(p.slip||0))
    p.v=vx*s-vz*c;p.side=vx*c+vz*s
   }
   p.spin*=.35
   break
  }
  p.x=x;p.z=z;p.ang=ang
  tyreContact(surface,p,under||!!p.e?.r.deck,dt,probe)
  return impact
 }
 function cameraDistance(origin,direction,limit){
  if(!world)return limit
  ray.set(origin,direction)
  const hit=firstVisibleHit(limit)
  return hit?Math.max(.55,hit.distance-.22):limit
 }
 function setPlayer(model){bodies.set('player',chassis(model))}
 return {refresh,move,blocked,touching,cameraDistance,setPlayer}
}
