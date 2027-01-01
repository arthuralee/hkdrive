import {height} from './elevation.js'
import {compact} from './mobile-profile.js'
import {shopRecords} from './shop-records.js'
import {shopTexture,photosReady} from './photo-fronts.js'
import {nightFactor} from './world.js'
import {units} from './nathan-fronts.js'
import {corridorArchitecture,drawNathanFront,nathanArtwork,nathanTile} from './nathan-shops.js'
import localRows from './pilot-data/local.json' with {type:'json'}
import nathanRows from './pilot-data/nathan.json' with {type:'json'}
import corridorSurvey from './pilot-data/corridors.json' with {type:'json'}
import corridors from './corridors.json' with {type:'json'}

// A full-height survey owns the entire wall. Only corridor bundles have
// prevalidated seams where their upper floors can replace the generated ones.
const fullSurvey=new Set([...localRows,...nathanRows].map(row=>row[0]))
const surveyed=new Set(corridorSurvey.map(row=>row[0]))
const searchSize=40,tileSize=64
const faceKey=(a,b)=>[...a,...b].map(value=>value.toFixed(2)).join(',')
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value))
const bounds=(a,b,pad=0)=>[
 Math.min(a[0],b[0])-pad,Math.min(a[1],b[1])-pad,
 Math.max(a[0],b[0])+pad,Math.max(a[1],b[1])+pad,
]
function spatial(size){
 const cells=new Map()
 function* keys([x,z,a,b]){
  for(let i=Math.floor(x/size);i<=Math.floor(a/size);i++)
   for(let j=Math.floor(z/size);j<=Math.floor(b/size);j++)yield i*1_048_576+j
 }
 return {
  add(box,item){
   for(const key of keys(box)){
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push(item)
   }
  },
  in(box){
   const matches=new Set()
   for(const key of keys(box))for(const item of cells.get(key)??[])matches.add(item)
   return matches
  },
  near(box){
   for(const key of keys(box))if(cells.has(key))return true
   return false
  }
 }
}
function segment(a,b){
 const width=Math.hypot(b[0]-a[0],b[1]-a[1])
 if(width<.035)return
 const tx=(b[0]-a[0])/width,tz=(b[1]-a[1])/width,nx=-tz,nz=tx
 const point=(u,d=0)=>[a[0]+u*tx+d*nx,a[1]+u*tz+d*nz]
 return {a,b,width,tx,tz,nx,nz,point,mid:point(width/2)}
}
function relative(s,p){
 const x=p[0]-s.a[0],z=p[1]-s.a[1]
 return [x*s.tx+z*s.tz,x*s.nx+z*s.nz]
}
function distance(s,p){
 const [u,d]=relative(s,p)
 return Math.hypot(d,u-clamp(u,0,s.width))
}
function footprint(raw){
 const points=[]
 for(const p of raw.p??[]){
  const q=points.at(-1)
  if(p.every(Number.isFinite)&&(!q||Math.hypot(p[0]-q[0],p[1]-q[1])>.03))points.push(p)
 }
 if(points.length<3)return
 const a=points[0],b=points.at(-1)
 if(Math.hypot(a[0]-b[0],a[1]-b[1])<.03)points.pop()
 if(points.length<3)return
 let twiceArea=0
 for(let i=0;i<points.length;i++){
  const [x,z]=points[i],[a,b]=points[(i+1)%points.length]
  twiceArea+=x*b-a*z
 }
 if(Math.abs(twiceArea)<1)return
 if(twiceArea>0)points.reverse()
 return points
}
function inside(points,[x,z]){
 let found=false
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [a,b]=points[i],[c,d]=points[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)found=!found
 }
 return found
}
function frontageTarget(face,roads){
 let target
 for(const road of roads){
  if(Math.abs(road.tx*face.tx+road.tz*face.tz)<.78)continue
  const [u,d]=relative(road,face.mid)
  if(u<0||u>road.width||Math.abs(d)>36)continue
  const roadPoint=road.point(u)
  const [,forward]=relative(face,roadPoint)
  if(forward<3.1||forward<.84*Math.abs(d))continue
  if(!target||forward<target.depth)target={road,depth:forward,roadPoint}
 }
 return target
}
function projectionLimit(face,roads){
 // The distance to a line segment is 1-Lipschitz, so each one-metre
 // sample reserves another half metre between samples, as well as a curb margin.
 let limit=1.21
 const steps=Math.ceil(face.width)
 for(let i=0;i<=steps;i++){
  const at=face.point(face.width*i/steps)
  for(const road of roads)limit=Math.min(limit,distance(road,at)-road.halfWidth-.76)
  if(limit<.20)return
 }
 return limit
}
function activeBuilding(raw){
 return !raw.openBelow&&!/^(church|cathedral|chapel|temple|mosque|school|kindergarten|train_station|transportation|warehouse|garage|garages|industrial|shed|roof|construction|hospital|government|civic|parking)$/i.test(raw.type??'')
}

