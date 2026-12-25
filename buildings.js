import * as THREE from 'three';
import { height as terrainHeight } from './elevation.js';

const CELL = 256;
const GUTTER = 5;
const GRID = 8;
const SKYLINE_CHUNK = 230;
const DETAIL_CHUNK = 115;
const BUILDING_STYLES = [
  {tiles: [1, 2, 3], floor: 3.08, bay: 2.55, tones: [0xe6d0aa, 0xded2ac, 0xe1cab9, 0xd4d1b2, 0xd7c9ab], relief: 'air'},
  {tiles: [4, 5, 6], floor: 3.28, bay: 2.38, tones: [0xefe6ce, 0xd3dfd4, 0xdadcd1, 0xe7d5c4, 0xc8d6cf], relief: 'air'},
  {tiles: [7, 8, 9], floor: 3.16, bay: 3.13, tones: [0xe5d8b9, 0xd4dcca, 0xe6c6b1, 0xe5dfcb], relief: 'balcony'},
  {tiles: [10, 11], floor: 3.5, bay: 3.35, tones: [0xdbcec0, 0xd2d3ce, 0xd5c5ae, 0xe3dccf], relief: 'sill'},
  {tiles: [12, 13, 14], floor: 3.82, bay: 2.15, tones: [0xb2dce7, 0x98b3c6, 0xb6c7c7, 0xc0dae0, 0xb4c6b8], relief: 'glass'},
  {tiles: [15, 16, 17], floor: 3.58, bay: 3.68, tones: [0xe3ccb5, 0xccc2b8, 0xd6dccb, 0xe3d6bf], relief: 'sill'},
];
const SIGNS = [
  ['茶餐廳', 'CHA CHAAN TENG', '#b92b23', '#ffe6a4'],
  ['祥記車仔麵', 'CHEUNG KEE NOODLES', '#e8ba52', '#362e28'],
  ['永發冰室', 'WING FAT CAFE', '#155c58', '#fff3c9'],
  ['龍城藥房', 'LUNG SHING DISPENSARY', '#f1e6cf', '#b31320'],
  ['金記燒味', 'KAM KEE ROAST MEAT', '#ae2821', '#ffe292'],
  ['美麗都鐘錶', 'MIRADOR WATCH CO.', '#184c56', '#f3d998'],
  ['香港茶莊', 'HONG KONG TEA CO.', '#733f31', '#f0d99f'],
  ['星光眼鏡', 'STAR OPTICAL', '#284d77', '#f5ead2'],
  ['百樂餅家', 'PARK BAKERY', '#b88d3c', '#333320'],
  ['珍珠奶茶', 'PEARL MILK TEA', '#7f4466', '#ffe5de'],
  ['德昌百貨', 'TAK CHEONG STORE', '#ede5d0', '#8a362b'],
  ['利安找換', 'LI ON EXCHANGE', '#15745e', '#fff0a0'],
  ['順興金行', 'SHUN HING JEWELLERY', '#7f2028', '#ffdf83'],
  ['廣東道', 'CANTON ROAD', '#1e514e', '#e6ede0'],
  ['尖沙咀', 'TSIM SHA TSUI', '#702530', '#f6d886'],
  ['裕華國貨', 'YUE HWA EMPORIUM', '#ce9a40', '#713020'],
];

