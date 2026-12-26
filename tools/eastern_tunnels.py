"""Preserve the mapped Kai Tak–Lam Tin bypass and Tseung Kwan O return route."""
import argparse
import json
from pathlib import Path

from tunnels import geometry, restore, terrain

LINKS = Path(__file__).with_name("eastern-tunnel-links.json")


def extend(data, floor):
    ways = json.loads(LINKS.read_bytes())
    existing = {road["id"] for road in data["roads"]}
    if existing.issuperset(road_id for road_id, _, _ in ways):
        return
    heights = {}
    for road in data["roads"]:
        values = road.get("profile") or road.get("y")
        if values:
            heights.update((tuple(p), y) for p, y in zip(road["p"], values))
    passages = []
    for road_id, tags, points in ways:
        if tags.get("tunnel") in {"yes", "building_passage"}:
            passages.append((road_id, tags, points))
            continue
        if road_id in existing:
            continue
        if tags.get("oneway") == "-1":
            points.reverse()
        elevations = [
            round(heights.get(tuple(p), max(1.5, floor(*p))), 3)
            for p in points
        ]
        data["roads"].append(geometry(road_id, tags, points, deck=1, ramp=True,
                                      y=elevations, tunnelApproach=True, easternTunnelLink=True,
                                      mappedBridge=tags.get("bridge") not in {None, "no"}))
    tunnel_ids = {i for i, _, _ in passages}
    restore(data, [], passages, floor, preserve=True, only=tunnel_ids)
    restored = {r["id"] for r in data["roads"] if r.get("restoredTunnel")}
    if missing := tunnel_ids - restored:
        raise ValueError(f"Cannot connect mapped eastern bypass ways {sorted(missing)}")
    for road in data["roads"]:
        if road["id"] in tunnel_ids:
            road["easternTunnelLink"] = True
            if road["id"] == 561219905:
                # The single-lane entrance needs a shoulder clear of the
                # arched lining as a long vehicle breaks over the crest.
                road["w"] += 1.2


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("map", type=Path)
    parser.add_argument("terrain", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    data = json.loads(args.map.read_bytes())
    extend(data, terrain(args.terrain))
    args.output.write_text(json.dumps(data, separators=(",", ":"), ensure_ascii=False))