export function indexFronts(data,definitions=corridors){
 const targets=spatial(searchSize),traffic=spatial(searchSize),blocks=spatial(searchSize),extents=[]
 for(const corridor of definitions){
  const extent=[Infinity,Infinity,-Infinity,-Infinity]
  extents.push(extent)
  for(const line of corridor.lines){
   for(let i=1;i<line.length;i++){
    const s=segment(line[i-1],line[i])
    if(!s)continue
    const box=bounds(s.a,s.b,38)
    targets.add(box,{...s,corridor})
    extent[0]=Math.min(extent[0],box[0]);extent[1]=Math.min(extent[1],box[1])
    extent[2]=Math.max(extent[2],box[2]);extent[3]=Math.max(extent[3],box[3])
   }
  }
 }
 const overlaps=([x,z,a,b])=>extents.some(e=>x<=e[2]&&z<=e[3]&&a>=e[0]&&b>=e[1])
 const indexForRoutes=definitions===corridors?data.corridorIndex:null
 for(const road of data.roads){
  if(road.tunnel||road.deck||road.kind==='footway'||road.kind==='path')continue
  const halfWidth=Math.max(1.5,(+road.w||4)/2)
  for(let i=1;i<road.p.length;i++){
   const a=road.p[i-1],b=road.p[i],box=bounds(a,b,halfWidth+3)
   if(!overlaps(box)||!targets.near(box))continue
   const s=segment(a,b)
   if(s)traffic.add(box,{...s,halfWidth})
  }
 }
 const footprints=[]
 for(const index of indexForRoutes?.buildings??data.buildings.keys()){
  const raw=data.buildings[index]
  const p=raw.p
  if(!p?.length)continue
  const box=[Infinity,Infinity,-Infinity,-Infinity]
  for(const [x,z] of p){
   box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],z)
   box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],z)
  }
  if(!overlaps(box)||!targets.near(box))continue
  const points=footprint(raw)
  if(!points)continue
  const block={index,raw,points,box}
  footprints.push(block);blocks.add(box,block)
 }
 const rows=[]
 for(const {index,raw,points,box} of footprints){
  if(!activeBuilding(raw)||(+raw.h||12)<4.5)continue
  const seed=(Math.imul(Math.round((box[0]+box[2])*5),19349663)^Math.imul(Math.round((box[1]+box[3])*5),83492791))>>>0
  const faces=points.map((a,i)=>segment(a,points[(i+1)%points.length]))
  for(const [edge,face] of faces.entries()){
   if(!face||face.width<3.15||face.width>72)continue
   const {a,b,mid}=face
   const target=frontageTarget(face,targets.in(bounds(mid,mid)))
   if(!target)continue
   const depth=target.depth,roadPoint=target.roadPoint
   const roadBox=bounds(a,b,36)
   const nearTraffic=[...traffic.in(roadBox)]
   const localRoad=nearTraffic.reduce((best,road)=>{
    if(Math.abs(road.tx*face.tx+road.tz*face.tz)<.76)return best
    const [u,d]=relative(road,mid)
    if(u<-.5||u>road.width+.5||Math.abs(d)>36)return best
    const [,n]=relative(face,road.point(clamp(u,0,road.width)))
    if(n<2.5)return best
    return Math.min(best,distance(road,mid)-road.halfWidth)
   },Infinity)
   if(localRoad>15.5||localRoad<.62)continue
   const projection=projectionLimit(face,[...traffic.in(bounds(a,b,3))])
   if(projection===undefined)continue
   const sight=[Math.min(a[0],b[0],roadPoint[0]),Math.min(a[1],b[1],roadPoint[1]),
    Math.max(a[0],b[0],roadPoint[0]),Math.max(a[1],b[1],roadPoint[1])]
   const neighbors=[...blocks.in(sight)].filter(other=>other.raw!==raw)
   // A second footprint between the wall and the kerb means this is a rear
   // building, even when its edge happens to parallel the corridor.
   const obstruction=[.22,.5,.78].filter(t=>{
    const u=face.width*t
    for(let d=.30;d<depth-2;d+=.64){
     const p=face.point(u,d)
     if(neighbors.some(other=>{
      const [x,z,a,b]=other.box
      return p[0]>=x&&p[0]<=a&&p[1]>=z&&p[1]<=b&&inside(other.points,p)
     }))return true
    }
    return false
   })
   if(obstruction.length)continue
   rows.push([index,edge,definitions.indexOf(target.road.corridor),Math.round(depth*1000),Math.floor(projection*1000),seed])
  }
 }
 return rows
}

