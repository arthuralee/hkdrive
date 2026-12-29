import {signContext} from './mobile-profile.js'
import {fixture,bindRange,bindObject} from './breakaway.js'
import {height as terrain} from './elevation.js'
import {drapeTriangles,drapeLines} from './drape.js'
import {eastPointCrossingActive} from './people.js'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const GAUGE = 1.067
const WIRE_HEIGHT = 5.65
const CELL = 128
const BOX = new T.BoxGeometry(1, 1, 1)
const TUBE = new T.CylinderGeometry(1, 1, 1, 8)
const UP = new T.Vector3(0, 1, 0)
const directions = [
  ['堅尼地城', 'KENNEDY TOWN'], ['筲箕灣', 'SHAU KEI WAN'],
  ['跑馬地', 'HAPPY VALLEY'],
]
const liveries = [
  [120, 0x245440, 0xe7d8a3, 0xf1be62, 'HONG KONG TRAMWAYS'],
  [94, 0x265c76, 0xe4dec8, 0xa7d8da, '香港電車  HONG KONG TRAMWAYS'],
  [58, 0x852b2d, 0xe9ddc4, 0xf0ab66, '港島電車  ISLAND TRAM'],
  [173, 0x41685e, 0xebe6ca, 0xf7c98a, 'DING DING  叮叮'],
  [78, 0x272a2b, 0x414441, 0xa48654, '18 ON LAN STREET'],
  [24, 0x338044, 0xf1eee0, 0xc2caab, '香港電車  HONG KONG TRAMWAYS'],
]
const referenceTrams = [
  { x: 355.87, z: 3693.73, heading: 83, across: 5.8, ahead: 13, variant: 4 },
  { x: -2702.45, z: 2454.43, heading: 270, across: 5.8, ahead: 13, variant: 5 },
]
const steel = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.48, metalness: 0.28 })
const solid = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.77 })
const wire = new T.LineBasicMaterial({ color: 0x403e39 })
const glass = new T.MeshStandardMaterial({
  color: 0xacc9cc, metalness: 0.08, roughness: 0.24, transparent: true,
  opacity: 0.3, depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
})

function paintedGeometry(parts) {
  if (!parts.length) return null
  const result = mergeGeometries(parts)
  for (const part of parts) part.dispose()
  return result
}

function painter() {
  const parts = []
  let vertices=0
  const color = new T.Color()
  const matrix = new T.Matrix4()
  const pose = new T.Object3D()
  const axis = new T.Vector3()

  function add(primitive, tint, painted = true) {
    const geometry = primitive.clone().applyMatrix4(matrix)
    if (painted) {
      color.setHex(tint)
      const count = geometry.attributes.position.count
      const colors = new Float32Array(count * 3)
      for (let i = 0; i < colors.length; i += 3) {
        colors[i] = color.r
        colors[i + 1] = color.g
        colors[i + 2] = color.b
      }
      geometry.setAttribute('color', new T.BufferAttribute(colors, 3))
    }
    vertices+=geometry.attributes.position.count
    parts.push(geometry)
  }

  const pane = new T.PlaneGeometry(1, 1)
  return {
    get count(){return vertices},
    box(x, y, z, width, height, depth, tint, yaw = 0) {
      pose.position.set(x, y, z)
      pose.rotation.set(0, yaw, 0)
      pose.scale.set(width, height, depth)
      pose.updateMatrix()
      matrix.copy(pose.matrix)
      add(BOX, tint)
    },
    rod(a, b, radius, tint) {
      axis.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
      const length = axis.length()
      if (length < 0.0001) return
      pose.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)
      pose.quaternion.setFromUnitVectors(UP, axis.multiplyScalar(1 / length))
      pose.scale.set(radius, length, radius)
      pose.updateMatrix()
      matrix.copy(pose.matrix)
      add(TUBE, tint)
    },
    pane(x, y, z, width, height, yaw) {
      pose.position.set(x, y, z)
      pose.rotation.set(0, yaw, 0)
      pose.scale.set(width, height, 1)
      pose.updateMatrix()
      matrix.copy(pose.matrix)
      add(pane, 0xffffff, false)
    },
    finish() {
      pane.dispose()
      return paintedGeometry(parts)
    },
  }
}

const key = (x, z, size) => `${Math.floor(x / size)},${Math.floor(z / size)}`
const lengthOf = (a, b) => Math.hypot(b.x - a.x, b.z - a.z)

