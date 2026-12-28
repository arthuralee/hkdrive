import {readFileSync,writeFileSync} from 'node:fs'
const data={}
for(const name of ['slab','terrain','rails','tubes','buildings','cheung','support','barrier']){
 data[name]=JSON.parse(readFileSync('../'+name+(process.argv[2]||'25')+'.json'))
}
const {slab,terrain,rails,cheung,buildings,support,tubes,barrier}=data
const total=(obj,key)=>obj.core[key]+obj.regional[key]
if(rails.spans!==total(slab,'spans')||terrain.spans!==rails.spans||!cheung.poses||
   !barrier.tests||!tubes.stations||!buildings.portals||total(support,'spans')<rails.spans)
 throw Error('Incomplete audit')
const summary={
 decks:total(slab,'ways'),length:total(slab,'length'),joins:slab.joins.checked,spans:rails.spans,
 slabErrors:slab.failed,deckProbes:total(slab,'deckProbes'),railErrors:rails.missing,
 edgeSamples:rails.stations,rails:rails.rail,merges:rails.merge,grade:rails.grade,
 terrain:terrain.checks,misses:terrain.misses,overhead:terrain.covered,
 bores:tubes.bores,tunnelLength:tubes.meters,tunnelStations:tubes.stations,tunnelRays:tubes.rays,
 openings:tubes.openingRays,gaps:tubes.failures.length,
 portals:buildings.portals,blocked:buildings.blocked.length,cheung:cheung.poses,cheungErrors:cheung.failures.length,
 recovery:barrier.tests,stuck:barrier.failures.length,
 poses:total(support,'poses'),laneLength:total(support,'laneMetres'),laneCount:total(support,'directionalLanes'),
 errors:support.errors,flags:support.failures
}
for(const root of ['','dist/'])writeFileSync(root+'structure-results.json',JSON.stringify(summary))
