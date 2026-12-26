"""Extract road-paint tags from the local OpenStreetMap source."""
import json
import subprocess
import tempfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
keys = {'lane_markings', 'lanes:forward', 'lanes:backward', 'change',
        'change:forward', 'change:backward', 'change:lanes', 'overtaking',
        'overtaking:forward', 'overtaking:backward', 'turn:lanes',
        'turn:lanes:forward', 'turn:lanes:backward', 'junction', 'bus_bay',
        'parking:restriction'}
for side in ('left', 'right', 'both'):
    keys.update({f'marking:{side}', f'marking:{side}:colour',
                 f'parking:{side}:restriction', f'parking:{side}:restriction:conditional',
                 f'parking:{side}', f'bus_bay:{side}'})
roads = {r['id'] for r in json.loads((root / 'data.json').read_text())['roads']}
ways = {}
for id, tags, _ in json.loads((root / 'raw.json').read_text()):
    if id not in roads:
        continue
    use = {key: tags[key] for key in sorted(keys) if key in tags}
    if tags.get('oneway') == '-1':
        for stem in ('marking', 'parking', 'bus_bay'):
            for tail in ('', ':colour', ':restriction', ':restriction:conditional'):
                left, right = f'{stem}:left{tail}', f'{stem}:right{tail}'
                a, b = use.pop(left, None), use.pop(right, None)
                if a is not None:
                    use[right] = a
                if b is not None:
                    use[left] = b
        if use.get('bus_bay') in ('left', 'right'):
            use['bus_bay'] = 'right' if use['bus_bay'] == 'left' else 'left'
        if 'turn:lanes:backward' in use:
            use['turn:lanes'] = use.pop('turn:lanes:backward')
    if use:
        ways[id] = use

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / 'priority.json'
    subprocess.run(['ogr2ogr', '-f', 'GeoJSON', path, root / 'hk.pbf',
                    '-dialect', 'SQLite', '-sql',
                    "SELECT highway, other_tags, geometry FROM points WHERE highway IN ('stop','give_way')",
                    '-spat', '114.11', '22.21', '114.26', '22.34'], check=True)
    nodes = []
    for row in json.loads(path.read_text())['features']:
        lon, lat = row['geometry']['coordinates']
        tags = row['properties']['other_tags'] or ''
        if '"road_marking"=>"no"' in tags:
            continue
        x, z = round((lon - 114.17) * 103034, 2), round((22.31 - lat) * 110740, 2)
        direction = 0
        if any(f'"{key}"=>"forward"' in tags for key in ('direction', 'give_way:direction', 'stop:direction')):
            direction = 1
        if any(f'"{key}"=>"backward"' in tags for key in ('direction', 'give_way:direction', 'stop:direction')):
            direction = -1
        nodes.append([x, z, row['properties']['highway'], direction])

(root / 'road-marking-tags.json').write_text(json.dumps({'ways': ways, 'nodes': nodes}, separators=(',', ':')) + '\n')
print(len(ways), 'tagged ways and', len(nodes), 'priority nodes')
