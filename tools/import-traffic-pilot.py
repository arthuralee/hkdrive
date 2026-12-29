"""Pack Hong Kong Transport Department lane arrows and yellow boxes into map tiles."""

import argparse
import gzip
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import pairwise
import json
from math import atan2, cos, floor, hypot, radians, sin
from pathlib import Path
from struct import pack
import subprocess
from xml.etree.ElementTree import iterparse

from pyproj import Transformer


CATALOG = 'https://data.gov.hk/en-data/dataset/hk-td-tis_16-traffic-aids-drawings-v2'
SOURCE = 'https://static.data.gov.hk/td/traffic-aids-drawings-v2'
DISTRICTS = (
    ('Central', -1650, 2950, -925, 3650),
    ('Admiralty', -925, 2950, -380, 3650),
    ('Mong Kok', -430, -1330, 290, -580),
)
# For each reusable TD outline, record the surveyed line feature and the
# shaft segment whose endpoints identify the symbol's local forward axis.
TURN_TEMPLATES = {'1019': ('1366200', 2, 1), '1021': ('1366318', 2, 1),
                  '1025': ('1366243', 2, -1)}
PROJECT = Transformer.from_crs(2326, 4326, always_xy=True)
TILE = 200
TURN_OUTLINES = {'1019', '1021', '1023', '1025', '1027'}


def world(easting, northing):
    lon, lat = PROJECT.transform(easting, northing)
    return (lon - 114.17) * 103034, (22.31 - lat) * 110740


def district(x, z):
    return next((name for name, l, t, r, b in DISTRICTS if l <= x < r and t <= z < b), None)


def read_layer(cache, layer, *, regional=False, refs=None):
    path = cache / f'{layer}.gml'
    if not path.exists():
        cache.mkdir(parents=True, exist_ok=True)
        temp = path.with_suffix('.tmp')
        subprocess.run(['curl', '-fLsS', f'{SOURCE}/DTAD_{layer}.gml', '-o', str(temp)], check=True)
        temp.replace(path)
    for event, node in iterparse(path, events=('start', 'end')):
        if event == 'start' and node.tag.endswith('}CityModel'):
            root = node
        if event != 'end' or not node.tag.endswith('}cityObjectMember'):
            continue
        attrs = {e.attrib['name']: e[0].text for e in node[0] if 'name' in e.attrib}
        if refs is not None and attrs.get('REFNAME') not in refs:
            root.remove(node)
            continue
        lines = []
        for value in node.iter():
            if value.tag.endswith(('}posList', '}pos')) and value.text:
                values = list(map(float, value.text.split()))
                lines.append(list(zip(values[::2], values[1::2])))
        if lines:
            e, n = lines[0][0]
            if regional or 832400 < e < 839200 and 815500 < n < 822400:
                x, z = world(e, n)
                region = district(x, z)
                if regional or region:
                    yield attrs, [[world(*p) for p in line] for line in lines], region
        root.remove(node)


def bounds(points):
    xs, zs = zip(*points)
    return min(xs), min(zs), max(xs), max(zs)


def inside(point, ring):
    x, z = point
    hit = False
    p = ring[-1]
    for q in ring:
        if (p[1] > z) != (q[1] > z) and x < (q[0] - p[0]) * (z - p[1]) / (q[1] - p[1]) + p[0]:
            hit = not hit
        p = q
    return hit


class Grid:
    def __init__(self, size):
        self.size = size
        self.cells = defaultdict(list)

    def add(self, box, value):
        l, t, r, b = (floor(n / self.size) for n in box)
        for x in range(l, r + 1):
            for z in range(t, b + 1):
                self.cells[x, z].append(value)

    def at(self, point):
        x, z = (floor(n / self.size) for n in point)
        return self.cells.get((x, z), ())


def directory(game):
    return (l for l in game['chunks'] if district(l[0] + 100, l[1] + 100)
            or any(t < l[1] + 200 and b > l[1] and x < l[0] + 200 and r > l[0]
                   for _, x, t, r, b in DISTRICTS))


