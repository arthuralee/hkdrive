import * as THREE from 'three';
import { height as terrainHeight } from './elevation.js';

// A survey-aligned frame keeps the custom geometry on the mapped footprints.
function frame(model, x, z, heading) {
  const c = Math.cos(heading);
  const s = Math.sin(heading);
  const point = (u, v) => [x + u * c - v * s, z + u * s + v * c];
  const vertex = ([u, y, v]) => {
    const [px, pz] = point(u, v);
    return [px, y, pz];
  };
  const face = (u, v, direction = 0) => {
    const [px, pz] = point(u, v);
    const angle = direction - heading;
    return { x: px, z: pz, nx: Math.sin(angle), nz: Math.cos(angle), angle };
  };
  return {
    point, face,
    block(u, y, v, width, height, depth, color) {
      model.block(...vertex([u, y, v]), width, height, depth, color, -heading);
    },
    poly(points, low, high, color) {
      model.mass(points.map(([u, v]) => point(u, v)), low, high, color);
    },
    quad(a, b, c, d, color) {
      model.surface([a, b, c, a, c, d].map(vertex), color);
    },
    beam(a, b, width, color) {
      model.beam(vertex(a), vertex(b), width, color);
    },
  };
}

// The four columns leave an open level between the tram station and the bowl.
function peakTower(scene, makeModel) {
  const x = -2062.14, z = 4290.61;
  const base = terrainHeight(-2097, 4294);
  const m = makeModel(scene, 'Peak Tower, Victoria Peak', base);
  const f = frame(m, x, z, .096);
  const concrete = 0xb4b6ae, white = 0xd9d9cf, glass = 0x324b50;
  const silver = 0xa4a9a7, shadow = 0x626d70;
  f.poly([[-32,-13],[32,-13],[32,13],[-32,13]], 0, 3.3, 0x9b968b);
  f.block(0, 5.1, -1.5, 47, 4.4, 22.2, glass);
  f.block(0, 7, 0, 49, .8, 25, concrete);
  for (const u of [-17.6, 17.6]) {
    for (const v of [-7.5, 7.5]) f.beam([u, 3, v], [u * .85, 17, v], 3.8, white);
  }
  for (const u of [-20, -16, -12, -8, -4, 0, 4, 8, 12, 16, 20]) {
    f.block(u, 5.25, 9.68, .14, 3.5, .14, silver);
    f.block(u, 5.25, -12.68, .14, 3.5, .14, silver);
  }
  f.block(0, 10.7, 0, 15, 9, 11, 0x627677);

  // Stations trace the cambered bottom and the two upswept roof eaves.
  const profile = [
    [-34, 26.6, 30.5, 10.2], [-31, 23.8, 29.9, 12.8], [-27, 20.6, 28.7, 14.2],
    [-22, 18.0, 27.8, 14.5], [-16, 16.2, 27.1, 14.5], [-8, 15.1, 26.7, 14.5],
    [0, 14.8, 26.6, 14.5], [8, 15.1, 26.7, 14.5], [16, 16.2, 27.1, 14.5],
    [22, 18.0, 27.8, 14.5], [27, 20.6, 28.7, 14.2], [31, 23.8, 29.9, 12.8],
    [34, 26.6, 30.5, 10.2],
  ];
  function section([u, bottom, top, depth], level, side) {
    const v = depth * (.55 + .45 * Math.min(level * 2, 1)) * side;
    return [u, bottom + (top - bottom) * level, v];
  }
  const strata = [[0, .18, shadow], [.18, .31, silver], [.31, .42, concrete],
    [.42, .60, glass], [.60, .65, silver], [.65, .84, glass], [.84, .95, white], [.95, 1, silver]];
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1], b = profile[i];
    for (const side of [-1, 1]) {
      for (const [low, high, color] of strata) {
        f.quad(section(a, low, side), section(b, low, side),
          section(b, high, side), section(a, high, side), color);
      }
      f.beam(section(b, .65, side), section(b, .84, side), .14, silver);
    }
    f.quad(section(a, 0, -1), section(b, 0, -1), section(b, 0, 1), section(a, 0, 1), shadow);
    f.quad(section(a, 1, -1), section(b, 1, -1), section(b, 1, 1), section(a, 1, 1), concrete);
  }
  for (const end of [profile[0], profile.at(-1)]) {
    f.quad(section(end, 0, -1), section(end, 0, 1), section(end, 1, 1), section(end, 1, -1), silver);
  }
  f.block(0, 26.95, 0, 42, .75, 25, 0x8d8e86);
  for (const side of [-1, 1]) {
    f.beam([-20.5, 28.05, side * 12.3], [20.5, 28.05, side * 12.3], .11, white);
    for (let u = -20; u <= 20; u += 2) f.beam([u, 27.34, side * 12.3], [u, 28.05, side * 12.3], .07, silver);
  }
  m.sign(f.face(0, 11.64), 0, 6.2, 12.6, 1.2, '#263c40', '#eee8d7', ['THE PEAK TOWER  凌霄閣']);
  m.finish();
}

