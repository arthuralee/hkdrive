# Kowloon Drive 九龍

A browser-based free drive on an OpenStreetMap surface-road network in urban Kowloon. The local origin is 114.17° E, 22.31° N. X increases eastward, Z southward, one world unit per metre. The mapped driving bounds are X −1150 to +1450 and Z −2380 to +2000.

## Running the game

Use Node 22 or newer. Run `npm install`, `npm run build`, `node check.mjs`, and serve `dist/` with an HTTP server. No runtime API, credentials, or third-party requests are required. WebGL 2 is required.

WASD or the arrow keys drive. Hold S to brake and enter reverse. Space applies the handbrake. C changes view. Drag to look around. F enables engine audio. H sounds the horn. M opens the street map. R returns the car to a nearby lane. Escape pauses the drive. On touch screens, hold the pedals and steering controls together.

## What is mapped

Centerlines, carriageway directions, intersections, many lane counts, road names, building outlines, many floor counts, parks, shoreline, and traffic signal nodes are derived from the Geofabrik Hong Kong OSM extract dated 2026-12-24. Map lengths count the two directions of divided roads separately. The map uses a local metric projection. Clipping to a connected component excludes some roads. Private roads, most service roads, tunnels and elevated ways are filtered out. Roadways are flat. Buildings are clipped where necessary to keep road surfaces clear.

The route planner uses a directed graph and simple way-to-way turn restrictions. It omits conditional rules, vehicle-specific rules, restrictions via multiple ways and legal driving checks. It is a game, unsuitable for real navigation. Signal timing, lane paint, widths where absent, junction furniture, traffic behavior, trees, architecture and distant vistas are approximate.

## Data and credits

Map data © OpenStreetMap contributors, available under the Open Database License (ODbL) 1.0. The adapted database is distributed under the same licence as dist/kowloon.bin (gzip-compressed JSON). See https://www.openstreetmap.org/copyright and https://opendatacommons.org/licenses/odbl/1-0/. Data from https://download.geofabrik.de/asia/china/hong-kong.html.

To reproduce the map extraction, place a Hong Kong OSM PBF at hk.pbf. Install osmium and shapely 2.1+ in a Python environment, then run extract.py, prepare.py and signal.py hk.pbf in that order. The project already includes the resulting data.json. See dist/credits.txt for dependency licences.
