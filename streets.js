import {rampOpenings} from './ramp-openings.js'
import {fixture as makeProp,bindRange} from './breakaway.js'
import {phase} from './signals.js'
import * as THREE from 'three';
import {height as terrainHeight} from './elevation.js';
import {drapePolygon} from './drape.js';
import {profileFor} from './photo-roads.js';
import {roadFurniture,wornPaint} from './road-surface.js';

const CELL = 16;
const TILE = 112;
const SIDEWALK = 0.135;
const WHITE = 0xe5e1d7;
const YELLOW = 0xe8ad24;
const POLE = 0x515f57;
const GALVANIZED = 0x727870;
const SIGNAL = 0x242723;
const BLUE = 0x275c7a;
const ARTERIAL = /^(trunk|primary|secondary|tertiary)(?:_link)?$/;
const LOCAL = /^(residential|unclassified|living_street)$/;
const DRIVABLE = /^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|road)(?:_link)?$/;
const AUTOWAY = /^(motorway|trunk)(?:_link)?$/;
const LONG_DASH = 10;

// The lower frontage roads and flyover lanes overlap here. Leave a gap in
// street furniture where the raised driving envelope meets the curb.
function clearFlyoverFixture({x,z}) {
  return Math.hypot(x - 855.4, z + 1771.5) > 2.2 &&
    Math.hypot(x - 1136.6, z - 3362.8) > 2.2;
}

