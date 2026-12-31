import * as T from 'three'
import {height} from './elevation.js'
import {roadY} from './decks.js'
import {foliage} from './trees.js'

const palette=[0x3c522d,0x4d6935,0x566d3d,0x637a47,0x75854c]
const up=new T.Vector3(0,1,0)
const boxGeometry=new T.BoxGeometry()
const postGeometry=new T.CylinderGeometry(.43,.5,1,8)
const leafGeometry=new T.IcosahedronGeometry(.5,1)
const leafPositions=leafGeometry.attributes.position
const leafTones=[]
for(let i=0;i<leafPositions.count;i++){
 const x=leafPositions.getX(i),y=leafPositions.getY(i),z=leafPositions.getZ(i)
 const bumps=.94+.09*Math.sin(x*27+z*12)*Math.cos(y*23-z*8)
 leafPositions.setXYZ(i,x*bumps,y*bumps,z*bumps)
 const tone=.98+.23*Math.sin(x*31-z*15)*Math.cos(y*28+x*16)
 leafTones.push(tone,tone,tone*.96)
}
leafGeometry.setAttribute('color',new T.Float32BufferAttribute(leafTones,3))
const hedgeMaterial=new T.MeshLambertMaterial({vertexColors:true})
const lambert=new T.MeshLambertMaterial()
const mix=T.MathUtils.lerp
const ground=[0xbcb5a5,0xc4bdac,0xaea89b,0xa8a396,0xb8b09f]

function frame(x,z,heading){
 const angle=heading*Math.PI/180
 const f=[Math.sin(angle),-Math.cos(angle)],r=[Math.cos(angle),Math.sin(angle)]
 return Object.assign((u,v)=>[x+r[0]*u+f[0]*v,z+r[1]*u+f[1]*v],{x,z,angle,r,f})
}

function details(group,net){
 const batches=new Map(),color=new T.Color(),rotation=new T.Quaternion(),trees=[]
 let seed=263
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 function part(geometry,x,y,z,w,h,d,angle,tint,q){
  if(!batches.has(geometry))batches.set(geometry,[])
  const matrix=new T.Matrix4().compose(new T.Vector3(x,y,z),q??rotation.setFromAxisAngle(up,-angle),new T.Vector3(w,h,d))
  batches.get(geometry).push({matrix,tint})
 }
 function box(p,y,w,h,d,angle,tint){part(boxGeometry,p[0],y,p[1],w,h,d,angle,tint)}
 function post(p,y,w,h,tint){part(postGeometry,p[0],y,p[1],w,h,w,0,tint)}
 function leaf(p,y,w,h,d,tint){part(leafGeometry,p[0],y,p[1],w,h,d,random()*6.28,tint)}
 function beam(a,b,w,d,tint){
  const dir=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),len=dir.length()
  if(len<.01)return
  const q=new T.Quaternion().setFromUnitVectors(up,dir.divideScalar(len))
  part(boxGeometry,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,len,d,0,tint,q)
 }
 function edgeDistance(p,y,reach=0){
  let margin=Infinity
  for(const e of net.around(...p)){
   if(e.r.tunnel)continue
   const hit=net.nearest(...p,null,null,[e])
   const d=hit.d-e.r.w/2
   if(d<margin&&d<25&&Math.abs(roadY(e,hit.x,hit.z)-y)<3+reach)margin=d
  }
  return margin
 }
 function tree(p,h=10,w=h*.75){
  const y=height(...p)
  if(edgeDistance(p,y,h*.68)<Math.min(4,w*.4))return
  trees.push([...p,h,w>h*.8?'banyan':'park',w])
 }
 function hedge(p,w=.9,h=.55,y=height(...p)){
  if(edgeDistance(p,y)<w*.52)return
  leaf(p,y+h*.42,w,h,w*1.12,palette[Math.floor(random()*palette.length)])
 }
 function sign(p,y,w,h,angle,lines,bg='#173f65',ink='#fff',emissive=false){
  if(typeof document==='undefined')return
  const canvas=document.createElement('canvas')
  canvas.width=384;canvas.height=Math.max(128,Math.min(768,Math.round(384*h/w)))
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=ink
  if(lines.length){
   const longest=Math.max(1,...lines.map(line=>line.length))
   const size=Math.floor(Math.min(canvas.height/(lines.length+1),canvas.width*.88/longest*(longest<7?1:1.45)))
   ctx.font=`bold ${size}px "Noto Sans CJK HK", "Arial", sans-serif`
   lines.forEach((line,i)=>ctx.fillText(line,canvas.width/2,canvas.height*(i+1)/(lines.length+1),canvas.width*.94))
  }
  const tex=new T.CanvasTexture(canvas)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=4
  const material=emissive?new T.MeshBasicMaterial({map:tex}):new T.MeshLambertMaterial({map:tex})
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),material)
  mesh.rotation.y=-angle
  mesh.position.set(p[0],y,p[1])
  group.add(mesh)
 }
 function finish(){
  for(const [geometry,parts] of batches){
   const mesh=new T.InstancedMesh(geometry,geometry===leafGeometry?hedgeMaterial:lambert,parts.length)
   parts.forEach(({matrix,tint},i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color.setHex(tint))})
   mesh.computeBoundingSphere()
   mesh.receiveShadow=true
   group.add(mesh)
  }
  return trees.length?foliage(group,trees,net):null
 }
 return {group,net,box,post,leaf,beam,tree,hedge,sign,edgeDistance,random,finish}
}

