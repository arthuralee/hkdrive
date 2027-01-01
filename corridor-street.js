import * as T from 'three'
import corridors from './corridors.json' with {type:'json'}
import {height} from './elevation.js'
import {streetFurniturePainter,rail,litterBin,cabinet,priorityRail,prioritySign,nearNathanStreet} from './nathan-street.js'
import {crossingClearance,PAINT_TILE,paintTileKey} from './paint-clearance.js'
import {profileFor} from './photo-roads.js'

const STEP=2.8,TILE=64,CELL=40,HALO=46,WALK_LEVEL=.135
const tileKey=(i,j)=>i+10000*j
const key=(x,z,size=CELL)=>tileKey(Math.floor(x/size),Math.floor(z/size))
const move=(p,u,v)=>({...p,x:p.x+p.dx*u+p.dz*v*p.side,z:p.z+p.dz*u-p.dx*v*p.side})
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const hash=(x,z)=>((Math.imul(Math.round(x*91),1597334677)^Math.imul(Math.round(z*17),3812015801))>>>0)/4294967296

function* cells(minX,minZ,maxX,maxZ,size=CELL){
 for(let i=Math.floor(minX/size);i<=Math.floor(maxX/size);i++)
  for(let j=Math.floor(minZ/size);j<=Math.floor(maxZ/size);j++)yield tileKey(i,j)
}
function add(grid,k,row){
 let list=grid.get(k)
 if(!list)grid.set(k,list=[])
 list.push(row)
}
function insert(grid,row,minX,minZ,maxX,maxZ,local){
 for(const k of cells(minX,minZ,maxX,maxZ))if(!local||local.has(k))add(grid,k,row)
}
function spot(grid,row,local){
 const {x,z,r}=row
 insert(grid,row,x-r,z-r,x+r,z+r,local)
}
function pointAt(path,s){
 let a=0,b=path.length-1
 while(a<b){
  const m=(a+b)>>1
  if(s<=path[m].end)b=m
  else a=m+1
 }
 const {x,z,dx,dz,start}=path[a]
 return {x:x+dx*(s-start),z:z+dz*(s-start),dx,dz}
}
function pathFor(line){
 let start=0
 return line.slice(1).flatMap(([X,Z],i)=>{
  const [x,z]=line[i],length=Math.hypot(X-x,Z-z)
  if(length<.02)return []
  const row={x,z,dx:(X-x)/length,dz:(Z-z)/length,start,end:start+length}
  start+=length
  return [row]
 })
}
function polygon(points){
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
 for(const [x,z] of points){
  left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,z);bottom=Math.max(bottom,z)
 }
 return {points,left,right,top,bottom}
}
function inside({points,left,right,top,bottom},x,z){
 if(x<left||x>right||z<top||z>bottom)return false
 let hit=false
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [a,b]=points[i],[c,d]=points[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
 }
 return hit
}
function obstacles(data,local){
 const buildings=new Map(),access=new Map(),stops=new Map()
 const crossing=crossingClearance(data)
 const area=(grid,points,pad)=>{
  const row=polygon(points)
  insert(grid,row,row.left-pad,row.top-pad,row.right+pad,row.bottom+pad,local)
 }
 for(const index of data.corridorIndex?.buildings??data.buildings?.keys()??[]){
  const b=data.buildings[index]
  if(b?.p?.length)area(buildings,b.p,0)
 }
 for(const [x,z] of data.signals??[])spot(access,{x,z,r:8},local)
 for(const {x,z} of data.exits??[])spot(access,{x,z,r:5},local)
 for(const entry of data.busShelters??[])spot(access,{x:entry.x??entry[0],z:entry.z??entry[1],r:4.2},local)
 for(const [color,points] of data.paint??[])if(!color)area(access,points,4)
 for(const [id,stop] of (data.busStops??[]).entries())spot(stops,{...stop,id,r:10},local)
 return {
  crossing,
  building:(x,z)=>buildings.get(key(x,z))?.some(b=>inside(b,x,z)),
  stops:p=>stops.get(key(p.x,p.z))??[],
  access(p){
   const {x,z}=p
   return access.get(key(x,z))?.some(o=>o.points?
    x>o.left-4&&x<o.right+4&&z>o.top-4&&z<o.bottom+4:distance(o,p)<o.r)||
    crossing.tile(paintTileKey(Math.floor(x/PAINT_TILE),Math.floor(z/PAINT_TILE))).some(({planes})=>
     planes.every(([a,,b,c])=>a*x+b*z+c> -3))
  }
 }
}

