import {compact} from './mobile-profile.js'
import * as T from 'three'
import {height} from './elevation.js'

const boxGeometry = new T.BoxGeometry()
const crownGeometry = new T.IcosahedronGeometry(1, 1)
const wheelGeometry = new T.CylinderGeometry(.5, .5, 1, 12).rotateZ(Math.PI / 2)
const stone = 0xc9c2ae
const frame = 0x525955
const pale = 0xeee9db
const dark = 0x242d30
const tint = [0x425958, 0x53676a, 0x728987, 0x334646]
const greens = [0x456338, 0x37512e, 0x65804b, 0x556f38]
const boxMaterial = new T.MeshLambertMaterial()
const surfaceMaterial = new T.MeshLambertMaterial({vertexColors: true, side: T.DoubleSide})
const buildingMaterial = surfaceMaterial.clone()
const glassMaterial = new T.MeshLambertMaterial({vertexColors: true, side: T.DoubleSide, transparent: true, opacity: .46, depthWrite: false})
const unitUp = new T.Vector3(0, 1, 0)

function model(stop, net) {
  const {profile, e} = stop
  const pose = net.pose(e, stop.t, net.lane(e, Math.floor((e.r.lanes - 1) / 2)))
  const bearing = profile.heading * Math.PI / 180
  const c = Math.cos(bearing), s = Math.sin(bearing)
  const anchor = height(pose.x, pose.z)
  const root = new T.Group()
  root.name = profile.spot
  root.rotation.y = -bearing
  root.position.set(pose.x, anchor, pose.z)
  const batches = new Map()
  const faces = new Map()
  const transform = new T.Object3D()

  function local(x, z) {
    return [(x - pose.x) * c + (z - pose.z) * s, (x - pose.x) * s - (z - pose.z) * c]
  }

  function ground(u, v) {
    return height(pose.x + u * c + v * s, pose.z + u * s - v * c) - anchor
  }

  function queue(geometry, color) {
    transform.updateMatrix()
    if (!batches.has(geometry)) batches.set(geometry, [])
    batches.get(geometry).push([transform.matrix.clone(), color])
  }

  function block(u, y, v, w, h, d, color, angle = 0, geometry = boxGeometry) {
    transform.position.set(u, y, -v)
    transform.rotation.set(0, angle, 0)
    transform.scale.set(w, h, d)
    queue(geometry, color)
  }

  function beam(a, b, width, color, depth = width) {
    const d = new T.Vector3(b[0] - a[0], b[1] - a[1], a[2] - b[2])
    transform.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -(a[2] + b[2]) / 2)
    transform.scale.set(width, d.length(), depth)
    transform.quaternion.setFromUnitVectors(unitUp, d.normalize())
    queue(boxGeometry, color)
  }

  function surface(points, color, material = surfaceMaterial) {
    const data = faces.get(material) ?? {positions: [], colors: []}
    if (!faces.has(material)) faces.set(material, data)
    const rgb = new T.Color(color)
    for (let i = 2; i < points.length; i++) {
      for (const [u, y, v] of [points[0], points[i - 1], points[i]]) {
        data.positions.push(u, y, -v)
        data.colors.push(rgb.r, rgb.g, rgb.b)
      }
    }
  }

  function sign(u, y, v, w, h, lines, bg, fg, angle = 0, depth = .22, render = null) {
    block(u, y, v, w, h, depth, Number.parseInt(bg.slice(1), 16), angle)
    const canvas = document.createElement('canvas')
    canvas.width = Math.min(1024, Math.max(128, Math.round(w * (compact ? 31 : 65))))
    canvas.height = Math.min(1024, Math.max(96, Math.round(h * (compact ? 31 : 65))))
    const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, W, H)
    if (render) render(ctx, W, H)
    ctx.fillStyle = fg
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    lines.forEach((line, i) => {
      ctx.font = '700 ' + Math.floor(H / lines.length * .62) + 'px Arial, "PingFang HK", "Microsoft JhengHei", sans-serif'
      ctx.fillText(line, W / 2, H * (i + .55) / lines.length, W * .93)
    })
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = 4
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({
      map, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    }))
    const offset = depth / 2 + .012
    mesh.position.set(u + offset * Math.sin(angle), y, -(v - offset * Math.cos(angle)))
    mesh.rotation.y = angle
    root.add(mesh)
  }

  function bush(u, y, v, size, color) {
    block(u, y, v, size, size * .74, size * .86, color, 0, crownGeometry)
  }

  function tree(u, v, size, y = ground(u, v)) {
    block(u, y + size * .33, v, size * .063, size * .68, size * .063, 0x645240)
    bush(u, y + size * .86, v, size * .38, greens[0])
    bush(u + size * .21, y + size * .72, v - .5, size * .32, greens[1])
    bush(u - size * .21, y + size * .65, v + .4, size * .32, greens[2])
  }

  function finish(world) {
    for (const [geometry, items] of batches) {
      const mesh = new T.InstancedMesh(geometry, boxMaterial, items.length)
      for (const [i, [matrix, color]] of items.entries()) {
        mesh.setMatrixAt(i, matrix)
        mesh.setColorAt(i, new T.Color(color))
      }
      mesh.computeBoundingSphere()
      mesh.receiveShadow = true
      root.add(mesh)
    }
    for (const [material, {positions, colors}] of faces) {
      const geometry = new T.BufferGeometry()
      geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
      geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
      geometry.computeVertexNormals()
      const mesh = new T.Mesh(geometry, material)
      if(material===buildingMaterial)mesh.userData.solid = true
      root.add(mesh)
    }
    world.add(root)
  }

  return {root, pose, local, ground, block, beam, surface, sign, bush, tree, finish}
}

