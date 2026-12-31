import {height} from './elevation.js'

// The terrain raster samples the bridge itself at Castle Peak Road. The
// paving polygons end at the banks, so a terrain-only edge test misses
// both open sides of each carriageway. Build from the deck cross-sections.
export function canalCrossing(road,i,at,quad){
 if(road.id!==41706607&&road.id!==41711195)return
 const [x,z]=road.p[i-1],[X,Z]=road.p[i]
 const bays=Math.ceil(Math.hypot(X-x,Z-z)/2)
 for(const s of [-1,1]){
  // Outer pedestrian walk and narrower maintenance strip by the tracks.
  const width=s<0?2.15:.85
  const p=(t,u,y)=>at(t,s*(road.w/2+.34+u),y)
  function strip(u,y,v,h,c,a=0,b=1,part=6){
   quad(part,p(a,u,y),p(a,v,h),p(b,v,h),p(b,u,y),c)
  }
  strip(-.06,-.4,-.06,.14,0x887e72)
  strip(-.06,.14,width,.14,0xbbb6ac)
  strip(width,.14,width,-.54,0x9b968e)
  strip(width,-.54,-.06,-.4,0x736f6b)
  strip(width-.24,.14,width-.24,.45,0xada99e,0,1,2)
  strip(width-.24,.45,width,.45,0xcac6bd,0,1,2)
  strip(width,.45,width,.14,0x9e978b,0,1,2)
  for(const y of [.66,.93,1.24]){
   strip(width-.15,y,width-.15,y+.075,0x485e5d,0,1,2)
   strip(width-.15,y+.075,width-.06,y+.075,0x879994,0,1,2)
  }
  for(let j=0;j<bays;j++){
   const a=j/bays,b=(j+.055)/bays
   strip(width-.16,.45,width-.16,1.31,0x536965,a,b,2)
   strip(-.06,.145,width-.25,.145,0x8c887e,a,a+.012/bays,2)
  }
  if(s<0){
   for(const t of [0,1]){
    if(t===0?i!==1:i!==road.p.length-1)continue
    const [x,,z]=p(t,width,0)
    const dir=road.id===41706607?1:-1
    bank(quad,x,z,-dir,(t?1:-1)*dir)
   }
  }
  for(const t of [0,1]){
   quad(6,p(t,-.06,.14),p(t,width,.14),p(t,width,-.54),p(t,-.06,-.4),0x918c85)
   quad(2,p(t,width-.24,.14),p(t,width,.14),p(t,width,.45),p(t,width-.24,.45),0xa49f96)
  }
 }
}

// Return the parapets along the two banks. Keep the transverse runs
// beyond the outer walk so neither crosses the bridge or the tracks.
function bank(quad,x,z,along,across){
 const point=(t,y,w=0)=>{
  const X=x+w*across,Z=z+t*along
  return [X,height(X,Z)+y,Z]
 }
 const face=(a,b,lo,hi,color,part=6)=>
  quad(part,point(a,lo),point(a,hi),point(b,hi),point(b,lo),color)
 for(let i=0;i<9;i++){
  const a=i*2,b=a+2
  face(a,b,-6,.26,i%2?0x85827b:0x8a877e)

  quad(6,point(a,.26),point(b,.26),point(b,.26,.55),point(a,.26,.55),0xb7b2a8)
  quad(6,point(a,.26,.55),point(b,.26,.55),point(b,-6,.55),point(a,-6,.55),0x89857b)
  quad(6,point(a,-6),point(b,-6),point(b,-6,.55),point(a,-6,.55),0x726f68)
  for(const t of [a,b])quad(6,point(t,-6),point(t,.26),point(t,.26,.55),point(t,-6,.55),0x89857b)
  for(const y of [.5,.84,1.22])face(a,b,y,y+.065,0x4a625d,2)
  face(a,a+.09,.26,1.28,0x4f6660,2)
 }
}
