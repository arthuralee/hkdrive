import {height as terrain} from './elevation.js'
import * as T from 'three';
import {streetZone} from './shop-zones.js';
import {nathanPedestrianRoutes,nearNathanStreet} from './nathan-street.js';

const COUNT = 40, CROSSERS = 22;
const WAITERS = 12;
const PILOT_WALK_LENGTH = 9;
const WALK_SPACING_SQUARED = 22;
const PILOT_SPACING_SQUARED = 9;
const CELL = 30;
const REACH = 105;
const PARTS = 29;
const GROUND = 0.135;
const clothes = [0x314c63, 0x75878e, 0xc1aa98, 0x926d68, 0x647354, 0xc7bfae, 0x3e4b45, 0x94563f, 0xbbbfc1];
const trousers = [0x303039, 0x4f535b, 0x45424b, 0x38485c, 0x756b57, 0x333d3e];
const complexions = [0xc9906e, 0xe0ae8e, 0xa77356, 0xf1c4a2, 0x8b5a44, 0xd2a582];
const hair = [0x292328, 0x35302c, 0x443635, 0x1e2023, 0x534136];
const bags = [0x4b4544, 0x6e614d, 0x515760, 0x49484e];
const mongKokClothes = [0x263743, 0xa5aaa5, 0xd4c2b0, 0x75806e, 0x895d50, 0x445367,
  0x272b30, 0xd1d1c8, 0x6b5453, 0x354d64, 0xa4a897, 0x815842];