function randomSource(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function rect(context, color, x, y, w, h) {
  context.fillStyle = color;
  context.fillRect(x, y, w, h);
}

function scatter(context, random, count, colors, x, y, w, h, maxSize) {
  for (let i = 0; i < count; i++) {
    rect(context, colors[i % colors.length], x + random() * w, y + random() * h, random() * maxSize + 1, random() * maxSize + 1);
  }
}

function glass(context, random, x, y, w, h, lit, office) {
  const gradient = context.createLinearGradient(x, y, x + w * 0.35, y + h);
  if (lit) {
    gradient.addColorStop(0, '#caac72');
    gradient.addColorStop(0.56, '#e4d4a6');
    gradient.addColorStop(1, '#8c8066');
  } else if (office) {
    gradient.addColorStop(0, '#80a4ae');
    gradient.addColorStop(0.26, '#608596');
    gradient.addColorStop(0.61, '#55768a');
    gradient.addColorStop(1, '#294553');
  } else {
    gradient.addColorStop(0, '#719095');
    gradient.addColorStop(0.4, '#4a6367');
    gradient.addColorStop(1, '#283d40');
  }
  rect(context, gradient, x, y, w, h);
  context.save();
  context.beginPath();
  context.rect(x, y, w, h);
  context.clip();
  context.fillStyle = 'rgba(199,226,226,0.14)';
  context.beginPath();
  context.moveTo(x, y + h * .13);
  context.lineTo(x + w, y - h * .08);
  context.lineTo(x + w, y + h * .32);
  context.lineTo(x, y + h * .47);
  context.fill();
  if (!office && random() > .38) {
    rect(context, 'rgba(223,217,190,.33)', x + w * .65, y, w * .35, h);
    for (let cx = x + w * .66; cx < x + w; cx += 6) rect(context, '#ddd6bc42', cx, y, 1, h);
  }
  if (office && random() > .35) {
    for (let cy = y + h * .5; cy < y + h * .87; cy += 5) rect(context, '#d7d9c339', x, cy, w, 1);
  }
  context.restore();
}

function acArtwork(context, x, y, w, h) {
  rect(context, '#242c2a65', x + 5, y + 6, w, h);
  rect(context, '#a9ac9e', x, y, w, h);
  rect(context, '#d7d5c5', x, y, w, h * .19);
  rect(context, '#76796e', x + w * .08, y + h * .21, w * .59, h * .7);
  context.beginPath();
  context.arc(x + w * .38, y + h * .56, h * .29, 0, Math.PI * 2);
  context.fillStyle = '#424947';
  context.fill();
  for (let yy = y + h * .21; yy < y + h * .9; yy += Math.max(2, h / 10)) {
    rect(context, '#adb1a2', x + w * .07, yy, w * .61, 1);
  }
  rect(context, '#8e3e28', x + w * .79, y + h * .31, w * .11, h * .08);
  rect(context, '#cbcbbd', x + w * .78, y + h * .43, w * .13, h * .31);
}

function paintFacade(context, number, random) {
  const office = number >= 12 && number <= 14;
  const tile = number >= 4 && number <= 6;
  const balcony = number >= 7 && number <= 9;
  const masonry = number >= 15;
  const broad = number >= 10;
  rect(context, office ? '#829aa3' : '#e8e3d8', 0, 0, CELL, CELL);
  if (!office) {
    const wash = context.createLinearGradient(0, 0, 70, 255);
    wash.addColorStop(0, '#605d531e');
    wash.addColorStop(0.21, '#f6f0d41e');
    wash.addColorStop(1, '#87817329');
    rect(context, wash, 0, 0, CELL, CELL);
    if (tile || masonry) {
      const step = masonry ? 42 : 14;
      for (let y = 0; y < CELL; y += step) {
        rect(context, '#665f543d', 0, y, CELL, 1.1);
        for (let x = (masonry && Math.round(y / step) % 2 ? step : 0); x < CELL; x += masonry ? step * 2 : step) {
          rect(context, '#6f675836', x, y, 1.1, step);
        }
      }
    }
    for (let i = 0; i < 22; i++) {
      rect(context, i % 3 === 0 ? '#594f432c' : '#594f4315', random() * 252, random() * 65, 0.8 + random() * 4, 18 + random() * 143);
    }
    scatter(context, random, 350, ['#1d23140f', '#fff9e527', '#382d2616'], 0, 0, 256, 256, 3);
  }
  const x = office ? 8 : balcony ? 26 : broad ? 21 : 44;
  const y = office ? 7 : 41;
  const w = office ? 240 : balcony ? 205 : broad ? 215 : 166;
  const h = office ? 215 : balcony ? 178 : broad ? 171 : 132;
  rect(context, '#28313391', x - 6, y - 6, w + 12, h + 13);
  rect(context, '#3c4141', x - 2, y - 2, w + 4, h + 4);
  rect(context, office ? '#a6bcc2' : '#b0ad9e', x, y, w, h);
  const panes = balcony || office ? 2 : 3;
  for (let pane = 0; pane < panes; pane++) {
    const paneWidth = w / panes;
    const start = x + pane * paneWidth + 3;
    glass(context, random, start, y + 4, paneWidth - 6, h - 8, random() < (number % 3 === 1 ? .19 : .07), office);
    if (!office && !balcony) {
      rect(context, '#a4a69e', start, y + h * .34, paneWidth - 6, 3);
      rect(context, '#444c4a', start + paneWidth * .68, y + h * .58, 2, 7);
    }
  }
  rect(context, office ? '#8098a1' : '#f0ede2', x - 8, y + h + 1, w + 18, office ? 2 : 6);
  rect(context, '#3b403f85', x - 4, y + h + 7, w + 13, 4);
  if (office) {
    rect(context, '#3a4850', 0, 224, CELL, 25);
    rect(context, '#778a91', 0, 228, CELL, 3);
    rect(context, '#a8b7bc', 0, 250, CELL, 3);
    rect(context, '#ced9d9', 2, 0, 3, CELL);
    if (number === 14) rect(context, '#bac7bf', 126, 0, 5, CELL);
  } else if (balcony) {
    rect(context, '#3d454648', 17, 160, 225, 65);
    for (let xx = 18; xx <= 243; xx += 13) rect(context, '#484f4a', xx, 166, 2.5, 60);
    rect(context, '#363d3a', 16, 159, 226, 5);
    rect(context, '#e1ddd2', 15, 224, 229, 9);
    if (number === 8) rect(context, '#a3ac9eb3', 132, 173, 49, 49);
  } else if (!broad || number === 17) {
    if (number % 3 !== 1) acArtwork(context, 140, 190, 72, 44);
    rect(context, '#5f605970', number % 2 ? 19 : 230, 0, 3, CELL);
    rect(context, '#8b8d84', number % 2 ? 17 : 228, 0, 2, CELL);
    if (number === 3 || number === 5) {
      rect(context, '#4f5251', x + 5, y + h * .55, w - 9, 3);
      for (let xx = x + 9; xx < x + w; xx += 15) rect(context, '#555952', xx, y + 10, 2, h - 12);
    }
  }
  if (!office) {
    rect(context, '#6f6d6152', 0, 7, CELL, 4);
    rect(context, '#f9f4e8b0', 0, 10, CELL, 3);
    if (masonry) rect(context, '#9c9588', 0, 15, CELL, 11);
  }
}

function paintShop(context, index, random) {
  const scheme = ['#5e422e', '#555d4f', '#6c312e', '#395258', '#777468', '#624a36'][index % 6];
  rect(context, scheme, 0, 0, 256, 256);
  rect(context, '#b8a38b', 4, 3, 248, 250);
  rect(context, '#382d25', 11, 19, 235, 230);
  if (index === 23) {
    rect(context, '#8d8f87', 22, 36, 211, 199);
    for (let y = 40; y < 235; y += 6) {
      rect(context, '#555950', 22, y, 211, 1);
      rect(context, '#a5a69b', 22, y + 1, 211, 1);
    }
    rect(context, '#4d4b41', 22, 227, 211, 8);
  } else {
    rect(context, '#58422e', 23, 36, 211, 187);
    const gradient = context.createLinearGradient(0, 35, 0, 232);
    gradient.addColorStop(0, '#d0b887');
    gradient.addColorStop(.14, '#9c8051');
    gradient.addColorStop(.5, '#4a452e');
    gradient.addColorStop(1, '#39382e');
    rect(context, gradient, 25, 38, 207, 179);
    for (let x = 30; x < 218; x += 37) {
      rect(context, '#ffdb99', x, 46, 22, 4);
      rect(context, '#eecb8e76', x - 3, 44, 29, 8);
    }
    for (let y = 105; y < 215; y += 32) {
      rect(context, '#443729', 30, y, 198, 8);
      for (let x = 34; x < 224; x += 9 + random() * 12) {
        const h = 9 + random() * 16;
        rect(context, ['#b85f37', '#bfaa71', '#adb08d', '#8a9c6e', '#d1c3a1'][Math.floor(random() * 5)], x, y - h, 5 + random() * 7, h);
      }
    }
    rect(context, '#295c5e37', 25, 36, 207, 188);
    rect(context, '#d2ded523', 30, 43, 193, 14);
    for (let x = 23; x < 240; x += 69) {
      rect(context, '#352f28', x, 38, 5, 187);
      rect(context, '#ad9f80', x + 4, 38, 2, 187);
    }
    rect(context, '#b4aca0', 20, 223, 219, 4);
    rect(context, '#6f6860', 13, 233, 232, 7);
  }
  rect(context, scheme, 10, 16, 235, 15);
}

function paintSign(context, number, vertical) {
  const [chinese, english, background, ink] = SIGNS[number];
  rect(context, background, 0, 0, 256, 256);
  const glaze = context.createLinearGradient(0, 0, 0, 256);
  glaze.addColorStop(0, '#fff1d236');
  glaze.addColorStop(.53, '#fff1d207');
  glaze.addColorStop(1, '#231c1b49');
  rect(context, glaze, 0, 0, 256, 256);
  context.strokeStyle = ink;
  context.lineWidth = 2.2;
  context.strokeRect(5, 7, 246, 242);
  context.globalAlpha = .43;
  context.strokeRect(10, 14, 236, 228);
  context.globalAlpha = 1;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = ink;
  const stack = '"Noto Sans CJK HK", "Noto Sans CJK TC", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  context.shadowColor = '#24161680';
  context.shadowOffsetY = 3;
  if (vertical) {
    context.font = 'bold 88px ' + stack;
    const chars = [...chinese];
    for (let i = 0; i < chars.length; i++) {
      const center = 22 + (i + .5) * 182 / chars.length;
      context.save();
      context.translate(128, center);
      context.scale(1.5, Math.min(.57, 2.05 / chars.length));
      context.fillText(chars[i], 0, 0);
      context.restore();
    }
    context.font = 'bold 18px Arial, sans-serif';
    context.fillText(english, 128, 227, 209);
  } else {
    context.save();
    context.translate(128, 100);
    context.scale(1, 2.55);
    context.font = 'bold ' + Math.floor(220 / chinese.length) + 'px ' + stack;
    context.fillText(chinese, 0, 0, 224);
    context.restore();
    context.save();
    context.translate(128, 198);
    context.scale(1, 1.72);
    context.font = 'bold 20px Arial, sans-serif';
    context.fillText(english, 0, 0, 222);
    context.restore();
  }
}

function makeAtlas() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = CELL * GRID;
  const surface = canvas.getContext('2d');
  const tile = document.createElement('canvas');
  tile.width = tile.height = CELL;
  const context = tile.getContext('2d');
  const random = randomSource(95817);
  for (let i = 0; i < GRID * GRID; i++) {
    context.clearRect(0, 0, CELL, CELL);
    if (i === 0) rect(context, '#fff', 0, 0, CELL, CELL);
    else if (i <= 17) paintFacade(context, i, random);
    else if (i <= 23) paintShop(context, i, random);
    else if (i === 24) {
      rect(context, '#9f9b8e', 0, 0, CELL, CELL);
      scatter(context, random, 1500, ['#716f6540', '#c7c0ad55', '#514c3c32'], 0, 0, 256, 256, 5);
      rect(context, '#66655a5f', 1, 0, 2, CELL);
      rect(context, '#66655a5f', 0, 1, CELL, 2);
    } else if (i === 25) {
      rect(context, '#c7c6b7', 0, 0, CELL, CELL);
      acArtwork(context, 3, 1, 249, 246);
    } else if (i === 26 || i === 27) {
      rect(context, i === 26 ? '#c8c3ae' : '#758981', 0, 0, CELL, CELL);
      scatter(context, random, 500, ['#6e665234', '#c6c1a54b', '#6f6c4d3d'], 0, 0, 256, 256, 4);
      for (let y = 0; y < CELL; y += 42) rect(context, '#6c64564e', 0, y, CELL, 1.5);
    } else if (i === 28 || i === 29) {
      for (let x = 0; x < CELL; x += 32) rect(context, x % 64 ? '#e8dbc0' : i === 28 ? '#a92f28' : '#2d786f', x, 0, 32, CELL);
      rect(context, '#39332552', 0, 215, CELL, 41);
    } else if (i === 30 || i === 31) {
      rect(context, i === 30 ? '#426466' : '#b7b4aa', 0, 0, CELL, CELL);
      for (let x = 4; x < CELL; x += 13) {
        rect(context, '#1c232642', x, 0, 2, CELL);
        rect(context, '#e4e6d730', x + 2, 0, 2, CELL);
      }
    } else {
      paintSign(context, (i - 32) % SIGNS.length, i >= 48);
    }
    const x = i % GRID * CELL;
    const y = Math.floor(i / GRID) * CELL;
    const span = CELL - 2 * GUTTER;
    surface.drawImage(tile, x + GUTTER, y + GUTTER, span, span);
    surface.drawImage(tile, 0, 0, 1, CELL, x, y + GUTTER, GUTTER, span);
    surface.drawImage(tile, CELL - 1, 0, 1, CELL, x + CELL - GUTTER, y + GUTTER, GUTTER, span);
    surface.drawImage(tile, 0, 0, CELL, 1, x, y, CELL, GUTTER);
    surface.drawImage(tile, 0, CELL - 1, CELL, 1, x, y + CELL - GUTTER, CELL, GUTTER);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function cityMaterial() {
  const material = new THREE.MeshLambertMaterial({map: makeAtlas(), vertexColors: true});
  const atlasSize = CELL * GRID;
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      attribute float tileId;
      varying float vTileId;`).replace('#include <uv_vertex>', `#include <uv_vertex>
      vTileId = tileId;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying float vTileId;`).replace('#include <map_fragment>', `
      float cell = floor(vTileId + 0.5);
      vec2 bay = floor(vMapUv + vec2(0.0001));
      float variation = fract(sin(dot(bay, vec2(36.871, 78.233)) + cell * 13.6) * 43758.5453);
      if (cell >= 1.0 && cell <= 17.0) {
        if (cell <= 9.0) cell = 1.0 + floor((cell - 1.0) / 3.0) * 3.0 + floor(variation * 3.0);
        else if (cell <= 11.0) cell = 10.0 + floor(variation * 2.0);
        else cell = 12.0 + floor((cell - 12.0) / 3.0) * 3.0 + floor(variation * 3.0);
      }
      vec2 tileOrigin = vec2(mod(cell, ${GRID}.0), floor(cell / ${GRID}.0)) / ${GRID}.0;
      vec2 localUv = vec2(vMapUv.x, -vMapUv.y);
      vec2 derivativesX = dFdx(localUv);
      vec2 derivativesY = dFdy(localUv);
      float tileScale = ${CELL - GUTTER * 2}.0 / ${atlasSize}.0;
      vec2 atlasUv = tileOrigin + ${GUTTER}.0 / ${atlasSize}.0 + fract(localUv + vec2(0.0, 0.00001)) * tileScale;
      vec4 facadeSample = textureGrad(map, atlasUv, derivativesX * tileScale, derivativesY * tileScale);
      if (cell >= 1.0 && cell <= 17.0) {
        facadeSample.rgb *= 0.84 + variation * 0.24;
        float reflection = smoothstep(0.07, 0.42, normalize(vViewPosition).y * -1.0);
        if(cell>=12.0&&cell<=14.0)facadeSample.rgb=mix(facadeSample.rgb,vec3(.66,.82,.96),.34*reflection);
      }
      diffuseColor *= facadeSample;
    `).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if (cell >= 32.0) totalEmissiveRadiance += 0.155 * facadeSample.rgb;
      if (cell >= 18.0 && cell <= 22.0) totalEmissiveRadiance += 0.125 * facadeSample.rgb;`);
  };
  return material;
}

