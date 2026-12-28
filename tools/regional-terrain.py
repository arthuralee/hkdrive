"""Generate regional/regional-terrain.bin from the LandsD 5 m DTM.

Run from the game directory:
  python tools/regional-terrain.py ../dtm.zip --roads ../regions.json --core-data data.json

The DTM is the Hong Kong Lands Department's open 5 m grid in HK1980 / HKPD:
https://www.landsd.gov.hk/landsd_psi_data/SMO/data/Whole_HK_DTM_5m.zip
The optional --cache path stores the resampled 20 m grid for repeated fits.
Requires NumPy, SciPy and pyproj.
"""
import argparse
import gzip
import json
from pathlib import Path
import zipfile

import numpy as np
from pyproj import Transformer
from scipy import ndimage
from scipy.spatial import cKDTree


MIN_X, MAX_X, MIN_Z, MAX_Z, STEP = -36000, 26000, -27700, 13000, 20
CORE = (-5800, 9400, -3000, 11000)
X = np.arange(MIN_X, MAX_X + STEP, STEP)
Z = np.arange(MIN_Z, MAX_Z + STEP, STEP)


def sample(path):
    with zipfile.ZipFile(path) as archive, archive.open('Whole_HK_DTM_5m.asc') as source:
        meta = {key.decode().lower(): float(value)
                for key, value in (source.readline().split() for _ in range(6))}
        grid = np.loadtxt(source, dtype=np.float32)
    # Filter before downsampling to avoid aliasing on steep slopes and cut banks.
    # Process one axis at a time on the source grid to bound peak memory.
    np.maximum(grid, 0, out=grid)
    ndimage.gaussian_filter(grid, sigma=1.2, output=grid)
    transform = Transformer.from_crs(4326, 2326, always_xy=True)
    sampled = np.empty((len(Z), len(X)), dtype=np.float32)
    for start in range(0, len(Z), 128):
        stop = start + 128
        x, z = np.meshgrid(X, Z[start:stop])
        easting, northing = transform.transform(114.17 + x / 103034, 22.31 - z / 110740)
        cols = (easting - meta['xllcorner']) / meta['cellsize'] - .5
        rows = meta['nrows'] - .5 - (northing - meta['yllcorner']) / meta['cellsize']
        sampled[start:stop] = ndimage.map_coordinates(grid, (rows, cols), order=1)
    return sampled


def road_samples(roads, raw):
    positions, headings, widths, elevations = [], [], [], []
    for road in roads:
        if road.get('bridge') or road.get('deck') or road.get('covered') or road.get('tunnel'):
            continue
        points = np.asarray(road['p'], dtype=float)
        if len(points) < 2:
            continue
        lengths = np.hypot(*np.diff(points, axis=0).T)
        keep = np.r_[True, lengths > 1e-3]
        points = points[keep]
        distance = np.r_[0, np.cumsum(lengths[keep[1:]])]
        if distance[-1] < 1:
            continue
        stations = np.linspace(0, distance[-1], int(np.ceil(distance[-1] / 7)) + 1)
        line = np.column_stack([np.interp(stations, distance, column) for column in points.T])
        x, z = line.T
        grade = ndimage.map_coordinates(raw, ((z - MIN_Z) / STEP, (x - MIN_X) / STEP),
                                        order=1, prefilter=False).clip(min=3.4)
        grade = ndimage.gaussian_filter1d(grade, 2.2, mode='nearest')
        heading = np.gradient(line, axis=0)
        heading /= np.maximum(.01, np.linalg.norm(heading, axis=1, keepdims=True))
        active = ((x > MIN_X + 3 * STEP) & (x < MAX_X - 3 * STEP) &
                  (z > MIN_Z + 3 * STEP) & (z < MAX_Z - 3 * STEP))
        positions.append(line[active])
        headings.append(heading[active])
        widths.append(np.full(np.count_nonzero(active), road['w']))
        elevations.append(grade[active])
    return np.vstack(positions), np.vstack(headings), np.concatenate(widths), np.concatenate(elevations)


