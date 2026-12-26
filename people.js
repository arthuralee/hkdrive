import {height as terrain} from './elevation.js'
import * as T from 'three';

const COUNT = 40, CROSSERS = 22;
const WAITERS = 12;
const CELL = 30;
const REACH = 105;
const PARTS = 21;
const GROUND = 0.135;
const clothes = [0x314c63, 0x75878e, 0xc1aa98, 0x926d68, 0x647354, 0xc7bfae, 0x3e4b45, 0x94563f, 0xbbbfc1];
const trousers = [0x303039, 0x4f535b, 0x45424b, 0x38485c, 0x756b57, 0x333d3e];
const complexions = [0xc9906e, 0xe0ae8e, 0xa77356, 0xf1c4a2, 0x8b5a44, 0xd2a582];
const hair = [0x292328, 0x35302c, 0x443635, 0x1e2023, 0x534136];
const bags = [0x4b4544, 0x6e614d, 0x515760, 0x49484e];

export function eastPointCrossingActive(time) {
  const second = time % 32;
  return second < 16 || second > 30;
}

function contains(ring, x, z) {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, az] = ring[i];
    const [bx, bz] = ring[j];
    if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) hit = !hit;
  }
  return hit;
}

function index(items, bounds) {
  const cells = new Map();
  for (const item of items) {
    const [left, top, right, bottom] = bounds(item);
    for (let j = Math.floor(top / CELL); j <= Math.floor(bottom / CELL); j++) {
      for (let i = Math.floor(left / CELL); i <= Math.floor(right / CELL); i++) {
        const key = i + ':' + j;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(item);
      }
    }
  }
  return cells;
}

function ringBounds(ring) {
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
  for (const [x, z] of ring) {
    left = Math.min(left, x); right = Math.max(right, x);
    top = Math.min(top, z); bottom = Math.max(bottom, z);
  }
  return [left, top, right, bottom];
}

