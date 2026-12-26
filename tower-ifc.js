// Two IFC's stepped curtain wall and open crown follow the Pelli Clarke & Partners elevation
// and project photos. The map footprint supplies the center, principal axis, and overall height.
const PEARL = 0xc2cad0;
const ALUMINUM = 0x9facb6;
const REVEAL = 0x71828e;
const PLANT = 0x324653;

export function buildIFC(m, building) {
  const footprint = building.p;
  const cx = footprint.reduce((sum, point) => sum + point[0], 0) / footprint.length;
  const cz = footprint.reduce((sum, point) => sum + point[1], 0) / footprint.length;
  const axisX = footprint[9][0] - footprint[21][0];
  const axisZ = footprint[9][1] - footprint[21][1];
  const axisLength = Math.hypot(axisX, axisZ);
  const ux = axisX / axisLength;
  const uz = axisZ / axisLength;
  const scaleY = building.h / 415.8;
  const point = (u, y, v, face = 0) => {
    for (let turn = 0; turn < face; turn++) [u, v] = [v, -u];
    return [cx + u * ux - v * uz, y * scaleY, cz + u * uz + v * ux];
  };
  const flat = ring => ring.map(([x, , z]) => [x, z]);
  const interpolate = (a, b, t) => a.map((value, i) => value + (b[i] - value) * t);
  const ring = (y, radius, faceHalf, corner) => {
    const edge = [
      [-faceHalf, radius - .75],
      [-faceHalf * .35, radius],
      [faceHalf * .35, radius],
      [faceHalf, radius - .75],
      [faceHalf + .18, radius - 2.25],
      [corner, radius - 3.35],
      [radius - 3.35, corner],
      [radius - 2.25, faceHalf + .18],
    ];
    return Array.from({length: 4}, (_, face) =>
      edge.map(([u, v]) => point(u, y, v, face))).flat();
  };

  // The narrow folded panels separate the main faces from the progressively cut-back corners.
  const wall = (bottom, top, style, plantFloor = false) => {
    for (let i = 0; i < bottom.length; i++) {
      const j = (i + 1) % bottom.length;
      const panel = i % 8;
      const soffit = panel === 3 || panel === 7;
      if (soffit || plantFloor) {
        m.quad(bottom[i], bottom[j], top[j], top[i], plantFloor ? PLANT : REVEAL);
      } else {
        m.glass(bottom[i], bottom[j], top[j], top[i], panel === 5 && style !== 'lobby' ? 'dark' : style,
          style === 'lobby' ? 2.72 : 1.45, style === 'lobby' ? 4.6 : 4.35);
      }
      if (panel === 0 || panel === 3 || panel === 5 || panel === 6) {
        m.beam(bottom[i], top[i], panel === 3 || panel === 0 ? .20 : .115, ALUMINUM);
      }
    }
  };

  const base = ring(.65, 28.25, 14.05, 22.65);
  const lobbyTop = ring(12.8, 28.25, 14.05, 22.65);
  const foundation = footprint.map(([x, z]) => [cx + (x - cx) * .956, cz + (z - cz) * .956]);
  m.solid(foundation, -3, .65 * scaleY, 0x9c9e9c);
  wall(base, lobbyTop, 'lobby');

  // Full-height pearl frames and a pair of horizontal entrance rails at street level.
  for (let face = 0; face < 4; face++) {
    for (const u of [-11.6, -8.7, -5.8, -2.9, 0, 2.9, 5.8, 8.7, 11.6]) {
      const v = 28.38 - Math.max(0, Math.abs(u) - 4.9) * .082;
      m.beam(point(u, .65, v, face), point(u, 12.8, v, face), .16, PEARL);
    }
    for (const y of [4.35, 9.15, 12.75]) {
      m.beam(point(-13.85, y, 27.61, face), point(-4.9, y, 28.34, face), .18, ALUMINUM);
      m.beam(point(-4.9, y, 28.34, face), point(4.9, y, 28.34, face), .18, ALUMINUM);
      m.beam(point(4.9, y, 28.34, face), point(13.85, y, 27.61, face), .18, ALUMINUM);
    }
  }

  // Each height range ends at a refuge/mechanical level or a setback visible in the elevation.
  const tiers = [
    [12.8, 28.25, 14.05, 22.65],
    [137.2, 28.05, 14.05, 22.50],
    [145.4, 27.52, 13.95, 21.70, true],
    [234.1, 27.00, 13.77, 21.05],
    [242.1, 26.20, 13.60, 19.85, true],
    [297.2, 25.43, 13.45, 19.25],
    [305.4, 24.78, 13.25, 18.00, true],
    [329.4, 24.26, 13.05, 17.15],
    [330.3, 23.65, 12.95, 16.55],
    [352.5, 22.94, 12.60, 15.65],
    [353.35, 22.22, 12.50, 15.10],
    [371.3, 21.30, 12.10, 14.55],
    [378.9, 20.15, 11.80, 13.85, true],
    [383.15, 19.55, 11.55, 13.60],
  ];
  let bottom = lobbyTop;
  for (const [y, radius, half, corner, plantFloor] of tiers.slice(1)) {
    const top = ring(y, radius, half, corner);
    const setback = top[0][1] - bottom[0][1] < 1;
    if (setback) {
      for (let i = 0; i < top.length; i++) {
        const j = (i + 1) % top.length;
        m.quad(bottom[i], bottom[j], top[j], top[i], ALUMINUM);
      }
    } else {
      wall(bottom, top, 'ifc', plantFloor);
    }
    if (plantFloor) {
      for (const t of [.19, .30, .41, .56, .67, .78, .92]) {
        for (let i = 0; i < top.length; i++) {
          const j = (i + 1) % top.length;
          m.beam(interpolate(bottom[i], top[i], t), interpolate(bottom[j], top[j], t),
            t === .92 ? .17 : .10, t === .92 ? PEARL : REVEAL);
        }
      }
    }
    bottom = top;
  }
  m.slab(flat(bottom), 382.94 * scaleY, 383.24 * scaleY, 0x65727c);

  // Open roof plant behind four banks of curved, tapered aluminum blades.
  const plantRing = ring(0, 9.1, 5.9, 6.45);
  m.slab(flat(plantRing), 383.24 * scaleY, 397.0 * scaleY, 0x5b6873);
  m.slab(flat(ring(0, 7.8, 5.1, 5.75)), 397.1 * scaleY, 403.0 * scaleY, 0x81909a);
  for (let face = 0; face < 4; face++) {
    for (const y of [387, 394, 400]) {
      m.beam(point(-11.15, y, 13.75, face), point(11.15, y, 13.75, face), .31, REVEAL);
    }
    for (let blade = -5; blade <= 5; blade++) {
      const outside = Math.abs(blade) / 5;
      const tip = 415.8 - 4.2 * outside ** 7;
      const root = 379.0;
      const fin = t => {
        const u = blade * 2.28 * (1 - .26 * t);
        const v = 20.34 - .75 * outside - 2.5 * t - 6.3 * t ** 2.2;
        const y = root + (tip - root) * t;
        const halfWidth = .58 * (1 - .87 * t ** 2.1);
        const depth = 2.08 * (1 - .97 * t ** 2);
        return [
          point(u - halfWidth, y, v, face),
          point(u + halfWidth, y, v, face),
          point(u + halfWidth * .6, y, v - depth, face),
          point(u - halfWidth * .6, y, v - depth, face),
        ];
      };
      let previous = fin(0);
      for (let segment = 1; segment <= 8; segment++) {
        const next = fin(segment / 8);
        m.quad(previous[0], previous[1], next[1], next[0], 0xd6dcdf);
        m.quad(previous[1], previous[2], next[2], next[1], PEARL);
        m.quad(previous[2], previous[3], next[3], next[2], REVEAL);
        m.quad(previous[3], previous[0], next[0], next[3], ALUMINUM);
        m.light(interpolate(previous[0], previous[1], .5), interpolate(next[0], next[1], .5),
          .50, 0xd4dade, 0xffefcd);
        previous = next;
      }
      m.quad(...previous, PEARL);
    }
    for (const side of [-1, 1]) {
      // The outer shoulders are visibly heavier than the narrow blades.
      const low = point(side * 13.5, 373.6, 18.65, face);
      const upper = point(side * 9.75, 409.3, 13.27, face);
      m.beam(low, upper, 1.07, PEARL, .56);
      m.light(point(side * 13.5, 373.6, 19.2, face), point(side * 9.75, 409.3, 13.82, face),
        .62, PEARL, 0xfce9c6);
    }
  }

  // The Finance Street entry projects into the forecourt as a double-height steel/glass canopy.
  const awning = (u, y, v) => point(u, y, v, 1);
  const rear = 27.62;
  const front = 35.1;
  const left = -13.1;
  const right = 13.1;
  for (const [atWall, outer] of [[5.4, 5.1], [18.1, 17.0]]) {
    m.glass(awning(left, outer, front), awning(right, outer, front),
      awning(right, atWall, rear), awning(left, atWall, rear), 'lobby', 2.62, 2.49);
    for (let bay = 0; bay <= 10; bay++) {
      const u = left + (right - left) * bay / 10;
      m.beam(awning(u, atWall, rear), awning(u, outer, front), .13, PEARL, .19);
    }
    m.beam(awning(left, outer, front), awning(right, outer, front), .24, ALUMINUM);
    m.beam(awning(left, (atWall + outer) / 2, (rear + front) / 2),
      awning(right, (atWall + outer) / 2, (rear + front) / 2), .12, REVEAL);
  }
  for (let bay = 0; bay <= 5; bay++) {
    const u = left + (right - left) * bay / 5;
    m.beam(awning(u, 5.13, front - .35), awning(u, 17.05, front - .35), .13, PEARL);
    m.beam(awning(u, 5.13, front - .35), awning(u, 11.8, rear), .10, ALUMINUM);
    m.light(awning(u - .38, 4.98, front - .67), awning(u + .38, 4.98, front - .67),
      .10, 0xd7d9d2, 0xffedd8);
  }
}
