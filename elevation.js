// Metres above HKPD. Match the same NW–SE split as the rendered terrain.
let grid
const width=1521, rows=1401
export function setTerrain(samples){
 if(samples.length!==width*rows)throw new Error('Invalid Hong Kong elevation grid')
 grid=samples
}
export function height(x,z){
 if(!grid)return 0
 const u=(x+5800)*.1,v=(z+3000)*.1,i=Math.floor(u),j=Math.floor(v)
 if(i<0||i>=width-1||j<0||j>=rows-1)return 0
 const k=j*width+i,tx=u-i,tz=v-j,a=grid[k],d=grid[k+width+1]
 if(tx>=tz){const b=grid[k+1];return (a+(b-a)*tx+(d-b)*tz)*.02}
 const c=grid[k+width];return (a+(c-a)*tz+(d-c)*tx)*.02
}