function mPlus(scene, makeModel) {
  const x = -1117.36, z = 1016;
  const m = makeModel(scene, 'M+ Museum, West Kowloon', terrainHeight(x, z));
  const f = frame(m, x, z, -.0687);
  const dark = 0x253d36, tile = 0x40574b, lip = 0x5b6a60, glass = 0x485e5c;
  const podium = [[-60.5,-65.5], [60,-65.5], [60,62], [54,62], [54,66], [-60.5,66]];
  f.poly([[-48,-49],[50,-49],[50,50],[-48,50]], 0, 11, glass);
  f.poly(podium, 8.7, 23.6, dark);
  f.poly(podium, 23.6, 24.4, lip);
  for (const side of [-1, 1]) {
    for (let u = -57.4; u <= 58; u += 2.05) {
      const v = side < 0 ? -65.5 : u > 53 ? 62 : 66;
      f.block(u, 16.5, v, .32, 13.8, .25, u % 5 < 1 ? lip : tile);
    }
    for (let v = -62; v <= 61; v += 2.05) {
      f.block(side < 0 ? -60.5 : 60, 16.5, v, .25, 13.8, .32, tile);
    }
    for (let u = -44; u <= 46; u += 3.1) {
      f.block(u, 4.8, side * 49.8, .16, 7.8, .2, dark);
    }
    for (const u of [-46, -20, 22, 47]) f.block(u, 4.7, side * 54, 2.4, 8.2, 2.4, 0x575b53);
  }
  f.block(0, 24.8, 37, 114, .45, 46, 0x858577);
  f.block(-31, 25.02, 39, 35, .35, 28, 0x667247);
  f.block(31, 25.02, 39, 35, .35, 28, 0x667247);

  // The harbour facade is a continuous display. Its north side has window bands.
  const podiumTop = 24.4, towerTop = 90.2, towerWidth = 110, towerDepth = 11;
  f.block(0, (towerTop + podiumTop) / 2, 0, towerWidth, towerTop - podiumTop, towerDepth, dark);
  f.block(0, towerTop + .22, 0, towerWidth, .44, towerDepth, lip);
  for (let i = 0; i < 72; i++) {
    const u = -54.5 + i * 109 / 71;
    f.block(u, 57.3, 5.55, .29, 65.55, .24, i % 7 === 0 ? lip : tile);
    f.block(u, 57.3, -5.54, .21, 65.55, .24, tile);
  }
  for (let y = 27.5; y < 89; y += 4.25) {
    f.block(0, y, 5.68, 109.6, .1, .1, 0x57695b);
    f.block(0, y, -5.72, 107.8, 1.17, .45, glass);
    for (const u of [-55.03, 55.03]) f.block(u, y, 0, .12, .8, 9.7, tile);
  }
  m.sign(f.face(-38, 50), 0, 5.1, 7.5, 3.9, '#30463d', '#f3f1dd', ['M+']);
  m.finish();
}

function marketArch(model, face, offset, bottom, width, spring, rise, stoneWidth) {
  const path = new THREE.Shape();
  path.moveTo(-width / 2, 0);
  path.lineTo(width / 2, 0);
  path.lineTo(width / 2, spring);
  path.absellipse(0, spring, width / 2, rise, 0, Math.PI, false);
  path.lineTo(-width / 2, 0);
  const location = (u, y, projection) => [
    face.x + face.nz * u + face.nx * projection,
    y,
    face.z - face.nx * u + face.nz * projection,
  ];
  const pane = model.mesh(new THREE.ShapeGeometry(path, 12), 0x30403e, ...location(offset, bottom, .04));
  pane.rotation.y = face.angle;
  const stone = 0xc7bca5;
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * i / 10, b = Math.PI * (i + 1) / 10;
    model.beam(location(offset + Math.cos(a) * width / 2, bottom + spring + Math.sin(a) * rise, .19),
      location(offset + Math.cos(b) * width / 2, bottom + spring + Math.sin(b) * rise, .19), stoneWidth, stone);
  }
  for (const side of [-1, 1]) {
    model.panel(face, offset + side * width / 2, bottom + spring / 2, stoneWidth, spring, .2, stone, .11);
    model.panel(face, offset + side * width / 6, bottom + spring * .53, .08, spring * 1.06, .12, stone, .11);
  }
}

