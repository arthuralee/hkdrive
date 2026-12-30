// Centre lines in the same local metre grid as the OSM extract. Hennessy
// has two carriageways and a central tram alignment.
export const streets = [
  {id:'apliu',road:'Apliu Street',radius:19,line:[[-684.79,-2119.31],[-532.17,-1993.41]]},
  {id:'hennessy',road:'Hennessy Road',radius:29,line:[[1078,3423],[1264,3349]]},
  {id:'central',road:"Queen's Road Central",radius:21,line:[[-1905,2806],[-1938.89,2822.13],[-1947,2823],[-1960.17,2818.02],[-2005.13,2788.47],[-2014.43,2777.8],[-2051.43,2724.06]]},
]
export function streetZone(x,z,pad=0) {
  for(const {id,line,radius} of streets){
    if(Math.abs(x-line[0][0])>240+pad||Math.abs(z-line[0][1])>240+pad)continue
    for(let i=1;i<line.length;i++){
      const [a,b]=line[i-1],dx=line[i][0]-a,dz=line[i][1]-b
      const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
      if(Math.hypot(x-a-dx*t,z-b-dz*t)<radius+pad)return id
    }
  }
}