function coords(p,y){return [p[0],y,p[1]]}
function between(a,b,t){return [mix(a[0],b[0],t),mix(a[1],b[1],t)]}

function facingEdges(data,p,range,filter=()=>true){
 const result=[]
 for(const b of data.buildings){
  if(Math.hypot(b.p[0][0]-p[0],b.p[0][1]-p[1])>range+70||!filter(b))continue
  const center=b.p.reduce(([x,z],[a,c])=>[x+a/b.p.length,z+c/b.p.length],[0,0])
  for(let i=0;i<b.p.length;i++){
   const a=b.p[i],c=b.p[(i+1)%b.p.length],m=between(a,c,.5)
   const len=Math.hypot(c[0]-a[0],c[1]-a[1]),dist=Math.hypot(m[0]-p[0],m[1]-p[1])
   if(len<4||dist>range)continue
   let nx=-(c[1]-a[1])/len,nz=(c[0]-a[0])/len
   if((center[0]-m[0])*nx+(center[1]-m[1])*nz>0){nx=-nx;nz=-nz}
   if((p[0]-m[0])*nx+(p[1]-m[1])*nz<2)continue
   const at=(t,off=0)=>[mix(a[0],c[0],t)+nx*off,mix(a[1],c[1],t)+nz*off]
   result.push({b,len,dist,at,angle:Math.atan2(-nx,nz),y:Math.max(...b.p.map(v=>height(...v)))})
  }
 }
 return result.sort((a,b)=>a.dist-b.dist)
}

function span(g,a,b,y,w,h,tint){
 const dx=b[0]-a[0],dz=b[1]-a[1]
 g.box(between(a,b,.5),y,w,h,Math.hypot(dx,dz)+.04,-Math.atan2(dx,dz),tint)
}

function keepLeft(g,f,u,v,y){
 g.post(f(u,v),y+.47,.085,.94,0x656b66)
 g.box(f(u,v),y+.74,.42,.64,.19,f.angle,0xf3bc36)
 g.sign(f(u,v-.101),y+.84,.34,.35,f.angle,['↙'],'#234e8a','#fff',true)
}

function cheungShaWan(g,data,f){
 const ways=g.net.around(...f(0,80),5).filter(e=>e.r.en==='Cheung Sha Wan Road')
 for(let v=7;v<178;v+=1.04){
  if(v>31&&v<50||v>94&&v<108)continue
  const line=f(0,v)
  const centers=[]
  for(const e of ways){
   const dot=e.dx*f.f[0]+e.dz*f.f[1]
   if(Math.abs(dot)<.8)continue
   const t=((line[0]-e.a.x)*f.f[0]+(line[1]-e.a.z)*f.f[1])/dot
   if(t<0||t>=e.len)continue
   const u=(e.a.x+t*e.dx-line[0])*f.r[0]+(e.a.z+t*e.dz-line[1])*f.r[1]
   if(Math.abs(u)<16)centers.push([u,e.r.w/(2*Math.abs(dot))])
  }
  if(centers.length!==2)continue
  centers.sort((a,b)=>a[0]-b[0])
  const a=centers[0][0]+centers[0][1],b=centers[1][0]-centers[1][1]
  const width=b-a
  if(width<.45)continue
  const p=f((a+b)/2,v),y=height(...p)
  const planting=Math.min(1.08,width-.34)
  g.box(p,y+.19,width-.23,.075,1.13,f.angle,0x597043)
  g.leaf(p,y+.32,planting,Math.min(.59,.5*width),planting,palette[Math.floor(g.random()*palette.length)])
 }
 const edges=facingEdges(data,f(0,55),106,b=>b.h>25)
 let signs=0
 for(const {len,at,angle,y,b} of edges.slice(0,24)){
  for(let u=1.6;u<len-1.2;u+=3.25)for(let n=0;n<Math.min(9,b.h/3-2);n++){
   const c=at(u/len,.48)
   if(g.edgeDistance(c,height(...c))<1.05)continue
   const elev=y+6.35+n*3.02
   g.box(c,elev,.68,.52,.49,angle,0xb3bab6)
   g.box(at(u/len,.74),elev,.5,.3,.045,angle,0x686f6c)
  }
  if(len<9||signs>=7)continue
  const c=at(.33,1.15)
  if(g.edgeDistance(c,height(...c))<1.1)continue
  g.box(c,y+8.2,.28,4.9,1.3,angle,0x394850)
  const signFrame=frame(...c,angle*180/Math.PI)
  g.sign(signFrame(.15,0),y+8.2,1.27,4.7,angle-Math.PI/2,
   (signs%2?['電','器','公','司']:['深','水','埗','商','場']),'#253854')
  g.sign(signFrame(-.15,0),y+8.2,1.27,4.7,angle+Math.PI/2,
   (signs++%2?['電','器','公','司']:['深','水','埗','商','場']),'#253854')
 }
}

