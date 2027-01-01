import * as T from 'three'
import {height} from './elevation.js'
import {onFacadeImage} from './facade-photos.js'
import {compact} from './mobile-profile.js'
export {corridorArchitecture} from './corridor-style.js'

const boxGeometry=new T.BoxGeometry()
const colours=new Map()
const metal=0x434549,steel=0x686c68,dark=0x292628,cream=0xe5d7bc
const finishes={
 tile:[[0xb4b3a7,0xd5cfc2,0x99968a,0x777665],[0xbaa99a,0xd3c1ad,0xa08d7b,0x786963],[0xa2aaa6,0xc0c3b8,0x87958f,0x657674],[0xb69d8b,0xbdad96,0x998278,0x776358]],
 stone:[[0xb8ad9b,0xd3c1a9,0x907e6c,0x5a544d],[0xaaa69c,0xc1bfb3,0x8b867c,0x625d57],[0xac9b86,0xc7b59a,0xb5a087,0x695e50]],
 glass:[[0x777d80,0x999fa2,0x5a6369,0x435056],[0x88958e,0xb0b8ad,0x667674,0x475b59],[0x9b9388,0xb3aea1,0x796e60,0x5d5650]],
 podium:[[0xa59987,0xc3b6a3,0x857866,0x514c48],[0x9d9b94,0xc8c2b6,0x969086,0x5a574e],[0x9e8471,0xbda891,0x8e7363,0x594944]]
}
const brands=[
 [/chow tai fook/i,'#941b27','#fff3e3',0x381f21], [/chow sang sang/i,'#291c20','#f6e4bd',0x574134],
 [/lukfook/i,'#7f0c1f','#ffdea0',0x41252a], [/3dg/i,'#722039','#f4dec1',0x292529],
 [/lao feng xiang/i,'#740b25','#f0ce80',0x5a3232], [/^TSL$/i,'#262123','#f3e7d7',0x52413a],
 [/watches|rado|city chain|wah hing/i,'#27282a','#efe4bf',0x4d4540],
 [/hang seng/i,'#057344','#ffffff',0x71796f], [/^HSBC$/i,'#ece8de','#a82829',0x514a46],
 [/standard chartered/i,'#f2f5f0','#135d7c',0x42636d], [/citibank/i,'#086192','#fcfdff',0x2b4a57],
 [/fubon/i,'#f0f0e9','#006e79',0x5b6668], [/nanyang/i,'#ddded5','#17463e',0x465851],
 [/icbc/i,'#b52335','#ffffff',0x674147], [/dbs/i,'#c62031','#ffffff',0x534748],
 [/dah sing/i,'#135474','#fffdf0',0x42495e], [/bank of east asia/i,'#a42335','#fffdf0',0x5b4444],
 [/^watsons$/i,'#048b8a','#ffffff',0x386460], [/^mannings$/i,'#e8611e','#fffff4',0x735146],
 [/CR Care/i,'#f6f1ed','#bb2835',0x674745], [/^sasa$/i,'#e7acba','#412c37',0x784a5c],
 [/^kfc$/i,'#a91e2a','#fffdf6',0x5a3038], [/mcdonald/i,'#2c2b28','#f8c541',0x423d36],
 [/optical 88|fortress/i,'#122638','#eef3fb',0x384a56], [/circle k/i,'#b9252c','#fffaf2',0x824742],
 [/^7-eleven$/i,'#eef0df','#087053',0x596858], [/^london restaurant$/i,'#832825','#ffdea4',0x623a32],
 [/bonjour/i,'#bd284c','#fff1e9',0x673c4c], [/bank of communications/i,'#18315d','#f7faf6',0x3c495d],
 [/café de coral/i,'#e8b435','#39332c',0x736148], [/^sincere$/i,'#a83343','#fff6df',0x51585a],
 [/^grand plaza$/i,'#776a5a','#ffead2',0x8b7b66], [/^wai fung plaza$/i,'#d9d9d4','#19283c',0x63686b],
]
const defaultBrands={
 market:[['#eee9d8','#40382d',0x615343],['#3b6052','#eeead6',0x41534b]],
 food:[['#73413a','#f4e1ae',0x6c4a35],['#e6dbba','#68342b',0x79664f],['#243e3a','#eee4cb',0x3d5048],['#5b3927','#ffe0ab',0x654c37]],
 health:[['#e6e7d8','#326e53',0x648070],['#e9e4d8','#963b38',0x7b6c60]],
 gold:[['#312325','#e5cd98',0x57423f],['#76433d','#e8c28c',0x645045]],
 bank:[['#dedbd0','#474d50',0x5d5851],['#303d55','#efead6',0x49515c]],
 fashion:[['#dfded3','#222526',0x76665b],['#524947','#faf2db',0x6d5961],['#263b3c','#eeebd9',0x405153]],
 service:[['#253444','#f2f1e8',0x5b6264],['#e2d7bb','#51453c',0x746a57],['#53675d','#f3efdc',0x666e63]],
 lobby:[['#595047','#f2dfbf',0x6f6257],['#777369','#e9e8db',0x645d52]]
}
const windows={market:[0,6,12],food:[1,7,13],health:[2,8,14],gold:[15],bank:[17,5,11],fashion:[3,9,8],service:[4,10,16],lobby:[17,5]}
const color=value=>{
 if(!colours.has(value))colours.set(value,new T.Color(value))
 return colours.get(value)
}
const tone=(value,factor)=>color(value).clone().multiplyScalar(factor).getHex()

