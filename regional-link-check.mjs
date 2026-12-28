import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {auditNetwork} from './audit-network.mjs'
import {regionalStops,approach} from './regional-cameras.js'
import {photoStops} from './photo-roads.js'
const {net}=auditNetwork()
const json=file=>JSON.parse(readFileSync('dist/'+file+'.json'))
const results=json('regional-results'),overlaps=json('regional-overlaps'),structure=json('structure-results')
assert.equal(results.after.spans,structure.spans)
assert.equal(results.after.low,0)
assert.equal(results.after.central,0)
const pairs=[...json("regional-recheck").replay.map(h=>[h.lower,h.x,h.z]),...overlaps.map(h=>[h.lower,h.x,h.z]),...results.replays.map(h=>[h.way,h.x,h.z]),...results.routes.observations.map(h=>[h.id,h.x,h.z])]
for(const q of pairs)assert(approach(net,q.join(',')),q.join(','))
const stops=photoStops(net).concat(regionalStops(net))
for(const p of results.photos){
 assert.equal(stops[p.index-1]?.profile.road,p.road)
 assert(p.review.length>30)
 assert.equal(readFileSync('dist/'+p.render).toString('ascii',8,12),'WEBP')
 assert.equal(readFileSync('dist/'+p.image).toString('ascii',8,12),'WEBP')
}
console.log(pairs.length,'approach links and',stops.length,'reference stops checked')