function wongTaiSin(g,data,f){
 const edges=g.net.around(f.x-105,f.z,4).filter(e=>e.r.id===158466582)
 const shoulder=(v,offset)=>{
  const hit=g.net.nearest(...f(0,v),null,null,edges)
  if(!hit)return
  const sign=(hit.e.dx*f.f[0]+hit.e.dz*f.f[1]>0?1:-1)
  return [hit.x-hit.e.dz*sign*offset,hit.z+hit.e.dx*sign*offset]
 }
 let last
 for(let v=-8;v<154;v+=3.25){
  const p=shoulder(v,-7.2)
  if(!p||last&&Math.hypot(last[0]-p[0],last[1]-p[1])<.7)continue
  const y=height(...p)
  if(last){
   const y0=height(...last)
   span(g,last,p,(y0+y)/2+1.46,.34,2.9,0xd4cfc1)
   span(g,last,p,(y0+y)/2+3,.77,.21,0x76675e)
  }
  if(Math.round(v*4)%26===7)g.box(p,y+1.54,.4,3.08,.43,f.angle,0xa29987)
  last=p
  if(v%13<3.25){
   const bank=shoulder(v,-14.5-g.random()*7)
   if(bank)g.tree(bank,9+g.random()*6,7+g.random()*4)
   const other=shoulder(v,10+g.random()*12)
   if(other)g.tree(other,8+g.random()*6,7+g.random()*3)
  }
  for(let j=0;j<3;j++)g.hedge(shoulder(v+j*1.08,6.1),1.45,.65+g.random()*.35)
 }
}

function hoiBun(g,data,f){
 const pick=facingEdges(data,f(0,14),42,b=>b.h>=8)
 for(const {b,at,y,angle,len} of pick.slice(0,5)){
  const floors=Math.min(7,Math.floor((b.h-1.1)/3))
  if(floors<2)continue
  for(let i=0;i<Math.floor(len/1.63);i++){
   const t=(i+.5)/Math.floor(len/1.63)
   for(let j=0;j<floors;j++){
    const p=at(t,.12)
    const paneColor=j===0?0x303c3d:[0x385767,0x50738a,0x7a929d,0x475f70][Math.floor(g.random()*4)]
    g.box(p,y+2.05+j*3,1.54,j===0?3.3:2.8,.08,angle,paneColor)
    g.box(at(t-.43/Math.floor(len/1.63),.2),y+2.8+j*3,.08,2.92,.16,angle,0xb5bcb9)
   }
  }
  g.box(at(.5,.76),y+4.28,len*.81,.23,1.56,angle,0xbcc4c3)
  g.box(at(.5,.62),y+4.08,len*.68,.17,1.25,angle,0x7c8685)
  for(const t of [.18,.52,.82])g.box(at(t,.65),y+1.88,.36,3.75,.43,angle,0xadb4b1)
 }
 g.tree(f(10,-5),13,12)
 g.tree(f(24,36),13,11)
 g.tree(f(14,50),12,10)
 // The mapped two-lane road is narrow here. A flush painted refuge keeps the turning envelope clear.
 const u=14.7,v=32
 for(let i=-3;i<=3;i++){
  const p=f(u+i*.2,v+i*.46)
  g.box(p,height(...p)+.043,.43,.012,.28,f.angle-23*Math.PI/180,0xd2c3a4)
 }
}

