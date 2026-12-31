import {asset} from './asset-cache.js'
// The lower half of the existing city atlas has unused cells. Add the photo
// panels there so photo façades share the same GPU texture and building batches.
export const photoFacadeStart = 32;
export const photoFacadeFlag = 4096;
const photoTileSize = 128;
const photoColumns = 4;

// Each image covers one floor. The nominal width preserves the scale of the
// windows when a panel includes several bays.
const widths = [6.4, 3.3, 5.2, 6.4, 3.5, 3.1, 3.5, 4.7, 7.1, 6.0, 5.0, 4.7, 4.2, 4.7, 3.1, 4.6];
const shops = [0, 1, 2, 3, 10];
const tram = [0, 1, 2, 6, 10];
const flats = [0, 5, 6, 8, 10];
const balconies = [0, 5, 6, 7];
const village = [0, 7, 14, 15];
const workshops = [2, 3, 8, 9];
const offices = [11, 12, 13];
const masonry = [8, 9, 14];

export function facadePhotoFor(edge, height, seed) {
  if (edge.monumental || edge.length < 2.1 || height < 6.5 || edge.floorHeight < 2.1) return;
  const district = edge.profile?.style;
  const relief = edge.facade.relief;
  let styles = flats;
  if (relief === 'glass') styles = offices;
  else if (district === 'industrial' || district === 'express' || edge.tile === 10 || edge.tile === 11) styles = workshops;
  else if (district === 'coastal' || district === 'mountain' || height < 10) styles = village;
  else if (district === 'market') styles = shops;
  else if (district === 'tram') styles = tram;
  else if (relief === 'balcony') styles = balconies;
  else if (relief === 'sill') styles = masonry;
  // Mix high and low bits of the coordinate seed to avoid streaks along a
  // regular street grid. Faces with the same district treatment share a panel.
  const hash = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b);
  let panel = styles[(hash >>> 0) % styles.length];
  // Isolated drainpipes and air conditioners are useful on narrow tenements.
  // Across a large slab, repeating them in every bay looks mechanical.
  if ((panel === 1 || panel === 2 || panel === 4 || panel === 9) && (edge.length > 12 || height > 22))
    panel = [0, 3, 5, 8, 10][(hash >>> 11) % 5];
  if (height > 46 && styles !== offices && styles !== workshops)
    panel = [0, 5, 7, 8, 10][(hash >>> 13) % 5];
  // Retain some modeled sills, fins and balcony railings along each street.
  if ((hash >>> 9) % 5 === 0) return;
  return {tile: photoFacadeFlag + panel * 32 + edge.tile, width: widths[panel]};
}

// The same decoded photographs supply close-up window crops in street tiles.
// Tiles may be built before the city atlas is ready or evicted mid-download.
let facadeImage;
const waiting = new Set();
export function onFacadeImage(draw) {
  if (facadeImage) draw(facadeImage);
  else waiting.add(draw);
  return () => waiting.delete(draw);
}

export function loadFacadePhotos(texture, grid) {
  const ready = {value: false};
  asset('pilot-data/facades.webp').then(async response => {
    if (!response.ok) return;
    const url = URL.createObjectURL(await response.blob());
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (image.width !== photoTileSize * photoColumns || image.height !== photoTileSize * photoColumns) return;
      const canvas = texture.image;
      const context = canvas.getContext('2d');
      const target = canvas.width / grid;
      context.save();
      context.setTransform(1, 0, 0, 1, 0, 0);
      for (let i = 0; i < photoColumns ** 2; i++) {
        const slot = photoFacadeStart + i;
        const sourceX = i % photoColumns * photoTileSize;
        const sourceY = Math.floor(i / photoColumns) * photoTileSize;
        context.drawImage(image, sourceX, sourceY, photoTileSize, photoTileSize,
          slot % grid * target, Math.floor(slot / grid) * target, target, target);
      }
      context.restore();
      texture.needsUpdate = true;
      ready.value = true;
      facadeImage = image;
      for (const draw of waiting) draw(image);
      waiting.clear();
    } finally {
      URL.revokeObjectURL(url);
    }
  }).catch(() => {
    // The original procedural tile remains available if artwork cannot load.
  });
  return ready;
}
