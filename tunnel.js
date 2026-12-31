import {inCut} from './cuttings.js'
import * as T from 'three'
import {boreHeight} from './bore.js'
import {aberdeenTubes,tubeSteps} from './aberdeen-render.js'
import {tuenMunCutting} from './tuen-mun-portal.js'

// The road's XZ survey stays in the navigation network. Hide the surface layer
// in the covered section so that grade-separated streets cannot intrude.
// A long tube has thousands of lining panels and its own sign textures.
// Load a connected bore together, before either portal can be seen.
function regionalTubes(scene,data,net,hillside){
 const groups=new Map(),loaded=new Set()
 const cutting=tuenMunCutting(data.roads)
 for(const road of data.roads){
  if(!road.regional||!road.bore)continue
  if(!groups.has(road.bore))groups.set(road.bore,{ways:[],ends:[]})
  const {ways,ends}=groups.get(road.bore)
  ways.push(road)
  for(const p of road.portals)ends.push(road.p.at(p.end?-1:0))
 }
 // Build connected bores off-scene. Keep the same completed geometry for
 // gameplay, warps and audits, even when preparation spans many frames.
 function* prepare(id,ways){
  const roads=new Set(ways)
  let n=0
  for(const r of ways)for(const [a,b] of r.p){
   for(const e of net.around(a,b))if(!e.r.tunnel)roads.add(e.r)
   if(++n%8===0)yield
  }
  const built=yield* tubeSteps(new T.Group(),{roads:[...roads]})
  const bore=built.get(id)
  bore.cuttingMouths=cutting&&new Set(bore.portals.filter(end=>cutting.hasMouth(end)))
  for(const mouth of bore.mouths.children){
   if(cutting?.hasMouth(mouth.position))mouth.visible=false
  }
  scene.add(bore.tube,bore.mouths)
  hillside.set(id,bore)
  loaded.add(id)
 }
 const pending=new Map()
 let x=Infinity,z=Infinity,queue=[]
 return (player,active,ms)=>{
  cutting?.update(scene,player)
  const deadline=performance.now()+ms
  if(Math.hypot(x-player.x,z-player.z)>=30||active&&!hillside.has(active)){
   x=player.x;z=player.z;queue=[]
   for(const [id,{ways,ends}] of groups){
    let distance=active===id?0:Infinity
    for(const [u,v] of ends)distance=Math.min(distance,Math.hypot(x-u,z-v))
    if(distance<(loaded.has(id)?650:480)){
     if(!hillside.has(id))queue.push({id,ways,distance})
     continue
    }
    pending.get(id)?.return();pending.delete(id)
    if(loaded.delete(id)){
     const {tube,mouths}=hillside.get(id)
     for(const obj of [tube,mouths]){
      obj.removeFromParent()
      obj.traverse(m=>{
       m.geometry?.dispose()
       m.material?.map?.dispose()
       m.material?.dispose()
      })
     }
     hillside.delete(id)
    }
   }
   queue.sort((a,b)=>b.distance-a.distance)
  }
  while(queue.length){
   const {id,ways,distance}=queue.at(-1)
   // Complete before the 170 m visibility range, allowing for the 30 m scan interval.
   if(distance>205&&performance.now()>=deadline)break
   const job=pending.get(id)??prepare(id,ways)
   if(job.next().done){pending.delete(id);queue.pop()}
   else pending.set(id,job)
  }
 }
}
export function crossing(scene,data,net){
 return buildCrossing(scene,data,net).update
}