def survey_index(game, tags):
    asphalt, crossings, synthetic_arrows, roads = Grid(25), Grid(15), Grid(20), Grid(20)
    for _, _, _sidewalks, polygons, _grass in directory(game):
        for rings in polygons:
            asphalt.add(bounds(rings[0]), rings)
    for color, feature in game['paint']:
        if any(district(*p) for p in feature):
            crossings.add(bounds(feature), feature)
    for road in game['roads']:
        if road.get('deck') or road.get('tunnel'):
            continue
        marking = tags.get(str(road['id']), {})
        has_turns = any(marking.get(tag) for tag in ('turn:lanes', 'turn:lanes:forward', 'turn:lanes:backward'))
        for a, b in pairwise(road['p']):
            if not (district(*a) or district(*b)):
                continue
            l, t, r, d = bounds([a, b])
            half = road['w'] / 2 + .5
            box = (l - half, t - half, r + half, d + half)
            roads.add(box, (a, b, half, road['one']))
            if has_turns:
                synthetic_arrows.add(box, (a, b, half))
    return asphalt, crossings, synthetic_arrows, roads


def project_to_segment(p, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    u = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz or 1)
    u = max(0, min(1, u))
    return a[0] + dx * u, a[1] + dz * u


def usable(p, asphalt, crossings):
    return (
        any(inside(p, exterior) and not any(inside(p, hole) for hole in holes)
            for exterior, *holes in asphalt.at(p))
        and not any(inside(p, ring) for ring in crossings.at(p))
    )


def stitch(lines, tolerance=.08):
    pending = [list(line) for line in lines if len(line) > 1]
    output = []
    while pending:
        path = pending.pop()
        while hypot(path[-1][0] - path[0][0], path[-1][1] - path[0][1]) > tolerance:
            end = path[-1]
            choices = [(hypot(end[0] - p[0], end[1] - p[1]), i, j)
                       for i, ln in enumerate(pending) for j, p in enumerate((ln[0], ln[-1]))]
            if not choices:
                return []
            error, i, reverse = min(choices)
            if error > tolerance:
                return []
            line = pending.pop(i)
            if reverse:
                line.reverse()
            path.extend(line[1:] if error < .02 else line)
        if len(path) >= 4:
            output.append(path[:-1])
    return output


def simplify(points, tolerance=.045):
    if len(points) <= 2:
        return points
    errors = [hypot(p[0]-q[0], p[1]-q[1])
              for p in points[1:-1] for q in [project_to_segment(p, points[0], points[-1])]]
    largest = max(errors)
    if largest <= tolerance:
        return [points[0], points[-1]]
    i = errors.index(largest) + 1
    return simplify(points[:i + 1], tolerance)[:-1] + simplify(points[i:], tolerance)


def encode(points):
    return [round(v * 100) for p in points for v in p]


def sample(line, step=1):
    for a, b in pairwise(line):
        count = max(1, int(hypot(a[0]-b[0], a[1]-b[1]) / step) + 1)
        for k in range(count):
            f = k / count
            yield a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])
    yield line[-1]


def center(points):
    l, t, r, b = bounds(points)
    return (l + r) / 2, (t + b) / 2


def from_template(lines, segment_index, direction, outline):
    a, b = lines[segment_index]
    axis = atan2((b[1] - a[1]) * direction, (b[0] - a[0]) * direction)
    def local(p):
        return p[0] * cos(axis) + p[1] * sin(axis), -p[0] * sin(axis) + p[1] * cos(axis)
    points = [local(p) for p in outline]
    x, y = center(points)
    return [(a - x, b - y) for a, b in points]


def matches_road(point, angle, roads):
    for a, b, half, one in roads.at(point):
        x, z = project_to_segment(point, a, b)
        if hypot(point[0] - x, point[1] - z) > half:
            continue
        axis = atan2(b[1] - a[1], b[0] - a[0])
        alignment = cos(angle - axis)
        # The symbol shaft must agree with a mapped ground-level lane.
        if alignment > .92 or not one and alignment < -.92:
            return True
    return False


def duplicates_turn(point, synthetic):
    return any(hypot(point[0] - q[0], point[1] - q[1]) < half
               for a, b, half in synthetic.at(point) for q in [project_to_segment(point, a, b)])


def world_tiles(box):
    left, top, right, bottom = [floor(v / TILE) for v in box]
    for i in range(left, right + 1):
        for j in range(top, bottom + 1):
            yield i * TILE, j * TILE


def tile_for(point):
    x, z = point
    return floor(x / TILE) * TILE, floor(z / TILE) * TILE


