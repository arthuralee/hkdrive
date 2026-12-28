import {regionalPhotos} from './regional-photos.js'

// Reframe photographs where the geotag is inside a block, on the
// opposite carriageway or displaced from a mapped junction. Preserve
// the original metadata in the reference archive.
const reframed={
 'cheung-sha-wan-road':[313,3.8,9,47],
 'wong-tai-sin-road':[269,7,-12,45],
 'hoi-bun-road':[38,2,8,61,-6,7],
 'shing-kai-road':[209,2,1,53,-6,-15],
 'muk-tai-street':[342,2,0,61,-15,-13],
 'tseung-kwan-o-road':[306,29,-13,57,-27,28],
 'clear-water-bay-road':[132,3,10,65,-2,-4],
 'castle-peak-road-tsuen-wan':[130,6,-8,53],
 'north-lantau-highway':[212,3.4,-3,38],
 'hing-fong-road':[23,2.2,7,59,-3,-8],
 'tuen-mun-chek-lap-kok-tunnel-road':[149,3.3,-2,35],
 'sheung-yee-road':[84,5,-3,48,9,0],
 'kai-fuk-road':[318,3.5,-3,50],
 'hirams-highway':[145,1.8,-2,44],
 'tai-mong-tsai-road':[350,4,-6,46],
 'tai-po-tai-wo-road':[261,7.7,-9,55,-4,.6],
 'sha-tau-kok-road-shek-chung-au':[76,1.8,-2,57],
 'yeung-uk-road':[293,7,-7,54,9.3,-12.2],
 'cheung-tsing-highway':[345,3.5,-3,55],
 'north-west-tsing-yi-interchange':[334,4,3,47],
 'tuen-mun-road':[194,1.8,8,59,5.4,2.2],
 'kam-sheung-road':[213,2,0,53],
 'tai-o-road':[104,2,0,53],
 'ngong-ping-road':[97,2,2,53]
}
export function regionalStops(net){
 const ways=new Map(regionalPhotos.map(r=>[r.roadId,[]]))
 for(const e of net.links){
  const id=e.r.id
  ways.get(id)?.push(e)
 }
 return regionalPhotos.map((p,index)=>{
  const links=ways.get(p.roadId)
  const frame=reframed[p.id]
  if(frame){
   const [heading,elevation,pitch,fov,east,south]=frame
   p={...p,heading,elevation,pitch,fov,east,south,laneView:true}
  }
  const profile={...p,spot:p.district+' · '+p.date,url:p.sourceUrl,index:index+83,regional:true,viewHeading:p.heading}
  const stop=net.nearest(p.x,p.z,p.heading*Math.PI/180,null,links)
  if(!stop||!links?.length)throw Error('Missing regional photo road '+p.id)
  return {...stop,profile}
 })
}

export function surveyEye(stop,pos,view,ground,floor){
 const p=stop.profile
 const onStreet=p.regional&&!p.laneView&&!stop.e.r.deck
 if(p.id==='tseung-kwan-o-road')return [6203,42,31]
 if(p.id==='clear-water-bay-road')return [4610,ground(4610,-2616)+4.6,-2616]
 if(p.id==='see-cheung-street')return [p.x+11.86,ground(p.x+11.86,p.z-2.82)+view.elevation,p.z-2.82]
 const x=onStreet?p.x:pos.x+(view.east??0),z=onStreet?p.z:pos.z+(view.south??0)
 return [x,(onStreet||view.east!=null?ground:floor)(x,z)+view.elevation,z]
}

// Follow the lower road backwards, including short OSM splits, to start
// the approach before the crossing instead of spawning in the overlap.
export function approach(net,query){
 if(!query)return
 const [id,x,z]=query.split(',').map(Number)
 if(![id,x,z].every(Number.isFinite)||Math.max(Math.abs(x),Math.abs(z))>80000)return
 const start=net.nearest(x,z,null,e=>e.r.id===id,net.around(x,z,2))
 if(!start)return
 let {e,t}=start
 let remaining=24
 for(let i=0;i<20&&t<remaining;i++){
  const road=e
  const links=net.around(e.a.x,e.a.z).filter(f=>f.b===e.a&&f!==e.rev&&!f.r.tunnel&&net.options(f).includes(road))
  const score=f=>Math.cos(f.ang-road.ang)+(f.r.id===road.r.id ? .4 : 0)
  links.sort((a,b)=>score(b)-score(a))
  if(!links.length||score(links[0])<.3)break
  remaining-=t
  e=links[0];t=e.len
 }
 return net.nearest(e.a.x+e.dx*Math.max(0,t-remaining),e.a.z+e.dz*Math.max(0,t-remaining),e.ang,null,[e])
}
