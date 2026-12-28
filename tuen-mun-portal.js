import * as T from 'three'
import {aberdeenAlignment} from './aberdeen.js'

export function tuenMunCutting(roads){
  const incoming=roads.find(r=>r.id===888688804)
  const outgoing=roads.find(r=>r.id===888688803)
  const entrance=incoming&&aberdeenAlignment(incoming).portals.find(p=>p.approach===888702297)
  const exit=outgoing&&aberdeenAlignment(outgoing).portals.find(p=>p.approach===888702300)
  const approach=roads.find(r=>r.id===888702300)
  if(!entrance||!exit||!approach)return

  let group
  return {
    hasMouth:({x,z})=>[entrance,exit].some(p=>Math.hypot(p.x-x,p.z-z)<.1),
    update(scene,player){
      const nearby=Math.hypot(entrance.x-player.x,entrance.z-player.z)<170
      if(nearby&&!group){
        group=buildCutting(entrance,exit,incoming,outgoing,approach)
        scene.add(group)
      }
      if(group)group.visible=nearby
    }
  }
}

function buildCutting(entrance,exit,incoming,outgoing,approach){
  const group=new T.Group()
  group.name='Tuen Mun paired portal and retaining walls'
  group.position.set(entrance.x,entrance.y,entrance.z)
  group.rotation.y=Math.atan2(-entrance.dx,-entrance.dz)

  const concrete=new T.MeshLambertMaterial({color:0xc3c0b0})
  const panel=new T.MeshLambertMaterial({color:0xb7b5a6})
  const soffit=new T.MeshLambertMaterial({color:0x858579})
  const returnWall=new T.MeshLambertMaterial({color:0xa8a698,side:T.DoubleSide})
  const face=new T.MeshLambertMaterial({color:0xbcb9a9,side:T.DoubleSide})
  const joint=new T.LineBasicMaterial({color:0x8d8c80})
  const farOffset=(exit.z-entrance.z)*entrance.dx-(exit.x-entrance.x)*entrance.dz
  const left=-incoming.w/2-.99
  const medianLeft=-left
  const medianRight=farOffset-approach.w/2-.57
  const right=farOffset+approach.w/2+.57
  const front=2.04

  function slab(name,x0,x1,y0,y1,z0,z1,material){
    const mesh=new T.Mesh(new T.BoxGeometry(x1-x0,y1-y0,z1-z0),material)
    mesh.name=name
    mesh.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)
    mesh.userData.solid=true
    group.add(mesh)
  }
  function seams(points){
    group.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(points.map(p=>new T.Vector3(...p))),joint))
  }
  function wall(name,stations,side,material){
    const vertices=[]
    const quad=(a,b,c,d)=>vertices.push(...a,...b,...c,...a,...c,...d)
    const section=([z,x,top])=>[[x,-.25,z],[x,top,z],[x+side*.78,-.25,z],[x+side*.78,top,z]]
    for(let i=1;i<stations.length;i++){
      const [a,b,c,d]=section(stations[i-1]),[A,B,C,D]=section(stations[i])
      quad(a,A,B,b)
      quad(c,d,D,C)
      quad(b,B,D,d)
      if(i===1)quad(a,b,d,c)
      if(i===stations.length-1)quad(A,C,D,B)
    }
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    geometry.computeVertexNormals()
    const mesh=new T.Mesh(geometry,material)
    mesh.name=name
    mesh.userData.solid=true
    group.add(mesh)
  }
  function wing(name,x,side,length,flare,top){
    const stations=[]
    for(let z=front;z<length;z+=6.5){
      const f=(z-front)/(length-front)
      stations.push([z,x+flare*f,9.75+(top-9.75)*f])
    }
    stations.push([length,x+flare,top])
    wall(name,stations,side,face)
    const lines=[]
    for(let i=1;i<stations.length;i++){
      const [z,x,h]=stations[i], [lastZ,lastX,lastH]=stations[i-1]
      const inset=side*.014
      for(const y of [2.1,4.45,6.9]){
        lines.push([lastX-inset,Math.min(y,lastH-.1),lastZ],[x-inset,Math.min(y,h-.1),z])
      }
      lines.push([x-inset,.17,z],[x-inset,h-.08,z])
    }
    seams(lines)
  }

  // Recess the individual linings behind one continuous fascia. All lower
  // concrete stays outside the surveyed approach pavement, including the
  // wider outgoing carriageway at the real portal seam.
  slab('Portal lintel',left-.78,right+.78,5.34,9.83,-1.4,front,concrete)
  slab('Central pier',medianLeft,medianRight,-.25,5.45,-5.4,front,panel)
  slab('Retaining wall return',left-.78,left,-.25,5.45,-20.7,front,panel)
  slab('Retaining wall return',right,right+.78,-.25,5.45,-20.7,front,panel)
  slab('Covered portal apron',left-.78,right+.78,5.37,7.65,-20.7,-1.35,soffit)
  wall('Inbound opening liner',[[-9,medianLeft,5.46],[-5.4,medianLeft,5.46]],1,returnWall)
  wall('Outbound opening liner',[[-10,farOffset-outgoing.w/2-.85,5.46],[-5.4,medianRight,5.46]],-1,returnWall)
  wall('Outbound opening liner',[[-10,farOffset+outgoing.w/2+.85,5.46],[-1.4,right,5.46]],1,returnWall)
  wing('Inbound retaining wall',left,-1,83,-3.65,10.8)
  wing('Outbound retaining wall',right,1,75,-1.35,8.85)

  const frontJoint=front+.015
  const lines=[]
  for(const y of [6.12,7.1,8.07,8.8]){
    lines.push([left,y,frontJoint],[right,y,frontJoint])
  }
  for(const x of [left+3.7,medianLeft+.9,medianRight-1.05,right-3.8]){
    lines.push([x,5.38,frontJoint],[x,9.82,frontJoint])
  }
  seams(lines)

  function sign(x,y,w,h,draw){
    const canvas=document.createElement('canvas')
    canvas.width=896
    canvas.height=192
    draw(canvas.getContext('2d'),canvas.width,canvas.height)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}))
    mesh.position.set(x,y,front+.037)
    group.add(mesh)
  }
  sign((left+right)/2,7.78,11,1.52,(c,w,h)=>{
    c.fillStyle='#282c29'
    c.textAlign='center'
    c.font='bold 79px sans-serif'
    c.fillText(incoming.zh,w/2,h*.47)
    c.font='bold 48px Arial'
    c.fillText(incoming.en.toUpperCase(),w/2,h*.78)
  })
  function signals(center,road,open){
    const width=road.w-.13
    sign(center,5.27,width,.88,(c,w,h)=>{
      for(let lane=0;lane<road.lanes;lane++){
        const x=w*(lane+.5)/road.lanes,box=w/road.lanes*.46
        c.fillStyle='#252929'
        c.fillRect(x-box/2,10,box,h-20)
        c.fillStyle=open?'#6ae58a':'#ef7c73'
        c.font='bold 132px sans-serif'
        c.textAlign='center'
        c.fillText(open?'↓':'×',x,h*.74)
      }
    })
  }
  signals(0,incoming,true)
  signals(farOffset,approach,false)
  return group
}