function front(m, u, v, angle, base = m.ground(u, v)) {
  const cos = Math.cos(angle), sin = Math.sin(angle)
  const point = (x, y, offset = 0) => [u + x * cos + offset * sin, base + y, v + x * sin - offset * cos]
  return {
    block(x, y, w, h, d, color, offset = d / 2) {
      m.block(...point(x, y, offset), w, h, d, color, angle)
    },
    sign(x, y, w, h, lines, bg, fg, offset = .22, depth = .22, render) {
      m.sign(...point(x, y, offset), w, h, lines, bg, fg, angle, depth, render)
    },
    surface(points, color) {
      m.surface(points.map(p => point(...p)), color)
    },
    point,
  }
}

function buildingFaces(m, building, inflate = .12) {
  const p = building.p.map(([x,z]) => m.local(x,z))
  const az = p.reduce((a, [u, v], i) => {
    const [U, V] = p[(i + 1) % p.length]
    return a + u * V - v * U
  }, 0)
  return p.map(([u, v], i) => {
    const [U, V] = p[(i + 1) % p.length]
    const length = Math.hypot(U - u, V - v)
    const a = Math.atan2(V - v, U - u) + (az < 0 ? Math.PI : 0)
    const x = (u + U) / 2 + Math.sin(a) * inflate, z = (v + V) / 2 - Math.cos(a) * inflate
    return {length, a, x, z, f: front(m, x, z, a)}
  }).filter(face => face.length > 2)
}

function buildingMass(m, building, color, points = building.p.map(([x,z]) => m.local(x,z))) {
  const [u,v] = points.reduce(([x,z],[a,b])=>[x+a/points.length,z+b/points.length],[0,0])
  const y = m.ground(u,v) + building.h
  const shape = points.map(([x,z])=>new T.Vector2(x,z))
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(shape,[]))m.surface([points[a],points[b],points[c]].map(([x,z])=>[x,y,z]),color,buildingMaterial)
  for(let i=0;i<points.length;i++){
    const [x,z]=points[i],[X,Z]=points[(i+1)%points.length]
    m.surface([[x,m.ground(x,z)-.32,z],[X,m.ground(X,Z)-.32,Z],[X,y,Z],[x,y,z]],color,buildingMaterial)
  }
}

const at = (p, x, z, range) => Math.hypot(p[0]-x,p[1]-z) < range
const flowerFootprints = [[245.47,-1644.17],[270.86,-1649.02]]
const isFlower = b => b.h === 13 && flowerFootprints.some(([x,z]) => at(b.p[0],x,z,.2))

export function omitKowloon(data) {
  return new Set(data.buildings.filter(b =>
    isFlower(b) ||
    (b.type === 'retail' && b.h === 3.2 && at(b.p[0],-249.82,-255.33,.2)) ||
    (b.type === 'service' && b.h === 3.2 && at(b.p[0],-592.83,560.42,.2)) ||
    b.name === 'New Lucky House' || b.name === 'Mia Casa Apartment' ||
    (b.h === 107.2 && ['Tower 1','Tower 2'].includes(b.name) && at(b.p[0],1665,-126,30))
  ))
}

function windows(f, length, levels, options = {}) {
  const {step = 3.2, start = 5.4, bay = 2.6, glass = tint, wall = stone, band = pale, balconies = false, ac = false} = options
  const bays = Math.max(1, Math.round(length / bay)), spacing = length / bays
  for (let row = 0; row < levels; row++) {
    const y = start + row * step
    if (band) f.block(0, y - 1.3, length + .34, .34, balconies ? .75 : .16, band)
    for (let j = 0; j < bays; j++) {
      const x = (j + .5 - bays / 2) * spacing
      f.block(x, y, spacing * .89, step * .77, .125, wall)
      f.block(x, y + .15, spacing * .76, step * .57, .08, glass[(row + j * 3) % glass.length], .16)
      for (const a of [-.37, 0, .37]) f.block(x + a * spacing, y + .15, .049, step * .6, .12, dark, .22)
      f.block(x, y - .26, spacing * .77, .063, .10, dark, .24)
      if (balconies) f.block(x, y - .69, spacing * .81, .08, .12, dark, .63)
      if (ac && (j + row) % 3 !== 1) {
        f.block(x + spacing * .27, y - .74, .56, .37, .34, 0xbdbba8, .40)
        f.block(x + spacing * .27, y - .74, .42, .24, .018, 0x596158, .58)
      }
    }
  }
}

function railing(m, points, color, rise = 1.12) {
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i]
    const size = Math.hypot(b[0] - a[0], b[2] - a[2]), bays = Math.max(1, Math.ceil(size / 1.38))
    for (const y of [.53, rise]) m.beam([a[0], a[1] + y, a[2]], [b[0], b[1] + y, b[2]], .073, color)
    for (let j = 0; j < bays; j++) {
      const k = j / bays
      const [u, y, v] = a.map((n, k2) => n + (b[k2] - n) * k)
      m.block(u, y + rise / 2, v, .073, rise, .073, color)
    }
  }
}