export function buildCrossing(scene,data,net){
 const group=new T.Group(),mouths=new T.Group(),openings=new T.Group()
 scene.add(group,mouths)
 const originalBores=new Set(data.roads.filter(r=>r.bore&&!r.regional).map(r=>r.bore))
 const hillside=aberdeenTubes(scene,net?{roads:data.roads.filter(r=>!r.regional||originalBores.has(r.bore))}:data)
 const stream=net&&regionalTubes(scene,data,net,hillside)
 const box=new T.BoxGeometry(),matrix=new T.Matrix4(),quaternion=new T.Quaternion(),up=new T.Vector3(0,1,0)
 const buckets=new Map()
 function beam(root,x,y,z,w,h,l,ang,color,rise=0){
  quaternion.setFromAxisAngle(up,-ang)
  matrix.compose(new T.Vector3(x,y,z),quaternion,new T.Vector3(w,h,l))
  // Local +Z points back along the centerline. Shear the box so its walls
  // stay vertical and its long edges follow the road grade.
  matrix.elements[9]=rise
  let id=root.id+':'+Math.floor(z/135)
  if(!buckets.has(id))buckets.set(id,{root,items:[]})
  buckets.get(id).items.push([matrix.clone(),color])
 }
 function banner(x,z,a,y){
  const c=document.createElement('canvas');c.width=1024;c.height=192
  let ctx=c.getContext('2d');ctx.fillStyle='#d6d1bd';ctx.fillRect(0,0,1024,192)
  ctx.fillStyle='#252924';ctx.font='bold 60px Arial';ctx.textAlign='center'
  ctx.fillText('CROSS-HARBOUR TUNNEL',512,75,980);ctx.font='bold 56px sans-serif';ctx.fillText('海 底 隧 道',512,153)
  let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
  const sign=new T.Mesh(new T.PlaneGeometry(9.4,1.76),new T.MeshBasicMaterial({map:tex}))
  sign.position.set(x,y+6.5,z);sign.rotation.y=-a;mouths.add(sign)
  for(let k of [-1,1]){
   const X=x+k*1.8*Math.cos(a),Z=z+k*1.8*Math.sin(a)
   beam(mouths,X,y+5.15,Z,.92,.74,.13,a,0x06150e)
   const shape=new T.Shape;shape.moveTo(-.075,.28);shape.lineTo(.075,.28);shape.lineTo(.075,.01);shape.lineTo(.27,.01);shape.lineTo(0,-.28);shape.lineTo(-.27,.01);shape.lineTo(-.075,.01)
   let m=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:0x4aff85,side:T.DoubleSide}));m.rotation.y=-a;m.position.set(X-.095*Math.sin(a),y+5.15,Z+.095*Math.cos(a));mouths.add(m)
  }
 }
 const harbour=data.roads.filter(r=>r.tunnel&&!r.bore),harbourJoins=new Map()
 const approaches=data.roads.filter(r=>!r.tunnel&&r.en==='Cross-Harbour Tunnel')
 const approachWidths=new Map()
 for(const r of approaches)for(const p of [r.p[0],r.p.at(-1)]){
  approachWidths.set(p.join(),Math.max(approachWidths.get(p.join())||0,r.w))
 }
 const nearRoad=(r,x,z,margin)=>{
  for(let i=1;i<r.p.length;i++){
   const [ax,az]=r.p[i-1],dx=r.p[i][0]-ax,dz=r.p[i][1]-az
   const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
   if(Math.hypot(x-ax-t*dx,z-az-t*dz)<r.w/2+margin)return true
  }
  return false
 }
 const hungHing=data.roads.find(r=>r.id===1042098522)
 for(const r of harbour)for(const p of [r.p[0],r.p.at(-1)]){
  harbourJoins.set(p.join(),Math.max(harbourJoins.get(p.join())||0,r.w))
 }
 for(const r of harbour){
  for(let i=1;i<r.p.length;i++){
   let [x,z]=r.p[i-1],[X,Z]=r.p[i],len=Math.hypot(X-x,Z-z),dx=(X-x)/len,dz=(Z-z)/len,a=Math.atan2(dx,-dz)
   const width=r.w,from=harbourJoins.get(r.p[0].join()),to=harbourJoins.get(r.p.at(-1).join())
   const prior=r.p.slice(1,i).reduce((sum,p,j)=>sum+Math.hypot(p[0]-r.p[j][0],p[1]-r.p[j][1]),0)
   const following=r.p.slice(i+1).reduce((sum,p,j)=>sum+Math.hypot(p[0]-r.p[i+j][0],p[1]-r.p[i+j][1]),0)
   const startWidth=Math.max(from,approachWidths.get(r.p[0].join())||0)
   const endWidth=Math.max(to,approachWidths.get(r.p.at(-1).join())||0)
   const halfAt=t=>.68+Math.max(width,width+(startWidth-width)*Math.max(0,1-Math.max(0,prior+t)/48),width+(endWidth-width)*Math.max(0,1-Math.max(0,following+len-t)/48))/2
   const northMouth=i===1&&z<1100&&dz>0
   const southMouth=i===1&&z>2900&&dz<0
   const southJunction=hungHing&&Math.max(z,Z)>2880&&Math.min(z,Z)<2940
   const northJunction=Math.max(z,Z)>1090&&Math.min(z,Z)<1125
   const adjacentApproaches=northJunction?[...approaches,...harbour].filter(q=>q!==r&&
    q.p.every(p=>p.join()!==r.p[0].join()&&p.join()!==r.p.at(-1).join())&&
    q.p.some(([,z])=>z>1050&&z<1120)):[]
   const floor=station=>boreHeight(x+dx*station,z+dz*station)-.155
   const elevations=new Map()
   function elevation(station){
    if(!elevations.has(station))elevations.set(station,floor(station))
    return elevations.get(station)
   }
   function piece(offset,y,station,w,h,depth,color,root=group){
    // Preserve the shared northern approach and the at-grade Hung Hing
    // connection. Record the intentional openings for the enclosure audit.
    const crosses=(roads,margin)=>[-.5,0,.5].some(t=>roads.some(q=>
     nearRoad(q,x+dx*(station+depth*t)-dz*offset,z+dz*(station+depth*t)+dx*offset,margin)))
    const isOpen=y<5&&(southJunction&&Math.abs(offset)>halfAt(station)-.8&&crosses([hungHing],w/2+.3)||
     northJunction&&Math.abs(offset)>.5&&crosses(adjacentApproaches,w/2))
    const start=elevation(station-depth/2),end=elevation(station+depth/2)
    const emit=target=>beam(target,x+dx*station-dz*offset,y+(start+end)/2,z+dz*station+dx*offset,w,h,depth,a,color,start-end)
    if(!isOpen)emit(root)
    else if(root===group&&h===5.73)emit(openings)
   }
   const n=Math.max(1,Math.ceil(len/(southJunction?3:12)))
   for(let j=0;j<n;j++){
    let l=len/n,t=(j+.5)*l,base=0x605951
    const half=Math.max(halfAt(t-l/2),halfAt(t+l/2))
    // Keep Hung Hing Road clear where it crosses the landing at grade.
    // Its opening only interrupts the side lining; the slabs span the crossing.
    // Overlap slabs across the outside of bends so the water below
    // cannot show through the wedge between rotated floor sections.
    piece(0,.14,t,half*2,.12,l+.85,base)
    piece(0,5.76,t,half*2+.6,.36,l+.55,0x262727)
    for(let side of [-1,1]){
     piece(half*side,2.9,t,.27,5.73,l+.6,0xc9b898)
     piece((half-.14)*side,.78,t,.16,1.16,l+.1,0x736d5e)
     piece((half-.25)*side,.42,t,.23,.38,l+.1,0x373837)
     piece((half-.29)*side,1.33,t,.08,.12,l+.15,0xd7bf7d)
     piece((half-.16)*side,3.6,t,.05,4,.045,0x8b806e)
     for(let y=1.9;y<5.4;y+=.58)piece((half-.141)*side,y,t,.02,.015,l+.06,0xa59880)
     piece((half-.18)*side,5.15,t,.1,.22,l+.15,0x837965)
     piece((half-.24)*side,5.27,t,.16,.045,l+.1,0xffe6b8)
     piece((half-.24)*side,.93,t,.06,.042,l+.13,0x494941)
     piece((half-.55)*side,.21,t,.12,.012,l+.08,0xf9e4bd)
     piece(side*2.35,5.52,t,.22,.09,l*.46,0xffedbe)
     const divider=r.lanes===3?r.w/6:.09
     piece(side*divider,.213,t,.103,.017,l+.08,0xfff2cc)
     if(j%4===0){
      piece((half-.23)*side,2.52,t,.09,1.16,.73,side<0?0xa7442d:0x166852)
      piece((half-.29)*side,2.85,t,.04,.28,.47,0xfff6df)
      piece((half-.29)*side,2.39,t,.05,.08,.33,0x373633)
     }
    }
    piece(0,5.49,t,.23,.12,l*.96,0xf3fbff)
   }
   if(northMouth||southMouth){
    const half=halfAt(0)
    banner(x-dx*20.54,z-dz*20.54,a,floor(-20.54))
    piece(0,6.52,-20,half*2+1.8,1.87,.95,0xc7c4b6,mouths)
    for(let side of [-1,1]){
     for(let pos=0;pos>=-20;pos-=5)piece(side*(half+.43),3.6,pos,.9,pos===0||pos===-20?7.3:5.1,.86,0xbcb7a6,mouths)
     for(let i=0;i<6;i++)piece(side*half,1.1,-i*2.5,.4,2.1,2.56,0x99958a,mouths)
    }
    piece(0,6.52,.41,half*2+1.8,1.87,1.28,0xc7c4b6,mouths)
    for(let i=1;i<5;i++)piece(0,5.95,-i*5,half*2+1.6,.44,.8,0x9d9f99,mouths)
   }
  }
 }
 const mat=new T.MeshBasicMaterial()
 for(let {root,items} of buckets.values()){
  const batch=new T.InstancedMesh(box,mat,items.length)
  items.forEach(([m,c],i)=>{batch.setMatrixAt(i,m);batch.setColorAt(i,new T.Color(c))})
  batch.userData.solid=true
  batch.userData.bore=true
  root.add(batch)
 }
 // Keep exterior scenery on the far side of the nearest portal.
 // The original harbour tubes have short, open at-grade junctions.
 const entries=[]
 for(const [id,{portals,tube}] of hillside){
  const leading=data.roads.filter(r=>r.bore===id)
  if(!leading.some(r=>r.en==='Western Harbour Crossing'||r.en==='Eastern Harbour Crossing'))continue
  for(const end of portals){
   const road=leading.find(r=>r.p[0][0]===end.x&&r.p[0][1]===end.z)
   // Exclude the short, separate Eastern underpass where both ends
   // are visible from the approach.
   if(end.entry&&road&&portals.some(b=>Math.hypot(b.x-end.x,b.z-end.z)>1000))
    entries.push({end,tube,id,width:1.22+Math.max(road.w,road.en==='Eastern Harbour Crossing'?
      data.roads.find(r=>r.id===end.approach)?.w||0:0)})
  }
 }
 const harbourEnds=[{x:1092,z:1119,dx:0,dz:1},{x:1344,z:2891,dx:0,dz:-1}]
 function update(p,n,world,traffic,ms=Infinity){
  const under=!!n?.e.r.tunnel
  const active=n?.e.r.bore
  stream?.(p,active,ms)
  const selected=hillside.get(active)
  const outside=!under||!!inCut(selected?.cuts,p)
  world.userData.inCut=under&&outside
  world.userData.exitThroat=null
  const core=(selected?.restored&&!outside)||(under&&!active&&p.z>1119&&p.z<2891)
  let nearest=null,range=Infinity
  if(core)for(const end of selected?.portals??harbourEnds){
   const d=Math.hypot(p.x-end.x,p.z-end.z)
   // In a short bore both mouths can be in range. Prioritise daylight
   // ahead, rather than projecting the entrance into the exit.
   const ahead=(end.x-p.x)*Math.sin(p.ang)-(end.z-p.z)*Math.cos(p.ang)
   const score=d+(ahead<0&&d>25?400:0)
   if(d<360&&score<range){range=score;nearest=end}
  }
  world.userData.entrance=outside&&entries.find(({end})=>{
   const x=end.x-p.x,z=end.z-p.z,along=x*end.dx+z*end.dz
   return along>=0&&along<80&&Math.abs(x*end.dz-z*end.dx)<12&&
    Math.sin(p.ang)*end.dx-Math.cos(p.ang)*end.dz>.55
  })
  if(outside&&!world.userData.entrance&&stream){
   let best=Infinity
   for(const [id,{tube,portals}] of hillside)for(const end of portals){
    const matches=end.approach===n?.e.r.id
    // Include restored named tubes when the car is on their surveyed
    // approach, and choose the matched carriageway at parallel mouths.
    if(!matches&&!id.startsWith?.('region-'))continue
    const x=end.x-p.x,z=end.z-p.z,along=x*end.dx+z*end.dz
    const side=Math.abs(x*end.dz-z*end.dx),facing=Math.sin(p.ang)*end.dx-Math.cos(p.ang)*end.dz
    if(along<0||along>=75||side>=10||facing<=.55)continue
    const score=(matches?0:100)+along+2.5*side+4*(1-facing)
    if(score>=best)continue
    const edge=net.nodes.get(end.x+','+end.z)?.out.find(e=>e.r.bore===id&&e.dx*end.dx+e.dz*end.dz>.5)
    if(!edge)continue
    best=score
    world.userData.entrance={end,tube,id,width:1.22+(edge?.r.w||8)}
   }
  }
  // A portal is a window into a different road layer. Never show a
  // complete restored tube in the exterior pass. At parallel entrances
  // project both openings, even when the camera is on the adjoining link.
  const windows=world.userData.tunnelWindows??=[]
  windows.length=0
  const entrance=world.userData.entrance
  if(entrance)windows.push(entrance)
  world.userData.portal=nearest
  world.userData.entryThroat=selected?.restored&&nearest&&range<26?
   {end:nearest,tube:selected.tube,id:active,width:2*nearest.half}:null
  world.visible=!core
  group.visible=under&&!outside||n?.e.r.en==='Cross-Harbour Tunnel'||(Math.abs(p.x-1090)<13&&Math.abs(p.z-1092)<50)||(Math.abs(p.x-1330)<16&&Math.abs(p.z-2917)<50)
  for(const [id,{tube,mouths,portals,restored,cuttingMouths,cuts}] of hillside){
   const inside=id===active&&!outside
   const close=!core&&portals.some(end=>Math.hypot(p.x-end.x,p.z-end.z)<(restored&&!cuttingMouths?.has(end)?125:170))
   tube.visible=inside||!restored&&close
   mouths.visible=inside||close||!!cuts&&!core&&portals.some(end=>Math.hypot(p.x-end.x,p.z-end.z)<570)
   if(restored&&close&&outside){
    for(const end of portals){
     const x=end.x-p.x,z=end.z-p.z,d=x*end.dx+z*end.dz
     // An exiting bus can be outdoors with the chase camera still in
     // the bore. Keep that throat available until the boom has cleared.
     if(d>=0&&d<26&&Math.abs(x*end.dz-z*end.dx)<end.half&&
       (active===id||end.approach===n?.e.r.id)&&
       Math.sin(p.ang)*end.dx-Math.cos(p.ang)*end.dz<-.45)
      world.userData.exitThroat={end,tube,mouths}
     if(entrance?.end===end)continue
     if(d< -5||d>122||Math.abs(x*end.dz-z*end.dx)>Math.max(20,d*1.25))continue
     if(Math.sin(p.ang)*x-Math.cos(p.ang)*z< -12)continue
     windows.push({end,tube,id,width:2*end.half,distance:x*x+z*z})
    }
   }
   if(tube.visible){
    for(const mesh of tube.children){
     if(mesh.userData.exterior)mesh.visible=id!==active&&!mesh.userData.concealed
     else if(mesh.userData.concealed)mesh.visible=id===active
    }
   }
   if(mouths.visible)for(const portal of mouths.children){
    if(portal.userData.recessed)portal.visible=inside&&!cuttingMouths?.has(portals[mouths.children.indexOf(portal)])
    if(portal.visible)for(const mesh of portal.children){
     if(mesh.userData.backfill)mesh.visible=!inside&&!mesh.userData.concealed
     else if(mesh.userData.concealed)mesh.visible=inside
    }
   }
  }
  if(windows.length>2){
   windows.sort((a,b)=>(a.distance??-1)-(b.distance??-1))
   windows.length=2
  }
  const throughGlass=world.userData.portalTraffic??=[]
  throughGlass.length=0
  for(const q of traffic.cars){
   const {model,e:{r}}=q
   model.userData.projected=false
   model.userData.trafficBore=r.bore
   model.userData.streetCar=!r.tunnel
   if(r.bore){
    const bore=hillside.get(r.bore)
    const open=inCut(bore?.cuts,q)
    if(open)model.userData.streetCar=true
    model.visible=!!bore?.tube.visible||!!(outside&&open)
    if(!model.visible&&windows.some(w=>w.id===r.bore)){
     // Seat the vehicle normally, but only draw it through its own mouth.
     model.userData.projected=true
     throughGlass.push(model)
     model.visible=true
    }
   }else model.visible=r.tunnel?group.visible:!core||!!nearest&&
    (q.x-nearest.x)*nearest.dx+(q.z-nearest.z)*nearest.dz<0
  }
  return under
 }
 return {group,hillside,openings,update}
}