function hash(n) {
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function coordHash(x, z, salt = 0) {
  return hash(Math.imul(Math.round(x * 2), 73856093) ^ Math.imul(Math.round(z * 2), 19349663) ^ salt);
}

function normalize(x, z) {
  const l = Math.hypot(x, z) || 1;
  return {x: x / l, z: z / l};
}

function point(x, z, y = 0.024) {
  return [x, y, z];
}

function move(p, along, sidestep, forward = p) {
  return {x: p.x + forward.dx * along - forward.dz * sidestep, z: p.z + forward.dz * along + forward.dx * sidestep};
}

function addTo(map, key, value) {
  let values = map.get(key);
  if (!values) map.set(key, values = []);
  values.push(value);
}

function* buildNetwork(input,openings) {
  const roads = [];
  const index = new Map();
  const nodes = new Map();

  for (const data of input) {
    yield;
    if (!DRIVABLE.test(data.kind) || !(data.w > 2)) continue;
    const pts = [];
    for (const [x, z] of data.p) {
      yield;
      if (!Number.isFinite(x) || !Number.isFinite(z)) continue;
      const prev = pts.at(-1);
      const distance = prev ? Math.hypot(x - prev.x, z - prev.z) : 0;
      if (prev && distance < 0.035) continue;
      pts.push({x, z, s: prev ? prev.s + distance : 0});
    }
    if (pts.length < 2) continue;
    const road = {
      ...data,
      pts,
      length: pts.at(-1).s,
      gaps: [],
      dataId:data.id,id: roads.length,
      half: data.w * 0.5,
      main: ARTERIAL.test(data.kind),
      auto: AUTOWAY.test(data.kind),
      local: LOCAL.test(data.kind),
    };
    if(!data.deck)roads.push(road);

    for (let i = 0; i < pts.length; i++) {
      yield;
      const a = pts[i];
      const b = pts[i + 1];
      const prev = pts[i - 1];
      const d1 = prev ? normalize(a.x - prev.x, a.z - prev.z) : null;
      const d2 = b ? normalize(b.x - a.x, b.z - a.z) : null;
      const d = d1 && d2 ? normalize(d1.x + d2.x, d1.z + d2.z) : d1 || d2;
      const dot = d2 ? d2.x * d.x + d2.z * d.z : 1;
      a.nx = -d.z / Math.max(0.64, dot);
      a.nz = d.x / Math.max(0.64, dot);
      if (d2) {
        a.dx = d2.x;
        a.dz = d2.z;
      }
      if(!data.deck)addTo(nodes, `${Math.round(a.x * 10)},${Math.round(a.z * 10)}`, {road, i, p: a});
      if (!b) continue;
      const segment = {a, b, road, len: b.s - a.s};
      const buffer = road.half + 4;
      for (let ix = Math.floor((Math.min(a.x, b.x) - buffer) / CELL); ix <= Math.floor((Math.max(a.x, b.x) + buffer) / CELL); ix++) {
        for (let iz = Math.floor((Math.min(a.z, b.z) - buffer) / CELL); iz <= Math.floor((Math.max(a.z, b.z) + buffer) / CELL); iz++) {
          addTo(index, `${ix},${iz}`, segment);
        }
      }
    }
  }

  function nearest(p, extra = 0, accept = null, overhang = 0) {
    if (!accept && openings?.contains(p.x,p.z,extra+.18)) return -1;
    const cell = index.get(`${Math.floor(p.x / CELL)},${Math.floor(p.z / CELL)}`);
    let depth = Infinity;
    if (cell) for (const {a, road, len} of cell) {
      if (accept && !accept(road, a)) continue;
      const dx = p.x - a.x, dz = p.z - a.z;
      const t = Math.min(len+overhang, Math.max(-overhang, dx * a.dx + dz * a.dz));
      depth = Math.min(depth, Math.hypot(dx - t * a.dx, dz - t * a.dz) - road.half);
      if (depth < extra - 0.5) return depth;
    }
    return depth;
  }

  const junctions = [];
  for (const hits of nodes.values()) {
    yield;
    const arms = [];
    for (const hit of hits) {
      const {road, i, p} = hit;
      for (const dir of [-1, 1]) {
        const target = road.pts[i + dir];
        if (!target) continue;
        const d = normalize(target.x - p.x, target.z - p.z);
        const same = arms.findIndex(a => a.dx * d.x + a.dz * d.z > 0.953);
        const arm = {
          ...hit, dx: d.x, dz: d.z, dir,
          entry: !road.one || dir === -1,
          exit: !road.one || dir === 1,
          reach: dir === 1 ? road.length - p.s : p.s,
        };
        if (same === -1) arms.push(arm);
        else if (arms[same].road.w < road.w) arms[same] = arm;
      }
    }
    if (arms.length < 3) continue;
    const p = hits[0].p;
    const relevant = arms.filter(a => a.road.main || a.road.local || a.road.w > 6.5);
    for (const {road, p: vertex} of hits) {
      const crossing = arms.filter(item => item.road !== road);
      const wider = Math.max(3, ...crossing.map(item => item.road.half));
      const gap = Math.min(17, wider + (relevant.length >= 3 ? 5.3 : 2.0));
      road.gaps.push([vertex.s - gap, vertex.s + gap]);
    }
    junctions.push({x: p.x, z: p.z, arms, relevant});
  }
  for (const road of roads) {
    yield;
    road.gaps.sort((a, b) => a[0] - b[0]);
    const spans = [];
    let end = 0;
    for (const [a, b] of road.gaps) {
      if (a > end) spans.push([end, a]);
      end = Math.max(end, b);
    }
    if (end < road.length) spans.push([end, road.length]);
    road.spans = spans;
  }

  return {roads, junctions, nearest};
}

function at(road, s, offset = 0) {
  const pts = road.pts;
  let lo = 0, hi = pts.length - 1;
  while (hi - lo > 1) {
    const middle = (hi + lo) >> 1;
    if (pts[middle].s <= s) lo = middle;
    else hi = middle;
  }
  const a = pts[lo], b = pts[hi];
  const t = THREE.MathUtils.clamp((s - a.s) / (b.s - a.s), 0, 1);
  return {
    x: a.x + (b.x - a.x) * t + (a.nx + (b.nx - a.nx) * t) * offset,
    z: a.z + (b.z - a.z) * t + (a.nz + (b.nz - a.nz) * t) * offset,
    dx: a.dx,
    dz: a.dz,
    end: b.s,
  };
}

function makeGeometryBatches(group, clip) {
  const batches = new Map();
  let prop=null;
  const colors = new Map();
  const paint = new THREE.MeshLambertMaterial({vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2});
  wornPaint(paint);
  const fixture = new THREE.MeshLambertMaterial({vertexColors: true});
  roadFurniture(fixture);
  const repairs = new THREE.MeshBasicMaterial({
    vertexColors: true, blending: THREE.MultiplyBlending, transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, toneMapped:false,
  });
  repairs.userData.groundPaint = true;
  const glows = new THREE.MeshBasicMaterial({vertexColors: true, side: THREE.DoubleSide, toneMapped: false});
  const getColor = (hex) => {
    if (!colors.has(hex)) colors.set(hex, new THREE.Color(hex));
    return colors.get(hex);
  };

  function face(material, points, hex = 0xffffff, uv, normal, indices, finish = 0) {
    const centerX = points.reduce((sum, p) => sum + p[0], 0) / points.length;
    const centerZ = points.reduce((sum, p) => sum + p[2], 0) / points.length;
    if(clip&&!clip(prop?.x??centerX,prop?.z??centerZ))return;
    const tileX = Math.floor(centerX / TILE) * TILE;
    const tileZ = Math.floor(centerZ / TILE) * TILE;
    const id = `${tileX}:${tileZ}:${material.id}`;
    let batch = batches.get(id);
    if (!batch) {
      batch = {material, tileX, tileZ, pos: [], col: [], idx: [], uv: [], norm: [], finish: []};
      batches.set(id, batch);
    }

    const color = material.vertexColors ? getColor(hex) : null;
    if (material === paint || material.userData.groundPaint) {
      for (let i = 2; i < points.length; i++) {
        const triangle = [0, i - 1, i].map(j => uv ? [...points[j], ...uv[j]] : points[j]);
        drapePolygon(triangle, piece => {
          append(batch, piece, color, uv ? piece.map(p => p.slice(3)) : undefined);
        });
      }
      return;
    }
    append(batch, points, color, uv, normal, indices, finish);
  }

  function append(batch, points, color, uv, normal, indices, finish = 0) {
    const {tileX, tileZ} = batch;
    if (!normal) {
      const a = points[0];
      normal = [0, 0, 0];
      for (let i = 2; i < points.length; i++) {
        const b = points[i - 1], c = points[i];
        const u = [b[0]-a[0], b[1]-a[1], b[2]-a[2]];
        const v = [c[0]-a[0], c[1]-a[1], c[2]-a[2]];
        const n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
        const length = Math.hypot(...n);
        if (length > 1e-8) {
          normal = n.map(value => value / length);
          break;
        }
      }
    }
    const first = batch.pos.length / 3;
    for (const [i, p] of points.entries()) {
      batch.pos.push(p[0] - tileX, p[1], p[2] - tileZ);
      const n = Array.isArray(normal[0]) ? normal[i] : normal;
      batch.norm.push(Math.round(n[0] * 127), Math.round(n[1] * 127), Math.round(n[2] * 127));
      if (batch.material === fixture) batch.finish.push(finish);
      if (color) batch.col.push(Math.round(color.r * 255), Math.round(color.g * 255), Math.round(color.b * 255));
      if (uv) batch.uv.push(...uv[i]);
      if (!indices && i >= 2) batch.idx.push(first, first + i - 1, first + i);
    }
    if(prop){
      const spans=batch.spans??=[],prev=spans.at(-1)
      if(prev?.item===prop&&prev.last===first)prev.last+=points.length
      else spans.push({item:prop,first,last:first+points.length})
    }
    if (indices) for (const index of indices) batch.idx.push(first + index);
  }

  function* flush() {
    for (const batch of batches.values()) {
      yield;
      const {material, tileX, tileZ, pos, idx, norm, col, uv, finish} = batch;
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geometry.setAttribute('normal', new THREE.Int8BufferAttribute(norm, 3, true));
      yield;
      if (finish.length) geometry.setAttribute('finish', new THREE.Uint8BufferAttribute(finish, 1));
      if (col.length) geometry.setAttribute('color', new THREE.Uint8BufferAttribute(col, 3, true));
      if (uv.length) geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geometry.setIndex(idx);
      yield;
      geometry.computeBoundingSphere();
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(tileX, 0, tileZ);
      for(const r of batch.spans||[])bindRange(mesh,r.item,r.first,r.last)
      mesh.receiveShadow = material !== glows;
      mesh.castShadow = material === fixture;
      if (material === fixture) mesh.userData.solid = true;
      if (material === paint || material.userData.groundPaint) mesh.renderOrder = material === repairs ? 0 : 1;
      group.add(mesh);
    }
    batches.clear();
  }

  return {face, paint, fixture, glows, repairs, flush, mark(item){prop=item}};
}

function makeIllustrator(draw,openings) {
  const {face, paint, fixture, glows, repairs} = draw;
  function flat(points, color, y = 0.024, material = paint) {
    let verts = points.map(p => point(p.x, p.z, y));
    const [a, b, c] = verts;
    if ((b[2]-a[2])*(c[0]-a[0]) - (b[0]-a[0])*(c[2]-a[2]) < 0) verts = verts.reverse();
    face(material, verts, color);
  }

  function stripe(a, b, width, color, y) {
    const d = normalize(b.x - a.x, b.z - a.z);
    const x = d.z * width * 0.5, z = -d.x * width * 0.5;
    flat([{x: a.x + x, z: a.z + z}, {x: b.x + x, z: b.z + z},
      {x: b.x - x, z: b.z - z}, {x: a.x - x, z: a.z - z}], color, y);
  }

  function* roadStripe(road, start, end, offset, width, color, edge=false) {
    let s = start;
    while (s + 0.006 < end) {
      yield;
      const a = at(road, s, offset - width / 2);
      const t = Math.min(end, a.end);
      if (t <= s) break;
      const quad=[a, at(road, t, offset - width / 2), at(road, t, offset + width / 2), at(road, s, offset + width / 2)];
      if(edge && openings) openings.clip(quad.map(p=>[p.x,0,p.z]),piece=>{
        for(let i=2;i<piece.length;i++)flat([piece[0],piece[i-1],piece[i]].map(([x,,z])=>({x,z})),color)
      },.22);
      else flat(quad,color);
      s = t;
    }
  }

  function box(p, y, length, width, height, color, grade, finish = 0) {
    const corners = [
      move(p, -length/2, -width/2), move(p, -length/2, width/2),
      move(p, length/2, width/2), move(p, length/2, -width/2),
    ];
    const material = fixture;
    const a = corners.map(c => point(c.x, c.z, y + (grade ? grade(c) : 0)));
    const b = a.map(([x, base, z]) => point(x, z, base + height));
    face(material, b, color, undefined, undefined, undefined, finish);
    face(material, a.slice().reverse(), color, undefined, undefined, undefined, finish);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      face(material, [a[i], a[j], b[j], b[i]], color, undefined, undefined, undefined, finish);
    }
  }

  function rod(a, b, r1, r2, color, sides = 7) {
    const axis = new THREE.Vector3(b[0]-a[0], b[1]-a[1], b[2]-a[2]).normalize();
    const tangent = new THREE.Vector3().crossVectors(axis, Math.abs(axis.y) > 0.9 ?
      new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize();
    const bitangent = new THREE.Vector3().crossVectors(axis, tangent);
    const rings = [[], []];
    const normals = [];
    for (let i = 0; i < sides; i++) {
      const angle = i * Math.PI * 2 / sides;
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const n = [tangent.x * cos + bitangent.x * sin, tangent.y * cos + bitangent.y * sin,
        tangent.z * cos + bitangent.z * sin];
      normals.push(n);
      rings[0].push(a.map((v, j) => v + n[j] * r1));
      rings[1].push(b.map((v, j) => v + n[j] * r2));
    }
    const indices = [];
    for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides;
      indices.push(i, j, j + sides, i, j + sides, i + sides);
    }
    face(fixture, rings.flat(), color, undefined, [...normals, ...normals], indices);
    face(fixture, rings[1], color, undefined, [axis.x, axis.y, axis.z]);
  }

  function lens(p, y, radius, color) {
    const points = [];
    for (let i = 0; i < 10; ++i) {
      const angle = i * Math.PI / 5;
      const v = move(p, 0, Math.cos(angle) * radius);
      points.push(point(v.x, v.z, y + Math.sin(angle) * radius));
    }
    face(glows, points, color);
  }

  function repair(corners, color) {
    flat(corners, color, .009, repairs);
  }

  return {flat, stripe, roadStripe, repair, box, rod, lens, mark:draw.mark};
}