function market(m, stop, data) {
  for (const [j, v] of Array.from({length: 15}, (_, i) => [i, 14 + i * 5.7])) {
    const u = 22.8 - Math.min(j, 4) * .51
    const y = m.ground(u, v)
    const colors = [0x6e2f27, 0x7e4a3c, 0x8a6460, 0x60423b]
    const roof = colors[j % colors.length]
    m.block(u + 2.1, y + 1.48, v, 4.45, 2.96, 5.6, j % 3 === 0 ? 0x77766a : 0xb0a38a)
    m.block(u + 1.9, y + 1.6, v - 2.82, 3.55, 2.47, .08, dark)
    m.surface([[u - 1.7, y + 2.72, v - 2.86], [u + 2.1, y + 3.86, v - 2.86], [u + 2.1, y + 3.86, v + 2.86], [u - 1.7, y + 2.72, v + 2.86]], roof)
    m.surface([[u + 2.1, y + 3.86, v - 2.86], [u + 5.05, y + 2.72, v - 2.86], [u + 5.05, y + 2.72, v + 2.86], [u + 2.1, y + 3.86, v + 2.86]], roof)
    for (let k = 0; k < 9; k++) m.beam([u - 1.7, y + 2.74, v - 2.7 + k * .64], [u + 2.1, y + 3.88, v - 2.7 + k * .64], .06, 0x9a7363)
    m.block(u - 1.2, y + 2.35, v, .48, .29, 5.65, j % 3 ? 0x783d31 : 0x416865)
    for (const dz of [-2.4, 2.4]) m.block(u - 1.28, y + 1.24, v + dz, .12, 2.45, .12, dark)
    for (let i = 0; i < 4; i++) {
      const cv = v - 1.5 + i
      m.block(u - .92, y + .29, cv, .89, .47, .67, 0x9c7450)
      m.block(u - .93, y + .58, cv, .85, .12, .64, [0xd18130, 0x879844, 0xbbb64e][(i + j) % 3])
    }
  }
  m.sign(20.45, m.ground(20.45, 31) + 3.4, 31, 5.8, 1.1, ['油麻地果欄', 'YAU MA TEI FRUIT MARKET'], '#702f27', '#f5e0af', -.95)
  for (const b of data.buildings.filter(b => ['Wah Tak Building', 'Kam Tong Building'].includes(b.name))) {
    for (const {f, length, x, z} of buildingFaces(m, b)) if (x > -11 && z < 67) {
      windows(f, length, 15, {bay: 2.32, step: 3.65, ac: true, balconies: true, band: 0xaca58d})
    }
  }
}

function bypass(m) {
  const center = v => 8.5 - .36 * v + .0018 * v * v
  for (let i = 0; i < 14; i++) {
    const v1 = 14 + i * 5, v2 = v1 + 5
    const x1 = center(v1), x2 = center(v2), y1 = m.ground(x1, v1) + 5.6, y2 = m.ground(x2, v2) + 5.6
    m.surface([[x1 - 2.7, y1, v1], [x1 + 2.7, y1, v1], [x2 + 2.7, y2, v2], [x2 - 2.7, y2, v2]], 0xb7ae9f)
    for (const side of [-1, 1]) {
      m.beam([x1 + side * 2.7, y1 - .18, v1], [x2 + side * 2.7, y2 - .18, v2], .36, 0x89948f)
      railing(m, [[x1 + side * 2.7, y1, v1], [x2 + side * 2.7, y2, v2]], 0x47928d)
    }
  }
  for (const [u,v] of [[21,22],[17,36],[11,57],[6,77]]) {
    const y = m.ground(u,v), deck = m.ground(center(v),v)+5.25
    m.block(u,(y+deck)/2,v,.71,deck-y,.84,0x8b918c)
    m.beam([u,deck,v],[center(v),deck,v],.52,0x8b918c)
  }
  const stair = []
  for(let i=0;i<24;i++){
    const v=22+i*.54,u=19.2-i*.17,y=m.ground(19.2,22)+.16+i*.205
    m.block(u,y-.13,v,2.30,.28,.56,0xb6b0a4,-.30)
    stair.push([u-1.1,y,v])
  }
  railing(m,stair.filter((_,i)=>i%3===0),0x4b9691)
  for (const [u,v,w,levels] of [[22,83,19,8],[31,111,20,11],[36,133,21,13]]) {
    const grade = m.ground(u, v), f = front(m, u, v, -.21, grade)
    f.block(0, levels * 1.63, w, levels * 3.26, 10, 0x8b7465, -5.05)
    windows(f, w, levels - 1, {step: 3.15, bay: 2.25, wall: 0x9f816b, band: 0xab8e74, glass: [0x466d74,0x63838a,0x7d9698]})
    f.sign(0, 3.9, w * .69, .7, ['尖沙咀東  TSIM SHA TSUI EAST'], '#355760','#f4f4dc')
  }
}

function directory(m) {
  const f = front(m, -2, 47, .53)
  f.block(0, 3.48, 16.9, 6.96, .72, 0xd2c3aa, -.16)
  f.block(-3.4, 2.2, 4.1, 4.4, .81, 0x4a4a40, .26)
  f.block(3.4, 2.18, 6.6, 4.36, .8, 0x242220, .26)
  for (const u of [-6.35,-1.33,6.95]) f.block(u, 2.51, .37, 5.05, 1.04, 0xe0d0b3, .55)
  for (let j = 0; j < 6; j++) f.block(0, .65 + j * 1.02, 16.7, .025, .025, 0xad9f89, .22)
  f.block(0, 7.1, 17, .49, 3.25, 0x77746c, .89)
  f.block(0, 6.83, 17.08, .13, 3.08, pale, .96)
  const names = [['DR. YEUNG LIN KIT','MONG KOK X-RAY'],['DR. LEE WAI TING','DR. C. J. CHUI FAT LIM'],['DR. DAVID LEUNG','DR. LUM NGA LAI, PEGGY'],['DR. YONG FAH CHONG','DR. RAYMOND LAI']]
  const zh = [['牙科醫生楊連傑','旺角Ｘ光醫學化驗所'],['牙科醫生李偉庭','西醫徐發林'],['西醫梁廣德','林雅麗婦產科'],['西醫楊華彰','賴偉文骨科']]
  // One bracketed directory face keeps the rows aligned without exposing
  // the dark recess between individually staggered sign boxes.
  f.sign(-1.05, 4.8, 13.4, 4.13, [], '#ede9db', '#303530', 1.68, .24, (ctx, w, h) => {
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#303530'
    ctx.font = `700 ${Math.round(h * .099)}px sans-serif`
    ctx.fillText('旺角商業大廈', w / 2, h * .086, w * .93)
    ctx.font = `700 ${Math.round(h * .064)}px Arial`
    ctx.fillText('MONG KOK COMMERCIAL CENTRE', w / 2, h * .205, w * .93)
    const rowHeight = .73 * h / names.length
    for (const [row, entries] of names.entries()) {
      const y = h * .262 + row * rowHeight
      for (const [col, name] of entries.entries()) {
        ctx.fillStyle = row + col === 0 ? '#e8d7a5' : '#f0eee1'
        ctx.fillRect(col * w / 2 + 1, y + 1, w / 2 - 2, rowHeight - 2)
        const x = (col + .5) * w / 2
        ctx.fillStyle = '#303530'
        ctx.font = `700 ${Math.round(rowHeight * .43)}px sans-serif`
        ctx.fillText(zh[row][col], x, y + rowHeight * .34, w * .46)
        ctx.font = `700 ${Math.round(rowHeight * .29)}px Arial`
        ctx.fillText(name, x, y + rowHeight * .73, w * .46)
      }
    }
  })
  const p = f.point(7.35, 2.56, 1.83)
  m.sign(...p, 1.31, 3.82, ['快','樂','蜂','1/F'], '#8c202b', '#fff6e6', .53, .38)
  for (const x of [4.1,5.6,7.1]) f.block(x, 6.66, .38, .29, .45, dark, 1.87)
}

