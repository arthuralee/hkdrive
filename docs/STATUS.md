# Current work

[Design decisions](DECISIONS.md) · [Contributor workflow](../AGENTS.md) · [README](../README.md)

**Checkpoint · 2027-01-01** — [HKDrive v58](https://hkdrive.arthurlee.me/) deployed successfully. [GitHub game revision 8edbd0a](https://github.com/arthuralee/hkdrive/commit/8edbd0a47424444299fcb761aadb4eeb9fd81752) and Sites source `c76981f04de1d41cb12c9a8da743bfd55d7f9762` matched on all 19 files changed in that release. The histories are separate. When resuming, check for newer code and deployments before relying on these numbers.

## Next task · inspect road profiles, rails and clearance

Start with [Robinson Road from one side](https://hkdrive.arthurlee.me/?inspect=42258213,-1540.53,3692.70,2.9811) and [the reverse approach](https://hkdrive.arthurlee.me/?inspect=699907679,-1539.81,3732.20,0.1237). On the first approach the three heights are 98.13, 95.18 and 98.34 m at 20 m intervals. Check which road the vehicle follows, what supports its wheels and how the deck meets the terrain.

1. **Reproduce v58.** Follow the [setup instructions](../README.md#running-the-game). Run the commands below from the repository root. Preserve the original reports before rerunning, since the scripts reuse filenames.
2. **Review the [46 sample points](elevation-v58.md)** covering all 66 observations. Inspect approaches in game and use side views at joins. Group adjacent points with a shared cause. Record each outcome as confirmed defect, intentional geometry or unresolved, with the evidence. A replay URL can serve multiple samples.
3. **Check rails and clearance separately.** Inspect lane intrusions, wheel support, open edges and headroom above lower roads. Prioritize vehicle-confirmed contacts. Test the taxi and double-decker and distinguish a valid shared merge from a crossing on another level.
4. **Repair confirmed causes and verify.** Compare the same views and road IDs after rebuilding. Run affected suites again and check nearby lanes and other instances of the defect. Review unresolved cases before changing any baselines. Record remaining risks and update this checkpoint.

```sh
npm run test:elevation
npm run test:flyover-audit
npm run test:routes
```

If a suite stops early, run its remaining checks separately. See [package scripts](../package.json), the [terrain and deck fitting sequence](../README.md#elevation-checks) and [flyover checks](../README.md#flyover-regression-checks).

## Evidence and limits

- The v58 release addressed Kwun Tong Road. Its audit reported 4,029 → 0 full-width violations and 2,683 → 66 rapid reversals. The [profile baseline](../profile-baseline.json) was cross-checked against those 66 measurements. The visual review and fixes above remain open.
- The [rail and grade baseline](../flyover-baseline.json), [vehicle contact baseline](../flyover-contacts.json) and [clearance baseline](../flyover-clearance.json) record different tests. A pass can include known warnings. The [clearance comparison](../flyover-clearance.mjs) checks new road pairs on a selected set of ways. For a wider audit use the [headroom checker](../flyover-headroom-check.mjs) without a way filter and inspect unchecked spans.
- No new game tests or deployment were performed during documentation recovery. Use fresh reports for current warning counts.

## Later work

Evaluate how well the roughly 49 km of enhanced streets across 17 districts match the Nathan Road pilot. Focus on repeated shops, building geometry above street level and pedestrian activity. Use [seeded routes](../README.md#random-route-audit) and matched photo comparisons before expanding coverage. Physical iPhone performance still needs measurement.
