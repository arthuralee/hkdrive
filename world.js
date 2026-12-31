import {openCut} from './cuttings.js'
import {harbour} from './harbour.js'
import {cloudMap,streetProbe,probeStrength} from './street-materials.js'
import {streetLighting} from './street-lighting.js'
import {pilotSunOffset,placeSun} from './pilot-lighting.js'
import {compact} from './mobile-profile.js'
import {regionalBridges} from './regional-bridges.js'
import {rampOpenings} from './ramp-openings.js'
import {roadSurface} from './road-surface.js'
import {roadLayout} from './road-layout.js'
import {sunset,wetness} from './weather.js'
export const nightFactor={value:0},skylineMap={value:null}
import {bridge} from './bridge.js'
import {hills,terrainGrass} from './hills.js'
import {height} from './elevation.js'
import {footwayIndex,footwayMaterial,footwayTile,GRASS_LEVEL,roundedFootwayCorners,sidewalkTexture,tramFootwayClearance} from './footways.js'
import {aberdeenAlignment} from './aberdeen.js'
import {horizon,shoreline} from './horizon.js'
import * as T from 'three'
import earcut from 'earcut'
import {drapePolygon} from './drape.js'
let seed=401
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function paint(w,h,fn){
 let c=document.createElement('canvas');c.width=w;c.height=h
 fn(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
}
export function environment(scene,world,data,pilotLighting){
 const env=streetProbe.value||paint(1024,512,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5997c7');g.addColorStop(.44,'#fcf9f4');g.addColorStop(.52,'#aaa69b');g.addColorStop(1,'#48454a');c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let x=0;x<w;){
   let a=18+rand()*44,y=50+rand()*130;c.fillStyle=['#687787','#a7b1be','#353e46','#777477','#495256'][Math.floor(rand()*5)];c.fillRect(x,y,a,281-y)
   for(let j=y+3;j<280;j+=7){c.fillStyle=rand()<.8?'#213041':'#c2d2de';c.fillRect(x+1,j,a-2,3)}
   x+=a+rand()*10
  }
  const mist=c.createLinearGradient(0,0,0,280)
  mist.addColorStop(0,'#86b7df88');mist.addColorStop(.67,'#aec7d721');mist.addColorStop(1,'#10223661')
  c.fillStyle=mist;c.fillRect(0,0,w,280)
 });env.mapping=T.EquirectangularReflectionMapping;streetProbe.value=scene.environment=skylineMap.value=env;scene.environmentIntensity=1.12;
 scene.background=new T.Color(0xcbe2ee);scene.fog=new T.FogExp2(0xb7cbd6,.00048)
 const sky=new T.Mesh(new T.SphereGeometry(5900,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 uniforms:{night:nightFactor,sunset,wetness,firmament:cloudMap,hasSky:{value:!!cloudMap.value}},
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D firmament; uniform bool hasSky; uniform float night,sunset,wetness;varying vec3 v;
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
 vec3 dusk=mix(vec3(1.,.45,.19),vec3(.12,.17,.37),pow(alt,.47));
 dusk+=pow(max(0.,dot(d,normalize(vec3(-142.,53.,54.)))),18.)*vec3(.75,.46,.18);
 color=mix(color,dusk*(.73+.52*cloud),sunset);
 color=mix(color,vec3(.35,.405,.47)*(.72+.53*cloud),wetness*.89);
 color=mix(color,mix(vec3(.056,.086,.15),vec3(.002,.005,.018),pow(alt,.36)),night*(1.-sunset));
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`}))
 pilotLighting?.decorateSky(sky.material)
 sky.renderOrder=900;scene.add(sky);scene.userData.sky=sky
 const sun=new T.DirectionalLight(0xffead0,2.48);sun.castShadow=true
 sun.shadow.mapSize.setScalar(compact?768:1536);Object.assign(sun.shadow.camera,{left:-62,right:62,bottom:-62,top:62,near:1,far:350});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.00015;sun.shadow.normalBias=.045;sun.shadow.radius=2
 const hemi=new T.HemisphereLight(0xf1f6ff,0xc8c1bc,2.08)
 scene.add(sun,sun.target,hemi)
 const updateLamps=streetLighting(world,scene)
 const updateHorizon=horizon(world,data)
 bridge(world,data.roads)
 regionalBridges(world,data.roads)
 world.add(harbour(skylineMap,nightFactor,wetness,sunset))
 let anchor=new T.Vector3(9999,9999,9999)
 return (camera,player,renderer,night=false,under=false)=>{
  const dusk=!!player.sunset,rain=!!player.rain
  nightFactor.value=night?1:dusk?.46:0
  hemi.intensity=night?.46:dusk?1.17:rain?1.66:2.08
  sun.color.setHex(night?0x6a94c8:dusk?0xffad6a:0xfff5e8);sun.intensity=night?.16:rain?.49:dusk?1.79:2.62
  scene.environmentIntensity=night?.20:dusk?.72:rain?.83:1.12
  scene.fog.color.setHex(night?0x27374f:rain?0xa0b3c4:dusk?0xffc296:0xbfccda)
  scene.fog.density=rain?.00185:night?.00122:dusk?.00132:.00110
  const daylight=pilotLighting?.updateEnvironment(scene,sun,hemi,renderer,player,night)??0
  probeStrength.value=under?.055:night?.09:dusk?.46:rain?.72:1.03
  updateLamps(player,night,dusk,under)
  updateHorizon(camera.position.x,camera.position.z)
  sky.position.copy(camera.position)
  const x=player.x+Math.sin(player.ang)*18,z=player.z-Math.cos(player.ang)*18
  const y=player.altitude??height(x,z)
  if((anchor.x-x)**2+(anchor.z-z)**2>144||Math.abs(anchor.y-y)>10||anchor.dusk!==dusk||Math.abs((anchor.daylight??0)-daylight)>.04){
   anchor.daylight=daylight
   anchor.dusk=dusk
   anchor.set(x,y,z)
   placeSun(sun,anchor,new T.Vector3(dusk?-142:72,dusk?53:161,54).lerp(pilotSunOffset,daylight))
   renderer.shadowMap.needsUpdate=true
  }
 }
}
function grassTexture(){return terrainGrass()}
// Remove the DTM only where it would cross the opening or the inside of the portal.
function portalOpenings(materials,portals){
 if(!portals.length)return materials
 const num=x=>x.toFixed(5)
 const openings=portals.map(({p,half,length,cut})=>`
  {
   vec2 offset=portalPosition.xz-vec2(${num(p.x)},${num(p.z)});
   vec2 inward=vec2(${num(p.dx)},${num(p.dz)});
   float t=dot(offset,inward);
   if(t>-.13&&t<${num(length)}&&abs(dot(offset,vec2(inward.y,-inward.x)))<${num(half+.025)}&&
      portalPosition.y>${num(p.y-(cut?3:.24))}+t*${num(p.slope)}&&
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

export function surface(scene,data,net,pilotLighting){
 const mats=[null,sidewalkTexture(),grassTexture()].map(map=>new T.MeshLambertMaterial({map,side:T.DoubleSide}))
 // Parks overlay the land polygon by only 10 mm. At distance that is
 // below one depth step, so prefer grass on ties without lifting geometry
 // or applying a slope-dependent offset to steep banks.
 mats[2].polygonOffset=true
 mats[2].polygonOffsetUnits=-2
 roadSurface(mats[0])
 const globalLayout=net?null:roadLayout(data.roads)
 const ramps=rampOpenings(data)
 scene.userData.asphalt=mats[0]
 const base=new Map(data.chunks.map(c=>[c[0]/200+c[1]*5,c]))
 hills(data,mats[1],mats[2].map)
 const tramClearance=tramFootwayClearance(data.tracks)
 const coast=shoreline(data.regionalLand,0,0,2)
 const onLand=(x,z)=>coast(x/2,Math.round(z/2))
 const globalFootways=net?null:footwayIndex(data,undefined,tramClearance,onLand),edgeMaterial=footwayMaterial()
 const crossings=net&&footwayIndex({roads:[],paint:data.paint}).crossingsAt
 // The projected portals draw their own depth-tested aperture. Cutting
 // the terrain as well removes unrelated roads above and beside the bore.
 const portals=data.roads.filter(r=>r.bore&&(!r.restoredTunnel||r.en==='Pedder Street Underpass')).flatMap(road=>{
  const alignment=aberdeenAlignment(road)
  return alignment.portals.map(p=>{
   const cut=openCut(road,alignment,p)
   return {p,half:road.w/2+.63,length:cut?cut.run+.3:52,cut}
  })
 })
 const built=new Map();let lastX=1e8,lastZ=1e8
 const visible=compact?435:535,retain=compact?565:850
 function* build(chunk){
  const [x,z]=chunk,g=new T.Group
  const roads=net?[...new Set(net.around(x+100,z+100,4).map(e=>e.r))]:data.roads
  const footways=globalFootways||footwayIndex({roads},crossings,tramClearance,onLand)
  yield
  const openings=ramps?.intersects(x,z,200)?ramps:null
  const [,,s,a,gr]=roundedFootwayCorners(chunk,openings,footways)
  const nearby=portals.filter(({p,length,half})=>p.x>x-length-half&&p.x<x+200+length+half&&p.z>z-length-half&&p.z<z+200+length+half)
  const layout=a.length?(globalLayout||roadLayout(roads))(x,z):null
  yield
  const asphalt=layout?mats[0].clone():mats[0]
  if(layout)roadSurface(asphalt,{layout,x,z})
  const materials=portalOpenings([asphalt,...mats.slice(1),edgeMaterial],nearby)
  if(pilotLighting)for(const material of materials)pilotLighting.decorateGround(material,data.storePilot&&material===materials[1])
  const footway=footwayTile(footways,x,z,openings,materials[3])
  for(const poly of s)for(const [i,ring] of poly.entries())yield* footway.ringSteps(ring,i>0,poly)
  for(const poly of gr)for(const ring of poly)yield* footway.grassEdges(ring)
  if(layout)g.userData.roadLayout={layout,asphalt}
  if(nearby.length)g.userData.portalMaterials=materials
  for(const [kind,list] of [a,s,gr].entries()){
   if(!list.length)continue
   const pos=[],uv=[],idx=[],grassFaces=[]
   const y=[0,.135,GRASS_LEVEL][kind],scale=[7,5,6][kind]
   let work=0
   for(const poly of list){
    const holes=[],coords=[]
    for(const ring of poly){
     if(coords.length)holes.push(coords.length/2)
     for(const [px,pz] of ring)coords.push(px,pz)
    }
    const triangles=earcut(coords,holes)
    for(let i=0;i<triangles.length;i+=3){
     if(++work%48===0)yield
     const points=triangles.slice(i,i+3).map(index=>[coords[index*2],y,coords[index*2+1]])
     function emit(piece,wall=false){
      const start=pos.length/3
      for(const [px,h,pz] of piece){
       pos.push(px,h,pz)
       uv.push(px/scale,pz/scale)
       if(kind===2)grassFaces.push(!wall)
      }
      for(let j=2;j<piece.length;j++)idx.push(start,start+j-1,start+j)
     }
     function drape(poly){
      // Cut asphalt and grass need the same vertical return as kerbs.
      // Without it the harbour shows through at sloping merge edges.
      drapePolygon(poly,openings?piece=>openings.clip(piece,emit,0,kind===0,wall=>emit(wall,true),emit):emit)
     }
     if(kind===1)footway.pavement(points,drape)
     else drape(points)
    }
   }
   yield
   let geom=new T.BufferGeometry;geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(idx);geom.computeVertexNormals()
   if(kind===1||kind===2){
    // Keep the surveyed surface profile while smoothing the meadow's
    // lighting across the triangles introduced by clipping and draping.
    const normal=geom.getAttribute('normal'),sample=1.8
    for(let i=0;i<normal.count;i++){
     if(i>0&&i%1536===0)yield
     const up=Math.abs(normal.getY(i))
     // Only steep pavement is a bank. Keep level paving, ramp and
     // vertical kerb normals intact.
     if(up<.001||(kind===2?!grassFaces[i]:up>.975))continue
     const px=pos[i*3],pz=pos[i*3+2]
     const nx=height(px-sample,pz)-height(px+sample,pz)
     const nz=height(px,pz-sample)-height(px,pz+sample)
     const scale=Math.sign(normal.getY(i))/Math.hypot(nx,2*sample,nz)
     normal.setXYZ(i,nx*scale,2*sample*scale,nz*scale)
    }
   }
   // These draped faces are the four wheels' support surface. All three
   // heights are below the smallest tyre radius. A chassis scraping one
   // on a crest must not turn a road triangle into a vertical wall.
   let mesh=new T.Mesh(geom,materials[kind]);mesh.name=['Road','Sidewalk','Grass'][kind];mesh.receiveShadow=true;g.add(mesh)
  }
  yield
  footway.addTo(g)
  scene.add(g);return g
 }
 // A partial tile is invisible until all three surfaces and kerbs are ready.
 // Keep a single job alive across queue reprioritisation. No GPU resources
 // are allocated for discarded jobs because they never enter the scene.
 // A temporary draped surface keeps the terrain continuous if the car
 // outruns a request. Keep it visible until its replacement is complete.
 function release(g){
  scene.remove(g);g.children.forEach(m=>m.geometry.dispose())
  g.userData.portalMaterials?.forEach(m=>m.dispose())
  g.userData.roadLayout?.layout.dispose()
  g.userData.roadLayout?.asphalt.dispose()
 }
 const queue=[]
 let revision=0,pending
 function update(x,z,budget=Infinity,ms=budget===Infinity?Infinity:1.35){
  const deadline=performance.now()+ms
  if(Math.hypot(x-lastX,z-lastZ)>=12||revision!==(data.areas?.revision||0)){
   revision=data.areas?.revision||0
   lastX=x;lastZ=z
   queue.length=0
   for(let i=Math.floor(x/200)-3;i<=Math.floor(x/200)+3;i++){
    for(let j=Math.floor(z/200)-3;j<=Math.floor(z/200)+3;j++){
     const d=Math.max(Math.abs(i*200+100-x),Math.abs(j*200+100-z))
     const key=i+j*1000
     const old=built.get(key)
     if(d<visible&&(!old||old.temporary&&!data.areas.missing(key)))queue.push({key,x:i*200,z:j*200,d,replace:!!old})
    }
   }
   for(const [key,tile] of built){
    const {x:tileX,z:tileZ,group:g}=tile
    const d=Math.max(Math.abs(tileX+100-x),Math.abs(tileZ+100-z))
    g.visible=d<visible
    if(d>retain){
     release(g)
     built.delete(key)
    }
   }
   queue.sort((a,b)=>a.replace-b.replace||a.d-b.d)
   if(pending){
    const i=queue.findIndex(tile=>tile.key===pending.key)
    if(i<0||i>0&&!queue[0].replace&&queue[0].d<300||pending.temporary&&!data.areas.missing(pending.key)){pending.job.return();pending=null}
    else queue.unshift(...queue.splice(i,1))
   }
  }
  while(queue.length && (budget>0||!queue[0].replace&&queue[0].d<300)){
   const {key,x,z,d}=queue[0]
   const urgent=!queue[0].replace&&d<300
   if(!urgent&&performance.now()>=deadline)return
   if(!pending){
    const temporary=data.areas?.missing(key)
    const chunk=temporary?[x,z,[],[[[[x,z],[x+200,z],[x+200,z+200],[x,z+200]]]],[]]:data.regionalChunk?.(x,z)||base.get(key)
    if(!chunk){queue.shift();continue}
    pending={key,job:build(chunk),temporary}
   }
   let step
   do{
    step=pending.job.next()
    if(!step.done&&!urgent&&performance.now()>=deadline)return
   }while(!step.done)
   if(built.has(key))release(built.get(key).group)
   built.set(key,{x,z,group:step.value,temporary:pending.temporary})
   pending=null;queue.shift();budget--
  }
 }
 return update
}
export {foliage} from './trees.js'
