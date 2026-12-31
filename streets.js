import {dividerEnd,mergeArrowNear,mergePaint} from './lane-drops.js'
import {parkingBays} from './parking-bays.js'
import {clipRaisedPaint,crossingClearance,outsidePaintMask,roadHatchMask} from './paint-clearance.js'
import {rampOpenings} from './ramp-openings.js'
import {fixture as makeProp,bindRange,unbindRanges} from './breakaway.js'
import {compact} from './mobile-profile.js'
import {nathanCrossingPaint} from './nathan-street.js'
import {phase} from './signals.js'
import * as THREE from 'three';
import {height as terrainHeight} from './elevation.js';
import {drapePolygon} from './drape.js';
import {profileFor} from './photo-roads.js';
import {roadFurniture,wornPaint} from './road-surface.js';
import {edgeMarking,laneBoundaries,laneLayout,markedIntervals,pairedOffsets,priorityNodes,roadTags} from './road-markings.js';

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

import {laneAxis,widening,extraDividers} from './lane-transitions.js'

function* buildNetwork(input, openings, surfaceHeight) {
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
      laneGaps: [],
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
      const join = !prev ? road.transition?.start : !b ? road.transition?.end : null;
      if (join) { a.nx = join.nx; a.nz = join.nz; }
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
      const side = dz * a.dx - dx * a.dz < 0 ? -1 : 1;
      const width = road.half + widening(road, a.s + t, side);
      depth = Math.min(depth, Math.hypot(dx - t * a.dx, dz - t * a.dz) - width);
      if (depth < extra - 0.5) return depth;
    }
    return depth;
  }

  // A fork sometimes starts with a short connector. Follow a unique
  // continuation so the two inside edges stay clear up to the gore,
  // even when the OSM way ends in the middle of the painted area.
  function trimFork(road, sign, side, reach, center) {
    while (reach > 0) {
      const edges = road.forkEdges ??= {};
      const range = edges[side] ??= [0, road.length];
      if (sign > 0) range[0] = Math.max(range[0], reach);
      else range[1] = Math.min(range[1], road.length-reach);
      if (center > 0) {
        const s = sign > 0 ? 0 : road.length;
        road.laneGaps.push([s-center, s+center]);
      }
      reach -= road.length;
      center -= road.length;
      if (reach <= 0) return;
      const a = sign > 0 ? road.pts.at(-1) : road.pts[0];
      const next = nodes.get(`${Math.round(a.x * 10)},${Math.round(a.z * 10)}`);
      if (next?.length !== 2) return;
      const hit = next.find(h => h.road !== road);
      if (!hit?.road.one || hit.i !== (sign > 0 ? 0 : hit.road.pts.length-1)) return;
      road = hit.road;
    }
  }
  const junctions = [];
  for (const hits of nodes.values()) {
    yield;
    // The two inside edges of a fork meet beyond the nominal stop-line
    // clearance. End both stripes at that point, including when two arms
    // are nearly parallel and are grouped as one for signal placement.
    for (const hit of hits) {
      const {road, i, p} = hit;
      if (!road.one || road.deck || (i !== 0 && i !== road.pts.length-1)) continue;
      const sign = i === 0 ? 1 : -1;
      const a = road.pts[i+sign];
      const d = normalize(a.x-p.x, a.z-p.z);
      for (const {road:other, i:j} of hits) {
        if (other === road || other.deck || !other.one || j !== (sign > 0 ? 0 : other.pts.length-1)) continue;
        const b = other.pts[j+sign];
        const e = normalize(b.x-p.x, b.z-p.z);
        const dot = d.x*e.x+d.z*e.z, cross = d.x*e.z-d.z*e.x;
        if (dot < .72 || Math.abs(cross) < .04) continue;
        const side = sign*Math.sign(cross);
        const reach = Math.min(32, (other.half+dot*road.half)/Math.abs(cross));
        trimFork(road, sign, side, reach, Math.min(12, other.half/Math.abs(cross)));
      }
    }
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
      const span = [vertex.s - gap, vertex.s + gap];
      road.gaps.push(span);
      const mayTurn = p.x === -1220.09 && p.z === 4067.37 && road.en === 'Magazine Gap Road';
      const peakThrough = vertex.s > 3 && road.length - vertex.s > 3 &&
        road.dataId === 156335569 && Math.hypot(p.x+466.55,p.z-4524.98) < .3;
      if (!mayTurn && !peakThrough) road.laneGaps.push(span);
    }
    junctions.push({x: p.x, z: p.z, arms, relevant});
  }
  for (const road of roads) {
    yield;
    const openSpans = gaps => {
      const spans = [];
      let end = 0;
      for (const [a, b] of gaps.sort((p, q) => p[0] - q[0])) {
        if (a > end) spans.push([end, a]);
        end = Math.max(end, b);
      }
      if (end < road.length) spans.push([end, road.length]);
      return spans;
    };
    road.spans = openSpans(road.gaps);
    road.laneSpans = openSpans(road.laneGaps);
  }

  function nearbySegments(x, z) {
    return index.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) || [];
  }
  function fixtureClear(p, clearance) {
    if (!clearFlyoverFixture(p) || nearest(p, clearance) < clearance + .01) return false;
    if (!surfaceHeight) return true;
    return [[0,0],[-1,0],[1,0],[0,-1],[0,1]]
      .every(([dx,dz]) => surfaceHeight(p.x + dx * clearance, p.z + dz * clearance) !== 0);
  }
  function fixtureBase({x,z}) {
    return terrainHeight(x,z) + (surfaceHeight ? surfaceHeight(x,z) ?? 0 : SIDEWALK);
  }
  return {roads, junctions, nearest, nearbySegments, fixtureClear, fixtureBase, surfaceHeight};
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

