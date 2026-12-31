import {asset} from './asset-cache.js'
import {BufferGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshLambertMaterial} from 'three';
import earcut from 'earcut';
import {gunzipSync, strFromU8} from 'fflate';
import {aberdeenAlignment} from './aberdeen.js';
import {drapePolygon} from './drape.js';
import {rampOpenings} from './ramp-openings.js';
import {wornPaint} from './road-surface.js';

const TILE = 200;
const HEIGHT = .027;
const BOX_HALF_WIDTH = .13;
const DIRECTORY_ENTRY = 12;
const SOURCE = 'https://data.gov.hk/en-data/dataset/hk-td-tis_16-traffic-aids-drawings-v2';
const white = new Color(0xe5e1d7);
const yellow = new Color(0xe8ad24);
const groundRoad = ({r}) => !r.tunnel && !r.deck;
const tileKey = (x, z) => x + 1000 * z;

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
  ]);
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

function outsidePortal(polygon, {planes}, emit) {
  if (planes.some(([dx, dy, dz, offset]) => polygon.every(([x, y, z]) => dx * x + dy * y + dz * z + offset <= 0))) {
    emit(polygon);
    return;
  }
  for (const [dx, dy, dz, offset] of planes) {
    const inside = [], outside = [];
    let a = polygon.at(-1), start = dx * a[0] + dy * a[1] + dz * a[2] + offset;
    for (const b of polygon) {
      const end = dx * b[0] + dy * b[1] + dz * b[2] + offset;
      if ((start < 0) !== (end < 0)) {
        const t = start / (start - end);
        const crossing = a.map((v, i) => v + t * (b[i] - v));
        outside.push(crossing);
        inside.push(crossing);
      }
      (end < 0 ? outside : inside).push(b);
      a = b;
      start = end;
    }
    if (outside.length >= 3) emit(outside);
    if (inside.length < 3) return;
    polygon = inside;
  }
}

function* tileGeometry(tile, tileX, tileZ, templates, openings, portals, net, photoDetails) {
  const [arrows = [], symbols = [], boxes = [], clippedBoxes = []] = tile || [];
  const positions = [], colors = [];

  function supported(points) {
    const [x, , z] = points[0];
    const road = net.nearest(x, z, null, groundRoad, undefined, true);
    return road && road.d <= road.e.r.w / 2 + 5;
  }

  function drape(polygon, color) {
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
          }
        }
      }
      function onPavement(visible) {
        let pieces = [visible];
        for (const portal of portals) {
          const next = [];
          for (const part of pieces) outsidePortal(part, portal, outside => next.push(outside));
          pieces = next;
        }
        for (const part of pieces) append(part);
      }
      if (openings) openings.clip(piece, onPavement, .10, true);
      else onPavement(piece);
    });
  }

  function drawShape(points, indices, color) {
    for (let i = 0; i < indices.length; i += 3) {
      drape([points[indices[i]], points[indices[i + 1]], points[indices[i + 2]]], color);
    }
  }

  for (const row of arrows) {
    yield;
    const points = unpack(row, tileX, tileZ);
    if (supported(points)) drawShape(points, earcut(row), white);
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
    if (supported(points)) drawShape(points, template.indices, white);
  }
  for (const row of boxes) {
    yield;
    const points = unpack(row, tileX, tileZ);
    if (!supported(points)) continue;
    for (let i = 1; i < points.length; i++) stripe(points[i - 1], points[i], p => drape(p, yellow));
  }
  for (const rings of clippedBoxes) {
    yield;
    const row = [], holes = [];
    for (const ring of rings) {
      if (row.length) holes.push(row.length / 2);
      for (const v of ring) row.push(v);
    }
    drawShape(unpack(row, tileX, tileZ), earcut(row, holes), yellow);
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
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

export function trafficPilot(world, data, net, photoDetails, {compact = false, enabled = true, read = download} = {}) {
  const group = new Group();
  group.name = 'Transport Department road paint';
  group.userData.source = SOURCE;
  if (enabled) world.add(group);
  const visible = compact ? 435 : 535, retain = compact ? 565 : 850;
  const tiles = new Map();
  const queue = [];
  let lastX = Infinity, lastZ = Infinity;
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
    if (Math.hypot(lastX - x, lastZ - z) >= 12) {
      lastX = x;
      lastZ = z;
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
          if (d < visible && !tiles.has(key) && archive.has(key)) queue.push({key, x: tileX, z: tileZ, d});
        }
      }
      queue.sort((a, b) => a.d - b.d);
      if (pending) {
        const index = queue.findIndex(t => t.key === pending.key);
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
        const job = tileGeometry(archive.read(tile.key), tile.x, tile.z, archive.templates, clip, nearby, net, photoDetails);
        pending = {key: tile.key, job};
      }
      let step;
      do {
        step = pending.job.next();
        if (!step.done && performance.now() >= deadline) return;
      } while (!step.done);
      const geometry = step.value;
      pending = null;
      queue.shift();
      if (geometry) {
        if (!material) {
          material = new MeshLambertMaterial({
            vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
          });
          wornPaint(material);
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