function network(ways) {
  const nodes = new Map()
  const seen = new Set()
  const edges = []
  const grid = new Map()
  const cell = 32

  function node([x, z]) {
    const id = `${Math.round(x * 10)},${Math.round(z * 10)}`
    if (!nodes.has(id)) nodes.set(id, { id: nodes.size, x, z, edges: [] })
    return nodes.get(id)
  }

  for (const { p, reverse = false } of ways) {
    for (let i = 1; i < p.length; i++) {
      const a = node(p[i - 1])
      const b = node(p[i])
      const length = lengthOf(a, b)
      const id = a.id < b.id ? `${a.id},${b.id}` : `${b.id},${a.id}`
      if (length < 0.08 || seen.has(id)) continue
      seen.add(id)
      const edge = { a, b, length, reverse, dx: (b.x - a.x) / length, dz: (b.z - a.z) / length }
      a.edges.push(edge)
      b.edges.push(edge)
      edges.push(edge)
      for (let x = Math.floor(Math.min(a.x, b.x) / cell); x <= Math.floor(Math.max(a.x, b.x) / cell); x++) {
        for (let z = Math.floor(Math.min(a.z, b.z) / cell); z <= Math.floor(Math.max(a.z, b.z) / cell); z++) {
          const tile = `${x},${z}`
          if (!grid.has(tile)) grid.set(tile, [])
          grid.get(tile).push(edge)
        }
      }
    }
  }

  function near(x, z) {
    const found = new Set()
    for (let i = Math.floor((x - 10) / cell); i <= Math.floor((x + 10) / cell); i++) {
      for (let j = Math.floor((z - 10) / cell); j <= Math.floor((z + 10) / cell); j++) {
        for (const edge of grid.get(`${i},${j}`) || []) found.add(edge)
      }
    }
    return found
  }

  function parallel(x, z, dx, dz, source) {
    let closest = 7
    let offset = 0
    for (const edge of near(x, z)) {
      if (edge === source || Math.abs(edge.dx * dx + edge.dz * dz) < 0.89) continue
      const along = (x - edge.a.x) * edge.dx + (z - edge.a.z) * edge.dz
      if (along < 0 || along > edge.length) continue
      const qx = edge.a.x + edge.dx * along - x
      const qz = edge.a.z + edge.dz * along - z
      const distance = Math.hypot(qx, qz)
      if (distance < 2.05 || distance >= closest) continue
      closest = distance
      offset = dx * qz - dz * qx
    }
    return offset
  }

  // Join the straightest continuations at switches to preserve the main running lines.
  for (const point of nodes.values()) {
    const remaining = point.edges.slice()
    point.continuation = new Map()
    while (remaining.length > 1) {
      let best = 0.02
      let pair
      for (let i = 0; i < remaining.length; i++) {
        const incoming = remaining[i]
        const signA = incoming.b === point ? 1 : -1
        for (let j = i + 1; j < remaining.length; j++) {
          const outgoing = remaining[j]
          const signB = outgoing.a === point ? 1 : -1
          const dot = (incoming.dx * outgoing.dx + incoming.dz * outgoing.dz) * signA * signB
          if (dot > best) {
            best = dot
            pair = [i, j]
          }
        }
      }
      if (!pair) break
      const second = remaining.splice(pair[1], 1)[0]
      const first = remaining.splice(pair[0], 1)[0]
      point.continuation.set(first, second)
      point.continuation.set(second, first)
    }
  }

  const trails = []
  function walk(start, first) {
    if (first.traced) return
    let point = start
    let edge = first
    const points = [point]
    const trailEdges = []
    let handedness = 0
    let surveyDirection = 0
    while (edge && !edge.traced) {
      edge.traced = true
      trailEdges.push(edge)
      const next = edge.a === point ? edge.b : edge.a
      const sign = edge.a === point ? 1 : -1
      const dx = edge.dx * sign
      const dz = edge.dz * sign
      const weight = Math.min(edge.length, 32)
      const side = parallel((point.x + next.x) / 2, (point.z + next.z) / 2, dx, dz, edge)
      handedness += Math.sign(side) * weight
      surveyDirection += sign * weight * (edge.reverse ? -1 : 1)
      point = next
      points.push(point)
      edge = point.continuation.get(edge)
    }
    if (handedness < -10 || Math.abs(handedness) <= 10 && surveyDirection < 0) {
      points.reverse()
      trailEdges.reverse()
    }
    let total = 0
    const spans = trailEdges.map((track, index) => {
      const a = points[index]
      const sign = track.a === a ? 1 : -1
      const span = { track, a, start: total, dx: track.dx * sign, dz: track.dz * sign }
      total += track.length
      track.span = span
      return span
    })
    const trail = { spans, length: total, closed: points.at(-1) === points[0], stops: [] }
    for (const span of spans) span.trail = trail
    trails.push(trail)
  }

  for (const point of nodes.values()) {
    for (const edge of point.edges) {
      if (!point.continuation.has(edge)) walk(point, edge)
    }
  }
  for (const edge of edges) walk(edge.a, edge)
  return { trails, edges, near, parallel }
}

function sample(trail, distance, out) {
  const { spans, length } = trail
  let low = 0
  let high = spans.length - 1
  const d = trail.closed ? (distance % length + length) % length : Math.max(0, Math.min(length, distance))
  while (low < high) {
    const middle = (low + high + 1) >> 1
    if (spans[middle].start <= d) low = middle
    else high = middle - 1
  }
  const span = spans[low]
  out.x = span.a.x + span.dx * (d - span.start)
  out.z = span.a.z + span.dz * (d - span.start)
  return span
}

function railNormal(point, edge) {
  const adjacent = point.continuation.get(edge)
  if (!adjacent) return [-edge.dz, edge.dx]
  const sign = (adjacent.a === point) === (edge.a === point) ? -1 : 1
  const dx = edge.dx + adjacent.dx * sign
  const dz = edge.dz + adjacent.dz * sign
  const projection = dx * edge.dx + dz * edge.dz
  return [-dz / projection, dx / projection]
}

