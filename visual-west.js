import * as T from 'three'
import {height} from './elevation.js'
import {roadY} from './decks.js'
import {aberdeenAlignment} from './aberdeen.js'
import {leafClusters} from './trees.js'
import {forestColor} from './terrain-color.js'

const box=new T.BoxGeometry()
const roundedDetail=new T.IcosahedronGeometry(1,1)
const [crown,crownMaterial]=leafClusters()
const up=new T.Vector3(0,1,0)
const layer=new Map()
const radians=Math.PI/180
const concrete=0xc0c3b9,steel=0x778583,dark=0x29383a,glass=0x486e72
const plantColors=[0x42603b,0x365533,0x547241,0x647d4b,0x314b31]

function material(color,options={}){
 const key=[color,options.opacity,options.lit].join(':')
 if(!layer.has(key)){
  const params={color}
  if(options.opacity!==undefined)Object.assign(params,{transparent:true,depthWrite:false,opacity:options.opacity})
  layer.set(key,options.lit?new T.MeshBasicMaterial(params):new T.MeshLambertMaterial(params))
 }
 return layer.get(key)
}

function detail(name){
 const group=new T.Group(),parts=new Map()
 group.name=name
 function add(geometry,color,position,scale,rotation=0,options={}){
  const plant=geometry===crown
  const mat=plant?crownMaterial:material(color,options),key=geometry.id+':'+mat.id
  if(!parts.has(key))parts.set(key,{geometry,mat,matrices:[],colors:plant?[]:null})
  const batch=parts.get(key)
  const q=typeof rotation==='number'?new T.Quaternion().setFromAxisAngle(up,rotation):rotation
  batch.matrices.push(new T.Matrix4().compose(new T.Vector3(...position),q,new T.Vector3(...scale)))
  batch.colors?.push(new T.Color(color).multiplyScalar(2.35))
 }
 const block=(color,p,s,r,opts)=>add(box,color,p,s,r,opts)
 const leaf=(color,p,s,r)=>add(crown,color,p,s,r)
 const rounded=(color,p,s,r)=>add(roundedDetail,color,p,s,r)
 function beam(color,a,b,width,depth=width){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),dir=B.clone().sub(A)
  if(dir.lengthSq()<.0001)return
  const length=dir.length(),rotation=new T.Quaternion().setFromUnitVectors(up,dir.divideScalar(length))
  block(color,A.lerp(B,.5).toArray(),[width,length,depth],rotation)
 }
 function finish(){
  for(const {geometry,mat,matrices,colors} of parts.values()){
   const mesh=new T.InstancedMesh(geometry,mat,matrices.length)
   matrices.forEach((matrix,i)=>{
    mesh.setMatrixAt(i,matrix)
    if(colors)mesh.setColorAt(i,colors[i])
   })
   mesh.computeBoundingSphere()
   group.add(mesh)
  }
  return group
 }
 return {group,block,leaf,rounded,beam,finish}
}

function frame(x,z,heading,y=height(x,z)){
 const rotation=-heading*radians,c=Math.cos(rotation),s=Math.sin(rotation)
 return {rotation,point:(u,v,h=0)=>[x+u*c-v*s,y+h,z-u*s-v*c]}
}

function sign(scene,p,rotation,w,h,draw){
 if(typeof document==='undefined')return
 const canvas=document.createElement('canvas')
 canvas.width=1024
 canvas.height=Math.round(1024*Math.min(.65,h/w))
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 draw(ctx,canvas.width,canvas.height)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
 mesh.position.set(...p)
 mesh.rotation.y=rotation
 scene.group.add(mesh)
}

function template(scene,f){
 return (u,v,h,w,d,t,color,opts)=>scene.block(color,f.point(u,v,h),[w,d,t],f.rotation,opts)
}

function nearestAhead(net,f,d,filter){
 const [x,,z]=f.point(0,d)
 return net.nearest(x,z,null,e=>!e.r.tunnel&&filter(e),net.around(x,z,2))
}

function free(net,x,z,r,base=height(x,z),margin=.15){
 return net.around(x,z).every(e=>{
  if(e.r.tunnel||Math.abs(roadY(e,x,z)-base)>3.4)return true
  const d=Math.max(0,Math.min(e.len,(x-e.a.x)*e.dx+(z-e.a.z)*e.dz))
  return Math.hypot(x-e.a.x-d*e.dx,z-e.a.z-d*e.dz)>e.r.w/2+r+margin
 })
}