// Keep terrain, district selection and tenant matching live. Only the expensive
// footprint/road sight lines and clearances are precomputed, in millimetres.
export function corridorFrontPlan(data,{exclude=()=>false,definitions=corridors,records=shopRecords}={}){
 const rows=(definitions===corridors&&data.corridorIndex?.fronts)||indexFronts(data,definitions)
 const fronts=[],covered=new Map(),surveyCutoffs=new Map(),shopsAt=spatial(searchSize)
 const stats=new Map(definitions.map(({id})=>[id,{buildings:new Set(),faces:0,meters:0,mapped:0,shops:0,styles:new Set()}]))
 let previous,faces,architecture,y,top,high
 for(const [index,edge,route,depthMM,projectionMM,seed] of rows){
  const raw=data.buildings[index],corridor=definitions[route]
  if(previous!==index){
   previous=index
   faces=null
   if(fullSurvey.has(index)||exclude(raw,index))continue
   high=clamp(+raw.h||12,1.65,410)
   architecture=corridorArchitecture(seed,raw,corridor)
   const points=footprint(raw)
   faces=points.map((a,i)=>segment(a,points[(i+1)%points.length]))
   y=-Infinity
   for(const face of faces){
    if(!face)continue
    const steps=Math.max(1,Math.ceil(face.width/8))
    for(let i=0;i<=steps;i++)y=Math.max(y,height(...face.point(face.width*i/steps)))
   }
   top=y+Math.min(high-.19,architecture.floors[2])
  }
  if(!faces)continue
  const face=faces[edge],{a,b,mid}=face,{floors}=architecture
  const depth=depthMM/1000,projection=projectionMM/1000
  const shopHead=y+Math.min(floors[0],high*.81)
  if(shopHead-Math.max(height(...a),height(...mid),height(...b))<2.65)continue
  const f={...face,edge,depth,projection,architecture,floors,y,top,high,seed,raw,index,corridor,main:true,shops:[]}
  fronts.push(f)
  if(!covered.has(raw))covered.set(raw,new Map())
  covered.get(raw).set(faceKey(a,b),top)
  if(surveyed.has(index))surveyCutoffs.set(raw,top)
  shopsAt.add(bounds(a,b,9),f)
  const summary=stats.get(corridor.id)
  summary.buildings.add(raw);summary.faces++;summary.meters+=face.width;summary.styles.add(architecture.id)
 }
 for(const record of records){
  const [x,z,en,zh]=record
  if(!en&&!zh)continue
  let found,score=Infinity
  for(const f of shopsAt.in(bounds(record,record))){
   const [u,d]=relative(f,record)
   if(u<-.6||u>f.width+.6||d< -8.5||d>1.7)continue
   const gap=Math.max(-u,u-f.width,0),rank=Math.abs(d)+3*gap
   if(rank>=score)continue
   found={f,u:clamp(u,.65,f.width-.65)};score=rank
  }
  if(!found)continue
  const {f,u}=found
  if(f.shops.some(s=>(en?s.record[2]===en:s.record[3]===zh)&&Math.abs(s.u-u)<2.5))continue
  f.shops.push({u,record})
 }
 for(const f of fronts){
  f.shops.sort((a,b)=>a.u-b.u)
  f.units=units(f)
  const summary=stats.get(f.corridor.id)
  summary.mapped+=f.units.filter(shop=>shop.known).length;summary.shops+=f.units.length
 }
 const summary=Object.fromEntries([...stats].map(([id,s])=>[id,{
  buildings:s.buildings.size,faces:s.faces,meters:Math.round(s.meters),mapped:s.mapped,shops:s.shops,styles:s.styles.size,
 }]))
 return {fronts,covered,surveyCutoffs,summary}
}