function ribbon(positions, colors, edge, n1, n2, offset, width, height, hex) {
  const color = new T.Color(hex)
  const low = offset - width / 2
  const high = offset + width / 2
  const points = [
    [edge.a.x + n1[0] * low, edge.a.z + n1[1] * low],
    [edge.a.x + n1[0] * high, edge.a.z + n1[1] * high],
    [edge.b.x + n2[0] * high, edge.b.z + n2[1] * high],
    [edge.b.x + n2[0] * low, edge.b.z + n2[1] * low],
  ]
  for (const index of [0, 1, 2, 0, 2, 3]) {
    positions.push(points[index][0], height, points[index][1])
    colors.push(color.r, color.g, color.b)
  }
}

function signTexture(draw, width, height) {
  if (typeof document === 'undefined') return null
  const canvas = document.createElement('canvas')
  draw(signContext(canvas,width,height), width, height)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  return new T.MeshBasicMaterial({ map: texture })
}

function makeStop(tile, x, z, dx, dz, input, index, trail, net) {
  const painter = tile.props
  const yaw = Math.atan2(dx, dz)
  let shift=0
  const local = (side, along, y) => [x + dx * along - dz * (side+shift), y, z + dz * along + dx * (side+shift)]
  // Some tracks run down the middle of a mapped traffic lane. Prefer
  // the island and otherwise put the stop on a clear section of verge.
  const edges = net.around(x,z).filter(e=>!e.r.tunnel&&!e.r.deck)
  function clear(side,start,end,radius){
    for(let a=start;a<=end;a+=.8){
      const [px,,pz]=local(side,a,0)
      const q=net.nearest(px,pz,null,null,edges,true)
      if(q&&q.d<q.e.r.w/2+radius)return false
    }
    return true
  }
  const box = (side, along, y, w, h, l, color) => painter.box(...local(side, along, y), w, h, l, color, yaw)
  const name = Array.isArray(input) ? input[2] : input.en
  const chinese = Array.isArray(input) ? input[3] : input.zh
  // The cemetery flag fits on the verge across from the narrow island.
  const cemetery = name === 'Hong Kong Cemetery'
  let shelter = !cemetery && index % 4 !== 1 && trail.length > 120
  if(shelter){
    while(shift>=-2.5&&!clear(-1.71,-7,5,.59))shift-=.25
    if(shift< -2.5)shelter=false
  }
  if(!shelter){
    shift=0
    const side=cemetery?1.45:-1.75
    for(let k=0;k<26&&!clear(side,4.4,4.4,.16);k++)shift+=Math.sign(side)*.25
  }
  if (shelter) {
    // Narrow safety island, boarding edge marking and a slim flat canopy.
    box(-1.71, -1.25, 0.078, 1.14, 0.156, 11.6, 0xaaa69d)
    box(-1.19, -1.25, 0.161, 0.08, 0.009, 11.55, 0xe8c769)
    box(-1.71, -1.0, 2.57, 1.23, 0.15, 9.5, 0xe1e2dc)
    box(-1.13, -1.0, 2.52, 0.038, 0.055, 9.43, 0x486b5d)
    box(-2.23, -2.48, 1.11, 0.05, 0.065, 6.35, 0xa0a8a7)
    box(-2.23, -2.48, 0.43, 0.05, 0.065, 6.35, 0xa0a8a7)
    for (const along of [-6, -3, 0, 3]) {
      painter.rod(local(-2.19, along, 0.16), local(-2.19, along, 2.52), 0.044, 0xafb6b2)
    }
    for (let along = -5.5; along <= 0.7; along += 0.47) {
      painter.rod(local(-2.23, along, 0.41), local(-2.23, along, 1.12), 0.016, 0x9ca4a1)
    }
    box(-1.91, -2.25, 0.61, 0.42, 0.12, 2.9, 0x6b7771)
    box(-2.11, -2.25, 0.37, 0.07, 0.47, 2.7, 0x7d8a83)
  }
  const side = cemetery ? 1.45 : -1.75
  const [signX, , signZ] = local(side, 4.4, 0)
  const first=painter.count
  painter.rod(local(side, 4.4, 0.12), local(side, 4.4, 2.63), 0.048, 0x5b7568)
  const signMaterial = name || chinese ? signTexture((ctx, w, h) => {
    ctx.fillStyle = '#f3f0e2'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#285b48'
    ctx.fillRect(0, 0, w, 31)
    ctx.textAlign = 'center'
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 20px sans-serif'
    ctx.fillText('電車站  TRAM STOP', w / 2, 23, w - 12)
    ctx.fillStyle = '#203731'
    ctx.font = 'bold 26px sans-serif'
    ctx.fillText(chinese || '', w / 2, 63, w - 12)
    ctx.font = 'bold 18px sans-serif'
    ctx.fillText(name || '', w / 2, 92, w - 10)
  }, 256, 104) : null
  const item=fixture('stop',{x:signX,z:signZ},terrain(signX,signZ))
  ;(tile.masts??=[]).push([item,first,painter.count])
  tile.signs.push({ x: signX, z: signZ, yaw, signMaterial, item })
}