function slope(m) {
  for (let i = 0; i < 19; i++) {
    const v = 10 + i * 4.2, u = v < 47 ? 20.4 + v * .025 : 25.3 - (v - 60) * .1
    if(v > 45 && v < 60) continue
    const y = m.ground(u, v), ridge = 3.1 + i * .17
    m.block(u + .65, y + ridge * .48, v, 1.7, ridge, 4.35, 0xa19a80, -.03)
    m.block(u + .4, y + ridge, v, 2.05, .25, 4.37, 0xbdb399, -.03)
    for (let row = 0; row < Math.floor(ridge / .58); row++) for (let j = 0; j < 5; j++) {
      m.block(u - .228, y + .27 + row * .58, v - 2.2 + (j + .5) * .91 + (row % 2) * .3, .09, .54, .86, [0x8c8777,0xa8a18a,0xb0a894,0x999482][(row + j + i) % 4])
    }
    m.surface([[u + 1.2,y + ridge,v - 2.15],[u + 1.2,y + ridge,v + 2.15],[u + 7,y + ridge + 2,v + 2.15],[u + 7,y + ridge + 1.7,v - 2.15]], 0x6d7547)
    if (i % 2 === 0) m.tree(u + 4.3, v, 5.5 + i % 5, y + ridge + 1)
  }
  for (const [u,v,w,h] of [[-23,55,13,60],[-32,77,17,82],[-17,102,14,52]]) {
    const y = m.ground(u,v), f = front(m,u,v,-.13,y)
    f.block(0,h/2,w,h,10,0xa08173,-5)
    for (const x of [-w*.45,w*.45]) f.block(x,h/2,.64,h,.45,0xaa7968)
    windows(f,w-1.4,Math.floor(h/3.6)-1,{start:4.4,step:3.65,bay:2.77,band:0xada497,wall:0xb7a48d})
  }
}

function curved(m, u, v, radius, start, end, y, tall, shell, band, levels) {
  const segments = Math.max(5, Math.ceil((end - start) * 5))
  const point = (i, r, h) => {
    const a = start + (end - start) * i / segments
    return [u + r * Math.cos(a), y + h, v + r * Math.sin(a)]
  }
  for (let i = 0; i < segments; i++) {
    m.surface([point(i,radius,0),point(i+1,radius,0),point(i+1,radius,tall),point(i,radius,tall)],shell)
    const [x,,z] = point(i + .5, radius, 0)
    const a = Math.atan2(x-u, v-z)
    const f = front(m, x, z, a, y)
    const length = 2 * radius * Math.sin((end - start) / segments / 2)
    const step = (tall - 3.5) / levels
    for (let row = 0; row < levels; row++) {
      const h = 4.1 + row * step
      f.block(0, h + .18, length * .88, step * .64, .09, tint[(i + row) % 4], .10)
      f.block(0, h + .18, .063, step * .65, .08, frame, .16)
      f.block(0, h - step * .45, length + .15, .29, .43, band)
      if (levels > 6) {
        f.block(0,h-step*.29,length*.80,.28,.13,0x779685)
        f.block(length*.24,h-.51,.49,.32,.33,0xb8baa6,.32)
      }
    }
    f.block(0, tall - .07, length + .18, .27, .35, band)
    m.surface([[u,y+tall,v],point(i,radius,tall),point(i+1,radius,tall)],shell)
  }
}

function flowers(m, stop, data) {
  for (const b of data.buildings) {
    if (!isFlower(b)) continue
    buildingMass(m,b,0xe5e2d4)
    for (const {f,length,x,z} of buildingFaces(m,b,.26)) {
      if (x < -23) continue
      windows(f,length,3,{start:5.5,step:3.21,bay:2.35,band:0xf8f4e6,wall:0xf8f4e6,glass:[0x365358,0x427782,0x54757b],balconies:true})
      for (const y of [3.92,7.16,10.36,13.43]) f.block(0,y,length+.35,.48,.91,0xf5f0e0)
      const bays = Math.max(1,Math.floor(length/3))
      for (let j=0;j<bays;j++) {
        const u = (j+.5-bays/2)*length/bays
        f.block(u,1.78,length/bays*.85,3.4,.14,0x293737,.31)
        f.block(u,3.22,length/bays*.84,.46,.26,[0x715852,0x5f6d5f,0x9a5360][j%3])
        f.block(u-length/bays*.49,2.08,.15,4.14,.45,0xf4f1e5,.42)
        for (let k=0;k<3;k++) {
          const p=f.point(u+(k-1)*.56,.53,.65)
          m.block(...p,.33,.66,.26,0x685548)
          m.bush(p[0],p[1]+.49,p[2],.26,[0xeab454,0x6d8c57,0xc27286][(j+k)%3])
        }
      }
    }
  }
  const u = -6.9, v = 14.6
  curved(m,u-.8,v-2.1,4.65,-2.7,.45,m.ground(u,v),13.55,0xf4f2e9,0xfaf4e6,3)
  front(m,-4.9,13.2,.75).sign(0,3.65,4.8,.61,['花墟 · FLOWER MARKET'],'#52605a','#f8e4d5',.48)
}

