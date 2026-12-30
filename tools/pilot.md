# Citywide street detail

Open /city.html for fixed-camera comparisons and /pilot.html for the archived experiment. Desktop defaults to the hybrid. Phones default to the lighter game without survey packs. Pause → Street detail reloads the road. Use ?safe=1 for reduced graphics, ?pilot=0 to disable the survey, ?pilot=1 for the hybrid and ?pilot=survey to see the survey versions of United Centre and T.O.P as well, without the hand-fitted Pedder crossing.

## Rebuild from the repository root

- Use Node 24. Install dependencies in the repository root and in capture. Source packs and captures are checked in. Run `node build.mjs` for ordinary builds.
- The 3D Visualisation Map (Individualised Models) from the Lands Department is distributed in GLTF sheets. Download 11-SW-8D, 11-SW-14A and 11-NW-19B as unmodified ZIP archives into a scratch directory. The importer documents the download URL. Run `python tools/import-pilot.py /path/to/archives` with pyproj, numpy and ImageMagick installed.
- Each model ID in pilot-data/selection.json represents a building or a part such as a podium. The replacement lists index the original data.json buildings. Recheck all indices if map extraction or ordering changes. Check any new footprints against ground roads and disable coincident hand-built façades.
- To regenerate Transport Department markings use `python tools/import-traffic-pilot.py . --cache /path/to/gml-cache` with pyproj and Shapely. The script writes traffic-paint.bin and downloads missing GML layers. Most arrows use surveyed position and bearing with reusable outlines. The straight arrow shape is approximate. Yellow box paths are clipped around non-road surfaces and crossing markings. These are paint meshes only.
- For city captures build first, then run `CITY=1 node capture/pilot.mjs before` and `CITY=1 node capture/pilot.mjs after` with Mesa EGL and Noto CJK. Run a final build to validate camera consistency and publish the updated report. Compare the game captures against both the photos and the original render. Review logs for shader errors and fallback messages. Keep captures on one machine for comparable workload metrics.
- The hybrid starts with overview packs (~2.12 MB). Desktop streams up to 640 px textures within roughly 180 m and up to 2048 px near the car (~95 m). Mobile streams only the middle level within roughly 95 m. Distance scores include floor height and a small bias to retain existing textures. The target budgets for streamed textures are 35 MP desktop and 3.4 MP mobile. Do not extend overview preload citywide.
- Run `node mobile-check.mjs` for texture residency, concurrency and startup checks. Run `ONLY_INIT=1 node --expose-gc capture/memory.mjs before` for the default mobile profile and `node --expose-gc capture/memory.mjs after --drive` to exercise driving and repeated changes of location with detail enabled. These are desktop harness measurements. Image memory estimates cover distinct diffuse texture maps only.

## Additional coverage

- Ordinary builds use the checked-in assets. To refresh the survey near photo stops and district starts, run `node tools/survey-index.mjs`, `python tools/sheets.py`, `python tools/seed-survey.py`, `node tools/survey-index.mjs` and `node tools/pack-survey.mjs` in order. Use an empty sibling cache directory for a new survey. These tools use pyproj, Shapely and ImageMagick. Source ranges and temporary indexes live in ../cache. The second index run packs sheet directories for the browser worker. The first three custom areas still use their curated packs.
- Recreate the shared photo panels with `node tools/make-facade-atlas.mjs`. Per-photo credit and adaptation details are included in the build. These are representative finishes, not exact tenant or building assignments.
- Desktop fetches one building at a time via public byte ranges from download.map.gov.hk. Additional directories use the Lands Department HP1C grid. Use ?stream=0 to keep the local packs and skip remote sheets. Range fetches require HTTP 206, an exact length and a matching model ID. Unsupported ZIPs and missing textures keep the original geometry. The nearest 13 eligible replacements can remain active. Compact phones get the lighting, façade and paint layers by default. High detail on phones adds the original survey and up to three additional local buildings. It never requests external sheets.
- `node survey-check.mjs` verifies local packs, map projection, clearance rejection, atlas wrapping and model eviction. `node traffic-paint-check.mjs` checks road paint coverage and terrain alignment. The route suites exercise travel geometry separately. Live network assets are excluded from deterministic captures.

## Streetscape comparisons

Use the same gallery capture code on both source revisions. Build the matching game data before capturing each revision. From the repo root, run the commands below with `stage=before` for the baseline and `stage=after` for the candidate. The original baseline for streets.html is 7354c20. It requires the newer capture/pilot.mjs and street-views.json for this suite.

```sh
STREET=1 BENCH=1 node capture/pilot.mjs "$stage"
STREET=1 MOBILE=1 BENCH=1 node capture/pilot.mjs "$stage" mongkok rain-night green wing yuenlong
```

Keep the camera sequence fixed because traffic generation is seeded and tile residency depends on previous views. Rebuild with both sets of captures to validate the camera pairs and generate streets.html. The timing samples are repeated, fenced Mesa draws for two cameras. They exclude simulation, streaming and shadow refreshes. Workload counts include traffic and can vary with vehicle type. Use the Photo + game option to check the eight views tied to the existing street photo archive.

Street lighting shares four point lights across active lamp heads. New lamp styles should register their emitter on the same breakaway fixture as the post. Run `node lighting-check.mjs` for orientation, unloading, breakage and tunnel checks. The ground atlas uses the same channel for ambient shade by day and shop spill by night.

Parking poses in parking-bays.js are derived from OSM parking polygons, not surveyed stall centres. To review a source way use the ID in the first column. Coordinates use the main map projection with origin 114.17 E, 22.31 N, east-positive x and south-positive z. Poses were sampled every 0.5 metres inside street-side and selected surface parking polygons with a 4.9 by 2.02 metre clearance rectangle. The simulation rechecks adjacent travel lanes, occupancy and elevation on spawn. Only bays with consistent surface height across their footprint get painted corners. Use `node traffic-motion-check.mjs` to test stationary parking, impact response and the traffic slider.
