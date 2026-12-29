import {BufferGeometry,Float32BufferAttribute,Group,Mesh} from 'three'
import {contactWorld} from './contact.js'
import {fleet} from './fleet.js'
import {makePlayerVehicle} from './vehicles.js'
import {regionalDecks} from './decks.js'
import {deckJoints,deckSpan,sections} from './deck-joins.js'
import {wrap} from './net.js'

const tile=16
const cell=(x,z)=>x+4096*z
function cells(minX,minZ,maxX,maxZ,visit){
 for(let x=Math.floor(minX/tile);x<=Math.floor(maxX/tile);x++){
  for(let z=Math.floor(minZ/tile);z<=Math.floor(maxZ/tile);z++)visit(cell(x,z))
 }
}

export function routeDeckGeometry(data,net,trips){
 const bins=new Map()
 for(const {spans} of trips)for(const {e,t,length} of spans){
  if(e.r.tunnel)continue
  const start=net.pose(e,t,0),end=net.pose(e,t+length,0),pad=e.r.w/2+8
  cells(Math.min(start.x,end.x)-pad,Math.min(start.z,end.z)-pad,
   Math.max(start.x,end.x)+pad,Math.max(start.z,end.z)+pad,key=>{
    if(!bins.has(key))bins.set(key,[])
   })
 }
 function index(r,i,parts,starts,pierStart){
  for(const part of [0,1,2,3]){
   const vertices=parts[part]
   for(let j=starts[part];j<vertices.length;j+=18){
    const [x,y,z]=vertices.slice(j,j+3).map(Math.fround)
    const [X,Y,Z]=vertices.slice(j+6,j+9).map(Math.fround)
    const [a,b,c]=vertices.slice(j+12,j+15).map(Math.fround)
    const dx=X-x,dy=Y-y,dz=Z-z,ex=a-x,ey=b-y,ez=c-z
    const det=dx*ez-dz*ex
    const minY=Math.min(y,Y,b),maxY=Math.max(y,Y,b)
    const kind=part===0?'pavement':part===1?'soffit':part===3?'abutment':j>=pierStart?'pier':'rail'
    let face
    cells(Math.min(x,X,a),Math.min(z,Z,c),Math.max(x,X,a),Math.max(z,Z,c),key=>{
     const bin=bins.get(key)
     if(bin)bin.push(face??={r,part,kind,x,y,z,dx,dy,dz,ex,ey,ez,det,minY,maxY})
    })
   }
  }
 }
 // Keep the full road graph for joins, occlusion and abutments. Skip
 // building a distant mesh only when its entire swept bounds miss the
 // test corridor, including the outermost abutment and pier overhangs.
 const near={...data,roads:data.roads.filter(r=>{
  if(!r.deck)return false
  const pad=r.w+28
  for(let i=1;i<r.p.length;i++){
   const [x,z]=r.p[i-1],[X,Z]=r.p[i]
   let hit=false
   cells(Math.min(x,X)-pad,Math.min(z,Z)-pad,Math.max(x,X)+pad,Math.max(z,Z)+pad,
    k=>{if(bins.has(k))hit=true})
   if(hit)return true
  }
  return false
 })}
 for(const regional of [false,true]){
  const deck=regionalDecks(new Group(),near,net,regional,null,null,index)
  deck.auditAll()
  deck.dispose()
 }

 function sample(x,y,z){
  let pavement=Infinity
  const bin=bins.get(cell(Math.floor(x/tile),Math.floor(z/tile)))||[]
  for(const face of bin){
   const {part,dx,dy,dz,ex,ey,ez,det}=face,X=x-face.x,Z=z-face.z
   if(part!==0||Math.abs(det)<1e-8)continue
   const u=(X*ez-Z*ex)/det,v=(dx*Z-dz*X)/det
   if(u<-.00002||v<-.00002||u+v>1.00002)continue
   const gap=face.y+u*dy+v*ey-y
   pavement=Math.min(Math.abs(gap),pavement)
  }
  return pavement
 }

 const scene=new Group(),probeSpecs=fleet.filter(spec=>spec.id==='taxi'||spec.id==='bus')
 let source,triangle
 const onContact=(mesh,face)=>{source=mesh.userData.auditFace;triangle=face}
 const contacts=probeSpecs.map(spec=>({
  spec,contact:contactWorld(scene,makePlayerVehicle(spec.id),{heightAt:()=>0},{onContact})
 }))
 let activeX,activeZ,activeY
 function obstacle(p,y){
  const matches=[]
  // The contact engine uses the same chassis triangles and seating
  // transform as the simulated vehicles. The broad phase only removes
  // poses beyond the largest vehicle's swept bounds.
  let nearby=false
  const pad=6.2
  cells(p.x-pad,p.z-pad,p.x+pad,p.z+pad,key=>{
   if(!nearby)nearby=!!bins.get(key)?.some(face=>face.part&&face.maxY>=y-.75&&face.minY<=y+5)
  })
  if(!nearby)return matches
  const X=Math.floor(p.x/tile)*tile+tile/2,Z=Math.floor(p.z/tile)*tile+tile/2,Y=Math.round(y/12)
  if(X!==activeX||Z!==activeZ||Y!==activeY){
   for(const child of scene.children)child.geometry.dispose()
   scene.clear()
   const all=new Set(),roads=new Map()
   cells(X-18,Z-18,X+18,Z+18,key=>{
    for(const face of bins.get(key)||[])if(face.part&&face.maxY>Y*12-15&&face.minY<Y*12+15)all.add(face)
   })
   for(const face of all){
    const {r,kind,x,y,z,dx,dy,dz,ex,ey,ez}=face
    const key=r.id+':'+kind
    if(!roads.has(key))roads.set(key,{r,kind,vertices:[]})
    roads.get(key).vertices.push(x,y,z,x+dx,y+dy,z+dz,x+ex,y+ey,z+ez)
   }
   for(const {r,kind,vertices} of roads.values()){
    const geometry=new BufferGeometry()
    geometry.setAttribute('position',new Float32BufferAttribute(vertices,3))
    const mesh=new Mesh(geometry)
    mesh.userData.solid=true
    mesh.userData.auditFace={r,kind}
    scene.add(mesh)
   }
   for(const {contact} of contacts)contact.refresh(X,Z,false,true,p.e)
   activeX=X;activeZ=Z;activeY=Y
  }
  for(const {contact,spec} of contacts){
   source=undefined
   if(contact.blocked({...p,spec},p.x,p.z,p.ang,false))matches.push({spec,road:source?.r,kind:source?.kind,triangle})
  }
  return matches
 }
 return {pavement:sample,obstacle}
}


