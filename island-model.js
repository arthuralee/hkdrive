import * as T from 'three'
import {height} from './elevation.js'

const box = new T.BoxGeometry()
const sphere = new T.IcosahedronGeometry(1, 1)
const upright = new T.Vector3(0, 1, 0)
const object = new T.Object3D()
const tint = new T.Color()
const wall = new T.MeshLambertMaterial()
const glass = new T.MeshStandardMaterial({roughness: .36, metalness: .39})
const glow = new T.MeshBasicMaterial()
const wet = new T.MeshStandardMaterial({roughness: .2, metalness: .48, transparent: true, opacity: .47, depthWrite: false, side: T.DoubleSide, vertexColors: true})
const textures = new Map()
const point = ([x, y, d]) => new T.Vector3(x, y, -d)

function signTexture(lines, background, ink, arrow) {
  const key = JSON.stringify([lines, background, ink, arrow])
  if (!textures.has(key)) {
    const canvas = document.createElement('canvas')
    canvas.width = 640
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = background
    if (arrow === '↔') {
      ctx.beginPath()
      ctx.moveTo(0, 128)
      ctx.lineTo(69, 6)
      ctx.lineTo(571, 6)
      ctx.lineTo(640, 128)
      ctx.lineTo(571, 250)
      ctx.lineTo(69, 250)
      ctx.closePath()
      ctx.fill()
      ctx.clip()
    } else ctx.fillRect(0, 0, 640, 256)
    ctx.fillStyle = ink
    ctx.strokeStyle = ink
    ctx.lineWidth = 6
    if (arrow !== '↔') ctx.strokeRect(12, 13, 616, 230)
    const left = arrow && arrow !== '↔' ? 350 : 320
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (const [i, line] of lines.entries()) {
      ctx.font = `700 ${lines.length === 1 ? 110 : i === 0 ? 63 : 59}px Arial, sans-serif`
      ctx.fillText(line, left, lines.length === 1 ? 128 : 77 + i * 99, arrow ? 493 : 576)
    }
    if (arrow && arrow !== '↔') {
      ctx.font = '700 122px Arial, sans-serif'
      ctx.fillText(arrow, 80, 130)
    }
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    const material = new T.MeshBasicMaterial({map, toneMapped: false, side: T.DoubleSide, alphaTest: .5})
    textures.set(key, material)
  }
  return textures.get(key)
}

