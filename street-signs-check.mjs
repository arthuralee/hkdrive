import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as THREE from 'three';
import {setTerrain} from './elevation.js';
import {network} from './net.js';
import {photoStops} from './photo-roads.js';
import {roadside} from './roadside.js';
import {buildStreets, streetTiles} from './streets.js';

const labels = [];
const context = new Proxy({fillText: text => labels.push(text)}, {get: (obj, key) => obj[key] ?? (() => {})});
globalThis.document = {createElement: () => ({getContext: () => context})};

const road = {id: 401, en: 'Test Road', zh: '測試道', kind: 'primary', w: 10, lanes: 2,
  p: [[-35, 0], [0, 0], [5, 0], [30, 10]]};
const side = {id: 402, en: 'Side Road', zh: '側道', kind: 'secondary', w: 8, lanes: 2, p: [[0, 0], [0, 30]]};
const scene = new THREE.Group();
const streets = buildStreets(scene, [road, side], [[0, 0]]);
const signItems = new Set();
const diagonal = new THREE.Vector2(25, 10).normalize();
let parallelEdges = 0;

for (const mesh of streets.children) {
  for (const span of mesh.userData.fragile ?? []) if (span.item.type === 'sign') signItems.add(span.item);
  if (mesh.renderOrder !== 1) continue;
  const {index} = mesh.geometry;
  const points = mesh.geometry.getAttribute('position');
  for (let i = 0; i < index.count; i += 3) {
    const triangle = [0, 1, 2].map(j => index.getX(i + j));
    if (!triangle.every(j => Math.abs(points.getY(j) - .032) < 1e-6)) continue;
    for (let j = 0; j < 3; j++) {
      const a = triangle[j], b = triangle[(j + 1) % 3];
      if (Math.min(points.getX(a), points.getX(b)) + mesh.position.x <= 2) continue;
      const edge = new THREE.Vector2(points.getX(b) - points.getX(a), points.getZ(b) - points.getZ(a));
      if (Math.abs(edge.length() - 2.64) > 1e-4) continue;
      const alignment = Math.abs(edge.normalize().dot(diagonal));
      if (alignment > .99) {
        assert(alignment > 1 - 1e-8);
        parallelEdges++;
      }
    }
  }
}
assert(parallelEdges >= 6, 'Crossing bars follow the curved approach tangent');

assert.equal(signItems.size, 1);
const [sign] = signItems;
const feet = [];
let faces = 0;
for (const {mesh, first, last} of sign.parts) {
  if (mesh.material.map) faces += (last - first) / 4;
  const points = mesh.geometry.getAttribute('position');
  for (let i = first; i < last; i++) {
    if (Math.abs(points.getY(i) - .135) < 1e-6) {
      feet.push([points.getX(i) + mesh.position.x - sign.x, points.getZ(i) + mesh.position.z - sign.z]);
    }
  }
}
assert.equal(faces, 2);
assert.equal(feet.length, 14);
assert.equal(feet.filter(([x, z]) => x < -.2 && Math.abs(z) < .05).length, 7);
assert.equal(feet.filter(([x, z]) => x > .2 && Math.abs(z) < .05).length, 7);
assert(labels.includes('Test Road') && labels.includes('測試道'));

const surveyScene = new THREE.Group();
const surveyRoad = {...road, p: [[-60, -20], [60, 20]]};
const profile = {index: 0, road: road.en, sign: [road.zh, road.en], style: 'market', accent: '#9ac',
  heading: 108.435, has: () => false};
roadside(surveyScene, {roads: [surveyRoad]}, [{x: 0, z: 0, profile, e: {ang: 0}}])(0, 0);
const [photoSign] = surveyScene.children[0].children;
const [first, second, plate, front, back] = photoSign.children;
assert.equal(photoSign.children.length, 5);
assert(first.position.x < -1 && second.position.x > 1);
assert.equal(first.position.z, 0);
assert.equal(second.position.z, 0);
assert.equal(front.material, back.material);
assert.equal(front.rotation.y, 0);
assert.equal(back.rotation.y, Math.PI);
assert(photoSign.children.every(part => part.userData.fragileItem === plate.userData.fragileItem));
const worldAxis = new THREE.Vector3(1, 0, 0).applyQuaternion(photoSign.quaternion);
assert(new THREE.Vector2(worldAxis.x, worldAxis.z).dot(new THREE.Vector2(3, 1).normalize()) > 1 - 1e-8);

// A street centreline can understate the paved width at a taper.
const lampRoad = {id: 4020, kind:'primary',w:8,lanes:2,p:[[110,110],[255,110]]};
const lampData = {roads:[lampRoad],signals:[],paint:[]};
for (const pavedHalf of [4, 7]) {
  const lampScene = new THREE.Group();
  const median = {heightAt: (_x,z)=>Math.abs(z-110)<pavedHalf ? 0 : .135};
  streetTiles(lampScene,lampData,median)(170,110,0);
  const lamps = lampScene.children.flatMap(tile=>tile.userData.lamps);
  assert.equal(lamps.length>0,pavedHalf===4);
}

const data = JSON.parse(readFileSync(new URL('./data.json', import.meta.url)));
const terrain = gunzipSync(readFileSync(new URL('./terrain.bin', import.meta.url)));
setTerrain(new Int16Array(terrain.buffer, terrain.byteOffset, terrain.length / 2));
const stops = photoStops(network(data)).filter(stop => ![7, 9, 13, 15, 23].includes(stop.profile.index));
const photoWorld = new THREE.Group();
roadside(photoWorld, data, stops);
const label = name => name?.replace(/’/g, "'");
const roadNames = new Set(data.roads.flatMap(road => [label(road.en), road.zh]));
let surveyed = 0;
for (const [i, {profile}] of stops.entries()) {
  if (profile.has('gantry') || !profile.sign.some(name => roadNames.has(label(name)))) continue;
  const board = photoWorld.children[i].children.find(child => child.isGroup);
  assert(board, profile.sign[1]);
  const poles = board.children.filter(child => child.geometry.type === 'CylinderGeometry');
  assert.equal(poles.length, 2, profile.sign[1]);
  assert(poles.every(pole => pole.scale.y > 0), profile.sign[1]);
  surveyed++;
}
assert(surveyed >= 50);
console.log('Curved approach bars, bilingual street plates and', surveyed, 'surveyed two-post road signs passed.');
