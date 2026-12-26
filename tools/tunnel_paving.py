"""Clear at-grade scenery from restored tunnel approach lanes into a new map file."""

import argparse
import json
import math
from pathlib import Path

from shapely import LineString, Point, Polygon, STRtree, box, make_valid, unary_union
from shapely.ops import substring

from flyover_vertical import Terrain


def polygons(geometry):
    if geometry.is_empty:
        return
    if geometry.geom_type == 'Polygon':
        if geometry.area > .04:
            yield geometry
    elif hasattr(geometry, 'geoms'):
        for part in geometry.geoms:
            yield from polygons(part)


def outline(ring):
    return [[round(x, 3), round(z, 3)] for x, z in list(ring.coords)[:-1]]


def approaches(roads, *, eastern=False):
    for road in roads:
        if (not road.get('tunnelApproach') or not road.get('y')
                or bool(road.get('easternTunnelLink')) != eastern):
            continue
        for a, b, start, end in zip(road['p'], road['p'][1:], road['y'], road['y'][1:]):
            length = math.dist(a, b)
            if length <= .01:
                continue
            line = LineString([a, b])
            yield line, road['w'] / 2, start, end


def ground_cut(segments, terrain, shoulder=.34):
    # Test the entire road width so terrain bank triangles at the edges are
    # covered. Clear short runs close to the deck without removing roads below
    # higher bridges or opening the surface above a deep portal approach.
    cut = []
    for line, half, start, end in segments:
        (ax, az), (bx, bz) = line.coords
        steps = math.ceil(line.length / 3)
        nx, nz = -(bz - az) / line.length, (bx - ax) / line.length
        for j in range(steps):
            samples = []
            for fraction in (j / steps, (j + .5) / steps, (j + 1) / steps):
                x, z = ax + (bx - ax) * fraction, az + (bz - az) * fraction
                y = start + (end - start) * fraction
                samples.extend(terrain.height(x + nx * offset, z + nz * offset) - y
                               for offset in (-half, 0, half))
            if max(samples) >= -.22 and min(samples) <= 4.5:
                a = line.interpolate(j / steps, normalized=True)
                b = line.interpolate((j + 1) / steps, normalized=True)
                # Match the paved width in decks.js. A wider cut can expose
                # seawater through the terrain beside the ramp.
                cut.append(LineString([a, b]).buffer(half + shoulder, quad_segs=3))
    return unary_union(cut)


def grade_joins(roads, segments):
    # Round clearing buffers extend past the end of the slab. Keep ground
    # pavement at connected joins wherever the deck itself cannot cover it.
    ends = set()
    for road in roads:
        if not road.get('tunnelApproach') or not road.get('y'):
            continue
        ends.update(tuple(p) for p in (road['p'][0], road['p'][-1]))
    links = []
    for road in roads:
        if road.get('deck') or road.get('tunnel'):
            continue
        for a, b in zip(road['p'], road['p'][1:]):
            if tuple(a) in ends or tuple(b) in ends:
                links.append(LineString([a, b]).buffer(road['w'] / 2, quad_segs=4))
    if not links:
        return unary_union([])
    slabs = unary_union([line.buffer(half + .34, cap_style='flat')
                        for line, half, _, _ in segments])
    return unary_union(links).difference(slabs)


def clear_chunks(chunks, cut):
    changed = 0
    for chunk in chunks:
        x, z, *layers = chunk
        tile = box(x, z, x + 200, z + 200)
        if not cut.intersects(tile):
            continue
        mask = cut.intersection(tile)
        changed += 1
        for i, layer in enumerate(layers, 2):
            remaining = []
            for shell, *holes in layer:
                polygon = Polygon(shell, holes)
                if not mask.intersects(polygon):
                    remaining.append([shell, *holes])
                    continue
                for part in polygons(make_valid(polygon).difference(mask)):
                    remaining.append([outline(part.exterior), *map(outline, part.interiors)])
            chunk[i] = remaining
    return changed


