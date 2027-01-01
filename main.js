import {streetCamera} from './optics.js'
import {autopilot} from './autopilot.js'
import {sceneryQueue,frameMeter} from './stream-budget.js'
import {compact,beginBoot,endBoot} from './mobile-profile.js'
import {nathanFronts} from './nathan-fronts.js'
import {corridorPose} from './corridors.js'
import {corridorFronts} from './corridor-fronts.js'
import {corridorStreet} from './corridor-street.js'
import {nathanStreet} from './nathan-street.js'
import {surveyStream} from './survey-stream.js'
import {pilotModels} from './pilot-models.js'
import {createPilotLighting} from './pilot-lighting.js'
import {trafficPilot} from './traffic-pilot.js'
import {ruralDetails,prepareRuralBuildings} from './visual-rural.js'
import {westDetails} from './visual-west.js'
import {kowloonDetails} from './visual-kowloon.js'
import {lightRail} from './light-rail.js'
import {regionalCanopy} from './regional-canopy.js'
import {regionalItinerary,regionalJourneys} from './regional-journeys.js'
import {regionalStops,surveyEye,approach} from './regional-cameras.js'
import {buildingClearance} from './building-clearance.js'
import {touchDrive} from './touch-drive.js'
import {verticalStep} from './flight.js'
import {roadPose} from './grade.js'
import {regionalMap} from './regions.js'
import {registerNetwork} from './ramp-openings.js'
import {findSight} from './sights.js'
import {comparisonViews} from './comparisons.js'
import {drivingMap} from './stream-map.js'
import {photosReady,nearbyPhotos} from './photo-fronts.js'
import {cityViews,junctionViews} from './city-views.js'
import {atmosphere} from './weather.js'
import {journeys,itinerary} from './journeys.js'
import {parkBanyans} from './photo-roads.js'
import {tunnelStarts} from './tunnel-starts.js'
import {advance,cornerThrottle,frontWheelAngle} from './dynamics.js'
import {keepSouthBuilding} from './match-south.js'
import {omitKowloon} from './match-kowloon.js'
import {deckStarts,inspectedStart,profileStart} from './deck-starts.js'
import {islandFootbridges} from './match-island.js'
import {streetDetails} from './street-details.js'
import {floorFor,atLevel,playerLevel,contactFloor,regionalDecks} from './decks.js'
import {roadside} from './roadside.js'
import {contactWorld} from './contact.js'
import {photoStops} from './photo-roads.js'
import {height,setTerrain} from './elevation.js'
import {seat,incline} from './grade.js'
import {driveState,transmission,preload,soundStage} from './sound.js'
import {medianSurface} from './medians.js'
import {randomStart} from './drive-starts.js'
import {allPlaces as places,locate} from './places.js'
import {trams} from './trams.js'
import {junctions} from './junctions.js'
import {landmarks} from './landmarks.js'
import {crossing} from './tunnel.js'
import {pedestrians} from './people.js'
import * as T from 'three'
import {gunzipSync,strFromU8} from 'fflate'
import {buildCity,unpackRetail,corridorBuildingExcluded} from './buildings.js'
import {streetTiles} from './streets.js'
import {makePlayerVehicle,vehicleLights} from './vehicles.js'
import {fleet,equip} from './fleet.js'
import {garage} from './garage.js'
import {dent,repair} from './damage.js'
import {stepDebris} from './breakaway.js'
import {traffic} from './traffic.js'
import {surface,foliage,environment} from './world.js'
import {network,clamp,wrap} from './net.js'
import {$,createUI,soundIcon,tell} from './ui.js'
const step=async s=>{$('load').textContent=s;await new Promise(r=>setTimeout(r,20))}
import {loadStreetMaterials} from './street-materials.js'
const roadMode=['roads','regional'].includes(new URLSearchParams(location.search).get('review'))
const gallery=roadMode && import('./road-review.js').then(m=>m.startReview())
// Metres north along the Mong Kok carriageway. Use the live road links so
// bookmarks follow the driving surface even when its elevation changes.
function nathanStart(net,metres){
 if(metres===null||!Number.isFinite(+metres))return
 const path=net.links.filter(e=>e.r.en==='Nathan Road'&&e.dz<-.7&&e.b.z< -775&&e.a.z> -1320)
  .sort((a,b)=>b.a.z-a.a.z)
 if(!path.length)return
 let t=(-780-path[0].a.z)/path[0].dz+Math.min(500,Math.max(0,+metres))
 for(const e of path){
  if(t<=e.len)return {e,t,...net.pose(e,t,net.lane(e,Math.floor((e.r.lanes-1)/2),t))}
  t-=e.len
 }
}