function* drawRoads(net, art) {
  for (const road of net.roads) {
    yield;
    const {half, kind, spans, length} = road;
    if (kind === 'service' && half < 3.8 || length < 5) continue;
    const lanes = Math.min(Math.max(road.lanes || (road.one ? 1 : 2), 1), Math.max(1, Math.round(road.w / 2.35)));
    const drawCentre = !road.one && lanes >= 2 && half >= 2.35;
    const edges = !road.auto && half >= 2.45 && (road.main || road.local && hash(road.id + 532) > 0.18);
    const faded = hash(road.id + 315) > 0.78;
    const white = faded ? 0xc8c6b9 : WHITE;
    const yellow = faded ? 0xd19f27 : YELLOW;
    const contraction = road.main ? 0.57 : 0.45;
    for (const [start, end] of spans) {
      if (end - start < 2) continue;
      if (edges) for (const side of [-1, 1]) {
        yield* art.roadStripe(road, start + 0.15, end - 0.15, side * (half - contraction), 0.105, yellow,true);
        yield* art.roadStripe(road, start + 0.15, end - 0.15, side * (half - contraction - 0.235), 0.105, yellow,true);
      }
      if (road.auto && half >= 3) for (const side of [-1, 1]) {
        yield* art.roadStripe(road, start, end, side * (half - 0.43), 0.13, white,true);
      }
      if (lanes < 2) continue;
      const driveHalf = half - (edges ? 0.65 : 0.28);
      const positions = [];
      if (drawCentre) {
        positions.push(0);
        const withDirection = Math.ceil(lanes / 2);
        const againstDirection = lanes - withDirection;
        for (let lane = 1; lane < withDirection; lane++) positions.push(-lane * driveHalf / withDirection);
        for (let lane = 1; lane < againstDirection; lane++) positions.push(lane * driveHalf / againstDirection);
      } else {
        for (let lane = 1; lane < lanes; lane++) positions.push(-driveHalf + lane * (driveHalf * 2 / lanes));
      }
      const period = road.main || road.auto ? LONG_DASH : 6.0;
      const dash = road.main || road.auto ? 4.1 : 2.5;
      for (const offset of positions) {
        for (let n = Math.floor(start / period) * period; n < end; n += period) {
          yield;
          const from = Math.max(n, start), to = Math.min(end, n + dash);
          if (to - from > 0.5) yield* art.roadStripe(road, from, to, offset, offset === 0 ? 0.14 : 0.115, white);
        }
      }
    }
  }
}

function* surfaceRepairs(net, art) {
  for (const road of net.roads) {
    yield;
    if (road.half < 2.8 || road.length < 24) continue;
    for (let s = 7 + hash(road.dataId) * 18; s < road.length - 8; s += 27) {
      yield;
      const p = at(road, s);
      const pattern = coordHash(p.x, p.z, 1127);
      const length = 1.15 + pattern * 2.8;
      if (pattern < .20 || p.end < s + length + 1) continue;
      const side = pattern < .55 ? -1 : 1;
      const lane = side * (road.half * (.34 + pattern * .28));
      const width = Math.min(1.38, road.half * .25 + pattern * .26);
      // Utility reinstatement and the irregular bitumen seal around its perimeter.
      const a = move(p, .09, lane - width);
      const b = move(p, length, lane - width + .12);
      const c = move(p, length + .11, lane + width);
      const d = move(p, 0, lane + width - .16);
      art.repair([a, b, c, d], pattern < .46 ? 0xe5e7e7 : 0xeceeee);
      for (const [q, r] of [[a,b], [b,c], [c,d], [d,a]]) {
        const direction = normalize(r.x - q.x, r.z - q.z);
        const n = {dx: direction.x, dz: direction.z};
        art.repair([move(q, 0, -.018, n), move(r, 0, -.018, n),
          move(r, 0, .026, n), move(q, 0, .026, n)], 0xd0d4d4);
      }
    }
  }
}

