# Regional road photographs

The survey includes 31 Wikimedia Commons photographs from Kowloon and the New Territories. The [manifest](manifest.json) includes the file page, photographer, date, licence, original URL, reduced preview checksum and survey pose for each photograph.

Coordinates come from the Commons geotag. The camera can be separate from the nearest drivable lane. Bearings use EXIF image direction where available and visible road alignment otherwise. Elevation and pitch are estimates. Vertical field of view uses the 35 mm-equivalent focal length and image aspect ratio where available. Match fixed features and check the capture date when comparing appearances.

Every preview was re-encoded as WebP at up to 960 × 740 pixels. Their creators and upstream licences apply to the resized copies. The previews are used as photographic references in the regional review.

The [Highways Department Town Centre Section project plan](https://www.hyd.gov.hk/en/our_projects/environment_protection/6810th/index.html) identifies the wider Tuen Mun Road works. The recreated Hung Kiu semi-enclosure follows OpenStreetMap's covered carriageway and uses the photograph for its visual details.

## Repeating the checks

From the site root run the following commands. The scripts use the production road data from the build. Intermediate JSON stays in the parent directory. The two headroom checks write all overlaps and exit nonzero when any are present, including adjacent road edges and forks. Inspect their results separately from the exact crossings.

```sh
node build.mjs
node flyover-headroom-check.mjs --raw --output=../raw25.json
node clearance-fit.mjs
node flyover-headroom-check.mjs --output=../clearance25.json
node regional-route-check.mjs ../regional-routes25.json
node flyover-support-check.mjs --output=../support25.json
node rail-check.mjs ../rails25.json
node slab-check.mjs ../slab25.json
node deck-terrain-check.mjs ../terrain25.json
node building-clearance-check.mjs ../buildings25.json
node tunnel-enclosure-check.mjs ../tubes25.json
node cheung-tsing-check.mjs ../cheung25.json
node barrier-check.mjs ../barrier25.json
node regional-check.mjs
node regional-scene-check.mjs
node regional-scene-check.mjs --photos
node structure-report.mjs
node regional-report.mjs
node build.mjs
```

The photo check tests three forward sight lines per camera for intersections within four metres. Use the live comparison gallery for materials, lighting, detailed composition and the rest of the image. The GPS check uses sampled lane positions. A single rail can appear in many consecutive samples. Shared-level joints, forks, parallel edges and explicit grade crossings are reported separately. The gap solver raises connected nodes and extends the approach profile into adjacent ways where necessary. Heights for this adjustment are estimates. The Pak Shek Au ground links were connected at their two geometric intersections beyond the tagged bridge.

For an offline check of composition, create a scratch output folder and add `--depth=../folder` to the photo check. The diagnostic produces a PPM projection of nearby scene triangles at each survey camera. It is useful for finding a misplaced camera or a missing structure. It omits materials, illumination, traffic, effects and triangles crossing the near plane. The live WebGL gallery remains the source for final rendered comparisons.

The GPS and clearance scripts both exit nonzero on outstanding observations. Rebuild the reports even when such observations are present so the links to inspect them remain available.

The final camera adjustments are in `regional-cameras.js`. The road-specific finishes are in `regional-styles.js`. The estimated planting in `survey-planting.js` can be refreshed with `node survey-trees.mjs`. The generator checks mapped roads and nearby buildings and limits new planting to streets with photographic evidence. Run `node extract-light-rail.mjs ../region-ways.ndjson` against the projected OSM extract to regenerate the surface track data. No rail vehicles are simulated on these alignments.
