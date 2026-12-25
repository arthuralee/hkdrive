import {phase} from './signals.js'
import {makeVehicle} from './vehicles.js'
import {clamp,wrap,lerp} from './net.js'
export function traffic(scene,net,player){
 const cars=[],colors=[0xe4e2de,0x183040,0x444446,0x93a1ac,0xeee9e1]
 let seed=729,time=0
 function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 function spawn(e,t,kind,lane){
  const p=net.pose(e,t,net.lane(e,lane))
  if(p.x>1498&&p.x<1526&&p.z>3293&&p.z<3317)return
  if(cars.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<8))return
  const model=makeVehicle(kind,kind==='car'?colors[Math.floor(rand()*colors.length)]:undefined)
  scene.add(model);model.position.set(p.x,.015,p.z);model.rotation.y=-p.ang
  let v=kind==='bus'?8:7.5+rand()*5.2
  cars.push({...p,e,t,kind,lane,model,v,cruise:v,len:kind==='bus'?10.8:4.7,stuck:0})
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
  for(let [d,k,l] of [[19,'taxi',0],[37,'bus',0],[54,'car',1],[86,'taxi',1]]){
   let aim=net.nearest(nearest.x+d*e.dx,nearest.z+d*e.dz,e.ang,q=>q.r.name===e.r.name&&Math.cos(e.ang-q.ang)>.7)
   if(aim&&aim.d<5&&(k!=='bus'||aim.e.r.w>6.6))spawn(aim.e,aim.t,k,l)
  }
  recycle()
 }
 function separate(a,b){
  return a.r.tunnel!==b.r.tunnel && (a.r.en!=='Cross-Harbour Tunnel'||b.r.en!=='Cross-Harbour Tunnel')
 }
 function update(dt,clock,playerEdge){
  let last=time;time+=dt;if(Math.floor(time)!==Math.floor(last))recycle()
  for(let q of cars){
   let limit=q.cruise,dx=Math.sin(q.ang),dz=-Math.cos(q.ang)
   for(let o of [...cars,player]){
    if(o===q||separate(q.e,o.e||playerEdge))continue
    let x=o.x-q.x,z=o.z-q.z,a=x*dx+z*dz,b=x*dz-z*dx
    if(a>0&&a<24&&Math.abs(b)<1.94){
     let room=a-(q.len+(o.len||4.8))*.5
     limit=Math.min(limit,Math.max(0,(room-1.65)*1.4))
    }
   }
   let probe=q.e,remaining=probe.len-q.t;
   for(let i=0;i<6&&remaining<22;i++){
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
    q.e=rand()<.87?next[0]:next[Math.floor(rand()*next.length)]
    q.lane=Math.min(q.e.r.lanes-1,q.lane)
   }
   let p=net.pose(q.e,q.t,net.lane(q.e,q.lane))
   const k=1-Math.exp(-dt*7)
   q.x=lerp(q.x,p.x,k);q.z=lerp(q.z,p.z,k)
   q.ang+=wrap(p.ang-q.ang)*k
   q.model.position.set(q.x,.015,q.z);q.model.rotation.y=-q.ang
  }
 }
 function hits(x,z,ang,playerEdge){
  for(let q of cars){
   if(separate(q.e,playerEdge)||Math.abs(q.x-x)>9||Math.abs(q.z-z)>9)continue
   for(let d of [-1.35,0,1.35]){
    let px=x+d*Math.sin(ang)-q.x,pz=z-d*Math.cos(ang)-q.z
    let a=px*Math.sin(q.ang)-pz*Math.cos(q.ang),b=px*Math.cos(q.ang)+pz*Math.sin(q.ang)
    if(Math.hypot(Math.max(0,Math.abs(a)-q.len/2+.84),b)<(q.kind==='bus'?2.05:1.8))return q
   }
  }
 }
 return {update,init,hits,cars}
}
