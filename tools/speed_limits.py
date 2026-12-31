"""Match TD SPEED_LIMIT.kmz to the shipped road geometry. Offline only."""
import json, gzip, sys, collections, zipfile, xml.etree.ElementTree as ET
import shapely as sh
import numpy as np

def source(kmz):
    xml=ET.fromstring(zipfile.ZipFile(kmz).read('doc.kml'))
    lines=[]
    for pm in xml.findall('.//{*}Placemark'):
        kmh=int(pm.findtext('{*}name').split()[0])
        for coords in pm.findall('.//{*}coordinates'):
            points=[]
            for v in coords.text.split():
                lon,lat,*_=map(float,v.split(','))
                points.append(((lon-114.17)*103034,(22.31-lat)*110740))
            for a,b in zip(points,points[1:]):
                if a!=b: lines.append((*a,*b,kmh))
    return np.array(lines)

def tags(path):
    import osmium
    return {str(w.id):dict(w.tags) for w in osmium.FileProcessor(path,osmium.osm.WAY)
            if 'highway' in w.tags and 'maxspeed' in w.tags}

def unit(delta):
    return delta/np.maximum(.00001,np.linalg.norm(delta,axis=1))[:,None]

def match(roads,td):
    # Sample at most 8 m apart. Only accept parallel centre lines, filtering
    # out roads that cross under a motorway, and parallel slip roads.
    p=[]; ends=[]
    for r in roads:
        xy=np.asarray(r['p'])[:,:2]
        a,b=xy[:-1],xy[1:]
        length=np.linalg.norm(b-a,axis=1)
        count=np.maximum(1,np.ceil(length/8).astype(int))
        n=count.sum()
        t=(np.arange(n)+.5-np.repeat(np.cumsum(count)-count,count))/np.repeat(count,count)
        p.append(np.column_stack([np.repeat(a,count,axis=0)+np.repeat(b-a,count,axis=0)*t[:,None],
                                  np.repeat(unit(b-a),count,axis=0),np.repeat(length/count,count)]))
        ends.append(n)
    pts=np.concatenate(p)
    geom=sh.linestrings(td[:,:4].reshape(-1,2,2))
    tree=sh.STRtree(geom)
    vectors=unit(td[:,2:4]-td[:,:2])
    limits=np.zeros(len(pts),int)
    for k in range(0,len(pts),40000):
        chunk=pts[k:k+40000]
        xy=sh.points(chunk[:,:2])
        i,j=tree.query(xy,predicate='dwithin',distance=6)
        dot=np.abs((chunk[i,2:4]*vectors[j]).sum(axis=1))
        dist=sh.distance(xy[i],geom[j])
        ok=(dot>.97)&(dist<5)
        score=dist+75*(1-dot)
        order=np.argsort(score[ok])[::-1]
        limits[k+i[ok][order]]=td[j[ok][order],4]
    offsets=np.r_[0,np.cumsum(ends)]
    for r,start,end in zip(roads,offsets,offsets[1:]):
        weights=np.bincount(limits[start:end],weights=pts[start:end,4])
        yield r,weights

roads=sum([json.load(gzip.open('dist/'+f+'.bin'))['roads'] for f in ['kowloon','regional-roads']],[])
osm=tags(sys.argv[2])
# OSM ways may be clipped into multiple pieces at the regional boundary.
# Use the dominant length across those pieces, not the last one loaded.
by_id=collections.defaultdict(collections.Counter)
for r,w in match(roads,source(sys.argv[1])):
    for i in np.flatnonzero(w):
        by_id[r['id']][int(i)]+=w[i]

stats=collections.Counter()
speeds=collections.defaultdict(set)
seen=set()
for r in roads:
    key=r['id']
    if key in seen: continue
    seen.add(key)
    votes=by_id[key]
    kmh,length=votes.most_common(1)[0]
    total=sum(votes.values())
    info=osm.get(str(key),{})
    tag=info.get('maxspeed','')
    signed=int(tag) if tag.isdigit() and 5<=int(tag)<=110 else 0
    # TD maps non-default limits. A 2D line can also cover streets under
    # flyovers. Never transfer a high limit to a parallel ramp, lower-class
    # street or surface road beneath a fast deck from proximity alone.
    main=r['kind'] in ('trunk','motorway')
    primary=r['kind']=='primary' and kmh==70 and r['en'] not in ('Connaught Road Central','Kwai Chung Road')
    use_td=kmh and length>=.65*total and (kmh<=30 or kmh==signed or main or primary)
    if signed and signed<=50 and kmh>signed: use_td=False
    if info.get('maxspeed:temporary')=='yes': use_td=False
    if use_td:
        speed,source_name=kmh,'TD'
    elif signed:
        speed,source_name=signed,'OSM'
    else:
        speed,source_name=50,'default'
    if speed!=50: speeds[speed].add(key)
    stats[source_name]+=total
print('Carriageway km by source', {k:round(v/1000,1) for k,v in stats.items()})
print('Non-default way IDs by km/h', {s:len(ids) for s,ids in sorted(speeds.items())})
with open('speed-zones.json','w') as f:
    json.dump({s:sorted(ids) for s,ids in sorted(speeds.items())},f,separators=(',',':'))
    f.write('\n')
