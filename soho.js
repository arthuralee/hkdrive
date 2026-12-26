import * as T from 'three'
import {height} from './elevation.js'
import {frontage} from './photo-fronts.js'

const green = 0x4e6854
const tiles = 0x73877a
const slate = 0x38403c
const handrail = 0x252b25
const silver = 0x8e9690
const granite = 0x827a6b

function streetGeometry(world) {
  const group = new T.Group()
  group.name = 'Shelley Street · Central–Mid-Levels Escalator'
  const batches = new Map()
  const object = new T.Object3D()
  const direction = new T.Vector3()
  const up = new T.Vector3(0, 1, 0)

  function instance(material) {
    object.updateMatrix()
    if (!batches.has(material)) batches.set(material, [])
    batches.get(material).push(object.matrix.clone())
  }

  function box(position, size, angle, material) {
    object.position.set(...position)
    object.scale.set(...size)
    object.rotation.set(0, angle, 0)
    instance(material)
  }

  function beam(a, b, width, depth, material) {
    direction.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    object.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)
    object.scale.set(width, direction.length(), depth)
    object.quaternion.setFromUnitVectors(up, direction.normalize())
    instance(material)
  }

  function run(A, B, {landing = false, portal = false} = {}) {
    const length = Math.hypot(B[0] - A[0], B[1] - A[1])
    const dx = (B[0] - A[0]) / length
    const dz = (B[1] - A[1]) / length
    const angle = Math.atan2(-dz, dx)
    const local = (t, y, u = 0) => [A[0] + dx * t - dz * u, y, A[1] + dz * t + dx * u]
    const gradeAt = (t, u) => {
      const [x, , z] = local(t, 0, u)
      return height(x, z)
    }
    const start = height(...A) + .27
    const end = Math.max(start + (landing ? 0 : .10 * length), height(...B) + .27)
    const samples = Math.ceil(length / .75)
    const floor = [start]
    for (let i = 1; i <= samples; i++) {
      const t = i * length / samples
      floor.push(Math.max(floor[i - 1], gradeAt(t, 0) + .24, start + (end - start) * i / samples))
    }
    const grade = t => {
      const sample = T.MathUtils.clamp(t / length * samples, 0, samples)
      const i = Math.min(samples - 1, Math.floor(sample))
      return T.MathUtils.lerp(floor[i], floor[i + 1], sample - i)
    }
    const stairOffset = 1.83
    const stepCount = Math.ceil(length / .31)
    for (let i = 0; i < stepCount; i++) {
      const t = (i + .5) * length / stepCount
      const y = grade(t)
      const step = length / stepCount
      const exit = t < .81 || t > length - .81 || landing
      box(local(t, y - .19), [step + .014, .35, 1.64], angle, exit ? silver : slate)
      if (!exit) {
        box(local(t + step * .44, y + .003), [.019, .018, 1.21], angle, 0xb1a67e)
        if (t < 2.1 || t > length - 2.1) {
          for (let rib = -6; rib <= 6; rib++) {
            box(local(t, y + .001, .09 * rib), [step * .90, .009, .012], angle, 0x616661)
          }
        }
      }
      const stairY = gradeAt(t, stairOffset) + .19
      const stairGround = Math.min(stairY - .17, gradeAt(t, stairOffset - .76), gradeAt(t, stairOffset + .76))
      box(local(t, (stairY + stairGround) / 2, stairOffset), [step + .015, stairY - stairGround + .09, 1.58], angle, i % 3 === 0 ? granite : 0x746f65)
      box(local(t + step * .44, stairY + .061, stairOffset), [.043, .024, 1.52], angle, 0xa59b83)
    }

    const spans = Math.ceil(length / 2.8)
    for (const u of [-.81, .81]) {
      for (let i = 0; i < spans; i++) {
        const a = i * length / spans
        const b = (i + 1) * length / spans
        beam(local(a, grade(a) + .81, u), local(b, grade(b) + .81, u), .10, .10, handrail)
        beam(local(a, grade(a) + .22, u), local(b, grade(b) + .22, u), .12, .17, silver)
      }
      const casings = Math.ceil(length / .65)
      for (let i = 0; i < casings; i++) {
        const t = (i + .5) * length / casings
        box(local(t, grade(t) + .43, u), [length / casings + .02, .65, .084], angle, 0x78847d)
        box(local(t, grade(t) + .39, u * 1.055), [.015, .52, .013], angle, 0x5b665e)
      }
    }
    for (const u of [1.05, 2.61]) {
      for (let i = 0; i <= spans; i++) {
        const t = i * length / spans
        const y = gradeAt(t, u)
        box(local(t, y + .54, u), [.063, 1.06, .063], angle, silver)
        if (i < spans) {
          const next = (i + 1) * length / spans
          const nextY = gradeAt(next, u)
          for (const h of [.40, .96]) beam(local(t, y + h, u), local(next, nextY + h, u), .055, .055, silver)
        }
      }
    }
    const canopyMid = 2.78
    for (let i = 0; i <= spans; i++) {
      const t = i * length / spans
      const y = grade(t)
      const entrance = portal && i === 0
      for (const u of [-1.04, 1.04]) {
        const head = y + canopyMid
        const foundation = Math.min(y + .40, gradeAt(t, u) - .22)
        const foot = Math.min(y + .51, foundation + 1.22)
        box(local(t, (foot + foundation) / 2, u), [entrance ? .36 : .22, foot - foundation, entrance ? .36 : .22], angle, tiles)
        box(local(t, (head + foot) / 2, u), [entrance ? .20 : .135, head - foot, entrance ? .20 : .135], angle, green)
        if (entrance) {
          for (let band = foundation + .1; band < foot; band += .12) {
            box(local(t, band, u), [.364, .012, .364], angle, 0x687369)
          }
        }
      }
      // The green canopy has a shallow corrugated vault and silver side flashing.
      const roof = u => y + canopyMid + .43 * (1 - (u / 1.23) ** 2)
      for (let j = 0; j < 8; j++) {
        const u = (j - 4) * .31
        const v = u + .31
        beam(local(t, roof(u), u), local(t, roof(v), v), .095, .12, green)
      }
      if (i < spans) {
        const next = (i + 1) * length / spans
        const rise = grade(next) - y
        for (let j = 0; j < 12; j++) {
          const u = (j - 5.5) * .205
          beam(local(t, roof(u) + .06, u), local(next, roof(u) + rise + .06, u), .208, .108, j % 2 ? 0x939d93 : 0xaeb8ad)
        }
        for (const u of [-1.24, 1.24]) {
          beam(local(t, y + canopyMid - .07, u), local(next, y + rise + canopyMid - .07, u), .14, .31, green)
          beam(local(t, y + canopyMid + .025, u), local(next, y + rise + canopyMid + .025, u), .079, .049, silver)
        }
        beam(local(t + .37, y + canopyMid + .11, 0), local(t + 1.41, grade(t + 1.41) + canopyMid + .11, 0), .095, .069, 'lamp')
      }
    }
    if (portal) {
      box(local(-.08, start + 2.57, 0), [.17, .34, 1.96], angle, green)
      box(local(-.09, start + .047, 0), [.17, .078, 1.85], angle, 0xb59a5a)
    }
  }

  // Footway surveys put the top and bottom portals on opposite sides of
  // Staunton. The span across the live road is open at street level.
  run([-1714.52, 3098.59], [-1729.80, 3114.89])
  run([-1729.80, 3114.89], [-1741.21, 3127.14], {portal: true})
  run([-1745.25, 3131.42], [-1761.06, 3149.36], {portal: true})
  run([-1761.06, 3149.36], [-1764.20, 3152.20], {landing: true})
  run([-1764.20, 3152.20], [-1783.95, 3174.46])
  run([-1789.27, 3179.85], [-1803.98, 3199.27], {portal: true})

  // Keep the red footway barriers and the direction post behind the kerb.
  for (const [x, z, angle] of [[-1747.52, 3131.06, -.76], [-1743.44, 3125.52, -.76]]) {
    const ground = height(x, z)
    const red = 0x863a37
    for (const sign of [-1, 1]) {
      box([x + .57 * Math.cos(angle) * sign, ground + .42, z - .57 * Math.sin(angle) * sign], [.065, .84, .065], angle, red)
    }
    for (const y of [.45, .83]) box([x, ground + y, z], [1.15, .066, .067], angle, red)
  }
  const signX = -1743.96
  const signZ = 3133.01
  const signY = height(signX, signZ)
  box([signX, signY + 1.45, signZ], [.075, 2.9, .075], 0, silver)
  for (let i = 0; i < 4; i++) {
    box([signX + .18 * (i % 2 ? -1 : 1), signY + 2.77 - i * .21, signZ], [.71, .18, .045], -.74, 0x942d5f)
  }

  const unit = new T.BoxGeometry()
  for (const [color, matrices] of batches) {
    const material = color === 'lamp'
      ? new T.MeshLambertMaterial({color: 0xd6ccb1, emissive: 0xbfa16b, emissiveIntensity: .74})
      : new T.MeshLambertMaterial({color})
    const mesh = new T.InstancedMesh(unit, material, matrices.length)
    matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix))
    mesh.castShadow = color !== 'lamp'
    mesh.receiveShadow = true
    group.add(mesh)
  }
  world.add(group)
}

