import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { height as terrainHeight } from './elevation.js';

const sidewalk = .135;
const box = new THREE.BoxGeometry(1, 1, 1);
const up = new THREE.Vector3(0, 1, 0);

function center(points) {
  return points.reduce(([x, z], point) => [x + point[0] / points.length, z + point[1] / points.length], [0, 0]);
}

function edges(points) {
  const area = points.reduce((sum, [x, z], i) => {
    const [nextX, nextZ] = points[(i + 1) % points.length];
    return sum + x * nextZ - z * nextX;
  }, 0);
  return points.map(([ax, az], i) => {
    const [bx, bz] = points[(i + 1) % points.length];
    const length = Math.hypot(bx - ax, bz - az);
    const nx = Math.sign(area) * (bz - az) / length;
    const nz = Math.sign(area) * (ax - bx) / length;
    return { x: (ax + bx) / 2, z: (az + bz) / 2, nx, nz, length, angle: Math.atan2(nx, nz) };
  }).filter(edge => edge.length > .01);
}

function faceToward(points, x, z) {
  return edges(points).reduce((best, edge) => edge.length * (edge.nx * x + edge.nz * z) > best.length * (best.nx * x + best.nz * z) ? edge : best);
}

function framePoint(face, offset, depth = 0) {
  return [face.x + face.nz * offset + face.nx * depth, face.z - face.nx * offset + face.nz * depth];
}

function footprint(points, factor) {
  const [x, z] = center(points);
  return points.map(([px, pz]) => [x + (px - x) * factor, z + (pz - z) * factor]);
}

function makeModel(scene, name, base) {
  const group = new THREE.Group();
  group.name = name;
  group.position.y = base;
  const batches = new Map();
  const materials = new Map();
  const solids = new Map();
  const transform = new THREE.Object3D();
  const direction = new THREE.Vector3();

  function material(color) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide }));
    return materials.get(color);
  }

  function queue(color) {
    transform.updateMatrix();
    if (!batches.has(color)) batches.set(color, []);
    batches.get(color).push(transform.matrix.clone());
  }

  function block(x, y, z, w, h, d, color, angle = 0) {
    transform.position.set(x, y, z);
    transform.rotation.set(0, angle, 0);
    transform.scale.set(w, h, d);
    queue(color);
  }

  function panel(face, offset, y, w, h, depth, color, projection = 0, atGrade = false) {
    const [x, z] = framePoint(face, offset, projection + depth / 2);
    block(x, atGrade ? y + terrainHeight(x, z) - base : y, z, w, h, depth, color, face.angle);
  }

  function beam(a, b, width, color) {
    direction.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    transform.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    transform.scale.set(width, direction.length(), width);
    transform.quaternion.setFromUnitVectors(up, direction.normalize());
    queue(color);
  }

  function mesh(geometry, color, x = 0, y = 0, z = 0) {
    const object = new THREE.Mesh(geometry, material(color));
    object.position.set(x, y, z);
    if (!solids.has(color)) solids.set(color, []);
    solids.get(color).push(object);
    return object;
  }

  function mass(points, low, high, color) {
    if (low <= sidewalk) {
      // Extend the walls below the lowest grade around the plinth.
      for (const face of edges(points)) {
        const steps = Math.max(1, Math.ceil(face.length / 5));
        for (let step = 0; step <= steps; step++) {
          const [x, z] = framePoint(face, face.length * (step / steps - .5));
          low = Math.min(low, terrainHeight(x, z) - base - .4);
        }
      }
    }
    const shape = new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, -z)));
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: high - low, bevelEnabled: false });
    geometry.rotateX(-Math.PI / 2);
    mesh(geometry, color, 0, low, 0);
  }

  function surface(vertices, color) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices.flat(), 3));
    geometry.computeVertexNormals();
    mesh(geometry, color);
  }

  function sign(face, offset, y, w, h, background, foreground, lines, projection = .16) {
    if (typeof document === 'undefined') return;
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = Math.max(128, Math.round(canvas.width * h / w));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = foreground;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lineHeight = canvas.height / lines.length;
    lines.forEach((line, i) => {
      ctx.font = `700 ${Math.floor(lineHeight * .69)}px Arial, sans-serif`;
      ctx.fillText(line, canvas.width / 2, lineHeight * (i + .5), canvas.width * .92);
    });
    if(lines[1]==='CAUSEWAY BAY'){
      const H=canvas.height
      const g=ctx.createRadialGradient(445,414,20,455,370,870)
      g.addColorStop(0,'#538987');g.addColorStop(.48,'#174b51');g.addColorStop(1,'#04151d')
      ctx.fillStyle=g;ctx.fillRect(0,0,1024,H)
      ctx.save();ctx.translate(512,408);ctx.rotate(-.31)
      const metal=ctx.createLinearGradient(-258,0,258,0)
      ;['#8d572c','#ffd8a9','#ab6946','#ffefce','#cc9664','#91522a','#ffe4ba'].forEach((c,i)=>metal.addColorStop(i/6,c))
      ctx.fillStyle=metal;ctx.fillRect(-107,-500,214,920)
      for(let y=-500;y<405;y+=27){ctx.fillStyle='#19090299';ctx.fillRect(-107,y,214,3);ctx.fillStyle='#ffffff55';ctx.fillRect(-107,y+4,214,3)}
      function dial(r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill()}
      dial(267,metal);dial(248,'#775336');dial(241,metal);dial(228,g);dial(223,'#0b2630')
      for(let i=0;i<60;i++){ctx.fillStyle=metal;ctx.fillRect(i%5?-1:-5,-214,i%5?2:10,i%5?10:32);ctx.rotate(Math.PI/30)}
      ctx.fillStyle='#fbe8cc';ctx.font='22px Georgia';ctx.fillText('H O N G   K O N G',0,-95)
      for(let [angle,length] of [[-.94,135],[1.04,192],[2.9,197]]){ctx.save();ctx.rotate(angle);ctx.fillStyle=metal;ctx.fillRect(-4,-length,angle===2.9?3:9,length+20);ctx.restore()}
      dial(14,metal);ctx.restore()
      ctx.fillStyle='#031c24';ctx.fillRect(0,802,1024,H-802)
      ctx.fillStyle='#faeacd';ctx.font='102px Georgia';ctx.fillText('S O G O',512,901)
      ctx.font='32px Arial';ctx.fillText('C A U S E W A Y    B A Y     /     銅  鑼  灣',512,999)
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map }));
    const [x, z] = framePoint(face, offset, projection);
    signMesh.position.set(x, y, z);
    signMesh.rotation.y = face.angle;
    group.add(signMesh);
  }

  function finish() {
    for (const [color, parts] of solids) {
      const geometries = parts.map(part => {
        part.updateMatrix();
        const geometry = part.geometry.index ? part.geometry.toNonIndexed() : part.geometry;
        geometry.deleteAttribute('uv');
        geometry.applyMatrix4(part.matrix);
        return geometry;
      });
      const combined = mergeGeometries(geometries);
      combined.computeBoundingSphere();
      group.add(new THREE.Mesh(combined, material(color)));
      geometries.forEach(geometry => geometry.dispose());
    }
    for (const [color, matrices] of batches) {
      const windows = new THREE.InstancedMesh(box, material(color), matrices.length);
      matrices.forEach((matrix, i) => windows.setMatrixAt(i, matrix));
      windows.computeBoundingSphere();
      group.add(windows);
    }
    group.traverse(o=>{if(o.isMesh)o.userData.solid=true});
    scene.add(group);
  }

  return { block, panel, beam, mesh, mass, surface, sign, finish };
}