function streetLinks(net,tile){
 const byName=new Map(),junctions=new Map(),nodes=new Map()
 const wanted=new Set(tile.samples.map(s=>s.name))
 for(const {samples} of tile.priority)for(const {name} of samples)wanted.add(name)
 for(const e of net.around(tile.x,tile.z,2)){
  if(e.r.tunnel||e.r.deck||e.len<.04)continue
  if(wanted.has(e.r.en))add(byName,e.r.en,e)
  for(const n of [e.a,e.b]){
   const name=e.r.en??'',half=e.r.w*.5,incident=nodes.get(n)
   if(!incident)nodes.set(n,{name,half,mixed:false})
   else{
    incident.half=Math.max(incident.half,half)
    if(name!==incident.name)incident.mixed=true
   }
  }
 }
 for(const [{x,z},{half,mixed}] of nodes)if(mixed)spot(junctions,{x,z,r:Math.max(7,half+5)})
 return {
  named:name=>byName.get(name)??[],
  junction:p=>junctions.get(key(p.x,p.z))?.some(n=>distance(n,p)<n.r)
 }
}

// Find the carriageway at the surveyed station, then follow adjacent
// carriageways of the same street across narrow dividers to the outer kerb.
function carriageways(p,links){
 const rows=[]
 let anchor
 for(const {a,dx,dz,len,r} of links){
  const parallel=dx*p.dx+dz*p.dz
  if(Math.abs(parallel)<.86)continue
  const t=((p.x-a.x)*p.dx+(p.z-a.z)*p.dz)/parallel
  if(t<-.1||t>len+.1)continue
  const cross=(a.x+dx*t-p.x)*p.dz-(a.z+dz*t-p.z)*p.dx
  if(Math.abs(cross)>26)continue
  const half=r.w*.5/Math.abs(parallel),row={cross,min:cross-half,max:cross+half,r}
  rows.push(row)
  if(!anchor||Math.abs(cross)<Math.abs(anchor.cross))anchor=row
 }
 if(!anchor||Math.abs(anchor.cross)>9)return
 let left=anchor,right=anchor,changed
 do{
  changed=false
  for(const row of rows){
   if(row.min>right.max+6||row.max<left.min-6)continue
   if(row.min<left.min){left=row;changed=true}
   if(row.max>right.max){right=row;changed=true}
  }
 }while(changed)
 return [left,right]
}

function kerb(p,side,edges,heightAt){
 if(!edges)return
 const edge=edges[side<0?0:1],reach=side<0?-edge.min:edge.max
 if(reach>HALO-8)return
 // A road-to-pavement transition must exist on the live streamed surface.
 // Search only the vicinity of this carriageway's edge.
 for(let v=-1.6;v<=2.2;v+=.14){
  const q=move({...p,side},0,reach+v)
  const inward=move(q,0,-.18)
  if(heightAt(q.x,q.z)===WALK_LEVEL&&heightAt(inward.x,inward.z)===0)return {...q,road:edge.r}
 }
}

