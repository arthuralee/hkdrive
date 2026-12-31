import * as T from 'three'
import {height} from './elevation.js'
import {walkShapesFor} from './footways.js'

const SOUTH=-780, NORTH=-1275, PAVEMENT=.135, TILE=65
const FRAME=0x687772, GALVANIZED=0xa6ada6
const layouts=new WeakMap()
const crossingPaint=new WeakMap()
const inRange=z=>z>=NORTH&&z<=SOUTH
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const hash=(a,b)=>((Math.imul(Math.floor(a*113),1597334677)^Math.imul(Math.floor(b*19),3812015801))>>>0)/4294967296
const cell=(x,z)=>Math.floor(x/200)+1000*Math.floor(z/200)
const centerX=z=>-72+(z+1027)*.185
export const nearNathanStreet=(x,z,pad)=>z>=NORTH-pad&&z<=SOUTH+pad&&Math.abs(x-centerX(z))<pad

function inRing(ring,x,z){
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[c,d]=ring[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
 }
 return hit
}

function inPolygon([outer,...holes],x,z){
 return inRing(outer,x,z)&&!holes.some(ring=>inRing(ring,x,z))
}

function bounds(points){
 let x=Infinity,z=Infinity,right=-Infinity,bottom=-Infinity
 for(const [a,b] of points){x=Math.min(x,a);z=Math.min(z,b);right=Math.max(right,a);bottom=Math.max(bottom,b)}
 return {x,z,right,bottom}
}

function inBounds(p,x,z){return x>=p.x&&x<=p.right&&z>=p.z&&z<=p.bottom}

export function nathanCrossingPaint(data){
 if(crossingPaint.has(data))return crossingPaint.get(data)
 const rows=[]
 // The two split crossings flank the Mong Kok Road footbridge. Each
 // carriageway follows its own crossing and approach alignment.
 const stations=[
  [980143689,-1156.8,1], [251337837,-1160.5,0],
  [279592046,-1227.6,0], [4793007,-1232.0,-1],
 ]
 for(const [id,z,entry] of stations){
  const road=data.roads?.find(r=>r.id===id)
  const i=road?.p.findIndex(([x,bz],i)=>i>0&&(z-bz)*(z-road.p[i-1][1])<=0)
  if(!(i>0))continue
  const [ax,az]=road.p[i-1],[bx,bz]=road.p[i]
  const length=Math.hypot(bx-ax,bz-az)
  const flip=bz>az?1:-1,dx=flip*(bx-ax)/length,dz=flip*(bz-az)/length
  const x=ax+(bx-ax)*(z-az)/(bz-az)
  const half=road.w*.5-.27,count=Math.round(half*2/1.02),pitch=2*half/count
  const rect=(a,b,l,r)=>[[a,l],[a,r],[b,r],[b,l]].map(([t,s])=>[x+dx*t+dz*s,z+dz*t-dx*s])
  const mapped=data.paint?.some(([white,p])=>!white&&p.some(([px,pz])=>{
   const along=(px-x)*dx+(pz-z)*dz,across=(px-x)*dz-(pz-z)*dx
   return Math.abs(along)<3.3&&Math.abs(across)<half
  }))
  if(!mapped)for(let n=0;n<count;n++){
   const center=-half+(n+.5)*pitch
   rows.push([0,rect(-2.62,2.62,center-pitch*.26,center+pitch*.26)])
  }
  if(entry)rows.push([1,rect(entry*3.80-.19,entry*3.80+.19,-half,half)])
 }
 crossingPaint.set(data,rows)
 return rows
}

