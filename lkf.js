import {signContext} from './mobile-profile.js'
import * as T from 'three'
import {frontage} from './photo-fronts.js'
import {height} from './elevation.js'

const corner = [-1493.99,3212.29]
const baciEnd = [-1502.36,3218.6]
const lobbyStart = [-1503.95,3216.53]
const lobbyEnd = [-1512.38,3222.91]
const laneEnd = [-1478.25,3232.91]
const base = () => height(...corner)
const granite = 0x57585a
const dark = 0x292b2d
const bronze = 0x564d47
const limestone = 0xbdb9b2
const window = 0x323d43

function towerPodium(front, lane) {
 const {length,block,picture,grade} = front
 const pub = lane ? 10.9 : length
 const floor = .46
 const fascia = 4.15
 block(0,length,Math.min(grade(0),grade(length))-.22,8.58,-.04,.03,dark)
 block(0,length,8.55,22.6,-.02,.18,limestone)
 block(0,length,8.48,8.63,.16,.4,0x6d6b65)
 for(let y=9.3;y<22.6;y+=.73)block(0,length,y,y+.022,.18,.19,0x8c8985)
 for(let u=0;u<length;u+=1.61){
  for(let y=8.62;y<22;y+=1.46){
   const x=u+((Math.floor((y-8.62)/1.46)%2)*.805)
   if(x<length)block(x,x+.022,y,y+.73,.18,.19,0x898680)
  }
 }
 const bandStart = lane ? length-pub : 0
 const bayWidth = lane ? 1.25 : 1.35
 block(bandStart,length,fascia,5.54,.02,.62,bronze)
 block(bandStart,length,fascia,fascia+.09,.625,.686,0x312c2a)
 block(bandStart,length,5.43,5.55,.62,.77,0x72665f)
 block(bandStart,length,8.36,8.55,.18,.48,limestone)
 const department = lane ? [200,136,271,55,270,177,201,242] : [274,54,434,78,437,193,274,172]
 picture('lkfcorner',bandStart,length,5.55,8.36,.226,department,.12,.61)
 for(let u=bandStart+.16;u<length;u+=bayWidth)
  block(u,u+.027,5.55,8.36,.228,.285,0x504a47)
 if(lane){
  const end = Math.min(3.1,length*.2)
  picture('lkfbaci',length-end,length-.03,2.27,4.14,.105,[57,240,96,222,83,314,44,324],.17,.9)
  for(let i=0;i<7;i++){
   const l=length-1.7-i*1.31,r=l-1.31
   const sill=floor-Math.max(0,i-2)*.205
   picture('lkfbaci',r,l,sill,2.9,.106,[
    [114,259,151,246,150,320,112,324],[148,241,182,240,176,320,143,322],
    [185,236,214,235,206,312,179,316],[4,249,44,233,39,314,5,323]
   ][i%4],.19,1.06)
   block(l-.04,l+.02,sill,fascia,.105,.38,dark)
   block(r,l,sill-.09,sill,.08,.48,granite)
  }
  for(let i=0;i<4;i++){
   const u=i*bandStart/4,v=(i+1)*bandStart/4,y=Math.min(grade(u),grade(v))+.14
   block(u,v,y+.14,3.66,.02,.09,0x4e4643)
   picture('lkfbaci',u+.18,v-.13,y+.54,2.61,.108,[
    [483,198,520,206,522,304,483,297],[241,267,285,258,283,321,238,323],
    [581,212,628,214,628,296,581,302],[598,236,636,240,635,304,598,302]
   ][i],.67,.65)
   block(u,u+.13,y,3.67,.085,.186,limestone)
   block(u,v,3.29,3.44,.10,.36,0x494545)
  }
  block(0,bandStart,4.12,8.53,.055,.14,0x777571)
  for(let i=0;i<5;i++){
   const l=bandStart*i/5,r=bandStart*(i+1)/5
   picture('lkfcorner',l+.06,r-.07,5.71,8.28,.147,[200,138,239,103,239,196,200,237],.27,.25)
  }
 }else{
  picture('lkfbaci',.12,length-.12,fascia+.1,fascia+.94,.688,[222,113,425,220,425,256,222,148],0,1.06)
  const panes=[
   [218,198,235,208,230,314,205,312],
   [235,204,289,234,285,319,235,315],
   [290,238,343,258,346,330,289,322],
   [358,240,392,252,393,347,358,336],
   [399,258,423,269,420,351,397,346]
  ]
  for(let i=0;i<panes.length;i++){
   const l=i*length/panes.length,r=(i+1)*length/panes.length
   picture('lkfbaci',l+.075,r-.035,floor+.5,fascia-.08,.102,panes[i],.36,1.15)
   block(l,l+.106,floor,fascia,.11,.43,dark)
   block(l,r,floor,floor+.49,.07,.16,0x302823)
  }
 }
 // Recessed upper ribbon with individual mullions and slab edges.
 for(let y=8.98;y<21.2;y+=3.32){
  const l=lane ? 2.05 : .22,r=length-(lane?.26:1.07)
  block(l,r,y,y+2.43,.19,.205,window)
  const cols=Math.max(3,Math.round((r-l)/1.72))
  for(let i=0;i<cols;i++){
   const u=l+i*(r-l)/cols,v=l+(i+1)*(r-l)/cols
   picture('lkfcorner',u+.045,v-.052,y+.065,y+2.31,.218,[
    [307,3,345,10,346,33,307,26],[348,11,392,23,391,44,348,34],
    [393,24,430,33,430,54,393,45]
   ][(i+Math.floor(y))%3],.81,.16)
   block(u,u+.046,y,y+2.43,.217,.289,0x4c5254)
  }
  block(l,r,y,y+.076,.215,.435,0x666661)
  block(l,r,y+2.35,y+2.43,.215,.37,0x676762)
 }

 // A projecting open counter and individually modeled timber stools.
 const barStart = lane ? length-6.7 : .25
 const barEnd = lane ? length-.3 : Math.min(length-.21,3.0)
 block(barStart,barEnd,floor+.99,floor+1.085,.16,.67,0x8e6d52)
 for(let u=barStart+.37;u<barEnd-.24;u+=.72){
  block(u-.145,u+.145,floor+.68,floor+.735,.68,.965,0x81624a)
  for(const x of [u-.123,u+.098]){
   for(const d of [.696,.918])block(x,x+.027,floor+.019,floor+.699,d,d+.028,0x695345)
  }
  block(u-.134,u+.136,floor+.261,floor+.286,.906,.937,0x9a7759)
  block(u-.046,u+.046,floor,floor+.99,.235,.365,0x4f3d2c)
 }
 if(lane){
  block(length-8.4,length,floor-.12,floor,.02,.99,granite)
  for(let i=0;i<4;i++){
   const y=floor-(i+1)*.146
   block(length-7.75,length,y-.145,y,.72+i*.17,.95+i*.17,granite)
   block(length-7.75,length,y-.02,y,.937+i*.17,.954+i*.17,0x979491)
  }
 }else{
  for(let i=0;i<6;i++){
   const u=i*length/6,v=(i+1)*length/6,y=Math.max(floor,Math.min(grade(u),grade(v))+.20)
   block(u,v,Math.min(grade(u),grade(v))-.19,y,.015,.61,granite)
   block(u,v,y-.025,y,.6,.627,0x94918b)
  }
 }
}

