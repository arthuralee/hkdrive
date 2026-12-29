# Three-district pilot

Open /pilot.html to compare. The base game loads no survey packs. Use ?pilot=1 for the hybrid and ?pilot=survey to see the survey versions of United Centre and T.O.P as well, without the hand-fitted Pedder crossing.

## Rebuild from the repository root

- Use Node 24. Install dependencies in the repository root and in capture. Source packs and captures are checked in. Run `node build.mjs` for ordinary builds.
- The 3D Visualisation Map (Individualised Models) from the Lands Department is distributed in GLTF sheets. Download 11-SW-8D, 11-SW-14A and 11-NW-19B as unmodified ZIP archives into a scratch directory. The importer documents the download URL. Run `python tools/import-pilot.py /path/to/archives` with pyproj, numpy and ImageMagick installed.
- Each model ID in pilot-data/selection.json represents a building or a part such as a podium. The replacement lists index the original data.json buildings. Recheck all indices if map extraction or ordering changes. Check any new footprints against ground roads and disable coincident hand-built façades.
- To regenerate Transport Department markings use `python tools/import-traffic-pilot.py . --cache /path/to/gml-cache` with pyproj. The script downloads missing GML layers. Most arrows use surveyed position and bearing with reusable outlines. The straight arrow shape is approximate. Yellow box paths are clipped around non-road surfaces and crossing markings. These are paint meshes only.
- For captures build first, then run `node capture/pilot.mjs before`, `node capture/pilot.mjs survey`, `node capture/pilot.mjs after` with Mesa EGL and Noto CJK. Run a final build to validate camera consistency and publish the updated report. Compare the game captures against both the photos and the original render. Review logs for shader errors and fallback messages. Keep captures on one machine for comparable workload metrics.
- Model packs are downloaded and decoded at startup in both pilot modes. Do not extend this preload to city scale. Stream packs by proximity and evict distant textures first.