function layout(data){
 const cached=layouts.get(data),revision=data.areas?.revision
 if(cached&&cached.revision===revision)return cached
 const chunks=[]
 for(let x=-200;x<=0;x+=200)for(let z=-1400;z<=-800;z+=200){
  const chunk=data.regionalChunk?.(x,z)??data.chunks?.find(c=>c[0]===x&&c[1]===z)
  if(chunk?.[2].length)chunks.push(chunk)
 }
 if(cached&&chunks.length===cached.chunks.length&&chunks.every((chunk,i)=>chunk===cached.chunks[i])){
  cached.revision=revision
  return cached
 }
 const segments=[]
 for(const road of data.roads??[]){
  if(road.en!=='Nathan Road'||road.deck||road.tunnel)continue
  for(let i=1;i<road.p.length;i++){
   const [x,z]=road.p[i-1],[bx,bz]=road.p[i]
   if(Math.max(z,bz)<NORTH-8||Math.min(z,bz)>SOUTH+8||Math.abs(bz-z)<.04)continue
   const slope=(bx-x)/(bz-z),dz=1/Math.hypot(1,slope)
   segments.push({x,z,bz,slope,dx:slope*dz,dz,half:road.w*.5})
  }
 }
 const tiles=new Map()
 for(const chunk of chunks){
  const [x,z,walk,road]=walkShapesFor(chunk)
  const polygons=list=>list.map(p=>({...bounds(p[0]),p}))
  tiles.set(cell(x,z),{walk:polygons(walk),road:polygons(road)})
 }
 const buildings=[]
 for(const b of data.buildings??[]){
  if(!b.p?.some(([x,z])=>x>-152&&x<12&&inRange(z)))continue
  buildings.push({...bounds(b.p),p:b.p})
 }
 const exits=(data.exits??[]).filter(p=>inRange(p.z)&&p.x>-150&&p.x<20)
 const signals=(data.signals??[]).filter(([x,z])=>inRange(z)&&x>-150&&x<20)
 const crossings=[...(data.paint??[]),...nathanCrossingPaint(data)].filter(([color,p])=>!color&&p.some(([x,z])=>x>-146&&x<20&&inRange(z)))
  .map(([,p])=>bounds(p))
 const slices=new Map()
 function crossSection(z){
  if(!slices.has(z)){
   const rows=segments.filter(r=>z>=Math.min(r.z,r.bz)&&z<=Math.max(r.z,r.bz))
    .map(r=>({...r,x:r.x+(z-r.z)*r.slope,z})).sort((a,b)=>a.x-b.x)
   slices.set(z,rows.length>=2?[rows[0],rows.at(-1)]:null)
  }
  return slices.get(z)
 }
 function paved(x,z){
  const tile=tiles.get(cell(x,z))
  return tile?.walk.some(s=>inBounds(s,x,z)&&inPolygon(s.p,x,z))&&
   !tile.road.some(s=>inBounds(s,x,z)&&inPolygon(s.p,x,z))
 }
 function sidewalk(p,clearance=.08){
  if(!p)return false
  const {x,z}=p
  return [[0,0],[-1,0],[1,0],[0,-1],[0,1]].every(([dx,dz])=>{
   const a=x+dx*clearance,b=z+dz*clearance
   return paved(a,b)&&!buildings.some(s=>inBounds(s,a,b)&&inRing(s.p,a,b))
  })
 }
 function kerb(z,side){
  const rows=crossSection(z)
  if(!rows)return
  const r=rows[side<0?0:1]
  for(let offset=-.18;offset<=1.28;offset+=.1){
   const x=r.x+side*(r.half/r.dz+offset)
   if(!paved(x,z))continue
   return {x,z,dx:r.dx,dz:r.dz,side}
  }
 }
 const move=(p,along,across)=>({...p,x:p.x+p.dx*along+p.dz*across*p.side,z:p.z+p.dz*along-p.dx*across*p.side})
 const nearExit=(p,range=3)=>exits.some(e=>Math.hypot(p.x-e.x,p.z-e.z)<range)
 const closeToCrossing=(p,range=2)=>signals.some(([x,z])=>Math.hypot(p.x-x,p.z-z)<range+1.5)||
  crossings.some(b=>p.x>b.x-range&&p.x<b.right+range&&p.z>b.z-range&&p.z<b.bottom+range)
 const stops=[]
 for(const stop of data.busStops??[]){
  if(!inRange(stop.z)||!stop.name)continue
  for(const side of [-1,1]){
   const curb=kerb(stop.z,side)
   if(curb&&Math.abs(stop.x-curb.x)<3.35)stops.push({...stop,curb,side})
  }
 }
 const nearStop=(p,range)=>stops.some(s=>s.side===p.side&&Math.abs(s.z-p.z)<range)
 const result={crossSection,paved,sidewalk,kerb,move,nearExit,closeToCrossing,stops,nearStop,chunks,revision}
 layouts.set(data,result)
 return result
}

