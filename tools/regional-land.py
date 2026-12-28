"""Build regional ground and atlas coastlines from a Hong Kong OSM PBF extract.

Usage: python tools/regional-land.py /path/to/hk.pbf [../land.json]
Requires pyosmium and Shapely 2.
"""

import argparse
import json
from pathlib import Path

import osmium
from shapely import (
    LineString, Point, box, clip_by_rect, difference, from_wkb, get_parts,
    intersection, line_merge, make_valid, prepare, set_precision, transform, unary_union,
)
from shapely.ops import polygonize


ROOT = Path(__file__).resolve().parents[1]
BOUNDS = (-36000, -27500, 26000, 13000)
TILE = 400
PRECISION = .1
HK_BOUNDARY = 913110
LEGACY_KOWLOON = box(-1610, -2800, 2400, 2210)
LEGACY_ISLANDS = box(-5600, -2800, 9200, 10800)
HONG_KONG_ISLAND = Point(0, 3650)
AP_LEI_CHAU = Point(-1500, 8000)
KOWLOON = Point(0, 0)


def project(lon, lat):
    return (lon - 114.17) * 103034, (22.31 - lat) * 110740


def polygons(geometry, minimum=0):
    if geometry.geom_type == 'Polygon':
        if geometry.area > minimum:
            yield geometry
    elif hasattr(geometry, 'geoms'):
        for part in geometry.geoms:
            yield from polygons(part, minimum)


def boundary_ways(path):
    for relation in osmium.FileProcessor(path, osmium.osm.RELATION):
        if relation.id == HK_BOUNDARY:
            return {m.ref for m in relation.members if m.type == 'w' and m.role == 'outer'}
    raise ValueError('Missing the Hong Kong territorial boundary relation')


def coastlines(path):
    border_ids = boundary_ways(path)
    border, shore = [], []
    ways = osmium.FileProcessor(path).with_locations().with_filter(
        osmium.filter.EntityFilter(osmium.osm.WAY))
    for way in ways:
        coast = way.tags.get('natural') == 'coastline'
        if not coast and way.id not in border_ids:
            continue
        if len(way.nodes) < 2 or any(not n.location.valid() for n in way.nodes):
            continue
        line = LineString([project(n.lon, n.lat) for n in way.nodes])
        if coast:
            shore.append(line)
        if way.id in border_ids:
            border.append(line)
    territory = unary_union(list(polygonize(unary_union(border))))
    if not territory.covers(KOWLOON):
        raise ValueError('Incomplete Hong Kong territorial boundary')

    chains = get_parts(line_merge(unary_union(shore)))
    mainland = max((line for line in chains if not line.is_ring), key=lambda line: line.length)
    # The mainland shore continues into Shenzhen and ends well outside Hong Kong.
    # Close its two north-facing ends beyond the game bounds before clipping to
    # the OSM territory. Closing directly across the endpoints cuts off border land.
    a, b = mainland.coords[0], mainland.coords[-1]
    north = BOUNDS[1] - 5000
    closure = LineString([a, (a[0], north), (b[0], north), b])
    mainland = next(poly for poly in polygonize(unary_union([mainland, closure])) if poly.covers(KOWLOON))
    islands = [
        poly for poly in polygonize([line for line in chains if line.is_ring])
        if poly.area > 4 and territory.intersects(poly)
    ]
    return mainland, islands, territory


def area_type(tags):
    natural = tags.get('natural')
    landuse = tags.get('landuse')
    leisure = tags.get('leisure')
    if (natural == 'water' and tags.get('water') not in ('sea', 'ocean', 'bay')
            or landuse in ('reservoir', 'basin') or tags.get('waterway') == 'riverbank'):
        return 'water'
    if (natural in ('wood', 'scrub', 'grassland', 'heath', 'wetland', 'tree_row', 'bare_rock')
            or landuse in ('forest', 'grass', 'meadow', 'orchard', 'farmland', 'cemetery', 'village_green')
            or leisure in ('park', 'garden', 'nature_reserve', 'golf_course')):
        return 'green'
    if tags.get('boundary') == 'national_park' and 'Country Park' in tags.get('name:en', ''):
        return 'country'
    if (landuse in ('residential', 'commercial', 'industrial', 'retail', 'railway', 'construction',
                    'port', 'depot', 'landfill', 'quarry')
            or tags.get('aeroway') == 'aerodrome'):
        return 'developed'
    return None


