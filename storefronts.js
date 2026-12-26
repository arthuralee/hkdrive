import * as THREE from 'three';
import {height as terrainHeight} from './elevation.js';

const spatial = 80;
const major = /^(primary|secondary|trunk)$/;
const named = /^(primary|secondary|tertiary|trunk|residential|unclassified|living_street)$/;

function grid(items, coords) {
  const cells = new Map();
  for (const item of items) {
    const [x, z] = coords(item);
    const key = `${Math.floor(x / spatial)},${Math.floor(z / spatial)}`;
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(item);
  }
  return function nearby(x, z, radius) {
    const hits = [];
    for (let i = Math.floor((x - radius) / spatial); i <= Math.floor((x + radius) / spatial); i++) {
      for (let j = Math.floor((z - radius) / spatial); j <= Math.floor((z + radius) / spatial); j++) {
        for (const item of cells.get(`${i},${j}`) || []) {
          const [a, b] = coords(item);
          if ((x - a) ** 2 + (z - b) ** 2 < radius ** 2) hits.push(item);
        }
      }
    }
    return hits;
  };
}

export function selectRetailJunctions(roads, signals = []) {
  const nodes = new Map();
  for (const road of roads) {
    if (road.tunnel || road.deck || !road.en || !named.test(road.kind)) continue;
    for (let i = 0; i < road.p.length; i++) {
      const [x, z] = road.p[i], key = `${x},${z}`;
      const point = road.p[i + 1] || road.p[i - 1];
      if (!point) continue;
      if (!nodes.has(key)) nodes.set(key, {x, z, roads: []});
      const length = Math.hypot(point[0] - x, point[1] - z);
      if (length > .2) nodes.get(key).roads.push({
        name: road.en, width: road.w || 5, key: major.test(road.kind),
        dx: (point[0] - x) / length, dz: (point[1] - z) / length,
      });
    }
  }
  const signalAt = grid(signals, s => s);
  const candidates = [];
  for (const {x, z, roads: arms} of nodes.values()) {
    let score = 0, names;
    for (const a of arms) for (const b of arms) {
      if (a.name === b.name || !a.key || Math.abs(a.dx * b.dz - a.dz * b.dx) < .48) continue;
      const ranking = Math.min(a.width, 20) + Math.min(b.width, 15) + (b.key ? 8 : 0);
      if (ranking > score) {
        score = ranking;
        names = [a.name, b.name];
      }
    }
    if (score) candidates.push({x, z, score: score + (signalAt(x, z, 28).length ? 8 : 0), names});
  }
  const selected = [];
  const sectors = new Map();
  for (const junction of candidates.sort((a, b) => b.score - a.score)) {
    const key = `${Math.floor(junction.x / 650)},${Math.floor(junction.z / 650)}`;
    if ((sectors.get(key) || 0) >= 8 || selected.some(j => Math.hypot(j.x - junction.x, j.z - junction.z) < 84)) continue;
    sectors.set(key, (sectors.get(key) || 0) + 1);
    selected.push(junction);
  }
  return selected;
}

const names = [
  [['焙香餅家', 'HEUNG BAKERY'], ['街坊超市', 'NEIGHBOURHOOD MARKET'], ['港灣食品', 'HARBOUR FOODS'], ['民生便利店', 'MING SANG STORE']],
  [['海記茶餐廳', 'HOI KEE CAFE'], ['合興粉麵', 'HOP HING NOODLES'], ['華香冰室', 'WA HEUNG CAFE'], ['福來燒味', 'FOOK LOI ROASTS']],
  [['裕明藥房', 'YU MING DISPENSARY'], ['新安藥業', 'SUN ON PHARMACY'], ['民健藥房', 'MAN KIN DISPENSARY']],
  [['永順金飾', 'WING SHUN JEWELLERY'], ['滿堂鐘錶', 'MUN TONG WATCH CO.'], ['遠東皮具', 'FAR EAST LEATHER'], ['和合時裝', 'WO HOP FASHION']],
  [['天明眼鏡', 'TIN MING OPTICAL'], ['新星電器', 'NEW STAR ELECTRONICS'], ['東海百貨', 'EASTERN DEPARTMENT STORE'], ['嘉華書局', 'KA WAH BOOKSHOP']],
  [['保信找換', 'PO SHUN EXCHANGE'], ['德和信貸', 'TAK WO FINANCE'], ['海港物業', 'HARBOUR PROPERTY']],
];
// Synthetic trade names for premises without a nearby mapped shop.
const prefixes = [['恆豐','HANG FUNG'],['華興','WAH HING'],['富康','FU HONG'],['德昌','TAK CHEONG'],
  ['萬利','MAN LEE'],['永安','WING ON'],['新城','SUN SHING'],['榮記','WING KEE'],
  ['順發','SHUN FAT'],['金海','KAM HOI'],['大眾','TAI CHUNG'],['美華','MEI WAH']];