function staticTrack(scene, tracks, stops, net) {
  const tiles = new Map()
  function tileAt(x, z) {
    const id = key(x, z, CELL)
    if (!tiles.has(id)) {
      tiles.set(id, {
        x: Math.floor(x / CELL) * CELL + CELL / 2, z: Math.floor(z / CELL) * CELL + CELL / 2,
        rails: [], colors: [], wires: [], props: painter(), signs: [],
      })
    }
    return tiles.get(id)
  }

  for (const edge of tracks.edges) {
    const { a, b } = edge
    const tile = tileAt((a.x + b.x) / 2, (a.z + b.z) / 2)
    const first = railNormal(a, edge)
    const last = railNormal(b, edge)
    for (const side of [-1, 1]) {
      const rail = side * GAUGE / 2
      ribbon(tile.rails, tile.colors, edge, first, last, rail, 0.145, 0.032, 0x373632)
      ribbon(tile.rails, tile.colors, edge, first, last, rail + side * 0.019, 0.063, 0.036, 0xa0a29f)
    }
    tile.wires.push(a.x, WIRE_HEIGHT, a.z, b.x, WIRE_HEIGHT, b.z)
  }

  for (const trail of tracks.trails) {
    const point = {}
    for (let distance = 14; distance < trail.length - 3; distance += 34) {
      const { dx, dz, track } = sample(trail, distance, point)
      const { x, z } = point
      const other = tracks.parallel(x, z, dx, dz, track)
      if (other < 0) continue
      const tile = tileAt(x, z)
      let pole
      const roads = net.around(x,z)
      for(let d=4.95;d<16;d+=.5){
        const px=x+d*dz,pz=z-d*dx
        const s=net.nearest(px,pz,null,null,roads,true)
        if(s && s.d<s.e.r.w/2+.55)continue
        pole=[px,0,pz]
        break
      }
      if (!pole) continue
      const top = [pole[0], 6.32, pole[2]]
      const tip = [x - dz * (other + 0.25), 5.93, z + dx * (other + 0.25)]
      const start=tile.props.count
      tile.props.rod(pole, top, 0.085, 0x63736b)
      tile.props.rod(pole, [pole[0], 0.62, pole[2]], 0.12, 0x55625b)
      ;(tile.masts??=[]).push([fixture("mast",{x:pole[0],z:pole[2]},terrain(pole[0],pole[2])),start,tile.props.count])
      tile.wires.push(...top, ...tip, x, WIRE_HEIGHT + 0.42, z, x, WIRE_HEIGHT, z)
      if (other) tile.wires.push(...tip, tip[0], WIRE_HEIGHT, tip[2])
    }
  }

  const placed = []
  for (const [index, stop] of stops.entries()) {
    const [x, z] = Array.isArray(stop) ? stop : stop.p || [stop.x, stop.z]
    let best = 9
    let position
    for (const edge of tracks.near(x, z)) {
      const t = Math.max(0, Math.min(edge.length, (x - edge.a.x) * edge.dx + (z - edge.a.z) * edge.dz))
      const ex = edge.a.x + edge.dx * t
      const ez = edge.a.z + edge.dz * t
      const d = Math.hypot(x - ex, z - ez)
      if (d >= best) continue
      best = d
      position = { x: ex, z: ez, t, edge }
    }
    if (!position) continue
    const { edge, t } = position
    const { trail, start, dx, dz } = edge.span
    const distance = start + (edge.a === edge.span.a ? t : edge.length - t)
    if (trail.stops.some(previous => Math.abs(previous - distance) < 16)) continue
    trail.stops.push(distance)
    const sx = position.x
    const sz = position.z
    if (placed.some(p => (p.x - sx) ** 2 + (p.z - sz) ** 2 < 3.4 ** 2 && p.dx * dx + p.dz * dz > 0.6)) continue
    placed.push({ x: sx, z: sz, dx, dz })
    makeStop(tileAt(sx, sz), sx, sz, dx, dz, stop, index, trail, net)
  }

  const sign = signTexture((ctx, w, h) => {
    ctx.fillStyle = '#f5f3e7'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2d5e4d'
    ctx.fillRect(10, 10, w - 20, 88)
    ctx.textAlign = 'center'
    ctx.fillStyle = 'white'
    ctx.font = 'bold 65px sans-serif'
    ctx.fillText('電', w / 2, 77)
    ctx.fillStyle = '#2d5e4d'
    ctx.font = 'bold 29px sans-serif'
    ctx.fillText('電車站', w / 2, 142)
    ctx.font = 'bold 17px sans-serif'
    ctx.fillText('TRAM STOP', w / 2, 177)
  }, 128, 192) || new T.MeshBasicMaterial({ color: 0xf5f3e7 })
  const signPlane = new T.PlaneGeometry(0.37, 0.54)
  const batches = []
  for (const tile of tiles.values()) {
    const group = new T.Group()
    group.visible = false
    batches.push({ x: tile.x, z: tile.z, group })
    if (tile.rails.length) {
      const rails = new T.BufferGeometry()
      const bed = drapeTriangles(tile.rails,tile.colors)
      rails.setAttribute('position', new T.Float32BufferAttribute(bed.positions, 3))
      rails.setAttribute('color', new T.Float32BufferAttribute(bed.colors, 3))
      rails.computeVertexNormals()
      const mesh = new T.Mesh(rails, steel)
      mesh.receiveShadow = true
      group.add(mesh)
    }
    const props = tile.props.finish()
    if (props) {
      const vertices=props.attributes.position
      for(let i=0;i<vertices.count;i++)
        vertices.setY(i,vertices.getY(i)+terrain(vertices.getX(i),vertices.getZ(i)))
      const mesh = new T.Mesh(props, solid)
      mesh.name='Tram stop and overhead line supports'
      mesh.userData.solid=true
      for(const span of tile.masts||[])bindRange(mesh,...span)
      mesh.receiveShadow = true
      group.add(mesh)
    }
    if (tile.wires.length) {
      const geometry = new T.BufferGeometry()
      geometry.setAttribute('position', new T.Float32BufferAttribute(drapeLines(tile.wires), 3))
      group.add(new T.LineSegments(geometry, wire))
    }
    for (const { x, z, yaw, signMaterial, item } of tile.signs) {
      const front = new T.Mesh(signPlane, signMaterial || sign)
      front.scale.x = signMaterial ? 2.6 : 1
      front.rotation.y = yaw + Math.PI / 2
      front.position.set(x + 0.055 * Math.cos(yaw), terrain(x,z)+2.37, z - 0.055 * Math.sin(yaw))
      const back = front.clone()
      back.rotation.y += Math.PI
      back.position.set(x - 0.055 * Math.cos(yaw), terrain(x,z)+2.37, z + 0.055 * Math.sin(yaw))
      group.add(front, back)
      bindObject(front,item);bindObject(back,item)
    }
    scene.add(group)
  }

  return (x, z) => {
    for (const tile of batches) {
      tile.group.visible = Math.abs(tile.x - x) < 348 && Math.abs(tile.z - z) < 348
    }
  }
}

