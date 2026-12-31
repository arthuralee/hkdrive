import {lacquer} from './street-materials.js';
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
const coasterSteel = material(0xd3c8a8, 0.59, 0.33);
const glass = lacquer(new THREE.MeshPhysicalMaterial({
  color: 0x18262e, roughness: 0.23, metalness: 0.31,
  clearcoat: 0.64, clearcoatRoughness: 0.19, side: THREE.DoubleSide,
}), true);
const glassEdge = material(0x080d12, 0.29, 0.31);
const amber = material(0xef7c16, 0.29, 0.23, { emissive: 0xab3200, emissiveIntensity: 0.24 });
const whiteLamp = material(0xdcede9, 0.18, 0.32, { emissive: 0x9dbbce, emissiveIntensity: 0.38 });
const headlight = whiteLamp.clone();
export function vehicleLights(dark, cloudy) {
  headlight.emissiveIntensity = dark ? 3.25 : cloudy ? 1.45 : .38;
}
const darkRed = material(0x510913, 0.24, 0.36, { emissive: 0x50060b, emissiveIntensity: 0.28 });
const trafficSolid = material(0xffffff, 0.44, 0.26, { vertexColors: true });
const trafficPaint = lacquer(new THREE.MeshPhysicalMaterial({
  color: 0xffffff, vertexColors: true, roughness: 0.34, metalness: 0.22,
  clearcoat: 0.52, clearcoatRoughness: 0.26, side: THREE.DoubleSide,
}));
const textureCache = new Map();