class Batch {
  constructor(x, z) {
    this.x = x;
    this.z = z;
    this.positions = [];
    this.normals = [];
    this.uv = [];
    this.colors = [];
    this.tiles = [];
    this.indices = [];
    this.color = new THREE.Color();
    this.colorCache = new Map();
  }

  face(points, tile, color, uScale, vScale, roof = false) {
    const [a, b, c] = points;
    const abX = b[0] - a[0], abY = b[1] - a[1], abZ = b[2] - a[2];
    const acX = c[0] - a[0], acY = c[1] - a[1], acZ = c[2] - a[2];
    const nx = abY * acZ - abZ * acY;
    const ny = abZ * acX - abX * acZ;
    const nz = abX * acY - abY * acX;
    const length = Math.hypot(nx, ny, nz);
    if (length < .0001) return;
    let tint = this.colorCache.get(color);
    if (!tint) {
      this.color.setHex(color);
      tint = [Math.round(this.color.r * 255), Math.round(this.color.g * 255), Math.round(this.color.b * 255)];
      this.colorCache.set(color, tint);
    }
    const base = this.tiles.length;
    for (let i = 0; i < points.length; i++) {
      const [x, y, z] = points[i];
      this.positions.push(x - this.x, y, z - this.z);
      this.normals.push(Math.round(nx / length * 127), Math.round(ny / length * 127), Math.round(nz / length * 127));
      if (roof) this.uv.push(x / 4, z / 4);
      else this.uv.push(i === 1 || i === 2 ? uScale : 0, i >= 2 ? vScale : 0);
      this.colors.push(tint[0], tint[1], tint[2]);
      this.tiles.push(tile);
    }
    this.indices.push(base, base + 1, base + 2);
    if (points.length === 4) this.indices.push(base, base + 2, base + 3);
  }

