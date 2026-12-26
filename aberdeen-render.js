import * as T from 'three'
import {aberdeenAlignment} from './aberdeen.js'
import {height} from './elevation.js'

export function aberdeenTubes(scene,data){
 const roots=new Map(),material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const color=new T.Color(),surface=new Map()
 // Keep tunnel structure clear of street and viaduct travel envelopes.
 // Conflicting panels remain visible and solid from the tunnel side.
 const tileSize=24,streetKey=(x,z)=>x+':'+z
 for(const r of data.roads){
  if(r.tunnel)continue
  for(let i=1;i<r.p.length;i++){
   const [x,z]=r.p[i-1],[ax,az]=r.p[i],length=Math.hypot(ax-x,az-z)
   if(!length)continue
   const dx=(ax-x)/length,dz=(az-z)/length,half=r.w/2+.2
   const e={r,i,x,z,dx,dz,length,half}
   for(let X=Math.floor((Math.min(x,ax)-half)/tileSize);X<=Math.floor((Math.max(x,ax)+half)/tileSize);X++){
    for(let Z=Math.floor((Math.min(z,az)-half)/tileSize);Z<=Math.floor((Math.max(z,az)+half)/tileSize);Z++){
     const key=streetKey(X,Z)
     if(!surface.has(key))surface.set(key,[])
     surface.get(key).push(e)
    }
   }
  }
 }
 function crossesStreet([x,y,z]){
  for(const e of surface.get(streetKey(Math.floor(x/tileSize),Math.floor(z/tileSize)))||[]){
   const t=(x-e.x)*e.dx+(z-e.z)*e.dz
   // A car's front and rear extend beyond the final road vertex.
   // Give a turning vehicle room on the street side of a portal.
   if(t< -2.65||t>e.length+2.65)continue
   if(Math.abs((x-e.x)*e.dz-(z-e.z)*e.dx)>e.half)continue
   const ground=height(x,z)
   const level=e.r.deck?Math.max(ground,e.r.y[e.i-1]+Math.max(0,Math.min(1,t/e.length))*(e.r.y[e.i]-e.r.y[e.i-1])):ground
   if(y>=level-.06&&y<level+4.55)return true
  }
  return false
 }
 // The two carriageways at Austin Road West share a narrow divider.
 const width=r=>r.w/2+(r.en==='Austin Road West'?.34:.64)
 const ways=data.roads.filter(r=>r.bore)
 const approaches=new Map(data.roads.filter(r=>!r.tunnel).map(r=>[r.id,r.w]))
 // At Lam Tin and Sai Wan Ho the approach carries an extra lane.
 // Start the taper at the outside width so the portal has room for piers.
 const apron=p=>p&&approaches.get(p.approach)/2+.64||0
 const joins=new Map(),cells=new Map()
 const cell=(x,z,bore)=>bore+':'+Math.floor(x/28)+':'+Math.floor(z/28)
 for(const road of ways.filter(r=>r.restoredTunnel)){
  const alignment=aberdeenAlignment(road)
  for(const e of alignment.segments){
   const key=cell(e.x+e.dx*e.len/2,e.z+e.dz*e.len/2,road.bore)
   if(!cells.has(key))cells.set(key,[])
   cells.get(key).push({road,e,alignment})
  }
  for(const p of [road.p[0],road.p.at(-1)]){
   const key=road.bore+':'+p
   if(!joins.has(key))joins.set(key,[])
   joins.get(key).push(road)
  }
 }
 for(const road of ways){
  const {segments,portals,elevation}=aberdeenAlignment(road)
  if(!roots.has(road.bore)){
   const tube=new T.Group(),mouths=new T.Group()
   tube.name=road.bore
   scene.add(tube,mouths)
   roots.set(road.bore,{tube,mouths,portals:[],restored:road.restoredTunnel})
  }
  const {tube,mouths,portals:allPortals}=roots.get(road.bore)
  allPortals.push(...portals)
  const half=width(road)
  function joined(point,flip,e){
   const roads=joins.get(road.bore+':'+point)?.filter(r=>r!==road)??[]
   return roads.map(r=>{
    const inner=point.join()===r.p[0].join()?r.p[1]:r.p.at(-2)
    const dx=inner[0]-point[0],dz=inner[1]-point[1],len=Math.hypot(dx,dz)
    return {road:r,dx:flip*dx/len,dz:flip*dz/len,half:width(r)}
   }).sort((a,b)=>b.dx*e.dx+b.dz*e.dz-a.dx*e.dx-a.dz*e.dz)
  }
  const first=segments[0],last=segments.at(-1)
  const before=joined(road.p[0],-1,first),after=joined(road.p.at(-1),1,last)
  const continuous=new Set()
  for(const [links,e] of [[before,first],[after,last]]){
   // A single continuing carriageway uses the matched wall profile at
   // the seam. Treating it as a branch removes solid walls on bends.
   if(links.length===1&&links[0].dx*e.dx+links[0].dz*e.dz>.86)
    continuous.add(links[0].road)
  }
  // Carry width transitions across short OSM segments. An outer lane
  // should have room to merge even when the next segment is only 2 m.
  const span=last.s+last.len
  const eastern=road.en==='Eastern Harbour Crossing'
  const startWidth=Math.max(half,...before.map(q=>q.half),eastern?apron(portals.find(p=>p.entry)):0)
  const endWidth=Math.max(half,...after.map(q=>q.half),eastern?apron(portals.find(p=>!p.entry)):0)
  const profile=[
   [-half,.02],[-half,3.95],[-half+.48,4.94],[-half+1.25,5.45],
   [half-1.25,5.45],[half-.48,4.94],[half,3.95],[half,.02]
  ]
  const tiles=new Map()
  function quad(tile,a,b,c,d,shade,solid){
   const middle=a.map((v,i)=>(v+b[i]+c[i]+d[i])/4)
   const concealed=road.restoredTunnel&&[a,b,c,d,middle].some(crossesStreet)
   const key=tile+':'+solid+':'+concealed
   if(!tiles.has(key))tiles.set(key,{coords:[],solid,concealed})
   const {coords}=tiles.get(key)
   color.setHex(shade)
   for(const v of [a,b,c,c,d,a])coords.push(...v,color.r,color.g,color.b)
  }
  for(const [i,e] of segments.entries()){
   const previous=segments[i-1]||before[0]||e,next=segments[i+1]||after[0]||e
   function frame(a,b){
    const scale=1+Math.max(.86,a.dx*b.dx+a.dz*b.dz)
    return [(a.dz+b.dz)/scale,-(a.dx+b.dx)/scale]
   }
   const start=frame(previous,e),end=frame(e,next)
   function pt(t,side,y){
    const run=Math.min(22,span),hold=Math.min(5.6,run/3)
    const taper=d=>1-Math.max(0,d-hold)/(run-hold)
    // Leave extra space for the swept corners of a bus on a tight bend.
    const corner=(a,b)=>Math.min(1.45,2.8*Math.abs(a.dx*b.dz-a.dz*b.dx))
    const clearance=road.restoredTunnel?Math.max(i?corner(previous,e)*(1-t/e.len):0,
      i<segments.length-1?corner(e,next)*t/e.len:0):0
    const spread=side/half*Math.max(clearance,taper(t+e.s)*(startWidth-half),taper(span-e.s-t)*(endWidth-half))
    side+=spread
    const f=t/e.len
    return [e.x+e.dx*t+side*(start[0]+f*(end[0]-start[0])),
     elevation(e.s+t,e)+y,e.z+e.dz*t+side*(start[1]+f*(end[1]-start[1]))]
   }
   const n=Math.ceil(e.len/6)
   for(let j=0;j<n;j++){
    const a=j*e.len/n,b=(j+1)*e.len/n,station=e.s+a,tile=Math.floor(station/96)
    function band(u,w,v,y,shade,left=a,right=b,solid=true){
     quad(tile,pt(left,u,w),pt(left,v,y),pt(right,v,y),pt(right,u,w),shade,solid)
    }
    function overlaps(side,min=-4.8,max=5.7){
     if(!road.restoredTunnel)return false
     for(const station of [a,(a+b)/2,b]){
      const [x,y,z]=pt(station,side*half,0)
      for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
       for(const other of cells.get(cell(x+dx*28,z+dz*28,road.bore))||[]){
        if(other.road===road||continuous.has(other.road))continue
        const section=other.e
        const t=(x-section.x)*section.dx+(z-section.z)*section.dz
        if(t<0||t>section.len)continue
        const offset=Math.abs((x-section.x)*section.dz-(z-section.z)*section.dx)
        const delta=other.alignment.elevation(section.s+t,section)-y
        // Check the flared mouth of a joining branch too. At a Y-merge
        // its nominal lane width omits the common paved merge area.
        let edge=other.road.w/2
        for(const end of [0,1]){
         const d=end?other.alignment.length-section.s-t:section.s+t
         if(d>12)continue
         const links=joins.get(road.bore+':'+(end?other.road.p.at(-1):other.road.p[0]))
         if(links?.length>2){
          const flare=Math.max(...links.map(r=>r.w/2))
          edge=Math.max(edge,flare-(flare-edge)*Math.max(0,d-5.6)/6.4)
         }
        }
        if(offset<edge+1.45&&delta>min&&delta<max)return true
       }
      }
     }
     return false
    }
    band(-half,0,half,0,0x454448,a,b,false)
    // Exposed edges of the two Lam Tin cuttings need a concrete skirt
    // down to the quay wherever the deck stands above coastal terrain.
    if(eastern&&portals.some(p=>p.deck&&(p.entry?station:span-station)<38)){
     for(const s of [-half,half])band(s,-9,s,0,0x85847d,a,b,false)
    }
    const leftOpen=overlaps(-1),rightOpen=overlaps(1)
    const roofOpen=overlaps(-.6,.8,5.8)||overlaps(0,.8,5.8)||overlaps(.6,.8,5.8)
    for(let k=1;k<profile.length;k++){
     if(k<4&&leftOpen||k>4&&rightOpen||k===4&&roofOpen)continue
     const [u,h]=profile[k-1],[v,y]=profile[k]
     band(u,h,v,y,k===1||k===7?0xc0bba5:k===4?0x444649:0x78776d)
    }
    for(const s of [-1,1]){
     if(s<0?leftOpen:rightOpen)continue
     band(s*(half-.34),0,s*(half-.34),.15,0x58554f)
     band(s*(half-.34),.15,s*half,.15,0x77746a)
     band(s*(half-.014),.15,s*(half-.014),1.18,0x888778)
     band(s*(half-.035),1.24,s*(half-.035),1.33,0xb3a66b)
     band(s*(half-.5),.013,s*(half-.59),.013,0xeee8d8)
     for(let h=1.68;h<3.9;h+=.45)
      band(s*(half-.012),h,s*(half-.012),h+.012,0x9d998b)
     band(s*(half-1.15),4.93,s*(half-1.31),4.93,0xffeec9,a,b-.35)
     if(j%5===0){
      band(s*(half-.04),1.6,s*(half-.04),2.4,0x26765f,a+.1,Math.min(b,a+.85))
      band(s*(half-.055),2.05,s*(half-.055),2.19,0xedf3df,a+.19,Math.min(b,a+.74))
     }
    }
    // Use the same lane boundaries as traffic, including three- and
    // four-lane harbour tubes. A centre stripe would bisect the middle lane.
    for(let lane=1;lane<road.lanes;lane++){
     const u=road.w*(lane/road.lanes-.5)
     band(u-.075,.012,u+.075,.012,0xf3eed9,a,Math.min(b,a+2.5),false)
    }
    if(road.deadEnd){
     const [x,z]=road.deadEnd
     const t=i===0&&j===0&&x===e.x&&z===e.z?0:
      i===segments.length-1&&j===n-1&&road.p.at(-1).join()===road.deadEnd.join()?e.len:null
     if(t!==null)quad(tile,pt(t,-half,0),pt(t,half,0),pt(t,half,5.6),pt(t,-half,5.6),0x868173,true)
    }
   }
  }
  for(const {coords:vertices,solid,concealed} of tiles.values()){
   const geometry=new T.BufferGeometry(),v=new T.InterleavedBuffer(new Float32Array(vertices),6)
   geometry.setAttribute('position',new T.InterleavedBufferAttribute(v,3,0))
   geometry.setAttribute('color',new T.InterleavedBufferAttribute(v,3,3))
   const mesh=new T.Mesh(geometry,material)
   mesh.userData.solid=solid
   mesh.userData.bore=road.bore
   mesh.userData.concealed=concealed
   mesh.name=String(road.id)
   tube.add(mesh)
  }
  for(const portal of portals){
   const nearby=ways.filter(r=>r!==road&&r.bore===road.bore)
    .flatMap(r=>aberdeenAlignment(r).portals.map(p=>({...p,half:width(r)})))
    .filter(p=>Math.hypot(p.x-portal.x,p.z-portal.z)<22)
   const outer=eastern?Math.max(half,apron(portal)):half
   portalFront(mouths,portal,outer,road,nearby,road.restoredTunnel?crossesStreet:()=>false)
  }
 }
 return roots
}