const trades = [
 [['餅店','BAKERY'],['辦館','STORE']], [['冰室','CAFE'],['麵家','NOODLES']],
 [['大藥房','PHARMACY'],['藥行','MEDICINE']], [['珠寶','JEWELLERY'],['鐘錶','WATCHES']],
 [['眼鏡','OPTICAL'],['電器','ELECTRIC']], [['地產','PROPERTY'],['找換','EXCHANGE']],
];
for (const [i,[zh,en]] of prefixes.entries()) names.forEach((pool,kind)=>{
  const [type,label]=trades[kind][(i+kind)%2];
  pool.push([zh+type,en+' '+label]);
});
const categories = [['食品店', 'FOOD MARKET'], ['食肆', 'RESTAURANT'], ['藥房', 'PHARMACY'],
  ['專門店', 'BOUTIQUE'], ['商店', 'SHOP'], ['服務', 'SERVICES']];
const accents = [
  ['#B45228','#fff4cc'],['#1a4241','#f3ce8c'],['#006b5f','#fff8e6'],
  ['#332c26','#ffdba5'],['#f3e9d6','#21435f'],['#7a3026','#ffda73'],
];
const colors = [
  ['#3d6756', '#f4f0da'], ['#a52e27', '#ffe3a4'], ['#f5ecda', '#922a20'],
  ['#542026', '#fce5b6'], ['#254954', '#e4eef1'], ['#353c42', '#f3e6ce'],
];

function kindFor(type) {
  if (/food|restaurant|cafe|coffee|fast_food|ice_cream|pub|bar/.test(type)) return 1;
  if (/pharmacy|chemist|medical|clinic/.test(type)) return 2;
  if (/jewell?ery|watches|clothes|bag|boutique|cosmetic|shoes|fashion/.test(type)) return 3;
  if (/bank|exchange|money|estate|bureau|insurance/.test(type)) return 5;
  if (/supermarket|bakery|convenience|greengrocer|butcher|grocery|deli|seafood/.test(type)) return 0;
  return 4;
}

export function retailPlanner(roads, signals, records) {
  const shopsAt = grid(records, r => r);
  const ranked = selectRetailJunctions(roads, signals).map(junction => {
    const nearby = shopsAt(junction.x, junction.z, 56).length;
    return {...junction, nearby, priority: junction.score + Math.min(18, nearby) * 1.8};
  }).sort((a, b) => b.priority - a.priority);
  const districts = new Map();
  const junctions = [];
  for (const junction of ranked) {
    const district = `${Math.floor(junction.x / 650)},${Math.floor(junction.z / 650)}`;
    const count = districts.get(district) || 0;
    if (count >= 7 || junction.nearby < 2) continue;
    districts.set(district, count + 1);
    junctions.push(junction);
    if (junctions.length === 266) break;
  }
  const junctionAt = grid(junctions, j => [j.x, j.z]);
  const usedRecords = new Set();
  function plan(building) {
    const {edges, center: [x, z], ground, commercial, office} = building;
    if (ground < 2.75 || building.openBelow || !junctionAt(x, z, 150).length) return;
    for (const edge of edges) {
      const {road, profile, length} = edge;
      if (edge.photographed || !road || road.limitedAccess || edge.monumental || length < 3.4 || road.clearance < -.27 || road.clearance > 11) continue;
      const [mx, , mz] = edge.point(length / 2, 0);
      const junction = junctionAt(mx, mz, 49)
        .filter(j => j.names.includes(road.name) || Math.hypot(j.x - mx, j.z - mz) < 29).sort((a, b) => (a.x - mx) ** 2 + (a.z - mz) ** 2 - (b.x - mx) ** 2 - (b.z - mz) ** 2)[0];
      if (!junction) continue;
      const market = ['market', 'tram'].includes(profile?.style);
      const luxe = ['luxury', 'office'].includes(profile?.style);
      const candidates = shopsAt(mx, mz, Math.min(42, length / 2 + 16));
      if (!edge.storefront && (!commercial && !market && !candidates.length || office && !luxe && !candidates.length)) continue;
      if (!market && !commercial && !candidates.length && edge.seed % 3) continue;
      const bays = Math.min(10, Math.max(1, Math.round(length / (luxe ? 7.3 : 5.0))));
      const width = length / bays;
      // Reject a steep frontage before assigning any shop or reserving its label.
      const maxGrade = building.base + ground - Math.min(.88, ground * .24) - 1.93;
      if (Array.from({length:bays}, (_,i)=>edge.point((i+.5)*width, 0)).some(([x,,z])=>terrainHeight(x,z)>maxGrade)) continue;
      edge.retailJunction = junction;
      edge.retail = Array.from({length: bays}, (_, i) => {
        let token = Math.imul(edge.seed ^ Math.imul(i+1, 2654435761), 2246822519);
        token = (token ^ (token >>> 15)) >>> 0;
        const [sx, , sz] = edge.point((i + .5) * width, 0);
        let nearest, distance = 14;
        for (const record of candidates) {
          const [px, pz] = record;
          if (usedRecords.has(record)) continue;
          const delta = Math.hypot(px - sx, pz - sz);
          const depth = (px - sx) * edge.nx + (pz - sz) * edge.nz;
          if (delta >= distance || depth > 4.5) continue;
          distance = delta;
          nearest = record;
        }
        if (nearest) usedRecords.add(nearest);
        const kinds = luxe ? [3, 3, 4, 5, 1] : [1, 0, 1, 2, 3, 4, 1, 5];
        const kind = nearest ? kindFor(nearest[4]) : kinds[token % kinds.length];
        const [zh, en] = nearest && (nearest[2] || nearest[3])
          ? [nearest[3] || categories[kind][0], nearest[2] || categories[kind][1]]
          : names[kind][(token >>> 8) % names[kind].length];
        const blade = !luxe && (market || profile?.has('blades')) && token % 7 < 2;
        return {u0: i * width, u1: (i + 1) * width, sx, sz, zh, en, token, kind, luxe, market, blade, record: nearest};
      });
    }
    for (let i = 0; i < edges.length; i++) {
      const a = edges[i], b = edges[(i + 1) % edges.length];
      if (!a.retail || !b.retail || a.retailJunction !== b.retailJunction ||
          a.nx * b.nx + a.nz * b.nz > .89 || a.nx * b.nx + a.nz * b.nz < -.45) continue;
      const last = a.retail.at(-1), first = b.retail[0];
      if (last.wrap || first.wrap || last.record && first.record || (!last.record && !first.record && last.token % 4)) continue;
      const source = first.record ? first : last;
      const target = source === first ? last : first;
      Object.assign(target, {zh: source.zh, en: source.en, kind: source.kind, wrap: true, return: true});
      source.wrap = true;
    }
  }
  return {junctions, near: (x, z) => junctionAt(x, z, 150).length > 0, plan};
}