export class IslandModel {
  constructor(world, stop) {
    this.anchor = stop
    this.base = height(stop.x, stop.z)
    this.angle = stop.profile.heading * Math.PI / 180
    this.group = new T.Group()
    this.group.name = stop.profile.spot
    this.group.position.set(stop.x, this.base, stop.z)
    this.group.rotation.y = -this.angle
    world.add(this.group)
    this.batches = new Map()
  }
  world(x, d) {
    const c = Math.cos(this.angle), s = Math.sin(this.angle)
    return [this.anchor.x + c * x + s * d, this.anchor.z + s * x - c * d]
  }
  ground(x, d) {
    return height(...this.world(x, d)) - this.base
  }
  add(geometry, x, y, d, w, h, l, color, yaw = 0, material = wall, solid = false, q) {
    const key = `${geometry.id}:${material.id}:${solid}`
    if (!this.batches.has(key)) this.batches.set(key, {geometry, material, solid, instances: []})
    object.position.set(x, y, -d)
    object.scale.set(w, h, l)
    if (q) object.quaternion.copy(q)
    else object.rotation.set(0, yaw, 0)
    object.updateMatrix()
    this.batches.get(key).instances.push([object.matrix.clone(), color])
  }
  box(x, y, d, w, h, l, color, yaw = 0, solid = false) {
    this.add(box, x, y, d, w, h, l, color, yaw, wall, solid)
  }
  pane(x, y, d, w, h, l, color, yaw = 0) {
    this.add(box, x, y, d, w, h, l, color, yaw, glass)
  }
  light(x, y, d, w, h, l, color, yaw = 0) {
    this.add(box, x, y, d, w, h, l, color, yaw, glow)
  }
  beam(a, b, w, l, color, material = wall, solid = false) {
    const from = point(a), to = point(b), direction = to.clone().sub(from)
    const midpoint = from.clone().lerp(to, .5)
    const axis = new T.Quaternion().setFromUnitVectors(upright, direction.clone().normalize())
    this.add(box, midpoint.x, midpoint.y, -midpoint.z, w, direction.length(), l, color, 0, material, solid, axis)
  }
  slopedPane(x1, y1, x2, y2, d, length, color) {
    const dx = x2-x1, dy = y2-y1
    const q = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), Math.atan2(dy, dx))
    this.add(box, (x1+x2)/2, (y1+y2)/2, d, Math.hypot(dx,dy), .10, length, color, 0, glass, false, q)
  }
  sign(x, y, d, w, h, lines, background, ink = '#f9f1dc', yaw = 0, arrow = '') {
    if (arrow === '↔') {
      const outline = new T.Shape()
      outline.moveTo(-w*.516,0)
      for (const [x,y] of [[-.404,.53],[.404,.53],[.516,0],[.404,-.53],[-.404,-.53]]) outline.lineTo(x*w,y*h)
      outline.closePath()
      const geometry = new T.ExtrudeGeometry(outline,{depth:.07,bevelEnabled:false})
      this.add(geometry,x,y,d,1,1,1,0x3f4141,yaw)
    } else this.box(x, y, d, w + .11, h + .11, .13, 0x3f4141, yaw)
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), signTexture(lines, background, ink, arrow))
    mesh.position.set(x + Math.sin(yaw) * .071, y, -d + Math.cos(yaw) * .071)
    mesh.rotation.y = yaw
    this.group.add(mesh)
  }
  post(x, d, top, color = 0x7c837d, width = .14, solid = true) {
    const base = this.ground(x, d) + .08
    if (top > base) this.box(x, (top + base) / 2, d, width, top - base, width, color, 0, solid)
  }
  handrail(a, b, color, bars = true) {
    for (const y of [0, .8]) this.beam([a[0], a[1] + y, a[2]], [b[0], b[1] + y, b[2]], .12, .09, color)
    const count = Math.ceil(Math.hypot(a[0] - b[0], a[2] - b[2]) / (bars ? .69 : 2.2))
    for (let i = 0; i <= count; i++) {
      const t = i / count
      const [x, y, d] = a.map((v, j) => T.MathUtils.lerp(v, b[j], t))
      this.box(x, y + .39, d, .07, .87, .07, color)
    }
  }
  railing(x, d1, d2, color) {
    this.handrail([x, this.ground(x, d1) + .26, d1], [x, this.ground(x, d2) + .26, d2], color)
  }
  tree(x, d, h, w, color) {
    const y = this.ground(x, d)
    this.beam([x, y, d], [x + .14, y + h * .76, d + .16], .34, .31, 0x664e43)
    for (const [dx, dy, dd, scale] of [[0, .77, 0, 1], [.44, .65, .32, .62], [-.42, .69, -.25, .67], [.05, .91, -.04, .67]]) {
      this.add(sphere, x + dx * w, y + dy * h, d + dd * w, w * scale, h * .26 * scale, w * .88 * scale, color, dx, wall)
    }
  }
  palm(x, d, h, phase = 0) {
    const y = this.ground(x, d)
    this.beam([x, y, d], [x + .26, y + h, d], .32, .34, 0x978572)
    for (let mark = .5; mark < h; mark += .35) this.box(x + .26 * mark / h, y + mark, d, .342, .06, .36, 0x7a6e52)
    for (let i = 0; i < 9; i++) {
      const a = i * Math.PI * 2 / 9 + phase
      const dx = Math.cos(a), dz = Math.sin(a)
      const start = [x + .26, y + h, d]
      const crown = [x + dx * 1.1, y + h + .68, d + dz * 1.1]
      const end = [x + dx * 2.95, y + h - .67 - .22 * (i % 2), d + dz * 2.95]
      this.beam(start, crown, .25, .15, 0x6e8436)
      this.beam(crown, end, .3, .1, 0x557338)
      for (let j = 0; j < 5; j++) {
        const t = (j + .3) / 5
        const mid = crown.map((v, k) => T.MathUtils.lerp(v, end[k], t))
        for (const k of [-1, 1]) this.beam(mid, [mid[0] + dx * .33 - k * dz * .45 * (1 - t / 2), mid[1] - .25, mid[2] + dz * .33 + k * dx * .45 * (1 - t / 2)], .19, .08, i % 2 ? 0x466530 : 0x708845)
      }
    }
  }
  planter(x, d, w, l, yaw = 0) {
    const y = this.ground(x, d)
    this.box(x, y + .20, d, w + .15, .4, l + .15, 0xaaa79b, yaw, true)
    this.box(x, y + .47, d, w, .34, l, 0x3b602f, yaw)
    for (let u = -.45; u <= .46; u += 1 / Math.max(4, l * 1.3)) {
      const k = u * l
      this.add(sphere, x - Math.sin(yaw) * k, y + .64 + .09 * Math.sin(u * 40), d + Math.cos(yaw) * k, w * .49, .19, 1, Math.sin(u * 41) > 0 ? 0x546b35 : 0x34512f)
    }
  }
  damp(path, width, hue = 0x636d70) {
    const positions = [], colors = [], color = new T.Color(hue)
    for (let i = 1; i < path.length; i++) {
      const [x0, d0] = path[i - 1], [x1, d1] = path[i]
      const span = Math.hypot(d1 - d0, x1 - x0), parts = Math.ceil(span / 2)
      const rx = (d1 - d0) / span, rd = (x0 - x1) / span
      for (let n = 0; n < parts; n++) {
        const a = n / parts, b = (n + 1) / parts
        for (const [t, edge] of [[a,-1],[a,1],[b,1],[a,-1],[b,1],[b,-1]]) {
          const d = T.MathUtils.lerp(d0, d1, t) + edge * rd * width / 2
          const x = T.MathUtils.lerp(x0, x1, t) + edge * rx * width / 2
          positions.push(x, this.ground(x, d) + .009, -d)
          const shade = 1 + Math.sin(d * .31 + x * 2.5) * .26 + Math.sin(d * 2.27) * .12
          colors.push(color.r * shade, color.g * shade, color.b * shade)
        }
      }
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    g.computeVertexNormals()
    const mesh = new T.Mesh(g, wet)
    mesh.receiveShadow = true
    this.group.add(mesh)
  }
  lamp(x, d, h, reach, color = 0xffdda0) {
    const y = this.ground(x, d)
    this.post(x, d, y + h - .72, 0x6b726d, .14)
    this.beam([x,y+h-.72,d], [x+reach*.44,y+h,d], .1, .12, 0x747a72)
    this.beam([x+reach*.44,y+h,d], [x+reach,y+h,d], .1, .12, 0x747a72)
    this.box(x+reach, y+h, d, .61, .14, .31, 0x5f675e)
    this.light(x+reach, y+h-.08, d, .49, .027, .24, color)
  }
  finish() {
    for (const {geometry, material, solid, instances} of this.batches.values()) {
      const mesh = new T.InstancedMesh(geometry, material, instances.length)
      for (const [i, [matrix, color]] of instances.entries()) {
        mesh.setMatrixAt(i, matrix)
        mesh.setColorAt(i, tint.setHex(color))
      }
      mesh.userData.solid = solid
      mesh.receiveShadow = material !== glow
      mesh.computeBoundingSphere()
      this.group.add(mesh)
    }
    this.group.visible = false
    return this.group
  }
}