function seeded(seed){
 return ()=>{seed=Math.imul(1664525,seed)+1013904223|0;return (seed>>>0)/4294967296}
}

function woods(scene,net,f,start,end,step,rows,seed,minHeight=4,maxHeight=11){
 const rand=seeded(seed)
 for(let a=start;a<=end;a+=step)for(const row of rows){
  const [x,,z]=f.point(row+(rand()-.5)*step,a+(rand()-.5)*step)
  const y=height(x,z),h=minHeight+rand()*(maxHeight-minHeight),r=h*(.31+rand()*.13)
  if(y<2||!free(net,x,z,r*.87,y))continue
  const color=plantColors[Math.floor(rand()*plantColors.length)]
  if(step<26)scene.beam(0x4d483d,[x,y-.08,z],[x+.04*h,y+h*.78,z-.04*h],h*.036)
  scene.leaf(color,[x,y+h*.69,z],[r,h*.31,r*.87],rand()*6)
  scene.leaf(color,[x-r*.56,y+h*.59,z-r*.34],[r*.63,h*.235,r*.67],rand()*6)
  scene.leaf(plantColors[Math.floor(rand()*plantColors.length)],[x+r*.47,y+h*.61,z+r*.28],[r*.68,h*.24,r*.57],rand()*6)
 }
}

function gantry(scene,net,s,heading,{left,right,panels,boardHeight=2.5}){
 if(!s)return
 const y=roadY(s.e,s.x,s.z),f=frame(s.x,s.z,heading,y),at=template(scene,f)
 for(const u of [left,right]){
  const [x,,z]=f.point(u,0),base=height(x,z)
  if(!free(net,x,z,.31,Math.max(y,base),.02))continue
  at(u,0,.19,.95,.38,.95,concrete)
  at(u,0,(6.45+base-y)/2,.55,6.45-(base-y),.55,0x889798)
 }
 at((left+right)/2,0,6.53,right-left+.5,.76,.64,0x8d9c9e)
 for(const {u,w,draw,indicators=0} of panels){
  const h=boardHeight
  at(u,-.34,7.16+h/2,w,h,.28,0x344343)
  sign(scene,f.point(u,-.489,7.16+h/2),f.rotation,w-.13,h-.12,draw)
  for(let i=0;i<indicators;i++)at(u+(i-(indicators-1)/2)*3.38,-.38,6.56,1.28,.48,.24,0x292e30)
 }
}

function routePanel(english,chinese,arrow='↓'){
 return (c,w,h)=>{
  c.fillStyle='#146957';c.fillRect(0,0,w,h)
  c.strokeStyle='#d2ded8';c.lineWidth=w*.009;c.strokeRect(w*.02,h*.055,w*.96,h*.89)
  c.fillStyle='#f2f5df';c.textAlign='center'
  c.font='bold '+Math.round(h*.29)+'px sans-serif';c.fillText(english,w/2,h*.34,w*.91)
  c.font=Math.round(h*.28)+'px sans-serif';c.fillText(chinese,w/2,h*.65,w*.91)
  c.font='bold '+Math.round(h*.25)+'px sans-serif';c.fillText(arrow,w/2,h*.9)
 }
}

function northLantau(net){
 const d=detail('North Lantau Highway message gantry and wooded bank')
 const f=frame(-17717.8,-804.4,212)
 gantry(d,net,nearestAhead(net,f,44,e=>e.r.id===219993921),212,{left:-7.2,right:7.05,boardHeight:3.03,panels:[{u:.65,w:13.1,indicators:3,draw:(c,w,h)=>{
  c.fillStyle='#282428';c.fillRect(0,0,w,h)
  c.fillStyle='#453239'
  for(let i=0;i<w;i+=8)for(let j=0;j<h;j+=8)c.fillRect(i,j,1,1)
  c.fillStyle='#ffb88c';c.textAlign='center'
  for(const [i,line] of ['HONG KONG PORT','PASSENGER DROP-OFF AT','PASSENGER CLEARANCE BUILDING','香港口岸乘客請往旅檢大樓'].entries()){
   c.font='bold '+Math.round(h*(i===3?.27:.15))+'px monospace'
   c.fillText(line,w/2,h*[.22,.39,.55,.86][i],w*.77)
  }
  c.strokeStyle='#ff6044';c.lineWidth=h*.033
  for(const x of [w*.071,w*.929]){
   c.beginPath();c.moveTo(x,h*.13);c.lineTo(x+h*.17,h*.46);c.lineTo(x-h*.17,h*.46);c.closePath();c.stroke()
   c.fillRect(x-h*.018,h*.23,h*.036,h*.11);c.fillRect(x-h*.018,h*.365,h*.036,h*.029)
  }
 }}]})
 gantry(d,net,nearestAhead(net,f,248,e=>e.r.id===219993921),210,{left:-7.4,right:7,boardHeight:1.8,panels:[{u:0,w:8.5,draw:routePanel('Airport','機場','↓  ↓')}]})
 woods(d,net,f,7,290,8,[-9,-25,-32,-47,-66,-84,-110,-140],421,3,11)
 return d.finish()
}

