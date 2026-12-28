import * as T from 'three'
import {height} from './elevation.js'
import {roadY} from './decks.js'
import {makeVehicle} from './vehicles.js'
import {ruralMesh, randomFor} from './visual-rural-meshes.js'

const leafColors = [0x456037, 0x60754a, 0x344c2b, 0x6a7c45, 0x4a6938]
const timber = 0x554938, pale = 0xd2cdbd, mortar = 0x8d8b7b, gravel = 0x8a8e71
const yellow = 0xd7a637, white = 0xece9dc, blue = 0x3894b0

// The survey frontage at Kam Tin is three storeys. Preserve its mapped
// footprints and entrances when replacing the generic height estimates.
const heightCorrections = [
  [-10867, -14425, 21, 10.2], [-10818, -14432, 23, 12.6],
  [-10799, -14423, 22, 10.4], [-7010, -13346, 23, 11.3],
]
export function prepareRuralBuildings(data) {
  for (const b of data.buildings) {
    if (!b.regional || !heightCorrections.some(([x, z, old]) =>
      b.h === old && Math.hypot(b.p[0][0] - x, b.p[0][1] - z) < 100)) continue
    const x = b.p.reduce((sum, p) => sum + p[0], 0) / b.p.length
    const z = b.p.reduce((sum, p) => sum + p[1], 0) / b.p.length
    const match = heightCorrections.find(([cx, cz, old]) => b.h === old && Math.hypot(cx - x, cz - z) < 14)
    if (match) b.h = match[3]
  }
}

