import assert from 'node:assert/strict'
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {unzipSync,zipSync} from 'fflate'
import {Group} from 'three'
import {surveyStream} from './survey-stream.js'
import {local,sheet,hkGrid,files,parse,range,source} from './survey-archive.js'
import {fit,footprint} from './survey-fit.js'
import {makeOcclusionAtlas} from './pilot-lighting.js'
import {network} from './net.js'
import {buildingClearance} from './building-clearance.js'
import {setTerrain} from './elevation.js'
import {regionalMap} from './regions.js'
import {prepareRuralBuildings} from './visual-rural.js'
import {corridorPose} from './corridors.js'
import {nathanFrontPlan} from './nathan-fronts.js'
import {corridorFrontPlan} from './corridor-fronts.js'
import {corridorBuildingExcluded} from './buildings.js'
import {omitKowloon} from './match-kowloon.js'
import {keepSouthBuilding} from './match-south.js'
import corridors from './corridors.json' with {type:'json'}
const bytes=f=>new Uint8Array(fs.readFileSync('dist/'+f))
const grid=gunzipSync(bytes('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const data=JSON.parse(gunzipSync(bytes('kowloon.bin')))
await regionalMap(data,async name=>bytes(name))
prepareRuralBuildings(data)
const net=network(data),clearance=buildingClearance(data.roads,net)
const sheets=new Set()
for(const b of data.buildings){
 const [x,z]=b.p[0],[e,n]=hkGrid(x,z),[X,Z]=local(e,n)
 assert(Math.hypot(X-x,Z-z)<.01)
 sheets.add(sheet(e,n))
}
assert.equal(sheet(834360,815848),'11-SW-8D')
assert.equal(sheet(835417,820141),'11-NW-19B')
assert.equal(sheet(834886,815525),'11-SW-14A')
console.log(data.buildings.length,'footprints,',sheets.size,'sheets, outside grid:',sheets.has(undefined))
const atlas=makeOcclusionAtlas(data.buildings)
function rolling(x,z){
 atlas.update(x,z)
 const {width,data:p}=atlas.texture.image
 const i=Math.floor(x/1.5),j=Math.floor(z/1.5)
 return p[(j+width*100)%width*width+(i+width*100)%width]
}
const nathan=JSON.parse(fs.readFileSync('pilot-data/nathan.json'))
const rows=JSON.parse(fs.readFileSync('pilot-data/local.json')).concat(nathan)
const expanded=JSON.parse(fs.readFileSync('pilot-data/corridors.json'))
const allRows=rows.concat(expanded)
const archives=new Map()
for(const field of [0,1])assert.equal(new Set(allRows.map(row=>row[field])).size,allRows.length)
let photos=0,tri=0
for(const [k,id,,,,,bundle] of allRows){
 const b=data.buildings[k],a=footprint(b)
 if(bundle&&!archives.has(bundle))archives.set(bundle,unzipSync(bytes('pilot-data/nathan/'+bundle+'.bin')))
 const file=bundle?archives.get(bundle)[id+'.bin']:bytes('pilot-data/local/'+id+'.bin')
 assert(file,'Missing model '+id)
 const unpacked=unzipSync(file)
 const model=parse(new Map(Object.entries(unpacked)),id)
 assert(fit(model,a,net,clearance),id+' intersects a road or misses its footprint')
 for(const part of model.result){
  for(const index of part.idx)assert(index*3<part.v.length)
  assert(part.v.every(Number.isFinite)&&part.uv.every(Number.isFinite))
  assert.equal(String.fromCharCode(...part.image.slice(8,12)),'WEBP')
  photos++;tri+=part.idx.length/3
 }
 const p=b.p[0]
 assert(rolling(...p)>0)
 if(k===rows[0][0]){
  const packed=zipSync(Object.fromEntries(Object.entries(unpacked).map(([name,d])=>['BUILDING/'+id+'/'+name,d])))
  assert.equal(parse(files(packed,id),id).base,model.base)
  assert.throws(()=>files(packed,'B00000000000000000'))
 }
}
assert.equal(rolling(-32000,10000),0)
archives.clear()
console.log(allRows.length,'local survey matches,',photos,'texture references,',tri,'triangles checked')
const world=new Group(),hidden=new Set()
let near=[],dispose=0
const city={nearbyBuildings:()=>near,replaceBuilding(b,off){if(off)hidden.add(b);else hidden.delete(b);return true}}
globalThis.createImageBitmap=async()=>({width:448,height:448,close(){dispose++}})
globalThis.fetch=async f=>new Response(bytes(f))
const s=surveyStream({world,city,net,clearance,buildings:data.buildings,compact:true,changed(){}})
for(const [k,id,key,road,x,z,bundle] of rows){
 // Exercise each archive entry on a cold approach. At +95 m some
 // samples are outside the corridor and can lose a full-cache tie.
 near=[];s.update(19900,-17000,true)
 near=[data.buildings[k]]
 await s.settled(x+95,z)
 assert(hidden.has(near[0])&&hidden.size===world.children.length&&hidden.size===1,id)
}
near=[];s.update(19900,-17000)
assert.equal(hidden.size,0)
assert.equal(s.stats.installed,s.stats.evicted)
assert.equal(s.stats.nathan,nathan.length)
near=nathan.map(([k])=>data.buildings[k])
const seen=new Set()
for(let m=0;m<=500;m+=25){
 await s.settled(-23-.19*m,-780-.981*m,-.19)
 assert.equal(hidden.size,world.children.length)
 assert(hidden.size<=11)
 for(const b of hidden)seen.add(b)
}
assert(seen.size>=30,'Missing compact survey coverage')
near=[];s.update(19900,-17000,true)
assert.equal(s.stats.installed,s.stats.evicted)
assert.equal(s.stats.failed+s.stats.rejected,0)
console.log(seen.size,'unique models on the northbound compact pass')
assert(dispose>=rows.length)
console.log(s.stats,dispose,'texture releases')
const omitted=omitKowloon(data)
const primary=new Set(nathanFrontPlan(data).map(f=>f.raw))
const exclusions={exclude:b=>primary.has(b)||omitted.has(b)||corridorBuildingExcluded(b)||(!b.regional&&!keepSouthBuilding(b))}
const plan=corridorFrontPlan(data,exclusions)
assert(data.corridorIndex,'Rebuild to include the street planner index')
const unfiltered=corridorFrontPlan({...data,corridorIndex:null},exclusions)
assert.deepEqual(plan.summary,unfiltered.summary)
assert.deepEqual([...plan.covered.keys()].map(b=>b.p[0]),[...unfiltered.covered.keys()].map(b=>b.p[0]))
const signature=({index,edge,corridor,depth,projection,units})=>[index,edge,corridor.id,depth,projection,units]
assert.deepEqual(plan.fronts.map(signature),unfiltered.fronts.map(signature))
const districts=new Set(corridors.map(r=>r.district))
assert.equal(new Set(corridors.map(r=>r.id)).size,corridors.length)
assert(districts.size>=15&&!districts.has(undefined))
assert(new Set(plan.fronts.map(f=>f.architecture.id)).size>150)
assert(plan.fronts.every(f=>!primary.has(f.raw)&&f.projection>=.2&&f.projection<=1.21))
assert(plan.fronts.every(f=>f.units.every(({l,r,en,zh})=>r>l&&l>=0&&r<=f.width+.001&&(en||zh))))
assert(Object.values(plan.summary).every(s=>s.faces&&s.shops))
assert(plan.covered.size>=2400&&plan.fronts.some(f=>f.raw.regional))
console.log(districts.size,'districts,',plan.covered.size,'distinct buildings,',plan.fronts.length,'fronts')
assert(plan.fronts.every(f=>f.units.length&&f.top>f.y&&Number.isFinite(f.top)))
console.log('Street planner coverage',JSON.stringify(plan.summary))
const corridorWorld=new Group(),covered=new Set(),hybrids=new Set()
const corridorBuildings=expanded.map(([k])=>data.buildings[k])
const cutoff=b=>plan.surveyCutoffs.get(b)
const corridorCity={
 nearbyBuildings:()=>corridorBuildings,
 surveyCutoff:cutoff,
 replaceBuilding(b,off,seam){
  if(off){assert.equal(seam,cutoff(b));hidden.add(b)}
  else assert(hidden.delete(b))
  return true
 }
}
const corridorStream=surveyStream({
 world:corridorWorld,city:corridorCity,net,clearance,buildings:data.buildings,compact:true,nathanOnly:true,
 changed({b},group){
  if(!group)return
  covered.add(b)
  const seam=cutoff(b)
  if(seam===undefined)return
  for(const mesh of group.children){
   const {index,attributes}=mesh.geometry
   assert(index.array.every(i=>attributes.position.getY(i)+group.position.y>=seam-.0001))
  }
  hybrids.add(b)
 }
})
let metres=0,peak=0
for(const {id,name,lines} of corridors){
 const line=lines[0]
 const length=line.slice(1).reduce((total,[x,z],i)=>total+Math.hypot(x-line[i][0],z-line[i][1]),0)
 metres+=length
 const count=Math.ceil(length/20)
 for(let i=0;i<=count;i++){
  const pose=corridorPose(net,id,length*i/count)
  assert(pose,'Missing driving pose for '+name+' at station '+length*i/count)
  await corridorStream.settled(pose.x,pose.z,pose.ang)
  assert.equal(hidden.size,corridorWorld.children.length)
  peak=Math.max(peak,hidden.size)
  assert(hidden.size<=11)
 }
 await corridorStream.settled(19900,-17000)
 assert.equal(hidden.size,0)
}
assert(metres>=35000&&metres<=50000)
const missing=expanded.filter(([k])=>!covered.has(data.buildings[k]))
assert.deepEqual(missing.map(r=>r[1]),[],'Survey models missed by compact drive')
assert(expanded.length>=32)
assert.equal(hybrids.size,plan.surveyCutoffs.size)
assert.equal(covered.size,expanded.length)
assert(hybrids.size>=23,'Missing planned storefront and survey seams')
assert.equal(corridorStream.stats.failed+corridorStream.stats.rejected,0)
assert.equal(corridorStream.stats.installed,corridorStream.stats.evicted)
console.log(metres.toFixed(1),'metres surveyed,',covered.size,'models,',hybrids.size,'storefront seams,',peak,'peak compact models')
globalThis.fetch=async()=>new Response(null,{status:200})
await assert.rejects(range(source('11-NW-19B'),1,5))
const [k,id,key,road,x,z]=rows[0]
near=[data.buildings[k]]
await s.settled(x+95,z)
assert.equal(hidden.size,0)
assert.equal(s.stats.failed,1)
console.log('Full sheet refusal, stale entry and fallback checks passed')
