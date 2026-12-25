"""Refit connected flyover profiles and report residual clearances.

Run from the project root:
    python tools/flyover_vertical.py data.json terrain.bin ../audit/vertical.json ../audit/vertical.bin

Uses the same triangular elevation grid and road measurements as landsd_fit.py.
"""
import argparse
from collections import defaultdict
import csv
import gzip
import json
import math
from pathlib import Path

import numpy as np
import osqp
from scipy import sparse
from shapely import LineString, STRtree


class Terrain:
    def __init__(self, source):
        self.samples = np.frombuffer(gzip.decompress(source), '<i2').reshape(1401, 1521).copy()

    def height(self, x, z):
        def sample(x, z):
            value = self.samples[z, x] * .02
            # elevation.js applies this correction to the loaded grid.
            gx, gz = x * 10 - 5800, z * 10 - 3000
            if -520 <= gx <= -310 and 3020 <= gz <= 3100:
                side = max(0, min(1, (34 - abs(gz - (3063 + (gx + 415) * .104))) / 17))
                along = min(1, (gx + 520) / 80, (-310 - gx) / 80)
                value = math.floor((value + (1.5 - value) * side * along**2 * (3 - 2 * along)) * 50 + .5) * .02
            return value

        u, v = (x + 5800) * .1, (z + 3000) * .1
        i, j = math.floor(u), math.floor(v)
        if not (0 <= i < 1520 and 0 <= j < 1400):
            return 0
        u, v = u - i, v - j
        corner = sample(i + 1, j) if u >= v else sample(i, j + 1)
        return sample(i, j) * (1 - max(u, v)) + sample(i + 1, j + 1) * min(u, v) + corner * abs(u - v)


    @staticmethod
    def weights(x, z):
        u, v = (x + 5800) * .1, (z + 3000) * .1
        i, j = math.floor(u), math.floor(v)
        u, v = u - i, v - j
        if not (0 <= i < 1520 and 0 <= j < 1400):
            return []
        corner = (j, i + 1) if u >= v else (j + 1, i)
        return [((j, i), 1 - max(u, v)), ((j + 1, i + 1), min(u, v)), (corner, abs(u - v))]

    def bore(self, x, z):
        north = z < 2007
        portal, direction = (1095.89, 1) if north else (2915.56, -1)
        inward = (z - portal) * direction
        if inward <= 26:
            return self.height(x, z)
        run = inward - 26
        t = min(1, run / 650)
        blend = min(1, run / 55)
        grade = t**2 * (3 - 2 * t)
        shore_blend = blend**2 * (3 - 2 * blend)
        level = min(12, run)
        landing = 26 + level * (1 - level / 24)
        shore = self.height(1092 if north else 1344, portal + direction * 32)
        approach = self.height(x - (inward - landing) * (.17 if north else .5), portal + direction * landing)
        base = approach * (1 - shore_blend) + shore * shore_blend
        return base + (-24 - base) * grade