function setup(group, x, z, heading, net, seed) {
  const m = ruralMesh(group, x, z)
  const angle = heading * Math.PI / 180, s = Math.sin(angle), c = Math.cos(angle)
  const random = randomFor(seed)
  const point = (f, r) => [x + f * s + r * c, z - f * c + r * s]
  const at = (f, r, y = 0) => {
    const [X, Z] = point(f, r)
    return [X, height(X, Z) + y, Z]
  }
  const clear = (X, Z, padding = 0) => {
    const road = net.nearest(X, Z, null, e => !e.r.deck && !e.r.tunnel, net.around(X, Z), true)
    return !road || road.d > road.e.r.w * .5 + padding
  }
  const box = (f, r, y, w, h, l, color, yaw = 0) => {
    const p = at(f, r, y)
    m.box(...p, w, h, l, color, -angle + yaw)
  }
  const label = (f, r, y, w, h, yaw, value, fg, bg) => m.label(...at(f, r, y), w, h, -angle + yaw, value, fg, bg)
  const rail = (f, r, end, side, color, spacing) => m.rail(point(f, r), point(end, side), color, spacing)
  const bush = (f, r, size, tint) => {
    const [X, y, Z] = at(f, r, size * .42)
    if (!clear(X, Z, size * .6)) return
    m.leaf(X, y, Z, size, size * .71, size * .8, tint || leafColors[Math.floor(random() * leafColors.length)], random() * Math.PI)
  }
  function woods(f0, f1, offsets, step, minHeight, variation) {
    for (const offset of offsets) {
      for (let f = f0; f < f1; f += step * (.6 + random() * .8)) {
        const r = offset + (random() - .5) * 3
        const [X, Z] = point(f, r)
        const h = minHeight + variation * random()
        if (!clear(X, Z, h < 8.4 ? h * .32 : 1.6)) continue
        if (height(X, Z) < 1) continue
        m.tree(X, Z, h, h * (.21 + random() * .14), random, leafColors)
        bush(f + 1.8, r - Math.sign(r) * 1.3, .65 + random() * 1.5)
      }
    }
  }
  function stripe(ids, range, offsets, color, width = .115) {
    const links = net.around(x, z, Math.ceil(range / 40) + 1)
    for (const e of links) {
      if (!ids.includes(e.r.id) || e.rev && e.id > e.rev.id) continue
      const start = Math.max(0, (x - e.a.x) * e.dx + (z - e.a.z) * e.dz - range)
      const end = Math.min(e.len, (x - e.a.x) * e.dx + (z - e.a.z) * e.dz + range)
      for (const offset of offsets) {
        for (let t = start; t < end; t += 1.8) {
          const p = u => {
            const X = e.a.x + e.dx * u - e.dz * offset
            const Z = e.a.z + e.dz * u + e.dx * offset
            return [X, roadY(e, X, Z) + .055, Z]
          }
          m.plate(p(t), p(Math.min(t + 1.805, end)), width, color, .009)
        }
      }
    }
  }
  function wall(f, r, end, h, color = pale, thickness = .42, angled = r) {
    const l = Math.hypot(end - f, angled - r)
    const sections = Math.ceil(l / 2.4)
    const d = (end - f) / sections, dr = (angled - r) / sections
    const yaw = Math.atan2(dr, -d)
    for (let i = 0; i < sections; i++) {
      const j = i + .5
      box(f + j * d, r + j * dr, h / 2 - .11, thickness, h + .22, l / sections + .05, i % 4 === 0 ? mortar : color, yaw)
      box(f + j * d, r + j * dr, h + .035, thickness + .10, .12, l / sections + .06, pale, yaw)
    }
  }
  function parked(f, r, yaw, color) {
    const [X, y, Z] = at(f, r, .04)
    if (!clear(X, Z, 2.4)) return
    if (typeof document === 'undefined') return
    const vehicle = makeVehicle('car', color)
    vehicle.position.set(X - x, y, Z - z)
    vehicle.rotation.y = -angle + yaw
    group.add(vehicle)
  }
  function coach(f, r, yaw, color, length = 10.25) {
    const [X, Y, Z] = at(f, r, .09)
    if (!clear(X, Z, 4)) return
    const rotation = -angle + yaw, c = Math.cos(rotation), s = Math.sin(rotation)
    const local = (x, y, z) => [X + x * c + z * s, Y + y, Z - x * s + z * c]
    const part = (x, y, z, w, h, l, tint) => m.box(...local(x, y, z), w, h, l, tint, rotation)
    part(0, .80, 0, 2.42, 1.20, length, 0xe1ded0)
    part(0, .77, .05, 2.45, .48, length * .995, color)
    part(0, .375, 0, 2.42, .18, length * .998, 0x5d655f)
    part(0, 1.96, 0, 2.39, 1.16, length * .996, 0x41585a)
    part(0, 2.68, 0, 2.42, .32, length, 0xd8dacd)
    part(0, 2.89, .75, 1.51, .18, 2.04, 0x969d95)
    part(0, 1.94, -length / 2 - .009, 1.97, 1.02, .04, 0x344b51)
    part(0, 1.25, -length / 2 - .027, 1.84, .18, .045, 0x64736e)
    for (const x of [-1, 1]) {
      for (let z = -length * .47; z < length * .49; z += length * .135) {
        part(x * 1.2, 1.98, z, .052, 1.18, .09, 0xbcc5bf)
      }
      part(x * .79, .70, -length / 2 - .029, .35, .20, .068, 0xe5ddbe)
      part(x * .94, .83, length / 2 + .027, .26, .26, .06, 0x8e302b)
      part(x * 1.35, 1.92, -length / 2 - .11, .19, .24, .18, 0x2c3838)
      for (const z of [-length * .29, length * .28]) {
        m.beam(local(x * 1.12, .44, z), local(x * 1.26, .44, z), .87, 0x292e2d, true)
        m.beam(local(x * 1.25, .44, z), local(x * 1.28, .44, z), .34, 0xa3a9a0, true)
      }
    }
  }
  const groundLabel = (X, y, Z, w, h, yaw, value, color) =>
    m.label(X, y, Z, w, h, yaw, value, color, null, true)
  return {...m, at, point, clear, box, label, groundLabel, rail, bush, woods, stripe, wall, parked, coach, random, angle}
}

