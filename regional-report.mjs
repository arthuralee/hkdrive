// Run after the complete audits in references/regional/README.md
import {regionalPhotos} from './regional-photos.js'
import {readFileSync,writeFileSync} from 'node:fs'
const load=name=>JSON.parse(readFileSync('../'+name+'.json'))
const old=load('raw25'),now=load('clearance25'),routes=load('regional-routes25'),support=load('support25'),rails=load('rails25')
const total=(o,key)=>o.core[key]+o.regional[key]
if(rails.spans!==total(now,'checkedDeckSpans')||now.uncheckedSpans.length||routes.report.length!==37||regionalPhotos.length!==31)throw Error('Incomplete results')
const sum=o=>Object.values(o||{}).reduce((a,b)=>a+b,0)
const metrics=h=>({
 spans:total(h,'checkedDeckSpans'),crossings:total(h,'centerlineCrossings'),low:total(h,'centerlineBelow5_7'),
 regional:h.regional,core:h.core,groups:h.byRelationship,central:sum(h.byRelationship['centerline crossing']),
 shared:h.shared.length,other:h.failures.filter(r=>r.relation!=='centerline crossing').length
})
const photos=regionalPhotos.map(({id,road,district,image,sourceUrl,creator,license,licenseUrl,note},i)=>({id,road,district,image,sourceUrl,creator,license,licenseUrl,note,index:84+i}))
const results={before:metrics(old),after:metrics(now),rails,support,routes,photos}
const issues=now.failures.map(({upper,upperName,lower,lowerName,relation,kind,nearLowerAxis,clearance,x,z,roadY,deckY})=>
 ({upper,upperName,lower,lowerName,relation,kind,nearLowerAxis,clearance,x,z,roadY,deckY}))
const fixes=old.failures.filter(r=>r.relation==='centerline crossing'&&r.kind==='deck'&&r.lowerName&&r.upperName)
const seen=new Set()
results.replays=[]
for(const r of fixes){
 if(seen.has(r.upperName)||seen.has(r.lowerName)||r.upperName===r.lowerName)continue
 seen.add(r.upperName);seen.add(r.lowerName)
 results.replays.push({way:r.lower,x:r.x,z:r.z,road:r.lowerName,bridge:r.upperName})
 if(results.replays.length===12)break
}
for(const [file,obj] of [['regional-results',results],['regional-overlaps',issues]])writeFileSync(file+'.json',JSON.stringify(obj)+'\n')
console.log(results.after.crossings,results.after.low,results.after.other,rails.spans,routes.totals)
