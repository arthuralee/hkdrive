// Probe the streamed wearing surface and the same cuts used by the street
// renderer at intervals of one metre or less along all deck spans.
import {Group} from 'three'
import {auditNetwork} from './audit-network.mjs'
import {height} from './elevation.js'
import {deckJoints,deckSpan,sections} from './deck-joins.js'
import {regionalDecks} from './decks.js'
import {rampOpenings,registerNetwork} from './ramp-openings.js'
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'

const {data,net}=auditNetwork()
const openings=rampOpenings(data),joints=deckJoints(net)
const report={spans:0,checks:0,terrain:0,sidewalk:0,grass:0,covered:0,misses:0,locations:[],lowerSurfacePreserved:false}
const layouts=new WeakMap()
function probe(cuts,x,y,z,asphalt){
 const k=.00001
 let left=false
 cuts.clip([[x-k,y,z-k],[x+k,y,z-k],[x,y,z+k]],piece=>{
  const [a]=piece
  for(let i=2;i<piece.length;i++){
   const b=piece[i-1],c=piece[i]
   left||=Math.abs((b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]))>1e-14
  }
 },0,asphalt)
 return left
}
function audit(r,i,top,start){
 if(!layouts.has(r))layouts.set(r,sections(r,net,joints))
 const section=layouts.get(r),at=deckSpan(r,i,section)
 const count=Math.ceil(section.lengths[i]-section.lengths[i-1])
 const triangles=[]
 for(let k=start;k<top.length;k+=18){
  const p=[0,6,12].map(j=>top.slice(k+j,k+j+3).map(Math.fround))
  const [a,b,c]=p,bx=b[0]-a[0],bz=b[2]-a[2],cx=c[0]-a[0],cz=c[2]-a[2]
  const det=bx*cz-bz*cx
  if(Math.abs(det)>1e-9)triangles.push({a,bx,bz,cx,cz,det,by:b[1]-a[1],cy:c[1]-a[1]})
 }
 report.spans++
 for(let j=0;j<count;j++)for(const offset of [-.49,-.25,0,.25,.49]){
  const t=(j+.5)/count,[x,design,z]=at(t,offset*r.w)
  let y
  for(const {a,bx,bz,cx,cz,det,by,cy} of triangles){
   const ax=x-a[0],az=z-a[2],v=(ax*cz-cx*az)/det,w=(bx*az-ax*bz)/det
   if(v< -1e-7||w< -1e-7||v+w>1.0000001)continue
   const candidate=a[1]+v*by+w*cy
   if(y===undefined||Math.abs(candidate-design)<Math.abs(y-design))y=candidate
  }
  report.checks++
  if(y===undefined){
   report.misses++
   if(report.locations.length<100)report.locations.push([r.id,i,t,offset,x,z,null,'missing deck'])
   continue
  }
  const ground=height(x,z)
  for(const [category,h] of [['terrain',ground],['sidewalk',ground+.135],['grass',ground+.145]]){
   if(h<=y+.001)continue
   if(h>=y+5.249){report.covered++;continue}
   report[category]++
   if(!probe(openings,x,h,z,category==='terrain')){
    if(!report.lowerSurfacePreserved&&category==='terrain'&&h-y>.1){
     const single={roads:[r]}
     registerNetwork(single,net)
     const cuts=rampOpenings(single)
     if(!probe(cuts,x,h,z,true))report.lowerSurfacePreserved=probe(cuts,x,y-.08,z,true)&&probe(cuts,x,y-.08,z,false)
    }
    continue
   }
   if(report.locations.length<100)report.locations.push([r.id,i,+t.toFixed(3),offset,+x.toFixed(2),+z.toFixed(2),+(h-y).toFixed(3),category])
   report.misses++
  }
 }
}
for(const regional of [false,true]){
 const world=new Group(),decks=regionalDecks(world,data,net,regional,null,audit)
 decks.auditAll()
 decks.dispose()
}
console.log({...report,locations:report.locations.slice(0,5)})
writeFileSync(process.argv[2]||'../terrain24.json',JSON.stringify(report,null,2)+'\n')
assert.equal(report.misses,0)
assert(report.lowerSurfacePreserved,'Terrain cuts must preserve lower surfaces')