function span(scene,a,b,floor,width,treatment){
 const [x,z]=a,[X,Z]=b,length=Math.hypot(X-x,Z-z)
 const angle=Math.atan2(-(Z-z),X-x)
 const f=frame((x+X)/2,(z+Z)/2,-angle/radians,floor),at=template(scene,f)
 const glazing=treatment==='glass',roof=treatment!=='open'
 at(0,0,-.22,length+.1,.44,width,concrete)
 if(roof)at(0,0,2.54,length+.35,.23,width+.4,glazing?0x5e8081:0xa8b5a9)
 for(const side of [-1,1]){
  const t=side*width*.5
  for(const v of [.12,.95,roof?2.42:1.21])at(0,t,v,length+.1,.12,.13,steel)
  if(glazing){
   at(0,t,.48,length,.68,.08,0x709395)
   at(0,t,1.67,length,1.35,.058,glass,{opacity:.68})
  }
  const bays=Math.ceil(length/(glazing?2.7:4.5))
  for(let i=0;i<=bays;i++)at(length*(i/bays-.5),t,(roof?2.42:1.21)/2,.105,roof?2.42:1.21,.11,steel)
 }
 if(glazing)for(let i=-length/2+2;i<length/2;i+=4)at(i,0,2.38,1.6,.04,.085,0xf7db9b,{lit:true})
}

function support(scene,net,x,z,y,w=.68){
 const base=height(x,z)
 if(base>=y-.4||!free(net,x,z,w*.8,base))return
 scene.block(concrete,[x,(base+y)/2,z],[w,y-base,w])
}

function stairs(scene,a,b,floor,width){
 const [x,z]=a,[X,Z]=b,length=Math.hypot(X-x,Z-z),end=height(X,Z)+.18
 const r=Math.atan2(-(Z-z),X-x),f=frame(x,z,-r/radians,floor)
 const at=template(scene,f),count=Math.ceil(length/.28)
 for(let i=0;i<count;i++){
  const p=(i+.5)/count,h=(end-floor)*p
  at(length*p,0,h-.13,length/count+.02,.26,width,concrete)
 }
 for(const side of [-1,1]){
  const t=side*width/2
  scene.beam(steel,f.point(0,t,1.05),f.point(length,t,end-floor+1.05),.08)
  for(let i=1;i<count;i+=5){
   const p=i/count,h=(end-floor)*p
   at(length*p,t,h+.49,.065,1,.065,steel)
  }
 }
}

function hingFong(net){
 const d=detail('Kwai Hing Plaza glass footbridge and podium')
 // Overhead link from Sun Kwai Hing Plaza to Kwai Cheong Road, OSM 206055883.
 const nodes=[[-3986.2,-5847.01],[-3963.69,-5845.27],[-3946.71,-5844.79],[-3901.42,-5829.95],[-3873.09,-5820.46],[-3853.01,-5813.71]]
 const floor=21.1
 for(let i=1;i<nodes.length;i++)span(d,nodes[i-1],nodes[i],floor,4.45,'glass')
 for(const [x,z] of [...nodes,[-3924.1,-5837.4],[-3888.5,-5825.6]])support(d,net,x,z,floor-.4,.92)
 const a=[-3985,-5849.65],b=[-3944.2,-5848.85],angle=Math.atan2(-(b[1]-a[1]),b[0]-a[0])
 const f=frame((a[0]+b[0])/2,(a[1]+b[1])/2,-angle/radians,12.6),at=template(d,f)
 at(0,-.65,1.2,40,4.3,.21,0x374847)
 at(0,-.86,4.27,40,.56,1.5,0x989b8f)
 at(0,-.29,6.3,40,3.1,.12,0x6c9a9a)
 for(let u=-18;u<=18;u+=3){
  at(u,-.4,6.3,.11,3.1,.13,steel)
  at(u,-.88,.53,.26,5.4,.26,concrete)
  at(u+1.5,-.86,2.75,1.85,.23,.14,u%2?0xb9452b:0x807141,{lit:true})
 }
 woods(d,net,frame(-3949,-5806,132),9,113,11,[-11,13,32],144,3,8.5)
 return d.finish()
}

