import corridors from './corridors.json' with {type:'json'}

const segments=corridors.flatMap(({id,name,lines})=>lines.flatMap(points=>{
 let start=0
 return points.slice(1).flatMap(([bx,bz],i)=>{
  const [x,z]=points[i],length=Math.hypot(bx-x,bz-z)
  if(!length)return []
  const segment={id,name,x,z,dx:(bx-x)/length,dz:(bz-z)/length,length,start}
  start+=length
  return [segment]
 })
}))

export function closestSurveyCorridor(x,z,maxDistance){
 let closest
 for(const segment of segments){
  const {x:sx,z:sz,dx,dz,length}=segment
  const px=x-sx,pz=z-sz
  if(Math.abs(px)>length+maxDistance||Math.abs(pz)>length+maxDistance)continue
  const t=Math.max(0,Math.min(length,px*dx+pz*dz))
  const distance=Math.hypot(px-t*dx,pz-t*dz)
  if(distance>=maxDistance)continue
  closest={id:segment.id,name:segment.name,distance,station:segment.start+t}
  maxDistance=distance
 }
 return closest
}
