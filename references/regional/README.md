# Regional road photographs

The survey includes 31 Wikimedia Commons photographs from Kowloon and the New Territories. The [manifest](manifest.json) includes the file page, photographer, date, licence, original URL, reduced preview checksum and survey pose for each photograph.

Coordinates come from the Commons geotag. The camera can be separate from the nearest drivable lane. Bearings use EXIF image direction where available and visible road alignment otherwise. Elevation and pitch are estimates. Vertical field of view uses the 35 mm-equivalent focal length and image aspect ratio where available. Match fixed features and check the capture date when comparing appearances.

Every preview was re-encoded as WebP at up to 960 × 740 pixels. Their creators and upstream licences apply to the resized copies. The previews are used as photographic references in the regional review.

The [Highways Department Town Centre Section project plan](https://www.hyd.gov.hk/en/our_projects/environment_protection/6810th/index.html) identifies the wider Tuen Mun Road works. The recreated Hung Kiu semi-enclosure follows OpenStreetMap's covered carriageway and uses the photograph for its visual details.

## Saving game screenshots

The [survey](../../regional-audit.html#photos) pairs the originals with WebP screenshots. The optional browser sheet at `?review=regional&sheet=1` captures the same views live. On a machine without WebGL, use the saved frames or regenerate them on Linux with Node 24, Mesa EGL and GLES 3, and Noto CJK fonts.

```sh
npm ci --prefix capture
node build.mjs
node capture/run.mjs
node build.mjs
```

The batch runner executes main.js in photo mode. It replaces the interactive controls and gallery with a file sink. Three.js uses the same world streaming, traffic, shaders and camera code via Mesa software rendering with no MSAA. Canvas text, traffic placement and antialiasing can differ from a browser. Pass one-based indices to refresh individual frames, e.g. `node capture/run.mjs 12 17`. Review the images and update regional-review-notes.js after material changes.

## Repeating the checks

Run from the repository root. The baseline records here preserve the fixed paths and initial clearance measurements from the preceding release. The route test uses the current graph and the actual taxi and double-decker collision geometry. The short replay only checks old hotspots.

```sh
node build.mjs
node contact-replay.mjs
python crossing-paint-check.py
node street-signs-check.mjs
node tuen-mun-portal-check.mjs
node flyover-headroom-check.mjs --output=../clearance26.json
node regional-route-check.mjs ../regional-routes26.json
node flyover-support-check.mjs --output=../support26.json
node rail-check.mjs ../rails26.json
node slab-check.mjs ../slab26.json
node deck-terrain-check.mjs ../terrain26.json
node building-clearance-check.mjs ../buildings26.json
node tunnel-enclosure-check.mjs ../tubes26.json
node cheung-tsing-check.mjs ../cheung26.json
node barrier-check.mjs ../barrier26.json
node regional-check.mjs
node regional-scene-check.mjs
node regional-scene-check.mjs --photos
node structure-report.mjs 26
node regional-report.mjs 26
node build.mjs
node regional-link-check.mjs
```

The support test additionally compares the fitted design to wheel height. Use `node clearance-fit.mjs` only to regenerate the minimum-height profiles. The shoulder and merge fit tools produce initial proposals from contact triangles. Keep the reviewed local taper adjustments in swept-shoulders.js and merge-aprons.js when changing the graph.

The photo check tests three forward sight lines per camera for intersections within four metres. Use the live comparison gallery for materials, lighting, detailed composition and the rest of the image. The GPS check uses sampled lane positions. A single rail can appear in many consecutive samples. Shared-level joints, forks, parallel edges and explicit grade crossings are reported separately. The gap solver raises connected nodes and extends the approach profile into adjacent ways where necessary. Heights for this adjustment are estimates. The Pak Shek Au ground links were connected at their two geometric intersections beyond the tagged bridge.

For an offline check of composition, create a scratch output folder and add `--depth=../folder` to the photo check. The diagnostic produces a PPM projection of nearby scene triangles at each survey camera. It is useful for finding a misplaced camera or a missing structure. It omits materials, illumination, traffic, effects and triangles crossing the near plane. The live WebGL gallery remains the source for final rendered comparisons.

The GPS and clearance scripts both exit nonzero on outstanding observations. Rebuild the reports even when such observations are present so the links to inspect them remain available.

The final camera adjustments are in `regional-cameras.js`. The road-specific finishes are in `regional-styles.js`. The estimated planting in `survey-planting.js` can be refreshed with `node survey-trees.mjs`. The generator checks mapped roads and nearby buildings and limits new planting to streets with photographic evidence. Run `node extract-light-rail.mjs ../region-ways.ndjson` against the projected OSM extract to regenerate the surface track data. No rail vehicles are simulated on these alignments.
