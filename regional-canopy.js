import * as T from 'three'
import {roadY} from './decks.js'

// OSM covered:insulation=soundproof and colonnade:right=open at Hung Kiu.
// The opposite carriageway's innermost lane is tagged as partially covered.
const southbound=new Set([
 1086693735,1086693734,1086693732,1086693731,1582130534,489076319,
 1086693730,1086693729,437626538
])
const northbound=new Set([
 1086693705,1086693753,1086693752,1086693748,471808435,1086693749,
 1086693750,1086693751,437909531,1086693767,1086693760,1086693768
])
const up=new T.Vector3(0,1,0)
const ribSpacing=4.5

export function regionalCanopy(world,net){
 const group=new T.Group()
 group.name='Hung Kiu acoustic semi-enclosure'
 world.add(group)
 const links=net.around(-19840,-10230,6)
 const covered=links.filter(e=>southbound.has(e.r.id)).sort((a,b)=>a.a.z-b.a.z)
 const opposite=links.filter(e=>northbound.has(e.r.id))
 if(!covered.length||!opposite.length)return ()=>{}

 const parts=[]
 const wall=[]
 const roof=[]
 const curb=[]
 function beam(a,b,thickness){
  const direction=new T.Vector3().subVectors(b,a)
  const length=direction.length()
  if(length<.01)return
  parts.push(new T.Matrix4().compose(
   new T.Vector3().lerpVectors(a,b,.5),
   new T.Quaternion().setFromUnitVectors(up,direction.divideScalar(length)),
   new T.Vector3(thickness,length,thickness)
  ))
 }
 function quad(vertices,a,b,c,d){
  for(const p of [a,b,c,a,c,d])vertices.push(p.x,p.y,p.z)
 }
 const start=covered[0].a.z,last=covered.at(-1).b
 // End at the underside of the Heung Sze Wui Road flyover approach.
 // Its slab crosses the acoustic roof's elevation near the last tagged way.
 const crossing=links.find(e=>e.r.id===135328134)?.r
 const crossingPoints=crossing?.p.filter(([x])=>Math.abs(x-last.x)<32)
 const end=crossingPoints?.length
  ?Math.min(last.z,Math.min(...crossingPoints.map(([,z])=>z))-crossing.w/2-.8)
  :last.z
 const count=Math.ceil((end-start)/ribSpacing)
 let previous
 for(let i=0;i<=count;i++){
  const z=start+(end-start)*i/count
  const edge=covered.find(e=>e.a.z-.01<=z&&e.b.z+.01>=z)
  if(!edge){previous=null;continue}
  const x=T.MathUtils.lerp(edge.a.x,edge.b.x,(z-edge.a.z)/(edge.b.z-edge.a.z))
  const other=net.nearest(x,z,null,null,opposite)
  if(!other||Math.abs(other.x-x)>30){previous=null;continue}
  const direction=Math.sign(other.x-x)
  const nx=direction*Math.abs(edge.dz),nz=-direction*edge.dx
  const y=roadY(edge,x,z)
  const outer=edge.r.w/2+3.3
  const inner=other.d
  const median=(edge.r.w/2+inner-other.e.r.w/2)/2
  const overhang=inner-other.e.r.w/2+2.65
  const point=(offset,above)=>new T.Vector3(x+nx*offset,y+above,z+nz*offset)
  const frame=[
   point(-outer,0),point(-outer,1.15),point(-outer,5.65),
   point(-outer+.65,7.0),point(-outer+2.1,8.0),
   point(median,8.3),point(overhang,7.95)
  ]
  // Keep verge posts clear of adjacent road and ramp surfaces. The canopy
  // can bridge these small openings without introducing a traffic obstacle.
  const verge=frame[0]
  const crossing=net.nearest(verge.x,verge.z,null,e=>
   e.r.en!=='Tuen Mun Road'&&!e.r.tunnel&&
   Math.abs(roadY(e,verge.x,verge.z)-verge.y)<3,net.around(verge.x,verge.z))
  const wallAllowed=!crossing||Math.hypot(crossing.x-verge.x,crossing.z-verge.z)>crossing.e.r.w/2+.45
  if(wallAllowed){
   beam(frame[0],frame[1],.22)
   beam(frame[1],frame[2],.17)
  }
  for(let j=2;j<frame.length-1;j++)beam(frame[j],frame[j+1],.17)
  if(median>edge.r.w/2+.18&&median<inner-other.e.r.w/2-.18)
   beam(point(median,0),frame[5],.25)
  if(previous){
   const {frame:a,wallAllowed:closed}=previous
   for(let j=2;j<frame.length-1;j++)quad(roof,a[j],frame[j],frame[j+1],a[j+1])
   for(const j of [2,3,4,5,6])beam(a[j],frame[j],.16)
   for(const f of [.25,.5,.75])beam(a[4].clone().lerp(a[5],f),frame[4].clone().lerp(frame[5],f),.105)
   if(wallAllowed&&closed){
    quad(curb,a[0],frame[0],frame[1],a[1])
    quad(wall,a[1],frame[1],frame[2],a[2])
   }
  }
  previous={frame,wallAllowed}
 }
 if(parts.length){
  const steel=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial({color:0x587066}),parts.length)
  parts.forEach((matrix,i)=>steel.setMatrixAt(i,matrix))
  group.add(steel)
 }
 function install(vertices,material){
  if(!vertices.length)return
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.computeVertexNormals()
  group.add(new T.Mesh(geometry,new T.MeshLambertMaterial({side:T.DoubleSide,...material})))
 }
 install(curb,{color:0xa4aaa0})
 install(wall,{color:0x75b891,transparent:true,opacity:.79,depthWrite:false})
 install(roof,{color:0x6bb390,transparent:true,opacity:.8,depthWrite:false})
 return (x,z)=>{group.visible=Math.abs(x+19840)<580&&z>start-500&&z<end+500}
}
