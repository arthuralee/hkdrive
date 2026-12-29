import {laneAxis} from './lane-transitions.js'
import {DataTexture, FloatType, NearestFilter, RGBAFormat} from 'three'

const tileSize=200
export const roadLayoutSamples=50
export const roadLayoutStep=tileSize/roadLayoutSamples
const samples=roadLayoutSamples,step=roadLayoutStep

const concrete=/^(Chater Road|Queen'?s Road East|Chai Wan Road)(?:$|[ (])/i
const patched=/^(Aberdeen Reservoir Road|Shek Pai Wan Road|Hoi Wang Road)(?:$|[ (])/i
const tram=/^(Shau Kei Wan Road|Des Voeux Road (West|Central)|Hennessy Road|Johnston Road)(?:$|[ (])/i
const highSpeed=/^(motorway|trunk)(?:$|_)/

function profile(road){
 const name=road.en||road.name||''
 if(concrete.test(name))return 3
 if(tram.test(name))return 4
 if(patched.test(name))return 5
 if(highSpeed.test(road.kind))return 1
 // Keep resurfacing character consistent across connected ways of a street.
 let hash=road.id
 if(name){
  hash=0
  for(const ch of name)hash=Math.imul(hash,31)+ch.charCodeAt(0)|0
 }
 return (hash>>>0)%5<2?2:0
}

export function laneStyleCode(road,deck=false){
 const lanes=Math.max(1,Math.min(road.lanes||(road.one?1:2),Math.round(road.w/2.25)))
 const usable=road.w-2*(deck?.20:road.w>=5?.54:.30)
 const pitch=Math.max(1.5,Math.min(7,usable/lanes))
 // The integer stores profile and lane parity; the fractional part stores
 // lane pitch in metres. Keep this layout in sync with road-surface.js.
 return (deck?1:profile(road))*4 + 1 + (lanes%2) + pitch/16
}

export function roadLayout(roads){
 const tiles=new Map()
 for(const road of roads){
  if(road.deck||road.tunnel||road.p.length<2)continue
  const {p}=road
  const code=laneStyleCode(road)
  const radius=road.w*.5+step*.75
  const [startX,startZ]=p[0],[endX,endZ]=p.at(-1)
  const reverse=Math.abs(endX-startX)>Math.abs(endZ-startZ)?endX<startX:endZ<startZ
  let station=reverse?road.transition?.length||0:0
  let distance
  for(let i=1;i<p.length;i++){
   const [x,z]=p[reverse?p.length-i:i-1],[X,Z]=p[reverse?p.length-i-1:i]
   const length=Math.hypot(X-x,Z-z)
   if(length<.01)continue
   const dx=(X-x)/length,dz=(Z-z)/length
   distance??=x*dx+z*dz
   const segment={x,z,X,Z,dx,dz,length,distance,radius,code,angle:Math.atan2(dz,dx),station,road,dir:reverse?-1:1}
   station+=segment.dir*length
   distance+=length
   // Sample the bounding strip by tile, avoiding oversized tile lists
   // on diagonals. The rasterizer below still scores exact segment distance.
   const parts=Math.ceil(length/(tileSize/2))
   for(let j=0;j<parts;j++){
    const ax=x+(X-x)*j/parts,az=z+(Z-z)*j/parts
    const bx=x+(X-x)*(j+1)/parts,bz=z+(Z-z)*(j+1)/parts
    for(let tz=Math.floor((Math.min(az,bz)-radius)/tileSize);tz<=Math.floor((Math.max(az,bz)+radius)/tileSize);tz++){
     for(let tx=Math.floor((Math.min(ax,bx)-radius)/tileSize);tx<=Math.floor((Math.max(ax,bx)+radius)/tileSize);tx++){
      const key=tx+tz*1024
      let bucket=tiles.get(key)
      if(!bucket)tiles.set(key,bucket=[])
      if(bucket.at(-1)!==segment)bucket.push(segment)
     }
    }
   }
  }
 }
 return (x,z)=>{
  const segments=tiles.get(x/tileSize+z/tileSize*1024)
  if(!segments)return null
  const values=new Float32Array(samples*samples*4)
  const scores=new Float32Array(samples*samples).fill(Infinity)
  const x0=x+step/2,z0=z+step/2
  for(const {x:ax,z:az,X,Z,dx,dz,length,distance,radius,code,angle,station,road,dir} of segments){
   const minX=Math.max(0,Math.ceil((Math.min(ax,X)-radius-x0)/step))
   const maxX=Math.min(samples-1,Math.floor((Math.max(ax,X)+radius-x0)/step))
   const minZ=Math.max(0,Math.ceil((Math.min(az,Z)-radius-z0)/step))
   const maxZ=Math.min(samples-1,Math.floor((Math.max(az,Z)+radius-z0)/step))
   for(let iz=minZ;iz<=maxZ;iz++){
    for(let ix=minX;ix<=maxX;ix++){
     const drx=x0+ix*step-ax,drz=z0+iz*step-az
     const forward=drx*dx+drz*dz,across=drz*dx-drx*dz
     const over=Math.max(0,-forward,forward-length)
     const score=Math.abs(across)+over*1.5
     const index=iz*samples+ix
     if(score>radius||score>=scores[index])continue
     scores[index]=score
     const texel=index*4
     values[texel]=distance+forward
     values[texel+1]=across-dir*laneAxis(road,station+dir*forward,0)
     values[texel+2]=angle
     values[texel+3]=code
    }
   }
  }
  const texture=new DataTexture(values,samples,samples,RGBAFormat,FloatType)
  texture.magFilter=texture.minFilter=NearestFilter
  texture.needsUpdate=true
  return texture
 }
}
