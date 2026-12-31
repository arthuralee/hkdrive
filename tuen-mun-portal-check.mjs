import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Raycaster,Scene,Vector3} from 'three'
import {contactWorld} from './contact.js'
import {setRegionalTerrain} from './elevation.js'
import {equip,fleet} from './fleet.js'
import {network} from './net.js'
import {buildCrossing} from './tunnel.js'
import {makePlayerVehicle} from './vehicles.js'

const read=name=>gunzipSync(readFileSync(new URL('./regional/'+name+'.bin',import.meta.url)))
const terrain=read('regional-terrain')
setRegionalTerrain(new Int16Array(terrain.buffer,terrain.byteOffset,terrain.length/2))
const regional=JSON.parse(read('regional-roads'))
const roadIds=[888702297,888702298,888702299,888702300,888688803,888688804]
const data={roads:regional.roads.filter(r=>roadIds.includes(r.id)),bans:[]}
const net=network(data,true)
const context=new Proxy({},{get:()=>()=>{}})
globalThis.document={createElement:()=>({getContext:()=>context})}

const scene=new Scene(),world=new Group()
scene.add(world)
const {update,hillside}=buildCrossing(scene,data,net)
const entry=net.links.find(e=>e.r.id===888702297)
const distant={...net.pose(entry,entry.len-120),e:entry}
update(distant,distant,world,{cars:[]})
// Only the projected openings belong in the outdoor view. Drawing the
// full linings here would put the bore above intersecting surface roads.
function assertPairedView(){
 const windows=world.userData.tunnelWindows
 assert.deepEqual(windows.map(w=>w.id).sort(),['region-54','region-59'])
 for(const w of windows){
  const bore=hillside.get(w.id)
  assert.equal(w.tube,bore.tube)
  assert(bore.portals.includes(w.end))
  assert(!w.tube.visible)
 }
}
assertPairedView()
const visit={...net.pose(entry,entry.len-5),e:entry}
update(visit,visit,world,{cars:[]})
const cutting=scene.getObjectByName('Tuen Mun paired portal and retaining walls')
assert(cutting?.visible)
assert.equal(world.userData.entrance?.id,'region-54')
assertPairedView()
for(const id of ['region-54','region-59']){
  const {tube,mouths}=hillside.get(id)
  assert(!tube.visible)
  assert.equal(mouths.children.length,1)
  assert.equal(mouths.children[0].visible,false)
}
scene.updateMatrixWorld(true)

const ray=new Raycaster()
function hit([x,y,z],direction,max=30){
  ray.far=max
  ray.set(cutting.localToWorld(new Vector3(x,y,z)),direction.transformDirection(cutting.matrixWorld))
  return ray.intersectObjects(cutting.children.filter(child=>child.userData.solid))[0]
}
assert.equal(hit([-.2,6.1,14],new Vector3(0,0,-1)).object.name,'Portal lintel')
assert.equal(hit([17.4,6.1,14],new Vector3(0,0,-1)).object.name,'Portal lintel')
assert.equal(hit([8,2,14],new Vector3(0,0,-1)).object.name,'Central pier')
assert.equal(hit([0,2,46],new Vector3(-1,0,0)).object.name,'Inbound retaining wall')
assert.equal(hit([17.4,2,46],new Vector3(1,0,0)).object.name,'Outbound retaining wall')
assert.equal(hit([0,3,14],new Vector3(0,0,-1),24),undefined)
assert.equal(hit([17.4,3,14],new Vector3(0,0,-1),24),undefined)

let clearance=0
for(const spec of fleet.filter(spec=>['taxi','bus'].includes(spec.id))){
  const player=makePlayerVehicle(spec.id)
  const collision=contactWorld(scene,player,{heightAt:()=>0})
  for(const edge of net.links){
    const closeA=Math.hypot(edge.a.x-entry.b.x,edge.a.z-entry.b.z)
    const closeB=Math.hypot(edge.b.x-entry.b.x,edge.b.z-entry.b.z)
    if(edge.r.tunnel&&Math.min(closeA,closeB)>24)continue
    const count=Math.ceil(edge.len/.8)
    for(let i=0;i<=count;i++){
      const t=edge.len*i/count
      const x=edge.a.x+edge.dx*t,z=edge.a.z+edge.dz*t
      if(Math.hypot(x-entry.b.x,z-entry.b.z)>90)continue
      collision.refresh(x,z,false,true,edge)
      for(let lane=0;lane<edge.r.lanes;lane++){
        const pose={...net.pose(edge,t,net.lane(edge,lane)),e:edge}
        equip(pose,spec)
        assert(!collision.blocked(pose,pose.x,pose.z,pose.ang,false),
          spec.id+' road '+edge.r.id+' lane '+lane+' at '+t.toFixed(2))
        clearance++
      }
    }
  }
}
assert(clearance>1000)
console.log('Both retained openings, both wing walls and',clearance,'taxi and bus clearance poses passed.')
