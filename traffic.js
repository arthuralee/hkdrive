import {roadY,atLevel} from './decks.js'
import {resolveImpact} from './impacts.js'
import {phase} from './signals.js'
import {makeVehicle} from './vehicles.js'
import {clamp,wrap,lerp} from './net.js'
export function traffic(scene,net,player,median,contactWorld){
 const cars=[],colors=[0xe4e2de,0x183040,0x444446,0x93a1ac,0xeee9e1]
 let seed=729,time=0,lastDt=0
 function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 function spawn(e,t,kind,lane){
  lane=Math.min(lane,e.r.lanes-1)
  const p=net.pose(e,t,net.lane(e,lane))
  if(p.x>1498&&p.x<1526&&p.z>3293&&p.z<3317)return
  if(cars.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<8))return
  const model=makeVehicle(kind,kind==='car'?colors[Math.floor(rand()*colors.length)]:undefined)
  scene.add(model);model.position.set(p.x,.015,p.z);model.rotation.y=-p.ang
  let v=kind==='bus'?8:7.5+rand()*5.2
  cars.push({...p,e,t,kind,lane,model,v,vx:v*e.dx,vz:v*e.dz,cruise:v,len:kind==='bus'?10.8:4.7,width:kind==='bus'?2.5:1.88,
   mass:kind==='bus'?12900:kind==='taxi'?1540:1410,spin:0,free:0,stuck:0})
 }
 function recycle(){
  for(let i=cars.length-1;i>=0;i--){
   let q=cars[i]
   if(q.kill||Math.hypot(q.x-player.x,q.z-player.z)>245){scene.remove(q.model);cars.splice(i,1)}
  }
  const list=net.around(player.x,player.z,5)
  for(let i=0;i<130&&cars.length<34;i++){
   let e=list[Math.floor(rand()*list.length)]
   if(!e||e.len<8||(!e.r.one&&e.r.w<5.7))continue
   if(e.rev&&rand()<.5)e=e.rev
   let t=e.len*rand(),p=net.pose(e,t),dist=Math.hypot(p.x-player.x,p.z-player.z)
   if(dist<(time<.1?32:94)||dist>200)continue
   let k=rand()
   spawn(e,t,k<.12&&e.r.w>7&&e.r.kind==='primary'?'bus':k<.5?'taxi':'car',Math.floor(rand()*e.r.lanes))
  }
 }
 function init(nearest){
  for(let q of cars)scene.remove(q.model);cars.length=0;time=0
  let e=nearest.e
  const idx=nearest.profile?.index
  const quiet=idx>=32||idx===23
  const urban=idx!==undefined&&!quiet
  if(idx!==undefined)seed=729+1609*idx
  const starters=quiet?[[73,'car',0]]:urban?[[24+idx%6,idx%3?'car':'taxi',0],[42+idx%9,idx%4?'bus':'car',1],[61,'taxi',0],[78,'car',1],[92,'taxi',2]]:[[19,'taxi',0],[37,'bus',0],[54,'car',1],[86,'taxi',1]]
  for(let [d,k,l] of starters){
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
 function update(dt,clock,playerEdge){
  lastDt=dt
  let last=time;time+=dt;if(Math.floor(time)!==Math.floor(last))recycle()
  for(let q of cars){
   q.previous={x:q.x,z:q.z,ang:q.ang}
   if(q.free>0){slide(q,dt);continue}
   let limit=q.cruise,dx=Math.sin(q.ang),dz=-Math.cos(q.ang)
   for(let o of [...cars,player]){
    const edge=o===player?playerEdge:o.e
    if(o===q||separate(q.e,edge)||differentDeck(q,o,q.e,edge))continue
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
    if(a<=0||a>=24)continue
    // Leave room for the nose of a turning vehicle, including a car
    // converging from the neighbouring lane at a short ramp merge.
    const turn=wrap(o.ang-q.ang)
    // A hairpin puts the returning lane ahead in world space. Cars on
    // opposite legs of that bend are not following one another.
    if(Math.cos(turn)<-.25&&o.e?.r.en===q.e.r.en&&Math.abs(b)>1.65)continue
    const extent=Math.abs(Math.cos(turn))*(o.width||1.94)/2+Math.abs(Math.sin(turn))*o.len/2
    const closingLateral=b*Math.sin(turn)>0
    const margin=closingLateral?Math.min(.8,Math.abs(Math.sin(turn))*.65*Math.abs(o.v)):0
    if(Math.abs(b)<(Math.cos(turn)>.4?q.width/2+extent+.18+margin:1.94)){
     let room=a-(q.len+(o.len||4.8))*.5
     const leading=Math.max(0,o.v*Math.cos(turn))
     const headway=Math.max(0,(room-2)*1.1)
     const safe=Math.sqrt(Math.max(0,leading**2+12*(room-2.2)))
     limit=Math.min(limit,headway,safe)
    }
   }
   let probe=q.e,remaining=probe.len-q.t;
   for(let i=0;i<6&&remaining<22;i++){
    // At a narrow side-road mouth, wait behind the edge of the main
    // carriageway until both the near and the far lanes have a gap.
    if(!probe.b.signal&&probe.r.one&&probe.r.w<5&&(probe.r.kind==='residential'||probe.r.kind==='tertiary')){
     const main=probe.b.out.find(e=>!e.r.one&&e.r.kind==='secondary')
     if(main){
      // A shallow merge needs more setback than a right-angle turn.
      const cos=Math.abs(main.dx*probe.dx+main.dz*probe.dz)
      const setback=(main.r.w*.5+.9)/Math.max(.3,Math.sqrt(1-cos*cos))+q.len*.5+1
      const conflict=[player,...cars].some(other=>{
       if(other===q||other.e?.r!==main.r)return false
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
    let possible=net.options(probe)
    if(possible.length!==1)break
    probe=possible[0];remaining+=probe.len
   }
   // Brake before tight hillside bends. The turning radius at the next
   // change of heading limits speed even when there is no traffic ahead.
   if(q.e.r.en==='Peak Road'||q.e.r.en==='Magazine Gap Road'||q.e.r.en==='Garden Road'){
    let lane=q.e,ahead=q.e.len-q.t
    for(let j=0;j<8&&ahead<26;j++){
     const next=net.options(lane).find(e=>e.r.en===lane.r.en)
     if(!next)break
     const turn=Math.abs(wrap(next.ang-lane.ang))
     if(turn>.07){
      const radius=.5*(lane.len+next.len)/turn
      limit=Math.min(limit,Math.sqrt(2.55*radius+6.2*Math.max(0,ahead-3)))
     }
     lane=next;ahead+=lane.len
    }
   }
   if(q.e.r.kind==='residential')limit=Math.min(7,limit)
   q.v=clamp(limit,q.v-dt*9,q.v+dt*2.6)
   q.stuck=q.v<.1?q.stuck+dt:0;if(q.stuck>27&&Math.hypot(q.x-player.x,q.z-player.z)>32)q.kill=true
   q.t+=dt*q.v
   for(let j=0;j<8&&q.t>q.e.len;j++){
    q.t-=q.e.len
    let next=net.options(q.e).filter(e=>Math.abs(wrap(e.ang-q.e.ang))<2.69)
    if(!next.length){q.kill=true;q.t=q.e.len;break}
    let score=e=>Math.abs(wrap(e.ang-q.e.ang))+(e.r.name===q.e.r.name?0:.7)
    next.sort((a,b)=>score(a)-score(b))
    // If an entire carriageway forks into matching lane groups,
    // preserve left-to-right order through the split.
    if(q.e.r.one&&next.length>1&&next.every(e=>e.r.one)&&next.reduce((n,e)=>n+e.r.lanes,0)===q.e.r.lanes){
     next.sort((a,b)=>wrap(a.ang-q.e.ang)-wrap(b.ang-q.e.ang))
     for(const e of next){
      if(q.lane<e.r.lanes){q.e=e;break}
      q.lane-=e.r.lanes
     }
    }else{
     q.e=rand()<.87?next[0]:next[Math.floor(rand()*next.length)]
     q.lane=Math.min(q.e.r.lanes-1,q.lane)
    }
   }
   let p=net.pose(q.e,q.t,net.lane(q.e,q.lane))
   // Ease a displaced car back into traffic instead of teleporting it to its lane.
   let k=1-Math.exp(-dt*7)
   if(q.rejoin){
    const distance=Math.hypot(p.x-q.x,p.z-q.z)
    k=Math.min(k,(q.v+1.9)*dt/Math.max(.01,distance))
    if(distance<.53&&Math.abs(wrap(p.ang-q.ang))<.15)q.rejoin=false
   }
   q.x=lerp(q.x,p.x,k);q.z=lerp(q.z,p.z,k)
   q.ang+=clamp(wrap(p.ang-q.ang)*(1-Math.exp(-dt*7)),-dt*1.85,dt*1.85)
   q.vx=q.v*Math.sin(q.ang);q.vz=-q.v*Math.cos(q.ang)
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
  if(q.free<=.001&&q.v<2.5){
   const lane=atLevel(net,q,q.e,edges)
   if(!lane)return
   q.e=lane.e;q.t=lane.t;q.stuck=0;q.free=0;q.spin=0;q.rejoin=true
   let best=Infinity
   for(let i=0;i<(q.e.r.one?q.e.r.lanes:1);i++){
    const aim=net.pose(q.e,q.t,net.lane(q.e,i)),d=Math.hypot(q.x-aim.x,q.z-aim.z)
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
   }else{q.lift=(q.free||q.rejoin)?median.heightAt(q.x,q.z)||0:0;q.pitch=q.roll=0}
   q.model.position.set(q.x,.015+q.lift,q.z);q.model.rotation.y=-q.ang
  }
  return hit
 }
 return {update,init,collide,cars}
}