function windows(model, face, low, high, floor, spacing, frame, colors, width = .75, height = .69) {
  const columns = Math.max(1, Math.round(face.length / spacing));
  const bay = face.length / columns;
  for (let y = low + floor * .5, row = 0; y < high; y += floor, row++) {
    for (let i = 0; i < columns; i++) {
      const offset = (i + .5) * bay - face.length / 2;
      model.panel(face, offset, y, bay * width + .13, floor * height + .13, .04, frame);
      model.panel(face, offset, y, bay * width, floor * height, .05, colors[(row + i * 2) % colors.length], .04);
    }
  }
}

function arches(model, face, offset, bottom, width, spring, rise, stone, glass) {
  const outline = [[-width / 2, 0], [width / 2, 0], [width / 2, spring]];
  for (let i = 1; i <= 10; i++) {
    const angle = Math.PI * i / 10;
    outline.push([Math.cos(angle) * width / 2, spring + Math.sin(angle) * rise]);
  }
  const [x, z] = framePoint(face, offset, .04);
  const shape = new THREE.Shape(outline.map(([sx, sy]) => new THREE.Vector2(sx, sy)));
  const inset = model.mesh(new THREE.ShapeGeometry(shape), glass, x, bottom, z);
  inset.rotation.y = face.angle;
  for (let i = 3; i < outline.length; i++) {
    const [a, ay] = outline[i - 1];
    const [b, by] = outline[i];
    const p = framePoint(face, offset + a, .15);
    const q = framePoint(face, offset + b, .15);
    model.beam([p[0], bottom + ay, p[1]], [q[0], bottom + by, q[1]], .15, stone);
  }
}

