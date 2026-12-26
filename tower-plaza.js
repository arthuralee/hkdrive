const STONE = 0x373c3e;
const POLISHED_STONE = 0x545b60;
const SILVER = 0x919da1;
const DARK_METAL = 0x263039;
const GOLD = 0xa38448;

function at([x, z], y) {
  return [x, y, z];
}

function between(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function wall(m, a, b, low, high, color) {
  m.quad(at(a, low), at(b, low), at(b, high), at(a, high), color);
}

function glazing(m, a, b, low, high, style, bay = 1.52, floor = 4.0) {
  m.glass(at(a, low), at(b, low), at(b, high), at(a, high), style, bay, floor);
}

// The broad faces have a gold curtain wall. Blue side bands and vertical
// inlays cut into the gold field, above and below the plant floors.
function officeFront(m, a, b, low, high) {
  const point = (t) => between(a, b, t);
  const sections = [
    [low, low + 3.1, .14, [], 'blue'],
    [low + 3.1, 49, .14, []],
    [49, 111, .14, [[.48, .52]]],
    [111, 122, .14, []],
    [122, 177, .14, [[.405, .435], [.485, .515], [.565, .595]]],
    [177, 187, .14, []],
    [187, 191, .14, [], 'dark'],
    [191, 230, .14, [[.28, .31], [.385, .415], [.485, .515], [.585, .615], [.69, .72]]],
    [230, 236, .14, [[.385, .415], [.485, .515], [.585, .615]]],
    [236, 243, .14, [[.485, .515]]],
    [243, high - 22, .14, []],
    [high - 22, high - 13, .28, []],
    [high - 13, high, .5, []],
  ];
  for (const [base, top, margin, inlays, fill = 'plaza'] of sections) {
    if (margin === .5) {
      glazing(m, a, b, base, top, 'blue');
      continue;
    }
    for (const [start, end] of [[0, margin], [1 - margin, 1]]) {
      glazing(m, point(start), point(end), base, top, 'blue');
    }
    let start = margin;
    for (const [left, right] of inlays) {
      glazing(m, point(start), point(left), base, top, fill);
      glazing(m, point(left), point(right), base, top, 'dark');
      start = right;
    }
    glazing(m, point(start), point(1 - margin), base, top, fill);
  }

  const outward = [(b[1] - a[1]) * -.0032, (b[0] - a[0]) * .0032];
  const raised = (t) => {
    const [x, z] = point(t);
    return [x + outward[0], z + outward[1]];
  };
  for (let level = low + 5; level < high - 3; level += 4) {
    const margin = level >= high - 13 ? .5 : level >= high - 22 ? .28 : .14;
    for (const [start, end] of [[0, margin], [1 - margin, 1]]) {
      wall(m, raised(start), raised(end), level, level + .66, SILVER);
    }
  }

  const accents = [
    [.50, 50, 110],
    [.42, 123, 176], [.50, 123, 176], [.58, 123, 176],
    [.295, 192, 229], [.40, 192, 235], [.50, 192, 242], [.60, 192, 235], [.705, 192, 229],
  ];
  for (const [t, base, top] of accents) {
    const p = raised(t);
    m.light(at(p, base), at(p, top), .41, 0x829388, 0xffe1a8);
  }

  // Mechanical level vents read as discrete black panels in the gold wall.
  for (let i = 0; i < 9; i++) {
    const t = .19 + i * .0775;
    wall(m, raised(t), raised(t + .042), 184.8, 189.75, 0x26282a);
  }
}

function podiumFront(m, a, b, insetA, insetB, count) {
  glazing(m, insetA, insetB, 1.15, 24.7, 'lobby', 2.35, 5.0);
  const shift = between(a, insetA, .55).map((component, i) => component - a[i]);
  const front = (t) => between(a, b, t);
  const shifted = (t) => front(t).map((component, i) => component + shift[i]);
  for (let i = 0; i <= count; i++) {
    const p = front(i / count);
    m.beam(at(p, .5), at(p, 24.3), count > 2 ? 1.78 : 1.1, STONE, 1.8);
    m.beam(at(p, .52), at(p, 1.53), count > 2 ? 2.02 : 1.33, POLISHED_STONE, 1.92);
  }
  if (count > 2) {
    wall(m, shifted(.01), shifted(.99), 5.0, 6.65, SILVER);
    wall(m, shifted(.01), shifted(.99), 6.75, 7.2, DARK_METAL);
    wall(m, shifted(.01), shifted(.99), 23.8, 24.35, POLISHED_STONE);
    for (let i = 1; i <= 3; i++) {
      const left = i / 3.45 - .13;
      wall(m, front(left), front(left + .16), 31, 33.8, DARK_METAL);
      for (let j = 1; j < 8; j++) {
        const p = front(left + j * .02);
        m.beam(at(p, 31), at(p, 33.8), .065, GOLD);
      }
    }

    // Shallow canopies, brass headers and mullions indicate the recessed doors.
    const t = .5 / count;
    const p = shifted(t);
    const [x, z] = between(front(t), p, .36);
    const yaw = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    m.box(x, 4.08, z, 4.15, .44, 2.9, STONE, yaw);
    const left = shifted(t - .037);
    const right = shifted(t + .037);
    wall(m, left, right, 3.36, 4.05, GOLD);
    for (let door = 0; door <= 2; door++) {
      const jamb = between(left, right, door * .5);
      m.beam(at(jamb, 1.08), at(jamb, 3.38), .15, GOLD);
    }
  }
}

export function buildPlaza(m, building) {
  const ring = building.p;
  const center = ring.reduce(
    ([x, z], [nextX, nextZ]) => [x + nextX / ring.length, z + nextZ / ring.length],
    [0, 0]
  );
  const scaleRing = (scale) => ring.map((p) => between(center, p, scale));
  const lobby = scaleRing(.91);
  const plinth = scaleRing(.985);
  const crownPeak = building.h;
  const eaves = crownPeak - 35;
  const lobbyTop = 34;
  const frontage = scaleRing(.977);

  m.solid(plinth, -.3, 1.15, STONE);
  m.slab(ring, 24.55, 28.4, STONE);
  m.slab(scaleRing(.992), 28.4, 28.69, SILVER);
  m.slab(frontage, 28.69, 34, POLISHED_STONE);
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length;
    const broad = i === 2 || i === 6 || i === 10;
    podiumFront(m, ring[i], ring[j], lobby[i], lobby[j], broad ? 5 : 1);

    if (broad) {
      officeFront(m, frontage[i], frontage[j], lobbyTop, eaves);
    } else {
      glazing(m, frontage[i], frontage[j], lobbyTop, eaves, 'blue', 1.45, 4.0);
    }
  }

  m.slab(frontage, eaves, eaves + .8, SILVER);
  for (const [scale, low, high] of [[.78, eaves + .8, eaves + 7.5], [.68, eaves + 7.5, eaves + 14], [.55, eaves + 14, eaves + 19]]) {
    const tier = scaleRing(scale);
    for (let i = 0; i < tier.length; i++) {
      const j = (i + 1) % tier.length;
      glazing(m, tier[i], tier[j], low, high - .42, 'blue', 1.29, 3.3);
    }
    m.slab(tier, high - .42, high, SILVER);
  }

  // The glazed pyramid sits behind the open gold outriggers.
  const pyramid = scaleRing(.55);
  const apex = scaleRing(.072);
  for (let i = 0; i < pyramid.length; i++) {
    const j = (i + 1) % pyramid.length;
    m.glass(at(pyramid[i], eaves + 19), at(pyramid[j], eaves + 19),
      at(apex[j], crownPeak), at(apex[i], crownPeak), 'blue', 1.15, 2.3);
  }
  const apexCollar = scaleRing(.089);
  m.slab(apexCollar, crownPeak - .27, crownPeak + .43, GOLD);
  const outriggers = scaleRing(.91);
  for (const [i, j] of [[0, 1], [4, 5], [8, 9]]) {
    const base = between(outriggers[i], outriggers[j], .5);
    const shoulder = at(base, eaves + 15.4);
    const cap = at(between(apex[i], apex[j], .5), crownPeak + .25);
    m.beam(at(base, eaves + .1), shoulder, .95, GOLD, 1.4);
    m.beam(shoulder, cap, .92, GOLD, 1.32);
    const radius = Math.hypot(base[0] - center[0], base[1] - center[1]);
    const dx = .6 * (base[0] - center[0]) / radius;
    const dz = .6 * (base[1] - center[1]) / radius;
    m.light([shoulder[0] + dx, shoulder[1] + .32, shoulder[2] + dz],
      [cap[0] + dx, cap[1] + .32, cap[2] + dz], .68, 0xbd9b54, 0xffd38c);
    m.beam(at(base, eaves + 5.7), at(between(center, base, .79), eaves + 5.7), .58, GOLD);
    m.beam(at(base, eaves + 14.1), at(between(center, base, .60), eaves + 14.1), .58, GOLD);
  }

  const clock = [0, 4, 8].map((i) => between(apexCollar[i], apexCollar[i + 1], .5));
  const clockTop = crownPeak + 17.3;
  const capHeight = clockTop + 2.5;
  const phase = [0xf78349, 0xf78349, 0xd4433d, 0xd4433d];
  for (let i = 0; i < clock.length; i++) {
    const next = clock[(i + 1) % clock.length];
    const a = clock[i];
    m.beam(at(a, crownPeak), at(a, clockTop), .47, GOLD);
    m.beam(at(a, clockTop), at(center, capHeight), .37, GOLD);
    for (let panel = 0; panel < phase.length; panel++) {
      const y = crownPeak + 2 + 3.75 * panel;
      m.beam(at(a, y - .5), at(next, y - .5), .45, DARK_METAL);
      m.light(at(between(a, next, .15), y + .24), at(between(a, next, .85), y + .24),
        1.43, 0xacc0c5, phase[panel]);
    }
  }

  m.beam(at(center, crownPeak), at(center, capHeight + 1.5), 1.15, SILVER);
  m.beam(at(center, capHeight + 1.5), at(center, crownPeak + 41), .75, 0xa8abad);
  m.beam(at(center, crownPeak + 41), at(center, crownPeak + 57), .49, 0xb2b4b6);
  m.beam(at(center, crownPeak + 57), at(center, crownPeak + 65), .26, 0xa0a7a8);
  m.light(at(center, crownPeak + 64.55), at(center, crownPeak + 65), .45, 0xa2a6a6, 0xff4733);
}