def ground_roads(roads, tags):
    ground, synthetic = Grid(40), Grid(25)
    for road in roads:
        if road.get('deck') or road.get('tunnel'):
            continue
        marking = tags.get(str(road['id']), {})
        turns = any(marking.get(tag) for tag in ('turn:lanes', 'turn:lanes:forward', 'turn:lanes:backward'))
        half = road['w'] / 2 + .5
        for a, b in pairwise(road['p']):
            l, t, r, d = bounds([a, b])
            space = half + 5
            ground.add((l - space, t - space, r + space, d + space), (a, b, half, road['one']))
            if turns:
                synthetic.add((l - half, t - half, r + half, d + half), (a, b, half))
    return ground, synthetic


def has_ground(point, roads):
    for a, b, half, _ in roads.at(point):
        x, z = project_to_segment(point, a, b)
        if hypot(point[0] - x, point[1] - z) <= half + 4.5:
            return True
    return False


def polygons(geometry):
    if geometry.geom_type == 'Polygon' and not geometry.is_empty:
        yield geometry
    elif hasattr(geometry, 'geoms'):
        for part in geometry.geoms:
            yield from polygons(part)


def build_archive(game, checkout, cache, baseline, tags, out):
    from shapely import make_valid, prepare, union_all
    from shapely.geometry import LineString, Polygon, box

    def read(name):
        return json.loads(gzip.decompress((checkout / name).read_bytes()))

    regional_dir = checkout / 'lane-paving' if (checkout / 'lane-paving/regional-tiles.bin').is_file() else checkout / 'regional'
    index = json.loads(gzip.decompress((regional_dir / 'regional-tiles.bin').read_bytes()))
    pages = [(regional_dir / f'surface-{i}.bin').read_bytes() for i in range(index['count'])]
    entries = {(x, z): (page, offset, length) for x, z, page, offset, length in index['entries']}
    core = {(x, z): asphalt for x, z, _, asphalt, _ in game['chunks']}
    roads, synthetic = ground_roads(game['roads'] + read('regional/regional-roads.bin')['roads'], tags)
    crossings = Grid(TILE)
    for _, points in game['paint']:
        crossings.add(bounds(points), Polygon(points))
    pilot_extent = union_all([box(l, t, r, b) for _, l, t, r, b in DISTRICTS])
    # The street renderer already has a photo-fitted box at this curve.
    hand_fitted_box = box(-1240, 4044, -1196, 4087)

    @lru_cache(maxsize=256)
    def paving(tile):
        if tile in entries:
            page, offset, length = entries[tile]
            _, _, _, asphalt, _ = json.loads(gzip.decompress(pages[page][offset:offset + length]))
        else:
            asphalt = core.get(tile, ())
        return tuple(make_valid(Polygon(rings[0], rings[1:])) for rings in asphalt if len(rings[0]) >= 3)

    @lru_cache(maxsize=256)
    def surface(tile):
        x, z = tile
        # Include adjacent tiles so the kerb margin does not cut paint at seams.
        nearby = world_tiles((x - 2, z - 2, x + TILE + 2, z + TILE + 2))
        asphalt = union_all([p for neighbor in nearby for p in paving(neighbor)])
        if asphalt.is_empty:
            return asphalt
        area = asphalt.buffer(-.26).intersection(box(x - 8, z - 8, x + TILE + 8, z + TILE + 8))
        if area.is_empty:
            return area
        crossing_mask = union_all([p for tx, tz in world_tiles(area.bounds)
                                   for p in crossings.at((tx, tz))])
        area = area.difference(crossing_mask.buffer(.08)).difference(pilot_extent)
        prepare(area)
        return area

    tiles = defaultdict(lambda: [[], [], [], []])
    templates = {int(ref): list(zip(row[::2], row[1::2])) for ref, row in baseline['templates'].items()}
    arrow_locations = Grid(5)

    def put_arrow(point):
        x, z = point
        arrow_locations.add((x - 2, z - 2, x + 2, z + 2), point)

    def arrow_present(point):
        return any(hypot(point[0] - a, point[1] - b) < 1.8 for a, b in arrow_locations.at(point))

    for district_data in baseline['districts'].values():
        for column, kind in enumerate(('arrows', 'symbols', 'boxes')):
            for row in district_data[kind]:
                point = (row[1] / 100, row[2] / 100) if column == 1 else (row[0] / 100, row[1] / 100)
                tiles[tile_for(point)][column].append(row)
                if column != 2:
                    put_arrow(point if column == 1 else center([(x / 100, z / 100) for x, z in zip(row[::2], row[1::2])]))

    counts = Counter()
    for attrs, lines, name in read_layer(cache, 'RD_MARK_SYM_LINE', regional=True, refs=TURN_OUTLINES):
        if name or attrs.get('ELEVATION'):
            continue
        shapes = stitch(lines)
        if len(shapes) != 1:
            continue
        points = simplify(shapes[0])
        if len(points) < 3:
            continue
        p = center(points)
        if arrow_present(p) or not has_ground(p, roads) or duplicates_turn(p, synthetic):
            continue
        polygon = Polygon(points)
        tile = tile_for(p)
        if not polygon.is_valid or not surface(tile).covers(polygon):
            continue
        tiles[tile][0].append(encode(points))
        put_arrow(p)
        counts['arrow outlines'] += 1

    for attrs, lines, name in read_layer(cache, 'RD_MARK_SYM_PT', regional=True, refs={str(ref) for ref in templates}):
        if name or not attrs.get('ANGLE') or attrs.get('ELEVATION'):
            continue
        point = lines[0][0]
        deg = -float(attrs['ANGLE'])
        angle = radians(deg)
        if not matches_road(point, angle, roads) or duplicates_turn(point, synthetic) or arrow_present(point):
            continue
        x, z = point
        ref = int(attrs['REFNAME'])
        polygon = Polygon([(x + (a * cos(angle) - b * sin(angle)) / 100,
                            z + (a * sin(angle) + b * cos(angle)) / 100) for a, b in templates[ref]])
        tile = tile_for(point)
        if not surface(tile).covers(polygon):
            continue
        tiles[tile][1].append([ref, *encode([point]), round(deg * 100)])
        put_arrow(point)
        counts['arrow symbols'] += 1

    for attrs, lines, _ in read_layer(cache, 'YL_BOX_LINE', regional=True):
        if attrs.get('ELEVATION'):
            continue
        for line in lines:
            if len(line) < 2:
                continue
            # Clip the whole stripe, including its edges, against driveable paving.
            stripe = LineString(line).buffer(.13, cap_style='flat', join_style='mitre')
            if stripe.is_empty:
                continue
            stripe = stripe.difference(hand_fitted_box)
            if stripe.is_empty:
                continue
            for tile in world_tiles(stripe.bounds):
                area = surface(tile)
                if not area.intersects(stripe):
                    continue
                x, z = tile
                clipped = stripe.intersection(box(x, z, x + TILE, z + TILE)).intersection(area)
                for part in polygons(clipped):
                    if part.area < .13 or not has_ground(part.representative_point().coords[0], roads):
                        continue
                    shape = part.simplify(.015, preserve_topology=True)
                    rings = [encode(list(ring.coords)[:-1]) for ring in (shape.exterior, *shape.interiors)]
                    tiles[tile][3].append(rings)
                    counts['yellow-box stripe pieces'] += 1

    def local(row, x, z):
        return [v - (z if i % 2 else x) * 100 for i, v in enumerate(row)]

    directory, tile_pages = [], []
    template_bytes = json.dumps(baseline['templates'], separators=(',', ':')).encode()
    offset = 12 + len(template_bytes) + len(tiles) * 12
    for (x, z), (arrows, symbols, boxes, clipped) in sorted(tiles.items()):
        page = gzip.compress(json.dumps([
            [local(row, x, z) for row in arrows],
            [[ref, sx - x * 100, sz - z * 100, deg] for ref, sx, sz, deg in symbols],
            [local(row, x, z) for row in boxes],
            [[local(row, x, z) for row in rings] for rings in clipped],
        ], separators=(',', ':')).encode(), mtime=0)
        directory.append(pack('<hhII', x // TILE, z // TILE, offset, len(page)))
        tile_pages.append(page)
        offset += len(page)
    out.write_bytes(b'TDP1' + pack('<II', len(tiles), len(template_bytes)) + template_bytes +
                    b''.join(directory) + b''.join(tile_pages))
    print(f'Additional coverage across {len(tiles)} total tiles ({offset:,} bytes): {dict(counts)}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('game', type=Path, help='Game checkout containing data.json and road-marking-tags.json')
    parser.add_argument('--cache', type=Path, default=Path('traffic-aids-cache'))
    parser.add_argument('--out', type=Path, default=Path('traffic-pilot-data.json'))
    parser.add_argument('--archive', type=Path, default=Path('traffic-paint.bin'))
    parser.add_argument('--keep-pilot', action='store_true', help='Keep the previously approved three-district data unchanged')
    args = parser.parse_args()
    game = json.loads((args.game / 'data.json').read_text())
    tags = json.loads((args.game / 'road-marking-tags.json').read_text())['ways']
    packed_surface = args.game / 'lane-paving/chunks.bin'
    if packed_surface.exists():
        with gzip.open(packed_surface, 'rt') as stream:
            game['chunks'] = json.load(stream)
    if args.keep_pilot:
        build_archive(game, args.game, args.cache, json.loads(args.out.read_text()), tags, args.archive)
        return
    asphalt, crossings, synthetic, roads = survey_index(game, tags)
    data = {name: {'arrows': [], 'symbols': [], 'boxes': []} for name, *_ in DISTRICTS}
    templates = {'1017': [(-2, -.15), (.43, -.15), (.43, -.4), (2, 0),
                           (.43, .4), (.43, .15), (-2, .15)]}
    arrow_locations = Grid(5)
    counts = Counter()
    for attrs, lines, name in read_layer(args.cache, 'RD_MARK_SYM_LINE', refs=TURN_OUTLINES):
        ref = attrs.get('REFNAME')
        shapes = stitch(lines)
        if len(shapes) != 1:
            counts['unclosed'] += 1
            continue
        polygon = simplify(shapes[0])
        template = TURN_TEMPLATES.get(ref)
        if template and attrs['FEATUREID'] == template[0]:
            templates[ref] = from_template(lines, *template[1:], polygon)
        midpoint = center(polygon)
        if duplicates_turn(midpoint, synthetic):
            counts['existing turn-tag'] += 1
            continue
        if not all(usable(p, asphalt, crossings) for p in sample(polygon + polygon[:1])):
            counts['off asphalt or overlaps crossing'] += 1
            continue
        data[name]['arrows'].append(encode(polygon))
        x, z = midpoint
        arrow_locations.add((x - 2, z - 2, x + 2, z + 2), midpoint)
    if '1025' in templates:
        templates['1027'] = [(x, -z) for x, z in templates['1025']]
    for attrs, lines, name in read_layer(args.cache, 'RD_MARK_SYM_PT'):
        ref = attrs.get('REFNAME')
        if ref not in templates or not attrs.get('ANGLE') or attrs.get('ELEVATION'):
            continue
        point = lines[0][0]
        x, z = point
        deg = -float(attrs['ANGLE'])
        angle = radians(deg)
        if not matches_road(point, angle, roads) or duplicates_turn(point, synthetic):
            continue
        if any(hypot(x - a, z - b) < 1.8 for a, b in arrow_locations.at(point)):
            continue
        polygon = [(x + a * cos(angle) - b * sin(angle), z + a * sin(angle) + b * cos(angle))
                   for a, b in templates[ref]]
        if not all(usable(p, asphalt, crossings) for p in sample(polygon + polygon[:1])):
            continue
        data[name]['symbols'].append([int(ref), *encode([point]), round(deg * 100)])
        arrow_locations.add((x - 2, z - 2, x + 2, z + 2), point)
    for _, lines, name in read_layer(args.cache, 'YL_BOX_LINE'):
        for line in lines:
            if len(line) < 2:
                continue
            # Preserve the visible portion when just one end hits a curb.
            run = []
            for point in [*sample(line, .2), None]:
                if point and usable(point, asphalt, crossings):
                    run.append(point)
                    continue
                if len(run) > 1 and sum(hypot(x-a,z-b) for (x,z),(a,b) in pairwise(run)) > .55:
                    data[name]['boxes'].append(encode(simplify(run)))
                run = []
    baseline = {'source': CATALOG, 'templates': {ref: encode(polygon) for ref, polygon in templates.items()}, 'districts': data}
    args.out.write_text(json.dumps(baseline, ensure_ascii=False, separators=(',', ':')) + '\n')
    for name, features in data.items():
        print(name, {key: len(rows) for key, rows in features.items()})
    print('Filtered arrow outlines', dict(counts))
    build_archive(game, args.game, args.cache, baseline, tags, args.archive)


if __name__ == '__main__':
    main()
