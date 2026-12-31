import {regionalStyles,regionalStyle} from './regional-styles.js'
import kowloon from './photos-kowloon.js'
import island from './photos-island.js'
import south from './photos-south.js'
import surveys from './photos-survey.js'

export const profiles=[...kowloon,...island,...south,...surveys].map((p,index)=>({
 ...p,index,
 has:name=>p.features.includes(name),
 wallColor:parseInt(p.wall.slice(1),16),
 glassColor:parseInt(p.glass.slice(1),16),
 accentColor:parseInt(p.accent.slice(1),16)
}))
const lookup=new Map(profiles.map(p=>[p.road,p]))
export const profileFor=(name,road)=>(road&&regionalStyle(road))||lookup.get(name)

// The nearby streets share a palette and small facade details. Keep
// photograph-specific structures and signs on their surveyed corridor.
const districtDetails=new Set(['ac','awnings','balconies','bands','blades','fins','louvers','stone'])
const districtCell=280
const districts=new Map()
for(const profile of [...profiles,...regionalStyles]){
 if(profile.style==='express'||profile.style==='industrial')continue
 const terrain=profile.style==='mountain'||profile.style==='coastal'
 const reach=profile.reach??(terrain?610:380)
 const features=profile.features.filter(feature=>districtDetails.has(feature))
 const district={...profile,features,has:name=>features.includes(name),reach,district:true}
 for(let col=Math.floor((profile.x-reach)/districtCell);col<=Math.floor((profile.x+reach)/districtCell);col++){
  for(let row=Math.floor((profile.z-reach)/districtCell);row<=Math.floor((profile.z+reach)/districtCell);row++){
   const key=`${col},${row}`
   if(!districts.has(key))districts.set(key,[])
   districts.get(key).push(district)
  }
 }
}

export function districtProfileAt(x,z,accept){
 const candidates=districts.get(`${Math.floor(x/districtCell)},${Math.floor(z/districtCell)}`)
 let best=null,bestDistance=Infinity
 for(const profile of candidates||[]){
  const distance=(x-profile.x)**2+(z-profile.z)**2
  if(distance>=profile.reach**2||distance>=bestDistance||accept&&!accept(profile))continue
  best=profile
  bestDistance=distance
 }
 return best
}

// Snap each reference to a legal lane on the named road. Opposite carriageways
// can be metres apart and the photographer may have been on the pavement.
export function photoStops(net){
 const links=new Map(profiles.map(p=>[p.road,[]]))
 for(const e of net.links)if(!e.r.tunnel)links.get(e.r.en)?.push(e)
 const stops=[]
 for(const profile of profiles){
  const {x,z,heading,road}=profile
  const candidates=links.get(road)
  const dir=heading*Math.PI/180
  let best=Infinity,stop
  for(const e of candidates){
   const t=Math.max(0,Math.min(e.len,(x-e.a.x)*e.dx+(z-e.a.z)*e.dz))
   const px=e.a.x+t*e.dx,pz=e.a.z+t*e.dz
   const d=Math.hypot(px-x,pz-z)
   const score=d+24*(1-Math.cos(e.ang-dir))+(e.len<3?2:0)
   if(score<best){best=score;stop={e,t,x:px,z:pz,d,profile}}
  }
  if(stop)stops.push(stop)
 }
 return stops
}

// The Nathan Road reference in the photo tour is in Mong Kok.
// Use a second checkpoint here for the mature banyans in Tsim Sha Tsui.
export function parkBanyans(net){
 const point=net.nearest(193,820,null,e=>e.r.en==='Nathan Road'&&e.dz>0)
 return {...point,profile:{road:'Nathan Road',spot:'Kowloon Park banyans',key:'kowloon-park',
  url:'https://commons.wikimedia.org/wiki/File:HK_TST_Nathan_Road_green_Sidewalk_Chinese_Banyan_trees_Aug-2015_DSC_(18).JPG'}}
}