function clockTower(scene, building) {
  const m = makeModel(scene, 'Tsim Sha Tsui Clock Tower', terrainHeight(...center(building.p)));
  const [x, z] = center(building.p);
  const brick = 0x994f3c, granite = 0xcebdab, dark = 0x56443a, roof = 0x4e584f;
  m.mass(footprint(building.p, 1.10), sidewalk, 1.4, granite);
  m.mass(building.p, 1.4, 32.9, brick);
  m.mass(footprint(building.p, 1.08), 30.8, 31.8, granite);
  const upper = footprint(building.p, .87);
  m.mass(upper, 32.9, 39.8, brick);
  for (const face of edges(building.p)) {
    for (const y of [2.5, 28.9, 30.6, 32.3]) m.panel(face, 0, y, face.length, .36, .12, granite);
    for (const offset of [-face.length * .40, face.length * .40]) m.panel(face, offset, 16, .46, 28, .08, granite);
    arches(m, face, 0, 21.1, 1.45, 5.0, .73, granite, dark);
    arches(m, face, 0, .9, 1.9, 3.7, .95, granite, dark);
  }
  for (const face of edges(upper)) {
    const [cx, cz] = framePoint(face, 0, .14);
    const dial = m.mesh(new THREE.CircleGeometry(1.44, 32), 0xf2e4c6, cx, 36.55, cz);
    dial.rotation.y = face.angle;
    for (let i = 0; i < 12; i++) {
      const theta = i * Math.PI / 6;
      m.panel(face, Math.sin(theta) * 1.16, 36.55 + Math.cos(theta) * 1.16, .11, .12, .03, dark, .16);
    }
    m.panel(face, 0, 37.04, .085, .94, .03, dark, .17);
    m.panel(face, .38, 36.51, .76, .11, .03, dark, .17);
  }
  m.mass(footprint(building.p, 1.12), 39.65, 40.35, roof);
  m.mesh(new THREE.CylinderGeometry(.8, 3.9, 2.45, 8), roof, x, 41.54, z);
  m.mesh(new THREE.CylinderGeometry(.21, .61, 2.1, 8), roof, x, 43.55, z);
  m.mesh(new THREE.CylinderGeometry(.045, .055, 5.7, 8), granite, x, 46.2, z);
  m.finish();
}

function chungking(scene, building) {
  const street = faceToward(building.p, -1, 0);
  const m = makeModel(scene, 'Chungking Mansions, Nathan Road', terrainHeight(...framePoint(street, 0, .5)));
  const stone = 0x3c3835, gold = 0xbfa15d;
  const lobby = { ...street, length: 10.7 };
  m.panel(lobby, 0, 3.16, 10.7, 6.05, .68, stone);
  m.panel(lobby, 0, 2.1, 8.5, 3.85, .08, 0x151c21, .68);
  m.panel(lobby, 0, 4.8, 11.2, .38, .75, stone, .3);
  for (const offset of [-5.27, 5.27]) m.panel(lobby, offset, 3.22, .13, 5.95, .09, gold, .68);
  m.panel(lobby, 0, 6.0, 10.7, .09, .08, gold, .68);
  m.panel(lobby, 0, 4.79, 10.7, .11, .08, gold, .70);
  m.sign(lobby, 0, 5.39, 10.36, 1.18, '#403833', '#efca72', ['重 慶 大 廈', 'CHUNGKING MANSIONS'], .70);
  m.sign(lobby, 0, 3.47, 6.4, .65, '#102126', '#81ead4', ['重慶大廈 Chungking Mansions'], .78);
  m.finish();
}

function peninsula(scene, building, tower) {
  const m = makeModel(scene, 'The Peninsula Hong Kong, Salisbury Road',
    terrainHeight(...framePoint(faceToward(building.p, 0, 1), 0)));
  const stone = 0xd8cdbd, pale = 0xe7dccd, lintel = 0xc7b9a5, glass = [0x503f37, 0x69716f, 0x454943, 0xa08a72];
  m.mass(building.p, sidewalk, 38.8, stone);
  const outer = footprint(building.p, 1.005);
  for (const face of edges(outer)) {
    windows(m, face, 8.8, 37, 4.23, 2.6, lintel, glass, .56, .63);
    for (const y of [1.2, 8.4, 9.05, 13.12, 21.65, 30.1, 34.25, 38.1, 39]) {
      m.panel(face, 0, y, face.length + .2, y > 38 ? .53 : .25, y > 38 ? .67 : .18, pale);
    }
    const count = Math.max(2, Math.floor(face.length / 6));
    for (let i = 0; i < count; i++) {
      const dx = ((i + .5) / count - .5) * face.length;
      arches(m, face, dx, .38, Math.min(3.6, face.length / count * .65), 4.4, 1.42, lintel, 0x434543);
    }
  }
  const courtyard = edges(building.p).find(face => face.length > 40 && face.length < 55 && face.nz > .8);
  if (courtyard) {
    m.panel(courtyard, 0, 5.48, 25, .8, 5.1, 0x293e48);
    m.sign(courtyard, 0, 5.5, 23, .71, '#293e48', '#f1e3bc', ['T H E   P E N I N S U L A'], 5.12);
    m.panel(courtyard, 0, 8.85, courtyard.length, .9, .52, 0x3d728a);
    const count = Math.floor(courtyard.length / .66);
    for (let i = 0; i < count; i += 2) {
      m.panel(courtyard, (i + .5) * .66 - courtyard.length / 2, 8.85, .31, .87, .025, pale, .53);
    }
    for (const offset of [-11.1, 11.1]) m.panel(courtyard, offset, 2.65, .59, 5.1, .59, lintel, 4.3);
  }
  if (tower) {
    m.mass(tower.p, 38.8, 112, stone);
    for (const face of edges(tower.p)) {
      if (face.length < 4.5) continue;
      windows(m, face, 40, 108, 4.05, 3.17, lintel, glass, .61);
      if (face.length > 16) {
        m.panel(face, 0, 75.5, face.length * .25, 70.2, .09, 0x44545f, .08);
        for (const off of [-.12, -.06, 0, .06, .12]) m.panel(face, off * face.length, 75.5, .105, 70.2, .024, stone, .18);
      }
      for (const y of [108.8, 110.2, 112.6]) m.panel(face, 0, y, face.length + .32, .58, .82, pale);
    }
    m.mass(footprint(tower.p, .92), 112, 115, lintel);
  }
  m.finish();
}