function shingKai(g,data,f){
 // OSM way 609099609 measures 226 by 281 m. A rounded superellipse
 // retains the straighter sides and the rounded ends of the mapped shell.
 const center=[2818.56,-1352.47],y=height(...center),N=128
 const profile=[[0,.936],[4,.949],[10,.981],[18,1],[26,.998],[34,.985],
  [42,.956],[49,.91],[55,.841],[59,.735],[62,.61],[63,.54]]
 const pos=[],colors=[],tint=new T.Color()
 const blue=new T.Color(0x49789d),violet=new T.Color(0x937bac),pearl=new T.Color(0xb7aebc)
 function wall(i,[rise,radius]){
  const a=i/N*2*Math.PI,c=Math.cos(a),s=Math.sin(a)
  return [center[0]+Math.sign(c)*Math.pow(Math.abs(c),.72)*113*radius,
   y+rise+Math.sin(a*2)*1.2*Math.min(1,rise/5),
   center[1]+Math.sign(s)*Math.pow(Math.abs(s),.72)*141*radius]
 }
 function panel(a,b,c,d,tone){
  for(const p of [a,b,c,a,c,d]){pos.push(...p);colors.push(tone.r,tone.g,tone.b)}
 }
 for(let j=1;j<profile.length;j++)for(let i=0;i<N;i++){
  const a=wall(i,profile[j-1]),b=wall(i+1,profile[j-1]),c=wall(i+1,profile[j]),d=wall(i,profile[j])
  tint.copy(blue).lerp(violet,T.MathUtils.smoothstep(j,2,9))
  tint.lerp(pearl,.23+.15*Math.sin(i*.09+j*.45)).multiplyScalar(.83+g.random()*.28)
  panel(a,b,c,d,tint)
 }
 for(let i=0;i<N;i++){
  const a=wall(i,profile.at(-1)),b=wall(i+1,profile.at(-1))
  panel(a,b,[center[0],y+64,center[1]],[center[0],y+64,center[1]],pearl)
 }
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 mesh.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 mesh.computeVertexNormals()
 const finish=new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,roughness:.46,metalness:.32,
  iridescence:.58,iridescenceThicknessRange:[180,395],clearcoat:.32})
 const shell=new T.Mesh(mesh,finish)
 shell.name='Kai Tak Stadium'
 g.group.add(shell)
 for(let i=0;i<N;i++){
  const p=wall(i,[0,.95])
  const a=wall(i,[7,.955])
  g.beam([p[0],y+.35,p[2]],a,.38,.42,0xc8c4c5)
  if(i%2===0)g.box([p[0],p[2]],y+2,3,3.85,1,i/N*Math.PI*2,0x344a52)
 }
 // Large format paving on the sports-park boulevard's north footway.
 for(let i=0;i<106;i++){
  const v=-63+i*.94
  for(let j=0;j<18;j++){
   const u=-21+j*.69
   const p=f(u,v+(j%2)*.47),floor=height(...p)
   if(g.edgeDistance(p,floor)<1)continue
   g.box(p,floor+.085,.678,.043,.929,f.angle,ground[Math.floor(g.random()*ground.length)])
  }
  if(i%5!==0)continue
  const p=f(-10.2-v*.15,v),y0=height(...p)
  if(g.edgeDistance(p,y0)<1.05)continue
  g.post(p,y0+.51,.153,1.02,0xa5afaf)
  g.post(p,y0+.9,.169,.065,0xd0d5d5)
 }

}

function estateDetail(g,data,p,range,filter,tint){
 const edges=facingEdges(data,p,range,filter).filter(e=>e.len>7).slice(0,38)
 for(const {at,y,b,len,angle} of edges){
  const bays=Math.max(1,Math.round(len/3.6))
  for(let i=0;i<=bays;i++){
   const t=i/bays
   g.box(at(t,.27),y+b.h/2,.31,b.h,.57,angle,tint)
   if(i===bays)break
   for(let n=2;n<b.h-2;n+=3.08){
    const balcony=at((i+.5)/bays,.46)
    g.box(balcony,y+n,len/bays*.87,.17,.96,angle,tint)
    g.box(at((i+.5)/bays,.92),y+n+.39,len/bays*.8,.49,.07,angle,0x798083)
   }
  }
 }
}

