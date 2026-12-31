import {laneCount} from './lane-drops.js'
import {cruiseSpeed,approachSpeed} from './speed.js'
import {nextLane} from './lane-transitions.js'
import {trafficKind,trafficPlan} from './traffic-density.js'
import {parkingBays} from './parking-bays.js'
import {roadY,atLevel} from './decks.js'
import {resolveImpact} from './impacts.js'
import {phase} from './signals.js'
import {makeVehicle} from './vehicles.js'
import {clamp,wrap,lerp} from './net.js'
const busRoad = e => e.r.w >= 6.8 && !e.r.tunnel && !e.r.deck &&
 /^(primary|secondary|tertiary|residential)$/.test(e.r.kind)

// OpenStreetMap amenity=taxi nodes from hk.pbf, projected as in extract.py.
// Each stand is paired with its carriageway's OSM way. Many other mapped
// stands are on junction corners, inside buildings or on unmapped forecourts.
const taxiStands = [
 // [OSM node, x, z, OSM road]
 [1185400447,241.1,-629,102640450], // Dundas Street
 [1189558750,609.42,998.81,922509614], // Observatory Road
 [1189559990,724.77,1376.38,103020532], // Mody Road
 [4522524066,2561.93,3802.87,574635754], // Tai Hang Road
 [5554398921,1548.75,3099.96,26448314], // Paterson Street
 [9781334378,4403.84,10001.45,23308965], // Stanley Village Road
 [10911272078,-76.38,1511.25,152073812], // Canton Road
 [12651860109,800.7,-362.31,353796054], // Chung Hau Street
]

function pickupStops(net) {
 const stops = new Map()
 for(const [,x,z,road] of taxiStands){
  let best = 2.75, pickup
  for(const forward of net.around(x,z)){
   if(forward.r.id!==road||forward.r.w<6.4||forward.r.tunnel||forward.r.deck||forward.r.bore)continue
   for(const e of forward.rev?[forward,forward.rev]:[forward]){
    const lateral=(x-e.a.x)*e.dz-(z-e.a.z)*e.dx
    const t=(x-e.a.x)*e.dx+(z-e.a.z)*e.dz
    const half=e.r.w*.5,lane=net.lane(e,0),score=Math.abs(lateral-half-.5)
    if(lateral<half-1||score>=best||t<12||e.len-t<(e.b.signal?20:16)||lane>half-1.4)continue
    best=score
    pickup={e,t,offset:Math.min(half-1.12,lane+1.45),dwell:3.2+(t%2)}
   }
  }
  if(pickup)stops.set(pickup.e,[pickup])
 }
 return stops
}

function curbStops(net, markers) {
 const stops = new Map(), accepted = []
 for(const marker of markers){
  let best = 3.2, stop
  for(const forward of net.around(marker.x,marker.z)){
   if(!busRoad(forward))continue
   for(const e of forward.rev ? [forward,forward.rev] : [forward]){
    const x=marker.x-e.a.x,z=marker.z-e.a.z
    const shoulder=x*e.dz-z*e.dx, curb=e.r.w*.5
    const t=x*e.dx+z*e.dz-2.9 // The front door, not the midpoint, meets the flag.
    const score=Math.abs(shoulder-curb-.7)
    if(shoulder<curb-.55||score>=best||t<11||e.len-t<10+(e.b.signal?8:0))continue
    best=score
    stop={e,t,offset:Math.min(curb-1.45,net.lane(e,0)+1.25),dwell:6.0+((t*13)%3)}
   }
  }
  if(!stop||stop.offset<net.lane(stop.e,0)+.05)continue
  if(accepted.some(other=>Math.hypot(other.x-marker.x,other.z-marker.z)<18&&
    stop.e.dx*other.e.dx+stop.e.dz*other.e.dz>.88))continue
  accepted.push({x:marker.x,z:marker.z,e:stop.e})
  const list=stops.get(stop.e)||[]
  if(list.some(other=>Math.abs(other.t-stop.t)<18))continue
  list.push(stop)
  list.sort((a,b)=>a.t-b.t)
  stops.set(stop.e,list)
 }
 return stops
}