export function nathanPedestrianRoutes(data){
 const sites=layout(data)
 if(sites.people)return sites.people
 const {sidewalk,kerb,move,nearExit,closeToCrossing,stops}=sites
 const paths=[],queues=[]
 const alongStreet=(x,z,reach)=>[-1,1].some(side=>{
  const p=kerb(Math.round(z),side)
  return p&&Math.abs(p.x-x)<reach
 })
 for(const [,ax,az,bx,bz] of data.walkPaths??[]){
  if(!nearNathanStreet((ax+bx)*.5,(az+bz)*.5,23))continue
  const length=Math.hypot(bx-ax,bz-az)
  if(length<1.65||Math.abs(bz-az)<length*.76)continue
  const dx=(bx-ax)/length,dz=(bz-az)/length,pieces=Math.ceil(length/9)
  const step=length/pieces
  for(let i=0;i<pieces;i++){
   const x=ax+dx*step*(i+.5),z=az+dz*step*(i+.5)
   if(inRange(z)&&alongStreet(x,z,5.8)&&sidewalk({x,z},.18))paths.push({x,z,dx,dz,reach:step*.5-.24})
  }
 }
 for(const stop of stops){
  if(stops.some(other=>other.side===stop.side&&other.z>stop.z&&other.z-stop.z<5.5))continue
  const curb=stop.curb
  const boardingDirection=-stop.side
  const count=stop.shelter==='yes'?4:2+Math.round(hash(stop.z,stop.x))
  for(let i=0;i<count;i++){
   const p=move(curb,boardingDirection*(1.65+i*.82),1.22+i%2*.42)
   let point,distance=3.05
   for(const path of paths){
    const t=clamp((p.x-path.x)*path.dx+(p.z-path.z)*path.dz,-path.reach,path.reach)
    const x=path.x+path.dx*t,z=path.z+path.dz*t,d=Math.hypot(p.x-x,p.z-z)
    if(d<distance){point={...p,x,z};distance=d}
   }
   if(point&&sidewalk(point,.30)&&!nearExit(point,2)&&!closeToCrossing(point,1)){
    queues.push({...point,waiting:true,waitYaw:stop.side>0?-Math.PI/2:Math.PI/2})
   }
  }
 }
 return (sites.people={paths,queues,near(x,z,reach=18){
  if(!inRange(z)||x< -145||x>20)return false
  return alongStreet(x,z,reach)
 }})
}

const boxGeometry=new T.BoxGeometry(1,1,1)
const poleGeometry=new T.CylinderGeometry(1,1,1,8)
const binGeometry=new T.CylinderGeometry(1,.87,1,16)
const topGeometry=new T.CylinderGeometry(.82,1,1,16)
const leafGeometry=new T.IcosahedronGeometry(1,1)
const priorityGeometry=new T.PlaneGeometry(.89,.222)
const foliageMaterial=new T.MeshLambertMaterial()
const streetMaterial=new T.MeshStandardMaterial({roughness:.83,metalness:.07})
const roadMaterial=new T.MeshStandardMaterial({roughness:.97,metalness:.02,polygonOffset:true,polygonOffsetFactor:-1})

