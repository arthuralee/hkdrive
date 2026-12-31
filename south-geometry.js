import {compact} from './mobile-profile.js'
import * as T from 'three'
import {roadStone} from './street-materials.js'
import {height} from './elevation.js'

const meshes = {
  box: new T.BoxGeometry(),
  rock: new T.IcosahedronGeometry(1, 1),
  crown: new T.IcosahedronGeometry(1, 1),
}
const material = new T.MeshLambertMaterial()
const granite = new T.MeshLambertMaterial({flatShading:true})
granite.onBeforeCompile = shader => {
  shader.uniforms.grain = roadStone
  shader.vertexShader = 'varying vec3 cliffPoint;\n' + shader.vertexShader
    .replace('#include <begin_vertex>', '#include <begin_vertex>\ncliffPoint=(instanceMatrix*vec4(transformed,1.)).xyz;')
  shader.fragmentShader = 'varying vec3 cliffPoint; uniform sampler2D grain;\n' + shader.fragmentShader
    .replace('#include <color_fragment>', `
      #include <color_fragment>
      // Blend three projections so oblique faces do not stretch the stone grain.
      vec3 weights=abs(normalize(cross(dFdx(cliffPoint),dFdy(cliffPoint))));
      weights*=weights;
      vec3 q=cliffPoint;
      q.y+=.32*q.z-.18*q.x;
      float bands=dot(weights,vec3(texture2D(grain,q.zy*vec2(.065,.21)).r,
        texture2D(grain,q.xz*.10).r,texture2D(grain,q.xy*vec2(.065,.21)).r));
      float chips=dot(weights,vec3(texture2D(grain,q.zy*.52).r,
        texture2D(grain,q.xz*.52).r,texture2D(grain,q.xy*.52).r));
      diffuseColor.rgb*=clamp(.86+(bands-.45)*2.1+(chips-.45)*1.55,.31,1.64);
    `)
}
const axis = new T.Vector3(0, 1, 0)
const rotation = new T.Quaternion()
const tile = new T.Object3D()

export function southSite(stop, net) {
  const {x, z, profile} = stop
  const angle = profile.heading * Math.PI / 180
  const f = new T.Vector3(Math.sin(angle), 0, -Math.cos(angle))
  const right = new T.Vector3(-f.z, 0, f.x)
  const origin = new T.Vector3(x, height(x, z), z)
  const batches = new Map()
  const site = new T.Group()
  site.name = profile.road + ' photo scenery'
  const local = (x, y, z) => new T.Vector3(x, y, -z).applyAxisAngle(axis, -angle).add(origin)
  const ground = (x, z) => {
    const p = local(x, 0, z)
    return height(p.x, p.z) - origin.y
  }
  const roads = net.around(x, z, 7).filter(e => !e.r.tunnel)
  function clearance(x, z) {
    const p = local(x, 0, z)
    let d = Infinity
    for (const {a, dx, dz, len, r} of roads) {
      const t = Math.max(0, Math.min(len, (p.x-a.x)*dx + (p.z-a.z)*dz))
      d = Math.min(d, Math.hypot(p.x-a.x-t*dx, p.z-a.z-t*dz) - r.w/2)
    }
    return d
  }
  function add(kind, tint) {
    if (!batches.has(kind)) batches.set(kind, [])
    tile.updateMatrix()
    batches.get(kind).push([tile.matrix.clone(), tint])
  }
  function form(kind, x, y, z, w, h, d, tint, turn = 0) {
    if (kind === 'rock') {
      // Icosahedra have unit radius. Keep the full rotated footprint off the shoulder.
      const available = clearance(x, z) - 1.5
      if (available < 1) return
      const scale = Math.min(1, available / Math.max(w, d))
      w *= scale
      d *= scale
      h *= Math.sqrt(scale)
    }
    tile.position.copy(local(x, y, z))
    tile.rotation.set(0, -angle + turn, 0)
    tile.scale.set(w, h, d)
    add(kind, tint)
  }
  const box = (...args) => form('box', ...args)
  function join(a, b, width, depth, tint, kind = 'box') {
    const p = local(...a), q = local(...b), v = q.clone().sub(p)
    tile.position.copy(p).addScaledVector(v, .5)
    tile.quaternion.copy(rotation.setFromUnitVectors(axis, v.clone().normalize()))
    tile.scale.set(width, v.length(), depth)
    add(kind, tint)
  }
  function beam(a,b,w,h,tint) {
    const dx = b[0]-a[0], dz = b[2]-a[2], rise = b[1]-a[1], run = Math.hypot(dx,dz)
    tile.position.copy(local((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2))
    tile.rotation.set(Math.atan2(rise,run), -angle+Math.atan2(dx,-dz), 0, 'YXZ')
    tile.scale.set(w,h,Math.hypot(run,rise)+.035)
    add('box',tint)
  }
  function plaque(x,y,z,w,h,draw,turn=0) {
    const canvas=document.createElement('canvas')
    canvas.width=compact?384:768;canvas.height=Math.max(96,Math.round(canvas.width*h/w))
    draw(canvas.getContext('2d'),canvas.width,canvas.height)
    const tex=new T.CanvasTexture(canvas)
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:tex,transparent:true}))
    mesh.position.copy(local(x,y,z));mesh.rotation.y=-angle+turn
    site.add(mesh)
  }
  function finish() {
    for (const [kind, parts] of batches) {
      const mesh = new T.InstancedMesh(meshes[kind], kind === 'rock' && roadStone.value ? granite : material, parts.length)
      const color = new T.Color()
      parts.forEach(([matrix,tint],i) => {
        mesh.setMatrixAt(i,matrix)
        mesh.setColorAt(i,color.set(tint))
      })
      mesh.castShadow = mesh.receiveShadow = true
      site.add(mesh)
    }
    site.visible=false
    return site
  }
  const coordinates = (point) => [
    (point[0]-x)*right.x+(point[1]-z)*right.z,
    (point[0]-x)*f.x+(point[1]-z)*f.z,
  ]
  return {box, form, join, beam, plaque, ground, clearance, coordinates, finish}
}