function portal(m) {
  const u = 7.8, width = 27.0, near = 46
  for (const side of [-1,1]) {
    const x = u + side * width/2
    for (let j=0;j<7;j++) {
      const v=near+j*5, y=m.ground(x,v), h=5.8 + j*.16
      m.block(x,y+h/2,v,.64,h,.47,0xbab7a5)
      m.block(x + side*.25,y+1.28,v,.63,2.56,5.03,0x9a9888)
      if (side===1) m.block(x+side*.81,y+2.95,v,.73,5.94,5.03,0xb4ac97)
    }
  }
  for(let j=0;j<7;j++) {
    const v=near+j*5, y=m.ground(u,v)+6.15+j*.16
    m.beam([u-width/2,y,v],[u+width/2,y+.15,v],.21,0x697a78)
    if(j===6) break
    const newY=m.ground(u,v+5)+6.31+j*.16
    for(let k=0;k<6;k++){
      const x=u-width/2+k*width/6, x1=x+width/6
      m.beam([x,y+.055,v],[x,newY+.055,v+5],.13,0x738686)
      m.beam([x,y-.085,v],[x1,newY-.085,v+5],.065,0x81918b)
      m.surface([[x,y+.1,v],[x1,y+.1,v],[x1,newY+.1,v+5],[x,newY+.1,v+5]],k%2?0x9db9bd:0xc2d9d9,glassMaterial)
    }
  }
  const y=m.ground(u,near)
  m.block(u,y+6.58,near-.17,width+1.02,1.33,.83,0xc7c1ac)
  m.sign(u-3.0,y+6.57,near-.65,17.8,1.14,['CROSS-HARBOUR TUNNEL'],'#c9c5b2','#554f41',0,.10)
  for (const x of [-.85,2.7]) {
    m.beam([x,y+6.11,near],[x,y+5.66,near],.09,0x373a38)
    m.sign(x,y+5.44,near-.29,1.0,.73,['↓'],'#142720','#64ed88',0,.35)
  }
  const p=m.ground(22,64)
  m.block(22,p+4.75,64,.15,9.5,.22,0x555d56)
  m.sign(22,p+9.4,64,3.45,5.9,['香港','HONG KONG'],'#8d893b','#eee4a4',-.22,.28)
}

function ferry(m, stop, data) {
  const left = front(m,-11.2,32,1.48)
  left.block(0,11.9,27,23.8,7.4,0x9a9a90,-3.8)
  windows(left,27,6,{bay:2.34,step:3.13,ac:true,balconies:true,band:0xa7a69e,wall:0xb4b1a7})
  left.block(0,4.0,27,.43,2.15,0x9d9b8d,1.02)
  for (let i=0;i<8;i++) {
    const u=(i-3.5)*3.28
    left.block(u,1.79,2.94,3.28,.12,[0x45443a,0x68362d,0x3c4d53][i%3])
    left.block(u,3.04,2.94,.58,.34,[0x814028,0x9c5838,0x604546][i%3],.31)
  }
  m.sign(-7.6,m.ground(-7.6,22)+4.85,22,5.40,1.58,['富記茶餐廳','FERRY POINT'],'#e7dfcd','#302b23',.04,.36)
  m.beam([-11.1,m.ground(-7.6,22)+5.06,22],[-7.6,m.ground(-7.6,22)+5.06,22],.20,0x4d4e48)
  const block = data.buildings.find(b => b.name === 'Yen Yin Mansion' && b.h > 30)
  if(block){
    for(const {f,length,x,z} of buildingFaces(m,block)) if(x<37&&z<65){
      windows(f,length,15,{step:3.75,start:11.75,ac:true,balconies:true})
    }
  }
  m.sign(26.1,m.ground(26.1,63)+18.2,63,3.78,15.6,['渡','船','街','餐','廳'],'#c26933','#f9e2bb',-.17,.36)
}

function peninsula(m, stop, data) {
  const b = data.buildings.find(b => b.type === 'hotel' && b.h===40 && b.p.some(([x,z])=>Math.hypot(x-174,z-1659)<50))
  if (b) for (const {f,length,x,z} of buildingFaces(m,b,.20)) {
    if (length < 9 || z > 97 || x > 52) continue
    f.block(0,7.94,length+.1,.39,.8,0xdfd3c1)
    f.block(0,8.63,length,.39,.43,0xbaa891)
    for (let j=0;j<Math.floor(length/4.75);j++){
      const u=-length*.5+(j+.5)*4.75
      const arch=Array.from({length:11},(_,i)=>[u+Math.cos(i*Math.PI/10)*1.20,3.62+Math.sin(i*Math.PI/10)*1.20,.34])
      const opening=[[u-1.2,.60,.34],[u+1.2,.60,.34],...arch]
      f.surface(opening,0x4d605c)
      for(let i=1;i<opening.length;i++)m.beam(f.point(...opening[i-1]),f.point(...opening[i]),.18,0xd8cbb4)
      m.beam(f.point(...opening.at(-1)),f.point(...opening[0]),.18,0xd8cbb4)
      f.block(u,2.06,.074,2.92,.08,0x373e39,.39)
      f.block(u,3.50,2.33,.065,.085,0x424c46,.39)
      f.block(u,4.86,.28,.38,.36,0xd2c3aa)
      f.block(u,.51,2.58,.24,.32,0xbaa991)
    }
  }
  const f=front(m,19.6,61.0,-.71)
  for (const x of [-10.2,0,10.2]) {
    f.block(x,4.53,9.8,.98,3.90,0x426770,1.82)
    f.block(x,4.02,9.82,.15,3.98,0xd0c3a6,1.83)
    f.block(x,4.77,9.61,.08,3.74,0x567780,1.82)
    for (const off of [-4.36,4.36]) f.block(x+off,2.0,.17,4,.17,0x5a6c6b,3.57)
  }
  f.sign(0,4.56,9.5,.47,['T H E   P E N I N S U L A'],'#3e606a','#fff0c9',3.84)
  const p=m.ground(14.5,24.0)
  m.block(14.5,p+1.58,24,.1,3.16,.11,0x525445)
  m.sign(14.5,p+3.16,24,1.05,1.25,['九巴','KMB'],'#9c302d','#fff4dc',.21,.18)
}

