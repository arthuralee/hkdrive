import {asset} from './asset-cache.js'
import {compact} from './mobile-profile.js'
import * as T from 'three'
import {height} from './elevation.js'
import {nightFactor} from './world.js'
import {wetness} from './weather.js'
import {sources} from './street-photos.js'

// Each entry specifies the four source corners of an individual sign, shop
// window or wall, in the photograph's reference pixel grid. Undo perspective
// with a projective texture lookup, including for oblique corner signage.
function projection(corners,w,h){
 const [x0,y0,x1,y1,x2,y2,x3,y3]=corners
 const ax=x1-x2,bx=x3-x2,cx=x0-x1+x2-x3
 const ay=y1-y2,by=y3-y2,cy=y0-y1+y2-y3
 const det=ax*by-bx*ay
 const g=(cx*by-bx*cy)/det,k=(ax*cy-cx*ay)/det
 return [[x0/w,y0/h,1],[x1/w*(1+g),y1/h*(1+g),1+g],
  [x2/w*(1+g+k),y2/h*(1+g+k),1+g+k],[x3/w*(1+k),y3/h*(1+k),1+k]]
}

const textures=new Map()
let lastX=Infinity,lastZ=Infinity,lastSpeed=0
function load(entry){
 const {key,map}=entry
 if(typeof Image==='undefined')return
 return entry.job??=(async()=>{
  const image=new Image()
  const blob=await (await asset((compact?'shop-eco/':'shop-photos/')+key+'.webp',{priority:'low'})).blob()
  const url=URL.createObjectURL(blob)
  try{
   image.src=url
   await image.decode()
   // A distant facade may have uploaded its 1px placeholder already.
   map.dispose();map.image=image;map.needsUpdate=true
  }finally{URL.revokeObjectURL(url)}
 })().catch(()=>{entry.job=null;console.warn('Unavailable storefront photograph',key)})
}
function close(entry,x,z,d){
 return entry.global||entry.points.some(([a,b])=>Math.hypot(x-a,z-b)<d)
}
export async function photosReady(spawn){
 const jobs=[]
 for(const entry of textures.values()){
  if(!spawn||close(entry,spawn.x,spawn.z,320))jobs.push(load(entry))
 }
 await Promise.all(jobs)
}
const waiting=[]
let loading=false
function pump(){
 if(loading||!waiting.length)return
 loading=true
 const entry=waiting.shift()
 Promise.resolve(load(entry)).finally(()=>{
  loading=false;entry.queued=false
  if(waiting.length)setTimeout(pump,40)
 })
}
export function nearbyPhotos(x,z,speed){
 if(Math.hypot(lastX-x,lastZ-z)<45&&Math.abs(speed-lastSpeed)<9)return
 lastX=x;lastZ=z;lastSpeed=speed
 for(const entry of textures.values()){
  if(!entry.job&&!entry.queued&&close(entry,x,z,320+Math.min(speed*15,950))){
   entry.queued=true;waiting.push(entry)
  }
 }
 pump()
}
export function shopTexture(key,point){
 if(!textures.has(key)){
  const map=new T.Texture()
  if(typeof Image!=='undefined'){
   const fallback=document.createElement('canvas')
   fallback.width=fallback.height=1
   const ctx=fallback.getContext('2d')
   ctx.fillStyle='#535c60';ctx.fillRect(0,0,1,1)
   map.image=fallback;map.needsUpdate=true
  }
  map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  textures.set(key,{map,key,points:[]})
 }
 const entry=textures.get(key)
 if(point)entry.points.push(point)
 else entry.global=true
 return entry.map
}
function photographicMaterial(key,point){
 const material=new T.MeshBasicMaterial({map:shopTexture(key,point)})
 material.onBeforeCompile=s=>{
  s.uniforms.evening=nightFactor;s.uniforms.storm=wetness
  s.vertexShader='attribute vec3 sourceUV; attribute vec2 transmission; varying vec3 crop,eye; varying vec2 glazing;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   crop=sourceUV; glazing=transmission;
   eye=vec3(dot(normalize(-mvPosition.xyz),normalMatrix*normal),mvPosition.y,length(mvPosition.xyz));`)
  s.fragmentShader='uniform float evening,storm; varying vec3 crop,eye; varying vec2 glazing;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   vec2 st=crop.xy/crop.z;
   vec3 sampleRGB=texture2D(map,st).rgb;
   float glaze=glazing.x*(.045+.33*pow(clamp(1.-eye.x,0.,1.),3.));
   vec3 reflected=mix(vec3(.13,.19,.22),vec3(.62,.75,.84),smoothstep(-1.,7.,eye.y));
   diffuseColor.rgb=mix(sampleRGB,reflected,glaze*(1.-.79*evening));
   diffuseColor.rgb*=mix(1.-.26*storm,.12+glazing.y,evening);
  `)
 }
 return material
}

