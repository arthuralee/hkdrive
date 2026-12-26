"""Restore public road tunnels and OSM approach links clipped by the map import."""
import argparse
from array import array
from collections import defaultdict
from heapq import heappop, heappush
import gzip
import json
import math
from pathlib import Path
import re

ROAD_TYPES = {"motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street"}
# Open cuts joining covered roads beneath Kowloon Station.
STATION_LINKS = {528677142, 613461447, 637229733, 637229734, 637229735, 637229736,
                 859737011, 859737012, 859737015, 1427306719, 1427306720, 1427306721}
EXCLUDED_ACCESS = {"private", "no", "customers", "destination"}
DEAD_ENDS = {770936524: (-283.99, 7460.17), 1051575046: (1953.89, 2560.32)}
EXPO_PASSAGES = {512408166, 567856152, 1224451694, 1224451695}
TRUNK_NAMES = {"Central Kowloon Bypass", "Central Wan Chai Bypass", "Eastern Harbour Crossing",
               "Kai Tak Tunnel", "Western Harbour Crossing"}


def public(tags):
    return (tags.get("highway", "").removesuffix("_link") in ROAD_TYPES
            and not any(tags.get(k) in EXCLUDED_ACCESS for k in ("access", "vehicle", "motor_vehicle", "motorcar"))
            and tags.get("area") != "yes")


def one_way(tags):
    return tags.get("oneway") in {"yes", "1", "-1", "true"} or tags.get("junction") == "roundabout"


def directed(points, one):
    for a, b in zip(points, points[1:]):
        if a == b:
            continue
        yield a, b
        if not one:
            yield b, a


def geometry(road_id, tags, points, **extra):
    name = tags.get("name:en", tags.get("name", ""))
    zh = tags.get("name:zh", "")
    one = one_way(tags)
    lanes = int(tags["lanes"]) if tags.get("lanes", "").isdigit() else (2 if not one else 1)
    lanes = max(1, min(lanes, 6))
    return dict(id=road_id, p=points, one=one, kind=tags["highway"], en=name, zh=zh, name=name or zh,
                w=round(3.3 * lanes + .44, 2), lanes=lanes, tunnel=False) | extra


def terrain(path):
    samples = array("h")
    samples.frombytes(gzip.decompress(path.read_bytes()))

    def value(x, z):
        original = samples[z * 1521 + x]
        gx, gz = x * 10 - 5800, z * 10 - 3000
        if -520 <= gx <= -310 and 3020 <= gz <= 3100:
            side = max(0, min(1, (34 - abs(gz - (3063 + (gx + 415) * .104))) / 17))
            along = min(1, (gx + 520) / 80, (-310 - gx) / 80)
            original = round(original + (75 - original) * side * along**2 * (3 - 2 * along))
        return original * .02

    def floor(x, z):
        u, v = (x + 5800) / 10, (z + 3000) / 10
        i, j = math.floor(u), math.floor(v)
        if not (0 <= i < 1520 and 0 <= j < 1400):
            return 0
        a, b = u - i, v - j
        return ((1 - max(a, b)) * value(i, j) + min(a, b) * value(i + 1, j + 1)
                + max(0, a - b) * value(i + 1, j) + max(0, b - a) * value(i, j + 1))

    return floor


def connect(start, sources, settled, protected):
    queue = [(0, start)]
    distances = {start: 0}
    before = {}
    while queue:
        cost, point = heappop(queue)
        if cost != distances[point]:
            continue
        if point in settled:
            path = []
            while point != start:
                point, road_id, original, other = before[point]
                path.append((road_id, original, other))
            return path[::-1]
        for other, road_id, original, end in sources[point]:
            if other in protected and other != start:
                continue
            candidate = cost + math.dist(point, other)
            if candidate > 11000 or candidate >= distances.get(other, math.inf):
                continue
            distances[other] = candidate
            before[other] = point, road_id, original, end
            heappush(queue, (candidate, other))
    return None