function station(m) {
  const u=-6.5, v=18.5, y=m.ground(u,v)+.28, w=26
  for(let j=0;j<5;j++) m.block(u,y+.15+j*.24,v+1.8+j*.55,w-j*.45,.32+j*.48,1.07,0xbebdb0)
  m.block(u,y+.77,v+8.5,w,1.46,13,0xc0c0b4)
  const frontV=v+4.45, backV=v+17
  function roof(x, rear) {
    return [u+x,y+4.8+(rear?2.9:.0)+2.7*(1-(x/14.2)**2),rear?backV:frontV + x*.13]
  }
  for(let j=0;j<12;j++){
    const a=-14+j*2.36,b=a+2.36
    const A=roof(a,false),B=roof(b,false),C=roof(b,true),D=roof(a,true)
    m.surface([A,B,C,D],j%2?0xb6c2c0:0xcbd2ce)
    m.beam(A,B,.19,0xeff2eb)
    m.beam(A,D,.13,0xa2aeaa)
    const lo=[A[0],y+1.49,A[2]], low=[B[0],y+1.49,B[2]]
    m.surface([lo,low,B,A],j%2?0x62898c:0x8bafb1)
    m.beam(lo,A,.083,0xbecdc8)
    for(const f of [.35,.69]) {
      const h=y+1.49+(Math.min(A[1],B[1])-y-1.49)*f
      m.beam([A[0],h,A[2]],[B[0],h,B[2]],.075,0xa4b9b4)
    }
  }
  m.block(u-1.15,y+2.88,frontV-.13,5.75,2.7,.11,0x304b4e,-.14)
  m.sign(u-7.8,y+4.73,frontV-1.2,9.3,1.65,['港鐵  香港西九龍站','HONG KONG WEST KOWLOON'],'#52636a','#fff6e6',-.14,.23)
  m.sign(u-13,y+4.84,frontV-2.05,1.02,1.02,['港鐵'],'#a9364a','#fff5eb',-.14,.21)
  for(const x of [-21,-15,3]){
    const k=m.ground(x,v)
    m.block(x,k+.49,v,4,.91,2,0xa6a499)
    for(let j=0;j<6;j++)m.bush(x-1.65+j*.65,k+1.03,v,.55,greens[j%4])
  }
}

function bus(m, u, v, color, deck = true, angle = 0) {
  const y = m.ground(u,v)
  const f = front(m,u,v,angle,y)
  const h = deck ? 4.38 : 2.81, length = deck ? 11.4 : 6.53
  const at = (x,height,offset) => f.point(x,height,offset)
  m.block(...at(0,h/2+.22,0),2.43,h-.2,length,color,angle)
  m.block(...at(0,h+.08,0),2.27,.18,length*.98,0xbebdb3,angle)
  m.block(...at(0,.43,0),2.47,.27,length*.96,0x424441,angle)
  for(const side of [-1,1]){
    for(const z of [-length*.31,length*.32]) {
      m.block(...at(side*1.16,.50,z),.25,.91,.91,0x252628,angle,wheelGeometry)
      m.block(...at(side*1.303,.50,z),.033,.45,.45,0x8d8e87,angle,wheelGeometry)
    }
    for(let j=0;j<(deck?7:4);j++){
      const z=(j+(deck?.38:.50))*1.51-length*.48
      m.block(...at(side*1.22,2.04,z),.06,.88,1.39,0x35464b,angle)
      if(deck)m.block(...at(side*1.22,3.6,z),.06,.91,1.39,j%3?0x405760:0x5c747b,angle)
    }
  }
  for(const side of [-1,1]){
    m.block(...at(0,2.10,side*length*.504),2.04,.86,.09,0x4a6268,angle)
    if(deck)m.block(...at(0,3.69,side*length*.504),2.05,.88,.09,0x42545a,angle)
    for(const x of [-.83,.83])m.block(...at(x,.81,side*length*.509),.25,.17,.085,side>0?0xd9d7bc:0xb1382f,angle)
  }
}