export function pedestrians(scene, data) {
  const buildings = index(data.buildings.filter(b => b.p?.length > 2), b => ringBounds(b.p));
  const sidewalks = new Map((data.chunks ?? []).map(([x, z, walks]) => [
    x + ':' + z, walks.filter(p => p.length > 0).map(p => ({ rings: p, box: ringBounds(p[0]) })),
  ]));

  function walkable(x, z) {
    if(x> -514&&x< -319&&Math.abs(z-(3063+(x+415)*.104))<11)return false
    if (sidewalks.size) {
      const walks = sidewalks.get((Math.floor(x / 200) * 200) + ':' + (Math.floor(z / 200) * 200)) ?? [];
      const onWalk = walks.some(({ rings, box: [left, top, right, bottom] }) =>
        x >= left && x <= right && z >= top && z <= bottom && contains(rings[0], x, z)
        && !rings.slice(1).some(ring => contains(ring, x, z)));
      if (!onWalk) return false;
    }
    return !buildings.get(Math.floor(x / CELL) + ':' + Math.floor(z / CELL))?.some(b => contains(b.p, x, z));
  }

  let seed = 201347;
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const pick = palette => palette[Math.floor(random() * palette.length)];
  function appearance() {
    return {
      size: 0.88 + random() * 0.18, build: 0.88 + random() * 0.24,
      shirt: pick(clothes), pants: pick(trousers), skin: pick(complexions),
      hair: pick(hair), shoes: random() < 0.23 ? 0xa6a4a0 : 0x2e2d30,
      bag: random() < 0.36 ? pick(bags) : 0, sleeves: random() < 0.49,
    };
  }
  const routes = [];
  for (const road of data.roads) {
    if (!/^(primary|secondary|tertiary|residential|unclassified|living_street)$/.test(road.kind)) continue;
    for (let i = 1; i < road.p.length; i++) {
      const [ax, az] = road.p[i - 1];
      const [bx, bz] = road.p[i];
      const distance = Math.hypot(bx - ax, bz - az);
      if (distance < 9) continue;
      const dx = (bx - ax) / distance, dz = (bz - az) / distance;
      const pieces = Math.ceil(distance / 26);
      for (let piece = 0; piece < pieces; piece++) {
        const middle = (piece + 0.5) * distance / pieces;
        for (const side of [-1, 1]) {
          if (random() > (road.name ? 0.83 : 0.62)) continue;
          const offset = side * (road.w / 2 + 0.80 + random() * 0.17);
          routes.push({
            x: ax + dx * middle - dz * offset, z: az + dz * middle + dx * offset,
            dx, dz, reach: Math.min(8.0, distance / pieces * 0.36),
            pace: 0.88 + random() * 0.47, phase: random() * 40,
            ...appearance(),
          });
        }
      }
    }
  }
  const nearby = index(routes, r => [r.x, r.z, r.x, r.z]);
  const stops = index((data.busStops ?? []).filter(stop => stop.name), s => [s.x, s.z, s.x, s.z]);
  const stopWaiters = new WeakMap();

  // Crossing routes retain their endpoint through the red phase. Different
  // departure times and clear widths form waves from the two kerbs.
  const crowd = Array.from({length:CROSSERS},(_,i)=>{
    const shift=(i%11)*1.09+(i<11?-.18:.18)+random()*.16
    const fromX=1513.5+shift, fromZ=3294.45+shift*.15
    const toX=1498.4+shift, toZ=3316.96+shift*.08
    const length=Math.hypot(toX-fromX,toZ-fromZ)
    const delay=.12+random()*1.65
    return {...appearance(),phase:random()*40,x:(toX+fromX)/2,z:(toZ+fromZ)/2,dx:(toX-fromX)/length,
      dz:(toZ-fromZ)/length,reach:length/2,delay,span:14.5-delay*.55+random()*.8,south:i<11}
  })
  const capacity = COUNT + CROSSERS + WAITERS;
  const bodies = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), new T.MeshLambertMaterial(), capacity * PARTS);
  const shadows = new T.InstancedMesh(new T.CircleGeometry(1, 12), new T.MeshBasicMaterial({
    color: 0x241c18, transparent: true, opacity: 0.18, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2,
  }), capacity);
  bodies.count = shadows.count = 0;
  bodies.frustumCulled = shadows.frustumCulled = false;
  bodies.instanceMatrix.setUsage(T.DynamicDrawUsage);
  shadows.instanceMatrix.setUsage(T.DynamicDrawUsage);
  scene.add(bodies, shadows);

  const figure = new T.Object3D(), part = new T.Object3D();
  const matrix = new T.Matrix4(), color = new T.Color();
  let active = [], lastX = Infinity, lastZ = Infinity, cursor = 0;
  function ellipse(x, y, z, sx, sy, sz, tint, bend = 0) {
    part.position.set(x, y, z);
    part.scale.set(sx, sy, sz);
    part.rotation.set(bend, 0, 0);
    part.updateMatrix();
    bodies.setMatrixAt(cursor, matrix.multiplyMatrices(figure.matrix, part.matrix));
    bodies.setColorAt(cursor++, color.setHex(tint));
  }
  function bone(x, y, z, length, width, tint, bend) {
    const endY = y - Math.cos(bend) * length;
    const endZ = z - Math.sin(bend) * length;
    ellipse(x, (y + endY) / 2, (z + endZ) / 2, width, length * 0.61, width * 0.91, tint, bend);
    return [endY, endZ];
  }

  function atStop(stop, choices) {
    if (stopWaiters.has(stop)) return stopWaiters.get(stop);
    let nearest, distance = 4.5;
    for (const { route } of choices) {
      const sx = stop.x - route.x, sz = stop.z - route.z;
      const along = Math.max(-route.reach, Math.min(route.reach, sx * route.dx + sz * route.dz));
      const d = Math.hypot(sx - along * route.dx, sz - along * route.dz);
      if (d < distance) { nearest = route; distance = d; }
    }
    if (!nearest || !walkable(stop.x, stop.z)) return [];
    const { dx, dz } = nearest;
    const hash = Math.abs(Math.floor(stop.x * 31 + stop.z * 13));
    const waiting = [];
    for (let i = 0; i < 2 + hash % 3; i++) {
      const distance = (.85 + i * .8) * (hash % 2 ? 1 : -1);
      const x = stop.x + dx * distance + dz * (.38 + (i % 2) * .42);
      const z = stop.z + dz * distance - dx * (.38 + (i % 2) * .42);
      if (walkable(x, z) && walkable(x + .23, z) && walkable(x - .23, z)) {
        waiting.push({ ...appearance(), phase: random() * 40, x, z, dx, dz, waiting: true });
      }
    }
    stopWaiters.set(stop, waiting);
    return waiting;
  }

  function refresh(x, z) {
    const choices = [];
    const nearbyStops = [];
    for (let i = Math.floor((x - REACH) / CELL); i <= Math.floor((x + REACH) / CELL); i++) {
      for (let j = Math.floor((z - REACH) / CELL); j <= Math.floor((z + REACH) / CELL); j++) {
        for (const route of nearby.get(i + ':' + j) ?? []) {
          const d = (route.x - x) ** 2 + (route.z - z) ** 2;
          if (d < REACH ** 2) choices.push({ route, d });
        }
        for (const stop of stops.get(i + ':' + j) ?? []) {
          const d = (stop.x - x) ** 2 + (stop.z - z) ** 2;
          if (d < REACH ** 2) nearbyStops.push({ stop, d });
        }
      }
    }
    choices.sort((a, b) => a.d - b.d);
    active = [];
    for (const { route: r } of choices) {
      if (active.length === COUNT) break;
      if (r.valid === undefined) {
        r.valid = true;
        for (const t of [-1, -0.5, 0, 0.5, 1]) {
          const x = r.x + r.dx * r.reach * t, z = r.z + r.dz * r.reach * t;
          if (!walkable(x, z) || !walkable(x - r.dz * 0.22, z + r.dx * 0.22)
            || !walkable(x + r.dz * 0.22, z - r.dx * 0.22)) {
            r.valid = false;
            break;
          }
        }
      }
      if (r.valid && !active.some(a => (a.x - r.x) ** 2 + (a.z - r.z) ** 2 < 22)) active.push(r);
    }
    nearbyStops.sort((a, b) => a.d - b.d);
    const waiting = [];
    for (const { stop } of nearbyStops) {
      if (waiting.length >= WAITERS) break;
      for (const person of atStop(stop, choices)) {
        if (waiting.length === WAITERS) break;
        if (!waiting.some(other => Math.hypot(person.x - other.x, person.z - other.z) < .65)) waiting.push(person);
      }
    }
    active.push(...waiting);
    if(Math.hypot(x-1508,z-3307)<125)active.push(...crowd)
  }

  return (x, z, time) => {
    if ((x - lastX) ** 2 + (z - lastZ) ** 2 > 13 ** 2) {
      refresh(x, z);
      lastX = x;
      lastZ = z;
    }
    cursor = 0;
    for (let i = 0; i < active.length; i++) {
      const r = active[i];
      const stride = r.waiting ? 0 : (time * r.pace + r.phase) % (r.reach * 4);
      const progress = r.span ? Math.min(1,Math.max(0,(time%32-r.delay)/r.span)) : null;
      const forward = r.span ? (Math.floor(time/32)%2===0)===r.south : stride < r.reach * 2;
      const offset = r.waiting ? 0 : r.span ? (2*progress-1)*r.reach*(forward?1:-1) : forward ? stride - r.reach : r.reach * 3 - stride;
      const walking = !r.waiting && (!r.span || progress > 0 && progress < 1);
      const step = r.span ? Math.PI * (2 * r.reach * progress) / .75 : (time * r.pace + r.phase) * 5.1;
      const swing = walking ? Math.sin(step) : 0;
      const bob = -0.008 + Math.abs(swing) * 0.026;
      const px = r.x + r.dx * offset, pz = r.z + r.dz * offset;
      const elevation = terrain(px,pz) + (r.span ? GROUND*Math.max(0,1-Math.min(progress,1-progress)*17) : GROUND);
      figure.position.set(px, elevation + bob, pz);
      const idleTurn = Math.sin(time * .85 + r.phase) * .27;
      figure.rotation.y = Math.atan2(r.dx, r.dz) + (r.waiting ? Math.PI / 2 + idleTurn : (forward ? 0 : Math.PI) + (walking ? 0 : idleTurn));
      figure.scale.set(r.size * r.build, r.size, r.size);
      figure.updateMatrix();

      ellipse(0, 1.28, 0, 0.205, 0.294, 0.108, r.shirt, 0.024);
      ellipse(0, 0.991, 0, 0.161, 0.133, 0.092, r.pants);
      ellipse(0, 1.51, 0.005, 0.058, 0.083, 0.052, r.skin);
      ellipse(0, 1.66, 0.014, 0.093, 0.128, 0.084, r.skin);
      ellipse(0, 1.705, -0.011, 0.095, 0.101, 0.091, r.hair);
      ellipse(0, 1.65, 0.085, 0.023, 0.026, 0.020, r.skin);
      for (const side of [-1, 1]) {
        const wave = swing * side;
        const [knee, kneeZ] = bone(side * 0.085, 0.965, 0, 0.415, 0.074, r.pants, wave * 0.52);
        const lift = Math.max(0, wave);
        const [ankle, ankleZ] = bone(side * 0.085, knee, kneeZ, 0.442, 0.054, r.pants, wave * 0.37 + lift * 0.47);
        ellipse(side * 0.085, Math.max(0.047, ankle - 0.053), ankleZ + 0.052, 0.056, 0.048, 0.117, r.shoes, wave * 0.15);
        const [elbow, elbowZ] = bone(side * 0.205, 1.417, 0, 0.251, 0.057, r.shirt, -wave * 0.47);
        const [wrist, wristZ] = bone(side * 0.22, elbow, elbowZ, 0.249, 0.041, r.sleeves ? r.shirt : r.skin, -wave * 0.41 - 0.17);
        ellipse(side * 0.221, wrist - 0.024, wristZ, 0.038, 0.052, 0.034, r.skin, -wave * 0.34);
      }
      if (r.bag) {
        ellipse(0, 1.253, -0.132, 0.142, 0.208, 0.095, r.bag, 0.048);
        for (const side of [-1, 1]) ellipse(side * 0.128, 1.347, 0.088, 0.022, 0.136, 0.019, r.bag, 0.18);
      }

      part.position.set(px, elevation + 0.009, pz);
      part.scale.set(0.35, 0.26, 1);
      part.rotation.set(-Math.PI / 2, 0, 0);
      part.updateMatrix();
      shadows.setMatrixAt(i, part.matrix);
    }
    bodies.count = cursor;
    shadows.count = active.length;
    bodies.instanceMatrix.needsUpdate = shadows.instanceMatrix.needsUpdate = true;
    if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
  };
}