function hirams(q) {
  q.wall(1, -6.8, 39, 2.2, 0xb3ab9b, .6)
  q.wall(53, -7, 96, 1.5, 0xb6b0a3, .6)
  q.rail(2, 7, 30, 7, 0x4a5451)
  q.rail(48, 7, 78, 6.3, 0x4a5451)
  q.woods(-4, 117, [10, 19, 34, -11, -24, -38], 10.5, 7, 5)
  q.wall(49, 9, 80, .75)
  q.stripe([799007506], 83, [-.145, .145], white)
  q.stripe([799007506], 83, [-2.88, -3.13, 2.88, 3.13], yellow, .09)
  for (let i = 0; i < 5; i++) q.box(6 + i * 1.08, -5.8, .38, .57, .76, .56, i % 2 ? 0x545b56 : 0x344947)
}

function taiMong(q) {
  q.wall(5, 8.4, 51, 1.3, 0x848577, .47, 5.2)
  q.wall(54, 5, 139, 1.17, 0x87897b, .40, 6.8)
  q.woods(2, 214, [13, 19, 28, 43, -21, -35, -47], 11.4, 6, 6)
  q.stripe([24165118], 117, [-.145, .145], white)
  q.stripe([24165118], 117, [-2.9, -3.13, 2.9, 3.13], yellow, .09)
  for (const [f, r, yaw, color] of [
    [2, -7.2, .92, 0x75838a], [8, -7.2, .9, 0xc0c3bf], [13, -8.2, 1.07, 0x4d595c],
    [42, -10.5, .18, 0xaab3ba], [49, -10.2, .18, 0x697c83],
  ]) q.parked(f, r, yaw, color)
}

function seafood(q, f, r, width, name, trim) {
  // Individual shopfronts follow the waterfront wall, facing the promenade.
  const yaw = -Math.PI / 2
  q.box(f, r, 1.25, width, 2.5, .19, 0x364341, yaw)
  q.box(f, r + .32, 2.65, width, .52, .34, trim, yaw)
  q.label(f, r + .51, 2.65, width * .85, .43, yaw, name, '#fff2ca')
  q.box(f, r + .89, 2.37, width, .1, 1.3, trim, yaw)
  q.box(f, r + 1.5, 2.26, width, .24, .1, trim, yaw)
  for (const fd of [-width * .42, width * .42]) {
    q.box(f + fd, r + .16, 1.24, .13, 2.48, .13, pale)
    q.box(f + fd, r + 1.45, 1.12, .08, 2.24, .08, 0x6d7370)
  }
  q.box(f, r + .92, .53, width * .56, 1.05, .70, 0x747d76, yaw)
  q.box(f, r + .92, .98, width * .58, .35, .73, 0x557e80, yaw)
  for (let i = -1; i < 2; i++) q.box(f + i * width * .19, r + .52, .97, .04, .39, .04, pale)
}

function hullGeometry() {
  const sections = [[-1.0, .04, .13], [-.69, .74, .01], [-.2, .97, 0], [.48, 1, 0], [.91, .81, .035], [1, .71, .08]]
  const rings = sections.map(([l, w, y]) => [
    [-w * .5, .4 + y, l * .5], [-w * .38, .04 + y, l * .5],
    [0, -.11 + y, l * .5], [w * .38, .04 + y, l * .5], [w * .5, .4 + y, l * .5],
  ])
  const faces = []
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < 5; j++) {
      const a = rings[i][j], b = rings[i][(j + 1) % 5], c = rings[i + 1][(j + 1) % 5], d = rings[i + 1][j]
      faces.push(...a, ...d, ...c, ...a, ...c, ...b)
    }
  }
  for (const i of [0, rings.length - 1]) {
    for (let j = 1; j < 4; j++) faces.push(...rings[i][0], ...rings[i][j], ...rings[i][j + 1])
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(faces, 3))
  geo.computeVertexNormals()
  return geo
}
const hull = hullGeometry(), cabinGeometry = new T.BoxGeometry(1, 1, 1), hullMaterial = new T.MeshLambertMaterial({side: T.DoubleSide})

