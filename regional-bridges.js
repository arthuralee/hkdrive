import * as T from 'three'

// Pylon coordinates and tagged heights come from the bridge:support and tower
// features in the road extract. Ting Kau uses approximate pylon heights.
const bridges=[
 {name:'Tsing Ma Bridge',type:'suspension',top:206,pylons:[
  [[-9227.24,-4770.38],[-9216.68,-4729.54]],
  [[-10549.74,-4375.49],[-10539.74,-4338.53]],
 ]},
 {name:'Stonecutters Bridge',type:'single',top:295,pylons:[
  [[-4908.33,-1420.72]],[[-5693.44,-2068.96]],
 ]},
 {name:'Kap Shui Mun Bridge',type:'paired',top:150,pylons:[
  [[-11970.54,-3684.41],[-11948.09,-3656.08]],
  [[-11611.87,-3890.52],[-11632.87,-3918.75]],
 ]},
 {name:'Ting Kau Bridge',type:'single',tops:[162,194,173],pylons:[
  [[-9083.79,-5553.85]],[[-9293.83,-5979.08]],[[-9489.60,-6375.42]],
 ]},
]

const concrete=0xa8aaa7
const cap=0xc5c8c8
const mainCable=0x67787a
const stayCable=0x819196
const up=new T.Vector3(0,1,0)
const mix=(a,b,t)=>a+(b-a)*t

function deckAxis(roads){
 const lines=roads.filter(r=>r.p.length>1&&r.y?.length===r.p.length)
 let origin,dx=0,dz=0,length=0
 for(const road of lines){
  const a=road.p[0],b=road.p.at(-1),d=Math.hypot(b[0]-a[0],b[1]-a[1])
  if(d<=length)continue
  origin=a
  dx=(b[0]-a[0])/d
  dz=(b[1]-a[1])/d
  length=d
 }
 if(!length)return null
 const track=([x,z])=>(x-origin[0])*dx+(z-origin[1])*dz
 const offset=([x,z])=>(z-origin[1])*dx-(x-origin[0])*dz
 const point=(along,y,across)=>new T.Vector3(origin[0]+along*dx-across*dz,y,origin[1]+along*dz+across*dx)
 const segments=[]
 let min=Infinity,max=-Infinity
 for(const road of lines){
  for(let i=1;i<road.p.length;i++){
   const a=road.p[i-1],b=road.p[i]
   const start=track(a),end=track(b)
   if(Math.abs(start-end)<.05||!Number.isFinite(road.y[i-1]+road.y[i]))continue
   min=Math.min(min,start,end)
   max=Math.max(max,start,end)
   segments.push({start,end,left:offset(a),right:offset(b),from:road.y[i-1],to:road.y[i],half:road.w/2})
  }
 }
 if(!segments.length)return null
 function section(along){
  let nearest=null,miss=Infinity,y=0,count=0,low=Infinity,high=-Infinity
  const directions=[null,null]
  for(const s of segments){
   const t=(along-s.start)/(s.end-s.start),q=T.MathUtils.clamp(t,0,1)
   const across=mix(s.left,s.right,q),h=mix(s.from,s.to,q)
   const gap=Math.abs(t-q)*Math.abs(s.end-s.start)
   if(gap<miss){nearest={y:h,low:across-s.half,high:across+s.half};miss=gap}
   const direction=s.end>s.start?1:0
   if(!directions[direction]||gap<directions[direction].gap){
    directions[direction]={across,half:s.half,gap}
   }
   if(t<0||t>1)continue
   y+=h
   count++
   low=Math.min(low,across-s.half)
   high=Math.max(high,across+s.half)
  }
  const result=count?{y:y/count,low,high}:nearest
  if(directions.every(Boolean)){
   const [left,right]=directions.sort((a,b)=>a.across-b.across)
   result.median=(left.across+left.half+right.across-right.half)/2
   result.clearance=right.across-right.half-left.across-left.half
  }
  return result
 }
 return {track,offset,point,min,max,section,angle:Math.atan2(dx,dz)}
}