function makeBody(variant) {
  const [, body, cream, gold] = liveries[variant]
  const shell = painter()
  const glazing = painter()
  const black = 0x282c2b
  const rim = 0x857c69
  const windowTrim = variant === 0 ? 0x633d2b : body
  const box = shell.box

  box(0, 0.40, 0, 1.72, 0.33, 8.18, black)
  box(0, 0.79, 0, 1.99, 0.51, 8.44, body)
  box(0, 2.64, 0, 2.01, 0.81, 8.47, body)
  box(0, 4.37, 0, 1.97, 0.23, 8.48, body)
  for (const [y, width, depth, tone] of [
    [4.49, 2.04, 8.57, 0xb8b4a8], [4.56, 1.96, 8.51, 0xd9d6c9],
    [4.61, 1.75, 8.38, 0xd7d2c4], [4.65, 1.48, 8.22, 0xc7c1b4],
  ]) box(0, y, 0, width, 0.085, depth, tone)

  for (const side of [-1, 1]) {
    box(side * 1.004, 2.7, 0, 0.023, 0.47, 7.98, cream)
    box(side * 1.022, 2.425, 0, 0.017, 0.044, 8.33, gold)
    box(side * 1.004, 0.835, 0, 0.024, 0.26, 7.96, cream)
    if (variant === 5) {
      box(side * 1.013, 2.56, 0, 0.024, 0.78, 8.33, cream)
      box(side * 1.017, 0.80, 0, 0.024, 0.5, 8.31, cream)
    }
    box(side * 1.024, 1.012, 0, 0.025, 0.043, 8.37, gold)
    for (const [center, height] of [[1.65, 1.22], [3.68, 1.29]]) {
      box(side, center + height / 2 - 0.024, 0, 0.084, 0.064, 8.42, body)
      box(side, center - height / 2 + 0.024, 0, 0.084, 0.064, 8.42, body)
      for (let i = 0; i <= 9; i++) {
        const z = (i - 4.5) * 0.928
        box(side, center, z, 0.092, height, i === 0 || i === 9 ? 0.14 : 0.08, body)
        if (i === 9) continue
        const door = side === -1 && center < 2 && (i === 0 || i === 8)
        const window = z + 0.464
        glazing.pane(side * 0.989, center, window, 0.84, height - 0.12, side * Math.PI / 2)
        if (door) {
          box(side * 1.027, center, window, 0.045, height, 0.037, windowTrim)
          box(side * 1.036, center - 0.16, window - 0.1, 0.052, 0.28, 0.026, 0xe4be6b)
          box(side * 1.036, center - 0.16, window + 0.1, 0.052, 0.28, 0.026, 0xe4be6b)
          box(side * 1.005, 0.54, window, 0.08, 0.12, 0.88, black)
        } else {
          box(side * 1.006, center - 0.12, window, 0.035, 0.035, 0.85, windowTrim)
          box(side * 0.73, center - 0.38, window, 0.46, 0.09, 0.42, 0x563d31)
          box(side * 0.72, center - 0.17, window - 0.22, 0.44, 0.46, 0.08, 0x765244)
          if ((i + variant + Number(side > 0)) % 3 === 0) {
            const coat = [0x6c8090, 0x774351, 0x9a8b65, 0x4b6660][(i + variant) % 4]
            box(side * 0.67, center - 0.12, window, 0.27, 0.44, 0.24, coat)
            const skin = i % 2 ? 0xc68e68 : 0xb57c5e
            shell.rod([side * 0.67, center + 0.11, window], [side * 0.67, center + 0.34, window], 0.101, skin)
            box(side * 0.67, center + 0.315, window - 0.046, 0.19, 0.105, 0.13, 0x272723)
          }
        }
      }
    }
  }

  for (const end of [-1, 1]) {
    box(0, 0.78, end * 4.28, 1.78, 0.68, 0.20, body)
    box(0, 0.81, end * 4.387, 1.54, 0.49, 0.018, cream)
    box(0, 2.64, end * 4.25, 1.83, 0.82, 0.24, body)
    box(0, 2.68, end * 4.377, 1.64, 0.54, 0.018, cream)
    box(0, 4.38, end * 4.28, 1.78, 0.26, 0.15, body)
    box(0, 0.36, end * 4.34, 1.78, 0.13, 0.14, black)
    for (const [center, height] of [[1.65, 1.22], [3.68, 1.29]]) {
      glazing.pane(0, center, end * 4.355, 1.78, height - 0.09, end < 0 ? Math.PI : 0)
      for (const x of [-0.886, -0.298, 0.298, 0.886]) box(x, center, end * 4.37, 0.084, height, 0.10, body)
      box(0, center + height / 2 - 0.027, end * 4.37, 1.86, 0.058, 0.10, body)
      box(0, center - height / 2 + 0.027, end * 4.37, 1.86, 0.058, 0.10, body)
    }
    box(0, 4.77, end * 3.82, 0.89, 0.18, 0.26, cream)
    shell.rod([0, 0.729, end * 4.40], [0, 0.729, end * 4.45], 0.15, rim)
    shell.rod([0, 0.729, end * 4.45], [0, 0.729, end * 4.47], 0.115, end > 0 ? 0xffedab : 0xedaa61)
    for (const side of [-1, 1]) {
      shell.rod([side * 0.67, 0.56, end * 4.4], [side * 0.67, 0.56, end * 4.435], 0.054, 0x9c372a)
    }
  }

  for (const z of [-1.52, 1.52]) {
    shell.rod([-0.69, 0.29, z], [0.69, 0.29, z], 0.10, black)
    for (const x of [-GAUGE / 2, GAUGE / 2]) {
      shell.rod([x - 0.09, 0.31, z], [x + 0.09, 0.31, z], 0.30, black)
      shell.rod([x + 0.095, 0.31, z], [x + 0.11, 0.31, z], 0.178, 0x4c4d49)
    }
  }
  box(0.43, 1.47, 3.58, 0.38, 0.64, 0.28, 0x4d7489)
  shell.rod([0.43, 1.83, 3.60], [0.43, 2.06, 3.60], 0.12, 0xbd8b64)
  box(0.43, 2.045, 3.58, 0.24, 0.08, 0.24, 0x252b2b)
  box(0, 4.76, 0.63, 0.46, 0.16, 0.51, black)
  shell.rod([0, 4.81, 0.64], [0, WIRE_HEIGHT - 0.04, -2.68], 0.047, black)
  shell.rod([0, 4.75, 0.17], [0, 5.21, -0.91], 0.024, rim)
  box(0, WIRE_HEIGHT - 0.035, -2.69, 0.13, 0.064, 0.27, 0x413e34)

  const group = new T.Group()
  const bodyMesh = new T.Mesh(shell.finish(), new T.MeshStandardMaterial({
    vertexColors: true, roughness: 0.55, metalness: 0.09,
  }))
  bodyMesh.receiveShadow = true
  group.add(bodyMesh, new T.Mesh(glazing.finish(), glass))
  return group
}

