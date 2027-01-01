import {displayPanel,shopAtlas} from './shop-atlas.js';
import {cutFaces} from './building-clearance.js'
import {nightFactor} from './world.js'
import * as THREE from 'three';
import { height as terrainHeight } from './elevation.js';
import { districtProfileAt, profileFor } from './photo-roads.js';
import { shopTexture } from "./photo-fronts.js";
import { localTenant, makeRetailArtwork, retailAtlas, retailPlanner } from './storefronts.js';
import { compact } from './mobile-profile.js';
import { drapeSegment } from './drape.js';
import { facadePhotoFor, loadFacadePhotos, photoFacadeFlag, photoFacadeStart } from './facade-photos.js';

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
const FRONTAGE_STYLES = {
  market: {facade: 1, retail: .84},
  office: {facade: 4, retail: .16},
  luxury: {facade: 5, retail: .58},
  residential: {facade: 1, retail: .19},
  industrial: {facade: 3, retail: .05},
  express: {facade: 3, retail: 0},
  coastal: {facade: 2, retail: .13},
  mountain: {facade: 2, retail: .03},
  tram: {facade: 0, retail: .66},
};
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
  const walls = ['#e9e4d6', '#dfded0', '#e1e3d9', '#e5dbca', '#e7e3dc', '#daddd6'];
  rect(context, office ? ['#829aa3', '#829b9a', '#8f9ca5'][number - 12] : walls[(number - 1) % walls.length], 0, 0, CELL, CELL);
  if (!office) {
    const wash = context.createLinearGradient(0, 0, 70, 255);
    wash.addColorStop(0, '#605d531e');
    wash.addColorStop(0.21, '#f6f0d41e');
    wash.addColorStop(1, '#87817329');
    rect(context, wash, 0, 0, CELL, CELL);
    if (tile || masonry) {
      const step = masonry ? (number === 16 ? 32 : 43) : [12, 17, 22][number - 4];
      for (let y = 0; y < CELL; y += step) {
        rect(context, '#665f543d', 0, y, CELL, 1.1);
        for (let x = (masonry && Math.round(y / step) % 2 ? step : 0); x < CELL; x += masonry ? step * 2 : step) {
          rect(context, '#6f675836', x, y, 1.1, step);
        }
      }
    }
    if (number === 2 || number === 6 || number === 16) {
      rect(context, '#9f9b8840', 0, 38, 27, CELL - 38);
      rect(context, '#f2eee583', 27, 38, 3, CELL - 38);
      rect(context, '#5a554437', 30, 38, 3, CELL - 38);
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
    if (number === 13) {
      const blind = y + h * (pane === 0 ? .57 : .31);
      rect(context, '#9aada8a3', start, y + 4, paneWidth - 6, blind - y);
      for (let line = y + 7; line < blind; line += 4) rect(context, '#475a5e50', start, line, paneWidth - 6, 1);
    }
    if ((number === 6 || number === 17) && pane === 0) {
      rect(context, '#868b7ee0', start, y + h * .68, paneWidth - 6, h * .32 - 4);
      rect(context, '#bec0abd5', start, y + h * .68, paneWidth - 6, 3);
    }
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
    if (number === 8) rect(context, '#a3ac9eb3', 132, 163, 90, 59);
    if (number === 9) {
      rect(context, '#748581ba', 23, 166, 206, 54);
      rect(context, '#acb5aeb0', 24, 169, 205, 2);
    }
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

function shutter(context) {
  rect(context,'#878a87',0,0,256,256);
  for(let y=0;y<256;y+=6) {
    rect(context,'#505556',0,y,256,1);
    rect(context,'#c5c8c7',0,y+1,256,1);
  }
  rect(context,'#35393b',0,242,256,14);
}

function makeAtlas() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = (compact ? 160 : CELL) * GRID;
  const surface = canvas.getContext('2d');
  if (compact) surface.scale(160/CELL,160/CELL);
  const tile = document.createElement('canvas');
  tile.width = tile.height = CELL;
  const context = tile.getContext('2d');
  const random = randomSource(95817);
  for (let i = 0; i < GRID * GRID; i++) {
    context.clearRect(0, 0, CELL, CELL);
    if (i === 0) rect(context, '#fff', 0, 0, CELL, CELL);
    else if (i <= 17) paintFacade(context, i, random);
    else if (i <= 23) shutter(context);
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
    } else continue;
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

function cityMaterial(artwork, photoFacades) {
  const material = new THREE.MeshLambertMaterial({map: makeAtlas(), vertexColors: true});
  const displaysReady={value:false};
  material.userData.loadShops=shopAtlas(material.map,displaysReady);
  const photoReady = photoFacades ? loadFacadePhotos(material.map, GRID) : {value: false};
  const windows = shopTexture('windows');
  const atlasSize = CELL * GRID;
  material.onBeforeCompile = shader => {
    shader.uniforms.night = nightFactor;
    shader.uniforms.windowMap = {value:windows};
    shader.uniforms.retailMap = {value: artwork.texture};
    shader.uniforms.displaysReady = displaysReady;
    shader.uniforms.photoFacadeReady = photoReady;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      attribute float tileId;
      attribute vec4 facadeGlass;
      uniform float night;
      varying float vTileId;
      varying vec4 vFacadeGlass;`).replace('#include <uv_vertex>', `#include <uv_vertex>
      vTileId = tileId;
      vFacadeGlass = facadeGlass;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      uniform float night;
      varying float vTileId;
      varying vec4 vFacadeGlass;
      uniform sampler2D windowMap;
      uniform sampler2D retailMap;
      uniform bool displaysReady;
      uniform bool photoFacadeReady;`).replace('#include <map_fragment>', `
      float tile = floor(vTileId + 0.5);
      bool stripLight = tile == 8192.;
      if(stripLight)tile=0.;
      bool photoTile = tile >= ${photoFacadeFlag}.0;
      bool photo = photoTile && photoFacadeReady;
      float cell = photoTile ? mod(tile, 32.0) : tile;
      bool shopDisplay = cell >= 48. && cell < 64.;
      if(shopDisplay && !displaysReady)cell=64.+mod(cell,18.);
      vec2 bay = floor(vMapUv + vec2(0.0001));
      float variation = fract(sin(dot(bay, vec2(36.871, 78.233)) + cell * 13.6) * 43758.5453);
      if (cell >= 1.0 && cell <= 17.0) {
        if (cell <= 9.0) cell = 1.0 + floor((cell - 1.0) / 3.0) * 3.0 + floor(variation * 3.0);
        else if (cell <= 11.0) cell = 10.0 + floor(variation * 2.0);
        else cell = 12.0 + floor((cell - 12.0) / 3.0) * 3.0 + floor(variation * 3.0);
      }
      if (photo) cell = ${photoFacadeStart}.0 + floor((tile - ${photoFacadeFlag}.0) / 32.0);
      vec2 tileOrigin = vec2(mod(cell, ${GRID}.0), floor(cell / ${GRID}.0)) / ${GRID}.0;
      vec2 localUv = vec2(vMapUv.x, -vMapUv.y);
      vec2 derivativesX = dFdx(localUv);
      vec2 derivativesY = dFdy(localUv);
      float tileScale = ${CELL - GUTTER * 2}.0 / ${atlasSize}.0;
      vec2 atlasUv = tileOrigin + ${GUTTER}.0 / ${atlasSize}.0 + fract(localUv + vec2(0.0, 0.00001)) * tileScale;
      vec4 facadeSample = textureGrad(map, atlasUv, derivativesX * tileScale, derivativesY * tileScale);
      if (shopDisplay && displaysReady) {
        vec2 uv = vec2(localUv.x,localUv.y+1.);
        vec2 dist = min(uv,1.-uv);
        float shade = smoothstep(0.,.115,min(dist.x,dist.y));
        facadeSample.rgb *= (.58+.42*shade)*(.82+.18*smoothstep(.0,.25,uv.y));
      }
      if (cell >= 82.0 || (cell>=64.0 && textureSize(windowMap,0).x<=1)) {
        vec2 retailGrid = vec2(${retailAtlas.columns}.0, ${retailAtlas.rows}.0);
        float artwork = cell - 64.0;
        vec2 retailCell = vec2(mod(artwork, retailGrid.x), floor(artwork / retailGrid.x));
        vec2 retailUV = clamp(vec2(localUv.x, localUv.y + 1.0), vec2(.016,.037), vec2(.984,.963));
        // Extend the background at the sides of wide fascia boards so
        // characters retain their proportions. Square lightboxes are pre-scaled.
        if(cell>=64.0 + ${retailAtlas.interiors}.0 && vFacadeGlass.r>0.)
          retailUV.x=clamp(.5+(localUv.x-.5)*max(1.,vFacadeGlass.r*4.),.014,.986);
        facadeSample = textureGrad(retailMap, (retailCell + retailUV) / retailGrid,
          derivativesX / retailGrid, derivativesY / retailGrid);
      }
      if (cell >= 64.0 && cell < 64.0 + ${retailAtlas.interiors}.0) {
        vec3 shopNormal = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
        float reflection = pow(1.0 - abs(dot(shopNormal, normalize(vViewPosition))), 2.4);
        // Recesses are shaded below their lintels and beside the jambs.
        vec2 paneUV = vec2(localUv.x, localUv.y + 1.0);
        if (cell<82.0 && textureSize(windowMap,0).x>1) {
          // Row boundaries in the generated 18-window texture.
          const float cuts[7]=float[7](0.,181.,353.,520.,685.,850.,1024.);
          int n=int(cell)-64, row=n/3;
          vec2 span=vec2(502., cuts[row+1]-cuts[row]-10.)/vec2(1536.,1024.);
          vec2 origin=vec2(512.*float(n%3)+5.,cuts[row]+5.)/vec2(1536.,1024.);
          vec3 tangent=normalize(cross(shopNormal,viewMatrix[1].xyz));
          float offset=.046*dot(tangent,normalize(vViewPosition));
          vec2 uv=vec2(.06+.88*paneUV.x+offset,paneUV.y);
          facadeSample=textureGrad(windowMap,origin+span*uv,derivativesX*span,derivativesY*span);
        }
        facadeSample.rgb *= .52 + .48*smoothstep(0.,.15,min(min(paneUV.x,1.-paneUV.x),paneUV.y));
        facadeSample.rgb = mix(facadeSample.rgb, vec3(.20,.29,.34), reflection * .28 * (1.0 - night * .78));
        if (vFacadeGlass.a > .5) {
          // Filter the printed mullions in screen space so distant, oblique
          // storefronts have continuous frames instead of dashed lines.
          vec2 footprint = max(fwidth(paneUV), vec2(.0001));
          float fromPost = min(abs(paneUV.x - vFacadeGlass.r), abs(paneUV.x - vFacadeGlass.g));
          float post = clamp((vFacadeGlass.b - fromPost) / footprint.x + .5, 0., 1.)
                     - clamp((-vFacadeGlass.b - fromPost) / footprint.x + .5, 0., 1.);
          float rail = clamp((paneUV.y - .965) / footprint.y + .5, 0., 1.);
          facadeSample.rgb = mix(facadeSample.rgb, vec3(.07,.08,.083), .66 * max(post, rail));
        }
      }
      if (cell >= 1.0 && cell <= 17.0) {
        facadeSample.rgb *= 0.84 + variation * 0.24;
        float reflection = smoothstep(0.07, 0.42, normalize(vViewPosition).y * -1.0);
        if(cell>=12.0&&cell<=14.0)facadeSample.rgb=mix(facadeSample.rgb,vec3(.66,.82,.96),.22*reflection);
      }
      if (vFacadeGlass.a > 0.5 && cell >= 1.0 && cell <= 17.0) {
        vec2 artwork = fract(localUv + vec2(0.0, 0.00001)) * ${CELL}.0;
        bool office = cell >= 12.0 && cell <= 14.0;
        bool balcony = cell >= 7.0 && cell <= 9.0;
        bool broad = cell >= 10.0;
        vec2 windowStart = vec2(office ? 8.0 : balcony ? 26.0 : broad ? 21.0 : 44.0, office ? 7.0 : 41.0);
        vec2 windowSize = vec2(office ? 240.0 : balcony ? 205.0 : broad ? 215.0 : 166.0, office ? 215.0 : balcony ? 178.0 : broad ? 171.0 : 132.0);
        vec2 windowPixel = artwork - windowStart;
        float bayWidth = windowSize.x / (office || balcony ? 2.0 : 3.0);
        float pane = mod(windowPixel.x, bayWidth);
        float brightness = dot(facadeSample.rgb, vec3(.2126, .7152, .0722));
        bool glazing = windowPixel.x >= 0.0 && windowPixel.x < windowSize.x
          && windowPixel.y >= 4.0 && windowPixel.y < windowSize.y - 4.0
          && pane >= 3.0 && pane < bayWidth - 3.0;
        if (glazing) {
          float light = .50 + brightness * 2.5;
          float interior = smoothstep(.035, .115, facadeSample.r - facadeSample.b);
          diffuseColor.rgb = mix(vFacadeGlass.rgb * light, facadeSample.rgb, interior * .75);
        } else {
          diffuseColor.rgb *= .43 + brightness * .75;
        }
      } else if (photo) {
        // The photograph already carries wall and window colors. Use a small
        // amount of the assigned district tint to keep adjoining faces coherent.
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), .68) * pow(max(facadeSample.rgb,vec3(.0001)), vec3(.82)) * (.94 + variation * .19);
      } else {
        diffuseColor *= facadeSample;
      }
    `).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if(shopDisplay && displaysReady) totalEmissiveRadiance += facadeSample.rgb * (.48 + night * 1.44);
      if(stripLight)totalEmissiveRadiance += vec3(1.,.81,.54)*(.73+night*1.5);
      if(night>.25&&((cell>=1.0&&cell<=17.0)||photo)&&variation>.56){
        // Retain mullions and opaque wall pixels. Each bay can have a mix
        // of occupied and dark rooms rather than one glowing rectangle.
        vec2 b=fract(localUv);
        float panes=(cell>=12. && cell<=14.)?2.:3.;
        float room=fract(variation*17.73 + floor(b.x*panes)*.382);
        float glass=1.-smoothstep(.10,.32,dot(facadeSample.rgb,vec3(.21,.72,.07)));
        float inset=abs(fract(b.x*panes)-.5);
        float w=step(inset,.42)*step(abs(b.y-.44),.26)*step(.30,room)*glass;
        totalEmissiveRadiance+=mix(vec3(.38,.50,.64),vec3(1.,.60,.29),step(.70,variation))*w*night*(.08+.32*room);
      }
      if (cell >= 64.0 && cell < 64.0 + ${retailAtlas.interiors}.0)
        totalEmissiveRadiance += facadeSample.rgb * (.23 + night * 1.08) * (cell >= 82.0 ? .35 : 1.0);
      if (cell >= 64.0 + ${retailAtlas.interiors}.0)
        totalEmissiveRadiance += facadeSample.rgb * (.10 + night * .79);
`);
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
    this.facadeGlass = [];
    this.tiles = [];
    this.indices = [];
    this.color = new THREE.Color();
    this.colorCache = new Map();
  }

  channels(color) {
    let tint = this.colorCache.get(color);
    if (!tint) {
      this.color.setHex(color);
      tint = [Math.round(this.color.r * 255), Math.round(this.color.g * 255), Math.round(this.color.b * 255)];
      this.colorCache.set(color, tint);
    }
    return tint;
  }

  face(points, tile, color, uScale, vScale, roof = false, glass) {
    const [a, b, c] = points;
    const abX = b[0] - a[0], abY = b[1] - a[1], abZ = b[2] - a[2];
    const acX = c[0] - a[0], acY = c[1] - a[1], acZ = c[2] - a[2];
    const nx = abY * acZ - abZ * acY;
    const ny = abZ * acX - abX * acZ;
    const nz = abX * acY - abY * acX;
    const length = Math.hypot(nx, ny, nz);
    if (length < .0001) return;
    const tint = this.channels(color);
    const glazing = glass === undefined ? null : Array.isArray(glass) ? glass : this.channels(glass);
    const signAspect = tile>=64+retailAtlas.interiors && tile<photoFacadeFlag
      ? Math.min(255, Math.round(255/16*Math.hypot(abX,abZ)/Math.max(.01,Math.abs(acY)))) : 0;
    const parts=this.boxes && cutFaces(points,this.boxes,uScale,vScale);
    for(const poly of parts ?? [points]){
      const base = this.tiles.length;
      for (let i = 0; i < poly.length; i++) {
        const [x, y, z] = poly[i];
        this.positions.push(x - this.x, y, z - this.z);
        this.normals.push(Math.round(nx / length * 127), Math.round(ny / length * 127), Math.round(nz / length * 127));
        if (roof) this.uv.push(x / 4, z / 4);
        else if (poly[i].length===5) this.uv.push(poly[i][3],poly[i][4]);
        else this.uv.push(i === 1 || i === 2 ? uScale : 0, i >= 2 ? vScale : 0);
        this.colors.push(tint[0], tint[1], tint[2]);
        if (glazing) this.facadeGlass.push(glazing[0], glazing[1], glazing[2], 255);
        else this.facadeGlass.push(signAspect, 0, 0, 0);
        this.tiles.push(tile);
      }
      for(let i=2;i<poly.length;i++) this.indices.push(base,base+i-1,base+i);
    }
  }

  mesh(material) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('normal', new THREE.Int8BufferAttribute(this.normals, 3, true));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    geometry.setAttribute('color', new THREE.Uint8BufferAttribute(this.colors, 3, true));
    geometry.setAttribute('facadeGlass', new THREE.Uint8BufferAttribute(this.facadeGlass, 4, true));
    geometry.setAttribute('tileId', new THREE.Uint16BufferAttribute(this.tiles, 1));
    geometry.setIndex(this.indices);
    geometry.computeBoundingSphere();
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(this.x, 0, this.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name="Building"; mesh.userData.solid = true;
    return mesh;
  }
}

