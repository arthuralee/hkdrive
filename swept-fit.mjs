// Fit the physical shoulder around bus overhang on sharp bends. Input is
// the unchanged contact-replay trace including the actual hit triangles.
import fs from 'node:fs'
import {fleet} from './fleet.js'
import {auditNetwork} from './audit-network.mjs'
import {sections,deckJoints,deckSpan} from './deck-joins.js'
import {shoulders} from './swept-shoulders.js'
const {data,net}=auditNetwork(),joints=deckJoints(net)
const roads=Map.groupBy(data.roads.filter(r=>r.deck),r=>r.id)
const updates={}
for(const h of JSON.parse(fs.readFileSync(process.argv[2]))){
 if(h.kind!=='rail'||h.other!==h.id)continue
 const distance=r=>Math.min(...r.p.map(([x,z])=>Math.hypot(x-h.x,z-h.z)))
 const r=roads.get(h.other).sort((a,b)=>distance(a)-distance(b))[0],sec=sections(r,net,joints)
 const [x,,z]=h.triangle.reduce((a,p)=>p.map((n,i)=>n/3+a[i]),[0,0,0])
 let best=Infinity,hit
 for(let j=1;j<r.p.length;j++)for(const side of [-1,1]){
  const pt=deckSpan(r,j,sec),s=side*(r.w/2+.06)
  const [a,,b]=pt(0,s),[c,,d]=pt(1,s)
  const dx=c-a,dz=d-b,L=Math.hypot(dx,dz)
  const along=Math.max(0,Math.min(L,((x-a)*dx+(z-b)*dz)/L))
  const dist=Math.hypot(x-a-along*dx/L,z-b-along*dz/L)
  if(dist<best){best=dist;hit={a,b,dx:dx/L,dz:dz/L,j,side}}
 }
 const {a,b,dx,dz,j,side}=hit,{width,len}=fleet.find(s=>s.id===h.vehicle)
 const s=Math.sin(h.ang),c=Math.cos(h.ang)
 const space=side*((h.x-a)*dz-(h.z-b)*dx)
 const sweep=(Math.abs(s*dz+c*dx)*len+Math.abs(c*dz-s*dx)*width)/2
 const extra=Math.max(.12,sweep-space+.12)
 for(let i=0;i<r.p.length;i++){
  const taper=Math.max(0,sec.lengths[j-1]-sec.lengths[i],sec.lengths[i]-sec.lengths[j])*.23
  const w=Math.min(2.4,extra+sec.flare[i][side>0?1:0]-taper)
  if(w<.03)continue
  const [u,v]=sec.normals[i],key=r.p[i].join(',')
  const entries=updates[key]??=structuredClone(shoulders[key]||[])
  const item=entries.find(([x,z])=>side*(x*u+z*v)>.85)
  if(item)item[2]=Math.max(item[2],+w.toFixed(2))
  else entries.push([+(u*side).toFixed(4),+(v*side).toFixed(4),+w.toFixed(2)])
 }
}
Object.assign(shoulders,updates)
console.log('updated',Object.keys(updates).length,'total',Object.keys(shoulders).length)
fs.writeFileSync('swept-shoulders.js','// Paved edge offsets in metres from swept-fit.mjs.\nexport const shoulders={\n'+Object.keys(shoulders).sort().map(k=>JSON.stringify(k)+':'+JSON.stringify(shoulders[k])).join(',\n')+'\n}\n')
