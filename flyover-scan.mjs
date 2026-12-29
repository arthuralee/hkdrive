// Scan the full fitted map, including all streaming regions, before picking
// camera positions. This checks for unwanted rails as well as missing ones.
import {auditNetwork} from './audit-network.mjs'
import {deckJoints,sections,deckSpan} from './deck-joins.js'
import {adjoiningDecks,edgeState} from './deck-edges.js'
import {floorFor} from './decks.js'
import {writeFileSync} from 'node:fs'
const {net,data}=auditNetwork(),joints=deckJoints(net)
const spikes=[],pinches=[],intrusions=new Map(),forks=[]
const round=x=>+x.toFixed(3)
const id=r=>r.id
const dot=(a,b)=>a.dx*b.dx+a.dz*b.dz
const roads=data.roads.filter(r=>r.deck)
let metres=0,checks=0
const loc=n=>[round(n.x),round(n.z)]
for(const [n,legs] of joints.legs){
 if(legs.length>2)forks.push({at:loc(n),ids:legs.map(l=>id(l.e.r))})
 if(legs.length!==2||dot(...legs)>-.75||n.atGrade)continue
 const [a,b]=legs.map(({e})=>e),diff=Math.abs((a.a===n?1:-1)*a.slope+(b.a===n?1:-1)*b.slope)
 if(diff>.20)spikes.push({at:loc(n),name:a.r.en||b.r.en,ids:[...new Set([a.r.id,b.r.id])],jump:round(diff)})
}
for(const r of roads){
 const S=sections(r,net,joints),last=S.nodes.length-1
 const length=S.lengths[last]
 metres+=length
 if(r.one&&length<=32){
  const through=[0,last].map(i=>{
   const n=S.nodes[i],legs=joints.legs.get(n)
   const current=legs.find(l=>l.e.r===r)
   return legs.find(l=>l.e.r.one&&l.e.r!==r&&(l.e.a===n)===!!i&&dot(l,current)<-.89&&l.e.r.lanes>=r.lanes+2)?.e.r
  })
  if(through.every(Boolean))pinches.push({at:loc(S.nodes[0]),name:r.en,ids:[through[0].id,r.id,through[1].id],widths:[through[0].w,r.w,through[1].w],length:round(length)})
 }
 for(let i=1;i<=last;i++){
  const at=deckSpan(r,i,S),[mx,,mz]=at(.5,0),around=net.around(mx,mz,Math.ceil(((S.lengths[i]-S.lengths[i-1])*0.5+20)/40))
  const near=adjoiningDecks(net,joints,r,i,at,around)
  const d=S.lengths[i]-S.lengths[i-1]
  for(const s of [-1,1]){
   const u=s*(r.w/2+.16),a=at(0,u),b=at(1,u)
   const count=Math.ceil(Math.max(d,Math.hypot(a[0]-b[0],a[2]-b[2])))
   const candidates=around.filter(e=>e.r.deck&&e.r!==r&&(!e.rev||e.id<e.rev.id)&&
    Math.abs((mx-e.a.x)*e.dz-(mz-e.a.z)*e.dx)<r.w+e.r.w*.5+d+4)
   for(let j=0;j<count;j++){
    const t=(j+.5)/count
    checks++
    if(!candidates.length||edgeState(at,near,r,s,t)!=='rail')continue
    const [x,y,z]=at(t,u)
    for(const e of candidates){
     const dx=x-e.a.x,dz=z-e.a.z,v=dx*e.dx+dz*e.dz
     if(v<0||v>e.len)continue
     const lat=dx*e.dz-dz*e.dx
     if(Math.abs(lat)>e.r.w*.5+.25)continue
     const dy=y-floorFor(e)(x,z)
     if(dy<-.95||dy>1.85)continue
     let err=Infinity,lane
     for(let k=0;k<e.r.lanes;k++){
      const offset=e.r.one?net.lane(e,k,v,true):e.r.w*(.5-(k+.5)/e.r.lanes)
      if(Math.abs(lat-offset)<err){err=Math.abs(lat-offset);lane=k}
     }
     if(err>1.14)continue
     const key=[e.r.id,r.id,lane,s].join('/')
     let row=intrusions.get(key)
     if(!row)intrusions.set(key,row={way:e.r.id,rail:r.id,name:e.r.en||r.en,lanes:e.r.lanes,lane,side:s,n:0,dist:Infinity})
     row.n++
     if(row.dist>err)Object.assign(row,{dist:round(err),at:loc({x,z}),dy:round(dy)})
    }
   }
  }
 }
}
const hits=[...intrusions.values()].sort((a,b)=>b.n-a.n)
spikes.sort((a,b)=>b.jump-a.jump)
const counts={decks:roads.length,metres:Math.round(metres),checks,forks:forks.length,spikes:spikes.length,pinches:pinches.length,hits:hits.length,ways:new Set(hits.map(h=>h.way)).size}
writeFileSync(process.argv[2]||'../scan.json',JSON.stringify({counts,hits,spikes,pinches,forks}))
console.log(counts)
