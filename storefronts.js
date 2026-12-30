import {streetZone,streets} from './shop-zones.js'
import {compact} from './mobile-profile.js'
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

// Fictional small businesses for premises with no mapped tenant. Pair names
// with the window category. A chain keeps its identity across the map.
const names = [
  [['日常','Daily Mart'],['小麥','mugi bakery'],['鮮市','FRESH & CO.'],['鄰里','local'],['果日','fruit day'],['源記食品','Yuen Kee'],['初麵包','Levain'],['市集','gather']],
  [['留白','pause.'],['一碗','ichi'],['和順冰室','Wo Shun Cafe'],['明記麵家','Ming Kee'],['植','sprout'],['朝夕','AM / PM'],['三兩','A FEW'],['弎杯','Three Cups'],['茶間','teabar'],['日和','hiyori']],
  [['康怡藥房','HONG YEE'],['健匯','Healthplus'],['卓悅牙科','Excel Dental'],['尚健','OneCare'],['港安大藥房','Kong On Pharmacy'],['明醫','Clear Medical'],['健坊','LifeWell'],['澄肌','pure skin']],
  [['素','FORM'],['樣','mode.'],['織','weave'],['弧','ARC'],['物語','OBJECTS'],['未央','STUDIO 8'],['本色','tone'],['時分','HOURS'],['拾光','lumière'],['銀形','SILVERLINE']],
  [['睛點','focus'],['明視眼鏡','Vision Lab'],['聯訊','Telink'],['有光','optique'],['數碼站','iPoint'],['黑白','Mono'],['聲場','audio space'],['新域','next mobile']],
  [['置達地產','Metro Property'],['安信物業','On Shun'],['家居','dwelling'],['匯通','FX Direct'],['中港找換','HK Exchange'],['合眾地產','Union Realty'],['家和','Homewise'],['城居','City Living']],
];
const palette = [
  ['#137664','#f6fff9'], ['#f4f2ed','#222521'], ['#192528','#f2f3f1'],
  ['#f2f5f6','#18579b'], ['#373533','#fbfaf8'], ['#eceae4','#242829'],
  ['#e7e7e4','#0b726f'], ['#172d50','#fff'], ['#ce322c','#fff'],
  ['#e9b147','#271e17'], ['#f6f7f9','#303841'], ['#714338','#fff8ed'],
];
// Mapped chains keep the same wordmark colours on different streets.
// These are typeset approximations, including on the projecting boxes.
const chains = new Map([
  ['7-eleven',['#027952','#ffffff','7-ELEVEN','7']],
  ['circle k',['#cf232b','#ffffff','Circle K','K']],
  ['mannings',['#f28325','#ffffff','mannings 萬寧','m']],
  ['watsons',['#00979e','#ffffff','watsons 屈臣氏','w']],
  ['wellcome',['#dc2726','#fff09d','wellcome 惠康','惠']],
  ['starbucks',['#123b31','#ffffff','STARBUCKS','S']],
  ["mcdonald's",['#342f2a','#ffc92b',"McDonald’s",'M']],
  ['hsbc',['#f5f4ef','#222428','HSBC 滙豐銀行','滙']],
  ['hang seng bank',['#006842','#ffffff','恒生銀行  HANG SENG','恒']],
  ['bank of china (hong kong)',['#f8f8f6','#a32230','中國銀行（香港）','中']],
  ['chow tai fook',['#9b1f29','#ffffff','周大福  CHOW TAI FOOK','周']],
  ['pacific coffee',['#721821','#ffffff','PACIFIC COFFEE','P']],
  ['fairwood',['#f4791b','#ffffff','大快活 Fairwood','大']],
  ['café de coral',['#f2c338','#342e28','大家樂 Café de Coral','大']],
]);
const brands=names.map((pool,kind)=>pool.map(([zh,en],i)=>({zh,en,kind,luxe:false,token:i})));
export function localTenant(kind, index) {
  const pool=brands[kind];
  return pool[index % pool.length];
}
const categories = [['食品店', 'FOOD MARKET'], ['食肆', 'RESTAURANT'], ['藥房', 'PHARMACY'],
  ['專門店', 'BOUTIQUE'], ['商店', 'SHOP'], ['服務', 'SERVICES']];
function kindFor(type) {
  if (/food|restaurant|cafe|coffee|fast_food|ice_cream|pub|bar/.test(type)) return 1;
  if (/pharmacy|chemist|medical|clinic/.test(type)) return 2;
  if (/jewell?ery|watches|clothes|bag|boutique|cosmetic|shoes|fashion/.test(type)) return 3;
  if (/bank|exchange|money|estate|bureau|insurance/.test(type)) return 5;
  if (/supermarket|bakery|convenience|greengrocer|butcher|grocery|deli|seafood/.test(type)) return 0;
  return 4;
}

