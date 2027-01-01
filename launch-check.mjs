// Run after building. Exercise the actual launch resolver against the packed map.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {parseLaunch,selectReview,detailURL,takeCheckpoint} from './launch-options.js'
import {resolveDrive,checkpoint,restoreDrive} from './launch-drive.js'
import {auditNetwork} from './audit-network.mjs'
import {cityViews,junctionViews} from './city-views.js'
import {comparisonViews} from './comparisons.js'
import {photoStops} from './photo-roads.js'
import {regionalStops} from './regional-cameras.js'
import {allPlaces as places,locate} from './places.js'
import {journeys} from './journeys.js'
import {regionalJourneys} from './regional-journeys.js'

assert.equal(parseLaunch('garage&photos=1&tunnels=false').panel,'photos')
assert.equal(parseLaunch('garage=0&photos=false&tunnels=0').panel,undefined)
assert.equal(parseLaunch('traffic=-5').traffic,0)
assert.equal(parseLaunch('traffic=120').traffic,100)
assert.equal(parseLaunch('traffic=NaN').traffic,null)
assert.equal(parseLaunch('pilot=invalid').detail,null)
assert.deepEqual(parseLaunch('street=kowloon-park&shops=0&sheet'),parseLaunch(''))
assert(!parseLaunch('stream=0').live)
const review=q=>selectReview(parseLaunch('review='+q+'&report=1').review,83,31)
for(const q of ['1','shops','fronts','landings','skyline','trees','roads&ids=','roads&ids=1,999',
 'roads&part=5','regional&part=0','regional&ids=1,3','regional&part=3']){
 const result=review(q)
 assert(result.error&&!result.report,q)
}
assert.deepEqual([...review('regional&ids=84,114,84').ids],[84,114])
assert.equal(review('roads&part=4').part,4)
assert(review('regional&part=2').report)
const url=detailURL('https://example.org/?start=Central&corridor=x&m=6&nathan=10&underpass=abc&garage&safe=1&to=Central&perf=1','0')
assert.equal(url.search,'?perf=1&pilot=0')
assert.equal(detailURL(url,null).search,'?perf=1')

const {net}=auditNetwork()
const coverage=new Map(JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin'))).retail.coverage)
const stops=photoStops(net),survey=regionalStops(net)
const drive=q=>resolveDrive(net,parseLaunch(q),{stops,survey,coverage})
function start(q){
 const {spawn,notice}=drive(q)
 assert(spawn?.e&&!notice,JSON.stringify(q))
 return spawn
}
const fixed=Object.values({...cityViews(net),...comparisonViews(net)}).flat()
for(const {key} of fixed)assert.equal(start({view:key}).key,key)
const junction=junctionViews(net,coverage)[0]
assert.equal(start({view:junction.key}).key,junction.key)
console.log('Verified camera keys')
// Tsim Sha Tsui has three map entries. A district link opens the first.
const districts=places.filter(p=>places.find(v=>v[0]===p[0])===p)
for(const p of districts)assert.equal(start({start:p[0]}).e.id,locate(net,p).e.id,p[0])
assert.equal(start({start:'尖沙咀'}).e.r.en,'Salisbury Road')
for(const p of stops)assert.equal(start({road:p.profile.road}).profile.road,p.profile.road)
for(const p of survey)assert.equal(start({'region-road':p.profile.id}).e.id,p.e.id)
console.log('Verified place and photo starts')
for(const [key,rows] of [['journey',journeys],['regional-journey',regionalJourneys]]){
 for(let i=1;i<=rows.length;i++)assert(drive({[key]:i}).goal?.e,key+' '+i)
}
console.log('Verified GPS starts')
for(const key of ['aberdeen-north','aberdeen-south','CottonTree','Tamar','Harcourt','MagazineGap','tunnel-1112652863'])start({drive:key})
for(const nathan of [0,250,500])assert.equal(start({nathan}).e.r.en,'Nathan Road')
start('corridor=argyle-street&m=610')
assert(drive('start=typo').notice)
assert(drive('to=typo').notice)
assert(start({sight:'Peak Tower'}).view)
assert(!start({sight:'Peak Tower',vehicle:'ev'}).view)
assert(!drive({to:'Peak Tower'}).goal.view)
const replays=readFileSync('docs/elevation-v58.md','utf8').match(/\?inspect=[\d.,-]+/g)
assert.equal(replays.length,66)
for(const q of replays)assert.equal(start(q).e.r.id,Number(q.slice(9).split(',')[0]))

const goal=drive({to:'Peak Tower'}).goal
assert(goal.poi)
function restart(near){
 const pose={...net.pose(near.e,near.t,1.2),ang:near.e.ang+.17}
 const state=checkpoint(near,{...pose,spec:{id:'ev'},rain:true,night:true},goal,35)
 const history={state:{other:1,hkDrive:structuredClone(state)},replaceState(next){this.state=next}}
 const restored=restoreDrive(net,takeCheckpoint(history))
 assert.deepEqual(history.state,{other:1})
 assert.equal(takeCheckpoint(history),undefined)
 assert.deepEqual(restored.pose,pose)
 assert.equal(restored.spawn.e.id,near.e.id)
 assert.equal(restored.spawn.t,near.t)
 assert.equal(restored.goal.e.id,goal.e.id)
 assert.deepEqual(restored.goal.poi,goal.poi)
 assert.equal(restored.vehicle,'ev')
 assert.equal(restored.traffic,35)
 assert.equal(restored.weather,'rain')
 assert.equal(restored.time,'night')
 state.near.way=-1
 assert(!restoreDrive(net,state))
}
const robinson=start('?inspect=42258213,-1540.53,3692.70,2.9811')
const approach=start('?underpass=42258213,-1540.53,3692.70')
assert(Math.hypot(approach.x-robinson.x,approach.z-robinson.z)>20)
restart(robinson)
restart(start('drive=CottonTree'))
for(const e of [net.links.find(e=>e.r.tunnel),net.links.find(e=>e.rev)].flatMap(e=>e.rev?[e,e.rev]:[e])){
 const t=e.len/2
 restart({e,t,...net.pose(e,t,0)})
}
console.log('Launch checks passed',{fixed:fixed.length,districts:districts.length,roads:stops.length,regional:survey.length,
 journeys:journeys.length+regionalJourneys.length,replays:replays.length})
