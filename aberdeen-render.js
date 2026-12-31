import {openCut,buildCut,portalShell} from './cuttings.js'
import {mergePaint} from './lane-drops.js'
import {signContext} from './mobile-profile.js'
import {laneAxis,widening,extraDividers} from './lane-transitions.js'
import * as T from 'three'
import {aberdeenAlignment} from './aberdeen.js'
import {height} from './elevation.js'
import {ConvexHull} from 'three/addons/math/ConvexHull.js'

const portalLabels=new Map(),laneLamps=new Map()
export function aberdeenTubes(scene,data){
 const job=tubeSteps(scene,data)
 let step
 do{step=job.next()}while(!step.done)
 return step.value
}
export function* tubeSteps(scene,data){
 let work=0
 const roots=new Map(),material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 // The lining is unlit geometry. Simulate diffuse strips and lower wall
 // bounce in linear light, using the same material in the preview and bore.
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 tubePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntubePoint=position;')
  shader.fragmentShader='varying vec3 tubePoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 v=tubePoint-cameraPosition;
   float d=length(v);
   vec3 surface=abs(normalize(cross(dFdx(v),dFdy(v))));
   float wall=1.-smoothstep(.3,.85,surface.y);
   vec2 uv=vec2(dot(tubePoint.xz,vec2(surface.z,surface.x)),tubePoint.y);
   float joints=abs(fract(uv.x*.52)-.5);
   float panel=1.-smoothstep(.003,.012+fwidth(uv.x),joints);
   float lamps=smoothstep(.83,.94,outgoingLight.r);
   float ceramic=smoothstep(.22,.53,outgoingLight.r)*wall;
   float sway=.5+.5*sin(uv.x*1.17);
   vec3 tint=mix(vec3(.51,.54,.58),vec3(.25,.33,.37),ceramic);
   vec3 base=outgoingLight*tint*(.89+.11*sway-.14*panel*wall);
   base*=1.-.38*smoothstep(3.,55.,d);
   outgoingLight=mix(base,outgoingLight,lamps);
   #include <opaque_fragment>`)
 }
 const color=new T.Color(),surface=new Map()
 // Keep tunnel structure clear of street and viaduct travel envelopes.
 // Conflicting panels remain visible and solid from the tunnel side.
 const tileSize=24,streetKey=(x,z)=>x+':'+z
 for(const r of data.roads){
  if(r.tunnel)continue
  for(let i=1;i<r.p.length;i++){
   if(++work%128===0)yield
   const [x,z]=r.p[i-1],[ax,az]=r.p[i],length=Math.hypot(ax-x,az-z)
   if(!length)continue
   const dx=(ax-x)/length,dz=(az-z)/length,half=r.w/2+.2
   const e={r,i,x,z,dx,dz,length,half}
   for(let X=Math.floor((Math.min(x,ax)-half)/tileSize);X<=Math.floor((Math.max(x,ax)+half)/tileSize);X++){
    for(let Z=Math.floor((Math.min(z,az)-half)/tileSize);Z<=Math.floor((Math.max(z,az)+half)/tileSize);Z++){
     const key=streetKey(X,Z)
     if(!surface.has(key))surface.set(key,[])
     surface.get(key).push(e)
    }
   }
  }
 }
 function crossesStreet([x,y,z],approach){
  let ground
  for(const e of surface.get(streetKey(Math.floor(x/tileSize),Math.floor(z/tileSize)))||[]){
   if(e.r.id===approach)continue
   const t=(x-e.x)*e.dx+(z-e.z)*e.dz
   // A car's front and rear extend beyond the final road vertex.
   // Give a turning vehicle room on the street side of a portal.
   if(t< -2.65||t>e.length+2.65)continue
   if(Math.abs((x-e.x)*e.dz-(z-e.z)*e.dx)>e.half)continue
   ground??=height(x,z)
   const level=e.r.deck?Math.max(ground,e.r.y[e.i-1]+Math.max(0,Math.min(1,t/e.length))*(e.r.y[e.i]-e.r.y[e.i-1])):ground
   if(y>=level-.06&&y<level+4.55)return true
  }
  return false
 }
 // The two carriageways at Austin Road West share a narrow divider.
 const width=r=>r.w/2+(r.en==='Austin Road West'?.34:.64)
 const ways=data.roads.filter(r=>r.bore)
 const approaches=new Map(data.roads.filter(r=>!r.tunnel).map(r=>[r.id,r.w]))
 // Carry the approach width through mouths that gain or lose a lane.
 const apron=p=>p&&approaches.get(p.approach)/2+.64||0
 const joins=new Map(),cells=new Map(),profiles=new Map(),junctions=new Map(),nearby=new Map()
 const nearbyKey=(x,z,bore)=>bore+':'+Math.floor(x/28)+':'+Math.floor(z/28)
 const keyFor=(road,p)=>road.bore+':'+p
 const frame=(a,b)=>{
  const scale=1+Math.max(.86,a.dx*b.dx+a.dz*b.dz)
  return [(a.dz+b.dz)/scale,-(a.dx+b.dx)/scale]
 }
 for(const road of ways)for(const p of [road.p[0],road.p.at(-1)]){
  const key=keyFor(road,p)
  if(!joins.has(key))joins.set(key,[])
  joins.get(key).push(road)
 }
 const counts=new Map()
 for(const road of ways)counts.set(road.bore,(counts.get(road.bore)||0)+1)
 for(const road of ways){
  const alignment=aberdeenAlignment(road),{segments,portals,elevation,length:span}=alignment
  const half=width(road)
  function joined(point,flip,e){
   return (joins.get(keyFor(road,point))??[]).filter(r=>r!==road).map(r=>{
    const inner=point.join()===r.p[0].join()?r.p[1]:r.p.at(-2)
    const dx=inner[0]-point[0],dz=inner[1]-point[1],len=Math.hypot(dx,dz)
    return {road:r,dx:flip*dx/len,dz:flip*dz/len,half:width(r)}
   }).sort((a,b)=>b.dx*e.dx+b.dz*e.dz-a.dx*e.dx-a.dz*e.dz)
  }
  const first=segments[0],last=segments.at(-1)
  const before=joined(road.p[0],-1,first),after=joined(road.p.at(-1),1,last)
  const continuous=(links,e)=>links.length===1&&links[0].dx*e.dx+links[0].dz*e.dz>.86
  const startLink=continuous(before,first)?before[0]:null
  const endLink=continuous(after,last)?after[0]:null
  const eastern=road.en==='Eastern Harbour Crossing'
  const wideApproach=eastern||road.id===888688803
  const startWidth=Math.max(half,...before.map(q=>q.half),wideApproach?apron(portals.find(p=>p.entry)):0)
  const endWidth=Math.max(half,...after.map(q=>q.half),wideApproach?apron(portals.find(p=>!p.entry)):0)
  const profile=[
   [-half,0],[-half,3.95],[-half+.48,4.94],[-half+1.25,5.45],
   [half-1.25,5.45],[half-.48,4.94],[half,3.95],[half,0]
  ]
  const run=Math.min(22,span),hold=Math.min(5.6,run/3)
  const taper=d=>1-Math.max(0,d-hold)/(run-hold)
  const corner=(a,b)=>Math.min(1.45,2.8*Math.abs(a.dx*b.dz-a.dz*b.dx))
  const makeSection=(e,i,legacy)=>{
   const previous=segments[i-1]||(legacy?before[0]:startLink)||e
   const next=segments[i+1]||(legacy?after[0]:endLink)||e
   const start=frame(previous,e),end=frame(e,next)
   const startCorner=road.restoredTunnel&&i?corner(previous,e):0
   const endCorner=road.restoredTunnel&&i<segments.length-1?corner(e,next):0
   // Lining bands share stations across both walls, the ceiling and the floor.
   const stations=new Map()
   function pt(t,side,y,mark=false){
    let station=stations.get(t)
    if(!station){
     const f=t/e.len
     const flare=Math.max(startCorner*(1-f),endCorner*t/e.len,taper(t+e.s)*(startWidth-half),
      taper(span-e.s-t)*(endWidth-half))
     station={
      x:e.x+e.dx*t,y:elevation(e.s+t,e),z:e.z+e.dz*t,
      nx:start[0]+f*(end[0]-start[0]),nz:start[1]+f*(end[1]-start[1]),
      left:Math.max(flare,widening(road,e.s+t,1)),right:Math.max(flare,widening(road,e.s+t,-1)),
     }
     stations.set(t,station)
    }
    if(mark&&(road.transition||road.squeeze))side=-laneAxis(road,e.s+t,-side)
    else side+=side/half*(side<0?station.left:station.right)
    return [station.x+side*station.nx,station.y+y,station.z+side*station.nz]
   }
   return {e,pt,n:Math.ceil(e.len/6)}
  }
  const sections=segments.map((e,i)=>makeSection(e,i,false))
  const painted=counts.get(road.bore)>1?segments.map((e,i)=>makeSection(e,i,true)):sections
  const continuation=new Set([startLink?.road,endLink?.road])
  profiles.set(road,{alignment,half,sections,painted,span,eastern,wideApproach,profile,continuous:continuation})
  if(counts.get(road.bore)===1)continue
  for(const section of sections){
   const {e,pt,n}=section
   const key=nearbyKey(e.x+e.dx*e.len/2,e.z+e.dz*e.len/2,road.bore)
   if(!nearby.has(key))nearby.set(key,[])
   nearby.get(key).push({road,e,alignment})
   section.volumes=[]
   for(let j=0;j<n;j++){
    if(++work%6===0)yield
    const a=j*e.len/n,b=(j+1)*e.len/n
    const ring=t=>profile.map(([x,y])=>pt(t,x,y))
    const rings=[ring(a),ring(b)]
    const volume=register(road,rings.flat())
    volume.rings=rings
    section.volumes.push(volume)
    for(const [point,links,link,t] of [
     [road.p[0],before,startLink,a===0&&e===first?0:null],
     [road.p.at(-1),after,endLink,b===e.len&&e===last?e.len:null]
    ]){
     if(!links.length||link||t===null)continue
     const key=keyFor(road,point)
     if(!junctions.has(key))junctions.set(key,{parts:[],road})
     junctions.get(key).parts.push(ring(t))
    }
   }
  }
 }
 for(const junction of junctions.values()){
  const points=junction.parts.flat()
  junction.volume=register(junction.road,points,true)
 }
 function cell(x,z,bore){return bore+':'+x+':'+z}
 function bounds(points){
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity]
  for(const p of points)for(let i=0;i<3;i++){
   min[i]=Math.min(min[i],p[i]);max[i]=Math.max(max[i],p[i])
  }
  return {min,max}
 }
 function eachCell(box,bore,visit){
  for(let x=Math.floor(box.min[0]/12);x<=Math.floor(box.max[0]/12);x++){
   for(let z=Math.floor(box.min[2]/12);z<=Math.floor(box.max[2]/12);z++)visit(cell(x,z,bore))
  }
 }
 function register(road,points,junction=false){
  const hull=new ConvexHull().setFromPoints(points.map(p=>new T.Vector3(...p)))
  const volume={road,hull,junction,box:bounds(points)}
  eachCell(volume.box,road.bore,key=>{
   if(!cells.has(key))cells.set(key,[])
   cells.get(key).push(volume)
  })
  return volume
 }
 // Subtract only the part of a lining panel inside another tube. Keeping the
 // rest closes the outside of a merge and retains the ceiling above it.
 function exposed(road,polygon,skip){
  const box=bounds(polygon),candidates=new Set()
  eachCell(box,road.bore,key=>{
   for(const v of cells.get(key)??[]){
    if(v===skip||!v.junction&&v.road===road&&skip?.junction!==true)continue
    if(box.min.some((min,i)=>min>v.box.max[i]||box.max[i]<v.box.min[i]))continue
    candidates.add(v)
   }
  })
  let pieces=[polygon]
  for(const v of candidates){
   const kept=[]
   for(const original of pieces){
    let poly=original
    const outside=[]
    for(const plane of v.hull.faces){
     const n=plane.normal
     // A small overlap keeps coplanar floor/roof panels watertight.
     const signed=p=>n.x*p[0]+n.y*p[1]+n.z*p[2]-plane.constant+.008
     const out=[],inside=[]
     for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length]
      const u=signed(a),w=signed(b)
      if(u>=0)out.push(a)
      else inside.push(a)
      if((u>=0)!==(w>=0)){
       const t=u/(u-w),p=a.map((x,k)=>x+t*(b[k]-x))
       out.push(p);inside.push(p)
      }
     }
     if(inside.length<3){
      outside.length=0
      outside.push(original)
      break
     }
     if(out.length>=3)outside.push(out)
     poly=inside
    }
    kept.push(...outside)
   }
   pieces=kept
   if(!pieces.length)break
  }
  return pieces
 }
 for(const road of ways){
  const {alignment,half,sections,painted,span,eastern,wideApproach,profile,continuous}=profiles.get(road)
  const {portals}=alignment
  if(!roots.has(road.bore)){
   const tube=new T.Group(),mouths=new T.Group()
   tube.name=road.bore
   scene.add(tube,mouths)
   roots.set(road.bore,{tube,mouths,portals:[],restored:road.restoredTunnel})
  }
  const {tube,mouths,portals:allPortals}=roots.get(road.bore)
  const cuts=portals.map(p=>openCut(road,alignment,p)).filter(Boolean)
  if(cuts.length)roots.get(road.bore).cuts=cuts
  const gates=portals.map(p=>cuts.find(c=>c.end===p)?.gate??p)
  allPortals.push(...gates)
  const tiles=new Map()
  const skirt="exterior"
  function polygon(tile,vertices,shade,solid){
   const concealed=road.restoredTunnel&&(vertices.some(v=>crossesStreet(v))||
    crossesStreet(vertices[0].map((_,i)=>vertices.reduce((sum,v)=>sum+v[i],0)/vertices.length)))
   const key=tile+':'+solid+':'+concealed
   if(!tiles.has(key))tiles.set(key,{coords:[],indices:[],solid,concealed,exterior:tile===skirt})
   const {coords,indices}=tiles.get(key)
   const first=coords.length/6
   color.setHex(shade)
   for(const [x,y,z] of vertices)coords.push(x,y,z,color.r,color.g,color.b)
   for(let j=2;j<vertices.length;j++)indices.push(first,first+j-1,first+j)
  }
  function quad(tile,a,b,c,d,shade,solid){
   polygon(tile,[a,b,c,d],shade,solid)
  }
  for(const junction of junctions.values()){
   if(junction.road!==road)continue
   for(const face of junction.volume.hull.faces){
    const edge=face.edge,p=[edge.head(),edge.next.head(),edge.prev.head()].map(v=>v.point.toArray())
    // A terminal ring that joins a tube remains an open driving connection.
    if(junction.parts.some(ring=>p.every(a=>ring.some(b=>a.every((x,i)=>x===b[i])))))continue
    for(const part of exposed(road,p,junction.volume))polygon(0,part,face.normal.y>.35?0x444649:face.normal.y<-.35?0x454448:0xc0bba5,false)
   }
  }
  const extra=extraDividers(road)
  for(const [i,{e,pt,n,volumes}] of sections.entries()){
   // Open approaches use the actual ground cut, with no overhead lining.
   if(cuts.some(c=>c.end.entry?e.s+e.len<=c.station+.001:e.s>=c.station-.001))continue
   const paint=painted[i].pt
   for(let j=0;j<n;j++){
    if(++work%6===0)yield
    const a=j*e.len/n,b=(j+1)*e.len/n,station=e.s+a,tile=Math.floor(station/96)
    const volume=volumes?.[j]
    function band(u,w,v,y,shade,left=a,right=b,solid=true){
     quad(tile,pt(left,u,w),pt(left,v,y),pt(right,v,y),pt(right,u,w),shade,solid)
    }
    function overlaps(side,min=-4.8,max=5.7){
     if(!road.restoredTunnel)return false
     for(const station of [a,(a+b)/2,b]){
      const [x,y,z]=paint(station,side*half,0)
      for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
       for(const other of nearby.get(nearbyKey(x+dx*28,z+dz*28,road.bore))||[]){
        if(other.road===road||continuous.has(other.road))continue
        const section=other.e
        const t=(x-section.x)*section.dx+(z-section.z)*section.dz
        if(t<0||t>section.len)continue
        const offset=Math.abs((x-section.x)*section.dz-(z-section.z)*section.dx)
        // Opposing one-way bores share a party wall. A shoulder overlap
        // at a divided carriageway is not a turning connection. Keep
        // the liner instead of leaving thin triangles at every hull seam.
        if(road.one&&other.road.one&&section.dx*e.dx+section.dz*e.dz<-.975&&
           offset>=other.road.w/2-.65&&Math.abs(side)===1)continue
        const delta=other.alignment.elevation(section.s+t,section)-y
        // Check the flared mouth of a joining branch too. At a Y-merge
        // its nominal lane width omits the common paved merge area.
        let edge=other.road.w/2
        for(const end of [0,1]){
         const d=end?other.alignment.length-section.s-t:section.s+t
         if(d>12)continue
         const links=joins.get(road.bore+':'+(end?other.road.p.at(-1):other.road.p[0]))
         if(links?.length>2){
          const flare=Math.max(...links.map(r=>r.w/2))
          edge=Math.max(edge,flare-(flare-edge)*Math.max(0,d-5.6)/6.4)
         }
        }
        if(offset<edge+1.45&&delta>min&&delta<max)return true
       }
      }
     }
     return false
    }
    // Add a continuous slab below the floor seam at the staggered Lin Cheung merge.
    if(road.en==='Lin Cheung Road'&&road.bore==='austin-road-west-518055286')
     band(-half,-.07,half,-.07,0x454448,a,b,false)
    if(volume){
     for(const face of volume.hull.faces){
      const edge=face.edge,p=[edge.head(),edge.next.head(),edge.prev.head()].map(v=>v.point.toArray())
      if(volume.rings.some(ring=>p.every(a=>ring.some(b=>a.every((x,i)=>x===b[i])))))continue
      const y=face.normal.y,x=Math.abs(y)
      for(const part of exposed(road,p,volume))
       polygon(tile,part,y<-.96?0x454448:y>.96?0x444649:x>.1?0x78776d:0xc0bba5,false)
     }
    }else{
     band(-half,0,half,0,0x454448,a,b,false)
     for(let k=1;k<profile.length;k++){
      const [u,h]=profile[k-1],[v,y]=profile[k]
      band(u,h,v,y,k===1||k===7?0xc0bba5:k===4?0x444649:0x78776d)
     }
    }
    // A deck portal cuts into the terrain above the street below it.
    // Finish the exposed sides of the box down to the embankment.
    if(portals.some(p=>p.deck&&(p.entry?station:span-station)<38)){
     // Keep the below-road skirt out of the interior pass when a
     // chase camera still straddles the portal.
     for(const s of [-half,half])quad(skirt,pt(a,s,-9),pt(a,s,0),pt(b,s,0),pt(b,s,-9),0x85847d,false)
    }
    // Keep the existing swept-vehicle clearance surfaces solid. The outer
    // shell closes the gaps around these openings without narrowing them.
    const leftOpen=volume&&overlaps(-1),rightOpen=volume&&overlaps(1)
    const roofOpen=volume&&(overlaps(-.6,.8,5.8)||overlaps(0,.8,5.8)||overlaps(.6,.8,5.8))
    function lining(u,w,v,y,shade,left=a,right=b){
     quad(tile,paint(left,u,w),paint(left,v,y),paint(right,v,y),paint(right,u,w),shade,true)
    }
    // The convex shell already draws these panels. Keep the simplified
    // collision skin, but avoid a second coplanar colour pass.
    if(volume)for(let k=1;k<profile.length;k++){
     if(k<4&&leftOpen||k>4&&rightOpen||k===4&&roofOpen)continue
     const [u,h]=profile[k-1],[v,y]=profile[k]
     // Inset only the redundant skin and retain clearance for the trim.
     const inside=u=>u-Math.sign(u)*.003
     lining(inside(u),h?h-.003:.02,inside(v),y?y-.003:.02,k===1||k===7?0xc0bba5:k===4?0x444649:0x78776d)
    }
    for(const s of [-1,1]){
     if(s<0?leftOpen:rightOpen)continue
     lining(s*(half-.34),0,s*(half-.34),.15,0x58554f)
     lining(s*(half-.34),.15,s*half,.15,0x77746a)
     lining(s*(half-.014),.15,s*(half-.014),1.18,0x888778)
     lining(s*(half-.035),1.24,s*(half-.035),1.33,0xb3a66b)
     lining(s*(half-.5),.013,s*(half-.59),.013,0xeee8d8)
     for(let h=1.68;h<3.9;h+=.45)
      lining(s*(half-.012),h,s*(half-.012),h+.012,0x9d998b)
     lining(s*(half-1.15),4.93,s*(half-1.31),4.93,0xffeec9,a,b-.35)
     if(j%5===0){
      lining(s*(half-.04),1.6,s*(half-.04),2.4,0x26765f,a+.1,Math.min(b,a+.85))
      lining(s*(half-.055),2.05,s*(half-.055),2.19,0xedf3df,a+.19,Math.min(b,a+.74))
     }
    }
    // Use the same lane boundaries as traffic, including three- and
    // four-lane harbour tubes. A centre stripe would bisect the middle lane.
    function line(u,l=a,h=Math.min(b,a+2.5)){
     if(h<=l)return
     const point=(t,v)=>pt(t,v,.012,true)
     quad(tile,point(l,u-.075),point(l,u+.075),point(h,u+.075),point(h,u-.075),0xf3eed9,false)
    }
    if(road.mergePaint)mergePaint(road,e.s+a,e.s+b,(l,u,L,R,U,V)=>{
     const point=(s,v)=>pt(s-e.s,-v,.016,true)
     quad(tile,point(l,R),point(l,L),point(u,U),point(u,V),0xf3eed9,false)
    })
    for(let lane=1;lane<road.lanes;lane++)line(road.w*(lane/road.lanes-.5))
    for(const {offset,from,to} of extra)line(-offset,Math.max(a,from-e.s),Math.min(b,a+2.5,to-e.s))
    if(road.deadEnd){
     const [x,z]=road.deadEnd
     const t=i===0&&j===0&&x===e.x&&z===e.z?0:
      i===sections.length-1&&j===n-1&&road.p.at(-1).join()===road.deadEnd.join()?e.len:null
     if(t!==null)quad(tile,pt(t,-half,0),pt(t,half,0),pt(t,half,5.6),pt(t,-half,5.6),0x868173,true)
    }
   }
  }
  for(const {coords,indices,solid,concealed,exterior} of tiles.values()){
   const geometry=new T.BufferGeometry(),v=new T.InterleavedBuffer(new Float32Array(coords),6)
   geometry.setAttribute('position',new T.InterleavedBufferAttribute(v,3,0))
   geometry.setAttribute('color',new T.InterleavedBufferAttribute(v,3,3))
   geometry.setIndex(indices)
   // Prepare frustum culling before the portal first becomes visible.
   geometry.computeBoundingSphere()
   const mesh=new T.Mesh(geometry,material)
   mesh.userData.solid=solid
   mesh.userData.bore=road.bore
   mesh.userData.concealed=concealed
   mesh.userData.exterior=exterior
   mesh.name=String(road.id)
   tube.add(mesh)
   yield
  }
  for(const portal of gates){
   const nearby=ways.filter(r=>r!==road&&r.bore===road.bore)
    .flatMap(r=>aberdeenAlignment(r).portals.map(p=>({...p,half:width(r)})))
    .filter(p=>Math.hypot(p.x-portal.x,p.z-portal.z)<22)
   const outer=wideApproach?Math.max(half,apron(portal)):half
   portal.half=outer
   const cut=cuts.find(c=>c.gate===portal)
   portalFront(mouths,portal,outer,road,nearby,road.restoredTunnel?crossesStreet:()=>false,cut)
   if(cut)buildCut(mouths,cut,road,alignment,outer)
  }
 }
 return roots
}

