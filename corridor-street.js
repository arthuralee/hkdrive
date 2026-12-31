import * as T from 'three'
import corridors from './corridors.json' with {type:'json'}
import {height} from './elevation.js'
import {streetFurniturePainter,rail,litterBin,cabinet,priorityRail,prioritySign,nearNathanStreet} from './nathan-street.js'
import {crossingClearance,PAINT_TILE,paintTileKey} from './paint-clearance.js'
import {profileFor} from './photo-roads.js'

const STEP=2.8, TILE=64, CELL=40, WALK_LEVEL=.135
const key=(x,z)=>Math.floor(x/CELL)+10000*Math.floor(z/CELL)
const surfaceKey=(x,z)=>Math.floor(x/200)+1000*Math.floor(z/200)
const move=(p,u,v)=>({...p,x:p.x+p.dx*u+p.dz*v*p.side,z:p.z+p.dz*u-p.dx*v*p.side})
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const hash=(x,z)=>((Math.imul(Math.round(x*91),1597334677)^Math.imul(Math.round(z*17),3812015801))>>>0)/4294967296

function insert(grid,row,minX,minZ,maxX,maxZ){
 for(let x=Math.floor(minX/CELL);x<=Math.floor(maxX/CELL);x++)
  for(let z=Math.floor(minZ/CELL);z<=Math.floor(maxZ/CELL);z++){
   const k=x+10000*z
   if(!grid.has(k))grid.set(k,[])
   grid.get(k).push(row)
  }
}
function pointAt(path,s){
 const segment=path.find(p=>s>=p.start&&s<=p.start+p.length)
 if(!segment)return
 const {x,z,dx,dz,start}=segment
 return {x:x+dx*(s-start),z:z+dz*(s-start),dx,dz}
}
function pathFor(line){
 let start=0
 return line.slice(1).flatMap(([X,Z],i)=>{
  const [x,z]=line[i],length=Math.hypot(X-x,Z-z)
  if(length<.02)return []
  const row={x,z,dx:(X-x)/length,dz:(Z-z)/length,start,length}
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
function obstacles(data,net,tiles){
 const buildings=new Map(),access=new Map(),stops=new Map(),roads=new Map()
 const crossing=crossingClearance(data)
 const local=(x,z)=>tiles.has(key(x,z))
 const area=(grid,points,pad)=>{
  const row=polygon(points)
  if(![[row.left,row.top],[row.left,row.bottom],[row.right,row.top],[row.right,row.bottom],
   [(row.left+row.right)/2,(row.top+row.bottom)/2]].some(([x,z])=>local(x,z)))return
  insert(grid,row,row.left-pad,row.top-pad,row.right+pad,row.bottom+pad)
 }
 const spot=(grid,x,z,r)=>{
  if(local(x,z))insert(grid,{x,z,r},x-r,z-r,x+r,z+r)
 }
 for(const index of data.corridorIndex?.buildings??data.buildings?.keys()??[]){
  const b=data.buildings[index]
  if(b.p?.length)area(buildings,b.p,0)
 }
 for(const [x,z] of data.signals??[])spot(access,x,z,8)
 for(const {x,z} of data.exits??[])spot(access,x,z,5)
 for(const entry of data.busShelters??[])spot(access,entry.x??entry[0],entry.z??entry[1],4.2)
 for(const [color,points] of data.paint??[])if(!color)area(access,points,4)
 for(const {x,z} of data.busStops??[])spot(stops,x,z,10)
 const links=new Set(),nodes=new Set()
 for(const tile of tiles.values())for(const e of net.around(tile.x,tile.z,2)){
  if(e.r.tunnel||e.r.deck)continue
  links.add(e)
  for(const n of [e.a,e.b]){
   if(nodes.has(n))continue
   nodes.add(n)
   if(n.out?.some(link=>!link.r.tunnel&&!link.r.deck&&link.r.en!==e.r.en)){
    spot(access,n.x,n.z,Math.max(7,e.r.w*.5+5))
   }
  }
 }
 for(const {a,b,r,dx,dz,len} of links){
  if(len<.04)continue
  const half=r.w*.5
  const pad=half+25
  insert(roads,{a,dx,dz,len,half,r},Math.min(a.x,b.x)-pad,Math.min(a.z,b.z)-pad,Math.max(a.x,b.x)+pad,Math.max(a.z,b.z)+pad)
 }
 return {
  building:(x,z)=>buildings.get(key(x,z))?.some(b=>inside(b,x,z)),
  stops:p=>stops.get(key(p.x,p.z))?.some(s=>distance(s,p)<s.r),
  access(p){
   const {x,z}=p
   return access.get(key(x,z))?.some(o=>o.points?
    x>o.left-4&&x<o.right+4&&z>o.top-4&&z<o.bottom+4:distance(o,p)<o.r)||
    crossing.tile(paintTileKey(Math.floor(x/PAINT_TILE),Math.floor(z/PAINT_TILE))).some(({planes})=>
     planes.every(([a,,b,c])=>a*x+b*z+c> -3))
  },
  roads:p=>roads.get(key(p.x,p.z))??[]
 }
}

// Intersect the perpendicular station with every aligned carriageway. Choose
// the outer envelope before looking for pavement so medians stay clear.
function kerb(p,side,name,sites,heightAt){
 let edge,reach=-Infinity
 for(const {a,dx,dz,len,half,r} of sites.roads(p)){
  if(r.en!==name)continue
  const parallel=dx*p.dx+dz*p.dz
  if(Math.abs(parallel)<.86)continue
  const t=((p.x-a.x)*p.dx+(p.z-a.z)*p.dz)/parallel
  if(t<-.1||t>len+.1)continue
  const cross=(a.x+dx*t-p.x)*p.dz-(a.z+dz*t-p.z)*p.dx
  if(Math.abs(cross)>26)continue
  const outer=cross*side+half/Math.abs(parallel)
  if(outer>reach){reach=outer;edge=r}
 }
 if(!edge)return
 for(let v=-1.6;v<=2.2;v+=.14){
  const q=move({...p,side},0,reach+v)
  const inward=move(q,0,-.18)
  if(heightAt(q.x,q.z)===WALK_LEVEL&&heightAt(inward.x,inward.z)===0)return {...q,road:edge}
 }
}

const fixtureGroups=new WeakMap()
function occupied(world,tile){
 const fixtures=new Map(),items=new Set()
 for(const group of world.children){
  if(!group.userData.generatedCrossings&& !group.name.startsWith('Mapped transit'))continue
  if(!group.visible)continue
  let groupItems=fixtureGroups.get(group)
  if(!groupItems){
   groupItems=new Set()
   group.traverse(mesh=>{
    for(const {item} of mesh.userData.fragile??[])groupItems.add(item)
    if(mesh.userData.fragileItem)groupItems.add(mesh.userData.fragileItem)
    for(const rail of mesh.userData.pedestrianRails??[])groupItems.add({...rail,r:rail.halfSpan+.28})
   })
   fixtureGroups.set(group,groupItems)
  }
  for(const item of groupItems)if(Math.abs(item.x-tile.x)<76&&Math.abs(item.z-tile.z)<76)items.add(item)
 }
 for(const item of items){
  const r=item.r??(item.type==='cabinet'?1.25:.72)
  insert(fixtures,{x:item.x,z:item.z,r},item.x-r,item.z-r,item.x+r,item.z+r)
 }
 return p=>fixtures.get(key(p.x,p.z))?.some(f=>distance(p,f)<f.r)
}

export function corridorStreet(world,data,net,{compact=false,heightAt}={}){
 const root=new T.Group()
 root.name='Corridor kerbs and street furniture'
 world.add(root)
 const tiles=new Map()
 for(const corridor of corridors)for(const line of corridor.lines){
  const path=pathFor(line),last=path.at(-1)
  if(!last)continue
  const length=last.start+last.length
  for(let s=STEP;s<length-STEP;s+=STEP){
   const p=pointAt(path,s)
   if(!p||nearNathanStreet(p.x,p.z,24))continue
   const id=Math.floor(p.x/TILE)+10000*Math.floor(p.z/TILE)
   let tile=tiles.get(id)
   if(!tile){
    tile={x:(Math.floor(p.x/TILE)+.5)*TILE,z:(Math.floor(p.z/TILE)+.5)*TILE,samples:[],dependencies:new Set()}
    tiles.set(id,tile)
   }
   tile.samples.push({p,s,path,name:corridor.name})
   for(const dx of [-42,42])for(const dz of [-42,42])tile.dependencies.add(surfaceKey(p.x+dx,p.z+dz))
   tile.dependencies.add(surfaceKey(p.x,p.z))
  }
 }
 const location=new Map()
 for(const tile of tiles.values())for(const dx of [-100,-60,-20,20,60,100])for(const dz of [-100,-60,-20,20,60,100]){
  location.set(key(tile.x+dx,tile.z+dz),{x:tile.x+dx,z:tile.z+dz})
 }
 const sites=heightAt&&obstacles(data,net,location)
 let material,lastX=Infinity,lastZ=Infinity,lastRevision=-1,queue=[],active=[],pending
 const discard=tile=>{
  tile.group.traverse(mesh=>{if(mesh.isInstancedMesh)mesh.dispose()})
  tile.group.removeFromParent()
  tile.group=null
 }
 function* build(tile,fixture){
  const group=new T.Group(),art=streetFurniturePainter(group,tile)
  const walk=p=>heightAt(p.x,p.z)===WALK_LEVEL&&!sites.building(p.x,p.z)
  const clear=p=>walk(p)&&!sites.access(p)&&!fixture(p)
  const width=(p,u,start,end)=>Array.from({length:Math.ceil((end-start)/.35)+1},(_,i)=>
   move(p,u,Math.min(end,start+i*.35))).every(walk)
  const sampleKerb=(p,side,name)=>kerb(p,side,name,sites,heightAt)
  for(const {p,s,path,name} of tile.samples)for(const side of [-1,1]){
   yield
   const curb=sampleKerb(p,side,name)
   if(!curb)continue
   const profile=profileFor(curb.road.en,curb.road)
   const profiled=profile&&['railing','barrier','parapet','retaining','hedge','planters'].some(k=>profile.has(k))
   if(sites.stops(curb)||sites.access(curb))continue
   const index=Math.round(s/STEP)
   if(index%8===(side<0?3:6)){
    const cover=move(curb,0,.44),base=height(cover.x,cover.z)
    if([-.33,0,.33].every(u=>[.22,.66].every(v=>{
     const q=move(curb,u,v)
     return clear(q)&&Math.abs(height(q.x,q.z)-base)<.013
    }))){
     art.box(cover,base+.131,.44,.036,.66,0x686d67,true,true)
     art.box(cover,base+.151,.38,.006,.58,0x4a514d,true,true)
     for(const u of [-.19,0,.19])art.box(move(cover,u,0),base+.155,.32,.004,.022,0x777c74,true,true)
    }
   }
   if(index%9===(side<0?2:5)&&!profile?.has('hedge')&&!profile?.has('retaining')&&!profile?.has('planters')){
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
    }
   }
   if(index%11<2&&!profiled&&curb.road.w>=8){
    const a=pointAt(path,s-1.24),b=pointAt(path,s+1.24)
    const start=a&&sampleKerb(a,side,name),end=b&&sampleKerb(b,side,name)
    if(!start||!end)continue
    const first=move(start,0,.24),last=move(end,0,.24)
    if(distance(first,last)>2.65)continue
    if([0,.25,.5,.75,1].every(t=>{
     const q={...curb,x:first.x+(last.x-first.x)*t,z:first.z+(last.z-first.z)*t}
     return clear(q)&&width(q,0,-.08,1.72)
    }))rail(art,first,last,0x89938e)
   }
  }
  for(const stop of data.busStops??[]){
   if(!stop.name||stop.shelter==='no'||Math.floor(stop.x/TILE)!==Math.floor(tile.x/TILE)||
      Math.floor(stop.z/TILE)!==Math.floor(tile.z/TILE))continue
   if((data.busStops??[]).some(other=>other!==stop&&distance(other,stop)<5.5&&
      (other.z<stop.z||other.z===stop.z&&other.x<stop.x)))continue
   let candidate,best=4
   for(const {p,name} of tile.samples){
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
   priorityRail(art,{curb:shifted,side:candidate.side},{
    move,sidewalk:p=>[-.17,0,.17].every(u=>[-.15,0,.15].every(v=>clear(move(p,u,v)))),nearExit:()=>false
   },material)
  }
  yield
  tile.update=art.flush()
  tile.group=group
  root.add(group)
 }
 return (x,z)=>{
  if(!sites)return
  const revision=data.areas?.revision??0,radius=compact?142:210
  if(Math.hypot(x-lastX,z-lastZ)>10||revision!==lastRevision){
   lastX=x;lastZ=z;lastRevision=revision
   const near={x,z}
   const sorted=[...tiles.values()].filter(tile=>distance(tile,near)<radius+45)
    .sort((a,b)=>distance(a,near)-distance(b,near))
   const ready=tile=>!data.areas||[...tile.dependencies].every(k=>!data.areas.missing(k))
   queue=sorted.filter(tile=>!tile.group&&ready(tile)&&tile!==pending?.tile)
   if(pending&&!sorted.includes(pending.tile))pending=null
   active=sorted
   for(const tile of tiles.values()){
    if(!tile.group)continue
    tile.group.visible=distance(tile,near)<radius
    if(distance(tile,near)>radius+105)discard(tile)
   }
  }
  const deadline=performance.now()+1.2
  if(!pending&&queue.length){
   const tile=queue.shift()
   pending={tile,job:build(tile,occupied(world,tile))}
  }
  if(pending)do{
   if(pending.job.next().done){pending=null;break}
  }while(performance.now()<deadline)
  for(const tile of active)if(tile.group){
   tile.group.visible=Math.hypot(x-tile.x,z-tile.z)<radius
   if(tile.group.visible)tile.update(x,z)
  }
 }
}