const fixtureGroups=new WeakMap()
function* occupied(world,tile,neighbours){
 const fixtures=new Map()
 const limits=[tile.x-TILE/2-HALO,tile.z-TILE/2-HALO,tile.x+TILE/2+HALO,tile.z+TILE/2+HALO]
 const keys=[...cells(...limits)]
 for(const group of [...world.children]){
  if(group.parent!==world||!group.visible||!group.userData.generatedCrossings&&!group.name.startsWith('Mapped transit'))continue
  let index=fixtureGroups.get(group)
  if(!index){
   index=new Map()
   const seen=new Set(),meshes=[]
   group.traverse(mesh=>meshes.push(mesh))
   for(const mesh of meshes){
    yield
    for(const {item} of mesh.userData.fragile??[])seen.add(item)
    if(mesh.userData.fragileItem)seen.add(mesh.userData.fragileItem)
    for(const rail of mesh.userData.pedestrianRails??[])seen.add({...rail,r:rail.halfSpan+.17})
   }
   let count=0
   for(const item of seen){
    spot(index,{x:item.x,z:item.z,r:item.r??(item.type==='cabinet'?1.25:.72)})
    if(++count%64===0)yield
   }
   fixtureGroups.set(group,index)
  }
  for(const k of keys)for(const item of index.get(k)??[])add(fixtures,k,item)
 }
 for(const row of neighbours)for(const item of row.props??[])spot(fixtures,item)
 return fixtures
}

function layout(){
 const tiles=new Map(),stations=new Map()
 for(const {name,lines} of corridors)for(const line of lines){
  const path=pathFor(line),length=path.at(-1)?.end??0
  let segment=0
  for(let index=1;index*STEP<length-STEP;index++){
   const s=index*STEP
   while(s>path[segment].end)segment++
   const {x,z,dx,dz,start}=path[segment]
   const p={x:x+dx*(s-start),z:z+dz*(s-start),dx,dz}
   if(name==='Nathan Road'&&nearNathanStreet(p.x,p.z,24))continue
   if(stations.get(key(p.x,p.z))?.some(q=>q.name===name&&q.path!==path&&
      Math.abs(q.p.dx*dx+q.p.dz*dz)>.9&&distance(q.p,p)<2.4))continue
   const id=key(p.x,p.z,TILE)
   let tile=tiles.get(id)
   if(!tile){
    tile={x:(Math.floor(p.x/TILE)+.5)*TILE,z:(Math.floor(p.z/TILE)+.5)*TILE,samples:[],priority:[]}
    tiles.set(id,tile)
   }
   const sample={p,s,path,name,index,tile}
   tile.samples.push(sample)
   insert(stations,sample,p.x-2.4,p.z-2.4,p.x+2.4,p.z+2.4)
  }
 }
 return tiles
}