def mapped_areas(path, mask):
    layers = {k: [] for k in ('water', 'green', 'country', 'developed')}
    prepare(mask)
    factory = osmium.geom.WKBFactory()
    areas = osmium.FileProcessor(path).with_areas().with_filter(
        osmium.filter.EntityFilter(osmium.osm.AREA))
    for area in areas:
        kind = area_type(area.tags)
        if kind is None:
            continue
        try:
            wkb = factory.create_multipolygon(area)
        except (RuntimeError, ValueError):
            continue
        source = from_wkb(wkb)
        poly = transform(source, project, interleaved=False)
        if poly.area < 20 or not mask.intersects(poly):
            continue
        layers[kind].extend(polygons(make_valid(poly).simplify(1.2 if kind == 'water' else 2.4), 20))
    return {kind: unary_union(parts) for kind, parts in layers.items()}


def encode_ring(line):
    return [[round(x, 1), round(z, 1)] for x, z in list(line.coords)[:-1]]


def encode(geom):
    return [
        [encode_ring(poly.exterior), *(encode_ring(hole) for hole in poly.interiors)]
        for poly in polygons(geom, .05)
    ]


def polygonal(geom):
    if geom.geom_type in ('Polygon', 'MultiPolygon'):
        return geom
    return unary_union(list(polygons(geom)), grid_size=PRECISION)


def tiles(ground, vegetation):
    def partition(x, z, cols, rows, layers):
        if layers[0].is_empty:
            return
        if cols == rows == 1:
            land, cover = [polygonal(make_valid(layer)) for layer in layers]
            green = intersection(land, cover, grid_size=PRECISION)
            land_polys = encode(difference(land, polygonal(green), grid_size=PRECISION))
            green_polys = encode(green)
            if land_polys or green_polys:
                yield [x, z, land_polys, green_polys]
            return
        if cols >= rows:
            half = cols // 2
            children = ((x, z, half, rows), (x + half * TILE, z, cols - half, rows))
        else:
            half = rows // 2
            children = ((x, z, cols, half), (x, z + half * TILE, cols, rows - half))
        for tx, tz, width, height in children:
            crop = [clip_by_rect(layer, tx, tz, tx + width * TILE, tz + height * TILE)
                    for layer in layers]
            yield from partition(tx, tz, width, height, crop)

    min_x, min_z, max_x, max_z = BOUNDS
    x, z = min_x // TILE * TILE, min_z // TILE * TILE
    cols = (max_x - x + TILE - 1) // TILE
    rows = (max_z - z + TILE - 1) // TILE
    return partition(x, z, cols, rows, [ground, vegetation])


def build(path):
    mainland, islands, territory = coastlines(path)
    coast = unary_union([mainland, *islands]).intersection(territory).intersection(box(*BOUNDS))
    coast = set_precision(coast.simplify(.85), PRECISION)
    areas = mapped_areas(path, coast)
    shoreline = polygonal(difference(coast, areas['water'], grid_size=PRECISION))
    atlas = encode(set_precision(shoreline.simplify(4), PRECISION))
    old_islands = [poly.intersection(LEGACY_ISLANDS) for poly in islands
                   if poly.covers(HONG_KONG_ISLAND) or poly.covers(AP_LEI_CHAU)]
    if len(old_islands) != 2:
        raise ValueError('Missing Hong Kong Island or Ap Lei Chau coastline')
    legacy = unary_union([LEGACY_KOWLOON, *old_islands])
    ground = polygonal(difference(shoreline, legacy, grid_size=PRECISION))
    # Explicitly mapped parks and fields can sit inside residential land use,
    # while the broader country-park layer stops at mapped development.
    vegetation = areas['green'].union(areas['country'].difference(areas['developed']))
    return {'regionalLand': atlas, 'terrain': list(tiles(ground, polygonal(vegetation)))}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('extract', type=Path)
    parser.add_argument('output', type=Path, nargs='?', default=ROOT.parent / 'land.json')
    args = parser.parse_args()
    data = build(args.extract)
    temporary = args.output.with_suffix('.tmp')
    temporary.write_text(json.dumps(data, separators=(',', ':')), encoding='utf-8')
    temporary.replace(args.output)
    print(f"Wrote {len(data['regionalLand'])} atlas polygons and {len(data['terrain'])} terrain tiles")


if __name__ == '__main__':
    main()