function towerLobby(world) {
 const {length,block,picture,grade,finish}=frontage(world,'California Tower · D’Aguilar lobby',lobbyStart,lobbyEnd,base())
 const entry=grade(length*.62)+.91
 block(0,length,grade(0)-.24,21.4,-.04,.054,0x9d9b95)
 block(.49,length-.16,entry,entry+4.42,.065,.15,dark)
 picture('lkfbaci',.67,length-.24,entry+.05,entry+3.42,.157,[481,195,630,183,632,345,481,354],.64,.86)
 for(let u=.65;u<length-.23;u+=1.44)
  block(u,u+.065,entry,entry+4.02,.157,.35,0x5f5751)
 for(let i=0;i<6;i++){
  const y=entry-i*.15
  block(.48,length-.14,y-.15,y,.043,1.53+i*.17,granite)
  block(.48,length-.14,y-.024,y,.044,1.56+i*.17,0x999895)
 }
 for(const u of [.54,length-.26]){
  block(u,u+.068,entry,entry+3.85,1.73,1.8,bronze)
  block(u,u+.069,entry+.9,entry+.956,.19,2.37,0x343637)
 }
 for(let i=0;i<22;i++){
  const u=.5+(length-.65)*i/22,v=.5+(length-.65)*(i+1)/22
  const y=entry+3.76+.40*Math.sin(Math.PI*(i+.5)/22)
  block(u,v,y-.084,y,.11,1.82,bronze)
 }
 picture('lkfbaci',length*.12,length*.9,entry+3.76,entry+4.28,1.837,[480,135,574,114,585,151,484,174],0,.94)
 for(let i=0;i<4;i++){
  const y=entry+4.51+i*2.42
  picture('lkfbaci',.83,length-.18,y,y+2.32,.08,[506,3,632,4,637,71,517,91],.84,.22)
  block(.8,length-.16,y-.05,y+.07,.082,.28,0x5d6668)
  for(let u=.83;u<length-.18;u+=1.62)
   block(u,u+.045,y,y+2.32,.082,.24,0x626767)
 }
 finish()
}