export function streetFurniturePainter(root,origin){
 const tiles=new Map(),node=new T.Object3D(),color=new T.Color()
 const up=new T.Vector3(0,1,0),vector=new T.Vector3()
 function part(geometry,material,p,y,width,tall,depth,tint,detail=false,end){
  const id=origin?0:Math.floor(p.z/TILE)
  let tile=tiles.get(id)
  if(!tile){
   tile={group:new T.Group(),batches:new Map(),x:origin?.x??0,z:origin?.z??(id+.5)*TILE,rails:[],detail:[]}
   tiles.set(id,tile)
  }
  const key=`${geometry.id}:${material.id}:${detail}`
  let batch=tile.batches.get(key)
  if(!batch){batch={geometry,material,detail,parts:[]};tile.batches.set(key,batch)}
  node.position.set(p.x-tile.x,y,p.z-tile.z)
  node.scale.set(width,tall,depth)
  node.rotation.set(0,Math.atan2(p.dx,p.dz),0)
  if(end)node.quaternion.setFromUnitVectors(up,vector.set(end.x,end.y,end.z).normalize())
  node.updateMatrix()
  batch.parts.push({matrix:node.matrix.clone(),tint})
  return tile
 }
 function box(p,y,w,h,l,tint,detail=false,flat=false){
  return part(boxGeometry,flat?roadMaterial:streetMaterial,p,y,w,h,l,tint,detail)
 }
 function rod(a,b,r,tint,detail=false){
  const end={x:b.x-a.x,y:b.y-a.y,z:b.z-a.z}
  const p={...a,x:(a.x+b.x)*.5,z:(a.z+b.z)*.5}
  return part(poleGeometry,streetMaterial,p,(a.y+b.y)*.5,r,Math.hypot(end.x,end.y,end.z),r,tint,detail,end)
 }
 function flush(){
  for(const {group,batches,rails,detail,x,z} of tiles.values()){
   group.position.x=x
   group.position.z=z
   group.userData.pedestrianRails=rails
   for(const batch of batches.values()){
    const mesh=new T.InstancedMesh(batch.geometry,batch.material,batch.parts.length)
    batch.parts.forEach(({matrix,tint},i)=>{
     mesh.setMatrixAt(i,matrix)
     mesh.setColorAt(i,color.setHex(tint))
    })
    mesh.computeBoundingSphere()
    if(batch.detail)detail.push(mesh)
    group.add(mesh)
   }
   root.add(group)
  }
  return (x,z)=>{
   for(const tile of tiles.values()){
    const distance=Math.hypot(x-(origin?.x??centerX(tile.z)),z-tile.z)
    tile.group.visible=distance<273
    for(const mesh of tile.detail)mesh.visible=distance<133
   }
  }
 }
 return {part,box,rod,flush}
}

const ground=p=>height(p.x,p.z)+PAVEMENT

export function rail(art,a,b,tint){
 const length=Math.hypot(b.x-a.x,b.z-a.z),dx=(b.x-a.x)/length,dz=(b.z-a.z)/length
 const y0=ground(a),y1=ground(b)
 const span={x:(a.x+b.x)/2,z:(a.z+b.z)/2,dx,dz}
 const base=u=>({x:a.x+dx*length*u,z:a.z+dz*length*u,y:y0+(y1-y0)*u})
 const railAt=(u,y)=>{const p=base(u);p.y+=y;return p}
 const tile=art.rod(railAt(0,1.03),railAt(1,1.03),.026,tint)
 tile.rails.push({...span,halfSpan:length*.5})
 art.rod(railAt(0,.47),railAt(1,.47),.020,tint)
 for(const u of [0,1]){
  art.rod(railAt(u,-.014),railAt(u,1.04),.030,tint)
  const p=base(u)
  art.box({...p,dx,dz},p.y+.013,.11,.028,.11,0x737a73,true)
 }
 for(let u=.10;u<.98;u+=.10)art.rod(railAt(u,.48),railAt(u,1.01),.011,tint)
}