function mukTai(g,data,f){
 for(let v=-83;v<29;v+=1.45){
  const u=v<0?-.025*v-4.4:-3.2
  g.hedge(f(u,v),1.6,.86)
  g.hedge(f(u-1,v+.3),1.45,.73)
  if(v<-8)g.hedge(f(9+v*.027,v),1.45,.64)
 }
 for(let v=52;v<149;v+=1.8){
  const u=1+.186*(v-52)-1.9
  g.hedge(f(u,v),1.6,.81)
  if(Math.round(v*10)%90===52)g.tree(f(u-4,v),6.5+g.random()*3)
 }
 estateDetail(g,data,f(0,-80),188,b=>b.h>78,0xa8aaa9)
 // Hatched paint along the narrow diverging service lane.
 for(let v=3;v<17;v+=2.1){
  const p=f(5.2+(v-3)*.28,v)
  const edge=g.net.nearest(...p)
  if(edge?.d<edge.e.r.w/2+.15)continue
  g.box(p,height(...p)+.054,1.1,.011,.13,f.angle+.52,0xe0dcd0)
 }
}

const lamTinRails=[
 [[5945.91,-159.07],[6004.44,-115.87],[6107.11,-44.55],[6203.3,24.72],[6246.75,55.56],[6290.29,91.25],[6323.98,126.03],[6353.17,162.08],[6379.73,205.74],[6393.29,222.02]],
 [[5961.69,-135.45],[5999.34,-109.67],[6102.41,-37.96],[6198.49,31.24],[6260.02,75.74],[6298.46,107.96],[6323.33,133.8],[6354.56,172.12],[6384.52,230.37]]
]

function tseungKwanO(g,data,f){
 // MTR Kwun Tong Line, OSM ways 26350504 and 261805286.
 for(const [track,line] of lamTinRails.entries()){
  const alt=p=>17.4+Math.min(9,Math.max(0,(p[1]-65)*.049))
  for(let i=1;i<line.length;i++){
   const a=line[i-1],b=line[i],len=Math.hypot(b[0]-a[0],b[1]-a[1])
   const dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len,n=Math.ceil(len/3.3)
   for(let k=0;k<n;k++){
    const p=between(a,b,k/n),q=between(a,b,(k+1)/n),m=between(p,q,.5),y=alt(m)
    const lerpSide=(point,side)=>[point[0]-dz*side,point[1]+dx*side]
    if(g.edgeDistance(m,y-1.05,1)<-.5)continue
    span(g,p,q,y-1.1,4.6,.85,0x868682)
    span(g,p,q,y-.55,3.95,.28,0x5b5750)
    for(const side of [-1,1]){
     span(g,lerpSide(p,side*.7175),lerpSide(q,side*.7175),y-.36,.072,.084,0xa7a9a3)
     span(g,lerpSide(p,side*2.13),lerpSide(q,side*2.13),y-.59,.16,.9,0xa8a69e)
    }
    if(k%7===0){
     if(g.edgeDistance(m,height(...m))>2){
      const h=y-height(...m)-1.2
      if(h>0)g.box(m,y-1.22-h/2,1.4,h,1.75,0,0x8e8c82)
     }
     const pylon=lerpSide(m,track?2:-2)
     g.post(pylon,y+2.1,.18,5.3,0x676f61)
    }
    if(m[0]>6100&&m[0]<6270&&track===1&&g.edgeDistance(m,y+4.65,.65)>.2){
     span(g,p,q,y+4.65,4.65,.3,0xa7a491)
     const wall=lerpSide(m,-2.15)
     if(k%2===0)g.post(wall,y+1.9,.14,5.1,0x787d70)
    }
   }
  }
 }
 estateDetail(g,data,[6210,6],305,b=>b.h>86,0xd5c8aa)
 for(let j=0;j<24;j++)g.tree(f(-26-j*.1,58+j*5),6+g.random()*8,6+g.random()*5)
}

