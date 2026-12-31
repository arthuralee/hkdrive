// Vertical control points for two complex intersections in the packed
// network. Heights are game-space fits in metres, not survey observations.
// Work on shared deck nodes before tyre support and render profiles bake.
export function tonkinGrades(net,legs){
 // Keep the six arms of the Tonkin Street West junction at the same
 // elevation wherever their paved widths overlap. A sloping cross street
 // otherwise puts the far parapet across the through lanes.
 const junction=net.nodes.get('-1868.61,-1998.77')
 if(junction&&legs.has(junction)){
  junction.fitted=12.65
  const pending=[junction],seen=new Set(pending)
  for(const n of pending)for(const {other} of legs.get(n)){
   if(other.atGrade||seen.has(other))continue
   seen.add(other)
   const d=Math.hypot(other.x-junction.x,other.z-junction.z)
   if(d>=48)continue
   const limit=.14*Math.max(0,d-13)
   const upper=junction.fitted+limit,lower=junction.fitted-limit
   other.fitted=Math.max(lower,Math.min(upper,other.fitted,n.fitted+.15*Math.hypot(n.x-other.x,n.z-other.z)))
   pending.push(other)
  }
 }
 // Use a common longitudinal grade where the eastbound slip merges
 // with the outside lane. The last 20 m overlap in plan.
 const merge=net.nodes.get('-1837.1,-1974.36')
 if(junction&&merge&&legs.has(merge)){
  const dx=merge.x-junction.x,dz=merge.z-junction.z
  for(const {edge} of legs.get(merge)){
   if(![263843978,295892919].includes(edge.r.id))continue
   for(const p of edge.r.p.slice(1,-1)){
    const n=net.nodes.get(p.join())
    const t=((n.x-junction.x)*dx+(n.z-junction.z)*dz)/(dx*dx+dz*dz)
    if(edge.r.id===263843978&&n.z<-1998)continue
    n.fitted=junction.fitted+(merge.fitted-junction.fitted)*Math.max(0,(t-.30)/.70)
   }
  }
 }
 // The rising left spur initially shares the Lin Cheung Road surface.
 const fork=net.nodes.get('-1902.4,-2022.11')
 const spur=legs.get(fork)?.find(l=>l.edge.r.id===295892925)?.edge.r
 if(spur)for(const point of spur.p.slice(1,-1)){
  const n=net.nodes.get(point.join())
  n.fitted=Math.min(n.fitted,fork.fitted+.16*Math.max(0,Math.hypot(n.x-fork.x,n.z-fork.z)-12))
 }
 // Keep the northbound merge level across the diagonal overlap too.
 const north=net.nodes.get('-1898.4,-1980.71')
 if(north&&legs.has(north)){
  const level=14.65
  for(const {edge} of legs.get(north)){
   if(![282868480,295892928].includes(edge.r.id))continue
   for(const point of edge.r.p){
    const n=net.nodes.get(point.join())
    const distance=Math.hypot(n.x-north.x,n.z-north.z)
    if(distance>=18||n.atGrade)continue
    const rise=Math.max(0,distance-10)*.135
    n.fitted=Math.max(level-rise,Math.min(level+rise,n.fitted))
   }
  }
 }
 // Recover the adjoining viaduct elevations over the full run to
 // the next joint. A hard cutoff at the intersection radius leaves a step.
 for(const [anchor,id] of [[north,282868480],[net.nodes.get('-1872.18,-1982.42'),217285965]]){
  const way=legs.get(anchor)?.find(l=>l.edge.r.id===id)?.edge.r
  if(!way)continue
  const nodes=way.p.map(p=>net.nodes.get(p.join()))
  const start=nodes.indexOf(anchor)
  const dir=start===nodes.length-1?-1:1
  for(let i=start+dir;nodes[i];i+=dir){
   const a=nodes[i-dir],b=nodes[i]
   if(b.atGrade)break
   b.fitted=Math.min(b.fitted,a.fitted+.165*Math.hypot(a.x-b.x,a.z-b.z))
  }
 }
}

export function lamTinGrades(net,legs){
 // Both Lam Tin entries meet the same street. Keep the short connecting
 // apron flush, then follow a single grade through the next downhill bend.
 const approach=net.nodes.get('6830.92,770.14')
 const entry=legs.get(approach)?.find(l=>l.edge.r.id===-1000219)?.edge.r
 if(entry)for(const p of entry.p){
  const n=net.nodes.get(p.join())
  n.fitted=n.base
  n.apron=n.seam=0
 }
 const start=net.nodes.get('6681.87,936.74')
 const bend=legs.get(start)?.find(l=>l.edge.r.id===-1000217)?.edge.r
 if(bend){
  const points=bend.p.map(p=>net.nodes.get(p.join()))
  const end=points.at(-1)
  // Both ends of the following four-lane surface link are at grade.
  // Interpolate to the actual street, avoiding a last-moment 2.7 m drop.
  if(end.atGrade)end.fitted=end.base
  for(const {edge,other} of legs.get(end))if(edge.r.id===-1000216&&other.atGrade)
   other.fitted=other.base
  const run=n=>Math.hypot(n.x-start.x,n.z-start.z)
  for(const n of points.slice(1,-1))n.fitted=start.fitted+(end.fitted-start.fitted)*run(n)/run(end)
 }
}