function portal(net){
 const d=detail('Tuen Mun tunnel cutting approach signs and delineators')
 const f=frame(-22828,-5926.9,149.5),at=template(d,f)
 const orange=0xcf5a2c,white=0xeee8d4
 for(let v=9;v<49;v+=5.4)for(const u of [-4.05,4.56]){
  const [x,,z]=f.point(u,v),y=height(x,z)
  if(!free(net,x,z,.18,y,.03))continue
  const c=frame(x,z,149.5,y)
  template(d,c)(0,0,.045,.35,.09,.35,0x4b4640)
  d.rounded(orange,[x,y+.33,z],[.15,.32,.15],0)
  d.block(white,[x,y+.35,z],[.19,.073,.19],c.rotation)
 }
 for(let v=12;v<54;v+=9){
  at(-4.54,v,1.06,.048,.19,.9,0x4d5350)
  at(-4.58,v,1.06,.045,.105,.35,0xd4d5b6)
 }
 const [signX,,signZ]=f.point(-4.64,21.5)
 const signAt=frame(signX,signZ,149.5),mark=template(d,signAt)
 mark(-.35,0,1.7,.1,3.4,.13,steel)
 mark(0,0,2.8,1.22,1.04,.08,0x195a95)
 sign(d,signAt.point(0,-.05,2.8),signAt.rotation,1.12,.94,routePanel('KEEP LEFT','靠左'))
 mark(0,0,1.84,.71,.71,.07,white)
 sign(d,signAt.point(0,-.05,1.84),signAt.rotation,.65,.65,(c,w,h)=>{
  c.fillStyle='#f2eee1';c.fillRect(0,0,w,h);c.strokeStyle='#b74236';c.lineWidth=h*.075
  c.beginPath();c.arc(w/2,h/2,h*.43,0,6.284);c.stroke()
  c.fillStyle='#242b27';c.textAlign='center';c.font='bold '+h*.48+'px sans-serif';c.fillText('80',w/2,h*.67)
 })
 woods(d,net,frame(-22808,-5881,149.5),-20,72,10,[-35,-24,25,36],742,3,7.5)
 return d.finish()
}

