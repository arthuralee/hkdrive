import * as THREE from 'three';
import { height } from './elevation.js';

function localFrame(model, x, z, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const point = ([u, y, v]) => [x + u * cos + v * sin, y, z - u * sin + v * cos];
  return {
    point,
    block(u, y, v, w, h, d, color, turn = 0) {
      const [px, , pz] = point([u, y, v]);
      model.block(px, y, pz, w, h, d, color, angle + turn);
    },
    beam(a, b, width, color) {
      model.beam(point(a), point(b), width, color);
    },
    mesh(geometry, color, u, y, v, rx = 0, ry = 0) {
      geometry.rotateX(rx);
      geometry.rotateY(angle + ry);
      const [px, , pz] = point([u, y, v]);
      model.mesh(geometry, color, px, y, pz);
    },
    face(u, v, turn = 0) {
      const [px, , pz] = point([u, 0, v]);
      const yaw = angle + turn;
      return { x: px, z: pz, angle: yaw, nx: Math.sin(yaw), nz: Math.cos(yaw) };
    }
  };
}

function observationWheel(scene, makeModel) {
  const x = -850.49, z = 2734.89;
  const model = makeModel(scene, 'Hong Kong Observation Wheel', height(x, z));
  const f = localFrame(model, x, z, .34);
  const white = 0xf5f2e9, steel = 0xc6c9c7, glass = 0x385660;
  const red = 0xb12938, platform = 0x8c9290;
  const hub = 32.9, radius = 25;
  const count = 42;

  f.block(0, .62, 0, 27, 1.25, 15, platform);
  f.block(0, 1.4, 0, 25.8, .35, 13.8, 0xdedbd3);
  for (const side of [-1, 1]) {
    f.block(0, .32, side * 10.7, 15, .65, 5.35, 0xa9aaa5);
    for (const leg of [-1, 1]) {
      f.beam([leg * 5.75, .7, side * 11.8], [0, hub, side * 3.35], 1.35, white);
      f.beam([leg * 5.75, 1.3, side * 11.8], [0, hub, side * 3.35], .72, steel);
      f.beam([leg * 5.75, .9, side * 11.8], [leg * 8.1, .9, side * 5.4], .72, white);
    }
    for (const elevation of [8, 15.5, 23]) {
      const t = elevation / hub;
      const spread = 5.75 * (1 - t);
      const depth = side * (11.8 - 8.45 * t);
      f.beam([-spread, elevation, depth], [spread, elevation, depth], .53, white);
    }
    f.mesh(new THREE.TorusGeometry(radius, .29, 8, 112), white, 0, hub, side * 1.19);
    f.mesh(new THREE.TorusGeometry(radius - 1.52, .20, 6, 112), steel, 0, hub, side * 1.19);
    f.mesh(new THREE.CylinderGeometry(2.65, 2.65, .62, 32), white, 0, hub, side * 3.52, Math.PI / 2);
    f.mesh(new THREE.CylinderGeometry(1.92, 1.92, .24, 32), red, 0, hub, side * 3.9, Math.PI / 2);
  }
  f.mesh(new THREE.CylinderGeometry(.81, .81, 8.5, 24), steel, 0, hub, 0, Math.PI / 2);

  const rim = (i, r, v) => {
    const t = i * 2 * Math.PI / count;
    return [r * Math.cos(t), hub + r * Math.sin(t), v];
  };
  for (let i = 0; i < count; i++) {
    for (const side of [-1, 1]) {
      const v = side * 1.19;
      f.beam(rim(i, radius, v), rim(i + .5, radius - 1.52, v), .14, white);
      f.beam(rim(i + .5, radius - 1.52, v), rim(i + 1, radius, v), .14, white);
      f.beam([0, hub, side * 2.45], rim(i + side * 1.1, radius - 1.52, v), .095, steel);
    }
    f.beam(rim(i, radius, -1.2), rim(i, radius, 1.2), .27, white);
    const [u, y] = rim(i, radius + 1.23, 0);
    const [, pivotY] = rim(i, radius, 0);
    const [pivotU] = rim(i, radius, 0);
    f.beam([pivotU, pivotY, 0], [u, y - .63, 0], .23, white);
    f.mesh(new THREE.CylinderGeometry(1.08, 1.19, 1.52, 8), glass, u, y - .81, 0, 0, Math.PI / 8);
    f.mesh(new THREE.CylinderGeometry(.89, 1.13, .27, 8), white, u, y, 0, 0, Math.PI / 8);
    f.mesh(new THREE.CylinderGeometry(1.2, .89, .40, 8), red, u, y - 1.7, 0, 0, Math.PI / 8);
    for (let corner = 0; corner < 8; corner++) {
      const angle = Math.PI * (corner + .5) / 4;
      f.beam([u + Math.sin(angle) * 1.08, y - .14, Math.cos(angle) * 1.08],
        [u + Math.sin(angle) * 1.19, y - 1.48, Math.cos(angle) * 1.19], .075, white);
    }
  }
  for (const direction of [0, Math.PI]) {
    const side = direction === 0 ? 1 : -1;
    model.sign(f.face(0, side * 4.04, direction), 0, hub, 3.1, 1.2, '#b12938', '#ffffff', ['AIA'], .09);
  }
  model.finish();
}