  mesh(material) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('normal', new THREE.Int8BufferAttribute(this.normals, 3, true));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    geometry.setAttribute('color', new THREE.Uint8BufferAttribute(this.colors, 3, true));
    geometry.setAttribute('tileId', new THREE.Uint8BufferAttribute(this.tiles, 1));
    geometry.setIndex(this.indices);
    geometry.computeBoundingSphere();
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(this.x, 0, this.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }
}

function edgeFrame(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const tx = (b[0] - a[0]) / length;
  const tz = (b[1] - a[1]) / length;
  return {length, point: (u, y, d = 0) => [a[0] + tx * u - tz * d, y, a[1] + tz * u + tx * d], nx: -tz, nz: tx};
}

function panel(batch, edge, u0, u1, y0, y1, d, tile, tint = 0xffffff, uScale = 1, vScale = 1) {
  batch.face([edge.point(u0, y0, d), edge.point(u1, y0, d), edge.point(u1, y1, d), edge.point(u0, y1, d)], tile, tint, uScale, vScale);
}

function beam(batch, edge, u0, u1, y0, y1, d0, d1, tile, tint, sides = 0, repeat = 1, back = false) {
  const a = edge.point(u0, y0, d0), b = edge.point(u1, y0, d0);
  const c = edge.point(u1, y0, d1), d = edge.point(u0, y0, d1);
  const A = edge.point(u0, y1, d0), B = edge.point(u1, y1, d0);
  const C = edge.point(u1, y1, d1), D = edge.point(u0, y1, d1);
  batch.face([d, c, C, D], tile, tint, repeat, 1);
  batch.face([A, D, C, B], sides, tint, repeat, 1);
  batch.face([d, a, A, D], sides, tint, 1, 1);
  batch.face([b, c, C, B], sides, tint, 1, 1);
  batch.face([a, b, c, d], sides, tint, 1, 1);
  if (back) batch.face([b, a, A, B], tile, tint, repeat, 1);
}