def pave_cross_harbour_landings(chunks, roads):
    surface = [r for r in roads if r.get('en') == 'Cross-Harbour Tunnel' and not r['tunnel']]
    tubes = [r for r in roads if r.get('en') == 'Cross-Harbour Tunnel' and r['tunnel'] and not r.get('bore')]
    ends = {tuple(p) for r in surface for p in (r['p'][0], r['p'][-1])}
    mouths = ends.intersection(tuple(p) for r in tubes for p in (r['p'][0], r['p'][-1]))
    corridors = []
    for road in surface + tubes:
        line = LineString(road['p'])
        for p in mouths:
            if p == tuple(road['p'][0]):
                landing = substring(line, 0, 50)
            elif p == tuple(road['p'][-1]):
                landing = substring(line, max(0, line.length - 50), line.length)
            else:
                continue
            corridors.append(landing.buffer(road['w'] / 2 + .18, quad_segs=4))
    paving = unary_union(corridors)
    if paving.is_empty:
        return 0
    # Keep the full width of Hung Hing Road paved across the open crossing.
    crossings = [LineString(road['p']).intersection(paving.buffer(4)).buffer(road['w'] / 2, quad_segs=4)
                 for road in roads if road.get('en') == 'Hung Hing Road' and not road['tunnel']]
    paving = paving.union(unary_union(crossings))
    changed = 0
    for chunk in chunks:
        x, z, walk, asphalt, grass = chunk
        tile = box(x, z, x + 200, z + 200)
        if not paving.intersects(tile):
            continue
        mask = paving.intersection(tile)
        patches = []
        for i, layer in ((2, walk), (4, grass)):
            remaining = []
            for shell, *holes in layer:
                polygon = make_valid(Polygon(shell, holes))
                patch = polygon.intersection(mask)
                if patch.area <= .04:
                    remaining.append([shell, *holes])
                    continue
                patches.append(patch)
                remaining.extend([outline(part.exterior), *map(outline, part.interiors)]
                                 for part in polygons(polygon.difference(mask)))
            chunk[i] = remaining
        if patches:
            road = unary_union([make_valid(Polygon(shell, holes)) for shell, *holes in asphalt])
            chunk[3] = [[outline(p.exterior), *map(outline, p.interiors)]
                        for p in polygons(road.union(unary_union(patches)))]
            changed += 1
    return changed


def clear_trees(trees, segments, index, terrain):
    remaining = []
    for tree in trees:
        point = Point(tree[:2])
        ground = terrain.height(*tree[:2])
        trunk = (tree[2] if len(tree) > 2 and tree[2] else 12) * .36
        for i in index.query(point):
            line, half, start, end = segments[i]
            if line.distance(point) >= half + .40:
                continue
            ratio = line.project(point, normalized=True)
            rise = start + (end - start) * ratio - ground
            if -1.4 <= rise < trunk:
                break
        else:
            remaining.append(tree)
    return remaining


def clear_buildings(buildings, segments, index, terrain):
    remaining = []
    changed = 0
    for building in buildings:
        footprint = Polygon(building['p'])
        candidates = index.query(footprint)
        if not len(candidates):
            remaining.append(building)
            continue
        ground = max(terrain.height(*p) for p in building['p'])
        top = ground + (building.get('h') or 12)
        masks = []
        for i in candidates:
            line, half, start, end = segments[i]
            if min(start, end) > top + .1 or max(start, end) + 3.6 < ground:
                continue
            mask = line.buffer(half + .40, quad_segs=3)
            if mask.intersects(footprint):
                masks.append(mask)
        if not masks:
            remaining.append(building)
            continue
        changed += 1
        for piece in polygons(make_valid(footprint).difference(unary_union(masks))):
            if piece.area > 12:
                remaining.append({**building, 'p': outline(piece.exterior)})
    return remaining, changed


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('terrain', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--eastern', action='store_true')
    args = parser.parse_args()
    if args.output.resolve() == args.source.resolve():
        parser.error('write to a different file to preserve the original geometry')

    data = json.loads(args.source.read_text())
    terrain = Terrain(args.terrain.read_bytes())
    segments = list(approaches(data['roads'], eastern=args.eastern))
    index = STRtree([line.buffer(half + .65).envelope for line, half, _, _ in segments])
    cut = ground_cut(segments, terrain).difference(grade_joins(data['roads'], segments))
    chunks = clear_chunks(data['chunks'], cut)
    landings = pave_cross_harbour_landings(data['chunks'], data['roads'])
    trees = clear_trees(data['trees'], segments, index, terrain)
    removed = len(data['trees']) - len(trees)
    data['trees'] = trees
    data['buildings'], buildings = clear_buildings(data['buildings'], segments, index, terrain)
    args.output.write_text(json.dumps(data, separators=(',', ':'), ensure_ascii=False))
    print(f'{len(segments)} approach segments, {chunks} ground tiles, {removed} trees removed, '
          f'{buildings} building footprints clipped, {landings} Cross-Harbour Tunnel landing tiles paved')


if __name__ == '__main__':
    main()