export function litterBin(art,p,move){
 const y=ground(p)
 const tile=art.part(binGeometry,streetMaterial,p,y+.42,.255,.78,.255,0xc97527)
 tile.rails.push({...p,halfSpan:.14})
 art.part(topGeometry,streetMaterial,p,y+.83,.263,.12,.263,0xd88835)
 art.part(poleGeometry,streetMaterial,p,y+.068,.238,.096,.238,0x49483f)
 const panel=move(p,0,.247)
 art.box(panel,y+.73,.025,.119,.215,0x342f2a,true)
 art.box(move(p,0,.25),y+.52,.026,.136,.14,0xeee7d8,true)
 art.box(move(p,0,.267),y+.52,.009,.072,.082,0x428560,true)
}

export function cabinet(art,p,move){
 const y=ground(p)
 const tile=art.box(p,y+.07,.49,.13,.74,0x7e7d70)
 tile.rails.push({...p,halfSpan:.26})
 art.box(p,y+.515,.41,.82,.68,0x949f97)
 art.box(p,y+.94,.46,.084,.71,0xa6aaa2)
 const front=move(p,0,.21)
 art.box(front,y+.535,.022,.67,.605,0x87948c)
 art.box(move(front,.226,.018),y+.56,.018,.073,.032,0x515b55,true)
 for(let i=0;i<5;i++)art.box(move(front,0,.013),y+.24+i*.031,.013,.009,.42,0x5d685f,true)
}

function drain(art,p,move){
 const y=ground(p)+.005
 art.box(p,y,.34,.015,.72,0x5e625e,true,true)
 for(let i=-4;i<=4;i++)art.box(move(p,i*.068,0),y+.009,.255,.008,.02,0x343a37,true,true)
 art.box(p,y+.012,.025,.005,.62,0x767b73,true,true)
}

export function prioritySign(){
 if(typeof document==='undefined')return
 const canvas=document.createElement('canvas')
 canvas.width=384;canvas.height=96
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#efece8';ctx.fillRect(0,0,384,96)
 ctx.strokeStyle='#a36366';ctx.lineWidth=3;ctx.strokeRect(1.5,1.5,381,93)
 ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillStyle='#8a222e';ctx.font='bold 24px Arial, sans-serif'
 ctx.fillText('請讓有需要人士優先上車',192,31)
 ctx.fillStyle='#202524';ctx.font='bold 16px Arial, sans-serif'
 ctx.fillText('Please let passengers with special needs',192,59)
 ctx.fillText('board the bus first',192,77)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 return new T.MeshStandardMaterial({map,roughness:.78})
}

export function priorityRail(art,stop,sites,material){
 const {curb,side}=stop
 const p=sites.move(curb,side*2.65,1.24)
 const a=sites.move(p,0,-.47),b=sites.move(p,0,.47)
 if(![a,p,b].every(q=>sites.sidewalk(q,.18)&&!sites.nearExit(q,2)))return
 const point=(p,y)=>({...p,y:ground(p)+y})
 const center={...p,dx:p.dz,dz:-p.dx}
 const tile=art.rod(point(a,.84),point(b,.84),.018,0xb7b5ad)
 tile.rails.push({...center,halfSpan:.47})
 for(const end of [a,b]){
  art.rod(point(end,0),point(end,.84),.019,0xb7b5ad)
  art.box(end,ground(end)+.019,.088,.036,.088,0xa3a5a0,true)
 }
 art.box(center,ground(p)+.675,.019,.231,.912,0xf3eee5)
 if(!material)return
 for(const direction of [-1,1]){
  const face=new T.Mesh(priorityGeometry,material)
  face.position.set(p.x-tile.x+p.dx*.012*direction,ground(p)+.675,p.z-tile.z+p.dz*.012*direction)
  face.rotation.y=Math.atan2(center.dx,center.dz)+(direction<0?-Math.PI/2:Math.PI/2)
  tile.group.add(face)
  tile.detail.push(face)
 }
}