export function corridorStreet(world,data,net,{compact=false,heightAt}={}){
 if(!heightAt)return ()=>{}
 const root=new T.Group()
 root.name='Corridor kerbs and street furniture'
 world.add(root)
 const tiles=layout(),location=new Set(),resident=new Set()
 const radius=compact?142:210
 const near=(x,z,span)=>[...cells(x-span,z-span,x+span,z+span,TILE)]
  .map(k=>tiles.get(k)).filter(Boolean)
 // The base street renderer publishes one lamp list per completed 336 m
 // fixture tile. Use those lists to detect newly available clearance.
 const lamps=world.userData.lampTiles
 for(const tile of tiles.values()){
  const span=TILE/2+HALO,{x,z}=tile
  for(const k of cells(x-span,z-span,x+span,z+span))location.add(k)
  tile.dependencies=[]
  for(let i=Math.floor((x-span)/PAINT_TILE);i<=Math.floor((x+span)/PAINT_TILE);i++)
   for(let j=Math.floor((z-span)/PAINT_TILE);j<=Math.floor((z+span)/PAINT_TILE);j++)tile.dependencies.push(paintTileKey(i,j))
  tile.lampKeys=[]
  if(lamps)for(let i=Math.floor((x-span)/336);i<=Math.floor((x+span)/336);i++)
   for(let j=Math.floor((z-span)/336);j<=Math.floor((z+span)/336);j++)tile.lampKeys.push(i+1000*j)
 }
 const sites=obstacles(data,location)
 for(const [id,stop] of (data.busStops??[]).entries()){
  if(!stop.name||stop.shelter==='no'||sites.stops(stop).some(other=>other.id!==id&&distance(other,stop)<5.5&&
     (other.z<stop.z||other.z===stop.z&&(other.x<stop.x||other.x===stop.x&&other.id<id))))continue
  const samples=near(stop.x,stop.z,31).flatMap(tile=>tile.samples.filter(({p})=>distance(stop,p)<31))
  if(!samples.length)continue
  const owner=samples.reduce((a,b)=>distance(stop,a.p)<=distance(stop,b.p)?a:b).tile
  owner.priority.push({stop,samples})
 }
 let material,lastX=Infinity,lastZ=Infinity,lastRevision=-1,lastClearance=-1,lastLamps=-1
 let queue=[],active=[],pending
 const crossingCount=tile=>tile.dependencies.reduce((n,k)=>n+sites.crossing.tile(k).length,0)
 const changed=tile=>tile.crossingCount!==crossingCount(tile)||
  tile.lampKeys.some((k,i)=>lamps.get(k)!==tile.lamps[i])
 const discard=tile=>{
  tile.group.traverse(mesh=>{if(mesh.isInstancedMesh)mesh.dispose()})
  tile.group.removeFromParent()
  tile.group=null
  tile.props=null
  resident.delete(tile)
 }
 function* build(tile){
  const fixtures=yield* occupied(world,tile,near(tile.x,tile.z,TILE+2*HALO))
  const links=streetLinks(net,tile)
  const group=new T.Group(),art=streetFurniturePainter(group,tile),props=[]
  const walk=p=>heightAt(p.x,p.z)===WALK_LEVEL&&!sites.building(p.x,p.z)
  const clear=p=>walk(p)&&!nearNathanStreet(p.x,p.z,20)&&!sites.access(p)&&!links.junction(p)&&
   !fixtures.get(key(p.x,p.z))?.some(f=>distance(p,f)<f.r)
  const reserve=(p,r)=>{
   const row={x:p.x,z:p.z,r}
   props.push(row);spot(fixtures,row)
  }
  const width=(p,u,start,end)=>{
   for(let v=start;v<end;v+=.35)if(!walk(move(p,u,v)))return false
   return walk(move(p,u,end))
  }
  const sampleKerb=(p,side,name)=>kerb(p,side,carriageways(p,links.named(name)),heightAt)
  for(const {p,s,path,name,index} of tile.samples){
   const makeRail=index%11<2
   const coverSide=index%8===3?-1:index%8===6?1:0
   const binSide=index%9===2?-1:index%9===5?1:0
   if(!makeRail&&!coverSide&&!binSide)continue
   const edges=carriageways(p,links.named(name))
   for(const side of [-1,1]){
    if(!makeRail&&coverSide!==side&&binSide!==side)continue
    yield
    const curb=kerb(p,side,edges,heightAt)
    if(!curb)continue
    const profile=profileFor(curb.road.en,curb.road)
    const profiled=profile&&['railing','barrier','parapet','retaining','hedge','planters'].some(k=>profile.has(k))
    if(sites.stops(curb).some(stop=>distance(stop,curb)<stop.r)||sites.access(curb)||links.junction(curb))continue
    if(coverSide===side){
     const cover=move(curb,0,.44),base=height(cover.x,cover.z)
     if([-.33,0,.33].every(u=>[.22,.66].every(v=>{
      const q=move(curb,u,v)
      return clear(q)&&Math.abs(height(q.x,q.z)-base)<.013
     }))){
      art.box(cover,base+.131,.44,.036,.66,0x686d67,true,true)
      art.box(cover,base+.151,.38,.006,.58,0x4a514d,true,true)
      for(const u of [-.19,0,.19])art.box(move(cover,u,0),base+.155,.32,.004,.022,0x777c74,true,true)
      reserve(cover,.44)
     }
    }
    if(binSide===side&&!profile?.has('hedge')&&!profile?.has('retaining')&&!profile?.has('planters')){
     const isBin=hash(curb.x,curb.z)>.26
     const offset=profiled?1.31:.59
     const q=move(curb,0,offset),base=height(q.x,q.z)
     if([-.4,0,.4].every(u=>width(curb,u,offset-.3,offset+1.8)&&
         [offset-.3,offset,offset+.3].every(v=>{
          const point=move(curb,u,v)
          return clear(point)&&Math.abs(height(point.x,point.z)-base)<.025
         }))){
      if(isBin)litterBin(art,q,move)
      else cabinet(art,q,move)
      reserve(q,.42)
     }
    }
    if(makeRail&&!profiled&&curb.road.w>=8){
     const a=pointAt(path,s-1.24),b=pointAt(path,s+1.24)
     const start=a&&sampleKerb(a,side,name),end=b&&sampleKerb(b,side,name)
     if(!start||!end)continue
     const first=move(start,0,.24),last=move(end,0,.24)
     const span=distance(first,last)
     if(span<1.9||span>2.65)continue
     const points=[0,.25,.5,.75,1].map(t=>({...curb,x:first.x+(last.x-first.x)*t,z:first.z+(last.z-first.z)*t}))
     if(points.every(q=>clear(q)&&width(q,0,-.08,1.72))){
      rail(art,first,last,0x89938e)
      for(const q of points)reserve(q,.29)
     }
    }
   }
  }
  for(const {stop,samples} of tile.priority){
   yield
   let candidate,best=4
   for(const {p,name} of samples){
    const u=(stop.x-p.x)*p.dx+(stop.z-p.z)*p.dz
    if(Math.abs(u)>2)continue
    for(const side of [-1,1]){
     const q=sampleKerb(move(p,u,0),side,name)
     if(q&&distance(q,stop)<best){candidate=q;best=distance(q,stop)}
    }
   }
   if(!candidate)continue
   const shifted=move(candidate,-candidate.side*7.7,-.91)
   const center=move(shifted,candidate.side*2.65,1.24)
   if(![-.35,0,.35].every(u=>width(center,u,-.15,2.02)))continue
   material??=prioritySign()
   const sidewalk=p=>[-.17,0,.17].every(u=>[-.15,0,.15].every(v=>clear(move(p,u,v))))
   const points=[-.47,0,.47].map(v=>move(center,0,v))
   if(!points.every(sidewalk))continue
   priorityRail(art,{curb:shifted,side:candidate.side},{move,sidewalk:()=>true,nearExit:()=>false},material)
   for(const q of points)reserve(q,.22)
  }
  yield
  if(!props.length)return
  tile.update=art.flush()
  tile.group=group
  tile.props=props
  resident.add(tile)
  root.add(group)
 }
 return (x,z)=>{
  const revision=data.areas?.revision??0,clearance=sites.crossing.version,lampRevision=lamps?.revision??0
  if(Math.hypot(x-lastX,z-lastZ)>10||revision!==lastRevision||clearance!==lastClearance||lampRevision!==lastLamps){
   lastX=x;lastZ=z;lastRevision=revision;lastClearance=clearance;lastLamps=lampRevision
   const range=tile=>Math.hypot(x-tile.x,z-tile.z)
   const sorted=near(x,z,radius+45).filter(tile=>range(tile)<radius+45).sort((a,b)=>range(a)-range(b))
   const ready=tile=>!data.areas||tile.dependencies.every(k=>!data.areas.missing(k))
   if(pending&&(!sorted.includes(pending.tile)||changed(pending.tile))){
    pending.job.return()
    pending=null
   }
   for(const tile of resident){
    if(range(tile)>radius+105||changed(tile)){
     discard(tile)
     tile.done=false
    }else tile.group.visible=range(tile)<radius
   }
   queue=sorted.filter(tile=>!tile.done&&ready(tile)&&tile!==pending?.tile)
   active=sorted
  }
  const deadline=performance.now()+1.2
  if(!pending&&queue.length){
   const tile=queue.shift()
   tile.crossingCount=crossingCount(tile)
   tile.lamps=tile.lampKeys.map(k=>lamps.get(k))
   pending={tile,job:build(tile)}
  }
  if(pending)do{
   if(pending.job.next().done){
    pending.tile.done=true
    pending=null
    break
   }
  }while(performance.now()<deadline)
  for(const tile of active)if(tile.group){
   tile.group.visible=Math.hypot(x-tile.x,z-tile.z)<radius
   if(tile.group.visible)tile.update(x,z)
  }
 }
}
