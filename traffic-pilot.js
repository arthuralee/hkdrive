import {asset} from './asset-cache.js'
import {BufferGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshLambertMaterial} from 'three';
import earcut from 'earcut';
import {gunzipSync, strFromU8} from 'fflate';
import {aberdeenAlignment} from './aberdeen.js';
import {drapePolygon} from './drape.js';
import {rampOpenings} from './ramp-openings.js';
import {wornPaint} from './road-surface.js';
import {laneLayout} from './road-markings.js';
import {laneAxis} from './lane-transitions.js';
import {mergeArrowNear} from './lane-drops.js';
import {clipRaisedPaint, crossingClearance, outsidePaintMask, PAINT_TILE as TILE, paintTileKey as tileKey} from './paint-clearance.js';

const HEIGHT = .027;
// Rasterize a conservative envelope. The shader integrates the actual
// 32 cm line over each pixel, keeping shallow diagonals connected.
const BOX_HALF_WIDTH = .62;
const DIRECTORY_ENTRY = 12;
const SOURCE = 'https://data.gov.hk/en-data/dataset/hk-td-tis_16-traffic-aids-drawings-v2';
const white = new Color(0xe5e1d7);
const yellow = new Color(0xe8ad24);
const groundRoad = ({r}) => !r.tunnel && !r.deck;

function unpack(row, tileX = 0, tileZ = 0) {
  const points = [];
  for (let i = 0; i < row.length; i += 2) {
    points.push([tileX + row[i] / 100, HEIGHT, tileZ + row[i + 1] / 100]);
  }
  return points;
}

function stripe(a, b, emit) {
  const dx = b[0] - a[0], dz = b[2] - a[2];
  const length = Math.hypot(dx, dz);
  if (length < .04) return;
  const x = dz * BOX_HALF_WIDTH / length, z = -dx * BOX_HALF_WIDTH / length;
  emit([
    [a[0] + x, HEIGHT, a[2] + z], [b[0] + x, HEIGHT, b[2] + z],
    [b[0] - x, HEIGHT, b[2] - z], [a[0] - x, HEIGHT, a[2] - z],
  ], (px, pz) => ((px - a[0]) * dz - (pz - a[2]) * dx) / length);
}

// The regional archive stores clipped outlines, not centre lines. Recover
// the axis of straight 26 cm strips so they get the same pixel coverage
// as surveyed lines. Keep bends, holes and tile boundaries exact.
function straightStripe(rings, tileX, tileZ, emit) {
  if (rings.length !== 1 || rings[0].length !== 8) return false;
  const points = unpack(rings[0], tileX, tileZ);
  const length = (a, b) => Math.hypot(a[0]-b[0], a[2]-b[2]);
  if (length(points[0], points[1]) > length(points[1], points[2])) points.push(points.shift());
  const [a,b,c,d] = points;
  if (length(a,b) > .65 || length(c,d) > .65) return false;
  const middle = (p,q) => [(p[0]+q[0])/2, HEIGHT, (p[2]+q[2])/2];
  const start = middle(a,b), end = middle(c,d);
  const len = length(start,end);
  if (len < 1.2) return false;
  const dx = (end[0]-start[0])/len, dz = (end[2]-start[2])/len;
  const width = (p,q) => Math.abs((p[0]-q[0])*dz-(p[2]-q[2])*dx);
  if (Math.abs(width(a,b)-.26)>.025 || Math.abs(width(c,d)-.26)>.025) return false;
  if (rings[0].some(v => v <= 0 || v >= TILE*100)) return false;
  stripe(start,end,emit);
  return true;
}