function edgeFrame(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const tx = (b[0] - a[0]) / length;
  const tz = (b[1] - a[1]) / length;
  return {length, point: (u, y, d = 0) => [a[0] + tx * u - tz * d, y, a[1] + tz * u + tx * d], nx: -tz, nz: tx};
}

function panel(batch, edge, u0, u1, y0, y1, d, tile, tint = 0xffffff, uScale = 1, vScale = 1, glass) {
  batch.face([edge.point(u0, y0, d), edge.point(u1, y0, d), edge.point(u1, y1, d), edge.point(u0, y1, d)], tile, tint, uScale, vScale, false, glass);
}

function shopPane(batch, edge, left, right, bottom, top, depth, tile, doorA, doorB) {
  const channels = doorA === undefined ? undefined : [
    Math.round(255 * (doorA - left) / (right - left)),
    Math.round(255 * (doorB - left) / (right - left)),
    Math.max(1, Math.round(255 * .052 / (right - left))),
  ];
  panel(batch, edge, left, right, bottom, top, depth, tile, 0xffffff, 1, 1, channels);
}

function foundation(batch, edge, top, depth, wall) {
  const a=edge.point(0,0,depth),b=edge.point(edge.length,0,depth);
  let previous;
  drapeSegment(a,b,p=>{
    const bottom=Math.min(top-.01,p[1]-.19);
    if(previous){
      const [x,y,z]=previous;
      batch.face([[x,y,z],[p[0],bottom,p[2]],[p[0],top,p[2]],[x,top,z]],
        26,wall,Math.max(.35,Math.hypot(p[0]-x,p[2]-z)/3),Math.max(.25,(top-Math.min(y,bottom))/2));
    }
    previous=[p[0],bottom,p[2]];
  });
}