// Local u goes to the viewer's right, d comes out of the shop toward the kerb.
export function frontage(world,name,A,B,base=height(...A)){
 const length=Math.hypot(B[0]-A[0],B[1]-A[1]),dx=(B[0]-A[0])/length,dz=(B[1]-A[1])/length
 const group=new T.Group()
 group.name=name;group.position.set(A[0],base,A[1]);group.rotation.y=Math.atan2(-dz,dx)
 const grade=u=>height(A[0]+u*dx,A[1]+u*dz)-base
 const boxes=[],images=new Map(),stone=new T.Color()
 function block(l,r,b,t,back,front,color,angle=0){
  boxes.push([(l+r)/2,(t+b)/2,(front+back)/2,r-l,t-b,front-back,angle,color])
 }
 function picture(key,l,r,b,t,d,rect,glass=0,light=.58){
  let batch=images.get(key)
  if(!batch){batch={positions:[],uv:[],glass:[]};images.set(key,batch)}
  const [w,h]=key==='windows'?[1536,1024]:sources[key].size
  const [x,y,X,Y]=rect
  const uv=projection(rect.length===4?[x,y,X,y,X,Y,x,Y]:rect,w,h)
  const points=[[l,t,d],[r,t,d],[r,b,d],[l,b,d]]
  for(const i of [0,3,2,0,2,1]){
   batch.positions.push(...points[i]);batch.uv.push(...uv[i]);batch.glass.push(glass,light)
  }
 }
 function finish(){
  if(boxes.length){
   const solid=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),boxes.length)
   const o=new T.Object3D()
   boxes.forEach(([x,y,z,w,h,d,angle,color],i)=>{
    o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,0,angle);o.updateMatrix()
    solid.setMatrixAt(i,o.matrix);solid.setColorAt(i,stone.setHex(color))
   })
   solid.name=name+' · frame';solid.userData.solid=true
   solid.receiveShadow=true;solid.castShadow=true;group.add(solid)
  }
  for(const [key,batch] of images){
   const geometry=new T.BufferGeometry()
   geometry.setAttribute('position',new T.Float32BufferAttribute(batch.positions,3))
   geometry.setAttribute('sourceUV',new T.Float32BufferAttribute(batch.uv,3))
   geometry.setAttribute('transmission',new T.Float32BufferAttribute(batch.glass,2))
   geometry.computeVertexNormals()
   const mesh=new T.Mesh(geometry,photographicMaterial(key,A))
   mesh.name=name+' · '+key;mesh.userData.source=key
   group.add(mesh)
  }
  world.add(group)
 }
 return {length,block,picture,grade,finish}
}