function arrow(art, p, branch = 0) {
  const color = WHITE;
  art.stripe(move(p, -1.55, 0), move(p, branch ? -0.3 : 0.77, 0), 0.24, color, 0.028);
  if (!branch) {
    art.flat([move(p, 0.55, -0.42), move(p, 1.57, 0), move(p, 0.55, 0.42)], color, 0.028);
    return;
  }
  const bend = move(p, 0.12, branch * 0.34);
  art.stripe(move(p, -0.39, 0), bend, 0.24, color, 0.028);
  art.stripe(bend, move(p, 0.12, branch * 0.75), 0.24, color, 0.028);
  art.flat([move(p, 0.12 - 0.34, branch * 0.61), move(p, 0.12, branch * 1.27),
    move(p, 0.12 + 0.34, branch * 0.61)], color, 0.028);
}

function yellowBox(art, junction, a, b) {
  const sin = Math.abs(a.dx * b.dz - a.dz * b.dx);
  const long = Math.max(2.1, b.road.half - 0.55) / sin;
  const wide = Math.max(2.1, a.road.half - 0.55) / sin;
  const local = (u, v) => ({
    x: junction.x + a.dx * long * u + b.dx * wide * v,
    z: junction.z + a.dz * long * u + b.dz * wide * v,
  });
  for (const direction of [-1, 1]) {
    art.stripe(local(-1, direction), local(1, direction), 0.155, YELLOW, 0.03);
    art.stripe(local(direction, -1), local(direction, 1), 0.155, YELLOW, 0.03);
    const step = 1.05 / Math.max(long, wide);
    for (let shift = -2 + step; shift < 2 - 0.05; shift += step) {
      const from = Math.max(-1, -1 - shift), to = Math.min(1, 1 - shift);
      art.stripe(local(from, direction * (from + shift)), local(to, direction * (to + shift)), 0.11, YELLOW, 0.03);
    }
  }
}

function crossingArm(net, art, arm, junction, cross) {
  const {road, dir, p, dx, dz} = arm;
  const clear = junction.relevant.reduce((value, other) => {
    if (other === arm) return value;
    const angle = Math.abs(dx * other.dz - dz * other.dx);
    return angle > 0.52 ? Math.max(value, other.road.half / angle) : value;
  }, 3);
  const setback = Math.max(5, Math.min(12.6, clear + 1.55));
  const pointAt = (away, side) => at(road, p.s + away * dir, side * dir);
  if (arm.reach < setback + 3 || road.half < 2.15) return null;

  if (cross && !net.markings.some(([,points])=>Math.hypot(points[0][0]-junction.x,points[0][1]-junction.z)<21)) {
    const start = Math.max(0.75, road.half - 0.55);
    const n = Math.max(3, Math.floor(start * 2 / 0.78));
    const pitch = 2 * start / n;
    for (let i = 0; i < n; i++) {
      const side = -start + pitch * (i + 0.5);
      art.stripe(pointAt(setback - 1.35, side), pointAt(setback + 1.35, side), pitch * 0.62, YELLOW, 0.032);
    }
  }
  if (arm.entry) {
    const stop = setback + (cross ? 2.16 : 0.05);
    const inboundSide = road.one ? -road.half + 0.38 : 0.10;
    art.stripe(pointAt(stop, inboundSide), pointAt(stop, road.half - 0.34), 0.33, WHITE, 0.035);
    if (arm.reach > stop + 5 && road.w > 5.3) {
      const multi = road.one && road.lanes > 1 && road.w > 5.9;
      const count = multi ? Math.min(4, road.lanes) : 1;
      const isLeft = junction.arms.some(other => other !== arm && other.exit && dx * other.dz - dz * other.dx > 0.65);
      const isRight = junction.arms.some(other => other !== arm && other.exit && dx * other.dz - dz * other.dx < -0.65);
      for (let i = 0; i < count; i++) {
        const side = road.one ? (road.w - 0.65) * (0.5 - (i + 0.5) / count) : road.half * 0.54;
        const v = pointAt(stop + 5.6, side);
        v.dx *= -dir;
        v.dz *= -dir;
        const turn = multi && i === 0 && isLeft ? -1 : multi && i === count - 1 && isRight ? 1 : 0;
        arrow(art, v, turn);
      }
    }
  }

  const signalPos = pointAt(setback - 1.6, road.half + 0.52);
  if (net.nearest(signalPos, 0.27) < 0.27) return null;
  return {signalPos: {...signalPos, dx, dz}, setback, pointAt};
}

