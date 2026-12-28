import * as T from 'three'
import {height} from './elevation.js'

const turn = Math.PI * 2
const up = new T.Vector3(0, 1, 0)
const boxGeometry = new T.BoxGeometry(1, 1, 1)
const cylinderGeometry = new T.CylinderGeometry(.36, .5, 1, 7)
const crownGeometry = new T.IcosahedronGeometry(1, 1)
const crownPositions = crownGeometry.attributes.position
const crownColors = []
for (let i = 0; i < crownPositions.count; i++) {
  const x = crownPositions.getX(i), y = crownPositions.getY(i), z = crownPositions.getZ(i)
  const edge = 1 + .12 * Math.sin(9 * x + 4 * y) * Math.cos(8 * z - 2 * x)
  crownPositions.setXYZ(i, x * edge, y * edge, z * edge)
  const shade = .76 + .19 * y + .11 * Math.sin(27 * x + 16 * z + 8 * y)
  crownColors.push(shade, shade, shade * .97)
}
crownGeometry.setAttribute('color', new T.Float32BufferAttribute(crownColors, 3))
const solidMaterial = new T.MeshLambertMaterial()
const texels = new Uint8Array(96 * 96 * 4)
const leaves = randomFor(96831)
for (let i = 0; i < texels.length; i += 4) {
  const shade = 188 + leaves() * 46
  texels.set([shade, shade, shade, 255], i)
}
for (let i = 0; i < 1490; i++) {
  const x = Math.floor(leaves() * 96), y = Math.floor(leaves() * 96)
  const angle = leaves() * turn, s = Math.sin(angle), c = Math.cos(angle)
  const length = 1.2 + leaves() * 1.9, width = .9 + leaves() * .8, shade = 190 + leaves() * 64
  for (let v = -3; v <= 3; v++) for (let u = -3; u <= 3; u++) {
    const along = (u * c + v * s) / length, across = (v * c - u * s) / width
    if (along * along + across * across >= 1) continue
    const index = (((y + v + 96) % 96) * 96 + (x + u + 96) % 96) * 4
    texels.set([shade, shade, shade * .98, 255], index)
  }
}
const leafTexture = new T.DataTexture(texels, 96, 96)
leafTexture.colorSpace = T.SRGBColorSpace
leafTexture.magFilter = T.LinearFilter
leafTexture.minFilter = T.LinearMipmapLinearFilter
leafTexture.wrapS = leafTexture.wrapT = T.RepeatWrapping
leafTexture.generateMipmaps = true
leafTexture.needsUpdate = true
const leafMaterial = new T.MeshLambertMaterial({vertexColors: true, map: leafTexture})

export function randomFor(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
}

export function ruralMesh(group, x0, z0) {
  const batches = new Map()
  let labels = 0
  function add(geometry, material, x, y, z, w, h, d, angle, color) {
    const key = geometry.id + ':' + material.id
    if (!batches.has(key)) batches.set(key, {geometry, material, parts: []})
    const quaternion = typeof angle === 'number' ? new T.Quaternion().setFromAxisAngle(up, angle) : angle
    const matrix = new T.Matrix4().compose(new T.Vector3(x - x0, y, z - z0), quaternion, new T.Vector3(w, h, d))
    batches.get(key).parts.push([matrix, color])
  }
  const box = (x, y, z, w, h, d, color, yaw = 0) => add(boxGeometry, solidMaterial, x, y, z, w, h, d, yaw, color)
  function beam(a, b, w, color, round = false) {
    const span = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const length = span.length()
    if (length < .001) return
    const rotation = new T.Quaternion().setFromUnitVectors(up, span.divideScalar(length))
    add(round ? cylinderGeometry : boxGeometry, solidMaterial,
      (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, w, length, w, rotation, color)
  }
  function plate(a, b, w, color, thickness = .06) {
    const span = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const length = span.length()
    if (length < .001) return
    const rotation = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), span.divideScalar(length))
    add(boxGeometry, solidMaterial, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2,
      w, thickness, length, rotation, color)
  }
  function leaf(x, y, z, xRadius, yRadius, zRadius, color, yaw) {
    add(crownGeometry, leafMaterial, x, y, z, xRadius, yRadius, zRadius, yaw, color)
  }
  function tree(x, z, h, radius, random, palette) {
    const y = height(x, z), yaw = random() * turn
    const bark = 0x635747, trunk = h * .59
    const tip = [x + .15, y + trunk, z + .08]
    beam([x, y - .15, z], tip, h * .036, bark, true)
    leaf(x, y + h * .8, z, radius * .81, h * .22, radius * .82, palette[0], yaw)
    for (let i = 0; i < 6; i++) {
      const angle = yaw + i * turn / 6 + random() * .5
      const reach = radius * (.37 + random() * .23)
      const dx = Math.sin(angle) * reach, dz = Math.cos(angle) * reach
      const top = y + h * (.64 + random() * .17), size = radius * (.42 + random() * .21)
      beam([x, y + trunk * .74, z], [x + dx, top, z + dz], h * .014, bark, true)
      leaf(x + dx, top + h * .015, z + dz, size, h * (.14 + random() * .09), size * .97, palette[i % palette.length], angle)
    }
  }
  function label(x, y, z, w, h, yaw, text, foreground, background, ground = false, lettering = []) {
    if (typeof document === 'undefined') return
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 96
    const c = canvas.getContext('2d')
    if (background) {
      c.fillStyle = background
      c.fillRect(0, 0, canvas.width, canvas.height)
    }
    c.fillStyle = foreground
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    const lines = Array.isArray(text) ? text : [text]
    lines.forEach((line, i) => {
      c.font = lettering[i] || (lines.length > 1 ? 'bold 29px sans-serif' : 'bold 52px sans-serif')
      c.fillText(line, 128, (i + .56) * 96 / lines.length, 240)
    })
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = 4
    const material = new T.MeshBasicMaterial({map, transparent: !background, alphaTest: .15, side: T.DoubleSide, depthWrite: !!background})
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), material)
    mesh.name = 'Rural street sign ' + ++labels
    mesh.position.set(x - x0, y, z - z0)
    mesh.rotation.set(ground ? -Math.PI / 2 : 0, ground ? 0 : yaw, ground ? yaw : 0)
    group.add(mesh)
  }
  function rail(a, b, color, posts = 2.4, bottom = .1) {
    const dx = b[0] - a[0], dz = b[1] - a[1], count = Math.ceil(Math.hypot(dx, dz) / posts)
    if (!count) return
    const point = (t, y) => {
      const x = a[0] + dx * t, z = a[1] + dz * t
      return [x, height(x, z) + y, z]
    }
    for (let i = 0; i < count; i++) {
      beam(point(i / count, bottom), point(i / count, bottom + 1), .064, color)
      for (const h of [bottom + .26, bottom + .98]) {
        beam(point(i / count, h), point((i + 1) / count, h), h > .75 ? .07 : .04, color)
      }
    }
    beam(point(1, bottom), point(1, bottom + 1), .064, color)
  }
  function finish() {
    for (const {geometry, material, parts} of batches.values()) {
      const mesh = new T.InstancedMesh(geometry, material, parts.length)
      parts.forEach(([matrix, color], i) => {
        mesh.setMatrixAt(i, matrix)
        mesh.setColorAt(i, new T.Color(color))
      })
      mesh.computeBoundingSphere()
      mesh.castShadow = true
      mesh.receiveShadow = true
      group.add(mesh)
    }
  }
  return {add, box, beam, plate, leaf, tree, label, rail, finish}
}