function racecourse(net){
 const d=detail('Sha Tin Racecourse grandstand, Royal Ascot podium and railway')
 const a=[3426.4,-9975.6],b=[3543.6,-10119.5],len=Math.hypot(b[0]-a[0],b[1]-a[1])
 const rotation=Math.atan2(a[1]-b[1],b[0]-a[0])
 const f=frame((a[0]+b[0])/2,(a[1]+b[1])/2,-rotation/radians,11),at=template(d,f)
 // Align to the mapped Grandstand II wall. Positive transverse distance is outside the building.
 for(const y of [3.1,8.2,13.5,19.1]){
  at(0,1.18,y,len,3.45,.2,0x345054)
  at(0,1.39,y-1.82,len+.5,.62,.56,0xd0d4ca)
  for(let x=-len*.5+2;x<len*.5;x+=4.15)at(x,1.34,y,.12,3.5,.24,0xb2bdb8)
 }
 for(const [y,w] of [[5.2,4.55],[10.25,4.15],[15.5,4.4],[21.08,6.5],[27.5,11.5]])at(0,w*.44,y,len+.8,.43,w,0xc7cec7)
 for(let x=-len/2+1.4;x<len/2;x+=5.3){
  d.beam(0xc7cfc9,f.point(x,1.22,24.3),f.point(x,10.5,28.8),.17)
  d.beam(0xc7cfc9,f.point(x,10.5,28.8),f.point(x,1.22,28.9),.14)
 }
 for(const v of [2.2,4.2,6.3,8.2,10.5])at(0,v,28.83,len,.15,.18,0xc7cfc9)
 for(const [a,b,floor] of [[[3384.71,-10010.76],[3435.9,-9980.95],16.35],[[3432.38,-10090.99],[3494.61,-10054.36],16.45]]){
  span(d,a,b,floor,3.3,'open')
  support(d,net,...a,floor-.2);support(d,net,...b,floor-.2)
 }
 stairs(d,[3384.71,-10010.76],[3377.36,-9998.32],16.35,2.5)
 stairs(d,[3432.38,-10090.99],[3421.87,-10073.23],16.45,2.5)
 // The original southwest view faces the Royal Ascot podium on the right.
 // The exposed East Rail Racecourse Spur runs just outside its mapped wall.
 const axis=frame(3389,-10012.1,210.85,8.5),podium=template(d,axis)
 const reach=324
 for(const h of [5.1,11.35,16.1])podium(-1.07,0,h,.6,.47,reach,0xd6d8cf)
 podium(-1.07,0,8.23,.6,3.81,reach,0xbbc2bd)
 podium(-1.15,0,13.71,.47,3.92,reach,0x405353)
 podium(-1.11,0,3.28,.46,2.75,reach,0x3a4f51)
 podium(-4.2,0,16.56,6.7,.25,reach,0xc3c9c3)
 for(let v=-reach/2;v<reach/2;v+=4.2){
  podium(-1.45,v,13.73,.24,4.29,.18,0xa8b3ad)
  podium(-1.41,v+.04,3.22,.42,4.2,.38,0xc0c8bf)
  podium(-1.41,v+1.84,8.27,.09,.52,.21,0x778887)
  d.beam(0xb9c4bb,axis.point(-.6,v,16.55),axis.point(-8.15,v,20.42),.135)
  d.beam(0xb9c4bb,axis.point(-8.15,v,20.42),axis.point(-.6,v,20.3),.112)
 }
 for(const u of [-.65,-2.5,-4.4,-6.3,-8.15])podium(u,0,20.4,.12,.13,reach,0xb6c2bc)
 const track=[[3396.51,-10015.5],[3352.15,-9941.58],[3332.62,-9910.28],[3310.54,-9877.33],[3297.18,-9858.93]]
 for(let i=1;i<track.length;i++){
  const [x,z]=track[i-1],[X,Z]=track[i],length=Math.hypot(X-x,Z-z)
  const r=frame(x,z,Math.atan2(X-x,z-Z)/radians)
  for(let v=0;v<length;v+=1.8){
   const [tx,,tz]=r.point(0,v),t=frame(tx,tz,Math.atan2(X-x,z-Z)/radians),railBed=template(d,t)
   railBed(0,0,.08,2.6,.16,1.9,0x81796b)
   railBed(0,0,.16,2.1,.08,.16,0x4f5048)
   for(const u of [-.7175,.7175])railBed(u,0,.23,.082,.09,1.84,0x83898a)
  }
 }
 const roadside=frame(3395.79,-9976.79,211)
 woods(d,net,roadside,8,186,9,[-26,-36,18,25],285,4,11)
 return d.finish()
}

function roadsideStrip(d,net,f,{start,end,offset,width,hedge=false,brick=false,rail=false,min=width*.5}){
 const random=seeded(628)
 const bins=brick?[0xb68d77,0xab7b65,0xbe967e,0xb78670]:[0x5d7841,0x648049,0x637b46]
 for(let v=start;v<end;v+=2.45){
  const u=typeof offset==='function'?offset(v):offset
  const [x,,z]=f.point(u,v),y=height(x,z)
  if(!free(net,x,z,min,y,.1))continue
  const color=bins[Math.floor(random()*bins.length)]
  d.block(color,[x,y+.066,z],[width,.15,2.48],f.rotation)
  if(brick){
   for(let i=0;i<4;i++)for(let j=0;j<7;j++){
    const [X,,Z]=f.point(u+(i-1.5)*width*.233,v+(j-3)*.34)
    d.block(bins[Math.floor(random()*bins.length)],[X,height(X,Z)+.155,Z],[width*.218,.032,.315],f.rotation)
   }
  }
  if(hedge)for(let i=0;i<4;i++){
   const [X,,Z]=f.point(u+(random()-.5)*width*.19,v+(i-1.5)*.57)
   d.leaf(plantColors[Math.floor(random()*3)],[X,height(X,Z)+.44,Z],[width*.34,.51+.14*random(),Math.min(width*.34,.51)],random()*6)
  }
  if(rail){
   const [X,,Z]=f.point(u-width*.46,v)
   d.block(steel,[X,height(X,Z)+.41,Z],[.052,.82,.055],f.rotation)
   for(const h of [.37,.76])d.block(steel,[X,height(X,Z)+h,Z],[.052,.057,2.49],f.rotation)
  }
 }
}

