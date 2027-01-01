// Resolve an explicit mapped way so the map and deep links never choose the road underneath.
const routes=[
 ['Harcourt','Harcourt Road Flyover','夏慤道天橋',1115566094,-680,3203,'Admiralty · upper deck'],
 ['CottonTree','Cotton Tree Drive','紅棉路',85243294,-742,3365,'Central · uphill flyover'],
 ['MagazineGap','Magazine Gap Road','馬己仙峽道',42258238,-1521,3840,'Mid-Levels · bridge towards the Peak'],
 ['Tamar','Lung Wo Road','龍和道',124357689,-498,3047,'Admiralty · Tamar Park underpass']
]
export function deckStarts(net){
 return routes.map(([key,en,zh,id,x,z,label])=>{
  const n=net.nearest(x,z,null,e=>e.r.id===id)
  return n&&{...n,key,place:[en,zh,label,n.x,n.z]}
 }).filter(Boolean)
}

// Use the mapped way and direction, not an XZ search that can land
// on an unrelated road beneath the selected flyover.
export function inspectedStart(net,id){
 if(!id)return
 const e=net.links.find(e=>e.r.id===Number(id)&&(e.r.deck||/\bFlyover\b/i.test(e.r.en)||e.r.en==='Ap Lei Chau Bridge'))
 if(!e)return
 const t=Math.min(2,e.len*.5)
 return {e,t,x:e.a.x+t*e.dx,z:e.a.z+t*e.dz,d:0}
}

// A trace can start on either side of a junction. Retain the approach
// heading when revisiting a reported crest on a two-way road.
export function profileStart(net,value){
 if(!value)return
 const args=value.split(',').map(Number)
 if(args.length!==4||!args.every(Number.isFinite))return
 const [way,x,z,angle]=args
 const p=net.nearest(x,z,angle,e=>e.r.id===way&&!e.r.tunnel)
 if(p?.d<1)return p
}
