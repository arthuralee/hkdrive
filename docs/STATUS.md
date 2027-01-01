# Current work

[Design decisions](DECISIONS.md) · [Developer guide](DEVELOPMENT.md) · [README](../README.md)

**Checkpoint · 2027-01-01** — [HKDrive v59](https://hkdrive.arthurlee.me/) is the last verified deployment. [GitHub game revision f93acaf](https://github.com/arthuralee/hkdrive/commit/f93acaf6d4cf13e7f59c9c8ed458cd5fbab343bd) matches the game files in Sites source `5117acc151f5ee602994caf21806d096e7d466d7`. The documentation update after v59 leaves the game and deployment unchanged.

The [player README](../README.md) links directly to three drives. The game router returned 12.6 km, 3.7 km and 33.3 km for the featured routes. Those distances come from planned paths. The drives have not been completed end to end for this check. Setup, test commands and capture instructions are in the [developer guide](DEVELOPMENT.md).

[Launch links](DEVELOPMENT.md#launch-links) now share one parser. The game ignores the retired `street`, `sheet` and `shops` flags. The original Nathan Road camera stations and the documented `stream=0` network opt-out remain supported. Invalid gallery selections stop before report generation. Switching detail resumes a stationary vehicle with its heading and GPS destination. No road geometry or warning baselines changed.

## Next task · inspect road profiles, rails and clearance

Start with [Robinson Road from one side](https://hkdrive.arthurlee.me/?inspect=42258213,-1540.53,3692.70,2.9811) and [the reverse approach](https://hkdrive.arthurlee.me/?inspect=699907679,-1539.81,3732.20,0.1237). On the first approach the three heights are 98.13, 95.18 and 98.34 m at 20 m intervals. Check which road the vehicle follows, what supports its wheels and how the deck meets the terrain.

1. **Reproduce v58.** Follow the [setup instructions](DEVELOPMENT.md#running-the-game). Run the commands below from the repository root. Preserve the original reports before rerunning, since the scripts reuse filenames.
2. **Review the [46 sample points](elevation-v58.md)** covering all 66 observations. Inspect approaches in game and use side views at joins. Group adjacent points with a shared cause. Record each outcome as confirmed defect, intentional geometry or unresolved, with the evidence. A replay URL can serve multiple samples.
3. **Check rails and clearance separately.** Inspect lane intrusions, wheel support, open edges and headroom above lower roads. Prioritize vehicle-confirmed contacts. Test the taxi and double-decker and distinguish a valid shared merge from a crossing on another level.
4. **Repair confirmed causes and verify.** Compare the same views and road IDs after rebuilding. Run affected suites again and check nearby lanes and other instances of the defect. Review unresolved cases before changing any baselines. Record remaining risks and update this checkpoint.

```sh
npm run test:elevation
npm run test:flyover-audit
npm run test:routes
```

If a suite stops early, run its remaining checks separately. See [package scripts](../package.json), the [terrain and deck fitting sequence](DEVELOPMENT.md#elevation-checks) and [flyover checks](DEVELOPMENT.md#flyover-regression-checks).

## Evidence and limits

- The v58 release addressed Kwun Tong Road. Its audit reported 4,029 → 0 full-width violations and 2,683 → 66 rapid reversals. The [profile baseline](../profile-baseline.json) was cross-checked against those 66 measurements. The visual review and fixes above remain open.
- The [rail and grade baseline](../flyover-baseline.json), [vehicle contact baseline](../flyover-contacts.json) and [clearance baseline](../flyover-clearance.json) record different tests. A pass can include known warnings. The [clearance comparison](../flyover-clearance.mjs) checks new road pairs on a selected set of ways. For a wider audit use the [headroom checker](../flyover-headroom-check.mjs) without a way filter and inspect unchecked spans.
- The launch cleanup passed the build, `node check.mjs`, `node tree-check.mjs`, `node references/roads/review-check.mjs` and `npm run test:launch`. The `npm run test:starts` check cleared five vehicles at all 12 rotating starts. The launch suite checked 37 fixed cameras, a generated junction, 95 distinct district names, 114 photo starts, 57 journey starts and destinations, and all 66 elevation replay links. This verifies selection, not completion of the drives.
- Mesa software rendering verified `jordan`, `java-shops`, `justice-in`, `justice-out` and the 250 m Nathan Road station. The simulated mobile drive check (`node --expose-gc capture/memory.mjs after --drive`) exercised throttle, graphics context handlers and 11 relocations. The render harness warned about multiple Three.js instances. Restart tests used serialized state and simulated browser history. Physical-device testing and a full browser reload remain unverified.

## Later work

Evaluate how well the roughly 49 km of enhanced streets across 17 districts match the Nathan Road pilot. Focus on repeated shops, building geometry above street level and pedestrian activity. Use [seeded routes](DEVELOPMENT.md#random-route-audit) and matched photo comparisons before expanding coverage. Physical iPhone performance still needs measurement.