function makeGeometryBatches(group, clip, ownMaterial, openings) {
  const batches = new Map();
  let prop=null;
  const lamps=group.userData.lamps=[];
  function lampHead(p,y,major){
    if(prop&&(!clip||clip(prop.x,prop.z)))lamps.push({x:p.x,z:p.z,y,major,item:prop});
  }
  const colors = new Map();
  const paint = ownMaterial(new THREE.MeshLambertMaterial({vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2}));
  wornPaint(paint);
  const fixture = ownMaterial(new THREE.MeshLambertMaterial({vertexColors: true}));
  roadFurniture(fixture);
  const glows = ownMaterial(new THREE.MeshBasicMaterial({vertexColors: true, side: THREE.DoubleSide, toneMapped: false}));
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
          const emit = visible => append(batch, visible, color, uv ? visible.map(p => p.slice(3)) : undefined);
          if (openings) openings.clip(piece, emit, .10, true);
          else emit(piece);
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
    for (const [key, batch] of batches) {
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
      if (material === paint || material.userData.groundPaint) mesh.renderOrder = 1;
      group.add(mesh);
      batches.delete(key);
    }
  }

  return {face, paint, fixture, glows, flush, lampHead, mark(item){prop=item}};
}

function makeIllustrator(draw) {
  const {face, paint, fixture, glows} = draw;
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

  function* roadStripe(road, start, end, offset, width, color, edge=false, trim) {
    const stripeAt = (s, d) => at(road, s, d + (edge
      ? offset + Math.sign(offset) * widening(road, s, Math.sign(offset))
      : laneAxis(road, s, offset)));
    const hatch = edge ? null : roadHatchMask(road.dataId);
    let s = start;
    while (s + 0.006 < end) {
      yield;
      const a = stripeAt(s, -width / 2);
      const t = Math.min(end, a.end, road.transition || road.squeeze ? s+1.6 : Infinity);
      if (t <= s) break;
      const quad = [a, stripeAt(t, -width / 2), stripeAt(t, width / 2), stripeAt(s, width / 2)];
      const emit = piece => flat(piece, color);
      if (hatch) {
        outsidePaintMask(quad.map(({x,z}) => [x,0,z]), hatch, piece => {
          const points = piece.map(([x,,z]) => ({x,z}));
          if (trim) trim(road, points, emit);
          else emit(points);
        });
      } else if (trim) trim(road, quad, emit);
      else emit(quad);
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

  return {flat, stripe, roadStripe, box, rod, lens, lampHead:draw.lampHead, mark:draw.mark};
}

function spansOutside(start, end, blocked) {
  const spans = [];
  for (const gap of blocked) {
    if (gap.start >= end) break;
    if (gap.start > start) spans.push([start, gap.start]);
    start = Math.max(start, gap.end);
  }
  if (start < end) spans.push([start, end]);
  return spans;
}

function reserveMappedCrossings(net, markings) {
  for (const [, points] of markings) {
    const [x, z] = points[0];
    for (const {a, road, len} of net.nearbySegments(x, z)) {
      if (!road.laneSpans) continue;
      let left = Infinity, right = -Infinity, start = Infinity, end = -Infinity;
      for (const [px, pz] of points) {
        const dx = px - a.x, dz = pz - a.z;
        const cross = dz * a.dx - dx * a.dz;
        const along = dx * a.dx + dz * a.dz;
        left = Math.min(left, cross);
        right = Math.max(right, cross);
        start = Math.min(start, along);
        end = Math.max(end, along);
      }
      if (left >= road.half - .35 || right <= .35 - road.half || end < 0 || start > len) continue;
      (road.mappedCrossings ??= []).push({start: a.s + start - .42, end: a.s + end + .42});
    }
  }
}

function* locateBusBays(net, stops) {
  for (const road of net.roads) road.bays = [];
  for (const stop of stops) {
    yield;
    let best;
    for (const {a, road, len} of net.nearbySegments(stop.x, stop.z)) {
      if (road.deck || road.auto && !road.main || road.w < 5.6) continue;
      const dx = stop.x - a.x, dz = stop.z - a.z;
      const t = THREE.MathUtils.clamp(dx * a.dx + dz * a.dz, 0, len);
      const cross = dz * a.dx - dx * a.dz, side = cross < 0 ? -1 : 1;
      const score = Math.hypot(dx - a.dx * t + a.dz * side * (road.half + .6),
        dz - a.dz * t - a.dx * side * (road.half + .6)) + (road.main ? 0 : 1.4);
      if (Math.abs(cross) < 1 || score > 7.5 || score >= (best?.score ?? Infinity)) continue;
      best = {road, side, s: a.s + t, score};
    }
    if (!best) continue;
    const {road, side, s} = best;
    if ((road.one && side > 0 && road.dataId !== 152073812) || !stop.name) continue;
    const tags = roadTags(road);
    const bank = side < 0 ? 'left' : 'right';
    if (tags['bus_bay:' + bank] === 'no' || tags.bus_bay === 'no') continue;
    const span = road.spans.find(([a, b]) => s >= a + 3 && s <= b - 3);
    if (!span || span[1] - span[0] < 13) continue;
    const dir = road.one ? 1 : -side;
    const start = Math.max(span[0], s - (dir > 0 ? 12 : 6));
    const end = Math.min(span[1], s + (dir > 0 ? 6 : 12));
    if (end - start < 10) continue;
    road.bays.push({start, end, side, dir});
  }
  for (const road of net.roads) {
    if (!road.bays.length) continue;
    const bays = [];
    for (const bay of road.bays.sort((a, b) => a.start - b.start)) {
      const prev = bays.findLast(item => item.side === bay.side);
      if (prev && bay.start < prev.end + 3) prev.end = Math.max(prev.end, bay.end);
      else bays.push(bay);
    }
    const width = Math.min(2.85, road.w / laneLayout(road).lanes - .16);
    road.bays = bays.map(bay => ({...bay, width, offset: bay.side * (road.half - width)}));
  }
}

function* drawBusBays(net, art, legend) {
  for (const road of net.roads) for (const bay of road.bays) {
    const {start, end, dir, side, width, offset} = bay;
    const edge = side * (road.half - .38);
    for (const [a, b] of markedIntervals(start, end, 'edge', -start)) {
      yield* art.roadStripe(road, a, b, offset, .14, WHITE);
    }
    for (const s of [start, end]) art.stripe(at(road,s,offset), at(road,s,edge), .15, WHITE, .027);
    const curb = edgeMarking(road, side);
    if (curb?.colour === 'yellow') for (const delta of pairedOffsets(curb.style)) {
      yield* art.roadStripe(road, start, end, side * (road.half - .48) + delta, .117, YELLOW, true);
    }
    const count = Math.max(1, Math.floor((end - start) / 14));
    for (let i = 0; i < count; i++) {
      const s = THREE.MathUtils.lerp(start, end, (i + .5) / count);
      const p = at(road, s, offset + side * width * .5);
      legend({...p, dx: p.dx * dir, dz: p.dz * dir}, 'bus', Math.min(1.8, width - .3));
    }
  }
}

function keepLaneGuidesSeparate() {
  const placed = new Map();
  const center = (a,b) => ({x:(a.x+b.x)*.5,z:(a.z+b.z)*.5});
  return (road, quad, emit) => {
    if (quad.length !== 4) { emit(quad); return; }
    const a = center(quad[0],quad[3]), b = center(quad[1],quad[2]);
    const direction = normalize(b.x-a.x,b.z-a.z);
    const length = Math.hypot(b.x-a.x,b.z-a.z);
    if (length < .12) { emit(quad); return; }
    const {x:dx,z:dz} = direction;
    const nearby = new Set();
    const cells = [];
    for (let i=Math.floor(Math.min(a.x,b.x)/8); i<=Math.floor(Math.max(a.x,b.x)/8); i++) {
      for (let j=Math.floor(Math.min(a.z,b.z)/8); j<=Math.floor(Math.max(a.z,b.z)/8); j++) {
        const key = i + 8192*j;
        if (!placed.has(key)) placed.set(key, []);
        const bucket = placed.get(key);
        cells.push(bucket);
        for (const guide of bucket) nearby.add(guide);
      }
    }
    let pieces;
    for (const prior of nearby) {
      if (prior.road === road) continue;
      const skew = dx*prior.dz - dz*prior.dx;
      if (Math.abs(skew) < .12) continue;
      const x = prior.x-a.x, z = prior.z-a.z;
      const along = (x*prior.dz-z*prior.dx)/skew;
      const other = (x*dz-z*dx)/skew;
      // A shared endpoint forms a legitimate fork. Only remove strokes
      // that cross through the interior of one another.
      if (along < .04 || other < .04 || along > length-.04 || other > prior.length-.04) continue;
      const nx = a.x+dx*along, nz = a.z+dz*along, cut = nx*dx+nz*dz;
      const margin = Math.min(.83,.24/Math.abs(skew));
      const planes = [[dx,0,dz,margin-cut],[-dx,0,-dz,margin+cut]];
      const next = [];
      for (const piece of pieces ?? [quad.map(({x,z}) => [x,0,z])]) {
        outsidePaintMask(piece, {planes}, part => next.push(part));
      }
      pieces = next;
      if (!pieces.length) return;
    }
    if (pieces) for (const piece of pieces) emit(piece.map(([x,,z]) => ({x,z})));
    else emit(quad);
    const guide = {road,x:a.x,z:a.z,dx,dz,length};
    for (const bucket of cells) bucket.push(guide);
  };
}

function* drawRoads(net, art) {
  const guideTrim = net.guideTrim;
  const roads = net.roads.slice().sort((a,b) => Number(b.main)-Number(a.main) || b.w-a.w || a.dataId-b.dataId);
  for (const road of roads) {
    yield;
    const {half, kind, spans, length} = road;
    if ((kind === 'service' && half < 3.8) || length < 5) continue;
    const reserved = [...(road.mappedCrossings || []), ...(road.transversePaint || [])];
    if (reserved.length) {
      reserved.sort((a, b) => a.start - b.start);
      road.laneSpans = road.laneSpans.flatMap(([start, end]) => spansOutside(start, end, reserved));
    }
    const white = hash(road.dataId + 315) > 0.82 ? 0xd4d1c7 : WHITE;
    if (road.mergePaint) for (const [start,end] of road.laneSpans) {
      mergePaint(road,start,end,(l,u,a,b,c,d,guide)=>{
        const p=(s,v)=>at(road,s,laneAxis(road,s,v));
        const quad=[p(l,a),p(u,c),p(u,d),p(l,b)];
        if (guide) guideTrim(road, quad, piece => art.flat(piece,white,.029));
        else art.flat(quad,white,.029);
      },(station,offset) => station-2.4 >= start && station+2.4 <= end &&
        !road.bays.some(bay => station-2.4 < bay.end && station+2.4 > bay.start &&
          (offset-bay.offset)*bay.side > -.3));
    }
    const boundaries = laneBoundaries(road, road.en === 'Shing Tai Road' || road.en === 'Hoi Wang Road');
    const edges = [-1, 1].map(side => [side, edgeMarking(road, side)]);
    for (const [start, end] of spans) {
      if (end - start < 1.25) continue;
      for (const [side, marking] of edges) {
        if (!marking) continue;
        const colour = marking.colour === 'yellow' ? YELLOW : white;
        const bays = road.bays.filter(bay => bay.side === side);
        const offset = side * (half - (marking.colour === 'yellow' ? .48 : .42));
        const range = road.forkEdges?.[side];
        let from = range ? Math.max(start, range[0]) : start;
        const limit = range ? Math.min(end, range[1]) : end;
        if (limit <= from) continue;
        for (const bay of [...bays, {start: limit, end: limit}]) {
          const to = Math.min(bay.start, limit);
          for (const [a, b] of markedIntervals(from, to, marking.style)) {
            for (const delta of pairedOffsets(marking.style)) {
              yield* art.roadStripe(road, a, b, offset + delta, .117, colour, true, colour === YELLOW ? null : guideTrim);
            }
          }
          from = Math.max(from, bay.end);
          if (from >= limit) break;
        }
      }
    }
    for (const {offset, from, to, style} of extraDividers(road)) {
      for (const [a,b] of road.laneSpans) {
        if (a >= to || b <= from) continue;
        const bays = road.bays.filter(bay => (offset - bay.offset) * bay.side > -.70);
        for (const [lo,hi] of spansOutside(Math.max(from,a), Math.min(to,b), bays))
          for (const [l,h] of markedIntervals(lo,hi,style)) yield* art.roadStripe(road,l,h,offset,.132,white,false,guideTrim);
      }
    }
    for (const {offset, style} of boundaries) {
      const bays = road.bays.filter(bay => (offset - bay.offset) * bay.side > -.70);
      const cutoff=dividerEnd(road,offset);
      for (const [start, end] of road.laneSpans) {
        for (const [a, b] of spansOutside(start, Math.min(end,cutoff), bays)) {
          for (const [from, to] of markedIntervals(a, b, style)) {
            for (const delta of pairedOffsets(style)) {
              yield* art.roadStripe(road, from, to, offset + delta, .132, white,false,guideTrim);
            }
          }
        }
      }
    }
  }
}

function arrow(art, p, turn, pitch) {
  const through=turn.includes('through');
  const branches=[-1,1].filter(side=>turn.includes(side<0?'left':'right'));
  const scale=Math.min(1,(pitch*.5-.18)/1.27);
  const at=(along,cross)=>move(p,along,cross*scale);
  art.stripe(at(-1.55,0),at(through?.77:-.3,0),.24,WHITE,.028);
  if(through)art.flat([at(.55,-.42),at(1.57,0),at(.55,.42)],WHITE,.028);
  for(const branch of branches){
    const bend=at(.12,branch*.34);
    art.stripe(at(-.39,0),bend,.24,WHITE,.028);
    art.stripe(bend,at(.12,branch*.75),.24,WHITE,.028);
    art.flat([at(-.22,branch*.61),at(.12,branch*1.27),at(.46,branch*.61)],WHITE,.028);
  }
}

function crossingArm(net, art, arm, junction, cross, signal) {
  const {road, dir, p, dx, dz} = arm;
  const clear = junction.relevant.reduce((value, other) => {
    if (other === arm) return value;
    const angle = Math.abs(dx * other.dz - dz * other.dx);
    return angle > 0.52 ? Math.max(value, other.road.half / angle) : value;
  }, 3);
  const setback = Math.max(5, Math.min(20, clear + 1.55));
  const pointAt = (away, side) => at(road, p.s + away * dir, side * dir);
  const laneAt = (away, side) => {
    const s = p.s + away * dir;
    return at(road, s, laneAxis(road, s, side * dir));
  };
  if (arm.reach < setback + 3 || road.half < 2.15) return null;

  const station = p.s + setback * dir;
  const center = at(road, station);
  const edge = road.half - .55;
  if (cross) {
    // Nearby slip lanes can share one mapped pedestrian crossing. Test the
    // actual paint location because some map junctions sit behind its edge.
    const mapped = road.mappedCrossings?.some(gap => gap.start < station + 3 && gap.end > station - 3);
    const overlaps = net.generatedCrossings.some(other => {
      const dx = other.center.x - center.x, dz = other.center.z - center.z;
      const parallel = Math.abs(center.dx * other.center.dx + center.dz * other.center.dz);
      const skew = Math.abs(center.dx * other.center.dz - center.dz * other.center.dx);
      return Math.abs(dx * center.dx + dz * center.dz) < 1.48 * (1 + parallel) + skew * other.edge &&
        Math.abs(dz * center.dx - dx * center.dz) < edge + parallel * other.edge + 1.48 * skew &&
        Math.abs(dx * other.center.dx + dz * other.center.dz) < 1.48 * (1 + parallel) + skew * edge &&
        Math.abs(dz * other.center.dx - dx * other.center.dz) < other.edge + parallel * edge + 1.48 * skew;
    });
    cross = !mapped && !overlaps;
  }
  if (cross) {
    const count = Math.max(3, Math.floor(edge * 2 / .84));
    const pitch = 2 * edge / count;
    let painted = false;
    for (let i = 0; i < count; i++) {
      const side = -edge + pitch * (i + .5);
      const stripe = [[-1.32,-.29],[1.32,-.29],[1.32,.29],[-1.32,.29]].map(([along, delta]) => {
        const p = move(center, along, side + pitch * delta);
        return [p.x, 0, p.z];
      });
      clipRaisedPaint(stripe, net.surfaceHeight, piece => {
        art.flat(piece.map(([x,,z]) => ({x,z})),YELLOW,.032);
        painted = true;
      });
    }
    cross = painted;
    if (cross) {
      net.generatedCrossings.push({center, edge});
      (road.transversePaint ??= []).push({start: station - 1.55, end: station + 1.55});
    }
  }
  if (arm.entry && signal) {
    let stop = setback + (cross ? 2.16 : .55);
    if (!cross) for (const [,points] of net.markings) {
      const [x,z] = points[0];
      if (Math.hypot(x-junction.x,z-junction.z) > 19) continue;
      for (const [px,pz] of points) {
        const u = (px-junction.x)*dx + (pz-junction.z)*dz;
        const v = (pz-junction.z)*dx - (px-junction.x)*dz;
        if (u > .5 && u < 16 && v > -.1 && v < road.half + .25) stop = Math.max(stop,u+1.15);
      }
    }
    if (stop + .4 > arm.reach) return null;
    const stopStation = p.s + stop * dir;
    (road.transversePaint ??= []).push({start: stopStation - .36, end: stopStation + .36});
    const {lanes, forward} = laneLayout(road);
    const pitch = road.w / lanes;
    const count = dir === -1 ? forward : lanes - forward;
    const inbound = road.half - pitch * count;
    for (let i = 0; i < count; i++) {
      const a = i === 0 ? inbound + .15 : inbound + i * pitch;
      const b = i === count - 1 ? road.half - .34 : inbound + (i + 1) * pitch;
      const stripe = [laneAt(stop-.15,a),laneAt(stop-.15,b),laneAt(stop+.15,b),laneAt(stop+.15,a)];
      if (net.surfaceHeight && stripe.some(q => net.surfaceHeight(q.x,q.z) > 0)) continue;
      net.guideTrim(road, stripe, piece => art.flat(piece,WHITE,.035));
    }
    const tags = roadTags(road);
    const turns = (road.one ? tags['turn:lanes'] : tags[dir === -1 ? 'turn:lanes:forward' : 'turn:lanes:backward'])?.split('|');
    if (turns?.length === count && arm.reach > stop + 9 && pitch >= 2.45) {
      for (const [i, turn] of turns.entries()) {
        if (!/through|left|right/.test(turn)) continue;
        const side = road.half - pitch * (i + .5);
        const s = p.s + (stop + 6.5) * dir;
        if (mergeArrowNear(road,s,side*dir,pitch)) continue;
        if (road.mappedCrossings?.some(gap => gap.start < s + 1.8 && gap.end > s - 1.8)) continue;
        if (road.bays.some(bay => s > bay.start - 2 && s < bay.end + 2 && (side * dir - bay.offset) * bay.side > -.5)) continue;
        const v = laneAt(stop + 6.5, side);
        arrow(art, {...v, dx: -dir * v.dx, dz: -dir * v.dz}, turn, pitch);
      }
    }
  }

  const signalPos = pointAt(setback - 1.6, road.half + 0.52);
  if (net.nearest(signalPos, 0.27) < 0.27) return null;
  return {signalPos: {...signalPos, dx, dz}, setback, pointAt};
}

function curveBox(art, arms) {
  const before = arms.find(a => a.road.dataId === 156335551);
  const after = arms.find(a => a.road.dataId === 156335554);
  if (!before || !after) return;
  const local = (s, f) => {
    const arm = s < 0 ? before : after;
    const width = 2.94 + .8 * Math.max(0, 1 - Math.abs(s) / 5);
    return at(arm.road, arm.p.s + s, .38 + f * width);
  };
  for (let s = -7.5; s < 14; s += .5) {
    for (const f of [0, 1]) art.stripe(local(s, f), local(s + .5, f), .15, YELLOW, .032);
  }
  for (const s of [-7.5, 14]) art.stripe(local(s, 0), local(s, 1), .15, YELLOW, .032);
  for (const direction of [-1, 1]) {
    for (let s = -11; s < 15; s += 2.5) {
      let last;
      for (let i = 0; i <= 8; i++) {
        const f = i / 8, dist = s + direction * (f - .5) * 4.8;
        const p = local(Math.max(-7.5, Math.min(14, dist)), f);
        if (last && dist >= -7.8 && dist <= 14.3) art.stripe(last, p, .115, YELLOW, .032);
        last = p;
      }
    }
  }
}

function* drawPriority(net, art, legend, controls) {
  const placed = new Map();
  function apply(road, s, dir, kind) {
    const existing = placed.get(road) || [];
    if (existing.some(p => p.dir === dir && Math.abs(p.s - s) < 7)) return;
    existing.push({s, dir});
    placed.set(road, existing);
    (road.transversePaint ??= []).push({start: s - .75, end: s + .75});
    const {lanes, forward} = laneLayout(road);
    const laneWidth = road.w / lanes;
    const count = road.one ? lanes : dir > 0 ? forward : Math.max(1, lanes - forward);
    const edge = road.half - .35, inner = road.half - laneWidth * count + .14;
    const leftHand = (distance, lateral) => at(road, distance, -dir * lateral);
    if (kind === 'stop') {
      const stripe = [leftHand(s-.155,inner),leftHand(s-.155,edge),
        leftHand(s+.155,edge),leftHand(s+.155,inner)];
      net.guideTrim(road, stripe, piece => art.flat(piece,WHITE,.035));
      const p = leftHand(s-dir*3.5, road.half - laneWidth*.5);
      const room = dir > 0 ? s : road.length - s;
      if (room > 6) legend({...p,dx:p.dx*dir,dz:p.dz*dir},'stop',Math.min(2.3,laneWidth-.25));
      return;
    }
    for (const d of [0, .43]) for (let a = inner; a < edge - .2; a += .68) {
      art.stripe(leftHand(s-dir*d,a),leftHand(s-dir*d,Math.min(a+.43,edge)),.23,WHITE,.033);
    }
  }
  for (const [x, z, kind, direction] of controls) {
    yield;
    let best;
    for (const {a, road, len} of net.nearbySegments(x, z)) {
      if (road.deck || road.half < 1.6) continue;
      const dx = x - a.x, dz = z - a.z;
      const t = THREE.MathUtils.clamp(dx*a.dx + dz*a.dz, 0, len);
      const error = Math.hypot(dx - t*a.dx, dz - t*a.dz);
      const s = a.s + t;
      let toJunction;
      for (const [lo,hi] of road.gaps) {
        const delta = (lo+hi)*.5 - s;
        if (Math.abs(delta) < Math.abs(toJunction ?? 22)) toJunction = delta;
      }
      if ((toJunction === undefined && !direction && !road.one) || error > 1.6) continue;
      const dir = road.one ? 1 : direction || Math.sign(toJunction) || (s > road.length*.5 ? 1 : -1);
      const score = error + (road.main ? .12 : 0) + (Math.abs(toJunction ?? 22) < .3 ? .35 : 0);
      if (score < (best?.score ?? Infinity)) best = {road,s,dir,score};
    }
    if (!best) continue;
    const {road, s, dir} = best;
    const position = s - dir * .75;
    if (position > .4 && position < road.length - .4) apply(road,position,dir,kind);
  }
  const surveyed = [
    [172280344, 0, -1, 5.2, 'stop'],
    [1111057080, 0, -1, 5.8, 'give_way'],
    [156335548, 0, -1, 5.0, 'give_way'],
    [622565240, 1, 1, 5.4, 'give_way'],
  ];
  for (const [id, endpoint, dir, shift, kind] of surveyed) {
    const road = net.roads.find(r => r.dataId === id);
    if (road) apply(road, endpoint ? road.length-shift : shift, dir, kind);
  }
  for (const [id, x, z, dir] of [[243665304,7301,3757,1], [95473824,2591,7909,1]]) {
    const road = net.roads.find(r => r.dataId === id);
    if (!road) continue;
    let s, error = Infinity;
    for (let i = 1; i < road.pts.length; i++) {
      const a = road.pts[i-1], b = road.pts[i];
      const t = THREE.MathUtils.clamp((x-a.x)*a.dx + (z-a.z)*a.dz, 0, b.s-a.s);
      const d = Math.hypot(x-a.x-t*a.dx,z-a.z-t*a.dz);
      if (d < error) { s = a.s+t; error = d; }
    }
    const p = at(road, s, -dir * road.half*.54);
    legend({...p,dx:p.dx*dir,dz:p.dz*dir},'slow');
  }
}

function paintText(draw, ownMaterial) {
  if (typeof document === 'undefined') return () => {};
  const styles = {
    slow: ['慢駛', 'SLOW'],
    stop: ['停', 'STOP'],
    bus: ['巴士站', 'BUS STOP'],
  };
  const materials = new Map();
  return (p, key, width = 2.1) => {
    let material = materials.get(key);
    const length = key === 'bus' ? 6.4 : 4.25;
    if (!material) {
      const canvas = document.createElement('canvas');
      canvas.width = 192;
      canvas.height = 384;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#e5e1d8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 88px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif';
      ctx.fillText(styles[key][0], 96, 95, 181);
      ctx.font = '900 105px "Arial Narrow", Arial, sans-serif';
      if (key === 'bus') {
        ctx.fillText('BUS', 96, 205, 176);
        ctx.fillText('STOP', 96, 319, 176);
      } else ctx.fillText(styles[key][1], 96, 281, 182);
      const map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 4;
      material = ownMaterial(new THREE.MeshStandardMaterial({
        map, roughness: .88, alphaTest: .38, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
      }));
      material.userData.groundPaint = true;
      wornPaint(material);
      materials.set(key, material);
    }
    const verts = [move(p, -length/2, -width/2), move(p, -length/2, width/2),
      move(p, length/2, width/2), move(p, length/2, -width/2)];
    draw.face(material, verts.map(v => point(v.x, v.z, .03)), undefined, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  };
}

function streetSignSize(road) {
  const width = THREE.MathUtils.clamp((road.en?.length || 11) * 0.072 + 0.32, 1.02, 2.02);
  return {width, postOffset: width / 2 - .16};
}

function streetSigns(draw, art, clip, ownMaterial, fixtureBase) {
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
      sheet = {canvas, ctx, tex, material: ownMaterial(new THREE.MeshStandardMaterial({map: tex, roughness: 0.72, metalness: 0.06}))};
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
    if (clip && !clip(p.x,p.z)) return;
    const {width, postOffset} = streetSignSize(road);
    const height = 0.43;
    const ground = terrainHeight(p.x, p.z);
    const level = ground + 2.25;
    const {material, uv} = artFor(road);
    draw.mark(makeProp('sign',p,fixtureBase(p)))
    for (const side of [-1, 1]) {
      const post = move(p, 0, side * postOffset);
      art.rod(point(post.x, post.z, fixtureBase(post)),
        point(post.x, post.z, level + .014), .042, .041, POLE);
    }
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
    if (!net.fixtureClear(p, clearance)) return false;
    // Keep the tunnel throat clear where the two bores flare into surface lanes.
    if(Math.abs(p.z-2939)<25&&Math.abs(p.x-1330+(p.z-2926)*.5)<12)return false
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
    const foot=net.fixtureBase(p);
    art.rod(point(p.x, p.z, foot), point(p.x, p.z, ground + 3.71), 0.069, 0.064, POLE);
    art.rod(point(p.x, p.z, foot), point(p.x, p.z, foot + 0.19), 0.115, 0.088, GALVANIZED);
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
      if (arm.reach < start + 3.2 || !ends.every(p => net.fixtureClear(p, .12))) continue;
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
      art.mark(makeProp('rail',middle,net.fixtureBase(middle)))
      art.box(base, 1.13, l, 0.045, 0.042, coat, grade);
      art.box(base, 0.46, l, 0.035, 0.034, coat, grade);
      for (let i = 0; i <= 12; ++i) {
        const column = {...move(base, l * (i / 12 - 0.5), 0), dx: d.x, dz: d.z};
        const isPost = i % 6 === 0;
        const ground = grade(column);
        if (isPost) {
          const foot = Math.min(ground + SIDEWALK, net.fixtureBase(column));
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
    const foot=net.fixtureBase(p);
    art.rod(point(p.x, p.z, foot), point(p.x, p.z, h - 0.82), major ? 0.105 : 0.083, 0.054, coat);
    art.rod(point(p.x, p.z, foot), point(p.x, p.z, foot + .20), 0.142, 0.12, POLE);
    art.rod(point(p.x, p.z, h - 0.82), point(curve.x, curve.z, h - 0.2), 0.055, 0.047, coat);
    art.rod(point(curve.x, curve.z, h - 0.2), point(q.x, q.z, h), 0.047, 0.038, coat);
    const casePosition = {...q, dx: p.dz * side, dz: -p.dx * side};
    art.box(casePosition, h - 0.08, 0.65, 0.28, 0.13, 0x505852);
    art.box(casePosition, h - 0.104, 0.49, 0.185, 0.025, 0xd4d2ac, null, 4);
    art.lampHead(q,h-.11,major);
  }

  function utility(p) {
    const foot = net.fixtureBase(p);
    const y = foot + 0.055;
    art.box(p, foot, 0.49, 0.87, 0.072, 0x878780);
    art.box(p, y, 0.46, 0.79, 0.94, 0x69756c);
    art.box(p, y + 0.94, 0.50, 0.83, 0.049, 0x5a665e);
    const face = {...move(p, 0.235, 0), dx: p.dx, dz: p.dz};
    art.box(face, y + 0.62, 0.013, 0.18, 0.19, 0x474d47);
    art.box(face, y + 0.67, 0.015, 0.105, 0.08, 0xd2bc65);
  }

  function wrap(fn,type){
    return (p,...args)=>{
      art.mark(makeProp(type,p,net.fixtureBase(p)))
      fn(p,...args)
      art.mark(null)
    }
  }
  return {reserve, signal:wrap(signal,'signal'), railing, lamp:wrap(lamp,'lamp'), utility:wrap(utility,'cabinet')};
}

function* decorateJunctions(net, art, furniture, streetPlate, signalNodes) {
  const sorted = net.junctions.sort((a, b) => b.relevant.length - a.relevant.length);
  const lastSign = new Map();
  const lastSignal = new Map();
  const lastCrossing = new Map();
  net.generatedCrossings = [];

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
    const chance = coordHash(junction.x, junction.z);
    const nearSignal = signalNodes.some(([x, z]) => Math.hypot(x-junction.x,z-junction.z) < 7.5);
    const mayBend = Math.hypot(junction.x+1220.09,junction.z-4067.37)<1;
    if (mayBend) curveBox(art,junction.arms);
    const cross = nearSignal && relevant.some(a => a.road.main) &&
      spaced(lastCrossing, junction, 23);
    const signals = nearSignal && spaced(lastSignal, junction, 18);
    for (const arm of ordered) {
      yield;
      if (arm.road.auto) continue;
      const mappedCrossing = net.markings.some(([, points]) => points.some(([x,z]) => {
        const dx = x - junction.x, dz = z - junction.z;
        const along = dx * arm.dx + dz * arm.dz;
        return along > 3 && along < 24 && Math.abs(dz * arm.dx - dx * arm.dz) < arm.road.half;
      }));
      const approach = cross || arm.road.main || relevant.length >= 4
        ? crossingArm(net, art, arm, junction, cross && !mappedCrossing, signals)
        : null;
      if (signals && approach) {
        const {signalPos} = approach;

        if (chance < 0.75) furniture.railing(arm, approach);
      }
      if ((!arm.road.en && !arm.road.zh) || arm.reach < 6) continue;
      const dist = Math.min(arm.reach - 0.5, (approach?.setback || 5.45) + 1.8);
      const pos = at(arm.road, arm.p.s + arm.dir * dist, -arm.dir * (arm.road.half + 0.75));
      if (net.nearest(pos, 0.32) < 0.32 || !spaced(lastSign, pos, 19)) continue;
      // The plate spans the sidestep axis. Rotate its normal toward the kerb.
      const {postOffset} = streetSignSize(arm.road);
      const posts = [-postOffset, postOffset].map(offset => move(pos, offset, 0));
      if (posts.every(post => net.fixtureClear(post, .28)) &&
          furniture.reserve(pos, .28, postOffset + .7)) {
        streetPlate({...pos, dx: -pos.dz, dz: pos.dx}, arm.road);
      }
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
    const profile = profileFor(road.en, road);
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
  if ([a, p, b].some(q => !net.fixtureClear(q, clearance))) return;
  const span = Math.hypot(b.x - a.x, b.z - a.z);
  if (span < 1.8) return;
  const y0 = terrainHeight(a.x, a.z), y1 = terrainHeight(b.x, b.z);
  const grade = q => y0 + (y1 - y0) * ((q.x - a.x) * d.x + (q.z - a.z) * d.z) / span;
  draw(p, span, grade);
}

function* profileStreetscape(net, art, furniture, clip, railRuns) {
  for (const road of net.roads) {
    yield;
    const profile = profileFor(road.en, road);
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
            if (!clip || clip(p.x,p.z)) railRuns.push({...p, halfSpan: span / 2});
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
          const mongKokNathan = road.en === 'Nathan Road' && center.z >= -1275 && center.z <= -780;
          if (hedge && !wall && !mongKokNathan) roadsideRun(net, road, s, next, edge + side * 1.26, .72, (p, span, grade) => {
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

function* streetConstruction(...args) {
  const group = new THREE.Group();
  group.name = 'Kowloon road markings and street furniture';
  const materials = new Set();
  const ownMaterial = material => { materials.add(material); return material; };
  group.dispose = () => {
    group.removeFromParent();
    for (const mesh of group.children) {
      unbindRanges(mesh);
      mesh.geometry.dispose();
    }
    group.clear();
    delete group.tick;
    for (const material of materials) {
      material.map?.dispose();
      material.dispose();
    }
    materials.clear();
  };
  let complete = false;
  try {
    yield* assembleStreetTile(group, ownMaterial, ...args);
    complete = true;
    return group;
  } finally {
    if (!complete) group.dispose();
  }
}

function* assembleStreetTile(group, ownMaterial, roads, signals, clip, markings, openings, stops=[], controls=[], parking=[], surfaceHeight) {
  const net = yield* buildNetwork(roads, openings, surfaceHeight);
  net.guideTrim = keepLaneGuidesSeparate();
  const draw = makeGeometryBatches(group, clip, ownMaterial, openings);
  const art = makeIllustrator(draw);
  const furniture = makeFurniture(net, art);
  // Some mapped lay-bys share the pavement mesh. Distinguish the parking
  // surface with corner marks in the existing road-paint batch.
  for(const {x,z,ang,level} of parking){
    const center={x,z,dx:Math.sin(ang),dz:-Math.cos(ang)};
    const at=(u,v)=>move(center,u,v);
    if(level>0)art.flat([at(-2.5,-1.05),at(-2.5,1.05),at(2.5,1.05),at(2.5,-1.05)],0x63666b,level+.008);
    for(const u of [-1,1])for(const v of [-1,1]){
      const tip=at(u*2.4,v*.99);
      art.stripe(tip,at(u*1.95,v*.99),.082,WHITE,level+.018);
      art.stripe(tip,at(u*2.4,v*.58),.082,WHITE,level+.018);
    }
  }
  net.markings=markings;
  reserveMappedCrossings(net, markings);
  for(const [white,pts] of markings){
    yield;
    const contour = pts.map(([x, z]) => new THREE.Vector2(x, z));
    for (const triangle of THREE.ShapeUtils.triangulateShape(contour, [])) {
      const points = triangle.map(i => [contour[i].x, 0, contour[i].y]);
      clipRaisedPaint(points, net.surfaceHeight, piece => {
        art.flat(piece.map(([x, , z]) => ({x, z})), white ? WHITE : 0xffc537, .04);
      });
    }
  }
  const legend = paintText(draw, ownMaterial);
  yield* locateBusBays(net, stops);
  yield* drawBusBays(net, art, legend);
  yield* drawPriority(net, art, legend, controls);
  yield* decorateJunctions(net, art, furniture, streetSigns(draw, art, clip, ownMaterial, net.fixtureBase), signals);
  group.userData.generatedCrossings = net.generatedCrossings.filter(({center}) => !clip || clip(center.x,center.z));
  yield* drawRoads(net, art);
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
  const railRuns=group.userData.pedestrianRails=[];
  yield* profileStreetscape(net, art, furniture, clip, railRuns);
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
export function streetTiles(scene,data,median){
 const openings=rampOpenings(data)
 const clearances=crossingClearance(data)
 const size=TILE*3,cells=new Map(),active=new Map()
 const lamps=scene.userData.lampTiles
 const loadDistance=compact?190:270,retainDistance=compact?285:400
 function include(p,key,value,pad){
  let l=1e6,r=-1e6,t=1e6,b=-1e6
  for(let [x,z] of p){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);b=Math.max(b,z)}
  for(let i=Math.floor((l-pad)/size);i<=Math.floor((r+pad)/size);i++)for(let j=Math.floor((t-pad)/size);j<=Math.floor((b+pad)/size);j++){
   const id=i+j*1000
   if(!cells.has(id))cells.set(id,{x:i*size,z:j*size,roads:[],signals:[],paint:[],stops:[],controls:[],parking:[]})
   cells.get(id)[key].push(value)
  }
 }
 for(const r of data.roads)if(!r.tunnel)include(r.p,'roads',r,32)
 for(const s of data.signals)include([s],'signals',s,22)
 for(const s of data.busStops || [])include([[s.x,s.z]],'stops',s,40)
 for(const p of priorityNodes)include([p],'controls',p,28)
 for(const p of data.paint)include(p[1],'paint',p,28)
 for(const p of nathanCrossingPaint(data))include(p[1],'paint',p,28)
 // Neighbouring surface pages may still be in transit at boot. Check
 // each bay when its own street tile is constructed.
 if(median)for(const [,x,z,ang] of parkingBays)include([[x,z]],'parking',{x,z,ang},3)
 function checkedParking(bays){
  const valid=[]
  for(const {x,z,ang} of bays){
   const level=median.heightAt(x,z)
   if(level==null||level===.145)continue
   const c=Math.cos(ang),s=Math.sin(ang)
   if([-1,1].some(u=>[-1,1].some(v=>median.heightAt(x+2.45*u*s+v*c,z-2.45*u*c+v*s)!==level)))continue
   valid.push({x,z,ang,level})
  }
  return valid
 }
 let lx=1e6,lz=1e6,queue=[]
 const pending=new Map()
 return (x,z,t,workMs)=>{
  const deadline=workMs===undefined?Infinity:performance.now()+workMs
  if(Math.hypot(lx-x,lz-z)>18){
   lx=x;lz=z;queue=[]
   for(const [id,tile] of cells){
    const d=Math.hypot(Math.max(Math.abs(x-tile.x-size/2)-size/2,0),Math.max(Math.abs(z-tile.z-size/2)-size/2,0))
    if(d<loadDistance&&!active.has(id)&&tile.roads.length)queue.push({tile,d,id})
    if(d>retainDistance&&active.has(id)){
     active.get(id).dispose()
     active.delete(id)
     if(lamps?.delete(id))lamps.revision++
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
   const job=pending.get(id)??streetConstruction(tile.roads,tile.signals,clip,tile.paint,openings,tile.stops,tile.controls,checkedParking(tile.parking),median?.heightAt)
   // Spawn and warp need collidable fixtures immediately on the current street.
   const group=finishStreetTile(scene,job,d<100?Infinity:deadline)
   if(!group){pending.set(id,job);break}
   pending.delete(id)
   active.set(id,group)
   for(const crossing of group.userData.generatedCrossings)clearances.add(crossing)
   if(lamps){lamps.set(id,group.userData.lamps);lamps.revision++}
   queue.shift()
   completed++
  }
  for(let group of active.values()){
   group.tick(t)
   for(let m of group.children)m.visible=Math.hypot(m.position.x+56-x,m.position.z+56-z)<(compact?225:278)
  }
 }
}
