import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Object3D} from 'three'
import {network,wrap} from './net.js'
import {setTerrain,setRegionalTerrain,height} from './elevation.js'
import {atLevel,floorFor} from './decks.js'
import {deckJoints,deckSpan,sections} from './deck-joins.js'
import {laneLayout} from './road-markings.js'
import {contactWorld} from './contact.js'
import {fleet} from './fleet.js'
import {seat,incline} from './grade.js'
import {makeVehicle} from './vehicles.js'

const args=Object.fromEntries(process.argv.slice(2).map(arg=>arg.slice(2).split('=')))
const spacing=Number(args.step??1),output=args.output??'../support24.json'
if(!(spacing>0&&spacing<=1))throw new Error('Step spacing must be between 0 and 1 m')
const read=name=>gunzipSync(readFileSync('dist/'+name+'.bin'))
function terrain(name){
 const b=read(name)
 return new Int16Array(b.buffer,b.byteOffset,b.length/2)
}
setTerrain(terrain('terrain'))
setRegionalTerrain(terrain('regional-terrain'))
const data=JSON.parse(read('kowloon')),region=JSON.parse(read('regional-roads'))
for(const key of ['roads','signals','bans'])data[key]=data[key].concat(region[key])
const net=network(data),joints=deckJoints(net),model=new Object3D()
const specs=(args.vehicles??'taxi,bus').split(',').map(id=>{
 const spec=fleet.find(s=>s.id===id)
 if(!spec)throw Error('Unknown vehicle '+id)
 return spec
})
const picks=new Set((args.ways??'').split(',').filter(Boolean).map(Number))
const selected=r=>!r.tunnel&&(picks.size?picks.has(r.id):r.deck||/\bFlyover\b/i.test(r.en)||r.en==='Ap Lei Chau Bridge')
// The scene is deliberately empty. This pass isolates the real swept motion,
// tyre state, chassis seating and selected grade from fixed scene obstacles.
const contact=contactWorld(new Group(),makeVehicle('player'),{heightAt:()=>0})
const coverage=()=>({ways:0,spans:0,metres:0,laneMetres:0,poses:0,directionalLanes:0})
const report={spacing,vehicles:specs.map(s=>s.id),core:coverage(),regional:coverage(),
 errors:{},limits:{floor:.18,seatDrop:.40},terrainOverlaps:0,maxTerrainOverlap:0,failures:[]}
const failed=new Map()
function failure(type,r,e,lane,spec,i,p,value,extra){
 report.errors[type]=(report.errors[type]||0)+1
 const key=[type,r.id,e.id,lane,spec.id].join('/')
 let result=failed.get(key)
 if(!result){
  result={type,way:r.id,name:r.en,regional:!!r.regional,edge:e.id,lane,vehicle:spec.id,
   t:i,x:p.x,z:p.z,value,count:0,...extra}
  failed.set(key,result)
 }
 result.count++
 if(Math.abs(value)>Math.abs(result.value)){
  Object.assign(result,{value,t:i,x:p.x,z:p.z,...extra})
 }
}

function laneOffsets(r,reverse){
 const {lanes,forward}=laneLayout(r)
 const off=i=>r.w*((i+.5)/lanes-.5)
 if(lanes===1)return [0]
 if(r.one)return Array.from({length:lanes},(_,i)=>off(i))
 return reverse?Array.from({length:lanes-forward},(_,i)=>off(lanes-1-i)):
  Array.from({length:forward},(_,i)=>off(i))
}
function continuation(e,end){
 const own=end?e.after:e.before
 if(own)return own
 const link=end?e.supportAfter:e.supportBefore
 if(!link)return
 // The geometric support can be registered in either edge direction.
 return end?(link.a===e.b?link:link.rev):(link.b===e.a?link:link.rev)
}
for(const r of data.roads){
 if(!selected(r))continue
 const c=r.regional?report.regional:report.core
 const profile=r.deck&&sections(r,net,joints)
 const spans=[]
 for(let i=1;i<r.p.length;i++){
  const a=net.nodes.get(r.p[i-1].join(',')),b=net.nodes.get(r.p[i].join(','))
  const e=a.out.find(e=>e.r===r&&e.b===b)
  if(!e)continue
  const at=profile?deckSpan(r,i,profile):null
  spans.push({e,at})
  c.metres+=e.len
  c.spans++
 }
 if(!spans.length)continue
 c.ways++
 for(const reverse of r.one?[false]:[false,true]){
  const direction=reverse?'reverse':'forward'
  const ordered=reverse?[...spans].reverse():spans
  for(const [index,off] of laneOffsets(r,reverse).entries()){
   const lane=direction+':'+index
   c.directionalLanes++
   const runs=specs.map(spec=>({spec,state:null}))
   for(const {e:canonical,at} of ordered){
    const e=reverse?canonical.rev:canonical
    c.laneMetres+=e.len
    // Sample the rendered lane alignment across the entire span. The
    // heading eases through bends to preserve the actual axle sweep.
    const count=Math.ceil(e.len/spacing),before=continuation(e,false),after=continuation(e,true)
    const easing=Math.min(2.4,e.len*.5)
    for(let j=0;j<=count;j++){
     const t=j/count,station=t*e.len
     const ang=e.ang+(before?wrap(before.ang-e.ang)*.5*Math.max(0,1-station/easing):0)+
      (after?wrap(after.ang-e.ang)*.5*Math.max(0,1-(e.len-station)/easing):0)
     const [x,y,z]=at?at(reverse?1-t:t,off):[
      e.a.x+e.dx*station+e.dz*off,0,e.a.z+e.dz*station-e.dx*off]
     const expected=at?y-.012:height(x,z)
     const overlap=height(x,z)-expected
     if(overlap>.06){
      report.terrainOverlaps++
      report.maxTerrainOverlap=Math.max(report.maxTerrainOverlap,overlap)
     }
     const choices=new Map()
     for(const run of runs){
      const {spec,state}=run
      const p=state??{e:before||e,spec,len:spec.len,v:8,side:0,spin:0}
      const previous=state?{x:p.x,z:p.z,ang:p.ang}:null
      Object.assign(p,{x,z,ang})
      const from=p.e
      if(!choices.has(from))choices.set(from,atLevel(net,p,from,net.driveable(x,z,from),previous))
      const q=choices.get(from)
      p.e=q?.e??from
      const actual=floorFor(p.e)(x,z),delta=actual-expected
      const dt=previous?Math.hypot(x-previous.x,z-previous.z)/8:1/90
      if(previous)contact.move(p,previous,false,dt)
      const altitude=seat(model,p,false)
      p.grade=incline(p,floorFor(p.e),6)
      const own=floorFor(e)(x,z)
      if(Math.abs(own-expected)>report.limits.floor)
       failure('spanFloor',r,e,lane,spec,station,p,own-expected)
      if(!q||Math.abs(delta)>report.limits.floor)
       failure('selectedFloor',r,e,lane,spec,station,p,delta,{selected:p.e.r.id})
      if(altitude<expected-report.limits.seatDrop||!Number.isFinite(p.grade))
       failure('chassisSupport',r,e,lane,spec,station,p,altitude-expected,{selected:p.e.r.id})
      run.state=p
      c.poses++
     }
    }
   }
  }
 }
}
report.failures=[...failed.values()]
writeFileSync(output,JSON.stringify(report,null,2)+'\n')
console.log(JSON.stringify({...report,failures:report.failures.length}))
process.exitCode=failed.size?1:0
