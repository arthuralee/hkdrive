import {signContext} from './mobile-profile.js'
import {fixture,bindRange} from './breakaway.js'
import * as THREE from 'three';
import { height as terrainHeight } from './elevation.js';
import { deckJoints, deckSpan, sections } from './deck-joins.js';

const SIDEWALK = 0.135;
const TILE = 128;
const CELL = 32;
const STEEL = 0x8b9696;
const DARK_STEEL = 0x414e50;
const CONCRETE = 0xa9a9a0;
const GREEN_GLASS = 0x477867;
const FONT = 'Arial, "Noto Sans CJK TC", "PingFang TC", sans-serif';
const MAJOR = /^(primary|secondary|trunk)(?:_link)?$/;
// The core bridge extract predates inclusion of the mapped stair ways.
const HUNG_HOM_STAIRS = new Map([
  ['1087.46,721.69', {id: 85404031, covered: 'yes', p: [[1085.21, 724.42], [1074.92, 736.81]]}],
  ['1122.52,723.01', {id: 496436722, covered: 'yes', p: [[1118.01, 745.42], [1114.48, 763.94]]}],
  ['1134.53,723.31', {id: 1095134853, covered: 'yes', p: [[1134.13, 726.91], [1131.68, 742.56]]}],
  ['1153.12,724.18', {id: 769116981, p: [[1153.18, 722.78], [1154.15, 702.08]]}],
]);
const STATIONS = [
  ['Sham Shui Po', '深水埗', -785, -2292], ['Prince Edward', '太子', -175, -1601],
  ['Mong Kok', '旺角', -69, -1057], ['Mong Kok East', '旺角東', 272, -1330],
  ['Olympic', '奧運', -1005, -867], ['Yau Ma Tei', '油麻地', 57, -334],
  ['Jordan', '佐敦', 172, 558], ['Tsim Sha Tsui', '尖沙咀', 240, 1373],
  ['East Tsim Sha Tsui', '尖東', 449, 1535], ['Kowloon', '九龍', -865, 562],
  ['Austin', '柯士甸', -350, 638], ['Hung Hom', '紅磡', 1262, 786],
  ['Ho Man Tin', '何文田', 1303, 69], ['To Kwa Wan', '土瓜灣', 1818, -772],
  ['Whampoa', '黃埔', 2013, 561], ['Nam Cheong', '南昌', -1699, -1801],
  ['Shek Kip Mei', '石硤尾', -115, -2425], ['Sung Wong Toi', '宋皇臺', 2171, -1751],
  ['Kennedy Town', '堅尼地城', -4288, 3187], ['HKU', '香港大學', -3554, 2882],
  ['Sai Ying Pun', '西營盤', -2819, 2720], ['Sheung Wan', '上環', -1788, 2570],
  ['Hong Kong', '香港', -1289, 2911], ['Central', '中環', -1142, 3134],
  ['Admiralty', '金鐘', -506, 3432], ['Wan Chai', '灣仔', 295, 3590],
  ['Exhibition Centre', '會展', 586, 3144], ['Causeway Bay', '銅鑼灣', 1374, 3319],
  ['Tin Hau', '天后', 2258, 3070], ['Fortress Hill', '炮台山', 2402, 2485],
  ['North Point', '北角', 3169, 2114], ['Quarry Bay', '鰂魚涌', 4018, 2418],
  ['Tai Koo', '太古', 4773, 2809], ['Sai Wan Ho', '西灣河', 5388, 3142],
  ['Shau Kei Wan', '筲箕灣', 6068, 3426], ['Heng Fa Chuen', '杏花邨', 7183, 3691],
  ['Chai Wan', '柴灣', 6917, 5027], ['Ocean Park', '海洋公園', 445, 6805],
  ['Wong Chuk Hang', '黃竹坑', -256, 6881], ['Lei Tung', '利東', -1450, 7541],
  ['South Horizons', '海怡半島', -2194, 7426],
];
const NATHAN_STOP_NAMES = new Map([
  ['Shantung Street Mong Kok', '旺角山東街'], ['Nelson Street Mong Kok', '旺角奶路臣街'],
  ['Grand Plaza', '雅蘭中心'], ['Bank Centre', '銀行中心'], ['Mong Kok Station', '旺角站'],
  ['Fife Street Mong Kok', '旺角快富街'], ['Fife Street', '快富街'],
  ['Argyle Centre', '旺角中心'], ['Nelson Street', '奶路臣街'], ['Bute Street Mong Kok', '旺角弼街'],
]);

function gridKey(x, z, size = CELL) {
  return `${Math.floor(x / size)},${Math.floor(z / size)}`;
}

function indexBounds(index, item, minX, minZ, maxX, maxZ) {
  for (let x = Math.floor(minX / CELL); x <= Math.floor(maxX / CELL); x++) {
    for (let z = Math.floor(minZ / CELL); z <= Math.floor(maxZ / CELL); z++) {
      const key = `${x},${z}`;
      if (!index.has(key)) index.set(key, []);
      index.get(key).push(item);
    }
  }
}

