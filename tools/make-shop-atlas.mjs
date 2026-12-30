// Run from the repository root with ImageMagick 7.
import {execFileSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {licenses, sources} from '../street-photos.js';

// Row-major tiles. Each quadrilateral lists top left, top right, bottom
// right and bottom left on the auto-oriented source scaled to 960 px wide.
// Districts are placements; the source credit identifies the actual location.
const panels = [
  ['Apliu', 'Open electronics stall', 52, [[21,525],[101,525],[98,583],[32,582]], 1.45],
  ['Apliu', 'Security equipment shelves', 52, [[154,523],[289,523],[287,570],[151,570]], 1.45],
  ['Apliu', 'Hardware and household merchandise', 50, [[444,421],[615,417],[615,459],[444,485]], 1.18],
  ['Apliu', 'Hanging textiles and fabric display', 65, [[776,278],[956,302],[956,593],[773,570]], 1.04],
  ['Apliu', 'Market provisions and boxes', 50, [[64,421],[314,413],[314,581],[59,583]], 1.03],
  ['Hennessy', 'Department-store cosmetics counter', 'interior', [[550,418],[955,417],[955,630],[550,622]], 1.04],
  ['Hennessy', 'Lit department-store entrance', 'entrance', [[157,222],[844,181],[832,532],[170,510]], 1.02],
  ['Hennessy', 'Restaurant interior with stools and lights', 'sohost2022', [[81,750],[706,739],[726,1124],[79,1124]], 1.45],
  ['Hennessy', 'Modern neighborhood service glazing', 57, [[205,415],[381,392],[381,634],[191,588]], 1.07],
  ['Hennessy', 'Colorful mall merchandise window', 'newtown', [[304,335],[447,366],[445,426],[302,400]], 1.12],
  ['Hennessy', 'Cafe entry and warm pendant lights', 'sohobar', [[263,441],[623,499],[628,645],[248,676]], 1.30],
  ['Central', 'Premium boutique display with warm niches', 'pedder', [[250,483],[418,478],[412,535],[250,537]], 1.12],
  ['Central', 'Business entrance with amber wall panels', 'pedder', [[39,481],[214,475],[209,536],[36,555]], 1.20],
  ['Central', 'Contemporary glazed lobby', 69, [[25,287],[562,267],[563,673],[21,684]], 1.02],
  ['Central', 'Stone-framed glass office entry', 75, [[679,818],[886,785],[921,1053],[706,1053]], 1.16],
  ['Central', 'Shuttered boutique and display grille', 'queens', [[361,362],[607,364],[610,455],[357,455]], 1.02],
];

const columns = 4;
const rows = 4;
const cellWidth = 400;
const cellHeight = 240;
const gutter = 4;
const width = cellWidth - gutter * 2;
const height = cellHeight - gutter * 2;
const corners = [[0, 0], [width - 1, 0], [width - 1, height - 1], [0, height - 1]];
const roadSources = JSON.parse(readFileSync('references/roads/manifest.json', 'utf8'));
const temp = mkdtempSync(join(tmpdir(), 'hk-shopfronts-'));
const credits = [
  'Hong Kong photographic shopfront panels. Atlas licensed CC BY-SA 4.0.',
  'https://creativecommons.org/licenses/by-sa/4.0/',
  '4 columns × 4 rows, 400 × 240 px per cell, row-major zero-based IDs.',
  'The 392 × 232 px image in each cell starts 4 px from its left and top edges. The gutter repeats the image edges.',
  'District denotes representative placement. Source links identify the original locations.',
  'ID | Game district | Display type | Photographer | Source | Original license | Adaptations',
];

try {
  const tiles = panels.map(([district, label, reference, points, gain], index) => {
    const road = typeof reference === 'number';
    const source = road ? roadSources.find(item => item.id === reference) : sources[reference];
    const path = road ? `references/roads/${source.file}` : `shop-photos/${reference}.webp`;
    const license = road ? source.licenses.find(item => ['CC BY-SA 4.0', 'CC0'].includes(item.name))
      : {name: source.license, url: licenses[source.license]};
    if (!license?.url) throw new Error(`Missing compatible source license for ${reference}`);

    const control = points.map(([x, y], i) => `${x * 3},${y * 3} ${corners[i].join(',')}`).join(' ');
    const tile = join(temp, `${index}.png`);
    execFileSync('magick', [
      path, '-auto-orient', '-resize', '2880x', '-virtual-pixel', 'edge',
      '-set', 'option:distort:viewport', `${width}x${height}+0+0`, '-distort', 'Perspective', control,
      '+repage', '-colorspace', 'RGB', '-evaluate', 'Multiply', String(gain), '-colorspace', 'sRGB',
      '-virtual-pixel', 'edge', '-set', 'option:distort:viewport', `${cellWidth}x${cellHeight}-${gutter}-${gutter}`,
      '-distort', 'SRT', '0', '+repage', '-strip', tile,
    ]);
    credits.push([
      index, district, label, source.credit ?? source.author, source.source ?? source.url,
      `${license.name} ${license.url}`, 'Cropped, perspective corrected, exposure adjusted.',
    ].join(' | '));
    return tile;
  });
  execFileSync('magick', [
    'montage', ...tiles, '-tile', `${columns}x${rows}`, '-geometry', `${cellWidth}x${cellHeight}+0+0`,
    '-strip', '-quality', '87', 'pilot-data/shopfronts.webp',
  ]);
  writeFileSync('pilot-data/shopfront-credits.txt', credits.join('\n') + '\n');
} finally {
  rmSync(temp, {recursive: true, force: true});
}