function frontageGrade(edge, left, right, recess = .43) {
  const steps = Math.max(2, Math.ceil((right - left) / 2));
  let level = -Infinity;
  for (let i = 0; i <= steps; i++) {
    for (const depth of [-recess, .12]) {
      const [x,,z] = edge.point(left + (right - left) * i / steps, 0, depth);
      level = Math.max(level, terrainHeight(x, z));
    }
  }
  return level;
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

function roadIndex(roads,net) {
  const size = 55;
  const cells = new Map();
  if(!net)for (const road of roads) {
    if (road.tunnel) continue;
    const points = road.p || [];
    const width = Math.max(2, Number(road.w) || 6);
    const profile = profileFor(road.en, road);
    const limitedAccess = /^(motorway|trunk_link|motorway_link)$/.test(road.kind)
      || /\b(Bypass|Tunnel|Highway|Expressway|Corridor)\b/.test(road.en || '');
    for (let i = 1; i < points.length; i++) {
      const [ax, az] = points[i - 1], [bx, bz] = points[i];
      const dx = bx - ax, dz = bz - az, lengthSq = dx * dx + dz * dz;
      if (lengthSq < .04) continue;
      const segment = {ax, az, dx, dz, lengthSq, width, profile, limitedAccess, deck:road.deck, name:road.en};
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
  // Reuse the driving graph instead of retaining a second copy of every
  // street segment. Preserve original order for equal frontage scores.
  function nearbySegments(x,z) {
    const i=Math.floor(x/size), j=Math.floor(z/size), key=i+','+j;
    if (!net || cells.has(key)) return cells.get(key) || [];
    const result=[];
    for(const e of net.around((i+.5)*size,(j+.5)*size,3).sort((a,b)=>a.id-b.id)){
      const r=e.r;
      if(r.tunnel)continue;
      const width=Math.max(2,Number(r.w)||6),pad=27+width/2;
      const {x:ax,z:az}=e.a,{x:bx,z:bz}=e.b;
      if(Math.min(ax,bx)-pad>=(i+1)*size || Math.max(ax,bx)+pad<i*size ||
         Math.min(az,bz)-pad>=(j+1)*size || Math.max(az,bz)+pad<j*size)continue;
      const dx=bx-ax,dz=bz-az,lengthSq=dx*dx+dz*dz;
      if(lengthSq<.04)continue;
      const limitedAccess=/^(motorway|trunk_link|motorway_link)$/.test(r.kind)
        || /\b(Bypass|Tunnel|Highway|Expressway|Corridor)\b/.test(r.en || '');
      result.push({ax,az,dx,dz,lengthSq,width,profile:profileFor(r.en,r),limitedAccess,deck:r.deck,name:r.en});
    }
    if(cells.size>=256)cells.delete(cells.keys().next().value);
    cells.set(key,result);
    return result;
  }
  // A shop can have a frontage on the lower street with a projecting
  // sign at bridge level. Size each projection for its actual mounting point.
  function surfaceMargin(x, z, deck) {
    let available = Infinity;
    for (const s of nearbySegments(x,z)) {
      if (Boolean(s.deck) !== deck) continue;
      const t = Math.max(0, Math.min(1, ((x-s.ax)*s.dx+(z-s.az)*s.dz)/s.lengthSq));
      available = Math.min(available, Math.hypot(x-s.ax-t*s.dx,z-s.az-t*s.dz)-s.width/2-.48);
    }
    return available;
  }
  const deckMargin = (x, z) => surfaceMargin(x, z, true);
  const curbMargin = (x, z) => surfaceMargin(x, z, false);
  return edge => {
    const [x, , z] = edge.point(edge.length / 2, 0);
    let best;
    let bestScore = 30;
    const nearby = nearbySegments(x,z);
    for (const segment of nearby) {
      const t = Math.max(0, Math.min(1, ((x - segment.ax) * segment.dx + (z - segment.az) * segment.dz) / segment.lengthSq));
      const dx = segment.ax + segment.dx * t - x, dz = segment.az + segment.dz * t - z;
      const distance = Math.hypot(dx, dz);
      const facing = (dx * edge.nx + dz * edge.nz) / Math.max(.01, distance);
      if (facing < .35 || distance < segment.width * .24) continue;
      const clearance = distance - segment.width * .5;
      const score = clearance + 5 * (1 - facing) - (segment.profile ? 2 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = {clearance, name: segment.name, profile: segment.profile, limitedAccess: segment.limitedAccess, deckMargin, curbMargin};
      }
    }
    if (best && !best.profile && !best.limitedAccess && best.clearance < 18) {
      const roadHeight = terrainHeight(x, z);
      best.profile = districtProfileAt(x, z, profile =>
        Math.abs(terrainHeight(profile.x, profile.z) - roadHeight) < 42);
    }
    return best;
  };
}

// Short projecting lightboxes mounted on paired wall brackets. The lightbox
// stays under the building edge of the pavement, clear of lanes and decks.
function lightbox(batch,edge,u,y,margin,art,tenant,scale) {
  const reach=Math.min(margin,scale+.16);
  if (reach<.59) return;
  const side={point:(d,h,t=0)=>edge.point(u-t,h,d)};
  const size=reach-.16, caseColor=0x373b3f;
  for (const h of [y+.1,y+size-.1])
    beam(batch,edge,u-.028,u+.028,h-.025,h+.025,-.018,.18,0,caseColor);
  beam(batch,side,.16,reach,y,y+size,-.057,.057,0,caseColor,0,1,true);
  const tile=art.sign(tenant,true);
  panel(batch,side,.185,reach-.025,y+.025,y+size-.025,.059,tile);
  panel(batch,side,reach-.025,.185,y+.025,y+size-.025,-.059,tile);
}

function shops(batch, edge, ground, random, commercial, details, art, base, wall) {
  const {road,profile}=edge;
  const luxury=profile?.style==='luxury';
  const quiet=profile?.style==='office' || profile?.style==='residential';
  const market=profile?.style==='market' || profile?.style==='tram';
  const count=Math.max(1,Math.min(12,Math.round(edge.length/(luxury?9:commercial?6.3:5.2))));
  const width=edge.length/count;
  const kinds=luxury?[3,3,1,4]:market?[0,1,2,4,0,1,3,5]:[1,0,4,5,2,3,1,4];
  for(let i=0;i<count;i++) {
    const token=Math.floor(random()*4294967296);
    const u0=i*width,u1=u0+width;
    const [x,,z]=edge.point((u0+u1)*.5,0);
    const grade=frontageGrade(edge,u0,u1);
    const fascia=Math.min(base,grade)+ground;
    const gap=Math.min(.42,width*(.045+.012*((token>>>3)%4)));
    const lobby=(token%100)<(quiet?61:market?13:luxury?34:27);
    const closed=!lobby&&!luxury && ((token>>>8)%100 < (profile?.has('shutters')?39:8));
    const signed=!lobby&&!closed && ((token>>>22)%100 < (market?81:quiet?39:luxury?66:62));
    const kind=lobby?5:kinds[(token>>>16)%kinds.length];
    const header=fascia-Math.min(ground*.24,lobby?.24:.38+.10*((token>>>14)%5));
    const bottom=grade+.08;
    if(header-bottom<1.85) {
      if(!details)panel(batch,edge,u0,u1,edge.minGrade-.4,base+ground,0,26,wall);
      continue;
    }
    const frame=[0x383c3b,0x737777,0xa5a096,0x2e3336][(token>>>4)%4];
    const left=u0+gap,right=u1-gap;
    const depth=closed?-.12:lobby?-.37:[-.18,-.27,-.34][(token>>>10)%3];
    const open=market&&!lobby&&(kind===0||kind===4)&&(token>>>19)%4===0;
    const doorWidth=Math.min(lobby?1.65:1.1,(right-left)*.4);
    const door=left+(right-left)*(lobby?.5:(token&2)?.70:.30);
    // Reuse the existing near-detail batch for the jambs, soffit and sill.
    // At distance the recessed backing wall closes the entire ground floor.
    if(details) {
      for(const [a,b] of [[u0,left],[right,u1]]) {
        panel(batch,edge,a,b,edge.minGrade-.4,base+ground,0,26,wall);
      }
      panel(batch,edge,left,right,header,base+ground,0,26,wall);
      panel(batch,edge,left,right,edge.minGrade-.4,bottom,0,26,wall);
      batch.face([edge.point(left,bottom,0),edge.point(left,bottom,depth),edge.point(left,header,depth),
        edge.point(left,header,0)],26,wall,1,1);
      batch.face([edge.point(right,bottom,depth),edge.point(right,bottom,0),edge.point(right,header,0),
        edge.point(right,header,depth)],26,wall,1,1);
      batch.face([edge.point(left,header,depth),edge.point(right,header,depth),edge.point(right,header,0),
        edge.point(left,header,0)],0,frame,1,1);
      batch.face([edge.point(left,bottom,0),edge.point(right,bottom,0),edge.point(right,bottom,depth),
        edge.point(left,bottom,depth)],26,wall,1,1);
    } else {
      const tile=closed?23:lobby?87:64+kind+6*((token>>>10)%3);
      if(closed) panel(batch,edge,left,right,bottom,header,depth,tile,0xb8b9ae);
      else shopPane(batch,edge,left,right,bottom,header,depth,tile,
        open ? undefined : door-doorWidth*.5,door+doorWidth*.5);
      if(signed) {
        const span=right-left, size=[.58,.74,.90][(token>>>12)%3];
        const start=left+span*(1-size)*((token&4)?.22:.5);
        panel(batch,edge,start,start+span*size,header+.07,fascia-.06,.025,art.sign(localTenant(kind,token>>>5)));
      }
      continue;
    }
    if(closed) continue;
    if(open) {
      const end=left+(right-left)*.48;
      beam(batch,edge,left+.04,end,bottom,bottom+.64,depth+.014,-.06,26,frame);
    } else {
      if(!lobby&&kind!==3) {
        panel(batch,edge,left,door-doorWidth*.5-.038,bottom,bottom+.26,depth+.038,26,frame);
        panel(batch,edge,door+doorWidth*.5+.038,right,bottom,bottom+.26,depth+.038,26,frame);
      }
    }
    if(!signed||quiet||luxury||!profile||profile.has('arcade')||profile.has('canopy')) continue;
    const margin=Math.min(road.curbMargin(x,z),road.deckMargin(x,z)-width*.5);
    if(profile.has('awnings') && market && margin>1 && token%11===0 && header-grade>2.88) {
      const color=[0x3c5446,0x645e54,0x384654][kind%3];
      batch.face([edge.point(left,header,.05),edge.point(left,header-.19,.96),edge.point(right,header-.19,.96),edge.point(right,header,.05)],0,color,1,1);
      panel(batch,edge,left,right,header-.29,header-.19,.96,0,color);
    } else if(profile.has('blades') && (token>>>20)%(profile.district?27:market?13:17)===0) {
      lightbox(batch,edge,right-.18,Math.max(grade+2.56,header-.22),margin,art,localTenant(kind,token>>>5),.53+kind*.043);
    }
  }
}

// Fronts follow the building's local edge. All permanent low geometry is
// recessed into the footprint. Only overhead shade extends across a pavement.
function shopRow(batch, edge, base, ground, wall, art) {
  for(const shop of edge.retail){
    const {u0:a,u1:b,token:t,street,lobby}=shop;
    const width=b-a,center=(a+b)*.5,grade=frontageGrade(edge,a,b,.63);
    const market=street==='apliu',premium=street==='central';
    const fascia=Math.min(base+ground,grade+ground),floor=grade+.145;
    const top=Math.min(fascia-(lobby?.28:market?.94:.84),floor+(premium?3.48:3.12));
    if (top - floor < 1.85) {
      panel(batch,edge,a,b,edge.minGrade-.4,base+ground,0,26,wall);
      continue;
    }
    const trim=premium?[0x312c28,0x7f7569,0x283135][t%3]:[0x444744,0x8a8580,0x283339,0x565b60][t%4];
    const metal=premium?0xbaa280:0xb8b9b4;
    const pier=Math.min(width*.054,premium?.29:.18),left=a+pier,right=b-pier;
    const open=market&&!lobby&&shop.kind!==1;
    const box=(u,v,y,h,d,e,c,tile=0)=>beam(batch,edge,u,v,y,h,d,e,tile,c);
    // Recesses turn around the window instead of exposing a thin facade edge.
    for(const [u,v] of [[a,left],[right,b]]){
      box(u,v,grade-.35,fascia,-.63,.018,premium?0xc3bcb2:wall,26);
      box(u,v,grade-.08,floor+.24,-.04,.026,trim);
    }
    if(fascia<base+ground)panel(batch,edge,a,b,fascia,base+ground,0,26,wall);
    box(left,right,grade-.35,floor,-.63,.025,0x888882,26);
    box(left,right,top,fascia,-.63,.075,trim);
    const signTop=Math.min(fascia-.045,top+(premium?1.08:.89));
    if(!lobby)panel(batch,edge,left+.025,right-.025,top+.04,signTop,.083,art.sign(shop));
    if(signTop<fascia-.18)for(let h=signTop+.095;h<fascia-.01;h+=.13)
      panel(batch,edge,left,right,h-.025,h,.082,0,0x191c1f);
    const display=displayPanel(shop);
    panel(batch,edge,left,right,floor,top,-.565,48+display);
    box(left,right,top-.072,top,-.58,.05,trim);
    panel(batch,edge,left+.08,right-.08,top-.067,top-.034,.057,8192,0xffebc9);
    // Apliu's open shop bays have security tracks and merchandise at the
    // threshold. The enclosed units have separate recessed glass entries.
    const door=Math.min(1.48,width*.32);
    const mid=lobby?center:t&1?left+door*.65:right-door*.65;
    const d0=mid-door*.5,d1=mid+door*.5;
    if(open){
      for(const u of [left+.027,right-.027])box(u-.026,u+.026,floor,top,-.34,-.02,metal);
      const x=t&1?d1+.05:left+.05,y=t&1?right-.05:d0-.05;
      box(x,y,floor,floor+.62,-.56,-.06,trim);
      const cases=Math.ceil((y-x)/1.1);
      for(let i=0;i<cases;i++)panel(batch,edge,x+i*(y-x)/cases+.023,x+(i+1)*(y-x)/cases-.023,floor+.04,floor+.59,-.049,50);
      box(x-.02,y+.02,floor+.61,floor+.68,-.56,-.018,metal);
    }else{
      for(const u of [left,d0,d1,right])box(u-.032,u+.032,floor,top,-.36,-.105,trim);
      for(const [u,v] of [[left,d0],[d1,right]]){
        box(u,v,floor,floor+.14,-.56,-.09,trim);
        if(v-u>2.15)box((u+v)*.5-.018,(u+v)*.5+.018,floor,top,-.21,-.12,metal);
      }
      box(d0,d1,floor+2.22,floor+2.28,-.48,-.22,trim);
      box(d1-.145,d1-.106,floor+.69,floor+1.45,-.31,-.24,metal);
    }
    const margin=u=>{
      const [x,,z]=edge.point(u,0);
      return Math.min(edge.road.curbMargin(x,z),edge.road.deckMargin(x,z));
    };
    const reach=Math.min(market?1.2+(t%6)*.15:premium?1.27:1.74,margin(a),margin(center),margin(b));
    if(reach<.48||top-grade<2.7)continue;
    if(market&&!lobby){
      const fabric=[0x23756f,0x994438,0x44677b,0xb0945e,0x657d69,0x943e36][(t>>>8)%6];
      const lip=top-.26;
      const quad=[edge.point(a,top+.04,.09),edge.point(a,lip,reach),edge.point(b,lip,reach),edge.point(b,top+.04,.09)];
      batch.face(quad,0,fabric,1,1);
      batch.face([...quad].reverse(),0,fabric,1,1);
      box(a,b,lip-.134,lip,reach-.042,reach,fabric);
      panel(batch,edge,a,b,lip-.12,lip-.102,reach+.006,0,0xded6bf);
    }else{
      const roof=signTop+.01;
      box(a,b,roof-.045,roof+.116,-.05,reach,premium?0x696462:0xada99f);
      box(a,b,roof-.06,roof+.028,reach-.04,reach+.012,trim);
      box(left+.23,right-.23,roof-.07,roof-.045,reach*.62,reach*.62+.075,0xfff1d6,8192);
    }
  }
}

function retailFronts(batch, edge, base, ground, wall, art, details) {
  const {road, profile} = edge;
  for (const shop of edge.retail) {
    const {u0, u1, sx, sz, kind, token, luxe, market} = shop;
    const width = u1 - u0;
    const grade = frontageGrade(edge,u0,u1,.62);
    const fascia = Math.min(base + ground, grade + ground);
    const header = fascia - Math.min(shop.lobby ? .27 : .52 + ((token>>>17)%5)*.09, ground * .24);
    const bottom = grade + .08;
    if (header - bottom < 1.85) {
      if (!details) panel(batch,edge,u0,u1,edge.minGrade-.4,base+ground,0,26,wall);
      continue;
    }
    const pier = Math.min(.24, width * .044);
    const frame = [0x303438, 0x565958, 0xb7b6b1, 0x282728, 0x43484a, 0x69645c][(token>>>9)%6];
    const low = bottom + (shop.lobby || luxe ? .06 : .12);
    const left = u0 + pier, right = u1 - pier;
    const split = left + (right - left) * ((token & 1) ? .27 : .72);
    const doorWidth = Math.min(1.12, (right - left) * .28);
    const doorA = split - doorWidth / 2, doorB = split + doorWidth / 2;
    const openMarket = market && !luxe && !shop.lobby && (kind === 0 || kind === 4) && (token >>> 20) % 4 === 0;
    const depth = shop.lobby ? -.48 : luxe ? -.37 : -.18 - .065 * ((token >>> 6) % 4);
    if (!details) {
      beam(batch, edge, u0, left, grade - .34, fascia, -.62, .026, 26, wall, 26);
      beam(batch, edge, right, u1, grade - .34, fascia, -.62, .026, 26, wall, 26);
      beam(batch, edge, left, right, header, fascia, -.62, .042, 0, frame);
      const gap = shop.wrap ? .015 : Math.min(.8, width * (luxe ? .15 : .025 + .031 * ((token >>> 11) % 4)));
      const shutter = !shop.lobby && !luxe && !shop.wrap && !shop.blade && shop.mapped === false && token % 19 === 0;
      const signed = !shop.lobby && (shop.mapped !== false || shop.wrap || shop.blade ||
        (!shutter && (token >>> 23) % 100 < (market ? 90 : luxe ? 85 : 78)));
      if (signed) panel(batch, edge, left + gap, right - gap, header + .07, fascia - .055, .05, art.sign(shop));
      if (fascia < base + ground - .02) panel(batch, edge, u0, u1, fascia, base + ground, 0, 26, wall);
      beam(batch, edge, left, right, grade - .35, bottom, -.59, .028, 26, wall);
      const artwork = shop.lobby ? 87 : 64 + ((token >>> 10) % 4) * 6 + kind;
      if (shutter) {
        panel(batch, edge, left, right, bottom, header, -.32, 23, 0xcac9bd);
        continue;
      }
      shopPane(batch, edge, left, right, bottom, header, -.56, artwork, openMarket ? undefined : doorA, doorB);
      if (openMarket) {
        const [start, end] = token & 1 ? [doorB, right - .06] : [left + .06, doorA];
        beam(batch, edge, start, end, bottom, bottom + .73, -.52, -.115, 26, frame);
        panel(batch, edge, start, end, bottom + .69, bottom + .73, -.108, 0, 0xa39d87);
        continue;
      }
      panel(batch, edge, left, doorA, bottom, low, depth, 26, frame);
      panel(batch, edge, doorB, right, bottom, low, depth, 26, frame);
      panel(batch, edge, doorA, doorB, bottom, bottom+.035, depth, 0, frame);
      panel(batch, edge, left, right, header - .09, header, depth, 0, frame);
      beam(batch, edge, left, doorA, low, low + .055, depth - .03, depth + .085, 0, frame);
      beam(batch, edge, doorB, right, low, low + .055, depth - .03, depth + .085, 0, frame);
      panel(batch, edge, doorB - .17, doorB - .135, bottom + .86, bottom + 1.14, depth + .055, 0, 0xbbb0a0);
      continue;
    }
    if(shop.lobby || profile?.has("canopy") || profile?.has("arcade")) continue;
    const [lx, , lz] = edge.point(left, 0);
    const [rx, , rz] = edge.point(right, 0);
    const reach = Math.min(1.22, road.curbMargin(sx, sz), road.curbMargin(lx, lz), road.curbMargin(rx, rz),
      road.deckMargin(sx, sz) - width / 2);
    const bottomHeight = Math.max(grade + 2.55, header - .3);
    if (reach > .5 && header - bottomHeight > .07 && market && !luxe && !profile?.has('arcade') && token % 9 === 0) {
      const tile = 0;
      batch.face([edge.point(left, header + .08, .046), edge.point(left, bottomHeight, reach),
        edge.point(right, bottomHeight, reach), edge.point(right, header + .08, .046)], tile, frame, 1, 1);
      panel(batch, edge, left, right, bottomHeight - .08, bottomHeight, reach, tile, frame);
    } else if (reach > .55 && shop.blade && !shop.return) {
      lightbox(batch,edge,right-.13,Math.max(grade+2.57,header-.22),reach,art,shop,.56+(token%4)*.09);
    }
  }
}

// Keep the same finishes around corners, independent of the road's sign colour.
// Each row pairs concrete, canopy cladding and exposed metal.
const frontageFinishes = [
  [0xc4c1b9, 0xaaa9a3, 0x707677],
  [0xd4d2c9, 0xcac8be, 0x747875],
  [0xb5b4ae, 0x828987, 0x565e60],
  [0xc7c8c4, 0xb5bab9, 0x727a7d],
  [0xbdb9b0, 0x99958e, 0x666661],
  [0xd2d0c8, 0x8b9295, 0x5d6466],
];

export function frontageDetails(batch, edge, base, top, ground, random, seed) {
  const {profile, road} = edge;
  if (!profile || edge.length < 3.2 || road.clearance < .55 || top - base < 4.2) return;
  const width = edge.length;
  const index = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b) >>> 0;
  const [concrete, canopy, metal] = frontageFinishes[index % frontageFinishes.length];
  const reach = Math.min(2.1, road.clearance * .62);
  const fascia = base + ground;
  if (profile.has('arcade') || profile.has('canopy')) {
    const across = profile.has('arcade') ? width : Math.min(8.5, width * .76);
    const start = (width - across) / 2;
    beam(batch, edge, start, start + across, fascia - .27, fascia + .05, 0, reach, 0, canopy);
    if (profile.has('arcade') && reach >= .7) {
      const pierCount = Math.min(7, Math.max(2, Math.ceil(across / 4.6)));
      for (let i = 0; i < pierCount; i++) {
        const u = start + .25 + i * (across - .5) / (pierCount - 1);
        const [x, , z] = edge.point(u, 0, reach - .16);
        beam(batch, edge, u - .16, u + .16, terrainHeight(x, z), fascia, reach - .34, reach, 0, concrete);
      }
    }
  }
  if (profile.has('stone')) {
    const veneer = edge.storefront || edge.retail ? fascia : base + .45;
    panel(batch, edge, 0, width, veneer, Math.min(top, veneer + .55), .038, 26, concrete, Math.max(1, width / 2), 1);
  }
  if (profile.has('bands')) {
    const count = Math.min(5, Math.floor((top - fascia) / edge.floorHeight));
    for (let floor = 1; floor <= count; floor++) {
      const y = fascia + floor * edge.floorHeight - .21;
      beam(batch, edge, 0, width, y, y + .18, 0, .18, 0, concrete);
    }
  }
  if (profile.has('fins') || profile.has('louvers')) {
    const opening = Math.min(10, width * .82);
    const start = (width - opening) / 2;
    const bottom = Math.min(fascia + .35, top - 1.4);
    const finish = Math.min(top - .22, bottom + (profile.has('fins') ? 11 : 3.4));
    const count = Math.min(9, Math.max(2, Math.floor(opening / .86)));
    if (profile.has('louvers')) panel(batch, edge, start, start + opening, bottom, finish, .022, 30, metal, count / 4, 1);
    if (profile.has('fins')) {
      for (let i = 0; i < count; i++) {
        const u = start + (i + .5) * opening / count;
        beam(batch, edge, u - .058, u + .058, bottom, finish, .02, .36, 0, metal);
      }
    }
  }
  if (profile.has('billboard') && width >= 6 && random() < .42 && top - fascia > 3.2) {
    const frame = Math.min(width * .67, 10);
    const start = (width - frame) * .5;
    const y = fascia + .5;
    const rise = Math.min(top - y - .2, frame * .49);
    const mount = edge.facade.relief === 'balcony' ? .58 : .30;
    beam(batch, edge, start, start + frame, y, y + rise, mount - .16, mount, 0, metal);
    panel(batch, edge, start + .10, start + frame - .10, y + .10, y + rise - .10, mount + .045, 0, profile.glassColor);
  }
  if (profile.has('scaffold') && road.clearance >= 1.4 && width >= 5 && random() < .31) {
    const scaffoldWidth = Math.min(width * .78, 10);
    const start = (width - scaffoldWidth) / 2;
    const height = Math.min(top - .2, fascia + 6.8);
    const timber = 0x9e896e;
    const count = Math.ceil(scaffoldWidth / 1.85);
    for (let i = 0; i <= count; i++) {
      const u = start + i * scaffoldWidth / count;
      beam(batch, edge, u - .032, u + .032, base, height, .62, .69, 0, timber);
    }
    for (let y = base + 1.8; y < height; y += 1.8) {
      beam(batch, edge, start - .13, start + scaffoldWidth + .13, y, y + .06, .61, .67, 0, timber);
    }
  }
}

function relief(batch, edge, ground, floors, floorHeight, columns, style, tint, random, airConditioners) {
  if ((style === 'glass' && !airConditioners) || edge.length < 3.2) return;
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
        if (airConditioners && random() < .46) {
          beam(batch, edge, x + width * .14, x + width * .36, y + floorHeight * .16, y + floorHeight * .28, .34, .51, 25, 0xe7e2d2);
        }
      } else {
        if ((style === 'air' || airConditioners) && random() < .46) {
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

// Surveyed footprint edges that overlap the drivable alignment. Set back
// those walls, keeping the rest of each building on its mapped footprint.
const facadeSetbacks = new Map([
  ["-1824.18,2772.38", [[2, .8]]], // Foundation Building
  ["-1845.71,2789.86", [[0, .8]]], // Hang Shing Lau
  ['1389.82,3442.65', [[8, .8]]], // Pak Sha Road
  ['-1379.78,3292.75', [[4, .8]]], // Zetland Street
  ['26.06,-428.01', [[1, .8]]], // Pitt Street
  ['2989.61,2288.13', [[3, .8]]], // Mount East
  ['474.19,1140.67', [[3, .9]]], // H8
  ['-3036.02,2919.96', [[4, 2.3]]], // Western Barracks
  ['-996.93,597.76', [[52, .8], [53, .7]]], // Elements
  ['969,808.86', [[6, .8]]], // CMA Building
  ['562.69,-842.78', [[3, .8]]], // Yau Moon Street
  ['-1927.13,2802.56', [[14, 1.2]]], // Manhattan Avenue
  ['-2374.67,2556.61', [[25, 1.3]]], // Queen's Terrace
  ['914.66,804.75', [[7, .8], [8, .75]]], // Seal of Love Foundation Building
  ['-132.96,3723.75', [[5, 1.1]]], // Sun Hing Mansion
  ['-98.9,3730.94', [[2, 1.3], [3, 1.35]]], // Sun Street
  ['-111.93,3715.63', [[0, 1.3], [1, 1.35]]], // Hoover Tower
  ['-123.16,3730.6', [[0, 1.25], [1, 1.1]]], // Able Building
  ['-177.46,3643.46', [[12, 1.3], [25, 1.1], [26, 1.3]]], // Three Pacific Place
  ['-161.3,3666.48', [[0, 1.2]]], // Wing Fung Street West
  ['2031.89,3616.07', [[6, 1.1], [7, 1.25]]], // Ka Ning Path
  ['1987.42,3564.22', [[27, .8]]], // Ka Ning Path
  ['-582.39,3589.21', [[35, 1.2]]], // Pacific Place
  ['1112.24,3688.89', [[5, 1.1], [6, 1.15]]], // Yue King Building
  ['-678.03,4111.44', [[36, 1.9]]], // Borrett Road
  ['151.81,3803.88', [[0, 1.2], [1, 1.2]]], // Ming Yan Lane
  ['504.01,3992.7', [[1, 1.2]]], // Hing Wan Street
  ['1399.41,6226.39', [[27, 1.1]]], // Deep Water Bay Drive
  ['991.7,5216.08', [[3, 1.2]]], // Tower D
  ['1954.79,4865.68', [[0, 1.1]]], // Blue Pool Road
  ['-324.24,7546.19', [[26, 1.1]]], // Ap Lei Chau service road
]);

// Roads passing under a structure. Keep its foundations outside the opening
// and close the underside of the upper floors at the specified soffit.
const underpasses = new Map([
  ['-3291.5,2972.28', {soffit: 68.6, foundationSides: [([,z]) => z - 2930.5]}], // Library Extension
  ['249.55,3037.52', {soffit: 11.7, foundationSides: [
    ([x,z]) => 3055.4 - z - .05 * (x - 250),
    ([x,z]) => z + .05 * (x - 250) - 3064,
  ]}], // Convention Centre New Wing
]);

function foundationFootprint(points, side) {
  const result = [];
  let a = points.at(-1), from = side(a);
  for (const b of points) {
    const to = side(b);
    if ((from < 0) !== (to < 0)) {
      const t = from / (from - to);
      result.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    if (to >= 0) result.push(b);
    a = b;
    from = to;
  }
  return result;
}

function surveyedFootprint(points, setbacks, winding) {
  const displaced = points.map(point => [...point]);
  for (const [i, distance] of setbacks) {
    const j = (i + 1) % points.length;
    const [ax, az] = points[i], [bx, bz] = points[j];
    const scale = Math.sign(winding) * distance / Math.hypot(bx - ax, bz - az);
    for (const k of [i, j]) {
      displaced[k][0] -= (bz - az) * scale;
      displaced[k][1] += (bx - ax) * scale;
    }
  }
  return displaced;
}

// Footprint origin and outward-facing edge numbers of hand-modeled shops.
// Preserve authored clearances, recessed corners and photographed landmarks.
export function corridorBuildingExcluded(raw) {
  const key = raw.p[0].join(',');
  return raw.openBelow || raw.name === 'Central Building' || underpasses.has(key) ||
    customFrontages.has(key) || facadeSetbacks.has(key);
}

const customFrontages = new Map([
  ['-1512.38,3222.91',[4,5,6,7]], ['-1492.82,3243.91',[3]],
  ['-1724.86,3135.7',[0,1]], ['-1743.1,3123.69',[3]], ['-1753.05,3131.96',[0,1]],
  ['-1734,3142.85',[0]], ['-1854.67,3028.16',[3]],
]);
function facadeIndex(neighbors) {
  const cells = new Map();
  const rank = new Map();
  const size = 18;
  function visit(l, b, r, t, fn) {
    for (let x = Math.floor(l / size); x <= Math.floor(r / size); x++) {
      for (let z = Math.floor(b / size); z <= Math.floor(t / size); z++) fn(x + z * 10000);
    }
  }
  for (const raw of neighbors) {
    rank.set(raw, rank.size);
    const points = renderedFootprint(raw);
    if (points.length < 3 || underpasses.has(raw.p[0].join(',')) || raw.openBelow) continue;
    const outward = signedArea(points) > 0 ? -1 : 1;
    const owner = {raw, points};
    for (let i = 0; i < points.length; i++) {
      const a = points[i], b = points[(i + 1) % points.length];
      const dx = b[0] - a[0], dz = b[1] - a[1], length = Math.hypot(dx, dz);
      if (length < .35) continue;
      const wall = {a, b, nx: -outward * dz / length, nz: outward * dx / length, owner};
      visit(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), key => {
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(wall);
      });
    }
  }
  return (raw, block, edge) => {
    const [x,,z] = edge.point(0, 0), [endX,,endZ] = edge.point(edge.length, 0);
    const {nx, nz} = edge;
    const dx = nz, dz = -nx, span = dx * x + dz * z, across = nx * x + nz * z;
    const near = new Set();
    visit(Math.min(x,endX)-.25, Math.min(z,endZ)-.25, Math.max(x,endX)+.25, Math.max(z,endZ)+.25,
      key => { for (const wall of cells.get(key) || []) near.add(wall); });
    let cuts;
    for (const {a, b, nx: ax, nz: az, owner} of near) {
      if (owner.raw === raw || nx * ax + nz * az < .998) continue;
      const start = dx * a[0] + dz * a[1] - span;
      const end = dx * b[0] + dz * b[1] - span;
      const lo = Math.max(0, Math.min(start,end)), hi = Math.min(edge.length, Math.max(start,end));
      if (hi - lo < .4) continue;
      const depthA = nx * a[0] + nz * a[1] - across;
      const depthB = nx * b[0] + nz * b[1] - across;
      const depthAt = u => depthA + (depthB - depthA) * (u - start) / (end - start);
      if (Math.max(Math.abs(depthAt(lo)), Math.abs(depthAt(hi))) > .25) continue;
      if (owner.top === undefined) {
        const samples = owner.points.flatMap((a, i) => {
          const b = owner.points[(i + 1) % owner.points.length];
          const steps = Math.max(1, Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1]) / 8));
          return Array.from({length: steps + 1}, (_, j) =>
            terrainHeight(a[0] + (b[0]-a[0])*j/steps, a[1] + (b[1]-a[1])*j/steps));
        });
        owner.top = Math.max(...samples) + buildingHeight(owner.raw);
      }
      // A shared podium wall belongs to the lower volume. Retain the part
      // of the tower that continues above the podium, with its original UVs.
      const top = block.base + block.height;
      const heightOrder = owner.top - top;
      if (heightOrder > .015 || Math.abs(heightOrder) <= .015 && rank.get(owner.raw) >= rank.get(raw)) continue;
      const reach = 4.5;
      const planes = [[dx,0,dz,-span-lo],[-dx,0,-dz,span+hi],
        [nx,0,nz,reach-across],[-nx,0,-nz,reach+across],[0,-1,0,Math.min(top,owner.top)]];
      (cuts ??= []).push({l:Math.min(x,endX)-reach,r:Math.max(x,endX)+reach,
        b:Math.min(z,endZ)-reach,t:Math.max(z,endZ)+reach,planes});
    }
    return cuts;
  };
}

function buildingHeight(building) {
  return Math.max(1.65, Math.min(410, Number(building.h) || 12));
}

function renderedFootprint(building) {
  const key = building.p?.[0]?.join(',');
  const setbacks = facadeSetbacks.get(key);
  // Keeping the landward frontage avoids extruding the road clearance
  // notch through the full height of the Lam Tin station platform.
  if (key === '6588.4,472' && building.type === 'train_station') {
    return foundationFootprint(building.p, ([x,z]) => .626 * (z - 276) - .78 * (x - 6433) - 7.5);
  }
  return setbacks ? surveyedFootprint(building.p, setbacks, signedArea(building.p)) : building.p || [];
}

// Two elevated station spans and their overlapping lower outlines sit
// directly over the paired portals. Give the concourse its own underside
// and piers in the islands, clear of the through lanes.
const kwunTongStation = new Map([
  ['5775.5,-254.8', [[5763,-273],[5773,-268]]],
  ['5838.3,-241.6', [[5792,-256],[5808,-246],[5824,-237],[5838,-230]]],
]);

function stationSpan(batch, {points,edges,piers,base}) {
  for(const [x,z] of piers){
    const axis=edgeFrame([x,z],[x+.87,z+.493]);
    beam(batch,axis,-1.3,1.3,terrainHeight(x,z)-.5,base-.5,-1.1,1.1,26,0x99988f,26,1,true);
    beam(batch,axis,-1.7,1.7,base-.82,base+.02,-4.6,4.6,26,0x89877c,26,1,true);
  }
  for(const tri of THREE.ShapeUtils.triangulateShape(points.map(([x,z])=>new THREE.Vector2(x,z)),[])){
    const corners=tri.map(i=>points[i]);
    if(signedArea(corners)<0)corners.reverse();
    batch.face(corners.map(([x,z])=>[x,base,z]),26,0x78786f,1,1,true);
    batch.face(corners.reverse().map(([x,z])=>[x,base+9,z]),26,0x999b94,1,1,true);
  }
  for(const edge of edges){
    const w=edge.length;
    panel(batch,edge,0,w,base,base+9,0,26,0xb2b0a6,w/5,3);
    for(const y of [1.7,5.7]){
      panel(batch,edge,0,w,base+y,base+y+2.2,.04,0,0x35484e);
      for(let u=.2;u<w-.15;u+=2.4)beam(batch,edge,u,u+.12,base+y,base+y+2.2,.03,.16,0,0x949992);
      beam(batch,edge,0,w,base+y+2.2,base+y+2.54,0,.34,0,0x808b85);
    }
    beam(batch,edge,0,w,base+8.66,base+9.12,-.1,.38,0,0x6b807b);
  }
}

function prepareBuilding(building, findRoad) {
  const points = [];
  const key = building.p?.[0]?.join(',');
  if(building.regional && (key==='5746.3,-291.7'||key==='5809.5,-239.3'))return;
  const underpass = underpasses.get(key);
  const footprint = renderedFootprint(building);
  for (const point of footprint || []) {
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
  const height = buildingHeight(building);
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
  let base = -Infinity;
  const styleMix = (Math.imul(seed ^ (seed >>> 16), 2246822519) >>> 16) % 5;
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
    const profile = road?.profile;
    const streetscape = profile && FRONTAGE_STYLES[profile.style];
    let facade = style;
    if (streetscape && (!profile.district || (!monumental && styleMix >= 2))) {
      if (profile.has('balconies') && !office) facade = BUILDING_STYLES[2];
      else if (profile.has('stone')) facade = BUILDING_STYLES[5];
      else if (!office || streetscape.facade === 4) facade = BUILDING_STYLES[streetscape.facade];
    }
    const floorCount = Math.max(1, Math.round((height - ground) / facade.floor));
    const frontage = road && road.clearance < 11.5 && road.clearance > -.7 && ground > 2.6 && !monumental;
    const retailAllowed = frontage && !road.limitedAccess && profile?.style !== 'express';
    const retailChance = streetscape
      ? Math.min(.98, streetscape.retail + (commercial ? .30 : 0))
      : commercial ? .94 : .76;
    return Object.assign(edge, {
      minGrade,
      monumental,
      road,
      profile,
      floorCount,
      floorHeight: (height - ground) / floorCount,
      facade,
      columns: Math.max(1, Math.round(edge.length / facade.bay)),
      tile: facade.tiles[Math.floor(random() * facade.tiles.length)],
      storefront: retailAllowed && (height > 6 || commercial) && random() < retailChance,
      photographed: customFrontages.get(key)?.includes(i) || building.name === "Central Building" && (i === 0 || i === 3),
      seed: Math.floor(random() * 4294967296),
    });
  });
  // Service buildings over the twin Cheung Tsing and Lung Shan bores.
  // Give the portal structures a concrete face and ventilation screens.
  const portalBase=key==='-6101.2,-4225.2'?37.48:key==='-7650.9,-3875.1'?50.37:key==='-1533.2,-19375.5'?37.74:null;
  if (building.regional && portalBase!==null) {
    return {points,center,base:portalBase,height:12.8,headhouse:true,area:Math.abs(area),seed,style,edges};
  }
  if(building.regional && kwunTongStation.has(key)){
    return {points,center,base:23.7,height:9,edges,openBelow:true,piers:kwunTongStation.get(key)};
  }
  const foundations = underpass?.foundationSides.map(side => foundationFootprint(points, side));
  return {points, center, base: underpass?.soffit ?? base, height: underpass ? Math.max(ground + 1, base + height - underpass.soffit) : height,
    openBelow: underpass || building.openBelow, foundations, area: Math.abs(area), seed, commercial, office, style, tint, ground, edges};
}