function roadIndex(roads) {
  const size = 55;
  const cells = new Map();
  for (const road of roads) {
    const points = road.p || [];
    const width = Math.max(2, Number(road.w) || 6);
    for (let i = 1; i < points.length; i++) {
      const [ax, az] = points[i - 1], [bx, bz] = points[i];
      const dx = bx - ax, dz = bz - az, lengthSq = dx * dx + dz * dz;
      if (lengthSq < .04) continue;
      const segment = {ax, az, dx, dz, lengthSq, width};
      const padding = 27 + width / 2;
      for (let x = Math.floor((Math.min(ax, bx) - padding) / size); x <= Math.floor((Math.max(ax, bx) + padding) / size); x++) {
        for (let z = Math.floor((Math.min(az, bz) - padding) / size); z <= Math.floor((Math.max(az, bz) + padding) / size); z++) {
          const key = `${x},${z}`;
          if (!cells.has(key)) cells.set(key, []);
          cells.get(key).push(segment);
        }
      }
    }
  }
  return edge => {
    const [x, , z] = edge.point(edge.length / 2, 0);
    let best;
    let bestScore = 30;
    const nearby = cells.get(`${Math.floor(x / size)},${Math.floor(z / size)}`) || [];
    for (const segment of nearby) {
      const t = Math.max(0, Math.min(1, ((x - segment.ax) * segment.dx + (z - segment.az) * segment.dz) / segment.lengthSq));
      const dx = segment.ax + segment.dx * t - x, dz = segment.az + segment.dz * t - z;
      const distance = Math.hypot(dx, dz);
      const facing = (dx * edge.nx + dz * edge.nz) / Math.max(.01, distance);
      if (facing < .35 || distance < segment.width * .24) continue;
      const clearance = distance - segment.width * .5;
      const score = clearance + 5 * (1 - facing);
      if (score < bestScore) {
        bestScore = score;
        best = {clearance, width: segment.width};
      }
    }
    return best;
  };
}