function harbour(m) {
  const f=front(m,-10.26,43,1.57)
  f.block(0,5.55,72,11.1,2.3,0xb89e68,-1.13)
  f.block(0,17.7,72,13.5,2.2,0xb9b9ac,-1.35)
  for(let i=0;i<12;i++) {
    const u=(i-5.5)*5.97
    f.block(u,6.88,5.74,6.40,.19,i%2?0x8f734f:0xb0965f,.12)
    for(let j=0;j<7;j++) f.block(u+(j-3)*.80,6.88,.061,6.36,.06,i%2?0xa58a61:0xc4ab70,.25)
    for(let j=0;j<7;j++) f.block(u,4.03+j*.91,5.73,.036,.06,i%2?0xa68960:0xc8ae72,.21)
    f.block(u,1.8,5.44,3.57,.10,i%3?0x343b3b:0x3d4b4e,.04)
    f.block(u,2.29,.065,2.93,.11,0xa28e68,.18)
    f.block(u+2.86,1.82,.32,3.65,.18,0xc1ae86,.17)
  }
  for(let j=0;j<9;j++){
    const y=11.56+j*1.27
    f.block(0,y,72,.65,.61,0xdbd6c8,.31)
    f.block(0,y+.52,72,.40,.17,0x434747,.06)
  }
  f.sign(-13.7,8.33,14,1.32,['海港城  HARBOUR CITY'],'#b59a66','#f5ebcf',.38,.13)
  // Leave the footway open. Buses come from the traffic simulation.
  const y=m.ground(5.9,-18)
  m.block(5.9,y+1.64,-18,.096,3.28,.096,frame)
  m.sign(5.9,y+3.27,-18,.98,1.13,['九巴','KMB'],'#ad3231','#fff3dc',-.15,.15)
}

function boundary(m, stop, data) {
  const green = 0x679371
  const near = data.buildings.find(b=>b.name==='Mia Casa Apartment')
  if(near) buildingMass(m,near,green)
  if(near) for(const {f,length} of buildingFaces(m,near,.26)){
    windows(f,length,5,{start:4.8,step:3.14,bay:1.89,wall:green,band:0x8f443e,ac:true,glass:[0x43534c,0x6b8270,0x415a51]})
    for(const u of [-length*.49,length*.49]) f.block(u,10.49,.22,17.54,.32,0x91463e,.24)
    for(let i=0;i<Math.round(length/.83);i++)f.block(-length*.5+i*.83,8.98,.015,15.6,.022,0x9eaa88,.02)
    f.block(0,1.73,length*.93,3.42,.15,0x424940)
    for(const j of [-.23,.23]) f.block(length*j,1.91,length*.40,2.84,.11,0x536058,.17)
    f.block(0,3.41,length+.47,.40,.54,0xb38a46)
  }
  const left = front(m,-17.5,34.5,-.49)
  left.block(0,9.7,10.84,19.4,6,0xc9b79b,-3.12)
  windows(left,10.84,5,{start:4.89,step:3.04,bay:2.01,ac:true,balconies:true,band:0xb4a48b,wall:0xd0bc9f})
  curved(m,-16.9,34.5,3.91,-2.85,.62,m.ground(-16.9,34.5),19.43,0xc6b499,0xd5c2a2,5)
  const right=front(m,22.2,26.1,.72)
  right.block(0,9,8.62,18,8.2,0xc2b498,-4.1)
  windows(right,8.62,5,{start:4.7,step:2.92,bay:2.1,ac:true,balconies:true,band:0xbcb39e})
  right.sign(0,3.42,7.9,.61,['界限街  BOUNDARY STREET'],'#7a573c','#f1ddb2',.58)
}

function lucky(m,stop,data){
  const b=data.buildings.find(b=>b.name==='New Lucky House')
  if(!b)return
  const points=b.p.map(([x,z])=>m.local(x,z))
  const corner=points.findIndex(([x,z])=>x>-6&&z<45)
  if(corner!==-1)points[corner]=[-6.6,42.2]
  buildingMass(m,b,0xbcbea2,points)
  for(const {f,length,x,z} of buildingFaces(m,b,.27)){
    windows(f,length,15,{start:4.98,step:3.47,bay:1.7,wall:0xb9b89b,band:0xb4b59a,balconies:true,ac:true,glass:[0x426254,0x557161,0x769280,0x42584d]})
    const bays=Math.max(1,Math.round(length/1.7)), bay=length/bays
    for(let j=0;j<bays;j++)for(let row=0;row<15;row++){
      const x=(j+.5-bays/2)*bay,y=4.98+row*3.47
      f.surface([[x-bay*.42,y-.83,.4],[x+bay*.37,y-.83,.4],[x+bay*.37,y-.22,.4]],j%2?0x5c8670:0x709579)
    }
    for(const y of [3.65,18.3,33.8,48.7,57.8]) f.block(0,y,length+.16,.27,.54,0xc6bea1)
    if(length<7 || x<-39 || z>97) continue
    const shops=Math.max(2,Math.round(length/5.1)), bayWidth=length/shops
    for(let i=0;i<shops;i++){
      const u=(i+.5-shops/2)*bayWidth
      f.block(u,1.69,bayWidth*.87,3.36,.31,0x444b42,.22)
      f.block(u,2.98,bayWidth*.91,.52,.4,[0x773534,0x697446,0x9b6941][i%3],.34)
      f.block(u,1.64,.055,2.22,.08,0x8d9b8a,.43)
      f.block(u,1.22,bayWidth*.75,.056,.08,0xc0b397,.43)
    }
  }
  curved(m,-6.3,44.3,4.34,-1.82,.47,m.ground(-6.3,44.3),57.5,0xb4b59c,0xbfc1a4,16)
  const edge=buildingFaces(m,b).filter(({length})=>length>8).sort((a,b)=>a.z-b.z)[0]
  if(edge) edge.f.sign(0,3.52,edge.length*.86,.82,['華豐大廈  NEW LUCKY HOUSE'],'#872d36','#faf1df',.69)
}