const CH_COLS = 16, CH_ROWS = 120, CELL_W = 160, CELL_H = 32;
export function makeRetailArtwork() {
  const canvas = document.createElement('canvas');
  const small = globalThis.matchMedia?.('(pointer: coarse)').matches;
  const cw = small ? 128 : CELL_W, ch = small ? 24 : CELL_H;
  canvas.width = CH_COLS * cw;
  canvas.height = CH_ROWS * ch;
  const c = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = false;
  texture.anisotropy = 4;
  const labels = new Map();
  function paint(tile, drawer) {
    c.save();
    c.translate(tile % CH_COLS * cw, Math.floor(tile / CH_COLS) * ch);
    c.scale(cw / 256, ch / 64);
    drawer();
    c.restore();
  }
  function rect(color, x, y, w, h) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  const interiors = 24;
  for (let tile = 0; tile < interiors; tile++) paint(tile, () => {
    const kind = tile % 6, variant = Math.floor(tile / 6);
    let seed = Math.imul(tile + 1, 2246822519);
    const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    const wall = ['#c7b789', '#bbae8d', '#a8b6ad', '#a79c84', '#a0a8a1', '#afb1a2'][kind];
    const floor = ['#4b4637', '#45392f', '#525a53', '#323231', '#44453f', '#50534e'][kind];
    const warmth = ['#2e4b60','#705131','#55322d','#283039'][variant];
    const shade = c.createLinearGradient(0, 0, 0, 64);
    shade.addColorStop(0, '#343431'); shade.addColorStop(.27, wall); shade.addColorStop(.78, '#6d6652'); shade.addColorStop(1, floor);
    rect(shade, 0, 0, 256, 64);
    rect(floor, 0, 51, 256, 13);
    for (let y = 53; y <= 63; y += 4) rect('#b5ad9538', 0, y, 256, 1);
    for (let x = 14 + variant * 13; x < 236; x += 50) {
      rect('#eee0ae58', x - 7, 5, 44, 4);
      rect(kind === 2 ? '#eff6e1' : '#ffeec7', x, 6, 28, 1.7);
    }
    if (kind === 1) {
      for (let x = 15; x < 246; x += 56) {
        rect('#4e4039', x + 4, 31, 3, 21);
        rect('#812e24', x, 32, 15, 9);
        rect('#72604a', x + 13, 37, 33, 4);
        rect('#d5bc86', x + 16, 35, 28, 2);
        rect('#322a25', x + 30, 40, 3, 14);
        rect('#812e24', x + 43, 36, 8, 11);
      }
      rect('#e4cf9a', 79, 13, 92, 10);
      for (let i = 0; i < 8; i++) rect(i % 2 ? '#9c552d' : '#756b4d', 82 + i * 11, 15, 8, 6);
    } else if (kind === 3 || kind === 5) {
      for (let x = 19; x < 236; x += 42) {
        rect('#433831', x, 17, 24, 32);
        rect(kind === 3 ? '#675644' : '#839087', x + 3, 19, 18, 23);
        rect('#e9d0a0', x + 3, 20, 18, 1);
        rect(kind === 3 ? '#eccea1' : '#aec5bf', x + 9, 25, 7, 12);
      }
      rect('#433833', 20, 37, 201, 16);
      rect('#cdb589', 20, 36, 201, 3);
      rect('#a0aa9c78', 27, 39, 187, 7);
    } else {
      for (let y = 24; y < 51; y += 8) {
        for (let x = 15; x < 245; x += 5 + random() * 7) {
          const h = 2.75 + random() * 4.4;
          const ink = kind === 2 ? ['#d9dacc', '#c4cfc7', '#ded5ae', '#b88269'] : ['#b94b32', '#cead56', '#b1b094', '#6f8d77', '#895b51'];
          rect(ink[Math.floor(random() * ink.length)], x, y - h, 3 + random() * 5, h);
        }
        rect('#473b31', 12, y, 233, 1);
      }
      for (let x = 31 + variant * 5; x < 228; x += 63) rect('#493f36', x, 16, 2, 36);
    }
    const edge = c.createLinearGradient(0, 0, 256, 0);
    edge.addColorStop(0, '#101618bb'); edge.addColorStop(.14, '#10161811');
    edge.addColorStop(.84, '#10161811'); edge.addColorStop(1, '#101618a0');
    rect(warmth + (variant===3?'99':'35'), 0, 0, 256, 64);
    if (variant===1) rect('#20283399',0,0,58,64);
    if (variant===2) for(let x=35;x<250;x+=76)rect('#302617b0',x,0,6,64);
    rect(edge, 0, 0, 256, 64);
  });
  function sign(shop, blade = false) {
    const {zh, en, kind, luxe} = shop;
    const key = JSON.stringify([zh, en, kind, luxe, blade]);
    if (labels.has(key)) return labels.get(key) + 64;
    // Leave space for the built-in artwork when the fixed atlas fills.
    if (labels.size >= CH_COLS * CH_ROWS - interiors) return (blade ? 48 : 32) + shop.token % 13;
    const tile = labels.size + interiors;
    labels.set(key, tile);
    paint(tile, () => {
      const alt = ((zh.charCodeAt(0) + en.length) % 5) < 2;
      const [background, ink] = luxe ? (alt ? ['#f1eadd','#262422'] : ['#262522', '#f2e7ca']) : (alt ? accents : colors)[kind];
      rect(background, 0, 0, 256, 64);
      const gradient = c.createLinearGradient(0, 0, 0, 64);
      gradient.addColorStop(0, '#00000065'); gradient.addColorStop(.3, '#ffffff18'); gradient.addColorStop(1, '#00000048');
      rect(gradient, 0, 0, 256, 64);
      rect(ink, 0, 3, 256, 1);
      rect(ink, 0, 60, 256, 1);
      c.fillStyle = ink;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.shadowColor = '#17171b99'; c.shadowOffsetY = 1.6;
      const stack = '"Noto Sans CJK HK","Noto Sans TC","PingFang HK","Microsoft JhengHei",sans-serif';
      if (blade && zh) {
        c.font = 'bold 97px ' + stack;
        const chars = [...zh].slice(0, 10);
        for (let i = 0; i < chars.length; i++) {
          c.save();
          c.translate(128, 7 + (i + .5) * 47 / chars.length);
          c.scale(1, .39 / Math.sqrt(chars.length));
          c.fillText(chars[i], 0, 0, 215);
          c.restore();
        }
        if (en) {
          c.font = 'bold 6.2px Arial';
          c.fillText(en.toUpperCase(), 128, 56, 225);
        }
      } else {
        if (zh) {
          c.font = (luxe ? '600 ' : 'bold ') + (en ? 27 : 37) + 'px ' + stack;
          c.fillText(zh, 128, en ? 23 : 33, 232);
        }
        if (en) {
          c.font = (luxe ? '600 ' : 'bold ') + (zh ? 13 : 27) + 'px ' + (luxe ? 'Georgia' : 'Arial');
          c.fillText(en.toUpperCase(), 128, zh ? 47 : 32, 232);
        }
      }
    });
    texture.needsUpdate = true;
    return tile + 64;
  }
  return {texture, sign};
}

export const retailAtlas = {columns: CH_COLS, rows: CH_ROWS, interiors: 24};