export function corridorFronts(world,data,net,options){
 const plan=corridorFrontPlan(data,options),tiles=spatial(tileSize),grid=new Map(),resident=new Set()
 for(const face of plan.fronts){
  const [x,z]=face.mid,i=Math.floor(x/tileSize),j=Math.floor(z/tileSize),key=`${i},${j}`
  const siblings=grid.get(key)??[]
  let tile=siblings.at(-1)
  // Chunk dense blocks too so one update never mounts a whole city block.
  if(!tile||tile.fronts.length===8||tile.shops+face.units.length>18){
   tile={fronts:[],shops:0,x:(i+.5)*tileSize,z:(j+.5)*tileSize}
   siblings.push(tile);grid.set(key,siblings)
   tiles.add([i*tileSize,j*tileSize,(i+1)*tileSize-.001,(j+1)*tileSize-.001],tile)
  }
  tile.shops+=face.units.length
  tile.fronts.push(face)
 }
 if(plan.fronts.length)shopTexture('windows')
 const fade=compact?145:205,retain=fade+tileSize,cacheLimit=compact?20:32
 let lastX=Infinity,lastZ=Infinity,pending=[],requested=false
 const range=(tile,x,z)=>Math.hypot(tile.x-x,tile.z-z)
 function remove(tile){
  tile.group.removeFromParent()
  for(const mesh of tile.group.children){
   if(mesh.isInstancedMesh)mesh.dispose()
   else mesh.geometry.dispose()
  }
  tile.art.dispose()
  tile.group=undefined;tile.art=undefined;resident.delete(tile)
 }
 function update(x,z,dt){
  if(Math.hypot(x-lastX,z-lastZ)>=8){
   lastX=x;lastZ=z
   const nearby=[...tiles.in(bounds([x,z],[x,z],retain))].filter(tile=>range(tile,x,z)<fade)
   const wanted=new Set(nearby)
   for(const tile of resident){
    tile.group.visible=wanted.has(tile)
    if(range(tile,x,z)>retain)remove(tile)
   }
   pending=nearby.filter(tile=>!tile.group).sort((a,b)=>range(a,x,z)-range(b,x,z))
  }
  for(let i=0,budget=dt?1:3;i<budget&&pending.length;i++){
   const tile=pending.shift()
   if(!requested){requested=true;void photosReady({x,z})}
   const map=shopTexture('windows')
   const labelSlots=Math.max(1,2*tile.shops)
   tile.art=nathanArtwork(map,nightFactor,undefined,undefined,{labelSlots})
   const batch=nathanTile(tile.art,tile.z,{x:tile.x,name:tile.fronts[0].corridor.name})
   for(const f of tile.fronts)drawNathanFront(batch,f,f.units)
   tile.group=batch.finish()
   resident.add(tile);world.add(tile.group)
  }
  if(resident.size>cacheLimit){
   const excess=[...resident].filter(tile=>!tile.group.visible).sort((a,b)=>range(b,x,z)-range(a,x,z))
   for(const tile of excess){
    if(resident.size<=cacheLimit)break
    remove(tile)
   }
  }
 }
 update.facadeTop=(raw,edge)=>{
  const faces=plan.covered.get(raw)
  if(!faces)return
  const [x,,z]=edge.point(0,0),[a,,b]=edge.point(edge.length,0)
  return faces.get(faceKey([x,z],[a,b]))
 }
 update.surveyCutoff=raw=>plan.surveyCutoffs.get(raw)
 update.plan=plan
 return update
}