def fit_roads(raw, roads):
    from scipy import sparse
    from scipy.sparse.linalg import factorized

    positions, headings, widths, elevations = road_samples(roads, raw)
    tree = cKDTree(positions)
    gx, gz = np.meshgrid(X, Z)
    coords = np.column_stack((gx.ravel(), gz.ravel()))
    distance = tree.query(coords, distance_upper_bound=65, workers=4)[0]
    vertices = np.flatnonzero(distance < 65)
    offsets, nearest = tree.query(coords[vertices], k=15, workers=4)
    weights = np.exp(-((offsets - offsets[:, :1]) / 15)**2) / (1 + (offsets / 12)**2)
    grade = np.sum(weights * elevations[nearest], axis=1) / weights.sum(axis=1)

    print(f'Fitting {len(vertices):,} terrain vertices from {len(positions):,} road observations', flush=True)
    width = raw.shape[1]
    index = np.full(raw.size, -1, dtype=np.int32)
    index[vertices] = np.arange(len(vertices))
    bases = vertices[distance[vertices] < 43]
    gradients = []
    limits = []
    for polarity in (-1, 1):
        centers = coords[bases] + np.array([polarity, -polarity]) * STEP / 3
        d, observations = tree.query(centers, workers=4)
        road = d < widths[observations] / 2 + 9.5
        t = bases[road]
        cols = index[np.column_stack((t, t + polarity, t - polarity * width))]
        valid = (cols >= 0).all(axis=1)
        cols = cols[valid]
        dx, dz = headings[observations[road][valid]].T * polarity
        for vx, vz, limit in ((dx, dz, .165), (-dz, dx, .095)):
            values = np.column_stack((vz - vx, vx, -vz))
            indptr = np.arange(0, 3 * len(cols) + 1, 3)
            gradients.append(sparse.csr_matrix((values.ravel(), cols.ravel(), indptr),
                                               shape=(len(cols), len(vertices))))
            limits.append(np.full(len(cols), limit * STEP))
    matrix = sparse.vstack(gradients, format='csc')
    limit = np.concatenate(limits)
    # Split the road-face gradient bounds from their least-squares elevation fit.
    # Terrain between the cuts stays free to follow the DTM.
    rho = 36.
    transpose = matrix.T
    solve = factorized((sparse.eye(len(vertices)) + rho * (transpose @ matrix)).tocsc())
    slopes = np.clip(matrix @ grade, -limit, limit)
    dual = np.zeros(len(slopes))
    for _ in range(120):
        fitted = solve(grade + rho * (transpose @ (slopes - dual)))
        delta = 1.6 * (matrix @ fitted) - .6 * slopes + dual
        slopes = np.clip(delta, -limit, limit)
        dual = delta - slopes
    land = ndimage.gaussian_filter(raw, .60)
    blend = np.clip((65 - distance[vertices]) / 27, 0, 1)
    blend = blend * blend * (3 - 2 * blend)
    land.ravel()[vertices] += (fitted - land.ravel()[vertices]) * blend
    return land, tree


def preserve_original_sites(fitted, new_road_tree, old_roads, old_grid_path):
    """Adjust the original raster only near expanded roads beyond the existing streets."""
    left, right, top, bottom = CORE
    cx, cz = np.meshgrid(np.arange(left, right + 1, 10), np.arange(top, bottom + 1, 10))
    original = np.frombuffer(gzip.decompress(old_grid_path.read_bytes()),
                             dtype='<i2').reshape(cx.shape)
    coordinates = np.column_stack((cx.ravel(), cz.ravel()))
    distance = new_road_tree.query(coordinates, workers=4, distance_upper_bound=65)[0]
    edge = np.minimum.reduce((cx - left, right - cx, cz - top, bottom - cz)).ravel()
    vertices = np.flatnonzero((distance < 65) | (edge < 100))
    old_points = []
    for road in old_roads:
        points = np.asarray(road['p'])
        if len(points) < 2:
            continue
        steps = np.maximum(1, np.ceil(np.hypot(*np.diff(points, axis=0).T) / 8).astype(int))
        for a, b, count in zip(points[:-1], points[1:], steps):
            old_points.append(np.linspace(a, b, count + 1))
    protect = cKDTree(np.vstack(old_points)).query(coordinates[vertices], workers=4,
                                                  distance_upper_bound=85)[0]
    a = np.clip((protect - 32) / 53, 0, 1)
    near_road = np.clip((65 - distance[vertices]) / 32, 0, 1)
    near_seam = 1 - edge[vertices] / 100
    b = np.maximum(near_road, near_seam)
    blend = a * a * (3 - 2 * a) * b * b * (3 - 2 * b)
    u = (cx.ravel()[vertices] - MIN_X) / STEP
    v = (cz.ravel()[vertices] - MIN_Z) / STEP
    i, j = u.astype(int), v.astype(int)
    u -= i
    v -= j
    # Use the same NW–SE cell diagonals as the game to resample at 10 m.
    tl, tr, bl, br = fitted[j, i], fitted[j, i+1], fitted[j+1, i], fitted[j+1, i+1]
    heights = np.where(u >= v, tl + (tr-tl)*u + (br-tr)*v, tl + (bl-tl)*v + (br-bl)*u)
    patched = original.copy()
    patched.ravel()[vertices] = np.rint(original.ravel()[vertices] +
                                        (heights * 50 - original.ravel()[vertices]) * blend)
    return patched - original


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('dtm', type=Path)
    parser.add_argument('--roads', type=Path)
    parser.add_argument('--cache', type=Path)
    parser.add_argument('--core-data', type=Path)
    parser.add_argument('--legacy-grid', type=Path, default=Path('terrain.bin'))
    parser.add_argument('--output', type=Path, default=Path('regional/regional-terrain.bin'))
    args = parser.parse_args()
    if args.cache and args.cache.exists():
        grid = np.load(args.cache)
    else:
        grid = sample(args.dtm)
        if args.cache:
            np.save(args.cache, grid)
    if grid.shape != (len(Z), len(X)):
        parser.error('Cached DTM bounds do not match the regional grid. Use a fresh cache.')
    patch = b''
    if args.core_data and not args.roads:
        parser.error('--core-data requires --roads')
    if args.roads:
        grid, new_road_tree = fit_roads(grid, json.loads(args.roads.read_text())['roads'])
    # Regional elevations use 4 cm units so Tai Mo Shan fits in a signed short.
    samples = np.rint(grid * 25).astype('<i2')
    if args.core_data:
        old_roads = json.loads(args.core_data.read_text())['roads']
        patch = preserve_original_sites(samples * .04, new_road_tree, old_roads,
                                        args.legacy_grid).tobytes()
    payload = samples.tobytes() + patch
    args.output.write_bytes(gzip.compress(payload, compresslevel=6, mtime=0))


if __name__ == '__main__':
    main()
