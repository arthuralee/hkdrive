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