function taiChung(net){
 const d=detail('Tai Chung Kiu Road brick footway and planted median')
 const f=frame(2978.7,-8390.7,42.7)
 roadsideStrip(d,net,f,{start:-7,end:125,offset:7.2,width:1.85,hedge:true})
 roadsideStrip(d,net,f,{start:0,end:121,offset:25.1,width:3.1})
 roadsideStrip(d,net,f,{start:-4,end:139,offset:28.7,width:2.85,brick:true,rail:true})
 woods(d,net,f,14,135,12,[23.7,31.5,41,-17.5],823,4.4,8.6)
 const [x,,z]=f.point(20.83,13.5),place=frame(x,z,42.7),at=template(d,place)
 at(0,0,1.34,.077,2.69,.074,steel)
 at(0,0,2.68,1.86,.62,.078,0xc2c0a2)
 sign(d,place.point(0,-.048,2.68),place.rotation,1.82,.58,(c,w,h)=>{
  c.fillStyle='#d1cdb2';c.fillRect(0,0,w,h)
  c.strokeStyle='#525950';c.lineWidth=h*.02;c.strokeRect(2,2,w-4,h-4)
  c.fillStyle='#303930';c.textAlign='center'
  c.font='bold '+h*.29+'px sans-serif';c.fillText('Tai Chung Kiu Road',w*.53,h*.41,w*.8)
  c.font=h*.32+'px sans-serif';c.fillText('大涌橋路',w*.53,h*.81)
 })
 return d.finish()
}

function yeungUk(net){
 const d=detail('Yeung Uk Road hedge, shops and Tsuen Wan footbridge')
 // Covered branch of the Tsuen Wan footbridge network, OSM 112284914 and 857012543.
 const nodes=[[-5509.6,-6345.42],[-5511.97,-6349.95],[-5497.13,-6381.8]]
 for(let i=1;i<nodes.length;i++)span(d,nodes[i-1],nodes[i],9.75,3.2,'covered')
 const shops=[[-5509.6,-6345.42],[-5516.39,-6342.64],[-5545.92,-6351.46],[-5560.14,-6357.75]]
 for(let i=1;i<shops.length;i++)span(d,shops[i-1],shops[i],9.75,3.2,'open')
 for(const [x,z] of [...nodes,...shops])support(d,net,x,z,9.3)
 stairs(d,[-5496.12,-6383.59],[-5489.28,-6395.71],9.7,2.12)
 const f=frame(-5512.1,-6362.7,299)
 // Long planted separator along the side carriageway, interrupted at junctions.
 roadsideStrip(d,net,f,{start:4,end:110,offset:v=>v<65?-3.2-v*.047:-6.15,width:1.13,hedge:true})
 roadsideStrip(d,net,f,{start:6,end:103,offset:5.95,width:1.16,hedge:true})
 const colors=[0xa8856b,0xa3675f,0x8a9a84,0x8e786c,0xb09f8f]
 for(let i=0;i<9;i++){
  const u=24+i*5.25
  const [x,,z]=f.point(24.9,u)
  if(!free(net,x,z,1.45))continue
  const side=frame(x,z,299,height(x,z)),at=template(d,side)
  at(-.03,0,1.65,.16,2.8,4.85,0x313b39)
  at(-.51,0,2.93,1.15,.14,5.06,colors[i%colors.length])
  at(-.1,0,3.28,.16,.42,3.95,colors[(i+2)%colors.length])
  for(const y of [4.6,7.55])at(-.37,0,y,.58,.28,4.65,colors[i%colors.length])
 }
 return d.finish()
}

function cheungTsing(net){
 const d=detail('Cheung Tsing Highway signs and slope woodland')
 const f=frame(-8561.1,-4438.9,345)
 const first=nearestAhead(net,f,127,e=>e.r.id===1343771155||e.r.id===1343771156)
 gantry(d,net,first,338,{left:-8.1,right:5.7,boardHeight:2.05,panels:[{u:-.6,w:8.7,draw:routePanel('Ting Kau Bridge','汀九橋','↓  ↓')}]})
 const next=nearestAhead(net,f,202,e=>e.r.id===114437272)
 gantry(d,net,next,336,{left:-6.6,right:17.9,boardHeight:2.45,panels:[
  {u:-.5,w:9.25,draw:routePanel('Tuen Mun • Yuen Long','屯門・元朗','↓  ↓')},
  {u:10.5,w:8.5,draw:routePanel('Kowloon','九龍','↗')}
 ]})
 woods(d,net,f,-35,520,9,[63,75,89,101,114,130,147,165,188],952,3.7,10)
 woods(d,net,f,-17,420,12,[-49,-63,-79,-97,-116,-140],506,4.1,12)
 return d.finish()
}