function waterfront(q) {
  for (const [f, r, w, name, color] of [
    [1.5, -.8, 4.6, '西貢海鮮', 0x944b2f], [7.4, -.8, 4.6, 'SEAFOOD', 0x304e49],
    [12.4, -1.2, 4.7, '海鮮酒家', 0x9b3d35], [17.7, -1.8, 4.9, '鮮魚', 0x375e3b],
    [24, -3.6, 4.1, '茶餐廳', 0x9c763c], [30, -4.4, 5.2, '西貢海鮮', 0x842f29],
    [36.1, -5.2, 4.9, '漁港', 0x366451], [45.3, -6.3, 4.1, 'SAI KUNG', 0x386877],
    [57, -7.6, 5.2, '海鮮', 0x864f2f],
  ]) seafood(q, f, r, w, name, color)
  const shore = [[-8, 1.9], [11, 3.05], [34, 3.5], [58, 1.9], [76, .1]]
  for (let i = 0; i < shore.length - 1; i++) {
    const [start, side] = shore[i], [end, next] = shore[i + 1]
    q.rail(start, side, end, next, blue, 1.6)
    for (let f = start; f < end; f += 1.65) {
      const t = (f - start) / (end - start)
      const r = side + (next - side) * t
      const y = q.at(f, r)[1]
      const yaw = Math.atan2(next - side, start - end)
      q.box(f, r, -y / 2, .53, y + .25, 1.69, 0x7f8276, yaw)
      q.box(f, r, .11, .70, .25, 1.71, 0xb5b8a9, yaw)
      if (f > 14) q.box(f, r - .56, .11, 1.28, .1, 1.71, 0xaea994, yaw)
    }
  }
  // Sampans sit in the harbour beside the mapped promenade edge.
  for (let i = 0; i < 22; i++) {
    const f = 15 + i * 4.13 + q.random() * 1.5, r = 8.8 + (i % 4) * 5.45 + q.random() * 1.4
    const [x, z] = q.point(f, r), y = 0
    const length = 3.6 + q.random() * 4.1, width = 1.45 + q.random() * 1.37
    const yaw = -q.angle + .18 * (i % 3 - 1) + (i % 2 ? 1.5 : 0)
    const color = [0x26466b, 0xd5d9cc, 0x477b68, 0xaebcc1, 0xb58a58, 0x7f494d][i % 6]
    q.add(hull, hullMaterial, x, y, z, width, 1.22, length, yaw, color)
    q.add(hull, hullMaterial, x, y + .49, z, width * .98, .13, length * .98, yaw, 0xe0dfce)
    q.add(hull, hullMaterial, x, y + .48, z, width * .84, .10, length * .87, yaw, 0x626d68)
    if (i % 3 !== 1) {
      const X = x + .17 * Math.sin(yaw) * length, Z = z + .17 * Math.cos(yaw) * length
      q.add(cabinGeometry, hullMaterial, X, y + .92, Z, width * .71, .51, length * .31, yaw, 0xdfdfd2)
      q.beam([X, y + .9, Z], [X, y + 2.07, Z], .045, 0xc1c3b5)
    }
    const berth = q.point(f + 1.1, r < 19 ? 6.8 : 19)
    q.beam([x, .42, z], [berth[0], .24, berth[1]], .025, 0x908674)
  }
  const level = q.at(58, 2)[1] - .2
  for (let i = 0; i < 16; i++) {
    const r = 2.8 + i * .33
    const y = q.at(58, r)[1]
    q.box(58, r, level * (1 - i / 16) - y, .37, .23, 2.3, i % 5 === 0 ? 0xacac9e : 0x888c7e)
  }
  for (const [a, b, r] of [[43, 71, 7.9], [28, 81, 19.0], [82, 123, 27]]) {
    const p = q.point(a, r), end = q.point(b, r)
    q.plate([p[0], .10, p[1]], [end[0], .10, end[1]], 1.48, 0x696c5b, .30)
    for (let f = a; f <= b; f += 6) {
      const [x, z] = q.point(f, r)
      q.beam([x, -.4, z], [x, .66, z], .15, timber, true)
    }
  }
}

