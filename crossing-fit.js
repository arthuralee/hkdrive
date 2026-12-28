import adjustments from './crossing-levels.js'
// Apply the offline solution before making the directed graph. Every
// branch at a junction keeps its OSM ID, turn restrictions and shared
// endpoint. Only the raised portion of a surface approach becomes a deck.
const levels=new Map(adjustments.map(([key,y,lift])=>[key,{y,lift}]))
// At Pak Shek Au, two mapped ground approaches cross the untagged
// continuation beyond the bridge. Insert shared junctions at the geometric
// intersections so the approach returns to their pavement level.
export function pakShekAu(data){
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