// Clip the exterior to the mouth using the camera's near plane. Changing
// renderer.clippingPlanes on entry compiles a second set of city shaders.
const clip=new T.Plane(),corner=new T.Vector4(),original=new T.Matrix4()
const view=new T.Matrix4(),frustum=new T.Frustum(),opening=new T.Sphere()
function seesOutside(camera,{x,y,z,dx,dz}){
 camera.updateMatrixWorld()
 const m=camera.matrixWorld.elements
 // A chase camera can still be outdoors when the front wheels cross.
 // Looking into the bore, the entrance is behind the player.
 if(m[8]*dx+m[10]*dz<-.8&&(camera.position.x-x)*dx+(camera.position.z-z)*dz>=0)return false
 opening.center.set(x,(y??boreHeight(x,z))+2.55,z)
 opening.radius=18
 view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 return frustum.setFromProjectionMatrix(view).intersectsSphere(opening)
}

function clipExterior(camera,{x,z,dx,dz}){
 clip.normal.set(-dx,0,-dz)
 clip.constant=x*dx+z*dz+.16
 clip.applyMatrix4(camera.matrixWorldInverse)
 // When the chase camera is still on the approach, keep the strip
 // of road between the camera and the lining. Clip at its far end.
 const entering=clip.constant>camera.near&&clip.normal.z>0
 if(!entering&&clip.constant>=-camera.near)return
 const sign=entering?-1:1
 // Lengyel oblique projection. The opposite clip-space corner stays
 // on the far plane. This also culls exterior tiles behind the mouth.
 const n=clip.normal
 corner.set(Math.sign(n.x),Math.sign(n.y),sign,1).applyMatrix4(camera.projectionMatrixInverse)
 const dot=n.x*corner.x+n.y*corner.y+n.z*corner.z+clip.constant*corner.w
 if(dot<=1e-5)return
 const a=sign*2/dot,m=camera.projectionMatrix.elements
 m[2]=n.x*a;m[6]=n.y*a;m[10]=n.z*a+sign;m[14]=clip.constant*a
 camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
 return entering
}