export function eastPointCrossingActive(time) {
  const second = time % 32;
  return second < 16 || second > 30;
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

function walkableGrade(x, z, dx, dz) {
  const left = terrain(x - dz * .42, z + dx * .42);
  const right = terrain(x + dz * .42, z - dx * .42);
  const front = terrain(x + dx * .45, z + dz * .45);
  const back = terrain(x - dx * .45, z - dz * .45);
  return Math.abs(left - right) <= .22 && Math.abs(front - back) <= .36;
}

const fixtureBounds = new WeakMap();

// The marking ranges identify the rendered pieces of each fixture.
// Cache their footprint at body height so only live, nearby pieces are tested.
function meshFootprints(mesh) {
  const cached = fixtureBounds.get(mesh);
  if (cached) return cached;
  const positions = mesh.geometry.attributes.position;
  const point = new T.Vector3();
  const bounds = new Map();
  mesh.updateWorldMatrix(true, false);
  for (const {item, first, last} of mesh.userData.fragile) {
    if (item.broken) continue;
    let f = bounds.get(item);
    if (!f) {
      f = {item,left:Infinity,right:-Infinity,top:Infinity,bottom:-Infinity};
      bounds.set(item, f);
    }
    for (let i = first; i < last; i++) {
      point.fromBufferAttribute(positions, i).applyMatrix4(mesh.matrixWorld);
      if (point.y > item.y + 1.95 || point.y < item.y - 1) continue;
      f.left = Math.min(f.left, point.x); f.right = Math.max(f.right, point.x);
      f.top = Math.min(f.top, point.z); f.bottom = Math.max(f.bottom, point.z);
    }
  }
  const result = [...bounds.values()].filter(f => f.left <= f.right);
  fixtureBounds.set(mesh, result);
  return result;
}

function pedestrianObstacles(scene, x, z) {
  const footprints = [], rails = [];
  scene.traverseVisible(mesh => {
    for (const rail of mesh.userData.pedestrianRails || []) {
      if (Math.hypot(rail.x - x, rail.z - z) < REACH + 16) rails.push(rail);
    }
    const ranges = mesh.userData.fragile;
    if (!ranges?.length || mesh.isInstancedMesh) return;
    const nearby = item => !item.broken && Math.hypot(item.x - x, item.z - z) < REACH + 16;
    if (!fixtureBounds.has(mesh) && !ranges.some(({item}) => nearby(item))) return;
    for (const f of meshFootprints(mesh)) {
      if (nearby(f.item)) footprints.push(f);
    }
  });
  const cells = index(footprints, f => [f.left-.38,f.top-.38,f.right+.38,f.bottom+.38]);
  const railCells = index(rails, ({x,z,dx,dz,halfSpan}) => {
    const width = Math.abs(dx) * halfSpan + .42, depth = Math.abs(dz) * halfSpan + .42;
    return [x-width,z-depth,x+width,z+depth];
  });
  return (x, z) => {
    const key = Math.floor(x / CELL) + ':' + Math.floor(z / CELL);
    return (cells.get(key) || []).some(f =>
      !f.item.broken && Math.hypot(x - Math.max(f.left, Math.min(f.right, x)),
        z - Math.max(f.top, Math.min(f.bottom, z))) < .38) ||
      (railCells.get(key) || []).some(rail => {
        const sx = x - rail.x, sz = z - rail.z;
        const along = Math.max(-rail.halfSpan, Math.min(rail.halfSpan, sx * rail.dx + sz * rail.dz));
        return Math.hypot(sx - along * rail.dx, sz - along * rail.dz) < .42;
      });
  };
}

function clearWalk(route, blocked) {
  const {x,z,dx,dz,reach} = route;
  const count = Math.max(2, Math.ceil(2 * reach / .55));
  let first = -1, start = 0, length = 0;
  for (let i = 0; i <= count + 1; i++) {
    const t = reach * (2 * i / count - 1);
    if (i <= count && walkableGrade(x + dx*t,z + dz*t,dx,dz) && !blocked(x + dx*t,z + dz*t)) {
      if (first < 0) first = i;
      continue;
    }
    if (first >= 0 && i - 1 - first > length) {
      start = first;
      length = i - 1 - first;
    }
    first = -1;
  }
  const span = reach * length / count;
  if (span < .6) return null;
  if (length === count) return route;
  const mid = reach * ((2 * start + length) / count - 1);
  return {...route,x:x+dx*mid,z:z+dz*mid,reach:span};
}

export function pedestrians(scene, data, net) {
  // The road corridor is the only surfaced route at these hillsides.
  // The imported map also carries uphill trails through the broad verge.
  const vergeRoads = /^(?:Tai Tam|Stanley Gap) Road$/;
  function besidePavement(x, z) {
    if (!net || x < 3500 || x > 6200 || z < 7400 || z > 9700) return true;
    let closest, gap = Infinity;
    for (const e of net.around(x, z)) {
      if (e.r.tunnel || e.r.deck) continue;
      const along = Math.max(0, Math.min(e.len, (x - e.a.x) * e.dx + (z - e.a.z) * e.dz));
      const distance = Math.hypot(x - e.a.x - e.dx * along, z - e.a.z - e.dz * along) - e.r.w / 2;
      if (distance >= gap) continue;
      closest = e;
      gap = distance;
    }
    return !closest || !vergeRoads.test(closest.r.en) || gap <= 9;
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
  // Only follow mapped public footpaths clipped to the final pavements.
  // A paved median without a path must never become a route.
  for (const [,ax,az,bx,bz] of data.walkPaths || []) {
    const length=Math.hypot(bx-ax,bz-az)
    if (!(length > 0)) continue;
    const dx=(bx-ax)/length,dz=(bz-az)/length
    const pieces=Math.ceil(length/27)
    for(let i=0;i<pieces;i++){
      const mid=(i+.5)*length/pieces
      routes.push({x:ax+dx*mid,z:az+dz*mid,dx,dz,reach:length/(2*pieces),
        pace:.88+random()*.47,phase:random()*40,...appearance()})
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
  if (data.storePilot) {
    for (const route of routes) {
      const { x, z, dx, dz, reach } = route;
      const pieces = Math.ceil(2 * reach / PILOT_WALK_LENGTH);
      const halfLength = reach / pieces;
      for (let i = 0; i < pieces; i++) {
        const offset = (2 * i + 1) * halfLength - reach;
        const px = x + dx * offset, pz = z + dz * offset;
        const zone = streetZone(px, pz);
        if (!zone || halfLength < .7 ||
            streetZone(px - dx * halfLength, pz - dz * halfLength) !== zone ||
            streetZone(px + dx * halfLength, pz + dz * halfLength) !== zone) continue;
        (route.pilot ??= []).push({
          ...appearance(), zone, x: px, z: pz, dx, dz,
          // Leave room at shared endpoints where adjacent walkers turn around.
          reach: halfLength - .4, pace: .88 + random() * .47, phase: random() * 40,
        });
      }
    }
  }
  let nathan,nathanPaths=[],nathanQueues=[];
  const dress = route => {
    const outfit = appearance();
    return {...route,...outfit,nathan:true,phase:random()*40,pace:.86+random()*.5,
      shirt:pick(mongKokClothes),sleeves:random()<.64,hairstyle:Math.floor(random()*5),
      mask:random()<.21,shopBag:!outfit.bag&&random()<.28?pick([0xc3a889,0xa44c45,0xd2cfc1,0x8e9581]):0};
  };
  function refreshNathan(x,z) {
    if (!nearNathanStreet(x,z,90)) return false;
    const latest=nathanPedestrianRoutes(data);
    if (latest===nathan) return false;
    nathan=latest;
    const citySeed=seed;
    seed=619021;
    nathanPaths=nathan.paths.map(dress);
    nathanQueues=nathan.queues.map(dress);
    seed=citySeed;
    return true;
  }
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
  let blocked = () => false;
  let active = [], lastX = Infinity, lastZ = Infinity, lastZone, cursor = 0;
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
    if (!nearest) return [];
    const { dx, dz } = nearest;
    const hash = Math.abs(Math.floor(stop.x * 31 + stop.z * 13));
    const waiting = [];
    const along=(stop.x-nearest.x)*dx+(stop.z-nearest.z)*dz
    const base=Math.max(-nearest.reach,Math.min(nearest.reach,along))
    const queueSize = 2 + hash % 3;
    const stopZone = data.storePilot && streetZone(stop.x, stop.z);
    for(let i=0;i<queueSize+(stopZone?1:0);i++){
      const offset=base+(i%2?-1:1)*Math.ceil(i/2)*.88
      if(Math.abs(offset)>nearest.reach)continue
      const x=nearest.x+dx*offset,z=nearest.z+dz*offset
      const pilotZone = i === queueSize ? stopZone : undefined;
      if (blocked(x, z) || !walkableGrade(x, z, dx, dz)) continue;
      if (pilotZone && streetZone(x, z) !== pilotZone) continue;
      waiting.push({...appearance(),phase:random()*40,x,z,dx,dz,waiting:true,pilotZone})
    }
    stopWaiters.set(stop, waiting);
    return waiting;
  }

  function refresh(x, z, zone) {
    const obstacles = pedestrianObstacles(scene, x, z);
    blocked = (x, z) => !besidePavement(x, z) || obstacles(x, z);
    const choices = [];
    const nearbyStops = [];
    const onNathan = nathan?.near(x,z,46);
    for (let i = Math.floor((x - REACH) / CELL); i <= Math.floor((x + REACH) / CELL); i++) {
      for (let j = Math.floor((z - REACH) / CELL); j <= Math.floor((z + REACH) / CELL); j++) {
        for (const route of nearby.get(i + ':' + j) ?? []) {
          if (onNathan && nathan.near(route.x,route.z,4.7)) continue;
          const d = (route.x - x) ** 2 + (route.z - z) ** 2;
          if (d >= REACH ** 2) continue;
          const walk = clearWalk(route, blocked);
          if (walk) choices.push({ route: walk, d });
        }
        for (const stop of stops.get(i + ':' + j) ?? []) {
          if (onNathan && nathan.near(stop.x,stop.z,3.5)) continue;
          const d = (stop.x - x) ** 2 + (stop.z - z) ** 2;
          if (d < REACH ** 2) nearbyStops.push({ stop, d });
        }
      }
    }
    if (onNathan) for (const route of nathanPaths) {
      const d = (route.x - x) ** 2 + (route.z - z) ** 2;
      if (d >= REACH ** 2) continue;
      const walk = clearWalk(route,blocked);
      if (walk) choices.push({route:walk,d:d*.74});
    }
    choices.sort((a, b) => a.d - b.d);
    active = [];
    const replaced = new Set();
    if (zone) {
      const local = [];
      for (const { route } of choices) {
        for (const person of route.pilot ?? []) {
          if (person.zone !== zone) continue;
          const d = (person.x - x) ** 2 + (person.z - z) ** 2;
          if (d >= REACH ** 2) continue;
          const walk = clearWalk(person, blocked);
          if (walk) local.push({ person: walk, route, d });
        }
      }
      local.sort((a, b) => a.d - b.d);
      for (const { person, route } of local) {
        if (active.length === COUNT) break;
        if (active.some(a => (a.x - person.x) ** 2 + (a.z - person.z) ** 2 < PILOT_SPACING_SQUARED)) continue;
        active.push(person);
        replaced.add(route);
      }
    }
    for (const { route: r } of choices) {
      if (active.length === COUNT) break;
      if (!replaced.has(r) && !active.some(a => (a.x - r.x) ** 2 + (a.z - r.z) ** 2 < WALK_SPACING_SQUARED)) active.push(r);
    }
    nearbyStops.sort((a, b) => a.d - b.d);
    const waiting = [];
    if (onNathan) {
      const queue = nathanQueues.map(person=>({person,d:(person.x-x)**2+(person.z-z)**2}));
      queue.sort((a,b)=>a.d-b.d);
      for (const {person,d} of queue) {
        if (waiting.length >= WAITERS || d >= REACH ** 2) break;
        if (blocked(person.x,person.z) || !walkableGrade(person.x,person.z,person.dx,person.dz)) continue;
        if (!waiting.some(other=>Math.hypot(person.x-other.x,person.z-other.z)<.76)) waiting.push(person);
      }
    }
    for (const { stop } of nearbyStops) {
      if (waiting.length >= WAITERS) break;
      for (const person of atStop(stop, choices)) {
        if (waiting.length === WAITERS) break;
        if (person.pilotZone && person.pilotZone !== zone) continue;
        if (!waiting.some(other => Math.hypot(person.x - other.x, person.z - other.z) < .65)) waiting.push(person);
      }
    }
    active.push(...waiting);
    if(Math.hypot(x-1508,z-3307)<125)active.push(...crowd)
  }

  return (x, z, time) => {
    const zone = data.storePilot ? streetZone(x, z) : undefined;
    if (refreshNathan(x,z) || zone !== lastZone || (x - lastX) ** 2 + (z - lastZ) ** 2 > 13 ** 2) {
      refresh(x, z, zone);
      lastZone = zone;
      lastX = x;
      lastZ = z;
    }
    cursor = 0;
    let shadowCount = 0;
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
      if (blocked(px, pz)) continue;
      const elevation = terrain(px,pz) + (r.span ? GROUND*Math.max(0,1-Math.min(progress,1-progress)*17) : GROUND);
      figure.position.set(px, elevation + bob, pz);
      const idleTurn = Math.sin(time * .85 + r.phase) * .27;
      const yaw = Math.atan2(r.dx, r.dz) + (r.waiting ? (r.waitYaw??Math.PI/2) + idleTurn : (forward ? 0 : Math.PI) + (walking ? 0 : idleTurn));
      figure.rotation.y = yaw;
      figure.scale.set(r.size * r.build, r.size, r.size);
      figure.updateMatrix();

      ellipse(0, 1.28, 0, 0.205, 0.294, 0.108, r.shirt, 0.024);
      ellipse(0, 0.991, 0, 0.161, 0.133, 0.092, r.pants);
      ellipse(0, 1.51, 0.005, 0.058, 0.083, 0.052, r.skin);
      ellipse(0, 1.66, 0.014, 0.093, 0.128, 0.084, r.skin);
      ellipse(0, 1.705, -0.011, 0.095, 0.101, 0.091, r.hair);
      ellipse(0, 1.65, 0.085, 0.023, 0.026, 0.020, r.skin);
      if (r.nathan) {
        if (r.hairstyle === 1) ellipse(0,1.701,-.103,.051,.052,.052,r.hair);
        if (r.hairstyle === 2) ellipse(0,1.647,-.047,.095,.097,.065,r.hair);
        if (r.hairstyle === 3) ellipse(0,1.562,-.082,.105,.144,.048,r.hair);
        if (r.hairstyle === 4) ellipse(.029,1.757,.028,.072,.049,.072,r.hair,-.18);
        if (r.mask) ellipse(0,1.632,.071,.071,.043,.032,0xb6c9cc);
        if (r.sleeves) ellipse(0,1.298,.104,.008,.186,.008,0x484b49,.028);
      }
      for (const side of [-1, 1]) {
        const wave = swing * side;
        const [knee, kneeZ] = bone(side * 0.085, 0.965, 0, 0.415, 0.074, r.pants, wave * 0.52);
        const lift = Math.max(0, wave);
        const [ankle, ankleZ] = bone(side * 0.085, knee, kneeZ, 0.442, 0.054, r.pants, wave * 0.37 + lift * 0.47);
        const shoeX = side * .085 * r.size * r.build;
        const shoeZ = (ankleZ + .052) * r.size;
        const grade = terrain(px + Math.cos(yaw)*shoeX + Math.sin(yaw)*shoeZ,
          pz - Math.sin(yaw)*shoeX + Math.cos(yaw)*shoeZ) - terrain(px,pz);
        ellipse(side * .085, Math.max(.047, ankle - .062) + grade/r.size - bob/r.size,
          ankleZ + .052, .056, .048, .117, r.shoes, wave * .15);
        const [elbow, elbowZ] = bone(side * 0.205, 1.417, 0, 0.251, 0.057, r.shirt, -wave * 0.47);
        const [wrist, wristZ] = bone(side * 0.22, elbow, elbowZ, 0.249, 0.041, r.sleeves ? r.shirt : r.skin, -wave * 0.41 - 0.17);
        ellipse(side * 0.221, wrist - 0.024, wristZ, 0.038, 0.052, 0.034, r.skin, -wave * 0.34);
        if (r.shopBag && side===1) {
          ellipse(.247,wrist-.21,wristZ,.095,.143,.053,r.shopBag);
          ellipse(.239,wrist-.095,wristZ,.025,.091,.021,0xb9a785);
        }
      }
      if (r.bag) {
        ellipse(0, 1.253, -0.132, 0.142, 0.208, 0.095, r.bag, 0.048);
        for (const side of [-1, 1]) ellipse(side * 0.128, 1.347, 0.088, 0.022, 0.136, 0.019, r.bag, 0.18);
      }

      part.position.set(px, elevation + 0.009, pz);
      part.scale.set(0.35, 0.26, 1);
      part.rotation.set(-Math.PI / 2, 0, 0);
      part.updateMatrix();
      shadows.setMatrixAt(shadowCount++, part.matrix);
    }
    bodies.count = cursor;
    shadows.count = shadowCount;
    bodies.instanceMatrix.needsUpdate = shadows.instanceMatrix.needsUpdate = true;
    if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
  };
}