function choiWan(g,data,f){
 const walls=facingEdges(data,f(0,0),118,b=>/Choi Wan Complex|Choi Wan Shopping Centre/.test(b.name??''))
 const labels=[['彩雲商場','CHOI WAN'],['麥當勞',"McDonald’s"],['惠康','wellcome'],['餐廳','CAFÉ'],['領展','LINK']]
 for(const {len,at,angle} of walls){
  if(len<7)continue
  const count=Math.max(1,Math.floor(len/5.7))
  for(let i=0;i<count;i++){
   const t=(i+.5)/count,p=at(t,2.35)
   const wide=g.edgeDistance(p,height(...p))>=.58
   const base=height(...p)+.09
   const width=len/count
   g.box(at(t,1.16),base+2.8,width-.1,5.4,.14,angle,0x2c3131)
   g.box(at(t,1.17),base+6.0,width-.1,1.1,.21,angle,0x7e7b66)
   g.box(at(t,wide?1.49:.79),base+7.13,width-.04,.52,wide?2.93:1.48,angle,0xa8a38c)
   g.box(at(i/count,wide?2.42:1.29),base+3.47,.53,6.94,.55,angle,0xc2b998)
   g.box(at(t,1.28),base+4.99,width*.82,1.06,.11,angle,[0x9d5552,0x744b4a,0x304b3d,0x927e54,0x7e3350][i%5])
   g.sign(at(t,1.36),base+4.99,width*.81,1.04,angle,labels[i%5],['#935954','#61424c','#a83841','#927e54','#7e3350'][i%5])
   g.box(at(t,.89),base+9.2,width*.78,.98,.07,angle,0x4b514a)
   for(const fraction of [-.33,-.11,.11,.33])g.box(at(t+fraction/count,1.27),base+2.47,.1,4.5,.12,angle,0x827d6e)
  }
 }
}

function footbridge(g,points,width,roof=true){
 // Fixed datum across the road. Only place columns on clear ground.
 let deck=-Infinity
 for(const [i,a] of points.entries()){
  const b=points[i+1]??a
  for(let k=0;k<=10;k++){
   const p=between(a,b,k/10),y=height(...p)
   deck=Math.max(deck,y+6.4)
   for(const e of g.net.around(...p)){
    if(e.r.tunnel||!e.r.deck)continue
    const hit=g.net.nearest(...p,null,null,[e])
    const surface=roadY(e,hit.x,hit.z)
    if(hit.d<e.r.w/2+width/2&&surface-y<6)deck=Math.max(deck,surface+6.15)
   }
  }
 }
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(len/2.6)
  const nx=(b[1]-a[1])/len,nz=(a[0]-b[0])/len
  const across=(p,d)=>[p[0]+nx*d,p[1]+nz*d]
  span(g,a,b,deck-.24,width,.52,0xadaea6)
  if(roof)span(g,a,b,deck+2.74,width+.32,.24,0xc3c5bf)
  for(const side of [-1,1]){
   const qa=across(a,side*width*.47),qb=across(b,side*width*.47)
   span(g,qa,qb,deck+.13,.16,.28,0xbfc2b9)
   span(g,qa,qb,deck+1.12,.095,.092,0x687674)
   span(g,qa,qb,deck+.65,.052,.045,0x697672)
   if(roof)span(g,qa,qb,deck+2.55,.105,.095,0x767e76)
   for(let j=0;j<=n;j++){
    const p=between(qa,qb,j/n),h=roof&&j%2===0?2.7:1.1
    g.post(p,deck+h/2,.085,h,0x727e75)
   }
  }
  for(let j=1;j<n;j+=8){
   const p=between(a,b,j/n),y=height(...p)
   if(g.edgeDistance(p,y)>1.8)g.post(p,(y+deck-.43)/2,1.25,deck-y-.43,0x93958d)
  }
 }
 for(const [i,last] of [[0,points[0]],[points.length-1,points.at(-1)]]){
  const prior=points[i?i-1:1],dx=last[0]-prior[0],dz=last[1]-prior[1],L=Math.hypot(dx,dz)
  const end=[last[0]+dx/L*13,last[1]+dz/L*13],y=height(...end)
  if([.15,.35,.55,.75,1].some(t=>g.edgeDistance(between(last,end,t),y)<1.4))continue
  for(let step=0,n=Math.ceil((deck-y)/.19);step<n;step++){
   const p=between(last,end,(step+.5)/n)
   g.box(p,mix(deck,y,step/n)-.16,width,.36,13/n+.014,-Math.atan2(dx,dz),0xaaa79a)
  }
  for(const side of [-1,1]){
   const ax=dz/L*width*.46*side,az=-dx/L*width*.46*side
   g.beam([last[0]+ax,deck+1.05,last[1]+az],[end[0]+ax,y+1.05,end[1]+az],.075,.075,0x727e75)
  }
 }
}

function yuenLong(g,data,f){
 // The upper arm connects the LRT reservation and the shopping centre.
 footbridge(g,[[-14153.94,-14911.33],[-14133.2,-14924.74],[-14117.49,-14913.13],[-14093.19,-14900.58]],3.55)
 for(let v=10;v<139;v+=9){
  g.tree(f(16+g.random()*7,v),9+g.random()*6)
  g.hedge(f(13,v),1.7,.7)
 }
 estateDetail(g,data,f(38,135),128,b=>b.h>73,0xbd9f8e)
}

