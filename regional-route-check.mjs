import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {network} from './net.js'
import {height,setTerrain} from './elevation.js'
import {regionalMap} from './regions.js'
import {floorFor,atLevel} from './decks.js'
import {routePortals} from './regional-portal-check.mjs'
import {routeCollisionTrace,routeDeckGeometry} from './regional-route-geometry.mjs'
import {medianSurface} from './medians.js'
import {randomTrips} from './route-sampler.mjs'
import {regionalJourneys,regionalItinerary} from './regional-journeys.js'

const read=name=>readFileSync(new URL('dist/'+name,import.meta.url))
const {roads,signals,bans,chunks}=JSON.parse(gunzipSync(read('kowloon.bin')))
const data={roads,signals,bans,chunks,buildings:[]}
const grid=gunzipSync(read('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.byteLength/2))
// The graph, deck meshes and surface polygons do not use scenery assets.
const empty=Buffer.from(gzipSync('[]'))
const noPaths=Buffer.from(gzipSync('{"walkPaths":[],"canopy":[]}'))
await regionalMap(data,name=>name==='regional-buildings.bin'||name==='regional-land.bin'?empty:
 name==='regional-paths.bin'?noPaths:read(name))
const net=network(data),surface=medianSurface(net,data)
const selected=process.argv.find(arg=>arg.startsWith('--routes='))?.slice(9).split(',').map(Number)
if(selected?.some(number=>!regionalJourneys[number-1]))throw Error('Unknown journey number')
const indices=selected?[...new Set(selected)].map(number=>number-1):regionalJourneys.map((_,index)=>index)
const random=process.argv.includes('--random')
const arg=(key,fallback)=>Number(process.argv.find(a=>a.startsWith('--'+key+'='))?.split('=')[1]??fallback)
const settings=random?{seed:arg('seed',41),count:arg('count',5),minKm:arg('min-km',5)}:null
const trips=random?randomTrips(net,settings):indices.map(index=>regionalItinerary(net,index))
const stateOnly=process.argv.includes('--state-only')
const deckAt=stateOnly?null:routeDeckGeometry(data,net,trips)
const touchPath=deckAt&&!process.argv.includes('--raw-collision-trace')?routeCollisionTrace(net):null
const checkPortals=stateOnly?null:routePortals(data,net)
const report=[],observations=[]
const round=(number,places=0)=>Number.isFinite(number)?+number.toFixed(places):null

for(const [i,trip] of trips.entries()){
 const {from,to,distance,spans}=trip
 const row={number:random?i+1:indices[i]+1,from,to,metres:round(distance),poses:0,decks:0,tunnel:0,road:0,portals:0,failures:0,links:[],checks:{}}
 report.push(row)
 const links=new Map(),recent=new Map()
 function issue(why,p,actual,err){
  row.failures++
  row.checks[why]=(row.checks[why]||0)+1
  const id=p.e.r.id,other=actual?.r.id,key=[why,id,other].join(':')
  const prior=recent.get(key)
  if(prior&&p.d-prior.last<=2.5){
   prior.last=round(p.d,2)
   prior.samples++
   if(Number.isFinite(err))prior.max=Math.max(prior.max??0,round(err,3))
   return
  }
  const problem={number:row.number,why,id,road:p.e.r.en,other,otherRoad:actual?.r.en,d:round(p.d,2),
   last:round(p.d,2),x:round(p.x,2),z:round(p.z,2),max:round(err,3),samples:1}
  observations.push(problem)
  recent.set(key,problem)
 }
 let current=spans[0].e,prior,previous
 for(const [s,span] of spans.entries()){
  const {e,length,d}=span,r=e.r
  const floor=floorFor(e)
  const next=spans[s+1]
  const collisionPose=touchPath?.(e,prior,next?.e)
  if(prior){
   const seam=trip.sample(d+.001)
   if(prior.b!==e.a||!net.options(prior).includes(e))issue('disconnect',seam,prior)
   const jump=Math.abs(floorFor(prior)(e.a.x,e.a.z)-floor(e.a.x,e.a.z))
   if(jump>.16)issue('height seam',seam,prior,jump)
  }
  if(r.en&&(r.deck||r.tunnel||r.bridge||r.kind==='motorway'||r.kind==='trunk')){
   links.set(r.en,(links.get(r.en)||0)+length)
  }
  const count=Math.ceil(length)
  for(let j=0;j<count;j++){
   const p=trip.sample(d+length*(j+.5)/count)
   const y=floor(p.x,p.z)
   row.poses++
   if(r.deck)row.decks++
   else if(r.tunnel)row.tunnel++
   else row.road++
   const q=atLevel(net,p,current,net.driveable(p.x,p.z,current),previous)
   const delta=q?Math.abs(floorFor(q.e)(p.x,p.z)-y):Infinity
   if(!Number.isFinite(y)||!q||delta>1.1)issue('wrong surface height',p,q?.e,delta)
   if(Boolean(r.tunnel)!==Boolean(q?.e.r.tunnel)||r.bore&&q?.e.r.bore!==r.bore){
    const portal=(prior?.r.tunnel!==r.tunnel&&p.t<3)||(next?.e.r.tunnel!==r.tunnel&&e.len-p.t<3)
    if(!portal)issue('wrong tunnel layer',p,q?.e,delta)
   }
   if(q)current=q.e
   if(!r.tunnel){
    const paved=surface.heightAt(p.x,p.z)===0
    const pavement=r.deck&&deckAt?deckAt.pavement(p.x,y,p.z):0
    if(r.deck&&pavement>.24&&!(paved&&Math.abs(height(p.x,p.z)-y)<=.24))issue('missing pavement',p,undefined,pavement)
    if(!r.deck&&!paved)issue('no asphalt polygon',p)
    if(deckAt){
     const pose=collisionPose?.(p)??p
     const level=collisionPose?floor(pose.x,pose.z):y
     for(const {spec,road,kind} of deckAt.obstacle(pose,level))
      issue(spec.id+' intersects '+kind,pose,road&&{r:road})
    }
   }
   previous=p
  }
  prior=e
 }
 row.portals=checkPortals?.(trip,issue)??0
 row.links=[...links].filter(([,metres])=>metres>=70).map(([name,metres])=>({name,metres:round(metres)}))
 console.log(row.number,from,'→',to,row.metres,'m',row.poses,'poses',JSON.stringify(row.checks))
}
const totals={routes:report.length,metres:0,poses:0,decks:0,tunnel:0,road:0,portals:0,failures:0,checks:{}}
for(const row of report){
 for(const field of ['metres','poses','decks','tunnel','road','portals','failures'])totals[field]+=row[field]
 for(const [why,count] of Object.entries(row.checks))totals.checks[why]=(totals.checks[why]||0)+count
}
console.log(totals)
writeFileSync(process.argv.slice(2).find(arg=>!arg.startsWith('--'))||'../regional-routes25.json',JSON.stringify({report,observations,totals,settings,scope:{sampleSpacingMetres:1,seamToleranceMetres:.16,selectedFloorToleranceMetres:1.1,deckPavingToleranceMetres:.24,staticDeckCollisionVehicles:stateOnly?[]:['taxi','bus'],staticDeckCollisionTrace:stateOnly?null:touchPath?'deck lane and eased heading':'GPS lane and span heading'}},null,2)+'\n')
if(observations.length)process.exitCode=1