function mapGeometry(roads, buildings, net) {
  const edges = new Map(), footprints = new Map(), deckSections = new WeakMap();
  const joints = net && deckJoints(net);
  for (const road of roads) {
    if (!(road.w > 2) || road.tunnel) continue;
    for (let i = 1; i < road.p.length; i++) {
      const [x, z] = road.p[i - 1], [bX, bZ] = road.p[i];
      const length = Math.hypot(bX - x, bZ - z);
      if (length < 0.06) continue;
      const edge = {x, z, length, dx: (bX - x) / length, dz: (bZ - z) / length,
        y:road.y?.[i-1],end:road.y?.[i],half: road.w / 2, kind: road.kind, name: road.en || road.name, zh: road.zh};
      if (road.deck && edge.name && joints) {
        edge.deckSurface = () => {
          if (!deckSections.has(road)) deckSections.set(road, sections(road, net, joints));
          return deckSpan(road, i, deckSections.get(road));
        };
      }
      const pad = edge.half + 20;
      indexBounds(edges, edge, Math.min(x, bX) - pad, Math.min(z, bZ) - pad,
        Math.max(x, bX) + pad, Math.max(z, bZ) + pad);
    }
  }
  for (const building of buildings) {
    const xs = building.p.map(p => p[0]), zs = building.p.map(p => p[1]);
    indexBounds(footprints, building.p, Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs));
  }

  function insideBuilding(x, z) {
    for (const poly of footprints.get(gridKey(x, z)) || []) {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [aX, aZ] = poly[i], [bX, bZ] = poly[j];
        if ((aZ > z) !== (bZ > z) && x < (bX - aX) * (z - aZ) / (bZ - aZ) + aX) inside = !inside;
      }
      if (inside) return true;
    }
    return false;
  }

  function roadClearance(x, z) {
    let clearance = Infinity;
    for (const e of edges.get(gridKey(x, z)) || []) {
      const along = Math.max(0, Math.min(e.length, (x - e.x) * e.dx + (z - e.z) * e.dz));
      clearance = Math.min(clearance, Math.hypot(x - e.x - along * e.dx, z - e.z - along * e.dz) - e.half);
    }
    return clearance;
  }

  function deckRise(x,z) {
    let rise=0
    for (const e of edges.get(gridKey(x,z))||[]) {
      if(e.y==null)continue
      const t=Math.max(0,Math.min(e.length,(x-e.x)*e.dx+(z-e.z)*e.dz))
      if(Math.hypot(x-e.x-t*e.dx,z-e.z-t*e.dz)<e.half+3.2)
        rise=Math.max(rise,e.y+(e.end-e.y)*t/e.length-terrainHeight(x,z))
    }
    return rise
  }
  function attachedWalk(spans, bridge, width) {
    if (!bridge.name || bridge.covered === 'yes') return;
    function match(p, minAlignment) {
      let best;
      for (const e of edges.get(gridKey(p.x, p.z)) || []) {
        if (!e.deckSurface || e.name !== bridge.name ||
            Math.abs(e.dx * p.dx + e.dz * p.dz) < minAlignment) continue;
        const dx = p.x - e.x, dz = p.z - e.z;
        const t = Math.max(0, Math.min(1, (dx * e.dx + dz * e.dz) / e.length));
        const distance = Math.hypot(dx - e.dx * t * e.length, dz - e.dz * t * e.length);
        if (distance > e.half + 3 || distance >= (best?.distance ?? Infinity)) continue;
        best = {e, t, distance, side: Math.sign(dz * e.dx - dx * e.dz),
          alignment: Math.sign(e.dx * p.dx + e.dz * p.dz)};
      }
      return best;
    }
    let length = 0, parallel = 0, flank = 0;
    for (const span of spans) {
      const count = Math.ceil(span.length / 4);
      const step = span.length / count;
      length += span.length;
      for (let i = 0; i < count; i++) {
        const near = match(at(span, (i + .5) * step, 0), .94);
        if (!near) continue;
        parallel += step;
        flank += near.side * near.alignment * step;
      }
    }
    if (length < 15 || parallel / length < .85 || Math.abs(flank) < parallel * .65) return;
    const surfaces = new Map();
    const side = Math.sign(flank);
    return p => {
      const near = match(p, .78);
      if (!near) return;
      const {e, t, alignment} = near;
      if (!surfaces.has(e)) surfaces.set(e, e.deckSurface());
      const atDeck = surfaces.get(e), sign = side * alignment, offset = sign * (e.half + .34);
      const [x, y, z] = atDeck(t, offset), [ox,,oz] = atDeck(t, offset + sign);
      const scale = (width / 2 - .04) / Math.hypot(ox - x, oz - z);
      return [x + (ox - x) * scale, z + (oz - z) * scale, y + SIDEWALK];
    };
  }
  function curb(x, z, maxDistance) {
    const candidates = [];
    for (const e of edges.get(gridKey(x, z)) || []) {
      const along = Math.max(0, Math.min(e.length, (x - e.x) * e.dx + (z - e.z) * e.dz));
      const px = e.x + along * e.dx, pz = e.z + along * e.dz;
      const side = Math.sign((z - pz) * e.dx - (x - px) * e.dz) || 1;
      const nx = -e.dz * side, nz = e.dx * side;
      const distance = Math.hypot(x - px, z - pz) - e.half;
      if (distance > maxDistance || distance < -5) continue;
      const position = {x: px + nx * (e.half + 0.6), z: pz + nz * (e.half + 0.6), dx: e.dx * side, dz: e.dz * side};
      const score = Math.hypot(x - position.x, z - position.z) + (MAJOR.test(e.kind) ? 0 : 1.4);
      candidates.push({...position, edge: e, score});
    }
    candidates.sort((a, b) => a.score - b.score);
    return candidates.find(p => roadClearance(p.x, p.z) > 0.19 && !insideBuilding(p.x, p.z));
  }

  function free(p, length = 0, width = 0) {
    for (const along of [-length / 2, 0, length / 2]) {
      for (const across of [-width / 2, width / 2]) {
        const q = at(p, along, across);
        if (roadClearance(q.x, q.z) < 0.16 || insideBuilding(q.x, q.z)) return false;
      }
    }
    return true;
  }
  return {curb, deckRise, attachedWalk, roadClearance, insideBuilding, free};
}

function at(p, along, across) {
  return {...p, x: p.x + p.dx * along - p.dz * across, z: p.z + p.dz * along + p.dx * across};
}

function grade(p) {
  return terrainHeight(p.x, p.z);
}

function atElevation(art, base) {
  return {
    box: (p, y, ...args) => art.box(p, base + y, ...args),
    sign: (p, y, ...args) => art.sign(p, base + y, ...args),
  };
}

function foundation(art, p, length, width, top, color) {
  const bottom = Math.min(top, ...[-1, 0, 1].flatMap(x =>
    [-1, 0, 1].map(z => grade(at(p, x * length / 2, z * width / 2)) - .35)));
  art.box(p, (bottom + top) / 2, length, top - bottom, width, color);
}

function direction(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return {x: a[0], z: a[1], dx: (b[0] - a[0]) / length, dz: (b[1] - a[1]) / length, length};
}

function signAtlas() {
  const pages = [], signs = new Map();
  const size = 1024;
  function add(key, w, h, paint) {
    if (signs.has(key)) return signs.get(key);
    let page = pages.at(-1);
    if (page && page.x + w + 2 > size) {
      page.x = 2;
      page.y += page.row;
      page.row = 0;
    }
    if (!page || page.y + h + 2 > size) {
      const canvas = document.createElement('canvas');
      const ctx = signContext(canvas, size, size, .375);
      const map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 4;
      page = {c: ctx, x: 2, y: 2, row: 0,
        material: new THREE.MeshBasicMaterial({map, alphaTest: 0.42, toneMapped: false})};
      pages.push(page);
    }
    const {x, y, c} = page;
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    paint(c, w, h);
    c.restore();
    const entry = {material: page.material, u: (x + 0.5) / size, v: 1 - (y + h - 0.5) / size,
      U: (x + w - 0.5) / size, V: 1 - (y + 0.5) / size};
    signs.set(key, entry);
    page.x += w + 4;
    page.row = Math.max(page.row, h + 4);
    return entry;
  }
  return add;
}

function roundel(c, x, y, r) {
  c.save();
  c.translate(x, y);
  c.scale(r, r);
  c.fillStyle = '#ba172b';
  c.beginPath();
  c.arc(0, 0, 1, 0, Math.PI * 2);
  c.fill();
  c.lineWidth = 0.13;
  c.lineCap = 'round';
  c.strokeStyle = 'white';
  c.beginPath();
  c.moveTo(0, -0.68);
  c.lineTo(0, 0.68);
  c.moveTo(-0.51, -0.53);
  c.bezierCurveTo(-0.53, -0.19, -0.21, -0.12, 0, -0.12);
  c.bezierCurveTo(0.21, -0.12, 0.53, -0.19, 0.51, -0.53);
  c.moveTo(-0.51, 0.53);
  c.bezierCurveTo(-0.53, 0.19, -0.21, 0.12, 0, 0.12);
  c.bezierCurveTo(0.21, 0.12, 0.53, 0.19, 0.51, 0.53);
  c.stroke();
  c.restore();
}

