// Each view starts on a legal carriageway. The free-drive camera returns
// to chase on the first throttle or brake input, just like photo starts.
const towers=[
 ['ifc','Two IFC','Lung Wo Road',-903,2942,-1105,2735,416],
 ['boc','Bank of China Tower','Queensway',-703,3439,-868,3403,368],
 ['plaza','Central Plaza','Hung Hing Road',506,3105,376,3327,374],
 ['ifc-west','Two IFC','Finance Street',-1380,2691,-1105,2735,416],
 ['boc-north','Bank of China Tower','Connaught Road Central',-1002,3089,-868,3403,368],
 ['plaza-east','Central Plaza','Gloucester Road',568,3381,376,3327,374],
 ['ifc-night','Two IFC','Man Kwong Street',-859,2680,-1105,2735,416],
 ['boc-night','Bank of China Tower','Chater Road',-868,3209,-868,3403,368],
 ['plaza-night','Central Plaza','Fleming Road',460,3179,376,3327,374]
]
const streets=[
 ['mk','Mong Kok','Nathan Road',-86,-1110,0],
 ['cwb','Causeway Bay','Hennessy Road',1282,3331,61],
 ['central','Central',"Queen's Road Central",-1290,3180,110],
 ['jordan','Jordan','Jordan Road',123,515,82],
 ['wan-chai','Wan Chai','Johnston Road',340,3694,83],
 ['tst','Tsim Sha Tsui','Nathan Road',215,1220,180],
 ['yaumatei','Yau Ma Tei','Nathan Road',89,-185,320],
 ['fortress','Fortress Hill',"King's Road",2540,2277,48],
 ['stewart','Wan Chai','Hennessy Road',682,3546,113]
]
export function cityViews(net){
 function snap(road,x,z,heading){
  const a=heading*Math.PI/180
  const near=net.nearest(x,z,a,e=>e.r.en===road&&!e.r.tunnel&&!e.r.deck,net.around(x,z,5))
  if(!near)throw Error('View not on '+road)
  return near
 }
 const skyline=towers.map(([key,title,road,x,z,tx,tz,h],i)=>{
  const n=snap(road,x,z,Math.atan2(tx-x,z-tz)*180/Math.PI)
  const span=Math.atan2(h,Math.hypot(tx-n.x,tz-n.z))*180/Math.PI
  return {...n,key,title,road,view:{tx,tz,pitch:span*.47,fov:span+12,time:['day','sunset','night'][Math.floor(i/3)]}}
 })
 const shops=streets.map(([key,title,road,x,z,heading],i)=>({
  ...snap(road,x,z,heading),key,title,road,view:{heading,pitch:4,fov:57,time:i>=6?'sunset':i>=3?'night':'day',rain:i===4||i===8}
 }))
 // Closer retail views face the buildings from the opposite carriageway.
 const retail=[
   ['shanghai-shops','Yau Ma Tei','Shanghai Street',-81,-435,126,'day'],
   ['hennessy-shops','Wan Chai','Hennessy Road',-150,3573,228,'day'],
   ['java-shops','North Point','Java Road',2557,2148,310,'night']
 ];
 shops.unshift(...retail.map(([key,title,road,x,z,heading,time])=>({
   ...snap(road,x,z,heading),key,title,road,view:{heading,pitch:3,fov:52,time}
 })));
 return {skyline,shops}
}

// Aim from an approaching traffic lane at a cluster of storefronts across the junction.
export function junctionViews(net,coverage){
 const entries=[]
 for(const [j,{locations}] of coverage){
  const title=j.names.join(' × '),key='j'+Math.round(j.x)+'_'+Math.round(j.z)
  let best=-Infinity,chosen
  for(const segment of net.around(j.x,j.z,1)){
   if(!j.names.includes(segment.r.en)||segment.r.deck||segment.r.tunnel)continue
   for(const e of segment.rev?[segment,segment.rev]:[segment]){
    const distance=(j.x-e.a.x)*e.dx+(j.z-e.a.z)*e.dz
    const t=Math.min(e.len,Math.max(0,distance-19))
    const {x,z}=net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2)))
    if(Math.abs(distance-t-19)>8||Math.hypot(x-j.x,z-j.z)>32)continue
    for(const [tx,tz] of locations){
     const dx=tx-x,dz=tz-z,range=Math.hypot(dx,dz)
     if(range<12||range>45)continue
     const angle=Math.atan2(dx,-dz),ahead=(dx*e.dx+dz*e.dz)/range
     const along=dx*e.dx+dz*e.dz
     const score=12-Math.abs(range-26)*.3-Math.abs(ahead-.72)*18-Math.abs(distance-t-along)*.11
       +locations.reduce((s,[u,v])=>s+Number(Math.hypot(u-tx,v-tz)<13),0)
     if(score>best){
      best=score
      chosen={e,t,x,z,title,key,road:e.r.en,view:{heading:angle*180/Math.PI,pitch:5,fov:55,time:'day'}}
     }
    }
   }
  }
  if(!chosen){
   const n=net.nearest(j.x,j.z,null,e=>j.names.includes(e.r.en)&&!e.r.tunnel&&!e.r.deck)
   if(!n)continue
   const [tx,tz]=locations[0]
   chosen={...n,title,key,road:n.e.r.en,view:{tx,tz,pitch:5,fov:55,time:'day'}}
  }
  entries.push(chosen)
 }
 return entries.sort((a,b)=>a.title.localeCompare(b.title))
}

// Frame the landmark above street level for links without an explicit vehicle.
const sightHeights=new Map([
 ['Hong Kong Observation Wheel',60],['Hong Kong Space Museum',24],['Kowloon Mosque',32],
 ['International Commerce Centre',484],['M+',94],['Peak Tower',40],['Western Market',24]
])
export function sightView(stop,vehicle){
 const height=sightHeights.get(stop?.poi.name)
 if(!height||vehicle!==null)return stop
 const {x,z}=stop.poi
 const span=Math.atan2(height,Math.hypot(x-stop.x,z-stop.z))*180/Math.PI
 return {...stop,view:{tx:x,tz:z,pitch:span*.46,fov:Math.max(62,span+14),time:'day'}}
}
