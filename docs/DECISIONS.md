# Hong Kong Drive design decisions

[Current work](STATUS.md) · [Developer guide](DEVELOPMENT.md) · [Project overview](../README.md)

Keep this page focused on choices that affect future changes. When a choice changes, explain what new evidence changed it and how to test the replacement.

## Launch links and investigation tools

Keep URL parsing in [launch-options.js](../launch-options.js) and road selection in [launch-drive.js](../launch-drive.js). Reuse existing cameras and report links for reproducible tests. Keep one-off investigation points in the relevant check or capture manifest. Add a public parameter only for a continuing workflow and document it in [Launch links](DEVELOPMENT.md#launch-links).

A graphics restart stores the directed road link, pose and current destination in a single-use browser history entry. Reusing an underpass link moved the car up to 24 metres because the replay deliberately backs up for a clear approach. Run `npm run test:launch` after a build to check both behaviors.

## Road accuracy and elevation

Preserve real connections, one-way directions and stacked levels, including difficult ramps. Use survey data when available. A terrain sample can represent the hillside below a bridge. Fit the deck and its landings separately, then inspect the street underneath. At Moreton Terrace, choosing the wrong level once made a taxi hit a rail roughly 6.8 m above it.

Check the entire carriageway for grade and crossfall, then follow the driven path for rapid reversals. Two individually reasonable slopes can still create a sudden launch. Inspect each suspect crest or dip in context because real Hong Kong streets can be steep. Keep exposed edges protected, merge openings clear, slabs solid from below and tunnel interiors enclosed. Inspect at road level and from the side.

**Check** · [Elevation workflow](DEVELOPMENT.md#elevation-checks), [flyover tests](DEVELOPMENT.md#flyover-regression-checks), `npm run test:routes` and taxi plus double-decker passes at affected crossings. Recheck Cotton Tree Drive and Queensway for ramp regressions.

## Vehicle handling and collisions

Preserve realistic parking geometry. Reducing the turning radius at every speed made parking turns implausibly tight while fast turns were still difficult. Keep the taxi’s 5.1 m low-speed outside front tyre radius. Apply assistance progressively at speed, with fine control near joystick centre and throttle easing near full lock. See the [steering change](https://github.com/arthuralee/hkdrive/commit/62b0db1e5f23f8a3b5d590c2d0ac5576b7296bcd).

Use physical contact to decide what the vehicle can traverse. Low curbs and medians can be crossed. Lightweight fixtures yield. Glancing impacts should slide along walls, and drivers need room to reverse after a crash. A crest can launch the car. Gravity must continue until the wheels meet the correct surface, even at zero horizontal speed.

**Check** · [Driving physics](DEVELOPMENT.md#driving-physics), `node steering-check.mjs`, `node touch-drive-check.mjs`, `node landing-check.mjs` and `npm run test:structures`.

## Traffic and free drive

Keep the red Crown taxi as the default. Rotate normal starts through major tourist junctions. Explicit start links, GPS routes and inspection cameras must remain reproducible. Electric GT Autopilot follows the active route and gives control back on steering or pedal input.

At lane drops, maintain the alignment of continuing lanes. Choose the side that ends, taper that lane, align its markings and let traffic create a gap. Centring a narrower road can force two queues into the same lane. Distinguish forks and dedicated exits from merges. Apply [local speed data](https://github.com/arthuralee/hkdrive/commit/ec3bfbe6811bfe3594865bfa5660a928a6f1c014) to traffic and Autopilot while keeping manual driving unrestricted.

**Check** · [Lane transition history](https://github.com/arthuralee/hkdrive/commit/9dc6392ca9e11e9ddd657be575f49a2ca5e9a846), `npm run test:roads`, `npm run test:starts`, `node traffic-motion-check.mjs` and `node autopilot-check.mjs`.

## Smooth driving during loading

Preserve physics, collision support and responsive inputs while scenery catches up. Reuse GPS routes while the vehicle stays on course. Frequent full-route calculations caused visible stalls on long trips. Budget scene work, preload tunnel approaches, move expensive decoding off the driving path and cache versioned regional assets. See the [frame budget](https://github.com/arthuralee/hkdrive/commit/8a5a39701685ceebe96b862f3ecd2baf87e39c95) and [streaming change](https://github.com/arthuralee/hkdrive/commit/dfd06013a50a1267e7927d1e902aa6a527102e93).

**Check** · [Driving and streaming](DEVELOPMENT.md#driving-and-streaming). Use `?perf=1` during actual drives through portals and across region boundaries. Compare cold and warm caches. Record long frame intervals as well as averages. Compact graphics captures cannot establish iPhone frame rates.

## Recognizable streets

Use the [Nathan Road pilot](https://github.com/arthuralee/hkdrive/commit/074c79fdb88352b3b28342ad0d155524414b4609) as the visual benchmark for the [larger street rollout](https://github.com/arthuralee/hkdrive/commit/8f70e19d60c03e63a93fd8631886d47fc2b1fbc4). Prioritize recognizable building massing, podiums, recessed shopfronts, real tenants, curb geometry and local road markings. Use district variation for gaps in survey coverage. Match tree and pedestrian placement to actual streets and paths. Keep street signs parallel to the road.

Photographic textures can already contain reflections. [Subdue dry reflections](https://github.com/arthuralee/hkdrive/commit/dc6ae725bd380e558c2c925804f56af04f311a3d) and preserve wet-road effects. [Separate trim from branding](https://github.com/arthuralee/hkdrive/commit/c149b436b823c938fb95abd717a3a8984d3a709a) to avoid repeating one storefront accent across entire buildings.

**Check** · [Visual references](DEVELOPMENT.md#visual-references), [Nathan Road cameras](DEVELOPMENT.md#nathan-road-mong-kok) and [major street captures](DEVELOPMENT.md#major-streets). Pair before and after renders from the same pose. Identify differences in photo date or angle. Check the actual drive for movement, occlusion and streaming defects. Preserve attribution and use only [cleared images](../references/roads/README.md) for redistribution.
