"""Restore the two Route 1 bores omitted by prepare.py's tunnel filter."""
import argparse
import json
from pathlib import Path
from tempfile import NamedTemporaryFile

BORES = {23298496: "aberdeen-north", 155997128: "aberdeen-south"}


def restore(data, source):
    roads = [road for road in data["roads"] if road["id"] not in BORES]
    approaches = {tuple(point): road for road in roads if road["en"] == "Aberdeen Tunnel"
                  for point in (road["p"][0], road["p"][-1])}
    for way_id, tags, points in source:
        if way_id not in BORES:
            continue
        assert tags["tunnel"] == tags["oneway"] == "yes"
        assert all(tuple(point) in approaches for point in (points[0], points[-1]))
        portals = []
        for endpoint, adjacent in ((points[0], points[1]), (points[-1], points[-2])):
            road = approaches[tuple(endpoint)]
            assert road["one"]
            start = road["p"][0] == endpoint
            assert start == (endpoint == points[-1])
            end, inside = (0, 1) if start else (-1, -2)
            portal = {"approach": road["id"], "outside": road["p"][inside]}
            if road.get("deck"):
                portal["deck"] = [road["y"][end], road["y"][inside]]
            portals.append(portal)
        roads.append({
            "id": way_id, "p": points, "tunnel": True, "bore": BORES[way_id],
            "portals": portals, "one": True, "w": 7.04, "kind": tags["highway"],
            "lanes": int(tags["lanes"]), "name": tags["name:en"],
            "en": tags["name:en"], "zh": tags["name:zh"],
        })
    assert sum(road["id"] in BORES for road in roads) == len(BORES)
    data["roads"] = roads
    # Both southern mouths run below the mapped administration building.
    for building in data["buildings"]:
        if building["name"] == "Aberdeen Tunnel Administration Building":
            building["openBelow"] = True


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--map", type=Path, default=Path("data.json"))
    parser.add_argument("--source", type=Path, default=Path("raw.json"))
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    data = json.loads(args.map.read_bytes())
    restore(data, json.loads(args.source.read_bytes()))
    path = args.output or args.map
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent, delete=False) as temporary:
        json.dump(data, temporary, separators=(",", ":"), ensure_ascii=False)
    Path(temporary.name).replace(path)
