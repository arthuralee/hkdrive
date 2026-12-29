"""Pack bounded Hong Kong Transport Department road paint into game coordinates."""

import argparse
import gzip
from collections import Counter, defaultdict
from itertools import pairwise
import json
from math import atan2, cos, floor, hypot, radians, sin
from pathlib import Path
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


def world(easting, northing):
    lon, lat = PROJECT.transform(easting, northing)
    return (lon - 114.17) * 103034, (22.31 - lat) * 110740


def district(x, z):
    return next((name for name, l, t, r, b in DISTRICTS if l <= x < r and t <= z < b), None)


def read_layer(cache, layer):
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
        lines = []
        for value in node.iter():
            if value.tag.endswith(('}posList', '}pos')) and value.text:
                values = list(map(float, value.text.split()))
                lines.append(list(zip(values[::2], values[1::2])))
        if lines:
            e, n = lines[0][0]
            if 832400 < e < 839200 and 815500 < n < 822400:
                x, z = world(e, n)
                region = district(x, z)
                if region:
                    attrs = {e.attrib['name']: e[0].text for e in node[0] if 'name' in e.attrib}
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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('game', type=Path, help='Game checkout containing data.json and road-marking-tags.json')
    parser.add_argument('--cache', type=Path, default=Path('traffic-aids-cache'))
    parser.add_argument('--out', type=Path, default=Path('traffic-pilot-data.json'))
    args = parser.parse_args()
    game = json.loads((args.game / 'data.json').read_text())
    tags = json.loads((args.game / 'road-marking-tags.json').read_text())['ways']
    packed_surface = args.game / 'lane-paving/chunks.bin'
    if packed_surface.exists():
        with gzip.open(packed_surface, 'rt') as stream:
            game['chunks'] = json.load(stream)
    asphalt, crossings, synthetic, roads = survey_index(game, tags)
    data = {name: {'arrows': [], 'symbols': [], 'boxes': []} for name, *_ in DISTRICTS}
    templates = {'1017': [(-2, -.15), (.43, -.15), (.43, -.4), (2, 0),
                           (.43, .4), (.43, .15), (-2, .15)]}
    arrow_locations = Grid(5)
    counts = Counter()
    for attrs, lines, name in read_layer(args.cache, 'RD_MARK_SYM_LINE'):
        ref = attrs.get('REFNAME')
        if ref not in {'1019', '1021', '1023', '1025', '1027'}:
            continue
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
    args.out.write_text(json.dumps({'source': CATALOG, 'templates': {ref: encode(polygon) for ref, polygon in templates.items()},
                                    'districts': data}, ensure_ascii=False, separators=(',', ':')) + '\n')
    for name, features in data.items():
        print(name, {key: len(rows) for key, rows in features.items()})
    print('Filtered arrow outlines', dict(counts))


if __name__ == '__main__':
    main()