function fasciaText(world, A, B, base, l, r, y, h, depth, title, subtitle, letters, backing) {
 if(typeof document==='undefined') return
 const canvas=document.createElement('canvas')
 const pen=signContext(canvas,768,192)
 pen.fillStyle=backing
 pen.fillRect(0,0,768,192)
 pen.textAlign='center'
 pen.fillStyle=letters
 pen.font='bold 96px Arial'
 pen.fillText(title,384,108,710)
 pen.font='bold 26px Arial'
 pen.fillText(subtitle,384,160,700)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 const dx=B[0]-A[0],dz=B[1]-A[1],angle=Math.atan2(-dz,dx)
 const mesh=new T.Mesh(new T.PlaneGeometry(r-l,h),new T.MeshBasicMaterial({map}))
 const center=(l+r)/2
 mesh.rotation.y=angle
 mesh.position.set(A[0]+Math.cos(angle)*center+Math.sin(angle)*depth,
  base+y+h/2,A[1]-Math.sin(angle)*center+Math.cos(angle)*depth)
 world.add(mesh)
}

function hoLee(world){
 const A=[-1513.34,3221.65],B=[-1530.03,3234.25]
 const datum=height(...A)
 const {length,block,picture,grade,finish}=frontage(world,'Ho Lee Commercial Building · club entrances',A,B,datum)
 const split=length*.48
 const lime=0xb2cc69
 const china=0x43332e
 const first=grade(split*.65)+.19, second=grade((length+split)*.5)+.17
 block(0,split,Math.min(grade(0),first)-.4,first+4.64,-.04,.045,0x232b26)
 block(split,length,Math.min(grade(split),second)-.4,second+4.84,-.04,.045,0x252425)
 block(.08,split,first+3.57,first+4.62,.046,.56,0x223c2f)
 block(.08,split,first+3.56,first+3.62,.56,.593,0x86ad65)
 block(.17,split-.13,first+3.39,first+3.49,.048,1.08,0x2a4235)
 fasciaText(world,A,B,datum,.24,split-.22,first+3.67,.88,.563,'insomnia','LIVE MUSIC EVERY NIGHT','#dbf8ac','#223c2f')
 for(let i=0;i<3;i++){
  const l=(i+.06)*split/3,r=(i+.96)*split/3
  const bottom=Math.max(first-.05,grade((l+r)*.5)+.20)
  const span=r-l, spring=first+2.59, rise=.64
  picture('lkfbaci',l+.13,r-.13,bottom,spring+.54,.052,[
   [235,239,283,246,281,322,235,320],[292,249,344,264,346,332,292,320],
   [360,254,391,263,392,346,358,337]
  ][i],.14,1.26)
  for(const x of [l,r-.11])block(x,x+.11,bottom,spring,.052,.25,lime)
  for(let j=0;j<20;j++){
   const a=l+j*span/20,b=l+(j+1)*span/20
   const crown=spring+rise*Math.sin(Math.PI*(j+.5)/20)
   block(a,b,crown,first+3.51,.055,.127,0x24382d)
   block(a,b,crown-.105,crown,.13,.256,lime)
  }
  block(l,r,bottom-.16,bottom,.036,.79,granite)
  block(l,r,bottom-.27,bottom-.16,.036,1.03,granite)
  block(l,r,bottom-.028,bottom,.775,.81,0x888c79)
 }
 block(split+.04,length-.03,second+3.39,second+4.6,.046,.59,0x211d1c)
 block(split+.04,length-.03,second+3.4,second+3.52,.53,.76,0x77322a)
 fasciaText(world,A,B,datum,split+.17,length-.19,second+3.64,.75,.609,'THE CHINA BAR','LAN KWAI FONG','#f48768','#211d1c')
 for(let i=0;i<4;i++){
  const l=split+i*(length-split)/4,r=split+(i+1)*(length-split)/4
  const bottom=Math.max(second-.15,grade((l+r)*.5)+.20)
  picture('lkfbaci',l+.08,r-.04,bottom,second+3.31,.053,[
   [241,268,284,249,287,323,239,328],[488,201,522,188,524,354,488,352],
   [557,207,598,196,596,351,559,355],[303,257,349,267,351,323,306,325]
  ][i],.43,1.02)
  block(l,l+.105,bottom,second+3.39,.052,.22,china)
  if(i===0||i===3){
   for(let x=l+.23;x<r-.02;x+=.22)
    block(x,x+.036,bottom,second+3.32,.061,.115,china)
   for(let y=bottom+.16;y<second+3.32;y+=.24)
    block(l,r,y,y+.037,.075,.117,china)
  }
  block(l,r,bottom-.17,bottom,.035,.62,granite)
 }
 for(const [u,caption,color] of [[.2,'insomnia','#97d566'],[split+.28,'CHINA BAR','#ee7158']]){
  const y=(u<1?first:second)+4.72
  const dx=(A[1]-B[1])/length,dz=(B[0]-A[0])/length
  const t=u/length
  const x=A[0]*(1-t)+B[0]*t,z=A[1]*(1-t)+B[1]*t
  const start=[x+dx*.2,z+dz*.2],end=[x+dx*1.38,z+dz*1.38]
  block(u-.07,u+.07,y+.78,y+.86,.05,1.35,dark)
  block(u-.06,u+.06,y,y+.79,.19,1.37,dark)
  fasciaText(world,start,end,datum,.04,1.12,y+.071,.64,.064,caption,'',color,'#231f20')
  fasciaText(world,end,start,datum,.04,1.12,y+.071,.64,.064,caption,'',color,'#231f20')
 }
 finish()
}