function portalFront(group,p,half,road,nearby,crossesStreet){
 const portal=new T.Group()
 portal.position.set(p.x,p.y,p.z)
 portal.rotation.y=Math.atan2(-p.dx,-p.dz)
 group.add(portal)
 portal.name=road.en+' portal'
 function obscured(u,y,v){
  return crossesStreet([p.x-u*p.dz-v*p.dx,p.y+y,p.z+u*p.dx-v*p.dz])
 }
 function slab(x,y,z,w,h,d,color){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.92}))
  m.position.set(x,y,z)
  m.userData.solid=true
  m.userData.bore=road.bore
  m.userData.concealed=[x-w/2,x,x+w/2].some(u=>
   [y-h/2,y,y+h/2].some(vertical=>[z-d/2,z,z+d/2].some(v=>obscured(u,vertical,v))))
  portal.add(m)
 }
 for(const side of [-1,1]){
  const x=p.x-side*p.dz*(half+.8),z=p.z+side*p.dx*(half+.8)
  if(nearby.some(q=>Math.abs((x-q.x)*q.dz-(z-q.z)*q.dx)<q.half+1&&Math.abs(p.y-q.y)<3))continue
  slab(side*(half+.41),2.97,.02,.84,5.95,1.24,0x9e9a88)
  slab(side*(half+1.02),1.7,-1.14,.78,3.4,3.42,0x898675)
 }
 slab(0,5.92,.03,2*half+1.67,1.6,1.24,0xb5ad98)
 slab(0,6.77,.08,2*half+1.94,.17,1.36,0x837c70)
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=192
 const c=canvas.getContext('2d')
 c.fillStyle='#e3dfcb';c.fillRect(0,0,1024,192)
 c.fillStyle='#171e1c';c.textAlign='center'
 c.font='bold 65px Arial';c.fillText((road.en||'Road underpass').toUpperCase(),512,road.zh?75:120,975)
 if(road.zh){c.font='bold 66px sans-serif';c.fillText(road.zh,512,156,975)}
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const sign=new T.Mesh(new T.PlaneGeometry(Math.min(7,2*half),.98),new T.MeshBasicMaterial({map}))
 sign.position.set(0,6.15,.659)
 sign.userData.concealed=obscured(0,6.15,.659)
 portal.add(sign)
 for(const x of [-road.w/4,road.w/4]){
  const lamp=document.createElement('canvas')
  lamp.width=72;lamp.height=72
  const context=lamp.getContext('2d')
  context.fillStyle='#181f1d';context.fillRect(0,0,72,72)
  context.font='bold 58px sans-serif';context.textAlign='center'
  context.fillStyle=p.entry?'#69eb8d':'#f36a68'
  context.fillText(p.entry?'↓':'×',36,55)
  const panel=new T.CanvasTexture(lamp);panel.colorSpace=T.SRGBColorSpace
  const arrow=new T.Mesh(new T.PlaneGeometry(.68,.68),new T.MeshBasicMaterial({map:panel}))
  arrow.position.set(x,5.05,.69)
  arrow.userData.concealed=obscured(x,5.05,.69)
  portal.add(arrow)
 }
}