function label(c, value, x, y, maxWidth, size, weight = 600) {
  c.font = `${weight} ${size}px ${FONT}`;
  c.fillText(value, x, y, maxWidth);
}

function stationSign(add, en, zh, ref) {
  return add(`mtr:${en}:${ref}`, 256, 64, c => {
    c.fillStyle = '#30363c';
    c.fillRect(0, 0, 256, 64);
    c.fillStyle = '#51595e';
    c.fillRect(0, 59, 256, 5);
    roundel(c, 31, 32, 21);
    c.fillStyle = '#f3f5f7';
    label(c, zh, 61, 29, ref ? 123 : 179, 22);
    label(c, en, 61, 48, ref ? 123 : 179, 16);
    if (!ref) return;
    c.fillStyle = '#178653';
    c.fillRect(188, 9, 23, 46);
    c.fillStyle = '#f7fcf6';
    label(c, '出口', 189, 28, 20, 12);
    label(c, 'EXIT', 191, 44, 17, 8);
    c.fillStyle = '#267293';
    c.fillRect(214, 9, 38, 46);
    c.fillStyle = '#f7fbff';
    label(c, ref, 218, 44, 30, 29, 700);
  });
}

function busSign(add, stop, citybus, nathan) {
  const en = stop.name || 'Bus Stop';
  const zh = stop.zh || stop['name:zh'] || '巴士站';
  const key = `bus:${citybus}:${en}:${zh}:${nathan}`;
  return add(key, 96, 128, c => {
    c.fillStyle = citybus ? '#ffd439' : '#b51728';
    c.fillRect(0, 0, 96, 128);
    c.fillStyle = citybus ? '#173c75' : '#f9f7ec';
    label(c, citybus ? '城巴 CITYBUS' : '九巴 KMB', 7, 19, 83, 17, 750);
    c.fillStyle = '#f5f2e9';
    c.fillRect(5, 27, 86, 95);
    c.fillStyle = '#16202b';
    label(c, zh, 10, 43, 76, 13);
    label(c, en, 10, 54, 76, 9);
    if (nathan) {
      c.fillStyle = '#4c5558';
      label(c, '彌敦道 Nathan Road', 10, 66, 76, 8);
      c.fillStyle = citybus ? '#e4bb39' : '#ad2734';
      c.fillRect(9,70,78,2);
    }
    const top = nathan ? 76 : 62;
    for (let y = top; y < 115; y += 11) {
      c.fillStyle = y === top ? (citybus ? '#244b76' : '#a32230') : '#575e62';
      c.fillRect(10, y, 16, 6);
      c.fillStyle = '#959da0';
      c.fillRect(31, y, 49, 2);
      c.fillRect(31, y + 4, 34, 1);
    }
  });
}

function nathanKmbFlag(add, stop, platform) {
  return add(`nathan-kmb:${stop.name}:${platform}`, 128, 144, c => {
    c.fillStyle = '#a53049';
    c.beginPath();
    c.ellipse(64,72,62,70,0,0,Math.PI*2);
    c.fill();
    c.fillStyle = '#f5eeee';
    label(c, 'KMB', 43, 26, 42, 16, 800);
    c.fillRect(15, 36, 98, 63);
    const routes = platform ? ['171','N171'] : [];
    for (let i = 0; i < 2; i++) {
      const x=17+i*47;
      c.fillStyle = i ? '#2b5879' : '#a42d46';
      c.fillRect(x,39,45,23);
      c.fillStyle = '#fff9f2';
      if(routes[i])label(c,routes[i],x+2,57,41,21,800);
      c.fillStyle = '#cec7c7';
      c.fillRect(x,65,45,31);
    }
    c.fillStyle = '#f5eeee';
    label(c, stop.zh || '巴士站', 24, 111, 80, 12, 650);
    label(c, stop.name || 'BUS STOP', 22, 123, 84, 8, 700);
  });
}

function middleRoadFlag(add) {
  return add('kmb-middle-road', 128, 160, c => {
    c.fillStyle = '#ad1c36';
    c.beginPath();
    c.arc(64, 62, 59, 0, Math.PI * 2);
    c.fill();
    c.fillRect(9, 127, 110, 31);
    c.fillStyle = '#f7f3ee';
    label(c, '九巴 KMB', 30, 27, 67, 17, 750);
    label(c, 'BUS STOP', 29, 105, 70, 17, 750);
    label(c, '尖沙咀中間道', 23, 139, 84, 11);
    label(c, 'MIDDLE ROAD TSIM SHA TSUI', 17, 153, 95, 8, 750);
    c.fillRect(20, 37, 88, 50);
    c.strokeStyle = '#a7a2a0';
    c.beginPath();
    for (let i = 1; i < 4; i++) {
      c.moveTo(20 + 22 * i, 37);
      c.lineTo(20 + 22 * i, 87);
      c.moveTo(20, 37 + 12.5 * i);
      c.lineTo(108, 37 + 12.5 * i);
    }
    c.stroke();
    c.fillStyle = '#313032';
    label(c, '路線號  ROUTE NOS.', 26, 47, 75, 9, 750);
    for (let y = 54; y < 81; y += 12) {
      for (let x = 26; x < 100; x += 22) c.fillRect(x, y, 10, 5);
    }
  });
}