function toKwaWan(m){
  const u=-9.15,v=16.55,y=m.ground(u,v)
  const f=front(m,u,v,-.12,y)
  f.block(0,4.02,9.6,.65,5.1,0xbebbab,-1.65)
  f.block(0,3.98,9.45,.19,5.15,0xe3dfd2,-1.6)
  for(const x of [-4.32,4.32]) f.block(x,1.98,.59,3.97,1.23,0xd1cdbd,.15)
  f.block(0,1.62,8.2,3.18,.12,0x282e33,-2.65)
  for(const x of [-3.81,3.81]) f.block(x,1.61,.20,3.23,3.94,0x72938c,-1.67)
  for(let i=0;i<9;i++)f.block(0,.13+i*.073,6.43,.15,.35,0x9ea099,.15-i*.27)
  f.sign(-.13,3.98,8.14,.79,['Ⓜ  土瓜灣站  TO KWA WAN  A'],'#666c68','#ffffff',1.09,.09)
  f.sign(-4.08,2.91,.69,.69,['A'],'#4c5f60','#fff9e9',.87,.15)
  const r=front(m,27.9,34.8,-.38)
  r.block(0,10.5,14.9,21,10,0x6597a5,-5)
  windows(r,14.9,5,{start:4.8,step:3.2,bay:2.45,wall:0x6798a4,band:0x6695a1,glass:[0x4b6870,0x839ca1,0x697c81]})
  windows(front(m,19.0,37.35,-1.95),9,5,{start:4.8,step:3.2,bay:2.45,wall:0x6798a4,band:0x6695a1,glass:[0x4b6870,0x839ca1,0x697c81]})
  for(const j of [-2,-1,0,1,2])r.block(j*2.73,2.04,2.4,3.8,.13,0x354f55)
  for(const [x,z,w,h] of [[-16.7,48,13,34],[-20.1,52.8,11,44]]){
    const t=front(m,x,z,-.05)
    t.block(0,h*.72,w,h*.56,8,0x487767,-3.7)
    for(let j=0;j<7;j++)t.block((j-3)*w/7,h*.72,.086,h*.55,.17,0x86a68c)
    for(let j=0;j<12;j++)t.block(0,h*.45+j*h*.045,w,.1,.14,0x719886)
  }
}

function chathamSouth(m){
  for(const [v,color,deck] of [[17,0x789784,false],[28,0xbab193,true],[43,0x839379,false],[57,0xa44335,true],[70,0xd1ccaf,false]]){
    bus(m,17.2-(v-17)*.032,v,color,deck,Math.PI)
  }
  for(let i=0;i<10;i++){
    const v=14+i*4.3,u=-7.65-Math.max(0,v-34)*.125,y=m.ground(u,v)
    m.block(u,y+.35,v,1.33,.58,3.95,0x8b8a7d)
    for(let j=0;j<5;j++)m.bush(u,y+.81,v-1.45+j*.73,.59,greens[(i+j)%4])
  }
  const f=front(m,21.5,33,-.93)
  f.block(0,4.32,14.12,.53,1.68,0x7b886f,.66)
  f.sign(1,4.35,6.3,.72,['尖沙咀  TSIM SHA TSUI'],'#68765a','#fff0cc',1.54)
  m.sign(17.2,m.ground(17.2,20)+4.57,20,3.8,1.48,['小巴站','PUBLIC LIGHT BUS'],'#785a37','#f9e4b7',-.15,.3)
}

function chathamNorth(m){
  const u=25,v=175,y=m.ground(u,v)
  for(const [offset,h,w] of [[-10.7,82,12.4],[10.2,85,13.9]]){
    const f=front(m,u+offset,v,.025,y+9)
    f.block(0,h/2,w,h,18,0xa6aea5,-8.9)
    f.block(0,h/2,w*.42,h,.18,0x65777d,.17)
    windows(f,w,24,{start:2.22,step:3.29,bay:1.75,wall:0xa1a9a0,band:0xabb0a9,glass:[0x45606a,0x51707b,0x708690,0x3f5863]})
    for(const a of [-.47,-.19,.19,.47]) f.block(w*a,h/2,.25,h,.44,0xb3b8ae)
    f.block(0,h+.37,w+.6,.74,18.2,0xc3c0b2,-8.8)
  }
  const f=front(m,u,v,.025,y)
  f.block(0,21.5,33.1,22,19.4,0xb3af9f,-9.45)
  windows(f,32.5,6,{start:11.9,step:3.3,bay:2.2,wall:0xb4b1a6,band:0xc5c1b4})
  f.block(0,84,12,5.6,8.3,0x8b9a99,-5.0)
  windows(f,10.6,1,{start:84.0,step:2.8,bay:1.74,wall:0x909c9b,band:0x9ba4a1})
  const v2=57,y2=m.ground(1,v2)
  m.block(4.9,y2+7.07,v2,34,.36,.77,0xa4aaa5,-.07)
  for(const u2 of [-12.1,22])m.block(u2,y2+5.73,v2,.41,2.69,.56,0xa3a9a5)
  m.sign(-2.1,y2+6.92,v2-.49,9.4,2.21,['九龍城　土瓜灣','KOWLOON CITY  ↓'],'#2d6487','#fff6df',-.07,.19)
  m.sign(9.3,y2+6.92,v2-.49,9.8,2.21,['紅磡　尖沙咀','HUNG HOM  ↓'],'#2d6487','#fff6df',-.07,.19)
  for(let i=0;i<3;i++){
    const v=14+i*6,u=5.21-(v-14)*.078,y=m.ground(u,v)
    m.block(u,y+.53,v,.39,.77,5.78,0x9b9a8c,-.08)
    m.block(u,y+.94,v,.49,.07,5.83,0xb5b3a5,-.08)
  }
}

export function matchKowloon(world,data,stops,net) {
  const scenes = [null,market,bypass,directory,slope,flowers,portal,ferry,peninsula,station,harbour,boundary,lucky,toKwaWan,chathamSouth,chathamNorth]
  const models = []
  for(const stop of stops) {
    const render = scenes[stop.profile.index]
    if(!render) continue
    const m = model(stop,net)
    render(m,stop,data)
    m.finish(world)
    models.push(m)
  }
  return (x,z) => {
    for(const {root,pose} of models) root.visible = (pose.x-x)**2 + (pose.z-z)**2 < 290**2
  }
}
