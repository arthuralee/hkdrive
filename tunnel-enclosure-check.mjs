import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {BufferGeometry,Float32BufferAttribute,DoubleSide,Matrix4,Ray,Scene,Vector3} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {aberdeenAlignment} from './aberdeen.js'
import {boreHeight} from './bore.js'
import {setTerrain,setRegionalTerrain} from './elevation.js'
import {buildCrossing} from './tunnel.js'

const unpack=name=>gunzipSync(readFileSync(new URL(name,import.meta.url)))
function terrain(name,set){
 const buf=unpack(name)
 set(new Int16Array(buf.buffer,buf.byteOffset,buf.length/2))
}
terrain('./terrain.bin',setTerrain)
terrain('./regional/regional-terrain.bin',setRegionalTerrain)
const data=JSON.parse(readFileSync(new URL('./data.json',import.meta.url)))
data.roads.push(...JSON.parse(unpack('./regional/regional-roads.bin')).roads)
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})}

const scene=new Scene()
const {group,hillside,openings}=buildCrossing(scene,data)
scene.updateMatrixWorld(true)
openings.updateMatrixWorld(true)

function meshIndex(root){
 const coords=[],matrix=new Matrix4(),transform=new Matrix4(),point=new Vector3()
 root.traverse(mesh=>{
  if(!mesh.isMesh) return
  const {index,attributes:{position}}=mesh.geometry
  const count=index?.count??position.count
  for(let i=0;i<(mesh.isInstancedMesh?mesh.count:1);i++){
   if(mesh.isInstancedMesh){
    mesh.getMatrixAt(i,matrix)
    transform.multiplyMatrices(mesh.matrixWorld,matrix)
   } else transform.copy(mesh.matrixWorld)
   for(let j=0;j<count;j++){
    point.fromBufferAttribute(position,index?index.getX(j):j).applyMatrix4(transform)
    coords.push(point.x,point.y,point.z)
   }
  }
 })
 const geometry=new BufferGeometry()
 geometry.setAttribute('position',new Float32BufferAttribute(coords,3))
 return new MeshBVH(geometry)
}
const roadsByBore=new Map()
for(const road of data.roads.filter(r=>r.tunnel)){
 const id=road.bore??'cross-harbour-tunnel'
 if(!roadsByBore.has(id))roadsByBore.set(id,[])
 roadsByBore.get(id).push(road)
}
const harbourOpenings=meshIndex(openings)
const summary={openStations:0,meters:0,bores:0,roads:0,stations:0,rays:0,openingRays:0,failures:[],portals:0}
const ray=new Ray()
for(const [id,roads] of roadsByBore){
 const harbour=id==='cross-harbour-tunnel'
 const root=harbour?group:hillside.get(id).tube
 const bvh=meshIndex(root)
 const portals=harbour?[]:hillside.get(id).portals
 const cuts=(hillside.get(id)?.cuts??[]).map(c=>({...c,index:meshIndex(c.mesh)}))
 summary.bores++
 summary.portals+=portals.length
 for(const road of roads){
  summary.roads++
  const alignment=harbour?null:aberdeenAlignment(road)
  const segments=alignment?.segments??road.p.slice(1).map(([x,z],index)=>{
   const [ax,az]=road.p[index],len=Math.hypot(x-ax,z-az)
   return {x:ax,z:az,dx:(x-ax)/len,dz:(z-az)/len,len,index}
  })
  let start=0
  for(const e of segments){
   summary.meters+=e.len
   const n=Math.ceil(e.len)
   for(let i=0;i<n;i++){
    const t=(i+.5)*e.len/n,x=e.x+t*e.dx,z=e.z+t*e.dz
    const y=harbour?boreHeight(x,z):alignment.elevation(e.s+t,e)
    const missing=[]
    summary.stations++
    // Map nodes at the grade break precede the physical headwall. In
    // the open cut check the paved floor, both retaining walls and sky.
    const ramp=cuts.find(c=>c.end.entry?e.s+t<c.station:e.s+t>c.station)
    if(ramp){
     summary.openStations++
     for(const side of [-1,1]){
      summary.rays++
      ray.origin.set(x,y+.28,z)
      ray.direction.set(side*e.dz,0,-side*e.dx)
      const hit=ramp.index.raycastFirst(ray,DoubleSide,0,road.w/2+1)
      if(!hit||hit.distance<road.w/2)missing.push('retaining wall '+side)
     }
     for(let lane=0;lane<road.lanes;lane++){
      const offset=((lane+.5)/road.lanes-.5)*road.w
      ray.origin.set(x+e.dz*offset,y+1,z-e.dx*offset)
      ray.direction.set(0,-1,0)
      summary.rays+=2
      const hit=ramp.index.raycastFirst(ray,DoubleSide,.001,1.09)
      if(!hit||hit.distance<.91)missing.push('approach surface '+lane)
      ray.direction.set(0,1,0)
      if(bvh.raycastFirst(ray,DoubleSide,0,10)||ramp.index.raycastFirst(ray,DoubleSide,0,10))missing.push('open sky '+lane)
     }
     if(missing.length)summary.failures.push({id,road:road.id,x,z,missing})
     continue
    }
    function cast(label,offset,eye,a,b,far=500){
     summary.rays++
     ray.origin.set(x+e.dz*offset,y+eye,z-e.dx*offset)
     ray.direction.set(a*e.dz,b,-a*e.dx).normalize()
     if(bvh.raycastFirst(ray,DoubleSide,.001,far))return
     // A transverse or diagonal ray can cross a portal at an angled joint.
     // Record that intentional opening only if the actual ray passes under its lintel.
     if(harbour&&harbourOpenings.raycastFirst(ray,DoubleSide,.001,far)){
      summary.openingRays++
      return
     }
     for(const p of portals){
      const denominator=ray.direction.x*p.dx+ray.direction.z*p.dz
      if(denominator>=0)continue
      const distance=((p.x-ray.origin.x)*p.dx+(p.z-ray.origin.z)*p.dz)/denominator
      if(distance<0||distance>far)continue
      const hit=ray.at(distance,new Vector3())
      const portalRoad=roads.find(r=>(p.entry?r.p[0]:r.p.at(-1)).join()===p.x+','+p.z)
      if(Math.abs((hit.x-p.x)*p.dz-(hit.z-p.z)*p.dx)<(portalRoad?.w??road.w)/2+2&&hit.y>=p.y-.2&&hit.y<=p.y+5.45){
       summary.openingRays++
       return
      }
     }
     missing.push(label)
    }
    for(const side of [-1,1]){
     for(const eye of [.65,2.25,3.85,4.45])cast('wall '+side+' at '+eye+' m',0,eye,side,0)
     for(const slope of [-2.4,-.42,.42,2.4])cast('lining '+side+' slope '+slope,0,2.25,side,slope)
     cast('roof shoulder '+side,0,2.25,side,1)
     cast('floor shoulder '+side,0,2.25,side,-1)
    }
    for(let lane=0;lane<road.lanes;lane++){
     const offset=((lane+.5)/road.lanes-.5)*road.w
     cast('floor lane '+lane,offset,2.25,0,-1,12)
     cast('roof lane '+lane,offset,2.25,0,1,12)
    }
    if(missing.length)summary.failures.push({id,road:road.id,name:road.en,segment:e.index,station:+(start+t).toFixed(2),x:+x.toFixed(3),z:+z.toFixed(3),missing})
   }
   start+=e.len
  }
 }
}
const {failures,...counts}=summary
writeFileSync(process.argv[2]??new URL('../tubes24.json',import.meta.url),JSON.stringify(summary,null,2)+'\n')
console.log({...counts,failedStations:failures.length})
if(failures.length)process.exitCode=1