function batches(group) {
  let item=null
  const tiles = new Map();
  const solid = new THREE.MeshLambertMaterial();
  const glass = new THREE.MeshLambertMaterial({transparent: true, opacity: 0.39, depthWrite: false});
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const dummy = new THREE.Object3D(), color = new THREE.Color();

  function tile(p) {
    const key = gridKey(p.x, p.z, TILE);
    if (!tiles.has(key)) tiles.set(key, {x: (Math.floor(p.x / TILE) + 0.5) * TILE,
      z: (Math.floor(p.z / TILE) + 0.5) * TILE, boxes: new Map(), faces: new Map()});
    return tiles.get(key);
  }

  function box(p, y, length, height, width, hex, transparent = false, roll = 0, pitch = 0) {
    const t = tile(p), material = transparent ? glass : solid;
    if (!t.boxes.has(material)) t.boxes.set(material, []);
    t.boxes.get(material).push({p, y, length, height, width, hex, roll, pitch,item});
  }

  function beam(a, y1, b, y2, thickness, hex, width = thickness) {
    const d = direction([a.x, a.z], [b.x, b.z]);
    if (d.length < 0.025) return;
    box(at(d, d.length / 2, 0), (y1 + y2) / 2, Math.hypot(d.length, y2 - y1), thickness, width,
      hex, false, 0, Math.atan2(y2 - y1, d.length));
  }

  function sign(p, y, w, h, entry, flip = false, pitch = 0) {
    const t = tile(p);
    if (!t.faces.has(entry.material)) t.faces.set(entry.material, {pos: [], uv: []});
    const {pos, uv} = t.faces.get(entry.material);
    const a = at(p, (flip ? 1 : -1) * w / 2, 0), b = at(p, (flip ? -1 : 1) * w / 2, 0);
    const rise = (flip ? -1 : 1) * w / 2 * Math.tan(pitch);
    const left = [a.x, y - h / 2 - rise, a.z], right = [b.x, y - h / 2 + rise, b.z];
    const topLeft = [a.x, y + h / 2 - rise, a.z], topRight = [b.x, y + h / 2 + rise, b.z];
    if(item)(t.faces.get(entry.material).spans??=[]).push([item,pos.length/3])
    pos.push(...left, ...right, ...topRight, ...left, ...topRight, ...topLeft);
    const {u, v, U, V} = entry;
    uv.push(u, v, U, v, U, V, u, v, U, V, u, V);
  }

  function flush() {
    for (const t of tiles.values()) {
      const chunk = new THREE.Group();
      for (const [material, parts] of t.boxes) {
        const mesh = new THREE.InstancedMesh(cube, material, parts.length);
        for (let i = 0; i < parts.length; i++) {
          const {p, y, length, height, width, hex, roll, pitch} = parts[i];
          dummy.position.set(p.x, y, p.z);
          dummy.rotation.set(roll, -Math.atan2(p.dz, p.dx), pitch, 'YZX');
          dummy.scale.set(length, height, width);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
          bindRange(mesh,parts[i].item,i,i+1)
          mesh.setColorAt(i, color.setHex(hex));
        }
        mesh.receiveShadow = material === solid;
        mesh.name="Transit";mesh.userData.solid=true;chunk.add(mesh);
      }
      for (const [material, {pos, uv, spans}] of t.faces) {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        const face = new THREE.Mesh(geometry, material)
        for(const [prop,i] of spans||[])bindRange(face,prop,i,i+6)
        chunk.add(face);
      }
      t.boxes.clear();
      t.faces.clear();
      t.chunk = chunk;
      chunk.visible = false;
      group.add(chunk);
    }
    let lastX = Infinity, lastZ = Infinity;
    return (x, z) => {
      if (Math.abs(lastX - x) < 12 && Math.abs(lastZ - z) < 12) return;
      lastX = x;
      lastZ = z;
      const range = 415 + Math.min(115, Math.max(0, grade({x, z}) - 20));
      for (const t of tiles.values()) t.chunk.visible = Math.abs(x - t.x) < range && Math.abs(z - t.z) < range;
    };
  }
  return {box, beam, sign, flush, mark(value){item=value}};
}

function stationFor(exit, stations) {
  if (exit.z > 1200 && exit.z < 1850 && exit.x > 90 && exit.x < 700) {
    return /^[J-NP-R]/.test(exit.ref) ? ['East Tsim Sha Tsui', '尖東'] : ['Tsim Sha Tsui', '尖沙咀'];
  }
  if (exit.x > -1390 && exit.x < -935 && exit.z > 3000 && exit.z < 3270) return ['Central', '中環'];
  let answer = ['MTR', '港鐵'], distance = 390;
  for (const [en, zh, x, z] of stations) {
    const d = Math.hypot(x - exit.x, z - exit.z);
    if (d < 310 && [exit.station, exit.name].some(name => name === en || name === zh)) return [en, zh];
    if (d < distance) {
      distance = d;
      answer = [en, zh];
    }
  }
  return answer;
}

function canopy(art, p, y, length, width, rise, color, transparent = false, divisions = 5) {
  const interval = width / divisions;
  const profile = x => y + rise * (1 - (2 * x / width) ** 2);
  for (let i = 0; i < divisions; i++) {
    const a = i * interval - width / 2, b = a + interval;
    const left = profile(a), right = profile(b);
    const roll = -Math.atan2(right - left, interval);
    art.box(at(p, 0, (a + b) / 2), (left + right) / 2, length, 0.09,
      Math.hypot(interval, right - left) + 0.025, color, transparent, roll);
  }
}

function statueSquareEntrance(art, p, plaque) {
  const width = 8.25, length = 7.2;
  const concrete = 0xb0afaa;
  const base = grade(at(p, -length / 2, 0));
  foundation(art, p, length, width, base + SIDEWALK, concrete);
  art = atElevation(art, base);
  art.box(p, 3.39, length, 0.52, width, concrete);
  art.box(at(p, length / 2, 0), 1.69, 0.28, 3.38, width, 0x2a3030);
  art.box(p, SIDEWALK + 0.11, length, 0.22, width, 0x6f7571);
  for (const side of [-1, 1]) {
    const wall = at(p, 0, side * (width / 2 - 0.23));
    art.box(wall, 1.68, length, 3.36, 0.46, concrete);
    art.box(at(wall, 0, -side * 0.27), 0.96, length - 0.66, 0.047, 0.050, STEEL);
  }
  for (let i = 0; i < 3; i++) {
    const height = 0.084 * (i + 1);
    art.box(at(p, -length / 2 - 0.9 + i * 0.32, 0), SIDEWALK + height / 2, 0.33, height, width - 0.48, concrete);
  }
  art.box(at(p, -length / 2 - 1.13, 0), SIDEWALK + 0.01, 0.33, 0.02, width - 0.48, 0xd0ad57);
  art.box(at(p, -length / 2 - 2.58, 0.7), SIDEWALK + 0.01, 2.60, 0.02, 0.31, 0xd0ad57);
  const mouth = at(p, -length / 2 - 0.045, 0);
  const facing = {...mouth, dx: -p.dz, dz: p.dx};
  art.box(facing, 3.15, width - 0.85, 0.41, 0.14, DARK_STEEL);
  art.sign(at(facing, 0, 0.078), 3.15, 2.6, 0.40, plaque);
  art.box(at(p, 0, -width / 2), 2.5, 1.75, 0.44, 0.12, DARK_STEEL);
  art.sign(at(p, 0, -width / 2 - 0.065), 2.5, 1.75, 0.438, plaque, true);
}

