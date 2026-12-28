import {regionalPhotos} from './regional-photos.js'

// Reframe photographs where the geotag is inside a block, on the
// opposite carriageway or displaced from a mapped junction. Preserve
// the original metadata in the reference archive.
const reframed={
 'cheung-sha-wan-road':[310,5,-5,42],
 'wong-tai-sin-road':[269,6,-10,48],
 'hoi-bun-road':[282,1.8,11,60],
 'shing-kai-road':[68,2,1,54],
 'muk-tai-street':[150,2,1,53],
 'tseung-kwan-o-road':[213,20,-11,62],
 'clear-water-bay-road':[132,4,-4,57],
 'castle-peak-road-tsuen-wan':[130,6,-8,53],
 'north-lantau-highway':[212,3.4,-3,38],
 'hing-fong-road':[118,2,9,48],
 'tuen-mun-chek-lap-kok-tunnel-road':[149,3.3,-3,42],
 'sheung-yee-road':[84,6,-7,38],
 'kai-fuk-road':[318,3.5,-3,50],
 'hirams-highway':[145,1.8,-2,44],
 'tai-mong-tsai-road':[350,4,-6,46],
 'tai-po-tai-wo-road':[261,7,-9,50],
 'yeung-uk-road':[291,7,-7,54],
 'cheung-tsing-highway':[345,3.5,-3,55],
 'north-west-tsing-yi-interchange':[334,4,-1,41],
 'tuen-mun-road':[191,1.8,5,57],
 'kam-sheung-road':[213,2,0,53],
 'tai-o-road':[104,2,0,53],
 'ngong-ping-road':[100,2,1,49]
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
   const [heading,elevation,pitch,fov]=frame
   p={...p,heading,elevation,pitch,fov,laneView:true}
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
 if(p.id==='see-cheung-street')return [p.x+0.65,ground(p.x+.65,p.z+1.4)+view.elevation,p.z+1.4]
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
