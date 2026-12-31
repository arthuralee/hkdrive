// Match paint to the ramp and pavement surface without putting it on a
// raised kerb. Tram flangeways sit at road level and accept paint.
export function clipRaisedPaint(points, heightAt, emit) {
  if (!heightAt) {
    emit(points);
    return;
  }
  const raised = ([x, , z]) => heightAt(x, z) > .06;
  const interpolate = (a, b, t) => a.map((value, i) => value + (b[i] - value) * t);
  const outside = points.map(raised);
  const center = points[0].map((_, i) => points.reduce((sum, p) => sum + p[i], 0) / points.length);
  const centerRaised = raised(center);
  if (outside.every(value => value === centerRaised)) {
    if (!centerRaised) emit(points);
    return;
  }

  // Work from the center so a small island inside the polygon can leave a
  // hole, and bisect mixed edges to follow the actual pavement boundary.
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const triangle = [center, points[j], points[i]];
    const states = [centerRaised, outside[j], outside[i]];
    const clipped = [];
    for (let k = 0, prev = 2; k < 3; prev = k++) {
      if (states[k] !== states[prev]) {
        const a = triangle[prev], b = triangle[k];
        let low = 0, high = 1;
        for (let step = 0; step < 8; step++) {
          const t = (low + high) * .5;
          if (raised(interpolate(a, b, t)) === states[prev]) low = t;
          else high = t;
        }
        clipped.push(interpolate(a, b, states[prev] ? high : low));
      }
      if (!states[k]) clipped.push(triangle[k]);
    }
    if (clipped.length >= 3) emit(clipped);
  }
}

export function outsidePaintMask(polygon, {planes}, emit) {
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

// Surveyed no-stopping hatch on Po Kong Village Road. Its footprint
// straddles the way split, so both of the adjoining lane painters use it.
const villageHatch = [
  [3440.19, -4040.03], [3422.79, -4037.42], [3423.87, -4032.06],
  [3440.96, -4034.73], [3441.04, -4039.61],
];
const villageHatchMask = {planes: villageHatch.map(([x, z], i) => {
  const [endX, endZ] = villageHatch[(i + 1) % villageHatch.length];
  const length = Math.hypot(endX - x, endZ - z);
  const dx = (endZ - z) / length, dz = (x - endX) / length;
  return [dx, 0, dz, .24 - dx * x - dz * z];
})};

export function roadHatchMask(id) {
  if (id === 1071581433 || id === 493088034) return villageHatchMask;
}

const crossings = new WeakMap();
export const PAINT_TILE = 200;
export const paintTileKey = (column, row) => column + 1000 * row;

// Street geometry and the survey archive stream independently. Publish the
// finished crossing footprints so the archive can cut competing paint.
export function crossingClearance(data) {
  if (crossings.has(data)) return crossings.get(data);
  const tiles = new Map();
  const published = new Set();
  const index = {
    version: 0,
    tile: key => tiles.get(key) || [],
    add({center, edge}) {
      const {x, z, dx, dz} = center;
      const id = [x, z, dx, dz, edge].join(',');
      if (published.has(id)) return;
      published.add(id);
      const length = 1.54, width = edge + .15;
      const along = x * dx + z * dz, across = z * dx - x * dz;
      const planes = [
        [dx, 0, dz, length - along], [-dx, 0, -dz, length + along],
        [-dz, 0, dx, width - across], [dz, 0, -dx, width + across],
      ];
      // Archive shapes are owned by their origin and may extend past it.
      const reach = Math.hypot(length, width) + 20;
      for (let i = Math.floor((x - reach) / PAINT_TILE); i <= Math.floor((x + reach) / PAINT_TILE); i++) {
        for (let j = Math.floor((z - reach) / PAINT_TILE); j <= Math.floor((z + reach) / PAINT_TILE); j++) {
          const key = paintTileKey(i, j);
          if (!tiles.has(key)) tiles.set(key, []);
          tiles.get(key).push({planes});
        }
      }
      index.version++;
    },
  };
  crossings.set(data, index);
  return index;
}