export function renderCrossing(renderer,scene,camera,world){
 // The driver's front axle and the camera can be on different sides
 // of the gate. Keep the full skyline beside the opening until the
 // camera actually crosses it. Only project the pixels inside the rim.
 const entry=world.userData.entryThroat
 if(entry){
  const {x,z,dx,dz}=entry.end
  if((camera.position.x-x)*dx+(camera.position.z-z)*dz<-.01){
   const hidden=[]
   const old=world.visible,visible=entry.tube.visible
   try{
    for(const obj of scene.children){
     if(!obj.visible||obj.userData.trafficBore!==entry.id||obj.userData.streetCar)continue
     obj.visible=false
     hidden.push(obj)
    }
    entry.tube.visible=false
    world.visible=true
    renderer.render(scene,camera)
    for(const obj of hidden)obj.visible=true
    drawEntrance(renderer,scene,camera,entry,world.userData.driver)
    return
   }finally{
    for(const obj of hidden)obj.visible=true
    entry.tube.visible=visible
    world.visible=old
   }
  }
 }
 const exit=world.userData.exitThroat
 if(exit){
  const {x,y,z,dx,dz,half}=exit.end
  const a=camera.position.x-x,b=camera.position.z-z
  if(a*dx+b*dz>0&&Math.abs(a*dz-b*dx)<half&&Math.abs(camera.position.y-y)<6){
   const hidden=[]
   exit.mouths.traverseVisible(obj=>{if(obj.userData.backfill)hidden.push(obj)})
   for(const obj of hidden)obj.visible=false
   exit.tube.visible=true
   world.visible=false
   try{return renderLayers(renderer,scene,camera,world,exit.end)}
   finally{
    exit.tube.visible=false
    world.visible=true
    for(const obj of hidden)obj.visible=true
   }
  }
 }
 return renderLayers(renderer,scene,camera,world,world.userData.portal)
}

