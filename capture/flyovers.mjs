// Use the same road-review renderer as the Cotton Tree comparison.
// Input is a list of {way,at:[x,z]} records from flyover-scan.mjs.
import {approach} from '../regional-cameras.js'
import {floorFor} from '../decks.js'
export function camera(net,item){
 const {way,at:[x,z]}=item
 const p=approach(net,[way,x,z].join(','))
 if(!p)throw Error('Missing camera road '+way)
 const near=net.nearest(x,z,null,e=>e.r.id===way,net.around(x,z,2))
 const d=Math.hypot(x-p.x,z-p.z)
 const heading=d>5?Math.atan2(x-p.x,p.z-z):p.e.ang
 const dy=floorFor(near.e)(x,z)-floorFor(p.e)(p.x,p.z)
 return {p,heading:heading*180/Math.PI,pitch:Math.atan2(dy,Math.max(12,d))*180/Math.PI-9}
}
