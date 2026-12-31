import {Scene} from 'three'
import {posted,freeSpeed,cruiseSpeed} from './speed.js'
import {traffic} from './traffic.js'
import {auditNetwork} from './audit-network.mjs'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'

const {net}=auditNetwork()
const {busStops}=JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin')))
let metres=0
const totals=new Map()
for(const e of net.links){
 if(!e.r.one&&!e.rev)continue
 const speed=posted(e.r)
 assert(speed>=5&&speed<=110)
 assert(freeSpeed(e.r,'bus')*3.6<=Math.min(70,speed)+1e-6)
 assert(cruiseSpeed(e.r,'car',1)*3.6<=speed+1e-6)
 totals.set(speed,(totals.get(speed)||0)+e.len)
 metres+=e.len
}
console.log('Audited km',Math.round(metres/1000),Object.fromEntries([...totals].map(([k,v])=>[k,Math.round(v/1000)])))
const names=['Hennessy Road','Nathan Road','Queensway','Magazine Gap Road','Cross-Harbour Tunnel','Western Harbour Crossing','Eastern Harbour Crossing','Aberdeen Tunnel','Island Eastern Corridor','Tolo Highway','North Lantau Highway','Tuen Mun Road']
for(const name of names){
 const edges=net.links.filter(e=>e.r.en===name&&!e.r.kind.endsWith('_link'))
 const tunnel=/Tunnel|Crossing/.test(name)
 const candidates=tunnel?edges.filter(e=>e.r.tunnel):edges
 const e=candidates.reduce((a,b)=>a.len>b.len?a:b)
 const expected={'Western Harbour Crossing':80,'Eastern Harbour Crossing':70,'Cross-Harbour Tunnel':70,'Aberdeen Tunnel':70,'North Lantau Highway':110,'Tolo Highway':100,'Nathan Road':50,'Hennessy Road':50}
 if(expected[name])assert.equal(posted(e.r),expected[name],name)
 const t=e.len/2,n={...net.pose(e,t,0),e,t}
 // Keep the observer out of the traffic lanes.
 const player={...net.pose(e,t,35),e,len:4.77,v:0}
 const sim=traffic(new Scene(),net,player,undefined,undefined,busStops)
 sim.init(n)
 const samples=[]
 for(let j=0;j<45*25;j++){
  sim.update(1/25,j/25,e)
  if(j<250||j%5)continue
  for(const q of sim.cars){
   if(q.parked||q.kill||tunnel&&!q.e.r.tunnel||q.e.r.en!==name||q.e.r.kind.endsWith('_link'))continue
   assert(Number.isFinite(q.v))
   samples.push(q.v*3.6)
  }
 }
 samples.sort((a,b)=>a-b)
 const mean=samples.reduce((a,b)=>a+b,0)/samples.length
 assert(samples.length>100,name)
 if(posted(e.r)>=100)assert(samples[Math.floor(.85*samples.length)]>80,name)
 console.log(name,'zone',posted(e.r),samples.length,'mean',mean.toFixed(1),'p85',samples[Math.floor(.85*samples.length)]?.toFixed(1),'max',samples.at(-1)?.toFixed(1))
}

// Drive the NPC integrator across a 110 -> 50 -> 110 km/h boundary.
// No traffic or geometry changes to mask delayed braking or stuck speeds.
const fast=net.links.find(e=>posted(e.r)===110).r.id
const local={...net,around:()=>[],options:e=>e.b.out}
function section(z,end,id){
 return {r:{id,kind:'motorway',lanes:1,w:4,one:true},a:{x:0,z:-z},b:{x:0,z:-end,out:[]},dx:0,dz:-1,len:end-z,ang:0}
}
const first=section(0,190,fast),middle=section(190,275),last=section(275,670,fast)
first.b.out=[middle];middle.b.out=[last]
function drive(queue){
 const player={x:queue?0:40,z:-112,v:0,ang:0,len:5,e:first}
 const sim=traffic(new Scene(),local,player)
 const q={e:first,x:0,z:0,v:110/3.6,ang:0,style:1,kind:'car',lane:0,stuck:0,t:0,len:4.7,width:1.85}
 sim.cars.push(q)
 let slowed=false
 for(let i=0;i<30*25;i++){
  if(!queue)player.z=q.z
  const prev=q.v
  sim.update(.04,i*.04,first)
  assert(q.v-prev<.11&&prev-q.v<.37)
  if(q.e===middle){assert(q.v*3.6<50.1);slowed=true}
  if(!queue&&q.e===last&&q.v*3.6>100)break
 }
 if(queue)assert(q.v===0&&q.z> -107&&q.z< -100)
 else assert(slowed&&q.e===last&&q.v*3.6>100)
}
drive(false)
drive(true)
console.log('Zone transitions and highway queue braking passed')

// A signal cycle must release a crossed pair, even if both stopped in
// the junction. The car with the red must give the other time to clear.
{
 const player={x:40,z:0,v:0,ang:0,len:5,e:first}
 const sim=traffic(new Scene(),local,player)
 const east={...first,ang:Math.PI/2,dx:1,dz:0,b:{x:190,z:0,out:[]}}
 const base={v:0,kind:'car',cruise:10,style:.8,lane:0,t:0,stuck:3,len:4.7,width:1.88}
 const a={...base,e:first,x:0,z:.65,ang:0}
 const b={...base,e:east,x:-.6,z:0,ang:east.ang}
 sim.cars.push(a,b)
 for(let i=0;i<100;i++)sim.update(.04,i*.04,first)
 assert(a.z< -3&&b.x>0)
}
