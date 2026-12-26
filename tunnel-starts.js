// Resolve the incoming surface edge from the actual portal. Choosing the
// nearest road in the plane can put the player above a tunnel.
const cache=new WeakMap()
export function tunnelStarts(net){
 if(cache.has(net))return cache.get(net)
 const arrivals=new Map(),entries=[]
 for(const e of net.links){
  if(!arrivals.has(e.b))arrivals.set(e.b,[])
  arrivals.get(e.b).push(e)
 }
 for(const tube of net.links){
  const r=tube.r
  if(!r.tunnel)continue
  const a=tube.a
  const arrival=arrivals.get(a)||[]
  let approach
  if(r.bore){
   const p=r.portals.find((p,i)=>{
    const end=r.p[(p.end??i)?r.p.length-1:0]
    return end[0]===a.x&&end[1]===a.z
   })
   if(!p)continue
   approach=arrival.find(e=>e.r.id===p.approach&&net.options(e).includes(tube))
  }else{
   approach=arrival.find(e=>!e.r.tunnel&&net.options(e).includes(tube))
  }
  if(!approach)continue
  let e=approach,left=28
  for(let k=0;k<10&&e.len<left;k++){
   const prior=(arrivals.get(e.a)||[]).filter(f=>!f.r.tunnel&&f.b!==e.b&&f.a!==e.b&&net.options(f).includes(e))
    .sort((m,n)=>Math.cos(n.ang-e.ang)-Math.cos(m.ang-e.ang))[0]
   if(!prior||Math.cos(prior.ang-e.ang)<.8)break
   left-=e.len;e=prior
  }
  const t=Math.max(.12*e.len,e.len-left),x=e.a.x+t*e.dx,z=e.a.z+t*e.dz
  const label=r.en||r.zh||'Road underpass'
  const bearing=['North','North-east','East','South-east','South','South-west','West','North-west'][(Math.round(tube.ang*4/Math.PI)+8)%8]
  const key='tunnel-'+r.id+(!r.one&&a.x===r.p.at(-1)[0]&&a.z===r.p.at(-1)[1]?'-reverse':'')
  const description=r.deadEnd?'Dead end':approach.r.en!==label?approach.r.en:r.zh
  const sub=['Facing '+bearing.toLowerCase(),description].filter(Boolean).join(' · ')
  entries.push({key,e,t,x,z,d:0,label,sub,tube})
 }
 // Distinguish separate entrances facing the same way on one street.
 const duplicates=entries.filter(s=>entries.some(q=>q!==s&&q.label===s.label&&q.sub===s.sub))
 for(const s of duplicates){
  const q=duplicates.find(q=>q!==s&&q.label===s.label&&q.sub===s.sub)
  if(!q)continue
  const axis=Math.abs(q.z-s.z)>Math.abs(q.x-s.x)?'z':'x'
  const labels=axis==='z'?['North','South']:['West','East']
  for(const stop of [q,s])stop.sub+=' · '+labels[Number(stop[axis]>Math.min(q[axis],s[axis]))]+' entrance'
 }
 entries.sort((a,b)=>a.label.localeCompare(b.label)||a.sub.localeCompare(b.sub))
 cache.set(net,entries)
 return entries
}