export function retailPlanner(roads, signals, records, corridors=false) {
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
  const zones = new Map(streets.map(s=>[s.id,{x:s.line[0][0],z:s.line[0][1],names:[s.road],zone:s.id}]));
  const usedRecords = new Set();
  const placements = new Map();
  const hardware = [
    ['恆昌電器','Hang Cheong Electric'],['宏記五金','Wang Kee Hardware'],['新星影音','New Star Audio'],
    ['合興電子','Hop Hing Electronics'],['廣源電業','Kwong Yuen Electric'],['偉達通訊','Wai Tat Telecom'],
    ['建華工具','Kin Wah Tools'],['永富燈飾','Wing Fu Lighting'],['華昌零件','Wah Cheong Parts'],
    ['成記電池','Shing Kee Batteries'],['利達音響','Lee Tat Hi-Fi'],['東興電線','Tung Hing Cable']
  ];
  function localName(pool,token,x,z) {
    const start=(token>>>8)%pool.length;
    for(let i=0;i<pool.length;i++){
      const entry=pool[(start+i)%pool.length],near=placements.get(entry)??[];
      if(i+1<pool.length && near.some(([px,pz])=>Math.hypot(px-x,pz-z)<36))continue;
      near.push([x,z]);placements.set(entry,near);
      return entry;
    }
  }
  function plan(building) {
    const {edges, center: [x, z], ground, commercial, office} = building;
    if (ground < 2.75 || building.openBelow || (!corridors && !junctionAt(x, z, 150).length)) return;
    for (const edge of edges) {
      const {road, profile, length} = edge;
      if (edge.photographed || !road || road.limitedAccess || edge.monumental || length < 3.4 || road.clearance < -.27 || road.clearance > 11) continue;
      const [mx, , mz] = edge.point(length / 2, 0);
      const zone = corridors && zones.get(streetZone(mx,mz));
      if (corridors && (!zone || (road.name !== zone.names[0] && !streetZone(mx,mz,-6)))) continue;
      const junction = zone || junctionAt(mx, mz, 49)
        .filter(j => j.names.includes(road.name) || Math.hypot(j.x - mx, j.z - mz) < 29).sort((a, b) => (a.x - mx) ** 2 + (a.z - mz) ** 2 - (b.x - mx) ** 2 - (b.z - mz) ** 2)[0];
      if (!junction) continue;
      const market = zone ? zone.zone==='apliu' : ['market', 'tram'].includes(profile?.style);
      const luxe = zone ? zone.zone==='central' : ['luxury', 'office'].includes(profile?.style);
      const candidates = shopsAt(mx, mz, Math.min(42, length / 2 + 16));
      if (!zone && !edge.storefront && (!commercial && !market && !candidates.length || office && !luxe && !candidates.length)) continue;
      if (!zone && !market && !commercial && !candidates.length && edge.seed % 3) continue;
      const bayWidth = zone ? (market ? 4.1 : luxe ? 6.1 : 5.1) : luxe ? 7.3 : 5.0;
      const bays = Math.min(10, Math.max(1, Math.round(length / bayWidth)), zone ? Math.floor(length/3.4) : 10);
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
        const kinds = zone && market ? [4,4,0,4,4,1,4,0] : luxe ? [3, 3, 4, 5, 1] : [1, 0, 1, 2, 3, 4, 1, 5];
        const kind = nearest ? kindFor(nearest[4]) : kinds[token % kinds.length];
        const [zh, en] = nearest && (nearest[2] || nearest[3])
          ? [nearest[3] || categories[kind][0], nearest[2] || categories[kind][1]]
          : zone ? localName(market&&kind===4?hardware:names[kind],token,sx,sz)
          : names[kind][(token >>> 8) % names[kind].length];
        const lobby = !nearest && (token >>> 17) % (market ? 12 : luxe ? 4 : 6) === 0;
        const blade = !lobby && !luxe && profile?.has('blades') && !profile.has('arcade') &&
          (token >>> 12) % (profile.district ? 18 : market ? 6 : 10) === 0;
        const street = zone?.zone;
        return {street, mapped:!!nearest, u0: i * width, u1: (i + 1) * width, sx, sz, zh, en, token, kind, luxe, market, lobby, blade, record: nearest};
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
      Object.assign(target, {mapped:false, zh: source.zh, en: source.en, kind: source.kind, luxe: source.luxe, lobby: source.lobby, token: source.token, blade: false, wrap: true, return: true});
      source.wrap = true;
    }
  }
  return {junctions, near: (x, z) => corridors ? Boolean(streetZone(x,z,110)) : junctionAt(x, z, 150).length > 0, plan};
}