export function regionalBridges(world,roads){
 const dummy=new T.Object3D(),boxes=[],tubes=[]
 function piece(a,b,width,depth,color,parts){
  const direction=b.clone().sub(a),length=direction.length()
  if(length<.04)return
  dummy.position.copy(a).lerp(b,.5)
  dummy.quaternion.setFromUnitVectors(up,direction.divideScalar(length))
  dummy.scale.set(width,length,depth)
  dummy.updateMatrix()
  parts.push([dummy.matrix.clone(),color])
 }
 function cable(a,b,diameter,color=stayCable){
  piece(a,b,diameter,diameter,color,tubes)
 }
 for(const model of bridges){
  const axis=deckAxis(roads.filter(r=>r.en===model.name&&r.kind==='motorway'))
  if(!axis)continue
  const {track,offset,point,min,max,section}=axis
  const paired=model.type!=='single'
  const large=model.type==='suspension'
  const towers=model.pylons.map((locations,i)=>{
   const along=locations.reduce((sum,p)=>sum+track(p),0)/locations.length
   const deck=section(along),legs=locations.map(offset).sort((a,b)=>a-b)
   // Center single pylons in the physical gap between the two fitted decks.
   // The Ting Kau support features have documented imagery offsets.
   if(!paired&&deck.median!==undefined)legs[0]=deck.median
   return {along,top:model.tops?.[i]??model.top,legs,deck:deck.y,clearance:deck.clearance}
  }).sort((a,b)=>a.along-b.along)
  for(const {along,top,legs,deck,clearance} of towers){
   for(const across of legs){
    const base=-1 // Extend the foundations below water, even where the DTM includes the deck.
    const profile=paired?[
     [base,large?8.5:7],[deck-5,large?6.7:5.6],[top-4,large?5.8:4.7],[top,large?6.4:5.1],
    ]:[
     [base,14],[deck-8,10.2],[deck+7,8.5],[top-50,7.2],[top-2,5.6],[top,5.6],
    ]
    for(let i=1;i<profile.length;i++){
     const [lo,a]=profile[i-1],[hi,b]=profile[i]
     if(hi<=lo)continue
     const width=(a+b)/2
     const w=!paired&&lo<=deck+2&&hi>=deck-2&&Number.isFinite(clearance)
      ? Math.min(width,Math.max(1,clearance-1.25)) : width
     if(paired){
      dummy.position.copy(point(along,(lo+hi)/2,across))
      dummy.rotation.set(0,axis.angle,0)
      dummy.scale.set(w,hi-lo,w*1.18)
      dummy.updateMatrix()
      boxes.push([dummy.matrix.clone(),i===profile.length-1?cap:concrete])
     }else{
      cable(point(along,lo,across),point(along,hi,across),w,i>=profile.length-2?cap:concrete)
     }
    }
   }
   if(paired){
    for(const [y,w] of [[deck-9,5],[deck+25,6],[top-18,5]]){
     piece(point(along,y,legs[0]),point(along,y,legs[1]),w,w,concrete,boxes)
    }
   }
  }
  if(large){
   const [a,b]=towers,central=(a.along+b.along)/2
   for(const side of [0,1]){
    const start=min+10,end=max-10
    const edge=side===0?'low':'high',direction=side===0?-1:1
    const anchor=along=>section(along)[edge]+direction*1.15
    const middle=Math.max(section(central).y+11,(a.top+b.top)/2-128)
    const spans=[
     [start,a.along,section(start).y+2,a.top+1,anchor(start),a.legs[side],18],
     [a.along,b.along,a.top+1,b.top+1,a.legs[side],b.legs[side],(a.top+b.top)/2+1-middle],
     [b.along,end,b.top+1,section(end).y+2,b.legs[side],anchor(end),18],
    ]
    for(const [lo,hi,ya,yb,sa,sb,sag] of spans){
     if(hi<=lo)continue
     const count=Math.ceil((hi-lo)/18)
     let last=point(lo,ya,sa)
     for(let i=1;i<=count;i++){
      const t=i/count,along=mix(lo,hi,t),y=mix(ya,yb,t)-4*sag*t*(1-t)
      const node=point(along,y,mix(sa,sb,t))
      cable(last,node,1.2,mainCable)
      const deck=section(along).y
      if(i<count&&y>deck+2)cable(node,point(along,deck-.45,anchor(along)),.19)
      last=node
     }
    }
   }
  }else{
   for(const [j,tower] of towers.entries()){
    for(const direction of [-1,1]){
     const neighbour=towers[j+direction]
     const limit=neighbour?(tower.along+neighbour.along)/2:(direction<0?min+5:max-5)
     const span=Math.abs(limit-tower.along)
     const count=Math.min(19,Math.floor(span/12))
     for(let i=1;i<=count;i++){
      const t=i/(count+1)
      const along=mix(tower.along,limit,.085+.88*t)
      const {low,high,y}=section(along)
      for(const side of [-1,1]){
       const across=tower.legs[paired&&side>0?1:0]
       const edge=side<0?low-1:high+1
       const attachment=tower.top-8-(1-t)*(paired?37:63)
       cable(point(tower.along,attachment,across),point(along,y-.45,edge),paired?.27:.36)
      }
     }
    }
   }
  }
 }
 const meshes=[]
 for(const [geometry,parts,name] of [
  [()=>new T.BoxGeometry(),boxes,'Regional bridge crossbeams and paired pylons'],
  [()=>new T.CylinderGeometry(.5,.5,1,8),tubes,'Regional bridge stays and single pylons'],
 ]){
  if(!parts.length)continue
  const mesh=new T.InstancedMesh(geometry(),new T.MeshLambertMaterial(),parts.length)
  const color=new T.Color()
  parts.forEach(([matrix,tint],i)=>{
   mesh.setMatrixAt(i,matrix)
   mesh.setColorAt(i,color.setHex(tint))
  })
  mesh.name=name
  mesh.receiveShadow=true
  world.add(mesh)
  meshes.push(mesh)
 }
 return meshes
}