function bankOfChina(scene, building) {
  const m = makeModel(scene, 'Bank of China Tower, Garden Road', terrainHeight(...center(building.p)));
  const p = building.p;
  const steel = 0xc5d7da, podium = 0xb6bbb9, tint = [0x52778d, 0x416176, 0x698e9e, 0x35576d];
  m.mass(p, sidewalk, 19, podium);
  for (const face of edges(p)) {
    windows(m, face, 2, 17, 6.2, 4.85, steel, [0x223039, 0x303b45], .75, .83);
    m.panel(face, 0, 18.5, face.length, 1.6, .42, steel);
  }
  const [x, z] = center(p);
  const base = 19;
  const inner = footprint(p, .985);
  function strut(a, b, ya, yb, width) {
    m.beam([a[0], ya, a[1]], [b[0], yb, b[1]], width, steel);
  }
  function climb(a, b, ah, bh, color) {
    const startA = [a[0], base, a[1]], startB = [b[0], base, b[1]];
    const topA = [a[0], ah, a[1]], topB = [b[0], bh, b[1]];
    m.surface([startA, startB, topA, startB, topB, topA], color);
    strut(a, a, base, ah, 1.20);
    strut(b, b, base, bh, 1.20);
    strut(a, b, ah, bh, 1.05);
    const span = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let j = 1; j < span / 1.9; j++) {
      const f = j / Math.round(span / 1.9);
      if (f >= 1) break;
      const pane = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      m.beam([pane[0], base, pane[1]], [pane[0], ah + (bh - ah) * f, pane[1]], .078, 0x9fb5bc);
    }
    for (let y = base + 3.7; y < Math.max(ah, bh); y += 3.7) {
      const f = Math.max(0, Math.min(1, (y - ah) / (bh - ah)));
      const pane = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      const low = y <= Math.min(ah, bh);
      const rowA = low || ah > bh ? a : pane;
      const rowB = low || ah < bh ? b : pane;
      m.beam([rowA[0], y, rowA[1]], [rowB[0], y, rowB[1]], .09, 0x9fb5bc);
    }
  }

  // The prism roofs step up around the tower and slope toward the structural spine.
  const top = [[165, 119, 183], [211, 169, 231], [270, 227, 267], [315, 283, 315]];
  const apex = [x, z];
  for (let i = 0; i < 4; i++) {
    const a = inner[i], b = inner[(i + 1) % 4], [ah, bh, ch] = top[i];
    climb(a, b, ah, bh, tint[i]);
    climb(b, apex, bh, ch, tint[(i + 1) % 4]);
    climb(apex, a, ch, ah, tint[(i + 2) % 4]);
    m.surface([[a[0], ah, a[1]], [b[0], bh, b[1]], [x, ch, z]], 0x8f9fa3);
    const maxBand = Math.min(ah, bh);
    for (let y = base; y + 35 < maxBand; y += 61) {
      const high = Math.min(y + 61, maxBand);
      strut(a, b, y, high, .94);
      strut(b, a, y, high, .94);
    }
  }

  // Braces continue across the tall exposed slices and frame the two aerials.
  for (const point of [inner[3], apex]) {
    m.mesh(new THREE.CylinderGeometry(.15, .32, 47, 8), steel, point[0], 338.50, point[1]);
    m.mesh(new THREE.CylinderGeometry(.12, .13, 5, 8), steel, point[0], 364.50, point[1]);
  }
  for (const [a, b, low, high] of [[inner[3], apex, 240, 298], [inner[0], apex, 242, 305], [inner[2], apex, 190, 246]]) {
    strut(a, b, low, high, .90);
    strut(b, a, low, high, .90);
  }
  m.finish();
}

