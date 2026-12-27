import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from 'three'
import {acceleratedRaycast,MeshBVH} from 'three-mesh-bvh'
import {network} from './net.js'
import {rampOpenings} from './ramp-openings.js'
import {height,setTerrain} from './elevation.js'
import {carriageways,roadY} from './decks.js'
import {approachDistances,deckJoints,deckSpan,sections} from './deck-joins.js'

const data=JSON.parse(readFileSync('data.json')),net=network(data)
const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const world=new T.Group()
carriageways(world,data,net)
world.updateMatrixWorld(true)

const walls=world.children.filter(mesh=>mesh.name==='Abutment')
const slabs=world.children.filter(mesh=>mesh.name==='Slab')
const backing=[...walls,...slabs]
const surfaces=world.children.filter(mesh=>mesh.name==='Surface')
assert(walls.length&&walls.every(mesh=>mesh.userData.solid))
for(const mesh of [...backing,...surfaces]){
 mesh.geometry.computeBoundingBox()
 mesh.geometry.boundsTree=new MeshBVH(mesh.geometry)
 mesh.raycast=acceleratedRaycast
}

const ray=new T.Raycaster()
ray.firstHitOnly=true
const down=new T.Vector3(0,-1,0),origin=new T.Vector3(),direction=new T.Vector3()
const caches=new Map([[backing,new Map()],[walls,new Map()],[surfaces,new Map()]])
function cast(meshes,x,y,z,dx,dz,far,vertical=false){
 const i=Math.floor(x/20),j=Math.floor(z/20),cache=caches.get(meshes),key=i+','+j
 if(!cache.has(key))cache.set(key,meshes.filter(({geometry:{boundingBox:b}})=>
  b.max.x>=20*i-3&&b.min.x<=20*(i+1)+3&&b.max.z>=20*j-3&&b.min.z<=20*(j+1)+3))
 ray.set(origin.set(x,y,z),vertical?down:direction.set(dx,0,dz))
 ray.far=far
 return ray.intersectObjects(cache.get(key),false)[0]
}

const joints=deckJoints(net),distance=approachDistances(joints),openings=rampOpenings(data)
const getDistance=p=>distance.get(net.nodes.get(p.join(',')))??Infinity
let landings=0,levelError=0,edgeSamples=0
for(const [n,legs] of joints.legs){
 if(!n.atGrade)continue
 for(const {e,dx,dz} of legs){
  const y=roadY(e,n.x,n.z)
  const x=n.x+dx*.025,z=n.z+dz*.025
  // Test the prop exclusion and polygon cut separately from the road mesh.
  const u=n.x+dx*.075,v=n.z+dz*.075
  assert(openings.contains(u,v),'Missing street opening on way '+e.r.id)
  openings.clip([[u-.01,0,v],[u+.01,0,v],[u,0,v+.01]],()=>{
   assert.fail('Pavement crosses ramp on way '+e.r.id)
  })
  const surface=cast(surfaces,x,y+.17,z,0,0,.3,true)
  assert(surface,`Missing tarmac at ${n.x},${n.z} (way ${e.r.id})`)
  levelError=Math.max(levelError,Math.abs(surface.point.y-height(n.x,n.z)))
  // A level centreline can still hide a large step across the shoulder.
  const profile=sections(e.r,net,joints)
  const i=e.r.p.findIndex(p=>p[0]===n.x&&p[1]===n.z)
  const delta=e.a===n?1:-1
  const at=deckSpan(e.r,delta>0?i+1:i,profile)
  for(let j=-4;j<=4;j++){
   const [X,,Z]=at(delta>0?.002:.998,j*e.r.w*.12)
   const h=height(X,Z)
   const point=cast(surfaces,X,h+.10,Z,0,0,.19,true)
   assert(point,'Open shoulder on way '+e.r.id+' at '+X+','+Z)
   levelError=Math.max(levelError,Math.abs(point.point.y-h))
   edgeSamples++
  }
  landings++
 }
}
assert(levelError<.085,`Pavement step at grade: ${levelError} m`)

