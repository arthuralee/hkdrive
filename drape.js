import {height} from './elevation.js';

const STEP = 10;
const EPS = 1e-8;
const axisX = p => p[0];
const axisZ = p => p[2];
const diagonal = p => p[0] - p[2];

function lerp(a, b, t) {
  return a.map((value, i) => value + (b[i] - value) * t);
}

function split(points, axis, level) {
  const low = [], high = [];
  let a = points.at(-1), da = axis(a) - level;
  for (const b of points) {
    const db = axis(b) - level;
    if ((da < -EPS && db > EPS) || (da > EPS && db < -EPS)) {
      const p = lerp(a, b, da / (da - db));
      low.push(p);
      high.push(p);
    }
    if (db <= EPS) low.push(b);
    if (db >= -EPS) high.push(b);
    a = b;
    da = db;
  }
  return [low, high];
}

function strips(points, axis, emit) {
  let min = Infinity, max = -Infinity;
  for (const p of points) {
    const v = axis(p);
    min = Math.min(min, v);
    max = Math.max(max, v);
  }
  let start = Math.floor((min + EPS) / STEP) * STEP;
  for (let boundary = start + STEP; boundary < max - EPS; boundary += STEP) {
    const [low, high] = split(points, axis, boundary);
    if (low.length >= 3) emit(low, start);
    points = high;
    start = boundary;
  }
  if (points.length >= 3) emit(points, start);
}

// Accepts convex, upward or downward facing polygons. Extra vertex components
// (such as UV or RGB) follow the same interpolation as the position.
export function drapePolygon(points, emit) {
  function finish(piece) {
    let area = 0;
    for (let i = 2; i < piece.length; i++) {
      const [x, , z] = piece[0], [ax, , az] = piece[i - 1], [bx, , bz] = piece[i];
      area += (ax - x) * (bz - z) - (az - z) * (bx - x);
    }
    if (Math.abs(area) <= EPS) return;
    emit(piece.map(([x, y, z, ...extra]) => [x, y + height(x, z), z, ...extra]));
  }
  strips(points, axisX, (column, x) => {
    strips(column, axisZ, (cell, z) => {
      let low = false, high = false;
      const level = x - z;
      for (const p of cell) {
        const d = diagonal(p) - level;
        low ||= d < -EPS;
        high ||= d > EPS;
      }
      if (low && high) {
        for (const piece of split(cell, diagonal, level)) finish(piece);
      } else {
        finish(cell);
      }
    });
  });
}

export function drapeSegment(a, b, emit) {
  const cuts = [0, 1];
  // The X–Z diagonals continue through the corners of adjacent cells.
  for (const axis of [axisX, axisZ, diagonal]) {
    const start = axis(a), end = axis(b);
    const min = Math.min(start, end), max = Math.max(start, end);
    for (let boundary = Math.floor(min / STEP + 1) * STEP; boundary < max - EPS; boundary += STEP) {
      const t = (boundary - start) / (end - start);
      if (t > EPS && t < 1 - EPS) cuts.push(t);
    }
  }
  cuts.sort((a, b) => a - b);
  let previous = -1;
  for (const t of cuts) {
    if (t - previous <= EPS) continue;
    const p = lerp(a, b, t);
    p[1] += height(p[0], p[2]);
    emit(p);
    previous = t;
  }
}

export function drapeTriangles(positions, colors) {
  const output = [], rgb = [];
  for (let i = 0; i < positions.length; i += 9) {
    const points = [];
    for (let j = i; j < i + 9; j += 3) {
      const p = Array.from(positions.slice(j, j + 3));
      if (colors) p.push(...colors.slice(j, j + 3));
      points.push(p);
    }
    drapePolygon(points, piece => {
      for (let j = 2; j < piece.length; j++) {
        for (const point of [piece[0], piece[j - 1], piece[j]]) {
          output.push(point[0], point[1], point[2]);
          if (colors) rgb.push(point[3], point[4], point[5]);
        }
      }
    });
  }
  return {positions: output, colors: rgb};
}

export function drapeLines(positions) {
  const output = [];
  for (let i = 0; i < positions.length; i += 6) {
    let previous;
    drapeSegment(
      Array.from(positions.slice(i, i + 3)),
      Array.from(positions.slice(i + 3, i + 6)),
      point => {
        if (previous) output.push(...previous, ...point);
        previous = point;
      },
    );
  }
  return output;
}