function maOnShan(q) {
  q.woods(-16, 122, [-15, 12, 23, -26], 12, 10, 6)
  for (let f = 2; f < 50; f += 3) q.bush(f, -2.7, .7)
  for (let f = -18; f < 49; f += 6.7) {
    q.box(f, -23.6, 2.16, 4.2, 4.32, 6.75, 0xbdb4a9)
    q.box(f, -21.4, 4.38, 8.9, .65, 6.8, 0xab727d)
    q.box(f, -21.35, 1.72, .15, 2.65, 5.7, 0x45605f)
    for (const d of [-2.82, 0, 2.82]) q.box(f + d, -21.2, 1.72, .18, 2.71, .13, pale)
    q.box(f, -19.1, 3.62, 4.2, .17, 6.75, 0x5c8985)
  }
  q.rail(-15, -14.8, 48, -14.8, 0x818982, 2.1)
}

function taiPo(q) {
  for (let f = -4; f < 150; f += 2.9) {
    const r = 10.3 + f * .163
    q.bush(f, r, .54 + q.random() * .53, f % 3 > 1 ? 0x677b44 : 0x3c6140)
    if (Math.round(f) % 4 === 0) q.bush(f + 1, r + .2, .39, 0x945a45)
  }
  // Edge stairs on both sides of the existing pedestrian crossing.
  for (const [origin, offset, side] of [[11, -4.4, -1], [12, 29.2, 1]]) {
    const concrete = 0xb9b9ad
    const stairs = []
    for (let i = 0; i < 23; i++) {
      const f = origin - i * .47, r = offset + i * .31 * side
      const rise = .16 + i * .235
      q.box(f, r, rise - .105, 2.28, .22, .45, i % 2 ? concrete : 0xa7aa9d, .57 * side)
      for (const d of [-1.1, 1.1]) stairs.push(q.at(f, r + d, rise + .91))
      if (i % 4 === 0) {
        for (const d of [-1.1, 1.1]) q.beam(q.at(f, r + d, rise), q.at(f, r + d, rise + .9), .063, 0x687773)
      }
    }
    for (let i = 2; i < stairs.length; i++) q.beam(stairs[i - 2], stairs[i], .075, 0x626f6d)
    q.box(origin - 10.65, offset + 8 * side, 5.2, 2.45, .3, 2.7, concrete)
    for (const fd of [-11.2, -9.8]) {
      q.box(origin + fd, offset + 8 * side - .9, 2.63, .33, 5.42, .33, concrete)
      q.box(origin + fd, offset + 8 * side + .9, 2.63, .33, 5.42, .33, concrete)
    }
  }
  q.box(.5, 12.55, 5.43, 48.25, .48, 2.51, 0xb9b9ad)
  for (const f of [-.68, 1.67]) {
    q.box(f, 12.55, 6.43, 48.25, .095, .095, 0x627272)
    q.box(f, 12.55, 5.89, 48.25, .09, .095, 0x627272)
    for (let r = -11.1; r < 36.1; r += 1.34) q.box(f, r, 6.04, .055, .96, .055, 0x627272)
  }
  q.woods(24, 160, [-15, -25, -38, 49], 15, 6, 5)
}

function lamKam(q) {
  q.woods(-7, 133, [7.2, 11, 18, 26, -8, -18, -23, -33], 8.2, 7.0, 6.0)
  q.stripe([244401393, 1288649573], 118, [-.145, .145], white)
  q.rail(20, 5, 59, 5, 0x62715f)
  q.rail(65, 5, 108, 5, 0x647362)
  for (let f = 8; f < 106; f += 2.3) {
    q.bush(f, 5.8 + q.random() * 1.1, .65 + q.random() * .65)
    q.bush(f, -6.2 - q.random() * 1.1, .67 + q.random() * .70)
  }
}

