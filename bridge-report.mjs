import {auditSlabs} from './deck-shell-audit.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {Group} from 'three'
import {network} from './net.js'
import {setTerrain,height} from './elevation.js'
import {carriageways} from './decks.js'
import {deckJoints,sections,deckOffset} from './deck-joins.js'
import {inspectedStart} from './deck-starts.js'

const data=JSON.parse(readFileSync('data.json')),net=network(data)
const grid=gunzipSync(readFileSync('terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const audit=JSON.parse(readFileSync(process.argv[2]))
const tests=new Map(audit.ways.map(w=>[w.id,w]))
const edges=new Map()
const joints=deckJoints(net),seams=new Map(),pins=new Map()
let jointsChecked=0,levelJoins=0,maxStep=0
assert.equal(audit.processed,audit.tiles)
assert.equal(audit.obstructions,0)
assert.equal(audit.levelErrors,0)
assert(!audit.poseOnly&&audit.spacing<=.5)
for(const r of data.roads){
 if(!r.deck)continue
 const s=sections(r,net,joints)
 edges.set(r,{grade:0,merge:0,rail:0})
 for(const [i,p] of r.p.entries()){
  const n=net.nodes.get(p.join(','))
  if(n.atGrade||pins.has(n)){
   const step=Math.abs(r.y[i]-(n.atGrade?height(...p):pins.get(n)))
   maxStep=Math.max(maxStep,step);levelJoins++
   assert(step<.035,'step at '+p+' way '+r.id+' '+step)
  }
  pins.set(n,r.y[i])
  if(i!==0&&i!==r.p.length-1||!joints.ends.has(n))continue
  const dir=s.normals[i],width=s.widths[i]
  const q=[0,.06,.145,.34].map(offset=>{
   const u=deckOffset(r.w/2+offset,r.w/2,width)
   return [dir[0]*u,dir[1]*u]
  })
  const old=seams.get(n)
  if(old){
   const gap=Math.max(...q.map(([x,z],j)=>Math.min(
    Math.hypot(x-old[j][0],z-old[j][1]),Math.hypot(x+old[j][0],z+old[j][1]))))
   assert(gap<.001,'mitre at '+p)
   jointsChecked++
  }else seams.set(n,q)
 }
}
const world=new Group()
carriageways(world,data,net,(r,i,s,t,state,len)=>{edges.get(r)[state]+=len})
const shell=auditSlabs(world)
const list=[]
let rail=0,total=0
for(const r of data.roads){
 const test=tests.get(r.id)
 if(!r.deck&&test?.kind!=='flyover')continue
 assert(test?.samples>0&&Object.keys(test.lanes).length>=r.lanes,'lanes '+r.id)
 assert(inspectedStart(net,r.id)?.e.r===r)
 const length=r.p.slice(1).reduce((d,[x,z],i)=>d+Math.hypot(x-r.p[i][0],z-r.p[i][1]),0)
 const edge=edges.get(r)
 if(edge){
  assert(Math.abs(edge.grade+edge.merge+edge.rail-2*length)<.01)
  rail+=edge.rail;total+=length
 }
 const y=r.y||r.p.map(p=>height(...p))
 list.push({id:r.id,name:r.en,zh:r.zh,d:Math.round(length),kind:r.ramp?'Approach':r.deck?'Deck':'Surface',rail:edge?Math.round(edge.rail):null,
  lanes:r.lanes,poses:test.samples,issues:test.obstructions+test.levelErrors,
  line:r.p.flatMap(([x,z],i)=>[Math.round(x),Math.round(z),Math.round(y[i]*10)])})
}
console.log({jointsChecked,levelJoins,maxStep,spans:edges.size,total,rail,ways:list.length,samples:audit.samples,obstructions:audit.obstructions,levels:audit.levelErrors})
writeFileSync('bridge-report.json',JSON.stringify({list,shell,samples:audit.samples,obstructions:audit.obstructions,levels:audit.levelErrors,lower:audit.ways.filter(w=>w.kind==='lower').length,jointsChecked,levelJoins,maxStep,spans:edges.size,total,rail}))