export function seeded(seed) {
  return () => ((seed = seed * 48271 % 2147483647) / 2147483647)
}

export function stones(s, line, rise, thickness, color, spacing = 2) {
  for(let k=1;k<line.length;k++){
    const [x,z]=line[k-1], [X,Z]=line[k]
    const dx=X-x,dz=Z-z,l=Math.hypot(dx,dz)
    const n=Math.ceil(l/spacing)
    const random=seeded(59+k)
    const tint=new T.Color()
    for(let i=0;i<n;i++){
      const a=x+dx*i/n,b=z+dz*i/n,c=x+dx*(i+1)/n,d=z+dz*(i+1)/n
      if(s.clearance((a+c)/2,(b+d)/2)<thickness*.49)continue
      const u=s.ground(a,b),v=s.ground(c,d)
      const h=typeof rise==='function'?rise((a+c)/2,(b+d)/2):rise
      s.beam([a,u+h*.47,b],[c,v+h*.47,d],thickness,h+.13,color)
      const courses=Math.max(2,Math.round(h/.43))
      for(let j=0;j<courses;j++){
        const level=(j+.47)*(h/courses)
        for(let m=0;m<3;m++){
          const start=(m+j%2*.27)/3+.022, end=Math.min(.976,start+.298)
          const shade=tint.set(color).multiplyScalar(.70+random()*.54).getHex()
          s.beam([a+(c-a)*start,u+(v-u)*start+level,b+(d-b)*start],[a+(c-a)*end,u+(v-u)*end+level,b+(d-b)*end],thickness+.085,h/courses-.044,shade)
        }
      }
      s.beam([a,u+h,b],[c,v+h,d],thickness+.21,.145,0x9f9d8d)
    }
  }
}

export function fence(s, line, tall, color, bars = true, yOffset = 0) {
  for(let k=1;k<line.length;k++){
    const [x,z]=line[k-1],[X,Z]=line[k],l=Math.hypot(X-x,Z-z)
    const n=Math.ceil(l/1.9)
    for(let j=0;j<n;j++){
      const a=x+(X-x)*j/n,b=z+(Z-z)*j/n,c=x+(X-x)*(j+1)/n,d=z+(Z-z)*(j+1)/n
      if(s.clearance((a+c)/2,(b+d)/2)<.15)continue
      const h=s.ground(a,b)+yOffset,H=s.ground(c,d)+yOffset
      for(const y of [.25,tall])s.beam([a,h+y,b],[c,H+y,d],.065,.065,color)
      s.box(a,h+tall*.52,b,.1,tall*1.04,.1,color)
      if(bars)for(let l=1;l<7;l++){
        const f=l/7
        s.box(a+(c-a)*f,h+(H-h)*f+tall*.60,b+(d-b)*f,.047,tall*.78,.047,color)
      }
    }
  }
}

export function lamps(s,x,z,yaw=0,tall=7) {
  if(s.clearance(x,z)<.6)return
  const h=s.ground(x,z),dx=Math.cos(yaw),dz=Math.sin(yaw)
  s.box(x,h+tall/2,z,.17,tall,.17,0x858884)
  for(const side of [-1,1]){
    const p=[x+dx*1.65*side,h+tall-.17,z+dz*1.65*side]
    s.join([x,h+tall-.52,z],[x+dx*.75*side,h+tall+.18,z+dz*.75*side],.085,.085,0x828782,'trunk')
    s.join([x+dx*.75*side,h+tall+.18,z+dz*.75*side],p,.089,.09,0x828782,'trunk')
    s.box(p[0],p[1],p[2],.47,.105,.26,0xe3dfa9,yaw)
  }
}