function tsuenWan(g,data,f){
 footbridge(g,[[-5262.14,-6895.38],[-5303.17,-6855.49],[-5310.67,-6846.18],[-5323.87,-6812.61]],3.6)
 for(let v=12;v<154;v+=2){
  const taper=Math.max(0,v-45)*.121
  g.hedge(f(6.8+taper,v),1.42,.68)
  if(v%8===4)g.tree(f(-9+taper*.77,v),10+g.random()*6,8+g.random()*4)
  if(v%14===0)g.tree(f(-18+taper*.65,v),12+g.random()*5,9+g.random()*4)
  const p=f(-7.7+taper*.76,v)
  if(g.edgeDistance(p,height(...p))>.85)
   g.box(p,height(...p)+.042,1.58,.063,1.91,f.angle-.12,0x9f6953)
 }
}

function signal(g,f,u,v,side){
 const p=f(u,v),y=height(...p)
 if(g.edgeDistance(p,y)<-.58)return
 g.post(p,y+1.39,.135,2.78,0x707777)
 g.box(p,y+2.72,.29,.9,.23,f.angle,0x272b2a)
 for(let i=0;i<3;i++)
  g.box(f(u,v-side*.139),y+2.99-i*.244,.146,.14,.078,f.angle,i===0?0xda3738:0x333a30)
}

function sheungYee(g,data,f){
 const paint=0xe7af36
 for(const [ulo,uhi,v,heading] of [[-6.15,6.15,2.95,0],[-7.48,-1.1,23,0],[1.95,11.54,23.4,0]]){
  for(let u=ulo;u<=uhi;u+=1.15){
   const p=f(u,v)
   const e=g.net.nearest(...p,null,e=>!e.r.deck&&e.r.en==='Sheung Yee Road')
   if(!e||e.d>e.e.r.w/2-.2)continue
   g.box(p,height(...p)+.053,.46,.024,3.35,f.angle+heading,paint)
  }
 }
 const refuge=f(.71,24.65)
 g.box(refuge,height(...refuge)+.105,1.73,.16,3.55,f.angle,0xa9a294)
 for(const [u,v,side] of [[.72,25.6,1],[-8.4,22.7,1],[12.4,22.4,1],[-7.13,1.5,-1],[8.1,2.5,-1]])signal(g,f,u,v,side)
 keepLeft(g,f,.72,24.0,height(...refuge)+.18)
 for(const u of [-.01,1.48]){
  for(let v=25.3;v<33.3;v+=1.62)g.post(f(u,v),height(...f(u,v))+.51,.061,1.02,0x86908d)
  for(const rise of [.53,.97]){
   const a=f(u,25.3),b=f(u,33.45)
   g.beam(coords(a,height(...a)+rise),coords(b,height(...b)+rise),.062,.062,0x86908d)
  }
 }
}

function fuelStation(g,x,z,heading,brand){
 const f=frame(x,z,heading),y=height(x,z)
 const colors=brand==='Esso'?[0xc3282d,0xf1f0eb]:[0xd73832,0xe5bc2e]
 // The site outline is OSM way 1568673944 or 1568673943.
 const w=18,d=8
 g.box(f(0,0),y+.046,w+3,.075,d+4,f.angle,0xa3a4a0)
 g.box(f(0,0),y+4.93,w,.42,d,f.angle,0xece9e1)
 g.box(f(0,0),y+5.22,w,.17,d,f.angle,colors[0])
 g.box(f(0,0),y+4.74,w,.18,d,f.angle,colors[1])
 for(const u of [-6,0,6]){
  const p=f(u,0)
  g.box(p,y+2.27,.34,4.54,.36,f.angle,0xd6d4cd)
  g.box(f(u+.62,.29),y+.64,.56,1.28,.53,f.angle,colors[1])
  g.box(f(u+.62,.57),y+.93,.42,.37,.045,f.angle,0x58666a)
 }
 for(const [side,angle] of [[1,Math.PI],[-1,0]])
  g.sign(f(0,side*(d/2+.03)),y+4.96,3.2,.41,f.angle+angle,[brand],'#f4f1ea','#ae2527')
 const p=f(-8.1,-6.1)
 if(g.edgeDistance(p,height(...p))>.6){
  const floor=height(...p)
  g.post(p,floor+3.1,.26,6.2,0x78848c)
  g.box(p,floor+4.82,2.19,2.88,.33,f.angle,0x1c5076)
  g.sign(f(-8.1,-6.29),floor+5.77,2.15,.76,f.angle,[brand],'#f4eee4','#b93b31')
  g.sign(f(-8.1,-6.29),floor+4.51,2.12,1.6,f.angle,['Synergy','汽油  Diesel'],'#1f477c')
 }
}

