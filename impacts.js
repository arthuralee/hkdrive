const dot = (ax, az, bx, bz) => ax * bx + az * bz;
const cross = (ax, az, bx, bz) => ax * bz - az * bx;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function axes(body) {
  const s = Math.sin(body.ang);
  const c = Math.cos(body.ang);
  return [{x: s, z: -c, half: body.len / 2}, {x: c, z: s, half: body.width / 2}];
}

function radius(axes, x, z) {
  return axes.reduce((sum, axis) => sum + axis.half * Math.abs(dot(axis.x, axis.z, x, z)), 0);
}

// The facing feature is a side when an axis is perpendicular to the normal and a corner otherwise.
function feature(body, axes, nx, nz, tx, tz) {
  let middle = dot(body.x, body.z, tx, tz);
  let half = 0;
  for (const axis of axes) {
    const facing = dot(axis.x, axis.z, nx, nz);
    const tangent = dot(axis.x, axis.z, tx, tz) * axis.half;
    if (Math.abs(facing) < 1e-8) half += Math.abs(tangent);
    else middle += Math.sign(facing) * tangent;
  }
  return [middle - half, middle + half];
}

function applyImpulse(body, x, z, rx, rz, inverseMass, inverseInertia) {
  body.vx += x * inverseMass;
  body.vz += z * inverseMass;
  body.spin = clamp(body.spin + cross(rx, rz, x, z) * inverseInertia, -3, 3);
}

export function resolveImpact(p, q, touching) {
  const pAxes = axes(p);
  const qAxes = axes(q);
  let overlap = Infinity;
  let nx, nz;

  for (const axis of [...pAxes, ...qAxes]) {
    const distance = dot(q.x - p.x, q.z - p.z, axis.x, axis.z);
    const depth = radius(pAxes, axis.x, axis.z) + radius(qAxes, axis.x, axis.z) - Math.abs(distance);
    if (depth < 0) return 0;
    if (depth < overlap) {
      overlap = depth;
      const side = Math.sign(distance || dot(p.vx - q.vx, p.vz - q.vz, axis.x, axis.z)) || 1;
      nx = axis.x * side;
      nz = axis.z * side;
    }
  }

  // Rectangles estimate response direction and penetration. A near miss
  // between the actual body panels must never trigger an impulse.
  if (touching && !touching(p, q)) return 0;
  const tx = -nz;
  const tz = nx;
  const [pMin, pMax] = feature(p, pAxes, nx, nz, tx, tz);
  const [qMin, qMax] = feature(q, qAxes, -nx, -nz, tx, tz);
  const along = (Math.max(pMin, qMin) + Math.min(pMax, qMax)) / 2;
  const across = (dot(p.x, p.z, nx, nz) + radius(pAxes, nx, nz) +
    dot(q.x, q.z, nx, nz) - radius(qAxes, nx, nz)) / 2;
  const px = nx * across + tx * along - p.x;
  const pz = nz * across + tz * along - p.z;
  const qx = nx * across + tx * along - q.x;
  const qz = nz * across + tz * along - q.z;
  const pMass = 1 / p.mass;
  const qMass = 1 / q.mass;
  const inverseMass = pMass + qMass;
  const pInertia = 12 * pMass / (p.len ** 2 + p.width ** 2);
  const qInertia = 12 * qMass / (q.len ** 2 + q.width ** 2);
  const rvx = q.vx - q.spin * qz - p.vx + p.spin * pz;
  const rvz = q.vz + q.spin * qx - p.vz - p.spin * px;
  const closing = -dot(rvx, rvz, nx, nz);

  if (overlap > 0) {
    const shift = (overlap + 0.001) / inverseMass;
    p.x -= nx * shift * pMass;
    p.z -= nz * shift * pMass;
    q.x += nx * shift * qMass;
    q.z += nz * shift * qMass;
  }
  if (closing <= 0) return 0;

  const pn = cross(px, pz, nx, nz);
  const qn = cross(qx, qz, nx, nz);
  const pt = cross(px, pz, tx, tz);
  const qt = cross(qx, qz, tx, tz);
  const normalImpulse = closing * 1.2 / (inverseMass + pn ** 2 * pInertia + qn ** 2 * qInertia);
  const coupling = pn * pt * pInertia + qn * qt * qInertia;
  const slip = dot(rvx, rvz, tx, tz) + normalImpulse * coupling;
  const maxFriction = normalImpulse * 0.4;
  const frictionImpulse = clamp(
    -slip / (inverseMass + pt ** 2 * pInertia + qt ** 2 * qInertia), -maxFriction, maxFriction
  );
  const ix = nx * normalImpulse + tx * frictionImpulse;
  const iz = nz * normalImpulse + tz * frictionImpulse;
  applyImpulse(p, -ix, -iz, px, pz, pMass, pInertia);
  applyImpulse(q, ix, iz, qx, qz, qMass, qInertia);
  if(p.onImpact){
    const s=Math.sin(p.ang),c=Math.cos(p.ang)
    p.onImpact(Math.hypot(ix,iz)*pMass,{x:c*px+s*pz,y:.74,z:-s*px+c*pz},'vehicle')
  }
  return closing;
}