function paintText(draw) {
  if (typeof document === 'undefined') return () => {};
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e5e1d8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 88px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif';
  ctx.fillText('慢駛', 96, 100, 176);
  ctx.font = '900 102px "Arial Narrow", Arial, sans-serif';
  ctx.fillText('SLOW', 96, 281, 172);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const material = new THREE.MeshStandardMaterial({
    map, roughness: 0.88, alphaTest: 0.38, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
  });
  material.userData.groundPaint = true;
  wornPaint(material);
  return p => {
    const verts = [move(p, -2.15, -1.15), move(p, -2.15, 1.15), move(p, 2.15, 1.15), move(p, 2.15, -1.15)];
    draw.face(material, verts.map(v => point(v.x, v.z, 0.03)), undefined, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  };
}

function streetSigns(draw, art) {
  if (typeof document === 'undefined') return () => {};
  const cache = new Map();
  const cellW = 256, cellH = 92, columns = 4, rows = 6;
  let sheet;
  let used = 0;

  function artFor(road) {
    const key = `${road.en || ''}\n${road.zh || ''}`;
    if (cache.has(key)) return cache.get(key);
    if (used % (columns * rows) === 0) {
      const canvas = document.createElement('canvas');
      canvas.width = columns * cellW;
      canvas.height = rows * cellH;
      const ctx = canvas.getContext('2d', {alpha: false});
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      sheet = {canvas, ctx, tex, material: new THREE.MeshStandardMaterial({map: tex, roughness: 0.72, metalness: 0.06})};
    }
    const cell = used++ % (columns * rows);
    const x = cell % columns * cellW, y = Math.floor(cell / columns) * cellH;
    const {ctx, tex, canvas, material} = sheet;
    ctx.fillStyle = '#28343a';
    ctx.fillRect(x, y, cellW, cellH);
    ctx.fillStyle = '#eeefdf';
    ctx.fillRect(x + 5, y + 5, cellW - 10, cellH - 10);
    ctx.fillStyle = '#e5e7d9';
    ctx.fillRect(x + 5, y + 82, cellW - 10, 5);
    ctx.fillStyle = '#202827';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (road.en) {
      ctx.font = 'bold 28px Arial, sans-serif';
      ctx.fillText(road.en, x + cellW / 2, y + (road.zh ? 29 : 47), cellW - 26);
    }
    if (road.zh) {
      ctx.font = 'bold 31px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif';
      ctx.fillText(road.zh, x + cellW / 2, y + (road.en ? 61 : 47), cellW - 28);
    }
    tex.needsUpdate = true;
    const l = (x + 1) / canvas.width, r = (x + cellW - 1) / canvas.width;
    const t = 1 - (y + 1) / canvas.height, b = 1 - (y + cellH - 1) / canvas.height;
    const result = {material, uv: [[l, b], [r, b], [r, t], [l, t]]};
    cache.set(key, result);
    return result;
  }

  return (p, road) => {
    const width = THREE.MathUtils.clamp((road.en?.length || 11) * 0.072 + 0.32, 1.02, 2.02);
    const height = 0.43;
    const ground = terrainHeight(p.x, p.z);
    const level = ground + 2.25;
    const {material, uv} = artFor(road);
    draw.mark(makeProp('sign',p,ground+SIDEWALK))
    art.rod(point(p.x, p.z, ground + SIDEWALK), point(p.x, p.z, level + 0.16), 0.042, 0.041, POLE);
    art.box(p, level, 0.043, width, height, SIGNAL);
    for (const dir of [1, -1]) {
      const left = move(p, dir * 0.0234, dir * width / 2);
      const right = move(p, dir * 0.0234, -dir * width / 2);
      draw.face(material, [point(left.x, left.z, level), point(right.x, right.z, level),
        point(right.x, right.z, level + height), point(left.x, left.z, level + height)], undefined, uv);
    }
    draw.mark(null)
  };
}

function makeFurniture(net, art) {
  const occupied = new Map();
  function reserve(p, clearance, radius) {
    if (!clearFlyoverFixture(p)) return false;
    // Keep the tunnel throat clear where the two bores flare into surface lanes.
    if(Math.abs(p.z-2939)<25&&Math.abs(p.x-1330+(p.z-2926)*.5)<12)return false
    if (net.nearest(p, clearance) < clearance) return false;
    const x = Math.floor(p.x / 4), z = Math.floor(p.z / 4);
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      const near = occupied.get(`${x + dx},${z + dz}`);
      if (near?.some(v => Math.hypot(v.x - p.x, v.z - p.z) < radius)) return false;
    }
    addTo(occupied, `${x},${z}`, p);
    return true;
  }

  function signal(p, green, pedestrian) {
    const ground = terrainHeight(p.x, p.z);
    const bottom = ground + 2.43;
    art.rod(point(p.x, p.z, ground + SIDEWALK), point(p.x, p.z, ground + 3.71), 0.069, 0.064, POLE);
    art.rod(point(p.x, p.z, ground + SIDEWALK), point(p.x, p.z, ground + SIDEWALK + 0.19), 0.115, 0.088, GALVANIZED);
    const board = move(p, 0.08, 0);
    Object.assign(board, {dx: p.dx, dz: p.dz});
    art.box(board, bottom - 0.08, 0.075, 0.42, 1.1, 0x242820);
    art.box(board, bottom, 0.24, 0.292, 0.94, SIGNAL);
    const colors = green ? [0xff0000,0x00ff00,0x0000ff] : [0xff00ff,0x00ffff,0xffff00];
    for (let i = 0; i < colors.length; i++) {
      const y = bottom + (2 - i) * 0.284 + 0.17;
      const front = move(board, 0.127, 0);
      Object.assign(front, {dx: p.dx, dz: p.dz});
      art.lens(front, y, 0.096, colors[i]);
      const visor = move(front, 0.055, 0);
      Object.assign(visor, {dx: p.dx, dz: p.dz});
      art.box(visor, y + 0.071, 0.2, 0.244, 0.056, SIGNAL);
    }
    if (!pedestrian) return;
    const base = {x: p.x, z: p.z, dx: p.dz, dz: -p.dx};
    const h = { ...move(base, 0.13, 0), dx: base.dx, dz: base.dz };
    art.box(h, ground + 1.92, 0.20, 0.206, 0.47, SIGNAL);
    const front = {...move(h, 0.102, 0), dx: h.dx, dz: h.dz};
    art.lens(front, ground + 2.26, 0.061, green ? 0x0000ff : 0xffff00);
    art.lens(front, ground + 2.04, 0.061, green ? 0xff0000 : 0xff00ff);
    const button = {...move(base, 0.085, 0), dx: base.dx, dz: base.dz};
    art.box(button, ground + 1.07, 0.10, 0.14, 0.20, 0xb89731);
  }

  function railing(arm, approach) {
    const {road} = arm;
    const side = road.half + 0.23;
    const start = approach.setback + 2.25;
    for (const sideSign of [-1, 1]) {
      const ends = [approach.pointAt(start, side * sideSign), approach.pointAt(start + 3.2, side * sideSign)];
      if (arm.reach < start + 3.2 || !ends.every(p => net.nearest(p, 0.12) >= 0.12)) continue;
      const middle = {x: (ends[0].x + ends[1].x) / 2, z: (ends[0].z + ends[1].z) / 2};
      if (!reserve(middle, 0.10, 2.35)) continue;
      const d = normalize(ends[1].x - ends[0].x, ends[1].z - ends[0].z);
      const l = Math.hypot(ends[1].x - ends[0].x, ends[1].z - ends[0].z);
      const base = {...middle, dx: d.x, dz: d.z};
      const coat = road.main ? 0x527067 : GALVANIZED;
      const startHeight = terrainHeight(ends[0].x, ends[0].z);
      const endHeight = terrainHeight(ends[1].x, ends[1].z);
      const grade = c => startHeight + (endHeight - startHeight) *
        ((c.x - ends[0].x) * d.x + (c.z - ends[0].z) * d.z) / l;
      art.mark(makeProp('rail',middle,grade(middle)+SIDEWALK))
      art.box(base, 1.13, l, 0.045, 0.042, coat, grade);
      art.box(base, 0.46, l, 0.035, 0.034, coat, grade);
      for (let i = 0; i <= 12; ++i) {
        const column = {...move(base, l * (i / 12 - 0.5), 0), dx: d.x, dz: d.z};
        const isPost = i % 6 === 0;
        const ground = grade(column);
        if (isPost) {
          const foot = Math.min(ground + SIDEWALK, terrainHeight(column.x, column.z) + SIDEWALK);
          art.box(column, foot, 0.056, 0.057, ground + SIDEWALK + 1.065 - foot, coat);
        } else {
          art.rod(point(column.x, column.z, ground + 0.48), point(column.x, column.z, ground + 1.135), 0.015, 0.015, coat, 4);
        }
      }
      art.mark(null)
    }
  }

  function lamp(p, side, major, coat = GALVANIZED) {
    const ground = terrainHeight(p.x, p.z);
    const h = ground + (major ? 9.15 : 7.2);
    const it = major ? 2.24 : 1.38;
    const q = move(p, 0, -side * it);
    const curve = move(p, 0, -side * 0.55);
    art.rod(point(p.x, p.z, ground + SIDEWALK), point(p.x, p.z, h - 0.82), major ? 0.105 : 0.083, 0.054, coat);
    art.rod(point(p.x, p.z, ground + SIDEWALK), point(p.x, p.z, ground + SIDEWALK + 0.20), 0.142, 0.12, POLE);
    art.rod(point(p.x, p.z, h - 0.82), point(curve.x, curve.z, h - 0.2), 0.055, 0.047, coat);
    art.rod(point(curve.x, curve.z, h - 0.2), point(q.x, q.z, h), 0.047, 0.038, coat);
    const casePosition = {...q, dx: p.dz * side, dz: -p.dx * side};
    art.box(casePosition, h - 0.08, 0.65, 0.28, 0.13, 0x505852);
    art.box(casePosition, h - 0.104, 0.49, 0.185, 0.025, 0xd4d2ac);
  }

  function utility(p) {
    const ground = terrainHeight(p.x, p.z);
    const y = ground + SIDEWALK + 0.055;
    art.box(p, ground + SIDEWALK, 0.49, 0.87, 0.072, 0x878780);
    art.box(p, y, 0.46, 0.79, 0.94, 0x69756c);
    art.box(p, y + 0.94, 0.50, 0.83, 0.049, 0x5a665e);
    const face = {...move(p, 0.235, 0), dx: p.dx, dz: p.dz};
    art.box(face, y + 0.62, 0.013, 0.18, 0.19, 0x474d47);
    art.box(face, y + 0.67, 0.015, 0.105, 0.08, 0xd2bc65);
  }

  function wrap(fn,type){
    return (p,...args)=>{
      art.mark(makeProp(type,p,terrainHeight(p.x,p.z)+SIDEWALK))
      fn(p,...args)
      art.mark(null)
    }
  }
  return {reserve, signal:wrap(signal,'signal'), railing, lamp:wrap(lamp,'lamp'), utility:wrap(utility,'cabinet')};
}