function shaTauKok(q) {
  q.woods(-16, 181, [-.7, -4.4, -9.8, -17, 10.1, 15.7, 24], 7.7, 5.6, 7.2)
  for (let f = -12; f < 162; f += 2.0) {
    q.bush(f, .15 - q.random() * 2.4, .68 + q.random() * .84)
    q.bush(f, 9.6 + q.random() * 2.3, .85 + q.random() * 1.03)
  }
}

function frontage(q, start, end, shops) {
  const df = end[0] - start[0], dr = end[1] - start[1], length = Math.hypot(df, dr)
  const yaw = Math.atan2(df, dr), nf = -dr / length, nr = df / length
  const piece = length / shops.length
  shops.forEach(([name, color], index) => {
    const t = (index + .5) / shops.length
    const f = start[0] + t * df, r = start[1] + t * dr
    const place = (x, depth) => [f + x * df / length + depth * nf, r + x * dr / length + depth * nr]
    q.box(...place(0, .32), 1.55, piece * .93, 2.61, .27, 0x3f4945, yaw)
    q.box(...place(0, .51), 2.96, piece * .96, .49, .21, color, yaw)
    q.label(...place(0, .64), 2.96, piece * .88, .43, yaw, name, '#fff4cc')
    for (let i = 0; i < 9; i++) {
      const x = piece * ((i + .5) / 9 - .5)
      q.plate(q.at(...place(x, .43), 2.66), q.at(...place(x, 1.88), 2.27), piece / 9 + .011,
        i % 3 === 1 ? 0xd5c5ac : color, .071)
    }
    for (let i = -1; i <= 1; i++) q.box(...place(piece * .29 * i, .49), 1.36, .08, 2.17, .1, pale, yaw)
    q.box(...place(0, .39), .44, piece * .88, .44, .32, 0x7d8277, yaw)
  })
}

function kamTin(q) {
  // Follow the two mapped storefront elevations at the corner of Kam Tin Centre.
  frontage(q, [20, -7], [32, 9], [
    ['錦田中心', 0x8d4d38], ['鮮果蔬菜', 0x586645], ['錦田士多', 0x366b75],
  ])
  frontage(q, [32, 9], [66, -22], [
    ['茶餐廳', 0x8f4233], ['錦田街市', 0x3c6d62], ['餅店', 0x97784a], ['生活百貨', 0x6d4736],
  ])
  const [x, z] = q.point(18.1, 2.8)
  if (q.clear(x, z, 2.3)) q.tree(x, z, 10.8, 5.1, q.random, leafColors)
}

function villageHouse(q, f, r, floors, tint) {
  const h = floors * 2.8
  q.box(f, r, h / 2, 6.1, h, 7.2, tint)
  q.box(f, r, h + .14, 6.38, .30, 7.6, 0x8e9386)
  q.box(f - 1.6, r + 1.2, h + .47, 2.3, .8, 2.25, tint)
  for (let i = 1; i <= floors; i++) {
    const y = i * 2.8 - 1.4
    q.box(f, r + 3.67, y, .15, 1.7, 4.75, 0x385759)
    q.box(f, r + 3.85, y - .92, 1.1, .20, 5.3, tint)
    q.box(f + .55, r + 3.85, y - .48, .10, .66, 5.2, 0x586963)
    q.box(f - 3.73, r + .2, y, 5.0, 1.5, .11, 0x537373)
    for (const d of [-1.7, 0, 1.7]) {
      q.box(f + d, r + 3.96, y - .05, .12, 1.67, .13, tint)
      q.box(f - 3.80, r + d, y, .10, 1.68, .16, tint)
    }
  }
}

function busBay(q, f, r, end, width, name, color) {
  const surface = 0x747877
  for (let n = f; n < end; n += 2) {
    const spread = Math.min(width, (n - f + 1) * .48, (end - n + 1) * .52)
    if (spread < .6) continue
    const edge = r + (n - f) * .13
    q.box(n, edge, .18, spread, .052, 2.04, surface)
    q.box(n, edge + spread * .48, .22, .10, .015, 1.3, yellow)
  }
  const pole = q.at(f + 7, r - width * .55, 0)
  const top = [pole[0], pole[1] + 2.55, pole[2]]
  q.beam(pole, top, .092, 0x535e59, true)
  q.box(f + 7, r - width * .55, 2.43, .58, .71, .13, color)
  q.label(f + 6.91, r - width * .55, 2.43, .53, .62, Math.PI, name, '#fff3c9')
}