function modelLabels() {
  const parts = []
  function add(width, height, x, y, z, yaw, band, crop = 1) {
    const part = new T.PlaneGeometry(width, height)
    part.rotateY(yaw)
    part.translate(x, y, z)
    const uv = part.attributes.uv
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, 0.001 + uv.getX(i) * (crop - 0.002), 1 - (band + 1) / 4 + 0.004 + uv.getY(i) * 0.242)
    }
    parts.push(part)
  }
  for (const end of [-1, 1]) {
    const yaw = end > 0 ? 0 : Math.PI
    add(0.99, 0.32, 0, 2.68, end * 4.39, yaw, 1, 0.25)
    add(0.85, 0.13, 0, 4.775, end * 3.953, yaw, 2, 0.25)
    add(5, 0.43, end * 1.019, 2.7, 0, end * Math.PI / 2, 0)
  }
  return paintedGeometry(parts)
}

function labelMaterial(variant, destination) {
  const [number, body, cream, , title] = liveries[variant]
  const [chinese, english] = directions[destination]
  const hex = color => '#' + color.toString(16).padStart(6, '0')
  return signTexture((ctx, w) => {
    ctx.fillStyle = hex(cream)
    ctx.fillRect(0, 0, w, 128)
    ctx.fillStyle = hex(body)
    ctx.fillRect(0, 9, w, 4)
    ctx.fillRect(0, 115, w, 4)
    ctx.textAlign = 'center'
    ctx.font = 'bold 53px serif'
    ctx.fillText(title, w / 2, 83, w - 68)

    ctx.fillStyle = '#1a2521'
    ctx.fillRect(0, 128, 256, 128)
    ctx.fillStyle = '#f8e6b4'
    ctx.font = 'bold 46px sans-serif'
    ctx.fillText(chinese, 128, 185, 241)
    ctx.font = 'bold 24px sans-serif'
    ctx.fillText(english, 128, 226, 244)

    ctx.fillStyle = '#ede3c5'
    ctx.fillRect(0, 256, 256, 128)
    ctx.fillStyle = '#3f4e43'
    ctx.font = 'bold 87px sans-serif'
    ctx.fillText(String(number), 128, 351)
  }, 1024, 512)
}

