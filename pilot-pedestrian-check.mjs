import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Group} from 'three';
import {setTerrain} from './elevation.js';
import {network} from './net.js';
import {pedestrians} from './people.js';
import {streetZone, streets} from './shop-zones.js';

const data = JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin')));
const heights = gunzipSync(readFileSync('terrain.bin'));
setTerrain(new Int16Array(heights.buffer, heights.byteOffset, heights.length / 2));
const net = network(data);
const createWalk = storePilot => {
  const world = new Group();
  const update = pedestrians(world, {...data, storePilot});
  return (x, z, time) => {
    update(x, z, time);
    const shadows = world.children[1];
    return Array.from({length: shadows.count}, (_, i) => [
      shadows.instanceMatrix.array[16 * i + 12], shadows.instanceMatrix.array[16 * i + 14],
    ]);
  };
};
const base = createWalk(false);
const pilot = createWalk(true);

function onFootpath(paths, x, z) {
  return paths.some(([, ax, az, bx, bz]) => {
    const dx = bx - ax, dz = bz - az;
    const along = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    return Math.hypot(x - ax - along * dx, z - az - along * dz) < .002;
  });
}

for (const {id, line, road} of streets) {
  let controlCount = 0, pilotCount = 0;
  const samples = line.flatMap(([x, z], i) => {
    if (i === 0) return [[x, z]];
    const [ax, az] = line[i - 1];
    return [[(x + ax) / 2, (z + az) / 2], [x, z]];
  });
  for (const [x, z] of samples) {
    const paths = data.walkPaths.filter(([, a, b, c, d]) =>
      Math.min(a, c) < x + 140 && Math.max(a, c) > x - 140 &&
      Math.min(b, d) < z + 140 && Math.max(b, d) > z - 140);
    const inZone = ([px, pz]) => streetZone(px, pz) === id;
    for (const time of [0, 6, 19, 45]) {
      const people = pilot(x, z, time);
      assert(people.length <= 52, road + ' pedestrian budget exceeded');
      controlCount += base(x, z, time).filter(inZone).length;
      pilotCount += people.filter(inZone).length;
      for (const [px, pz] of people) {
        assert(onFootpath(paths, px, pz), road + ' walker off public footpath');
        const normals = [];
        for (const edge of net.around(px, pz)) {
          if (edge.r.tunnel || edge.r.deck) continue;
          const along = (px - edge.a.x) * edge.dx + (pz - edge.a.z) * edge.dz;
          if (along < 0 || along > edge.len) continue;
          const offset = (px - edge.a.x) * edge.dz - (pz - edge.a.z) * edge.dx;
          if (Math.abs(offset) > edge.r.w / 2 + 8) continue;
          assert(Math.abs(offset) > edge.r.w / 2, road + ' walker on carriageway');
          const nx = edge.dz * Math.sign(offset), nz = -edge.dx * Math.sign(offset);
          assert(!normals.some(([ox, oz]) => nx * ox + nz * oz < -.85), road + ' walker on median');
          normals.push([nx, nz]);
        }
      }
    }
  }
  assert(pilotCount > controlCount, road + ' pilot has no increased pedestrian activity');
  console.log(road, controlCount, 'baseline and', pilotCount, 'pilot pedestrian positions in corridor');
}

const empty = new Group();
pedestrians(empty, {storePilot: true, busStops: data.busStops})(...streets[1].line[0], 0);
assert.equal(empty.children[1].count, 0);
