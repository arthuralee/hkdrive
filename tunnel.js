import * as T from 'three'
import {boreHeight} from './bore.js'
import {aberdeenTubes} from './aberdeen-render.js'

// The road's XZ survey stays in the navigation network. Hide the surface layer
// in the covered section so that grade-separated streets cannot intrude.
export function crossing(scene,data){
 const group=new T.Group(),mouths=new T.Group()
 scene.add(group,mouths)
 const hillside=aberdeenTubes(scene,data)
 const box=new T.BoxGeometry(),matrix=new T.Matrix4(),quaternion=new T.Quaternion(),up=new T.Vector3(0,1,0)
 const buckets=new Map()
 function beam(root,x,y,z,w,h,l,ang,color,rise=0){
  quaternion.setFromAxisAngle(up,-ang)
  matrix.compose(new T.Vector3(x,y,z),quaternion,new T.Vector3(w,h,l))
  // Local +Z points back along the centerline. Shear the box so its walls
  // stay vertical and its long edges follow the road grade.
  matrix.elements[9]=rise
  let id=root.id+':'+Math.floor(z/135)
  if(!buckets.has(id))buckets.set(id,{root,items:[]})
  buckets.get(id).items.push([matrix.clone(),color])
 }
 function banner(x,z,a,y){
  const c=document.createElement('canvas');c.width=1024;c.height=192
  let ctx=c.getContext('2d');ctx.fillStyle='#d6d1bd';ctx.fillRect(0,0,1024,192)
  ctx.fillStyle='#252924';ctx.font='bold 60px Arial';ctx.textAlign='center'
  ctx.fillText('CROSS-HARBOUR TUNNEL',512,75,980);ctx.font='bold 56px sans-serif';ctx.fillText('海 底 隧 道',512,153)
  let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
  const sign=new T.Mesh(new T.PlaneGeometry(9.4,1.76),new T.MeshBasicMaterial({map:tex}))
  sign.position.set(x,y+6.5,z);sign.rotation.y=-a;mouths.add(sign)
  for(let k of [-1,1]){
   const X=x+k*1.8*Math.cos(a),Z=z+k*1.8*Math.sin(a)
   beam(mouths,X,y+5.15,Z,.92,.74,.13,a,0x06150e)
   const shape=new T.Shape;shape.moveTo(-.075,.28);shape.lineTo(.075,.28);shape.lineTo(.075,.01);shape.lineTo(.27,.01);shape.lineTo(0,-.28);shape.lineTo(-.27,.01);shape.lineTo(-.075,.01)
   let m=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:0x4aff85,side:T.DoubleSide}));m.rotation.y=-a;m.position.set(X-.095*Math.sin(a),y+5.15,Z+.095*Math.cos(a));mouths.add(m)
  }
 }
 const harbour=data.roads.filter(r=>r.tunnel&&!r.bore),harbourJoins=new Map()
 for(const r of harbour)for(const p of [r.p[0],r.p.at(-1)]){
  harbourJoins.set(p.join(),Math.max(harbourJoins.get(p.join())||0,r.w))
 }
 for(const r of harbour){
  for(let i=1;i<r.p.length;i++){
   let [x,z]=r.p[i-1],[X,Z]=r.p[i],len=Math.hypot(X-x,Z-z),dx=(X-x)/len,dz=(Z-z)/len,a=Math.atan2(dx,-dz)
   const width=r.w,from=harbourJoins.get(r.p[0].join()),to=harbourJoins.get(r.p.at(-1).join())
   const prior=r.p.slice(1,i).reduce((sum,p,j)=>sum+Math.hypot(p[0]-r.p[j][0],p[1]-r.p[j][1]),0)
   const following=r.p.slice(i+1).reduce((sum,p,j)=>sum+Math.hypot(p[0]-r.p[i+j][0],p[1]-r.p[i+j][1]),0)
   const halfAt=t=>.68+Math.max(width,width+(from-width)*Math.max(0,1-(prior+t)/48),width+(to-width)*Math.max(0,1-(following+len-t)/48))/2
   const floor=station=>boreHeight(x+dx*station,z+dz*station)-.155
   const elevations=new Map()
   function elevation(station){
    if(!elevations.has(station))elevations.set(station,floor(station))
    return elevations.get(station)
   }
   function piece(offset,y,station,w,h,depth,color,root=group){
    const start=elevation(station-depth/2),end=elevation(station+depth/2)
    beam(root,x+dx*station-dz*offset,y+(start+end)/2,z+dz*station+dx*offset,w,h,depth,a,color,start-end)
   }
   const n=Math.max(1,Math.ceil(len/12))
   for(let j=0;j<n;j++){
    let l=len/n,t=(j+.5)*l,base=0x605951
    const half=Math.max(halfAt(t-l/2),halfAt(t+l/2))
    piece(0,.14,t,half*2,.12,l+.12,base)
    piece(0,5.76,t,half*2+.6,.36,l+.55,0x262727)
    for(let side of [-1,1]){
     piece(half*side,2.9,t,.27,5.73,l+.6,0xc9b898)
     piece((half-.14)*side,.78,t,.16,1.16,l+.1,0x736d5e)
     piece((half-.25)*side,.42,t,.23,.38,l+.1,0x373837)
     piece((half-.29)*side,1.33,t,.08,.12,l+.15,0xd7bf7d)
     piece((half-.16)*side,3.6,t,.05,4,.045,0x8b806e)
     for(let y=1.9;y<5.4;y+=.58)piece((half-.141)*side,y,t,.02,.015,l+.06,0xa59880)
     piece((half-.18)*side,5.15,t,.1,.22,l+.15,0x837965)
     piece((half-.24)*side,5.27,t,.16,.045,l+.1,0xffe6b8)
     piece((half-.24)*side,.93,t,.06,.042,l+.13,0x494941)
     piece((half-.55)*side,.21,t,.12,.012,l+.08,0xf9e4bd)
     piece(side*2.35,5.52,t,.22,.09,l*.46,0xffedbe)
     piece(side*.09,.213,t,.103,.017,l+.08,0xfff2cc)
     if(j%4===0){
      piece((half-.23)*side,2.52,t,.09,1.16,.73,side<0?0xa7442d:0x166852)
      piece((half-.29)*side,2.85,t,.04,.28,.47,0xfff6df)
      piece((half-.29)*side,2.39,t,.05,.08,.33,0x373633)
     }
    }
    piece(0,5.49,t,.23,.12,l*.96,0xf3fbff)
   }
   if(z<1100&&dz>0||z>2900&&dz<0){
    const half=halfAt(0)
    banner(x-dx*20.54,z-dz*20.54,a,floor(-20.54))
    piece(0,6.52,-20,half*2+1.8,1.87,.95,0xc7c4b6,mouths)
    for(let side of [-1,1]){
     for(let pos=0;pos>=-20;pos-=5)piece(side*(half+.43),3.6,pos,.9,pos===0||pos===-20?7.3:5.1,.86,0xbcb7a6,mouths)
     for(let i=0;i<6;i++)piece(side*half,1.1,-i*2.5,.4,2.1,2.56,0x99958a,mouths)
    }
    piece(0,6.52,.41,half*2+1.8,1.87,1.28,0xc7c4b6,mouths)
    for(let i=1;i<5;i++)piece(0,5.95,-i*5,half*2+1.6,.44,.8,0x9d9f99,mouths)
   }
  }
 }
 const mat=new T.MeshBasicMaterial()
 for(let {root,items} of buckets.values()){
  const batch=new T.InstancedMesh(box,mat,items.length)
  items.forEach(([m,c],i)=>{batch.setMatrixAt(i,m);batch.setColorAt(i,new T.Color(c))})
  batch.userData.solid=true
  batch.userData.bore=true
  root.add(batch)
 }
 return (p,n,world,traffic)=>{
  const under=!!n?.e.r.tunnel
  const active=n?.e.r.bore
  const selected=hillside.get(active)
  const core=selected?.restored?selected.portals.every(({x,z})=>Math.hypot(p.x-x,p.z-z)>16):
   under&&!active&&p.z>1119&&p.z<2891
  world.visible=!core
  group.visible=under||n?.e.r.en==='Cross-Harbour Tunnel'||(Math.abs(p.x-1090)<13&&Math.abs(p.z-1092)<50)||(Math.abs(p.x-1330)<16&&Math.abs(p.z-2917)<50)
  for(const [id,{tube,mouths,portals,restored}] of hillside){
   tube.visible=id===active||(!core&&portals.some(({x,z})=>Math.hypot(p.x-x,p.z-z)<(restored?85:170)))
   mouths.visible=tube.visible
   if(tube.visible){
    for(const mesh of tube.children)if(mesh.userData.concealed)mesh.visible=id===active
    for(const portal of mouths.children)for(const mesh of portal.children)if(mesh.userData.concealed)mesh.visible=id===active
   }
  }
  for(let q of traffic.cars){
   q.model.visible=q.e.r.bore?hillside.get(q.e.r.bore).tube.visible:
    q.e.r.tunnel?group.visible:!core
  }
  return under
 }
}
