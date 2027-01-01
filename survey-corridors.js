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

// Preserve original tie order, including at intersections and shared endpoints.
const cells=new Map(),cell=(i,j)=>i*10000+j,halo=80
for(const s of segments){
 const x=s.x+s.dx*s.length,z=s.z+s.dz*s.length
 for(let i=Math.floor((Math.min(s.x,x)-halo)/100);i<=Math.floor((Math.max(s.x,x)+halo)/100);i++){
  for(let j=Math.floor((Math.min(s.z,z)-halo)/100);j<=Math.floor((Math.max(s.z,z)+halo)/100);j++){
   const key=cell(i,j)
   if(!cells.has(key))cells.set(key,[])
   cells.get(key).push(s)
  }
 }
}
export function closestSurveyCorridor(x,z,maxDistance){
 let closest
 const nearby=maxDistance<=halo?cells.get(cell(Math.floor(x/100),Math.floor(z/100))):segments
 for(const segment of nearby??[]){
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
