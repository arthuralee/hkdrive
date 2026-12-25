import {keepSouthBuilding} from './match-south.js'
import {omitKowloon,keepKowloonTree} from './match-kowloon.js'
import {deckStarts} from './deck-starts.js'
import {islandFootbridges} from './match-island.js'
import {streetDetails} from './street-details.js'
import {floorFor,atLevel} from './decks.js'
import {roadside} from './roadside.js'
import {contactWorld} from './contact.js'
import {photoStops} from './photo-roads.js'
import {height,setTerrain} from './elevation.js'
import {seat,incline,gravity} from './grade.js'
import {boreHeight} from './bore.js'
import {driveState,transmission,preload,soundStage} from './sound.js'
import {medianSurface} from './medians.js'
import {places,locate} from './places.js'
import {trams} from './trams.js'
import {junctions} from './junctions.js'
import {landmarks} from './landmarks.js'
import {crossing} from './tunnel.js'
import {pedestrians} from './people.js'
import * as T from 'three'
import {gunzipSync,strFromU8} from 'fflate'
import {buildCity} from './buildings.js'
import {streetTiles} from './streets.js'
import {makeVehicle} from './vehicles.js'
import {traffic} from './traffic.js'
import {surface,foliage,environment,streetTrees} from './world.js'
import {network,clamp,lerp,wrap} from './net.js'
import {$,createUI,soundIcon,tell} from './ui.js'
const step=async s=>{$('load').textContent=s;await new Promise(r=>setTimeout(r,20))}
async function main(){
 const mobile=matchMedia('(pointer:coarse)').matches
 let renderer=new T.WebGLRenderer({canvas:$('view'),antialias:!mobile,powerPreference:'high-performance',alpha:false})
 let scene=new T.Scene,camera=new T.PerspectiveCamera(60,1,.16,6300),quality=!mobile,slow=0,autoScale=1
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
 const player={x:0,z:0,ang:0,v:0,steer:0,trip:0,slip:0},keys=new Set
 let sceneMode='',view=0,yaw=0,orbit=0,look=0,previous=0,sim=0,near,ui,travel=0,pointer=null,reverseWait=0,wasMoving=false,lastHUD=-10
 let jolt=0,lastCrash=-1,refreshContact=true,photoAngle=null,photoPitch=0
 const assets=preload()
 let ctx=null,stage=null,sound=false,muted=false,level=.8,drive=driveState()
 try{
  muted=localStorage.getItem('hk-muted')==='1'
  const saved=localStorage.getItem('hk-level')
  if(saved!==null&&Number.isFinite(+saved))level=clamp(+saved,.01,1)
 }catch{}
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
    stage=soundStage(ctx,assets)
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
  renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((quality?2100000:930000)/w/h),quality?1.65:1.2)*autoScale);renderer.setSize(w,h,false)
  camera.aspect=w/h;camera.updateProjectionMatrix()
  $('quality').textContent=quality?'Graphics · High':'Graphics · Eco'
  renderer.shadowMap.needsUpdate=true
 }
 addEventListener('resize',resize);resize()
 const [res,dem]=await Promise.all(['kowloon.bin','terrain.bin'].map(url=>fetch(url)))
 if(!res.ok||!dem.ok)throw Error('Map download failed. Reload to try again.')
 const data=JSON.parse(strFromU8(gunzipSync(new Uint8Array(await res.arrayBuffer()))))
 const samples=gunzipSync(new Uint8Array(await dem.arrayBuffer()))
 setTerrain(new Int16Array(samples.buffer,samples.byteOffset,samples.length/2))
 const net=network(data)
 const median=medianSurface(net,data)
 const signals=[]
 for(const n of net.nodes.values()){
  const edge=n.out.find(e=>!e.r.tunnel&&!e.r.deck)
  if(!n.signal||!edge)continue
  const offset=edge.r.w/2+.54
  signals.push({x:n.x+edge.dz*offset,z:n.z-edge.dx*offset,north:Math.abs(edge.dz)>=Math.abs(edge.dx)})
 }
 const query=new URLSearchParams(location.search)
 const placeFor=field=>places.find(p=>p[0].toLowerCase()===query.get(field)?.toLowerCase()||p[1]===query.get(field))
 const stops=photoStops(net)
 const selectedPhoto=stops.find(s=>s.profile.road.toLowerCase()===query.get('road')?.toLowerCase())
 const spawn=selectedPhoto||deckStarts(net).find(s=>s.key.toLowerCase()===query.get('drive')?.toLowerCase())||locate(net,placeFor('start')||places[0])
 const world=new T.Group();scene.add(world)
 const tunnel=crossing(scene,data)
 await step('Mapping Hong Kong…')
 const sky=environment(scene,world,data),ground=surface(world,data),green=foliage(world,streetTrees(data,net).filter(keepKowloonTree).concat(ground.woods))
 ground(spawn.x,spawn.z);green(spawn.x,spawn.z)
 await step('Painting lanes and crossings…')
 const streets=streetTiles(world,data)
 streets(spawn.x,spawn.z,0)
 await step('Laying tramlines…')
 const detailedRoads=roadside(world,data,stops)
 const viaducts=streetDetails(world,data,stops,net)
 const tram=trams(world,data,net)
 const streetLife=junctions(world,{...data,bridges:islandFootbridges(data.bridges)})
 await step('Building the skyline…')
 const omitted=landmarks(world,data)
 for(const b of omitKowloon(data,stops))omitted.add(b)
 const city=buildCity(world,data.buildings.filter(b=>!omitted.has(b)&&keepSouthBuilding(b)),data.roads.filter(r=>!r.tunnel),{x:spawn.x,z:spawn.z,radius:175})
 const hero=makeVehicle('player',0xe02c19);scene.add(hero)
 await step('Starting traffic…')
 const contact=contactWorld(scene,hero,median)
 const trafficSim=traffic(scene,net,player,median,contact),walk=pedestrians(world,data)
 function change(mode){
  sceneMode=mode;keys.clear();pointer=null;document.querySelectorAll('.down').forEach(n=>n.classList.remove('down'))
  $('atlas').hidden=mode!=='atlas';$('pauseScreen').hidden=mode!=='pauseScreen';$('hud').hidden=!!mode
  syncAudio()
  previous=performance.now()
 }
 function warp(n){
  if(!n)return
  let p=net.pose(n.e,n.t,net.lane(n.e,Math.floor((n.e.r.lanes-1)/2)))
  Object.assign(player,p,{v:0,side:0,spin:0,mass:1690,len:4.63,width:1.94,steer:0,slip:0,lift:0,roll:0,pitch:0,patches:[0,0,0,0],wet:0});yaw=p.ang;orbit=look=0;near=n;player.e=n.e;reverseWait=0

  player.night=[16,22,25].includes(n.profile?.index)
  $('time').textContent=player.night?'Night':'Daylight'
  photoPitch=(n.profile?.pitch||2)*Math.PI/180
  refreshContact=true;photoAngle=n.profile?wrap((n.profile.viewHeading??n.profile.heading)*Math.PI/180-p.ang):null
  drive=driveState();player.gear=1;jolt=0;trafficSim.init(n);ground(p.x,p.z);green(p.x,p.z);city.update(p.x,p.z,5);renderer.shadowMap.needsUpdate=true
  ui?.showPhoto(n)
  ui?.update(n,0)
 }
 function crash(speed){
  if(speed<2||sim-lastCrash<.16)return
  lastCrash=sim;jolt=Math.max(jolt,Math.min(.19,speed*.008))
  if(sound)stage?.impact(speed)
 }
 function cam(){photoAngle=null;view=(view+1)%3;look=orbit=0;yaw=player.ang;tell(['Chase camera','Bonnet camera','High chase camera'][view])}
 function reset(){warp(atLevel(net,player,near.e,net.driveable(player.x,player.z,near.e))||near);change('');tell('Back on the road')}
 ui=createUI(data,net,player,warp,change,stops)
 warp(spawn);soundIcon(false)
 if(placeFor('to'))ui.navigate(locate(net,placeFor('to')))
 $('audio').onclick=()=>audio();$('cam').onclick=cam;$('pause').onclick=()=>change('pauseScreen')
 $('resume').onclick=()=>change('');$('reset').onclick=reset
 $('time').onclick=()=>{player.night=!player.night;$('time').textContent=player.night?'Night':'Daylight'}
 $('quality').onclick=()=>{quality=!quality;autoScale=1;slow=-500;resize()}
 document.querySelectorAll('.close').forEach(b=>b.onclick=()=>change(''))
 const remap={ArrowUp:'KeyW',ArrowDown:'KeyS',ArrowLeft:'KeyA',ArrowRight:'KeyD'}
 addEventListener('keydown',e=>{
  if(e.code==='Escape'||e.code==='KeyP'&&e.target!==$('search')){if(!e.repeat)change(sceneMode?'':'pauseScreen');return}
  if(e.target===$('search')&&!$('atlas').hidden)return
  if(e.code==='KeyM'){if(!e.repeat)sceneMode==='atlas'?change(''):ui.open();return}
  if(sceneMode)return
  let k=remap[e.code]||e.code
  if(['KeyW','KeyA','KeyS','KeyD','Space'].includes(k)){e.preventDefault();if(!e.repeat&&!muted&&(!sound||ctx?.state!=='running'))startAudio();keys.add(k)}
  if(!e.repeat)({KeyC:cam,KeyR:reset,KeyF:()=>audio(),KeyH:()=>{startAudio();if(sound)stage?.honk(true)}})[k]?.()
 })
 addEventListener('keyup',e=>{keys.delete(remap[e.code]||e.code);if(e.code==='KeyH')stage?.honk(false)})
 addEventListener('blur',()=>{stage?.honk(false);keys.clear();if(!sceneMode&&Math.abs(player.v)>1)change('pauseScreen')})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!sceneMode)change('pauseScreen')})
 for(let b of document.querySelectorAll('[data-key]')){
  b.onpointerdown=e=>{e.preventDefault();if(!sound||ctx?.state!=='running')startAudio();b.setPointerCapture(e.pointerId);b.classList.add('down');keys.add(b.dataset.key)}
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>{
   b.classList.remove('down');keys.delete(b.dataset.key)
   if(e.type==='pointerup'&&!muted&&ctx?.state!=='running')startAudio()
  }
 }
 $('view').onpointerdown=e=>{photoAngle=null;pointer=[e.clientX,e.clientY,orbit,look];$('view').setPointerCapture(e.pointerId)}
 $('view').onpointermove=e=>{if(pointer){orbit=pointer[2]-(e.clientX-pointer[0])*.006;look=clamp(pointer[3]+(e.clientY-pointer[1])*.006,-.25,.61)}}
 $('view').onpointerup=$('view').onpointercancel=()=>pointer=null
 const down=k=>+keys.has(k)
 function physics(dt){
  const p=player,w=down('KeyW'),s=down('KeyS'),hand=down('Space')
  const steer=down('KeyD')-down('KeyA'),speed=Math.abs(p.v)
  if(w||s)photoAngle=null
  if(!wasMoving&&(w||s)){wasMoving=true;$('hint').style.opacity='0'}
  if(hand)p.v=Math.sign(p.v)*Math.max(0,speed-14.2*dt)
  else if(w&&p.v<0||s&&p.v>0){p.v=Math.sign(p.v)*Math.max(0,speed-12.4*dt);reverseWait=.27}
  else if(w){p.v+=dt*(7.7-speed*.129);reverseWait=0}
  else if(s){if(reverseWait<=0)p.v=Math.max(-10,p.v-dt*5);else reverseWait-=dt}
  else{reverseWait=0;p.v=Math.sign(p.v)*Math.max(0,speed-dt*(.63+.032*speed))}
  const grade=incline(p,floorFor(near.e))
  p.v=gravity(p.v,grade,dt)
  p.v-=p.v*speed*.0024*dt
  const damp=1-Math.exp(-dt*(steer?6.7:10.5))
  p.steer=lerp(p.steer,steer,damp)
  let delta=p.steer*(.635/(1+speed*.046)),omega=clamp(p.v*Math.tan(delta)/2.77,-1.33,1.33)
  p.slip=lerp(p.slip,hand?clamp(-omega*.45,-.64,.64):0,1-Math.exp(-dt*(hand?5:3.9)))
  p.side*=Math.exp(-dt*3.6);p.spin*=Math.exp(-dt*3.8)
  const prev={x:p.x,z:p.z,ang:p.ang}
  p.ang+=dt*(omega*(hand?1.45:1)+p.spin)
  p.x+=dt*(Math.sin(p.ang+p.slip)*p.v+Math.cos(p.ang+p.slip)*p.side)
  p.z+=dt*(-Math.cos(p.ang+p.slip)*p.v+Math.sin(p.ang+p.slip)*p.side)
  trafficSim.update(dt,sim,near.e)
  crash(trafficSim.collide(near.e))
  const segments=net.driveable(p.x,p.z,near.e)
  const next=atLevel(net,p,near.e,segments)
  p.e=next?.e||near.e
  crash(contact.move(p,prev,!!next?.e.r.tunnel,dt))
  if(p.wet===4){
   warp(near);tell('In the water · Back on the road');return
  }
  if(transmission(drive,p,w,s,hand,dt)&&sound)stage?.shift()
  travel+=p.v*dt;p.trip+=Math.abs(p.v)*dt
  near=atLevel(net,p,near.e,segments)||near;p.e=near.e
 }
 const target=new T.Vector3,eye=new T.Vector3,direction=new T.Vector3
 function render(dt){
  let p=player,speed=Math.abs(p.v)
  yaw+=wrap(p.ang-yaw)*(1-Math.exp(-dt*8.7))
  if($('reference').hidden)photoAngle=null
  if(photoAngle!==null)orbit=photoAngle
  else if(!pointer){orbit*=Math.exp(-dt*6);look*=Math.exp(-dt*6)}
  const under=tunnel(p,near,world,trafficSim)
  const floor=floorFor(p.e)
  p.altitude=seat(hero,p,under)
  p.grade=incline(p,floor,6)
  hero.rotation.z+=p.steer*Math.min(speed/340,.04)
  for(const car of trafficSim.cars)if(car.model.visible)seat(car.model,car,car.e.r.tunnel)
  hero.userData.wheels.forEach((w,i)=>{w.rotation.order='YXZ';w.rotation.x=-travel/.351
   const residual=p.patches[i]-p.lift-p.pitch*(i<2?1.46:-1.43)-p.roll*(i%2?.863:-.863)
   w.position.y=.351+clamp(residual,-.12,.125)
   if(i<2)w.rotation.y=-p.steer*.34})
  hero.userData.brake.emissiveIntensity=down('KeyS')||down('Space')?2.7:.66
  let a=(view===1?p.ang:yaw)+orbit
  const portrait=camera.aspect<1
  const fov=(portrait?73:59)+speed*.24
  if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
  if(view===1||photoAngle!==null){
   camera.position.set(p.x+Math.sin(p.ang)*1.09,photoAngle!==null?1.85:1.36,p.z-Math.cos(p.ang)*1.09)
   target.set(camera.position.x+Math.sin(a)*12,photoAngle!==null?1.85+12*Math.tan(photoPitch):1.03+look*9,camera.position.z-Math.cos(a)*12)
  }else{
   let back=(view===2?10.6:7.75)+(portrait?1.3:0)+speed*.025,h=(view===2?5.45:3.16)+look*5
   camera.position.set(p.x-Math.sin(a)*back,Math.max(1.85,h),p.z+Math.cos(a)*back)
   target.set(p.x+Math.sin(a)*5.5,1.12+look*2,p.z-Math.cos(a)*5.5)
  }
  // Follow the grade along the view axis, including when looking sideways.
  // Sample across a longer baseline than the axles to smooth out grid edges.
  const sx=Math.sin(a),sz=-Math.cos(a),span=view===1?5:8
  const slope=(floor(p.x+sx*span,p.z+sz*span)-floor(p.x-sx*span,p.z-sz*span))/(2*span)
  const delta=pt=>slope*((pt.x-p.x)*sx+(pt.z-p.z)*sz)
  const local=under?floor(camera.position.x,camera.position.z)+.045:height(camera.position.x,camera.position.z)
  camera.position.y+=p.altitude+delta(camera.position)
  camera.position.y=Math.max(local+.9,camera.position.y)
  if(under)camera.position.y=Math.min(local+4.12,camera.position.y)
  target.y+=p.altitude+delta(target)
  camera.position.y+=p.lift*(view===1?1:.55);target.y+=p.lift*.5
  if(jolt>.0001){
   camera.position.y+=jolt*Math.sin((sim-lastCrash)*82)
   camera.position.x+=jolt*.6*Math.cos((sim-lastCrash)*69)
   jolt*=Math.exp(-dt*10)
  }
  walk(p.x,p.z,sim);streets(p.x,p.z,sim);const rail=tram(p.x,p.z,sim);streetLife(p.x,p.z,sim);detailedRoads(p.x,p.z);viaducts(p.x,p.z);sky(camera,p,renderer,p.night);ground(p.x,p.z);green(p.x,p.z);city.update(p.x,p.z,1)
  contact.refresh(p.x,p.z,under,refreshContact);refreshContact=false
  if(view!==1&&photoAngle===null){
   eye.set(p.x,p.altitude+1.19+p.lift,p.z)
   direction.subVectors(camera.position,eye)
   const length=direction.length()
   direction.normalize()
   const back=contact.cameraDistance(eye,direction,length)
   camera.position.copy(eye).addScaledVector(direction,back)
   hero.visible=back>2.65
  }else hero.visible=photoAngle===null
  camera.lookAt(target)
  if(sound)stage?.update(p,drive,trafficSim.cars,rail,a,under,view,p.v>0?down('KeyS'):down('KeyW'),down('Space'),dt,signals,sim)
  for(let group of [city])for(let m of group.children){
   let g=m.geometry;if(!g)continue
   if(!g.boundingSphere)g.computeBoundingSphere()
   const center=g.boundingSphere.center
   m.visible=Math.hypot(center.x+m.position.x-p.x,center.z+m.position.z-p.z)<g.boundingSphere.radius+(group===city?((quality?465:340)+Math.min(500,Math.max(0,(p.altitude-20)*3))):(quality?198:140))
  }
  if(sim-lastHUD>1/30||sim===0){ui.update(near,sim);lastHUD=sim}renderer.render(scene,camera)
 }
 function frame(now){
  let dt=clamp((now-previous)*.001,0,.22);previous=now
  if(!sceneMode){
   if(dt>.052&&slow>=0&&autoScale>.6){
    if(++slow>7){autoScale=Math.max(.58,autoScale*.79);slow=0;resize()}
   }else if(slow>0)slow--
   sim+=dt;let n=Math.ceil(dt*75)
   for(let j=0;j<n;j++)physics(dt/n)
   render(dt)
  }
  requestAnimationFrame(frame)
 }
 await step('Starting engine…');render(0);$('cover').hidden=true;previous=performance.now();requestAnimationFrame(frame)
 if(query.has('photos'))ui.open(true)
}
main().catch(e=>{console.error(e);$('load').textContent=e.message.includes('WebGL')?'This game requires WebGL 2. Enable hardware acceleration to drive.':e.message})