function paint(color) {
  return lacquer(new THREE.MeshPhysicalMaterial({
    color, roughness: 0.29, metalness: 0.25, clearcoat: 0.64,
    clearcoatRoughness: 0.22, side: THREE.DoubleSide,
  }));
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
        const body = Math.exp(-Math.pow(x / (width * 0.62), 6) - Math.pow(z / (length * 0.54), 8));
        let wheels = 0;
        for (const axle of axles) {
          wheels = Math.max(wheels, Math.exp(-Math.pow((Math.abs(x) - width * 0.43) / 0.19, 2)
            - Math.pow((z - axle) / 0.37, 2)));
        }
        const i = (v * count + u) * 4;
        data.set([0, 0, 1, Math.round(Math.min(.97, body * .83 + wheels * .35) * 255)], i);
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
  object.position.y = 0.023;
  parent.userData.contactShade = object;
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

function wheel(parent, x, z, radius, width, isHero = false, bus = false, steel = null) {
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
  torusX(group, steel || chrome, rimSize - 0.009, isHero ? 0.010 : 0.012, face, 0, 0, segments);
  if (!isHero) {
    cylinderX(group, steel || (bus ? darkChrome : machined), rimSize * 0.86, 0.021, face - side * 0.005, 0, 0, segments);
    const count = bus ? 6 : 5;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      cylinderX(group, black, rimSize * 0.119, 0.01, face + side * 0.009,
        Math.cos(a) * rimSize * 0.66, Math.sin(a) * rimSize * 0.66, 8);
    }
    cylinderX(group, steel || chrome, rimSize * 0.32, 0.024, face + side * 0.008, 0, 0, 16);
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
    tube(parent, headlight, transform([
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

function sedanDetails(parent, body, taxi, brake) {
  box(parent, black, 1.52, 0.162, 4.14, 0, 0.29, 0, 0.04);
  box(parent, body, 1.72, 0.30, 0.16, 0, 0.451, 2.196, 0.062);
  box(parent, body, 1.73, 0.261, 0.19, 0, 0.452, -2.215, 0.065);
  box(parent, black, 1.51, 0.088, 0.073, 0, 0.343, 2.286, 0.027);
  box(parent, black, 1.43, 0.157, 0.097, 0, 0.469, -2.282, 0.029);
  box(parent, chrome, 0.88, 0.024, 0.024, 0, 0.55, -2.341, 0.006);
  box(parent, black, 0.49, 0.112, 0.045, 0, 0.578, 2.316, 0.021);
  const tail = brake ?? material(0xeb291d, 0.32, 0.12, { emissive: 0xa80b05, emissiveIntensity: 0.35 });
  for (const side of [-1, 1]) {
    const lamp = box(parent, tail, 0.311, 0.097, 0.115, side * 0.668, 0.75, 2.256, 0.024);
    lamp.rotation.y = side * 0.32;
    box(parent, whiteLamp, 0.265, 0.026, 0.042, side * 0.66, 0.748, 2.319, 0.009).rotation.y = side * 0.30;
    box(parent, headlight, 0.325, 0.083, 0.088, side * 0.669, 0.746, -2.239, 0.027).rotation.y = -side * 0.33;
    box(parent, amber, 0.065, 0.031, 0.031, side * 0.77, 0.719, -2.284, 0.013).rotation.y = -side * 0.28;
    box(parent, body, 0.18, 0.091, 0.16, side * 0.954, 1.027, -0.727, 0.032);
    box(parent, darkChrome, 0.123, 0.057, 0.01, side * 0.954, 1.028, -0.647, 0.018);
    for (const z of [-0.256, 0.618]) box(parent, chrome, 0.02, 0.025, 0.127, side * 0.928, 0.808, z, 0.006);
  }
  plate(parent, true, 0, 0.574, 2.348, 0.396, taxi ? 'UC 7261' : 'MD 3619');
  plate(parent, false, 0, 0.476, -2.352, 0.345, taxi ? 'UC 7261' : 'MD 3619');
}

function taxiDetails(parent, doorX = 0.933) {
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
    }, [0.30, 0.17], [side * doorX, 0.652, -0.284], side * Math.PI / 2);
  }
}

function busDetails(parent, brake) {
  const gold = paint(0xac793d);
  const paleGold = paint(0xc6a168);
  const darkGold = paint(0x675039);
  const redBand = paint(0xaf2722);
  const windowTrim = material(0x252628, 0.37, 0.24);
  const tail = brake ?? material(0xe43024, 0.37, 0.12, { emissive: 0xb31510, emissiveIntensity: 0.4 });
  const length = 10.76;
  const axles = [-3.13, 2.31, 3.68];
  if (brake) {
    box(parent, gold, 2.47, 3.12, length, 0, 2.58, 0, 0.139);
    box(parent, darkGold, 2.11, 0.624, 10.53, 0, 0.667, 0, 0.089);
    coachSills(parent, darkGold, axles, 10.54, 1.224, 0.424, 1.11, 0.465, 0.516);
  } else {
    box(parent, gold, 2.47, 3.685, length, 0, 2.31, 0, 0.18);
    box(parent, darkGold, 2.455, 0.33, 10.53, 0, 0.58, 0.01, 0.123);
  }
  box(parent, paleGold, 2.4, 0.31, 10.55, 0, 4.095, 0.02, 0.122);
  box(parent, black, brake ? 2.07 : 2.25, 0.211, 10.44, 0, 0.365, 0.026, 0.081);
  box(parent, satin, 2.35, 0.221, 0.225, 0, 0.516, -5.29, 0.082);
  box(parent, satin, 2.35, 0.224, 0.215, 0, 0.523, 5.294, 0.077);
  box(parent, windowTrim, 2.31, 0.89, 0.137, 0, 3.531, -5.336, 0.058);
  box(parent, glass, 2.18, 0.761, 0.06, 0, 3.53, -5.409, 0.047);
  box(parent, windowTrim, 2.24, 1.02, 0.127, 0, 1.803, -5.34, 0.058);
  box(parent, glass, 2.12, 0.90, 0.068, 0, 1.81, -5.410, 0.048);
  box(parent, windowTrim, 2.18, 0.721, 0.11, 0, 3.538, 5.342, 0.056);
  box(parent, glass, 2.052, 0.60, 0.052, 0, 3.555, 5.405, 0.048);
  // Rear-engined double decker. The lower panel is a vented service
  // hatch, with a high intake and side light stacks framing it.
  box(parent, darkGold, 1.755, 1.36, .022, 0, 1.524, 5.382);
  box(parent, gold, 1.728, 1.329, .02, 0, 1.524, 5.396);
  box(parent, satin, 1.584, .497, .024, 0, 1.833, 5.411);
  for (let i=0;i<10;i++) box(parent, darkGold, 1.58, .023, .031, 0, 1.625+i*.047, 5.43).rotation.x=.22;
  for (const x of [-.51,0,.51]) box(parent, black, .021, .459, .018, x, 1.837, 5.446);
  if (!brake) {
    box(parent, paleGold, 1.68, .132, 2.35, 0, 4.239, 2.98);
    box(parent, satin, 1.43, .036, .617, 0, 4.309, 3.75);
    box(parent, satin, 1.53, .305, .026, 0, 1.064, 5.419);
    for (let i=0;i<6;i++) box(parent, darkGold, 1.51, .012, .022, 0, .94+i*.05, 5.44);
  }
  box(parent, satin, 0.024, 0.76, 0.023, 0, 3.53, -5.440, 0.007);
  box(parent, satin, 0.025, 0.84, 0.021, 0, 1.807, -5.436, 0.006);
  box(parent, windowTrim, 1.92, 0.55, 0.12, 0, 2.630, -5.35, 0.037);
  box(parent, windowTrim, 0.61, 0.32, 0.08, 0, 2.630, 5.38, 0.025);
  plate(parent, false, 0, 0.59, -5.43, 0.49, 'VD 6508');
  plate(parent, true, 0, 0.68, 5.425, 0.49, 'VD 6508');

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
    if (!brake) {
      for (const z of axles) {
        cylinderX(parent, black, 0.568, 0.058, side * 1.227, 0.464, z, 24);
        wheel(parent, side * 1.146, z, 0.465, 0.287, false, true);
      }
    }
    box(parent, black, 0.21, 0.213, 0.119, side * 1.287, 1.994, -4.998, 0.029);
    box(parent, chrome, 0.151, 0.146, 0.015, side * 1.302, 1.994, -4.931, 0.019);
    box(parent, headlight, 0.381, 0.124, 0.094, side * 0.849, 0.846, -5.362, 0.040);
    box(parent, amber, 0.19, 0.052, 0.086, side * 0.907, 0.749, -5.36, 0.020);
    box(parent, windowTrim, .211, .761, .042, side*.987, 1.126, 5.38);
    box(parent, tail, .154, .189, .049, side*.987, 1.037, 5.407);
    box(parent, tail, .154, .147, .049, side*.987, 1.368, 5.407);
    box(parent, whiteLamp, .154, .077, .049, side*.987, .865, 5.407);
    box(parent, amber, .091, .045, .041, side*1.028, 3.983, 5.37);
    box(parent, satin, .079, .16, .116, side*1.236, 2.114, -4.987);
    box(parent, amber, 0.138, 0.057, 0.075, side * 0.987, 1.203, 5.405, 0.019);
    label(parent, 'bus-livery', 480, 95, (c, w, h) => {
      c.fillStyle = '#efe6d1';
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.font = 'bold 40px Arial, sans-serif';
      c.fillText('九龍巴士    KMB', w / 2, h / 2);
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
    if (traffic && source !== headlight && source !== glass && source !== rubber && !source.map && !source.transparent) {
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
  bodyShell(model, paintMaterial, isHero ? coupeShell : isTaxi ? crownShell : sedanShell, axles, radius, isHero ? 49 : 25);
  const cabinPaint = isTaxi ? paint(0xc2c4c3) : paintMaterial;
  greenhouse(model, cabinPaint, isHero ? coupeCabin : isTaxi ? crownCabin : sedanCabin, kind);
  const wheelGroups = [];
  if (isHero) {
    const brake = coupeDetails(model, paintMaterial, axles);
    mergeStatic(model, false);
    for (const axle of axles) {
      for (const side of [-1, 1]) {
        wheelGroups.push(playerWheel(outer, side * 0.863, axle, radius, 0.242, true));
      }
    }
    outer.userData.wheels = wheelGroups;
    outer.userData.brake = brake;
  } else {
    if (isTaxi) crownDetails(model, paintMaterial, darkRed, false);
    else sedanDetails(model, paintMaterial, false);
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

const crownShell = [
  [-2.31, 0.79, 0.75, 0.814, 0.34],
  [-2.24, 0.85, 0.78, 0.836, 0.27],
  [-1.75, 0.879, 0.835, 0.886, 0.244],
  [-1.30, 0.879, 0.865, 0.921, 0.244],
  [-0.70, 0.872, 0.897, 0.96, 0.23],
  [0.24, 0.877, 0.914, 0.982, 0.23],
  [1.30, 0.879, 0.917, 0.989, 0.238],
  [2.13, 0.859, 0.878, 0.941, 0.255],
  [2.31, 0.811, 0.832, 0.890, 0.34],
];
const crownCabin = taxiCabin.map(([z, lowerWidth, upperWidth, lowerY, upperY]) =>
  [z, lowerWidth * 0.96, upperWidth * 0.96, lowerY, upperY]);

function crownDetails(parent, red, brake, driver = true) {
  box(parent, black, 1.49, 0.14, 4.27, 0, 0.24, 0, 0.034);
  box(parent, red, 1.67, 0.205, 0.17, 0, 0.43, -2.246, 0.047);
  box(parent, red, 1.67, 0.233, 0.16, 0, 0.436, 2.253, 0.049);
  box(parent, black, 1.606, 0.062, 0.056, 0, 0.421, -2.343, 0.013);
  box(parent, black, 1.606, 0.060, 0.056, 0, 0.421, 2.348, 0.013);
  box(parent, chrome, 0.84, 0.229, 0.044, 0, 0.668, -2.323, 0.015);
  box(parent, black, 0.795, 0.193, 0.022, 0, 0.667, -2.349, 0.007);
  for (let y = 0.592; y < 0.76; y += 0.024) box(parent, machined, 0.787, 0.007, 0.015, 0, y, -2.362);
  box(parent, chrome, 0.068, 0.044, 0.015, 0, 0.730, -2.373, 0.006);
  // Recessed registration surround, boot handle and rubber bumper insert.
  box(parent, darkRed, 1.09, .246, .028, 0, .678, 2.317);
  box(parent, satin, .495, .146, .028, 0, .613, 2.336);
  box(parent, chrome, 1.082, .027, .034, 0, .774, 2.336);
  box(parent, red, .55, .056, .044, 0, .723, 2.335);
  box(parent, chrome, .088, .04, .014, 0, .727, 2.36);
  box(parent, chrome, 1.55, .013, .026, 0, .457, 2.354);
  box(parent, glassEdge, .374, .04, .058, 0, 1.073, 1.401);
  box(parent, brake, .333, .024, .024, 0, 1.082, 1.429);
  if (driver) {
    for (const z of [1.475,1.54]) {
      const y = interpolate(crownShell,z)[2];
      tube(parent, darkRed, [[-.66,y-.039,z],[0,y+.001,z],[.66,y-.039,z]],.0035,12);
    }
  }
  for (const side of [-1, 1]) {
    box(parent, glassEdge, 0.399, 0.163, 0.105, side * 0.612, 0.685, -2.274, 0.019);
    box(parent, headlight, 0.331, 0.107, 0.042, side * 0.602, 0.699, -2.335, 0.012);
    box(parent, amber, 0.099, 0.029, 0.034, side * 0.748, 0.633, -2.334, 0.006);
    box(parent, glassEdge, .32, .235, .079, side*.681, .677, 2.285);
    box(parent, darkRed, .301, .219, .058, side*.681, .677, 2.307);
    box(parent, brake, .288, .08, .025, side*.681, .738, 2.339);
    box(parent, whiteLamp, .126, .059, .026, side*.605, .661, 2.339);
    box(parent, amber, .152, .059, .026, side*.751, .661, 2.339);
    box(parent, brake, .287, .046, .024, side*.681, .6, 2.339);
    box(parent, darkRed, .046, .192, .208, side*.828, .678, 2.207).rotation.y=-side*.18;
    if (driver) {
      for (const y of [.611,.653,.676,.726,.754]) box(parent, darkRed, .281, .004, .004, side*.68, y, 2.352);
      const seam = [1.51,1.76,2.13,2.287,2.31].map(z=>{
        const [w,,top] = interpolate(crownShell,z);
        return [side*w*.67,top-.024,z];
      });
      tube(parent, darkRed, seam,.005,10);
      tube(parent, darkRed, [[side*.54,.555,2.333],[side*.536,.773,2.343],[side*.54,.866,2.308]],.005,7);
    }
    box(parent, headlight, 0.133, 0.030, 0.021, side * 0.64, 0.409, -2.374, 0.006);
    box(parent, black, 0.136, 0.039, 0.071, side * 0.858, 1.004, -0.714, 0.009);
    box(parent, black, 0.182, 0.106, 0.143, side * 0.940, 1.034, -0.715, 0.029);
    box(parent, machined, 0.137, 0.071, 0.012, side * 0.943, 1.037, -0.644, 0.011);
    box(parent, black, 0.026, 0.045, 1.987, side * 0.870, 0.592, -0.035, 0.009);
    box(parent, chrome, 0.025, 0.022, 1.969, side * 0.871, 0.620, -0.035, 0.004);
    if (driver) for (const z of [-0.827, 0.128, 0.994]) {
      const bottom = z === 0.994 ? 0.52 : 0.272;
      tube(parent, darkRed, [[side * 0.837, bottom, z + 0.019], [side * 0.875, 0.55, z],
        [side * 0.868, 0.763, z], [side * 0.842, 0.893, z]], 0.003, 8);
    }
    for (const z of [-0.100, 0.837]) {
      box(parent, black, 0.016, 0.035, 0.135, side * 0.873, 0.797, z, 0.006);
      box(parent, chrome, 0.025, 0.014, 0.108, side * 0.882, 0.800, z, 0.004);
    }
  }
  plate(parent, false, 0, 0.473, -2.363, 0.351, 'UC 7261');
  plate(parent, true, 0, 0.590, 2.354, 0.385, 'UC 7261');
  taxiDetails(parent, 0.888);
  if (driver) lettering(parent, 'crown-badge', 'CROWN COMFORT', [0.42, 0.042], [0.375, 0.818, 2.318], 0, '#e0e0d9');
}

function lettering(parent, key, text, size, pos, yaw = 0, color = '#e6e6df') {
  return label(parent, key, 420, 68, (context, w, h) => {
    context.fillStyle = color;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = 'bold 47px Arial, sans-serif';
    context.fillText(text, w / 2, h / 2, w - 8);
  }, size, pos, yaw);
}

const evShell = [
  [-2.37, 0.766, 0.63, 0.714, 0.29],
  [-2.30, 0.856, 0.694, 0.756, 0.257],
  [-2.06, 0.923, 0.754, 0.803, 0.244],
  [-1.43, 0.940, 0.808, 0.884, 0.239],
  [-0.63, 0.915, 0.865, 0.936, 0.229],
  [0.14, 0.915, 0.897, 0.958, 0.228],
  [0.98, 0.930, 0.913, 0.996, 0.238],
  [1.61, 0.945, 0.919, 0.986, 0.243],
  [2.14, 0.916, 0.883, 0.931, 0.247],
  [2.35, 0.847, 0.821, 0.890, 0.274],
  [2.40, 0.79, 0.749, 0.849, 0.309],
];
const evCabin = [
  [-1.19, 0.750, 0.695, 0.898, 0.921],
  [-0.96, 0.756, 0.650, 0.913, 1.119],
  [-0.61, 0.758, 0.644, 0.929, 1.355],
  [-0.43, 0.755, 0.644, 0.938, 1.444],
  [-0.13, 0.754, 0.655, 0.946, 1.483],
  [0.33, 0.764, 0.647, 0.958, 1.458],
  [0.67, 0.778, 0.633, 0.968, 1.402],
  [0.96, 0.793, 0.626, 0.979, 1.312],
  [1.28, 0.799, 0.614, 0.982, 1.139],
  [1.59, 0.781, 0.674, 0.982, 0.994],
];

function evDetails(parent, body, brake) {
  box(parent, black, 1.59, 0.127, 4.16, 0, 0.241, 0, 0.041);
  box(parent, body, 1.68, 0.222, 0.162, 0, 0.472, -2.268, 0.066);
  box(parent, body, 1.70, 0.226, 0.16, 0, 0.487, 2.292, 0.063);
  box(parent, glassEdge, 1.626, 0.107, 0.147, 0, 0.343, -2.288, 0.043);
  box(parent, black, 1.626, 0.121, 0.147, 0, 0.335, 2.307, 0.043);
  box(parent, satin, 1.35, 0.032, 0.115, 0, 0.284, -2.30, 0.014);
  box(parent, darkRed, 1.571, 0.057, 0.060, 0, 0.793, 2.379, 0.020);
  box(parent, brake, 1.54, 0.018, 0.021, 0, 0.797, 2.414, 0.007);
  for (const side of [-1, 1]) {
    const outline = points => points.map(([x, y, z]) => [x * side, y, z]);
    tube(parent, glassEdge, outline([[0.422, 0.664, -2.362], [0.674, 0.693, -2.350],
      [0.815, 0.725, -2.289], [0.908, 0.772, -2.116]]), 0.04, 18);
    tube(parent, headlight, outline([[0.423, 0.675, -2.396], [0.672, 0.704, -2.385],
      [0.814, 0.737, -2.327], [0.917, 0.781, -2.117]]), 0.011, 20);
    box(parent, headlight, 0.101, 0.035, 0.017, side * 0.733, 0.679, -2.364, 0.008);
    box(parent, darkChrome, 0.218, 0.152, 0.090, side * 0.695, 0.455, -2.32, 0.026);
    tube(parent, headlight, outline([[0.59, 0.418, -2.372], [0.763, 0.418, -2.369],
      [0.776, 0.494, -2.362]]), 0.008, 9);
    tube(parent, brake, outline([[0.73, 0.797, 2.416], [0.843, 0.807, 2.375], [0.916, 0.829, 2.263]]), 0.014, 14);
    box(parent, darkRed, 0.156, 0.022, 0.018, side * 0.751, 0.419, 2.378, 0.005);
    box(parent, satin, 0.083, 0.064, 2.01, side * 0.879, 0.269, -0.002, 0.018);
    for (const z of [-0.827, 0.097, 1.018]) {
      tube(parent, darkChrome, outline([[0.885, z === 1.018 ? 0.475 : 0.295, z + 0.042],
        [0.919, 0.60, z + 0.009], [0.906, 0.797, z], [0.882, 0.877, z]]), 0.003, 8);
    }
    for (const z of [-0.10, 0.79]) {
      box(parent, darkChrome, 0.018, 0.032, 0.155, side * 0.913, 0.819, z, 0.008);
      box(parent, body, 0.020, 0.020, 0.127, side * 0.918, 0.821, z, 0.006);
    }
    box(parent, black, 0.138, 0.029, 0.046, side * 0.854, 1.009, -0.723, 0.009);
    box(parent, body, 0.193, 0.108, 0.183, side * 0.961, 1.049, -0.745, 0.034).rotation.y = side * 0.10;
    box(parent, machined, 0.148, 0.064, 0.012, side * 0.963, 1.049, -0.656, 0.012);
    box(parent, whiteLamp, 0.105, 0.010, 0.012, side * 0.98, 1.044, -0.832, 0.004);
  }
  lettering(parent, 'ev-badge-front', 'T I D E', [0.2, 0.045], [0, 0.696, -2.385], Math.PI);
  lettering(parent, 'ev-badge-back', 'T I D E', [0.39, 0.065], [0, 0.711, 2.409]);
  plate(parent, false, 0, 0.497, -2.372, 0.36, 'ZP 6208');
  plate(parent, true, 0, 0.519, 2.402, 0.42, 'ZP 6208');
}

function coachSills(parent, body, axles, length, halfWidth, lowY, topY, radius, arch, flare = black) {
  const rows = [-length / 2, length / 2];
  for (const axle of axles) {
    rows.push(axle - arch - 0.003, axle + arch + 0.003);
    for (let step = 0; step <= 20; step++) rows.push(axle + arch * Math.cos(step * Math.PI / 20));
  }
  rows.sort((a, b) => a - b);
  for (const side of [-1, 1]) {
    surface(parent, body, 1, rows.length - 1, (u, v) => {
      const z = rows[Math.round(v * (rows.length - 1))];
      const gap = Math.min(...axles.map(axle => Math.abs(axle - z)));
      const y = gap <= arch + 0.001 ? radius + Math.sqrt(Math.max(0, arch ** 2 - gap ** 2)) : lowY;
      return [side * halfWidth, THREE.MathUtils.lerp(y, topY, u), z];
    }, side > 0);
    for (const axle of axles) {
      const trim = Array.from({length: 21}, (_, step) => {
        const angle = step * Math.PI / 20;
        return [side * halfWidth, radius + Math.sin(angle) * arch, axle + Math.cos(angle) * arch];
      });
      tube(parent, flare, trim, 0.019, 24);
    }
  }
}

function coasterShell(parent, material, rows) {
  // Each horizontal section has four straight faces and four rounded corners.
  surface(parent, material, 48, rows.length - 1, (u, v) => {
    const [y, width, front, rear, corner] = rows[Math.round(v * (rows.length - 1))];
    const step = u * 8;
    const t = step % 1;
    const lerp = THREE.MathUtils.lerp;
    switch (Math.floor(step) % 8) {
      case 0: return [lerp(-width + corner, width - corner, t), y, front];
      case 1: return [width - corner + corner * Math.sin(t * Math.PI / 2), y,
        front + corner * (1 - Math.cos(t * Math.PI / 2))];
      case 2: return [width, y, lerp(front + corner, rear - corner, t)];
      case 3: return [width - corner * (1 - Math.cos(t * Math.PI / 2)), y,
        rear - corner + corner * Math.sin(t * Math.PI / 2)];
      case 4: return [lerp(width - corner, -width + corner, t), y, rear];
      case 5: return [-width + corner - corner * Math.sin(t * Math.PI / 2), y,
        rear - corner * (1 - Math.cos(t * Math.PI / 2))];
      case 6: return [-width, y, lerp(rear - corner, front + corner, t)];
      default: return [-width + corner * (1 - Math.cos(t * Math.PI / 2)), y,
        front + corner - corner * Math.sin(t * Math.PI / 2)];
    }
  });
}

function minibusDetails(parent, brake, axles, radius) {
  const ivory = paint(0xf0e2bb);
  const green = paint(0x11966b);
  const edge = material(0x171d20, 0.42, 0.12, {side: THREE.DoubleSide});
  const sash = material(0x999d91, 0.52, 0.38);
  const seam = material(0x666251, 0.75);
  const panels = [
    [0.83, 1.025, -3.47, 3.47, .20],
    [0.98, 1.043, -3.48, 3.49, .22],
    [1.27, 1.042, -3.45, 3.50, .20],
    [1.40, 1.034, -3.42, 3.50, .19],
    [1.80, 1.027, -3.31, 3.49, .18],
    [2.15, 1.015, -3.22, 3.47, .17],
    [2.29, 1.004, -3.18, 3.45, .16],
  ];
  coasterShell(parent, ivory, panels);
  coasterShell(parent, green, [panels.at(-1),
    [2.38, .991, -3.15, 3.44, .15],
    [2.48, .946, -3.09, 3.40, .16],
    [2.55, .855, -2.99, 3.32, .16],
    [2.586, .70, -2.90, 3.23, .17],
    [2.598, .20, -2.84, 3.15, .13],
  ]);
  box(parent, green, .44, .018, 5.96, 0, 2.59, .16, .008);
  box(parent, ivory, 1.79, .391, 6.80, 0, .633, 0, .122);
  box(parent, black, 1.67, .145, 6.22, 0, .343, 0, .035);
  coachSills(parent, ivory, axles, 6.55, 1.025, .445, .83, radius, radius + .054, ivory);
  box(parent, green, 1.30, .095, .88, 0, 2.585, 1.78, .04);
  box(parent, edge, .98, .03, .52, 0, 2.635, 1.78, .014);

  // Glass follows the rake of the cream shell, including the rounded lower corners.
  function endGlass(mat, rear, bottom, top, halfWidth, corner, offset) {
    surface(parent, mat, 16, 18, (u, v) => {
      const y = THREE.MathUtils.lerp(bottom, top, v);
      const round = Math.min(corner, y - bottom, top - y);
      const width = halfWidth - corner + Math.sqrt(Math.max(0, corner ** 2 - (corner - round) ** 2));
      const [, front, back, shoulder] = interpolate(panels, y);
      const x = (2 * u - 1) * width;
      const side = rear ? 1 : -1;
      const arc = Math.max(0, Math.abs(x) - (.1 + halfWidth - shoulder));
      const bevel = shoulder - Math.sqrt(Math.max(0, shoulder ** 2 - arc ** 2));
      return [x, y, (rear ? back : front) + side * (offset - bevel)];
    }, rear);
  }
  endGlass(edge, false, 1.37, 2.272, .940, .085, .031);
  endGlass(glass, false, 1.406, 2.229, .903, .061, .036);
  endGlass(edge, true, 1.48, 2.255, .945, .053, .030);
  endGlass(glass, true, 1.511, 2.228, .913, .038, .036);

  const signPod = box(parent, green, 1.53, .348, .47, 0, 2.455, -3.125, .105);
  signPod.rotation.x = .09;
  const signFrame = box(parent, black, 1.29, .242, .065, 0, 2.468, -3.366, .052);
  signFrame.rotation.x = .09;
  routeSign(parent, 'green-minibus-front', '6', '尖沙咀', 'TSIM SHA TSUI',
    [1.19, .175], [0, 2.468, -3.405], true).rotation.x = .09;

  box(parent, ivory, 2.00, .408, .397, 0, .633, -3.286, .096);
  box(parent, ivory, 1.99, .408, .370, 0, .633, 3.294, .091);
  box(parent, edge, 1.269, .132, .06, 0, .735, -3.48, .023);
  for (const y of [.705, .738, .773]) box(parent, satin, 1.21, .011, .012, 0, y, -3.514);
  for (const x of [-.40, 0, .40]) box(parent, satin, .009, .107, .013, x, .737, -3.515);
  box(parent, edge, 1.03, .063, .023, 0, .968, -3.488, .021);
  const oval = mesh(parent, new THREE.TorusGeometry(.066, .009, 8, 28), chrome, 0, .984, -3.508);
  oval.scale.y = .79;
  const emblem = mesh(parent, new THREE.TorusGeometry(.031, .006, 7, 24), chrome, 0, .984, -3.512);
  emblem.scale.set(.60, 1.59, 1);
  for (const x of [-.55, .48]) {
    tube(parent, black, [[x - .30, 1.408, -3.465], [x, 1.493, -3.442],
      [x + .34, 1.516, -3.432]], .014, 8);
  }

  for (const side of [-1, 1]) {
    const x = side * 1.052;
    function sideGlass(shape, offset = 0, mat = edge) {
      const vertices = shape.map(([z, y]) => [x + side * offset, y, z]);
      const triangles = [];
      for (let i = 1; i < vertices.length - 1; i++) triangles.push(0, i, i + 1);
      mesh(parent, pointsGeometry(vertices, triangles), mat);
    }
    const windowStart = side < 0 ? -.90 : -2.13;
    const windowEnd = 3.26;
    const divisions = side < 0 ? 4 : 5;
    const paneLength = (windowEnd - windowStart) / divisions;
    box(parent, sash, .032, .903, windowEnd - windowStart, side * 1.048, 1.815, (windowStart + windowEnd) / 2, .014);
    for (let i = 0; i < divisions; i++) {
      const z = windowStart + (i + .5) * paneLength;
      box(parent, glass, .023, .848, paneLength - .057, side * 1.066, 1.818, z, .011);
      if (i + 1 < divisions) {
        box(parent, edge, .019, .018, paneLength - .067, side * 1.079, 1.733, z);
        box(parent, sash, .014, .382, .023, side * 1.08, 1.936, z + .12);
      }
    }
    if (side < 0) {
      sideGlass([[-3.26, 1.078], [-3.122, 2.252], [-1.72, 2.252], [-1.72, 1.606], [-2.14, 1.606], [-2.82, 1.17]]);
      sideGlass([[-3.21, 1.150], [-3.078, 2.214], [-1.776, 2.214], [-1.776, 1.646], [-2.16, 1.646], [-2.84, 1.213]], .007, glass);
      box(parent, edge, .02, .656, .049, -1.064, 1.933, -2.153, .005);
      box(parent, edge, .023, .025, 1.12, -1.065, 1.627, -2.51, .008);
      const doorZ = -1.295;
      box(parent, edge, .039, 1.798, .768, -1.032, 1.351, doorZ, .032);
      for (const leaf of [-1, 1]) {
        const z = doorZ + leaf * .183;
        box(parent, ivory, .027, 1.741, .347, -1.056, 1.352, z, .02);
        box(parent, edge, .016, .894, .277, -1.073, 1.681, z, .056);
        box(parent, glass, .012, .85, .235, -1.084, 1.681, z, .061);
        box(parent, darkChrome, .017, .077, .043, -1.076, 1.197, z - leaf * .124, .007);
      }
      lettering(parent, 'coaster-auto-door', '自 動 門', [.18, .059], [-1.092, 1.54, doorZ - .183], -Math.PI / 2);
      box(parent, darkChrome, .115, .044, .79, -1.026, .435, doorZ, .016);
    } else {
      box(parent, edge, .018, .676, .901, 1.053, 1.761, -2.678, .056);
      box(parent, glass, .019, .601, .834, 1.066, 1.762, -2.675, .053);
      tube(parent, seam, [[1.048, 2.273, -2.115], [1.055, 1.23, -2.115],
        [1.05, 1.01, -2.445], [1.049, 1.15, -3.12]], .005, 14);
      box(parent, edge, .018, .052, .151, 1.063, 1.266, -2.254, .012);
    }
    const roofLabel = lettering(parent, 'coaster-roof-legend', 'PUBLIC LIGHT BUS 19 SEATS  公共小型巴士十九座位',
      [4.59, .141], [side * 1.012, 2.363, .25], side * Math.PI / 2, '#ffffff');
    roofLabel.rotateX(-.19);
    const armX = side * 1.18;
    tube(parent, black, [[side * .998, 1.422, -3.292], [side * 1.085, 1.388, -3.354],
      [armX, 1.433, -3.386], [armX, 1.662, -3.386]], .031, 12);
    box(parent, black, .179, .277, .125, armX, 1.707, -3.373, .042);
    box(parent, machined, .139, .225, .017, armX, 1.710, -3.303, .023);
    if (side < 0) {
      mesh(parent, new THREE.SphereGeometry(.066, 16, 8), black, -1.053, 1.462, -3.447);
    }
    box(parent, edge, .412, .218, .067, side * .810, .740, -3.446, .037).rotation.y = side * -.19;
    box(parent, headlight, .378, .172, .025, side * .811, .754, -3.485, .026).rotation.y = side * -.19;
    for (const pos of [.70, .84, .94]) box(parent, chrome, .013, .143, .013, side * pos, .756, -3.48, .005);
    box(parent, whiteLamp, .299, .035, .018, side * .813, .680, -3.488, .008).rotation.y = side * -.19;
    box(parent, darkRed, .407, .184, .052, side * .814, .733, 3.477, .027).rotation.y = side * .16;
    box(parent, brake, .344, .063, .024, side * .803, .691, 3.504, .016).rotation.y = side * .16;
    box(parent, whiteLamp, .254, .056, .020, side * .774, .770, 3.51, .008).rotation.y = side * .16;
    box(parent, darkRed, .027, .030, .075, side * 1.028, .53, 2.744, .008);
    box(parent, edge, .016, .164, .461, side * 1.033, .578, -.45, .009);
    for (let row = 0; row < 5; row++) {
      box(parent, sash, .014, .010, .435, side * 1.044, .520 + row * .028, -.45);
    }
    for (const z of [-.60, -.45, -.30]) box(parent, sash, .016, .147, .014, side * 1.045, .577, z);
    for (const axle of axles) box(parent, rubber, .232, .300, .029, side * .923, .282, axle + .437, .008);
  }
  const hatchCorners = [[-.58, .606], [-.60, 2.235], [.62, 2.235], [.64, .606], [-.58, .606]];
  for (let i = 1; i < hatchCorners.length; i++) {
    const [from, to] = hatchCorners.slice(i - 1, i + 1);
    const segment = Array.from({length: 13}, (_, step) => {
      const x = THREE.MathUtils.lerp(from[0], to[0], step / 12);
      const y = THREE.MathUtils.lerp(from[1], to[1], step / 12);
      const [, , rear] = interpolate(panels, y);
      return [x, y, rear + (y > 1.48 ? .041 : .008)];
    });
    tube(parent, seam, segment, .006, 16);
  }
  for (const y of [.833, 1.535]) box(parent, sash, .039, .082, .025, -.60, y, 3.522, .006);
  box(parent, black, .426, .053, .052, .025, .944, 3.514, .017);
  box(parent, darkRed, .292, .048, .018, 0, 2.288, 3.47, .011);
  box(parent, brake, .251, .025, .014, 0, 2.288, 3.479, .007);
  lettering(parent, 'coaster-exit', '緊急出口  EMERGENCY EXIT', [.90, .093], [.02, 1.433, 3.513], 0, '#372c23');
  lettering(parent, 'coaster-badge', 'COASTER', [.29, .065], [.83, 1.001, 3.51], 0, '#77786e');
  plate(parent, false, 0, .538, -3.509, .405, 'WB 7819');
  plate(parent, true, .025, .819, 3.517, .407, 'WB 7819');

  for (const x of [-.721, .721]) {
    label(parent, 'coaster-front-decal', 100, 122, (c, w, h) => {
      c.fillStyle = '#e8ede3';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#308481';
      c.font = 'bold 16px sans-serif';
      c.fillText('小巴服務', 15, 20);
      c.fillText('KEEP SAFE', 9, 113);
      c.lineWidth = 4;
      c.strokeStyle = '#d6a920';
      for (const [cx, cy, r] of [[36, 53, 19], [66, 69, 22], [31, 84, 12]]) {
        c.beginPath();
        c.arc(cx, cy, r, 0, Math.PI * 2);
        c.stroke();
      }
    }, [.19, .225], [x, 1.171, -3.470], Math.PI);
  }
  label(parent, 'coaster-rear-license-decal', 100, 100, (c) => {
    c.fillStyle = '#64bc86';
    c.beginPath();
    c.arc(50, 50, 47, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#183f2b';
    c.textAlign = 'center';
    c.font = 'bold 22px sans-serif';
    c.fillText('PSL', 50, 44);
    c.fillText('7819', 50, 67);
  }, [.181, .181], [-.791, 1.346, 3.511]);
}

function routeSign(parent, key, number, chinese, english, size, pos, front = false) {
  return label(parent, key, 490, 104, (context, w, h) => {
    context.fillStyle = '#171b15';
    context.fillRect(0, 0, w, h);
    context.fillStyle = '#ffd06d';
    context.textBaseline = 'middle';
    context.font = 'bold 74px monospace';
    context.fillText(number, 17, h * 0.53);
    context.font = 'bold 43px sans-serif';
    context.fillText(chinese, 139, h * 0.30, w - 147);
    context.font = 'bold 31px Arial, sans-serif';
    context.fillText(english, 139, h * 0.77, w - 147);
  }, size, pos, front ? Math.PI : 0);
}

function doubleDeckerDetails(parent) {
  const roofCream = paint(0xd1ae74);
  const roofVent = material(0x7b776d, 0.67, 0.08);
  box(parent, roofCream, 1.68, 0.123, 2.35, 0, 4.242, 2.98, 0.057);
  box(parent, roofVent, 1.52, 0.036, 0.522, 0, 4.314, 3.756, 0.015);
  for (let z = 3.535; z <= 3.994; z += 0.052) box(parent, satin, 1.482, 0.014, 0.018, 0, 4.336, z, 0.004);
  for (const side of [-1, 1]) {
    for (const y of [1.832, 3.533]) {
      const from = [side * 0.64, y - 0.364, -5.459];
      tube(parent, black, [from, [side * 0.426, y - 0.271, -5.461],
        [side * 0.212, y - 0.242, -5.461]], 0.013, 8);
    }
    const support = box(parent, black, 0.223, 0.066, 0.082, side * 1.271, 2.152, -5.013, 0.021);
    support.rotation.z = side * 0.12;
    box(parent, black, 0.157, 0.228, 0.097, side * 1.379, 2.08, -5.055, 0.03);
    box(parent, machined, 0.117, 0.167, 0.015, side * 1.385, 2.08, -5.004, 0.02);
    box(parent, amber, 0.02, 0.046, 0.145, side * 1.241, 0.87, 3.993, 0.008);
    box(parent, amber, 0.02, 0.046, 0.145, side * 1.241, 0.87, -2.069, 0.008);
    lettering(parent, 'double-decker-fleet', 'K D  8 2 6', [0.41, 0.079], [side * 1.26, 1.105, -3.69], side * Math.PI / 2);
  }
  box(parent, satin, 1.52, 0.282, 0.023, 0, 1.021, 5.396, 0.015);
  for (let y = 0.913; y <= 1.152; y += 0.026) box(parent, black, 1.46, 0.009, 0.018, 0, y, 5.414, 0.002);
  lettering(parent, 'double-decker-back', 'KOWLOON BUS', [0.971, 0.116], [0, 1.344, 5.419]);
}

function playerWheel(parent, x, z, radius, width, alloy, commercial = false, steel = null) {
  const model = wheel(parent, x, z, radius, width, alloy, commercial, steel);
  const offset = model.position.clone();
  model.removeFromParent();
  model.position.set(0, 0, 0);
  mergeStatic(model, false);
  parent.add(model);
  model.position.copy(offset);
  model.userData.radius = radius;
  model.userData.steer = z < 0;
  return model;
}

const playerDimensions = {
  taxi: {length: 4.77, width: 1.76, height: 1.72, axles: [-1.43, 1.35], radius: 0.322, track: 1.54, tireWidth: 0.196},
  ev: {length: 4.84, width: 1.89, height: 1.49, axles: [-1.46, 1.46], radius: 0.353, track: 1.65, tireWidth: 0.230},
  minibus: {length: 7.02, width: 2.09, height: 2.64, axles: [-2.12, 1.82], radius: 0.385, track: 1.85, tireWidth: 0.235},
  bus: {length: 10.91, width: 2.54, height: 4.35, axles: [-3.13, 2.31, 3.68], radius: 0.465, track: 2.292, tireWidth: 0.287},
  sport: {length: 4.73, width: 1.98, height: 1.51, axles: [-1.46, 1.43], radius: 0.351, track: 1.726, tireWidth: 0.242},
};

export function makePlayerVehicle(key = 'taxi') {
  if (!Object.hasOwn(playerDimensions, key)) key = 'taxi';
  const {length, width, height, axles, radius, track, tireWidth} = playerDimensions[key];
  const dimensions = {length, width, height, key, steerWheels: 2};
  if (key === 'sport') {
    const sport = makeVehicle('player', 0xe02c19);
    sport.name = key;
    Object.assign(sport.userData, dimensions);
    return sport;
  }
  const outer = new THREE.Group();
  outer.name = key;
  const model = new THREE.Group();
  outer.add(model);
  const brake = material(0xe62d24, 0.30, 0.18, {emissive: 0xdf1812, emissiveIntensity: 0.66});
  switch (key) {
    case 'taxi': {
      const red = paint(0xb82027);
      bodyShell(model, red, crownShell, axles, radius, 48);
      greenhouse(model, paint(0xc9cbd0), crownCabin, 'taxi');
      crownDetails(model, red, brake);
      break;
    }
    case 'ev': {
      const teal = paint(0x197f86);
      bodyShell(model, teal, evShell, axles, radius, 48);
      greenhouse(model, glassEdge, evCabin, 'player');
      evDetails(model, teal, brake);
      break;
    }
    case 'minibus':
      minibusDetails(model, brake, axles, radius);
      break;
    case 'bus':
      busDetails(model, brake);
      doubleDeckerDetails(model);
      break;
  }
  mergeStatic(model, false);
  const wheels = [];
  for (const axle of axles) {
    for (const side of [-1, 1]) {
      wheels.push(playerWheel(outer, side * track / 2, axle, radius, tireWidth, key === 'ev', length > 6,
        key === 'minibus' ? coasterSteel : null));
    }
  }
  Object.assign(outer.userData, dimensions, {wheels, brake});
  contactShadow(outer, length, width, axles);
  return outer;
}