function* decorateJunctions(net, art, furniture, slow, streetPlate) {
  const sorted = net.junctions.sort((a, b) => b.relevant.length - a.relevant.length);
  const lastSign = new Map();
  const lastSignal = new Map();
  const lastCrossing = new Map();

  function spaced(map, p, radius) {
    const x = Math.floor(p.x / radius), z = Math.floor(p.z / radius);
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      const v = map.get(`${x + dx},${z + dz}`);
      if (v && Math.hypot(p.x - v.x, p.z - v.z) < radius) return false;
    }
    map.set(`${x},${z}`, p);
    return true;
  }

  for (const junction of sorted) {
    yield;
    const {relevant} = junction;
    if (relevant.length < 3 || relevant.every(a => a.road.auto)) continue;
    const ordered = relevant.slice().sort((a, b) => Number(b.road.main) - Number(a.road.main) || b.road.w - a.road.w);
    const axis = ordered[0];
    const multi = ordered.filter(a => a.road.main).length;
    const chance = coordHash(junction.x, junction.z);
    const mayBend = Math.hypot(junction.x+1220.09,junction.z-4067.37)<1;
    if (mayBend) yellowBox(art,junction,{dx:.03,dz:1,road:axis.road},{dx:1,dz:-.03,road:axis.road});
    const cross = !mayBend && (multi >= 2 || relevant.length >= 4 && chance < 0.38) && spaced(lastCrossing, junction, 23);
    const signals = cross && spaced(lastSignal, junction, 29);
    const across = ordered.find(a => Math.abs(axis.dx * a.dz - axis.dz * a.dx) > 0.75);
    if (cross && across && relevant.length >= 4 && chance < 0.54 && Math.hypot(junction.x-1506,junction.z-3309)>45 && !net.markings.some(([,p])=>Math.hypot(p[0][0]-junction.x,p[0][1]-junction.z)<8)) yellowBox(art, junction, axis, across);
    for (const arm of ordered) {
      yield;
      if (arm.road.auto) continue;
      const approach = cross || arm.road.main || relevant.length >= 4
        ? crossingArm(net, art, arm, junction, cross)
        : null;
      if (signals && approach) {
        const {signalPos} = approach;

        if (chance < 0.75) furniture.railing(arm, approach);
      }
      if (cross && approach && chance > 0.73 && arm.entry && !arm.road.one && arm.reach > approach.setback + 15) {
        const p = approach.pointAt(approach.setback + 14, arm.road.half * 0.53);
        const ahead = approach.pointAt(approach.setback + 12, arm.road.half * 0.53);
        const d = normalize(ahead.x - p.x, ahead.z - p.z);
        slow({...p, dx: d.x, dz: d.z});
      }
      if ((!arm.road.en && !arm.road.zh) || arm.reach < 6) continue;
      const dist = Math.min(arm.reach - 0.5, (approach?.setback || 5.45) + 1.8);
      const pos = at(arm.road, arm.p.s + arm.dir * dist, -arm.dir * (arm.road.half + 0.75));
      if (net.nearest(pos, 0.32) < 0.32 || !spaced(lastSign, pos, 19)) continue;
      // The plate spans the sidestep axis. Rotate its normal toward the kerb.
      if (furniture.reserve(pos, 0.28, 1.25)) streetPlate({...pos, dx: -pos.dz, dz: pos.dx}, arm.road);
      if (signals && chance < 0.19) {
        const cabinet = at(arm.road, arm.p.s + arm.dir * (dist + 2.1), -arm.dir * (arm.road.half + 1.03));
        if (furniture.reserve(cabinet, 0.62, 1.6)) furniture.utility(cabinet);
      }
    }
  }
}