async function main(){
 const mobile=compact
 const query=new URLSearchParams(location.search)
 const retry=!roadMode&&beginBoot()
 const safe=retry||query.get('safe')==='1'
 if(mobile)addEventListener('pagehide',endBoot)
 let renderer=new T.WebGLRenderer({canvas:$('view'),antialias:false,powerPreference:mobile?'default':'high-performance',alpha:false})
 let scene=new T.Scene,camera=new T.PerspectiveCamera(60,1,.16,6300),quality=!mobile&&!safe,slow=0,autoScale=safe?.75:1
 renderer.shadowMap.enabled=!safe;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
 const player={x:0,z:0,ang:0,v:0,steer:0,trip:0,slip:0},keys=new Set
 let lost=false,ready=false
 let sceneMode='',view=0,yaw=0,orbit=0,look=0,previous=0,sim=0,near,ui,travel=0,pointer=null,wasMoving=false,lastHUD=-10
 let jolt=0,lastCrash=-1,refreshContact=true,photoAngle=null,photoPitch=0
 let ctx=null,stage=null,sound=false,muted=false,level=.8,drive=driveState()
 try{
  muted=localStorage.getItem('hk-muted')==='1'
  const saved=localStorage.getItem('hk-level')
  if(saved!==null&&Number.isFinite(+saved))level=clamp(+saved,.01,1)
 }catch{}
 let auto
 const touch=touchDrive($('steerPad'),$('steerKnob'),document.querySelectorAll('[data-key]'),()=>{
  auto?.cancel('Manual control')
  if(!sound||ctx?.state!=='running')startAudio()
 })
 function clearInput(){keys.clear();pointer=null;touch.reset()}
 addEventListener('resize',touch.reset)
 function syncAudio(){
  const active=sound&&!sceneMode&&!document.hidden
  stage?.volume(active?level:0)
  soundIcon(sound)
  $('audio').setAttribute('aria-pressed',String(sound))
 }
 function startAudio(){
  if(muted)return
  try{
   if(!ctx){
    const Audio=window.AudioContext||window.webkitAudioContext
    if(!Audio){tell('Audio unavailable');return}
    ctx=new Audio({latencyHint:'interactive'})
    stage=soundStage(ctx,preload())
    stage.ready.then(results=>{if(results.includes(false))tell('Some sounds could not load')})
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{sound=false;syncAudio()})
   sound=true;syncAudio()
  }catch(err){console.warn('Audio unavailable',err);sound=false;syncAudio()}
 }
 function audio(){
  muted=sound
  if(!muted&&level===0){level=.8;$('volume').value=80}
  if(muted){sound=false;syncAudio()}else startAudio()
  try{localStorage.setItem('hk-muted',muted?'1':'0')}catch{}
 }
 $('volume').value=Math.round(level*100)
 $('volume').oninput=e=>{
  level=+e.target.value/100
  if(level>0){muted=false;startAudio()}else{muted=true;sound=false;syncAudio()}
  try{
   localStorage.setItem('hk-level',String(level||.8))
   localStorage.setItem('hk-muted',muted?'1':'0')
  }catch{}
 }
 function resize(){
  let w=innerWidth,h=innerHeight
  const pixels=mobile?(quality?940000:580000):(quality?2100000:930000)
  const ratio=Math.min(devicePixelRatio,Math.sqrt(pixels/(w*h)),quality?1.65:1.2)*autoScale
  if(renderer.domElement.width!==Math.floor(w*ratio)||renderer.domElement.height!==Math.floor(h*ratio))
   renderer.setDrawingBufferSize(w,h,ratio)
  camera.aspect=w/h;camera.updateProjectionMatrix()
  $('quality').textContent=quality?'Graphics · High':'Graphics · Eco'
  renderer.shadowMap.needsUpdate=true
 }
 addEventListener('resize',resize);resize()
 // Safari can reclaim the GPU context when the tab is backgrounded.
 // Pause physics until Three has rebuilt its state, preserving the route.
 $('view').addEventListener('webglcontextlost',event=>{
  event.preventDefault()
  lost=true;clearInput()
  stage?.honk(false);stage?.volume(0)
  $('cover').hidden=false
  $('load').textContent='Graphics paused · tap to reload if needed'
  $('cover').onclick=()=>{if(lost){const url=new URL(location.href);url.searchParams.set('safe','1');location.replace(url)}}
 })
 $('view').addEventListener('webglcontextrestored',()=>{
  lost=false;previous=performance.now()
  quality=false;autoScale=mobile?.84:1
  renderer.shadowMap.enabled=!safe;renderer.shadowMap.type=T.PCFShadowMap
  renderer.shadowMap.autoUpdate=false
  resize()
  $('cover').onclick=null
  if(ready){$('cover').hidden=true;endBoot();syncAudio()}
 })
 const materialsReady=safe?null:loadStreetMaterials(mobile)
 let data,core,areas
 if(roadMode){
  // Comparison cameras jump between districts synchronously.
  const [res,dem]=await Promise.all(['kowloon.bin','terrain.bin'].map(url=>fetch(url)))
  if(!res.ok||!dem.ok)throw Error('Map download failed. Reload to try again.')
  data=JSON.parse(strFromU8(gunzipSync(new Uint8Array(await res.arrayBuffer()))))
  const samples=gunzipSync(new Uint8Array(await dem.arrayBuffer()))
  setTerrain(new Int16Array(samples.buffer,samples.byteOffset,samples.length/2))
  core={...data}
  await regionalMap(data)
 }else{
  await step('Loading Hong Kong roads and elevation…')
  ;({data,core,areas}=await drivingMap())
 }
 prepareRuralBuildings(data)
 const net=network(data)
 core.roads=data.roads.filter(r=>!r.regional)
 registerNetwork(core,net)
 const median=medianSurface(net,data)
 const signals=[]
 for(const n of net.nodes.values()){
  const edge=n.out.find(e=>!e.r.tunnel&&!e.r.deck)
  if(!n.signal||!edge)continue
  const offset=edge.r.w/2+.54
  signals.push({x:n.x+edge.dz*offset,z:n.z-edge.dx*offset,north:Math.abs(edge.dz)>=Math.abs(edge.dx)})
 }
 const placeFor=field=>places.find(p=>p[0].toLowerCase()===query.get(field)?.toLowerCase()||p[1]===query.get(field))
 const stops=photoStops(net)
 const viewKey=query.get('view')
 let viewStart
 if(viewKey){
  const views={...cityViews(net),...comparisonViews(net)}
  viewStart=[...views.skyline,...views.shops,...views.fronts,...views.landings].find(p=>p.key===viewKey)
 }
 data.storePilot=!safe && query.get('shops')!=='0' && query.get('pilot')!=='0'
 core.storePilot=data.storePilot
 const retail=unpackRetail(data,data.storePilot)
 delete data.retail;delete core.retail
 if(viewKey?.startsWith('j'))viewStart=junctionViews(net,retail.coverage).find(p=>p.key===viewKey)
 const weather=atmosphere(scene)
 let scenic=null
 function lighting(time){
  player.night=time==='night'
  player.sunset=time==='sunset'
  $('time').textContent=player.night?'Night':player.sunset?'Sunset':'Daylight'
  renderer.shadowMap.needsUpdate=true
 }
 function rain(value){
  player.rain=value
  $('weather').textContent=value?'Rain':'Clear sky'
  $('weather').setAttribute('aria-pressed',String(value))
 }
 const selectedPhoto=stops.find(s=>s.profile.road.toLowerCase()===query.get('road')?.toLowerCase())
 const street=query.get('street')
 const streetStart=street==='kowloon-park'?parkBanyans(net):stops.find(s=>s.profile.road===street)
 const chaseStart=streetStart&&{...streetStart,profile:undefined}
 const driveKey=query.get('drive')?.toLowerCase()
 const tubeStart=driveKey==='aberdeen-south'?'Aberdeen Tunnel (Wan Chai entrance)':
  driveKey==='aberdeen-north'?'Aberdeen Tunnel (Wong Chuk Hang entrance)':undefined
 const journeyIndex=Number(query.get('journey'))-1
 const regionalIndex=Number(query.get('regional-journey'))-1
 const survey=regionalStops(net)
 const cameraStops=stops.concat(survey)
 const drivePhoto=survey.find(s=>s.profile.id===query.get('region-road'))
 const trip=regionalJourneys[regionalIndex]?regionalItinerary(net,regionalIndex):journeys[journeyIndex]?itinerary(net,journeyIndex):null
 const startPlace=places.find(p=>p[0]===tubeStart)||placeFor('start')
 const spawn=(roadMode&&cameraStops[(await gallery).current()])||trip?.start||approach(net,query.get("underpass"))||(drivePhoto&&{...drivePhoto,profile:undefined})||viewStart||chaseStart||selectedPhoto||(driveKey&&tunnelStarts(net).find(s=>s.key===driveKey))||profileStart(net,query.get('inspect'))||inspectedStart(net,query.get('flyover'))||(driveKey&&deckStarts(net).find(s=>s.key.toLowerCase()===driveKey))||
  corridorPose(net,query.get('corridor'),query.get('m'))||nathanStart(net,query.get('nathan'))||findSight(net,query.get('sight'))||(startPlace&&locate(net,startPlace))||
  (!roadMode&&!query.has('to')&&randomStart(net))||locate(net,places[0])
 if(spawn.poi&&query.has('sight')&&!query.has('vehicle')){
  const {name,x,z}=spawn.poi
  const h={'Hong Kong Observation Wheel':60,'Hong Kong Space Museum':24,'Kowloon Mosque':32,'International Commerce Centre':484,'M+':94,'Peak Tower':40,'Western Market':24}[name]
  if(h){
   const span=Math.atan2(h,Math.hypot(x-spawn.x,z-spawn.z))*180/Math.PI
   spawn.view={tx:x,tz:z,pitch:span*.46,fov:Math.max(62,span+14),time:'day'}
  }
 }
 const localGround=areas?.prime(spawn.x,spawn.z)
 const world=new T.Group();scene.add(world)
 const tunnel=crossing(scene,data,net)
 const photograph=streetCamera(renderer,scene,camera,world)
 await step('Mapping Hong Kong…')
 const fullSurvey=query.get('pilot')==='survey'
 const pilot=!safe&&(fullSurvey||query.get('pilot')==='1'||(!mobile&&!query.has('pilot')))
 const lite=mobile&&!safe&&!query.has('pilot')
 const detailed=pilot||lite
 const scenery=$('scenery')
 scenery.textContent=safe?'Reduced graphics · restart':pilot?'Street detail · high':lite?'Street detail · compact':'Street detail · off'
 scenery.onclick=()=>{
  const url=new URL(location.href)
  url.searchParams.delete('safe')
  if(mobile&&!safe&&!detailed)url.searchParams.delete('pilot')
  else url.searchParams.set('pilot',safe?'0':pilot?'0':'1')
  // Resume on the same road when reloading the render profile.
  if(near){
   for(const key of ['start','sight','road','street','journey','regional-journey','region-road','view','drive','flyover','inspect','garage','photos','tunnels'])url.searchParams.delete(key)
   url.searchParams.set('underpass',[near.e.r.id,player.x.toFixed(2),player.z.toFixed(2)].join(','))
   url.searchParams.set('vehicle',player.spec.id)
  }
  location.assign(url)
 }
 const surveyModels=pilot?await pilotModels(world,core.buildings,fullSurvey):null
 const omitted=landmarks(world,core,surveyModels?.installed)
 if(pilot){
  for(const b of surveyModels.replaced)omitted.add(b)
  surveyModels.update(spawn.x,spawn.z)
 }
 const pilotLighting=detailed?createPilotLighting(data.buildings,data.storePilot?retail:null,data.roads):null
 await materialsReady
 const sky=environment(scene,world,{...data,buildings:data.buildings.filter(b=>!omitted.has(b))},pilotLighting),ground=surface(world,data,net,pilotLighting),green=foliage(world,data.canopy,net)
 await localGround
 ground(spawn.x,spawn.z);green(spawn.x,spawn.z)
 const paint=detailed?trafficPilot(world,data,net,!fullSurvey,{compact:mobile,surfaceHeight:median.heightAt}):null
 paint?.(spawn.x,spawn.z)
 await step('Painting lanes and crossings…')
 const streets=streetTiles(world,data,median)
 streets(spawn.x,spawn.z,0)
 await step('Laying tramlines…')
 const detailedRoads=roadside(world,core,stops)
 const viaducts=streetDetails(world,core,stops,net,true,surveyModels?.installed)
 const regionalSpans=regionalDecks(world,data,net),canopy=regionalCanopy(world,net),lrt=lightRail(world,net)
 const streetscapes=[kowloonDetails,ruralDetails,westDetails].map(create=>create(world,net,data))
 viaducts(spawn.x,spawn.z);regionalSpans(spawn.x,spawn.z);canopy(spawn.x,spawn.z);lrt(spawn.x,spawn.z)
 const tram=trams(world,core,net)
 const streetLife=junctions(world,{...core,bridges:islandFootbridges(data.bridges)},pilotLighting?.addFootbridge,net)
 await step('Building the skyline…')
 for(const b of omitKowloon(core,stops))omitted.add(b)
 const clearance=buildingClearance(data.roads,net)
 const nathan=detailed?nathanFronts(world,data,net,{installed:surveyModels?.installed}):null
 const expanded=detailed?corridorFronts(world,data,net,{
  exclude:raw=>nathan.owns(raw)||omitted.has(raw)||corridorBuildingExcluded(raw)||(!raw.regional&&!keepSouthBuilding(raw))
 }):null
 const frontage=detailed?(x,z,dt)=>{nathan(x,z,dt);expanded(x,z,dt)}:null
 const originalStreet=detailed?nathanStreet(world,data,net):null
 const fixtures=detailed?corridorStreet(world,data,net,{compact:mobile,heightAt:median.heightAt}):null
 const pavement=detailed?(x,z,dt)=>{originalStreet(x,z,dt);fixtures(x,z,dt)}:null
 frontage?.(spawn.x,spawn.z,0);pavement?.(spawn.x,spawn.z,0)
 const city=buildCity(world,data.buildings.filter(b=>!omitted.has(b)&&(b.regional||keepSouthBuilding(b))),data.roads.filter(r=>!r.tunnel),{x:spawn.x,z:spawn.z,radius:175,net,retail,storePilot:data.storePilot,pilotLighting,clearance,survey:detailed,
  nathanFacade:detailed?(raw,edge)=>nathan.facadeTop(raw,edge)??expanded.facadeTop(raw,edge):null,
  nathanSurveyCutoff:raw=>nathan?.surveyCutoff(raw)??expanded?.surveyCutoff(raw)})
 const streamed=detailed?surveyStream({nathanOnly:lite||fullSurvey,world,city,net,clearance,buildings:data.buildings,compact:mobile,
  live:!roadMode&&query.get('stream')!=='0',
  changed(a){
   renderer.shadowMap.needsUpdate=true
   // A distant facade swap cannot affect the 35 m contact neighbourhood.
   if(Math.hypot(Math.max(a.l-player.x,0,player.x-a.r),Math.max(a.f-player.z,0,player.z-a.g))<50)refreshContact=true
  }
 }):null
 streamed?.update(spawn.x,spawn.z,false,spawn.ang)
 const models=new Map()
 function getModel(spec){
  if(!models.has(spec))models.set(spec,makePlayerVehicle(spec.id))
  return models.get(spec)
 }
 const initial=fleet.find(v=>v.id===query.get('vehicle'))||fleet[0]
 equip(player,initial)
 let hero=getModel(initial),dirty=false
 scene.add(hero)
 function strike(speed,point,type){
  if(speed>3)auto.cancel('Impact · Take control')
  if(type!=='vehicle'&&type!=='solid')crash(speed+2)
  if(dent(hero,player.spec,point,speed)){
   dirty=true
   player.damage=hero.userData.damage
   renderer.shadowMap.needsUpdate=true
  }
 }
 player.onImpact=strike
 await step('Starting traffic…')
 const contact=contactWorld(scene,hero,median,{onStrike:strike,exterior:world})
 auto=autopilot(net,player,tell,q=>contact.blocked({spec:player.spec,e:q.e},q.x,q.z,q.ang,!!q.e.r.tunnel))
 const trafficSim=traffic(scene,net,player,median,contact,data.busStops),walk=pedestrians(world,data,net)
 const slider=$('traffic')
 let savedTraffic
 try{savedTraffic=localStorage.getItem('hk-traffic')}catch{}
 const initialTraffic=query.get('traffic')??savedTraffic
 if(initialTraffic!=null&&Number.isFinite(+initialTraffic))slider.value=initialTraffic
 const labelTraffic=()=>{
  $('trafficPct').textContent=slider.value+'%'
  slider.setAttribute('aria-valuetext',slider.value==='0'?'No traffic':slider.value+'%')
 }
 labelTraffic()
 trafficSim.setDensity(slider.valueAsNumber/100)
 slider.oninput=()=>{
  labelTraffic()
  try{localStorage.setItem('hk-traffic',slider.value)}catch{}
 }
 // Commit on release or resume, avoiding repeated model builds during a drag.
 function applyTraffic(){
  if(trafficSim.density===slider.valueAsNumber/100)return
  trafficSim.setDensity(slider.valueAsNumber/100)
  renderer.shadowMap.needsUpdate=true
 }
 slider.onchange=applyTraffic
 function chooseVehicle(spec){
  if(spec===player.spec){change('');return true}
  const model=getModel(spec),test={...player}
  equip(test,spec,model.userData.damage||0)
  const under=!!near.e.r.tunnel
  contact.setPlayer(model)
  contact.refresh(player.x,player.z,under,true,near.e)
  // A double-decker may not fit where a car was parked.
  const free=()=>!contact.blocked(test,test.x,test.z,test.ang,under)
  if(!free()){
   Object.assign(test,net.pose(near.e,near.t,net.lane(near.e,Math.floor((near.e.r.lanes-1)/2),near.t)))
   if(!free()){contact.setPlayer(hero);return false}
  }
  auto.cancel()
  scene.remove(hero);hero=model;scene.add(hero)
  Object.assign(player,test)
  scenic=null;view=0;hero.visible=true
  dirty=false;travel=0;drive=driveState();yaw=player.ang;orbit=look=0;jolt=0;photoAngle=null
  trafficSim.init(near)
  refreshContact=true;renderer.shadowMap.needsUpdate=true
  change('');ui.update(near,sim);tell(spec.name+' · '+spec.zh)
  return true
 }
 function restore(spec){
  const model=getModel(spec);repair(model)
  if(hero===model){player.damage=0;contact.setPlayer(hero);dirty=false;renderer.shadowMap.needsUpdate=true;ui.update(near,sim)}
 }
 const showroom=garage(renderer,getModel,player,chooseVehicle,restore)
 function change(mode){
  if(sceneMode==='pauseScreen')applyTraffic()
  sceneMode=mode;clearInput()
  $('garage').hidden=mode!=='garage'
  if(mode==='garage')showroom.open()
  $('atlas').hidden=mode!=='atlas';$('pauseScreen').hidden=mode!=='pauseScreen';$('hud').hidden=!!mode
  syncAudio()
  previous=performance.now()
 }
 function warp(n){
  if(!n)return
  auto.cancel()
  let p=net.pose(n.e,n.t,net.lane(n.e,Math.floor((n.e.r.lanes-1)/2),n.t))
  Object.assign(player,p,{flight:null,viewGrade:null,v:0,side:0,spin:0,vx:0,vz:0,steer:0,slip:0,bodyRoll:0,bodyPitch:0,lift:0,roll:0,pitch:0,patches:[0,0,0,0],wet:0});yaw=p.ang;orbit=look=0;near=n;player.e=n.e;player.reverseWait=0

  scenic=n.view||null
  lighting(scenic?.time||(n.profile?([16,22,25].includes(n.profile.index)?'night':'day'):player.night?'night':player.sunset?'sunset':'day'))
  if(scenic)rain(!!scenic.rain)
  photoPitch=(n.profile?.pitch||2)*Math.PI/180
  refreshContact=true;photoAngle=n.profile?wrap((n.profile.viewHeading??n.profile.heading)*Math.PI/180-p.ang):null
  areas?.update(p.x,p.z,p.ang,0)
  drive=driveState();player.gear=1;jolt=0;trafficSim.init(n);ground(p.x,p.z);viaducts(p.x,p.z);regionalSpans(p.x,p.z);canopy(p.x,p.z);lrt(p.x,p.z);green(p.x,p.z);city.update(p.x,p.z,5);paint?.(p.x,p.z,2);streamed?.update(p.x,p.z,false,p.ang);renderer.shadowMap.needsUpdate=true
  ui?.showPhoto(n)
  ui?.update(n,0)
 }
 function crash(speed){
  if(speed<2||sim-lastCrash<.16)return
  lastCrash=sim;jolt=Math.max(jolt,Math.min(.19,speed*.008))
  if(sound)stage?.impact(speed)
 }
 function cam(){scenic=null;photoAngle=null;view=(view+1)%3;look=orbit=0;yaw=player.ang;tell(['Chase camera',player.spec.len>6?'Cab camera':'Bonnet camera','High chase camera'][view])}
 function reset(){warp(atLevel(net,player,near.e,net.driveable(player.x,player.z,near.e))||near);change('');tell('Back on the road')}
 function toggleAutopilot(){
  if(sceneMode||player.spec.id!=='ev')return
  if(auto.active){auto.cancel('Manual control');return}
  if(!ui.goal){ui.open();return}
  if(!ui.route){tell('Waiting for GPS route');return}
  if(auto.engage(near,ui.goal,ui.route)){
   scenic=photoAngle=null
   $('reference').hidden=true
   $('hint').style.opacity='0'
   if(!muted)startAudio()
   tell('Autopilot on · Steer or use a pedal to take over')
  }
 }
 ui=createUI(data,net,player,warp,change,cameraStops,auto)
 $('autopilot').onclick=toggleAutopilot
 warp(spawn);soundIcon(false)
 if(query.has('time'))lighting(query.get('time'))
 rain(query.has('weather')?query.get('weather')==='rain':!!player.rain)
 const tunnelGoal=tunnelStarts(net).find(s=>s.key===query.get('to')?.toLowerCase())
 if(trip)ui.navigate(trip.end)
 else if(tunnelGoal)ui.navigate(tunnelGoal)
 else if(placeFor('to'))ui.navigate(locate(net,placeFor('to')))
 else if(findSight(net,query.get('to')))ui.navigate(findSight(net,query.get('to')))
 $('audio').onclick=()=>audio();$('cam').onclick=cam;$('pause').onclick=()=>change('pauseScreen')
 $('vehicles').onclick=$('openGarage').onclick=$('condition').onclick=()=>change('garage')
 $('resume').onclick=()=>change('');$('reset').onclick=reset
 $('time').onclick=()=>lighting(player.night?'day':player.sunset?'night':'sunset')
 $('weather').onclick=()=>rain(!player.rain)
 $('quality').onclick=()=>{quality=!quality;autoScale=1;slow=-500;resize()}
 document.querySelectorAll('.close').forEach(b=>b.onclick=()=>change(''))
 const remap={ArrowUp:'KeyW',ArrowDown:'KeyS',ArrowLeft:'KeyA',ArrowRight:'KeyD'}
 addEventListener('keydown',e=>{
  if(roadMode)return
  if(e.code==='Escape'||e.code==='KeyP'&&e.target!==$('search')){if(!e.repeat)change(sceneMode?'':'pauseScreen');return}
  if(e.target===$('search')&&!$('atlas').hidden)return
  if(e.code==='KeyV'){if(!e.repeat)change(sceneMode==='garage'?'':'garage');return}
  if(e.code==='KeyM'){if(!e.repeat)sceneMode==='atlas'?change(''):ui.open();return}
  if(sceneMode)return
  let k=remap[e.code]||e.code
  if(['KeyW','KeyA','KeyS','KeyD','Space'].includes(k)){e.preventDefault();auto.cancel('Manual control');if(!e.repeat&&!muted&&(!sound||ctx?.state!=='running'))startAudio();keys.add(k)}
  if(!e.repeat)({KeyG:toggleAutopilot,KeyC:cam,KeyR:reset,KeyF:()=>audio(),KeyH:()=>{startAudio();if(sound)stage?.honk(true)}})[k]?.()
 })
 addEventListener('keyup',e=>{keys.delete(remap[e.code]||e.code);if(e.code==='KeyH')stage?.honk(false)})
 addEventListener('blur',()=>{stage?.honk(false);clearInput();if(!sceneMode&&Math.abs(player.v)>1)change('pauseScreen')})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!sceneMode)change('pauseScreen')})
 $('view').onpointerdown=e=>{scenic=null;photoAngle=null;pointer=[e.clientX,e.clientY,orbit,look];$('view').setPointerCapture(e.pointerId)}
 $('view').onpointermove=e=>{if(pointer){orbit=pointer[2]-(e.clientX-pointer[0])*.006;look=clamp(pointer[3]+(e.clientY-pointer[1])*.006,-.25,.61)}}
 $('view').onpointerup=$('view').onpointercancel=()=>pointer=null
 const down=k=>+(keys.has(k)||touch.pressed(k))
 function physics(dt){
  const p=player,hand=down('Space')
  const keysSteer=down('KeyD')-down('KeyA')
  let steer=keysSteer||touch.steer,s=down('KeyS')
  let w=down('KeyW')*cornerThrottle(p.v,keysSteer?0:touch.travel)
  if(auto.active){
   if(steer||s||w||hand)auto.cancel('Manual control')
   else{
    const cmd=auto.command(dt,sim,trafficSim.cars)
    if(cmd){
     steer=cmd.steer;w=cmd.w;s=cmd.s
     if(cmd.arrived)ui.arrive()
    }
   }
  }
  if(w||s){scenic=null;photoAngle=null}
  if(!wasMoving&&(w||s)){wasMoving=true;$('hint').style.opacity='0'}
  const prev=advance(p,dt,steer,w,s,hand,!keysSteer&&!!touch.steer)
  trafficSim.update(dt,sim,near.e)
  crash(trafficSim.collide(near.e))
  const next=playerLevel(net,p,near,prev)
  const {x,z,ang}=p
  p.e=next.e
  // Crossing a portal can happen between rendered frames. Switch the
  // collision layer before accepting the first step on the new surface.
  const layer=e=>e.r.bore||!!e.r.tunnel
  if(layer(p.e)!==layer(near.e)){
   tunnel(p,next,world,trafficSim)
   contact.refresh(p.x,p.z,!!p.e.r.tunnel,true,p.e)
  }
  crash(contact.move(p,prev,!!p.e.r.tunnel,dt))
  if(transmission(drive,p,w,s,hand,dt)&&sound)stage?.shift()
  const moved=Math.hypot(p.x-prev.x,p.z-prev.z)
  travel+=Math.sign(p.v)*moved;p.trip+=moved
  if(dirty){contact.setPlayer(hero);dirty=false}
  // Retain only actual travel when another body repeatedly pins us.
  if(moved<.0001&&Math.abs(p.v)>.025){p.v=p.side=p.spin=0}
  const actual=p.x===x&&p.z===z&&p.ang===ang?next:playerLevel(net,p,near,prev)
  if(layer(actual.e)!==layer(p.e)){
   p.e=actual.e
   tunnel(p,actual,world,trafficSim)
   contact.refresh(p.x,p.z,!!actual.e.r.tunnel,true,actual.e)
  }
  near=actual;p.e=near.e
  const landing=verticalStep(p,dt,roadPose(p,!!p.e.r.tunnel))
  if(p.wet===4&&!p.flight.air){
   warp(near);tell('In the water · Back on the road');return
  }
  if(landing>1.6){lastCrash=sim;jolt=Math.max(jolt,Math.min(.13,landing*.015))}
 }
 const target=new T.Vector3,eye=new T.Vector3,direction=new T.Vector3
 const meter=query.get('perf')==='1'?frameMeter():null
 const stream=sceneryQueue([
  (x,z,t,ms)=>streets(x,z,t,ms),
  (x,z,t,ms)=>ground(x,z,1,ms),
  (x,z,t,ms)=>city.update(x,z,1,ms),
  (x,z,t,ms)=>viaducts(x,z,ms),
  (x,z,t,ms)=>regionalSpans(x,z,ms),
  (x,z,t,ms)=>paint?.(x,z,1,ms)
 ])
 function render(dt,frameStart=performance.now()){
  let p=player,speed=Math.abs(p.v)
  if(areas){
   areas.update(p.x,p.z,p.ang,p.v)
   nearbyPhotos(p.x,p.z,speed)
  }
  stepDebris(dt)
  const spec=p.spec,large=spec.len>6
  yaw+=wrap(p.ang-yaw)*(1-Math.exp(-dt*8.7))
  if($('reference').hidden)photoAngle=null
  if(photoAngle!==null)orbit=photoAngle
  else if(!pointer){orbit*=Math.exp(-dt*6);look*=Math.exp(-dt*6)}
  const under=tunnel(p,near,world,trafficSim,dt?1.1:Infinity)
  const covered=under&&!world.userData.inCut
  frontage?.(p.x,p.z,dt);pavement?.(p.x,p.z,dt)
  for(const update of streetscapes)update(p.x,p.z)
  const floor=contactFloor(p.e,p.x,p.z,p.flight)
  p.altitude=seat(hero,p,under)
  p.grade=incline(p,floor,6)
  hero.rotation.x+=p.bodyPitch
  hero.rotation.z+=p.bodyRoll
  vehicleLights(under||p.night,p.rain||p.sunset)
  for(const car of trafficSim.cars)if(car.model.visible)seat(car.model,car,car.e.r.tunnel)
  hero.userData.wheels.forEach((w,i)=>{w.rotation.order='YXZ';w.rotation.x=-travel/spec.radius
   const residual=p.patches[i<4?i:2+i%2]-p.lift+(p.pitch+p.bodyPitch)*w.position.z-(p.roll+p.bodyRoll)*w.position.x
   w.position.y=spec.radius+(p.flight?.air?-Math.min(.09,p.flight.y-p.flight.ground):clamp(residual+(p.flight?.compression||0),-.12,.125))
   if(i<2)w.rotation.y=-frontWheelAngle(p,w.position.x)})
  hero.userData.brake.emissiveIntensity=auto.braking||down('KeyS')||down('Space')?2.7:.66
  // Low ceilings constrain the boom, never the selected camera mode.
  const cab=view===1
  let a=(cab?p.ang:yaw)+orbit
  const portrait=camera.aspect<1
  const fov=scenic?.fov||((portrait?73:59)+speed*.24)
  if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
  if(cab||photoAngle!==null){
   const front=large?spec.len/2-.12:1.09
   camera.position.set(p.x+Math.sin(p.ang)*front,photoAngle!==null?1.85:spec.eye,p.z-Math.cos(p.ang)*front)
   target.set(camera.position.x+Math.sin(a)*12,photoAngle!==null?1.85+12*Math.tan(photoPitch):spec.eye-.33+look*9,camera.position.z-Math.cos(a)*12)
  }else{
   let back=(view===2?10.6:7.75)+(portrait?1.3:0)+speed*.025,h=(view===2?5.45:3.16)+look*5
   back+=Math.max(0,spec.len-4.7)*1.17
   h+=Math.max(0,spec.height-1.66)*1.38
   camera.position.set(p.x-Math.sin(a)*back,Math.max(1.85,h),p.z+Math.cos(a)*back)
   target.set(p.x+Math.sin(a)*5.5,1.12+look*2+(spec.height-1.5)*.55,p.z-Math.cos(a)*5.5)
  }
  // Follow the grade along the view axis, including when looking sideways.
  // Sample across a longer baseline than the axles to smooth out grid edges.
  const sx=Math.sin(a),sz=-Math.cos(a),span=cab?5:8
  const roadGrade=(floor(p.x+sx*span,p.z+sz*span)-floor(p.x-sx*span,p.z-sz*span))/(2*span)
  const desired=p.flight?.air?Math.tan(p.flight.pitch)*Math.cos(a-p.ang):roadGrade
  p.viewGrade=p.viewGrade==null||scenic||photoAngle!==null?desired:p.viewGrade+(desired-p.viewGrade)*(1-Math.exp(-dt*10))
  const delta=pt=>p.viewGrade*((pt.x-p.x)*sx+(pt.z-p.z)*sz)
  const local=under?floor(camera.position.x,camera.position.z)+.045:height(camera.position.x,camera.position.z)
  camera.position.y+=p.altitude+delta(camera.position)
  camera.position.y=Math.max(local+.9,camera.position.y)
  if(under)camera.position.y=Math.min(local+4.12,camera.position.y)
  target.y+=p.altitude+delta(target)
  camera.position.y+=p.lift*(cab?1:.55);target.y+=p.lift*.5
  if(jolt>.0001){
   camera.position.y+=jolt*Math.sin((sim-lastCrash)*82)
   camera.position.x+=jolt*.6*Math.cos((sim-lastCrash)*69)
   jolt*=Math.exp(-dt*10)
  }
  surveyModels?.update(p.x,p.z)
  walk(p.x,p.z,sim)
  const rail=tram(p.x,p.z,sim,trafficSim.density)
  streetLife(p.x,p.z,sim);detailedRoads(p.x,p.z);canopy(p.x,p.z);lrt(p.x,p.z)
  sky(camera,p,renderer,p.night,covered);green(p.x,p.z)
  meter?.mark()
  ui.stepNavigation?.(near,sim)
  stream(p.x,p.z,sim,dt,frameStart)
  streamed?.update(p.x,p.z,false,p.ang)
  meter?.mark()
  if(!scenic||!roadMode){
   contact.refresh(p.x,p.z,under,refreshContact,p.e,1.25);refreshContact=false
  }
  meter?.mark()
  if(!scenic&&!cab&&photoAngle===null){
   eye.set(p.x,p.altitude+Math.max(1.19,spec.height*.71)+p.lift,p.z)
   direction.subVectors(camera.position,eye)
   const length=direction.length()
   direction.normalize()
   let back=contact.cameraDistance(eye,direction,length)
   if(large&&back<spec.len*.5+4){
    // A bridge or awning can clip the high arm into the upper saloon.
    // Try a lower, level chase arm behind the vehicle before shortening it.
    const h=direction.y
    direction.set(-sx,0,-sz)
    const low=contact.cameraDistance(eye,direction,length)
    if(low>back)back=low
    else direction.set(-sx*Math.sqrt(1-h*h),h,-sz*Math.sqrt(1-h*h))
   }
   camera.position.copy(eye).addScaledVector(direction,large?Math.max(spec.len*.5+1.3,back):back)
   hero.visible=large||back>spec.len/2+.29
  }else hero.visible=photoAngle===null&&!large
  if(scenic?.eye){
   hero.visible=false
   camera.position.fromArray(scenic.eye)
   target.fromArray(scenic.aim)
  }else if(scenic){
   hero.visible=false
   const theta=scenic.heading==null?Math.atan2(scenic.tx-p.x,p.z-scenic.tz):scenic.heading*Math.PI/180
   camera.position.set(p.x,p.altitude+2.06,p.z)
   target.set(p.x+Math.sin(theta)*15,camera.position.y+Math.tan(scenic.pitch*Math.PI/180)*15,p.z-Math.cos(theta)*15)
  }
  camera.lookAt(target)
  weather(camera,p,renderer,covered,dt,sim)
  if(sound)stage?.update(p,drive,trafficSim.cars,rail,a,under,view,p.v>0?down('KeyS'):down('KeyW'),down('Space'),dt,signals,sim)
  for(let group of [city])for(let m of group.children){
   let g=m.geometry;if(!g)continue
   if(!g.boundingSphere)g.computeBoundingSphere()
   const center=g.boundingSphere.center
   m.visible=Math.hypot(center.x+m.position.x-p.x,center.z+m.position.z-p.z)<g.boundingSphere.radius+(group===city?((quality?465:340)+Math.min(500,Math.max(0,(p.altitude-20)*3))):(quality?198:140))
  }
  if(sim-lastHUD>1/30||sim===0){ui.update(near,sim);lastHUD=sim}
  meter?.mark()
  world.userData.driver=hero
  photograph(quality&&!safe,player,covered)
 }
 function frame(){
  // A queued RAF timestamp can predate the end of boot or a menu change.
  const now=performance.now(),interval=(now-previous)*.001
  let dt=clamp(interval,0,.22);previous=now
  if(lost||document.hidden){requestAnimationFrame(frame);return}
  if(sceneMode==='garage')showroom.draw()
  if(!sceneMode){
   if(dt>.031&&dt<.15&&slow>=0&&autoScale>.68){
    if(++slow>19){autoScale=Math.max(.67,autoScale*.87);slow=-90;resize()}
   }else if(slow>0)slow--
   else if(slow<0)slow++
   const start=now
   meter?.begin(start)
   if(auto.active)auto.plan()
   sim+=dt;let n=Math.ceil(dt*75)
   for(let j=0;j<n;j++)physics(dt/n)
   meter?.mark()
   render(dt,start)
   meter?.end(interval,player)
  }
  requestAnimationFrame(frame)
 }
 await photosReady(areas?spawn:null)
 if(roadMode){
  removeEventListener('resize',resize)
  renderer.setPixelRatio(1);renderer.setSize(480,270,false)
  camera.aspect=16/9;camera.updateProjectionMatrix()
  $('cover').hidden=true
  const capture=(p,canvas)=>{
   if(renderer.domElement.width!==canvas.width||renderer.domElement.height!==canvas.height){
    renderer.setSize(canvas.width,canvas.height,false)
    camera.aspect=canvas.width/canvas.height;camera.updateProjectionMatrix()
   }
   warp(p);render(0);return renderer.domElement
  }
  {
   // Use the same active world and renderer as driving. Complete streamed
   // tiles first so the result is independent of scroll speed and order.
   await paint?.settled().catch(()=>{})
   return (await gallery).connect(cameraStops,(stop,view,size)=>{
    const pos=net.pose(stop.e,stop.t,net.lane(stop.e,Math.floor((stop.e.r.lanes-1)/2),stop.t))
    const [x,y,z]=surveyEye(stop,pos,view,height,floorFor(stop.e))
    const angle=view.heading*Math.PI/180
    view.eye=[x,y,z]
    view.aim=[x+15*Math.sin(angle),y+15*Math.tan(view.pitch*Math.PI/180),z-15*Math.cos(angle)]
    city.update(pos.x,pos.z,Infinity)
    paint?.(pos.x,pos.z,Infinity)
    streets(pos.x,pos.z,0,Infinity)
    return capture({...stop,view},size)
   })
  }
 }
 await step('Starting engine…');ready=true;if(!lost){render(0);$('cover').hidden=true;endBoot();if(retry)tell('Reduced graphics after an interrupted start')}previous=performance.now();requestAnimationFrame(frame)
 if(query.has('tunnels')){ui.open();$('tunnelTab').click()}
 else if(query.has('photos'))ui.open(true)
 else if(query.has('garage'))change('garage')
}
main().catch(e=>{console.error(e);if(roadMode)Promise.resolve(gallery).then(g=>g.failed(),()=>{});$('load').textContent=e.message.includes('WebGL')?'This game requires WebGL 2. Enable hardware acceleration to drive.':e.message})