function stauntons(world) {
  const corner = [-1751.36, 3130.20]
  const front = frontage(world, 'Staunton’s · 10 Staunton Street', corner, [-1755.10, 3126.64])
  const {length: l, block, picture, grade, finish} = front
  const sill = Math.min(grade(0), grade(l)) + .07
  block(0, l, sill - .27, 5.99, -.10, .07, 0xd5cec0)
  picture('sohobar', .49, l - .32, sill + .05, 2.65, .085, [247,405,601,444,607,583,224,627], .51, .72)
  picture('sohobar', .49, l - .32, 2.66, 3.61, .11, [248,302,596,371,601,444,247,405], .24, .85)
  picture('sohobar', .03, l - .05, 3.89, 4.14, .16, [214,232,629,337,627,355,209,259], 0, .59)
  block(0, l, 3.64, 3.85, .04, .35, 0xdbd0be)
  block(0, l, 4.14, 4.31, -.03, .41, 0xd5c8b6)
  picture('sohobar', .20, l - .05, 4.31, 6.0, .082, [211,91,504,205,505,286,210,199], .55, .48)
  for (const t of [.1, .34, .57, .81, .99]) {
    const x = t * l
    block(x - .038, x + .038, 4.3, 5.94, .055, .37, 0x323230)
  }
  for (const x of [.5, .5 + .26 * l, .5 + .54 * l, l - .33]) {
    block(x - .027, x + .027, sill, 3.63, .08, .16, 0x382d27)
  }
  block(.15, .41, 1.1, 2.07, .07, .13, 0xb33527)
  picture('sohobar', .18, .38, 1.14, 1.99, .14, [175,475,218,474,210,530,171,529], 0, .46)
  finish()

  const side = frontage(world, 'Staunton’s · Shelley Street', [-1753.05, 3131.96], corner)
  const s = side.length
  side.block(0, s, -.45, 4.2, -.1, .07, 0xe0d6c6)
  side.picture('sohobar', .12, s - .20, .24, 2.83, .081, [84,407,149,336,134,482,79,545], .62, .62)
  side.picture('sohobar', .01, s - .01, 3.58, 3.89, .12, [54,341,151,250,143,280,53,375], 0, .52)
  side.block(0, s, 3.9, 4.05, .02, .31, 0xc9bfab)
  side.finish()
}

