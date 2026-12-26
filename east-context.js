import * as T from 'three'
import earcut from 'earcut'
import {eastTiles} from './east-land.js'
import {drapePolygon,drapeSegment} from './drape.js'
import {height} from './elevation.js'

const size=700
const tones=[0xb5aa9e,0xd7cdbc,0xcac5b7,0xa69f98,0xb4bebc,0xa7aaa6,0xbca797]
const earth=new T.Color(0xb0aaa0),grass=new T.Color(0x758666)
const pavement=new T.Color(0x6c6d70),park=new T.Color(0x81966d),quay=new T.Color(0x9a9487)

function triangles(rings,emit){
 const coords=[],holes=[]
 for(const ring of rings){
  if(coords.length)holes.push(coords.length/2)
  for(const [x,z] of ring)coords.push(x,z)
 }
 const indices=earcut(coords,holes)
 for(let i=0;i<indices.length;i+=3)
  emit(indices.slice(i,i+3).map(j=>[coords[2*j],coords[2*j+1]]))
}

function geometry(positions,colors,uv){
 const result=new T.BufferGeometry()
 result.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 result.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 if(uv)result.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 result.computeVertexNormals()
 result.computeBoundingSphere()
 return result
}

export function eastContext(world){
 const ground=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 const walls=ground.clone()
 walls.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 eastWall;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\neastWall=uv;')
  shader.fragmentShader='varying vec2 eastWall;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   if(eastWall.y>=0.){
    vec2 bay=fract(eastWall/vec2(2.8,3.3));
    float window=step(.19,bay.x)*step(bay.x,.76)*step(.24,bay.y)*step(bay.y,.73);
    diffuseColor.rgb*=mix(1.,.51,window);
   }
  `)
 }
 const built=new Map()
 const color=new T.Color()
 function build(tile){
  const [x,z,land,streets,parks,buildings]=tile,g=new T.Group()
  g.name='Eastern coastal context'
  const pos=[],colors=[]
  function add(p,c){
   pos.push(...p)
   colors.push(c.r,c.g,c.b)
  }
  for(const [layer,list] of [land,streets,parks].entries()){
   for(const rings of list)triangles(rings,points=>{
    drapePolygon(points.map(([x,z])=>[x,-.24+layer*.045,z]),piece=>{
     for(let j=2;j<piece.length;j++)for(const p of [piece[0],piece[j-1],piece[j]]){
      if(layer===1)color.copy(pavement)
      else if(layer===2)color.copy(park)
      else color.copy(earth).lerp(grass,T.MathUtils.smoothstep(p[1],13,69))
      // The OSM shoreline includes reclamation that is at sea level in
      // the elevation grid. Keep mapped dry ground above the water plane.
      add([p[0],Math.max(p[1],-.07+layer*.008),p[2]],color)
     }
    })
   })
  }
  for(const [outline] of land){
   let [ax,az]=outline.at(-1)
   for(const [bx,bz] of outline){
    const tileEdge=ax===bx&&(ax===x||ax===x+size)||az===bz&&(az===z||az===z+size)
    if(!tileEdge&&Math.max(height(ax,az),height(bx,bz))<12){
     let prior
     drapeSegment([ax,-.24,az],[bx,-.24,bz],p=>{
      p[1]=Math.max(p[1],-.07)
      if(prior){
       const a=[prior[0],-1.3,prior[2]],b=[p[0],-1.3,p[2]]
       for(const v of [a,b,p,p,prior,a])add(v,quay)
      }
      prior=p
     })
    }
    ax=bx;az=bz
   }
  }
  const landMesh=new T.Mesh(geometry(pos,colors),ground)
  landMesh.name='Eastern mainland terrain'
  landMesh.receiveShadow=true
  g.add(landMesh)
  if(buildings.length){
   const positions=[],shades=[],uv=[]
   const vertex=(x,y,z,u,v,c)=>{
    positions.push(x,y,z);uv.push(u,v);shades.push(c.r,c.g,c.b)
   }
   for(const [rings,h,style] of buildings){
    const base=Math.max(...rings[0].map(([x,z])=>height(x,z)))
    const roof=base+h
    color.setHex(tones[style]).multiplyScalar(1.08)
    triangles(rings,triangle=>{
     for(const [x,z] of triangle)vertex(x,roof,z,0,-1,color)
    })
    for(const ring of rings){
     let [ax,az]=ring.at(-1)
     for(const [x,z] of ring){
      const u=Math.hypot(x-ax,z-az)
      if(u<.05)continue
      const a=[ax,height(ax,az)-.35,az,0,0],b=[x,height(x,z)-.35,z,u,0]
      const c=[x,roof,z,u,h],d=[ax,roof,az,0,h]
      color.setHex(tones[style]).multiplyScalar(.72+.2*Math.abs(x-ax)/u)
      for(const point of [a,b,c,c,d,a])vertex(...point,color)
      ax=x;az=z
     }
    }
   }
   const mesh=new T.Mesh(geometry(positions,shades,uv),walls)
   mesh.name='Eastern mapped buildings'
   mesh.receiveShadow=true
   g.add(mesh)
  }
  world.add(g)
  built.set(tile,g)
  return g
 }
 let lastX=Infinity,lastZ=Infinity
 return (x,z)=>{
  if(Math.hypot(x-lastX,z-lastZ)<65)return
  lastX=x;lastZ=z
  for(const tile of eastTiles){
   const d=Math.max(Math.abs(x-tile[0]-size/2),Math.abs(z-tile[1]-size/2))
   let g=built.get(tile)
   if(!g&&d<1190)g=build(tile)
   if(!g)continue
   g.visible=d<1190
   if(d>1680){
    world.remove(g)
    for(const mesh of g.children)mesh.geometry.dispose()
    built.delete(tile)
   }
  }
 }
}