function kamSheung(q) {
  frontage(q, [6, -2], [21, -2.5], [
    ['上村', 0x4f6558], ['石崗', 0x987c52], ['鄉村服務', 0x5e7366],
  ])
  for (const f of [6.5, 13.0, 19.4]) {
    q.box(f, -1.9, 4.25, .22, 1.26, 3.1, 0x536663)
    q.box(f, -2.23, 3.64, 1.04, .15, 3.23, 0xa6a594)
    q.box(f, -1.70, 3.86, .095, .57, 3.2, 0x628478)
  }
  villageHouse(q, 26, -10.4, 3, 0xc3c0ae)
  villageHouse(q, 36, -12.2, 2, 0xb4bcae)
  q.wall(2, -5.2, 20, 1.0, 0xb5a995, .49, -3.8)
  q.wall(18, -13.5, 29, 1.05)
  busBay(q, 26, -.5, 55, 5.4, ['上村', 'SHEUNG TSUEN'], 0x9b392d)
  q.coach(43, 1.3, .20, 0xa42d28, 6.95)
  q.woods(21, 117, [-17, -24, -30, 49], 17, 6, 5.3)
  for (const [f, r] of [[28, -16], [34, -18]]) {
    const [x, y, z] = q.at(f, r)
    q.beam([x, y, z], [x, y + 13, z], .29, timber, true)
    for (let i = 0; i < 7; i++) {
      const radius = 1.72 - i * .20
      q.leaf(x, y + 4.9 + i * 1.17, z, radius, 1.38, radius, leafColors[i % leafColors.length], i)
    }
  }
}

function taiO(q) {
  q.woods(-5, 128, [-9, -14, -23, -36, -48], 7.9, 6.4, 6.8)
  q.rail(3, -5.6, 56, -6.1, 0x717d75, 1.7)
  q.rail(57, -6.1, 119, -13, 0x717d75, 1.7)
  q.rail(27, 7.8, 62, 6.6, 0x8a968d, 1.5)
  q.stripe([820104873, 820104874, 820104875], 106, [-.145, .145], white)
  for (const [f, r, angle] of [[33, 17, 1.4], [47, 17, 1.46], [59, 16, 1.45]]) q.coach(f, r, angle, 0xb86742)
  for (let f = 27; f < 63; f += 12) {
    q.box(f, 14, .17, 8.2, .09, 7.2, 0x9da29a)
    q.box(f + 3.9, 13, .224, .11, .015, 8.5, white, Math.PI / 2)
  }
  for (const r of [-6.1, 7.4]) {
    q.box(24, r, 1.51, .085, 3.03, .085, 0x6d7774)
    q.box(24, r, 2.47, 1.34, .55, .11, 0xa34138)
    q.label(23.93, r, 2.47, 1.28, .52, Math.PI, ['減速慢駛', 'REDUCE SPEED'], '#fff1d6', '#a34138')
  }
  for (let i = 0; i < 8; i++) {
    const f = 9 + i * 5, r = -5.68 - i * .063
    q.box(f, r, .59, .09, .63, 3.4, i % 3 === 0 ? 0xa76654 : 0x49869b)
  }
}

