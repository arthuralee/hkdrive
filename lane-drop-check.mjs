import assert from 'node:assert/strict'
import {Scene} from 'three'
import {network} from './net.js'
import {traffic} from './traffic.js'
import {dividerEnd,laneCount,mergePaint,planLaneDrops} from './lane-drops.js'

const squeezed = {w:16,lanes:5,squeeze:{length:50,run:24,left:2,m:3}}
assert(dividerEnd(squeezed,-4.8) < dividerEnd(squeezed,-1.6))
assert(dividerEnd(squeezed,-1.6) < 50)
assert.equal(dividerEnd(squeezed,1.6),Infinity)
import {auditNetwork} from './audit-network.mjs'

function run(net,drop,rows,speed=8){
 const {edge,n,routes}=drop
 const local={...net,around:()=>[]}
 const player={x:edge.b.x+45*edge.dz,z:edge.b.z-45*edge.dx,v:0,ang:edge.ang,len:4.6,e:edge}
 const sim=traffic(new Scene(),local,player)
 const list=[]
 for(let k=0;k<rows;k++)for(let lane=0;lane<n;lane++){
  const d=rows===1?Math.min(edge.len-1,drop.run+12):52+12*k
  const t=edge.len-d
  const car={...net.pose(edge,t,net.lane(edge,lane,t)),t,e:edge,lane,v:speed,cruise:speed,kind:'car',width:1.88,len:4.7,free:0,stuck:0}
  list.push({car,lane})
  sim.cars.push(car)
 }
 let min=Infinity
 for(let i=0;i<40*30;i++){
  sim.update(1/30,i/30,edge)
  for(const item of list){
   const {car:q,lane}=item
   if(!item.done&&q.e!==edge){
    assert.equal(q.e.r.id,routes[lane].next.r.id)
    assert.equal(q.lane,routes[lane].lane)
    item.done=true
   }
   for(const {car:p} of list)if(p!==q&&!item.done&&p.e===edge)
    if(Math.abs(q.x-p.x)<1.9)min=Math.min(min,Math.abs(q.z-p.z))
  }
  if(list.every(r=>r.done))return {time:i/30,min}
 }
 throw Error('Stuck at '+edge.r.id+' '+edge.r.en+' '+JSON.stringify(list.filter(x=>!x.done).map(({car:q})=>[q.lane,q.t,q.v,q.kill])))
}
for(const [n,m] of [[2,1],[3,2],[4,3],[4,2],[3,1],[5,3],[6,4],[5,2]]){
 const road=(id,lanes,z,Z)=>({id,one:true,kind:'primary',w:lanes*3.3,lanes,p:[[0,z],[0,Z]]})
 const roads=[road(1,n,150,0),road(2,m,0,-170)]
 const net=network({roads,bans:[],signals:[]},true)
 const [drop]=planLaneDrops(net)
 const result=run(net,drop,4)
 console.log(n,m,result)
 assert(result.min>4.5)
}
// Two lanes following each branch must not be told to merge.
{
 const road=(id,lanes,p)=>({id,one:true,kind:'primary',w:lanes*3.3,lanes,p})
 const roads=[road(1,4,[[0,150],[0,0]]),road(2,2,[[0,0],[0,-170]]),road(3,2,[[0,0],[-65,-165]])]
 const net=network({roads,bans:[],signals:[]},true)
 const [drop]=planLaneDrops(net)
 assert.deepEqual(drop.routes.map(r=>[r.next.r.id,r.lane]),[[3,0],[3,1],[2,0],[2,1]])
 assert.equal(drop.closing.length,0)
 assert(!roads[0].mergePaint)
}
// Check a fragmented approach where every individual edge is too short
// for a lane change. Every segment must see a single, monotonic station.
{
 const roads=[{id:1,one:true,kind:'trunk',w:13.2,lanes:4,p:Array.from({length:26},(_,i)=>[0,100-i*4])},
  {id:2,one:true,kind:'trunk',w:6.6,lanes:2,p:[[0,0],[0,-100]]}]
 const net=network({roads,bans:[],signals:[]},true)
 const [drop]=planLaneDrops(net)
 for(const e of net.links.slice(0,-1)){
  assert.equal(e.drop.distance,e.a.z)
  assert(e.drop.drop===drop)
 }
 for(let i=0;i<2;i++)assert(Math.abs(net.lane(drop.edge,i+1,4)-net.lane(drop.next,i,0))<1e-6)
}
if(process.argv.includes('--quick'))process.exit(0)
const {net}=auditNetwork()
let merge=0,exits=0,arrows=0,drives=0,guides=0
const byType={}
for(const drop of net.drops){
 const {n,m,closing,left,routes,edge,next}=drop
 assert.equal(routes.length,n)
 for(let i=0;i<n;i++){
  const route=routes[i]
  assert(route.lane>=0&&route.lane<laneCount(route.next))
  if(i>=left&&i<left+m){
   assert(route.next===next)
   assert.equal(route.lane,i-left)
   assert(!closing.includes(i))
  }else if(route.next===next)assert(closing.includes(i))
 }
 byType[n+'→'+m]=(byType[n+'→'+m]||0)+1
 if(!closing.length){exits++;continue}
 merge++
 if(edge.r.one&&edge.len>30&&next.len>30&&drop.run>=20&&!edge.b.signal&&Math.cos(edge.ang-next.ang)>.95){
  run(net,drop,1,5)
  drives++
 }
}
for(const r of new Set(net.links.map(e=>e.r))){
 mergePaint(r,0,Infinity,(s,t,a,b,c,d,guide)=>{
  assert(s>=0&&t>s&&[a,b,c,d].every(v=>Math.abs(v)<r.w/2))
  if(guide)guides++;else arrows++
 })
}
console.log({merge,exits,arrows:arrows/2,guides,drives,byType})
