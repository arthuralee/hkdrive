import {readFileSync,writeFileSync} from 'node:fs'
const read=file=>JSON.parse(readFileSync('../'+file+'.json'))
const id=h=>[h.upper,h.lower,h.kind,h.relation].join('/')
const pair=h=>[h.upper,h.lower].join('/')
export function overlapReview(current,run){
 const baseline=read('base26').failures, start=read('sweep26'), end=read('sweep'+run)
 const {checks,hits}=read('contacts'+run)
 const keys=arr=>new Set(arr.map(id))
 const oldKeys=keys(baseline),newKeys=keys(current)
 const bus=keys(end.filter(h=>h.vehicle==='bus')),taxi=keys(end.filter(h=>h.vehicle==='taxi'))
 const oldBus=keys(start.filter(h=>h.vehicle==='bus')),oldTaxi=keys(start.filter(h=>h.vehicle==='taxi'))
 const contacts=Map.groupBy(hits,pair)
 const prior=read('contacts26both'),previous=Map.groupBy(prior.hits,pair)
 const info=new Map([...baseline,...current].map(h=>[pair(h),h]))
 const replay=[...contacts.entries()].map(([k,group])=>{
  const h=group[0],{upperName,lowerName}=info.get(k)
  return {upper:h.upper,lower:h.lower,upperName,lowerName,x:+h.x.toFixed(3),z:+h.z.toFixed(3),
   added:!previous.has(k),vehicles:[...new Set(group.map(m=>m.vehicle))].join(', '),
   parts:[...new Set(group.map(m=>m.kind))].join(', ')}
 }).sort((a,b)=>+b.added-+a.added)
 for(const q of replay)if(!info.get(pair(q)))throw Error('Missing reference pair')

 for(const h of current){
  const k=id(h)
  h.screen=taxi.has(k)?'Taxi and bus envelope':bus.has(k)?'Bus envelope':'Road edge or clearance margin'
  h.contact=(contacts.get(pair(h))||[]).filter(q=>q.kind===(h.kind==='beam'?'soffit':h.kind))
   .map(q=>q.vehicle).join(', ')
 }
 // Keep exact component keys distinct from the broader pair test. A
 // changed classification on the same roads is not proof of resolution.
 const samePart=new Set(current.map(h=>pair(h)+'/'+h.kind))
 const audit=baseline.map(h=>{
  const k=id(h)
  return [h.upper,h.lower,h.kind,h.relation,h.x,h.z,oldTaxi.has(k)?'taxi':oldBus.has(k)?'bus':'margin',
    newKeys.has(k)?'still flagged':samePart.has(pair(h)+'/'+h.kind)?'reclassified':'absent',
    contacts.has(pair(h))?'contact on road pair':'no sampled contact']
 })
 const summary={original:baseline.length,now:current.length,absent:audit.filter(h=>h[7]==='absent').length,
  reclassified:audit.filter(h=>h[7]==='reclassified').length,added:current.filter(h=>!oldKeys.has(id(h))).length,
  oldTaxi:oldTaxi.size,oldBus:oldBus.size,bus:bus.size,taxi:taxi.size,
  checks,previousChecks:prior.checks,previousPairs:previous.size,cleared:[...previous.keys()].filter(k=>!contacts.has(k)).length,newPairs:replay.filter(r=>r.added).length,contactPairs:contacts.size,busPairs:new Set(hits.filter(h=>h.vehicle==='bus').map(pair)).size,
  taxiPairs:new Set(hits.filter(h=>h.vehicle==='taxi').map(pair)).size}
 writeFileSync('regional-recheck.json',JSON.stringify({summary,replay,columns:['upper','lower','component','relationship','x','z','previous envelope','current flag','current solid check'],audit,hits}))
 console.log(summary)
 return summary
}
