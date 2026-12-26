import {eastContext} from './east-context.js'
export const nightFactor={value:0}
import {bridge} from './bridge.js'
import {hills} from './hills.js'
import {height} from './elevation.js'
import {aberdeenAlignment} from './aberdeen.js'
import {horizon} from './horizon.js'
import * as T from 'three'
import earcut from 'earcut'
import {drapePolygon,drapeSegment} from './drape.js'
let seed=401
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function paint(w,h,fn){
 let c=document.createElement('canvas');c.width=w;c.height=h
 fn(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
}
export function environment(scene,world,data){
 const env=paint(1024,512,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5997c7');g.addColorStop(.44,'#fcf9f4');g.addColorStop(.52,'#aaa69b');g.addColorStop(1,'#48454a');c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let x=0;x<w;){
   let a=18+rand()*44,y=50+rand()*130;c.fillStyle=['#687787','#a7b1be','#353e46','#777477','#495256'][Math.floor(rand()*5)];c.fillRect(x,y,a,281-y)
   for(let j=y+3;j<280;j+=7){c.fillStyle=rand()<.8?'#213041':'#c2d2de';c.fillRect(x+1,j,a-2,3)}
   x+=a+rand()*10
  }
  c.fillStyle='#fff';c.fillRect(100,55,145,78)
 });env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;scene.environmentIntensity=1.12;
 scene.background=new T.Color(0xcbe2ee);scene.fog=new T.FogExp2(0xb7cbd6,.00048)
 const sky=new T.Mesh(new T.SphereGeometry(5900,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 uniforms:{night:nightFactor},
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float night;varying vec3 v;
 float hash(vec2 p){return fract(sin(dot(mod(p,330.),vec2(52.31,92.21)))*4225.8);}
 float n(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 i=floor(p);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(v);float alt=clamp(d.y,0.,1.);
 vec3 color=mix(vec3(.77,.87,.94),vec3(.085,.355,.65),pow(alt,.56));
 vec2 p=d.xz/(alt+.08)*2.7;
 float cloud=n(p)*.58+n(p*2.3)*.25+n(p*4.9)*.14+n(p*10.8)*.07;
 color=mix(color,vec3(1.,.985,.966),smoothstep(.53,.84,cloud)*.82*smoothstep(.02,.22,alt));
 float sun=max(0.,dot(d,normalize(vec3(.47,.97,.36))));
 color+=vec3(1.,.8,.59)*(.19*pow(sun,9.)+.78*pow(sun,160.));
 color=mix(color,mix(vec3(.056,.086,.15),vec3(.002,.005,.018),pow(alt,.36)),night);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`}))
 sky.renderOrder=900;scene.add(sky)
 const sun=new T.DirectionalLight(0xffead0,2.48);sun.castShadow=true
 sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-62,right:62,bottom:-62,top:62,near:1,far:350});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.00015;sun.shadow.normalBias=.045;sun.shadow.radius=2
 const hemi=new T.HemisphereLight(0xf1f6ff,0xc8c1bc,2.08)
 const lamps=Array.from({length:4},()=>new T.PointLight(0xffb760,0,29,1.65))
 scene.add(sun,sun.target,hemi,...lamps)
 horizon(world,data)
 bridge(world,data.roads)
 const sea=new T.Mesh(new T.PlaneGeometry(32000,32000),new T.MeshPhongMaterial({color:0x398897,shininess:36,specular:0xaee5ed}))
 sea.rotation.x=-Math.PI/2;sea.position.y=-.1;world.add(sea)
 let anchor=new T.Vector3(9999,9999,9999)
 return (camera,player,renderer,night=false)=>{
  nightFactor.value=night?1:0
  hemi.intensity=night?.36:2.08
  sun.color.setHex(night?0x6a94c8:0xfff5e8);sun.intensity=night?.16:2.62
  scene.environmentIntensity=night?.20:1.12
  scene.fog.color.setHex(night?0x212d45:0xbfccda)
  for(const [i,l] of lamps.entries()){
   l.intensity=night?32:0
   if(night){
    const a=player.ang,dist=i*19+5,side=i%2?4:-4
    l.position.set(player.x+Math.sin(a)*dist+Math.cos(a)*side,player.altitude+5,player.z-Math.cos(a)*dist+Math.sin(a)*side)
   }
  }
  sky.position.copy(camera.position)
  const x=player.x+Math.sin(player.ang)*18,z=player.z-Math.cos(player.ang)*18
  if((anchor.x-x)**2+(anchor.z-z)**2>16){
   anchor.set(x,height(x,z),z);sun.position.set(x+72,anchor.y+161,z+54);sun.target.position.copy(anchor);renderer.shadowMap.needsUpdate=true
  }
 }
}
function texture(type){
 return paint(512,512,(c,w,h)=>{
  c.fillStyle=['#56565a','#b7afa7','#6b8c51'][type];c.fillRect(0,0,w,h)
  if(type===1)for(let j=-1;j<17;j++)for(let i=-1;i<9;i++){c.fillStyle='rgba(90,65,55,'+rand()*.19+')';let x=(i+j%2*.5)*64;c.fillRect(x,j*32,64,32);c.strokeStyle='#867e76';c.strokeRect(x,j*32,64,32)}
  if(type===0)for(let i=0;i<320;i++){
   const x=rand()*512,y=rand()*512,r=4+rand()*100,g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,rand()<.5?'#10101619':'#c7c2ac11');g.addColorStop(1,'#77777700');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  let im=c.getImageData(0,0,w,h)
  for(let i=0;i<im.data.length;i+=4){let n=(rand()+rand()-1)*(type===1?13:34);for(let j=0;j<3;j++)im.data[i+j]+=n}
  c.putImageData(im,0,0)
 })
}
// Remove the DTM only where it would cross the opening or the inside of the portal.
function portalOpenings(materials,portals){
 if(!portals.length)return materials
 const num=x=>x.toFixed(5)
 const openings=portals.map(({p,half,length})=>`
  {
   vec2 offset=portalPosition.xz-vec2(${num(p.x)},${num(p.z)});
   vec2 inward=vec2(${num(p.dx)},${num(p.dz)});
   float t=dot(offset,inward);
   if(t>-.13&&t<${num(length)}&&abs(dot(offset,vec2(inward.y,-inward.x)))<${num(half+.025)}&&
      portalPosition.y<${num(p.y+5.45)}+t*${num(p.slope)}) discard;
  }
 `).join('')
 return materials.map(original=>{
  const material=original.clone()
  material.onBeforeCompile=function(shader,renderer){
   original.onBeforeCompile(shader,renderer)
   shader.vertexShader='varying vec3 portalPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nportalPosition=position;')
   shader.fragmentShader='varying vec3 portalPosition;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',
    '#include <clipping_planes_fragment>\n'+openings)
  }
  material.customProgramCacheKey=()=>original.customProgramCacheKey()+openings
  return material
 })
}

export function surface(scene,data){
 let mats=[0,1,2].map(i=>new T.MeshLambertMaterial({map:texture(i),side:T.DoubleSide})),curb=new T.MeshLambertMaterial({color:0x918d85,side:T.DoubleSide})
 const east=eastContext(scene)
 const woods=hills(data,mats[1],mats[2].map)
 const portals=data.roads.filter(r=>r.bore).flatMap(road=>aberdeenAlignment(road).portals.map(p=>({p,half:road.w/2+.63,length:road.restoredTunnel?28:52})))
 const built=new Map();let lastX=1e8,lastZ=1e8
 function build(chunk){
  const [x,z,s,a,gr]=chunk,g=new T.Group
  const nearby=portals.filter(({p,length,half})=>p.x>x-length-half&&p.x<x+200+length+half&&p.z>z-length-half&&p.z<z+200+length+half)
  const materials=portalOpenings([...mats,curb],nearby)
  if(nearby.length)g.userData.portalMaterials=materials
  for(const [kind,list] of [a,s,gr].entries()){
   if(!list.length)continue
   let pos=[],uv=[],idx=[],edges=[]
   const y=[0,.135,.145][kind],scale=[7,5,6][kind]
   function addCurb(ax,az,bx,bz){
    let previous
    drapeSegment([ax,0,az],[bx,0,bz],([px,h,pz])=>{
     if(previous){
      const [u,v,w]=previous
      // Carry exposed waterfront edges down to the waterline.
      const low=v<25?-2:v-.14,end=h<25?-2:h-.14
      edges.push(u,low,w,px,h+y,pz,u,v+y,w,u,low,w,px,end,pz,px,h+y,pz)
     }
     previous=[px,h,pz]
    })
   }
   for(const poly of list){
    const holes=[],coords=[]
    for(const ring of poly){
     if(coords.length)holes.push(coords.length/2)
     let [ax,az]=ring.at(-1)
     for(const [px,pz] of ring){
      coords.push(px,pz)
      if(kind===1&&(px!==ax||px%200)&&(pz!==az||pz%200))addCurb(ax,az,px,pz)
      ax=px;az=pz
     }
    }
    const triangles=earcut(coords,holes)
    for(let i=0;i<triangles.length;i+=3){
     const points=triangles.slice(i,i+3).map(index=>[coords[index*2],y,coords[index*2+1]])
     drapePolygon(points,piece=>{
      const start=pos.length/3
      for(const [px,h,pz] of piece){
       pos.push(px,h,pz)
       uv.push(px/scale,pz/scale)
      }
      for(let j=2;j<piece.length;j++)idx.push(start,start+j-1,start+j)
     })
    }
   }
   let geom=new T.BufferGeometry;geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(idx);geom.computeVertexNormals()
   // These draped faces are the four wheels' support surface. All three
   // heights are below the smallest tyre radius. A chassis scraping one
   // on a crest must not turn a road triangle into a vertical wall.
   let mesh=new T.Mesh(geom,materials[kind]);mesh.name=['Road','Sidewalk','Grass'][kind];mesh.receiveShadow=true;g.add(mesh)
   if(edges.length){let e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(edges,3));e.computeVertexNormals();g.add(new T.Mesh(e,materials[3]))}
  }
  scene.add(g);built.set(chunk,g);return g
 }
 function update(x,z){
  if(Math.hypot(x-lastX,z-lastZ)<12)return;lastX=x;lastZ=z
  east(x,z)
  for(let chunk of data.chunks){
   const d=Math.max(Math.abs(chunk[0]+100-x),Math.abs(chunk[1]+100-z))
   let g=built.get(chunk);if(!g&&d<535)g=build(chunk);if(g){g.visible=d<535;if(d>850){scene.remove(g);g.children.forEach(m=>m.geometry.dispose());g.userData.portalMaterials?.forEach(m=>m.dispose());built.delete(chunk)}}
  }
 }
 update.woods=woods
 return update
}
export function foliage(scene,trees){
 const trunkHeight=116/384
 const tex=paint(384,384,(c)=>{
  function twig(x,y,a,len,b){
   const u=x+len*Math.cos(a),v=y+len*Math.sin(a)
   if(b<6){
    c.strokeStyle='#4d4536';c.lineWidth=b*b*.44;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
   }
   if(b>1)for(let i=-1;i<=1;i++)twig(u,v,a+i*(.43+rand()*.33)+rand()*.45-.225,len*(.56+rand()*.16),b-1)
   if(b<=3){
    for(let j=0;j<95;j++){
     const px=u+(rand()+rand()-1)*42,py=v+(rand()+rand()-1)*34
     c.fillStyle='hsl('+(75+rand()*33)+'deg '+(23+rand()*21)+'% '+(21+rand()*19+(180-py)*.082)+'%)'
     c.beginPath();c.ellipse(px,py,2+rand()*4,1+rand()*2,rand()*3,0,6.29);c.fill()
    }
   }
  }
  twig(192,384,-Math.PI/2,116,6)
 })
 const mat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,alphaTest:.37}),geom=new T.PlaneGeometry(1,1)
 const bark=new T.MeshLambertMaterial({color:0x4d4536})
 const trunk=new T.CylinderGeometry(.76,1,1,8)
 let grid=new Map()
 for(let [x,z,size] of trees){
  let k=Math.floor(x/96)+Math.floor(z/96)*1000;if(!grid.has(k))grid.set(k,[]);grid.get(k).push([x,z,size])
 }
 let list=[],dummy=new T.Object3D
 for(let points of grid.values()){
  const group=new T.Group()
  const mesh=new T.InstancedMesh(geom,mat,points.length*3)
  const trunks=new T.InstancedMesh(trunk,bark,points.length)
  trunks.name='Tree trunks'
  trunks.userData.solid=true
  let n=0,i=0
  for(let [x,z,size] of points){
   const h=size||6.4+rand()*5.5,w=h*((size?1.45:.96)+rand()*.27),angle=rand()*3
   const base=height(x,z),radius=w*.0206
   dummy.position.set(x,base+h*trunkHeight/2,z)
   dummy.rotation.set(0,angle,0)
   dummy.scale.set(radius,h*trunkHeight,radius)
   dummy.updateMatrix()
   trunks.setMatrixAt(i++,dummy.matrix)
   for(let j=0;j<3;j++){
    dummy.position.set(x,h*.5+base,z);dummy.rotation.y=angle+j*1.047;dummy.scale.set(w,h,1);dummy.updateMatrix();mesh.setMatrixAt(n++,dummy.matrix)
   }
  }
  mesh.castShadow=mesh.receiveShadow=trunks.castShadow=trunks.receiveShadow=true
  group.add(mesh,trunks);scene.add(group);list.push([group,...points[0]])
 }
 return (x,z)=>{for(let [m,px,pz] of list)m.visible=Math.abs(px-x)<200&&Math.abs(pz-z)<200}
}

export function streetTrees(data,net){
 // These surveyed trees stand on approach lanes rather than the verge.
 const approachTrees=[
  [-856.6,-54.6],[-860,-40],[-863.2,-25.2],[-866.2,-10.5],[5467.3,2997.1],[6505.4,3007.8],
  [2109.2,2698.6],[-695.1,-199.8],[-710.2,-214.8],[-1280.7,2554.3],[-1299.3,2545.1],
  [4862.3,2503.4],[-765.7,-179.2],[71.3,3065.6],[92.2,3072.9],[5887.5,3485.9],
  [7012.5,4548.4],[6999.3,4567.1],[7044.9,4429.1],[7041.1,4447],[7189,4524.4]
 ]
 return data.trees.filter(([x,z])=>{
  if(approachTrees.some(([tx,tz])=>Math.hypot(x-tx,z-tz)<.45))return false
  if(x>485&&x<615&&Math.abs(z-6719.6-(x-522.5)*.72)<15)return false
  if(Math.hypot(x+1531,z-3834)<9)return false
  if(Math.hypot(x-2249.6,z-3684.7)<2||Math.hypot(x+2183.3,z-6747)<2||Math.hypot(x+2177,z-6752.1)<2)return false
  if(Math.abs(x-1500)<147&&Math.abs(z-3310)<52)return false
  if(x>1020&&x<1420&&z>1000&&z<3020){
   const tunnel=net.nearest(x,z,null,e=>e.r.en==='Cross-Harbour Tunnel')
   if(tunnel?.d<12)return false
  }
  const a=x-2591.25,b=z-7908.87,u=.191*a-.982*b,t=-.982*a-.191*b
  if(u>-30&&u< -6&&t>11&&t<85)return false
  if(x> -1260&&x< -1190&&Math.abs(z-3097.05-(x+1254.1)*.344)<11)return false
  // Keep the dam deck open between the two wooded approaches.
  if(z>7242&&z<7404&&Math.abs(x-5265.29-(z-7222.25)*.485)<12)return false
  if(x>-83&&x<-37&&z>-1194&&z<-1133)return false
  return true
 })
}
