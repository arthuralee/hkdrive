import * as T from 'three'
import {height} from './elevation.js'
import {roadY} from './decks.js'
import {mottling} from './terrain-color.js'

const TAU=Math.PI*2
const UP=new T.Vector3(0,1,0)
const CELL=56
const profiles={
 street:{width:.29,fork:.53,base:.55,radius:.017,limbs:5,palette:[0x61773a,0x526534,0x657943]},
 banyan:{width:.52,fork:.43,base:.49,radius:.031,limbs:7,palette:[0x607043,0x506039,0x6d7b47]},
 park:{width:.36,fork:.46,base:.48,radius:.021,limbs:6,palette:[0x698348,0x4e6739,0x617d43]},
 wood:{width:.31,fork:.37,base:.37,radius:.015,limbs:4,palette:[0x4d6439,0x5d713d,0x586d46]},
 palm:{width:.33,fork:.80,base:.72,radius:.018,limbs:0,palette:[0x687e39,0x6e8041,0x566c37]}
}

function randomSource(seed){
 return ()=>{
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  return seed/4294967296
 }
}

function texture(width,depth,shade){
 const pixels=new Uint8Array(width*depth*4)
 for(let y=0;y<depth;y++)for(let x=0;x<width;x++){
  const i=(y*width+x)*4,v=shade(x,y)
  pixels[i]=v*1.025
  pixels[i+1]=v
  pixels[i+2]=v*.94
  pixels[i+3]=255
 }
 const map=new T.DataTexture(pixels,width,depth)
 map.colorSpace=T.SRGBColorSpace
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true
 map.minFilter=T.LinearMipmapLinearFilter
 map.magFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}

function foliageMap(){
 const n=128,random=randomSource(5048)
 const values=new Uint8Array(n*n),clusters=new Float32Array(n*n)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=y*n+x
  clusters[i]=.58*mottling(x/32,y/32,72,4)+.42*mottling(x*11/n,y*11/n,65,11)
  values[i]=91+clusters[i]*106+random()*24
 }
 // Individual overlapping leaves and veins survive the nearest viewing distances.
 for(let i=0;i<1100;i++){
  const x=Math.floor(random()*n),y=Math.floor(random()*n)
  const angle=random()*TAU,s=Math.sin(angle),c=Math.cos(angle)
  const length=1.4+random()*3.8,width=.8+random()*1.65
  const shade=91+clusters[y*n+x]*143+random()*48
  for(let v=-6;v<=6;v++)for(let u=-6;u<=6;u++){
   const along=(u*c+v*s)/length,across=(v*c-u*s)/width
   if(along*along+across*across>.94)continue
   const p=((y+v+n)%n)*n+(x+u+n)%n
   values[p]=Math.min(248,shade+17*along+9*(1-Math.abs(across))+(Math.abs(across)<.19?9:0))
  }
 }
 return texture(n,n,(x,y)=>values[y*n+x])
}

function barkMap(){
 const random=randomSource(559)
 const grain=Array.from({length:64},()=>random())
 return texture(128,128,(x,y)=>{
  const index=(Math.floor(x/2+1.7*Math.sin(y*TAU/128+x*.13))+64)%64
  const ridge=grain[index],crack=ridge<.23?-32:0
  return 147+ridge*75+crack+random()*17+6*Math.sin(y*TAU/16+.3*x)
 })
}

function boleGeometry(){
 // Ring positions include a shallow root flare and gradual taper to the fork.
 const profile=[[1.23,-.53],[1.19,-.47],[.96,-.31],[.84,.08],[.70,.49]]
 const points=[new T.Vector2(0,profile[0][1]),...profile.map(([r,y])=>new T.Vector2(r,y)),new T.Vector2(0,profile.at(-1)[1])]
 return new T.LatheGeometry(points,7)
}

