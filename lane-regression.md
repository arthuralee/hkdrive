# Lane change geometry

Run the following from the repository root with Node 24. The build uses the checked-in paving archive. To rebake it after changing map data or the taper shape, use Python 3.11+ with Shapely 2 installed. The bake reads the road graph of the current build and always cuts the original surface tiles.

```sh
node build.mjs
node lane-surfaces.mjs
node build.mjs
node lane-check.mjs
node rail-check.mjs ../rails28.json
node regional-route-check.mjs ../routes28.json
node lane-route-report.mjs ../routes28.json
node road-markings-check.mjs
node traffic-motion-check.mjs
npm ci --prefix capture
node capture/lanes.mjs $(ls lane-views | sed 's/.webp$//')
node build.mjs
node lane-report-check.mjs
```

Open lane-audit.html on the site to browse the measurements or launch a drive. The report checks changes of one lane between mutual continuations with an outward tangent dot product of −0.7 or less. It uses the road renderer’s lane count, including mapped restrictions. The reported side uses native way direction. Turn allocations, branch tangents, direction and bend are clues, and left is the fallback for an untagged one-way street. The sample cameras look toward the wide section.

The half-metre tests check the lateral envelope of the through lanes and compare matched centres at the seam. For pairs of flyover arms the additional opening check samples both facing edges, at most one third of a metre apart, within 18 metres of their common node. Standard two-arm structures retain their outer rail. The rail test checks the actual emitted triangles on every exposed edge. The route regression checks selected routes with two vehicle envelopes. These tests do not constitute a visual inspection of every intersection.

## Directed lane reductions

Run `node --max-old-space-size=5000 lane-drop-check.mjs` for the full graph or add `--quick` for generated queues, a slip-road split and a fragmented approach. The full check verifies a distinct continuing path into each receiving lane and drives parallel cars through a subset of long, relatively straight unsignalled approaches. It also checks the bounds of the generated arrow and guide strips before the road meshes clip them.

The traffic planner uses lane counts in the direction of travel, legal outgoing arms, turn tags and the existing fitted side. Untagged multi-lane reductions distribute surplus lanes across the two shoulders. A lane serving an exit is routed there. Cars in a closing lane match the adjacent queue by distance to the join before moving across. The 3D street, elevated and tunnel paint use the same closing-lane choices. Short approaches and junction markings constrain how much warning fits. This is inferred lane allocation, not a survey of every sign.
