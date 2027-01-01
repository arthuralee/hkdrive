# Hong Kong Drive developer guide

[Play](https://hkdrive.arthurlee.me/) · [Project overview](../README.md) · [Design decisions](DECISIONS.md) · [Current work](STATUS.md)

| Task | Start here |
| --- | --- |
| Run the game or reproduce a drive | [Setup](#running-the-game) · [Launch links](#launch-links) · [Random route audit](#random-route-audit) |
| Work on the simulation | [Driving physics](#driving-physics) · [Traffic](#places-pedestrians-and-traffic) · [Streaming](#driving-and-streaming) · [Sound](#sound) |
| Check the road network | [Terrain](#elevation) · [Elevation checks](#elevation-checks) · [Flyovers](#flyover-regression-checks) · [Harbour routes](#harbour-route-regression-tests) |
| Compare the streets with real photos | [Visual references](#visual-references) · [Nathan Road](#nathan-road-mong-kok) · [Major streets](#major-streets) |
| Rebuild map data | [Coverage](#what-is-mapped) · [Regional data](#regional-data) · [Sources and credits](#data-and-credits) |

## Running the game

Use Node.js 22 or newer for the game and Node.js 24 for the capture tools. Run commands from the repository root. The map data is included. A normal build needs no map extraction, API keys or account.

```sh
npm install
npm run build
node check.mjs
npm run test:launch
python3 -m http.server 8000 --directory dist --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/) in a WebGL 2 browser. The Python command is an example static server. Rebuild after changing source files. The build replaces `dist/`, so keep any captures outside it. Use `?stream=0` to skip optional remote building models on desktop.

### Vehicles and controls

The red Toyota Crown taxi is the default. Press V or use the vehicle menu to switch between the taxi, electric saloon, minibus, double-decker and sport coupé. The garage can repair each vehicle's dented bodywork and restore performance. Damage is kept for the current session. Switching vehicles restores chase view. The double-decker uses a longer, higher camera arm with a lower fallback for tunnels. Direct links include `?garage=1`, `?photos=1` and `?tunnels=1`.

WASD or the arrow keys drive. Hold S to brake and enter reverse. Space applies the handbrake. C changes view. Drag to look around. The first driving input enables sound unless muted. F toggles sound. Hold H for the horn. Adjust the sound level in the pause menu. M opens the street map. The first four HK Island stops give direct access to Harcourt Road Flyover, Cotton Tree Drive, Magazine Gap Road and the Tamar underpass. Use ?drive=Harcourt, ?drive=CottonTree, ?drive=MagazineGap or ?drive=Tamar for direct starts. The pause menu changes the time of day. R returns the car to a nearby lane. Escape pauses the drive. On touch screens, drag the left joystick sideways while holding a pedal with your other thumb. Small movements steer gently. Full lock takes a 55 CSS pixel drag from the centre. Above 28 km/h the last 15% of travel progressively eases the accelerator. Release the stick to straighten the wheels and restore any held throttle.

Use the map’s HK Island, Kowloon and New Territories tabs to select a place. Start here relocates the player and Set route guides the drive from the current location. A URL like `/?start=Central&to=Mong%20Kok` loads an itinerary. A normal launch picks one of 12 major junctions in tourist districts on Hong Kong Island and in Kowloon, placing the car in a through lane on approach. The browser remembers the rotation when local storage is available. Each street appears once per round and the next round starts on a different street. Use `?start=Causeway%20Bay` to start by SOGO. Direct start links, GPS itineraries and review cameras take priority. Run `npm run test:starts` to check the rotation and static clearance for every player vehicle. Street search supports English and Traditional Chinese.

### Launch links

Run `npm run test:launch` after building. It checks launch links against the packed network, including the [v58 replay URLs](elevation-v58.md). The test verifies start and destination selection. Use the driving and render checks below for road quality.

| Purpose | Query keys |
|---|---|
| Drive | `start` (district), `sight` (landmark), `drive` (preset or tunnel entrance), `to` (GPS destination) |
| Vehicle and conditions | `vehicle`, `traffic` (0–100), `time` (day, sunset or night), `weather` (clear or rain) |
| Open a panel | `tunnels`, `photos`, `garage` in priority order. Bare keys, `1` and `true` open the panel. `0` and `false` leave it closed. |
| Reproduce a view | `road`, `region-road`, `view`, `corridor` with `m` in metres, or the original `nathan` stations |
| Reproduce a route | `journey`, `regional-journey`, `flyover`, `inspect` (way,x,z,heading), `underpass` (way,x,z) |
| Compare photos | `review=roads` or `review=regional`, optional `ids` or `part`, and `report=1` to prepare HTML |
| Graphics and diagnostics | `pilot` (street detail, 0, 1 or survey), `safe=1` (reduced graphics), `mobile=1` (compact profile), `stream=0` (skip remote buildings), `perf=1` (frame meter) |

For example, `?start=Central&to=Peak%20Tower&vehicle=ev` starts an EV with GPS guidance. Use one start selector per link. A numbered journey supplies both ends. The three Tsim Sha Tsui map entries share one name, so a district link opens the first, on Salisbury Road.

Photo IDs are 1–83 for roads and 84–114 for regional. Explicit IDs take priority over 21-photo batches. An invalid selection stops the export. Use `?review=regional&report=1` for the former contact sheet workflow and `?road=Nathan%20Road` for the memory test. The retired `sheet`, `street` and `shops` switches are ignored.

## Driving physics

The taxi's low-speed outside front tyre radius is 5.1 m. All vehicles use their earlier low-speed steering. Steering assistance increases progressively from 28 to 50 km/h. It raises the cornering limit by 68% for cars and 75% for buses while preserving the wet-road and braking reductions. The stick controls a fraction of available curvature at the current speed, with a 9% dead zone followed by a blend of 25% linear and 75% smoothstep response. This is a gameplay aid.

You can drive across open sidewalks, grass and low dividers. The tyres sample map heights and cast rays against nearby meshes, with four suspension patches for lift, pitch and roll. The car body tests for contact against the triangles of solid scenery at increments of at most 14 cm. Low objects can clear the bumper. Structural walls and bridge barriers block motion. Light poles, signs, roadside fences and similar fixtures fall away on impact, consuming some momentum. Tree contact uses the same trunk geometry as the visible model. The tunnel has a separate collision layer. Water recovery returns the vehicle to a lane. GPS and normal traffic follow the directed graph.

Cars, taxis and buses respond to impacts. Sustained throttle can push lighter traffic, and hitting a corner can turn the other vehicle. After sliding to a low speed, vehicles try to rejoin a nearby lane. Press F to toggle all game sounds. A body mesh intersection triggers vehicle impacts. The impulse response uses approximate weights and rectangular footprints in the horizontal plane. Player bodywork deforms on impact and can be restored in the garage.

Run `node contact-check.mjs`, `node median-check.mjs`, `node impacts-check.mjs` and `node traffic-check.mjs` for surface, impulse, and traffic integration checks.

## Places, pedestrians and traffic

Map → Places lists 176 destinations. The same markers appear on the radar. Search by English or Chinese name, category, or approach street. Each marker has a separate roadside destination on the connected network. A dotted line indicates the final offset. Use `?sight=Hong%20Kong%20Observation%20Wheel&to=Hong%20Kong%20Space%20Museum` for a cross-harbour example. Press the accelerator to leave the opening view. The seven new 3D models are fixed landmarks, including a stationary wheel.

The pause menu saves the traffic percentage locally. Use `?vehicle=sport&traffic=0` for an empty-road test. The full setting estimates busy-hour vehicle density from the [2025 Annual Traffic Census](https://atc.td.gov.hk/pdf/2025/ATC2025-AppendixC.pdf), [Central cordon weekday pattern](https://atc.td.gov.hk/2024/screenline/HongKongInternalCordon.pdf) and [journey speeds](https://www.td.gov.hk/mini_site/atd/2025/en/section5-17.html). Seven named corridors use representative two-way counts. Other streets use road class and lane count. The estimate uses a fixed 6.6% hour and a local cap of 105 vehicles. Changing the lighting does not change the traffic period.

### Traffic speeds

Traffic and Electric GT Autopilot share a static speed table. It uses the [Hong Kong Transport Department speed-limit layer](https://data.gov.hk/en-data/dataset/hk-td-tis_15-road-network-v2/resource/a34d679d-bed6-43e7-8e27-c09d30586476), [OpenStreetMap](https://www.openstreetmap.org/copyright) maxspeed tags and the [50 km/h default and 70 km/h bus cap](https://www.td.gov.hk/filemanager/en/content_5055/V6_03_2026.pdf). A driver keeps their preferred fraction of the local limit across a trip. Tighter streets, bends, wet roads, traffic, lights and stops can reduce the actual speed. The game doesn't receive live variable limits or work-zone updates. One dominant speed per way approximates changes within longer ways. Manual driving remains unrestricted.

The bundled speed-zones.json contains only exceptions to 50 km/h. To regenerate after updating the road data, use Python with NumPy, Shapely 2 and osmium. Download [SPEED_LIMIT.kmz](https://static.data.gov.hk/td/road-network-v2/SPEED_LIMIT.kmz) and run `python tools/speed_limits.py SPEED_LIMIT.kmz hk.pbf` against the same OSM extract as the packed roads. Rebuild the game to bundle the result. Speed data is derived from the Transport Department, Government of the Hong Kong SAR and © OpenStreetMap contributors (ODbL).

Run `node --max-old-space-size=5000 traffic-speed-check.mjs` to check speed assignments across the graph, transitions, queue braking and traffic at twelve locations. The reported mean and 85th percentile include stopped traffic and exclude parked vehicles. The test samples local NPCs for 35 seconds after ten seconds of warm-up. These spot samples are sensitive to signals and differ from district-wide journey speeds.

### Pedestrians and street checks

To update pedestrian paths, run `python3 tools/walkways.py hk.pbf > paths.json` then `node tools/walk-paths.mjs paths.json` and rebuild. Only mapped public ground-level paths clipped to pavement are used for ordinary walkers and queues. The marked East Point crossing runs separately on a signal cycle. Coverage is sparse where footpaths are missing from OSM.

Run `node streetscape-check.mjs` after building for destination routing, landmark placement and pedestrian sampling. Run `node wall-slide-check.mjs`, `node steering-check.mjs` and `node traffic-motion-check.mjs` for wall contact, handling and lane changes.

## Driving and streaming

Run `node steering-check.mjs` to measure outside tyre paths at full lock. Use `node contact-check.mjs` to test streaming transitions and contact behaviour. After building, `node photo-check.mjs --packed --scene --taxi --stream` samples scenery loading across Causeway Bay, Central and Mong Kok. It measures CPU time in a geometry-only test and excludes display, physics and GPU workloads.

Use `?perf=1` while driving to see the previous second’s 95th percentile frame interval, session maximum and spike count. The CPU breakdown is from the sampled frame. Large spikes also log the vehicle position and CPU timings in the console. The scenery queue shares a soft deadline. Nearby safety-critical geometry can exceed it. Check scheduling and GPS progress with `node stream-budget-check.mjs` and `node navigation-check.mjs`.

### Random route audit

Build and capture five repeatable drives from the repository root on Linux with Node 24, Mesa EGL/GLES and Noto CJK.

```sh
node build.mjs
node regional-route-check.mjs ../routes.json --random --seed=41 --count=5 --min-km=5
npm ci --prefix capture
ROUTES=../routes.json FRAMES=5 node capture/drive.mjs
```

A nonzero exit with flagged checks is expected when the trace finds potential conflicts. Use the resulting JSON for the capture step. Change the seed for other routes. The minimum separation is straight-line distance between endpoints. The trace checks the GPS lane at intervals of at most one metre. The capture step groups nearby warnings, prioritizes those locations, then samples portals, flyover transitions and open stretches within the frame limit. Review `../route-captures/overview-1.jpg` first, then inspect individual views in `../route-captures/route-audit.html`. Set `MOBILE=1` for compact graphics and `OUTPUT` for a custom capture directory. These are independent scenes, so use a live drive to check motion and loading.

Run `node junction-clearance-check.mjs` to test the seed 41 junctions and neighboring lanes at intervals of at most 25 cm. The test checks taxi and double-decker body clearance against solid faces, plus the distance from wheel support to deck pavement.

For a before-and-after comparison, copy the entire `../route-captures` directory to `../baseline` after the first capture. After changing the game, rebuild and rerun the same seeded geometry trace, then run the following command. It combines the latest counts with the original camera positions so a repaired location stays in the report.

```sh
BASELINE=../baseline ROUTES=../routes.json FRAMES=5 node capture/drive.mjs
```

## Harbour route regression tests

Use `?journey=8` for Kennedy Town to Mong Kok, or replace 8 with a number from 1 through 20 to load another GPS route.

Run `npm run test:routes` to trace each GPS path with continuous road-level selection, check exit visibility, probe asphalt triangles, inspect tunnel linings, test taxi and double-decker clearance, and sweep surface and elevated lanes with the taxi. The final sweep includes every mapped lane on each non-tunnel road section used by the routes. Run `node route-check.mjs /tmp/journeys.json` for route-specific counts and failure locations. The automated tests use scene geometry and renderer state. Use the gallery for visual inspection.

## Sound

The Web Audio mix blends original generated engine loops by RPM and throttle load. A simulated six-speed transmission drives both the pitch changes and HUD gear. Sound levels depend on speed, sliding, curb movement, impacts, camera angle, nearby vehicles and tunnel location. The map uses approximate crossing ticks with different rates for pedestrian phases, based on the [Hong Kong Transport Department manual](https://www.td.gov.hk/filemanager/en/content_5055/V4_03_2026.pdf). Crossing rates and tram bells are synthesized. The city ambience is an interpretation of a busy street. Volume and mute preferences persist in local storage when available.

The build copies the seven PCM samples from `sfx/`. The optional audio regression check uses `npm install --no-save node-web-audio-api` and `node audio-check.mjs` to render a stereo driving sequence offline. No audio package is required in production.

## What is mapped

A browser-based free drive on an OpenStreetMap road network on Hong Kong Island, Ap Lei Chau, Kowloon and the road-connected New Territories including Lantau, linked by the Cross-Harbour Tunnel and the Eastern and Western Harbour crossings. The local origin is 114.17° E, 22.31° N. X increases eastward, Z southward, one world unit per metre. The combined graph contains about 3,919 km of mapped carriageways.

Centerlines, carriageway directions, intersections, many lane counts, road names, building outlines, many floor counts, parks, shoreline, and traffic signal nodes are derived from the Geofabrik Hong Kong OSM extract dated 2026-12-24. Map lengths count the two directions of divided roads separately. The map uses a local metric projection. Clipping to a connected component excludes some roads. Road import stages the ground network and adds connected elevated roads and ramps from the original extract. The deck pass fits 1,838 sections, including approaches, with shared heights at joins and approximate vertical separation at crossings. OSM layers determine relative order. Where a bridge matches a Lands Department model, the fit uses its surface elevations. Other heights, lane markings, structural details and clearances are estimates. The Ap Lei Chau Bridge and Tai Tam dam use terrain-based profiles. The tunnel import restores mapped public approaches, bores and connecting ramps where they can join the playable road network. This includes the Eastern and Western Harbour crossings, Central Wan Chai Bypass, Kai Tak Tunnel, Central Kowloon Bypass, Lam Tin Interchange, Tseung Lam Highway, the Tseung Kwan O–Lam Tin Tunnel, and the underpasses on Austin Road West, Lin Cheung Road, Pedder Street and Salisbury Road. The eastern extension includes a mapped return route via Chui Ling Road. The city scenery is sparser along the extension. Private and service passages are generally omitted. Lung Wo Road uses a roofed cut at Tamar. Run `node crossing-check.mjs` to check the level selector at central crossings and GPS routes to the Peak, `node photo-check.mjs --scene --raised` to sample key deck lanes and Tamar for obstructions, `--scene --drive` to exercise the tunnel portals and curb crossing, and `--scene --all` to check the starts. Buildings are clipped where necessary to keep road surfaces clear.

The route planner uses a directed graph and simple way-to-way turn restrictions. It omits conditional rules, vehicle-specific rules, restrictions via multiple ways and legal driving checks. It is a game, unsuitable for real navigation. The map includes signal nodes, crossing polygons and paths, tram tracks, stops, MTR entrances and pedestrian bridges. Nearby station names are inferred when needed. Signal timing, lane paint, widths where absent, junction furniture, district labels, traffic behavior, trees, architecture and distant vistas are approximate. The trams and pedestrians are animated scenery and can overlap vehicles.

## Regional data

Use `/?start=Sha%20Tin&to=Hong%20Kong%20International%20Airport` for an inter-district drive. Run `node regional-check.mjs` to check routes in both directions to the 51 additional starts and 37 additional destinations. Run `node regional-scene-check.mjs` for the CPU geometry test. The original city checks load the original data separately.

The files under `regional/` are bundled by the normal build. The runtime keeps the 200 m surface tiles compressed until needed. It streams nearby bridge, tunnel and skyline geometry. The regional road additions exclude disconnected roads, most service roads, private roads and ferry-only islands. The 20 m terrain samples come from the Lands Department 5 m DTM. Bridge and tunnel grades in the expansion are estimates derived from terrain, layers and connecting roads. The four cable-supported bridges use OSM support locations. Only mapped footways on pavements and mapped tree points are used for regional street life.

To regenerate the expansion from the Hong Kong extract and Lands Department archive, install osmium, Shapely 2, NumPy, SciPy and pyproj. Clear the parent directory's cached `region-ways.ndjson` when switching PBF snapshots. Run from the checkout with the source files in the parent directory.

```sh
python3 tools/regional-roads.py ../hk.pbf
python3 tools/regional-land.py ../hk.pbf ../land.json
python3 tools/regional-terrain.py ../dtm.zip --roads ../regions.json --core-data data.json
node tools/regional-levels.mjs
python3 tools/regional-scenery.py --buildings
python3 tools/regional-scenery.py
python3 tools/regional-paths.py ../hk.pbf
npm run build
```

## Elevation

Terrain is adapted from the [5 m grid Digital Terrain Model](https://www.landsd.gov.hk/en/spatial-data/open-data/kf_dtm.html) © Lands Department, Government of the Hong Kong Special Administrative Region, March 2019 revision. The source uses Hong Kong 1980 Grid and Hong Kong Principal Datum (HKPD). Its stated vertical accuracy is ±5 m at 90% confidence. The fitted game surface has additional smoothing and is not a road survey.

The game resamples the source on a 10 m grid, filters vegetation and structure spikes, fits gradients along mapped roads and blends the roadway back into the hillside. The harbour bores use estimated descents to about −24 m. The Ap Lei Chau Bridge uses an estimated raised deck profile. The HUD reports road height in metres relative to HKPD and signed percent grade in the direction the car faces. Gravity affects speed on slopes, with automatic hold at rest.

### Central and Admiralty to the Peak

Start with `/?start=Admiralty&to=The%20Peak`. The route takes Queensway, Cotton Tree Drive, Garden Road, Magazine Gap Road and Peak Road. Residential and service roads carry a higher routing cost to favor through streets. Run `node photo-check.mjs --scene --peak` for a continuous automated hill climb or add `--traffic` to include moving vehicles. The test follows the navigation graph with steering and pedal inputs. It checks arrival, static obstructions and traffic contacts. The empty-road pass also checks road selection, lateral error and vertical discontinuities.

Selected bridge elevations are derived from the [3D Visualisation Map (Non-textured models)](https://portal.csdi.gov.hk/geoportal/?datasetId=landsd_rcd_1742809441342_98380&lang=en) © Lands Department, Government of the Hong Kong Special Administrative Region via CSDI Portal. Download the glTF archives for 11-SW-9C, 11-SW-13B and 11-SW-14A. Keep the sheet prefix on each ZIP filename. `python tools/landsd_extract.py /path/to/zips` regenerates `tools/landsd.csv` from the matching game road network. It projects positions into Hong Kong 1980 Grid, pairs mapped ways with specific infrastructure objects and samples the upper faces. The CSV contains 360 observations at 325 distinct centreline locations. Shared junctions can appear on more than one way. Coordinates x and z are local metres, east and north are EPSG:2326, and height_m is the source model height in metres. Empty road names identify unnamed links.

The offline build uses that CSV to fit the decks, changes the neighbouring terrain to meet the approaches, then repaves the joins. The surface heights between samples, deck thickness, parapets and support placements are simulated. The agreement test measures the fit to the 3D model at sampled centres. It does not measure accuracy against the physical road.

Run `node elevation-check.mjs` to test the terrain. To rebuild it, download [Whole_HK_DTM_5m.zip](https://www.landsd.gov.hk/landsd_psi_data/SMO/data/Whole_HK_DTM_5m.zip), install NumPy, SciPy, Shapely 2, OSQP and pyproj, then run `python tools/rebuild_roads.py /path/to/Whole_HK_DTM_5m.zip` with the original raw.json and features.json extracts and rebuild the game. The adapted grid is distributed under ODbL 1.0 in `dist/terrain.bin` as gzip-compressed little-endian signed 16-bit heights in 2 cm units, 1521 columns by 1401 rows, starting at X −5800, Z −3000.

### Elevation checks

Run `npm run test:elevation` after a build. The road-width check intersects every surface link's oriented footprint with the terrain triangles, including the 200 m blended border. It fails above 22% longitudinal or 14% lateral slope. These are gross-error thresholds, not target road design grades.

The profile check samples the driven centreline at most 2 m apart, following the straightest aligned continuation over junctions and between surface roads and flyovers. It tests points 5, 10 and 20 m on either side of each sample. A candidate reverses grade by at least 18 percentage points, with both arms at least 7.5% and 45 cm of relief. Neighbouring links can flag the same crest. Bores are covered separately by tunnel tests.

`../profile-current.json` includes the strongest event per flagged link, its three sample locations in game metres and a replay query string to append to the game URL. The baseline test rejects new sites, larger reversals and changes of sign. Inspect remaining flags before changing `profile-baseline.json`. Rows contain way ID, x, z, signed prominence in metres and test radius in metres.

For an offline refit, start from the built map. The exports read the uncorrected regional elevation source and skip previously fitted deck controls. NumPy and SciPy are only needed when regenerating corrections.

```sh
node road-surface-check.mjs --export=/tmp/hk --report=/tmp/width.json
node profile-check.mjs --export=/tmp/hk --report=/tmp/before.json
python -I tools/fit-surface.py /tmp/hk tools/surface-fit.bin
node tools/pack-surface.mjs
node profile-check.mjs --decks=/tmp/decks.json --report=/tmp/joins.json
python -I tools/fit-decks.py /tmp/decks.json deck-profiles.js
node profile-check.mjs --report=/tmp/remaining.json
```

For another pass, append one or more previous profile reports to the `fit-surface.py` command to include missed reversals and adjust landings. Repeat the packing, deck fit and checks. Always rebuild once with `npm run build` before testing the streamed map. Run the route and flyover clearance checks as well. The sparse terrain patch contains little-endian int32 pairs of sample index and delta applied to the original regional file. Regenerate both fits when changing source grids, road geometry or junction logic.

## Elevated road checks

Run `node flyover-check.mjs --vehicle=taxi --output=../audit.json` after a map or geometry edit. It streams scene tiles and checks deck lane contact and road selection without live traffic. Use `?flyover=WAY_ID` to start on a specific section.

Run `node aberdeen-check.mjs` to exercise both lanes in each bore. The horizontal alignments are mapped, with estimated underground grades derived from the portal heights. Use ?drive=aberdeen-south or ?drive=aberdeen-north for the respective approaches.

Start near the Moreton Terrace crossing with `?start=Moreton%20Terrace`. Run `node flyover-check.mjs --vehicle=taxi --moreton --ways=569668760` for off-axis approaches with and without crash damage. Run `node flyover-check.mjs --all-roads --vehicle=taxi --pose-only --step=2 --output=/tmp/lanes.json` to check positions along the entire surface network, including every deck. Pass `--ways=ID,ID` without `--pose-only` for a continuous sweep on selected roads. The separate tunnel tests cover both directions through the eastern extension.

Start with GPS guidance through the new tunnels using `?drive=tunnel-1112652863&to=tunnel-1120940584`. The restored tunnel survey combines `raw.json` with `tools/tunnel-links.json` and `tools/eastern-tunnel-links.json`, compact supplements from the same OSM source for approaches extending beyond the original extract. The simulator estimates bore grades and clearance geometry between mapped portals. The import is part of `tools/rebuild_roads.py`.

## Structure and crash regression suite

Run `npm run build` and `npm run test:structures` from the project root. The suite writes per-test JSON and a combined `../structure-results.json` in the parent directory. The command fails if any check fails or omits its output.

- The barrier, deck shell, terrain and tunnel audits probe generated geometry at intervals no longer than one metre, with additional checks at joins. At-grade boundaries, adjacent pavement and legitimate tunnel openings are counted separately.
- The support sweep carries road selection across every lane of each mapped way. It uses the taxi and double-decker and isolates road support from scenery. It flags differences above 18 cm and a seated chassis more than 40 cm below the lane.
- The building test checks a clearance envelope for all portals. The Cheung Tsing regression additionally loads the local buildings, approach decks and tunnel meshes, then checks every vehicle against the collision engine at 50 cm intervals near each mouth.
- Run `node barrier-check.mjs`, `node wall-slide-check.mjs` and `node contact-check.mjs` for hard impacts, reversing after crumpling or repair, late-loading barriers, grazing contacts and curb traversal.

### Flyover regression checks

Run `npm run test:flyover-audit` for the combined sweep, contacts and clearance checks.

Run `npm run test:flyovers` on the packed map after road or renderer changes. It samples both sides of each deck at intervals up to one metre. It checks for rails on open edges, rails within 1.14 m of another lane at similar height, sharp slope changes and short elevated links that lose two or more through lanes and immediately widen again. Results are written to `../flyover-current.json`. Each rail finding is compared by road, barrier, lane and side. Moving an obstruction to another road still fails the check.

Run `npm run test:flyover-contacts` for the slower taxi and double-decker mesh pass. It uses a fixed set of previous problem locations from `flyover-cases.json` and nine additional ground roads. It samples lanes at intervals up to 0.5 m and checks the pavement at each deck position. The comparison groups static contacts by road, obstacle, vehicle, type and lane. The counts are sensitive to changes in segment length and tessellation. These checks complement `npm run test:cotton`, `node lane-check.mjs` and the separate headroom audit.

To investigate new flags, run `node flyover-probe.mjs ../flyover-current.json ../new-contacts.json --lower`. Use `node fork-plan.mjs ../flyover-current.json` to propose shared grades in `../candidate-forks.js`. Inspect the branch directions, grade profiles and clearance below before adopting a control. For changes to the Argyle service roads, regenerate the surface tiles with `node lane-surfaces.mjs` before building. The optional `--argyle` mode only adds pavement to the existing core pack.

## Storefronts and skyline

Use `?review=roads` or `?review=regional` to compare the live game against reference photos. For repeatable fixed cameras use `?view=KEY` with a key from the scene definitions in `city-views.js` or `comparisons.js`.

The build selects 228 junctions from road geometry, signal locations and the surrounding concentration of mapped businesses. The resulting 8,858 frontage bays include 363 corner returns. The matcher assigns 1,709 named OpenStreetMap records to plausible street-facing units within 14 m, each record at most once. Unmatched units mix fictional businesses with unbranded lobbies. Eighteen generated shop-window images in windows.webp supply interiors outside the photographed sites. Projecting signs use smaller matching lightboxes only on selected streets. Locations, trade names, interiors, lettering and current occupancy are approximate. To update the extract, run `python tools/shops.py` with pyosmium installed and a Hong Kong OSM extract named `hk.pbf` in the working directory. Then run `npm run build`.

The three landmarks use dedicated geometry, architectural lighting and angle-dependent glass. Reflected buildings come from three depth bands sampled from nearby footprints and heights. Rain changes sky, asphalt sheen, tyre noise, braking and cornering. The effects are simulated. The game uses no live weather feed.

Run `npm run test:city` to check building dimensions, wet-road handling, shop matching, atlas capacity, packing, scenic start clearance and every junction approach. These geometry tests cannot determine whether a particular storefront resembles its real-world counterpart.

## Street trees

Use `npm run test:trees` for the placement and street scene checks.

Run `npm run test:trees` to check placement, duplicate trunks, sparse commercial streets, banyans, palms, woodland and scene starts. The main inventory is in `data.json` under `canopy` as x, z, height in metres, form, optional spread in metres and trunk diameter in millimetres. Ground trunks must be at least 1.2 m from carriageway edges. A few decoration-only trees are part of the raised Princess Margaret Road retaining bank.

The source counts in `treeCounts` distinguish individual records from inferred trees. Positions can be adjusted slightly to fit game kerbs. The inventories only cover some trees. Sizes and forms without measurements are estimates, and the trees in mapped rows, woods, parks and photo-based groups have approximate positions.

To regenerate, finish the road, tunnel and eastern land passes first. Keep `raw.json` and `hk.pbf` from extraction. Run `python tools/tree_inventory.py tools/trees` with NumPy, osmium, Shapely 2.1+ and Node available, then rebuild. The ordinary web build uses the compiled inventory directly.

## Street materials and markings

The shared street and flyover renderers use lane geometry, OSM tags in `road-marking-tags.json` and selected photo corrections. Rebuild the tag subset using `tools/road_markings.py`. Untagged portions use road class and direction rules. Resurfacing patches, wear and covers are procedural. Tunnel interiors retain their own materials. The sidewalk mesh shares corner curves with the road edge and lowers at crossing bars. Run `node road-layout-check.mjs`, `node road-markings-check.mjs`, `node footways-check.mjs`, `node deck-approach-check.mjs` and `node contact-check.mjs` after editing the geometry.

## Visual references

The [reference archive](../references/roads/README.md) covers 83 road profiles. It contains 70 licensed local photos and 13 entries with source links and camera metadata only. Run `node references/roads/check.mjs` to verify the archive. Only cleared images appear in the public previews and offline reports.

Open `/?review=roads` for side-by-side comparisons or link to a specific view such as `/?review=roads#29` for Queensway. Use **Find a road** (/) or the left and right arrows. Switch to **Slider** to wipe across the pair or **Stack** for larger images on a phone. **Drive here** opens the road in the game. All frames use the photo aspect ratio. Views marked **Reframed** use independent cameras in `road-cameras.js`. Offsets are in metres east and south of the selected lane, and camera height is relative to terrain. Other cameras use lane positions. **Drive here** always uses a driving lane. Camera positions and lenses are approximate.

Select **Report**, keep the tab active while it renders the collection, then select **Save HTML**. The downloaded file includes both images for each location, a road index, notes and source credits. It opens offline without WebGL. Run `node references/roads/review-check.mjs` after building. Pass the downloaded HTML path as the last argument to verify the exported pairs.

To review two exports together, run `node references/roads/compare-builds.mjs previous.html current.html combined.html`. The output includes both sets of captures and stores each reference once. Use the version selector in a recent browser to show the previous game, the latest game or both alongside the source photo.

For smaller exports, open `?review=roads&report=1&part=1` and repeat for parts 2–4. Select **Save HTML** after each batch. To recapture only particular views use `?review=roads&report=1&ids=3,29,56`. Combine all batches with `node references/roads/merge-reports.mjs current.html part1.html part2.html part3.html part4.html`. Later arguments replace earlier views of the same road. Then run the review check on the merged output.

Open Photo roads on the map or use `/?photos=1`. Choose Start here to see a road from a nearby lane. Use the arrows to switch roads and the photo link to compare the source. Driving switches back to your normal camera. Direct links work by road name, for example `/?road=Nathan%20Road`.

The 83 photo stops include 35 more geotagged Wikimedia Commons views. Each uses a representative view of a section or adjoining landmark. The profiles control facade treatments, signs, vegetation, roadside fixtures and selected structures. Views and buildings are approximate, and photos span different years. The complete reference list is in `dist/credits.txt`.

Run `node crossing-check.mjs` to check the level selector at central crossings and GPS routes to the Peak, `node photo-check.mjs --scene --all` for road profiles, lane placement and starting clearance. Use `node photo-check.mjs --scene --drive` for the original Cross-Harbour Tunnel approaches and the Nathan Road sidewalk crossing. Run `node tunnel-check.mjs --taxi` and `node tunnel-check.mjs --bus` for tunnel reachability, portal transitions, connected floor heights and lane clearance. Use `node fleet-check.mjs` for impact response, damage, repair, and breakaway fixtures on all five vehicles.

Original models draw on views of the SOGO crossing and frontage, the Central station entrance, Argyle Centre, Queensway and the tunnel approaches. The fifteen photographs used as textures are listed in the game credits with attribution, licences and modifications.

- [Queensway footbridge, Arup](https://www.arup.com/news/queensway-footbridge-hits-milestone-in-hong-kong/)
- [Causeway Bay crossing, SCMP](https://www.scmp.com/news/hong-kong/hong-kong-economy/article/3339837/anti-crash-bollards-hong-kong-shopping-area-necessary-could-cause-disruption)
- [Cross-Harbour Tunnel, TOA](https://www.toa.com.hk/en-hk/references/cross-harbour-tunnel)
- [Causeway Bay, Master Insight](https://www.master-insight.com/article/48006)
- [Central Exit K, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Central_Station_Exit_K_2024_06_part1.jpg)
- [Argyle Centre, Centaline](https://oir.centanet.com/property/retail/argyle-centre/detail/5e145784-4f49-405b-9548-817a41f7348e/)

### Nathan Road, Mong Kok

The [README image](images/nathan-road.webp) is an in-game capture at the 250 m station. After building and installing the capture dependencies, reproduce the frame with the commands below. The output is `../nathan-captures/d250.webp`.

```sh
printf 'd250\n' > ../nathan-ids.txt
ROUTES=references/nathan.json IDS=../nathan-ids.txt OUTPUT=../nathan-captures node capture/drive.mjs
```

Open `?nathan=0` for the south end, `?nathan=250` for Argyle Street or `?nathan=500` for the north end. Values are metres along the northbound carriageway. Street detail is available in the high and compact profiles.

Run `ROUTES=references/nathan.json OUTPUT=../nathan-captures node capture/drive.mjs` after building. The manifest retains the 21 source photo links, credits and calibrated game cameras. Frames prefixed with `p` face a photographed subject. Those prefixed with `d` show the northbound taxi camera every 25 metres. To repeat a subset, set `IDS` to a text file listing frame IDs. Photo positions and dates vary.

The local survey bundles contain 33 additional models. Six use surveyed upper floors clipped to meet the modelled lower façade. Photo-guided towers, storefront depths and pedestrian links derived from mapped pavements are estimates. Texture sources and reuse terms are in `pilot-data/nathan-credits.txt`.

### Major streets

The street renderer covers 57 stretches of 51 named roads across 17 districts. The 48.98 km total includes the five original kilometres. Each line follows a single carriageway. Start at a distance in metres from the first vertex in `corridors.json`, for example `?corridor=argyle-street&m=610`, `?corridor=sha-tsui-road&m=649` or `?corridor=java-road&m=1560`.

The build uses the final core road geometry and regional data to precompute visible frontages with enough room for recesses and signs. Custom façades and full survey models keep their walls. The runtime matches nearby mapped tenants, then infers unassigned bays, shop widths, architectural forms and finishes from district profiles in `corridor-style.js`. District profiles approximate neighbourhoods. Individual buildings can differ. Fixtures need mapped sidewalk support, including after a new pavement tile loads.

Local survey bundles stream on approach. Models with verified seams can replace upper floors independently of street-level shop geometry. Run `node survey-check.mjs` after a build to compare the baked and direct plans and test survey loading on each carriageway at intervals of at most 20 m.

- To inspect a change, run `npm run build`, then `ROUTES=corridors.json OUTPUT=../corridor-captures node capture/drive.mjs`. This saves five forward views and two angled views per stretch, at 8%, 27.5%, 38%, 50%, 72.5%, 84.5% and 92.5% of its length. Station IDs use rounded metres. Set `MOBILE=1` for compact graphics or `IDS=../stations.txt` to select space-separated camera IDs such as `central-380`.
- To refresh the local surveyed models, run `node tools/pack-survey-corridors.mjs ../survey-cache` with curl, ImageMagick and access to the Lands Department archives. The optional cache keeps downloaded ranges outside the game. Rebuild and run `node survey-check.mjs` to verify model fits, seam heights, loading and eviction on all 57 stretches.

## Data and credits

Map data © OpenStreetMap contributors, available under the Open Database License (ODbL) 1.0. The adapted database is distributed under the same licence as dist/kowloon.bin (gzip-compressed JSON). See https://www.openstreetmap.org/copyright and https://opendatacommons.org/licenses/odbl/1-0/. Data from https://download.geofabrik.de/asia/china/hong-kong.html.

To reproduce the map extraction, place a Hong Kong OSM PBF at hk.pbf. Install osmium and shapely 2.1+ in a Python environment, then run extract.py, prepare.py and enrich.py in that order. The project already includes the resulting data.json. See dist/credits.txt for dependency licences.