export function traffic(scene,net,player,median,contactWorld,busStops=[]){
 const cars=[],pool=new Map(),colors=[0xe4e2de,0x183040,0x444446,0x93a1ac,0xeee9e1]
 const stops=curbStops(net,busStops)
 const pickups=pickupStops(net)
 const serviceRoads=new Set([...stops.keys()].map(edge=>edge.r))
 let seed=729,time=0,lastDt=0,density=1
 function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 function add(body,color){
  const key=color??body.kind
  const model=pool.get(key)?.pop()||makeVehicle(body.kind,color)
  model.position.set(body.x,.015,body.z)
  model.rotation.set(0,-body.ang,0)
  scene.add(model)
  cars.push({...body,model,key,spin:0,free:0,stuck:0})
 }
 function parkedTraffic(target,resize){
  const count=Math.min(Math.round(density*5),target)
  const nearby=parkingBays.flatMap(bay=>{
   const [,x,z]=bay,d=Math.hypot(x-player.x,z-player.z)
   return d<190?[{bay,d}]:[]
  }).sort((a,b)=>a.d-b.d)
  let parked=cars.filter(q=>q.parked).length
  if(resize)for(let i=cars.length-1;i>=0&&parked>count;i--){
   if(cars[i].parked){remove(i);parked--}
  }
  for(const {bay,d} of nearby){
   if(parked>=count||cars.length>=target)break
   if(d<(resize||time<.1?17:65)||cars.some(q=>q.parked===bay))continue
   const [id,x,z,ang]=bay
   if(cars.some(q=>Math.hypot(q.x-x,q.z-z)<(q.len+4.7)*.5+.5))continue
   const near=net.nearest(x,z,null,e=>!e.r.tunnel&&!e.r.deck&&!e.r.bore)
   if(!near||near.d>22)continue
   // Regional fits can change the runtime lane geometry from the source map.
   const dx=Math.sin(ang),dz=-Math.cos(ang)
   if(net.around(x,z).some(e=>{
    if(e.r.tunnel||e.r.bore||e.r.deck&&Math.abs(roadY(e,x,z)-roadY(near.e,x,z))>3.4)return false
    const t=(x-e.a.x)*e.dx+(z-e.a.z)*e.dz
    if(t<-5||t>e.len+5)return false
    const side=(x-e.a.x)*e.dz-(z-e.a.z)*e.dx
    const span=2.38*Math.abs(dx*e.dz-dz*e.dx)+.98*Math.abs(dx*e.dx+dz*e.dz)
    for(let i=0;i<(e.r.one?e.r.lanes:1);i++)
     if(Math.abs(side-net.lane(e,i,t))<span+1.6)return true
    return e.rev&&Math.abs(side+net.lane(e.rev,0,e.len-t))<span+1.6
   }))continue
   add({x,z,ang,e:near.e,t:near.t,kind:'car',lane:0,v:0,vx:0,vz:0,cruise:0,
    len:4.7,width:1.88,mass:1410,lift:median?.heightAt(x,z)||0,parked:bay},colors[Math.abs(id+Math.round(x))%colors.length])
   parked++
  }
 }
 function spawn(e,t,kind,lane,sample){
  if(kind==='bus'&&stops.size||kind==='taxi'&&pickups.has(e))lane=0
  lane=Math.min(lane,laneCount(e)-1)
  const approach=e.drop
  if(approach&&approach.distance-t<approach.drop.run){
   const route=approach.drop.routes[lane]
   if(route?.target!=null&&route.target!==lane)return
  }
  const p=net.pose(e,t,net.lane(e,lane,t))
  if(p.x>1498&&p.x<1526&&p.z>3293&&p.z<3317)return
  const len=kind==='bus'?10.8:4.7
  if(Math.hypot(p.x-player.x,p.z-player.z)<(len+player.len)*.5+3)return
  if(cars.some(q=>{
   const x=q.x-p.x,z=q.z-p.z
   if(Math.abs(x)>16||Math.abs(z)>16)return false
   if(Math.abs(Math.cos(q.ang-p.ang))<.94)return Math.hypot(x,z)<(q.len+len)/2+2
   return Math.abs(x*e.dz-z*e.dx)<2.7&&Math.abs(x*e.dx+z*e.dz)<(q.len+len)/2+4
  }))return
  // Keep paint variation from perturbing the traffic/route random stream
  // when a road-specific mix swaps a taxi for a sedan.
  const paintSample=(sample===undefined&&kind==='car')||sample>=.42?rand():sample
  const color=kind==='car'?colors[Math.floor(paintSample*colors.length)]:undefined
  const style=kind==='bus'?(t*.137)%1:rand()
  const cruise=cruiseSpeed(e.r,kind,style)
  const v=approachSpeed(net,{e,t,kind,style,cruise,v:cruise})*(player.rain&&!e.r.tunnel?.86:1)
  add({...p,e,t,kind,lane,v,vx:v*e.dx,vz:v*e.dz,cruise,style,len,width:kind==='bus'?2.5:1.88,
   mass:kind==='bus'?12900:kind==='taxi'?1540:1410},color)
 }
 function remove(i){
  const {key,model}=cars[i]
  scene.remove(model)
  if(key!==undefined){
   const available=pool.get(key)||[]
   if(available.length<3){available.push(model);pool.set(key,available)}
  }
  cars.splice(i,1)
 }
 function recycle(resize=false){
  for(let i=cars.length-1;i>=0;i--){
   const q=cars[i]
   if(!density||q.kill||Math.hypot(q.x-player.x,q.z-player.z)>225)remove(i)
  }
  if(!density)return
  const {choices,total,capacity}=trafficPlan(net,player)
  const target=Math.round(capacity*density)
  if(resize||time===0){
   // Keep the same sample as the slider falls and thin it evenly.
   for(let i=cars.length-1;i>=0&&cars.length>target;i--)if(rand()<(cars.length-target)/(i+1))remove(i)
  }
  parkedTraffic(target,resize)
  const budget=time===0||resize?target:Math.min(target,cars.length+12)
  for(let i=0;total&&i<budget*7&&cars.length<budget;i++){
   const sample=rand()*total
   let lo=0,hi=choices.length-1
   while(lo<hi){
    const mid=(lo+hi)>>1
    if(choices[mid].total<sample)lo=mid+1
    else hi=mid
   }
   let {e,start,end}=choices[lo]
   let t=start+rand()*(end-start)
   if(e.rev&&rand()<.5){e=e.rev;t=e.len-t}
   const p=net.pose(e,t),dist=Math.hypot(p.x-player.x,p.z-player.z)
   if(dist<(resize||time<.1?24:92))continue
   const mix=rand()
   spawn(e,t,trafficKind(e.r,pickups.has(e),serviceRoads.has(e.r),mix),Math.floor(rand()*laneCount(e)),mix)
  }
 }
 function setDensity(value){
  if(!Number.isFinite(value))return
  density=clamp(value,0,1)
  if(player.e||cars.length)recycle(true)
 }
 function init(nearest){
  for(let i=cars.length-1;i>=0;i--)remove(i)
  time=0
  if(!density)return
  let e=nearest.e
  const idx=nearest.profile?.index
  const quiet=idx>=32||idx===23
  const urban=idx!==undefined&&!quiet
  if(idx!==undefined)seed=729+1609*idx
  const starters=quiet?[[73,'car',0]]:urban?[[24+idx%6,idx%3?'car':'taxi',0],[42+idx%9,idx%4?'bus':'car',1],[61,'taxi',0],[78,'car',1],[92,'taxi',2]]:[[19,'taxi',0],[37,'bus',0],[54,'car',1],[86,'taxi',1]]
  for(let [d,k,l] of starters.slice(0,Math.round(starters.length*density))){
   let aim=net.nearest(nearest.x+d*e.dx,nearest.z+d*e.dz,e.ang,q=>q.r.name===e.r.name&&Math.cos(e.ang-q.ang)>.7)
   if(aim&&aim.d<5&&(k!=='bus'||aim.e.r.w>6.6))spawn(aim.e,aim.t,k,l)
  }
  recycle()
 }
 function separate(a,b){
  if(a.r.bore||b.r.bore){
   if(a.r.bore&&b.r.bore)return a.r.bore!==b.r.bore
   const [tube,street]=a.r.bore?[a,b]:[b,a]
   return !tube.r.portals.some(p=>p.approach===street.r.id)
  }
  return a.r.tunnel!==b.r.tunnel && (a.r.en!=='Cross-Harbour Tunnel'||b.r.en!=='Cross-Harbour Tunnel')
 }
 function differentDeck(a,b,aEdge,bEdge){
  return (aEdge.r.deck||bEdge.r.deck)&&Math.abs(roadY(aEdge,a.x,a.z)-roadY(bEdge,b.x,b.z))>3.4
 }
 // The two curved arms of a merge can overlap well before the
 // shared node. Check the next few segments while the player closes.
 function mergeDistance(e,x,z){
  let d=(e.b.x-x)*e.dx+(e.b.z-z)*e.dz
  for(let i=0;i<5&&d<35;i++){
   if(e.b.out.length!==1||e.b.out[0].r!==e.r)return {node:e.b,d}
   e=e.b.out[0];d+=e.len
  }
 }
 // Only pass a slower leader when the neighbouring lane stays clear
 // through the manoeuvre. Commit once, with a cooldown to avoid weaving.
 function pass(q,bodies,playerEdge){
  const e=q.e
  if(e.drop&&e.drop.distance-q.t<e.drop.drop.reach+40)return
  if(!e.r.one||e.r.lanes<2||q.kind==='bus'||q.rejoin||q.station||q.shift||
    q.v<3||time<(q.consider??0)||e.len-q.t<Math.max(34,q.v*3.6))return
  q.consider=time+.85+rand()*.6
  let lead=false
  const here=net.lane(e,q.lane,q.t)
  for(const other of bodies){
   if(other===q||other.v+1.3>q.cruise||other.v<1)continue
   const edge=other===player?playerEdge:other.e
   if(edge!==e)continue
   const d=(other.x-q.x)*e.dx+(other.z-q.z)*e.dz
   const side=(other.x-q.x)*e.dz-(other.z-q.z)*e.dx
   if(d>10&&d<30&&Math.abs(side)<1.35){lead=true;break}
  }
  if(!lead)return
  for(const lane of [q.lane+1,q.lane-1]){
   if(lane<0||lane>=e.r.lanes)continue
   const offset=net.lane(e,lane,q.t)
   if(bodies.some(o=>{
    if(o===q)return false
    const edge=o===player?playerEdge:o.e
    if(separate(e,edge)||differentDeck(q,o,e,edge))return false
    const side=(o.x-e.a.x)*e.dz-(o.z-e.a.z)*e.dx
    if(Math.abs(side-offset)>2.55&&!(o.shift&&edge===e&&o.lane===lane))return false
    const d=(o.x-q.x)*e.dx+(o.z-q.z)*e.dz
    const end=d+3*(o.v*Math.cos(o.ang-e.ang)-q.v)
    return Math.min(d,end)<16&&Math.max(d,end)>-12
   }))continue
   q.shift={from:here,travel:0,length:clamp(q.v*3,20,36)}
   q.lane=lane
   q.consider=time+9
   break
  }
 }
 // Choose the outgoing lane before reaching the node. The two lane
 // centre lines usually meet several metres away from the graph node.
 function junction(q){
  const current=q.e
  if(q.plan?.source===current&&q.plan.index===q.lane)return q.plan
  const choices=net.options(current).filter(e=>Math.abs(wrap(e.ang-current.ang))<2.69)
  const plan=q.plan={source:current,index:q.lane,entry:current.len,lead:0,turn:0}
  if(!choices.length)return plan
  let lane=q.lane,next
  const drop=current.drop?.drop
  if(drop?.edge===current){
   const route=drop.routes[q.lane]
   if(route){next=route.next;lane=route.lane}
  }
  if(!next&&current.r.one&&choices.length>1&&choices.every(e=>e.r.one)&&choices.reduce((n,e)=>n+e.r.lanes,0)===current.r.lanes){
   choices.sort((a,b)=>wrap(a.ang-current.ang)-wrap(b.ang-current.ang))
   for(const e of choices){
    if(lane<e.r.lanes){next=e;break}
    lane-=e.r.lanes
   }
  }
  if(!next){
   const score=e=>Math.abs(wrap(e.ang-current.ang))+(e.r.en===current.r.en?0:.7)
   choices.sort((a,b)=>score(a)-score(b))
   next=choices.length===1||rand()<.87?choices[0]:choices[Math.floor(rand()*choices.length)]
   lane=Math.min(laneCount(next)-1,nextLane(current,next,q.lane))
  }
  const turn=wrap(next.ang-current.ang)
  if(Math.abs(turn)>.36){
   const through=drop?.edge===current?drop.routes[q.lane]?.target:null
   const a=net.lane(current,through??q.lane,current.len),b=net.lane(next,lane)
   const offset=(b-a*Math.cos(turn))/Math.sin(turn)
   const advance=clamp(offset,-Math.min(5,current.len*.65),5)
   plan.entry+=advance
   // A shallow fork off a wide road can put the intersection of the
   // two lane axes beyond the junction. Ease toward the new axis before
   // reaching the cut, using only available space inside this lane.
   if(offset>advance&&Math.abs(turn)<.78&&next.r.w<5){
    const clearance=Math.max(0,(current.r.w/current.r.lanes-q.width)*.5-.1)
    plan.ease=clamp((offset-advance)*Math.tan(turn),-clearance,clearance)
   }
   plan.lead=clamp((q.kind==='bus'?6.6:4.1)*Math.tan(Math.abs(turn)*.5),1,8)
  }
  return Object.assign(plan,{next,lane,turn})
 }
 function follow(q,dt,desired,slope){
  const e=q.e,dist=q.v*dt
  if(dist<=0){q.vx=q.vz=0;return}
  const left=(q.x-e.a.x)*e.dz-(q.z-e.a.z)*e.dx
  const error=desired-left
  const look=clamp(q.v*(e.r.w<5?.49:.68),2.2,8)
  // Feed forward the tangent of the lane-change curve and steer out
  // residual errors. All motion now travels along the vehicle heading.
  const lock=e.r.w<5?.75:.46
  const correction=clamp(Math.atan(slope+error/look),-lock,lock)
  const maxYaw=Math.min(1.48*dt,dist/(q.kind==='bus'?6.5:3.45))
  const plan=q.plan
  let target=e.ang-correction
  if(plan?.lead&&plan.source===e){
   const u=clamp(1-(plan.entry-q.t)/plan.lead,0,1)
   target+=u*(.58*plan.turn+correction)
  }
  const angle=wrap(target-q.ang)
  const delta=clamp(angle*(1-Math.exp(-dt*10)),-maxYaw,maxYaw)
  const mid=q.ang+delta*.5
  q.ang+=delta
  q.vx=q.v*Math.sin(mid);q.vz=-q.v*Math.cos(mid)
  q.x+=dt*q.vx;q.z+=dt*q.vz
  if(q.rejoin&&Math.abs(error)<.3&&Math.abs(angle)<.1)q.rejoin=false
 }
 function lanePath(q,t,merging){
  let offset=net.lane(q.e,q.lane,t)
  if(merging){
   const u=clamp(1-(q.e.drop.distance-t)/q.merge.run,0,1)
   offset=lerp(offset,net.lane(q.e,q.targetLane,t),u*u*(3-2*u))
  }
  if(q.plan?.ease){
   const u=clamp(1-(q.e.len-t)/Math.min(q.e.len,14),0,1)
   offset+=q.plan.ease*u*u*(3-2*u)
  }
  return offset
 }
 function update(dt,clock,playerEdge){
  lastDt=dt
  let last=time;time+=dt;if(Math.floor(time)!==Math.floor(last))recycle()
  // Freeze longitudinal order for this tick. Use distance along the
  // approach, not the cars' differing headings on a curve. Side by side,
  // the through car goes first. Each receiving lane has its own queue.
  for(const q of cars){
   q.merge=null
   const approach=q.e.drop
   if(!approach||q.parked||q.free>0)continue
   const {drop,distance}=approach,route=drop.routes[q.lane]
   if(route?.target==null||!drop.closing.length||distance-q.t>drop.reach)continue
   q.merge=drop
   q.toJoin=distance-q.t
   q.targetLane=route.target
   q.priority=q.toJoin+1.25*Math.abs(q.lane-route.target)+.02*q.lane
  }
  const trafficBodies=[...cars,player]
  for(let q of cars){
   q.previous={x:q.x,z:q.z,ang:q.ang}
   if(q.free>0){slide(q,dt);continue}
   if(q.parked)continue
   // Retain the driver's preference, not the speed of the spawn road.
   // Recheck the route on edge changes and at most every 160 ms otherwise.
   if(q.style!==undefined&&q.road!==q.e.r){
    q.road=q.e.r
    q.cruise=cruiseSpeed(q.road,q.kind,q.style)
   }
   pass(q,trafficBodies,playerEdge)
   const wet=player.rain&&!q.e.r.tunnel
   const sight=Math.max(24,12+q.v*q.v/(wet?8:10))
   let limit=q.cruise,dx=Math.sin(q.ang),dz=-Math.cos(q.ang)
   if(q.style!==undefined){
    if(q.e.len-q.t<Math.max(26,12+q.v*q.v/5))junction(q)
    if(q.checked!==q.e||time>=q.refresh||q.choice!==q.plan){
     q.approach=approachSpeed(net,q)
     q.checked=q.e;q.choice=q.plan;q.refresh=time+.16
    }
    limit=Math.min(limit,q.approach)*(wet?.86:1)
   }
   for(let o of trafficBodies){
    if(q.merge&&q.merge===o.merge&&q.lane!==o.lane&&q.targetLane===o.targetLane){
     if(q.priority>o.priority){
      const room=q.toJoin-o.toJoin-(q.len+o.len)*.5-2
      // Create the gap before the stripe ends. With room to spare,
      // close on a slower leader gradually instead of stopping abreast.
      const gap=room+Math.max(0,q.toJoin-q.merge.run)*.45
      limit=Math.min(limit,Math.max(0,gap),Math.sqrt(Math.max(0,o.v*o.v+8*gap)))
     }
     continue
    }
    const edge=o===player?playerEdge:o.e
    if(o===q||Math.abs(o.x-q.x)>sight||Math.abs(o.z-q.z)>sight||separate(q.e,edge)||differentDeck(q,o,q.e,edge))continue
    let x=o.x-q.x,z=o.z-q.z,a=x*dx+z*dz,b=x*dz-z*dx
    if(o===player&&q.e.r!==playerEdge.r&&q.e.r.one&&playerEdge.r.one&&
       Math.abs(b)<12&&a>-16&&a<15&&Math.cos(q.ang-player.ang)>.4&&player.v>1){
     const npc=mergeDistance(q.e,q.x,q.z),user=mergeDistance(playerEdge,o.x,o.z)
     if(npc&&npc.node===user?.node&&user.d/Math.max(player.v,1)<npc.d/Math.max(q.v,2)+1.6){
      const room=npc.d-17
      limit=Math.min(limit,Math.sqrt(Math.max(0,12*room)),Math.max(0,room))
     }
    }
    // Two converging noses can each see the other as "in front".
    // Assign the shared merge to the closer car while still upstream.
    if(o!==player&&o.e!==q.e&&o.e.b===q.e.b&&q.e.r.one&&o.e.r.one&&
       q.e.dx*o.e.dx+q.e.dz*o.e.dz>.25&&Math.abs(b)<8){
     const here=q.e.len-q.t,there=o.e.len-o.t
     if(here<there||here===there&&q.e.r.id<o.e.r.id)continue
     const gap=here-there-(o.len+q.len)*.5-1.3
     limit=Math.min(limit,Math.max(0,gap*1.2))
     continue
    }
    if(a<=0||a>=sight)continue
    // Distant cross traffic clears the lane before arrival. Only track
    // leaders in our corridor at extended highway braking distances.
    if(a>24&&(Math.abs(b)>2.25||Math.cos(o.ang-q.ang)<.85))continue
    // Leave room for the nose of a turning vehicle, including a car
    // converging from the neighbouring lane at a short ramp merge.
    const turn=wrap(o.ang-q.ang)
    // A hairpin puts the returning lane ahead in world space. Cars on
    // opposite legs of that bend are not following one another.
    if(Math.cos(turn)<-.25&&o.e?.r.en===q.e.r.en&&Math.abs(b)>1.65)continue
    // If crossing vehicles already overlap in the box, both see a
    // stationary obstacle ahead. Clear one at walking speed on its green.
    // Never use this tie-break against a player, a parked car or a queue.
    if(o!==player&&!o.parked&&o.stuck>2&&(q.stuck>2||q.clearing>clock)&&
       Math.abs(Math.cos(turn))<.55&&a<(q.len+o.width)*.5&&Math.abs(b)<(o.len+q.width)*.5&&
       -x*Math.sin(o.ang)+z*Math.cos(o.ang)>0){
     const ns=c=>Math.abs(c.e.dz)>=Math.abs(c.e.dx)
     if(ns(q)!==ns(o)&&phase(ns(q),clock)===2){
      q.clearing=clock+1
      limit=Math.min(limit,1.4)
      continue
     }
    }
    // Two adjacent cars angled toward each other can both have their
    // noses ahead in the other's local frame. Let the straighter car
    // creep clear when they have stopped side by side at a merge.
    if(o!==player&&!o.parked&&o.stuck>1&&(q.stuck>1||q.clearing>clock)&&Math.abs(b)>2.45&&a<2.2&&
       Math.cos(turn)>.45&&-x*Math.sin(o.ang)+z*Math.cos(o.ang)>0){
     const deviation=c=>Math.abs(wrap(c.e.ang-c.ang))+Math.abs(c.plan?.turn||0)*.5
     const diff=deviation(q)-deviation(o)
     if(diff<0||diff===0&&trafficBodies.indexOf(q)<trafficBodies.indexOf(o)){
      q.clearing=clock+1
      limit=Math.min(limit,1.5)
      continue
     }
    }
    const extent=Math.abs(Math.cos(turn))*(o.width||1.94)/2+Math.abs(Math.sin(turn))*o.len/2
    const closingLateral=b*Math.sin(turn)>0
    const margin=closingLateral?Math.min(.8,Math.abs(Math.sin(turn))*.65*Math.abs(o.v)):0
    if(Math.abs(b)<(Math.cos(turn)>.4?q.width/2+extent+.18+margin:1.94)){
     let room=a-(q.len+(o.len||4.8))*.5
     const leading=Math.max(0,o.v*Math.cos(turn))
     const headway=Math.max(0,(room-2)/(wet?1.7:1.05+.3*clamp((q.v-14)/9,0,1)))
     const safe=Math.sqrt(Math.max(0,leading**2+(wet?8:11)*(room-2.2)))
     limit=Math.min(limit,headway,safe)
    }
   }
   let probe=q.e,remaining=probe.len-q.t;
   for(let i=0;i<24&&remaining<sight;i++){
    // At a narrow side-road mouth, wait behind the edge of the main
    // carriageway until both the near and the far lanes have a gap.
    if(remaining<22&&!probe.b.signal&&probe.r.one&&probe.r.w<5&&(probe.r.kind==='residential'||probe.r.kind==='tertiary')){
     const main=probe.b.out.find(e=>!e.r.one&&e.r.kind==='secondary')
     if(main){
      // A shallow merge needs more setback than a right-angle turn.
      const cos=Math.abs(main.dx*probe.dx+main.dz*probe.dz)
      const setback=(main.r.w*.5+.9)/Math.max(.3,Math.sqrt(1-cos*cos))+q.len*.5+1
      const conflict=trafficBodies.some(other=>{
       if(other===q||(other===player?playerEdge:other.e)?.r!==main.r)return false
       const x=probe.b.x-other.x,z=probe.b.z-other.z
       const forward=x*Math.sin(other.ang)-z*Math.cos(other.ang)
       return forward>-other.len&&Math.hypot(x,z)<Math.max(setback+5,other.v*2.8+setback)
      })
      const room=remaining-setback
      if(conflict&&room>-.5)limit=Math.min(limit,Math.sqrt(Math.max(0,12*room)),Math.max(0,room*1.5))
      break
     }
    }
    if(probe.b.signal){
     let light=phase(Math.abs(probe.dz)>=Math.abs(probe.dx),clock)
     const gap=remaining-q.len/2-.9
     if(light!==2 && gap>-.6 && (light===0||gap>q.v*.8))limit=Math.min(limit,Math.sqrt(Math.max(0,11*gap)),Math.max(0,gap*1.8))
     break
    }
    const exits=net.options(probe)
    probe=i===0&&q.plan?q.plan.next:exits.length===1?exits[0]:null
    if(!probe)break
    remaining+=probe.len
   }
   // A long turn can span several short OSM segments. Stay at corner
   // speed until the chassis is pointing down the departure lane.
   const errorAngle=Math.abs(wrap(q.e.ang-q.ang))
   if(errorAngle>.28)limit=Math.min(limit,4.6)
   if(q.e.len-q.t<26){
    const plan=junction(q)
    if(plan.next&&plan.entry-q.t+plan.next.len<20){
     const exits=net.options(plan.next)
     if(exits.length&&exits.every(e=>Math.abs(wrap(e.ang-plan.next.ang))>.36)){
      limit=Math.min(limit,Math.sqrt(20+9*Math.max(0,plan.entry-q.t+plan.next.len-5)))
     }
    }
    if(plan.lead){
     const bend=q.kind==='bus'?4.4:4.9
     limit=Math.min(limit,Math.sqrt(bend*bend+9*Math.max(0,plan.entry-plan.lead-q.t)))
    }
   }
   const merging=q.merge&&q.targetLane!==q.lane
   const curbLane=lanePath(q,q.t,merging)
   let laneOffset=curbLane,slope=q.e.r.transition||q.e.r.squeeze||merging||q.plan?.ease?
     lanePath(q,q.t+.5,merging)-lanePath(q,q.t-.5,merging):0
   if(q.shift){
    const c=q.shift,u=clamp(c.travel/c.length,0,1)
    laneOffset=lerp(c.from,curbLane,u*u*u*(10-15*u+6*u*u))
    slope=(curbLane-c.from)*30*u*u*(1-u)*(1-u)/c.length
    if(u===1)q.shift=null
   }
   if(!merging && q.lane===0 && q.cruise>0 && !q.rejoin && !q.shift){
    const stations=q.kind==='bus'?stops:q.kind==='taxi'?pickups:null
    const stop=stations?.get(q.e)?.find(item=>q.t>=item.t-29&&q.t<item.t+11)
    if(q.station!==stop){q.station=stop;q.lastArrival=null}
    if(stop&&stop!==q.servedStop){
     const gap=stop.t-q.t
     if(gap>-.2){
      const approach=clamp((20-gap)/19,0,1)
      slope=(stop.offset-curbLane)*6*approach*(1-approach)/19
      laneOffset=lerp(curbLane,stop.offset,approach*approach*(3-2*approach))
      limit=Math.min(limit,Math.sqrt(Math.max(0,gap*3.5)),Math.max(0,gap*1.65))
      if(gap<.2&&q.v<.45){
       q.lastArrival??=time
       if(time-q.lastArrival>=stop.dwell){
        q.servedStop=stop
        q.lastArrival=null
       }
      }
     }
    }else if(stop&&q.t<stop.t+11){
     const departure=clamp((q.t-stop.t)/10,0,1)
     slope=(curbLane-stop.offset)*6*departure*(1-departure)/10
     laneOffset=lerp(stop.offset,curbLane,departure*departure*(3-2*departure))
    }
   }
   const accel=q.kind==='bus'?1.35:q.kind==='taxi'?2.6:2.25
   q.v=clamp(limit,q.v-dt*9,q.v+dt*accel)
   q.stuck=q.v<.1?q.stuck+dt:0
   if(q.stuck>27){
    const distance=Math.hypot(q.x-player.x,q.z-player.z)
    if(distance>32)q.kill=true
    // A stalled queue can extend inside the normal recycling distance.
    // After a full light cycle only recycle an occluded car, keeping the
    // cars immediately in front of the player visible and solid.
    else if(q.stuck>37&&distance>13&&cars.some(other=>{
     if(other===q||other.v>.3||other.kill||separate(q.e,other.e))return false
     const x=(q.x-player.x)/distance,z=(q.z-player.z)/distance
     const u=other.x-player.x,v=other.z-player.z,t=u*x+v*z
     return t>3&&t<distance-4&&Math.abs(u*z-v*x)<.85
    }))q.kill=true
   }
   follow(q,dt,laneOffset,slope)
   if(q.shift)q.shift.travel+=dt*q.v
   q.t=(q.x-q.e.a.x)*q.e.dx+(q.z-q.e.a.z)*q.e.dz
   for(let j=0;j<8&&q.e.len-q.t<6;j++){
    const plan=junction(q)
    if(q.t<=plan.entry)break
    q.shift=null
    if(!plan.next){q.kill=true;q.t=q.e.len;break}
    q.e=plan.next;q.lane=plan.lane;q.plan=null
    q.t=(q.x-q.e.a.x)*q.e.dx+(q.z-q.e.a.z)*q.e.dz
   }
  }
 }
 function slide(q,dt){
  const x=q.x+dt*q.vx,z=q.z+dt*q.vz
  q.ang+=dt*q.spin;q.spin*=Math.exp(-2.35*dt)
  const edges=net.driveable(x,z,q.e)
  q.x=x;q.z=z
  const speed=Math.hypot(q.vx,q.vz)
  const drag=Math.max(0,1-dt*(.36+2.25/Math.max(.01,speed)))
  q.vx*=drag;q.vz*=drag;q.v=speed*drag
  q.free=Math.max(.001,q.free-dt)
  if(q.parked&&q.v<.08){
   q.v=q.vx=q.vz=q.spin=q.free=0
   return
  }
  if(!q.parked&&q.free<=.001&&q.v<2.5){
   const lane=atLevel(net,q,q.e,edges)
   if(!lane)return
   q.e=lane.e;q.t=lane.t;q.stuck=0;q.free=0;q.spin=0;q.rejoin=true;q.shift=null;q.plan=null
   let best=Infinity
   for(let i=0;i<laneCount(q.e);i++){
    const aim=net.pose(q.e,q.t,net.lane(q.e,i,q.t)),d=Math.hypot(q.x-aim.x,q.z-aim.z)
    if(d<best){q.lane=i;best=d}
   }
  }
 }
 function contact(a,b){
  const distance=(a.len+b.len)*.5+.65
  if(Math.abs(a.x-b.x)>distance||Math.abs(a.z-b.z)>distance||separate(a.e,b.e))return 0
  // In a simulation without body meshes, the planar fallback still needs to
  // distinguish an overpass from the street beneath it.
  if(!contactWorld?.touching&&differentDeck(a,b,a.e,b.e))return 0
  const ax=a.x,az=a.z
  const closing=resolveImpact(a,b,contactWorld?.touching)
  if(closing>0||ax!==a.x||az!==a.z){
   for(const q of [a,b])if(q!==player){
    q.free=Math.max(q.free,Math.min(2.4,.65+closing*.08))
    q.lastArrival=null
    q.stuck=0;q.kill=false;q.v=Math.hypot(q.vx,q.vz)
   }
  }
  return closing
 }
 function collide(playerEdge){
  const p=player
  p.e=playerEdge
  const s=Math.sin(p.ang+p.slip),c=Math.cos(p.ang+p.slip)
  p.vx=p.v*s+p.side*c;p.vz=-p.v*c+p.side*s
  let hit=0
  for(const q of cars)hit=Math.max(hit,contact(p,q))
  // A displaced vehicle can transfer momentum into a queue.
  for(let i=0;i<cars.length;i++){
   const a=cars[i]
   if(a.free<=0)continue
   for(let j=0;j<cars.length;j++){
    const b=cars[j]
    if(j===i||j<i&&b.free>0)continue
    contact(a,b)
   }
  }
  p.v=p.vx*s-p.vz*c;p.side=p.vx*c+p.vz*s
  for(const q of cars){
   if((q.free||q.rejoin)&&contactWorld&&q.previous){
    contactWorld.move(q,q.previous,q.e.r.tunnel,lastDt)
   }else{
    if(q.free||q.rejoin||q.parked&&q.previous&&(q.previous.x!==q.x||q.previous.z!==q.z))q.lift=median?.heightAt(q.x,q.z)||0
    else if(!q.parked)q.lift=0
    q.pitch=q.roll=0
   }
   q.model.position.set(q.x,.015+q.lift,q.z);q.model.rotation.y=-q.ang
  }
  return hit
 }
 return {update,init,collide,cars,setDensity,get density(){return density}}
}
