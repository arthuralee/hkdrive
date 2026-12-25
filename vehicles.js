import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const material = (color, roughness = 0.45, metalness = 0, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

const rubber = material(0x202124, 0.91);
const tireGroove = material(0x151517, 0.95);
const black = material(0x111419, 0.62, 0.12);
const satin = material(0x292c31, 0.45, 0.48);
const darkChrome = material(0x41474d, 0.32, 0.67);
const chrome = material(0xc8ccd0, 0.23, 0.75);
const machined = material(0x9aa1a7, 0.33, 0.72);
const rotor = material(0x68696a, 0.54, 0.67);
const glass = new THREE.MeshPhysicalMaterial({
  color: 0x18262e, roughness: 0.17, metalness: 0.43,
  clearcoat: 0.85, clearcoatRoughness: 0.12, side: THREE.DoubleSide,
});
const glassEdge = material(0x080d12, 0.29, 0.31);
const amber = material(0xef7c16, 0.29, 0.23, { emissive: 0xab3200, emissiveIntensity: 0.24 });
const whiteLamp = material(0xdcede9, 0.18, 0.32, { emissive: 0x9dbbce, emissiveIntensity: 0.38 });
const darkRed = material(0x510913, 0.24, 0.36, { emissive: 0x50060b, emissiveIntensity: 0.28 });
const trafficSolid = material(0xffffff, 0.44, 0.26, { vertexColors: true });
const trafficPaint = new THREE.MeshPhysicalMaterial({
  color: 0xffffff, vertexColors: true, roughness: 0.27, metalness: 0.29,
  clearcoat: 0.7, clearcoatRoughness: 0.19, side: THREE.DoubleSide,
});
const textureCache = new Map();

function paint(color) {
  return new THREE.MeshPhysicalMaterial({
    color, roughness: 0.22, metalness: 0.36, clearcoat: 0.94,
    clearcoatRoughness: 0.13, side: THREE.DoubleSide,
  });
}

function mesh(parent, geometry, mat, x = 0, y = 0, z = 0) {
  const object = new THREE.Mesh(geometry, mat);
  object.position.set(x, y, z);
  object.castShadow = false;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

function box(parent, mat, w, h, d, x, y, z, r = 0) {
  const subdivisions = Math.min(w, h, d) < 0.18 ? 1 : 2;
  const geo = r ? new RoundedBoxGeometry(w, h, d, subdivisions, r) : new THREE.BoxGeometry(w, h, d);
  return mesh(parent, geo, mat, x, y, z);
}

function cylinderX(parent, mat, radius, depth, x, y, z, segments = 32) {
  const object = mesh(parent, new THREE.CylinderGeometry(radius, radius, depth, segments, 1), mat, x, y, z);
  object.rotation.z = Math.PI * 0.5;
  return object;
}

function torusX(parent, mat, radius, tube, x, y, z, segments = 40) {
  const object = mesh(parent, new THREE.TorusGeometry(radius, tube, segments > 24 ? 8 : 5, segments), mat, x, y, z);
  object.rotation.y = Math.PI * 0.5;
  return object;
}

function pointsGeometry(vertices, indices) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices.flat(), 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function surface(parent, mat, uSegments, vSegments, point, flip = false) {
  const vertices = [];
  const indices = [];
  for (let v = 0; v <= vSegments; v++) {
    for (let u = 0; u <= uSegments; u++) {
      vertices.push(point(u / uSegments, v / vSegments));
      if (u && v) {
        const i = v * (uSegments + 1) + u;
        const a = i - uSegments - 2;
        const b = i - uSegments - 1;
        const c = i - 1;
        indices.push(...(flip ? [a, b, c, c, b, i] : [a, c, b, c, i, b]));
      }
    }
  }
  return mesh(parent, pointsGeometry(vertices, indices), mat);
}

function tube(parent, mat, points, radius, subdivisions = 16) {
  const curve = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
  return mesh(parent, new THREE.TubeGeometry(curve, subdivisions, radius, 6, false), mat);
}

function interpolate(profile, z) {
  const end = profile.length - 1;
  if (z <= profile[0][0]) return profile[0].slice(1);
  if (z >= profile[end][0]) return profile[end].slice(1);
  let index = 0;
  while (profile[index + 1][0] < z) index++;
  const a = profile[index];
  const b = profile[index + 1];
  const before = profile[Math.max(0, index - 1)];
  const after = profile[Math.min(end, index + 2)];
  const span = b[0] - a[0];
  const t = (z - a[0]) / span;
  const t2 = t * t;
  const t3 = t2 * t;
  return a.slice(1).map((value, offset) => {
    const channel = offset + 1;
    const delta = b[channel] - value;
    const prevSlope = (b[channel] - before[channel]) / (b[0] - before[0]);
    const nextSlope = (after[channel] - value) / (after[0] - a[0]);
    const clampSlope = slope => {
      if (!delta || Math.sign(delta) !== Math.sign(slope)) return 0;
      return Math.sign(delta) * Math.min(Math.abs(slope * span), 2 * Math.abs(delta));
    };
    return (2 * t3 - 3 * t2 + 1) * value + (-2 * t3 + 3 * t2) * b[channel]
      + (t3 - 2 * t2 + t) * clampSlope(prevSlope) + (t3 - t2) * clampSlope(nextSlope);
  });
}

function labelTexture(key, width, height, draw) {
  if (textureCache.has(key)) return textureCache.get(key);
  let canvas;
  if (typeof document !== 'undefined') canvas = document.createElement('canvas');
  else if (typeof OffscreenCanvas !== 'undefined') canvas = new OffscreenCanvas(width, height);
  if (!canvas) return null;
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  draw(context, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  textureCache.set(key, texture);
  return texture;
}

const labelMaterials = new Map();

function label(parent, key, width, height, draw, size, pos, yaw = 0) {
  if (!labelMaterials.has(key)) {
    const map = labelTexture(key, width, height, draw);
    labelMaterials.set(key, new THREE.MeshStandardMaterial({
      map, color: map ? 0xffffff : 0xbbbaaa, roughness: 0.6,
      transparent: true, alphaTest: 0.02, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3,
    }));
  }
  const object = mesh(parent, new THREE.PlaneGeometry(...size), labelMaterials.get(key), ...pos);
  object.rotation.y = yaw;
  object.castShadow = false;
  return object;
}

let contactMap;
function contactShadow(parent, length, width, axles) {
  const key = `${length}-${width}-${axles.join(',')}`;
  if (!contactMap) contactMap = new Map();
  if (!contactMap.has(key)) {
    const count = 96;
    const data = new Uint8Array(count * count * 4);
    const shadeWidth = width * 1.82;
    const shadeLength = length + 1.5;
    for (let v = 0; v < count; v++) {
      for (let u = 0; u < count; u++) {
        const x = (u / (count - 1) - 0.5) * shadeWidth;
        const z = (v / (count - 1) - 0.5) * shadeLength;
        const body = Math.exp(-Math.pow(x / (width * 0.59), 6) - Math.pow(z / (length * 0.51), 8));
        let wheels = 0;
        for (const axle of axles) {
          wheels = Math.max(wheels, Math.exp(-Math.pow((Math.abs(x) - width * 0.43) / 0.19, 2)
            - Math.pow((z - axle) / 0.37, 2)));
        }
        const i = (v * count + u) * 4;
        data.set([9, 9, 12, Math.round((body * 0.71 + wheels * 0.28) * 255)], i);
      }
    }
    const texture = new THREE.DataTexture(data, count, count);
    texture.magFilter = THREE.LinearFilter;
    texture.minFilter = THREE.LinearFilter;
    texture.needsUpdate = true;
    const mat = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    contactMap.set(key, [new THREE.PlaneGeometry(shadeWidth, shadeLength), mat]);
  }
  const [geo, mat] = contactMap.get(key);
  const object = new THREE.Mesh(geo, mat);
  object.rotation.x = -Math.PI / 2;
  object.position.y = 0.014;
  object.renderOrder = 1;
  parent.add(object);
}

const coupeShell = [
  [-2.33, 0.73, 0.65, 0.72, 0.32],
  [-2.25, 0.86, 0.69, 0.77, 0.25],
  [-2.06, 0.937, 0.75, 0.80, 0.24],
  [-1.64, 0.973, 0.80, 0.84, 0.245],
  [-1.37, 0.975, 0.83, 0.87, 0.245],
  [-1.00, 0.945, 0.86, 0.90, 0.235],
  [-0.46, 0.925, 0.87, 0.92, 0.225],
  [0.25, 0.932, 0.885, 0.93, 0.225],
  [0.83, 0.966, 0.902, 0.95, 0.23],
  [1.38, 0.99, 0.93, 0.978, 0.235],
  [1.72, 0.975, 0.93, 0.96, 0.235],
  [2.07, 0.93, 0.88, 0.925, 0.24],
  [2.25, 0.87, 0.845, 0.902, 0.27],
  [2.33, 0.76, 0.795, 0.857, 0.31],
];

const sedanShell = [
  [-2.31, 0.77, 0.72, 0.78, 0.34],
  [-2.19, 0.89, 0.77, 0.83, 0.26],
  [-1.61, 0.94, 0.83, 0.88, 0.23],
  [-1.20, 0.925, 0.86, 0.92, 0.23],
  [-0.59, 0.92, 0.89, 0.96, 0.23],
  [0.45, 0.923, 0.92, 0.98, 0.23],
  [1.28, 0.948, 0.938, 0.99, 0.23],
  [1.87, 0.927, 0.91, 0.96, 0.23],
  [2.19, 0.87, 0.86, 0.91, 0.24],
  [2.31, 0.78, 0.79, 0.87, 0.34],
];

function bodyShell(parent, mat, profile, axles, wheelRadius, detail) {
  const first = profile[0][0];
  const last = profile.at(-1)[0];
  const bodyRows = new Set(profile.map(row => row[0]));
  for (let i = 0; i <= detail; i++) bodyRows.add(THREE.MathUtils.lerp(first, last, i / detail));
  for (const axle of axles) {
    for (let i = 0; i <= 14; i++) bodyRows.add(axle + Math.cos(i * Math.PI / 14) * (wheelRadius + 0.049));
  }
  const rows = [...bodyRows].sort((a, b) => a - b).filter((z, i, all) => i === 0 || z - all[i - 1] > 0.00001);
  const rings = rows.map(z => {
    const [w, belt, top, base] = interpolate(profile, z);
    const gap = Math.min(...axles.map(axle => Math.abs(axle - z)));
    const archRadius = wheelRadius + 0.049;
    const lip = gap < archRadius ? wheelRadius + Math.sqrt(archRadius ** 2 - gap ** 2) : base;
    const lower = Math.max(base, lip);
    const mid = THREE.MathUtils.lerp(lower, belt, 0.59);
    const half = [
      [w - 0.095, lower - 0.002, z],
      [w - 0.034, lower, z],
      [w, mid, z],
      [w - 0.018, belt - 0.018, z],
      [w - 0.072, belt + 0.019, z],
      [w * 0.69, top - 0.029, z],
      [w * 0.36, top - 0.007, z],
    ];
    return [...half.map(([x, y, depth]) => [-x, y, depth]), [0, top, z], ...half.reverse()];
  });
  const vertices = rings.flat();
  const indices = [];
  const span = rings[0].length;
  for (let row = 1; row < rings.length; row++) {
    for (let col = 1; col < span; col++) {
      const d = row * span + col;
      const a = d - span - 1;
      indices.push(a, d - 1, d - span, d - 1, d, d - span);
    }
  }
  for (const end of [0, 1]) {
    const start = end ? vertices.length - span : 0;
    const origin = vertices.length;
    const ring = end ? rings.at(-1) : rings[0];
    vertices.push([0, ring[0][1] + 0.13, end ? last : first]);
    for (let i = 1; i < span; i++) {
      if (end) indices.push(origin, start + i, start + i - 1);
      else indices.push(origin, start + i - 1, start + i);
    }
    if (end) indices.push(origin, start, start + span - 1);
    else indices.push(origin, start + span - 1, start);
  }
  mesh(parent, pointsGeometry(vertices, indices), mat);
}

const coupeCabin = [
  [-1.16, 0.765, 0.715, 0.884, 0.903],
  [-0.96, 0.762, 0.681, 0.907, 1.060],
  [-0.69, 0.753, 0.635, 0.920, 1.302],
  [-0.44, 0.736, 0.625, 0.927, 1.456],
  [-0.17, 0.729, 0.618, 0.936, 1.503],
  [0.28, 0.738, 0.615, 0.948, 1.476],
  [0.57, 0.757, 0.602, 0.963, 1.402],
  [0.90, 0.78, 0.593, 0.972, 1.255],
  [1.22, 0.793, 0.598, 0.98, 1.10],
  [1.59, 0.782, 0.72, 0.97, 0.984],
];

const taxiCabin = [
  [-1.12, 0.795, 0.704, 0.909, 0.938],
  [-0.98, 0.79, 0.696, 0.929, 1.116],
  [-0.67, 0.793, 0.696, 0.951, 1.446],
  [-0.43, 0.795, 0.708, 0.96, 1.559],
  [0.12, 0.797, 0.705, 0.972, 1.576],
  [0.65, 0.793, 0.702, 0.975, 1.562],
  [0.93, 0.78, 0.687, 0.981, 1.49],
  [1.15, 0.78, 0.686, 0.982, 1.302],
  [1.49, 0.765, 0.68, 0.977, 0.986],
];

const sedanCabin = [
  [-1.13, 0.76, 0.71, 0.91, 0.93],
  [-0.90, 0.76, 0.66, 0.934, 1.118],
  [-0.57, 0.76, 0.644, 0.95, 1.43],
  [-0.30, 0.758, 0.643, 0.958, 1.51],
  [0.28, 0.775, 0.644, 0.961, 1.525],
  [0.68, 0.788, 0.65, 0.976, 1.445],
  [0.93, 0.789, 0.654, 0.98, 1.302],
  [1.43, 0.763, 0.684, 0.98, 0.996],
];

function greenhouse(parent, outer, profile, style) {
  const shellStart = profile[0][0];
  const shellEnd = profile.at(-1)[0];
  const rear = style === 'player' ? [0.53, 1.45] : style === 'taxi' ? [0.949, 1.42] : [0.76, 1.36];
  const front = style === 'player' ? [-1.076, -0.462] : [-1.025, -0.493];

  function roof(x, z, offset = 0) {
    const [, upperWidth, lowerY, upperY] = interpolate(profile, z);
    const edge = Math.min(0.077, (upperY - lowerY) * 0.21);
    return [x * upperWidth, upperY - edge * Math.pow(Math.abs(x), 2.25) + offset, z];
  }

  function sidePoint(side, percent, z, offset = 0) {
    const [lowerWidth, upperWidth, lowerY, upperY] = interpolate(profile, z);
    const edge = Math.min(0.077, (upperY - lowerY) * 0.21);
    return [
      side * (THREE.MathUtils.lerp(lowerWidth, upperWidth, percent) + Math.sin(percent * Math.PI) * 0.019 + offset),
      THREE.MathUtils.lerp(lowerY, upperY - edge, percent), z,
    ];
  }

  surface(parent, outer, 12, 27, (u, v) => roof(2 * u - 1, THREE.MathUtils.lerp(shellStart, shellEnd, v)));
  for (const side of [-1, 1]) {
    surface(parent, outer, 6, 27, (u, v) => sidePoint(side, u, THREE.MathUtils.lerp(shellStart, shellEnd, v)), side === 1);
    const windows = style === 'player'
      ? [[[-0.96, 0.12], [-0.48, 0.076]], [[0.18, 1.28], [0.14, 0.91]]]
      : [[[-0.95, 0.09], [-0.53, 0.069]], [[0.15, 1.24], [0.12, 0.89]]];
    for (const [lower, upper] of windows) {
      for (const [mat, offset, inset] of [[glassEdge, 0.007, 0], [glass, 0.012, 0.02]]) {
        surface(parent, mat, 10, 5, (u, v) => {
          const a = THREE.MathUtils.lerp(lower[0] + inset, upper[0] + inset, v);
          const b = THREE.MathUtils.lerp(lower[1] - inset, upper[1] - inset, v);
          return sidePoint(side, THREE.MathUtils.lerp(0.11 + inset * 3, 0.956 - inset * 2, v), THREE.MathUtils.lerp(a, b, u), offset);
        }, side === -1);
      }
    }
  }
  for (const [start, end] of [front, rear]) {
    surface(parent, glassEdge, 14, 14, (u, v) => roof((u * 2 - 1) * 0.954, THREE.MathUtils.lerp(start, end, v), 0.009));
    surface(parent, glass, 14, 14, (u, v) => roof((u * 2 - 1) * 0.919, THREE.MathUtils.lerp(start + 0.018, end - 0.018, v), 0.013));
  }
}

function wheel(parent, x, z, radius, width, isHero = false, bus = false) {
  const group = new THREE.Group();
  const side = Math.sign(x);
  group.position.set(x, radius, z);
  group.userData.wheel = true;
  parent.add(group);
  const segments = isHero ? 48 : 24;
  cylinderX(group, rubber, radius - 0.021, width, 0, 0, 0, segments);
  for (const edge of [-1, 1]) {
    torusX(group, rubber, radius - 0.026, 0.027, edge * (width * 0.5 - 0.017), 0, 0, segments);
  }
  const rimSize = radius * (isHero ? 0.745 : bus ? 0.62 : 0.65);
  const face = side * (width * 0.5 + 0.002);
  cylinderX(group, black, rimSize, 0.014, face - side * 0.022, 0, 0, segments);
  torusX(group, chrome, rimSize - 0.009, isHero ? 0.010 : 0.012, face, 0, 0, segments);
  if (!isHero) {
    cylinderX(group, bus ? darkChrome : machined, rimSize * 0.86, 0.021, face - side * 0.005, 0, 0, segments);
    const count = bus ? 6 : 5;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      cylinderX(group, black, rimSize * 0.119, 0.01, face + side * 0.009,
        Math.cos(a) * rimSize * 0.66, Math.sin(a) * rimSize * 0.66, 8);
    }
    cylinderX(group, chrome, rimSize * 0.32, 0.024, face + side * 0.008, 0, 0, 16);
    return group;
  }
  for (const lateral of [-0.065, 0, 0.065]) torusX(group, tireGroove, radius - 0.001, 0.0028, lateral, 0, 0, segments);
  torusX(group, tireGroove, radius - 0.047, 0.004, face - side * 0.001, 0, 0, segments);
  torusX(group, rubber, radius - 0.068, 0.004, face + side * 0.0015, 0, 0, segments);
  cylinderX(group, rotor, rimSize * 0.80, 0.012, face - side * 0.019, 0, 0, 36);
  torusX(group, darkChrome, rimSize * 0.688, 0.003, face - side * 0.011, 0, 0, 36);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cylinderX(group, darkChrome, 0.0062, 0.0035, face - side * 0.011,
      Math.cos(a) * rimSize * 0.73, Math.sin(a) * rimSize * 0.73, 6);
  }

  const spokeShape = new THREE.Shape();
  spokeShape.moveTo(-0.017, 0.045);
  spokeShape.lineTo(-0.027, 0.112);
  spokeShape.lineTo(-0.053, rimSize - 0.009);
  spokeShape.lineTo(-0.027, rimSize - 0.007);
  spokeShape.lineTo(-0.004, 0.130);
  spokeShape.lineTo(0.014, rimSize - 0.007);
  spokeShape.lineTo(0.034, rimSize - 0.009);
  spokeShape.lineTo(0.02, 0.104);
  spokeShape.lineTo(0.017, 0.045);
  spokeShape.closePath();
  const spokeGeometry = new THREE.ExtrudeGeometry(spokeShape, { depth: 0.010, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.0025, bevelSegments: 1, steps: 1, curveSegments: 1 });
  spokeGeometry.rotateY(side * Math.PI / 2);
  for (let i = 0; i < 5; i++) {
    const spoke = mesh(group, spokeGeometry, machined, face - side * 0.006, 0, 0);
    spoke.rotation.x = (i / 5) * Math.PI * 2;
    const a = spoke.rotation.x;
    cylinderX(group, darkChrome, 0.011, 0.006, face + side * 0.007, Math.cos(a) * 0.054, Math.sin(a) * 0.054, 8);
  }
  cylinderX(group, darkChrome, 0.048, 0.015, face + side * 0.003, 0, 0, 24);
  cylinderX(group, chrome, 0.022, 0.016, face + side * 0.006, 0, 0, 18);
  return group;
}

function plate(parent, rear, x, y, z, width, registration) {
  const depth = 0.014;
  box(parent, black, width + 0.018, width * 0.228, depth, x, y, z, 0.005);
  const position = [x, y, z + (rear ? 0.009 : -0.009)];
  label(parent, `plate-${rear}-${registration}`, 256, 59, (c, w, h) => {
    c.fillStyle = rear ? '#f6c62c' : '#eeeeda';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#423d24';
    c.lineWidth = 2;
    c.strokeRect(3, 3, w - 6, h - 6);
    c.fillStyle = '#181716';
    c.font = 'bold 47px Arial, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(registration, w / 2, h / 2 + 2);
    c.fillRect(9, h / 2, 4, 3);
    c.fillRect(w - 13, h / 2, 4, 3);
  }, [width, width * 0.226], position, rear ? 0 : Math.PI);
}

function coupeDetails(parent, body, axles) {
  box(parent, black, 1.63, 0.12, 4.16, 0, 0.25, 0, 0.045);
  box(parent, body, 1.73, 0.29, 0.19, 0, 0.457, 2.231, 0.072);
  box(parent, black, 1.68, 0.174, 0.175, 0, 0.303, 2.245, 0.039);
  box(parent, satin, 1.23, 0.072, 0.12, 0, 0.234, 2.269, 0.022);
  box(parent, black, 0.64, 0.248, 0.072, 0, 0.467, 2.316, 0.042);
  box(parent, glassEdge, 1.59, 0.143, 0.094, 0, 0.762, 2.263, 0.055);
  box(parent, darkRed, 1.49, 0.024, 0.028, 0, 0.779, 2.317, 0.011);

  const brake = material(0xff301d, 0.22, 0.20, { emissive: 0xff140a, emissiveIntensity: 0.61 });
  const outerLamp = material(0x8b131b, 0.19, 0.31, { emissive: 0x78070b, emissiveIntensity: 0.24 });

  for (const side of [-1, 1]) {
    const transform = points => points.map(([x, y, z]) => [side * x, y, z]);
    tube(parent, outerLamp, transform([
      [0.258, 0.755, 2.325], [0.448, 0.748, 2.330], [0.680, 0.764, 2.309],
      [0.82, 0.790, 2.253], [0.911, 0.827, 2.158], [0.943, 0.83, 2.073],
    ]), 0.040, 22);
    tube(parent, brake, transform([
      [0.261, 0.764, 2.366], [0.44, 0.762, 2.372], [0.66, 0.778, 2.348],
      [0.814, 0.808, 2.284], [0.903, 0.842, 2.192], [0.942, 0.848, 2.111],
    ]), 0.013, 22);
    box(parent, darkRed, 0.13, 0.018, 0.029, side * 0.80, 0.407, 2.313, 0.007);
    box(parent, chrome, 0.207, 0.078, 0.106, side * 0.663, 0.277, 2.324, 0.028);
    box(parent, black, 0.168, 0.047, 0.069, side * 0.663, 0.277, 2.358, 0.017);
    for (const fin of [0.27, 0.39, 0.51]) {
      box(parent, black, 0.028, 0.084, 0.179, side * fin, 0.228, 2.222, 0.006);
    }

    const sill = box(parent, body, 0.11, 0.135, 2.13, side * 0.866, 0.288, -0.01, 0.038);
    sill.rotation.y = side * 0.011;
    box(parent, satin, 0.11, 0.047, 2.0, side * 0.877, 0.235, -0.007, 0.016);
    tube(parent, darkRed, transform([
      [0.926, 0.865, -0.815], [0.932, 0.757, -0.745], [0.938, 0.605, -0.732], [0.917, 0.403, -0.699],
      [0.904, 0.313, -0.65], [0.919, 0.31, 0.605], [0.954, 0.438, 0.727], [0.966, 0.626, 0.72], [0.95, 0.875, 0.67],
    ]), 0.0045, 32);
    box(parent, glassEdge, 0.022, 0.034, 0.174, side * 0.936, 0.821, 0.45, 0.010);
    box(parent, body, 0.026, 0.018, 0.125, side * 0.947, 0.824, 0.454, 0.007);
    const mirrorArm = box(parent, satin, 0.151, 0.042, 0.061, side * 0.838, 1.025, -0.753, 0.015);
    mirrorArm.rotation.z = side * 0.20;
    const mirror = box(parent, body, 0.209, 0.115, 0.217, side * 0.965, 1.060, -0.760, 0.047);
    mirror.rotation.y = side * 0.18;
    box(parent, darkChrome, 0.168, 0.071, 0.012, side * 0.959, 1.062, -0.659, 0.026);
    box(parent, whiteLamp, 0.120, 0.009, 0.010, side * 0.977, 1.065, -0.869, 0.004);

    for (const z of axles) {
      const archPoints = [];
      for (let i = 0; i <= 16; i++) {
        const theta = (i / 16) * Math.PI;
        const depth = z + Math.cos(theta) * 0.397;
        const height = 0.347 + Math.sin(theta) * 0.397;
        const [width, belt] = interpolate(coupeShell, depth);
        const x = THREE.MathUtils.lerp(width - 0.046, width - 0.006, 0.63 + 0.18 * (belt - height));
        archPoints.push([side * x, height, depth]);
      }
      tube(parent, body, archPoints, 0.019, 20);
      const caliper = box(parent, brake, 0.037, 0.117, 0.083, side * 0.925, 0.393, z + 0.153, 0.013);
      caliper.rotation.x = -0.33;
    }

    tube(parent, darkRed, transform([
      [0.45, 0.906, -1.11], [0.528, 0.867, -1.6], [0.587, 0.828, -1.99], [0.613, 0.77, -2.215],
    ]), 0.004, 16);
    tube(parent, glassEdge, transform([
      [0.425, 0.690, -2.307], [0.592, 0.715, -2.301], [0.756, 0.741, -2.231], [0.863, 0.776, -2.082],
    ]), 0.049, 16);
    tube(parent, whiteLamp, transform([
      [0.444, 0.704, -2.348], [0.60, 0.732, -2.339], [0.757, 0.754, -2.265], [0.851, 0.784, -2.111],
    ]), 0.014, 16);
    box(parent, black, 0.30, 0.155, 0.11, side * 0.67, 0.435, -2.223, 0.04);
    box(parent, amber, 0.101, 0.013, 0.024, side * 0.683, 0.364, -2.29, 0.005);
  }

  box(parent, chrome, 0.104, 0.027, 0.012, 0, 0.806, 2.321, 0.006);
  label(parent, 'coupe-emblem', 256, 48, (c, w, h) => {
    c.fillStyle = '#d5ccd0';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold 32px Arial';
    c.fillText('A R D E N', w / 2, h / 2);
  }, [0.49, 0.067], [0, 0.672, 2.338]);
  plate(parent, true, 0, 0.49, 2.358, 0.429, 'KU 8142');
  box(parent, black, 1.53, 0.18, 0.148, 0, 0.42, -2.24, 0.048);
  box(parent, satin, 1.68, 0.047, 0.143, 0, 0.272, -2.235, 0.020);
  for (const y of [0.364, 0.40, 0.438, 0.475]) box(parent, satin, 0.862, 0.013, 0.025, 0, y, -2.32, 0.004);
  plate(parent, false, 0, 0.483, -2.340, 0.36, 'KU 8142');
  return brake;
}

function sedanDetails(parent, body, taxi) {
  box(parent, black, 1.52, 0.162, 4.14, 0, 0.29, 0, 0.04);
  box(parent, body, 1.72, 0.30, 0.16, 0, 0.451, 2.196, 0.062);
  box(parent, body, 1.73, 0.261, 0.19, 0, 0.452, -2.215, 0.065);
  box(parent, black, 1.51, 0.088, 0.073, 0, 0.343, 2.286, 0.027);
  box(parent, black, 1.43, 0.157, 0.097, 0, 0.469, -2.282, 0.029);
  box(parent, chrome, 0.88, 0.024, 0.024, 0, 0.55, -2.341, 0.006);
  box(parent, black, 0.49, 0.112, 0.045, 0, 0.578, 2.316, 0.021);
  const tail = material(0xeb291d, 0.32, 0.12, { emissive: 0xa80b05, emissiveIntensity: 0.35 });
  for (const side of [-1, 1]) {
    const lamp = box(parent, tail, 0.311, 0.097, 0.115, side * 0.668, 0.75, 2.256, 0.024);
    lamp.rotation.y = side * 0.32;
    box(parent, whiteLamp, 0.265, 0.026, 0.042, side * 0.66, 0.748, 2.319, 0.009).rotation.y = side * 0.30;
    box(parent, whiteLamp, 0.325, 0.083, 0.088, side * 0.669, 0.746, -2.239, 0.027).rotation.y = -side * 0.33;
    box(parent, amber, 0.065, 0.031, 0.031, side * 0.77, 0.719, -2.284, 0.013).rotation.y = -side * 0.28;
    box(parent, body, 0.18, 0.091, 0.16, side * 0.954, 1.027, -0.727, 0.032);
    box(parent, darkChrome, 0.123, 0.057, 0.01, side * 0.954, 1.028, -0.647, 0.018);
    for (const z of [-0.256, 0.618]) box(parent, chrome, 0.02, 0.025, 0.127, side * 0.928, 0.808, z, 0.006);
  }
  plate(parent, true, 0, 0.574, 2.348, 0.396, taxi ? 'UC 7261' : 'MD 3619');
  plate(parent, false, 0, 0.476, -2.352, 0.345, taxi ? 'UC 7261' : 'MD 3619');
}

function taxiDetails(parent) {
  const ivory = material(0xf3e5d4, 0.37, 0.16);
  box(parent, satin, 0.43, 0.037, 0.184, 0, 1.587, -0.20, 0.013);
  box(parent, ivory, 0.40, 0.115, 0.155, 0, 1.656, -0.20, 0.028);
  for (const side of [-1, 1]) {
    label(parent, 'taxi-roof', 192, 55, (c, w, h) => {
      c.fillStyle = '#b01d20';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 46px Arial, sans-serif';
      c.fillText('TAXI', w / 2, h / 2 + 1);
    }, [0.327, 0.093], [0, 1.656, -0.20 + side * 0.08], side > 0 ? 0 : Math.PI);
    label(parent, 'taxi-door', 168, 96, (c, w, h) => {
      c.fillStyle = '#fff4e7';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = 'bold 45px Arial, sans-serif';
      c.fillText('的士', w / 2, 27);
      c.font = 'bold 38px Arial, sans-serif';
      c.fillText('TAXI', w / 2, 71);
    }, [0.30, 0.17], [side * 0.933, 0.652, -0.284], side * Math.PI / 2);
  }
}

function busDetails(parent) {
  const gold = paint(0xac793d);
  const paleGold = paint(0xc6a168);
  const darkGold = paint(0x675039);
  const redBand = paint(0xaf2722);
  const windowTrim = material(0x252628, 0.37, 0.24);
  const tail = material(0xe43024, 0.37, 0.12, { emissive: 0xb31510, emissiveIntensity: 0.4 });
  const length = 10.76;
  box(parent, gold, 2.47, 3.685, length, 0, 2.31, 0, 0.18);
  box(parent, paleGold, 2.4, 0.31, 10.55, 0, 4.095, 0.02, 0.122);
  box(parent, darkGold, 2.455, 0.33, 10.53, 0, 0.58, 0.01, 0.123);
  box(parent, black, 2.25, 0.211, 10.44, 0, 0.365, 0.026, 0.081);
  box(parent, satin, 2.35, 0.221, 0.225, 0, 0.516, -5.29, 0.082);
  box(parent, satin, 2.35, 0.224, 0.215, 0, 0.523, 5.294, 0.077);
  box(parent, windowTrim, 2.31, 0.89, 0.137, 0, 3.531, -5.336, 0.058);
  box(parent, glass, 2.18, 0.761, 0.06, 0, 3.53, -5.409, 0.047);
  box(parent, windowTrim, 2.24, 1.02, 0.127, 0, 1.803, -5.34, 0.058);
  box(parent, glass, 2.12, 0.90, 0.068, 0, 1.81, -5.410, 0.048);
  box(parent, windowTrim, 2.18, 0.721, 0.11, 0, 3.538, 5.342, 0.056);
  box(parent, glass, 2.052, 0.60, 0.052, 0, 3.555, 5.405, 0.048);
  box(parent, windowTrim, 1.79, 0.68, 0.109, 0, 1.795, 5.338, 0.054);
  box(parent, glass, 1.671, 0.556, 0.052, 0, 1.805, 5.401, 0.044);
  box(parent, satin, 0.024, 0.76, 0.023, 0, 3.53, -5.440, 0.007);
  box(parent, satin, 0.025, 0.84, 0.021, 0, 1.807, -5.436, 0.006);
  box(parent, windowTrim, 1.92, 0.55, 0.12, 0, 2.630, -5.35, 0.037);
  box(parent, windowTrim, 0.61, 0.32, 0.08, 0, 2.630, 5.38, 0.025);
  plate(parent, false, 0, 0.59, -5.43, 0.49, 'VD 6508');
  plate(parent, true, 0, 0.68, 5.425, 0.49, 'VD 6508');

  const axles = [-3.13, 2.31, 3.68];
  for (const side of [-1, 1]) {
    box(parent, redBand, 0.047, 0.124, 10.505, side * 1.219, 2.564, 0, 0.022);
    box(parent, windowTrim, 0.072, 0.868, 10.43, side * 1.215, 3.521, 0.00, 0.028);
    box(parent, windowTrim, 0.078, 0.908, 10.42, side * 1.212, 1.832, 0.00, 0.026);
    for (let index = 0; index < 8; index++) {
      const z = -4.537 + index * 1.295;
      box(parent, glass, 0.025, 0.753, 1.222, side * 1.260, 3.514, z, 0.011);
      box(parent, satin, 0.026, 0.034, 1.215, side * 1.268, 3.69, z, 0.008);
      const door = side === -1 && (index === 0 || index === 3);
      box(parent, glass, 0.028, door ? 1.543 : 0.775, 1.19, side * 1.263, door ? 1.452 : 1.83, z, 0.011);
      if (door) {
        box(parent, windowTrim, 0.047, 1.604, 0.063, side * 1.270, 1.443, z, 0.012);
        box(parent, satin, 0.051, 0.045, 1.196, side * 1.276, 0.668, z, 0.009);
      }
    }
    for (const z of axles) {
      cylinderX(parent, black, 0.568, 0.058, side * 1.227, 0.464, z, 24);
      wheel(parent, side * 1.146, z, 0.465, 0.287, false, true);
    }
    box(parent, black, 0.21, 0.213, 0.119, side * 1.287, 1.994, -4.998, 0.029);
    box(parent, chrome, 0.151, 0.146, 0.015, side * 1.302, 1.994, -4.931, 0.019);
    box(parent, whiteLamp, 0.381, 0.124, 0.094, side * 0.849, 0.846, -5.362, 0.040);
    box(parent, amber, 0.19, 0.052, 0.086, side * 0.907, 0.749, -5.36, 0.020);
    box(parent, tail, 0.15, 0.272, 0.075, side * 0.987, 1.031, 5.375, 0.029);
    box(parent, amber, 0.138, 0.057, 0.075, side * 0.987, 1.203, 5.375, 0.019);
    label(parent, 'bus-livery', 480, 95, (c, w, h) => {
      c.fillStyle = '#efe6d1';
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.font = 'bold 42px Arial, sans-serif';
      c.fillText('K O W L O O N   B U S', w / 2, h / 2);
    }, [2.49, 0.48], [side * 1.247, 2.834, 0.72], side * Math.PI / 2);
  }

  for (const z of [5.39, -5.39]) box(parent, redBand, 2.2, 0.092, 0.042, 0, 2.518, z, 0.017);
  label(parent, 'bus-route-front', 448, 112, (c, w, h) => {
    c.fillStyle = '#1c2119';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#f6b842';
    c.textBaseline = 'middle';
    c.font = 'bold 73px monospace';
    c.fillText('1A', 18, h * 0.51);
    c.font = 'bold 36px Arial, sans-serif';
    c.fillText('尖沙咀碼頭', 138, 34);
    c.font = 'bold 30px Arial, sans-serif';
    c.fillText('STAR FERRY', 138, 79);
  }, [1.89, 0.475], [0, 2.634, -5.416], Math.PI);
  label(parent, 'bus-route-rear', 160, 66, (c, w, h) => {
    c.fillStyle = '#1c2119';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#f6b842';
    c.font = 'bold 56px monospace';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('1A', w / 2, h / 2 + 2);
  }, [0.57, 0.238], [0, 2.628, 5.43]);
  return axles;
}

function mergeStatic(parent, traffic) {
  const grouped = new Map();
  const traversedGeometries = new Set();
  parent.updateMatrixWorld(true);
  parent.traverse(object => {
    if (!object.isMesh) return;
    const source = object.material;
    let target = source;
    if (traffic && source !== glass && source !== rubber && !source.map && !source.transparent) {
      target = source.isMeshPhysicalMaterial ? trafficPaint : trafficSolid;
    }
    const geometry = object.geometry.index ? object.geometry.toNonIndexed() : object.geometry.clone();
    traversedGeometries.add(object.geometry);
    geometry.applyMatrix4(object.matrixWorld);
    if (traffic && object.parent.userData.wheel) geometry.userData.wheel = true;
    for (const attribute of Object.keys(geometry.attributes)) {
      if (!['position', 'normal'].includes(attribute) && !(attribute === 'uv' && target.map)) geometry.deleteAttribute(attribute);
    }
    if (target.vertexColors) {
      const count = geometry.getAttribute('position').count;
      const colors = new Float32Array(3 * count);
      const color = source.color;
      for (let i = 0; i < count; i++) colors.set([color.r, color.g, color.b], i * 3);
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
    if (!grouped.has(target)) grouped.set(target, []);
    grouped.get(target).push(geometry);
  });
  parent.clear();
  for (const [mat, pieces] of grouped) {
    const combined = pieces.length === 1 ? pieces[0] : mergeGeometries(pieces);
    if (traffic) {
      let first = 0;
      const ranges = [];
      for (const piece of pieces) {
        const end = first + piece.attributes.position.count;
        if (piece.userData.wheel) ranges.push([first, end]);
        first = end;
      }
      combined.userData.rolling = ranges;
    }
    if (pieces.length > 1) for (const piece of pieces) piece.dispose();
    const object = mesh(parent, combined, mat);
    if (mat.transparent) object.castShadow = false;
  }
  for (const geometry of traversedGeometries) geometry.dispose();
}

const trafficModels = new Map();

export function makeVehicle(kind, color) {
  const isHero = kind === 'player';
  const isTaxi = kind === 'taxi';
  const key = isTaxi || kind === 'bus' ? kind : `car:${color ?? 'default'}`;
  if (!isHero && trafficModels.has(key)) return trafficModels.get(key).clone();
  const outer = new THREE.Group();
  outer.name = kind;
  const model = new THREE.Group();
  outer.add(model);

  if (kind === 'bus') {
    const axles = busDetails(model);
    mergeStatic(model, true);
    contactShadow(outer, 10.8, 2.5, axles);
    trafficModels.set(key, outer);
    return outer.clone();
  }
  const radius = isHero ? 0.351 : 0.336;
  const axles = isHero ? [-1.46, 1.43] : [-1.49, 1.46];
  const paintMaterial = paint(isHero ? color ?? 0xd22014 : isTaxi ? 0xb62421 : color ?? 0x364f62);
  bodyShell(model, paintMaterial, isHero ? coupeShell : sedanShell, axles, radius, isHero ? 49 : 25);
  const cabinPaint = isTaxi ? paint(0xc2c4c3) : paintMaterial;
  greenhouse(model, cabinPaint, isHero ? coupeCabin : isTaxi ? taxiCabin : sedanCabin, kind);
  const wheelGroups = [];
  if (isHero) {
    const brake = coupeDetails(model, paintMaterial, axles);
    mergeStatic(model, false);
    for (const axle of axles) {
      for (const side of [-1, 1]) {
        const group = wheel(outer, side * 0.863, axle, radius, 0.242, true);
        const offset = group.position.clone();
        group.position.set(0, 0, 0);
        group.removeFromParent();
        mergeStatic(group, false);
        outer.add(group);
        group.position.copy(offset);
        wheelGroups.push(group);
      }
    }
    outer.userData.wheels = wheelGroups;
    outer.userData.brake = brake;
  } else {
    sedanDetails(model, paintMaterial, isTaxi);
    if (isTaxi) taxiDetails(model);
    for (const axle of axles) {
      for (const side of [-1, 1]) wheel(model, side * 0.839, axle, radius, 0.202);
    }
    mergeStatic(model, true);
  }
  contactShadow(outer, 4.63, 1.94, axles);
  if (!isHero) {
    trafficModels.set(key, outer);
    return outer.clone();
  }
  return outer;
}
