"""Repair OSM continuations lost at the raw tile cut, in the harbour clip
and by the service-road filter. bridge-links.json contains the original
hk.pbf way tags and coordinates projected as in extract.py (OSM, ODbL).
"""
import json, math, sys
from pathlib import Path
import numpy as np
import shapely as sh
from shapely.ops import split
from flyover_vertical import Terrain

def restore(data,terrain):
    source=json.loads(Path(__file__).with_name('bridge-links.json').read_text())
    roads=data['roads']
    elevations={tuple(p):y for r in roads if r.get('deck') for p,y in zip(r['p'],r['y'])}
    for r in roads:
        if not r.get('deck'):
            for p in r['p']:elevations[tuple(p)]=terrain.height(*p)
    current={r['id']:r for r in roads}
    # Interpolate only between known connection elevations, respecting
    # intermediate intersections on each centreline.
    for group in [[925402156],[925402161,1247688833],[1120037540],
                  [33619981,442610592,1382980366],[102821130,102821061],
                  [451889073],[25604775]]:
        path=[];parts=[]
        for way in group:
            tags,pts=source[str(way)]
            if path:assert path[-1]==pts[0]
            else:path.append(pts[0])
            start=len(path)-1
            for a,b in zip(pts,pts[1:]):
                n=math.ceil(math.dist(a,b)/7)
                path.extend([[round(x+(y-x)*j/n,3) for x,y in zip(a,b)] for j in range(1,n)])
                path.append(b)
            parts.append((way,tags,start,len(path)))
        d=np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(path,path[1:])])]
        controls=[(s,elevations[tuple(p)]) for p,s in zip(path,d) if tuple(p) in elevations]
        assert controls[0][0]==0 and controls[-1][0]==d[-1]
        line=np.interp(d,*zip(*controls))
        for way,tags,a,b in parts:
            r=current.get(way)
            if not r:
                name=tags.get('name:en','')
                lanes=int(tags.get('lanes',1))
                r=dict(id=way,kind=tags['highway'],one=tags.get('oneway')=='yes',
                       en=name,zh=tags.get('name:zh',''),name=name,tunnel=False,
                       lanes=lanes,w=round(lanes*3.3+.44,2))
                roads.append(r)
            r.update(p=path[a:b],deck=max(1,int(tags.get('layer','1'))),y=np.round(line[a:b],3).tolist())
            if not tags.get('bridge'):r['ramp']=True
    return data

def pieces(poly):
    # The game accepts simple exterior rings. A road through a podium
    # creates a hole. Split through it instead of filling it back in.
    for g in sh.get_parts(poly):
        if g.geom_type!='Polygon' or g.area<10:continue
        if not g.interiors:
            yield g
            continue
        x=sh.Polygon(g.interiors[0]).representative_point().x
        _,lo,_,hi=g.bounds
        yield from pieces(split(g,sh.LineString([(x,lo-1),(x,hi+1)])))

def clear(data):
    source=json.loads(Path(__file__).with_name('bridge-links.json').read_text())
    corridors=[]
    for r in data['roads']:
        if not r.get('deck'):continue
        # Include protruding shop fronts at the Hung Hom podium and
        # the approach parapets, keeping unrelated frontages intact.
        pad=1.9 if r['en']=='Metropolis Drive' or str(r['id']) in source else .88
        corridors.append(sh.LineString(r['p']).buffer(r['w']/2+pad,quad_segs=4))
    union=sh.union_all(corridors)
    sh.prepare(union)
    blocks=[]
    for b in data['buildings']:
        g=sh.Polygon(b['p'])
        if not sh.intersects(union,g):
            blocks.append(b)
            continue
        for part in pieces(g.buffer(0).difference(union)):
            blocks.append(dict(b,p=[[round(x,3),round(z,3)] for x,z in list(part.exterior.coords)[:-1]]))
    data['buildings']=blocks
    data['trees']=[p for p in data['trees'] if not sh.contains_xy(union,*p)]

if __name__=='__main__':
    d=restore(json.loads(Path('data.json').read_bytes()),Terrain(Path('terrain.bin').read_bytes()))
    clear(d)
    Path(sys.argv[1] if len(sys.argv)>1 else 'data.json').write_text(json.dumps(d,separators=(',',':'),ensure_ascii=False))