function woodedHeadland(group,f){
 const points=[],colors=[],indices=[],color=new T.Color()
 const first=-570,last=850,step=26,columns=1+Math.floor((last-first)/step)
 for(let v=1290,row=0;v<=2420;v+=step,row++)for(let col=0;col<columns;col++){
  const u=first+step*col,[x,,z]=f.point(u,v),y=height(x,z)
  points.push(x,y+.17,z)
  forestColor(color,x,z,y)
  colors.push(color.r,color.g,color.b)
  if(!row||!col)continue
  const d=points.length/3-1,a=d-columns-1,b=a+1,c=d-1
  if([a,b,d].every(i=>points[i*3+1]>3))indices.push(a,b,d)
  if([a,d,c].every(i=>points[i*3+1]>3))indices.push(a,d,c)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(indices)
 geo.computeVertexNormals()
 const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 mesh.name='Tai Lam mainland terrain across the Ting Kau Bridge'
 group.add(mesh)
}

function tingKau(net){
 const d=detail('Ting Kau Bridge wooded shores and headland')
 const f=frame(-8974,-5310,334)
 woods(d,net,f,-35,190,9,[-23,-35,-48,-66,-85,-115],1872,4,12)
 woods(d,net,f,22,200,12,[29,44,63,84,100,125,153],1913,3.8,9)
 // Distant planting follows the actual mainland elevations on either side of the crossing.
 woodedHeadland(d.group,f)
 woods(d,net,f,1300,2280,23,[46,72,104,138,176,215,252,294,347,397,448,500,550,610],718,5,12)
 const s=nearestAhead(net,f,149,e=>e.r.id===437905209)
 gantry(d,net,s,334,{left:-7.4,right:7.2,boardHeight:1.63,panels:[{u:0,w:8.8,draw:routePanel('Ting Kau Bridge','汀九橋','↓  ↓  ↓')}]})
 return d.finish()
}

function hungKiu(net){
 const d=detail('Hung Kiu southbound bus shelter and waiting area')
 const f=frame(-19836.9,-10231.4,191.2,7.03),at=template(d,f)
 for(const [v,n] of [[14,1],[32,2],[51,3],[72,4]]){
  at(-7.44,v,2.55,1.72,.12,9.45,0x718f7d)
  at(-7.53,v,2.553,1.42,.028,8.88,0x849f8c)
  at(-7.51,v,2.46,.2,.026,3.31,0xb7d9ae,{lit:true})
  for(const s of [-3.6,3.6]){
   at(-8.12,v+s,1.26,.12,2.53,.13,0x6a8275)
   at(-8.16,v+s*.56,1.4,.055,1.71,3.55,0x86aa9b,{opacity:.58})
  }
  at(-7.85,v-.38,.48,.47,.13,3.25,0x596656)
  at(-8.09,v-.38,.74,.085,.49,3.25,0x718d7e)
  at(-6.38,v-3.1,1.26,.08,2.53,.08,0x587367)
  at(-6.38,v-3.1,2.25,.63,.65,.08,0x3b765d)
  sign(d,f.point(-6.38,v-3.16,2.25),f.rotation,.57,.59,routePanel('HUNG KIU','紅橋',String(n)))
  at(-6.38,v-3.1,1.69,.53,.37,.07,0xe7e6cf)
 }
 // Narrow stop platform stays inside the existing acoustic wall and behind the kerb.
 for(let v=5;v<=82;v+=2.7){
  at(-6.14,v,.098,.49,.058,2.69,0xb7ad72)
  for(let i=0;i<10;i++)at(-6.14,v+(i-4.5)*.24,.135,.44,.02,.019,0xc5bb7e)
 }
 const waiting=[[-7.05,11.6,1.62,0x94aab2],[-7.45,15.7,1.77,0x333c34],[-6.75,17.4,1.55,0x566725],[-7.1,23.2,1.2,0x89aeb2],[-7.48,28.7,1.74,0x3e716e],[-6.9,38.2,1.71,0xbda698],[-7.56,49.5,1.63,0x62748b]]
 for(const [u,v,h,tint] of waiting){
  const p=f.point(u,v)
  if(!free(net,p[0],p[2],.22,p[1]))continue
  const [x,y,z]=p
  for(const a of [-.11,.105]){
   d.beam(0x424945,[x+a,y+.064,z],[x+a*.73,y+h*.51,z-.027],.12)
   d.block(0x333b37,[x+a,y+.055,z+.038],[.137,.11,.239],f.rotation)
   d.beam(tint,[x+a*2.15,y+h*.74,z],[x+a*2.45,y+h*.48,z+.055],.095)
  }
  d.rounded(tint,[x,y+h*.66,z],[.227,h*.19,.131],f.rotation)
  d.rounded(0xad8a72,[x,y+h*.92,z],[.104,h*.083,.101],f.rotation)
  d.rounded(0x333830,[x,y+h*.958,z-.019],[.108,h*.06,.108],f.rotation)
 }
 for(let v=2;v<103;v+=4.5){
  at(-3.45,v,7.18,8.8,.09,.12,0x657e69)
  at(-4.75,v,7.07,1.78,.083,.115,0xcbe7ac,{lit:true})
  at(0,v,7.07,1.78,.083,.115,0xcbe7ac,{lit:true})
 }
 return d.finish()
}

function cuttingShadows(world,net){
 const portals=new Map()
 for(const link of net.around(-22806,-5880,4)){
  const road=link.r
  if(!road.bore||portals.has(road.bore))continue
  const front=aberdeenAlignment(road).portals.filter(p=>Math.hypot(p.x+22806,p.z+5880)<60)
  if(front.length)portals.set(road.bore,front)
 }
 const shaded=new WeakSet()
 const dark=0x31423b
 return ()=>{
  for(const [name,mouths] of portals){
   const tube=world.parent?.getObjectByName(name)
   if(!tube||shaded.has(tube))continue
   shaded.add(tube)
   const shadowColor=new T.Color(dark)
   for(const mesh of tube.children){
    const pos=mesh.geometry?.getAttribute('position'),colors=mesh.geometry?.getAttribute('color')
    if(!pos||!colors)continue
    const bounds=mesh.geometry.boundingBox??(mesh.geometry.computeBoundingBox(),mesh.geometry.boundingBox)
    if(!mouths.some(p=>p.x>=bounds.min.x-285&&p.x<=bounds.max.x+285&&p.z>=bounds.min.z-285&&p.z<=bounds.max.z+285))continue
    let changed=false
    for(let i=0;i<pos.count;i++){
     const x=pos.getX(i),z=pos.getZ(i)
     const p=mouths.find(p=>Math.hypot(p.x-x,p.z-z)<285)
     if(!p)continue
     const d=(x-p.x)*p.dx+(z-p.z)*p.dz
     if(d<0)continue
     const fade=T.MathUtils.smoothstep(d,65,265)
     const r=colors.getX(i),g=colors.getY(i),b=colors.getZ(i)
     const minimum=r>.78&&g>.67?.62:.105
     const light=minimum+(1-minimum)*fade
     colors.setXYZ(i,r*light+shadowColor.r*.23*(1-fade),g*light+shadowColor.g*.23*(1-fade),b*light+shadowColor.b*.23*(1-fade))
     changed=true
    }
    if(changed)colors.needsUpdate=true
   }
  }
 }
}

export function westDetails(world,net){
 const districts=[
  [-17718,-804,520,northLantau],[-3951,-5807,270,hingFong],[-22828,-5927,195,portal],
  [3395,-9977,430,racecourse],[2979,-8390,275,taiChung],[-5513,-6363,280,yeungUk],
  [-8561,-4439,660,cheungTsing],[-8974,-5310,755,tingKau],[-19837,-10230,335,hungKiu]
 ]
 const groups=new Map(),shadePortal=cuttingShadows(world,net)
 return (x,z)=>{
  if(Math.hypot(x+22806,z+5880)<480)shadePortal()
  for(const district of districts){
   const [cx,cz,distance,build]=district,near=Math.hypot(x-cx,z-cz)<distance
   let group=groups.get(district)
   if(near&&!group){
    group=build(net)
    groups.set(district,group)
    world.add(group)
   }
   if(group)group.visible=near
  }
 }
}
