"""Reconcile tunnel grades, approach decks and the visible terrain grid."""
from collections import defaultdict
import math, gzip, json, sys
from pathlib import Path
import numpy as np, osqp
from scipy import sparse
from flyover_vertical import Terrain

def fit(d,grid,*,eastern=False):
    roads=d['roads']
    extra=[r for r in roads if (r.get('tunnelApproach') or r.get('restoredTunnel'))
           and bool(r.get('easternTunnelLink')) == eastern]
    extra_ids = {r["id"] for r in extra}
    ids={};adj=defaultdict(dict);loss=[];constraints=[];old=defaultdict(list)
    def new(key):
        return ids.setdefault(key,len(ids))
    pts={}
    def cost(row,v,w):loss.append(([(i,c*w) for i,c in row],v*w))
    def bound(row,l,u):constraints.append((row,l,u))
    def hard(row,v):bound(row,v,v)
    for r in extra:
        for p,y in zip(r['p'],r.get('profile') or r.get('y')):
            k=tuple(p);idx=pts[k]=new(k)
            old[idx].append(y)
            cost([(idx,1)],y,.7 if r.get('tunnelApproach') else 1)
        for a,b in zip(r['p'],r['p'][1:]):
            a,b=tuple(a),tuple(b)
            i,j=pts[a],pts[b];length=math.dist(a,b)
            if i==j:continue
            adj[a][b]=adj[b][a]=length
            row=[(i,1/length),(j,-1/length)]
            cost(row,0,8)
            max_grade = .181
            if eastern and (r['id'] == 1590344535 or
                            (r['id'] == 561219905 and math.dist(a, r['p'][0]) < 18)):
                max_grade = .075
            bound(row,-max_grade,max_grade)
    for p,links in adj.items():
        for a,u in links.items():
            for b,v in links.items():
                if a>=b:continue
                dot=((a[0]-p[0])*(b[0]-p[0])+(a[1]-p[1])*(b[1]-p[1]))/(u*v)
                if dot<-.2:cost([(pts[a],1/u),(pts[b],1/v),(pts[p],-1/u-1/v)],0,98 if dot<-.85 else 45)
    cells={}
    def terrain(x,z):
        row=[]
        for cell,w in grid.weights(x,z):
            if w<1e-7:continue
            if cell not in cells:
                i=cells[cell]=new(('grid',*cell))
                y=grid.samples[cell]*.02
                cost([(i,1)],y,1.25);bound([(i,1)],1.46,max(1.5,y+2))
            row.append((cells[cell],w))
        return row
    for r in extra:
        if not r.get('tunnelApproach'):continue
        for a,b in zip(r['p'],r['p'][1:]):
            length=math.dist(a,b)
            if length<.01:continue
            steps=math.ceil(length/3)
            # Preserve the elevated span parallel to Kowloon City Road.
            # Allow room for the structure as well as a double-decker.
            raised=r.get('en')=='East Kowloon Corridor'
            fractions = [j / steps for j in range(steps + 1)]
            if eastern:
                # Suspension samples ahead and behind the road segment at mouths.
                if a == r['p'][0]:
                    fractions.extend(-distance / length for distance in (1, 2))
                if b == r['p'][-1]:
                    fractions.extend(1 + distance / length for distance in (1, 2))
            for t in fractions:
                row=[(pts[tuple(a)],1-t),(pts[tuple(b)],t)]
                for u in [-r['w']*.49,0,r['w']*.49]:
                    x=a[0]*(1-t)+b[0]*t+u*(b[1]-a[1])/length
                    z=a[1]*(1-t)+b[1]*t-u*(b[0]-a[0])/length
                    # Prevent the terrain piercing the deck or sidewalk.
                    gap=-.01
                    if raised:
                        gap=max(gap,min(6.05,(-z-100)*.064,(1170+z)*.06))
                    bound(row+[(k,-v) for k,v in terrain(x,z)],gap,math.inf)
    if eastern:
        from shapely import LineString
        from shapely.ops import nearest_points
        by_id = {r["id"]: r for r in extra}
        # The layer-1 Lam Tin interchange bridge crosses the westbound
        # mainline. The coarse terrain grid cannot resolve both slabs.
        for upper, lower in [(561312062, 561219900), (561312062, 1590344534),
                             (561312081, 1121028749), (561312081, 1120940586)]:
            high, low = by_id[upper], by_id[lower]
            clearance = (high["w"] + low["w"]) / 2 + 2
            for a, b in zip(high["p"], high["p"][1:]):
                over = LineString([a, b])
                for c, d in zip(low["p"], low["p"][1:]):
                    under = LineString([c, d])
                    if over.distance(under) >= clearance:
                        continue
                    for edge, other in ((over, under), (under, over)):
                        samples = math.ceil(edge.length / 2)
                        for j in range(samples + 1):
                            position = edge.interpolate(j / samples, normalized=True)
                            if position.distance(other) >= clearance:
                                continue
                            opposite = nearest_points(position, other)[1]
                            top, base = (position, opposite) if edge is over else (opposite, position)
                            t = over.project(top, normalized=True)
                            u = under.project(base, normalized=True)
                            bound([(pts[tuple(a)], 1 - t), (pts[tuple(b)], t),
                                   (pts[tuple(c)], u - 1), (pts[tuple(d)], -u)], 5.7, math.inf)
    locks=set();pins=set()
    for r in roads:
        if r['id'] in extra_ids or (not eastern and (r.get('tunnel') or r.get('tunnelApproach'))):continue
        for j,p in enumerate(r['p']):
            k=tuple(p)
            if k in pts:
                if r.get('deck') or r.get('profile'):
                    hard([(pts[k],1)],(r.get('y') or r['profile'])[j]);pins.add(k)
                else:
                    hard([(pts[k],1)]+[(i,-w) for i,w in terrain(*k)],0)
            if r.get('tunnel') or (r.get('deck') and k not in pts):continue
            for cell,w in grid.weights(*k):
                if w and cell in cells:locks.add(cell)
    # A uniform correction around the short steep Ka Ning Path cut avoids
    # a vertical kink where the first/last wheels reach the mouth.
    ka=next((r for r in extra if r['id']==113146522),None)
    if ka:
        for p in [ka['p'][0],ka['p'][-1]]:
            for cell,w in grid.weights(*p):locks.discard(cell)
        for r in roads:
            if r.get('tunnel') or r.get('en')!='Ka Ning Path':continue
            for a,b in zip(r['p'],r['p'][1:]):
                l=math.dist(a,b)
                if l==0:continue
                u,v=(b[0]-a[0])/l,(b[1]-a[1])/l
                for k in range(math.ceil(l)+1):
                    x,z=a[0]+k*u,a[1]+k*v
                    bound(terrain(x+u,z+v)+[(i,-w) for i,w in terrain(x-u,z-v)],-.38,.38)
    for cell in locks:
        cost([(cells[cell],1)],grid.samples[cell]*.02,80)
    def matrix(rows):
        i,j,v=zip(*[(i,j,v) for i,(row,*_) in enumerate(rows) for j,v in row])
        return sparse.csc_matrix((v,(i,j)),shape=(len(rows),len(ids)))
    A=matrix(loss);solver=osqp.OSQP()
    solver.setup(P=sparse.triu(A.T@A,format='csc'),q=-A.T@np.array([r[1] for r in loss]),A=matrix(constraints),
        l=np.array([r[1] for r in constraints]),u=np.array([r[2] for r in constraints]),eps_abs=.0001,eps_rel=.000001,max_iter=10000,verbose=False)
    result=solver.solve()
    print(result.info.status,len(pts),len(cells),len(pins))
    if not result.info.status.startswith('solved'):
        rev={v:k for k,v in ids.items()}
        for j in np.argsort(abs(result.prim_inf_cert))[-8:]:print([(rev[i],v) for i,v in constraints[j][0]],constraints[j][1:])
        raise ValueError(result.info.status)
    for cell,i in cells.items():grid.samples[cell]=round(result.x[i]*50)
    for r in extra:
        vals=[round(result.x[pts[tuple(p)]],3) for p in r['p']]
        if r.get('tunnelApproach'):r['y']=vals
        else:r['profile']=vals
    lookup={r['id']:r for r in roads}
    for r in extra:
        for portal in r.get('portals',[]):
            a=lookup[portal['approach']]
            if a.get('deck'):
                portal['deck']=[a['y'][a['p'].index(p)] for p in (r['p'][-portal['end']],portal['outside'])]
if __name__=='__main__':
    eastern = '--eastern' in sys.argv
    source,binary,dest,target=map(Path,[v for v in sys.argv[1:] if v != '--eastern'] or ['data.json','terrain.bin','data.json','terrain.bin'])
    d=json.loads(source.read_bytes());grid=Terrain(binary.read_bytes())
    fit(d,grid,eastern=eastern)
    dest.write_text(json.dumps(d,separators=(',',':'),ensure_ascii=False))
    target.write_bytes(gzip.compress(grid.samples.tobytes(),mtime=0))