function entrance(art, atlas, map, exit, stations, registry) {
  const [en, zh] = stationFor(exit, stations);
  const ref = String(exit.ref || '').trim().slice(0, 4);
  const curb = map.curb(exit.x, exit.z, 21);
  if (en === 'Central' && ref === 'K') {
    // The OSM point is at the threshold of the modeled station building.
    const threshold = {x: exit.x, z: exit.z, dx: 0.294, dz: -0.956};
    const p = at(threshold, -4.0, 0);
    if (map.free(p, 7.2, 8.25)) statueSquareEntrance(art, p, stationSign(atlas, en, zh, ref));
    return;
  }
  if (!curb) return;
  const unique = `${en}:${ref}`;
  if (registry.some(e => e.unique === unique && Math.hypot(e.x - exit.x, e.z - exit.z) < 6)) return;
  registry.push({x: exit.x, z: exit.z, unique});

  const plaque = stationSign(atlas, en, zh, ref);
  const marker = atlas('mtr-roundel', 64, 64, c => roundel(c, 32, 32, 29));
  const builtIn = /SOGO|Landmark|iSQUARE|World-Wide House|Alexandra House|Hysan Place|Chater House|Times Square|K11/i.test(exit.destination || exit.name);
  const inside = map.insideBuilding(exit.x, exit.z);
  const markerSite = [at(curb, 0, 0.25), at(curb, 1.4, 0.4), at(curb, -1.4, 0.4), curb]
    .find(p => map.free(p, 0.45, 0.23));
  const anchor = {x: exit.x, z: exit.z, dx: curb.dx, dz: curb.dz};
  let portal;
  for (const [length, width] of [[5.6, 2.7], [4.5, 2.15], [3.4, 1.55]]) {
    if (builtIn || inside || portal) break;
    const sites = [anchor, at(curb, 0, width / 2 + 0.15), at(curb, 1.8, width / 2 + 0.15),
      at(curb, -1.8, width / 2 + 0.15)];
    const p = sites.find(p => Math.hypot(exit.x - p.x, exit.z - p.z) < 6.8 && map.free(p, length, width));
    if (p) portal = {p, length, width};
  }
  if (markerSite) {
    const p = markerSite;
    art.mark(fixture("sign",p,grade(p)+SIDEWALK))
    const markerArt = atElevation(art, grade(p));
    markerArt.box(p, SIDEWALK + 1.39, 0.115, 2.78, 0.105, STEEL);
    markerArt.box(p, SIDEWALK + 0.065, 0.24, 0.13, 0.23, DARK_STEEL);
    markerArt.sign(at(p, 0, 0.065), 2.84, 0.63, 0.63, marker);
    markerArt.sign(at(p, 0, -0.065), 2.84, 0.63, 0.63, marker, true);
    if (!portal) {
      markerArt.box(p, 2.31, 1.16, 0.29, 0.095, DARK_STEEL);
      markerArt.sign(at(p, 0, 0.052), 2.31, 1.15, 0.2875, plaque);
      markerArt.sign(at(p, 0, -0.052), 2.31, 1.15, 0.2875, plaque, true);
    }
    art.mark(null)
  }
  if (!portal) return;

  const {p, length, width} = portal;
  const height = 2.6;
  const argyle = en === 'Mong Kok' && ref === 'D2';
  const stainless = en === 'Mong Kok' || en === 'Tsim Sha Tsui';
  const frame = stainless ? 0xaab1ad : 0x737d75;
  const roof = stainless ? 0x77978e : 0x3d6759;
  const parapet = stainless ? 0x969d9b : 0xa6a498;
  const base = grade(at(p, -length / 2, 0));
  foundation(art, p, length, width, base + SIDEWALK, parapet);
  art = atElevation(art, base);
  art.box(p, SIDEWALK + 0.016, length, 0.032, width, 0x343c3d);
  for (let i = 0; i < 7; i++) {
    const step = at(p, -length * 0.27 + i * length * 0.075, 0);
    art.box(step, SIDEWALK + 0.025, length * 0.072, 0.033, width - 0.27,
      i === 0 ? 0xd1b04c : (i % 2 ? 0x555e5c : 0x616965));
    art.box(at(step, -length * 0.034, 0), SIDEWALK + 0.047, 0.026, 0.008,
      width - 0.28, i === 0 ? 0xf1c44c : 0x9fa39a);
  }
  art.box(at(p, length / 2 - 0.11, 0), 1.13, 0.16, 2.0, width - 0.14, 0x262e30);
  art.box(at(p, -length / 2 - 0.23, 0), SIDEWALK + 0.009, 0.34, 0.018, width * 0.81, 0xb59544);
  for (const side of [-1, 1]) {
    const edge = at(p, 0, side * (width / 2 - 0.08));
    art.box(edge, SIDEWALK + 0.53, length, 1.06, 0.15, parapet);
    art.box(edge, 1.26, length + 0.05, 0.10, 0.2, frame);
    art.box(edge, 1.92, length - 0.22, 1.19, 0.035, GREEN_GLASS, true);
    art.box(edge, height - 0.10, length + 0.1, 0.18, 0.12, frame);
    art.box(at(edge, 0.34, -side * 0.16), 0.98, length * 0.68, 0.037, 0.046, 0xb5b7a8);
    for (const loc of [-0.48, -0.17, 0.17, 0.48]) art.box(at(edge, loc * length, 0), 1.95, 0.075, 1.26, 0.095, frame);
  }
  canopy(art, p, height, length + 0.58, width + 0.47, 0.16, roof, stainless);
  if (argyle) {
    const lip = at(p, -length / 2 - 0.45, 0);
    art.box(lip, height + 0.105, 1.18, 0.22, width + 0.74, 0xb8bab2);
    for (const side of [-1, 1]) {
      const column = at(p, -length / 2 + 0.07, side * (width / 2 - 0.07));
      art.box(column, SIDEWALK + 1.18, 0.29, 2.32, 0.28, 0xaeb2ab);
      art.box(at(column, -0.155, 0), SIDEWALK + 1.24, 0.025, 1.58, 0.045, 0x9a2731);
    }
  }
  const mouth = at(p, -length / 2 - 0.06, 0);
  const facing = {x: mouth.x, z: mouth.z, dx: -p.dz, dz: p.dx};
  art.box(facing, height - 0.15, width, width / 4, 0.11, DARK_STEEL);
  art.sign(at(facing, 0, 0.062), height - 0.15, width, width / 4, plaque);
  const roadSide = at(p, 0, -width / 2);
  const displayWidth = Math.min(length * 0.63, 2.75);
  art.box(roadSide, height - 0.35, displayWidth, displayWidth / 4, 0.12, DARK_STEEL);
  art.sign(at(roadSide, 0, -0.067), height - 0.35, displayWidth, displayWidth / 4, plaque, true);
}

function nearby(sites, p, distance) {
  const ix = Math.floor(p.x / CELL), iz = Math.floor(p.z / CELL);
  for (let x = ix - 1; x <= ix + 1; x++) {
    for (let z = iz - 1; z <= iz + 1; z++) {
      if ((sites.get(`${x},${z}`) || []).some(q => Math.hypot(p.x - q.x, p.z - q.z) < distance)) return true;
    }
  }
  return false;
}

