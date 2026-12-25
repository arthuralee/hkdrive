import {clamp} from './net.js'

function inside(ring,x,z){
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[c,d]=ring[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
 }
 return hit
}
const inPolygon=(rings,x,z)=>inside(rings[0],x,z)&&!rings.slice(1).some(r=>inside(r,x,z))
const cell=(x,z)=>Math.floor(x/200)+1000*Math.floor(z/200)

// A passable strip changes player contact only. Never add it to the routing graph.
export function medianSurface(net,data){
 const tiles=new Map(data.chunks.map(([x,z,walk,road,grass])=>[cell(x,z),{walk,road,grass,blocks:[]}]))
 for(const {p} of data.buildings){
  let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
  for(const [x,z] of p){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
  for(let i=Math.floor((x0-1)/200);i<=Math.floor((x1+1)/200);i++)
   for(let j=Math.floor((z0-1)/200);j<=Math.floor((z1+1)/200);j++)
    tiles.get(i+j*1000)?.blocks.push({p,x0:x0-1,z0:z0-1,x1:x1+1,z1:z1+1})
 }
 function heightAt(x,z){
  const tile=tiles.get(cell(x,z))
  if(!tile)return null
  if(tile.road.some(p=>inPolygon(p,x,z)))return 0
  if(tile.grass.some(p=>inPolygon(p,x,z)))return .145
  return tile.walk.some(p=>inPolygon(p,x,z))?.135:null
 }
 function sample(x,z,q,segments){
  if(!q||!q.e.r.one||q.e.r.tunnel||q.e.r.en==='Cross-Harbour Tunnel')return null
  const {e}=q,dx=x-q.x,dz=z-q.z
  const margin=q.d-e.r.w/2
  if(margin<-.8||margin>8)return null
  const lateral=e.dx*dz-e.dz*dx
  if(Math.abs(lateral)<.78*q.d)return null
  for(const b of segments||net.around(x,z)){
   if(b===e||!b.r.one||b.r.tunnel||b.r.en==='Cross-Harbour Tunnel')continue
   const dot=e.dx*b.dx+e.dz*b.dz
   const same=e.r.name&&b.r.name===e.r.name
   if(Math.abs(dot)<.78||dot>0&&!same||dot<0&&lateral<0)continue
   const t=clamp((x-b.a.x)*b.dx+(z-b.a.z)*b.dz,0,b.len)
   const ox=x-b.a.x-b.dx*t,oz=z-b.a.z-b.dz*t,d=Math.hypot(ox,oz)
   // The candidate must lie across the car, not on the same side or past a junction.
   if(dx*ox+dz*oz>-.66*q.d*d||Math.abs(b.dx*oz-b.dz*ox)<.77*d)continue
   if(margin+d-b.r.w/2>(same?15:4.5))continue
   const tile=tiles.get(cell(x,z))
   if(!tile)return null
   for(const block of tile.blocks){
    if(x<block.x0||x>block.x1||z<block.z0||z>block.z1)continue
    if(inside(block.p,x,z))return null
    let prev=block.p.at(-1)
    for(const pt of block.p){
     const ax=pt[0]-prev[0],az=pt[1]-prev[1]
     const k=clamp(((x-prev[0])*ax+(z-prev[1])*az)/(ax*ax+az*az||1),0,1)
     if(Math.hypot(x-prev[0]-k*ax,z-prev[1]-k*az)<.93)return null
     prev=pt
    }
   }
   const height=heightAt(x,z)
   if(height!=null)return {height}
  }
  return null
 }
 sample.heightAt=heightAt
 return sample
}

// Follow the rendered curb with each axle. Embedded tram rails stay at asphalt height.
export function suspension(surface,p,dt,active){
 const s=Math.sin(p.ang),c=Math.cos(p.ang)
 const h=(forward,right)=>active?surface.heightAt(p.x+s*forward+c*right,p.z-c*forward+s*right)??0:0
 const fl=h(1.46,-.863),fr=h(1.46,.863),rl=h(-1.43,-.863),rr=h(-1.43,.863)
 const blend=1-Math.exp(-dt*22)
 p.lift+=((fl+fr+rl+rr)/4-p.lift)*blend
 p.pitch+=((fl+fr-rl-rr)/5.78-p.pitch)*blend
 p.roll+=((fr+rr-fl-rl)/3.452-p.roll)*blend
}
