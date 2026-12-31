import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {auditNetwork} from './audit-network.mjs'
import {deckJoints,deckSpan,sections} from './deck-joins.js'
import {adjoiningDecks,edgeState} from './deck-edges.js'
import {laneAxis,widening} from './lane-transitions.js'
const {net,data}=auditNetwork(),joints=deckJoints(net)
const counts={...data.laneStats,side:{left:0,right:0},types:{},source:{},laneEnds:0,stations:0,open:0,closed:0}
const rows=[]
function count(group,key){group[key]=(group[key]||0)+1}
const ends=new Map()
for(const r of data.roads)if(r.transition)for(const start of [true,false]){
 const p=r.p.at(start?0:-1),q=r.transition[start?'start':'end']
 if(q)ends.set(p.join()+':'+r.id,{r,q,start})
}
const rounded=x=>Math.round(x*100)/100
for(const {r,q,start} of ends.values()){
 if(!q.narrow)continue
 const p=r.p.at(start?0:-1),wide=ends.get(p.join()+':'+q.other)
 const type=r.tunnel||wide.r.tunnel?'tunnel':r.deck&&wide.r.deck?'flyover':r.deck||wide.r.deck?'landing':'street'
 const flip=start===wide.start?-1:1
 const s=start?0:r.transition.length,t=wide.start?0:wide.r.transition.length
 const side=q.side<0?'left':'right'
 count(counts.side,side);count(counts.types,type);count(counts.source,q.source)
 for(let i=0;i<q.lanes;i++){
  const u=((i+.5)/q.lanes-.5)*r.w
  const j=i+(q.side<0?1:0)
  const v=((j+.5)/(q.lanes+1)-.5)*wide.r.w*flip
  const a=laneAxis(r,s,u),b=laneAxis(wide.r,t,v)
  assert(Math.abs(a-b*flip)<1e-5,'lane discontinuity '+r.id)
  counts.laneEnds++
 }
 for(let d=0;d<=q.run;d+=.5){
  const station=s+(start?d:-d)
  for(const sign of [-1,1]){
   const edge=r.w/2+widening(r,station,sign)
   const center=sign*laneAxis(r,station,sign*r.w*(.5-.5/q.lanes))
   assert(edge-center>1.05,'lane escapes taper '+r.id)
  }
  counts.stations++
 }
 const row={id:r.id,wide:wide.r.id,name:r.en||wide.r.en||'',type,start,side,source:q.source,lanes:q.lanes,
  run:rounded(q.run),length:rounded(r.transition.length),wideLength:rounded(wide.r.transition.length),x:p[0],z:p[1],arms:q.arms}
 if(q.branch!=null){
  const fork=data.roads.find(a=>a.id===q.branch&&a.deck&&a.p.at(start?0:-1).join()===p.join())
  function opening(r,side){
   const sec=sections(r,net,joints),s=start?0:sec.lengths.at(-1)
   let open=0,run=0
   for(let i=1;i<r.p.length;i++){
    const a=sec.lengths[i-1],b=sec.lengths[i]
    if(start?a>18:s-b>18)continue
    const at=deckSpan(r,i,sec),[x,,z]=at(.5,0),other=adjoiningDecks(net,joints,r,i,at,net.around(x,z))
    const n=Math.ceil((b-a)*3)
    for(let j=0;j<n;j++){
     const f=(j+.5)/n,d=Math.abs(a+f*(b-a)-s)
     if(d>18)continue
     const state=edgeState(at,other,r,side,f)
     run=state==='rail'?0:run+(b-a)/n
     open=Math.max(run,open)
    }
   }
   return rounded(Math.min(open,18))
  }
  row.main=opening(r,q.side)
  row.slip=opening(fork,-q.side)
  row.branch=q.branch
  const open=row.open=Math.max(row.main,row.slip)
  if(open>=2)counts.open++
  else counts.closed++
 }
 rows.push(row)
}
assert.equal(rows.length,counts.matched)
if(counts.closed)process.exitCode=1
console.log(counts)
writeFileSync('../lane-results.json',JSON.stringify({counts,rows}))
