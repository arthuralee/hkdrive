"""Rebuild after final road geometry. Run from the site root with the directory
of WGS84 inventory CSVs as argument. Requires osmium, Shapely 2 and numpy."""
import csv, gzip, json, math, random, re, subprocess, sys
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np
import osmium
import shapely as sh
from shapely import Polygon, LineString, Point
from shapely.affinity import affine_transform

source_dir = Path(sys.argv[1])
data = json.loads(Path('data.json').read_text())
rng = random.Random(8219)
candidates = []


def xy(lon, lat):
    return round((float(lon)-114.17)*103034, 1), round((22.31-float(lat))*110740, 1)


def number(v):
    m = re.match(r'^\d+(?:\.\d+)?', v or '')
    return float(m[0]) if m else 0


def species(name, default):
    if re.match(r'Archontophoenix|Roystonea|Phoenix |Caryota|Cocos |Livistona|Areca |Dypsis|Washingtonia|Veitchia|Wodyetia|Trachycarpus|Palm', name, re.I):
        return 'palm'
    if re.match(r'Ficus (microcarpa|benjamina|virens|elastica|benghalensis|altissima)|Chinese banyan', name, re.I):
        return 'banyan'
    return default


def add(source, x, z, style, h=0, spread=0, dbh=0):
    # Missing survey dimensions are estimates. Clamp extreme measurements
    # so a single outlier cannot engulf a block.
    if h <= 0:
        low, high = {'banyan':(10,15), 'park':(6,12), 'street':(5,9),
                     'palm':(7,11), 'wood':(7,14)}[style]
        h = rng.uniform(low, high)
    row = [round(x,1), round(z,1), round(max(2.2,min(h,21)),1), style]
    if spread or dbh:
        row.extend([min(22,spread), min(1250,dbh)])
    candidates.append((source,row))


def rows(file):
    with gzip.open(source_dir/(file+'.gz'),'rt',encoding='utf-8-sig') as f:
        yield from csv.DictReader(f)


names = {r['code']:r['name'] for r in rows('hyd_species.csv')}
for r in rows('hyd_trees.csv'):
    add('HyD', *xy(r['longitude'],r['latitude']), species(names.get(r['SPEC_TYPE'],''),'street'),
        number(r['HEIGHT']), int(number(r['SPREAD'])), int(number(r['DBH'])))

nodes = osmium.FileProcessor('hk.pbf',osmium.osm.NODE).with_filter(osmium.filter.TagFilter(('natural','tree')))
for n in nodes:
    x,z = xy(n.location.lon,n.location.lat)
    if -5550<x<9250 and -2800<z<10500:
        add('OSM',x,z,species(n.tags.get('species',''),'street'),number(n.tags.get('height')),
            number(n.tags.get('diameter_crown')),int(number(n.tags.get('diameter'))))

for r in rows('urban.csv'):
    add(r['source'], *xy(r['longitude'],r['latitude']), species(r['species'],
        'park' if r['source']=='LCSD' or r['tree_type']=='OVT' else 'street'))

photos = json.loads(subprocess.check_output(['node','tools/tree_stops.mjs']))
for road,x,z,h,style in photos:
    add('photo',x,z,style,h)

# Approximate individual stems only within actual mapped rows and
# woodland/park polygons. Never infer a planting strip from road class.
exclusions = []
for i,t,p in json.load(open('raw.json')):
    if t.get('natural')=='tree_row':
        line = LineString(p)
        d = .5
        while d <= line.length:
            point = line.interpolate(d)
            # The Whampoa Garden photo shows palms on the planted edge.
            form = 'palm' if i in (963555534,963555535,963555536) else 'street'
            add('row',point.x,point.y,species(t.get('species',''),form),number(t.get('height')))
            d += rng.uniform(6.5,11.5)
    if len(p)<4 or p[0]!=p[-1]:
        continue
    if t.get('leisure') in ('pitch','playground','track','swimming_pool','stadium') or t.get('natural')=='water':
        exclusions.append(Polygon(p).buffer(0))
        continue
    if t.get('leisure') not in ('park','garden'):
        continue
    poly = Polygon(p).buffer(0)
    if poly.is_empty:
        continue
    x,z,X,Z = poly.bounds
    size = (X-x)*(Z-z)
    count = int(min(size/285, 70000))
    xs = np.array([rng.uniform(x,X) for _ in range(count)])
    zs = np.array([rng.uniform(z,Z) for _ in range(count)])
    for j in np.flatnonzero(sh.contains_xy(poly,xs,zs)):
        add('park', xs[j],zs[j], 'park')

# A tree exactly on the kerb can land on asphalt when the game's
# carriageway width differs from the map. Fit those stems to the same
# verge, with at most 1.6 m of correction, then retest all obstacles.
roads = [r for r in data['roads'] if not r['tunnel']]
lines = [LineString(r['p']) for r in roads]
widths = np.array([r['w']/2 for r in roads])
road_index = sh.STRtree(lines)
positions = sh.points([p[:2] for _,p in candidates])
a,b = road_index.query(positions,predicate='dwithin',distance=13)
dist = sh.distance(positions[a],road_index.geometries[b])
margins = dist-widths[b]
select = (margins<1.2) & (margins>=-.1)
for j,k,m in zip(a[select],b[select],margins[select]):
    src,stem = candidates[j]
    if src in ('park','HyD'):
        continue
    x,z = positions[j].coords[0]
    line = lines[k]
    q = line.interpolate(line.project(positions[j]))
    scale = (widths[k]+1.48)/(m+widths[k])
    stem[:2] = [round(q.x+(x-q.x)*scale,1),round(q.y+(z-q.y)*scale,1)]