function ngongPing(q) {
  q.woods(-4, 112, [8, 16, 32, 41], 8.9, 7.5, 6.5)
  q.woods(-11, 37, [-10.2, -17, -27], 9.4, 6, 4.8)
  q.woods(66, 125, [-25, -37], 12.4, 7.2, 5.3)
  q.stripe([712183952], 36, [2.89, 3.12], yellow, .105)
  q.groundLabel(...q.at(15.5, -.65, .079), 2.25, 5.9, -q.angle,
    ['巴士站', 'BUS STOP'], '#f3f1dd')
  // Stone paifang at the edge of the village forecourt. The central opening
  // is taller, with lower tiered roofs above the two side bays.
  const f = 49.5, r = -11.6, stone = 0xe3dfcd, recess = 0xb7b4a7
  for (const [off, h, w] of [[-8, 5.2, 1.04], [-3.5, 7.7, 1.21], [3.5, 7.7, 1.21], [8, 5.2, 1.04]]) {
    const R = r + off
    if (!q.clear(...q.point(f, R), .65)) continue
    q.box(f, R, .30, 1.55, .62, 1.47, recess)
    q.box(f, R, .80, 1.31, .56, 1.34, stone)
    q.box(f, R, h / 2 + .23, w, h, w, stone)
    q.box(f, R, h + .29, w + .31, .39, w + .32, recess)
    q.box(f, R, h + .58, w + .81, .31, w + .77, stone)
    for (const side of [-1, 1]) {
      q.box(f - .56, R + side * w * .36, h * .56, .085, h * .29, .045, recess)
    }
  }
  for (const [offset, y, w] of [[0, 6.37, 8.0], [-5.75, 4.67, 5.2], [5.75, 4.67, 5.2]]) {
    q.box(f, r + offset, y, w, .65, .99, stone)
    q.box(f, r + offset, y + .64, w + .65, .25, 1.15, recess)
    q.box(f, r + offset, y + 1.47, w + 1.1, .18, 1.64, 0xc7c3b2)
    q.box(f, r + offset, y + 1.71, w + .62, .25, 1.23, stone)
    q.box(f, r + offset, y + 2.00, w + .18, .32, .81, stone)
    q.box(f, r + offset, y + 2.19, w + .83, .15, .29, recess)
    for (const sign of [-1, 1]) {
      q.beam(q.at(f, r + offset + sign * w * .44, y + 2.2), q.at(f, r + offset + sign * (w * .55 + .51), y + 2.54), .22, stone)
      q.beam(q.at(f, r + offset + sign * (w * .5 + .30), y + 1.52), q.at(f, r + offset + sign * (w * .55 + .43), y + 1.76), .13, stone)
    }
  }
  q.label(f - .54, r, 7.29, 3.54, .57, Math.PI, '昂坪', '#565044', '#d9d5c4')
}

const sites = [
  ['Hiram’s Highway verges', 8374.55, -4662.33, 145, hirams],
  ['Tai Mong Tsai Road parking and wooded verges', 10468.83, -8303.68, 350, taiMong],
  ['Sai Kung seafood waterfront and sampan berths', 10492.25, -7676.33, 64.9, waterfront],
  ['Ma On Shan estate edge', 6465.69, -12440.42, 205, maOnShan],
  ['Tai Po Tai Wo Road footbridge stairs and median', -48.33, -15612.11, 261, taiPo],
  ['Lam Kam Road woodland', -2537.62, -16475.45, 22, lamKam],
  ['Sha Tau Kok Road woodland', 3287.4, -24472.88, 75.7, shaTauKok],
  ['Kam Tin Centre shops', -10829.49, -14400.74, 321.5, kamTin],
  ['Kam Sheung Road village and bus pull-in', -6885.08, -13471.07, 213, kamSheung],
  ['Tai O Road terminus', -31687.6, 6332.69, 104, taiO],
  ['Ngong Ping Road village entrance', -27421.85, 6040.50, 97, ngongPing],
]

export function ruralDetails(world, net, data) {
  const groups = new Map()
  return (x, z) => {
    for (const [index, [name, X, Z, heading, build]] of sites.entries()) {
      let group = groups.get(index)
      const active = Math.abs(x - X) < 355 && Math.abs(z - Z) < 355
      if (!active) {
        if (group) group.visible = false
        continue
      }
      if (!group) {
        group = new T.Group()
        group.position.set(X, 0, Z)
        group.name = name
        const detail = setup(group, X, Z, heading, net, 3209 + 467 * index)
        build(detail, data)
        detail.finish()
        world.add(group)
        groups.set(index, group)
      }
      group.visible = true
    }
  }
}
