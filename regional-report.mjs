// Run after the complete audits in references/regional/README.md
import {regionalPhotos} from './regional-photos.js'
import {readFileSync,writeFileSync} from 'node:fs'
const load=name=>JSON.parse(readFileSync('../'+name+'.json'))
import {observations} from './regional-review-notes.js'
const run=process.argv[2]||'26'
const baseline=JSON.parse(readFileSync('references/regional/route-baseline.json'))
const {before,replays}=JSON.parse(readFileSync('references/regional/clearance-baseline.json'))
const now=load('clearance'+run),routes=load('regional-routes'+run),support=load('support'+run),rails=load('rails'+run)
const total=(o,key)=>o.core[key]+o.regional[key]
if(rails.spans!==total(now,'checkedDeckSpans')||now.uncheckedSpans.length||routes.report.length!==37||regionalPhotos.length!==31)throw Error('Incomplete results')
const sum=o=>Object.values(o||{}).reduce((a,b)=>a+b,0)
const metrics=h=>({
 spans:total(h,'checkedDeckSpans'),crossings:total(h,'centerlineCrossings'),low:total(h,'centerlineBelow5_7'),
 regional:h.regional,core:h.core,groups:h.byRelationship,central:sum(h.byRelationship['centerline crossing']),
 shared:h.shared.length,other:h.failures.filter(r=>r.relation!=='centerline crossing').length
})
const photos=regionalPhotos.map(({width,height,id,road,district,image,sourceUrl,creator,license,licenseUrl,note},i)=>({width,height,id,road,district,image,sourceUrl,creator,license,licenseUrl,note,index:84+i,render:"./region-renders/"+id+".webp",review:observations[i]}))
for(const p of photos){
 if(!p.review||readFileSync('references/regional/renders/'+p.id+'.webp').toString('ascii',8,12)!=='WEBP')throw Error('Missing frame '+p.id)
}
for(const route of routes.report)route.previous=baseline.report.find(r=>r.number===route.number).failures
const {overlapReview}=await import('./overlap-report.mjs')
const results={review:overlapReview(now.failures,run),prior:baseline.totals,before,replays,after:metrics(now),rails,support,routes,photos}
const issues=now.failures.map(({screen,contact,upper,upperName,lower,lowerName,relation,kind,nearLowerAxis,clearance,x,z,roadY,deckY})=>
 ({screen,contact,upper,upperName,lower,lowerName,relation,kind,nearLowerAxis,clearance,x,z,roadY,deckY}))
for(const [file,obj] of [['regional-results',results],['regional-overlaps',issues]])writeFileSync(file+'.json',JSON.stringify(obj)+'\n')
console.log(results.after.crossings,results.after.low,results.after.other,rails.spans,routes.totals)