function renderLayers(renderer,scene,camera,world,end){
 if(!end||!seesOutside(camera,end)){
  const traffic=world.userData.portalTraffic
  if(!traffic?.length)renderer.render(scene,camera)
  else try{
   for(const car of traffic)car.visible=false
   renderer.render(scene,camera)
  }finally{for(const car of traffic)car.visible=true}
  for(const portal of world.userData.tunnelWindows||[])drawEntrance(renderer,scene,camera,portal)
  return
 }
 const hidden=[],streetCars=[],clear=renderer.autoClear,background=scene.background
 const sky=scene.userData.sky,skyVisible=sky?.visible
 original.copy(camera.projectionMatrix)
 const restore=()=>{
  for(const o of hidden)o.visible=true
  world.visible=false
  if(sky)sky.visible=skyVisible
  camera.projectionMatrix.copy(original)
  camera.projectionMatrixInverse.copy(original).invert()
 }
 try{
  const entering=clipExterior(camera,end)
  for(const o of scene.children)if(o.visible&&o!==world&&!o.isLight&&(o!==sky||entering)){
   // Exterior traffic needs the depth buffer of the street pass.
   // Drawing it after clearDepth shows other levels through the ramp.
   if(o.userData.streetCar){streetCars.push(o);continue}
   o.visible=false;hidden.push(o)
  }
  world.visible=true
  renderer.render(scene,camera)
  restore()
  for(const car of streetCars)car.visible=false
  // At an entrance the approach still needs to occlude any lining
  // below the road. At an exit the near plane lies beyond the car.
  if(!entering){
   renderer.clearDepth()
   if(sky)sky.visible=false
  }
  renderer.autoClear=false
  scene.background=null
  renderer.render(scene,camera)
 }finally{
  restore()
  for(const car of streetCars)car.visible=true
  scene.background=background
  renderer.autoClear=clear
 }
}