// Follow the wearing surface through mitred deck bends. The transport
// checks still use the ordinary GPS samples so they exercise its normal
// layer-selection inputs.
export function routeCollisionTrace(net){
 const joints=deckJoints(net),profiles=new WeakMap()
 return function trace(e,prior,next,laneOffset){
  let at,reverse=false
  const r=e.r
  if(r.deck){
   if(!profiles.has(r)){
    const profile=sections(r,net,joints),spans=new Map()
    for(let i=1;i<r.p.length;i++){
     const a=net.nodes.get(r.p[i-1].join(',')),b=net.nodes.get(r.p[i].join(','))
     const edge=a.out.find(possible=>possible.r===r&&possible.b===b)
     if(edge)spans.set(edge,deckSpan(r,i,profile,r.transition?'axis':false))
    }
    profiles.set(r,spans)
   }
   const spans=profiles.get(r)
   at=spans.get(e)||spans.get(e.rev)
   reverse=!spans.has(e)
  }
  const easing=Math.min(2.4,e.len*.5)
  const enter=prior?wrap(prior.ang-e.ang)*.5:0,exit=next?wrap(next.ang-e.ang)*.5:0
  return p=>{
   const t=p.t/e.len
   const offset=laneOffset??net.lane(e,Math.floor((r.lanes-1)/2),p.t,true)
   const [x,,z]=at?at(reverse?1-t:t,reverse?offset:-offset):[p.x,0,p.z]
   const ang=e.ang+enter*Math.max(0,1-p.t/easing)+exit*Math.max(0,1-(e.len-p.t)/easing)
   return {...p,x,z,ang}
  }
 }
}