function central(world,queens){
 const corner=[-1339.08,3172.05]
 const A=queens?corner:[-1304.05,3145.59],B=queens?[-1313.31,3205.01]:corner
 const {length,block,picture,grade,finish}=frontage(world,queens?'Queen’s Road boutiques':'Central Building · Pedder Street',A,B)
 const bay=length/8
 const pedder=[
  [42,339,207,340,201,443,37,444],[244,346,383,348,383,442,241,440],
  [421,348,549,349,554,441,421,440],[586,350,710,352,725,441,592,441],
  [735,345,870,345,878,400,741,408]]
 const watch=[[44,167,303,174,303,288,41,284],[362,171,671,175,670,339,359,336],[682,183,901,185,903,371,679,371]]
 const shop=[ [39,447,197,447,196,499,35,503],[244,451,381,450,383,497,244,500],
  [422,450,552,450,556,486,421,491],[595,447,677,445,678,474,594,487] ]
 // Align the central sign bands and vary window height with pavement level.
 const band=queens?-.68:2.75
 const transom=queens?10:13.2
 block(0,length,-1,19,-.12,.035,0x242526)
 for(let i=0;i<8;i++){
  const l=i*bay,r=l+bay,m=(l+r)/2,sill=Math.min(grade(l),grade(r))-.14
  const y=!queens&&i>=2&&i<=6?band:band+Math.round((grade(m)+.12-band)/2.65)*1.6
  const index=queens?i%3:[3,4,0,1,2,3,4,3][i]
  const id=queens?'queens':'pedder'
  block(l,r,sill-.3,y+7.2,.04,.09,0x1f1e1c)
  block(l,l+.56,sill-.3,y+6.33,.08,.34,0xc5bdb0)
  for(let j=-2;j<8;j++)block(l,l+.56,y+j*.8,y+j*.8+.017,.34,.345,0x776f67)
  block(l+.56,r,y+3.12,y+6.03,.08,.27,0x71695b)
  picture(id,l+.57,r-.02,y+3.16,y+6.01,.28,queens?watch[index]:pedder[index],.14,.95)
  if(!queens&&index===0)picture(id,l+.45,r+.10,y+6.04,y+7.2,.29,[28,292,202,290,202,335,29,335],0,1.05)
  const window=queens?[[51,375,245,508],[365,358,512,447],[691,376,893,419]][index]:shop[index%4]
  picture(id,l+.56,r,sill,y+3.14,.107,window,.89,.70)
  for(let j=1;j<=3;j++){
   const u=l+.56+(bay-.56)*j/4
   block(u-.035,u+.035,sill,y+3.18,.106,.205,0x534941)
  }
  block(l+.56,r,sill-.26,sill+.09,.08,.23,0x37332e)
  block(l+.56,r,y+3.075,y+3.16,.09,.34,0x645346)
  // Curved green glass hoods, with separate metal leading edges.
  for(let j=0;j<16;j++){
   const arc=t=>y+6.61+.79*(1-(2*t-1)**2)
   const u=l+j*bay/16,a=arc(j/16),b=arc((j+1)/16),v=(a+b)/2
   const theta=Math.atan2(b-a,bay/16),w=Math.hypot(b-a,bay/16)+.016,mid=u+bay/32
   block(mid-w/2,mid+w/2,v-.10,v+.04,.05,1.7,0x97c4bb,theta)
   block(mid-w/2,mid+w/2,v-.08,v+.035,1.7,1.78,0x607673,theta)
  }
  block(l-.05,l+.05,y+6.27,y+6.74,.1,1.84,0x484c4f)
  for(let j=0;j<4;j++){
   const u=l+bay*j/4
   block(u,u+.064,y+7.4,19,.075,.14,0x54606a)
  }
  picture('pedder',l,r,y+7.19,transom,.067,[222,207,357,212,357,253,223,255],1,.055)
 }
 // Large campaign panels in the glazed upper storey.
 for(let i=0;i<3;i++){
  const l=[0,2,7][i]*bay,r=[2,7,8][i]*bay
  picture('pedder',l,r,transom,19,.16,i===1?[2,0,899,0,899,207,2,181]:[404,0,638,193],.44,.30)
 }
 for(let i=0;i<=32;i++)block(i*bay/4-.017,i*bay/4+.017,transom,19,.16,.184,0x4a555b)
 block(0,length,transom-.14,transom+.06,.05,.22,0xcdd3d2)
 finish()
}

