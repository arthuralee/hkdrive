# Run via node lane-surfaces.mjs after a map update. Requires Shapely 2.
import sys, json, gzip
from pathlib import Path
from shapely import Polygon, box, union_all, set_precision, get_parts
from shapely.geometry.polygon import orient
wedges=json.load(sys.stdin)
out=Path('lane-paving')
out.mkdir(exist_ok=True)
def pack(data):
    return gzip.compress(json.dumps(data,separators=(',',':')).encode(),compresslevel=7,mtime=0)
def read(path):
    return json.loads(gzip.decompress(path.read_bytes()))
def polys(g):
    if g.geom_type=='Polygon':
        if g.area>.001:
            yield orient(g,sign=-1)
    elif hasattr(g,'geoms'):
        for sub in g.geoms:
            yield from polys(sub)
def shape(m):
    items=[]
    for shell,*holes in m:
        if len(shell)<3:continue
        p=Polygon(shell,[h for h in holes if len(h)>2])
        if not p.is_valid:p=p.buffer(0)
        items.append(set_precision(p,.001))
    return union_all(items)
def ring(r):
    return [[round(x,3),round(y,3)] for x,y in list(r.coords)[:-1]]
def key(x,z):
    return str(int(x//200+1000*(z//200)))
def patch(tile):
    x,z=tile[:2]
    groups=wedges.get(key(x,z))
    if not groups:return False
    cut=shape(groups).intersection(box(x,z,x+200,z+200))
    if cut.area<.001:return False
    for i in [2,3,4]:
        g=shape(tile[i])
        new=g.union(cut) if i==3 else g.difference(cut)
        tile[i]=[[ring(p.exterior)]+[ring(h) for h in p.interiors] for p in polys(new)]
    return True
# A smoothed approach can move outside the original kerb polygon.
# Sweep the full lane footprint around the Hung Hing landing bend.
from shapely import LineString
def landing(road):
    pts=road['p'][-5:]
    lane=LineString(pts).buffer(road['w']/2+.32,cap_style='flat',join_style='round')
    for poly in polys(lane):
        x,z=pts[-1]
        wedges.setdefault(key(x,z),[]).append([ring(poly.exterior)])
landing(next(r for r in json.load(open('data.json'))['roads'] if r['id']==1042098522))
service_only='--argyle' in sys.argv
core=read(out/'chunks.bin') if service_only else json.load(open('data.json'))['chunks']
n=sum(map(patch,core))
(out/'chunks.bin').write_bytes(pack(core))
if service_only: sys.exit(0)
base=Path('regional')
index=read(base/'regional-tiles.bin')
print('Paved core tiles',n,flush=True)
for page in range(index['count']):
    name=f'surface-{page}.bin'
    src=(base/name).read_bytes()
    result=bytearray()
    count=0
    for entry in index['entries']:
        x,z,k,p,l=entry
        if k!=page:continue
        data=src[p:p+l]
        if key(x,z) in wedges:
            tile=json.loads(gzip.decompress(data))
            if patch(tile):
                count+=1
                data=pack(tile)
        entry[3:5]=[len(result),len(data)]
        result.extend(data)
    (out/name).write_bytes(result)
    print('Paved regional tiles',count,flush=True)
(out/'regional-tiles.bin').write_bytes(pack(index))