function replaceMedianHedge(art,layout){
 // The narrow divider widens towards Nelson Street and breaks at Argyle Street.
 const {crossSection,paved,closeToCrossing}=layout
 function center(z){
  const rows=crossSection(z)
  if(!rows)return
  const [a,b]=rows
  const x=(a.x+a.half/a.dz+b.x-b.half/b.dz)*.5
  return {x,z,dx:(a.dx+b.dx)*.5,dz:(a.dz+b.dz)*.5}
 }
 for(let z=-1129;z<=-851;z+=1.16){
  const p=center(z)
  if(!p||closeToCrossing(p,2.4)||![-.32,0,.32].every(d=>paved(p.x+d,p.z)))continue
  const y=ground(p)
  const stone=hash(p.z,p.x)<.53?0x9c9a86:0x939282
  art.box(p,y+.151,.58,.302,1.154,stone)
  art.box(p,y+.305,.63,.061,1.154,0xb1ab98)
  const tint=hash(p.x,z)<.5?0x596a3e:0x495c36
  for(let k=0;k<3;k++){
   const offset=(k-1)*.36
   const q={...p,x:p.x+p.dx*offset,z:p.z+p.dz*offset}
   art.part(leafGeometry,foliageMaterial,q,ground(q)+.444,.28+hash(z,k)*.045,.20+hash(z,k+5)*.055,.31,tint)
  }
 }
}

function buildFurniture(root,sites,priority){
 const {sidewalk,kerb,move,nearExit,nearStop,closeToCrossing}=sites
 const art=streetFurniturePainter(root)
 for(const side of [-1,1]){
  for(let z=NORTH+5;z<SOUTH-3;z+=2.78){
   const p=kerb(z,side)
   // Rail openings follow stop clusters, crosswalks and station entrances.
   if(!p||nearStop(p,7.8)||nearExit(move(p,0,1),4.3)||closeToCrossing(p,5))continue
   const a=kerb(z-1.28,side),b=kerb(z+1.28,side)
   if(!a||!b||Math.abs(a.x-b.x)>1.3)continue
   const first=move(a,0,.24),last=move(b,0,.24)
   if([first,last,move(p,0,.24)].every(q=>sidewalk(q,.1)))rail(art,first,last,side>0?GALVANIZED:FRAME)
  }
  for(let z=NORTH+15+(side+1)*5;z<SOUTH-6;z+=24){
   const p=kerb(z,side)
   if(!p||nearExit(p,5)||closeToCrossing(p,3))continue
   const q=move(p,0,1.02)
   if(!sidewalk(q,.38))continue
   if(hash(z,side)>.33)litterBin(art,q,move)
   else if(!nearStop(p,6))cabinet(art,move(p,0,.88),move)
  }
  for(let z=NORTH+12+(side+1)*4;z<SOUTH-5;z+=13.5){
   const p=kerb(z,side)
   if(!p||closeToCrossing(p,2.5))continue
   const q=move(p,0,.30)
   if(sidewalk(q,.19))drain(art,q,move)
  }
 }
 for(const stop of sites.stops){
  if(stop.shelter==='yes')priorityRail(art,stop,sites,priority)
 }
 replaceMedianHedge(art,sites)
 return art.flush()
}

export function nathanStreet(world,data,_net){
 const root=new T.Group()
 root.name='Nathan Road kerbs and street furniture'
 world.add(root)
 let rendered,update,priority
 return (x,z)=>{
  root.visible=nearNathanStreet(x,z,276)
  if(!root.visible)return
  const sites=layout(data)
  if(rendered!==sites){
   root.traverse(piece=>{if(piece.isInstancedMesh)piece.dispose()})
   root.clear()
   priority??=prioritySign()
   update=buildFurniture(root,sites,priority)
   rendered=sites
  }
  update(x,z)
 }
}
