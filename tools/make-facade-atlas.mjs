// Run from the repository root with ImageMagick 7.
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

// Each quadrilateral is top left, top right, bottom right, bottom left
// on a 400 × 300 reference image. Panels span one floor of the source.
const crops = [
  ['Apliu Street pink tile', 52, [[67,36],[179,45],[176,93],[65,81]], 1.10],
  ['Apliu Street brick apartment', 52, [[350,55],[393,42],[393,68],[351,81]], 1.14],
  ['Mong Kok Road apartment', 64, [[244,108],[285,93],[285,121],[243,136]], 1.30],
  ['Cheung Sha Wan Road workshops', 51, [[22,166],[130,177],[130,209],[21,209]], 1.13],
  ['Bonham Road balcony stack', 62, [[54,151],[89,139],[84,163],[48,176]], 1.16],
  ['Shing Tai Road estate', 63, [[55,68],[89,80],[89,109],[54,101]], 1.07],
  ['Smithfield salmon apartments', 66, [[310,160],[344,150],[348,174],[314,185]], 1.12],
  ['Chun Fai Road glass balconies', 74, [[298,108],[362,70],[367,112],[303,146]], 1.18],
  ['Lei Yue Mun Road concrete bands', 77, [[121,122],[222,124],[222,155],[121,153]], 1.08],
  ['Cheung Sha Wan Road ribbon glazing', 51, [[45,22],[156,48],[155,76],[38,49]], 1.10],
  ['Hoi Wang Road blue window bays', 82, [[24,23],[77,41],[76,63],[23,46]], 1.15],
  ['Nathan Road blue curtain wall', 1, [[250,30],[306,31],[309,53],[250,53]], 1.14],
  ['Victoria Road green mullions', 36, [[235,44],[280,33],[280,56],[235,66]], 1.14],
  ['Yeung Uk Road silver curtain wall', 'yeung-uk-road', [[108,29],[151,61],[151,80],[108,48]], 1.13],
  ['Stanley Main Street stone cladding', 58, [[172,81],[192,67],[192,85],[171,101]], 1.10],
  ['Stanley Main Street coastal plaster', 58, [[244,133],[285,121],[286,148],[244,160]], 1.11],
];

const references = JSON.parse(readFileSync('references/roads/manifest.json'));
const regional = JSON.parse(readFileSync('references/regional/manifest.json'));
const temp = mkdtempSync(join(tmpdir(), 'hk-facades-'));
const credits = ['Citywide facade texture crops. The atlas is a CC BY-SA 4.0 adaptation.'];
try {
  for (const [index, [label, reference, points, gain]] of crops.entries()) {
    const road = typeof reference === 'number';
    const source = road ? references.find(item => item.id === reference) : regional.find(item => item.id === reference);
    const path = road ? `references/roads/${source.file}` : `references/regional/${source.preview}`;
    const license = road ? source.licenses.find(item => item.name === 'CC BY-SA 4.0') : {name: source.license, url: source.licenseUrl};
    const corners = [[0,0],[121,0],[121,121],[0,121]];
    const control = points.map(([x,y], i) => `${x*3},${y*3} ${corners[i].join(',')}`).join(' ');
    // Clamp the corrected panel before adding texture-filtering gutters.
    execFileSync('magick', [path, '-auto-orient', '-resize', '1200x900!', '-virtual-pixel', 'edge',
      '-set', 'option:distort:viewport', '122x122+0+0', '-distort', 'Perspective', control,
      '+repage', '-colorspace', 'RGB', '-evaluate', 'Multiply', String(gain), '-colorspace', 'sRGB',
      '-modulate', '100,88', '-virtual-pixel', 'edge', '-set', 'option:distort:viewport',
      '128x128-3-3', '-distort', 'SRT', '0', '+repage', join(temp, `${index}.png`)]);
    credits.push(`${label} | ${source.credit ?? source.creator} | ${source.source ?? source.sourceUrl} | ${license.name} ${license.url} | Cropped, perspective corrected and color balanced.`);
  }
  execFileSync('magick', ['montage', ...crops.map((_, index) => join(temp, `${index}.png`)),
    '-strip', '-tile', '4x4', '-geometry', '128x128+0+0', '-quality', '87', 'pilot-data/facades.webp']);
  writeFileSync('pilot-data/facade-credits.txt', credits.join('\n') + '\n');
} finally {
  rmSync(temp, {recursive: true, force: true});
}
