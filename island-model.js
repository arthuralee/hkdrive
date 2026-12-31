import {signContext} from './mobile-profile.js'
import * as T from 'three'
import {shopTexture} from './photo-fronts.js'
import {streetProbe,probeStrength} from './street-materials.js'
import {height} from './elevation.js'

const box = new T.BoxGeometry()
const sphere = new T.IcosahedronGeometry(1, 1)
const upright = new T.Vector3(0, 1, 0)
const object = new T.Object3D()
const tint = new T.Color()
const wall = new T.MeshLambertMaterial()
const glass = new T.MeshStandardMaterial({roughness: .36, metalness: .39})
// One instanced display per shop. Reuse the city interior atlas, including
// its compact version and loading fallback. The frame stays on the pavement
// while the display behind it shifts with the viewing angle.
const display = new T.MeshLambertMaterial()
display.onBeforeCompile = shader => {
  shader.uniforms.interiors = {value: shopTexture('windows')}
  shader.uniforms.shopStreet = streetProbe
  shader.uniforms.shopSun = probeStrength
  shader.vertexShader = 'varying vec3 displayUV;\n' + shader.vertexShader
    .replace('#include <begin_vertex>', `
      #include <begin_vertex>
      displayUV=vec3(uv.x,1.-uv.y,floor(instanceColor.r*255.+.5));
    `)
  shader.fragmentShader = `
    uniform sampler2D interiors, shopStreet;
    uniform float shopSun;
    varying vec3 displayUV;
  ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
    vec3 eye=normalize(vViewPosition);
    vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
    vec3 reflected=textureLod(shopStreet,equirectUv(ray),.95).rgb;
    float graze=1.-clamp(abs(dot(eye,normal)),0.,1.);
    const float cuts[7]=float[7](0.,181.,353.,520.,685.,850.,1024.);
    int slot=clamp(int(displayUV.z+.5),0,17), row=slot/3;
    vec2 span=vec2(502.,cuts[row+1]-cuts[row]-10.)/vec2(1536.,1024.);
    vec2 start=vec2(512.*float(slot%3)+5.,cuts[row]+5.)/vec2(1536.,1024.);
    vec2 scroll=vec2(dot(cross(normal,viewMatrix[1].xyz),eye),dot(viewMatrix[1].xyz,eye));
    vec2 inside=displayUV.xy*.78+.11+vec2(.099,.073)*scroll;
    vec3 goods=texture2D(interiors,start+inside*span).rgb;
    vec2 frame=min(displayUV.xy,1.-displayUV.xy);
    float shade=.53+.47*smoothstep(.0,.145,min(frame.x,frame.y));
    outgoingLight=goods*shade*mix(1.16,.65,shopSun)
      +reflected*(.13+.46*graze*graze)*shopSun;
    #include <opaque_fragment>
  `)
}
const glow = new T.MeshBasicMaterial()
const wet = new T.MeshStandardMaterial({roughness: .2, metalness: .48, transparent: true, opacity: .47, depthWrite: false, side: T.DoubleSide, vertexColors: true})
const textures = new Map()
const point = ([x, y, d]) => new T.Vector3(x, y, -d)

function signTexture(lines, background, ink, arrow) {
  const key = JSON.stringify([lines, background, ink, arrow])
  if (!textures.has(key)) {
    const canvas = document.createElement('canvas')
    const ctx=signContext(canvas,640,256)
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
  display(x, y, d, h, length, slot) {
    this.add(box, x, y, d, .08, h, length, new T.Color(slot / 255, 0, 0), 0, display)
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
        mesh.setColorAt(i, tint.set(color))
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