function kaiFuk(g,data,f){
 const lane=g.net.nearest(...f(-2.4,52),null,e=>e.r.id===-1000197)
 if(lane){
  const a=frame(lane.x,lane.z,lane.e.ang*180/Math.PI)
  const dir=a.f[0]*f.f[0]+a.f[1]*f.f[1]
  const gantry=dir<0?frame(lane.x,lane.z,lane.e.ang*180/Math.PI+180):a
  const y=roadY(lane.e,lane.x,lane.z)
  let head=8.4
  for(const e of g.net.around(lane.x,lane.z)){
   if(e.r.id===lane.e.r.id||!e.r.deck)continue
   const h=g.net.nearest(...gantry(3.6,0),null,null,[e])
   if(h.d>e.r.w/2+1.1)continue
   const ceiling=roadY(e,h.x,h.z)-y-1.25
   if(ceiling>4)head=Math.min(head,ceiling)
  }
  if(head>6.35){
   for(const u of [-6.42,6.42]){
    const p=gantry(u,0)
    if(g.edgeDistance(p,y)>.65){
     g.box(p,y+(head-.4)/2,.28,head-.4,.36,gantry.angle,0x888d88)
     g.box(p,y+.33,.53,.66,.48,gantry.angle,0xa4a69e)
    }
   }
   g.box(gantry(0,0),y+head-1.11,12.83,.66,.47,gantry.angle,0x737c7a)
   g.box(gantry(0,0),y+head-.24,8.25,1.08,.52,gantry.angle,0x232a2b)
   g.sign(gantry(0,-.273),y+head-.24,8.2,1.04,gantry.angle,['GIVE WAY TO BUS','請讓巴士'],'#252529','#f8eeee',true)
   for(const u of [-3.35,0,3.35]){
    g.box(gantry(u,-.242),y+head-1.12,1.17,.56,.24,gantry.angle,0x252c2c)
    g.sign(gantry(u,-.386),y+head-1.1,1.1,.51,gantry.angle,['↓'],'#1c2324','#65ff9e',true)
   }
  }
  for(let v=12;v<100;v+=1.35){
   const p=f(6.31-v*.05,v)
   const yr=roadY(lane.e,...p,8)
   g.hedge(p,1.18,.54,yr)
  }
 }
 fuelStation(g,3676,-1257,132,'Esso')
 fuelStation(g,3638,-1287,132,'Shell')
}

export function kowloonDetails(world,net,data){
 const sites=[
  ['Cheung Sha Wan Road market frontage',frame(-676.7,-2191.6,313),cheungShaWan,325],
  ['Wong Tai Sin Road temple verge',frame(2310.9,-3710.6,269),wongTaiSin,345],
  ['Hoi Bun Road industrial frontage',frame(5030.6,-109.3,302),hoiBun,235],
  ['Kai Tak Sports Park and Shing Kai Road',frame(3152.9,-1685.4,80),shingKai,950],
  ['Muk Tai Street estate verge',frame(3006.7,-1660.6,150),mukTai,375],
  ['Lam Tin rail corridor and estate frontage',frame(6262,35.4,216),tseungKwanO,620],
  ['Choi Wan Estate commercial arcade',frame(4589.2,-2603.9,132),choiWan,280],
  ['Long Yat Road Light Rail footbridges',frame(-14203.4,-14889.9,64),yuenLong,365],
  ['Castle Peak Road Tsuen Wan footbridge',frame(-5351.4,-6938.7,130),tsuenWan,390],
  ['Sheung Yee Road pedestrian crossing',frame(4031.3,-1023.3,84),sheungYee,250],
  ['Kai Fuk Road lane control and fuel forecourt',frame(3659.9,-1212.8,318),kaiFuk,350]
 ].map(([name,site,build,range])=>({name,site,build,range,group:null}))
 return (x,z)=>{
  for(const item of sites){
   const {name,site,build,range}=item
   const active=Math.hypot(x-site.x,z-site.z)<range
   if(active&&!item.group){
    const group=new T.Group()
    group.name=name
    const batch=details(group,net)
    build(batch,data,site)
    item.updateTrees=batch.finish()
    item.group=group
    world.add(group)
   }
   if(item.group)item.group.visible=active
   if(active)item.updateTrees?.(x,z)
  }
 }
}
