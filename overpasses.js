import * as THREE from 'three';
import { height } from './elevation.js';

// Centerlines are from the bridge-tagged OSM ways in raw.json. Only the
// omitted ways get decks. Mapped Wong Chuk Hang roadway gets edge cladding.
const sites = [
  {
    road: 'Connaught Road West',
    decks: [
      {
        ids: [995099194, 437408674, 1195057094, 1195057095, 1195057093, 258343928, 1195057097],
        width: 10.7, clearance: 9,
        line: [[-2434.78,2371.08],[-2425.31,2372],[-2297.51,2385.97],[-2263.54,2390.67],[-2255.13,2392.21],[-2238.36,2398.14],[-2230.86,2401.2],[-2184.18,2411.21]],
      },
      {
        ids: [1195057098, 263962409, 1195057099, 1195057100],
        width: 10.7, clearance: 9,
        line: [[-2460.35,2325.64],[-2438.21,2324.34],[-2411.03,2325.19],[-2396.63,2326.98],[-2373.13,2331.31],[-2345.81,2338.41],[-2329.27,2344.64],[-2284.09,2362.1],[-2222.03,2385.63]],
      },
      {
        ids: [1475325547, 1475325546, 210937824, 1195057096],
        width: 7.1, clearance: 6.8,
        line: [[-2439.07,2386.86],[-2384.31,2390.81],[-2348.13,2394.53],[-2264.92,2401.93],[-2256.74,2402.66]],
      },
    ],
  },
  {
    road: 'Robinson Road',
    decks: [
      {
        ids: [155738198], width: 4.6, clearance: 11,
        line: [[-1804.95,3594.4],[-1799.1,3600.79],[-1791.86,3605.17],[-1784.82,3606.86],[-1778.07,3606.04],[-1770.29,3602.35],[-1767.22,3599.98],[-1730.97,3568.04]],
      },
      {
        ids: [84809510], width: 7, clearance: 6.4,
        line: [[-1759.82,3580.33],[-1751.58,3576.9],[-1743.23,3571.36],[-1738.9,3566.94],[-1734.37,3559.52],[-1732,3553.43],[-1730.97,3548.22],[-1731.59,3542.9],[-1734.89,3537.04]],
      },
      {
        ids: [451886564, 84809507], width: 5.6, clearance: 6.4,
        line: [[-1734.89,3537.04],[-1714.44,3549.54],[-1706.79,3552.99],[-1699.05,3555.88],[-1688.16,3559.14],[-1675.88,3559.53]],
      },
      {
        ids: [666131616], width: 4.3, clearance: 6.4,
        line: [[-1730.97,3568.04],[-1725.82,3564.72],[-1720.67,3562.51],[-1715.52,3561.4],[-1692.02,3559.46],[-1688.16,3559.14]],
      },
    ],
  },
  {
    road: 'Wong Chuk Hang Road',
    panels: [1207943319, 376510160, 1207943316],
  },
];

function localRoads(roads, x, z) {
  const segments = [];
  for (const road of roads) {
    if (road.tunnel) continue;
    for (let i = 1; i < road.p.length; i++) {
      const a = road.p[i - 1], b = road.p[i];
      if (Math.max(a[0], b[0]) < x - 390 || Math.min(a[0], b[0]) > x + 390
        || Math.max(a[1], b[1]) < z - 390 || Math.min(a[1], b[1]) > z + 390) continue;
      const dx = b[0] - a[0], dz = b[1] - a[1];
      const lengthSquared = dx * dx + dz * dz;
      if (lengthSquared > .01) segments.push({a, dx, dz, lengthSquared, width: road.w || 6, id: road.id});
    }
  }
  return segments;
}

function distanceToRoad(x, z, segments, excluded) {
  let distance = Infinity;
  for (const {a, dx, dz, lengthSquared, width, id} of segments) {
    if (id === excluded) continue;
    const fraction = THREE.MathUtils.clamp(((x - a[0]) * dx + (z - a[1]) * dz) / lengthSquared, 0, 1);
    distance = Math.min(distance, Math.hypot(x - a[0] - dx * fraction, z - a[1] - dz * fraction) - width / 2);
  }
  return distance;
}

function subdivide(line) {
  const points = [line[0]];
  for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i - 1], [endX, endZ] = line[i];
    const parts = Math.max(1, Math.ceil(Math.hypot(endX - x, endZ - z) / 7));
    for (let part = 1; part <= parts; part++) {
      points.push([THREE.MathUtils.lerp(x, endX, part / parts), THREE.MathUtils.lerp(z, endZ, part / parts)]);
    }
  }
  return points;
}

