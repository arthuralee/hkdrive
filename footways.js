import * as T from 'three'
import earcut from 'earcut'
import {drapePolygon,drapeSegment} from './drape.js'
import {height} from './elevation.js'
import {wetness} from './weather.js'

const PAVEMENT=.135
export const GRASS_LEVEL=.145
const guardMaterial=new T.MeshLambertMaterial({color:0x7f8d86,side:T.DoubleSide})
const CELL=24
const BRICK=/^(Ferry Street|Shau Kei Wan Road|Queen's Road East|King's Road|Spring Garden Lane|Tung Choi Street|Fa Yuen Street|Temple Street|Nathan Road|Portland Street|Pei Ho Street|Reclamation Street|Des Voeux Road Central|Johnston Road|To Kwa Wan Road|Shanghai Street)$/
const VERGE=/^(?:(Stubbs|Peak|Magazine Gap|Deep Water Bay|Aberdeen Reservoir|Tai Tam|Big Wave Bay|Shek O|Mount Austin|Mount Parker) Road|Black['’]s Link)$/
const AUTO=/^(motorway|trunk)(?:_link)?$/
const clamp=(value,low,high)=>Math.max(low,Math.min(high,value))
const mix=(a,b,t)=>a+(b-a)*t
const cell=(x,z)=>Math.floor(x/CELL)+8192*Math.floor(z/CELL)
const hash=(x,z)=>((Math.imul(Math.floor(x*47), 73856093)^Math.imul(Math.floor(z*47),19349663))>>>0)/4294967296

function grid(){
 const buckets=new Map()
 function add(value,x,z,X,Z){
  for(let i=Math.floor(x/CELL);i<=Math.floor(X/CELL);i++){
   for(let j=Math.floor(z/CELL);j<=Math.floor(Z/CELL);j++){
    const key=i+8192*j
    let bucket=buckets.get(key)
    if(!bucket)buckets.set(key,bucket=[])
    bucket.push(value)
   }
  }
 }
 return {add,at:(x,z)=>buckets.get(cell(x,z))||[]}
}

const trackClearances=new WeakMap()
export function tramFootwayClearance(tracks){
 if(!tracks)return emptyTramClearance
 if(trackClearances.has(tracks))return trackClearances.get(tracks)
 const corridors=grid(),tiles=new Set()
 for(const {p} of tracks)for(let i=1;i<p.length;i++){
  const [x,z]=p[i-1],[X,Z]=p[i]
  const length=Math.hypot(X-x,Z-z)
  if(length<.02)continue
  const dx=(X-x)/length,dz=(Z-z)/length
  const along=p=>(p[0]-x)*dx+(p[2]-z)*dz
  const across=p=>(p[2]-z)*dx-(p[0]-x)*dz
  const width=.92, cap=.45
  const left=Math.min(x,X)-1.4,right=Math.max(x,X)+1.4
  const top=Math.min(z,Z)-1.4,bottom=Math.max(z,Z)+1.4
  corridors.add([p=>along(p)+cap,p=>length+cap-along(p),
    p=>across(p)+width,p=>width-across(p)],left,top,right,bottom)
  for(let i=Math.floor(left/200);i<=Math.floor(right/200);i++)
   for(let j=Math.floor(top/200);j<=Math.floor(bottom/200);j++)tiles.add(i+j*1000)
 }
 function candidates(points){
  const xs=points.map(p=>p[0]),zs=points.map(p=>p[2]),found=new Set()
  for(let i=Math.floor(Math.min(...xs)/CELL);i<=Math.floor(Math.max(...xs)/CELL);i++)
   for(let j=Math.floor(Math.min(...zs)/CELL);j<=Math.floor(Math.max(...zs)/CELL);j++)
    for(const corridor of corridors.at(i*CELL,j*CELL))found.add(corridor)
  return found
 }
 function clip(points,retained,removed=()=>{}){
  let pieces=[points]
  for(const corridor of candidates(points)){
   const next=[]
   for(let piece of pieces){
    if(corridor.some(plane=>piece.every(point=>plane(point)<0))){next.push(piece);continue}
    for(const plane of corridor){
     const [inside,outside]=splitFace(piece,plane)
     if(outside.length>=3)next.push(outside)
     piece=inside
     if(piece.length<3)break
    }
    if(piece.length>=3)removed(piece)
   }
   pieces=next
  }
  pieces.forEach(retained)
 }
 const clearance={clip,intersects:(x,z)=>tiles.has(Math.floor(x/200)+1000*Math.floor(z/200)),has:(x,z)=>corridors.at(x,z).some(planes=>planes.every(plane=>plane([x,0,z])>=0))}
 trackClearances.set(tracks,clearance)
 return clearance
}

const emptyTramClearance={clip:(points,emit)=>emit(points),intersects:()=>false,has:()=>false}

export function footwayIndex(data,crossingsAt,tram=tramFootwayClearance(data.tracks),onLand=()=>true){
 const roads=grid(),crossings=grid()
 for(const road of data.roads){
  if(road.tunnel||road.deck)continue
  const name=road.en||road.name||''
  const style=BRICK.test(name)?'brick':VERGE.test(name)?'concrete':'standard'
  let previous=road.p[0]
  for(const end of road.p.slice(1)){
   const [x,z]=previous,[X,Z]=end
   const length=Math.hypot(X-x,Z-z)
   previous=end
   if(length<.04)continue
   const half=road.w*.5,padding=half+2.5
   roads.add({x,z,dx:(X-x)/length,dz:(Z-z)/length,length,half,style:name==='Lin Cheung Road'&&Math.hypot((x+X)/2+607,(z+Z)/2-542.4)<260?'plaza':style,highway:AUTO.test(road.kind),pairedDrains:name==='Aberdeen Reservoir Road'},
     Math.min(x,X)-padding,Math.min(z,Z)-padding,Math.max(x,X)+padding,Math.max(z,Z)+padding)
  }
 }
 for(const [,points] of data.paint||[]){
  const xs=points.map(p=>p[0]),zs=points.map(p=>p[1])
  crossings.add(points,Math.min(...xs)-1.3,Math.min(...zs)-1.3,Math.max(...xs)+1.3,Math.max(...zs)+1.3)
 }
 function roadAt(x,z){
  let distance=1.75,result
  for(const road of roads.at(x,z)){
   const rx=x-road.x,rz=z-road.z
   const t=clamp(rx*road.dx+rz*road.dz,0,road.length)
   const score=Math.abs(Math.hypot(rx-road.dx*t,rz-road.dz*t)-road.half)
   if(score<distance){distance=score;result=road}
  }
  return result
 }
 function hasRoad(x,z){
  return roads.at(x,z).some(road=>{
   const rx=x-road.x,rz=z-road.z
   const t=clamp(rx*road.dx+rz*road.dz,0,road.length)
   return Math.hypot(rx-road.dx*t,rz-road.dz*t)<road.half-.28
  })
 }
 return {roadAt,hasRoad,tram,onLand,crossingsAt:crossingsAt||crossings.at}
}

function canvasFor(draw){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=256
 draw(canvas.getContext('2d'))
 return canvas
}

function mapTexture(canvas){
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace
 texture.wrapS=texture.wrapT=T.RepeatWrapping
 texture.anisotropy=4
 return texture
}

function aggregate(c,strength){
 const img=c.getImageData(0,0,256,256)
 for(let z=0;z<256;z++)for(let x=0;x<256;x++){
  const i=(z*256+x)*4,n=(hash(x,z)*.7+hash(x+700,z-27)*.3-.5)*strength
  for(let j=0;j<3;j++)img.data[i+j]+=n
 }
 c.putImageData(img,0,0)
}

export function sidewalkTexture(){
 return mapTexture(canvasFor(c=>{
  c.fillStyle='#a8a5a0'
  c.fillRect(0,0,256,256)
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   const brightness=151+Math.round(26*hash(i,j))
   c.fillStyle=`rgb(${brightness+3},${brightness+1},${brightness-3})`
   c.fillRect(i*64+1,j*64+1,63,63)
   c.fillStyle='rgba(234,232,225,.14)'
   c.fillRect(i*64+1,j*64+1,1,63)
  }
  aggregate(c,27)
 }))
}

export function footwayMaterial(){
 const concrete = canvasFor(c=>{
  c.fillStyle='#aaa8a1'
  c.fillRect(0,0,256,256)
  for(let i=0;i<60;i++){
   const x=hash(i,11)*256,y=hash(i,70)*256,r=5+26*hash(i,33)
   const gradient=c.createRadialGradient(x,y,0,x,y,r)
   gradient.addColorStop(0,i%2?'#403a3435':'#d7d5cd4c')
   gradient.addColorStop(1,'#88888800')
   c.fillStyle=gradient
   c.fillRect(x-r,y-r,r*2,r*2)
  }
  c.fillStyle='#827e73'
  c.fillRect(0,0,1,256)
  aggregate(c,42)
 })
 const brick = canvasFor(c=>{
  c.fillStyle='#68615b'
  c.fillRect(0,0,256,256)
  for(let j=0;j<8;j++)for(let i=-1;i<5;i++){
   const x=(i+(j%2)*.5)*64,y=j*32
   const v=Math.round((hash(i,j)-.5)*31)
   c.fillStyle=`rgb(${142+v},${94+v},${81+v})`
   c.fillRect(x+1,y+1,62,30)
   c.fillStyle='#d29d804a'
   c.fillRect(x+2,y+1,60,1)
  }
  aggregate(c,25)
 })
 const plaza = canvasFor(c=>{
  c.fillStyle='#726f69'
  c.fillRect(0,0,256,256)
  for(let j=0;j<8;j++)for(let i=-1;i<4;i++){
   const x=(i+(j%2)*.5)*64
   const v=128+Math.round(hash(i,j)*37)
   c.fillStyle=`rgb(${v},${v+2},${v+3})`
   c.fillRect(x+1,j*32+1,63,31)
  }
  aggregate(c,22)
 })
 const kerb = canvasFor(c=>{
  c.fillStyle='#aaa79d'
  c.fillRect(0,0,256,256)
  for(let i=0;i<4;i++){
   const v=154+Math.floor(hash(i,15)*19)
   c.fillStyle=`rgb(${v+4},${v+2},${v-4})`
   c.fillRect(i*64+1,0,63,256)
  }
  c.fillStyle='#625f53'
  for(let i=0;i<4;i++)c.fillRect(i*64,0,2,256)
  aggregate(c,45)
 })
 const drain = canvasFor(c=>{
  c.fillStyle='#524d44'
  c.fillRect(0,0,256,256)
  c.fillStyle='#302e2a'
  c.fillRect(9,18,238,220)
  for(let y=25;y<230;y+=25){
   c.fillStyle='#72695c'
   c.fillRect(19,y,218,8)
   c.fillStyle='#453e36'
   c.fillRect(19,y+8,218,4)
  }
  c.fillStyle='#6b6055'
  c.fillRect(117,12,15,232)
  aggregate(c,20)
 })
 const tactile = canvasFor(c=>{
  c.fillStyle='#aa8460'
  c.fillRect(0,0,256,256)
  for(let j=16;j<256;j+=32)for(let i=16;i<256;i+=32){
   c.fillStyle='#785b40'
   c.beginPath();c.arc(i+1,j+2,7,0,Math.PI*2);c.fill()
   c.fillStyle='#c4a080'
   c.beginPath();c.arc(i,j,6.5,0,Math.PI*2);c.fill()
  }
  aggregate(c,19)
 })
 // Tile borders repeat into the pad so the atlas can mipmap across joints.
 const atlas=document.createElement('canvas'),step=288,pad=16
 atlas.width=step*3;atlas.height=step*2
 const context=atlas.getContext('2d')
 for(const [i,canvas] of [kerb,concrete,brick,plaza,drain,tactile].entries()){
  const x=(i%3)*step,y=Math.floor(i/3)*step
  context.save()
  context.beginPath();context.rect(x,y,step,step);context.clip()
  for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++)context.drawImage(canvas,x+pad+256*u,y+pad+256*v)
  context.restore()
 }
 const material=new T.MeshLambertMaterial({map:mapTexture(atlas),vertexColors:true,side:T.DoubleSide})
 // The layer numbers follow canvas row order, starting at the top.
 material.map.flipY=false
 material.onBeforeCompile=shader=>{
  shader.uniforms.edgeWetness=wetness
  shader.vertexShader='attribute float footwayLayer; varying float footwayMap;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nfootwayMap=footwayLayer;')
  shader.fragmentShader='uniform float edgeWetness; varying float footwayMap;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   vec2 shift=vec2(mod(floor(footwayMap+.5),3.),floor(floor(footwayMap+.5)/3.))*288.;
   vec2 scale=vec2(256./864.,256./576.);
   vec2 atlasUV=(shift+vec2(16.))/vec2(864.,576.)+fract(vMapUv)*scale;
   diffuseColor*=textureGrad(map,atlasUV,dFdx(vMapUv)*scale,dFdy(vMapUv)*scale);
   diffuseColor.rgb*=mix(1.,.73,edgeWetness);
  `)
 }
 material.customProgramCacheKey=()=>'footway-atlas'
 return material
}

const walkShapes=new WeakMap()
export function walkShapesFor(chunk){
 if(walkShapes.has(chunk))return walkShapes.get(chunk)
 const [x,z,walk,roads,grass]=chunk
 const fragments=new Map(),matched=new Set()
 const key=ring=>ring.map(p=>p.join(',')).sort().join('/')
 for(const polygon of grass){
  const [ring]=polygon
  if(polygon.length!==1||ring.length!==3)continue
  if(ring.some(([a,b])=>a===x||a===x+200||b===z||b===z+200))continue
  const area=Math.abs(ringArea(ring))*.5
  const perimeter=ring.reduce((sum,[a,b],j)=>{
   const [c,d]=ring[(j+1)%ring.length]
   return sum+Math.hypot(c-a,d-b)
  },0)
  if(area<34&&perimeter>0&&2*area/perimeter<1.2)fragments.set(key(ring),polygon)
 }
 const pavement=fragments.size?walk.map(([outer,...holes])=>[outer,...holes.filter(ring=>{
  if(ring.length!==3)return true
  const match=fragments.get(key(ring))
  if(match)matched.add(match)
  return !match
 })]):walk
 // An enclosed polygon this narrow is a leftover clipping sliver. Fill
 // exactly the matching sidewalk hole, preserving roadside grass widths.
 const result=matched.size?[x,z,pavement,roads,grass.filter(poly=>!matched.has(poly))]:chunk
 walkShapes.set(chunk,result)
 return result
}

// Radius cuts apply to matched asphalt and sidewalk corners. Identical arcs
// in opposite ring order leave the original coverage and chunk seams intact.
export function roundedFootwayCorners(chunk,openings,index){
 chunk=walkShapesFor(chunk)
 const [x,z,sidewalk,asphalt,grass]=chunk
 if(!sidewalk.length||!asphalt.length)return chunk
 const key=p=>p.join(',')
 const relative=(p,q)=>[q[0]-p[0],q[1]-p[1]]
 const candidates=new Map(),matched=new Map()
 for(const poly of sidewalk)for(const [part,ring] of poly.entries()){
  const inward=Math.sign(ringArea(ring))*(part?-1:1)
  for(const [i,p] of ring.entries()){
   const a=ring[(i+ring.length-1)%ring.length],b=ring[(i+1)%ring.length]
   const [ax,az]=relative(p,a),[bx,bz]=relative(p,b)
   const first=Math.hypot(ax,az),second=Math.hypot(bx,bz)
   const survey=p[0]===-2188.18&&p[1]===6743.05
   if(!survey){
    // Leave already smooth curves, tiny islands and vertices on tile seams.
    if(first<3||second<3||ax*bx+az*bz<first*second*.16||(ax*bz-az*bx)*inward>=0)continue
    if(p[0]-x<1.2||x+200-p[0]<1.2||p[1]-z<1.2||z+200-p[1]<1.2)continue
    if(openings?.contains(...p,1.2)||index?.crossingsAt(...p).some(points=>points.some(q=>Math.hypot(...relative(p,q))<2.3)))continue
    if(grass.some(poly=>nearGrass(poly,p)))continue
   }
   const distance=survey?2.65:Math.min(1.05,first*.15,second*.15)
   const end=q=>p.map((value,j)=>mix(value,q[j],distance/Math.hypot(...relative(p,q))))
   candidates.set(key(p),{a:key(a),b:key(b),first:end(a),second:end(b)})
  }
 }
 if(!candidates.size)return chunk
 function replace(polys,lookup,reversed){
  return polys.map(poly=>poly.map(ring=>ring.flatMap((p,i)=>{
   const candidate=lookup.get(key(p))
   if(!candidate)return [p]
   const a=key(ring[(i+ring.length-1)%ring.length]),b=key(ring[(i+1)%ring.length])
   const forward=a===candidate.a&&b===candidate.b
   const reverse=a===candidate.b&&b===candidate.a
   if(reversed&&reverse)matched.set(key(p),candidate)
   if(reversed?!reverse:!forward)return [p]
   const {first,second}=candidate
   const arc=Array.from({length:7},(_,j)=>{
    const t=j/6,k=1-t
    return p.map((value,j)=>k*k*first[j]+2*t*k*value+t*t*second[j])
   })
   return reverse?arc.reverse():arc
  })))
 }
 const roads=replace(asphalt,candidates,true)
 return matched.size?[x,z,replace(sidewalk,matched,false),roads,grass]:chunk
}

function nearGrass(poly,p){
 let inside=false
 for(const ring of poly){
  let [ax,az]=ring.at(-1)
  for(const [bx,bz] of ring){
   const dx=bx-ax,dz=bz-az
   const t=clamp(((p[0]-ax)*dx+(p[1]-az)*dz)/(dx*dx+dz*dz||1),0,1)
   if(Math.hypot(p[0]-ax-dx*t,p[1]-az-dz*t)<1.2)return true
   if((az>p[1])!==(bz>p[1])&&p[0]<ax+(p[1]-az)*dx/dz)inside=!inside
   ax=bx;az=bz
  }
 }
 return inside
}

function ringArea(ring){
 let area=0,[x,z]=ring.at(-1)
 for(const [X,Z] of ring){
  area+=x*Z-X*z
  x=X;z=Z
 }
 return area
}

function splitFace(poly,plane){
 const inside=[],outside=[]
 let p=poly.at(-1),d=plane(p)
 for(const q of poly){
  const e=plane(q)
  if((d<0)!==(e<0)){
   const t=d/(d-e)
   const middle=p.map((v,i)=>mix(v,q[i],t))
   inside.push(middle);outside.push(middle)
  }
  ;(e<0?outside:inside).push(q)
  p=q;d=e
 }
 return [inside,outside]
}

const pavingClips=new WeakMap()
function clipPaving(poly,points,emit){
 if(!poly){emit(points);return}
 let triangles=pavingClips.get(poly)
 if(!triangles){
  const coords=[],holes=[]
  for(const ring of poly){
   if(coords.length)holes.push(coords.length/2)
   for(const point of ring)coords.push(...point)
  }
  const indices=earcut(coords,holes)
  triangles=[]
  for(let i=0;i<indices.length;i+=3){
   const vertices=indices.slice(i,i+3).map(index=>coords.slice(index*2,index*2+2))
   const sign=Math.sign(ringArea(vertices))
   const planes=vertices.map(([x,z],j)=>{
    const [X,Z]=vertices[(j+1)%3]
    return p=>sign*((X-x)*(p[2]-z)-(Z-z)*(p[0]-x))
   })
   const xs=vertices.map(p=>p[0]),zs=vertices.map(p=>p[1])
   triangles.push({planes,left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...zs),bottom:Math.max(...zs)})
  }
  pavingClips.set(poly,triangles)
 }
 const xs=points.map(p=>p[0]),zs=points.map(p=>p[2])
 const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...zs),bottom=Math.max(...zs)
 for(const candidate of triangles){
  if(candidate.left>right||candidate.right<left||candidate.top>bottom||candidate.bottom<top)continue
  let clipped=points
  for(const plane of candidate.planes){
   ;[clipped]=splitFace(clipped,plane)
   if(clipped.length<3)break
  }
  if(clipped.length>=3)emit(clipped)
 }
}

export function footwayTile(index,x,z,openings,material){
 const position=[],uv=[],color=[],triangles=[],layers=[]
 const ramps=[],guards=[]
 const tram=index.tram.intersects(x,z)?index.tram:emptyTramClearance
 function emit(id,piece){
  const first=position.length/3
  for(const [x,y,z,u,v,shade] of piece){
   position.push(x,y,z);uv.push(u,v);color.push(shade,shade,shade);layers.push(id)
  }
  for(let j=2;j<piece.length;j++)triangles.push(first,first+j-1,first+j)
 }
 function face(id,points,wall=false){
  function finish(piece){
   if(openings)openings.clip(piece,p=>emit(id,p),0,false)
   else emit(id,piece)
  }
  tram.clip(points,piece=>{
   if(wall)finish(piece)
   else drapePolygon(piece,finish)
  })
 }
 function* ringSteps(ring,hole,poly){
  if(ring.length<3)return
  const inward=Math.sign(ringArea(ring))*(hole?-1:1)
  let distance=0
  for(let i=0;i<ring.length;i++){
   if(i%8===0)yield
   const [ax,az]=ring[i],[bx,bz]=ring[(i+1)%ring.length]
   const length=Math.hypot(bx-ax,bz-az)
   if(length<.025)continue
   const origin=distance
   distance+=length
   if(ax===bx&&(ax===x||ax===x+200)||az===bz&&(az===z||az===z+200))continue
   const dx=(bx-ax)/length,dz=(bz-az)/length,nx=-dz*inward,nz=dx*inward
   function join(a,b){
    const edgeLength=Math.hypot(b[0]-a[0],b[1]-a[1])
    if(edgeLength<.025)return 0
    const ex=(b[0]-a[0])/edgeLength,ez=(b[1]-a[1])/edgeLength
    return clamp((dz*ex-dx*ez)*inward/Math.max(.2,1+dx*ex+dz*ez),-.85,.85)
   }
   const startJoin=join(ring[(i+ring.length-1)%ring.length],ring[i])
   const endJoin=join(ring[(i+1)%ring.length],ring[(i+2)%ring.length])
   const road=index.roadAt((ax+bx)/2,(az+bz)/2)
   const foot=(t,s,y,u,v,shade)=>[ax+dx*t+nx*s,y,az+dz*t+nz*s,u,v,shade]
   function profile(t,s,y,u,v,shade){
    const shift=t===0?startJoin*s:t===length?endJoin*s:0
    return foot(t+shift,s,y,u,v,shade)
   }
   const rise=PAVEMENT
   if(!road&&!hole){
    const count=Math.ceil(length/2.8)
    let previous
    for(let j=0;j<count;j++){
     const a=j*length/count,b=(j+1)*length/count
     const exposed=[a+.18*(b-a),(a+b)/2,b-.18*(b-a)].every(t=>{
      const [x,,z]=foot(t,0,0)
      if(openings?.contains?.(x,z,.5)||tram.has(x,z)||index.hasRoad(x-nx*1.45,z-nz*1.45))return false
      const level=height(x,z),below=height(x-nx*2.4,z-nz*2.4)
      const inland=height(x+nx*1.1,z+nz*1.1)
      const water=!index.onLand(x-nx*1.7,z-nz*1.7)&&level>.8
      return Math.abs(inland-level)<.75 && (level-below>1.65 || water)
     })
     if(!exposed){previous=null;continue}
     const rail=(t,h)=>{
      const [x,,z]=foot(t,.17,0)
      return [x,height(x,z)+PAVEMENT+h,z]
     }
     const first=rail(a,0),last=rail(b,0)
     function bar(p,q,width,height){
      const [x,y,z]=p,[X,Y,Z]=q
      const l=Math.hypot(X-x,Z-z)
      if(l<.01)return
      const nx=(Z-z)*width/(2*l),nz=(x-X)*width/(2*l)
      const A=[x+nx,y,z+nz],B=[X+nx,Y,Z+nz],C=[X-nx,Y,Z-nz],D=[x-nx,y,z-nz]
      const top=p=>[p[0],p[1]+height,p[2]]
      for(const [a,b,c,d] of [[A,B,C,D],[A,B,top(B),top(A)],[B,C,top(C),top(B)],
         [C,D,top(D),top(C)],[D,A,top(A),top(D)],[top(D),top(C),top(B),top(A)]])
       guards.push(...a,...b,...c,...a,...c,...d)
     }
     const post=p=>bar([p[0]-dx*.035,p[1]-.025,p[2]-dz*.035],
      [p[0]+dx*.035,p[1]-.025,p[2]+dz*.035],.07,1.13)
     if(!previous)post(first)
     post(last)
     for(const h of [.52,1.04])bar(rail(a,h),rail(b,h),.055,.055)
     previous=last
    }
   }
   const bands=[]
   if(road&&!road.highway){
    const seen=new Set()
    for(let t=0;t<=length+2;t+=4){
     for(const points of index.crossingsAt(ax+dx*Math.min(t,length),az+dz*Math.min(t,length))){
      if(seen.has(points))continue
      seen.add(points)
      const along=[],lateral=[]
      for(const [px,pz] of points){
       along.push((px-ax)*dx+(pz-az)*dz)
       lateral.push((px-ax)*nx+(pz-az)*nz)
      }
      const near=Math.max(...lateral)
      if(near< -1.12||near>.42)continue
      const start=clamp(Math.min(...along)-.32,0,length)
      const end=clamp(Math.max(...along)+.32,0,length)
      if(end-start>.16)bands.push([start,end])
     }
    }
   }
   bands.sort((a,b)=>a[0]-b[0])
   const merged=[]
   for(const band of bands){
    const previous=merged.at(-1)
    if(previous&&band[0]-previous[1]<.8)previous[1]=Math.max(previous[1],band[1])
    else merged.push(band)
   }
   const zones=merged.filter(([a,b])=>b-a>=1).map(([a,b])=>[a,Math.min(a+.42,(a+b)/2),Math.max(b-.42,(a+b)/2),b])
   function top(t){
    for(const [a,b,c,d] of zones){
     if(t>=a&&t<=d)return mix(.027,rise,Math.abs(t-clamp(t,b,c))/.42)
    }
    return rise
   }
   const stops=[0,length,...zones.flat()].sort((a,b)=>a-b)
   const stone=road?.style==='concrete'?.126:.205
   for(let j=1;j<stops.length;j++){
    const a=stops[j-1],b=stops[j]
    if(b-a<.001)continue
    const u=(origin+a)/3.6,v=(origin+b)/3.6
    let prior
    drapeSegment(foot(a,0,0,u,0,1),foot(b,0,0,v,0,1),p=>{
     if(prior){
      const t=(prior[0]-ax)*dx+(prior[2]-az)*dz,e=(p[0]-ax)*dx+(p[2]-az)*dz
      function curbBase(v){
       if(road)return -.055
       if(v[1]<25&&!index.onLand(v[0]-nx*1.7,v[2]-nz*1.7))return -2-v[1]
       return Math.min(-.055,height(v[0]-nx*.35,v[2]-nz*.35)-v[1]-.04)
      }
      const low=curbBase(prior),end=curbBase(p)
      const q=(v,offset,shade)=>[v[0],v[1]+offset,v[2],v[3],.42,shade]
      face(0,[q(prior,low,.68),q(p,end,.68),q(p,top(e)-(road?.022:0),.85),q(prior,top(t)-(road?.022:0),.85)],true)
     }
     prior=p
    })
    if(!road)continue
    const cap=top((a+b)/2)<rise-.01?foot:profile
    face(0,[cap(a,0,top(a)-.022,u,0,.88),cap(b,0,top(b)-.022,v,0,.88),cap(b,.044,top(b)+.009,v,.18,1.10),cap(a,.044,top(a)+.009,u,.18,1.10)])
    face(0,[cap(a,.044,top(a)+.009,u,.18,1.10),cap(b,.044,top(b)+.009,v,.18,1.10),cap(b,stone,top(b)+.009,v,.4,.98),cap(a,stone,top(a)+.009,u,.4,.98)])
   }
   if(!road)continue
   const gutter=road.highway?.18:road.style==='concrete'?.34:.30
   const shade=.66+hash(ax,az)*.12
   face(1,[profile(0,-.015,.006,origin/4,0,shade*.77),profile(length,-.015,.006,distance/4,0,shade*.77),profile(length,-gutter,.008,distance/4,.14,shade),profile(0,-gutter,.008,origin/4,.14,shade)])
   const style=road.style
   let width=style==='plaza'?8.5:style==='brick'?2.25:style==='concrete'?1.25:0
   if(width&&!road.highway){
    // Keep the paving lane clear of opposing asphalt on narrow islands.
    for(let t of [0,length*.5,length]){
     for(let s=.5;s<=width;s+=.45){
      const [x,,z]=profile(t,s,0,0,0,1)
      if(index.hasRoad(x,z)){width=s-.4;break}
     }
    }
    const id=style==='plaza'?3:style==='brick'?2:1
    const size=style==='concrete'?3:1.33
    for(let j=1;j<stops.length;j++){
     const a=stops[j-1],b=stops[j]
     if(width<=stone||b-a<.001||top((a+b)/2)<rise-.01)continue
     const points=[profile(a,stone,PAVEMENT+.006,(origin+a)/size,stone/size,1),profile(b,stone,PAVEMENT+.006,(origin+b)/size,stone/size,1),
      profile(b,width,PAVEMENT+.006,(origin+b)/size,width/size,1),profile(a,width,PAVEMENT+.006,(origin+a)/size,width/size,1)]
     clipPaving(poly,points,piece=>face(id,piece))
    }
   }
   for(const [a,b,c,d] of zones){
    const depth=.82
    const at=(s,t)=>foot(s,t,mix(top(s),PAVEMENT,t/depth),s,.09+t,1)
    for(const [l,r] of [[a,b],[b,c],[c,d]]){
     if(r-l<.001)continue
     const patch=[at(l,0),at(r,0),at(r,depth),at(l,depth)]
     face(1,patch)
     if(l===b&&r===c){
      const pad=(s,t)=>foot(s,t,mix(top(s),PAVEMENT,t/depth)+.003,s/.56,t/.56,.95)
      face(5,[pad(l,stone),pad(r,stone),pad(r,.66),pad(l,.66)])
     }
    }
    ramps.push({minX:Math.min(ax+dx*a,ax+dx*d)+Math.min(0,nx*depth),maxX:Math.max(ax+dx*a,ax+dx*d)+Math.max(0,nx*depth),
     minZ:Math.min(az+dz*a,az+dz*d)+Math.min(0,nz*depth),maxZ:Math.max(az+dz*a,az+dz*d)+Math.max(0,nz*depth),
     planes:[p=>(p[0]-ax)*dx+(p[2]-az)*dz-a,p=>d-(p[0]-ax)*dx-(p[2]-az)*dz,
      p=>(p[0]-ax)*nx+(p[2]-az)*nz+1e-6,p=>depth-(p[0]-ax)*nx-(p[2]-az)*nz]})
   }
   const period=road.pairedDrains?16:style==='concrete'?27:21
   const shift=hash(road.x,road.z)*period
   for(let t=Math.ceil((origin+1-shift)/period)*period+shift-origin;t<length-1;t+=period){
    if(zones.some(([a,,,d])=>t>a-.8&&t<d+.8))continue
    const pair=road.pairedDrains||hash(ax+t*dx,az+t*dz)<.19
    for(const center of pair?[t-.34,t+.34]:[t]){
     face(4,[foot(center-.265,-.025,.017,0,0,1),foot(center+.265,-.025,.017,0,1,1),
      foot(center+.265,-gutter+.024,.017,1,1,1),foot(center-.265,-gutter+.024,.017,1,0,1)])
    }
   }
  }
 }
 function pavement(points,ground){
  tram.clip(points,piece=>pavementRamps(piece,ground),
   piece=>{
    ground(piece.map(([x,,z])=>[x,.009,z]))
    // Close the exposed riser along the shared track bed. Extrude the
    // exact clipped edges instead of cutting a strip through the kerb.
    for(let i=0;i<piece.length;i++){
     const [x,,z]=piece[i],[X,,Z]=piece[(i+1)%piece.length]
     const dx=X-x,dz=Z-z,d=Math.hypot(dx,dz)
     if(d<.002)continue
     const u=(x+X)/2,v=(z+Z)/2
     if(tram.has(u+.008*dz/d,v-.008*dx/d)===tram.has(u-.008*dz/d,v+.008*dx/d))continue
     let prev
     drapeSegment([x,0,z],[X,0,Z],p=>{
      if(prev){
       const [a,b,c]=prev,[e,f,g]=p
       const edge=[[a,b+.008,c],[e,f+.008,g],[e,f+PAVEMENT,g],[a,b+PAVEMENT,c]]
       const finish=q=>emit(0,q.map(([x,y,z])=>[x,y,z,0,0,.74]))
       if(openings)openings.clip(edge,finish,0,false)
       else finish(edge)
      }
      prev=p
     })
    }
   })
 }
 function* grassEdges(ring){
  for(let i=0;i<ring.length;i++){
   if(i%12===0)yield
   const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length]
   if(a===c&&(a===x||a===x+200)||b===d&&(b===z||b===z+200))continue
   const length=Math.hypot(c-a,d-b)
   if(length<.025)continue
   const dx=(c-a)/length,dz=(d-b)/length
   let last
   drapeSegment([a,0,b],[c,0,d],point=>{
    const previous=last
    last=point
    if(!previous)return
    const [u,,v]=previous,[U,,V]=point
    if(!index.roadAt((u+U)*.5,(v+V)*.5))return
    const edge=([x,y,z],level)=>[x,y+level,z,(x-a)*dx+(z-b)*dz,level,.78]
    face(0,[edge(previous,GRASS_LEVEL),edge(point,GRASS_LEVEL),edge(point,-.075),edge(previous,-.075)],true)
   })
  }
 }
 function pavementRamps(points,emit){
  if(!ramps.length){emit(points);return}
  const xs=points.map(p=>p[0]),zs=points.map(p=>p[2])
  const minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs)
  let remaining=[points]
  for(const ramp of ramps){
   if(minX>ramp.maxX||maxX<ramp.minX||minZ>ramp.maxZ||maxZ<ramp.minZ)continue
   const next=[]
   for(let piece of remaining){
    if(ramp.planes.some(plane=>piece.every(point=>plane(point)<0))){next.push(piece);continue}
    for(const plane of ramp.planes){
     const [inside,outside]=splitFace(piece,plane)
     if(outside.length>=3)next.push(outside)
     piece=inside
     if(piece.length<3)break
    }
   }
   remaining=next
  }
  remaining.forEach(emit)
 }
 function addTo(group){
  if(guards.length){
   const geometry=new T.BufferGeometry()
   geometry.setAttribute('position',new T.Float32BufferAttribute(guards,3))
   geometry.computeVertexNormals()
   const mesh=new T.Mesh(geometry,guardMaterial)
   mesh.name='Pavement edge guards'
   mesh.userData.solid=true
   mesh.receiveShadow=true
   group.add(mesh)
  }
  if(!triangles.length)return
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(position,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.setAttribute('color',new T.Float32BufferAttribute(color,3))
  geometry.setAttribute('footwayLayer',new T.Float32BufferAttribute(layers,1))
  geometry.setIndex(triangles)
  geometry.computeVertexNormals()
  const mesh=new T.Mesh(geometry,material)
  mesh.name='Kerbs and footways'
  mesh.receiveShadow=true
  group.add(mesh)
 }
 function ring(points,hole){
  for(const _ of ringSteps(points,hole)){} // synchronous geometry audits
 }
 return {ring,ringSteps,pavement,grassEdges,addTo}
}
