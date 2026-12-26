"""Clear at-grade scenery from restored tunnel approach lanes into a new map file."""

import argparse
import json
import math
from pathlib import Path

from shapely import LineString, Point, Polygon, STRtree, box, make_valid, unary_union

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


def ground_cut(segments, terrain):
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
                cut.append(LineString([a, b]).buffer(half + .65, quad_segs=3))
    return unary_union(cut)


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
    cut = ground_cut(segments, terrain)
    chunks = clear_chunks(data['chunks'], cut)
    trees = clear_trees(data['trees'], segments, index, terrain)
    removed = len(data['trees']) - len(trees)
    data['trees'] = trees
    data['buildings'], buildings = clear_buildings(data['buildings'], segments, index, terrain)
    args.output.write_text(json.dumps(data, separators=(',', ':'), ensure_ascii=False))
    print(f'{len(segments)} approach segments, {chunks} ground tiles, {removed} trees removed, '
          f'{buildings} building footprints clipped')


if __name__ == '__main__':
    main()