function contactShadow() {
  const size = 32
  const pixels = new Uint8Array(size * size * 4)
  for (let row = 0; row < size; row++) {
    const z = (row - (size - 1) / 2) / (size / 2)
    for (let column = 0; column < size; column++) {
      const x = (column - (size - 1) / 2) / (size / 2)
      pixels[(row * size + column) * 4 + 3] = Math.round(84 * Math.exp(-((x * 1.9) ** 4 + (z * 1.15) ** 10)))
    }
  }
  const map = new T.DataTexture(pixels, size, size)
  map.magFilter = map.minFilter = T.LinearFilter
  map.needsUpdate = true
  const mesh = new T.Mesh(new T.PlaneGeometry(3.4, 10.2), new T.MeshBasicMaterial({
    map, transparent: true, depthWrite: false,
  }))
  mesh.rotation.x = -Math.PI / 2
  mesh.position.y = 0.021
  return mesh
}

const cruise = 7.2
const ramp = 1.25
function prepareService(trail) {
  const trips = []
  const end = trail.length - (trail.closed ? 0 : 4.6)
  const stops = trail.stops.sort((a, b) => a - b).filter(d => d > 12 && d < end - 12)
  let distance = trail.closed ? 0 : 4.6
  let time = 0
  for (const stop of [...stops, end]) {
    const driveTime = (stop - distance) / cruise
    const stationRamp = Math.min(ramp, driveTime)
    const acceleration = !trail.closed || distance > 0 ? stationRamp : 0
    const braking = !trail.closed || stop < end ? stationRamp : 0
    const duration = driveTime + (acceleration + braking) / 2
    const dwell = stop === end ? 0 : 6.4
    trips.push({ from: distance, to: stop, start: time, duration, dwell, acceleration, braking })
    distance = stop
    time += duration + dwell
  }
  return { trips, cycle: time + (trail.closed ? 0 : 3) }
}

function servicePosition(service, time) {
  let low = 0
  let high = service.trips.length - 1
  while (low < high) {
    const middle = (low + high + 1) >> 1
    if (service.trips[middle].start <= time) low = middle
    else high = middle - 1
  }
  const trip = service.trips[low]
  const elapsed = time - trip.start
  if (elapsed < trip.acceleration) return trip.from + cruise * elapsed * elapsed / (2 * trip.acceleration)
  if (elapsed <= trip.duration - trip.braking) return trip.from + cruise * (elapsed - trip.acceleration / 2)
  if (elapsed <= trip.duration) return trip.to - cruise * (trip.duration - elapsed) ** 2 / (2 * trip.braking)
  if (elapsed < trip.duration + trip.dwell) return trip.to
  return null
}

// On a direct arrival at a reference stop, phase the closest scheduled tram
// to the mapped boarding point. It continues its usual service after arrival.
function stageArrival(site, tracks, fleet, now, scene) {
  const heading = site.heading * Math.PI / 180
  const dx = Math.sin(heading), dz = -Math.cos(heading)
  const x = site.x + dx * site.ahead - dz * site.across
  const z = site.z + dz * site.ahead + dx * site.across
  let best = 8, track, distance
  for (const edge of tracks.near(x, z)) {
    const span = edge.span
    const follow = span.dx * dx + span.dz * dz
    if (Math.abs(follow) < .74 || span.trail.length < 58) continue
    const along = T.MathUtils.clamp((x-span.a.x)*span.dx+(z-span.a.z)*span.dz, 0, edge.length)
    const score = Math.hypot(x-span.a.x-span.dx*along, z-span.a.z-span.dz*along) + (follow > 0 ? .95 : 0)
    if (score >= best) continue
    best = score
    track = span.trail
    distance = span.start + along
  }
  if (!track) return
  const running = fleet.filter(car => car.trail === track)
  if (!running.length) return
  const {cycle, trips} = running[0].service
  const nearestStop = trips.find(trip => trip.dwell > 0 && Math.abs(trip.to-distance) < 4.3)
  const trip = nearestStop || trips.find(trip => distance >= trip.from && distance <= trip.to)
  if (!trip) return
  let target = trip.start + trip.duration + .06
  if (!nearestStop) {
    let low = trip.start, high = trip.start + trip.duration
    for (let i=0; i<22; i++) {
      const mid = (low + high) / 2
      if (servicePosition(running[0].service, mid) < distance) low = mid
      else high = mid
    }
    target = (low + high) / 2
  }
  const delta = car => Math.abs((((now + car.offset - target) % cycle + cycle * 1.5) % cycle) - cycle / 2)
  const car = running.reduce((closest, entry) => delta(entry) < delta(closest) ? entry : closest)
  car.offset = ((target-now)%cycle+cycle)%cycle
  if (car.variant !== site.variant) {
    if (car.model) scene.remove(car.model)
    car.model = null
    car.variant = site.variant
  }
  car.previous = null
}