def restore(data, raw, supplement, floor, *, preserve=False, only=None):
    roads = [r for r in data["roads"]
             if preserve or not (r.get("restoredTunnel") or r.get("tunnelApproach"))]
    existing = {r["id"] for r in roads}
    nodes = defaultdict(list)
    surface_edges = set()
    approach_in = set()
    approach_out = set()
    for road in roads:
        if road["tunnel"]:
            continue
        for i, p in enumerate(road["p"]):
            nodes[tuple(p)].append((road, i))
        for a, b in directed(list(map(tuple, road["p"])), road["one"]):
            approach_out.add(a)
            approach_in.add(b)
            surface_edges.add((a, b))

    ways = {}
    requested = set()
    for i, tags, points in [*supplement, *raw]:
        if not public(tags):
            continue
        points = list(dict.fromkeys(map(tuple, points)))
        if len(points) < 2:
            continue
        if tags.get("oneway") == "-1":
            points.reverse()
        ways[i] = tags, points
        if (tags.get("tunnel") == "yes" or i in EXPO_PASSAGES) and i not in existing:
            name = tags.get("name:en", "")
            reaches_surface = any(p in nodes for p in (points[0], points[-1]))
            requested_way = i in only if only is not None else name in TRUNK_NAMES or reaches_surface
            if requested_way:
                requested.add(i)

    # Follow contiguous mapped tunnel links, including unnamed arms.
    by_point = defaultdict(set)
    for road_id, (tags, points) in ways.items():
        if (tags.get("tunnel") == "yes" or road_id in EXPO_PASSAGES) and road_id not in existing:
            for point in points:
                by_point[point].add(road_id)
    # A short open cut often separates OSM's covered sections of one bore.
    # Retain those surveyed pieces so the road remains continuous.
    connector_ids = set()
    for road_id, (tags, points) in ways.items():
        if road_id in existing or tags.get("tunnel") not in {None, "no"}:
            continue
        a, b = points[0], points[-1]
        if road_id not in STATION_LINKS:
            if not by_point[a] or not by_point[b] or a == b:
                continue
            if sum(math.dist(p, q) for p, q in zip(points, points[1:])) > 225:
                continue
            name = tags.get("name:en", "")
            tunnel_names = {ways[i][0].get("name:en", "") for i in by_point[a] | by_point[b]}
            if name not in tunnel_names and tunnel_names.isdisjoint({"Austin Road West", "Lin Cheung Road underpass"}):
                continue
        connector_ids.add(road_id)
        by_point[a].add(road_id)
        by_point[b].add(road_id)
    components = []
    while requested:
        road_id = requested.pop()
        component = {road_id}
        pending = [road_id]
        while pending:
            _, points = ways[pending.pop()]
            for p in points:
                for neighbour in by_point[p] - component:
                    component.add(neighbour)
                    pending.append(neighbour)
        requested.difference_update(component)
        components.append(component)

    surface, reverse = defaultdict(list), defaultdict(list)
    for road_id, (tags, points) in ways.items():
        if road_id in connector_ids or tags.get("tunnel") in {"yes", "building_passage"} or tags.get("location") == "underground":
            continue
        for a, b in directed(points, one_way(tags)):
            surface[a].append((b, road_id, a, b))
            reverse[b].append((a, road_id, a, b))

    extra_ids = set()
    next_id = min(-999999, min(existing, default=0)) - 1 if preserve else -1000000
    ordered=sorted(components, key=lambda group:(any(ways[i][0].get("name:en") == "Central Kowloon Bypass" and ways[i][1][0][0] > 3600 for i in group),min(group)))
    for group in ordered:
        outgoing, incoming = set(), set()
        endpoint_refs = defaultdict(list)
        for i in sorted(group):
            tags, p = ways[i]
            for a, b in directed(p, one_way(tags)):
                outgoing.add(a)
                incoming.add(b)
            for point, inner in ((p[0], p[1]), (p[-1], p[-2])):
                endpoint_refs[point].append((i, inner))

        pending_paths = []
        portals = set()
        missing = []
        for points, direction, settled in ((outgoing - incoming, reverse, approach_in),
                                           (incoming - outgoing, surface, approach_out)):
            for point in sorted(points):
                if point not in endpoint_refs:
                    continue
                path = connect(point, direction, settled, outgoing | incoming)
                if path is None:
                    missing.append(point)
                else:
                    portals.add(point)
                    pending_paths.append((point, path))
        # A bidirectional entrance has tunnel traffic in both directions,
        # so it does not show up in the one-way endpoint differences.
        for point, refs in sorted(endpoint_refs.items()):
            if point in portals or len(refs) != 1:
                continue
            tags, _ = ways[refs[0][0]]
            if one_way(tags):
                continue
            if point in approach_in and point in approach_out:
                portals.add(point)
                continue
            paths = [connect(point, direction, settled, outgoing | incoming)
                     for direction, settled in ((surface, approach_out), (reverse, approach_in))]
            if any(path is None for path in paths):
                missing.append(point)
                continue
            portals.add(point)
            pending_paths.extend((point, path) for path in paths)

        names = sorted({ways[i][0].get("name:en") for i in group if ways[i][0].get("name:en")})
        label = names[0] if names else "Road underpass"
        terminal=DEAD_ENDS.get(min(group))
        if terminal is not None and len(group) == 1 and len(portals) == 1 and missing == [terminal]:
            missing.clear()
        if missing or len(portals) < (1 if terminal else 2):
            print("Omitted:", label, sorted(group), missing)
            continue

        def anchor(point):
            matches = nodes.get(point, [])
            if matches:
                road, index = max(matches, key=lambda match: match[0].get("deck", 0))
                return road["y"][index] if road.get("deck") else floor(*point)
            return max(2.6, floor(*point))

        # Insert only the missing portions, keeping exact shared OSM vertices.
        for point, path in pending_paths:
            if not path:
                continue
            path_points = [point]
            for _, a, b in path:
                path_points.append(b if a == path_points[-1] else a)
            beginning, end = anchor(point), anchor(path_points[-1])
            length = sum(math.dist(a, b) for a, b in zip(path_points, path_points[1:]))
            traveled = 0
            elevations = {point: beginning}
            for a, b in zip(path_points, path_points[1:]):
                traveled += math.dist(a, b)
                estimated = beginning + (end - beginning) * traveled / length
                elevations[b] = anchor(b) if b in nodes else max(estimated, floor(*b))
            sequence = []
            for road_id, a, b in path:
                tags, _ = ways[road_id]
                one = one_way(tags)
                if (a, b) in surface_edges and (one or (b, a) in surface_edges):
                    continue
                surface_edges.add((a, b))
                if not one:
                    surface_edges.add((b, a))
                if sequence and sequence[-1][0] == road_id and sequence[-1][1][-1] == a:
                    sequence[-1][1].append(b)
                elif sequence and sequence[-1][0] == road_id and sequence[-1][1][0] == b:
                    sequence[-1][1].insert(0, a)
                else:
                    sequence.append((road_id, [a, b]))
            for road_id, pts in sequence:
                extra_ids.add(road_id)
                r = geometry(next_id, ways[road_id][0], pts, tunnelApproach=True, deck=1,
                             y=[round(elevations[p], 3) for p in pts], ramp=True)
                next_id -= 1
                roads.append(r)
                for a, b in directed(pts, r["one"]):
                    approach_out.add(a)
                    approach_in.add(b)
                for j, p in enumerate(pts):
                    nodes[p].append((r, j))

        # Find network distance to each mouth before fitting one continuous
        # elevation profile through every mapped split and merge.
        neighbors = defaultdict(dict)
        detailed = {}
        for road_id in sorted(group):
            tags, pts = ways[road_id]
            dense = [pts[0]]
            for a, b in zip(pts, pts[1:]):
                n = math.ceil(math.dist(a, b) / 10)
                dense.extend(tuple(round(a[k] + (b[k] - a[k]) * j/n, 3) for k in (0, 1)) for j in range(1, n))
                dense.append(b)
            detailed[road_id] = dense
            for a, b in zip(dense, dense[1:]):
                neighbors[a][b] = neighbors[b][a] = math.dist(a, b)
        distances = defaultdict(list)
        for point in sorted(portals):
            queue = [(0, point)]
            by_distance = {point: 0}
            while queue:
                distance, current = heappop(queue)
                if by_distance[current] != distance:
                    continue
                distances[current].append((distance, anchor(point)))
                for neighbour, length in neighbors[current].items():
                    candidate = distance + length
                    if candidate < by_distance.get(neighbour, math.inf):
                        by_distance[neighbour] = candidate
                        heappush(queue, (candidate, neighbour))

        def elevation(point):
            positions = distances[point]
            distance, closest = min(positions)
            if distance == 0:
                return closest
            weighted = sum(y / d**2 for d, y in positions) / sum(1 / d**2 for d, _ in positions)
            if label in {"Western Harbour Crossing", "Eastern Harbour Crossing", "Central Wan Chai Bypass"}:
                depth = -24 if "Harbour" in label else -15
                u = min(1, distance / (650 if "Harbour" in label else 390))
                return weighted + (depth - weighted) * u*u*(3-2*u)
            if label in {"Smithfield", "Kai Tak Tunnel", "Central Kowloon Bypass"}:
                return weighted - min(6, distance*.027)
            return weighted - min(4.5, distance*.065)

        slug = re.sub(r"[^a-z0-9]+", "-", label.lower()).strip("-")
        bore = f"{slug}-{min(group)}"
        for way_id, points in detailed.items():
            tags, _ = ways[way_id]
            r = geometry(way_id, tags, points, tunnel=True, bore=bore, restoredTunnel=True,
                         profile=[round(elevation(p), 3) for p in points], portals=[])
            if terminal is not None:
                r["deadEnd"] = terminal
            for end, point in enumerate((points[0], points[-1])):
                if point not in portals:
                    continue
                inner = points[1] if end == 0 else points[-2]
                inside = (inner[0] - point[0], inner[1] - point[1])
                candidates = []
                for approach, i in nodes[point]:
                    for nearby in (i-1, i+1):
                        if not 0 <= nearby < len(approach["p"]):
                            continue
                        outside = approach["p"][nearby]
                        length = math.dist(point, outside)
                        if not length:
                            continue
                        angle = sum((outside[k]-point[k])*inside[k] for k in (0, 1)) / length
                        forward = i > nearby if end == 0 else i < nearby
                        if angle < 0 and (not approach["one"] or forward):
                            candidates.append((angle, approach["id"], outside, approach, i, nearby))
                if not candidates:
                    raise ValueError(f"No aligned approach for {way_id} at {point}")
                _, approach_id, outside, approach, index, near = min(candidates, key=lambda c:c[:2])
                portal = dict(end=end, approach=approach_id, outside=outside)
                if approach.get("deck"):
                    portal["deck"] = [approach["y"][index], approach["y"][near]]
                r["portals"].append(portal)
            roads.append(r)
        print("Restored:", label, len(group), "ways,", len(portals), "portals")
    data["roads"] = roads
    return extra_ids


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--map", type=Path, default=Path("data.json"))
    parser.add_argument("--raw", type=Path, default=Path("raw.json"))
    parser.add_argument("--terrain", type=Path, default=Path("terrain.bin"))
    parser.add_argument("--supplement", type=Path, default=Path("tools/tunnel-links.json"))
    parser.add_argument("--capture", type=Path)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    data = json.loads(args.map.read_bytes())
    raw = json.loads(args.raw.read_bytes())
    supplement = json.loads(args.supplement.read_bytes())
    added = restore(data, raw, supplement, terrain(args.terrain))
    (args.output or args.map).write_text(json.dumps(data, separators=(",", ":"), ensure_ascii=False))
    if args.capture:
        raw_ids = {i for i, _, _ in raw}
        keep = added | {r["id"] for r in data["roads"] if r.get("restoredTunnel")}
        args.capture.write_text(json.dumps([r for r in supplement if r[0] in keep - raw_ids],
                                           separators=(",", ":"), ensure_ascii=False))
