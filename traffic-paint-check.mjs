import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Group} from 'three';
import {aberdeenAlignment} from './aberdeen.js';
import {height, setTerrain} from './elevation.js';
import {network} from './net.js';
import {regionalMap} from './regions.js';
import {fitSurveyArrow, trafficPilot} from './traffic-pilot.js';

const arrowRoad = {w:9.92,lanes:3,one:true};
const eastbound = {r:arrowRoad,dx:1,dz:0,a:{x:0,z:0},len:50};
const mockNet = {
  around: () => [eastbound],
  nearest: (x,z,_angle,_filter,list) => list.length && {e:eastbound,t:x,x,z:0,d:Math.abs(z)},
};
const surveyArrow = [[18,.027,-2.2],[22,.027,-1.66],[18,.027,-1.12]];
const fitted = fitSurveyArrow(surveyArrow,mockNet,[1,0]);
assert(fitted.every(([x,y,z],i) => Math.abs(x-surveyArrow[i][0])<.001 && y===.027 && z < -9.92/6-.18));
assert.equal(fitSurveyArrow(surveyArrow,mockNet,[-1,0]),undefined);
assert.equal(fitSurveyArrow(surveyArrow,mockNet,[1,0],()=>true),undefined);


const bytes = readFileSync('traffic-paint.bin');
const baseline = JSON.parse(readFileSync('traffic-pilot-data.json'));
assert.equal(bytes.toString('ascii', 0, 4), 'TDP1');
const count = bytes.readUInt32LE(4);
const templateEnd = 12 + bytes.readUInt32LE(8);
assert.deepEqual(JSON.parse(bytes.toString('utf8', 12, templateEnd)), baseline.templates);
assert(count > 2000);
const archive = new Map();
const categories = [0, 0, 0, 0];
let previousEnd = templateEnd + count * 12;
for (let i = 0; i < count; i++) {
  const entry = templateEnd + i * 12;
  const x = bytes.readInt16LE(entry) * 200, z = bytes.readInt16LE(entry + 2) * 200;
  const start = bytes.readUInt32LE(entry + 4), length = bytes.readUInt32LE(entry + 8);
  assert.equal(start, previousEnd);
  previousEnd = start + length;
  const features = JSON.parse(gunzipSync(bytes.subarray(start, previousEnd)));
  assert.equal(features.length, 4);
  features.forEach((rows, style) => { categories[style] += rows.length; });
  assert(!archive.has(`${x},${z}`));
  archive.set(`${x},${z}`, features);
}
assert.equal(previousEnd, bytes.length);
assert(categories[0] > 400 && categories[1] > 16000 && categories[3] > 12000);

for (const features of Object.values(baseline.districts)) {
  for (const [style, name] of ['arrows', 'symbols', 'boxes'].entries()) {
    for (const row of features[name]) {
      const origin = style === 1 ? row.slice(1, 3) : row.slice(0, 2);
      const [x, z] = origin.map(v => Math.floor(v / 20000) * 200);
      const local = style === 1 ? [row[0], row[1] - x * 100, row[2] - z * 100, row[3]] :
        row.map((v, i) => v - (i % 2 ? z : x) * 100);
      assert(archive.get(`${x},${z}`)[style].some(candidate => String(candidate) === String(local)), name);
    }
  }
}

const unpack = path => JSON.parse(gunzipSync(readFileSync(path)));
const data = JSON.parse(readFileSync('data.json'));
data.chunks = unpack('lane-paving/chunks.bin');
const terrain = gunzipSync(readFileSync('terrain.bin'));
setTerrain(new Int16Array(terrain.buffer, terrain.byteOffset, terrain.byteLength / 2));
await regionalMap(data, path => readFileSync(existsSync(`lane-paving/${path}`) ? `lane-paving/${path}` : `regional/${path}`));
const net = network(data);
const world = new Group();
let fetches = 0;
const paint = trafficPilot(world, data, net, true, {compact: true, read: () => {
  fetches++;
  return bytes;
}});
const group = world.children[0];
assert.equal(fetches, 0);
assert.equal(group.children.length, 0);
paint(-1114, 3138, 0);
await paint.settled();
assert.equal(fetches, 1);
assert.equal(group.children.length, 0);
paint(-1114, 3138, 1);
assert.equal(group.children.length, 1);
const initialMesh = group.children[0];
let disposed = false;
initialMesh.geometry.addEventListener('dispose', () => { disposed = true; });

const locations = [
  ['Central', -1114, 3138], ['Admiralty', -660, 3460], ['Mong Kok', -54, -927],
  ['Chai Wan', 7200, 4800], ['Aberdeen', -1500, 6840], ['Kwun Tong', 5723, -310],
  ['Tseung Kwan O', 9236, 137], ['Sai Kung', 10608, -8017], ['Sha Tin', 2117, -7941],
  ['Tai Po', 117, -15435], ['Fanling', -3296, -20416], ['Tuen Mun', -19829, -8962],
  ['Tung Chung', -23670, 2550], ['Mui Wo', -17424, 5042], ['Sha Tau Kok', 5317, -26070],
];
let triangleCount = 0, maxTileCount = 0;
for (const [name, x, z] of locations) {
  paint(x, z, Infinity);
  const visible = group.children.filter(mesh => mesh.visible);
  assert(visible.length > 0, name);
  maxTileCount = Math.max(maxTileCount, group.children.length);
  assert(group.children.length <= 36, `${name} exceeded the compact tile budget`);
  for (const mesh of visible) {
    const position = mesh.geometry.getAttribute('position');
    const color = mesh.geometry.getAttribute('color');
    assert.equal(position.count, color.count);
    assert(position.array.every(Number.isFinite), name);
    assert.equal(position.count % 3, 0);
    triangleCount += position.count / 3;
    for (let i = 0; i < position.count; i++) {
      const px = mesh.position.x + position.getX(i), pz = mesh.position.z + position.getZ(i);
      assert(Math.abs(position.getY(i) - height(px, pz) - .027) < .002, `${name} has floating paint`);
    }
  }
}
assert(disposed, 'Distant tiles should release geometry after a warp');
for (const road of data.roads.filter(r => r.bore && ['Kai Tak Tunnel', 'Smithfield', 'Lin Cheung Road'].includes(r.en))) {
  for (const portal of aberdeenAlignment(road).portals) {
    paint(portal.x, portal.z, Infinity);
    for (const mesh of group.children.filter(mesh => mesh.visible)) {
      const position = mesh.geometry.getAttribute('position');
      for (let i = 0; i < position.count; i++) {
        const x = mesh.position.x + position.getX(i) - portal.x;
        const z = mesh.position.z + position.getZ(i) - portal.z;
        const t = x * portal.dx + z * portal.dz;
        const lateral = Math.abs(x * portal.dz - z * portal.dx);
        const inMouth = t > -.13 && t < (road.restoredTunnel ? 28 : 52) && lateral < road.w / 2 + .655;
        assert(!inMouth || position.getY(i) >= portal.y + 5.45 + t * portal.slope - .001, road.en);
      }
    }
  }
}
assert.equal(fetches, 1);
paint.dispose();
assert.equal(world.children.length, 0);
assert.equal(group.children.length, 0);
const disabled = trafficPilot(world, data, net, false, {enabled: false, read: () => assert.fail('Disabled paint fetched data')});
disabled(0, 0, Infinity);
await disabled.settled();
assert.equal(world.children.length, 0);
console.log(`${count} paint tiles, ${locations.length} rendered locations, ${triangleCount} triangles checked, ${maxTileCount} meshes retained at peak.`);