// Pixel rectangles within the existing 4 × 4 Hong Kong façade sheet.
// Curtains, grilles, louvres, recessed casements and commercial glazing.
const panes=[
 [0,13,30,56,46],[0,68,31,57,45],[3,12,51,63,49],[5,36,56,70,67],
 [7,32,45,66,44],[8,4,3,86,42],[10,19,60,62,43],[11,31,4,92,63],
 [12,10,19,106,66],[13,8,12,110,55],[2,64,51,55,51],[14,71,48,49,78],
]
const fittings=[
 ['#89837a','#57534d',3], // weathered roller shutter
 ['#7e8580','#59645f',3], // painted steel shutter
 ['#5c686a','#39494a',8], // lowered blinds behind glass
 ['#b2b6ac','#8a9795',0], // diffused glazing for a lobby or clinic
]
export function nathanArtwork(windowMap,night,plates,towers,{labelSlots=0}={}){
 const canvas=typeof document==='undefined'?null:document.createElement('canvas')
 // Street tiles only need space for their own fascia and projecting signs.
 // Keep pixel density constant as labels are added, without reserving a
 // full district atlas for every resident block.
 const columns=8,rows=labelSlots?Math.ceil(labelSlots/columns):20
 const dim=labelSlots?768:compact?1024:1536,cw=dim/columns,ch=labelSlots?40:dim/rows
 const paneHeight=labelSlots?80:0,atlasHeight=rows*ch+paneHeight
 if(canvas){canvas.width=dim;canvas.height=atlasHeight}
 const ctx=canvas?.getContext('2d'),texture=canvas?new T.CanvasTexture(canvas):null
 if(texture){texture.colorSpace=T.SRGBColorSpace;texture.flipY=false;texture.anisotropy=compact?2:4}
 // Fit the cropped glass and shop fittings in the same strip as the labels.
 let releasePanes
 const paneRect=i=>[i%columns*cw,rows*ch+Math.floor(i/columns)*paneHeight/2,cw,paneHeight/2]
 if(ctx&&labelSlots){
  ctx.fillStyle='#566469'
  ctx.fillRect(0,rows*ch,dim,paneHeight)
  for(const [i,[bg,ink,step]] of fittings.entries()){
   const [x,y,w,h]=paneRect(panes.length+i)
   ctx.fillStyle=bg;ctx.fillRect(x,y,w,h)
   ctx.fillStyle=ink
   if(step)for(let j=step;j<h;j+=step)ctx.fillRect(x,y+j,w,1)
   else ctx.fillRect(x,y+h*.63,w,1)
  }
  releasePanes=onFacadeImage(image=>{
   panes.forEach(([tile,x,y,w,h],i)=>{
    ctx.drawImage(image,tile%4*128+x,Math.floor(tile/4)*128+y,w,h,...paneRect(i))
   })
   texture.needsUpdate=true
  })
 }
 const paneUV=Array.from({length:panes.length+fittings.length},(_,i)=>{
  const [x,y,w,h]=paneRect(i)
  return [(x+2)/dim,(y+2)/atlasHeight,(x+w-2)/dim,(y+h-2)/atlasHeight]
 })
 const signs=new T.MeshBasicMaterial({map:texture,color:0xffffff,vertexColors:Boolean(labelSlots)})
 signs.onBeforeCompile=s=>{
  s.uniforms.evening=night
  s.fragmentShader='uniform float evening;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   diffuseColor.rgb *= mix(.87, .71, evening) + smoothstep(.24,.78,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)))*evening*.28;`)
 }
 const photos=new T.MeshBasicMaterial({map:windowMap,vertexColors:true})
 photos.onBeforeCompile=s=>{
  s.uniforms.evening=night
  s.vertexShader='varying vec3 nathanFace; varying vec3 nathanView;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   nathanFace=normalize(normalMatrix*normal); nathanView=normalize(-mvPosition.xyz);`)
  s.fragmentShader='uniform float evening; varying vec3 nathanFace,nathanView;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   float facet=pow(1.-clamp(dot(normalize(nathanFace),normalize(nathanView)),0.,1.),3.);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.33,.35),facet*.16*(1.-evening));
   diffuseColor.rgb*=.84+evening*.18;`)
 }
 const mesh=new T.MeshLambertMaterial()
 mesh.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 nathanSurface;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   vec4 local=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   local=instanceMatrix*local;
   #endif
   nathanSurface=(modelMatrix*local).xyz;`)
  s.fragmentShader='varying vec3 nathanSurface;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=nathanSurface.xyz;
   float grain=fract(sin(dot(floor(p*65.),vec3(34.7,19.4,73.1)))*4391.8);
   float ageing=sin(p.x*1.55+p.z*2.1)*sin(p.y*6.35+p.z*.79);
   diffuseColor.rgb*=.97+grain*.055+ageing*.035;`)
 }
 const ids=new Map()
 function label(en,zh,bg,ink,vertical=false,tag='',aspect=2.8,style=''){
  const scale=Math.min(1.4,3.3/aspect)
  const key=[en,zh,bg,ink,vertical,tag,Math.round(scale*8),style].join('\n')
  if(ids.has(key))return ids.get(key)
  if(ids.size===columns*rows)return
  const id=ids.size,x=id%columns*cw,y=Math.floor(id/columns)*ch
  const uv=[(x+2)/dim,(y+2)/atlasHeight,(x+cw-2)/dim,(y+ch-2)/atlasHeight]
  ids.set(key,uv)
  if(!ctx)return uv
  ctx.save();ctx.translate(x,y);ctx.scale(cw/256,ch/128)
  ctx.fillStyle=bg;ctx.fillRect(0,0,256,128)
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=ink
  if(tag==='7'){
   for(const [i,c] of ['#ea8742','#ac302c','#047447'].entries()){
    ctx.fillStyle=c;ctx.fillRect(0,i*6,256,6);ctx.fillRect(0,110+i*6,256,6)
   }
   ctx.fillStyle=ink
  }
  if(style==='painted'){
   ctx.strokeStyle=ink;ctx.globalAlpha=.35;ctx.lineWidth=2;ctx.strokeRect(8,9,240,110);ctx.globalAlpha=1
  }else if(style==='lettering'){
   ctx.shadowColor='#2228';ctx.shadowOffsetY=3
  }
  if(vertical){
   const glyphs=[...(zh||en?.replace(/[^A-Z]/gi,'')||'').slice(0,5)]
   ctx.font='700 148px "Noto Sans CJK HK", "PingFang TC", "Microsoft JhengHei", sans-serif'
   glyphs.forEach((ch,i)=>{
    ctx.save();ctx.translate(128,128*(i+.5)/glyphs.length);ctx.scale(1,.84/glyphs.length)
    ctx.fillText(ch,0,0);ctx.restore()
   })
  }else{
   ctx.translate(128,0);ctx.scale(scale,1)
   const visible=Math.min(240,232/scale)
   const serif=style==='lettering'||style==='painted'
   const fonts=serif?'"Noto Serif CJK HK", "Songti TC", "PMingLiU", serif':
    '"Noto Sans CJK HK", "PingFang TC", "Microsoft JhengHei", sans-serif'
   if(zh){
    ctx.font=`700 ${en?52:64}px ${fonts}`
    ctx.fillText(zh,0,en?46:65,visible)
   }
   if(en){
    ctx.font=`${zh?600:700} ${zh?26:58}px ${style==='lettering'?'Georgia, serif':'Arial, sans-serif'}`
    ctx.fillText(en,0,zh?94:65,visible)
   }
  }
  ctx.restore();texture.needsUpdate=true
  return uv
 }
 const details=signs.clone()
 details.map=plates
 details.onBeforeCompile=shader=>{
  signs.onBeforeCompile(shader)
  // If the streaming texture isn't ready the dimensional fallback is
  // already in place. Don't cover it with a flat placeholder.
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
   'if(textureSize(map,0).x<2)discard;\n#include <map_fragment>')
 }
 const cladding=photos.clone()
 cladding.map=towers
 cladding.onBeforeCompile=shader=>{
  photos.onBeforeCompile(shader)
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
   'if(textureSize(map,0).x<2)discard;\n#include <map_fragment>').replace('.84+evening*.18','.82-evening*.68')
 }
 return {mesh,photos,signs,label,details,cladding,paneUV,dispose(){
  releasePanes?.()
  texture?.dispose()
  for(const material of [mesh,photos,signs,details,cladding])material.dispose()
 }}
}

function atlasFace(list,points,uv,tint){
 if(!uv||!points)return
 const [u,v,U,V]=uv
 const coordinates=[[u,V],[U,V],[U,v],[u,v]]
 const rgb=color(tint)
 for(const i of [0,1,2,0,2,3]){
  list.xyz.push(...points[i]);list.uv.push(...coordinates[i]);list.rgb.push(rgb.r,rgb.g,rgb.b)
 }
}

export function nathanTile(art,z,{x=.192*z+133,name='Nathan Road'}={}){
 const frame=new T.Object3D(),group=new T.Group()
 const boxes=[],hull=[],upper={xyz:[],uv:[],rgb:[]},panels={xyz:[],uv:[],rgb:[]},images={xyz:[],uv:[],rgb:[]},labels={xyz:[],uv:[],rgb:[]}
 group.position.set(x,0,z);group.name=`${name} shopfronts ${Math.round(z)}`
 function block(f,l,r,b,t,back,front,shade,solid=false,angle=0){
  if(r-l<.008||t-b<.008||front-back<.008)return
  const [px,pz]=f.point((l+r)/2,(front+back)/2)
  frame.position.set(px-x,(b+t)/2,pz-z)
  frame.rotation.set(angle,Math.atan2(-f.tz,f.tx),0,'YXZ')
  frame.scale.set(r-l,t-b,front-back);frame.updateMatrix()
  ;(solid?hull:boxes).push([frame.matrix.clone(),shade])
 }
 function quad(f,l,r,b,t,d){
  if(r-l<.027||t-b<.027)return
  const point=(u,y)=>{
   const [px,pz]=f.point(u,d)
   return [px-x,y,pz-z]
  }
  return [point(l,b),point(r,b),point(r,t),point(l,t)]
 }
 function tower(f,l,r,b,t,d,id){
  const col=id%3,row=Math.floor(id/3)
  const uv=[(col+.009)/3,(row+.009)/2,(col+.991)/3,(row+.991)/2]
  atlasFace(upper,quad(f,l,r,b,t,d),uv,0xe9eaec)
 }
 function panel(f,l,r,b,t,d,id){
  const col=id%4,row=Math.floor(id/4)
  const uv=[(col+.012)/4,(row+.022)/4,(col+.988)/4,(row+.978)/4]
  atlasFace(panels,quad(f,l,r,b,t,d),uv,0xffffff)
 }
 function glass(f,l,r,b,t,d,id,shade){
  const col=id%3,row=Math.floor(id/3)
  const v=[(col*512+23)/1536,(row*171+7)/1024,(col*512+490)/1536,(row*171+164)/1024]
  atlasFace(images,quad(f,l,r,b,t,d),v,shade)
 }
 function pane(f,l,r,b,t,d,id,shade){
  atlasFace(labels,quad(f,l,r,b,t,d),art.paneUV[id],shade)
 }
 function sign(f,l,r,b,t,d,shop,bg,ink,style){
  const tag=/^7-eleven$/i.test(shop.en)?'7':''
  atlasFace(labels,quad(f,l,r,b,t,d),art.label(shop.en,shop.zh,bg,ink,false,tag,(r-l)/(t-b),style),0xffffff)
 }
 function blade(f,u,b,t,back,front,shop,bg,ink){
  const left=art.label(shop.en,shop.zh,bg,ink,true)
  if(!left)return
  const p=(d,y,o)=>{const [a,c]=f.point(u+o,d);return [a-x,y,c-z]}
  atlasFace(labels,[p(front,b,.055),p(back,b,.055),p(back,t,.055),p(front,t,.055)],left,0xffffff)
  atlasFace(labels,[p(back,b,-.055),p(front,b,-.055),p(front,t,-.055),p(back,t,-.055)],left,0xffffff)
 }
 function meshAtlas(batch,material,name){
  if(!batch.xyz.length)return
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(batch.xyz,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(batch.uv,2))
  geometry.setAttribute('color',new T.Float32BufferAttribute(batch.rgb,3))
  geometry.computeVertexNormals()
  const mesh=new T.Mesh(geometry,material)
  mesh.name=name;group.add(mesh)
 }
 function finish(){
  for(const [items,solid] of [[hull,true],[boxes,false]]){
   if(!items.length)continue
   const mesh=new T.InstancedMesh(boxGeometry,art.mesh,items.length)
   items.forEach(([matrix,tint],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color(tint))})
   mesh.name=solid?`${name} frontage walls`:`${name} shop frames and sills`
   mesh.userData.solid=solid;mesh.castShadow=solid;mesh.receiveShadow=true
   group.add(mesh)
  }
  meshAtlas(upper,art.cladding,`${name} upper floors`)
  meshAtlas(panels,art.details,`${name} photographic panels`)
  meshAtlas(images,art.photos,`${name} window displays`)
  meshAtlas(labels,art.signs,`${name} fascia lettering`)
  return group
 }
 return {block,glass,sign,blade,panel,tower,pane,finish}
}

function aircon(block,u,y){
 block(u,u+.59,y,y+.35,.05,.46,0x9a9b91)
 block(u+.065,u+.52,y+.07,y+.29,.454,.481,0x4b4c45)
 for(let i=0;i<5;i++)block(u+.079,u+.505,y+.085+i*.04,y+.098+i*.04,.478,.487,0x96968a)
 block(u+.17,u+.196,y-.25,y,.14,.184,0x837c70)
}

// Rectified details from the actual street, in local façade metres.
// Rectangles refer to the four-by-four sheet documented in nathan-credits.
// Photograph-guided massing on podiums where the footprint layer stops
// short of the tower. Heights and reveals here are visual estimates.
function upperStoreys({block,tower},f){
 if(!f.main)return
 const {width:w,y}=f
 function wall(l,r,b,t,back,front,shade){
  block(f,l,r,y+b,y+t,back,front,shade)
 }
 function skin(id,l,r,b,t,d){
  tower(f,l,r,y+b,y+t,d,id)
 }
 function curtain(id,l,r,b,t,d,depth,tint,trim){
  wall(l,r,b,t,d-depth,d,tint)
  wall(l+.24,r-.24,b+.35,t-.6,d,d+.15,0x375467)
  skin(id,l+.25,r-.25,b+.36,t-.61,d+.17)
  for(const u of [l,r-.27])wall(u,u+.27,b,t,d-depth,d+.32,trim)
  wall(l,r,t-.42,t+.12,d-depth,d+.24,trim)
  // Mullions have relief at oblique angles. The photograph carries
  // individual panes and the reflections in the glass.
  const bays=Math.max(3,Math.round((r-l)/3.5))
  for(let i=1;i<bays;i++){
   const u=l+(r-l)*i/bays
   wall(u-.036,u+.036,b+.36,t-.48,d+.12,d+.25,trim)
  }
  for(let h=b+3.48;h<t-.54;h+=3.48)wall(l,r,h,h+.084,d-depth-.025,d+.24,trim)
  wall(l+2,r-2,t,t+1.65,d-depth+.6,d-1.3,trim)
 }
 switch(f.index){
  case 5350: // Grand Plaza
   curtain(0,2,w-12,12.6,66,-2.25,23,0x596976,0x8d9293)
   for(const u of [2,w-16.7]){
    wall(u,u+4.7,12.6,66,-3.2,-1.89,0x98928a)
    for(let h=15;h<65;h+=3.48)wall(u+.73,u+3.94,h,h+1.98,-2,-1.84,0x24313c)
   }
   break
  case 5090: // Set back behind the surveyed Nelson Street podium
   curtain(5,5,w-1,20,62,-5.2,16,0x5d6974,0x919599)
   wall(4.4,7.2,20,62,-20,-5.23,0x787779)
   break
  case 5210: // Wai Fung's narrow blue curtain wall and exposed transfer truss
   curtain(2,1.9,w-5.6,19.75,65,-.38,14,0x37516c,0x8c9599)
   wall(1.4,w-5.1,19.24,19.85,-14,.23,0xa2a19a)
   for(let u=2;u<w-6;u+=3.2)wall(u,u+.65,16.3,19.74,-.7,.1,0x888e8b)
   break
  case 5453: // HSBC Mong Kok, deep vertical piers over the billboard
   wall(13,w-.8,15,52,-1.9,.19,0xc4bdae)
   skin(1,13.3,w-1.1,15.1,51.87,.204)
   for(let i=0;i<=16;i++){
    const u=13.25+(w-14.35)*i/16
    wall(u-.11,u+.11,15,52,.175,.52,0xbab5aa)
   }
   wall(.22,w-.18,8.55,15.53,-1.21,.77,0x454343)
   skin(4,.4,w-.36,8.77,15.35,.79)
   for(let i=0;i<18;i++){
    const u=.3+(w-.6)*i/17
    wall(u-.065,u+.065,7.4,8.55,.23,.8,0x999589)
   }
   wall(.06,w-.06,7.2,7.52,-.6,1.22,0xbeb9b2)
   break
  case 5499:
   skin(3,.05,w-.05,f.top-y,f.top-y+3,.13)
   wall(0,w,f.top-y,f.top-y+3,-.18,.12,0x624c4a)
   break
 }
}

function streetPhotos({panel,block},f,ground){
 if(!f.main)return
 const {width:w,top}=f
 function mount(id,l,r,b,t,d=.53){
  if(t<=b||r<=l)return
  block(f,l-.045,r+.045,b-.05,t+.05,.035,d,0x4b4641)
  panel(f,l,r,b,t,d+.009,id)
 }
 switch(f.index){
  case 5499: mount(0,.05,w-.05,ground+.11,top-.08);break // Sun Hing
  case 5476: // King Wah Centre, paired lightboxes at the Shantung corner
   mount(1,w-12,w-5.22,ground+.32,top-.08,.65)
   mount(2,w-5.09,w-.15,ground+.32,top-.08,.65)
   break
  case 5350: // Grand Plaza and the yellow corner sign facing Nelson Street
   mount(3,w*.23,w*.65,ground+.53,top-.14,.21)
   mount(4,w*.69,w-.23,ground+.53,top-.14,.39)
   break
  case 5210: mount(5,.07,w-.07,ground+.09,top-.08,.38);break
  case 5591: mount(6,.07,w-.07,ground+.15,top-.08);break
  case 15776: // Silvercorp, 707 Nathan Road
   mount(9,.08,3.9,ground+.07,ground+1.39)
   mount(8,4,6.2,ground+.07,ground+1.39)
   mount(7,6.3,w-.07,ground+.07,ground+1.39)
   break
  case 5432: mount(11,.12,w-.12,ground+.09,top-.08);break
  case 5090: mount(15,.33,5.78,ground+.15,top-.07);break
  case 5527: mount(14,.26,7.33,ground+.12,ground+1.5);break
 }
}

function podium(batch,f,base){
 const {width,style,top,y,high,floors,seed,anchor}=f,{block,sign}=batch
 const [wall,trim,middle,shadow]=base
 const ground=y+Math.min(floors[0],high*.81)
 if(top-ground<.28)return
 streetPhotos(batch,f,ground)
 upperStoreys(batch,f)
 block(f,0,width,ground,top,-.98,-.075,shadow,true)
 const upper=(...args)=>block(f,...args)
 if(anchor?.id==='grand'){
  const palette=[0x71958f,0x789e99,0x82a29d,0x638984,0x71928a,0x88a5a0]
  const columns=Math.round(width/1.46),bay=width/columns
  for(let i=0;i<columns;i++){
   const l=i*bay,r=(i+1)*bay
   upper(l+.02,r-.02,ground+.30,top-.18,-.065,.15,palette[(i*11+i%3)%palette.length])
   for(let k=1;k<5;k++)upper(l+k*bay/5,l+k*bay/5+.012,ground+.35,top-.20,.147,.16,0x668782)
  }
  upper(0,width,top-.18,top,-.063,.21,0x9fa6a0)
  upper(0,width,ground,ground+.27,-.064,.46,0xbcb2a0)
  const l=width*.24,r=width*.63,b=ground+1.32,t=b+1.10
  upper(l,r,b,t,.145,.175,0x739b94)
  sign(f,l,r,b,t,.184,anchor,'#739b94','#fcf4de')
  return
 }
 const bays=Math.max(1,Math.round(width/(style==='glass'?2.65:style==='podium'?4.1:2.24)))
 const w=width/bays
 for(let row=0;row<2;row++){
  const b=row===0?ground:y+floors[1],t=Math.min(top,y+floors[row+1]);
  if(t-b<.26)continue
  const ribbon=style==='glass'||style==='podium'
  const sill=b+(ribbon?.35:.59),head=t-.38
  upper(0,width,b,sill,-.09,.19,wall)
  upper(0,width,head,t,-.09,.14,middle)
  upper(0,width,b+.04,b+.15,.19,.32,trim)
  upper(0,width,b+.145,b+.175,.25,.335,shadow)
  if(head-sill<.45)continue
  for(let i=0;i<bays;i++){
   const l=i*w,r=(i+1)*w,joint=ribbon?.095:.17
   const pane=[0x475c62,0x627477,0x52666a,0x3d4a50,0x4c626b,0x73817e][((seed>>>9)+i+row*3)%6]
   upper(l,r,sill,head,-.09,-.055,pane)
   upper(l,l+joint,sill-.02,head+.025,-.06,.16,wall)
   upper(r-joint,r,sill-.02,head+.025,-.06,.16,wall)
   upper(l+joint,r-joint,sill-.03,sill+.045,-.06,.11,shadow)
   upper(l+joint,r-joint,head-.05,head,-.055,.064,shadow)
   upper(l+joint,r-joint,sill+.27,sill+.295,-.058,-.028,tone(pane,1.17))
   upper(l+joint,r-joint,head-.22,head-.16,-.054,-.025,tone(pane,1.25))
   if(w>1.7){
    const m=(l+r)/2
    upper(m-.025,m+.025,sill+.04,head-.03,-.074,.026,metal)
   }
   if((i+row+(seed>>>7))%3===0&&!ribbon){
    aircon(upper,l+joint+.16,sill-.32)
   }
   if(style==='podium'&&(i+(seed>>>4))%7===2&&head-sill>1.1){
    upper(l+.12,r-.12,sill-.07,head+.16,.02,.18,middle)
    for(let k=1;k<10;k++)upper(l+.18,r-.18,sill+(head-sill)*k/11,sill+(head-sill)*k/11+.025,.179,.205,shadow)
   }
  }
  upper(0,width,t-.105,t,.12,.27,trim)
 }
 if(anchor){
  const signs={
   hollywood:[.21,.60,1.42,1.24,'#333c39','#f4eee0'],
   sincere:[.33,.74,1.3,1.52,'#7d3033','#fbedcd'],
   'wai-fung':[.15,.57,.30,1.14,'#e2e0d8','#263c57'],
   'sun-hing':[.17,.81,1.15,1.22,'#2d4454','#ffdda6'],
   dbs:[.22,.91,1.05,2.18,'#212627','#fff0e1'],
   hua:[.09,.56,.77,1.34,'#42464d','#eacda7']
  }
  const [a,c,d,h,bg,ink]=signs[anchor.id]
  const l=a*width,r=c*width,b=ground+d,t=Math.min(b+h,top-.14)
  upper(l-.10,r+.10,b-.09,t+.09,.07,.43,middle)
  upper(l,r,b,t,.42,.47,0x57524a)
  sign(f,l,r,b,t,.477,anchor,bg,ink)
  if(anchor.id==='dbs'){
   for(const u of [width*.10,width*.93])upper(u,u+.28,ground-.15,top,.12,.47,0x98856e)
   upper(0,width,ground-.16,ground+.07,.08,.57,0x625b54)
  }else if(anchor.id==='hollywood'){
   upper(0,width,ground-.31,ground-.12,-.22,.70,0xbdbaab)
   for(let i=0;i<width;i+=1.8)upper(i,Math.min(i+.035,width),ground-.34,ground-.30,.03,.68,0x6b655a)
  }else if(anchor.id==='hua'){
   upper(0,width,top-.16,top-.02,-16,.14,0x6d7478,true)
   for(const u of [0,width-.19])upper(u,u+.19,y-.32,top,-16,.02,wall,true)
  }
 }
}

function shopfront(batch,face,shop,base,overlay){
 const {block,glass,sign,blade}=batch,{l,r,en,id,kind}=shop
 const width=r-l
 if(width<1.25)return
 const survey=overlay!==null
 if(survey&&overlay===undefined)return
 const back=survey?overlay:-1.18
 const set=survey?back+.16:-.37-(id%4)*.095
 const front=survey?back+.25:Math.min(.19,(face.projection??Infinity)-.09)
 const [wall,trim,middle,shadow]=base
 const identity=brands.find(([matcher])=>matcher.test(en))?.slice(1)
 const opt=defaultBrands[kind]
 const [bg,ink,frame]=identity??opt[id%opt.length]
 const min=Math.min(...[l,(l+r)/2,r].map(u=>height(...face.point(u,front))))
 const max=Math.max(...[l,(l+r)/2,r].map(u=>height(...face.point(u,front))))
 const floor=max+.035
 const head=survey?floor+3.69:face.y+Math.min(face.floors[0],face.high*.81)
 const fascia=Math.min(head-.16,floor+3.52),opening=Math.min(fascia-.69,floor+2.82)
 if(opening-floor<1.40)return
 const b=(a,c,d,e,g,h,t,solid=false,angle=0)=>block(face,a,c,d,e,g,h,t,solid,angle)
 const post=Math.min(width*.21,kind==='gold'?.35:.23),left=l+post,right=r-post
 if(!survey)b(l,r,min-.44,head,back-.26,back,shadow,true)
 b(l,r,min-.23,floor+.02,back,front,trim)
 b(l+.016,l+post,min-.15,head,back,front,frame)
 b(r-post,r-.015,min-.15,head,back,front,frame)
 b(l,r,opening,head,back,front,frame)
 b(l+.035,r-.025,head-.075,head,front-.01,front+.071,trim)
 b(l+.038,r-.036,min,floor+.2,front-.013,front+.02,middle)
 const sill=floor+(kind==='gold'?.33:kind==='bank'?.16:.10)
 const pane=windows[kind][(id>>>3)%windows[kind].length]
 const shade=kind==='gold'?0xe9d3b4:kind==='bank'?0xc5cfd2:0xe1ddd0
 glass(face,left,right,sill,opening-.02,back+.035,pane,shade)
 b(left,right,floor,sill,set-.022,set+.095,frame)
 b(left,right,opening-.061,opening+.02,set-.09,set+.06,metal)
 const divides=width>5.8?4:width>3.0?3:2,dw=(right-left)/divides
 for(let i=0;i<=divides;i++){
  const u=left+dw*i
  b(u-.028,u+.028,sill-.035,opening,set-.06,set+.052,metal)
 }
 const door=left+dw*(kind==='gold'?divides-1:Math.floor(divides/2))
 const mid=door+dw*.55
 b(mid-.024,mid+.028,floor+.85,floor+1.4,set+.061,set+.128,steel)
 b(mid-.11,mid+.097,floor+1.28,floor+1.39,set+.053,set+.065,0xd0c5ad)
 b(left,right,floor+.014,floor+.045,back+.025,front-.01,shadow)
 // Stone and metal return faces run from the glazing back to the columns.
 b(left,left+.041,sill,opening,back,set,frame)
 b(right-.041,right,sill,opening,back,set,frame)
 b(left,right,opening-.05,opening+.025,back,front,shadow)
 if(kind==='gold'&&width>3.0){
  const end=left+(right-left)*.5
  b(left+.06,end,sill,sill+.59,back+.105,set-.10,0x76604c)
  b(left+.06,end,sill+.59,sill+.645,back+.10,set-.07,0xdcc59d)
  b(left+.1,end,sill+.657,sill+.68,back+.10,set-.09,0xecd7ad)
 }else if(kind==='market'&&width>3.8){
  for(let i=0;i<3;i++){
   const u=left+.18+i*.36
   b(u,u+.31,floor+.018,floor+.24,back+.15,set-.04,[0x714e33,0x8e6650,0x4c6755][i])
   b(u+.015,u+.297,floor+.24,floor+.29,back+.155,set-.043,[0xc09f55,0x838b51,0xb9884d][i])
  }
 }else if(kind==='bank'&&width>4.8){
  const u=right-.61
  b(u,u+.52,floor+.08,floor+1.62,back+.11,set-.03,0x5c625f)
  b(u+.07,u+.44,floor+1.17,floor+1.46,set-.036,set-.016,0x6b8890)
 }
 const boardDepth=front+.031,boardY=opening+.10
 const signLeft=kind==='lobby'?l+.19:l+.10,signRight=kind==='lobby'?r-.19:r-.11
 b(signLeft,signRight,boardY,fascia,front-.009,boardDepth,frame)
 sign(face,signLeft+.023,signRight-.023,boardY+.014,fascia-.014,boardDepth+.008,shop,bg,ink)
 if(face.main&&!face.architecture){
  const id=/London Restaurant/i.test(en)?12:face.index===5360&&l<1?10:face.index===5443&&l<1?13:null
  if(id!==null)batch.panel(face,signLeft+.018,signRight-.018,boardY+.012,fascia-.012,boardDepth+.018,id)
 }
 if(survey)return
 if(kind==='food'||kind==='market'||id%6===0){
  const reach=Math.min(kind==='food'?.89:.64,(face.projection??Infinity)-front-.04)
  if(reach>=.20){
   b(l+.03,r-.025,opening-.04,opening+.061,front,front+reach,tone(frame,.82),false,-.10)
   for(let k=1;k<Math.round(width/.71);k++){
    const u=l+k*.71
    b(u,u+.026,opening-.047,opening+.042,front+.07,front+reach-.01,tone(frame,1.16),false,-.10)
   }
   b(l+.03,r-.025,opening-.096,opening-.018,front+reach-.025,front+reach+.035,frame)
  }
 }
 if(shop.known&&face.main&&(face.projection??Infinity)>1.04&&face.depth>17&&width>4.0&&(id%4===0||kind==='gold'&&id%3===1)&&head+.75<face.top){
  const u=l+post+.22,floorB=head+.10,floorT=Math.min(face.top-.16,head+2.45)
  b(u-.045,u+.045,floorT-.08,floorT-.025,.1,.59,metal)
  b(u-.05,u+.05,floorB,floorT,.31,1.03,frame)
  blade(face,u,floorB+.028,floorT-.026,.33,1.0,shop,bg,ink)
 }
}

function corridorShopfront(batch,f,shop){
 const {block,glass,pane,sign,blade}=batch,{l,r,en,id,kind,known}=shop
 const {architecture,projection,seed}=f
 const {palette,shop:profile,weather}=architecture
 const [wall,trim,middle,shadow]=palette
 const w=r-l
 if(w<1.25)return
 const hash=Math.imul(id^(seed>>>9),0x45d9f3b)>>>0
 const style=profile.signs[(hash>>>9)%profile.signs.length]
 const options=defaultBrands[kind],brand=brands.find(([pattern])=>pattern.test(en))?.slice(1)
 const [bg,ink,frame]=brand??options[(hash>>>3)%options.length]
 const front=Math.min(.18,projection-.09)-((kind==='lobby'||style==='transom')?.075:0)
 const back=front-profile.recess-(hash%5)*.035
 const points=[l,(l+r)*.5,r].map(u=>height(...f.point(u,front)))
 const base=Math.max(...points)+.03,min=Math.min(...points)
 const top=f.y+Math.min(f.floors[0],f.high*.81)
 const boardH=style==='board'?.70+(hash%3)*.12:style==='painted'?.59:style==='transom'?.37:.28+(hash%4)*.04
 const fascia=Math.min(top-.14,base+(style==='transom'?4.06:3.69))
 const boardY=fascia-boardH
 const opening=Math.min(boardY-.065,base+(style==='strip'?2.86:3.34))
 if(opening-base<1.4)return
 const draw=(a,c,d,e,g,h,t,solid=false,angle=0)=>block(f,a,c,d,e,g,Math.min(h,projection),t,solid,angle)
 const post=Math.min(w*.18,(f.architecture.name==='stone'?.36:.21)+(hash%5)*.036)
 const left=l+post,right=r-post
 const surround=kind==='gold'?middle:style==='lettering'?trim:wall
 draw(l,r,min-.44,top,back-.26,back,shadow,true)
 draw(l,r,min-.23,base+.025,back,front,trim)
 draw(l+.016,left,min-.12,top,back,front,surround)
 draw(right,r-.016,min-.12,top,back,front,surround)
 draw(left,right,opening,top,back,front,style==='lettering'?surround:middle)
 draw(l+.024,r-.024,min+.03,base+(style==='painted'?.27:.13),front-.015,front+.016,shadow)
 if(style==='transom'||style==='lettering'){
  draw(l+.02,r-.02,top-.105,top,front-.035,front+.042,trim)
 }
 const sill=base+(kind==='gold'?.42:kind==='market'?.08:kind==='food'?.18:.11)
 const shutters=!known&&(kind==='service'||kind==='market')&&weather>.58&&hash%11<2
 const glassDepth=back+.035
 const frameDepth=shutters?front-.135:back+(front-back)*(.45+(hash%5)*.06)
 if(shutters){
  pane(f,left,right,base,opening-.03,frameDepth-.002,12+(hash&1),0xdbd9d1)
  draw(left,right,opening-.14,opening,frameDepth-.12,frameDepth+.08,middle)
  draw(left,right,base+.042,base+.079,frameDepth-.014,frameDepth+.025,metal)
 }else{
  const display=windows[kind][(hash>>>6)%windows[kind].length]
  const displayTint=kind==='gold'?0xf1dcc1:style==='transom'?0xc9d2d0:0xe4ded3
  const divisions=w<3.05?2:w>6.8?4:3
  const spans=right-left,doorSpan=Math.min(1.74,spans*(divisions===2?.53:.36))
  const offset=(hash>>>17)%3
  const doorL=left+(spans-doorSpan)*[.04,.50,.94][offset],doorR=doorL+doorSpan
  const show=(a,c)=>glass(f,a,c,sill,opening-.02,glassDepth,display,displayTint)
  show(left,doorL)
  show(doorR,right)
  if(kind==='lobby'||kind==='health'){
   pane(f,doorL,doorR,base+.04,opening-.02,glassDepth+.001,15,0xbec8c5)
  }else{
   glass(f,doorL,doorR,base+.04,opening-.02,glassDepth+.001,display,0xb3b7af)
  }
  draw(left,doorL,base,sill,back,frameDepth+.08,frame)
  draw(doorR,right,base,sill,back,frameDepth+.08,frame)
  draw(left,right,opening-.052,opening+.014,frameDepth-.07,frameDepth+.055,metal)
  const bar=style==='transom'?.022:.032
  const uprights=[left,right]
  if(doorL-left>.07)uprights.push(doorL)
  if(right-doorR>.07)uprights.push(doorR)
  if(divisions===4)uprights.push(offset<1?(doorR+right)*.5:(left+doorL)*.5)
  for(const u of uprights)draw(u-bar,u+bar,base+.04,opening,frameDepth-.055,frameDepth+.055,metal)
  if(doorSpan>1.24){
   const m=(doorL+doorR)*.5
   draw(m-.018,m+.018,base+.04,opening,frameDepth-.024,frameDepth+.042,metal)
  }
  const handle=doorR-Math.min(.18,doorSpan*.20)
  draw(handle-.024,handle+.024,base+.88,base+1.32,frameDepth+.045,frameDepth+.10,steel)
  draw(left,right,base+.012,base+.052,back,front-.02,shadow)
  // Different layouts leave different parts of the display unobstructed.
  if(kind==='gold'&&Math.max(doorL-left,right-doorR)>1.18){
   const [a,c]=doorL-left>right-doorR?[left+.10,doorL-.10]:[doorR+.10,right-.10]
   draw(a,c,sill,sill+.60,back+.15,frameDepth-.08,0x766957)
   draw(a,c,sill+.60,sill+.654,back+.13,frameDepth-.02,0xc1ad8b)
  }else if(kind==='market'&&doorL-left>.82&&profile.awning>.65){
   for(let i=0;i<2;i++){
    const a=left+.06+i*.35
    draw(a,a+.32,base+.03,base+.30,frameDepth-.15,front-.08,[0x827357,0x61705c][i])
   }
  }else if(kind==='food'&&hash%3===0){
   draw(left+.13,Math.min(left+.65,right-.11),base+.53,base+1.4,frameDepth-.067,frameDepth+.038,0x847963)
  }
 }
 const widthFactor=kind==='lobby'?.76:style==='lettering'?.72:style==='transom'?.88:style==='painted'?.93:.97
 const size=w*widthFactor,pad=(w-size)*.5,align=style==='painted'?(hash&1?.82:1.18):1
 const a=l+pad*align,c=a+size,boardDepth=front+(style==='board'?.061:.026)
 draw(a,c,boardY,fascia,front-.012,boardDepth,style==='lettering'?trim:frame)
 sign(f,a+.018,c-.018,boardY+.018,fascia-.018,boardDepth+.005,shop,bg,ink,style)
 const reach=Math.min(profile.awning*(kind==='market'?1.12:1),projection-front-.047)
 if(reach>.20&&((kind==='food'||kind==='market')&&hash%4!==0||style==='painted'&&hash%3===0)){
  const canopy=style==='painted'?frame:trim,y=opening-(style==='strip'?.13:.035)
  const shoulder=Math.min(.25,w*.07)
  draw(l+shoulder,r-shoulder,y-.015,y+.067,front,front+reach,canopy,false,-.14)
  draw(l+shoulder,r-shoulder,y-.111,y-.026,front+reach-.04,front+reach+.015,style==='painted'?tone(frame,.82):middle)
  if(!compact&&w>4.1)for(const u of [l+w*.28,l+w*.72]){
   draw(u-.015,u+.015,y-.032,y+.034,front+.08,front+reach-.02,shadow,false,-.14)
  }
 }
 if(known&&profile.blade<12&&w>2.9&&projection>.78&&f.depth>9&&hash%profile.blade===0){
  const u=(hash&2)?left+.13:right-.13,b=top+.21,t=Math.min(f.top-.15,top+2.32),out=Math.min(projection-.025,1.11)
  if(t-b>.7){
   draw(u-.050,u+.050,b,t,.23,out,frame)
   draw(u-.042,u+.042,t-.13,t-.067,.08,.51,metal)
   blade(f,u,b+.02,t-.02,.25,out-.01,shop,bg,ink)
  }
 }
}

function corridorStoreys({block,pane},f){
 const {width,y,top,floors,high,seed,projection,architecture}=f
 const {name,bay,slab,pier,reveal,sill:spandrel,head:lintel,glazing,palette,weather,finish,panes}=architecture
 const [wall,trim,middle,shadow]=palette
 const ground=y+Math.min(floors[0],high*.81)
 if(top-ground<.26)return
 const draw=(l,r,b,t,back,front,shade,solid=false)=>block(f,l,r,b,t,back,Math.min(projection,front),shade,solid)
 draw(0,width,ground,top,-.98,-.10,shadow,true)
 const n=Math.max(1,Math.min(compact?16:21,Math.round(width/bay))),step=width/n
 const edge=Math.min(width*.24,pier*.8+(seed%5)*.06),rhythm=((seed>>>9)%7-3)*.035
 const commercial=name==='glass'||name==='stone',long=name==='ribbon'||name==='workshop'
 const glassFront=name==='bay'?Math.min(.27,projection-.05):-Math.min(.08,reveal*.68)
 for(let row=0;row<2;row++){
  const b=row?y+floors[1]:ground,t=Math.min(top,y+floors[row+1])
  if(t-b<.24)continue
  const sill=Math.min(b+spandrel,t-.24),head=Math.max(sill,t-lintel)
  const band=name==='glass'?tone(glazing,.63):name==='ribbon'?middle:wall
  draw(0,width,b,sill,-.10,reveal,band)
  draw(0,width,head,t,-.10,reveal*.82,commercial?middle:wall)
  draw(0,width,t-slab,t,-.026,name==='verandah'?.43:reveal+.07,trim)
  if(head-sill<.42)continue
  if(finish==='stone'||finish==='concrete'||finish==='tile'&&weather>.80){
   const z=reveal+.002
   const h=b+(sill-b)*.57
   draw(.012,width-.012,h,h+.015,reveal-.009,z,tone(band,.76))
  }
  if(name==='verandah'){
   const reach=Math.min(projection-.017,.74+(seed%3)*.085)
   if(reach>.38)draw(.014,width-.014,sill-.125,sill-.025,-.03,reach,trim)
  }
  if(long){
   draw(.012,width-.012,head-.052,head+.018,-.05,.147,trim)
   draw(.012,width-.012,sill-.03,sill+.041,-.071,.168,trim)
  }
  for(let i=0;i<n;i++){
   // Move intermediate piers a few centimetres while keeping corner returns aligned.
   const shift=i%2?step*rhythm:0,end=(i+1)%2?step*rhythm:0
   const l=i?i*step+shift:0,r=i===n-1?width:(i+1)*step+end
   const a=l+(i===0?edge:pier),c=r-(i===n-1?edge:pier),m=(a+c)*.5
   if(c-a<.46)continue
   const unit=Math.imul(seed^Math.imul(i+1,0x45d9f3b)^Math.imul(row+1,0x119de1f3),0x27d4eb2d)>>>0
   const shaded=tone(wall,.94+(unit%5)*.029)
   const glass=tone(glazing,.76+((unit>>>3)%6)*.10)
   const sealed=name==='workshop'&&unit%7<2||name==='verandah'&&unit%7===2
   draw(l,a,sill-.02,head+.02,-.10,reveal,shaded)
   draw(c,r,sill-.02,head+.02,-.10,reveal,shaded)
   draw(a,c,sill,head,-.10,glassFront,sealed&&name==='workshop'?middle:glass)
   if(sealed&&name==='workshop'){
    const spacing=(head-sill)/6
    for(let j=1;j<6;j++)draw(a+.07,c-.07,sill+j*spacing,sill+j*spacing+.043,glassFront-.008,reveal-.019,trim)
   }else{
    const paneId=(unit>>>13)%8===0?(commercial?14:panes[0]):panes[((seed>>>13)+((unit>>>17)%3))%panes.length]
    const filters=[0xa5afb0,0xb8c0c1,0xced0c6,0xdadece]
    if(unit%9!==0)pane(f,a,c,sill,head,glassFront+.004,paneId,filters[(unit>>>15)%4])
    if(!long||step>2.9)draw(m-.024,m+.024,sill+.034,head,glassFront-.016,glassFront+.046,metal)
    if(name!=='glass'&&name!=='verandah'){
     const h=sill+(head-sill)*(commercial?.77:.58+(seed%5)*.074)
     draw(a,c,h,h+.032,glassFront-.008,glassFront+.046,metal)
    }
   }
   if(!long&&name!=='glass')draw(a-.02,c+.02,sill-.048,sill+.022,-.10,reveal+.06,trim)
   if(name==='stone'){
    draw(l+.035,a-.047,sill-.04,head+.01,reveal-.02,reveal+.045,trim)
    draw(c+.047,r-.035,sill-.04,head+.01,reveal-.02,reveal+.045,trim)
   }else if(name==='verandah'&&!sealed&&projection>.41){
    const reach=Math.min(projection-.017,.74+(seed%3)*.085)
    draw(l+.045,r-.045,sill+.77,sill+.82,reach-.063,reach-.014,shadow)
    const posts=compact?3:4
    for(let j=0;j<posts;j++){
     const u=l+.10+(r-l-.20)*j/(posts-1)
     draw(u-.021,u+.021,sill-.025,sill+.8,reach-.056,reach-.022,metal)
    }
   }else if(name==='bay'){
    draw(a-.071,c+.071,head,head+.08,reveal-.07,glassFront+.095,trim)
    draw(a-.043,a+.046,sill,head,glassFront-.093,glassFront+.08,trim)
    draw(c-.047,c+.043,sill,head,glassFront-.093,glassFront+.08,trim)
   }else if((name==='tenement'||name==='lowrise')&&unit%7<3&&c-a>1.15&&projection>.27){
    aircon(draw,c-.66,sill-.28)
   }
   // Runoff under old sills and exposed pipes is local to a few bays.
   if(weather>.55&&(unit>>>9)%9<3){
    const u=i%2?l+.045:r-.095,d=reveal+.008
    draw(u,u+.047,b+.08,sill-.024,reveal-.008,d,tone(wall,1-weather*.22))
    if((unit>>>23)%3===0)
     draw(u+.018,u+.044,b-.02,t-.022,reveal-.004,reveal+.057,tone(middle,.94))
   }
  }
 }
}

export function drawNathanFront(batch,face,shops,surveyed){
 const styles=finishes[face.style],base=face.architecture?.palette??styles[(face.seed>>>12)%styles.length]
 if(!surveyed){
  if(face.architecture)corridorStoreys(batch,face)
  else podium(batch,face,base)
 }
 for(const shop of shops){
  if(face.architecture&&!surveyed)corridorShopfront(batch,face,shop)
  else shopfront(batch,face,shop,base,surveyed?surveyed(shop):null)
 }
}