function hsbc(scene, building) {
  const m = makeModel(scene, 'HSBC Main Building, Queen’s Road Central',
    terrainHeight(...framePoint(faceToward(building.p, 0, -1), 0)));
  const p = [[-1102.08, 3254.91], [-1039.13, 3271.34], [-1053.50, 3326.16], [-1116.48, 3310.02]]
    .map(([x, z]) => building.p.reduce((best, point) =>
      Math.hypot(point[0] - x, point[1] - z) < Math.hypot(best[0] - x, best[1] - z) ? point : best));
  const front = faceToward(p, 0, -1), back = faceToward(p, 0, 1);
  const steel = 0xc3c8c8, pale = 0xd6dad9, dark = 0x343e42, glass = 0x4e727d;
  const mids = footprint(p, .83);
  const frontGlass = faceToward(mids, 0, -1);
  const rearGlass = faceToward(mids, 0, 1);
  m.mass(footprint(p, .92), .02, .65, 0xa4a3a0);
  m.mass(mids, 13.2, 151, glass);
  m.mass(footprint(p, .63), 151, 166, glass);
  m.mass(footprint(p, .53), 166, 176.4, glass);
  for (const face of [frontGlass, rearGlass]) {
    for (let y = 15; y < 151; y += 3.65) {
      m.panel(face, 0, y, face.length, .48, .20, 0xa4adb1);
      if (Math.round(y / 3.65) % 4 === 0) m.panel(face, 0, y - .87, face.length, .43, .14, dark);
    }
    for (let i = -15; i <= 15; i++) m.panel(face, i * face.length / 32, 82.1, .12, 137.5, .16, steel);
  }
  for (const face of [front, back]) {
    const half = face.length / 2;
    const mastOffset = half * .62;
    for (const offset of [-mastOffset, mastOffset]) {
      m.panel(face, offset, 80.5, 4.4, 160, 5.2, steel, -2.6);
      m.panel(face, offset - 2.05, 81, .44, 160, .38, pale, 2.63);
      m.panel(face, offset + 2.05, 81, .44, 160, .38, pale, 2.63);
      for (let level = 10; level < 158; level += 4.9) {
        m.panel(face, offset, level, 3.03, 2.81, .12, dark, 2.63);
        m.panel(face, offset, level + 1.47, 3.32, .33, .56, pale, 2.67);
      }
      for (let level = 36; level < 156; level += 30) {
        m.panel(face, offset, level, 5.15, 1.62, 6.95, pale, -3);
      }
    }
    for (const y of [34, 63, 93, 122, 151]) {
      const [cx, cz] = framePoint(face, 0, 2.85);
      const left = framePoint(face, -mastOffset, 2.85);
      const right = framePoint(face, mastOffset, 2.85);
      m.beam([left[0], y + 7, left[1]], [cx, y, cz], 1.15, pale);
      m.beam([right[0], y + 7, right[1]], [cx, y, cz], 1.15, pale);
      m.beam([left[0], y - .6, left[1]], [right[0], y - .6, right[1]], .60, steel);
    }
    for (const offset of [-half * .80, half * .80]) {
      m.panel(face, offset, 58.1, half * .27, 112, 3.2, steel, -3.4);
      for (let y = 15; y < 114; y += 4.1) m.panel(face, offset, y, half * .25, .10, .06, dark, -.17);
    }
  }
  for (const face of edges(mids).filter(edge => edge.length < 50)) {
    for (let y = 16; y < 146; y += 3.65) m.panel(face, 0, y, face.length, .46, .27, steel);
  }
  m.sign(frontGlass, 0, 14.65, 10.5, 2.08, '#426471', '#ffffff', ['◆ HSBC'], .28);
  for (const offset of [-8.5, 8.5]) {
    const lower = framePoint(front, offset, -3);
    const upper = framePoint(front, offset, -25);
    m.beam([lower[0], .8, lower[1]], [upper[0], 13.0, upper[1]], 2.5, steel);
  }
  m.finish();
}