def fit(data, terrain, control_file):
    roads = data['roads']
    # The bridge over Castle Road ends at a fork. Carry the vertical
    # profile down both arms so the short tagged span can clear traffic.
    for road in roads:
        if road['id'] in {131223005, 131223007} and not road.get('deck'):
            road.update(deck=1, ramp=True, y=[round(terrain.height(*point), 3) for point in road['p']])
    decks = [road for road in roads if road.get('deck')]
    surface = {tuple(point) for road in roads if not road.get('deck') and not road['tunnel'] for point in road['p']}
    points, old, adjacency = {}, [], defaultdict(dict)
    segments, lines, links, losses, bounds, crossings = [], [], {}, [], [], []

    def node(point, y):
        point = tuple(point)
        if point not in points:
            points[point] = len(old)
            old.append(y)
        return points[point]

    def loss(row, value, weight):
        losses.append(([(index, coefficient * weight) for index, coefficient in row], value * weight))

    def bound(row, lower, upper):
        bounds.append((row, lower, upper))

    for road in roads:
        has_deck = road.get('deck')
        for i, (a, b) in enumerate(zip(road['p'], road['p'][1:])):
            if a == b:
                continue
            length = math.dist(a, b)
            lines.append(LineString([a, b]))
            segments.append((road, i))
            if not has_deck:
                continue
            n, m = node(a, road['y'][i]), node(b, road['y'][i + 1])
            links[len(lines) - 1] = (n, m, length)
            adjacency[n][m], adjacency[m][n] = length, length

    by_way = {r['id']: r for r in decks}
    measured = {}
    with control_file.open() as file:
        for row in csv.DictReader(file):
            index = int(row['vertex'])
            point = float(row['x']), float(row['z'])
            r = by_way[int(row['way'])]
            if tuple(r['p'][index]) != point:
                raise ValueError(f'LandsD vertex does not match way {r["id"]} at {index}')
            measured[points[point]] = r['y'][index]


    for k, m, length in set(links.values()):
        change = old[m] - old[k]
        limit = max(abs(change) + .018, .17 * length)
        bound([(k, -1), (m, 1)], -limit - change, limit - change)

    coordinates = list(points)
    curves = []

    def smooth(k, n, m, a, b, weight):
        row = [(n, -1 / a), (k, 1 / a + 1 / b), (m, -1 / b)]
        change = sum(old[j] * value for j, value in row)
        loss(row, -change, weight)
        curves.append((row, change))

    # Concentrate extra smoothing on the Robinson Road street seam and
    # the two landing arms beyond the Castle Road crossing.
    robinson_landings = [(-1537.96, 3720.19), (-2232.32, 3125.92), (-2245.01, 3129.79)]
    for k, neighbors in adjacency.items():
        x, z = coordinates[k]
        for n, a in neighbors.items():
            for m, b in neighbors.items():
                if m >= n:
                    continue
                ax, az = coordinates[n]
                bx, bz = coordinates[m]
                cos_angle = ((ax - x) * (bx - x) + (az - z) * (bz - z)) / (a * b)
                if cos_angle < -.5:
                    local = min(math.hypot(x - X, z - Z) for X, Z in robinson_landings)
                    weight = 120 if local < 9 else 40 if cos_angle < -.85 else 12
                    smooth(k, n, m, a, b, weight)

    terrain_cells = {}
    terrain_incursions = []
    deck_lines = list(links)
    tree = STRtree(lines)
    crossing_candidates = list(zip(*tree.query([lines[i] for i in deck_lines], predicate='crosses')))

    def editable(x, z, radius):
        for ((j, i), _) in terrain.weights(x, z):
            for dj in range(-radius, radius + 1):
                for di in range(-radius, radius + 1):
                    cell = j + dj, i + di
                    if di * di + dj * dj <= radius * radius and cell not in terrain_cells:
                        terrain_cells[cell] = len(old) + len(terrain_cells)

    def surface_row(x, z, sign=1):
        return [(terrain_cells[cell], sign * weight) for cell, weight in terrain.weights(x, z)
                if cell in terrain_cells and weight]

    for j, k in crossing_candidates:
        i = deck_lines[j]
        if k in links or segments[k][0]['tunnel']:
            continue
        p = lines[i].intersection(lines[k])
        a, b, length = links[i]
        f = lines[i].project(p) / length
        gap = old[a] * (1 - f) + old[b] * f - terrain.height(p.x, p.y)
        if .1 < gap < 3.4:
            editable(p.x, p.y, 5)

    for i, (a, b, length) in links.items():
        x, z = coordinates[a]
        u, v = coordinates[b]
        half = segments[i][0]['w'] / 2 + .3
        for f in (0, .25, .5, .75, 1):
            y = old[a] * (1 - f) + old[b] * f
            for offset in (-half, half):
                X = x + (u - x) * f + (v - z) / length * offset
                Z = z + (v - z) * f - (u - x) / length * offset
                penetration = terrain.height(X, Z) - y
                if penetration > .045:
                    terrain_incursions.append(([(a, 1 - f), (b, f)], X, Z, penetration))
                    editable(X, Z, 2)

    for row, x, z, penetration in terrain_incursions:
        loss(row + surface_row(x, z, -1), penetration, 18)

    for point, k in points.items():
        base = terrain.height(*point)
        row = [(k, 1)]
        terrain_row = surface_row(*point, -1)
        loss(row, 0, 1)
        if point in surface:
            bound(row + terrain_row, base - old[k], base - old[k])
        elif k in measured:
            bound(row, -.025, .025)
            loss(row, 0, 28)
        else:
            bound(row + terrain_row, min(0, base - old[k]), 5.5)

    for (j, i), index in terrain_cells.items():
        value = terrain.samples[j, i] * .02
        # Raising this apron slightly rounds the sag at the shared street node.
        x, z = robinson_landings[0]
        distance = math.hypot(i * 10 - 5800 - x, j * 10 - 3000 - z)
        raise_limit = max(0, min(1.3, (22 - distance) * .1))
        bound([(index, 1)], min(0, max(1.35 - value, -4.8)), raise_limit)
        loss([(index, 1)], 0, .7)
        for dj, di in ((1, 0), (0, 1)):
            other = terrain_cells.get((j + dj, i + di))
            prior = terrain_cells.get((j - dj, i - di))
            row = [(index, 1)]
            if other is not None:
                row.append((other, -1))
            loss(row, 0, 1.9)
            row = [(index, 2)]
            if other is not None:
                row.append((other, -1))
            if prior is not None:
                row.append((prior, -1))
            loss(row, 0, 3.5)
    for i, line in enumerate(lines):
        if i in links or segments[i][0]['tunnel']:
            continue
        a, b = line.coords
        length = line.length
        for t in range(0, math.ceil(length) + 1):
            f, g = (t - 2) / length, (t + 2) / length
            p = (a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f)
            q = (a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g)
            row = surface_row(*p) + surface_row(*q, -1)
            if not row:
                continue
            difference = terrain.height(*p) - terrain.height(*q)
            limit = max(.72, min(.85, abs(difference)))
            bound(row, -limit - difference, limit - difference)

    # Keep the slab above the terrain through the interior of each triangle.
    # Breakpoints are exactly where a centreline crosses the grid or its diagonal.
    for i, (n, m, _) in links.items():
        a, b = coordinates[n], coordinates[m]
        breaks = {0, 1}
        u, v = [(x + 5800) / 10 for x in (a[0], b[0])]
        s, t = [(z + 3000) / 10 for z in (a[1], b[1])]
        for start, end in ((u, v), (s, t), (u - s, v - t)):
            if end == start:
                continue
            breaks.update((step - start) / (end - start)
                          for step in range(math.floor(min(start, end)) + 1, math.ceil(max(start, end))))
        for f in sorted(breaks):
            row = [(n, 1 - f), (m, f)]
            y = old[n] * (1 - f) + old[m] * f
            base = terrain.height(a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1]))
            row += surface_row(a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1]), -1)
            bound(row, min(base - y - .022, 0), math.inf)
            if base > y + .022:
                loss(row, base - y, 18)

    def section(index, point):
        if index not in links:
            floor = terrain.bore if segments[index][0]['tunnel'] else terrain.height
            row = [] if segments[index][0]['tunnel'] else surface_row(point.x, point.y)
            return row, floor(point.x, point.y)
        n, m, _ = links[index]
        f = lines[index].project(point, normalized=True)
        return [(n, 1 - f), (m, f)], old[n] * (1 - f) + old[m] * f

    for j, k in crossing_candidates:
        i = deck_lines[j]
        first, second = segments[i][0], segments[k][0]
        if first is second or k in links and k < i:
            continue
        point = lines[i].intersection(lines[k])
        left, a = section(i, point)
        right, b = section(k, point)
        if b > a:
            left, right, a, b = right, left, b, a
        row = left + [(index, -coefficient) for index, coefficient in right]
        gap = a - b
        crossings.append((row, gap, first['id'], second['id'], point.x, point.y))
        minimum = max(3.42, min(4.55, gap) - .01)
        if (first['id'], second['id']) == (881011434, 26321367):
            # Preserve additional room at the angled Robinson/Castle crossing.
            minimum = 3.64
        bound(row, minimum - gap, math.inf)
        if gap < 4.55:
            loss(row, 4.55 - gap, 8)

    def matrix(rows):
        a, b, c = [], [], []
        for i, (row, *_) in enumerate(rows):
            for j, value in row:
                a.append(i)
                b.append(j)
                c.append(value)
        return sparse.csc_matrix((c, (a, b)), shape=(len(rows), len(old) + len(terrain_cells)))

    A = matrix(losses)
    solver = osqp.OSQP()
    solver.setup(P=sparse.triu(A.T @ A, format='csc'), q=-A.T @ np.array([x[1] for x in losses]),
                 A=matrix(bounds), l=np.array([x[1] for x in bounds]), u=np.array([x[2] for x in bounds]),
                 verbose=False, eps_abs=.0002, eps_rel=.00002, max_iter=18000)
    result = solver.solve()
    print('Fit:', result.info.status, result.info.iter, flush=True)
    if not result.info.status.startswith('solved'):
        raise ValueError(result.info.status)

    def change(row):
        return sum(result.x[k] * value for k, value in row)

    before = [abs(value) for _, value in curves]
    after = [abs(value + change(row)) for row, value in curves]
    print(f'{len(decks)} ways, {len(points)} vertices, {len(crossings)} crossings')
    print('Grade breaks >10 percentage points:', sum(v > .1 for v in before), '→', sum(v > .1 for v in after))
    print('Crossings below 3.4 m:', sum(gap < 3.4 for _, gap, *_ in crossings), '→',
          sum(gap + change(row) < 3.4 for row, gap, *_ in crossings))
    for row, gap, first, second, x, z in sorted(crossings, key=lambda c: c[1] + change(c[0])):
        final = gap + change(row)
        if final < 3.4:
            print(f'Constrained crossing {first} × {second} at ({x:.1f}, {z:.1f}): {gap:.2f} → {final:.2f} m')
    print('Maximum vertex adjustment:', round(float(np.max(np.abs(result.x[:len(old)]))), 3), 'm')
    print('Maximum terrain adjustment:', round(float(np.max(np.abs(result.x[len(old):]), initial=0)), 3), 'm')
    for cell, index in terrain_cells.items():
        terrain.samples[cell] += round(result.x[index] / .02)
    for road in decks:
        road['y'] = [round(old[points[tuple(point)]] + result.x[points[tuple(point)]], 3) for point in road['p']]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ('roads_in', 'terrain_in', 'roads_out', 'terrain_out'):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    with args.roads_in.open() as f:
        data = json.load(f)
    source = args.terrain_in.read_bytes()
    terrain = Terrain(source)
    fit(data, terrain, Path(__file__).with_name('landsd.csv'))
    for output in (args.roads_out, args.terrain_out):
        output.parent.mkdir(parents=True, exist_ok=True)
    with args.roads_out.open('w') as f:
        json.dump(data, f, separators=(',', ':'), ensure_ascii=False)
    args.terrain_out.write_bytes(gzip.compress(terrain.samples.tobytes(), mtime=0))


if __name__ == '__main__':
    main()