function drawBuilding(batch, building, details, artwork, photoFacades, facadeCuts) {
  const {points, center, base, height, openBelow, foundations, area, seed, commercial, office, style, tint, ground, edges} = building;
  if (building.piers) {
    if(!details)stationSpan(batch,building);
    return;
  }
  if (building.headhouse) {
    const top=base+height;
    for(const edge of edges){
      const w=edge.length;
      if(!details){
        panel(batch,edge,0,w,Math.min(edge.minGrade-.4,base-4),top,0,26,0xaba698,w/4,4);
        beam(batch,edge,0,w,top-.3,top+.04,-.08,.22,0,0x766f62);
      } else if(w>3) {
        const n=Math.ceil(w/6);
        for(let i=0;i<n;i++){
          const l=w*i/n+.35,r=w*(i+1)/n-.35;
          panel(batch,edge,l,r,top-4.6,top-1,.03,0,0x343937,1,1);
          for(let j=0;j<10;j++){
            const y=top-4.55+j*.35;
            beam(batch,edge,l,r,y,y+.16,.04,.19,0,0x757873);
          }
        }
      }
    }
    if(!details) rooftop(batch,points,center,top,area,edges,randomSource(seed),style,false,height);
    return;
  }
  if (foundations && !details) for (const shape of foundations) {
    for (let i = 0; i < shape.length; i++) {
      const a = shape[i], b = shape[(i + 1) % shape.length];
      const low = Math.min(terrainHeight(...a), terrainHeight(...b)) - .4;
      batch.face([[a[0], low, a[1]], [b[0], low, b[1]],
        [b[0], base+.02, b[1]], [a[0], base+.02, a[1]]], 26, tint, 1, 1);
    }
  }
  if (openBelow && !details) {
    const triangles = THREE.ShapeUtils.triangulateShape(points.map(([x,z]) => new THREE.Vector2(x,z)), []);
    for (const triangle of triangles) {
      const ordered = triangle.map(i => points[i]);
      if (signedArea(ordered) < 0) ordered.reverse();
      batch.face(ordered.map(([x,z]) => [x,base + .01,z]), 26, tint, 1, 1, true);
    }
  }
  const roadCuts = batch.boxes;
  for (const edge of edges) {
    if (edge.length < .09) continue;
    const overlap = !openBelow && !edge.photographed && facadeCuts(edge);
    batch.boxes = overlap ? [...roadCuts ?? [], ...overlap] : roadCuts;
    const {road, columns, tile, storefront, profile, facade, floorCount, floorHeight} = edge;
    const wall = profile?.district
      ? new THREE.Color(tint).lerp(new THREE.Color(profile.wallColor), .34 + .1 * ((seed >>> 13) % 4)).getHex()
      : profile?.wallColor ?? tint;
    const glazing = profile?.glassColor;
    if(edge.photographed){
      if(!details){
        panel(batch,edge,0,edge.length,edge.minGrade-.5,base+ground,-.15,26,wall);
        panel(batch,edge,0,edge.length,base+ground,base+height,-.02,tile,wall,columns,floorCount,glazing);
      }
      continue;
    }
    const upgraded = edge.retail && !foundations;
    const ordinaryShops = storefront && !upgraded && !foundations && !openBelow;
    const groundDepth = upgraded ? -.62 : ordinaryShops ? -.43 : 0;
    const officeFacade = facade.relief === 'glass';
    const photo = photoFacades && !foundations && facadePhotoFor(edge, height, seed);
    if (edge.nathanTop) {
      if (!details) {
        panel(batch, edge, 0, edge.length, edge.minGrade - .42, edge.nathanTop, -1.45, 26, wall, columns, 2);
        const upperColumns = photo ? Math.max(1, Math.round(edge.length / photo.width)) : columns;
        const upperFloors = Math.max(1, Math.round((base + height - edge.nathanTop) / floorHeight));
        panel(batch, edge, 0, edge.length, edge.nathanTop, base + height, 0, photo?.tile ?? tile, wall, upperColumns, upperFloors, glazing);
        if (height >= 6 && edge.length > 2.2 && !officeFacade && base + height - edge.nathanTop > .4) {
          panel(batch, edge, 0, edge.length, base + height - .37, base + height - .03, .018, 26, wall, columns, 1);
        }
      }
      continue;
    }
    if (!details) {
      const upperTile = photo ? photo.tile : height < 3.6 || edge.length < 1.1 ? 26 : tile;
      const upperColumns = photo ? Math.max(1, Math.round(edge.length / photo.width)) : columns;
      panel(batch, edge, 0, edge.length, base + ground, base + height, 0, upperTile, wall, upperColumns, floorCount, glazing);
      const wallTile = !storefront && road && (officeFacade || (!profile && office)) ? 13 : 26;
      panel(batch, edge, 0, edge.length, base + .01, base + ground, groundDepth, wallTile, wall, columns, 1, glazing);
      if (!openBelow) {
        if(base-edge.minGrade>.65)foundation(batch,edge,base+.01,groundDepth,wall);
        else panel(batch,edge,0,edge.length,edge.minGrade-.4,base+.01,groundDepth,26,wall,columns,1);
      }
      if (height >= 6 && edge.length > 2.2 && !officeFacade) {
        panel(batch, edge, 0, edge.length, base + height - .37, base + height - .03, .018, 26, wall, columns, 1);
      }
      if (!storefront && !upgraded && profile?.has('shutters') && edge.length >= 4 && ground > 2.6 && road.clearance > .65) {
        const doorWidth = Math.min(3.6, edge.length * .65);
        const start = (edge.length - doorWidth) / 2;
        panel(batch, edge, start, start + doorWidth, base + .09, base + ground * .93, .025, 23, wall);
      }
    }
    if(upgraded && edge.retail[0].street){
      if(!details) shopRow(batch,edge,base,ground,wall,artwork);
    } else if (upgraded) retailFronts(batch, edge, base, ground, wall, artwork, details);
    else if (ordinaryShops) shops(batch, edge, ground, randomSource(edge.seed), commercial, details, artwork, base, wall);
    if (details && !foundations && road && road.clearance < (profile && !profile.district ? 17 : 8.5)) {
      const random = randomSource(edge.seed);
      if (!photo && height > 8 && area >= 35) {
        relief(batch, edge, base + ground, floorCount, floorHeight, columns, facade.relief, wall, random, profile?.has('ac'));
      }
      if (profile && !edge.retail?.[0]?.street) frontageDetails(batch, edge, base, base + height, ground, random, seed);
    }
  }
  batch.boxes = roadCuts;
  rooftop(batch, points, center, base + height, area, edges, randomSource(seed), style, details, height);
}