function shops(batch, edge, ground, random, clearance, commercial, details) {
  const shopCount = Math.max(1, Math.min(12, Math.round(edge.length / (commercial ? 5.8 : 4.6))));
  const width = edge.length / shopCount;
  for (let shop = 0; shop < shopCount; shop++) {
    const u0 = shop * width;
    const u1 = u0 + width;
    const [x, , z] = edge.point((u0 + u1) / 2, 0);
    const grade = terrainHeight(x, z);
    const shopEdge = {point: (u, y, d = 0) => edge.point(u, y + grade, d)};
    const gap = Math.min(.38, width * .08);
    const sign = Math.floor(random() * SIGNS.length);
    const facade = 18 + Math.floor(random() * 6);
    const ornament = randomSource(Math.floor(random() * 4294967296));
    if (!details) {
      panel(batch, shopEdge, u0, u1, .05, ground, .014, facade);
      panel(batch, shopEdge, u0 + gap, u1 - gap, ground * .69, ground * .94, .105, 32 + sign);
      continue;
    }
    if (clearance > 1.6 && ornament() < .42) {
      const awning = ornament() < .5 ? 28 : 29;
      batch.face([shopEdge.point(u0 + gap, ground * .65, .03), shopEdge.point(u0 + gap, ground * .57, 1.18), shopEdge.point(u1 - gap, ground * .57, 1.18), shopEdge.point(u1 - gap, ground * .65, .03)], awning, 0xffffff, 1, 1);
      panel(batch, shopEdge, u0 + gap, u1 - gap, ground * .53, ground * .57, 1.18, awning);
    }
    if (ornament() > .52) beam(batch, shopEdge, u0 + .04, u0 + gap, .03, ground * .7, 0, .12, 0, 0xc0aa8d);
    if (ornament() < .32 && clearance > 1.6 && width > 3.3) {
      const base = Math.max(4.15, ground * .89);
      const rise = 2.7 + ornament() * 1.5;
      const support = u0 + width * .72;
      const reach = Math.min(clearance + 1.2, 2.2 + ornament() * 1.4);
      beam(batch, shopEdge, support - .06, support + .06, base + rise - .32, base + rise - .19, 0, reach, 0, 0x59574f);
      beam(batch, shopEdge, support - .04, support + .04, base + .24, base + .31, 0, reach, 0, 0x716c62);
      const lateral = {point: (d, y, thickness = 0) => shopEdge.point(support - thickness, y, d)};
      beam(batch, lateral, .58, reach, base, base + rise, -.085, .085, 48 + sign, 0xf7e7d1, 0, 1, true);
    }
  }
}

function relief(batch, edge, ground, floors, floorHeight, columns, style, tint, random) {
  if (style === 'glass' || edge.length < 3.2) return;
  const width = edge.length / columns;
  for (let n = 0; n < Math.min(floors, 3); n++) {
    const y = ground + n * floorHeight;
    for (let col = 0; col < Math.min(columns, 14); col++) {
      const x = (col + .5) * width;
      if (style === 'balcony') {
        if (n > 1 || random() < .24) continue;
        beam(batch, edge, x - width * .43, x + width * .43, y + floorHeight * .087, y + floorHeight * .14, 0, .53, 0, tint);
        beam(batch, edge, x - width * .43, x + width * .43, y + floorHeight * .36, y + floorHeight * .383, .49, .54, 0, 0x575b54);
        for (let i = 0; i < 3; i++) {
          const post = x + (i - 1) * width * .4;
          panel(batch, edge, post - .016, post + .016, y + floorHeight * .14, y + floorHeight * .36, .535, 0, 0x535953);
        }
      } else {
        if (style === 'air' && random() < .46) {
          const ac = x + width * .19;
          beam(batch, edge, ac - width * .14, ac + width * .14, y + floorHeight * .087, y + floorHeight * .252, .035, .25, 25, 0xe7e2d2);
        }
        if (n < 3 && random() < .37) {
          const bottom = style === 'sill' ? .17 : .30;
          beam(batch, edge, x - width * .36, x + width * .36, y + floorHeight * bottom, y + floorHeight * (bottom + .023), 0, .13, 0, tint);
        }
      }
    }
  }
}

function signedArea(points) {
  let area = 0;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) area += points[j][0] * points[i][1] - points[i][0] * points[j][1];
  return area / 2;
}