function streetSign(world) {
 // Keep both posts on the corner apron at the mouth of the pedestrian lane.
 // Follow the axis of the named lane, parallel to the bar frontage.
 const a=[-1491.35,3213.53],b=[-1492.59,3211.91]
 const {length,block,picture,grade,finish}=frontage(world,'Lan Kwai Fong · bilingual street sign',a,b)
 const posts=[.29,length-.31]
 for(const x of posts)block(x-.048,x+.048,grade(x)-.16,2.34,-.075,.014,0x687b82)
 block(0,length,1.94,2.57,-.092,.041,0x202224)
 block(.028,length-.028,1.965,2.543,-.10,.045,0xc5c7c6)
 picture('lkfsign',.036,length-.038,1.97,2.535,.049,[160,174,491,80,523,211,119,287],0,1.04)
 finish()
}

// The pedestrian lane is outside the routing network. Carry its dark paving
// down the middle of the pedestrian surface without introducing a collision.
function lanePaving(world) {
 const p=[],c=[],up=new T.Color();
 const point=(u,v)=>{
  const x=corner[0]+.607*u+.795*v,z=corner[1]+.795*u-.607*v;
  return [x,height(x,z)+.161,z];
 };
 const offsets=[1.98,2.055,2.15,2.225,5.93,6.005,6.10,6.175];
 for(let k=0;k<53;k++){
  const a=-2+k*.5,b=a+.5;
  for(let i=0;i<offsets.length-1;i++){
   const l=offsets[i],r=offsets[i+1];
   up.setHex(i%2===0?0xc39c45:0x525254);
   const quad=[point(a,l),point(a,r),point(b,r),point(b,l)];
   for(const j of [0,1,2,0,2,3]){p.push(...quad[j]);c.push(up.r,up.g,up.b)}
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals()
 const mesh=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
 mesh.receiveShadow=true;world.add(mesh)
}
export function lanKwaiFong(world) {
 lanePaving(world)
 const dAguilar=frontage(world,'Baci & Department & Co. · D’Aguilar Street',corner,baciEnd,base())
 towerPodium(dAguilar,false)
 dAguilar.finish()
 const lane=frontage(world,'Baci & Department & Co. · Lan Kwai Fong',laneEnd,corner,base())
 towerPodium(lane,true)
 lane.finish()
 const reveal=frontage(world,'California Tower · entrance return',baciEnd,lobbyStart,base())
 reveal.block(0,reveal.length,Math.min(reveal.grade(0),reveal.grade(reveal.length))-.3,8.57,-.036,.075,bronze)
 reveal.block(0,reveal.length,8.57,21.4,-.036,.16,limestone)
 reveal.finish()
 towerLobby(world)
 hoLee(world)
 streetSign(world)
}
