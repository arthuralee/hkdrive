"""Generate the eastern mainland scenery from the local OSM way extract."""

import json
import re
from pathlib import Path
import osmium
from shapely import LineString, Point, Polygon, STRtree, box, make_valid, prepare, unary_union
from shapely.ops import polygonize, substring

ROOT = Path(__file__).resolve().parents[1]
SIZE = 700


def parts(geometry):
    if geometry.geom_type == 'Polygon':
        if geometry.area > 2:
            yield geometry
    elif hasattr(geometry, 'geoms'):
        for part in geometry.geoms:
            yield from parts(part)


def ring(coords):
    return [[round(x, 1), round(z, 1)] for x, z in list(coords)[:-1]]


def rings(poly):
    return [ring(edge.coords) for edge in (poly.exterior, *poly.interiors)]


def number(value, fallback):
    match = re.match(r'^\d+(?:\.\d+)?', value or '')
    return float(match[0]) if match else fallback


def eastern_ways():
    ways = osmium.FileProcessor(ROOT / 'hk.pbf').with_locations().with_filter(
        osmium.filter.EntityFilter(osmium.osm.WAY))
    for way in ways:
        if len(way.nodes) < 2:
            continue
        start = way.nodes[0]
        if not start.location.valid() or not (114.191 < start.lon < 114.262 and 22.282 < start.lat < 22.339):
            continue
        tags = dict(way.tags)
        if not any(key in tags for key in ('highway','building','natural','landuse','leisure')):
            continue
        points = [(round((node.lon - 114.17) * 103034, 2), round((22.31 - node.lat) * 110740, 2))
                  for node in way.nodes if node.location.valid()]
        if len(points) >= 2:
            yield way.id, tags, points


def main():
    raw = json.loads((ROOT / 'raw.json').read_bytes())
    data = json.loads((ROOT / 'data.json').read_bytes())
    frame = box(-6000, -2900, 9250, 10800)
    shore = unary_union([frame.boundary, *(LineString(p) for _, tags, p in raw if tags.get('natural') == 'coastline')])
    mainland = next(p for p in polygonize(shore) if p.contains(Point(0, 0)))
    east = mainland.intersection(box(2360, -2900, 9250, 2800)).simplify(.65, preserve_topology=True)

    drives = []
    portals = []
    buildings = []
    streets = []
    parks = []
    deck_ids = set()
    for road in data['roads']:
        if road.get('deck'):
            deck_ids.add(road['id'])
        line = LineString(road['p'])
        if not road['tunnel'] and line.intersects(east):
            drives.append(line.buffer(road['w'] / 2 + 1.35, quad_segs=2))
        for i, portal in enumerate(road.get('portals', [])):
            end = portal.get('end', i)
            x, z = road['p'][-1 if end else 0]
            if not east.covers(Point(x, z)):
                continue
            section = LineString(road['p'][::-1] if end else road['p'])
            portals.append(substring(section, 0, 29).buffer(road['w'] / 2 + .7, cap_style='flat'))
    portal_clearance = unary_union(portals)
    east = east.difference(portal_clearance)
    driving = unary_union(drives).simplify(.24)
    local = driving.buffer(650).intersection(east)
    for geometry in (driving, east, local):
        prepare(geometry)
    for way, tags, points in eastern_ways():
        category = tags.get('highway')
        if category in ('motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'motorway_link', 'trunk_link',
                        'primary_link', 'secondary_link', 'tertiary_link', 'residential', 'unclassified', 'service'):
            if way in deck_ids or tags.get('tunnel', 'no') != 'no' or tags.get('location') == 'underground' or tags.get('bridge', 'no') != 'no':
                continue
            line = LineString(points)
            if local.intersects(line):
                width = number(tags.get('width'), number(tags.get('lanes'), 2 if category != 'service' else 1) * 3.2)
                streets.append(line.buffer(max(2.9, min(20, width)) / 2, quad_segs=2))
        if len(points) < 4 or points[0] != points[-1]:
            continue
        if tags.get('natural') in ('wood','grassland','scrub') or tags.get('landuse') in ('grass','forest') or tags.get('leisure') in ('park','pitch'):
            polygon = make_valid(Polygon(points))
            if local.intersects(polygon):
                parks.append(polygon)
        building = tags.get('building')
        if not building or building in ('no','roof','construction','bridge','shelter','carport') or tags.get('location') == 'underground':
            continue
        footprint = make_valid(Polygon(points))
        if footprint.area < 32 or not local.intersects(footprint):
            continue
        height = number(tags.get('height'), number(tags.get('building:levels'), 0) * 3.2)
        if not height:
            height = (6 + way % 8) if footprint.area < 95 else (13 + way % 24)
        for poly in parts(footprint.intersection(east).difference(driving).simplify(.55)):
            if poly.area > 22:
                buildings.append((poly, round(max(3, min(190, height)),1), way % 7))

    pavement = unary_union(streets).intersection(east).simplify(.4)
    green = unary_union(parks).intersection(east).difference(pavement).simplify(.7)
    shapes = [b[0] for b in buildings]
    lookup = STRtree(shapes)
    tiles = []
    for x in range(2100, 9250, SIZE):
        for z in range(-3500, 2800, SIZE):
            sector = box(x,z,x+SIZE,z+SIZE)
            land = east.intersection(sector)
            if land.area < 5:
                continue
            # Assign each complete building to one tile. Refrain from clipping
            # façades at the tile boundary to avoid vertical seams.
            blocks = []
            for k in lookup.query(sector, predicate='intersects'):
                poly, h, style = buildings[k]
                p = poly.representative_point()
                if x <= p.x < x+SIZE and z <= p.y < z+SIZE:
                    blocks.append([rings(poly),h,style])
            layers = [[rings(p) for p in parts(g)] for g in [land,pavement.intersection(sector),green.intersection(sector)]]
            tiles.append([x,z,*layers,blocks])
    output = ROOT / 'east-land.js'
    temporary = output.with_suffix('.tmp')
    temporary.write_text('// Generated from local OpenStreetMap coastline, roads and buildings by tools/east_context.py.\n'
                         'export const eastTiles='+json.dumps(tiles, separators=(',',':'))+'\n')
    temporary.replace(output)
    print(f'{len(tiles)} eastern scenery tiles with {len(buildings)} mapped buildings')


if __name__ == '__main__':
    main()
