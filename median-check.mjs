import assert from 'node:assert/strict';
import data from './data.json' with {type: 'json'};
import {medianSurface} from './medians.js';
import {network} from './net.js';

const net = network(data);
const surface = medianSurface(net, data);
const gaps = [
  ['Nathan Road', 170.774, 565.704, false],
  ['Hennessy Road', 70.271, 3586.871, false],
  ['Salisbury Road', 298.772, 1689.448, false],
  ['Cross-Harbour Tunnel', 1351.741, 2849.019, true],
];

for (const [name, x, z, tunnel] of gaps) {
  const nearby = net.around(x, z);
  const nearest = net.nearest(x, z, null, null, nearby, true);
  assert.equal(nearest?.e.r.en, name, 'Expected carriageway at the median fixture');
  assert.equal(nearest.e.r.one, true, name);
  assert.equal(nearest.e.r.tunnel, tunnel, name);
  const isOpposite = edge =>
    edge.r.en === name && edge.r.one && edge.r.tunnel === tunnel &&
    edge.dx * nearest.e.dx + edge.dz * nearest.e.dz < -0.95;
  const opposite = net.nearest(x, z, null, isOpposite, nearby, true);
  assert.ok(opposite, 'Expected opposing carriageway on ' + name);
  for (const carriageway of [nearest, opposite]) {
    assert.ok(carriageway.d > carriageway.e.r.w / 2, 'Fixture must sit between the carriageways on ' + name);
  }

  const median = surface(x, z, nearest);
  if (!tunnel) {
    for (let i=0;i<=100;i++) {
      const px=nearest.x+(opposite.x-nearest.x)*i/100;
      const pz=nearest.z+(opposite.z-nearest.z)*i/100;
      const q=net.nearest(px,pz,null,null,nearby,true);
      assert.ok(q.d<=q.e.r.w/2-.73 || surface(px,pz,q,nearby),name+" blocked at "+i+"%");
    }
  }
  if (tunnel) {
    assert.equal(median, null, 'Tunnel bores must remain separate');
  } else {
    assert.ok(median, 'Expected a crossable median on ' + name);
    assert.ok(median.height >= 0 && median.height <= 0.15, 'Expected a low median on ' + name);
  }
}

console.log('Three surface medians and the Cross-Harbour Tunnel gap checked.');