// Probe the outside face at three heights, including just above the terrain.
// The rendered footing has to follow the ground between the mesh vertices.
const color=new T.Color(0xaaa79c)
const point=()=>new T.Vector3()
const a=point(),b=point(),c=point(),d=point(),foot=point(),top=point()
let wallPanels=0,sideRays=0,footGap=0
for(const {geometry} of walls){
 const {position,color:colors}=geometry.attributes
 for(let i=0;i<position.count;i+=6){
  if(Math.abs(colors.getX(i)-color.r)>1e-5)continue
  a.fromBufferAttribute(position,i);b.fromBufferAttribute(position,i+1)
  c.fromBufferAttribute(position,i+2);d.fromBufferAttribute(position,i+4)
  const dx=c.x-b.x,dz=c.z-b.z,len=Math.hypot(dx,dz)
  assert(len>0)
  const sx=-dz/len,sz=dx/len
  for(const t of [.17,.51,.83]){
   foot.lerpVectors(a,d,t);top.lerpVectors(b,c,t)
   const ground=height(foot.x,foot.z)
   footGap=Math.max(footGap,foot.y-ground)
   if(top.y-ground<.14)continue
   for(const f of [.09,.53,.94]){
    const y=ground+(top.y-ground)*f
    const hit=cast(walls,top.x+sx*.85,y,top.z+sz*.85,-sx,-sz,1.24)
    assert(hit,`Unbacked deck at ${top.x},${top.z}, elevation ${y}`)
    sideRays++
   }
  }
  wallPanels++
 }
}
assert(footGap<.015,`Footing floats above terrain: ${footGap} m`)

// Sample the actual concrete triangles against nearby drivable corridors.
// Compare with clearance along each road's grade, including buried routes.
let clearanceSamples=0
const q=point(),clearanceFoot=.145,roof=4.35
const candidates=new Map()
for(const {geometry} of walls){
 const {position}=geometry.attributes
 for(let i=0;i<position.count;i+=3){
  a.fromBufferAttribute(position,i);b.fromBufferAttribute(position,i+1);c.fromBufferAttribute(position,i+2)
  const near=net.around(a.x,a.z)
  const n=Math.ceil(Math.max(a.distanceTo(b),a.distanceTo(c),b.distanceTo(c))/.64)
  for(let j=0;j<=n;j++)for(let k=0;k<=n-j;k++){
   q.copy(a).multiplyScalar(1-(j+k)/n).addScaledVector(b,j/n).addScaledVector(c,k/n)
   candidates.clear()
   for(const edge of near){
    const t=Math.max(0,Math.min(edge.len,(q.x-edge.a.x)*edge.dx+(q.z-edge.a.z)*edge.dz))
    const d=(q.x-edge.a.x-t*edge.dx)**2+(q.z-edge.a.z-t*edge.dz)**2
    if(d>=(edge.r.w/2-.14)**2||d>=candidates.get(edge.r)?.d)continue
    candidates.set(edge.r,{edge,d,t})
   }
   for(const {edge,t} of candidates.values()){
    const floor=edge.r.deck?edge.y0+t*edge.slope:edge.r.tunnel?roadY(edge,edge.a.x+t*edge.dx,edge.a.z+t*edge.dz):height(q.x,q.z)
    const clearance=q.y-floor
    if(clearance>clearanceFoot&&clearance<roof)assert.fail(
     `Abutment occupies way ${edge.r.id} at ${q.x.toFixed(2)},${q.z.toFixed(2)} (${clearance.toFixed(2)} m above road)`)
   }
   clearanceSamples++
  }
 }
}

