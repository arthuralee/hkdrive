// Curated approaches to visitor districts. Each row stores the approach
// street, OSM way, centreline anchor, cross street and junction node.
// The lane offset is applied by warp(), just as for a GPS start.
export const driveStarts=[
 ["Hennessy Road",755914821,1339.361,3327.723,"Percival Street",1309.21,3338.41],
 ["Ice House Street",492432145,-1150.076,3182.638,"Chater Road",-1135.48,3133.81],
 ["Queen's Road Central",723374998,-1479.434,3005.457,"Pottinger Street",-1495.6,2982.86],
 ["Queensway",84759514,-754.587,3377.474,"Cotton Tree Drive",-728.54,3394.66],
 ["Gloucester Road",87000940,1739.372,3260.675,"Great George Street",1729.13,3230.36],
 ["Johnston Road",88268776,552.479,3659.822,"Wan Chai Road",523.19,3680.36],
 ["Salisbury Road",709674359,222.315,1686.478,"Nathan Road",239.15,1685.44],
 ["Canton Road",1213964897,-126.061,1303.894,"Haiphong Road",-120.68,1329.89],
 ["Nathan Road",757833658,228.736,1528.579,"Peking Road",226.62,1496.65],
 ["Jordan Road",863479758,203.863,507.635,"Nathan Road",173.29,521.01],
 ["Waterloo Road",102454134,30.635,-330.088,"Nathan Road",62.06,-336.12],
 ["Argyle Street",856316230,-22.828,-1037.75,"Nathan Road",-58.84,-1031.22],
]

export function resolveStart(net,[name,id,x,z,cross,X,Z]){
 const n=net.nearest(x,z,null,({r})=>r.id===id&&r.en===name&&r.one&&
  r.lanes>=2&&!r.deck&&!r.tunnel&&!r.ramp&&!r.transition)
 // Allow millimetre rounding of the stored anchor. Keep enough straight
 // road in both directions for the longest vehicle.
 if(!n||n.d>=1||n.t<7.99||n.e.len-n.t<8.99)return
 const dx=X-x,dz=Z-z,forward=dx*n.e.dx+dz*n.e.dz
 if(forward<16||forward>55||Math.abs(dx*n.e.dz-dz*n.e.dx)>4)return
 // If a map update removes the junction, skip the stale entry.
 const node=net.nodes.get(X+','+Z)
 if(node&&net.around(X,Z).some(e=>e.r.en===cross&&!e.r.deck&&!e.r.tunnel&&
    (e.a===node||e.b===node)))return n
}

// Draw without replacement across launches. Leave explicit starts, GPS
// itineraries and gallery cameras out of the rotation.
const key='hk-tourist-starts'
export function randomStart(net){
 let used=[]
 try{
  const saved=JSON.parse(localStorage.getItem(key))
  if(Array.isArray(saved))used=saved.filter(Number.isInteger)
 }catch{}
 let remaining=driveStarts.filter(([,id])=>!used.includes(id))
 if(!remaining.length){
  remaining=driveStarts.filter(([,id])=>id!==used.at(-1))
  used=[]
 }
 while(remaining.length){
  const [row]=remaining.splice(Math.floor(Math.random()*remaining.length),1)
  const start=resolveStart(net,row)
  if(!start)continue
  try{localStorage.setItem(key,JSON.stringify([...used,row[1]]))}catch{}
  return start
 }
}