function westernMarket(scene, makeModel) {
  const x = -2023.04, z = 2512.93;
  const m = makeModel(scene, 'Western Market, Sheung Wan', terrainHeight(x, z));
  const f = frame(m, x, z, .262);
  const brick = 0x923e32, stone = 0xc5b69a, roof = 0x76463b;
  const perimeter = [[-13.15,-24.3],[13.15,-24.3],[13.15,24.3],[-10.9,24.3],[-11.8,22],[-13.15,18]];
  f.poly(perimeter, 0, 16, brick);
  f.poly(perimeter, 0, 1.1, 0x9d978b);
  f.poly(perimeter, 16, 16.45, stone);
  for (const side of [-1, 1]) {
    f.quad([0, 21.3, -24.45], [0, 21.3, 24.45], [side * 13.3, 16.45, 24.45], [side * 13.3, 16.45, -24.45], roof);
    for (const v of [-24.3, 24.3]) {
      const vertices = [[0, 21.3, v], [side * 13.15, 16.16, v], [0, 16.16, v]];
      f.quad(...vertices, vertices[2], brick);
    }
  }
  f.beam([0, 21.35, -24.5], [0, 21.35, 24.5], .26, roof);
  for (const side of [-1, 1]) {
    const face = f.face(side * 13.15, 0, side * Math.PI / 2);
    const span = side < 0 ? 40 : 48.5;
    for (const y of [1.15, 6.7, 11.3, 15.7]) m.panel(face, side < 0 ? -3.8 : 0, y, span, .32, .26, stone);
    for (const offset of [-14.3, -9.5, -4.75, 0, 4.75, 9.5, 14.3]) {
      marketArch(m, face, offset, 1.55, 2.75, 2.95, .65, .26);
      marketArch(m, face, offset, 7.15, 2.65, 2.17, .62, .22);
      marketArch(m, face, offset, 11.84, 2.35, 1.45, .6, .21);
    }
  }
  for (const side of [-1, 1]) {
    const face = f.face(0, side * 24.3, side === 1 ? 0 : Math.PI);
    for (const y of [1.15, 6.7, 11.3, 15.7]) m.panel(face, 0, y, 24, .33, .29, stone);
    marketArch(m, face, .3, .15, 5.7, 3.4, 2.3, .54);
    for (const offset of [-6, 6]) {
      marketArch(m, face, offset, 1.5, 2.75, 2.75, .7, .32);
      marketArch(m, face, offset, 7.2, 2.2, 2.35, .7, .25);
    }
    marketArch(m, face, 0, 8.25, 4.45, 3.2, 1.65, .34);
    f.beam([-10.1, 16.5, side * 24.41], [0, 21, side * 24.41], .24, stone);
    f.beam([0, 21, side * 24.41], [10.1, 16.5, side * 24.41], .24, stone);
    m.sign(face, 0, 7.36, 7.2, 1, '#aa9b83', '#342c24', ['WESTERN MARKET'], .35);
  }
  for (const [u, v] of [[-10.1,-21.25],[10.1,-21.25],[10.1,21.25],[-9,20.6]]) {
    f.block(u, 9.6, v, 5.8, 19.2, 5.6, brick);
    for (let y = 2.1; y < 19.4; y += 2) f.block(u, y, v, 5.96, .58, 5.76, stone);
    f.block(u, 19.7, v, 6.06, .65, 5.85, stone);
    for (const side of [-1, 1]) {
      const face = f.face(u, v + side * 2.8, side === 1 ? 0 : Math.PI);
      for (const y of [2.5, 8.3, 13.4, 16.6]) marketArch(m, face, 0, y, 1.7, 1.25, .55, .15);
      // The shaped corner gables cap the granite-banded stair towers.
      const gable = [[-2.9, 20.0], [-2.1, 20.8], [-1.5, 21.05], [-1.2, 22.3],
        [0, 23.05], [1.2, 22.3], [1.5, 21.05], [2.1, 20.8], [2.9, 20]];
      for (let i = 1; i < gable.length; i++) {
        const [a, ay] = gable[i - 1], [b, by] = gable[i];
        const edge = v + side * 2.8;
        f.quad([u + a, 19.8, edge], [u + b, 19.8, edge], [u + b, by, edge], [u + a, ay, edge], brick);
        f.beam([u + a, ay, edge], [u + b, by, edge], .22, stone);
      }
    }
    f.block(u, 20.75, v, 2.25, 2, 5.6, roof);
  }
  m.finish();
}

export function culturalSights(scene, data, omit, makeModel) {
  for (const [name, render] of [['Peak Tower', peakTower], ['M+', mPlus], ['Western Market', westernMarket]]) {
    const original = data.buildings.find(building => building.name === name);
    if (!original) continue;
    render(scene, makeModel);
    omit.add(original);
    if (name !== 'M+') continue;
    for (const building of data.buildings) {
      // The source also packs the museum podium and tower as anonymous building parts.
      if (!building.name && building.p.every(([x, z]) => x > -1183 && x < -1052 && z > 945 && z < 1086)) {
        omit.add(building);
      }
    }
  }
}
