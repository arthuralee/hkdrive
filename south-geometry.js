import * as T from 'three'
import {height} from './elevation.js'

const meshes = {
  box: new T.BoxGeometry(),
  rock: new T.IcosahedronGeometry(1, 1),
  crown: new T.IcosahedronGeometry(1, 1),
  trunk: new T.CylinderGeometry(.31, .5, 1, 7),
}
const material = new T.MeshLambertMaterial()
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
    canvas.width=768;canvas.height=Math.max(128,Math.round(768*h/w))
    draw(canvas.getContext('2d'),canvas.width,canvas.height)
    const tex=new T.CanvasTexture(canvas)
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:tex,transparent:true}))
    mesh.position.copy(local(x,y,z));mesh.rotation.y=-angle+turn
    site.add(mesh)
  }
  function finish() {
    for (const [kind, parts] of batches) {
      const mesh = new T.InstancedMesh(meshes[kind], material, parts.length)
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

const greens = [0x41552b,0x354728,0x526637,0x607441,0x273e25,0x6a763d]
export function tree(s, x, z, tall, wide, random, roots = false, base = s.ground(x,z)) {
  s.join([x,base-.2,z],[x+.072*tall,base+tall*.74,z], tall*.088,tall*.088,0x6d6350,'trunk')
  for (let i=0;i<7;i++) {
    const angle = i*2.399, reach = wide*(.27+random()*.65)
    const u=x+Math.cos(angle)*reach, v=z+Math.sin(angle)*reach
    const up = base+tall*(.65+random()*.30)
    s.join([x,base+tall*(.34+random()*.16),z],[u,up,v], tall*.036,tall*.036,0x736753,'trunk')
    s.form('crown', u,up+.5,v, wide*.43,tall*(.15+random()*.10),wide*.47,greens[i%greens.length],angle)
    if (i<5) s.form('crown',u*.6+x*.4,up+tall*.13,v*.6+z*.4,wide*.33,tall*.15,wide*.34,greens[(i+2)%greens.length],angle)
  }
  if (roots) {
    for(let j=0;j<11;j++){
      const a=j*2.399,b=wide*(.67+random()*.32)
      let p=[x,base+.65,z]
      for(let i=1;i<=4;i++){
        const u=x+Math.cos(a+i*.115)*(i*b/4),v=z+Math.sin(a+i*.115)*(i*b/4)
        if(s.clearance(u,v)<.2)break
        const q=[u,s.ground(u,v)+(.43-i*.09),v]
        s.join(p,q,.43/i,.32/i,0x7e755b,'trunk'); p=q
      }
    }
  }
}

export function palm(s,x,z,tall,random) {
  const y=s.ground(x,z), stem=[x+.55,y+tall,z+.4]
  s.join([x,y-.2,z],stem,.34,.34,0x8b7755,'trunk')
  for(let i=0;i<12;i++){
    const a=i*2.399,dx=Math.cos(a),dz=Math.sin(a)
    let p=stem
    const reach=tall*(.32+random()*.15)
    for(let j=1;j<=5;j++){
      const f=j/5,u=stem[0]+dx*reach*f,v=stem[2]+dz*reach*f
      const y=stem[1]+(.7*Math.sin(f*Math.PI)-f*f*1.1)
      const q=[u,y,v]
      s.join(p,q,.08,.08,greens[i%greens.length])
      for(const side of [-1,1]) {
        const span=.72*Math.sin(f*Math.PI)+.09
        const tip=[u+side*dz*span+dx*.37,y-.33,v-side*dx*span+dz*.37]
        s.join(q,tip,.15,.04,greens[(i+j)%greens.length])
      }
      p=q
    }
  }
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
