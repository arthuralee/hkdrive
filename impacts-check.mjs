import assert from 'node:assert/strict';
import {resolveImpact} from './impacts.js';

const car = (overrides = {}) => ({
  x: 0, z: 0, ang: 0, vx: 0, vz: 0, spin: 0, len: 4, width: 2, mass: 1500,
  ...overrides,
});
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8);

{
  const p = car({vz: -20});
  const q = car({z: -3.8});
  near(resolveImpact(p, q), 20);
  near(p.vz, -8);
  near(q.vz, -12);
  near(p.spin, 0);
  near(q.spin, 0);
  assert.ok(p.z - q.z > 4);
  assert.equal(resolveImpact(p, q), 0);
}

{
  const p = car({vz: -10, mass: 750});
  const q = car({z: -3.8, mass: 3000});
  near(resolveImpact(p, q), 10);
  near(p.vz * p.mass + q.vz * q.mass, -7500);
  near(p.z * p.mass + (q.z + 3.8) * q.mass, 0);
  assert.ok(p.z > Math.abs(q.z + 3.8));
}

{
  const p = car({vx: 2, vz: -16});
  const q = car({x: 1.4, z: -3.5, ang: Math.PI / 8});
  assert.ok(resolveImpact(p, q) > 0);
  assert.ok(q.vz < 0);
  assert.ok(Math.abs(q.spin) > 0 && Math.abs(q.spin) <= 3);
  near(p.vx + q.vx, 2);
  near(p.vz + q.vz, -16);
  assert.equal(resolveImpact(p, q), 0);
}

{
  const p = car({vz: 2});
  const q = car({z: -3.8, vz: -2});
  assert.equal(resolveImpact(p, q), 0);
  assert.equal(p.vz, 2);
  assert.equal(q.vz, -2);
  assert.ok(p.z - q.z > 4);
}

{
  const p = car({ang: Math.PI / 4, vz: -30});
  const q = car({x: 3.37, z: 1.7, ang: Math.PI / 4});
  const before = [{...p}, {...q}];
  assert.equal(resolveImpact(p, q), 0);
  assert.deepEqual([p, q], before);
}

console.log('Vehicle collision response, rotation, and separation checked.');
