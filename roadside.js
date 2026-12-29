import {signContext} from './mobile-profile.js'
import {fixture,bindObject} from './breakaway.js'
import * as T from 'three'
import {height} from './elevation.js'

const metal = new T.MeshLambertMaterial({color: 0x737d80})
const darkMetal = new T.MeshLambertMaterial({color: 0x444d50})
const amber = new T.MeshBasicMaterial({color: 0xffe0a0})
const unitBox = new T.BoxGeometry(1, 1, 1)
const unitPole = new T.CylinderGeometry(.43, .5, 1, 8)

function part(group, material, geometry, dimensions, position, solid = false) {
  const mesh = new T.Mesh(geometry, material)
  mesh.scale.set(...dimensions)
  mesh.position.set(...position)
  if (solid) mesh.userData.solid = true
  group.add(mesh)
  return mesh
}

function boardMaterial(profile, background, type) {
  const canvas = document.createElement('canvas')
  const ctx=signContext(canvas,768,256)
  ctx.fillStyle = background
  ctx.fillRect(0, 0, 768, 256)
  ctx.strokeStyle = '#faf8ed'
  ctx.lineWidth = type === 'shop' ? 5 : 9
  ctx.strokeRect(13, 13, 742, 230)
  if (type !== 'wayfinding') {
    ctx.fillStyle = type === 'shop' ? profile.accent : background
    ctx.globalAlpha = type === 'shop' ? .65 : 1
    ctx.fillRect(24, 24, 720, 208)
    ctx.globalAlpha = 1
  }
  ctx.fillStyle = '#fffdf5'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '700 75px "PingFang HK", "Microsoft JhengHei", sans-serif'
  ctx.fillText(profile.sign[0], 384, 89, 650)
  ctx.font = '600 53px Arial, sans-serif'
  ctx.fillText(profile.sign[1], 384, 164, 675)
  if (type === 'gantry') {
    ctx.beginPath()
    ctx.moveTo(372, 200)
    ctx.lineTo(396, 200)
    ctx.lineTo(396, 215)
    ctx.lineTo(416, 215)
    ctx.lineTo(384, 237)
    ctx.lineTo(352, 215)
    ctx.lineTo(372, 215)
    ctx.closePath()
    ctx.fill()
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return new T.MeshBasicMaterial({map})
}

function drawBoard(group, profile, type, width, tall, x, y, bothFaces = false) {
  const background = type === 'shop' ? '#283839'
    : type === 'gantry' && ['express', 'coastal', 'mountain', 'industrial'].includes(profile.style)
      ? '#176449'
      : '#15558a'
  part(group, darkMetal, unitBox, [width, tall, .15], [x, y, 0], true)
  const geometry = new T.PlaneGeometry(width, tall)
  const material = boardMaterial(profile, background, type)
  for (const direction of bothFaces ? [1, -1] : [1]) {
    const face = new T.Mesh(geometry, material)
    face.position.set(x, y, direction * .081)
    face.rotation.y = direction < 0 ? Math.PI : 0
    group.add(face)
  }
}

function nearSegments(roads, x, z) {
  const segments = []
  for (const r of roads) {
    if (r.tunnel) continue
    for (let i = 1; i < r.p.length; i++) {
      const [ax, az] = r.p[i - 1], [bx, bz] = r.p[i]
      if (Math.max(ax, bx) < x - 110 || Math.min(ax, bx) > x + 110 ||
          Math.max(az, bz) < z - 110 || Math.min(az, bz) > z + 110) continue
      const len = Math.hypot(bx - ax, bz - az)
      if (len > 0) segments.push({ax, az, len, dx: (bx - ax) / len, dz: (bz - az) / len, r, index:i})
    }
  }
  return segments
}

function project(segment, x, z) {
  const {ax, az, len, dx, dz} = segment
  const t = Math.max(0, Math.min(len, (x - ax) * dx + (z - az) * dz))
  const px = ax + t * dx, pz = az + t * dz
  return {x: px, z: pz, t, d: Math.hypot(px - x, pz - z)}
}

function roadAhead(stop, segments, distance, direction = stop.profile.heading * Math.PI / 180) {
  const fx = Math.sin(direction), fz = -Math.cos(direction)
  const x = stop.x + fx * distance, z = stop.z + fz * distance
  let best = Infinity, result
  for (const segment of segments) {
    if (segment.r.en !== stop.profile.road) continue
    const alignment = segment.dx * fx + segment.dz * fz
    if (Math.abs(alignment) < .66) continue
    const projected = project(segment, x, z)
    const score = projected.d + 5 * (1 - Math.abs(alignment))
    if (score >= best) continue
    best = score
    const orientation = Math.sign(alignment)
    result = {...projected, dx: segment.dx * orientation, dz: segment.dz * orientation, width: segment.r.w}
  }
  return result
}

function shoulder(point, segments, side, clearance, postOffset = 0) {
  const start = point.width / 2 + clearance
  for (let offset = start; offset <= start + 19; offset += 1) {
    const x = point.x - point.dz * side * offset
    const z = point.z + point.dx * side * offset
    const positions = postOffset ? [-postOffset, 0, postOffset] : [0]
    if (positions.every(along => segments.every(s =>
      project(s, x + point.dx * along, z + point.dz * along).d > s.r.w / 2 + clearance))) {
      return {x, z, offset: side * offset}
    }
  }
}

const streetName = name => name?.replaceAll('’', "'")

function roadNameSign(group, point, segments, profile) {
  const [zh, en] = profile.sign;
  let closest
  for (const segment of segments) {
    if (segment.r.deck || (streetName(segment.r.en) !== streetName(en) && segment.r.zh !== zh)) continue
    const center = project(segment, point.x, point.z)
    if (center.d < (closest?.d ?? Infinity)) {
      closest = {...center, dx: segment.dx, dz: segment.dz, width: segment.r.w}
    }
  }
  const shop = ['market', 'tram', 'luxury'].includes(profile.style)
  const clearance = shop ? 2.3 : 1.4
  for (const alignment of closest ? [closest, point] : [point]) {
    for (const width of [shop ? 3.6 : 3.1, 2.15]) {
      const postOffset = width / 2 - .23
      const site = shoulder(alignment, segments, -1, clearance, postOffset) ||
        shoulder(alignment, segments, 1, clearance, postOffset)
      if (!site) continue
      const ground = height(site.x, site.z)
      const sign = new T.Group()
      sign.position.set(site.x, ground, site.z)
      sign.rotation.y = Math.atan2(-alignment.dz, alignment.dx)
      group.add(sign)
      const bottom = 2.56
      for (const offset of [-postOffset, postOffset]) {
        const base = height(site.x + alignment.dx * offset, site.z + alignment.dz * offset) - ground - .15
        const poleHeight = bottom - base + .03
        part(sign, metal, unitPole, [.13, poleHeight, .13], [offset, base + poleHeight / 2, 0], true)
      }
      drawBoard(sign, profile, shop ? 'shop' : 'wayfinding', width, 1.22, 0, bottom + .61, true)
      const item = fixture('sign', site, ground)
      sign.traverse(m => { if (m.isMesh) bindObject(m, item) })
      return
    }
  }
}

function roadSign(group, point, segments, profile, gantry, streetPlate) {
  if (streetPlate) return roadNameSign(group, point, segments, profile)
  const shop = !gantry && ['market', 'tram', 'luxury'].includes(profile.style)
  const clearance = shop ? 2.3 : 1.4
  const left = shoulder(point, segments, -1, clearance)
  const right = shoulder(point, segments, 1, clearance)
  if (!left && !right) return
  const sign = new T.Group()
  const ground = height(point.x, point.z)
  sign.position.set(point.x, ground, point.z)
  sign.rotation.y = Math.atan2(-point.dx, -point.dz)
  group.add(sign)
  const supports = gantry ? [left, right].filter(Boolean) : [profile.road==='Tai Tam Road' ? right || left : left || right]
  let underside = gantry ? 6.7 : 2.7
  if (gantry) {
    const start = Math.min(left?.offset ?? 0, right?.offset ?? 0)
    const end = Math.max(left?.offset ?? 0, right?.offset ?? 0)
    const samples = Math.ceil((end - start) / .75)
    for (let i = 0; i <= samples; i++) {
      const offset = start + (end - start) * i / Math.max(1, samples)
      const x = point.x - point.dz * offset, z = point.z + point.dx * offset
      for (const segment of segments) {
        if (!segment.r.deck) continue
        const q = project(segment, x, z)
        if (q.d > segment.r.w / 2 + .65) continue
        const {index, r, len} = segment
        const deck = r.y[index - 1] + (r.y[index] - r.y[index - 1]) * q.t / len - ground
        if (deck < 10.9) underside = Math.max(underside, deck + 5.25)
      }
    }
  }
  for (const support of supports) {
    const base = height(support.x, support.z) - ground - .15
    const poleHeight = underside - base
    const diameter = gantry ? .44 : .18
    part(sign, metal, unitPole, [diameter, poleHeight, diameter], [support.offset, base + poleHeight / 2, 0], true)
  }
  if (gantry) {
    const start = Math.min(left?.offset ?? 0, right?.offset ?? 0)
    const end = Math.max(left?.offset ?? 0, right?.offset ?? 0)
    part(sign, metal, unitBox, [end - start + .38, .34, .35], [(start + end) / 2, underside, 0], true)
    drawBoard(sign, profile, 'gantry', Math.min(8.1, Math.max(4.6, point.width * .72)), 2.0, 0, underside + .67)
  } else {
    drawBoard(sign, profile, shop ? 'shop' : 'wayfinding', shop ? 3.6 : 3.1, 1.22, supports[0].offset, underside + .47)
    const {x,z}=supports[0],item=fixture('sign',{x,z},height(x,z))
    sign.traverse(m=>{if(m.isMesh)bindObject(m,item)})
  }
}

export function roadside(world, data, stops) {
  const groups = []
  const roadNames = new Set(data.roads.flatMap(road => [streetName(road.en), road.zh]).filter(Boolean))
  for (const stop of stops) {
    if ([7,9,13,15,23].includes(stop.profile.index))continue
    const {x, z, profile} = stop
    const segments = nearSegments(data.roads, x, z)
    const group = new T.Group()
    group.visible = false
    world.add(group)
    groups.push({x, z, group})

    const gantry = profile.has('gantry')
    const streetPlate = !gantry && (roadNames.has(streetName(profile.sign[1])) || roadNames.has(profile.sign[0]))
    for (const distance of gantry ? [27, 8, 15] : [15, 8, 24]) {
      const point = roadAhead(stop, segments, distance)
      if (!point || point.d > 14) continue
      roadSign(group, point, segments, profile, gantry, streetPlate)
      if (group.children.length) break
    }
    if (!group.children.length) {
      const point = roadAhead(stop, segments, 12, stop.e.ang)
      if (point) roadSign(group, point, segments, profile, gantry, streetPlate)
    }

    if (profile.has('masts')) {
      for (const distance of [20, 46]) {
        const point = roadAhead(stop, segments, distance)
        if (!point || point.d > 15) continue
        const edge = shoulder(point, segments, 1, 1.6)
        if (!edge) continue
        const y = height(edge.x, edge.z)
        const start=group.children.length
        part(group, metal, unitPole, [.32, 9.8, .32], [edge.x, y + 4.9, edge.z], true)
        const arm = part(group, metal, unitBox, [1.55, .15, .2], [edge.x, y + 9.65, edge.z])
        arm.rotation.y = Math.atan2(-point.dx, -point.dz)
        part(group, amber, unitBox, [.3, .08, .29], [edge.x + point.dz * .65, y + 9.56, edge.z - point.dx * .65])
        const item=fixture('mast',edge,y)
        for(const m of group.children.slice(start))bindObject(m,item)
      }
    }
  }
  world.updateMatrixWorld(true)
  return (x, z) => {
    for (const item of groups) item.group.visible = (item.x - x) ** 2 + (item.z - z) ** 2 < 280 ** 2
  }
}
