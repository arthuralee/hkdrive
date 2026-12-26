// Metres above HKPD. Match the same NW–SE split as the rendered terrain.
let grid
export let terrainVersion=0
const width=1521, rows=1401
export function setTerrain(samples){
 if(samples.length!==width*rows)throw new Error('Invalid Hong Kong elevation grid')
 grid=samples
 terrainVersion++
 // Preserve the road at the Tim Wa and Legislative Council junctions.
 for(let x=-520;x<=-310;x+=10)for(let z=3020;z<=3100;z+=10){
  const distance=Math.abs(z-(3063+(x+415)*.104))
  const taper=Math.max(0,Math.min(1,(34-distance)/17))
  const along=Math.min(1,(x+520)/80,(-310-x)/80)
  const i=(z+3000)/10*width+(x+5800)/10
  grid[i]=Math.round(grid[i]+(75-grid[i])*taper*along*along*(3-2*along))
 }
}
export function height(x,z){
 if(!grid)return 0
 const u=(x+5800)*.1,v=(z+3000)*.1,i=Math.floor(u),j=Math.floor(v)
 if(i<0||i>=width-1||j<0||j>=rows-1)return 0
 const k=j*width+i,tx=u-i,tz=v-j,a=grid[k],d=grid[k+width+1]
 if(tx>=tz){const b=grid[k+1];return (a+(b-a)*tx+(d-b)*tz)*.02}
 const c=grid[k+width];return (a+(c-a)*tz+(d-c)*tx)*.02
}