function rooftop(batch, points, center, height, area, edges, random, style, details, buildingHeight) {
  const roofColor = [0xc8bbb2, 0xb2ad9f, 0xbeb9aa, 0xb6bab0][Math.floor(random() * 4)];
  if (!details) {
    const triangles = THREE.ShapeUtils.triangulateShape(points.map(p => new THREE.Vector2(p[0], p[1])), []);
    for (const triangle of triangles) {
      const ordered = triangle.map(i => points[i]);
      if (signedArea(ordered) > 0) ordered.reverse();
      batch.face(ordered.map(([x, z]) => [x, height, z]), 24, roofColor, 1, 1, true);
    }
    return;
  }
  if (buildingHeight < 5 || area < 27) return;
  const parapet = style.relief === 'glass' ? .46 : .54;
  for (const edge of edges) {
    if (edge.length < .6) continue;
    beam(batch, edge, 0, edge.length, height - .13, height + parapet, -.19, .095, 0, roofColor);
  }
  const [x, z] = center;
  let inside = false;
  let radius = Infinity;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, az] = points[j], [bx, bz] = points[i];
    if ((az > z) !== (bz > z) && x < ax + (bx - ax) * (z - az) / (bz - az)) inside = !inside;
    const dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    radius = Math.min(radius, Math.hypot(ax + t * dx - x, az + t * dz - z));
  }
  if (!inside || radius < 2.6) return;
  const width = Math.min(5.7, radius * .8);
  const depth = Math.min(4.25, radius * .65);
  const rooftopEdge = edgeFrame([x - width / 2, z - depth / 2], [x + width / 2, z - depth / 2]);
  const head = 1.8 + random() * 1.4;
  beam(batch, rooftopEdge, 0, width, height, height + head, 0, depth, random() > .72 ? 27 : 26, 0xb7b8ac, 26, 1, true);
  beam(batch, rooftopEdge, -.08, width + .08, height + head - .02, height + head + .13, -.09, depth + .09, 0, 0xc0c2b8, 24, 1, true);
  if (radius > 5) {
    beam(batch, rooftopEdge, .23, width * .58, height, height + 1.08, -1.7, -.42, 31, 0xc5c6be, 31, 1, true);
    beam(batch, rooftopEdge, width * .66, width * .94, height, height + .86, -1.55, -.44, 31, 0xb4b7ae, 31, 1, true);
  }
}

function prepareBuilding(building, findRoad) {
  const points = [];
  for (const point of building.p || []) {
    if (point.every(Number.isFinite) && (!points.length || Math.hypot(point[0] - points.at(-1)[0], point[1] - points.at(-1)[1]) > .03)) points.push(point);
  }
  if (points.length > 2 && Math.hypot(points[0][0] - points.at(-1)[0], points[0][1] - points.at(-1)[1]) < .03) points.pop();
  if (points.length < 3) return;
  const area = signedArea(points);
  if (Math.abs(area) < .5) return;
  if (area > 0) points.reverse();
  const center = [0, 0];
  for (const [x, z] of points) {
    center[0] += x / points.length;
    center[1] += z / points.length;
  }
  const [x, z] = center;
  const height = Math.max(1.65, Math.min(410, Number(building.h) || 12));
  const seed = (Math.imul(Math.round(x * 10), 19349663) ^ Math.imul(Math.round(z * 10), 83492791)) >>> 0;
  const random = randomSource(seed);
  const tags = `${building.type || ''} ${building.name || ''}`.toLowerCase();
  const commercial = /retail|commercial|shop|shopping|mall|market|arcade|plaza|centre|center|商場|中心/.test(tags);
  const monumental = /temple|museum|theatre|theater|cathedral|church|mosque|school|mtr|文化|博物館|清真寺|學校/.test(tags);
  const apartment = /apartment|residential|dwellings|house|mansion|court|garden|花園|大廈/.test(tags) && !commercial;
  const office = !monumental && (height > 120 || (!apartment && (height > 88 || /office|tower|hotel|酒店|寫字樓/.test(tags) || (height > 49 && commercial && random() < .76))));
  const style = BUILDING_STYLES[office ? 4 : monumental ? 5 : commercial && Math.abs(area) > 270 ? 3 : Math.floor(random() * 3)];
  const tint = style.tones[Math.floor(random() * style.tones.length)];
  const ground = Math.min(height * .71, height < 8 ? 3.3 : office || commercial ? 5.3 : 4.0);
  const floorCount = Math.max(1, Math.round((height - ground) / style.floor));
  let base = -Infinity;
  const edges = points.map((point, i) => {
    const edge = edgeFrame(point, points[(i + 1) % points.length]);
    let minGrade = Infinity;
    const steps = Math.max(1, Math.ceil(edge.length / 8));
    for (let step = 0; step <= steps; step++) {
      const [sx, , sz] = edge.point(edge.length * step / steps, 0);
      const grade = terrainHeight(sx, sz);
      base = Math.max(base, grade);
      minGrade = Math.min(minGrade, grade);
    }
    const road = edge.length >= 3 ? findRoad(edge) : undefined;
    const frontage = road && road.clearance < 11.5 && road.clearance > -.7 && ground > 2.6 && !monumental;
    return Object.assign(edge, {
      minGrade,
      road,
      columns: Math.max(1, Math.round(edge.length / style.bay)),
      tile: style.tiles[Math.floor(random() * style.tiles.length)],
      storefront: frontage && (height > 6 || commercial) && random() < (commercial ? .94 : .76),
      seed: Math.floor(random() * 4294967296),
    });
  });
  return {points, center, base, height, area: Math.abs(area), seed, commercial, office, style, tint, ground, floorCount, edges};
}

