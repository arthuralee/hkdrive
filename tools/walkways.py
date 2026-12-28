"""Extract surface pedestrian paths from the same Hong Kong OSM PBF as the streets.
Usage: python3 tools/walkways.py hk.pbf > paths.json
"""
import json, struct, sys, zlib
from itertools import accumulate

# Read just the DenseNodes and Ways records, without requiring native bindings.
def varint(buf, p):
    n = shift = 0
    while buf[p] >= 128:
        n |= (buf[p] & 127) << shift
        shift += 7
        p += 1
    return n | buf[p] << shift, p + 1

def fields(buf):
    p = 0
    while p < len(buf):
        k, p = varint(buf, p)
        tag, typ = k >> 3, k & 7
        if typ == 0:
            val, p = varint(buf, p)
        elif typ == 2:
            n, p = varint(buf, p)
            val, p = buf[p:p+n], p+n
        else:
            raise ValueError(typ)
        yield tag, val

def packed(buf, signed=False):
    p = 0
    while p < len(buf):
        v, p = varint(buf, p)
        yield (v >> 1) ^ -(v & 1) if signed else v

def delta(buf):
    return accumulate(packed(buf, True))

def blocks(f):
    while size := f.read(4):
        head = dict(fields(f.read(struct.unpack('>I', size)[0])))
        blob = f.read(head[3])
        if head[1] != b'OSMData':
            continue
        b = dict(fields(blob))
        block = list(fields(zlib.decompress(b[3]) if 3 in b else b[1]))
        meta = dict(block)
        assert meta.get(19, 0) == meta.get(20, 0) == 0
        strings = [v.decode() for k, v in fields(meta[1]) if k == 1]
        for tag, group in block:
            if tag == 2:
                yield strings, meta.get(17, 100)*1e-9, group

nodes, paths = {}, []
with open(sys.argv[1], 'rb') as f:
    for table, scale, group in blocks(f):
        for typ, data in fields(group):
            if typ == 2:
                d = dict(fields(data))
                for i, lat, lon in zip(delta(d[1]), delta(d[8]), delta(d[9])):
                    x, z = (lon*scale-114.17)*103034, (22.31-lat*scale)*110740
                    if -5800 < x < 9400 and -3000 < z < 11000:
                        nodes[i] = [round(x,2), round(z,2)]
            elif typ == 3:
                way = dict(fields(data))
                t = {table[k]: table[v] for k,v in zip(packed(way.get(2,b'')), packed(way.get(3,b'')))}
                if t.get('highway') not in ('footway','pedestrian','path') or t.get('footway') in ('crossing','traffic_island'):
                    continue
                if any(t.get(k,'no') not in ('0','no') for k in ('layer','level','bridge','tunnel','indoor','area','covered','location','construction')):
                    continue
                if t.get('access','yes') not in ('yes','permissive','public','designated') or t.get('foot','yes') not in ('yes','permissive','designated'):
                    continue
                points = [nodes.get(i) for i in delta(way[8])]
                if len(points)>=2 and all(points):
                    paths.append([way[1],points])
json.dump(paths,sys.stdout,separators=(',',':'))
