import {Group,Scene} from 'three'
import {auditNetwork} from './audit-network.mjs'
import {buildingClearance} from './building-clearance.js'
import {buildCity,unpackRetail} from './buildings.js'
import {aberdeenAlignment} from './aberdeen.js'
import {contactWorld} from './contact.js'
import {atLevel,floorFor,regionalDecks} from './decks.js'
import {crossing} from './tunnel.js'
import {makeVehicle,makePlayerVehicle} from './vehicles.js'
import {fleet} from './fleet.js'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'

const {data,net}=auditNetwork()
const clearance=buildingClearance(data.roads,net)
const read=n=>JSON.parse(gunzipSync(readFileSync('dist/'+n+'.bin')))
const ctx=new Proxy({measureText:()=>({width:80}),getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get(t,k){return t[k]??(()=>{})}})
globalThis.document={createElement:()=>({width:1,height:1,getContext:()=>ctx})}
const scene=new Scene(),world=new Group(),hero=makeVehicle('player')
scene.add(world,hero)
const show=crossing(scene,data,net)
const decks=regionalDecks(world,data,net)
const buildings=read('regional-buildings').map(([p,h,type,name])=>({p,h,type,name,regional:true}))
const city=buildCity(world,buildings,data.roads,{clearance,retail:unpackRetail(read('kowloon')),x:-6095,z:-4237})
let reason
const collision=contactWorld(scene,hero,{heightAt:()=>0},{onContact:(mesh,triangle)=>reason=mesh.name})
const report={mouths:0,lanes:0,vehicles:fleet.map(s=>s.id),poses:0,failures:[],maxSeam:0}
for(const r of data.roads.filter(r=>r.tunnel&&r.en==='Cheung Tsing Tunnel')){
 const tube=net.links.filter(e=>e.r===r)
 for(const portal of aberdeenAlignment(r).portals){
  report.mouths++
  const {entry,x,z}=portal
  city.update(x,z,Infinity);decks(x,z)
  const inside=entry?tube[0]:tube.at(-1)
  const outside=net.links.find(e=>e.r.id===portal.approach&&(entry?e.b===inside.a:e.a===inside.b))
  assert(outside)
  const [first,last]=entry?[outside,inside]:[inside,outside]
  assert(net.options(first).includes(last))
  report.maxSeam=Math.max(report.maxSeam,Math.abs(floorFor(inside)(x,z)-floorFor(outside)(x,z)))
  report.lanes+=r.lanes
  for(const spec of fleet){
   collision.setPlayer(makePlayerVehicle(spec.id))
   for(let lane=0;lane<r.lanes;lane++){
    let prior
    for(let i=-60;i<=60;i++){
     let e=i<0?first:last,t=i*.5+(i<0?first.len:0)
     if(t<0||t>e.len)continue
     const p={...net.pose(e,t,(lane+.5-r.lanes/2)*r.w/r.lanes),spec,e}
     const under=show(p,{e},world,{cars:[]})
     collision.refresh(p.x,p.z,under,false,e)
     report.poses++
     if(collision.blocked(p,p.x,p.z,p.ang,under))report.failures.push({vehicle:spec.id,id:r.id,entry,lane,d:i/2,reason})
     if(prior&&Math.abs(i)===2){
      const q=atLevel(net,p,first,net.driveable(p.x,p.z,first),prior)
      if(i>0&&q?.e.r!==last.r)report.failures.push({vehicle:spec.id,id:r.id,entry,lane,d:i/2,selected:q?.e.r.id})
     }
     prior=p
    }
   }
  }
 }
}
writeFileSync(process.argv[2]||'../cheung24.json',JSON.stringify(report,null,2))
console.log({...report,failures:report.failures.length},report.failures.slice(0,3))
assert.equal(report.mouths,4)
assert(report.maxSeam<.09)
assert.equal(report.failures.length,0)