function drawBuilding(batch, building, details) {
  const {points, center, base, height, area, seed, commercial, office, style, tint, ground, floorCount, edges} = building;
  const floorHeight = (height - ground) / floorCount;
  for (const edge of edges) {
    if (edge.length < .09) continue;
    const {road, columns, tile, storefront} = edge;
    if (!details) {
      panel(batch, edge, 0, edge.length, base + ground, base + height, 0, height < 3.6 || edge.length < 1.1 ? 26 : tile, tint, columns, floorCount);
      const wallTile = !storefront && office && road ? 13 : 26;
      panel(batch, edge, 0, edge.length, base + .01, base + ground, 0, wallTile, tint, columns, 1);
      panel(batch, edge, 0, edge.length, edge.minGrade - .4, base + .01, 0, 26, tint, columns, 1);
      if (height >= 6 && edge.length > 2.2 && style.relief !== 'glass') {
        panel(batch, edge, 0, edge.length, base + height - .37, base + height - .03, .018, 26, tint, columns, 1);
      }
    }
    if (storefront) shops(batch, edge, ground, randomSource(edge.seed), road.clearance, commercial, details);
    if (details && road && road.clearance < 8.5 && height > 8 && area >= 35) {
      relief(batch, edge, base + ground, floorCount, floorHeight, columns, style.relief, tint, randomSource(edge.seed));
    }
  }
  rooftop(batch, points, center, base + height, area, edges, randomSource(seed), style, details, height);
}

function addToChunk(chunks, building, size) {
  const [x, z] = building.center;
  const chunkX = Math.floor(x / size), chunkZ = Math.floor(z / size);
  const key = `${chunkX},${chunkZ}`;
  if (!chunks.has(key)) chunks.set(key, {x: chunkX * size, z: chunkZ * size, buildings: []});
  chunks.get(key).buildings.push(building);
}

// Coordinates and dimensions use metres in the same XZ plane as the road network.
export function buildCity(scene, buildings, roads = [], options = {}) {
  const material = cityMaterial();
  const findRoad = roadIndex(roads);
  const tiles=new Map, active=new Map, group=new THREE.Group();
  const size=150;
  for (const b of buildings) {
    let x=0,z=0;
    for (const point of b.p) {x+=point[0];z+=point[1]}
    x=Math.floor(x/b.p.length/size);z=Math.floor(z/b.p.length/size);
    const key=x+1000*z;
    if(!tiles.has(key))tiles.set(key,{x:x*size,z:z*size,blocks:[]});
    tiles.get(key).blocks.push(b);
  }
  let lx=1e8,lz=1e8,queue=[];
  group.update=(x,z,budget=2)=>{
    if(Math.hypot(x-lx,z-lz)>14){
      lx=x;lz=z;queue=[];
      const radius = 620 + Math.min(500, Math.max(0, (terrainHeight(x, z) - 20) * 3));
      const reach = Math.ceil(radius / size);
      for(const [k,t] of active){
        const d=Math.hypot(x-t.x-size/2,z-t.z-size/2)
        if(d<radius+115)continue;
        for(const mesh of [t.base,t.detail])if(mesh){group.remove(mesh);mesh.geometry.dispose()}
        active.delete(k)
      }
      for(let a=Math.floor(x/size)-reach;a<=Math.floor(x/size)+reach;a++)for(let b=Math.floor(z/size)-reach;b<=Math.floor(z/size)+reach;b++){
        const key=a+1000*b,t=tiles.get(key);if(!t)continue
        const d=Math.hypot(x-t.x-size/2,z-t.z-size/2)
        if(d>radius)continue;
        if(!active.has(key)||(!active.get(key).detailed&&d<245))queue.push({t,d,key})
      }
      queue.sort((a,b)=>a.d-b.d)
    }
    while(queue.length&&(budget-->0||queue[0].d<240)){
      const {t,d,key}=queue.shift()
      const record=active.get(key)||{x:t.x,z:t.z}
      const blocks=t.blocks.map(b=>prepareBuilding(b,findRoad)).filter(Boolean)
      for(const detail of [false,true]){
        if(detail?d>245:active.has(key))continue;
        const batch=new Batch(t.x,t.z)
        for(const b of blocks)drawBuilding(batch,b,detail)
        if(batch.tiles.length){let mesh=batch.mesh(material);group.add(mesh);record[detail?'detail':'base']=mesh}
        if(detail)record.detailed=true
      }
      active.set(key,record)
    }
  }
  scene.add(group);group.update(options.x||0,options.z||0,22);return group
}
