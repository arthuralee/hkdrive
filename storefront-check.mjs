import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {frontageDetails, unpackRetail} from './buildings.js';
import {profileFor} from './photo-roads.js';
import {setTerrain} from './elevation.js';
import {retailAtlas} from './storefronts.js';

import {planRetail,packRetail} from './retail-data.mjs';
import {network} from './net.js';
import {junctionViews} from './city-views.js';
const data = JSON.parse(readFileSync(new URL('./data.json', import.meta.url)));
const terrain = gunzipSync(readFileSync(new URL('./terrain.bin', import.meta.url)));
setTerrain(new Int16Array(Uint8Array.from(terrain).buffer));
// A road's shop palette must never recolour structural details on the block.
function trimColors(seed, accentColor) {
  const colors = new Set();
  const edge = {
    length: 10, floorHeight: 3, road: {clearance: 3}, facade: {relief: 'air'},
    point: (u, y, d) => [u, y, d],
    profile: {...profileFor('Nathan Road'), accentColor, glassColor: 0x495058,
      has: feature => ['arcade', 'bands', 'stone', 'fins', 'louvers', 'billboard'].includes(feature)},
  };
  frontageDetails({face: (_, tile, color) => colors.add(color)}, edge, 0, 24, 4, () => 0, seed);
  return colors;
}
const finishes = new Set();
for (let seed = 1; seed <= 32; seed++) {
  const colors = trimColors(seed, 0xbe532f);
  assert.deepEqual(colors, trimColors(seed, 0x0077ff), 'Keep corner finishes consistent across road profiles');
  assert(colors.size >= 3);
  for (const color of colors) {
    const rgb = [color >> 16, color >> 8 & 255, color & 255];
    assert(Math.max(...rgb) - Math.min(...rgb) <= 20, 'Neutral canopy, bands and metalwork');
  }
  finishes.add([...colors].join(','));
}
assert(finishes.size > 1, 'Vary finishes by building');
const {edges, coverage} = planRetail(data);
data.retail=JSON.parse(JSON.stringify(packRetail(data,{edges,coverage})));
const cached=unpackRetail(data);
assert.deepEqual([...cached.coverage],[...coverage]);
assert.deepEqual([...cached.edges.keys()],[...edges.keys()]);
assert.deepEqual(packRetail(data,cached),data.retail);
const starts=junctionViews(network(data),cached.coverage);
assert.equal(new Set(starts.map(p=>p.key)).size,coverage.size);
assert(starts.every(p=>p.e&&!p.e.r.tunnel&&!p.e.r.deck));
const fronts = [...edges.values()].flatMap(faces => faces.flatMap(([, bays]) => bays));
const mapped = fronts.filter(bay => bay.record);
const corners = fronts.filter(bay => bay.return);
const lobbies = fronts.filter(bay=>bay.lobby);
const projecting = fronts.filter(bay=>bay.blade);
assert(lobbies.length>500 && !lobbies.some(b=>b.record||b.blade),'Mapped tenants retain their signs');
assert(projecting.length>0 && projecting.length<fronts.length*.08,'Projecting signs restricted to selected streets');
assert(projecting.every(b=>!b.luxe&&!b.return),'No projecting signs on premium frontages or corner returns');
const windowFile=readFileSync('shop-photos/windows.webp');
assert.equal(windowFile.toString('ascii',8,12),'WEBP');
console.log(lobbies.length,'unsigned lobby bays and',projecting.length,'eligible wall-mounted signs');
assert(coverage.size >= 150, 'Cover major intersections across the map');
assert(fronts.length >= 4500, 'Render hundreds of upgraded storefronts');
assert(mapped.length >= 1000, 'Match hundreds of storefronts to named OSM premises');
assert.equal(new Set(mapped.map(bay => bay.record)).size, mapped.length, 'Each named premises is assigned only once');
assert(corners.length >= 40, 'Carry storefronts around the corners of adjacent streets');
assert(fronts.every(bay => bay.zh && bay.en && bay.u1 - bay.u0 >= 3.4 - 1e-6));
const labels = new Set(fronts.map(({zh, en, kind, luxe}) => JSON.stringify([zh, en, kind, luxe])));
const blades = new Set(fronts.filter(b=>b.blade&&!b.return).map(({zh,en,kind,luxe})=>JSON.stringify([zh,en,kind,luxe])));
console.log('Atlas usage',labels.size,blades.size);
assert(labels.size + blades.size + 2*52 < retailAtlas.columns * retailAtlas.rows - retailAtlas.interiors, 'Every fascia label fits in the artwork atlas');

for (const [name, x, z] of [
  ['Nathan Road and Argyle Street', -59, -1031],
  ['Hennessy Road and Percival Street', 1301, 3327],
  ['Queen’s Road East and Tai Wong Street East', 109, 3826],
  ['King’s Road and Fortress Hill Road', 2551, 2261],
  ['Canton Road and Haiphong Road', -121, 1330],
  ['Belcher’s Street and Sands Street', -4108, 2963],
]) {
  const found = [...coverage].find(([junction]) => Math.hypot(junction.x - x, junction.z - z) < 3);
  assert(found && found[1].mapped >= 4 && found[1].bays >= 12, name + ' has an upgraded storefront row');
}
console.log(`${fronts.length} storefronts across ${coverage.size} junctions, ${mapped.length} mapped premises, ${corners.length} corner wraps, and ${labels.size} distinct fascia labels.`);
