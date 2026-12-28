import adjustments from './crossing-levels.js'
// Apply the offline solution before making the directed graph. Every
// branch at a junction keeps its OSM ID, turn restrictions and shared
// endpoint. Only the raised portion of a surface approach becomes a deck.
const levels=new Map(adjustments.map(([key,y,lift])=>[key,{y,lift}]))
// Add grade stations without moving the mapped route. Each of these
// approach spans is longer than the shared section of its fork.
const approachStations=new Map([
 [37664009,[0,'2115.33,-1223.15']],
 [987703104,[0,'6365.7,167.63']],
 [1122667090,[0,'8628.02,1483.77']],
 [1121023512,[0,'6441.36,825.68']],
 [992526722,[0,'2918.58,-3458.35']],
 [-1000032,[0,'3278.55,-1750.72']],
 [1573924272,[-2,'-8101.16,-21458.8']],
 [39601227,[-2,'2907.76,-3390.35']]
])
function splitApproach(r){
 const plan=approachStations.get(r.id)
 if(!plan||r.clearanceFit)return
 const [offset,anchor]=plan
 const i=offset<0?r.p.length+offset:offset
 const [a,b]=r.p.slice(i,i+2)
 if(String(a)!==anchor||!b)return
 const length=Math.hypot(b[0]-a[0],b[1]-a[1])
 const count=Math.ceil(length/6)
 if(count<2)return
 const points=[],heights=[]
 for(let k=1;k<count;k++){
  const t=k/count
  points.push(a.map((x,k)=>x+(b[k]-x)*t))
  if(r.y)heights.push(r.y[i]+(r.y[i+1]-r.y[i])*t)
 }
 r.p.splice(i+1,0,...points)
 r.y?.splice(i+1,0,...heights)
}
export function prepareCrossings(data){
 if(data.roads.some(r=>r.regional))for(const r of data.roads)splitApproach(r)
 pakShekAu(data)
}
// At Pak Shek Au, two mapped ground approaches cross the untagged
// continuation beyond the bridge. Insert shared junctions at the geometric
// intersections so the approach returns to their pavement level.
function pakShekAu(data){
 const north=[-8110.66,-21446.95],south=[-8111.91,-21422.72]
 for(const r of data.roads){
  if(r.id===46875080&&r.p.length===3)r.p.splice(2,0,north,south)
  if(r.id===1207685340&&r.p.length===5)r.p.splice(4,0,north)
  if(r.id===1350385309&&r.p.length===4)r.p.splice(2,0,south)
 }
}
export function fitCrossings(data){
 if(!data.roads.some(r=>r.regional))return
 const roads=[]
 for(const r of data.roads){
  const fit=!r.clearanceFit&&levels.get(r.id+'/'+r.p[0])
  if(!fit||r.p.length!==fit.y.length){roads.push(r);continue}
  const {y,lift}=fit
  if(!lift){
   r.y=y;r.clearanceFit=true;roads.push(r)
   continue
  }
  let a=0
  while(a<r.p.length-1){
   const raised=lift[a]||lift[a+1]
   let b=a+1
   while(b<r.p.length-1&&(lift[b]||lift[b+1])===raised)b++
   const segment={...r,p:r.p.slice(a,b+1),clearanceFit:true}
   if(raised)Object.assign(segment,{y:y.slice(a,b+1),ramp:true,deck:1,extended:true})
   roads.push(segment)
   a=b
  }
 }
 data.roads=roads
}