function crownGeometry(detail,fringe=false){
 const geometry=new T.IcosahedronGeometry(1,detail)
 const positions=geometry.attributes.position,normals=geometry.attributes.normal
 const colors=[],p=new T.Vector3(),normal=new T.Vector3()
 for(let i=0;i<positions.count;i++){
  p.fromBufferAttribute(positions,i)
  const lobes=Math.sin(6*p.x+2*p.y)*Math.cos(5*p.z-p.x)
  const folds=Math.sin(8*p.y+3*p.z+2*p.x)
  const bumps=.87+.114*lobes+.061*folds
  positions.setXYZ(i,p.x*bumps,p.y*bumps,p.z*bumps)
  normal.fromBufferAttribute(normals,i).lerp(p,.75).normalize()
  normals.setXYZ(i,normal.x,normal.y,normal.z)
  const light=.69+.34*p.y+.14*lobes+.07*folds
  colors.push(light*(.98+.04*p.y),light,light*(.97-.07*p.y))
 }
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 if(!fringe)return geometry
 const positionList=Array.from(positions.array),normalList=Array.from(normals.array)
 const uvList=Array.from(geometry.attributes.uv.array)
 const random=randomSource(4911),tangent=p.clone(),bitangent=p.clone(),center=p.clone()
 const a=p.clone(),b=p.clone(),c=p.clone(),d=p.clone()
 // Leaves beyond the lobed core break up the outline from every angle.
 for(let i=0;i<26;i++){
  const y=1-2*(i+.5)/26,a0=i*2.39996+random()*.22,r=Math.sqrt(1-y*y)
  normal.set(Math.cos(a0)*r,y,Math.sin(a0)*r)
  tangent.crossVectors(UP,normal).normalize().applyAxisAngle(normal,random()*TAU)
  bitangent.crossVectors(normal,tangent)
  center.copy(normal).multiplyScalar(.91+random()*.10)
  const length=.14+random()*.13,wide=.08+random()*.07
  a.copy(center).addScaledVector(tangent,-length*.55)
  b.copy(center).addScaledVector(bitangent,wide)
  c.copy(center).addScaledVector(tangent,length).addScaledVector(normal,.10)
  d.copy(center).addScaledVector(bitangent,-wide*.78)
  const light=.72+.25*y+random()*.17
  const u=random(),v=random()
  for(const [point,x,z] of [[a,0,.05],[d,.04,0],[c,.11,.05],[c,.11,.05],[b,.04,.1],[a,0,.05]]){
   positionList.push(point.x,point.y,point.z)
   normalList.push(normal.x,normal.y,normal.z)
   uvList.push(u+x,v+z)
   colors.push(light*(.98+.04*y),light,light*(.97-.07*y))
  }
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(positionList,3))
 geometry.setAttribute('normal',new T.Float32BufferAttribute(normalList,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uvList,2))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 return geometry
}