function spaceMuseum(scene, data, omit, makeModel) {
  const x = 207, z = 1742;
  const base = height(x, z);
  const model = makeModel(scene, 'Hong Kong Space Museum', base);
  const f = localFrame(model, x, z, -.08);
  const limestone = 0xd8cec0, trim = 0xbab0a4;
  const wings = data.buildings.filter(building => building.type === 'museum'
    && building.p.some(([px, pz]) => Math.hypot(px - x, pz - z) < 27));
  for (const wing of wings) {
    omit.add(wing);
    const west = wing.name === 'West Wing';
    model.mass(wing.p, .1, west ? 8.35 : 4.15, limestone);
    model.mass(wing.p, west ? 8.35 : 4.15, west ? 8.7 : 4.56, trim);
    if (!west) continue;
    for (let i = 0; i < wing.p.length; i++) {
      const [ax, az] = wing.p[i];
      const [bx, bz] = wing.p[(i + 1) % wing.p.length];
      const length = Math.hypot(bx - ax, bz - az);
      if (length < 12) continue;
      const nx = (bz - az) / length;
      const nz = (ax - bx) / length;
      const face = { x: (ax + bx) * .5, z: (az + bz) * .5, nx, nz, angle: Math.atan2(nx, nz) };
      const bays = Math.floor(length / 2.65);
      for (let bay = 0; bay < bays; bay++) {
        const offset = ((bay + .5) / bays - .5) * length;
        model.panel(face, offset, 4.24, length / bays - .17, 4.8, .07, 0x596365);
        model.panel(face, offset, 3.68, length / bays - .13, .09, .10, 0xa7a19a);
        model.panel(face, offset, 4.24, .075, 4.8, .10, 0xb7aba0);
      }
      model.panel(face, 0, 6.85, length, .35, 1.2, limestone);
    }
  }

  const segments = 64;
  const shell = new THREE.SphereGeometry(1, segments, 32, 0, Math.PI * 2, 0, Math.PI * .52);
  shell.scale(21.2, 20.65, 23.45);
  f.mesh(shell, 0xe8e3d9, 0, 4.6, 0);
  // Low-contrast seams follow the curved shell and remain readable at street distance.
  for (let row = 1; row <= 24; row++) {
    const theta = row * Math.PI / 50;
    const ring = new THREE.TorusGeometry(1, .00185, 4, segments);
    ring.rotateX(Math.PI / 2);
    ring.scale(21.2 * Math.sin(theta), 17.5, 23.45 * Math.sin(theta));
    f.mesh(ring, 0xd6d0c6, 0, 4.6 + 20.65 * Math.cos(theta), 0);
  }
  f.block(-19.4, 2.15, -9.35, 13.7, 4.3, 6.7, limestone, .05);
  f.block(-19.4, 4.32, -12.2, 14.25, .35, 2.3, trim, .05);
  f.block(-19.4, 2.03, -12.75, 12.9, 3.42, .15, 0x424e53, .05);
  for (let bay = 0; bay <= 7; bay++) f.block(-25.65 + bay * 1.77, 2.04, -12.84, .087, 3.44, .16, 0xb7ada6);
  model.sign(f.face(-19.4, -13.39, Math.PI), 0, 3.83, 10.6, .72, '#d0c6b9', '#464742', ['香港太空館   HONG KONG SPACE MUSEUM'], .03);
  model.finish();
}

function pointedWindow(model, f, u, bottom, depth, turn, w, h, color) {
  const face = f.face(u, depth, turn);
  // f.face attaches the local front to a side; the triangle fan forms the pointed arch.
  const outline = [[-w / 2, 0], [w / 2, 0], [w / 2, h * .61]];
  for (let step = 1; step <= 7; step++) {
    const t = step / 7;
    outline.push([(1 - t * t) * w / 2, h * (.61 + .39 * t)]);
  }
  for (let step = 6; step >= 0; step--) {
    const t = step / 7;
    outline.push([-(1 - t * t) * w / 2, h * (.61 + .39 * t)]);
  }
  const frame = ([x, y]) => [face.x + face.nz * x, bottom + y, face.z - face.nx * x];
  const center = frame([0, h * .45]);
  const polygon = outline.map(frame);
  model.surface(polygon.flatMap((point, i) => [center, point, polygon[(i + 1) % polygon.length]]), color);
  return face;
}