// The Justice Drive forks straddle the continuous Queensway lanes.
// Sample the entire shared strip, including both outer edges.
for(const id of [26321475,741593491]){
 const road=data.roads.find(r=>r.id===id),s=sections(road,net,joints)
 for(let i=1;i<road.p.length;i++){
  const at=deckSpan(road,i,s)
  for(let j=0;j<=10;j++)for(const lateral of [-1.78,0,1.78]){
   const [x,y,z]=at(j/10,lateral)
   const street=net.nearest(x,z,null,e=>e.r.en==='Queensway',net.around(x,z))
   if(!street||street.d>street.e.r.w/2)continue
   const h=height(x,z)
   assert(Math.abs(y-h)<.04,'Raised merge on Queensway')
   // Probe just inside the mesh at its open ends. World coordinates
   // above are doubles, but the rendered boundary is float32.
   const [X,,Z]=at(Math.max(.001,Math.min(.999,j/10)),lateral)
   assert(cast(surfaces,X,height(X,Z)+.05,Z,0,0,.08,true),'Missing Queensway join')
  }
 }
}
// Start at the asphalt edge, including stretches with no parapet. The
// Cotton Tree exit rises alongside the outside through lane of Queensway.
let cottonSamples=0
const cotton=data.roads.find(r=>r.id===85243293),profile=sections(cotton,net,joints)
for(let i=1;i<cotton.p.length;i++){
 const at=deckSpan(cotton,i,profile)
 const count=Math.ceil((profile.lengths[i]-profile.lengths[i-1])/.20)
 for(let j=0;j<count;j++){
  const t=(j+.5)/count
  const [x,y,z]=at(t,cotton.w/2+.34),ground=height(x,z)
  if(y-ground<.14)continue
  const street=net.nearest(x,z,null,e=>e.r.en==='Queensway',net.around(x,z))
  assert(street&&street.d>street.e.r.w/2+.40,'Raised slab intrudes on Queensway')
  const [X,,Z]=at(t,0),d=Math.hypot(x-X,z-Z),dx=(x-X)/d,dz=(z-Z)/d
  for(const f of [.08,.45,.93]){
   const hit=cast(backing,x+dx*.5,ground+(y-ground)*f,z+dz*.5,-dx,-dz,.90)
   assert(hit,`Exposed ramp edge at ${x},${z} height ${f*(y-ground)}`)
   cottonSamples++
  }
 }
}
assert(cottonSamples>400)
// Keep one reproducible broadside shot on each of three different approaches.
const sights=[
 [41501961,73,3350,69,3391],
 [53470406,826,504,839,462],
 // The last 26 m now share the grade of Connaught Road West.
 [31846855,-3356,2394,-3356,2439]
]
for(const [id,cx,cz,tx,tz] of sights){
 const r=data.roads.find(r=>r.id===id),s=sections(r,net,joints)
 assert(Number.isFinite(getDistance(r.p[0]))||Number.isFinite(getDistance(r.p.at(-1))))
 let best
 for(let i=1;i<r.p.length;i++){
  const pt=deckSpan(r,i,s),n=Math.ceil((s.lengths[i]-s.lengths[i-1])*5)
  for(let j=0;j<=n;j++)for(const side of [-1,1]){
   const p=pt(j/n,side*(r.w/2+.34))
   const d=Math.hypot(p[0]-tx,p[2]-tz)
   if(!best||d<best.d)best={d,p}
  }
 }
 const [x,y,z]=best.p,dx=cx-x,dz=cz-z,len=Math.hypot(dx,dz),ground=height(x,z)
 assert(y-ground>1,`Expected an exposed approach on way ${id}`)
 for(const f of [.1,.45,.9]){
  const hit=cast(walls,x+dx/len,ground+(y-ground)*f,z+dz/len,-dx/len,-dz/len,1.3)
  assert(hit,`Visible gap on way ${id}`)
 }
}
console.log({
 gradeNodes:[...joints.legs.keys()].filter(n=>n.atGrade).length,landings,edgeSamples,
 maxPavementStepM:+levelError.toFixed(3),wallPanels,sideRays,cottonSamples,clearanceSamples,footGapM:+footGap.toFixed(3)
})