function eastPoint(world){
 const a=[1425.02,3293.82],b=[1520.23,3289.93],c=[1521.93,3287.39],d=[1510.55,3254.34]
 const base=height(...b)
 for(const [i,[start,end]] of [[a,b],[b,c],[c,d]].entries()){
  const {length:w,block,picture,finish}=frontage(world,'East Point Centre · '+i,start,end,base)
  const l=i?0:w-11.45,r=i===2?13.0:w
  // Recessed ribbon windows in the spandrels above the SOGO lettering.
  const count=i===1?1:i===2?5:2
  for(let row=0;row<5;row++)for(let j=0;j<count;j++){
   const x=l+j*(w-l)/count,X=l+(j+1)*(w-l)/count
   const y=14.34+row*3.8
   picture('sogo',x,X,y,y+3.79,.074,i===2&&j%2?
    [910,55,990,82,990,145,910,119]:[716,27,812,28,812,102,716,103],.64,.1)
   block(x,x+.065,y,y+3.8,.075,.15,0x77756b)
  }
  const sign=[[746,274,884,241,884,425,745,439],[903,243,954,244,954,427,903,425],[962,249,1100,320,1100,457,962,426]][i]
  block(l,r,6.84,14.34,-.06,.36,0xcdc2ae)
  picture('sogo',l,r,6.87,14.32,.376,sign,0,.70)
  for(let k=0;k<7;k++)block(l,r,6.24+k*.091,6.37+k*.091,0,2.29-k*.304,0xf3f0df)
  block(l,r,5.98,6.30,1.21,2.3,0xddd3c2)
  block(l,r,6.02,6.10,2.26,2.33,0x443c34)
  block(l,r,-.56,6.05,0,.06,0x252324)
  picture('interior',l,r,.02,4.82,.078,i===0?[112,104,428,371]:i===1?[192,145,268,298]:[305,82,614,372],.88,.92)
  picture('sogo',l,r,4.55,5.97,.10,[764,499,843,496,844,546,765,546],.5,.60)
  for(let u=l;u<=r;u+=1.52)block(u-.037,u+.037,-.39,6,.085,.24,0x342e25)
  block(l,r,4.46,4.57,.12,.26,0x211f1a)
  if(i===0){
   picture('entrance',w-9.2,w-2.1,3.23,4.48,.285,[92,61,509,19,509,90,92,124],.25,1.37)
   for(const u of [w-9.2,w-5.65,w-2.1])block(u-.055,u+.055,.0,3.29,.21,.31,0x796c56)
   // The billboard spans a separate projecting frame above the shop windows.
   block(.25,l,4.85,27.52,0,.26,0xb6ae99)
   for(let j=0;j<14;j++){
    const x=.25+j*(l-.25)/14
    picture('sogo',x,x+(l-.25)/14,27.52,33.34,.073,[716,26,812,26,812,177,716,177],.65,.09)
   }
   picture('sogo',.42,l-39,9.75,27.3,.29,[235,285,460,163,453,436,230,438],.05,.46)
   picture('sogo',l-38.96,l-.08,9.75,27.3,.29,[472,157,702,12,693,471,463,487],.05,.56)
   picture('sogo',l-34,l-.08,4.94,9.62,.29,[489,511,689,489,690,568,489,571],0,.37)
   for(let j=0;j<4;j++){
    const x=l-34+j*8.47
    block(x,x+8.5,-.53,4.95,.02,.12,0x242225)
    picture('interior',x,x+8.42,.02,4.82,.13,[[31,128,201,353],[169,135,351,371],[392,118,611,368],[204,175,428,377]][j],.94,.59)
    block(x,x+.22,-.56,4.96,.13,.29,0x414245)
   }
  }
  finish()
 }
}

