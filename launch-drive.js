import {regionalItinerary,regionalJourneys} from './regional-journeys.js'
import {journeys,itinerary} from './journeys.js'
import {approach} from './regional-cameras.js'
import {deckStarts,inspectedStart,profileStart} from './deck-starts.js'
import {corridorPose,nathanStart} from './corridors.js'
import {allPlaces as places,locate} from './places.js'
import {findSight} from './sights.js'
import {tunnelStarts} from './tunnel-starts.js'
import {cityViews,junctionViews,sightView} from './city-views.js'
import {comparisonViews} from './comparisons.js'
import {randomStart} from './drive-starts.js'

const entrances=new Map([
 ['aberdeen-south','Aberdeen Tunnel (Wan Chai entrance)'],
 ['aberdeen-north','Aberdeen Tunnel (Wong Chuk Hang entrance)']
])
function place(net,name){
 if(!name)return
 const row=places.find(p=>p[0].toLowerCase()===name.toLowerCase()||p[1]===name)
 if(row)return locate(net,row)
}
function view(net,key,coverage){
 if(!key)return
 const fixed={...cityViews(net),...comparisonViews(net)}
 return Object.values(fixed).flat().find(p=>p.key===key)||
  (/^j-?\d+_-?\d+$/.test(key)&&junctionViews(net,coverage).find(p=>p.key===key))
}
export function resolveDrive(net,options,{stops,survey,coverage}){
 const {starts:s,to,vehicle}=options
 const regional=Number(s['regional-journey'])-1,local=Number(s.journey)-1
 if(regionalJourneys[regional]||journeys[local]){
  const trip=regionalJourneys[regional]?regionalItinerary(net,regional):itinerary(net,local)
  if(trip)return {spawn:trip.start,goal:trip.end}
 }
 const key=s.drive?.toLowerCase()
 const portal=name=>name&&tunnelStarts(net).find(p=>p.key===name.toLowerCase())
 const goal=portal(to)||place(net,to)||findSight(net,to)
 const photo=survey.find(p=>p.profile.id===s['region-road'])
 const spawn=approach(net,s.underpass)||(photo&&{...photo,profile:undefined})||
  view(net,s.view,coverage)||stops.find(p=>p.profile.road.toLowerCase()===s.road?.toLowerCase())||
  portal(key)||profileStart(net,s.inspect)||inspectedStart(net,s.flyover)||
  (key&&deckStarts(net).find(p=>p.key.toLowerCase()===key))||
  corridorPose(net,s.corridor,s.m)||nathanStart(net,s.nathan)||
  sightView(findSight(net,s.sight),vehicle)||place(net,entrances.get(key))||place(net,s.start)
 const missing=!spawn&&Object.entries(s).some(([k,v])=>k!=='m'&&v!==null)
 const notice=missing?'Start unavailable · Using '+places[0][0]:to!==null&&!goal?'Destination unavailable':null
 return {spawn:spawn||(!missing&&!goal&&randomStart(net))||locate(net,places[0]),goal,notice}
}

// A reload can preserve a directed link and exact pose. An underpass replay
// deliberately backs up along the approach, so it cannot stand in for a save.
function anchor({e,t,x,z,poi}){
 return {edge:e.id,way:e.r.id,t,x,z,poi}
}
export function checkpoint(near,player,goal,traffic){
 const {x,z,ang,spec,night,sunset,rain}=player
 return {near:anchor(near),pose:{x,z,ang},goal:goal&&anchor(goal),vehicle:spec.id,
  time:night?'night':sunset?'sunset':'day',weather:rain?'rain':'clear',traffic}
}
export function restoreDrive(net,state){
 if(!state)return
 function restore(p){
  const e=net.links[p?.edge]
  if(e&&e.r.id===p.way&&p.t>=0&&p.t<=e.len&&[p.x,p.z,p.t].every(Number.isFinite))
   return {e,t:p.t,x:p.x,z:p.z,poi:p.poi}
 }
 const spawn=restore(state.near),goal=restore(state.goal)
 if(spawn&&(!state.goal||goal)&&[state.pose?.x,state.pose?.z,state.pose?.ang].every(Number.isFinite))
  return {...state,spawn,goal}
}
