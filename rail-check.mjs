import {auditNetwork} from './audit-network.mjs'
import {deckJoints,sections,deckSpan} from './deck-joins.js'
import {regionalDecks} from './decks.js'
import {adjoiningDecks,edgeState} from './deck-edges.js'
import {writeFileSync} from 'node:fs'
import {Group} from 'three'
import assert from 'node:assert/strict'
const {data,net}=auditNetwork(),joints=deckJoints(net)
// Allow fast retests of every arm of a lane transition. The edge
// classifier still uses all road surfaces and heights in the full map.
const subset=process.argv.includes('--transitions')
let scope=subset?{...data,roads:data.roads.filter(r=>r.transition||r.throats)}:data
if(process.argv.includes('--cotton')){
 const {cottonRoute,adjacentWays}=await import('./cotton-route.mjs')
 const ids=new Set([...adjacentWays,...cottonRoute(net,true).spans.filter(s=>s.d<1450).map(s=>s.e.r.id)])
 scope={...data,roads:data.roads.filter(r=>ids.has(r.id))}
}
const world=new Group()
const file=process.argv[2]||'../rails24.json'
let road,section
const totals={spans:0,stations:0,grade:0,merge:0,rail:0,missing:0,locations:[]}
const results=[]
// Cast a horizontal ray at two heights against only this span's solid beam
// triangles. Float-round every vertex exactly as the WebGL upload does.
function hit(vertices,first,x,y,z,dx,dz){
 for(let i=first;i<vertices.length;i+=18){
  const ax=Math.fround(vertices[i]),ay=Math.fround(vertices[i+1]),az=Math.fround(vertices[i+2])
  const bx=Math.fround(vertices[i+6]),by=Math.fround(vertices[i+7]),bz=Math.fround(vertices[i+8])
  const cx=Math.fround(vertices[i+12]),cy=Math.fround(vertices[i+13]),cz=Math.fround(vertices[i+14])
  if(y<Math.min(ay,by,cy)||y>Math.max(ay,by,cy))continue
  const a=dz*(ax-x)-dx*(az-z),b=dz*(bx-x)-dx*(bz-z),c=dz*(cx-x)-dx*(cz-z)
  if(Math.min(a,b,c)>.002||Math.max(a,b,c)<-.002)continue
  const det=(by-cy)*(a-c)+(c-b)*(ay-cy)
  if(Math.abs(det)<1e-10)continue
  const u=((by-cy)* -c+(c-b)*(y-cy))/det,v=((cy-ay)* -c+(a-c)*(y-cy))/det
  if(u<-.002||v<-.002||u+v>1.002)continue
  const distance=dx*(u*ax+v*bx+(1-u-v)*cx-x)+dz*(u*az+v*bz+(1-u-v)*cz-z)
  if(distance>=-.65&&distance<=.08)return true
 }
 return false
}
function audit(){}
audit.span=(r,i,vertices,first)=>{
 if(road!==r){road=r;section=sections(r,net,joints)}
 const at=deckSpan(r,i,section),[mx,,mz]=at(.5,0),other=adjoiningDecks(net,joints,r,i,at,net.around(mx,mz))
 const length=section.lengths[i]-section.lengths[i-1]
 totals.spans++
 for(const side of [-1,1]){
  const lat=(r.w*.5+.34)*side,a=at(0,lat),b=at(1,lat)
  const count=Math.ceil(Math.max(length,Math.hypot(a[0]-b[0],a[2]-b[2])))
  for(let j=0;j<count;j++){
   const t=(j+.5)/count
   const state=edgeState(at,other,r,side,t)
   totals.stations++;totals[state]++
   if(state!=='rail')continue
   const [x,y,z]=at(t,lat),[cx,,cz]=at(t,0)
   const l=Math.hypot(x-cx,z-cz),dx=(x-cx)/l,dz=(z-cz)/l
   if(hit(vertices,first,x,y+.18,z,dx,dz)&&hit(vertices,first,x,y+.63,z,dx,dz))continue
   totals.missing++
   totals.locations.push([r.id,i,side,+(section.lengths[i-1]+t*length).toFixed(2),+x.toFixed(2),+z.toFixed(2),r.en])
  }
 }
}
for(const regional of [false,true]){
 const run=regionalDecks(world,scope,net,regional,audit)
 run.auditAll()
 run.dispose()
 console.log(regional?'all':'core',JSON.stringify({...totals,locations:totals.locations.slice(0,2)}))
 writeFileSync(file,JSON.stringify(totals))
}
assert.equal(totals.spans,scope.roads.reduce((n,r)=>n+(r.deck?r.p.length-1:0),0))
assert.equal(totals.missing,0)
