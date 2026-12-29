import {BufferGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshLambertMaterial} from 'three';
import earcut from 'earcut';
import {drapePolygon} from './drape.js';
import {rampOpenings} from './ramp-openings.js';
import {wornPaint} from './road-surface.js';
import paint from './traffic-pilot-data.json' with {type: 'json'};

const TILE = 200;
const HEIGHT = .027;
const BOX_HALF_WIDTH = .13;
const white = new Color(0xe5e1d7);
const yellow = new Color(0xe8ad24);

function unpack(row) {
  const points = [];
  for (let i = 0; i < row.length; i += 2) {
    points.push([row[i] / 100, HEIGHT, row[i + 1] / 100]);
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

export function trafficPilot(world, data, net, photoDetails) {
  const group = new Group();
  group.name = 'Transport Department road paint pilot';
  group.userData.source = paint.source;
  const openings = rampOpenings(data);
  const material = new MeshLambertMaterial({
    vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
  });
  wornPaint(material);
  const batches = new Map();
  const groundRoad = ({r}) => !r.tunnel && !r.deck;

  function place(points, color, draw) {
    const [x, , z] = points[0];
    const road = net.nearest(x, z, null, groundRoad, undefined, true);
    if (!road || road.d > road.e.r.w / 2 + 5) return;
    const tileX = Math.floor(x / TILE) * TILE, tileZ = Math.floor(z / TILE) * TILE;
    const key = tileX + ',' + tileZ;
    if (!batches.has(key)) batches.set(key, {tileX, tileZ, positions: [], colors: []});
    const {positions, colors} = batches.get(key);
    draw(points, polygon => {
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
        if (openings) openings.clip(piece, append, .10, true);
        else append(piece);
      });
    });
  }

  function drawArrow(points, indices) {
    place(points, white, (shape, emit) => {
      for (let i = 0; i < indices.length; i += 3) {
        emit([shape[indices[i]], shape[indices[i + 1]], shape[indices[i + 2]]]);
      }
    });
  }

  const templates = Object.fromEntries(Object.entries(paint.templates).map(([id, row]) =>
    [id, {points: unpack(row), indices: earcut(row)}],
  ));
  for (const {arrows, symbols, boxes} of Object.values(paint.districts)) {
    for (const row of arrows) drawArrow(unpack(row), earcut(row));
    for (const [id, x, z, bearing] of symbols) {
      const yaw = bearing * Math.PI / 18000;
      const cos = Math.cos(yaw), sin = Math.sin(yaw);
      const {points, indices} = templates[id];
      drawArrow(points.map(([dx, y, dz]) =>
        [x / 100 + dx * cos - dz * sin, y, z / 100 + dx * sin + dz * cos],
      ), indices);
    }
    for (const row of boxes) place(unpack(row), yellow, (points, emit) => {
      for (let i = 1; i < points.length; i++) stripe(points[i - 1], points[i], emit);
    });
  }

  // Photo 32 shows a yellow crossing at the Pedder Street end of Chater
  // Road. Fit stripes within the 7.04 m of asphalt, along the lane axis.
  if (photoDetails) {
    const at = (t, u) => [-1254.1 + .9455*t - .3256*u, HEIGHT, 3097.05 + .3256*t + .9455*u];
    for (let i=-3; i<=3; i++) {
      const a=i*.94-.22, b=i*.94+.22;
      place([at(7,a),at(11.4,a),at(11.4,b),at(7,b)], yellow, (poly,emit)=>emit(poly));
    }
  }

  for (const {tileX, tileZ, positions, colors} of batches.values()) {
    if (!positions.length) continue;
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
    const mesh = new Mesh(geometry, material);
    mesh.name = 'Government road paint';
    mesh.position.set(tileX, 0, tileZ);
    mesh.receiveShadow = true;
    mesh.renderOrder = 1;
    group.add(mesh);
  }
  world.add(group);
  return group;
}