function portalFront(group,p,half,road,nearby,crossesStreet,cut){
 const portal=new T.Group()
 portal.position.set(p.x,p.y,p.z)
 portal.rotation.y=Math.atan2(-p.dx,-p.dz)
 group.add(portal)
 portal.name=road.en+' portal'
 function obscured(u,y,v){
  return crossesStreet([p.x-u*p.dz-v*p.dx,p.y+y,p.z+u*p.dx-v*p.dz],p.approach)
 }
 function slab(x,y,z,w,h,d,color){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.92}))
  m.position.set(x,y,z)
  m.userData.solid=true
  m.userData.bore=road.bore
  m.userData.concealed=[x-w/2,x,x+w/2].some(u=>
   [y-h/2,y,y+h/2].some(vertical=>[z-d/2,z,z+d/2].some(v=>obscured(u,vertical,v))))
  portal.add(m)
  return m
 }
 // The tunnel ends on a flat cross-section. Carry the wearing course
 // under the different crossfall on the exterior side of the clip plane.
 // The threshold is a visual closure, never a new collision surface.
 const threshold=slab(0,-.23,.68,2*half+.2,.36,2.1,0x454448)
 threshold.rotation.x=Math.atan(p.slope)
 threshold.userData.solid=false
 if(p.deck){
  const depth=Math.min(12,Math.max(0,p.y-height(p.x,p.z)+1))
  if(depth>.4)slab(0,-depth*.5-.05,-.26,2*half+1.6,depth,.62,0x85847d).userData.solid=false
 }
 for(const side of [-1,1]){
  const x=p.x-side*p.dz*(half+.8),z=p.z+side*p.dx*(half+.8)
  if(nearby.some(q=>Math.abs((x-q.x)*q.dz-(z-q.z)*q.dx)<q.half+1&&Math.abs(p.y-q.y)<3))continue
  slab(side*(half+.41),2.72,.02,.84,5.45,1.24,0x9e9a88)
  slab(side*(half+1.02),1.7,-1.14,.78,3.4,3.42,0x898675)
  const reveal=slab(side*(half+.18),2.55,.72,.36,5.1,.26,0x706f66)
  reveal.userData.solid=false
 }
 // If the lintel runs through a road on the level above, do not leave
 // disconnected columns, lane arrows or signs in the street view.
 const crown=cut?5.92:6.72
 portal.userData.recessed=slab(0,(crown+5.12)/2,.03,2*half+1.67,crown-5.12,1.24,cut?0x918878:0xb5ad98).userData.concealed
 slab(0,crown+.05,.08,2*half+1.94,.17,1.36,0x837c70)
 // Close the spandrels between the rectangular header and the chamfered
 // lining. The entry projection uses the same shoulder profile.
 for(const side of [-1,1]){
  const corner=new T.Shape()
  corner.moveTo(side*half,3.95)
  corner.lineTo(side*(half-.48),4.94)
  corner.lineTo(side*(half-1.25),5.45)
  corner.lineTo(side*half,5.45)
  corner.closePath()
  const face=new T.Mesh(new T.ExtrudeGeometry(corner,{depth:.48,bevelEnabled:false}),
   new T.MeshStandardMaterial({color:0x969482,roughness:.91}))
  face.position.z=-.02
  portal.add(face)
 }
 if(road.en==='Lung Shan Tunnel'&&p.z>-20000){
  // Tie the set-back service block to both mouths without extending
  // any wall across the lane or concealing lane control signals.
  slab(0,7.08,-1.8,2*half+4.2,1.25,4.4,0x979487)
  for(const side of [-1,1])slab(side*(half+1.12),3.08,-1.84,2.18,6.85,4.43,0x9f9c8e)
 }
 if(road.en==='Cheung Tsing Tunnel'){
  // Link the recessed portal rim to the service building, including
  // the fascia under the elevated bore on the Tsing Kwai side.
  slab(0,7.06,-.87,2*half+3.6,1.06,2.52,0x999583)
  for(const side of [-1,1])slab(side*(half+1),3.12,-.96,1.96,7.48,2.53,0x928e7f)
  slab(0,-.93,-.96,2*half+3.6,1.72,2.53,0x777568)
 }
 if(road.restoredTunnel)portalShell(portal,obscured,half,crown,p.slope,cut)
 if(cut)return
 const label=(road.en||'Road underpass')+'|'+(road.zh||'')
 let map=portalLabels.get(label)
 if(!map){
 const canvas=document.createElement('canvas')
 const c=signContext(canvas,1024,192)
 c.fillStyle='#e3dfcb';c.fillRect(0,0,1024,192)
 c.fillStyle='#171e1c';c.textAlign='center'
 c.font='bold 65px Arial';c.fillText((road.en||'Road underpass').toUpperCase(),512,road.zh?75:120,975)
 if(road.zh){c.font='bold 66px sans-serif';c.fillText(road.zh,512,156,975)}
 map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 portalLabels.set(label,map)
 }
 const sign=new T.Mesh(new T.PlaneGeometry(Math.min(7,2*half),.98),new T.MeshBasicMaterial({map}))
 sign.position.set(0,6.15,.659)
 sign.userData.concealed=obscured(0,6.15,.659)
 portal.add(sign)
 const lanes=Math.max(1,road.lanes||2)
 for(let lane=0;lane<lanes;lane++){
  const x=road.w*((lane+.5)/lanes-.5)
  let panel=laneLamps.get(!!p.entry)
  if(!panel){
  const lamp=document.createElement('canvas')
  lamp.width=72;lamp.height=72
  const context=lamp.getContext('2d')
  context.fillStyle='#181f1d';context.fillRect(0,0,72,72)
  context.font='bold 58px sans-serif';context.textAlign='center'
  context.fillStyle=p.entry?'#69eb8d':'#f36a68'
  context.fillText(p.entry?'↓':'×',36,55)
  panel=new T.CanvasTexture(lamp);panel.colorSpace=T.SRGBColorSpace
  laneLamps.set(!!p.entry,panel)
  }
  const arrow=new T.Mesh(new T.PlaneGeometry(.68,.68),new T.MeshBasicMaterial({map:panel}))
  arrow.position.set(x,5.05,.69)
  arrow.userData.concealed=obscured(x,5.05,.69)
  portal.add(arrow)
 }
}