function* installLamps(net, furniture) {
  for (const road of net.roads) {
    yield;
    if (road.length < 15 || !(road.main || road.local || road.auto)) continue;
    const major = road.main || road.auto;
    const seed = hash(road.dataId + 214);
    const profile = profileFor(road.en);
    const detailed = profile?.has('lamps');
    const setback = detailed && ['parapet', 'railing', 'barrier'].some(profile.has) ? 1.18 : .59;
    const interval = (major ? 35 : 55) + seed * 10;
    const coat = detailed ? mixedColor(GALVANIZED, profile.accentColor, .38) : GALVANIZED;
    for (const [start, end] of road.spans) {
      if (end - start < 12) continue;
      let count = 0;
      for (let s = start + Math.min((end - start) * 0.5, 8 + seed * interval * 0.44); s < end - 5;) {
        yield;
        const side = (road.id + count++) % 2 ? -1 : 1;
        for (const direction of [side, -side]) {
          const p = at(road, s, direction * (road.half + setback));
          if (detailed && inMedian(net, road, s, direction)) continue;
          if (!furniture.reserve(p, 0.34, 3.8)) continue;
          furniture.lamp(p, direction, major, coat);
          break;
        }
        const p = at(road, s);
        const near = detailed && Math.hypot(p.x - profile.x, p.z - profile.z) < 170;
        s += near ? interval * .63 : interval;
      }
    }
  }
}

function mixedColor(base, accent, ratio) {
  return new THREE.Color(base).lerp(new THREE.Color(accent), ratio).getHex();
}

function inMedian(net, road, s, side) {
  if (!road.one) return false;
  const p = at(road, s);
  const parallel = (other, tangent) => other !== road && other.one &&
    Math.abs(p.dx * tangent.dx + p.dz * tangent.dz) > .85 &&
    (other.en === road.en || other.main && road.main);
  for (const step of [4, 8, 13]) {
    const probe = at(road, s, side * (road.half + step));
    if (net.nearest(probe, 1, parallel) < 1) return true;
  }
  return false;
}

function roadsideRun(net, road, start, end, offset, width, draw) {
  const a = at(road, start, offset), b = at(road, end, offset);
  const d = normalize(b.x - a.x, b.z - a.z);
  const p = {x: (a.x + b.x) * .5, z: (a.z + b.z) * .5, dx: d.x, dz: d.z};
  const clearance = width * .5 + .10;
  if ([a, p, b].some(q => !clearFlyoverFixture(q) || net.nearest(q, clearance) < clearance)) return;
  const span = Math.hypot(b.x - a.x, b.z - a.z);
  if (span < 1.8) return;
  const y0 = terrainHeight(a.x, a.z), y1 = terrainHeight(b.x, b.z);
  const grade = q => y0 + (y1 - y0) * ((q.x - a.x) * d.x + (q.z - a.z) * d.z) / span;
  draw(p, span, grade);
}

function* profileStreetscape(net, art, furniture, clip) {
  for (const road of net.roads) {
    yield;
    const profile = profileFor(road.en);
    if (!profile || road.length < 8 || road.kind.endsWith('_link')) continue;
    const climb = road.kind==='secondary' && (road.en==='Peak Road'||road.en==='Magazine Gap Road');
    const parapet = profile.has('parapet');
    const railing = profile.has('railing');
    const hedge = profile.has('hedge');
    const planters = profile.has('planters');
    const retaining = profile.has('retaining');
    const barrier = profile.has('barrier');
    if (!(parapet || railing || hedge || planters || retaining || barrier)) continue;
    const masonry = mixedColor(0x918b7f, profile.wallColor, .68);
    const coping = mixedColor(0xcbc4b7, profile.wallColor, .43);
    const metal = mixedColor(GALVANIZED, profile.accentColor, .44);
    const foliage = mixedColor(0x455f36, profile.accentColor, .15);
    const stone = profile.has('stone');

    for (const [start, end] of road.spans) {
      for (let s = start + 1.5; s + 3.7 < end - 1.4;) {
        yield;
        const center = at(road, s + 1.85);
        const near = Math.hypot(center.x - profile.x, center.z - profile.z) < 170;
        const varied = coordHash(center.x, center.z, 1939);
        const length = near ? 3.7 : 4.8;
        const next = Math.min(end - 1.4, s + length);
        if (!climb && !near && varied < .38) {
          s += 13;
          continue;
        }
        for (const side of [-1, 1]) {
          if (inMedian(net, road, (s + next) * .5, side)) continue;
          const edge = side * (road.half + (climb ? 2.03 : .62));
          const foot = at(road, (s + next) * .5, edge);
          if (clip && !clip(foot.x, foot.z) && !clip(center.x, center.z)) continue;
          const hill = at(road, (s + next) * .5, edge + side * (climb ? 8 : 2));
          const rise = terrainHeight(hill.x, hill.z) - terrainHeight(foot.x, foot.z);
          const wall = retaining && rise > (climb ? .53 : .25);
          const outerWall = parapet && (climb ? rise < -.43 : !retaining || near && rise < .10);
          const rim = barrier || outerWall || railing;
          const offset = edge + side * (wall && rim ? 1.1 : 0);
          const far = !near && (side === -1 ? varied > .57 : varied < .82);
          if (far && !wall && !climb) continue;

          if (wall) roadsideRun(net, road, s, next, offset, .52, (p, span, grade) => {
            const height = Math.min(2.65, rise * .88 + .62);
            art.box(p, -.09, span, .50, height, masonry, grade, stone ? 2 : 1);
            art.box(p, height - .13, span + .015, .61, .13, coping, grade, 1);
            if ((near||climb) && stone) {
              const face = {...move(p, 0, -side * .254), dx: p.dx, dz: p.dz};
              for(let y=.37;y<height-.14;y+=.37)art.box(face, y, span, .019, .023, coping, grade);
            }
          });
          if (rim) roadsideRun(net, road, s, next, edge, barrier || outerWall ? .64 : .10, (p, span, grade) => {
            if (barrier || outerWall) {
              const height = barrier ? .79 : .69;
              art.box(p, -.045, span, barrier ? .55 : .47, height, masonry, grade, outerWall && stone ? 2 : 1);
              art.box(p, height - .08, span, barrier ? .36 : .56, .11, coping, grade, 1);
              return;
            }
            art.box(p, 1.08, span, .055, .055, metal, grade, 3);
            art.box(p, .49, span, .044, .045, metal, grade, 3);
            const spacing = near ? .37 : .61;
            for (let t = -span / 2 + .07; t < span / 2; t += spacing) {
              const post = {...move(p, t, 0), dx: p.dx, dz: p.dz};
              const support = t < -.5 * span + .17;
              const width = support ? .065 : .031;
              const y = support ? .03 : .50;
              art.box(post, y, width, width, 1.09 - y, metal, grade, 3);
            }
          });
          if (hedge && !wall) roadsideRun(net, road, s, next, edge + side * 1.26, .72, (p, span, grade) => {
            art.box(p, -.03, span, .70, .59, foliage, grade);
            art.box(p, .55, span - .05, .56, .25, foliage, grade);
          });
          if (planters && !wall && varied < (near ? .45 : .20)) {
            const p = at(road, (s + next) * .5, edge + side * 1.93);
            if (!furniture.reserve(p, .59, 2.2)) continue;
            const ground = terrainHeight(p.x, p.z);
            art.box(p, ground + .04, 1.28, .94, .44, masonry);
            art.box(p, ground + .44, 1.36, 1.02, .10, coping);
            art.box(p, ground + .52, 1.15, .78, .31, foliage);
          }
        }
        s += near || climb ? length : 13;
      }
    }
  }
}