function addToChunk(chunks, building, size) {
  const [x, z] = building.center;
  const chunkX = Math.floor(x / size), chunkZ = Math.floor(z / size);
  const key = `${chunkX},${chunkZ}`;
  if (!chunks.has(key)) chunks.set(key, {x: chunkX * size, z: chunkZ * size, buildings: []});
  chunks.get(key).buildings.push(building);
}

export function planCityRetail(buildings, roads, signals, records, findRoad = roadIndex(roads), corridors=false) {
  const planner = retailPlanner(roads, signals, records, corridors);
  const edges = new Map();
  const coverage = new Map();
  for (const raw of buildings) {
    if (!raw.p?.length || !planner.near(...raw.p[0])) continue;
    const building = prepareBuilding(raw, findRoad);
    if (!building) continue;
    planner.plan(building);
    const retail = [];
    building.edges.forEach(({retail: bays, retailJunction}, i) => {
      if (!bays) return;
      retail.push([i, bays]);
      const count = coverage.get(retailJunction) || {bays: 0, mapped: 0, corners: 0, locations: []};
      count.bays += bays.length;
      count.mapped += bays.filter(bay => bay.record).length;
      count.corners += bays.filter(bay => bay.return).length;
      count.locations.push(...bays.map(({sx, sz}) => [sx, sz]));
      coverage.set(retailJunction, count);
    });
    if (retail.length) edges.set(raw, retail);
  }
  return {edges, coverage};
}