# Whole OSM areas include the inner rings and multipolygon relations
# omitted from the street extractor. Vary canopy density with distance
# from the playable corridors, preserving unwooded slopes and rock.
factory = osmium.geom.WKBFactory()
areas = osmium.FileProcessor('hk.pbf').with_areas().with_filter(osmium.filter.EntityFilter(osmium.osm.AREA))
frame = sh.box(114.1137,22.212,114.26,22.3362)
for area in areas:
    if area.tags.get('natural')!='wood' and area.tags.get('landuse')!='forest':
        continue
    try:
        poly = sh.from_wkb(factory.create_multipolygon(area))
    except RuntimeError:
        continue
    if not poly.intersects(frame):
        continue
    poly = affine_transform(poly,[103034,0,0,-110740,-114.17*103034,22.31*110740])
    for part in sh.get_parts(poly):
        x,z,X,Z = part.bounds
        count = int(min((X-x)*(Z-z)/75,200000))
        if not count:
            continue
        xs = np.array([rng.uniform(x,X) for _ in range(count)])
        zs = np.array([rng.uniform(z,Z) for _ in range(count)])
        mask = sh.contains_xy(part,xs,zs)
        points = sh.points(xs[mask],zs[mask])
        j,k = road_index.query_nearest(points,max_distance=170,all_matches=False)
        for n,dist in zip(j,sh.distance(points[j],road_index.geometries[k])):
            if dist < 56 or rng.random() < (0.45 if dist<110 else .18):
                add('wood',*points[n].coords[0],'wood')

# Index the stems, not the polygons, so the clearance tests work on the
# final rendered road widths, including every deck, slip and portal.
coords = np.array([p[:2] for _,p in candidates])
index = sh.STRtree(sh.points(coords))
sources = np.array([s for s,p in candidates])
ok = np.zeros(len(candidates),dtype=bool)
dry, paved, buildings = [], [], []
for x,z,land,streets,_ in data['chunks']:
    dry.extend(land)
    paved.extend(streets)
for x,z,land,streets,_,blocks in json.loads(Path('east-land.js').read_text().split('eastTiles=')[1]):
    dry.extend(land)
    paved.extend(streets)
    buildings.extend(Polygon(p[0],p[1:]) for p,h,k in blocks)
buildings.extend(Polygon(b['p']) for b in data['buildings'])
ok[index.query([Polygon(p[0],p[1:]) for p in dry],predicate='intersects')[1]] = True


def clear(shapes, distance):
    ok[index.query(shapes,predicate='dwithin',distance=distance)[1]] = False


clear([Polygon(p[0],p[1:]) for p in paved],.85)
clear(buildings,1.1)
clear(exclusions,.6)
clear([LineString(t['p']) for t in data['tracks']],2.2)
clear([Point(b['x'],b['z']) for b in data['busStops']+data['exits']],2.5)
clear([Point(x,z) for x,z,*_ in data['tramStops']],4)
clear([LineString(b['p']) for b in data['bridges']],[b['width']/2+1.35 for b in data['bridges']])
edge = np.full(len(candidates), np.inf)
a,b = index.query(lines,predicate='dwithin',distance=widths+13)
np.minimum.at(edge,b,sh.distance(np.take(np.asarray(lines,dtype=object),a),index.geometries[b])-widths[a])
ok &= edge >= np.where(sources=='park',8,np.where(sources=='wood',4.5,1.2))
# Do not stream isolated forest points beyond the game's scenery radius.
visible = np.zeros(len(ok),bool)
visible[index.query(lines,predicate='dwithin',distance=235)[1]] = True
ok &= visible
for r in data['roads']:
    if r.get('bore'):
        clear([Point(r['p'][0]),Point(r['p'][-1])],r['w']/2+3.5)

out, grids, counts = [], defaultdict(list), Counter()
for i in np.flatnonzero(ok):
    source, point = candidates[i]
    x,z,h,style,*dims = point
    # Taper low crowns beside a lane to reduce clipping into the driving view.
    if edge[i] < 10 and style!='palm':
        diameter = dims[0] if dims and dims[0] else h*{'street':.78,'park':1,'wood':.84,'banyan':1.32}[style]
        if h*{'street':.53,'park':.46,'wood':.37,'banyan':.43}[style] < 5:
            diameter = min(diameter,edge[i]*1.64)
        point[4:] = [round(diameter,1),dims[1] if dims else 0]
    cell_x,cell_z = math.floor(x/10), math.floor(z/10)
    radius = {'row':5,'photo':4,'park':9,'wood':5.2}.get(source,2.5)
    if any((x-X)**2+(z-Z)**2 < radius**2 for u in range(cell_x-1,cell_x+2)
           for v in range(cell_z-1,cell_z+2) for X,Z in grids.get((u,v),())):
        continue
    grids[cell_x,cell_z].append((x,z))
    out.append(point)
    counts[source]+=1
print('Retained',len(out),counts,Counter(p[3] for p in out))
print('Within 6 m of a road', Counter(sources[ok & (edge<=6)]),'before merging')
for road,x,z,h,style in photos:
    if not any((x-X)**2+(z-Z)**2<.02 for X,Z in grids[math.floor(x/10),math.floor(z/10)]):
        print('Excluded',road,round(x,1),round(z,1))
data['trees'] = []
data['canopy'] = out
data['treeCounts'] = counts
Path('data.json').write_text(json.dumps(data,separators=(',',':'),ensure_ascii=False))