function barista(world) {
  const {length: l, block, picture, grade, finish} = frontage(world, 'Barista Coffee Company · Chui Man House', [-1747.20, 3119.87], [-1743.10, 3123.69])
  const sill = Math.min(grade(0), grade(l)) + .05
  block(0, l, sill - .4, 4.7, -.09, .05, 0xccc5b7)
  picture('sohocafe', 1.16, l, 3.34, 4.45, .058, [145,89,479,102,478,197,139,190], 0, .45)
  picture('sohocafe', 1.17, l, 2.35, 3.34, .107, [139,192,477,199,477,317,135,314], 0, .88)
  block(1.12, l, 2.28, 2.39, .04, .24, 0xdfd4bc)
  picture('sohocafe', 1.62, l - .43, .14, 2.26, .074, [202,331,436,332,439,451,198,446], .62, .70)
  picture('sohocafe', 1.62, l - .43, .03, .58, .08, [199,470,303,471,308,571,194,576], .11, .49)
  block(0, 1.03, sill + .11, 2.57, .06, .11, 0x444139)
  picture('sohocafe', .02, 1.04, 2.65, 3.01, .084, [11,272,131,267,131,311,11,314], 0, .38)
  for (let i = 0; i <= 12; i++) {
    const u = .04 + i * .079
    block(u, u + .021, sill + .13, 2.5, .107, .137, 0x817564)
  }
  for (const u of [1.47, 2.14, 3.45, l - .38]) {
    block(u, u + .042, sill, 2.26, .076, .127, 0x42413b)
  }
  finish()
}