// Coordinates and dimensions use metres in the same XZ plane as the road network.
export function unpackRetail(data, enableShops=false) {
  const {fronts, coverage} = data.retail;
  const edges = new Map(fronts.map(([i, faces])=>[data.buildings[i], faces]));
  if(enableShops) for(const [i,faces] of data.retail.strips||[]){
    const b=data.buildings[i], old=edges.get(b)||[];
    edges.set(b,[...old.filter(([j])=>!faces.some(([k])=>j===k)),...faces]);
  }
  return {edges, coverage:new Map(coverage)};
}

export function buildCity(scene, buildings, roads = [], options = {}) {
  const artwork = makeRetailArtwork();
  const material = cityMaterial(artwork, Boolean(options.pilotLighting));
  options.pilotLighting?.decorateCity(material);
  const findRoad = roadIndex(roads,options.net);
  const retail = options.retail ?? planCityRetail(buildings, roads, options.signals, options.records || [], findRoad);
  for (const edges of retail.edges.values()) {
    for (const [, bays] of edges) for (const shop of bays) artwork.sign(shop);
  }
  for (const edges of retail.edges.values()) {
    for (const [, bays] of edges) for (const shop of bays) if (shop.blade && !shop.return) artwork.sign(shop, true);
  }
  const tiles=new Map, active=new Map, group=new THREE.Group();
  let shopLoad;
  group.shopReady=()=>shopLoad;
  group.userData.retail=retail.coverage;
  const size=150;
  const detailDistance=compact?155:245,immediateDistance=compact?145:240;
  const addresses=new WeakMap();
  for (const b of buildings) {
    let x=0,z=0;
    for (const point of b.p) {x+=point[0];z+=point[1]}
    x=Math.floor(x/b.p.length/size);z=Math.floor(z/b.p.length/size);
    const key=x+1000*z;
    if(!tiles.has(key))tiles.set(key,{x:x*size,z:z*size,blocks:[]});
    tiles.get(key).blocks.push(b);
    addresses.set(b,key);
  }
  // Store only index spans for resident tiles. Replacing a façade hides its
  // render and contact triangles together, without rebuilding a city block.
  const hidden=new Set();
  function mask(mesh,b,off){
    const span=mesh?.userData.spans?.get(b)
    if(!span||Boolean(span.copy)===off)return
    const ix=mesh.geometry.index,{start,end}=span
    if(off){
      span.copy=ix.array.slice(start,end)
      ix.array.fill(ix.array[start],start,end)
    }else{
      ix.array.set(span.copy,start)
      span.copy=null
    }
    ix.needsUpdate=true
  }
  group.surveyCutoff=b=>options.nathanSurveyCutoff?.(b)
  group.replaceBuilding=(b,off,cutoff)=>{
    const tile=active.get(addresses.get(b))
    if(off&&(!tile?.base?.userData.spans?.has(b)||cutoff!==group.surveyCutoff(b)))return false
    if(off)hidden.add(b);else hidden.delete(b)
    mask(tile?.base,b,off);mask(tile?.detail,b,off)
    return true
  }
  group.surveyBuilding=b=>{
    const key=addresses.get(b)
    if(key===undefined)return false
    const tile=active.get(key)
    return tile?.base?Boolean(tile.base.userData.spans?.has(b)):null
  }
  group.nearbyBuildings=(x,z,r)=>{
    const result=[]
    for(let i=Math.floor((x-r)/size);i<=Math.floor((x+r)/size);i++)
      for(let j=Math.floor((z-r)/size);j<=Math.floor((z+r)/size);j++){
        const t=tiles.get(i+j*1000)
        if(t)result.push(...t.blocks)
      }
    return result
  }
  let lx=1e8,lz=1e8,queue=[];
  // Prepare distant tiles incrementally. Keep geometry private until a
  // complete mesh can be attached and a collision refresh can see it.
  function* prepareTile({t,key}, detail) {
    const batch=new Batch(t.x,t.z),spans=options.survey?new Map():null;
    const cuts = facadeIndex(group.nearbyBuildings(t.x + size / 2, t.z + size / 2, size * 1.5));
    let count=0;
    for(const b of t.blocks) {
      const block=prepareBuilding(b,findRoad);
      if(!block) continue;
      retail.edges.get(b)?.forEach(([i,bays])=>{block.edges[i].retail=bays});
      if(options.nathanFacade)for(const edge of block.edges)edge.nathanTop=options.nathanFacade(b,edge);
      const shops=options.storePilot&&block.edges.some(e=>e.retail?.[0]?.street);
      if(shops)shopLoad??=material.userData.loadShops();
      const roadCuts=options.clearance?.near(block.points);
      const draw=()=>drawBuilding(batch,block,detail,artwork,Boolean(options.pilotLighting),edge=>cuts(b,block,edge));
      const cutoff=spans&&group.surveyCutoff(b);
      const halfSpace=sign=>({l:-Infinity,r:Infinity,b:-Infinity,t:Infinity,planes:[[0,sign,0,-sign*cutoff]]});
      batch.boxes=roadCuts;
      if(cutoff){
        batch.boxes=[...roadCuts??[],halfSpace(1)];
        draw();
        batch.boxes=[...roadCuts??[],halfSpace(-1)];
      }
      const start=batch.indices.length
      draw();
      if(spans&&batch.indices.length>start&&(cutoff||!shops&&!block.headhouse&&!block.openBelow&&
         !block.edges.some(e=>e.photographed||e.nathanTop))){
        spans.set(b,{start,end:batch.indices.length})
      }
      if(++count%2===0) yield;
    }
    const record=active.get(key)||{x:t.x,z:t.z};
    if(batch.tiles.length){
      const mesh=batch.mesh(material);
      if(spans){
        mesh.userData.spans=spans
        for(const b of hidden)mask(mesh,b,true)
      }
      group.add(mesh);
      record[detail?'detail':'base']=mesh;
    }
    if(detail) record.detailed=true;
    active.set(key,record);
  }
  group.update=(x,z,budget=2,ms=Infinity)=>{
    if(Math.hypot(x-lx,z-lz)>14){
      const jobs=new Map(queue.filter(e=>e.job).map(e=>[e.key,e]));
      lx=x;lz=z;queue=[];
      const radius = (compact?480:620) + Math.min(compact?140:500, Math.max(0, (terrainHeight(x, z) - 20) * 3));
      const reach = Math.ceil(radius / size);
      for(const [k,t] of active){
        const d=Math.hypot(x-t.x-size/2,z-t.z-size/2)
        if(compact&&t.detailed&&d>220){
          if(t.detail){group.remove(t.detail);t.detail.geometry.dispose();delete t.detail}
          t.detailed=false
        }
        if(d<radius+115)continue;
        for(const mesh of [t.base,t.detail])if(mesh){group.remove(mesh);mesh.geometry.dispose()}
        active.delete(k)
      }
      for(let a=Math.floor(x/size)-reach;a<=Math.floor(x/size)+reach;a++)for(let b=Math.floor(z/size)-reach;b<=Math.floor(z/size)+reach;b++){
        const key=a+1000*b,t=tiles.get(key);if(!t)continue
        const d=Math.hypot(x-t.x-size/2,z-t.z-size/2)
        if(d>radius)continue;
        const record=active.get(key)
        if(!record||(!record.detailed&&d<detailDistance)){
          const previous=jobs.get(key)
          const detail=Boolean(record)
          if(previous&&previous.detail===detail)jobs.delete(key)
          queue.push({t,d,key,detail,job:previous?.detail===detail?previous.job:null})
        }
      }
      for(const {job} of jobs.values())job.return()
      queue.sort((a,b)=>a.d-b.d)
    }
    const uninterruptibleDistance=compact?82:105
    if(ms<=0&&(!queue.length||queue[0].detail||queue[0].d>uninterruptibleDistance))return
    const deadline=performance.now()+ms;
    while(queue.length && (budget-->0 || queue[0].d<immediateDistance)){
      const tile=queue[0];
      do {
        tile.job??=prepareTile(tile,tile.detail);
        while(!tile.job.next().done) {
          if((tile.detail||tile.d>uninterruptibleDistance) && performance.now()>=deadline) return;
        }
        tile.job=null;
        tile.detail=true;
      } while(tile.d<detailDistance && !active.get(tile.key).detailed);
      queue.shift();
      if(performance.now()>=deadline) return;
    }
  }
  scene.add(group);group.update(options.x||0,options.z||0,compact?2:22);return group
}