function busStop(art, atlas, map, stop, knownShelters, signs, shelters) {
  const curb = map.curb(stop.x, stop.z, 9);
  if (!curb || nearby(signs, curb, 4.8)) return;
  const p = at(curb, 0, 0.17);
  if (!map.free(p, 0.65, 0.2)) return;
  indexBounds(signs, p, p.x, p.z, p.x, p.z);
  const citybus = /ctb|citybus|城巴|nwfb|新巴/i.test(stop.operator || '') ||
    (!stop.operator && stop.z > 2160);
  const color = citybus ? 0xf0c431 : 0xb71d31;
  const nathan = curb.edge.name === 'Nathan Road' && p.z >= -1275 && p.z <= -780;
  const nathanKmb = nathan && !citybus && !/nlb|嶼巴/i.test(stop.operator || '') && !!stop.name;
  const circular = nathanKmb || !citybus && stop.name === 'Middle Road Tsim Sha Tsui';
  const zh = stop.zh || (nathan ? NATHAN_STOP_NAMES.get(stop.name) :
    curb.edge.name && stop.name?.includes(curb.edge.name) ? curb.edge.zh : undefined);
  const platform = nathanKmb && stop.shelter === 'yes' && Math.abs(stop.z+894.17)<1.5;
  const flag = nathanKmb ? nathanKmbFlag(atlas,{...stop,zh},platform) : circular ? middleRoadFlag(atlas) :
    busSign(atlas, {...stop, zh}, citybus,nathan);
  art.mark(fixture("stop",p,grade(p)+SIDEWALK))
  const stopArt = atElevation(art, grade(p));
  const w = nathanKmb ? .66 : circular ? .76 : nathan ? .47 : .62;
  const h = nathanKmb ? .75 : circular ? .95 : nathan ? .70 : .827;
  const sideMounted=nathan&&!circular;
  const plate = sideMounted ? at(p,.29,0) : p;
  const plateHeight = sideMounted ? 1.94 : 2.17;
  const poleHeight = sideMounted ? 2.16 : nathanKmb ? 1.75 : 2.06;
  const poleColor = citybus ? 0x24456b : nathan ? 0xa1ada9 : STEEL;
  stopArt.box(p, SIDEWALK + poleHeight/2, 0.088, poleHeight, 0.088, poleColor);
  stopArt.box(p, SIDEWALK + 0.075, 0.2, 0.15, 0.18, STEEL);
  if (sideMounted) for (const y of [plateHeight-.19,plateHeight+.19]) {
    stopArt.box(at(p,.056,0),y,.18,.063,.098,0xb4b4aa);
  }
  if (!circular) stopArt.box(plate, plateHeight, w, h, 0.085, color);
  stopArt.sign(at(plate, 0, 0.049), plateHeight, w, h, flag);
  stopArt.sign(at(plate, 0, -0.049), plateHeight, w, h, flag, true);
  if (platform) {
    const platformSign=atlas('nathan-platform-s17',128,88,c=>{
      c.fillStyle='#292b2d';c.fillRect(0,0,128,88);
      c.fillStyle='#b42b37';c.fillRect(0,0,128,23);
      c.fillStyle='#f2efec';
      label(c,'月台  Platform',11,17,106,13,650);
      label(c,'S17',14,74,101,55,800);
    });
    stopArt.box(p,1.49,.58,.40,.079,0x4f4848);
    stopArt.sign(at(p,0,.045),1.49,.58,.40,platformSign);
    stopArt.sign(at(p,0,-.045),1.49,.58,.40,platformSign,true);
  }

  art.mark(null)
  const hasShelter = stop.shelter === 'yes' || stop.shelter === true || nearby(knownShelters, p, 12);
  const majorStop = /Nathan Road|Salisbury Road|Hennessy Road|Des Voeux Road Central|Queensway|Gloucester Road/.test(curb.edge.name || '');
  if ((!hasShelter && (stop.shelter === 'no' || !majorStop || !stop.name)) || nearby(shelters, p, 22)) return;
  const shelter = [4.4, -4.4, 5.8, -5.8].map(x => at(p, x, 1.08))
    .find(site => map.free(site, 6.4, 1.73));
  if (!shelter) return;
  indexBounds(shelters, shelter, shelter.x, shelter.z, shelter.x, shelter.z);
  const roof = citybus ? 0x678288 : 0x71837a;
  const shelterBase = Math.max(...[-2.66, 0, 2.66].map(x => grade(at(shelter, x, .65))));
  const shelterArt = atElevation(art, shelterBase);
  const beamColor = 0x78827f;
  for (const x of [-2.66, 0, 2.66]) {
    const back = at(shelter, x, 0.65);
    const foot = grade(back) + SIDEWALK;
    const postTop = shelterBase + SIDEWALK + 2.38;
    art.box(back, (foot + postTop) / 2, 0.13, postTop - foot, 0.14, beamColor);
    shelterArt.box(at(back, 0, -0.40), 2.52, 0.097, 0.12, 1.20, beamColor);
  }
  canopy(shelterArt, shelter, 2.62, 6.05, 1.94, 0.19, roof);
  shelterArt.box(at(shelter, 0, -0.94), 2.60, 6.11, 0.16, 0.095, beamColor);
  shelterArt.box(at(shelter, 0, -0.996), 2.61, 6.12, 0.046, 0.018, color);
  shelterArt.box(at(shelter, 0, 0.67), 1.44, 5.35, 1.38, 0.033, 0x718f89, true);
  shelterArt.box(at(shelter, 0, 0.65), 0.76, 5.40, 0.079, 0.10, beamColor);
  shelterArt.box(at(shelter, -1.58, 0.30), SIDEWALK + 0.48, 1.58, 0.115, 0.35, 0x9ba198);
  const seatFoot = at(shelter, -1.58, 0.31);
  const foot = grade(seatFoot) + SIDEWALK;
  const seatBottom = shelterBase + SIDEWALK + 0.44;
  art.box(seatFoot, (foot + seatBottom) / 2, 0.11, Math.max(0.04, seatBottom - foot), 0.28, beamColor);
  const header = atlas('bus-shelter', 192, 40, c => {
    c.fillStyle = '#ebc741';
    c.fillRect(0, 0, 192, 40);
    c.fillStyle = '#20282b';
    label(c, '巴士站  BUS STOP', 12, 29, 165, 23, 750);
  });
  shelterArt.sign(at(shelter, 1.92, -0.999), 2.602, 1.18, 0.245, header, true);
}

function bridgeStyle(p, bridge) {
  const tse = p.z > 1320 && p.z < 1870 && p.x > 340 && p.x < 1080;
  const mong = p.z > -1400 && p.z < -1120 && p.x > -155 && p.x < 160;
  const wanchai = p.z > 3070 && p.z < 3730 && p.x > -550 && p.x < 1100;
  const central = p.z > 2710 && p.z < 3280 && p.x > -1750 && p.x < -570;
  // Harmony Road footbridge seen from Siu Sai Wan Road in the photo guide.
  const harmony = p.x > 8105 && p.x < 8178 && p.z > 5121 && p.z < 5205;
  const truss = tse;
  return {
    roofed: bridge.covered === 'yes' || bridge.covered === true || (bridge.covered !== 'no' && (tse || wanchai)),
    roof: harmony ? 0xd0d0cb : tse ? 0x547a68 : mong ? 0x3f6158 : central ? 0xb9bfba : 0xa9b0a8,
    deck: harmony ? 0x85898f : central ? 0x929d9a : CONCRETE,
    trim: harmony ? 0xc1c2bc : truss ? 0xd7d9d4 : mong ? 0xb39b8e : wanchai ? 0xb8bdad : 0x9ea7a4,
    handrail: harmony ? 0xd0d1ca : central ? 0x93a5a8 : 0x717e78,
    truss, glazed: tse || central, horizontalRails: harmony,
  };
}

function bridgePoints(points) {
  const result = [];
  for (let i = 0; i < points.length; i++) {
    const p = points[i], prev = result.at(-1), next = points[i + 1];
    if (prev) {
      const d = direction(prev, p);
      if (d.length < 0.18) continue;
      if (next) {
        const n = direction(p, next);
        if (n.length > 0.2 && d.dx * n.dx + d.dz * n.dz > 0.9986) continue;
      }
    }
    result.push(p);
  }
  return result;
}

