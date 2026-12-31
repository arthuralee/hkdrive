// Metres above HKPD. Match the same NW–SE split as the rendered terrain.
let grid, regionalGrid, coreDelta, regionalCore
export let terrainVersion=0
const width=1521, rows=1401
const core={minX:-5800,maxX:9400,minZ:-3000,maxZ:11000}
export const regionalTerrainBounds=Object.freeze({
 minX:-36000,maxX:26000,minZ:-27700,maxZ:13000,step:20,
})
const regionalWidth=1+(regionalTerrainBounds.maxX-regionalTerrainBounds.minX)/regionalTerrainBounds.step
const regionalRows=1+(regionalTerrainBounds.maxZ-regionalTerrainBounds.minZ)/regionalTerrainBounds.step
const transition=200

export function setRegionalTerrain(samples){
 const regionalSize=regionalWidth*regionalRows
 if(samples.length!==regionalSize&&samples.length!==regionalSize+width*rows){
  throw new Error('Invalid regional elevation grid')
 }
 regionalGrid=samples.subarray(0,regionalSize)
 coreDelta=samples.length>regionalSize?samples.subarray(regionalSize):null
 updateCore()
 terrainVersion++
}
export function setTerrain(samples){
 if(samples.length!==width*rows)throw new Error('Invalid Hong Kong elevation grid')
 grid=samples
 terrainVersion++
 preserveJunctions(grid)
 updateCore()
}

function updateCore(){
 regionalCore=grid&&coreDelta?grid.map((height,index)=>height+coreDelta[index]):grid
 if(grid&&coreDelta){
  // Robinson Road's surveyed retaining bank peaks inside the shop pavement.
  // Limit just that off-road sample to the adjoining footway plus 0.6 m.
  const i=(3650-core.minZ)/10*width+(-1590-core.minX)/10
  regionalCore[i]=Math.min(regionalCore[i],Math.round((regionalCore[i+1]+regionalCore[i-width])/2)+30)
 }
}

function preserveJunctions(samples){
 // Preserve the road at the Tim Wa and Legislative Council junctions.
 for(let x=-520;x<=-310;x+=10)for(let z=3020;z<=3100;z+=10){
  const distance=Math.abs(z-(3063+(x+415)*.104))
  const taper=Math.max(0,Math.min(1,(34-distance)/17))
  const along=Math.min(1,(x+520)/80,(-310-x)/80)
  const i=(z+3000)/10*width+(x+5800)/10
  samples[i]=Math.round(samples[i]+(75-samples[i])*taper*along*along*(3-2*along))
 }
}
// Apply the same limited smoothing as the old Float32 grids when a height
// is sampled. Keep the surveyed Int16 grids in memory and preserve the
// Float32 rounding used by the render and contact surfaces.
function fair(samples,i,x,z,stride,lastRow,limit){
 const value=Math.fround(samples[i])
 if(x<=0||x>=stride-1||z<=0||z>=lastRow)return value
 const d=(samples[i-1]+samples[i+1]+samples[i-stride]+samples[i+stride]-4*samples[i])*.135
 return Math.fround(value+Math.min(limit,Math.max(-limit,d)))
}
function interpolate(u,v,samples,stride,lastRow,limit){
 const i=Math.min(Math.floor(u),stride-2),j=Math.min(Math.floor(v),lastRow-1)
 const k=j*stride+i,tx=u-i,tz=v-j
 const a=fair(samples,k,i,j,stride,lastRow,limit)
 const d=fair(samples,k+stride+1,i+1,j+1,stride,lastRow,limit)
 if(tx>=tz){
  const b=fair(samples,k+1,i+1,j,stride,lastRow,limit)
  return a+(b-a)*tx+(d-b)*tz
 }
 const c=fair(samples,k+stride,i,j+1,stride,lastRow,limit)
 return a+(c-a)*tz+(d-c)*tx
}

function coreHeight(x,z){
 return interpolate((x-core.minX)*.1,(z-core.minZ)*.1,regionalCore,width,rows-1,3.5)*.02
}

function regionalHeight(x,z){
 const {minX,minZ,step}=regionalTerrainBounds
 return interpolate((x-minX)/step,(z-minZ)/step,regionalGrid,regionalWidth,regionalRows-1,2)*.04
}

function clamp(value,min,max){return Math.max(min,Math.min(value,max))}

function transitionHeight(x,z){
 const bx=clamp(x,core.minX,core.maxX),bz=clamp(z,core.minZ,core.maxZ)
 const distance=Math.max(Math.abs(x-bx),Math.abs(z-bz))
 if(!distance)return coreHeight(x,z)
 const regional=regionalHeight(x,z)
 if(distance>=transition)return regional
 const fade=1-distance/transition
 const correction=coreHeight(bx,bz)-regionalHeight(bx,bz)
 return regional+correction*fade*fade*(3-2*fade)
}

export function height(x,z){
 const beyondCore=Math.max(core.minX-x,x-core.maxX,core.minZ-z,z-core.maxZ)
 if(grid&&beyondCore<=0){
  if(!regionalGrid&&(x===core.maxX||z===core.maxZ))return 0
  return coreHeight(x,z)
 }
 if(!regionalGrid)return 0
 const {minX,maxX,minZ,maxZ}=regionalTerrainBounds
 if(x<minX||x>maxX||z<minZ||z>maxZ)return 0
 if(!grid||beyondCore>=transition)return regionalHeight(x,z)

 // Use the fine grid along the join so the rendered triangles and contact
 // surface share the legacy 10 m edge profile.
 const i=Math.floor(x*.1)*10,j=Math.floor(z*.1)*10
 const u=(x-i)*.1,v=(z-j)*.1
 const a=transitionHeight(i,j),d=transitionHeight(i+10,j+10)
 if(u>=v){
  const b=transitionHeight(i+10,j)
  return a+(b-a)*u+(d-b)*v
 }
 const c=transitionHeight(i,j+10)
 return a+(c-a)*v+(d-c)*u
}