let clusterMaterial,clusterGeometry
function leafMaterial(){
 if(clusterMaterial)return clusterMaterial
 clusterMaterial=new T.MeshLambertMaterial({map:foliageMap(),vertexColors:true})
 clusterMaterial.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   // Break the hard outline of low-poly crowns into overlapping clumps.
   // Mips average the cutouts away in the distance.
   vec2 uv=vMapUv*1.85;
   vec3 clump=texture2D(map,uv).rgb;
   float detail=1.-smoothstep(.009,.083,length(fwidth(uv)));
   vec3 face=normalize(vNormal);
   float fringe=1.-abs(dot(face,normalize(vViewPosition)));
   if((clump.g-.085)<fringe*fringe*.40*detail)discard;
   diffuseColor.rgb*=mix(vec3(.78,.85,.92),vec3(1.34,1.30,.98),clump.g)
      *clamp(.27+clump.g*1.68,.48,1.86);
  `)
 }
 return clusterMaterial
}

// Roadside detail batches use the same opaque canopy and texture as the
// streamed tree inventory while keeping their original 80 triangles per lobe.
export function leafClusters(){
 return [clusterGeometry??=crownGeometry(1),leafMaterial()]
}

function palmGeometry(){
 const random=randomSource(732),positions=[],colors=[]
 function triangle(a,b,c,shade){
  positions.push(...a,...b,...c)
  for(let i=0;i<3;i++)colors.push(shade,shade,shade*.94)
 }
 const arc=(t,dx,dz,arch,drop)=>[t*dx,Math.sin(t*Math.PI*.91)*arch-t*t*drop,t*dz]
 for(let i=0;i<11;i++){
  const angle=i*2.39996+random()*.34,reach=.60+.43*random()
  const dx=Math.cos(angle)*reach,dz=Math.sin(angle)*reach
  const arch=i<8?.30+random()*.17:.66+random()*.29,drop=i<8?.22+random()*.22:-.13
  const sideX=-Math.sin(angle),sideZ=Math.cos(angle),rib=.016
  for(let j=0;j<8;j++){
   const start=arc(j/8,dx,dz,arch,drop),end=arc((j+1)/8,dx,dz,arch,drop)
   const left=[start[0]+sideX*rib,start[1],start[2]+sideZ*rib]
   const right=[start[0]-sideX*rib,start[1],start[2]-sideZ*rib]
   triangle(left,right,end,.84)
   const at=arc((j+.25)/8,dx,dz,arch,drop),along=arc((j+.93)/8,dx,dz,arch,drop)
   for(const sign of [-1,1]){
    const span=sign*(.12+.10*Math.sin((j+.7)/8*Math.PI))*(1-.075*j)
    const tip=[at[0]+dx*.14+sideX*span,at[1]-.10-Math.abs(span)*.19,at[2]+dz*.14+sideZ*span]
    const fold=[at[0]+dx*.09+sideX*span*.51,at[1]+.022,at[2]+dz*.09+sideZ*span*.51]
    triangle(at,fold,tip,.73+random()*.19)
    triangle(fold,along,tip,.89+random()*.10)
   }
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.computeVertexNormals()
 return geometry
}

function meshes(points,assets,near,originX,originZ,net){
 const group=new T.Group()
 group.position.set(originX,0,originZ)
 const transforms={trunks:[],branches:[],crowns:[],palms:[]}
 const object=new T.Object3D(),span=new T.Vector3(),color=new T.Color()
 function add(type,x,y,z,w,h,d,yaw,tint){
  object.rotation.set(0,yaw,0)
  object.position.set(x,y,z)
  object.scale.set(w,h,d)
  object.updateMatrix()
  transforms[type].push([object.matrix.clone(),tint.clone()])
 }
 function branch(x,y,z,tx,ty,tz,radius,tint){
  span.set(tx-x,ty-y,tz-z)
  const length=span.length()
  object.quaternion.setFromUnitVectors(UP,span.divideScalar(length))
  object.position.set((x+tx)*.5,(y+ty)*.5,(z+tz)*.5)
  object.scale.set(radius,length,radius)
  object.updateMatrix()
  transforms.branches.push([object.matrix.clone(),tint.clone()])
 }
 for(const [worldX,worldZ,size,style='wood',spread,dbh] of points){
  const profile=profiles[style]||profiles.wood
  const x=worldX-originX,z=worldZ-originZ
  const random=randomSource(Math.imul(Math.round(worldX*100),521287)^Math.imul(Math.round(worldZ*100),918197))
  const h=size||6.4+random()*5.5,y=height(worldX,worldZ)
  const yaw=random()*TAU,width=spread?Math.min(h*.73,spread*.45):h*profile.width*(.84+random()*.28)
  const leaf=color.setHex(profile.palette[Math.floor(random()*profile.palette.length)]).multiplyScalar(1.69)
  const bark=new T.Color().setHSL(.075+random()*.055,.10+random()*.14,(style==='palm'?.32:.23)+random()*.12)
  const fork=h*profile.fork,radius=dbh?Math.max(.055,Math.min(.59,dbh/1900)):Math.max(.055,h*profile.radius*(.83+random()*.27))
  const roads=net?.around(worldX,worldZ).filter(e=>{
   if(e.r.tunnel)return false
   const t=Math.max(0,Math.min(e.len,(worldX-e.a.x)*e.dx+(worldZ-e.a.z)*e.dz))
   return Math.hypot(worldX-e.a.x-t*e.dx,worldZ-e.a.z-t*e.dz)<e.r.w/2+width*2+1
  })
  function obstructed(x,z,low,high,reach){
   for(const e of roads||[]){
    const t=Math.max(0,Math.min(e.len,(x-e.a.x)*e.dx+(z-e.a.z)*e.dz))
    if(Math.hypot(x-e.a.x-t*e.dx,z-e.a.z-t*e.dz)>e.r.w/2+reach+(e.r.deck?.55:0))continue
    const surface=roadY(e,x,z)
    if(low<surface+(e.r.deck?4.7:4.35)&&high>surface-(e.r.deck?1.25:0))return true
   }
   return false
  }
  if(obstructed(worldX,worldZ,y,y+h,radius))continue
  function clearBranch(x,y,z,tx,ty,tz,radius,tint){
   if(roads?.length){
    const count=Math.max(1,Math.ceil(Math.hypot(tx-x,ty-y,tz-z)/1.3))
    for(let i=0;i<=count;i++){
     const t=i/count,level=y+(ty-y)*t
     if(obstructed(originX+x+(tx-x)*t,originZ+z+(tz-z)*t,level-radius,level+radius,radius))return
    }
   }
   branch(x,y,z,tx,ty,tz,radius,tint)
  }
  add('trunks',x,y+fork*.50-.13,z,radius,fork+.22,radius,yaw,bark)
  if(style==='palm'){
   if(!obstructed(worldX,worldZ,y+fork-h*.19,y+fork+h*.19,width))add('palms',x,y+fork-.02,z,width,h*.19,width,yaw,leaf)
   continue
  }
  // Keep the scaffold irregular but independent of the detail level,
  // so the silhouette stays fixed as a sector changes distance.
  const form=randomSource(Math.imul(Math.round(worldZ*10),73939)^Math.imul(Math.round(worldX*10),104729))
  const wide=style==='banyan',crownHeight=1-profile.base
  const limbs=profile.limbs+(form()<.4?-1:0)
  const bias=(form()-.5)*.38,twist=(form()-.5)*.48
  const habit=.5+.5*Math.sin(yaw*2+width*.61)
  if(habit>.72)leaf.multiplyScalar(1.16)
  const offsetX=(random()-.5)*.34*width,offsetZ=(random()-.5)*.34*width
  const crownY=y+h*(1-.28*crownHeight),crownHeightRadius=h*crownHeight*(.22+.08*habit)
  const crownWidth=width*(.40+.13*habit),crownDepth=width*(.38+.09*habit)
  if(!obstructed(worldX+offsetX,worldZ+offsetZ,crownY-crownHeightRadius,crownY+crownHeightRadius,Math.max(crownWidth,crownDepth)*1.14))
   add('crowns',x+offsetX,crownY,z+offsetZ,crownWidth,crownHeightRadius,crownDepth,yaw,leaf)
  for(let j=0;j<limbs;j++){
   const a=yaw+j*TAU/limbs+(random()-.5)*.63
   const reach=width*(.36+random()*.42)*(1+bias*Math.sin(a))
   const dx=Math.cos(a)*reach,dz=Math.sin(a)*reach
   const clumpWidth=width*(.33+random()*.13)
   const vertical=h*crownHeight*(.16+random()*.15+.06*habit)
   const cy=y+h*(profile.base+.35*crownHeight)+random()*h*crownHeight*.26
   const tint=random()
   const tone=leaf.clone().multiplyScalar(.68+tint*.48)
   tone.r*=.88+tint*.24
   tone.b*=1.12-tint*.23
   const depth=clumpWidth*(.77+random()*.38)
   const fringe=random()
   if(obstructed(worldX+dx,worldZ+dz,cy-vertical,cy+vertical,Math.max(clumpWidth,depth)*1.14))continue
   if(near){
    const base=y+fork*(.76+.22*form())
    const lift=.28+.39*form(),turn=twist+(form()-.5)*.5
    const jointY=base+(cy-base)*lift
    const jointX=x+dx*lift-dz*turn,jointZ=z+dz*lift+dx*turn
    const branchY=cy-vertical*.22,thick=radius*(.43+.35*form())
    clearBranch(x,base,z,jointX,jointY,jointZ,thick,bark)
    clearBranch(jointX,jointY-.04,jointZ,x+dx,branchY,z+dz,thick*.58,bark)
    if(wide||style==='park'){
     clearBranch(jointX,jointY,jointZ,x+dx*.84+dz*.31,cy,z+dz*.84-dx*.31,thick*.33,bark)
     // Fine aerial root strands, confined to the trunk side of the fork.
     if(wide&&form()<.39){
      const u=.39+.43*form(),rx=x+(jointX-x)*u,rz=z+(jointZ-z)*u
      const ry=base+(jointY-base)*u
      for(let k=0;k<3;k++){
       const shift=k*.071
       branch(rx+shift,ry,rz,rx+shift+.04,ry-.4-form()*1.26,rz-.03,.018+form()*.018,bark)
      }
     }
    }
   }
   add('crowns',x+dx,cy,z+dz,clumpWidth,vertical,depth,a,tone)
   if(near){
    const outerX=x+dx*1.09+Math.sin(a)*clumpWidth*.23
    const outerZ=z+dz*1.09-Math.cos(a)*clumpWidth*.23
    const outerY=cy+(fringe-.44)*vertical*.83
    if(!obstructed(originX+outerX,originZ+outerZ,outerY-vertical*.58,outerY+vertical*.58,clumpWidth*.66))
     add('crowns',outerX,outerY,outerZ,clumpWidth*.58,vertical*.58,clumpWidth*.57,a+.77,tone)
   }
  }
  if(near&&style==='banyan'){
   // Fused aerial roots run from the outer buttress back into the trunk.
   const roots=5+Math.floor(form()*5)
   for(let i=0;i<roots;i++){
    const a=yaw+i*TAU/roots+form()*.38,reach=radius*(1.12+form()*.84)
    const dx=Math.cos(a)*reach,dz=Math.sin(a)*reach
    const high=fork*(.34+form()*.43),r=radius*(.21+form()*.31)
    const midX=x+dx*.55+dz*.12,midZ=z+dz*.55-dx*.12
    branch(x+dx,y-.13,z+dz,midX,y+high*.38,midZ,r,bark)
    branch(midX,y+high*.36,midZ,x+dx*.32,y+high,z+dz*.32,r*.65,bark)
   }
  }
 }
 for(const [type,entries] of Object.entries(transforms)){
  if(!entries.length)continue
  const [geometry,material]=assets[type]
  const mesh=new T.InstancedMesh(type==='crowns'?geometry[near?1:0]:geometry,material,entries.length)
  for(let i=0;i<entries.length;i++){
   const [matrix,tint]=entries[i]
   mesh.setMatrixAt(i,matrix)
   mesh.setColorAt(i,tint)
  }
  mesh.name={trunks:'Tree trunks',branches:'Tree branches',crowns:'Tree canopies',palms:'Palm fronds'}[type]
  if(type==='trunks')mesh.userData.solid=true
  mesh.castShadow=near
  mesh.receiveShadow=true
  group.add(mesh)
 }
 return group
}

export function foliage(scene,trees,net){
 const bark=new T.MeshLambertMaterial({map:barkMap()})
 const assets={
  trunks:[boleGeometry(),bark],
  branches:[new T.CylinderGeometry(.36,1,1,6,1,true),bark],
  crowns:[[crownGeometry(0),crownGeometry(1,true)],leafMaterial()],
  palms:[palmGeometry(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})]
 }
 const grid=new Map(),loaded=new Map()
 for(const point of trees){
  const [x,z]=point,key=Math.floor(x/CELL)+','+Math.floor(z/CELL)
  if(!grid.has(key))grid.set(key,[])
  grid.get(key).push(point)
 }
 let lastX=Infinity,lastZ=Infinity
 return (x,z)=>{
  if(Math.hypot(x-lastX,z-lastZ)<8)return
  lastX=x
  lastZ=z
  const active=new Set()
  for(let j=Math.floor((z-210)/CELL);j<=Math.floor((z+210)/CELL);j++){
   for(let i=Math.floor((x-210)/CELL);i<=Math.floor((x+210)/CELL);i++){
    const key=i+','+j,points=grid.get(key)
    if(!points)continue
    const dx=Math.max(i*CELL-x,x-(i+1)*CELL,0),dz=Math.max(j*CELL-z,z-(j+1)*CELL,0)
    const distance=Math.hypot(dx,dz)
    if(distance>210)continue
    active.add(key)
    let entry=loaded.get(key)
    const near=distance<(entry?.near?59:43)
    if(!entry||entry.near!==near){
     if(entry){
      scene.remove(entry.group)
      entry.group.children.forEach(mesh=>mesh.dispose())
     }
     const group=meshes(points,assets,near,i*CELL,j*CELL,net)
     scene.add(group)
     entry={group,near}
     loaded.set(key,entry)
    }
   }
  }
  for(const [key,{group}] of loaded){
   if(active.has(key))continue
   scene.remove(group)
   group.children.forEach(mesh=>mesh.dispose())
   loaded.delete(key)
  }
 }
}