function bridgeSupport(art, map, supports, p, deckY, style, width) {
  const foot = grade(p) + SIDEWALK;
  if (deckY - foot <= 0.75 || map.roadClearance(p.x, p.z) < 0.85 || map.insideBuilding(p.x, p.z) || nearby(supports, p, 8.6)) return;
  indexBounds(supports, p, p.x, p.z, p.x, p.z);
  art.box(p, foot + 0.06, 1.02, 0.36, 1.27, 0x989d95);
  art.box(p, (deckY + foot - 0.51) / 2, 0.71, deckY - foot - 0.51,
    width > 4 ? 0.95 : 0.78, style.deck);
  art.box(p, deckY - 0.66, 1.22, 0.31, Math.min(2.6, width - 0.45), style.deck);
}

function bridgeSpan(art, map, supports, span, width, clearance, style, levels) {
  const start = levels?.[0] ?? grade(span);
  const end = levels?.[1] ?? grade(at(span, span.length, 0));
  const slope = (end - start) / span.length;
  const pitch = Math.atan(slope);
  const heightAt = p => start + ((p.x - span.x) * span.dx + (p.z - span.z) * span.dz) * slope;
  const deckArt = {
    box(p, y, length, height, width, color, transparent, roll) {
      const run = length > .25;
      art.box(p, y + heightAt(p), run ? length / Math.cos(pitch) : length, height, width,
        color, transparent, roll, run ? pitch : 0);
    },
    beam: (a, y1, b, y2, ...args) => art.beam(a, y1 + heightAt(a), b, y2 + heightAt(b), ...args),
    sign: (p, y, w, h, entry, flip) => art.sign(p, y + heightAt(p), w, h, entry, flip, pitch),
  };
  const y = clearance;
  const count = Math.max(1, Math.ceil(span.length / 5.7));
  const interval = span.length / count;
  for (let i = 0; i < count; i++) {
    const p = at(span, interval * (i + 0.5), 0);
    const deck = interval + 0.04;
    deckArt.box(p, y - 0.28, deck, 0.55, width, style.deck);
    deckArt.box(p, y + 0.023, deck, 0.052, width, 0x858d82);
    if (style.roofed) {
      canopy(deckArt, p, y + 2.82, deck, width + 0.43, style.truss ? 0.17 : 0.30, style.roof, false, 3);
      deckArt.box(at(p, -0.5 * interval + 0.10, 0), y + 2.77, 0.13, 0.11, width + 0.24, style.trim);
    }
    for (const side of [-1, 1]) {
      const edge = at(p, 0, side * (width / 2 - 0.075));
      deckArt.box(edge, y - 0.03, deck, 0.20, 0.12, style.trim);
      deckArt.box(edge, y + 1.06, deck, 0.055, 0.066, style.handrail);
      deckArt.box(edge, y + 0.26, deck, 0.045, 0.046, style.handrail);
      if (style.horizontalRails) {
        deckArt.box(edge, y + 0.55, deck, 0.038, 0.042, style.handrail);
        deckArt.box(edge, y + 0.80, deck, 0.038, 0.042, style.handrail);
        deckArt.box(at(edge, 0, 0), y + 0.60, 0.045, 0.91, 0.045, style.handrail);
      } else if (style.glazed) deckArt.box(edge, y + 0.62, deck - 0.04, 0.81, 0.042, 0x6f9590, true);
      else {
        deckArt.sign(at(edge, 0, 0.012), y + 0.65, interval, 0.80, style.rails);
        deckArt.sign(at(edge, 0, -0.012), y + 0.65, interval, 0.80, style.rails, true);
      }
      if (style.roofed) {
        const upright = at(edge, -0.5 * interval + 0.055, 0);
        deckArt.box(upright, y + 1.40, 0.14, 2.83, 0.14, style.trim);
        deckArt.box(at(edge, 0, side * 0.17), y + 2.79, deck, 0.12, 0.095, style.trim);
        if (style.truss && interval > 2.3) {
          deckArt.beam(upright, y + 0.04, at(edge, 0, 0), y + 2.70, 0.14, style.trim, 0.13);
          deckArt.beam(at(edge, 0, 0), y + 2.70, at(edge, 0.49 * interval, 0), y + 0.04, 0.14, style.trim, 0.13);
        }
      }
    }
  }
  if (span.length > 4.5) {
    const samples = Math.max(2, Math.ceil(span.length / 5));
    for (let i = 0; i <= samples; i++) {
      const p = at(span, span.length * i / samples, 0);
      if (i === 0 || i === samples || (i % 4 === 0) ||
          map.roadClearance(p.x, p.z) < 2.2) bridgeSupport(art, map, supports, p, y + heightAt(p), style, width);
    }
  }
}

function bridgeStairs(art, map, route, width, deckY, style, flipped, bottomY) {
  const points = flipped ? route.slice().reverse() : route;
  const spans = [];
  let length = 0;
  for (let i = 1; i < points.length; i++) {
    const span = direction(points[i - 1], points[i]);
    if (span.length < 0.18) continue;
    spans.push({...span, offset: length});
    length += span.length;
  }
  if (length < 4) return;
  const landing = bottomY ?? terrainHeight(...points.at(-1)) + SIDEWALK;
  const slope = (deckY - landing) / length;
  for (const span of spans) {
    const sample = at(span, span.length / 2, 0);
    const sampleY = deckY - (span.offset + span.length / 2) * slope;
    if (sampleY - grade(sample) < 4.6 && map.roadClearance(sample.x, sample.z) < 0.15) return;
  }
  for (const span of spans) {
    const count = Math.ceil(span.length / 0.34);
    const step = span.length / count;
    for (let i = 0; i < count; i++) {
      const p = at(span, step * (i + 0.5), 0);
      const y = deckY - (span.offset + step * i) * slope;
      const thickness = Math.max(.36, Math.abs(step * slope) + .04);
      art.box(p, y - thickness / 2, step + 0.018, thickness, width, style.deck);
      art.box(at(p, step * 0.41, 0), y + 0.012, 0.048, 0.025, width - 0.08, 0xaaa695);
    }
    const a = deckY - span.offset * slope, b = a - span.length * slope;
    for (const side of [-1, 1]) {
      const start = at(span, 0, side * width / 2), end = at(span, span.length, side * width / 2);
      art.beam(start, a + 0.98, end, b + 0.98, 0.075, style.trim);
      art.beam(start, a + 0.25, end, b + 0.25, 0.050, style.handrail);
      for (let i = 0; i < count; i += 3) {
        const p = at(start, i * step, 0);
        art.box(p, a - i * step * slope + 0.54, 0.035, 0.91, 0.035, style.handrail);
      }
    }
    if (style.roofed) art.beam(span, a + 2.62, at(span, span.length, 0), b + 2.62, 0.11, style.roof, width + 0.28);
  }
}

