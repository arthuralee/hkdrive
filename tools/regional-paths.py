"""Keep only mapped roadside footways on pavement. Run after regional-scenery.py."""
import gzip,json,math,osmium,sys
from functools import lru_cache
from shapely import LineString,Polygon,Point,STRtree,make_valid
from pathlib import Path
from collections import defaultdict
def load(name):return json.loads(gzip.decompress(Path('regional/regional-'+name+'.bin').read_bytes()))
roads=[r for r in load('roads')['roads'] if not r.get('tunnel')]
lines=[LineString(r['p']) for r in roads]
index=STRtree(lines)
buildings=STRtree([Polygon(b[0]) for b in load('buildings')])
tiles=load('tiles')
entries={(x,z):(p,start,length) for x,z,p,start,length in tiles['entries']}
pages=[Path('regional/surface-'+str(i)+'.bin').read_bytes() for i in range(tiles['count'])]
@lru_cache(maxsize=500)
def walks(key):
 p,a,n=entries[key]
 c=json.loads(gzip.decompress(pages[p][a:a+n]))
 return [make_valid(Polygon(v[0],v[1:])) for v in c[2]]
def original(x,z):
 return -1610<x<2400 and -2800<z<2210 or -5550<x<8550 and z>1700 and z<10500
candidates=defaultdict(list)
for line in open('../region-ways.ndjson'):
 i,t,pts=json.loads(line)
 if t.get('highway')!='footway' or t.get('footway') in ['traffic_island','crossing'] or t.get('layer','0')!='0' or t.get('access') in ('no','private','customers') or t.get('foot') in ('no','private') or t.get('level','0')!='0' or any(t.get(key,'no')!='no' for key in ('bridge','tunnel','indoor','area')):continue
 for (x,z),(X,Z) in zip(pts,pts[1:]):
  if original(x,z) or math.hypot(X-x,Z-z)<6:continue
  key=(math.floor(x/200)*200,math.floor(z/200)*200)
  if key not in entries or not(key[0]<X<key[0]+200 and key[1]<Z<key[1]+200):continue
  candidates[key].append([i,x,z,X,Z])
paths=[]
for key,items in candidates.items():
 for row in items:
  i,x,z,X,Z=row
  line=LineString([(x,z),(X,Z)])
  near=index.query(line,predicate='dwithin',distance=19)
  if not len(near):continue
  sides=set();street=False
  for j in near:
   r=roads[j];gap=line.distance(lines[j])-r['w']/2
   if gap<1:break
   if gap>9 or r.get('deck'):continue
   p=line.centroid;q=lines[j].interpolate(lines[j].project(p))
   sides.add((q.x-x)*(Z-z)>(q.y-z)*(X-x))
   if gap<6 and r['kind'] in ('residential','primary','secondary','tertiary','unclassified'):street=True
  else:
   if street and len(sides)==1 and not len(buildings.query(line,predicate='dwithin',distance=.55)):
    band=line.buffer(.46,quad_segs=2)
    if any(poly.contains(band) for poly in walks(key)):paths.append(row)
trees=[]
for n in osmium.FileProcessor(sys.argv[1],osmium.osm.NODE).with_filter(osmium.filter.TagFilter(('natural','tree'))):
 x,z=round((n.location.lon-114.17)*103034,1),round((22.31-n.location.lat)*110740,1)
 if original(x,z) or (math.floor(x/200)*200,math.floor(z/200)*200) not in entries:continue
 point=Point(x,z)
 if not len(index.query(point,predicate='dwithin',distance=120)):continue
 if any(point.distance(lines[j])<roads[j]['w']/2+1.4 for j in index.query(point,predicate='dwithin',distance=18)):continue
 if len(buildings.query(point,predicate='dwithin',distance=1.25)):continue
 try:h=max(3,min(22,float(n.tags.get('height','0')))) if 'height' in n.tags else 0
 except ValueError:h=0
 trees.append([x,z,h,'street'])
print(len(paths),'paths',len(trees),'trees')
Path('regional/regional-paths.bin').write_bytes(gzip.compress(json.dumps(dict(walkPaths=paths,canopy=trees),separators=(',',':')).encode(),mtime=0))