function* streetConstruction(roads, signals, clip, markings, openings) {
  const group = new THREE.Group();
  group.name = 'Kowloon road markings and street furniture';
  const net = yield* buildNetwork(roads,openings);
  const draw = makeGeometryBatches(group, clip);
  const art = makeIllustrator(draw,openings);
  const furniture = makeFurniture(net, art);
  net.markings=markings;
  for(const [white,pts] of markings){
    yield;
    art.flat(pts.map(([x,z])=>({x,z})),white?WHITE:0xffc537,.04);
  }
  yield* drawRoads(net, art);
  yield* surfaceRepairs(net, art);
  yield* decorateJunctions(net, art, furniture, paintText(draw), streetSigns(draw, art));
  const signalNodes=new Set(signals.map(p=>p.join(',')));
  for(const r of net.roads)for(let i=0;i<r.pts.length;i++){
    yield;
    const p=r.pts[i];if(!signalNodes.has(p.x+','+p.z))continue;
    for(const dir of r.one?[1]:[1,-1]){
      const a=r.pts[i-dir];if(!a)continue;
      const d=normalize(p.x-a.x,p.z-a.z);
      for(let off of [0,1.7,3.4]){
        const loc={x:p.x+d.z*(r.half+.54)-d.x*off,z:p.z-d.x*(r.half+.54)-d.z*off,dx:-d.x,dz:-d.z};
        // Leave room for the front bumper where a side street joins.
        if(net.nearest(loc,.18,null,2.42)<.18||!furniture.reserve(loc,.18,1.65))continue;
        furniture.signal(loc,Math.abs(d.z)>=Math.abs(d.x),true);break
      }
    }
  }
  yield* installLamps(net, furniture);
  yield* profileStreetscape(net, art, furniture, clip);
  yield* draw.flush();
  const arrays=[];
  for(const m of group.children){
    if(m.material!==draw.glows)continue;
    yield;
    const attr=m.geometry.attributes.color, codes=[];
    for(let i=0;i<attr.array.length;i+=3){
      const v=(attr.array[i]>100?4:0)+(attr.array[i+1]>100?2:0)+(attr.array[i+2]>100?1:0);
      codes.push([0,2,1,4,0,3,5][v]);
    }
    arrays.push([attr,codes]);
  }
  let prev=-1;
  group.tick=t=>{
    const a=phase(true,t),b=phase(false,t),stamp=a+3*b;
    if(stamp===prev)return;
    prev=stamp;
    const bright=[[255,9,3],[255,114,0],[14,255,69]],dark=[[21,2,2],[17,7,1],[1,14,4]];
    for(const [attr,codes] of arrays){
      for(let i=0;i<codes.length;i++){const j=codes[i],k=j%3;attr.array.set((k===(j<3?a:b)?bright:dark)[k],i*3)}
      attr.needsUpdate=true;
    }
  };
  group.tick(0);
  return group;
}

function finishStreetTile(scene, job, deadline=Infinity) {
  // Publish only after the entire tile and its collision ranges are ready.
  do {
    const step=job.next();
    if(step.done){
      scene.add(step.value);
      return step.value;
    }
  } while(deadline===Infinity||performance.now()<deadline);
}

export function buildStreets(scene, roads, signals=[], clip, markings=[]) {
  return finishStreetTile(scene,streetConstruction(roads,signals,clip,markings));
}

// Partition by the source tile of each primitive. Adjacent ways are included for
// testing intersection arms and sidewalks even when a road spans two tiles.
export function streetTiles(scene,data){
 const openings=rampOpenings(data)
 const size=TILE*3,cells=new Map(),active=new Map()
 function include(p,key,value,pad){
  let l=1e6,r=-1e6,t=1e6,b=-1e6
  for(let [x,z] of p){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);b=Math.max(b,z)}
  for(let i=Math.floor((l-pad)/size);i<=Math.floor((r+pad)/size);i++)for(let j=Math.floor((t-pad)/size);j<=Math.floor((b+pad)/size);j++){
   const id=i+j*1000
   if(!cells.has(id))cells.set(id,{x:i*size,z:j*size,roads:[],signals:[],paint:[]})
   cells.get(id)[key].push(value)
  }
 }
 for(const r of data.roads)if(!r.tunnel)include(r.p,'roads',r,32)
 for(const s of data.signals)include([s],'signals',s,10)
 for(const p of data.paint)include(p[1],'paint',p,28)
 let lx=1e6,lz=1e6,queue=[]
 const pending=new Map()
 return (x,z,t,workMs)=>{
  const deadline=workMs===undefined?Infinity:performance.now()+workMs
  if(Math.hypot(lx-x,lz-z)>18){
   lx=x;lz=z;queue=[]
   for(const [id,tile] of cells){
    const d=Math.hypot(Math.max(Math.abs(x-tile.x-size/2)-size/2,0),Math.max(Math.abs(z-tile.z-size/2)-size/2,0))
    if(d<270&&!active.has(id)&&tile.roads.length)queue.push({tile,d,id})
    if(d>400&&active.has(id)){
     const group=active.get(id);scene.remove(group)
     const mats=new Set
     for(let m of group.children){m.geometry.dispose();mats.add(m.material)}
     for(let mat of mats){mat.map?.dispose();mat.dispose()}
     active.delete(id)
    }
   }
   queue.sort((a,b)=>a.d-b.d)
   for(const [id,job] of pending){
    if(queue.some(entry=>entry.id===id))continue
    job.return()
    pending.delete(id)
   }
  }
  let completed=0
  while(queue.length){
   const {tile,id,d}=queue[0]
   if(d>=100&&(workMs===undefined?completed:performance.now()>=deadline))break
   const clip=(x,z)=>x>=tile.x&&x<tile.x+size&&z>=tile.z&&z<tile.z+size
   const job=pending.get(id)??streetConstruction(tile.roads,tile.signals,clip,tile.paint,openings)
   // Spawn and warp need collidable fixtures immediately on the current street.
   const group=finishStreetTile(scene,job,d<100?Infinity:deadline)
   if(!group){pending.set(id,job);break}
   pending.delete(id)
   active.set(id,group)
   queue.shift()
   completed++
  }
  for(let group of active.values()){
   group.tick(t)
   for(let m of group.children)m.visible=Math.hypot(m.position.x+56-x,m.position.z+56-z)<278
  }
 }
}
