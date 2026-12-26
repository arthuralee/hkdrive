import {makeVehicle} from './vehicles.js'
import {tyreContact,contactWorld} from './contact.js'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {network} from './net.js'
import {traffic} from './traffic.js'
import {medianSurface} from './medians.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {setTerrain} from './elevation.js'
import data from './data.json' with {type:'json'}

const net=network(data),surface=medianSurface(net,data)
const start=net.nearest(1397,3304,null,e=>e.r.en==='Hennessy Road')
const dt=1/90
function run(kind,offset=0,queue=false,push=false){
 const e=start.e
 const player={...net.pose(e,start.t,net.lane(e,1)),mass:1690,len:4.63,width:1.94,v:push?1:20,side:0,slip:0,spin:0}
 const scene=new Scene()
 const sim=traffic(scene,net,player,surface,contactWorld(scene,makeVehicle('player'),surface))
 sim.init(start)
 const target=sim.cars.find(q=>q.kind===kind),next=sim.cars.find(q=>q.kind==='car')
 assert.ok(target&&next)
 sim.cars.splice(0,sim.cars.length,...(queue?[target,next]:[target]))
 function place(q,d){
  const t=start.t+d
  Object.assign(q,net.pose(e,t,net.lane(e,1)),{e,t,lane:1,v:0,cruise:0,vx:0,vz:0})
 }
 place(target,(player.len+target.len)/2+.03)
 place(next,11)
 const initial={x:target.x,z:target.z}
 player.x+=offset*e.dz;player.z-=offset*e.dx
 let strike=0,spin=0,transferred=false,speed=0
 for(let i=0;i<(push?165:76);i++){
  if(push)player.v+=7*dt
  player.ang+=player.spin*dt
  player.x+=dt*(Math.sin(player.ang)*player.v+Math.cos(player.ang)*player.side)
  player.z+=dt*(-Math.cos(player.ang)*player.v+Math.sin(player.ang)*player.side)
  sim.update(dt,i*dt,e)
  strike=Math.max(strike,sim.collide(e))
  speed=Math.max(speed,target.v)
  spin=Math.max(spin,Math.abs(target.spin))
  if(next.free>0)transferred=true
  for(const b of [player,target,next])for(const v of [b.x,b.z,b.ang,b.v,b.spin])assert.ok(Number.isFinite(v))
 }
 const delta=Math.hypot(target.x-initial.x,target.z-initial.z)
 assert.ok(strike>0&&delta>.3)
 if(queue)assert.ok(transferred)
 if(offset)assert.ok(spin>.1)
 if(push)assert.ok(delta>2)
 console.log(kind,{offset,queue,push},delta.toFixed(2)+' m displaced',speed.toFixed(2)+' m/s peak')
 return speed
}
assert.ok(run('taxi')>run('bus')*3)
run('taxi',.95)
run('taxi',0,true)
run('taxi',0,false,true)
const car={v:0,x:170.774,z:565.704,ang:0,lift:0,roll:0,pitch:0}
for(let i=0;i<30;i++)tyreContact(surface,car,false,dt)
assert.ok(car.lift>.05&&car.lift<.15)
for(let i=0;i<30;i++)tyreContact(surface,car,true,dt)
assert.ok(car.lift<.001)

// Lane continuity when the left-hand slip road separates from Garden Road.
{
 const e=net.links.filter(e=>e.r.id===84809524).at(-1)
 const player={...net.pose(e,0),e,len:4.63,width:1.94,v:0}
 const sim=traffic(new Scene(),net,player,surface)
 sim.init({e,x:player.x,z:player.z})
 const cars=sim.cars.filter(q=>q.kind!=='bus').slice(0,3)
 assert.equal(cars.length,3)
 sim.cars.splice(0,sim.cars.length,...cars)
 for(const [lane,q] of cars.entries()){
  const t=e.len-.005
  Object.assign(q,net.pose(e,t,net.lane(e,lane)),{e,t,lane,v:5})
 }
 sim.update(dt,1,e)
 assert.deepEqual(cars.map(q=>[q.e.r.id,q.lane]),[[42258223,0],[492830380,0],[492830380,1]])
}
// Neither arm should wait forever for the other just before a merge.
{
 const [a,b]=[492830380,451886569].map(id=>net.links.filter(e=>e.r.id===id).at(-1))
 const player={...net.pose(a,-30),e:a,len:4.63,width:1.94,v:0}
 const sim=traffic(new Scene(),net,player,surface)
 sim.init({e:a,x:player.x,z:player.z})
 const pair=sim.cars.filter(q=>q.kind!=='bus').slice(0,2)
 sim.cars.splice(0,sim.cars.length,...pair)
 for(const [i,e] of [a,b].entries()){
  const t=e.len-(i?1.85:4.89)
  Object.assign(pair[i],net.pose(e,t,net.lane(e,0)),{e,t,lane:0,v:0})
 }
 sim.update(dt,1,a)
 assert(pair[1].v>0&&pair[0].v===0)
}

// Traffic crossing above Moreton Terrace cannot move or damage the taxi.
{
 const terrain=gunzipSync(readFileSync(new URL('./terrain.bin',import.meta.url)))
 setTerrain(new Int16Array(terrain.buffer,terrain.byteOffset,terrain.length/2))
 const x=1923.74,z=3321.03
 const street=net.nearest(x,z,null,e=>e.r.id===569668760).e
 const deck=net.nearest(x,z,null,e=>e.r.id===46615965).e
 for(const useMeshes of [false,true]){
  const scene=new Scene()
  let impacts=0
  const player={x,z,ang:street.ang,mass:1690,len:4.63,width:1.94,v:10,side:0,slip:0,spin:0,onImpact:()=>impacts++}
  const world=useMeshes?contactWorld(scene,makeVehicle('player'),surface):undefined
  const sim=traffic(scene,net,player,surface,world)
  const q={x,z,ang:deck.ang,e:deck,kind:'taxi',model:makeVehicle('taxi'),mass:1540,len:4.7,width:1.88,v:0,vx:0,vz:0,spin:0,free:0}
  sim.cars.push(q)
  assert.equal(sim.collide(street),0)
  assert.deepEqual([player.x,player.z,player.v,q.x,q.z,q.free,impacts],[x,z,10,x,z,0,0])

  // The same vehicle still collides when it is physically in the lane.
  q.e=street;q.ang=street.ang
  q.x=x+4.3*street.dx;q.z=z+4.3*street.dz
  assert.ok(sim.collide(street)>0)
  assert.equal(impacts,1)
 }
}
