import argparse
import json
import math
from pathlib import Path

from shapely import STRtree, get_parts, set_precision
from shapely.affinity import rotate
from shapely.geometry import LineString, Polygon, box
from shapely.ops import nearest_points, unary_union


def tangent(line, point):
    station = line.project(point)
    start = line.interpolate(max(0, station - 1.25))
    end = line.interpolate(min(line.length, station + 1.25))
    return math.atan2(end.y - start.y, end.x - start.x)


def road_angle(path, shape, centerlines, closed):
    center = shape.centroid if closed else path.interpolate(.5, normalized=True)
    best = math.inf
    angle = None
    for road in centerlines:
        overlap = road.intersection(shape if closed else path)
        if closed:
            contact = center
            score = road.distance(center) - min(overlap.length, 12) * .28
        else:
            if not overlap.is_empty:
                contact = nearest_points(overlap, center)[0]
                gap = 0
            else:
                contact, crossing = nearest_points(road, path)
                gap = contact.distance(crossing)
            direction = tangent(road, contact)
            along_path = abs(math.cos(direction - tangent(path, contact)))
            score = 2 * gap + 5 * along_path + .25 * contact.distance(center)
        if score < best:
            best = score
            angle = tangent(road, contact)
    return math.degrees(angle)


def remove_crossing_overprints(paint):
    """Keep the longer bars where mapped crossing paths share a landing."""
    polygons = [Polygon(points) for _, points in paint]
    index = STRtree(polygons)
    retained = set()
    for i in sorted(range(len(paint)), key=lambda j: (-polygons[j].area, j)):
        stripe = polygons[i]
        neighbors = [polygons[j] for j in index.query(stripe, predicate='intersects')
                     if j in retained]
        if neighbors and stripe.intersection(unary_union(neighbors)).area > max(.08, stripe.area * .2):
            continue
        retained.add(i)
    return [row for i, row in enumerate(paint) if i in retained]


def crossing_paint(roads, ways):
    paths, radii = [], []
    for road in roads:
        if road['tunnel'] or road.get('deck') or len(road['p']) < 2:
            continue
        path = LineString(road['p'])
        if path.length > 0:
            paths.append(path)
            radii.append(max(1, road['w'] / 2 - .26))
    index = STRtree(paths)
    paint = []
    for _, tags, points in ways:
        kind = tags.get('crossing')
        if tags.get('footway') != 'crossing' or kind not in (
            'traffic_signals', 'pedestrian_signals', 'zebra', 'controlled'
        ) or tags.get('bridge') or tags.get('tunnel') or len(points) < 2:
            continue
        x, z = points[0]
        closed = points[0] == points[-1]
        if not closed and 1480 < x < 1530 and 3290 < z < 3340:
            continue  # Use the two surveyed areas at the East Point crossing.
        path = LineString(points)
        if path.length < 2:
            continue
        if closed:
            shape = Polygon(points).buffer(0)
        else:
            width = 2 if (1200 < x < 1750 and 3100 < z < 3550 or abs(x) < 300 and z < 1900) else 1.55
            shape = path.buffer(width, cap_style=2)
        candidates = []
        pavement = []
        for i in sorted(index.query(shape.buffer(10))):
            road = paths[i]
            if road.distance(shape) > radii[i]:
                continue
            candidates.append(road)
            if not closed:
                pavement.append(road.buffer(radii[i]))
        if not candidates:
            continue
        if not closed:
            shape = shape.intersection(unary_union(pavement))
        if shape.is_empty:
            continue
        angle = road_angle(path, shape, candidates, closed)
        # Normalize the undirected axis so reversing an OSM road keeps the
        # same stripe order and placement.
        angle %= 180
        origin = shape.centroid
        flat = rotate(shape, -angle, origin=origin)
        xmin, zmin, xmax, zmax = flat.bounds
        pitch, bar_width = .84, .48
        count = max(1, round((zmax - zmin) / pitch))
        first = (zmin + zmax - (count - 1) * pitch - bar_width) / 2
        for j in range(count):
            low = first + j * pitch
            strip = box(xmin - 1, low, xmax + 1, low + bar_width)
            clipped = rotate(flat.intersection(strip), angle, origin=origin)
            for polygon in get_parts(set_precision(clipped, .01)):
                if polygon.geom_type != 'Polygon' or polygon.area < .14:
                    continue
                coords = [[round(px, 2), round(pz, 2)] for px, pz in list(polygon.exterior.coords)[:-1]]
                paint.append([int(kind == 'zebra'), coords])
    return remove_crossing_overprints(paint)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--raw', type=Path, default=Path('raw.json'))
    parser.add_argument('--paint-only', action='store_true')
    args = parser.parse_args()
    data_path = Path('data.json')
    data = json.loads(data_path.read_text())
    ways = json.loads(args.raw.read_text())
    if not args.paint_only:
        features = json.loads(Path('features.json').read_text())
        data['tramStops'] = features['tramStops']
        stations = features['stations']
        for _, tags, points in ways:
            if tags.get('railway') == 'station' and tags.get('name:en'):
                stations.append(dict(
                    x=sum(x for x, _ in points) / len(points),
                    z=sum(z for _, z in points) / len(points),
                    name=tags['name:en'],
                ))
        print([s['name'] for s in stations])
        for exit in data['exits']:
            station = min(stations, key=lambda s: math.hypot(exit['x'] - s['x'], exit['z'] - s['z']))
            if math.hypot(exit['x'] - station['x'], exit['z'] - station['z']) < 500:
                exit['name'] = station['name']
    data['paint'] = crossing_paint(data['roads'], ways)
    print(len(data['paint']), 'crossing stripes')
    data_path.write_text(json.dumps(data, separators=(',', ':'), ensure_ascii=False))


if __name__ == '__main__':
    main()
