import {rampOpenings} from './ramp-openings.js'
import {GRASS_LEVEL,tramFootwayClearance,walkShapesFor} from './footways.js'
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

// Heights match the three surface meshes. Route membership never controls clearance.
export function medianSurface(net,data){
 const openings=rampOpenings(data),tram=tramFootwayClearance(data.tracks)
 const tiles=new Map(data.chunks.map(walkShapesFor).map(([x,z,walk,road,grass])=>[cell(x,z),{walk,road,grass}]))
 function heightAt(x,z){
  const chunk=data.regionalChunk?.(x,z),local=chunk&&walkShapesFor(chunk)
  const tile=local?{walk:local[2],road:local[3],grass:local[4]}:tiles.get(cell(x,z))
  if(!tile)return null
  if(openings?.contains(x,z))return 0
  if(tile.road.some(p=>inPolygon(p,x,z)))return 0
  if(tile.grass.some(p=>inPolygon(p,x,z)))return GRASS_LEVEL
  return tile.walk.some(p=>inPolygon(p,x,z))?(tram.has(x,z)?.009:.135):null
 }
 function sample(x,z,q){
  if(q?.e.r.tunnel)return null
  const height=heightAt(x,z)
  return height===null?null:{height}
 }
 sample.heightAt=heightAt
 return sample
}