function newTown(world){
 // The connecting podium is absent from the clipped building layer.
 // Its outer limits follow the two kerbs, leaving the east service lane open.
 const A=[-35.84,-1048.0],B=[-10.80,-1052.6],C=[-20.1,-1103.22],D=[-45.14,-1098.62]
 const base=height(...B)
 for(const [i,[from,to]] of [[A,B],[B,C],[C,D],[D,A]].entries()){
  const {length:w,block,picture,finish}=frontage(world,'New Town Mall · '+i,from,to,base)
  block(0,w,-1.5,17.98,-.47,0,0x373939)
  if(i===0)block(0,w,17.85,18.01,-51.44,0,0x595752)
  // Clear the adjoining podium on the west and set back the office floors.
  if(i<2){
   const l=i?0:w-6.45,r=i?7.35:w
   block(l,r,3.4,18.34,0,.38,0x614b34)
   picture('newtown',l,r,13.58,18.28,.402,i?[223,73,321,126,321,211,220,168]:[134,127,219,72,217,166,128,211],.06,.91)
   picture('newtown',l,r,12.2,13.58,.414,i?[218,171,321,216,321,232,218,192]:[127,216,215,171,215,191,125,235],0,1.14)
   picture('newtown',l,r,4.3,12.19,.396,i?[221,203,317,241,313,362,221,357]:[127,245,218,203,218,359,126,359],.58,.64)
   for(const t of [.15,.52,.86])block(l+t*(r-l)-.038,l+t*(r-l)+.038,4.39,12.13,.39,.44,0xb9aa8c)
   const posters=i?[
    [7.38,15.5,[407,216,455,242,465,370,417,367]],
    [15.51,23.8,[464,242,499,264,513,375,477,372]],
    [23.81,31.6,[414,274,457,286,463,365,417,364]],
    [31.61,43,[512,264,535,279,545,365,524,368]],
    [43.01,w,[548,289,565,296,572,371,554,371]]
   ]:[[0,l,[42,207,123,159,110,356,18,349]]]
   for(const [x,X,crop] of posters){
    block(x,X,4.04,17.35,0,.17,0xc5c3b8)
    picture('newtown',x+.16,X-.16,4.34,16.92,.18,crop,.04,.43)
    block(x,x+.12,4.08,17.72,.09,.36,0xf3eee4)
    block(x,X,16.98,17.16,.12,.49,0x888882)
   }
   block(-.18,w+.16,3.34,4.25,-.05,1.57,0xddd1bd)
   block(-.16,w+.16,3.38,3.48,1.53,1.61,0x686462)
   if(!i)picture('newtown',r-4.6,r,3.27,4.41,1.626,[184,363,241,362,242,389,183,390],0,1.08)
   const count=Math.round(w/4.2)
   for(let j=0;j<count;j++){
    const x=w*j/count,X=w*(j+1)/count
    picture('newtown',x,X,-.25,3.33,.035,[[168,230,210,270],[244,316,294,357],[147,311,185,357],[247,230,289,271]][j%4],.83,.63)
    block(x,x+.22,-.32,3.38,.03,.31,0x6a665b)
    block(x,X,2.61,3.34,.05,.17,0x332716)
    picture('newtown',x+.08,X-.03,2.65,3.28,.182,[[163,286,196,303],[207,277,241,296],[245,279,274,299],[278,285,298,302]][j%4],.1,1.08)
   }
  }
  // Reflective office ribbon above the retail podium.
  const n=Math.round(w/11)
  for(let j=0;j<n;j++){
   const l=1.98+j*(w-3.96)/n,r=1.98+(j+1)*(w-3.96)/n
   for(let y=18;y<66;y+=12){
    picture('newtown',l,r,y,y+11.99,-1.98,[116,1,215,1,215,72,104,71],.9,.07)
    block(l,l+.11,y,y+12,-2.13,-1.9,0x23282c)
    block(l,r,y,y+.31,-2.1,-1.92,0x313a3e)
   }
  }
  finish()
 }
}

function bank(world){
 const A=[-58.67,-1077.48],B=[-53.69,-1052.43],C=[-35.88,-1055.98]
 for(const [i,[start,end]] of [[A,B],[B,C]].entries()){
  const {length:w,block,picture,finish}=frontage(world,'Shanghai Commercial Bank · '+i,start,end,height(...B))
  block(0,w,-.7,14.46,-.24,.09,0x202326)
  picture('bank',0,w,4.43,14.36,.11,i?[225,371,305,384,308,461,225,465]:[158,383,212,362,212,459,158,470],.65,.14)
  block(0,w,3.66,4.46,.05,.87,0x32302b)
  picture('bank',0,w,.08,3.65,.12,i?[231,472,266,472,265,492,230,493]:[166,486,188,486,187,500,166,500],.65,.38)
  for(let u=0;u<w;u+=3.34)block(u,u+.14,-.2,4,.12,.36,0x455056)
  if(!i)picture('bank',w*.27,w*.61,2.63,4.14,.92,[159,475,189,469,189,483,159,486],0,.9)
  block(0,w,14.35,68.9,-.36,.01,0x324048)
  picture('bank',0,w,14.42,68.84,.025,i?[224,49,264,74,284,365,225,365]:[154,168,211,61,213,357,159,377],1,.08)
  block(.3,w-.3,68.9,71.45,-.29,.1,0x686762)
  if(i)picture('bank',.35,w-.32,68.92,71.43,.12,[226,33,262,57,262,71,225,49],.2,.75)
  for(let u=0;u<w;u+=w/5)block(u,u+.11,4.5,69,.1,.23,0x293137)
  finish()
 }
}

export function photoFronts(world,surveyMK=false){
 eastPoint(world)
 central(world,false);central(world,true)
 if(!surveyMK){newTown(world);bank(world)}
}