// Keep the subpixel ends of the pre-clipped stripe visible at a shallow
// viewing angle. Leave shared tile edges at their exact archived positions.
function widenBoxRing(ring, hole) {
  let area=0;
  for(let i=0;i<ring.length;i+=2){
    const j=(i+2)%ring.length;
    area+=ring[i]*ring[j+1]-ring[j]*ring[i+1];
  }
  const side=Math.sign(area)*(hole?-1:1);
  const widened=[];
  for(let i=0;i<ring.length;i+=2){
    const prev=(i+ring.length-2)%ring.length,next=(i+2)%ring.length;
    const x=ring[i],z=ring[i+1];
    const a=x-ring[prev],b=z-ring[prev+1],c=ring[next]-x,d=ring[next+1]-z;
    const first=Math.hypot(a,b)||1,last=Math.hypot(c,d)||1;
    const scale=side*3.5/Math.max(.65,1+(a*c+b*d)/(first*last));
    widened.push(x===0||x===TILE*100?x:x+scale*(b/first+d/last),
      z===0||z===TILE*100?z:z-scale*(a/first+c/last));
  }
  return widened;
}

async function download() {
  const response = await asset('traffic-paint.bin');
  if (!response.ok) throw Error('Unable to load Transport Department road paint');
  return new Uint8Array(await response.arrayBuffer());
}

function openArchive(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(0, true) !== 0x31504454) throw Error('Invalid Transport Department road paint archive');
  const count = view.getUint32(4, true);
  const templateEnd = 12 + view.getUint32(8, true);
  const directoryEnd = templateEnd + count * DIRECTORY_ENTRY;
  if (directoryEnd > bytes.length) throw Error('Truncated Transport Department road paint archive');
  const rows = JSON.parse(strFromU8(bytes.subarray(12, templateEnd)));
  const templates = Object.fromEntries(Object.entries(rows).map(([id, row]) =>
    [id, {points: unpack(row), indices: earcut(row)}],
  ));
  const directory = new Map();
  for (let entry = templateEnd; entry < directoryEnd; entry += DIRECTORY_ENTRY) {
    directory.set(tileKey(view.getInt16(entry, true), view.getInt16(entry + 2, true)), entry);
  }
  return {
    has: key => directory.has(key),
    templates,
    read(key) {
      const entry = directory.get(key);
      if (entry === undefined) return;
      const start = view.getUint32(entry + 4, true);
      const end = start + view.getUint32(entry + 8, true);
      if (start < directoryEnd || end > bytes.length) throw Error('Invalid Transport Department road paint tile');
      return JSON.parse(strFromU8(gunzipSync(bytes.subarray(start, end))));
    },
  };
}

function portalCuts(data) {
  return data.roads.filter(road => road.bore).flatMap(road => aberdeenAlignment(road).portals.map(portal => {
    const {x, z, dx, dz, y, slope} = portal;
    // Match the ground material's portal cut in world.js, with a small paint margin.
    const length = (road.restoredTunnel ? 28 : 52) + .02;
    const half = road.w / 2 + .675;
    const along = x * dx + z * dz, across = x * dz - z * dx;
    return {
      minX: Math.min(x, x + length * dx) - half,
      minZ: Math.min(z, z + length * dz) - half,
      maxX: Math.max(x, x + length * dx) + half,
      maxZ: Math.max(z, z + length * dz) + half,
      planes: [
        [dx, 0, dz, .15 - along], [-dx, 0, -dz, length + along],
        [dz, 0, -dx, half - across], [-dz, 0, dx, half + across],
        [dx * slope, -1, dz * slope, y + 5.45 + HEIGHT - along * slope],
      ],
    };
  }));
}

