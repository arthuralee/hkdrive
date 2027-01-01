"""Offline repair of draped road surfaces. Run from the repo root after
node road-surface-check.mjs --export=/tmp/roads
python -I tools/fit-surface.py /tmp/roads tools/surface-fit.bin
"""
import gzip
import json
from pathlib import Path
import sys

import numpy as np
from scipy import sparse
from scipy.ndimage import distance_transform_edt
from scipy.sparse.linalg import factorized

prefix, output, *reports = sys.argv[1:]
graph = json.loads(Path(prefix+'.json').read_text())
read = lambda path: np.frombuffer(gzip.decompress(Path(path).read_bytes()), '<i2')
base = read('terrain.bin').reshape(1401, 1521).copy()
# Same preconditioning and quantisation as elevation.js.
for x in range(-520, -309, 10):
    for z in range(3020, 3101, 10):
        t = np.clip((34-abs(z-3063-(x+415)*.104))/17, 0, 1)
        a = min(1, (x+520)/80, (-310-x)/80)
        j, i = (z+3000)//10, (x+5800)//10
        base[j,i] = np.floor(.5+base[j,i]+(75-base[j,i])*t*a*a*(3-2*a))
payload = read('regional/regional-terrain.bin')
reg = payload[:-base.size].reshape(2036, 3101)
core = payload[-base.size:].reshape(base.shape)+base
original = core.copy()
core[665,421] = min(core[665,421], (int(core[665,422])+core[664,421]+1)//2+30)


def fair(arr, limit):
    a = arr.astype(float)
    v = a[1:-1,1:-1]
    v += np.clip(.135*(a[1:-1,2:]+a[1:-1,:-2]+a[2:,1:-1]+a[:-2,1:-1]-4*v), -limit, limit)
    return a.astype('f').astype(float).ravel()


land = np.r_[fair(core, 3.5)*.02, fair(reg, 2)*.04]


def interpolate(x, z, fine):
    u, v, w, offset = ((x+5800)/10, (z+3000)/10, 1521, 0) if fine else (
        (x+36000)/20, (z+27700)/20, 3101, core.size)
    i, j = np.minimum(u.astype(int), w-2), np.minimum(v.astype(int), 1399 if fine else 2034)
    k = offset+i+j*w
    a, b = u-i, v-j
    return (np.array([k,k+w+1,k+np.where(a>=b,1,w)]),
            np.array([1-np.maximum(a,b),np.minimum(a,b),abs(a-b)]))


def matrix(x, z):
    # Vertices in the 200 m seam have a contribution from both source grids.
    bx, bz = np.clip(x,-5800,9400), np.clip(z,-3000,11000)
    distance = np.maximum(abs(x-bx),abs(z-bz))
    rows, cols, values = [], [], []

    def add(mask, xx, zz, fine, weight=1):
        index, coeff = interpolate(xx[mask], zz[mask], fine)
        rows.append(np.tile(np.flatnonzero(mask), 3))
        cols.append(index.ravel())
        values.append((coeff*weight).ravel())

    inside, seam = distance==0, (distance>0)&(distance<200)
    f = 1-distance[seam]/200
    fade = f*f*(3-2*f)
    add(inside, x,z,True)
    add(~inside, x,z,False)
    add(seam, bx,bz,True,fade)
    add(seam, bx,bz,False,-fade)
    m = sparse.csr_matrix((np.concatenate(values),(np.concatenate(rows),np.concatenate(cols))),
                          shape=(len(x),len(land)))
    m.eliminate_zeros()
    return m


x,z,s,dx,dz = np.fromfile(prefix+'.tri', '<f8').reshape(-1,5).T
# Drape the shoulders and short aprons around the station as well as
# the street itself. Fill the steep bank between the two carriageways.
i,j,k = np.mgrid[5700:5910:10,-310:-170:10,-1:2:2].reshape(3,-1)
near = abs(j+245-.56*(i-5800))<21
x,z,s,dx,dz = [np.r_[v,t[near]] for v,t in zip((x,z,s,dx,dz),
    (i,j,k*10,np.full_like(i,.87,dtype=float),np.full_like(j,.493,dtype=float)))]
step = abs(s)
# Index shared cell corners once, including fine/coarse grid borders.
keys = np.array([x,x+step,x+np.where(s>0,step,0)])+100000*(
    30000+np.array([z,z+step,z+np.where(s<0,step,0)]))+40000
ids, indices = np.unique(keys.astype(np.int64), return_inverse=True)
indices = indices.reshape(keys.shape)
H = matrix(ids%100000-40000, ids//100000-30000)
del keys, ids
a, d, t = (H@land)[indices]
gx = np.where(s>0,t-a,d-t)/step
gz = np.where(s>0,d-t,t-a)/step
bad = (abs(gx*dx+gz*dz)>.205)|(abs(gx*dz-gz*dx)>.13)
print('Flagged',bad.sum(),'of',len(x),'triangles')
seed = np.zeros(len(land),bool)
seed[H[np.unique(indices[:,bad])].indices] = True
# Straight-through three-point constraints catch short changes of sign
# even where the absolute gradient of every triangle is acceptable.
samples = np.asarray(json.loads(Path(prefix+'.profiles').read_text())['samples'])
extra = []
# A second pass may supply the remaining profile events. Move shared
# touchdown controls with the pavement where both sides reverse grade.
landings = np.asarray(graph['anchors'])
targets = {}

for report in reports:
    for event in json.loads(Path(report).read_text()):
        if event['deck']:
            b = event['b']
            distance = np.hypot(landings[:,0]-b['x'],landings[:,1]-b['z'])
            k = np.argmin(distance)
            if distance[k]<8 and k not in targets:
                offset = (event['left']+event['right'])*.5
                correction = np.sign(offset)*min(2.5,abs(offset)-.032*event['radius'])
                targets[k] = b['y']-correction
        else:
            extra.append([v for k in 'abc' for v in (event[k]['x'],event[k]['z'])]+[event['radius']])
if extra:
    samples = np.vstack([samples,extra])
if targets:
    ids = list(targets)
    m = matrix(landings[ids,0],landings[ids,1])
    seed[m.indices] = True
    landings[ids,2] = list(targets.values())
aa,ab,ba,bb,ca,cb,radius = samples.T
curve = matrix(aa,ab)-2*matrix(ba,bb)+matrix(ca,cb)
bend = curve@land
seed[curve[abs(bend)>.135*radius].indices] = True
if extra:
    seed[curve[-len(extra):].indices] = True
# Keep unrelated hills and existing gradients fixed. Include several rings
# around each violation, with a progressively higher displacement cost.
dist = np.r_[distance_transform_edt(~seed[:core.size].reshape(core.shape)).ravel(),
             distance_transform_edt(~seed[core.size:].reshape(reg.shape)).ravel()]
active = np.flatnonzero(dist<=5)
cost = 1+.12*dist[active]**3
V = H[:,active]
mask = (np.diff(V.indptr)[indices]>0).any(axis=0)
A, B, C = (V[i[mask]] for i in indices)
del H,V,indices
ops, lows, highs, strengths = [],[],[],[]


def constrain(op, lo, hi, strength):
    ops.append(op)
    for items, val in [(lows,lo),(highs,hi),(strengths,strength)]:
        items.append(np.broadcast_to(val,op.shape[0]))


constrain(curve[:,active],-.09*radius-bend,.09*radius-bend,90)
del curve
# Keep the Robinson Road footway cap consistent with its two neighbours.
bank = matrix(np.array([-1590,-1580,-1590]),np.array([3650,3650,3640]))
bank = bank[0]-.5*(bank[1]+bank[2])
constrain(bank[:,active],-np.inf,.455-bank@land,120000)
start = len(ops)
for u,v,bound in [(dx,dz,.16),(dz,-dx,.085)]:
    p,q = np.where(s>0,u,v)[mask],np.where(s>0,v,u)[mask]
    op = A.multiply(-p[:,None])+B.multiply(q[:,None])+C.multiply((p-q)[:,None])
    old = (gx*u+gz*v)[mask]*step[mask]
    limit = bound*step[mask]
    constrain(op, -limit-old,limit-old,18000)


def anchor(points, strength, tolerance=0):
    xx,zz,y = np.asarray(points).T
    h = matrix(xx,zz)
    residual = y-h@land
    constrain(h[:,active], residual-tolerance,residual+tolerance,strength)


# Estimate the junction level from the connected deck designs. The old
# tunnel profile was above this flyover and its two bores disagreed by 2.6 m.
def station(x,z):
    return (x-5810)**2+(z+240)**2<95**2


anchor([p for p in landings if not station(*p[:2])], 2600,.035)
anchor([[5780.16,-244.87,14.763],[5825.75,-208.45,13.943],
        [5806.25,-209.23,13.42],[5833.39,-210.34,14.339]], 7000)
portals = np.array(graph['portals'])
xx,zz,ways = portals.T
h = matrix(xx,zz)
keep = ~np.isin(ways,[24208344,40530041])
constrain(h[keep][:,active],-.01,.01,8000)
anchor([[x,z,13.7 if x<5800 else 13.4] for x,z,w in portals[~keep]], 1200)
# Do not consume usable headroom beneath separate elevated roads.
a,b,c,d,y,Y = np.array(graph['under']).T
n = np.maximum(1,np.ceil(np.hypot(c-a,d-b)/4).astype(int))
i = np.repeat(np.arange(len(n)),n)
f = (np.arange(len(i))-(np.cumsum(n)-n)[i]+.5)/n[i]
xx,zz = a[i]+(c-a)[i]*f,b[i]+(d-b)[i]*f
h = matrix(xx,zz)
gap = y[i]+(Y-y)[i]*f-h@land
keep = (gap>4.5)&(gap<30)&~station(xx,zz)
constrain(h[keep][:,active],-np.inf,np.maximum(0,gap[keep]-6.2),1600)
constrain(sparse.eye(len(active)), np.minimum(0,1-land[active]),np.inf,2000)

# Quadratic displacement plus squared excess beyond each interval.
# Split interval projections from the sparse least-squares solve (ADMM).
M = sparse.vstack(ops,format='csr')
lo, hi, weights = map(np.concatenate,[lows,highs,strengths])
use = np.diff(M.indptr)>0
M,lo,hi,weights = M[use],lo[use],hi[use],weights[use]
print('Solve', M.shape)
rho = 65
solve = factorized((sparse.diags(cost)+rho*(M.T@M)).tocsc())
projection = np.clip(0,lo,hi)
dual = np.zeros_like(projection)
for iteration in range(360):
    shift = solve(rho*(M.T@(projection-dual)))
    v = 1.6*(M@shift)-.6*projection+dual
    projection = v+weights/(weights+rho)*(np.clip(v,lo,hi)-v)
    dual = v-projection

# Project the last few conflicting intervals into the safety margin.
# Fixed nodes are not among the unknowns.
for _ in range(15):
    for op, low, high in zip(ops[start:start+2],lows[start:start+2],highs[start:start+2]):
        value = op@shift
        for i in np.flatnonzero((value<low-.21)|(value>high+.21)):
            a,b = op.indptr[i:i+2]
            js,w = op.indices[a:b],op.data[a:b]
            if w@w<.01:
                continue
            v = w@shift[js]
            shift[js] -= (v-np.clip(v,low[i]-.20,high[i]+.20))*w/(w@w)

# Reapply the limited smoothing filter before quantising the inverse.
change = np.zeros(len(land))
change[active] = shift
patch = []
for arr,scale,limit,delta,start in [(core,.02,3.5,change[:core.size],reg.size),
                                    (reg,.04,2,change[core.size:],0)]:
    target = fair(arr,limit)+delta/scale
    raw = arr.astype(float).ravel()+delta/scale
    moving = delta!=0
    for i in range(8):
        raw[moving] += (target-fair(raw.reshape(arr.shape),limit))[moving]
    diff = np.rint(raw).astype(int)-(original if arr is core else arr).ravel()
    k = np.flatnonzero(diff)
    patch.append(np.column_stack([start+k,diff[k]]))
patch = np.vstack(patch)
# Some steep rural trails extend beyond the five-cell optimisation
# neighbourhood. Project any remaining outliers over the complete grid
# (including the fixed side of its boundary) and recheck adjacent cells.
x,z,s,dx,dz = np.fromfile(prefix+'.tri', '<f8').reshape(-1,5).T
region = abs(s)==20
x,z,s,dx,dz = (v[region] for v in (x,z,s,dx,dz))
k = ((x+36000)/20+(z+27700)/20*3101).astype(int)
tri = np.column_stack([k,k+3102,k+np.where(s>0,1,3101)])
raw = np.zeros(len(payload),int)
raw[patch[:,0]] = patch[:,1]
y = reg.ravel()+raw[:reg.size]
for _ in range(35):
    count = 0
    for u,v,limit in [(dx,dz,.197),(dz,-dx,.117)]:
        p,q = np.where(s>0,u,v),np.where(s>0,v,u)
        diff = (y[tri[:,2]]-y[tri[:,0]])*p+(y[tri[:,1]]-y[tri[:,2]])*q
        # 500 raw units per 20 m cell.
        for i in np.flatnonzero(abs(diff)>500*limit):
            w = np.array([-p[i],q[i],p[i]-q[i]])
            slope = y[tri[i]]@w
            target = np.clip(slope,-500*limit+1,500*limit-1)
            y[tri[i]] -= np.rint((slope-target)*w/(w@w)).astype(int)
            count += 1
    if not count:
        break
raw[:reg.size] = y-reg.ravel()
k = np.flatnonzero(raw)
patch = np.column_stack([k,raw[k]])

print('Changed',len(patch),'samples, range in metres',shift.min(),shift.max())
Path(output).write_bytes(gzip.compress(patch.astype('<i4').tobytes(),mtime=0))