function court(scene, building) {
  const m = makeModel(scene, 'Court of Final Appeal, Jackson Road',
    terrainHeight(...framePoint(faceToward(building.p, -1, 0), 0)));
  const p = building.p, [x, z] = center(p);
  const stone = 0xc4b6a3, trim = 0xe4d7be, recess = 0x343330, roof = 0x4a413c;
  m.mass(p, sidewalk, 12.4, stone);
  m.mass(footprint(p, 1.018), 12.2, 13.34, trim);
  const street = faceToward(p, -1, 0);
  const long = 69.5, short = 38.0;
  const local = (side, depth, height) => {
    const [px, pz] = framePoint({ ...street, x, z }, side, depth);
    return [px, height, pz];
  };
  const a = local(-long / 2, -short / 2, 13.55), b = local(long / 2, -short / 2, 13.55);
  const c = local(long / 2, short / 2, 13.55), d = local(-long / 2, short / 2, 13.55);
  const ridgeA = local(-22, 0, 18.3), ridgeB = local(22, 0, 18.3);
  m.surface([a, b, ridgeA, b, ridgeB, ridgeA, b, c, ridgeB, c, d, ridgeB, d, ridgeA, ridgeB, d, a, ridgeA], roof);
  for (const face of edges(p)) {
    const count = Math.max(2, Math.round(face.length / 4.8));
    const span = face.length / count;
    for (let i = 0; i < count; i++) {
      const offset = (i + .5 - count / 2) * span;
      arches(m, face, offset, .53, span * .64, 3.75, span * .30, trim, recess);
      arches(m, face, offset, 7.0, span * .62, 2.64, span * .26, trim, recess);
      const [cx, cz] = framePoint(face, offset - span / 2, .43);
      m.mesh(new THREE.CylinderGeometry(.34, .42, 5.02, 12), trim, cx, 9.73, cz);
      m.panel(face, offset - span / 2, 7.23, .91, .23, .88, trim);
      m.panel(face, offset - span / 2, 12.25, .99, .28, .90, trim);
      for (let j = 0; j < 7; j++) m.panel(face, offset + (j - 3) * span / 8, 7.52, .12, .76, .22, trim, .14);
    }
    for (const y of [.53, 6.72, 7.12, 8.0, 12.42, 13.13]) m.panel(face, 0, y, face.length + .25, .23, .38, trim);
  }
  const gable = { ...street, x: x + street.nx * (short / 2 + .51), z: z + street.nz * (short / 2 + .51) };
  const [ax, az] = framePoint(gable, -11), [bx, bz] = framePoint(gable, 11);
  m.surface([[ax, 13.1, az], [bx, 13.1, bz], [gable.x, 16.9, gable.z]], stone);
  m.beam([ax, 13.1, az], [gable.x, 16.9, gable.z], .44, trim);
  m.beam([bx, 13.1, bz], [gable.x, 16.9, gable.z], .44, trim);
  m.mesh(new THREE.CylinderGeometry(5.25, 5.55, 3.5, 24), stone, x, 18.8, z);
  for (let i = 0; i < 16; i++) {
    const a = Math.PI * i / 8;
    m.mesh(new THREE.CylinderGeometry(.18, .22, 2.51, 8), trim, x + Math.cos(a) * 5.36, 19.0, z + Math.sin(a) * 5.36);
  }
  const dome = m.mesh(new THREE.SphereGeometry(5.35, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xa99982, x, 20.5, z);
  dome.scale.y = 1.19;
  m.mesh(new THREE.CylinderGeometry(.60, .84, 2.1, 12), trim, x, 27.4, z);
  m.mesh(new THREE.SphereGeometry(.58, 12, 8), roof, x, 28.67, z);
  m.finish();
}

function sogo(scene, building) {
  const m = makeModel(scene, 'SOGO East Point Centre, Causeway Bay',
    terrainHeight(...framePoint(faceToward(building.p, 0, 1), 0)));
  const front = faceToward(building.p, 0, 1);
  const side = faceToward(building.p, 1, 0);
  const cream = 0xe6e4dd, silver = 0xbfc4c4;
  const brightTile = [], dimTile = [];
  m.mass(building.p, sidewalk, 77, cream);
  for (const face of edges(building.p)) {
    if (face.length < 2) continue;
    windows(m, face, 34, 74.5, 3.64, 2.6, 0x8e9296, [0x8da6b4, 0x53748e, 0x55728a, 0x6e899e], .91, .75);
    const count = Math.max(1, Math.round(face.length / 2.45));
    for (let y = 8; y < 33; y += 2.26) {
      for (let i = 0; i < count; i++) {
        const offset = ((i + .5) / count - .5) * face.length;
        const [x, z] = framePoint(face, offset, .044);
        const [lx, lz] = framePoint(face, offset - .93, .014);
        const [rx, rz] = framePoint(face, offset + .93, .014);
        brightTile.push([lx, y, lz], [x, y + .83, z], [rx, y, rz]);
        dimTile.push([lx, y, lz], [rx, y, rz], [x, y - .83, z]);
      }
    }
    for (let i = 0; i < count; i++) {
      const offset = ((i + .5) / count - .5) * face.length;
      m.panel(face, offset, 2.8, Math.max(.2, face.length / count - .16), 5.25, .07, i % 3 === 1 ? 0x645b50 : 0x293338, 0, true);
      if (face.length > 10) {
        m.panel(face, offset, 4.81, face.length / count - .24, .11, .12, 0xffefcf, .1, true)
        m.panel(face, offset, 3.41, face.length / count - .24, .095, .12, silver, .09, true)
        m.panel(face, offset, 2.37, .053, 2.04, .13, silver, .1, true)
        m.panel(face, offset-.13, 1.65, .07, .84, .2, 0xeac797, .12, true)
      }
      m.panel(face, offset, 1.0, Math.max(.2, face.length / count - .30), .67, .09, i % 3 === 1 ? 0x928e71 : 0x646c67, .08, true);
    }
    m.panel(face, 0, 5.65, face.length + .25, .60, 1.60, cream);
    m.panel(face, 0, 74.7, face.length, 1.4, .28, silver);
  }
  for (const [face, offset, width] of [[front, front.length / 2 - 7.2, 12.4], [side, -side.length / 2 + 6.3, 10.5]]) {
    m.panel(face, offset, 7.85, width + 1, 4.35, .80, cream);
    m.sign(face, offset, 7.92, width, 3.68, '#e1e0db', '#087caf', ['SOGO', '崇 光'], .84);
  }
  m.surface(brightTile, 0xeff0e9);
  m.surface(dimTile, 0xd1d1c9);
  const screenOffset = 25.8;
  m.panel(front, screenOffset, 17.4, 16.5, 17.3, .53, 0x242934);
  m.sign(front, screenOffset, 17.4, 16.05, 16.8, '#1d4449', '#f3d5b4', ['SOGO', 'CAUSEWAY BAY'], .56);
  m.finish();
}

function argyle(scene, southern, northern, podiums) {
  const m = makeModel(scene, 'Argyle Centre, Nathan Road and Argyle Street',
    terrainHeight(...framePoint(faceToward(southern.p, -1, 0), 0)));
  const glass = 0x3c565d, stone = 0xa89b8e, cream = 0xc9bdae;
  for (const building of [southern, northern].filter(Boolean)) {
    m.mass(building.p, 13.1, building.h, glass);
    for (const face of edges(building.p)) {
      if (face.length < 1.7) continue;
      windows(m, face, 13.4, building.h - 1.45, 3.36, 2.06, 0x242d32, [0x74929a, 0x557982, 0x557077, 0x6d8a91], .91, .90);
      for (const y of [14, 20.8, building.h - .68]) m.panel(face, 0, y, face.length, .38, .18, 0x6b7577);
    }
  }
  for (const building of podiums) {
    m.mass(building.p, sidewalk, 13.2, stone);
    for (const face of edges(building.p)) {
      const count = Math.max(2, Math.round(face.length / 3.45));
      for (let i = 0; i < count; i++) {
        const offset = ((i + .5) / count - .5) * face.length;
        const width = face.length / count * .91;
        m.panel(face, offset, 2.1, width, 3.77, .06, [0x665744, 0x615a43, 0x263e46, 0x322620][i % 4], 0, true);
        m.panel(face, offset, 3.67, width, .65, .25, [0x84703e, 0x696a51, 0x4a495a, 0x5c3437][i % 4], 0, true);
      }
      m.panel(face, 0, 4.32, face.length + .15, .54, 1.2, cream);
      if (face.nx < -.6 || face.nz > .7) {
        m.panel(face, 0, 8.79, face.length * .84, 7.12, .22, 0x434040);
        m.sign(face, 0, 8.83, face.length * .80, 6.86, '#cec1ac', '#3d3230', ['旺 角 中 心', 'ARGYLE CENTRE'], .25);
        m.sign(face, 0, 4.32, face.length * .65, .41, '#654b3c', '#ede2cf', ['旺角中心   ARGYLE CENTRE'], 1.22);
      }
    }
  }
  m.finish();
}

// 700 Nathan Road occupies the block between Fife Street and Mong Kok Road.
// The podium and tower are missing from the clipped map footprint layer.
function nathanPodium(scene){
 const p=[[-71.5,-1144.5],[-80.6,-1194.0],[-42,-1201.2],[-32.4,-1152.3]]
 const base=terrainHeight(-72,-1146)
 const m=makeModel(scene,'700 Nathan Road · T.O.P',base)
 const tower=footprint(p,.81)
 m.mass(footprint(p,.925),0,5,0x252629)
 m.mass(p,4.8,22.6,0x343137)
 m.mass(tower,22.5,79.5,0x344b60)
 for(const face of edges(tower)){
  windows(m,face,22.65,79.2,3.76,2.02,0x1d2d37,[0x6c99bf,0x789db1,0x567fa6,0x88aeca,0x47729a],.96,.94)
  for(let i=0;i<15;i++)m.panel(face,0,22.7+3.76*i,face.length,.22,.15,0x152836)
 }
 const palette=[0x8f3929,0xbb4a29,0xc47243,0xe2ae72,0xb8a289,0xe6d6b1,0x363637,0x292c31]
 for(const face of edges(p)){
  const length=face.length,n=Math.round(length/1.65),bay=length/n
  for(let j=0;j<n;j++){
   const u=(j+.5)*bay-length/2
   if(j%3===1)m.panel(face,u,2.52,.42,5.1,.48,0x393739,-.39,true)
   for(let row=0;row<10;row++){
    const v=(Math.sin(j*71.3+row*133.5)*12345.6)%1
    const k=Math.max(0,Math.min(5,Math.floor(row*.59+v*2.45)))
    const shade=row<3+v*1.9||v>.86?6+(j+row)%2:k
    m.panel(face,u,5.94+row*1.74,bay-.045,1.68,.09,palette[shade])
   }
  }
  m.panel(face,0,5.02,length,.44,.74,0xcdc6b7)
  if(face.nx<-.7){
   const display = length*.353
   m.panel(face,display,17.75,10.45,6.07,.59,0x25282a,.08)
   m.panel(face,display,17.75,9.96,5.60,.13,0x34383b,.69)
   m.panel(face,display+3.46,18.37,1.9,3.04,.03,0x3d454d,.82)
   const x = length*.11, y = 17.89
   function stroke(points) {
    for(let i=1;i<points.length;i++){
     const point = ([u,v], depth) => {
      const [X,Z]=framePoint(face,x+u,depth)
      return [X,y+v,Z]
     }
     m.beam(point(points[i-1],.36),point(points[i],.36),.37,0x812f4b)
     m.beam(point(points[i-1],.55),point(points[i],.55),.16,0xe6a65c)
    }
   }
   stroke([[-4,1.23],[-1.91,1.23]])
   stroke([[-2.97,1.23],[-2.97,-1.33]])
   stroke(Array.from({length:17},(_,i)=>[Math.cos(i*Math.PI/8)*1.13,Math.sin(i*Math.PI/8)*1.27]))
   stroke([[2.15,-1.25],[2.15,1.24],[3.17,1.24],[3.65,.99],[3.77,.55],[3.58,.11],[3.12,-.03],[2.15,-.03]])
   for(const offset of [-1.60,1.65])m.panel(face,x+offset,y-1.19,.20,.21,.13,0xe7a667,.47)
   m.panel(face,x,y-1.70,8.35,.065,.06,0x282327,.11)
   const board= -length*.215, boardY=8.65
   m.panel(face,board,boardY,13.6,5.77,.22,0xc2c6c2,.10)
   m.sign(face,board+3.05,boardY,7.25,5.49,'#ccd0cc','#3b494d',['樓 上','FOOD MARKET'],.38)
   for(const [ring,color] of [0x924f53,0xbb7762,0xd6a778,0xd7b25f,0x9ba05c,0x716a8d,0xe7dfce].entries()){
    const radius=4.27-ring*.52
    for(let i=0;i<20;i++){
     const a=(i+.5)*Math.PI/20
     const u=board-2.68+Math.cos(a)*radius*.70
     const v=boardY-2.64+Math.sin(a)*radius
     m.panel(face,u,v,.28,.32,.05,color,.40)
    }
   }
  }
 }
 for(let j=0;j<11;j++){
  const z=-1143-j*3.2,x=-86.63-(j*3.2)*.187,y=terrainHeight(x,z)-base
  m.block(x,y+.13,z,.71,.27,3.15,0xb5ad97,.18)
  for(let i=0;i<4;i++){
   const dz=(i-1.5)*.74
   m.mesh(new THREE.IcosahedronGeometry(.39,1),[0x64774a,0x657c4c,0x516944][(j+i)%3],x+dz*.187,y+.42,z+dz)
  }
 }
 m.finish()
}

export function landmarks(scene, data) {
  nathanPodium(scene);
  const omit = new Set();
  function named(name) {
    return data.buildings.find(building => building.name === name);
  }
  function near(x, z, test) {
    return data.buildings.find(building => {
      if (!test(building)) return false;
      const [cx, cz] = center(building.p);
      return Math.hypot(x - cx, z - cz) < 2.3;
    });
  }

  for (const [name, render, replace] of [
    ['Tsim Sha Tsui Clock Tower', clockTower, true],
    ['Chungking Mansions', chungking, false],
    ['Bank of China Tower', bankOfChina, true],
    ['HSBC Main Building', hsbc, true],
    ['The Court of Final Appeal', court, true],
    ['East Point Centre', sogo, true],
  ]) {
    const building = named(name);
    if (building) {
      render(scene, building);
      if (replace) omit.add(building);
    }
  }

  const hotel = near(184, 1649, building => building.type === 'hotel' && building.h === 40);
  const hotelTower = near(181, 1618, building => building.type === 'hotel' && building.h === 115);
  if (hotel) {
    peninsula(scene, hotel, hotelTower);
    omit.add(hotel);
    if (hotelTower) omit.add(hotelTower);
  }

  const argyleSouth = near(-48, -1067, building => building.h === 71.5);
  const argyleNorth = near(-54, -1093, building => building.h === 65);
  const argylePodiums = [
    near(-47, -1067, building => building.h === 13),
    near(-52, -1092, building => building.h === 13),
  ].filter(Boolean);
  if (argyleSouth && argylePodiums.length) {
    argyle(scene, argyleSouth, argyleNorth, argylePodiums);
    for (const building of [argyleSouth, argyleNorth, ...argylePodiums].filter(Boolean)) omit.add(building);
  }
  return omit;
}
