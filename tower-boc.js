const granite = 0xa8a69c;
const graniteShadow = 0x77776f;
const mullion = 0x859294;
const stainless = 0xc5cecf;
const braceLight = 0xd1dbe0;
const base = 21.6;
const moduleHeight = 54.3;

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const point = ([x, z], y) => [x, y, z];

// Clip a line in elevation against the two sloping rooflines of a setback.
function clipBrace(a, b, lower, upper) {
  let first = 0, last = 1;
  for (const [line, sign] of [[lower, 1], [upper, -1]]) {
    const start = (a[1] - line(a[0])) * sign;
    const end = (b[1] - line(b[0])) * sign;
    if (start < 0 && end < 0) return;
    if (start < 0) first = Math.max(first, start / (start - end));
    if (end < 0) last = Math.min(last, start / (start - end));
  }
  if (last - first > .015) return [mix(a, b, first), mix(a, b, last)];
}

export function buildBOC(m, building) {
  const p = building.p;
  const center = p.reduce(([x, z], [px, pz]) => [x + px / p.length, z + pz / p.length], [0, 0]);
  const inset = scale => p.map(corner => mix(center, corner, scale));
  const podium = inset(.994), lobby = inset(.968), tower = inset(.983);
  const edges = podium.map((a, i) => [a, podium[(i + 1) % 4]]);
  m.solid(podium, -1.8, 3.25, graniteShadow);
  m.slab(podium, 3.25, 3.85, granite);
  m.slab(podium, 11.85, 13.08, granite);
  m.slab(podium, 19.65, base, granite);
  m.slab(inset(.998), 20.55, 20.8, 0xbbbbb2);

  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    const [a, b] = edges[i];
    const at = (t, y) => point(mix(a, b, t), y);
    const glazing = (lo, hi, style) => m.glass(point(lobby[i], lo), point(lobby[j], lo),
      point(lobby[j], hi), point(lobby[i], hi), style, 1.65, hi - lo);
    glazing(3.85, 11.85, 'lobby');
    glazing(13.08, 19.65, 'dark');
    for (let bay = 0; bay <= 8; bay++) {
      const t = bay / 8;
      const width = bay === 0 || bay === 8 ? 1.65 : .78;
      m.beam(at(t, 13.07), at(t, 19.68), width, granite, .92);
      if (bay % 2 === 0) m.beam(at(t, 3.85), at(t, 11.85), width + .2, granite, 1.14);
    }
    m.beam(at(0, 15.23), at(1, 15.23), .085, mullion);
    m.beam(at(0, 17.48), at(1, 17.48), .085, mullion);
    m.beam(at(.05, 8.5), at(.95, 8.5), .12, mullion);
  }

  // Each face of the square belongs to one triangular shaft. The common
  // corners of neighboring shafts expose a diagonal facade above the lower roof.
  const tiers = [5, 3, 1, 2];
  const eaves = tiers.map(tier => base + tier * moduleHeight);
  const peaks = eaves.map((y, i) => i === 0 ? 315 : y + 24.7);
  const trace = (a, b, width, lightOffset) => {
    m.beam(a, b, width, stainless, .29);
    m.light(lightOffset(a), lightOffset(b), width*.91, braceLight, 0xe1f6ff);
  };
  const offsetFace = (a, b, away, distance) => {
    let nx = b[1] - a[1], nz = a[0] - b[0];
    const unit = distance / Math.hypot(nx, nz);
    if ((away[0] - a[0]) * nx + (away[1] - a[1]) * nz < 0) {
      nx = -nx;
      nz = -nz;
    }
    return ([x, y, z]) => [x + nx * unit, y, z + nz * unit];
  };

  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    const a = tower[i], b = tower[j], eave = eaves[i], peak = peaks[i];
    const roofA = point(a, eave), roofB = point(b, eave), apex = point(center, peak);
    m.glass(point(a, base), point(b, base), roofB, roofA, 'boc', 1.56, 4.17);
    // Start the pitched glazing at the eave so the mullions run up the roof.
    m.glass(roofA, roofB, apex, undefined, 'boc', 1.56, 2.35);
    m.beam(roofA, roofB, .72, stainless, .34);
    const out = offsetFace(a, b, mix(center, mix(a, b, .5), 2), .22);
    for (let y = base; y < eave - 1; y += moduleHeight) {
      trace(out(point(a, y)), out(point(b, y + moduleHeight)), .88, out);
      trace(out(point(b, y)), out(point(a, y + moduleHeight)), .88, out);
    }
    if (tiers[i] > 1) {
      const mechAt = (t, y) => out(point(mix(a, b, t), y));
      for (let bay = 0; bay < 8; bay++) {
        const t = .37 + bay * .032;
        m.beam(mechAt(t, eave - 14.3), mechAt(t + .017, eave - 14.3), .87, 0x26363e, .28);
      }
    }
  }

  for (let i = 0; i < 4; i++) {
    const prev = (i + 3) % 4;
    const low = eaves[i] < eaves[prev] ? i : prev;
    const high = low === i ? prev : i;
    const a = tower[i];
    const lower = t => eaves[low] + t * (peaks[low] - eaves[low]);
    const upper = t => eaves[high] + t * (peaks[high] - eaves[high]);
    const facet = (t, y) => point(mix(a, center, t), y);
    const out = offsetFace(a, center, tower[low === i ? (i + 1) % 4 : prev], .22);
    m.glass(facet(0, lower(0)), facet(1, lower(1)), facet(1, upper(1)), facet(0, upper(0)),
      'boc', 1.54, 4.17);
    const cornerLight = ([x, y, z]) => [x + (a[0] - center[0]) * .015, y, z + (a[1] - center[1]) * .015];
    trace(facet(0, base), facet(0, upper(0)), 1.13, cornerLight);
    trace(out(facet(0, lower(0))), out(facet(1, lower(1))), .82, out);
    trace(out(facet(0, upper(0))), out(facet(1, upper(1))), .82, out);

    // The diagonals continue across the exposed floor plates, clipped at both roof pitches.
    for (let y = eaves[low] - moduleHeight; y < peaks[high]; y += moduleHeight) {
      for (const [start, end] of [[[0, y], [1, y + moduleHeight / 2]],
        [[1, y + moduleHeight / 2], [0, y + moduleHeight]]]) {
        const segment = clipBrace(start, end, lower, upper);
        if (segment) trace(out(facet(...segment[0])), out(facet(...segment[1])), .88, out);
      }
    }
  }

  // Twin antenna masts and their slim cross-braced support rise above the roof.
  const mastA = mix(center, tower[0], .17), mastB = mix(center, tower[1], .21);
  for (const mast of [mastA, mastB]) {
    m.beam(point(mast, 310), point(mast, 333), .52, stainless);
    m.beam(point(mast, 333), point(mast, 357.8), .31, 0xd3d8d7);
    m.beam(point(mast, 357.8), point(mast, 367.4), .16, 0xd3d8d7);
    m.light(point(mast, 367.45), point(mast, 367.73), .20, 0xa05350, 0xff3828);
  }
  m.beam(point(mastA, 332.2), point(mastB, 332.2), .36, stainless);
  m.beam(point(mastA, 321), point(mastB, 332.2), .42, stainless);
  m.beam(point(mastB, 321), point(mastA, 332.2), .42, stainless);
}
