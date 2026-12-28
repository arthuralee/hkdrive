// At these junctions the ground lane continues across the foot of the
// approach beyond the OSM split. Share its crossfall up to the last
// intersecting section. Use coordinate keys so both sides of a way split
// agree, and keep grade and clearance propagation in fitRamps.
export const flush=new Set([
 '2459.9,-1247.53','2462.51,-1246.3','2475.69,-1252.02', // Mok Cheong Street east turn
 '-6123.53,-6987.37','-6126.29,-6988.85', // Sha Tsui Road south approach
 '-6124.12,-6976.3','-6123.41,-6977.42','-6121.92,-6980.09','-6119.18,-6984.98', // Tai Chung and Sha Tsui intersection
 '2021.24,-3632.38','1991.71,-1465.57', // Fung Mo and Mok Cheong streets
 '2908.85,-3398.34','2922.03,-3396.33', // Lung Cheung Road at Po Kong Village Road
 '59.06,-1841.79','67.97,-1841.935', // Boundary Street
 '-9061.99,-21171.98','-9069.78,-21169.39', // San Tin
 '6208.61,1179.75','6211.45,1174.38','6226.65,1178.96','6227.24,1169.3', // Lam Tin
 '2157.82,-1388.59','2154.9,-1389.94', // Mok Cheong Street
 '6682.41,872.11','6690.98,860.75' // slip to Lei Yue Mun Road
])
export function fitLandings(net,lower){
 // Hold the narrow Pak Lam fork flush for the length of the shared throat.
 const pak=net.nodes.get("-11295.23,-4385.97")
 if(pak?.atGrade)pak.apron=pak.seam=-6
 for(const key of flush){
  const n=net.nodes.get(key)
  if(!n||n.design==null||n.design-n.base>3.4)continue
  n.apron=n.seam=0
  n.fitted=n.base
  lower.push(n)
 }
}