const CH_COLS = 18, CH_ROWS = 120, CELL_W = 160, CELL_H = 32;
export function makeRetailArtwork() {
  const canvas = document.createElement('canvas');
  const small = compact;
  const cw = small ? 96 : CELL_W, ch = small ? 20 : CELL_H;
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
    for (let x = 14 + variant * 13; x < 236; x += variant === 3 ? 73 : 50) {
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
    } else if (kind === 5 && variant === 3) {
      rect('#545752', 20, 12, 216, 41);
      rect('#39484d', 90, 14, 79, 38);
      rect('#77827f', 95, 15, 69, 34);
      rect('#4d6264', 100, 18, 59, 33);
      rect('#263c42', 102, 21, 55, 30);
      rect('#a09a83', 99, 15, 61, 3);
      for (const x of [35, 188]) {
        rect('#353d3c', x, 31, 25, 18);
        rect('#858278', x, 29, 25, 2);
      }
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
    // A neutral fascia if a future map extract exceeds capacity.
    if (labels.size >= CH_COLS * CH_ROWS - interiors) return 26;
    const tile = labels.size + interiors;
    labels.set(key, tile);
    paint(tile, () => {
      let id=kind;
      for(const c of en+zh) id=(Math.imul(31,id)+c.codePointAt(0))>>>0;
      const style=zh===categories[kind][0] ? 5 : en===categories[kind][1] ? 4 : (id>>>6)%6;
      const chain=chains.get(en.trim().toLowerCase());
      const neutral=[1,2,4,5,10];
      const index=luxe || kind===3 ? neutral[id%neutral.length] : id%palette.length;
      const [background,ink]=chain || palette[index];
      const stack='"Noto Sans CJK HK","Noto Sans TC","PingFang HK","Microsoft JhengHei",sans-serif';
      const latin=kind===3 && style<3 ? 'Georgia,serif' : 'Arial,sans-serif';
      rect(background,0,0,256,64);
      c.textBaseline='middle';
      c.textAlign='center';
      function type(word,x,y,max,font,color=ink) {
        c.font=font; c.fillStyle=color; c.fillText(word,x,y,max);
      }
      // The same mark is used on the fascia and its small double-sided
      // pavement lightbox. The latter remaps a wide atlas cell to a square.
      const mark=chain?.[3] || [...((style%2?zh:en)||zh||en)][0];
      if (blade) {
        c.scale(4,1);
        type(mark,32,33,43,'700 37px '+stack);
        if(kind===2) rect(ink,49,9,6,6);
      } else if(chain) {
        if(chain[3]==='7') {
          rect('#f8f6ed',0,0,256,64);
          for(const x of [0,195]) {
            rect('#de6726',x,9,61,13);
            rect('#138365',x,25,61,14);
            rect('#ca2528',x,42,61,13);
          }
          type(chain[2],128,33,123,'800 25px Arial',background);
        } else type(chain[2],128,33,221,'bold 30px '+stack);
      } else if(shop.street==='apliu' && kind===4 && zh!==categories[kind][0]){
        type(zh,128,25,230,'800 37px '+stack);
        type(en.toUpperCase(),128,52,222,'bold 14px Arial');
      } else if(style===0 || style===1) {
        rect(ink,19,12,38,40);
        type(mark,38,33,30,'700 24px '+stack,background);
        c.textAlign='left';
        type(style ? zh : en,68,33,167,'600 27px '+(style?stack:latin));
      } else if(style===2) {
        type(zh,73,33,109,'600 23px '+stack);
        type(en,187,34,100,'600 18px '+latin);
      } else if(style===3) {
        type(zh,128,25,219,'600 25px '+stack);
        type(en,128,48,200,'500 13px '+latin);
      } else {
        const chinese=style===4 && !luxe && kind!==3;
        type(chinese?zh:en,128,33,luxe?144:197,(luxe?'500 22px ':'600 29px ')+(chinese?stack:latin));
      }
    });
    texture.needsUpdate = true;
    return tile + 64;
  }
  // Prepaint before the first GPU upload, including side-street shops.
  for(const pool of brands) for(const shop of pool) { sign(shop); sign(shop,true); }
  return {texture, sign};
}

export const retailAtlas = {columns: CH_COLS, rows: CH_ROWS, interiors: 24};
