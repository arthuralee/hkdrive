// Widen the outside paved edge at joins where a swept vehicle corner
// touches the end of a neighbouring parapet. Preserve the route axes.
import {auditNetwork} from './audit-network.mjs'
import {deckJoints} from './deck-joins.js'
import fs from 'node:fs'
const {net,data}=auditNetwork(),{legs}=deckJoints(net)
const joins=JSON.parse(fs.readFileSync(process.argv[2]))
const widths=new Map(),roads=Map.groupBy(data.roads.filter(r=>r.deck),r=>r.id)
for(const h of joins){
 if(h.kind!=='rail')continue
 const [x,,z]=h.triangle.reduce((a,p)=>p.map((n,i)=>n/3+a[i]),[0,0,0])
 const r=roads.get(h.other).flatMap(r=>r.p.map(p=>net.nodes.get(String(p))))
 const d=n=>Math.hypot(n.x-x,n.z-z)
 const root=r.sort((a,b)=>d(a)-d(b))[0]
 if(!root||d(root)>12)continue
 let queue=[[root,Number(process.argv[3])||1.2]]
 for(const [n,width] of queue){
  const k=n.x+','+n.z
  if(width<.03||widths.get(k)>=width)continue
  widths.set(k,width)
  for(const {e} of legs.get(n)||[])queue.push([e.a===n?e.b:e.a,width-e.len*.21])
 }
}
fs.writeFileSync('merge-aprons.js','// Tapered shoulder extensions at elevated lane splits in metres.\nexport const aprons='+JSON.stringify(Object.fromEntries([...widths].sort().map(([k,v])=>[k,+v.toFixed(2)])))+'\n')
console.log(widths.size)
