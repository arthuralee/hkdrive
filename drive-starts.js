// Mid-block on a named, divided arterial. Store the mapped way and a
// centreline anchor so boot needs just one local spatial lookup.
export const driveStarts=[
 ["Hennessy Road",255232574,1416.6,3303.58],
 ["Chater Road",995099083,-1101.19,3142.33],
 ["Queensway",242113666,-688.09,3426.94],
 ["King's Road",85392420,3165.93,2082.14],
 ["Gloucester Road",1194686520,733.72,3333.61],
 ["Wong Chuk Hang Road",355456480,460.95,6696.15],
 ["Shau Kei Wan Road",254204368,5489.83,3219.37],
 ["Chai Wan Road",73379716,7057.52,5173.91],
 ["Connaught Road Central",495232287,-1366.35,2799.33],
 ["Pok Fu Lam Road",249855132,-3517.85,5294.15],
 ["Harcourt Road",88261006,-232.76,3351.4],
 ["Nathan Road",856179157,-36.87,-916.48],
 ["Salisbury Road",1119856167,193.46,1704.53],
 ["Canton Road",152073812,-103.78,1412.06],
 ["Prince Edward Road West",102149740,-373.09,-1506.17],
 ["Argyle Street",922285686,136.14,-1066.58],
 ["Jordan Road",102674725,-45.65,505.92],
 ["Waterloo Road",1450850065,242.77,-491.59],
 ["Cheung Sha Wan Road",247842909,-1634.25,-3006.12],
 ["Kwun Tong Road",494502567,5596.52,-358.67],
 ["Chatham Road South",1205283553,594.18,1299.87],
 ["Ma Tau Wai Road",106034151,1818.18,-771.39],
 ["Castle Peak Road – Yuen Long",921371049,-14781.13,-14887.76],
 ["Castle Peak Road – Tsuen Wan",375565389,-5809.61,-7135.5],
 ["Tai Chung Kiu Road",1080295503,2383.64,-7727.71],
 ["Che Kung Miu Road",1201830310,998.44,-6856.73],
 ["Tuen Mun Road",1086390464,-19765.11,-8823.96],
 ["Ma On Shan Road",1016226746,6532.04,-12516.54],
 ["Ting Kok Road",146471370,583.34,-16161.89],
]

export function resolveStart(net,[name,id,x,z]){
 const n=net.nearest(x,z,null,({r})=>r.id===id&&r.en===name&&r.one&&
  r.lanes>=2&&!r.deck&&!r.tunnel&&!r.ramp&&!r.transition)
 if(n&&n.d<1&&n.t>=8&&n.e.len-n.t>=9)return n
}

// Draw without replacement across launches. Leave explicit starts, GPS
// itineraries and gallery cameras out of the rotation.
const key='hk-drive-starts'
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
