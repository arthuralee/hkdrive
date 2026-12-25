import assert from 'node:assert/strict'
import {network} from './net.js'
import data from './data.json' with {type:'json'}
import {phase} from './signals.js'
const net=network(data),find=(x,z,ang=0,name='Nathan Road')=>net.nearest(x,z,ang,e=>e.r.en===name,net.links)
const follows=(a,b)=>{
 let r=net.route(a,b)
 assert.ok(r,'no through route')
 for(let i=1;i<r.path.length;i++){
  const prev=r.path[i-1],next=r.path[i]
  assert.equal(prev.b,next.a)
  assert.ok(net.options(prev).includes(next))
 }
 console.log(a.e.r.en,b.e.r.en,Math.round(r.len)+' m',[...new Set(r.path.map(e=>e.r.name))].join(', '))
 return r
}
for(let [a,b] of [[find(239,1680),find(-218,-1780)],[find(-208,-1780,Math.PI),find(248,1680,Math.PI)]]){
 const r=follows(a,b);assert.ok(r.len>3450&&r.len<3550)
 assert.ok(r.path.every(e=>e.r.en==='Nathan Road'))
}
let spawn=find(-111,-1409,Math.PI)
for(let [name,x,z] of [['Salisbury Road',182,1692],['Argyle Street',-158,-995],['Temple Street',-6,424],['Canton Road',-120,1399],['Mody Road',507,1416],['Prince Edward Road West',-161,-1530],['Granville Road',365,1126]]){
 let q=find(x,z,null,name);follows(spawn,q)
}
for(let t=0;t<64;t+=.25)assert.ok(!phase(false,t)||!phase(true,t))
assert.ok(data.signals.length>=640)
assert.ok(data.roads.every(r=>r.p.length>=2&&r.w>0))
console.log(data.roads.length+' ways, '+new Set(data.roads.map(r=>r.en).filter(Boolean)).size+' named streets, '+data.buildings.length+' footprints')