function bridges(art, atlas, map, bridges, addFootbridge) {
  const supportSites = new Map(), deckEnds = new Map();
  const stairs = [], walks = [], atNode = new Map();
  const mappedStairs = new Map(HUNG_HOM_STAIRS);
  const existing = new Set(bridges.map(bridge => bridge.id));
  const rails = atlas('bridge-railings', 256, 32, c => {
    c.fillStyle = '#788680';
    for (let x = 7; x < 256; x += 16) c.fillRect(x, 0, 3, 32);
  });
  for (const bridge of bridges) {
    if (bridge.p.length < 2 || bridge.name === 'Avenue of Stars') continue;
    const points = bridgePoints(bridge.p);
    if (points.length < 2) continue;
    if (bridge.kind === 'steps' || bridge.highway === 'steps') {
      stairs.push({...bridge, p: points});
      continue;
    }
    for (const p of bridge.p) {
      const key = p.join(','), stair = mappedStairs.get(key);
      if (stair && !existing.has(stair.id)) stairs.push(stair);
      mappedStairs.delete(key);
    }
    const spans = [];
    let visibleFromRoad = false, rise=0;
    for (let i = 1; i < points.length; i++) {
      const span = direction(points[i - 1], points[i]);
      const samples = Math.max(2, Math.ceil(span.length / 10));
      for (let j = 0; j <= samples; j++) {
        const p = at(span, span.length * j / samples, 0);
        rise=Math.max(rise,map.deckRise(p.x,p.z));
        if (map.roadClearance(p.x, p.z) < (bridge.covered === 'yes' ? 8 : 3.5)) visibleFromRoad = true;
      }
      spans.push(span);
    }
    if (!spans.length) continue;
    const walk = {bridge, points, spans, visibleFromRoad, rise};
    walks.push(walk);
    for (const p of bridge.p) {
      const key = p.join(',');
      if (!atNode.has(key)) atNode.set(key, []);
      atNode.get(key).push(walk);
    }
  }
  const visited = new Set();
  for (const walk of walks) {
    if (visited.has(walk)) continue;
    const crossing = [walk];
    visited.add(walk);
    for (const member of crossing) {
      for (const p of member.bridge.p) for (const next of atNode.get(p.join(','))) {
        if (visited.has(next) || (next.bridge.layer || 1) !== (member.bridge.layer || 1)) continue;
        visited.add(next);
        crossing.push(next);
      }
    }
    if (!crossing.some(member => member.visibleFromRoad)) continue;
    const rise = Math.max(...crossing.map(member => member.rise));
    for (const member of crossing) render(member, rise);
  }
  function render({bridge, points, spans}, rise) {
    const style = bridgeStyle(spans[0], bridge);
    style.rails = rails;
    const width = Math.max(1.55, Math.min(7, Number(bridge.width) || 3.65));
    const attached = map.attachedWalk(spans, bridge, width);
    const clearance = 5.62 + rise + Math.max(0, Math.min(2, (Number(bridge.layer) || 1) - 1)) * 2.54;
    const samples = [], station = [];
    let distance = 0;
    for (const span of spans) {
      station.push(samples.length);
      const pieces = Math.max(1, Math.ceil(span.length / (attached ? 5 : 12)));
      for (let i = 0; i < pieces; i++) {
        const offset = span.length * i / pieces;
        samples.push({...at(span, offset, 0), distance: distance + offset});
      }
      distance += span.length;
    }
    station.push(samples.length);
    samples.push({...at(spans.at(-1), spans.at(-1).length, 0), distance});
    const levels = samples.map(p => attached?.(p));
    if (attached) {
      // At an access spur the line no longer follows the parent road.
      // Interpolate its height between the fitted deck and the landing.
      const landing = p => [p.x, p.z, grade(p) + SIDEWALK];
      levels[0] ??= landing(samples[0]);
      levels[levels.length - 1] ??= landing(samples.at(-1));
      let start = 0;
      for (let end = 1; end < samples.length; end++) {
        if (!levels[end]) continue;
        for (let j = start + 1; j < end; j++) {
          const p = samples[j];
          const t = (p.distance - samples[start].distance) / (samples[end].distance - samples[start].distance);
          levels[j] = [p.x, p.z, levels[start][2] * (1 - t) + levels[end][2] * t];
        }
        start = end;
      }
    } else {
      addFootbridge?.(points, width, clearance);
    }
    for (let i = 1; i < samples.length; i++) {
      const a = samples[i - 1], b = samples[i];
      const [x, z, y] = levels[i - 1] ?? [a.x, a.z, grade(a) + clearance];
      const [X, Z, Y] = levels[i] ?? [b.x, b.z, grade(b) + clearance];
      const path = direction([x, z], [X, Z]);
      if (path.length < .08) continue;
      bridgeSpan(art, map, supportSites, path, width, 0, style, [y, Y]);
      if (attached) addFootbridge?.([[x, z], [X, Z]], width, (y + Y - terrainHeight(x, z) - terrainHeight(X, Z)) / 2);
    }
    for (const [i, [x, z]] of points.entries()) {
      const [px, pz, deckY] = levels[station[i]] ?? [x, z, terrainHeight(x, z) + clearance];
      indexBounds(deckEnds, {x, z, px, pz, deckY}, x - 4, z - 4, x + 4, z + 4);
    }
  }
  for (const bridge of stairs) {
    const points = bridge.p;
    const a = points[0], b = points.at(-1);
    const end = ([x, z]) => (deckEnds.get(gridKey(x, z)) || [])
      .filter(p => Math.hypot(x - p.x, z - p.z) < 3.5)
      .sort((one, two) => Math.hypot(x - one.x, z - one.z) - Math.hypot(x - two.x, z - two.z))[0];
    const first = end(a), last = end(b);
    if (!first && !last) continue;
    const head = first || last;
    const route = points.slice();
    if (first) route[0] = [first.px, first.pz];
    if (last) route[route.length - 1] = [last.px, last.pz];
    bridgeStairs(art, map, route, Math.max(1.45, Math.min(3.0, Number(bridge.width) || 2.2)),
      head.deckY, bridgeStyle(head, bridge), !first, first && last ? last.deckY : undefined);
  }
}

export function junctions(scene, data, addFootbridge, net) {
  const group = new THREE.Group();
  group.name = 'Mapped transit entrances, bus stops and footbridges';
  const art = batches(group);
  const atlas = signAtlas();
  const map = mapGeometry(data.roads || [], data.buildings || [], net);
  const shelters = new Map(), placedShelters = new Map(), placedStops = new Map();
  const stations = STATIONS.slice();
  const extras = data.stations || [];
  for (const s of extras) {
    if (/MTR|香港鐵路/i.test(s.operator || '') && !stations.some(station => station[0] === s.name)) {
      stations.push([s.name, s.zh || '港鐵', s.x, s.z]);
    }
  }
  const exits = [];
  for (const exit of data.exits || []) entrance(art, atlas, map, exit, stations, exits);
  for (const s of data.busShelters || []) {
    const x = s.x ?? s[0], z = s.z ?? s[1];
    if (Number.isFinite(x) && Number.isFinite(z)) indexBounds(shelters, {x, z}, x, z, x, z);
  }
  const busStops = (data.busStops || []).slice().sort((a, b) =>
    Math.floor(a.x / TILE) - Math.floor(b.x / TILE) || Math.floor(a.z / TILE) - Math.floor(b.z / TILE) ||
    Number(b.shelter === 'yes') - Number(a.shelter === 'yes'));
  for (const stop of busStops) busStop(art, atlas, map, stop, shelters, placedStops, placedShelters);
  bridges(art, atlas, map, data.bridges || [], addFootbridge);
  scene.add(group);
  return art.flush();
}