// Survey coordinates predate the fitted carriageway widths. Move each
// outline as a unit into a legal lane and keep its original turn shape.
export function fitSurveyArrow(points, net, facing, stopAt = () => false) {
  const center = points.reduce(([x,z], [a,,b]) => [x+a/points.length,z+b/points.length], [0,0]);
  const [x,z] = center;
  const candidates = net.around(x,z).filter(e => {
    if (!groundRoad(e)) return false;
    if (!facing) return true;
    const heading = e.dx*facing[0]+e.dz*facing[1];
    return e.r.one ? heading > .35 : Math.abs(heading) > .35;
  });
  const hit = net.nearest(x,z,null,null,candidates);
  if (!hit) return;
  const {e,t} = hit, {r} = e;
  const direction = facing && e.dx*facing[0]+e.dz*facing[1];
  const {lanes,forward} = laneLayout(r);
  const pitch = r.w / lanes;
  const side = (z-hit.z)*e.dx-(x-hit.x)*e.dz;
  const s = e.station !== undefined ? e.station+t :
    e.drop?.drop.edge.r === r ? (r.squeeze?.length ?? r.mergePaint?.[0]?.total)-e.drop.distance+t : undefined;
  let best, axisBeforeTaper, distance = Infinity;
  for (let i=0; i<lanes; i++) {
    const goesForward = i < forward;
    if (Math.abs(direction) > .5 && goesForward !== (direction > 0)) continue;
    const axis = (i+.5)*pitch-r.w/2;
    const offset = Number.isFinite(s) ? laneAxis(r,s,axis) : axis;
    if (Math.abs(side-offset) < distance) {
      best = offset;
      axisBeforeTaper = axis;
      distance = Math.abs(side-offset);
    }
  }
  if (best === undefined || distance > pitch*.72 || hit.d > r.w/2+.3) return;
  if (mergeArrowNear(r,s,axisBeforeTaper,pitch)) return;
  const px=hit.x-e.dz*best, pz=hit.z+e.dx*best;
  if (stopAt(px,pz,e,best,pitch)) return;
  const transverse = points.map(([a,,b]) => (b-z)*e.dx-(a-x)*e.dz);
  const room = pitch*.5-.19;
  const scale = Math.min(1,room/Math.max(.01,...transverse.map(Math.abs)));
  if (scale < .57) return;
  return points.map(([a,y,b],i) => {
    const length = (a-x)*e.dx+(b-z)*e.dz;
    return [px+e.dx*length-e.dz*transverse[i]*scale,y,pz+e.dz*length+e.dx*transverse[i]*scale];
  });
}