function renderDeck(parts, deck, segments) {
  const points = subdivide(deck.line);
  const y = points.map(([x, z]) => height(x, z) + deck.clearance);
  // Enforce headroom over the entire span while keeping a continuous grade.
  for (let i = 1; i < points.length; i++) {
    const [x, z] = points[i - 1], [endX, endZ] = points[i];
    const minimum = height((x + endX) / 2, (z + endZ) / 2) + 6.2;
    y[i - 1] = Math.max(y[i - 1], minimum);
    y[i] = Math.max(y[i], minimum);
  }
  for (let i = 1; i < points.length; i++) {
    const [x, z] = points[i - 1], [endX, endZ] = points[i];
    const dx = endX - x, dz = endZ - z;
    const length = Math.hypot(dx, dz);
    const nx = dz / length, nz = -dx / length;
    const midX = (x + endX) / 2, midZ = (z + endZ) / 2;
    const top = (y[i - 1] + y[i]) / 2;
    const angle = Math.atan2(dx, dz), rise = y[i] - y[i - 1];
    parts.push([midX, top - .72, midZ, deck.width, 1.45, length + .33, angle, 0xa19d91, rise]);
    parts.push([midX, top - .025, midZ, deck.width - .2, .12, length + .25, angle, 0x696c69, rise]);
    for (const side of [-1, 1]) {
      const offset = side * (deck.width / 2 - .21);
      const sx = midX + nx * offset, sz = midZ + nz * offset;
      parts.push([sx, top + .3, sz, .42, .66, length + .38, angle, 0xb5b1a6, rise]);
      parts.push([sx, top + .7, sz, .13, .12, length + .24, angle, 0x717c76, rise]);
    }
    if (i % 5 !== 2) continue;
    const offsets = [0, -deck.width * .27, deck.width * .27];
    for (const offset of offsets) {
      const sx = midX + nx * offset, sz = midZ + nz * offset;
      if (distanceToRoad(sx, sz, segments) < 1.9) continue;
      const ground = height(sx, sz);
      const underside = top - 1.43;
      if (underside - ground < 2) continue;
      parts.push([sx, ground + .22, sz, 2.05, .54, 2.15, angle, 0x9b978c, 0]);
      parts.push([sx, (ground + underside) / 2, sz, 1.18, underside - ground, 1.43, angle, 0xaaa69a, 0]);
      parts.push([sx, underside - .2, sz, 2.65, .48, 1.72, angle, 0x9e998b, 0]);
      break;
    }
  }
}

function renderGreenPanels(parts, road, segments) {
  const points = subdivide(road.p);
  for (let i = 1; i < points.length; i++) {
    const [x, z] = points[i - 1], [endX, endZ] = points[i];
    const dx = endX - x, dz = endZ - z, length = Math.hypot(dx, dz);
    const angle = Math.atan2(dx, dz);
    const rise = height(endX, endZ) - height(x, z);
    for (const side of [-1, 1]) {
      const offset = side * (road.w / 2 + .24) / length;
      const sx = (x + endX) / 2 + dz * offset;
      const sz = (z + endZ) / 2 - dx * offset;
      if (distanceToRoad(sx, sz, segments, road.id) < .33) continue;
      const top = height((x + endX) / 2, (z + endZ) / 2);
      parts.push([sx, top + .10, sz, .32, .66, length + .04, angle, 0x929489, rise]);
      parts.push([sx, top + .91, sz, .19, 1.27, length + .04, angle, 0x40a66b, rise]);
      parts.push([sx, top + 1.57, sz, .19, .07, length + .04, angle, 0x287e55, rise]);
    }
  }
}

export function overpasses(world, data, stops) {
  const geometry = new THREE.BoxGeometry();
  const material = new THREE.MeshLambertMaterial();
  const object = new THREE.Object3D();
  const color = new THREE.Color();
  const byId = new Map(data.roads.map(road => [road.id, road]));
  const views = [];
  for (const site of sites) {
    const stop = stops.find(item => item.profile.road === site.road);
    if (!stop) continue;
    const {x, z} = stop;
    const segments = localRoads(data.roads, x, z);
    const parts = [];
    for (const deck of site.decks || []) {
      if (!deck.ids.some(id => byId.has(id))) renderDeck(parts, deck, segments);
    }
    for (const id of site.panels || []) {
      const road = byId.get(id);
      if (road) renderGreenPanels(parts, road, segments);
    }
    if (!parts.length) continue;
    const mesh = new THREE.InstancedMesh(geometry, material, parts.length);
    mesh.name = site.road + ' elevated structure';
    mesh.userData.solid = true;
    mesh.receiveShadow = true;
    mesh.visible = false;
    for (const [i, [px, y, pz, width, tall, length, angle, tint, rise]] of parts.entries()) {
      object.position.set(px, y, pz);
      object.rotation.set(0, angle, 0, 'YXZ');
      object.scale.set(width, tall, length);
      object.updateMatrix();
      object.matrix.elements[9] = rise;
      mesh.setMatrixAt(i, object.matrix);
      mesh.setColorAt(i, color.setHex(tint));
    }
    mesh.computeBoundingSphere();
    world.add(mesh);
    views.push({x, z, mesh});
  }
  return (x, z) => {
    for (const view of views) view.mesh.visible = Math.hypot(x - view.x, z - view.z) < 720;
  };
}