// A camera outside the bore can see water and buildings through its
// entrance. Project the lined interior onto the opening, depth-tested
// against the exterior, so the player and traffic in front still occlude it.
let target,windowMesh
const distantOpening=new T.Color(0x8b999f)
const projected=new T.Vector3()
function drawEntrance(renderer,scene,camera,{end,tube,id,width},driver){
 const {dx,dz,x,y,z}=end
 width=end.half?2*end.half:width
 if((x-camera.position.x)*dx+(z-camera.position.z)*dz<=0)return
 // Limit fragment work to the actual opening. If the camera straddles
 // the opening plane, conservatively keep the full target.
 let left=1,right=0,bottom=1,top=0
 view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 for(const u of [-width/2,width/2])for(const h of [0,5.1]){
  projected.set(x+dz*u-dx*.05,y+h,z-dx*u-dz*.05).applyMatrix4(view)
  if(projected.z>1||projected.z< -1){left=bottom=0;right=top=1}
  const a=.5+.5*projected.x,b=.5+.5*projected.y
  left=Math.min(left,a);right=Math.max(right,a);bottom=Math.min(bottom,b);top=Math.max(top,b)
 }
 if(left>=right||bottom>=top)return
 if(!target){
  target=new T.WebGLRenderTarget(768,432)
  const mat=new T.ShaderMaterial({
   uniforms:{interior:{value:target.texture},span:{value:0}},side:T.DoubleSide,
   vertexShader:`varying vec4 screen; varying vec2 aperture;
   void main(){aperture=uv;screen=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=screen;}`,
   fragmentShader:`uniform sampler2D interior; uniform float span; varying vec2 aperture;
   varying vec4 screen;
   void main(){
    float h=aperture.y*5.1;
    float inset=max(0.,min(0.48,(h-3.95)*0.48/0.99))+max(0.,(h-4.94)*0.77/0.51);
    if(min(aperture.x,1.-aperture.x)*span<inset)discard;
    gl_FragColor=texture2D(interior,screen.xy/screen.w*.5+.5);
    float jamb=min(aperture.x,1.-aperture.x)*span-inset;
    float clearance=min(jamb,min(h,5.1-h));
    gl_FragColor.rgb*=.57+.43*smoothstep(.0,.58,clearance);
    #include <colorspace_fragment>
   }`})
  windowMesh=new T.Mesh(new T.PlaneGeometry(),mat)
 }
 const tubeVisible=tube.visible,background=scene.background
 const hidden=[],revealed=[],prior=renderer.getRenderTarget(),clear=renderer.autoClear
 try{
  tube.visible=true
  for(const obj of scene.children){
   if(!obj.visible||obj===tube||obj===driver||obj.isLight)continue
   if(obj.userData.trafficBore===id&&(obj.userData.projected||driver&&!obj.userData.streetCar))continue
   hidden.push(obj);obj.visible=false
  }
  for(const mesh of tube.children)if(!mesh.visible&&!mesh.userData.exterior){mesh.visible=true;revealed.push(mesh)}
  const limit=Math.min(1440,Math.max(renderer.domElement?.width||768,renderer.domElement?.height||432))
  target.setSize(Math.min(limit,Math.round(limit*camera.aspect)),Math.min(limit,Math.round(limit/camera.aspect)))
  const w=target.width,h=target.height
  const l=Math.max(0,Math.floor(left*w)-2),b=Math.max(0,Math.floor(bottom*h)-2)
  target.scissor.set(l,b,Math.min(w,Math.ceil(right*w)+2)-l,Math.min(h,Math.ceil(top*h)+2)-b)
  target.scissorTest=true
  renderer.setRenderTarget(target)
  scene.background=distantOpening
  renderer.render(scene,camera)
  renderer.setRenderTarget(prior)
  renderer.autoClear=false
  windowMesh.position.set(x-dx*.05,y+2.55,z-dz*.05)
  windowMesh.rotation.y=Math.atan2(-dx,-dz)
  windowMesh.material.uniforms.span.value=width
  windowMesh.scale.set(width,5.1,1)
  renderer.render(windowMesh,camera)
 }finally{
  renderer.setRenderTarget(prior)
  renderer.autoClear=clear
  for(const obj of hidden)obj.visible=true
  scene.background=background
  tube.visible=tubeVisible
  for(const mesh of revealed)mesh.visible=false
 }
}