function* tileGeometry(tile, tileX, tileZ, templates, openings, portals, net, photoDetails, surfaceHeight, stops, crossings) {
  const [arrows = [], symbols = [], boxes = [], clippedBoxes = []] = tile || [];
  const positions = [], colors = [], distances = [];

  function supported(points) {
    const [x, , z] = points[0];
    const road = net.nearest(x, z, null, groundRoad, undefined, true);
    return road && road.d <= road.e.r.w / 2 + .25;
  }

  const boxCuts = portals.concat(crossings);
  function drape(polygon, color, cuts = portals, distance) {
    drapePolygon(polygon, piece => {
      function append(visible) {
        const [a] = visible;
        for (let i = 2; i < visible.length; i++) {
          const b = visible[i - 1], c = visible[i];
          const yNormal = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
          if (Math.abs(yNormal) < 1e-8) continue;
          for (const [px, y, pz] of yNormal > 0 ? [a, b, c] : [a, c, b]) {
            positions.push(px - tileX, y, pz - tileZ);
            colors.push(color.r, color.g, color.b);
            distances.push(distance ? distance(px, pz) : 0);
          }
        }
      }
      function onPavement(visible) {
        clipRaisedPaint(visible, surfaceHeight, clear => {
          let pieces = [clear];
          for (const portal of cuts) {
            const next = [];
            for (const part of pieces) outsidePaintMask(part, portal, outside => next.push(outside));
            pieces = next;
          }
          for (const part of pieces) append(part);
        });
      }
      if (openings) openings.clip(piece, onPavement, .10, true);
      else onPavement(piece);
    });
  }

  function drawShape(points, indices, color, cuts) {
    for (let i = 0; i < indices.length; i += 3) {
      drape([points[indices[i]], points[indices[i + 1]], points[indices[i + 2]]], color, cuts);
    }
  }

  const drawnArrows = [];
  function validArrow(points) {
    if (!points || points.some(([x,,z]) => surfaceHeight?.(x,z)>.06)) return false;
    const x=points.reduce((sum,p)=>sum+p[0],0)/points.length;
    const z=points.reduce((sum,p)=>sum+p[2],0)/points.length;
    if (crossings.some(({planes}) => [...points, [x, HEIGHT, z]].some(([px,,pz]) =>
      planes.every(([u,,v,k]) => u*px+v*pz+k >= 0)))) return false;
    if (drawnArrows.some(p=>Math.hypot(x-p.x,z-p.z)<2.4)) return false;
    drawnArrows.push({x,z});
    return true;
  }

  function inBusBay(x,z,e,offset,pitch) {
    const side=Math.sign(offset);
    if (!side || e.r.w/2-Math.abs(offset)>pitch*.72) return false;
    return stops.some(stop=>{
      const dx=stop.x-x,dz=stop.z-z;
      const along=dx*e.dx+dz*e.dz;
      const across=(dz*e.dx-dx*e.dz)*side;
      return stop.name && across>pitch*.35 && across<pitch*.5+4 && Math.abs(along)<12;
    });
  }

  for (const row of arrows) {
    yield;
    const points = fitSurveyArrow(unpack(row, tileX, tileZ),net,null,inBusBay);
    if (validArrow(points)) drawShape(points, earcut(row), white);
  }
  for (const [id, x, z, bearing] of symbols) {
    yield;
    const yaw = bearing * Math.PI / 18000;
    const cos = Math.cos(yaw), sin = Math.sin(yaw);
    const template = templates[id];
    if (!template) continue;
    const points = template.points.map(([dx, y, dz]) => [
      tileX + x / 100 + dx * cos - dz * sin, y, tileZ + z / 100 + dx * sin + dz * cos,
    ]);
    const fitted = fitSurveyArrow(points,net,[cos,sin],inBusBay);
    if (validArrow(fitted)) drawShape(fitted, template.indices, white);
  }
  for (const row of boxes) {
    yield;
    const points = unpack(row, tileX, tileZ);
    for (let i = 1; i < points.length; i++) {
      if (!supported([points[i-1]]) && !supported([points[i]])) continue;
      stripe(points[i - 1], points[i], (p, distance) => drape(p, yellow, boxCuts, distance));
    }
  }
  for (const rings of clippedBoxes) {
    yield;
    if (straightStripe(rings, tileX, tileZ, (p, distance) => drape(p, yellow, boxCuts, distance))) continue;
    const row = [], holes = [];
    for (const ring of rings) {
      const hole = row.length > 0;
      if (hole) holes.push(row.length / 2);
      row.push(...widenBoxRing(ring, hole));
    }
    drawShape(unpack(row, tileX, tileZ), earcut(row, holes), yellow, boxCuts);
  }

  // The Pedder Street end of Chater Road has a photo-fitted yellow crossing.
  if (photoDetails && tileX === -1400 && tileZ === 3000) {
    const at = (t, u) => [-1254.1 + .9455 * t - .3256 * u, HEIGHT, 3097.05 + .3256 * t + .9455 * u];
    for (let i = -3; i <= 3; i++) {
      const a = i * .94 - .22, b = i * .94 + .22;
      const points = [at(7, a), at(11.4, a), at(11.4, b), at(7, b)];
      if (supported(points)) drape(points, yellow);
    }
  }

  if (!positions.length) return;
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geometry.setAttribute('stripeDistance', new Float32BufferAttribute(distances, 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

export function trafficPilot(world, data, net, photoDetails, {compact = false, enabled = true, read = download, surfaceHeight} = {}) {
  const group = new Group();
  group.name = 'Transport Department road paint';
  group.userData.source = SOURCE;
  if (enabled) world.add(group);
  const visible = compact ? 435 : 535, retain = compact ? 565 : 850;
  const tiles = new Map();
  const queue = [];
  const clearances = crossingClearance(data);
  let lastX = Infinity, lastZ = Infinity;
  let crossingVersion = -1;
  let archive, request, material, portals, disposed = false;

  function load() {
    if (!enabled || disposed) return Promise.resolve();
    if (!request) {
      request = Promise.resolve().then(read).then(bytes => {
        if (!disposed) archive = openArchive(bytes);
      });
      request.catch(error => console.warn('Transport Department road paint could not load', error));
    }
    return request;
  }

  function release(key, tile) {
    if (tile.mesh) {
      group.remove(tile.mesh);
      tile.mesh.geometry.dispose();
    }
    tiles.delete(key);
  }

  let pending;
  function update(x, z, budget = 1, ms = Infinity) {
    const deadline = performance.now() + ms;
    if (disposed || !enabled) return;
    if (!archive) {
      load();
      return;
    }
    const distance = (tileX, tileZ) => Math.max(Math.abs(tileX + TILE / 2 - x), Math.abs(tileZ + TILE / 2 - z));
    if (Math.hypot(lastX - x, lastZ - z) >= 12 || crossingVersion !== clearances.version) {
      lastX = x;
      lastZ = z;
      crossingVersion = clearances.version;
      queue.length = 0;
      for (const [key, tile] of tiles) {
        const d = distance(tile.x, tile.z);
        if (d > retain) release(key, tile);
        else if (tile.mesh) tile.mesh.visible = d < visible;
      }
      const ix = Math.floor(x / TILE), iz = Math.floor(z / TILE);
      for (let i = ix - 3; i <= ix + 3; i++) {
        for (let j = iz - 3; j <= iz + 3; j++) {
          const key = tileKey(i, j), tileX = i * TILE, tileZ = j * TILE;
          const d = distance(tileX, tileZ);
          const crossingCount = clearances.tile(key).length;
          if (d < visible && tiles.get(key)?.crossingCount !== crossingCount && archive.has(key))
            queue.push({key, x: tileX, z: tileZ, d, crossingCount});
        }
      }
      queue.sort((a, b) => a.d - b.d);
      if (pending) {
        const index = queue.findIndex(t => t.key === pending.key && t.crossingCount === pending.crossingCount);
        if (index < 0) { pending.job.return(); pending = null; }
        else queue.unshift(...queue.splice(index, 1));
      }
    }
    for (let built = 0; built < budget && queue.length; built++) {
      if (performance.now() >= deadline) return;
      const tile = queue[0];
      if (!pending) {
        const openings = rampOpenings(data);
        const clip = openings?.intersects(tile.x - 8, tile.z - 8, TILE + 16) ? openings : null;
        portals ??= portalCuts(data);
        const nearby = portals.filter(portal => portal.minX < tile.x + TILE + 8 && portal.maxX > tile.x - 8 &&
          portal.minZ < tile.z + TILE + 8 && portal.maxZ > tile.z - 8);
        const stops = (data.busStops || []).filter(stop => stop.x >= tile.x - 20 && stop.x < tile.x + TILE + 20 &&
          stop.z >= tile.z - 20 && stop.z < tile.z + TILE + 20);
        const crossings = clearances.tile(tile.key).slice();
        const job = tileGeometry(archive.read(tile.key), tile.x, tile.z, archive.templates, clip, nearby, net, photoDetails, surfaceHeight, stops, crossings);
        pending = {key: tile.key, job, crossingCount: crossings.length};
      }
      let step;
      do {
        step = pending.job.next();
        if (!step.done && performance.now() >= deadline) return;
      } while (!step.done);
      const geometry = step.value;
      pending = null;
      queue.shift();
      const existing = tiles.get(tile.key);
      if (existing) release(tile.key, existing);
      if (geometry) {
        if (!material) {
          material = new MeshLambertMaterial({
            vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
          });
          wornPaint(material, true);
        }
        const mesh = new Mesh(geometry, material);
        mesh.name = 'Government road paint';
        mesh.position.set(tile.x, 0, tile.z);
        mesh.receiveShadow = true;
        mesh.renderOrder = 1;
        group.add(mesh);
        tile.mesh = mesh;
      }
      tiles.set(tile.key, tile);
    }
  }

  update.settled = load;
  update.dispose = () => {
    disposed = true;
    pending?.job.return(); pending = null;
    world.remove(group);
    queue.length = 0;
    for (const [key, tile] of tiles) release(key, tile);
    material?.dispose();
    archive = undefined;
  };
  return update;
}