function laneCorner(world, A, B, steps) {
  const {length: l, block, picture, grade, finish} = frontage(world, 'Asiarich Court · Shelley Street', A, B)
  const sill = Math.min(grade(0), grade(l))
  block(0, l, sill - .4, 4.4, -.09, .072, 0x2c3236)
  if (steps) {
    picture('sohost202233', .15, .72, sill + 1.20, sill + 2.98, .082, [66,561,86,558,85,740,63,743], 0, .38)
  } else {
    block(.19, l * .64, sill + .10, 3.2, .069, .106, 0x292b29)
    picture('sohost202233', .28, l * .63, sill + .25, 3.06, .125, [8,591,38,552,36,724,5,738], .16, .36)
    block(l * .65, l * .99, sill + .09, 3.2, .069, .19, 0x353c3b)
    picture('sohost202233', l * .67, l * .97, .38, 2.8, .198, [174,607,248,579,247,696,174,715], .54, .3)
  }
  block(0, l, 4.40, 4.53, .045, .144, 0x97968c)
  finish()
}

function fiata(world) {
  const {length: l, block, picture, grade, finish} = frontage(world, 'Fiata · 8 Staunton Street', [-1734, 3142.85], [-1743.24, 3134.83])
  const shop = l * .76
  const sill = Math.min(grade(0), grade(shop)) + .11
  block(0, l, sill - .4, 4.9, -.09, .063, 0xc7c1ad)
  block(.19, shop + .08, sill, 4.0, .06, .104, 0x28313a)
  picture('sohost2022', .25, shop, sill + .05, 2.64, .12, [60,516,494,513,501,783,68,800], .59, .74)
  picture('sohost2022', .24, shop, 3.19, 4.00, .12, [18,293,504,295,518,443,7,443], 0, .84)
  block(.18, shop + .12, 2.66, 2.95, .08, .55, 0xcfc6ae)
  block(.18, shop + .12, 2.75, 3.03, .052, .15, 0xcfc6ae)
  for (const x of [.23, shop * .35, shop * .63, shop]) {
    block(x, x + .051, sill + .07, 2.68, .11, .165, 0x332c29)
  }
  block(shop + .65, l - .31, sill, 2.91, .05, .086, 0x3d3b34)
  picture('sohost2022', shop + .66, l - .32, sill + .16, 2.72, .099, [552,521,640,522,648,680,557,679], 0, .40)
  finish()
}

function alehouse(world) {
  const {length: l, block, picture, grade, finish} = frontage(world, 'McSorley’s Ale House · 46 Staunton Street', [-1848.44, 3034.61], [-1854.67, 3028.16])
  const sill = Math.min(grade(0), grade(l)) + .1
  block(0, l, sill - .3, 6.02, -.1, .12, 0x67372e)
  picture('sohocorner', .42, l - .51, sill + .04, 2.78, .148, [150,344,753,344,753,577,148,557], .50, .78)
  picture('sohocorner', .10, l - .14, 2.84, 3.45, .205, [79,269,886,250,885,312,73,326], .06, .8)
  picture('sohocorner', .40, l - .4, 3.57, 5.92, .144, [116,84,822,37,826,249,113,267], .83, .44)
  block(.04, l - .05, 2.75, 2.84, .09, .28, 0x6e4337)
  block(.04, l - .05, 3.45, 3.55, .09, .25, 0x63372b)
  block(.05, l - .05, 5.93, 6.06, .09, .31, 0x542f27)
  for (const u of [.41, l * .50, l - .53]) {
    block(u - .045, u + .045, sill + .02, 2.78, .14, .205, 0x3e322b)
  }
  finish()
}

export function soho(world) {
  streetGeometry(world)
  stauntons(world)
  barista(world)
  fiata(world)
  alehouse(world)
  laneCorner(world, [-1724.86, 3135.70], [-1734.95, 3126.48], false)
  laneCorner(world, [-1734.95, 3126.48], [-1738.33, 3130.12], true)
}
