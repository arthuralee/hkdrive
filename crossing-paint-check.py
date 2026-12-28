import json
import math
from pathlib import Path

from shapely.geometry import Polygon

from enrich import crossing_paint


def test_open_crossing():
    roads = [
        {'p': [[-20, -2.6], [20, -2.6]], 'w': 4.4, 'tunnel': False},
        {'p': [[20, 2.6], [-20, 2.6]], 'w': 4.4, 'tunnel': False},
        {'p': [[0, -20], [0, 20]], 'w': 12, 'tunnel': False, 'deck': True},
    ]
    way = [1, {'footway': 'crossing', 'crossing': 'zebra'}, [[-3, -5], [4, 5]]]
    forward = crossing_paint(roads, [way])
    assert len(forward) >= 8
    for white, points in forward:
        assert white
        assert max(z for _, z in points) - min(z for _, z in points) <= .49
        assert all(.65 <= abs(z) <= 4.56 for _, z in points)
        assert Polygon(points).is_valid
    reverse = crossing_paint([{**r, 'p': r['p'][::-1]} for r in roads], [way])
    assert len(forward) == len(reverse)
    for (_, front), (_, back) in zip(forward, reverse):
        assert Polygon(front).equals(Polygon(back))


def test_mapped_areas():
    data = json.loads(Path('data.json').read_text())
    assert len(data['paint']) > 4000
    assert all(Polygon(points).is_valid for _, points in data['paint'])
    # The two surveyed East Point crossing areas sit on separate
    # Hennessy Road carriageways with distinct, shallow approach angles.
    slopes = []
    for _, points in data['paint']:
        if not all(1492 < x < 1529 and 3296 <= z < 3317 for x, z in points):
            continue
        for (x, z), (end_x, end_z) in zip(points, points[1:] + points[:1]):
            if abs(end_x - x) >= 6:
                slopes.append(math.atan2(end_z - z, end_x - x) % math.pi)
    assert sum(.19 < angle < .24 for angle in slopes) >= 10, slopes
    assert sum(.065 < angle < .115 for angle in slopes) >= 4, slopes


test_open_crossing()
test_mapped_areas()
print('Skew crossing, divided carriageway, reversed survey and both East Point areas passed.')