function mosque(scene, data, omit, makeModel) {
  const x = 177.24, z = 1248.53;
  const footprint = data.buildings.find(building => building.name === 'Kowloon Mosque and Islamic Centre');
  if (!footprint) return;
  const base = height(x + 31, z);
  const model = makeModel(scene, 'Kowloon Mosque and Islamic Centre', base);
  const f = localFrame(model, x, z, .054);
  for (const building of data.buildings) {
    if (building === footprint || building.p.every(([px, pz]) => Math.abs(px - x) < 13 && Math.abs(pz - z) < 13)) {
      omit.add(building);
    }
  }

  const marble = 0xeae6db, ivory = 0xf1ece0, sill = 0xbcb5a9;
  const shadow = 0x384a45, bronze = 0xa18b55;
  model.mass(footprint.p, .1, 11.62, marble);
  for (const [y, h] of [[.55, .68], [4.2, .24], [8.8, .30], [11.58, .42]]) {
    f.block(0, y, 0, 34.45, h, 35.15, y === .55 ? sill : ivory);
  }
  f.block(0, 13.65, 0, 20.1, 4.22, 18.6, marble);
  f.block(0, 15.78, 0, 20.7, .46, 19.25, ivory);

  const peach = new THREE.LatheGeometry([
    [0, 0], [4.25, 0], [4.7, .75], [4.95, 1.7], [4.87, 2.63],
    [4.54, 3.5], [3.97, 4.33], [3.2, 5.02], [2.35, 5.6],
    [1.4, 6.17], [.62, 6.75], [0, 7.17]
  ].map(([r, y]) => new THREE.Vector2(r, y)), 48);
  f.mesh(new THREE.CylinderGeometry(4.35, 4.35, 1.18, 24), sill, 0, 16.18, -1.3);
  f.mesh(peach, ivory, 0, 16.45, -1.3);
  f.beam([0, 23.2, -1.3], [0, 24.37, -1.3], .13, bronze);
  f.mesh(new THREE.TorusGeometry(.42, .063, 6, 20, Math.PI * 1.44), bronze, 0, 24.57, -1.3);

  for (const u of [-15.05, 15.05]) for (const v of [-15.35, 15.35]) {
    f.block(u, 12.6, v, 3.35, 4.3, 3.35, marble);
    f.mesh(new THREE.CylinderGeometry(.79, 1.14, 7.1, 12), ivory, u, 17.0, v);
    f.mesh(new THREE.CylinderGeometry(1.48, 1, .50, 12), sill, u, 20.58, v);
    f.mesh(new THREE.CylinderGeometry(1.41, 1.47, .37, 12), ivory, u, 20.95, v);
    for (let i = 0; i < 8; i++) {
      const theta = i * Math.PI / 4;
      f.beam([u + Math.cos(theta) * 1.1, 21.12, v + Math.sin(theta) * 1.1],
        [u + Math.cos(theta) * .97, 22.31, v + Math.sin(theta) * .97], .14, marble);
    }
    f.mesh(new THREE.CylinderGeometry(.66, .66, 1.3, 12), shadow, u, 21.76, v);
    f.mesh(new THREE.CylinderGeometry(.13, 1.22, 1.66, 12), ivory, u, 23.11, v);
    f.beam([u, 23.90, v], [u, 24.89, v], .106, bronze);
  }

  for (const turn of [0, Math.PI, -Math.PI / 2, Math.PI / 2]) {
    const nX = Math.round(Math.sin(turn));
    const nZ = Math.round(Math.cos(turn));
    const wall = nX ? 17.11 : 17.46;
    for (let bay = -3; bay <= 3; bay++) {
      const offset = bay * 4.02;
      const u = nX * wall + nZ * offset, v = nZ * wall - nX * offset;
      const front = nX === 1 && Math.abs(bay) <= 1;
      const low = front ? 1.65 : 5.1;
      const w = front && bay === 0 ? 2.85 : 2.2;
      const h = front && bay === 0 ? 5.84 : 3.45;
      pointedWindow(model, f, u + nX * .055, low - .15, v + nZ * .055, turn, w + .32, h + .32, sill);
      const face = pointedWindow(model, f, u + nX * .073, low, v + nZ * .073, turn, w, h, shadow);
      for (let bar = -2; bar <= 2; bar++) {
        model.panel(face, bar * w / 6, low + h * .29, .095, h * .58, .08, 0xb1aca0);
      }
      for (let row = 1; row <= 3; row++) {
        model.panel(face, 0, low + h * row * .145, w, .077, .08, 0xb1aca0);
      }
    }
  }

  for (let step = 0; step < 9; step++) {
    const h = .16 * (step + 1);
    f.block(20.89 - step * .38, h * .5, 0, .59, h, 17.4, step % 2 ? 0xdbd5c8 : 0xd0c9bb);
  }
  for (const v of [-8.65, 8.65]) {
    f.beam([21.2, .31, v], [17.22, 1.69, v], .4, ivory);
    f.beam([21.3, .97, v], [17.23, 2.59, v], .083, 0x5c605a);
  }
  model.sign(f.face(17.29, 0, Math.PI / 2), 0, 9.70, 13.9, 1.6, '#e5dfd5', '#485248',
    ['九龍清真寺暨伊斯蘭中心', 'KOWLOON MOSQUE AND ISLAMIC CENTRE'], .04);
  model.finish();
}

export function harbourSights(scene, data, omit, makeModel) {
  observationWheel(scene, makeModel);
  spaceMuseum(scene, data, omit, makeModel);
  mosque(scene, data, omit, makeModel);
}