export function trams(scene, data, net) {
  if (!data.tracks?.length) return () => []
  const tracks = network(data.tracks)
  const showTrack = staticTrack(scene, tracks, data.tramStops || [], net)
  const fleet = []
  for (const trail of tracks.trails) {
    if (trail.length < 58) continue
    const service = prepareService(trail)
    const west = trail.spans.reduce((best, span) => span.a.x < best.a.x ? span : best)
    const east = trail.spans.reduce((best, span) => span.a.x > best.a.x ? span : best)
    const eastboundLength = (east.start - west.start + trail.length) % trail.length
    const turnaround = trail.spans.reduce((best, span) => span.a.z > best.a.z ? span : best).start
    const count = Math.max(1, Math.round(trail.length / 205))
    for (let index = 0; index < count; index++) {
      const variant = (fleet.length + Math.round(trail.length)) % 4
      fleet.push({ trail, service, offset: (index + 0.34) * service.cycle / count,
        variant, west: west.start, eastboundLength, turnaround, model: null, labels: null })
    }
  }

  const bodies = new Map()
  const labels = new Map()
  const labelGeometry = modelLabels()
  const shadow = contactShadow()
  const point = {}
  const front = {}
  const rear = {}
  let previousX = Infinity, previousZ = Infinity
  return (x, z, timeSeconds, density=1) => {
    showTrack(x, z)
    if (Math.hypot(x-previousX,z-previousZ) > 100) {
      const site = referenceTrams.find(stop => Math.hypot(x-stop.x,z-stop.z) < 9)
      if (site) stageArrival(site, tracks, fleet, timeSeconds, scene)
    }
    previousX = x
    previousZ = z
    const rail=[]
    let index=0
    for (const car of fleet) {
      if((++index*.61803398875)%1>=density){
        if(car.model)car.model.visible=false
        car.previous=null
        continue
      }
      let time = (timeSeconds + car.offset) % car.service.cycle
      let distance = servicePosition(car.service, time)
      if (distance !== null) {
        const span=sample(car.trail,distance,point)
        if(Math.abs(point.z-3307)<8 && Math.abs(point.x-1510)<44 && eastPointCrossingActive(timeSeconds)){
          const gap=span.dx>0?1494-point.x:point.x-1527
          if(gap>=-2 && gap<10){
            const elapsed=timeSeconds-(car.lastTime??timeSeconds)
            const wait=Math.min(elapsed,Math.max(0,elapsed*(1-gap/10)))
            car.offset=(car.offset-wait+car.service.cycle)%car.service.cycle
            time=(timeSeconds+car.offset)%car.service.cycle
            distance=servicePosition(car.service,time)
            if(distance!==null)sample(car.trail,distance,point)
          }
        }
      }
      const dt=timeSeconds-car.lastTime
      const speed=dt>0&&distance!==null&&car.previous!=null?Math.min(cruise,Math.abs(distance-car.previous)/dt):0
      car.previous=distance
      car.lastTime=timeSeconds
      const visible = distance !== null && (point.x - x) ** 2 + (point.z - z) ** 2 < 255 ** 2
      if (car.model) car.model.visible = visible
      if (!visible) continue
      if(Math.hypot(point.x-x,point.z-z)<76)rail.push({id:car,x:point.x,z:point.z,speed})
      const relative = (distance - car.west + car.trail.length) % car.trail.length
      let destination = 0
      if (car.trail.closed) destination = Number(relative < car.eastboundLength)
      else if (distance < car.turnaround) destination = 2
      const id = car.variant * directions.length + destination
      if (!labels.has(id)) labels.set(id, labelMaterial(car.variant, destination))
      if (!car.model) {
        if (!bodies.has(car.variant)) bodies.set(car.variant, makeBody(car.variant))
        car.model = bodies.get(car.variant).clone()
        car.model.add(shadow.clone())
        car.labels = new T.Mesh(labelGeometry, labels.get(id))
        if (car.labels.material) car.model.add(car.labels)
        scene.add(car.model)
      }
      car.labels.material = labels.get(id)
      sample(car.trail, distance + 1.52, front)
      sample(car.trail, distance - 1.52, rear)
      const fy=terrain(front.x,front.z), ry=terrain(rear.x,rear.z)
      car.model.rotation.order='YXZ'
      car.model.rotation.x=-Math.atan2(fy-ry,3.04)
      car.model.position.set((front.x + rear.x) / 2, (fy+ry)/2, (front.z + rear.z) / 2)
      car.model.rotation.y = Math.atan2(front.x - rear.x, front.z - rear.z)
    }
    return rail
  }
}
