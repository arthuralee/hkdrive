import assert from 'node:assert/strict';
import fs from 'node:fs';
import {edgeMarking, laneBoundaries, markedIntervals} from './road-markings.js';

const {roads} = JSON.parse(fs.readFileSync('data.json'));
const road = id => roads.find(r => r.id === id);
const edges = r => [-1, 1].map(side => edgeMarking(r, side));

assert.deepEqual(laneBoundaries(road(243665304)), [{offset: 0, style: 'double'}], 'Shing Tai Road has double whites');
assert.deepEqual(laneBoundaries(road(156335551)), [{offset: 0, style: 'double'}], 'Magazine Gap Road has double whites');
assert.deepEqual(edges(road(493929828)), [
  {colour: 'white', style: 'edge'}, {colour: 'white', style: 'edge'},
], 'Stubbs Road has broken white edges');
assert.deepEqual(edges(road(26581674)), [null, {colour: 'yellow', style: 'double'}], 'Aberdeen Reservoir Road preserves the surveyed restriction');
assert.deepEqual([...markedIntervals(8, 16, 'fast')], [[12, 16]]);
assert.deepEqual([...markedIntervals(2, 4, 'solid')], [[2, 4]]);
const taggedSolid = roads.filter(r => r.deck && laneBoundaries(r).some(mark => mark.style === 'solid')).length;
assert(taggedSolid > 100, 'mapped lane-change restrictions must apply on elevated roads');
for (const r of roads) for (const line of laneBoundaries(r)) {
  assert(Math.abs(line.offset) + .22 < r.w / 2, `stripe must stay in road ${r.id}`);
}
console.log({checkedRoads: roads.length, deckWaysWithSolidLaneDividers: taggedSolid});
