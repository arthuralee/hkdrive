import {guidance} from './navigation.js'
import {compact} from './mobile-profile.js'
import {destinations,badge,categories} from './sights.js'
import {tunnelStarts} from './tunnel-starts.js'
import {height} from './elevation.js'
import {deckStarts} from './deck-starts.js'
import {allPlaces as places,locate,district,placeRegion,roadRegion} from './places.js'
import {clamp,wrap} from './net.js'
export const $=id=>document.getElementById(id)
const svg=p=>'<svg viewBox="0 0 24 24"><path d="'+p+'"/></svg>'
const icons={cam:'M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15M15 6v15',pause:'M6 5h3v14H6zM15 5h3v14h-3z',center:'M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0'}
for(let k in icons)$(k).innerHTML=svg(icons[k])
for(let b of document.querySelectorAll('.close'))b.innerHTML=svg('M6 6l12 12M6 18L18 6')
$('brake').innerHTML=svg('M5 11l7 7 7-7M5 5h14')
$('go').innerHTML=svg('M5 16l7-7 7 7M5 10l7-7 7 7')
export const soundIcon=on=>$('audio').innerHTML=svg('M3 9h4l5-4v14l-5-4H3z '+(on?'M16 9q3 3 0 6M19 5q6 7 0 14':'M16 10l5 5m-5 0 5-5'))
let timeout
export function tell(s){$('message').textContent=s;$('message').hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>$('message').hidden=true,1900)}
const distance=d=>d>=1000?(d/1000).toFixed(2)+' km':Math.round(d)+' m'
const PI=Math.PI,Y='#ffcd38'
function speedometer(kph,top){
 const c=$('dial').getContext('2d');c.clearRect(0,0,500,500);c.save();c.translate(250,250)
 let bg=c.createRadialGradient(0,0,15,0,0,242);bg.addColorStop(0,'#0b151ea6');bg.addColorStop(.75,'#0b151ec9');bg.addColorStop(1,'#0b151e00')
 c.fillStyle=bg;c.fillRect(-250,-250,500,500)
 const start=PI*.78,span=PI*1.44,level=Math.min(1,kph/top)
 function arc(r,a,b,w,color){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(0,0,r,start+span*a,start+span*b);c.stroke()}
 arc(228,0,1,7,'#ffffff59');arc(228,0,Math.max(.014,level),10,Y);arc(228,.885,1,7,'#ff634f')
 for(let i=0;i<=60;i++){let a=start+span*i/60;c.save();c.rotate(a);c.fillStyle=i<level*60?Y:i>52?'#ff6156':i%4?'#ffffff99':'white';c.fillRect(i%4?200:185,-2,i%4?11:26,i%4?3:5);c.restore()}
 c.restore()
}
function drawPath(c,pts){c.beginPath();for(let [x,z] of pts)c.lineTo(x,z)}
const atlasBounds=[-36000,-28000,26000,13000]
const territoryLabels=new Set(['Central','Causeway Bay','The Peak','Tsim Sha Tsui','Kwun Tong','Mei Foo','Tseung Kwan O','Sai Kung','Sha Tin','Ma On Shan','Tai Po','Sheung Shui','Sha Tau Kok','Tsuen Wan','Tsing Yi','Tuen Mun','Yuen Long','Tin Shui Wai','Hong Kong International Airport','Tung Chung','Tai O','Mui Wo'])
const tileSize=512
function basemap(data){
 const tiles=new Map(),detail=new Map(),midrange=new Map()
 const overviewData={land:[],coast:[],roads:[],buildings:[]}
 const major=r=>/^(motorway|trunk|primary)(?:_link)?$/.test(r.kind)
 function register(key,item,x1,z1,x2,z2){
  if(key!=='buildings')overviewData[key].push(item)
  for(let a=Math.floor((x1-14)/tileSize);a<=Math.floor((x2+14)/tileSize);a++)
  for(let b=Math.floor((z1-14)/tileSize);b<=Math.floor((z2+14)/tileSize);b++){
   const id=a+b*1000
   if(!tiles.has(id))tiles.set(id,{land:[],coast:[],roads:[],buildings:[]})
   tiles.get(id)[key].push(item)
  }
 }
 function bounds(points){
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
  for(let [x,z] of points){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);b=Math.max(b,z)}
  return [l,t,r,b]
 }
 for(const polygon of data.regionalLand||[]){
  const path=new Path2D()
  for(const ring of polygon){
   if(!ring.length)continue
   path.moveTo(...ring[0])
   for(const point of ring)path.lineTo(...point)
   path.closePath()
  }
  if(polygon[0]?.length)register('coast',path,...bounds(polygon[0]))
 }
 for(const chunk of data.chunks)register('land',chunk,chunk[0],chunk[1],chunk[0]+200,chunk[1]+200)
 for(const [key,list] of [['roads',data.roads],['buildings',data.buildings]])for(const item of list){
  if(item.p.length)register(key,item,...bounds(item.p))
 }
 function raster(tile,x,z,w,h,scale){
  const canvas=document.createElement('canvas')
  canvas.width=Math.ceil(w*scale);canvas.height=Math.ceil(h*scale)
  const c=canvas.getContext('2d');c.scale(canvas.width/w,canvas.height/h);c.translate(-x,-z)
  c.fillStyle='#1b475b';c.fillRect(x,z,w,h)
  c.fillStyle='#26343d'
  for(const polygon of tile.coast)c.fill(polygon,'evenodd')
  for(const [,,s,a,g] of tile.land)for(const [polygons,color] of [[s,'#26343d'],[a,'#26343d'],[g,'#275149']]){
   c.fillStyle=color
   for(const polygon of polygons){
    c.beginPath()
    for(const ring of polygon){
     if(!ring.length)continue
     c.moveTo(...ring[0]);for(const point of ring)c.lineTo(...point);c.closePath()
    }
    c.fill('evenodd')
   }
  }
  if(scale>.4){
   c.fillStyle='#3d4d57'
   for(const b of tile.buildings){drawPath(c,b.p);c.fill()}
  }
  c.lineJoin=c.lineCap='round'
  // At territory scale, draw primary routes above the fainter local network.
  for(const layer of ['outline','local','major'])for(const r of tile.roads){
   const arterial=major(r)
   if(layer==='outline'&&scale<.4||layer==='major'&&!arterial||layer==='local'&&arterial)continue
   const w=Math.max(5,r.w)
   c.lineWidth=layer==='outline'?w+3:scale<.1?(arterial?Math.max(w,20):Math.max(w,9)):w
   c.strokeStyle=layer==='outline'?'#16242d':(r.tunnel||r.covered)?'#65d5e0':arterial?'#e4eaef':scale<.4?'#728996':'#a1b1ba'
   drawPath(c,r.p);c.stroke()
  }
  return canvas
 }
 let overview
 return (c,w,h,x,z,scale,full)=>{
  if(full&&scale<.12){
   const [l,t,r,b]=atlasBounds
   overview??=raster(overviewData,l,t,r-l,b-t,compact?.028:.054)
   c.drawImage(overview,l,t,r-l,b-t)
   return null
  }
  const hw=(full?w:Math.hypot(w,h))/scale/2,hh=(full?h:Math.hypot(w,h))/scale/2
  const useMidrange=full&&scale<.43
  const cache=useMidrange?midrange:detail
  const named=full&&scale>=.47?new Set():null
  for(let i=Math.floor((x-hw)/tileSize);i<=Math.floor((x+hw)/tileSize);i++)
  for(let j=Math.floor((z-hh)/tileSize);j<=Math.floor((z+hh)/tileSize);j++){
   const id=i+j*1000,tile=tiles.get(id)
   const dx=i*tileSize-1,dz=j*tileSize-1
   if(!tile){
    c.fillStyle='#1b475b';c.fillRect(dx,dz,tileSize+2,tileSize+2)
    continue
   }
   let image=cache.get(id)
   if(image)cache.delete(id)
   else image=raster(tile,dx,dz,tileSize+2,tileSize+2,useMidrange?(compact?.19:.27):(compact?.75:1))
   cache.set(id,image)
   c.drawImage(image,dx,dz,tileSize+2,tileSize+2)
   if(named)for(const road of tile.roads)named.add(road)
   const limit=compact?(useMidrange?84:18):(useMidrange?280:72)
   if(cache.size>limit){
    const oldest=cache.keys().next().value
    const evicted=cache.get(oldest)
    cache.delete(oldest)
    evicted.width=evicted.height=1
   }
  }
  return named
 }
}
export function createUI(data,net,player,warp,change,stops,auto){
 const base=basemap(data),mini=$('radar').getContext('2d'),big=$('big').getContext('2d'),map=$('atlas')
 const guide=guidance(net)
 let selected=null,preview=null,goal=null,route=null,near=null,zoom=.56,mx=0,mz=0,ref=0,km=-1,dialTop=0,label='',lastCalc=0
 const sights=destinations(net),hits=[]
 const overviewLabels=places.filter(p=>territoryLabels.has(p[0]))
 // The full map uses CSS pixels for icon sizes and hit targets. Keep
 // the small rotating radar clear of text and rotate its symbols upright.
 function drawSights(c,w,h,x,z,scale,full,angle,dest,occupied){
  if(full)hits.length=0
  const list=dest?.poi?[dest,...sights.filter(q=>q!==dest)]:sights
  const busy=(a,b,r,t)=>occupied.some(([u,v,rx=52,ry=11])=>Math.abs(a-u)<r+rx&&Math.abs(b-v)<t+ry)
  const px=(player.x-x)*scale,pz=(player.z-z)*scale
  occupied.push([px,pz,18,20])
  for(const stop of list){
   const p=stop.poi,focus=dest===stop,a=(p.x-x)*scale,b=(p.z-z)*scale
   if(!full){
    const d=a*a+b*b
    if(d<42**2||d>228**2||busy(a,b,18,18))continue
    c.save();c.translate(p.x,p.z);c.rotate(angle)
    badge(c,p,0,0,21/scale);c.restore();occupied.push([a,b,21,21])
    continue
   }
   if(Math.abs(a)>w/2-10||Math.abs(b)>h/2-10)continue
   if(!focus&&(scale<(p.type==='Landmark'?.046:region===4?.085:.19)||busy(a,b,13,13)))continue
   const r=focus?13:10
   c.save();c.translate(p.x,p.z);c.scale(1/scale,1/scale)
   if(focus){
    c.strokeStyle=Y;c.lineWidth=2;c.setLineDash([3,4]);c.beginPath()
    c.moveTo(0,0);c.lineTo((stop.x-p.x)*scale,(stop.z-p.z)*scale);c.stroke()
    c.setLineDash([]);c.beginPath();c.arc(0,0,r+2,0,2*PI);c.stroke()
   }
   badge(c,p,0,0,r)
   const hit={stop,a,b}
   hits.push(hit)
   if(focus||scale>=(p.type==='Landmark'?.14:.42)){
    c.font='bold 12px Arial';c.textAlign='center';c.textBaseline='middle'
    const name=p.name.replace('International Commerce Centre','ICC').replace('Two International Finance Centre','Two IFC').replace('Hong Kong Convention and Exhibition Centre','HKCEC').replace('Hong Kong Observation Wheel','Observation Wheel')
    const rx=c.measureText(name).width/2+4
    for(const [dx,dy] of [[0,r+11],[0,-r-11],[r+rx+2,0],[-r-rx-2,0]]){
     if(Math.abs(a+dx)>w/2-rx||Math.abs(b+dy)>h/2-11||busy(a+dx,b+dy,rx,9))continue
     c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#122432';c.strokeText(name,dx,dy)
     c.fillStyle=categories[p.type][0];c.fillText(name,dx,dy)
     hit.label=[a+dx,b+dy,rx];occupied.push([a+dx,b+dy,rx,10]);break
    }
   }
   occupied.push([a,b,r,r]);c.restore()
  }
 }
 function plan(end){
  if(!end||!near)return null
  return net.route(near,end)
 }
 function pin(c,x,z,r){
  c.fillStyle='#14202c';c.beginPath();c.arc(x,z,r*1.35,0,2*PI);c.fill()
  c.fillStyle=Y;c.beginPath();c.arc(x,z,r,0,2*PI);c.fill()
 }
 function draw(c,w,h,x,z,angle,scale,full){
  c.save();c.fillStyle='#204658';c.fillRect(0,0,w,h)
  c.translate(w/2,h/2);c.rotate(-angle);c.scale(scale,scale);c.translate(-x,-z)
  const named=base(c,w,h,x,z,scale,full)
  let path=full?preview:route,dest=full?selected:goal
  if(path){
   c.beginPath()
   // Canvas still tessellates offscreen polyline segments before clipping.
   const radius=full?Infinity:Math.hypot(w,h)/(2*scale)+18
   let outside=false
   for(const p of path.points){
    const far=Math.abs(p.x-x)>radius||Math.abs(p.z-z)>radius
    if(outside&&far)c.moveTo(p.x,p.z)
    else c.lineTo(p.x,p.z)
    outside=far
   }
   c.lineJoin=c.lineCap='round';c.lineWidth=(full?10:18)/scale;c.strokeStyle='#5b4619';c.stroke()
   c.lineWidth=(full?6:12)/scale;c.strokeStyle=Y;c.stroke()
  }
  const occupied=[]
  drawSights(c,w,h,x,z,scale,full,angle,full?selected:goal,occupied)
  if(full){
   let used=new Set
   c.lineJoin='round';c.textAlign='center'
   if(scale<.47){
    for(let [name,,,px,pz] of (scale<.042?overviewLabels:places)){
     if([player,selected].some(q=>q&&Math.abs(q.x-px)*scale<55&&Math.abs(q.z-pz)*scale<25))pz-=30/scale
     let sx=(px-x)*scale,sy=(pz-z)*scale
     if(used.has(name)||Math.abs(sx)>w/2-40||Math.abs(sy)>h/2-14||occupied.some(([a,b])=>Math.abs(sx-a)<106&&Math.abs(sy-b)<31))continue
     occupied.push([sx,sy]);used.add(name)
     c.font='bold '+13/scale+'px Arial';c.lineWidth=4/scale;c.strokeStyle='#142633';c.strokeText(name,px,pz);c.fillStyle='#fff';c.fillText(name,px,pz)
    }
   }
   if(named)for(let r of named){
    if(!r.en||used.has(r.en)||scale<.65&&r.kind!=='primary'||scale<1.4&&!/primary|secondary/.test(r.kind))continue
    let [ax,az]=r.p[0],[bx,bz]=r.p.at(-1);if(Math.hypot(bx-ax,bz-az)<28)continue;let px=(ax+bx)/2,pz=(az+bz)/2,sx=(px-x)*scale,sy=(pz-z)*scale
    if(Math.abs(sx)>w/2-73||Math.abs(sy)>h/2-25||occupied.some(([a,b])=>Math.abs(sx-a)<150&&Math.abs(sy-b)<39))continue
    occupied.push([sx,sy]);used.add(r.en)
    c.font='bold '+13/scale+'px Arial';c.lineWidth=3.5/scale;c.strokeStyle='#16252e';c.strokeText(r.en,px,pz);c.fillStyle='#fff';c.fillText(r.en,px,pz)
   }
   if(scale>1.3){
    c.fillStyle='#26343e'
    for(let e of net.around(x,z,Math.min(14,Math.ceil(Math.max(w,h)/scale/80)))){
     if(!e.r.one||e.len<19)continue
     c.save();c.translate((e.a.x+e.b.x)/2,(e.a.z+e.b.z)/2);c.rotate(e.ang);c.beginPath();c.moveTo(0,-3);c.lineTo(1.8,2);c.lineTo(-1.8,2);c.fill();c.restore()
    }
   }
  }
  if(dest)pin(c,dest.x,dest.z,(full?8:13)/scale)
  c.translate(player.x,player.z);c.rotate(player.ang);let t=(full?16:31)/scale;c.scale(t,t)
  c.fillStyle=Y;c.strokeStyle='#15202b';c.lineWidth=.19;c.lineJoin='round';c.beginPath();c.moveTo(0,-1.3);c.lineTo(.78,.92);c.lineTo(0,.56);c.lineTo(-.78,.92);c.closePath();c.stroke();c.fill();c.restore()
  if(!full){
   c.save();c.translate(w/2,h/2);c.rotate(-angle);c.translate(0,-217);c.rotate(angle);c.fillStyle='#12202b';c.beginPath();c.arc(0,0,29,0,2*PI);c.fill()
   c.fillStyle='#fff';c.textAlign='center';c.font='bold 33px Arial';c.fillText('N',0,11);c.restore()
  }
 }
 function redraw(){
  let w=big.canvas.clientWidth,h=big.canvas.clientHeight;if(!w||!h)return
  let d=Math.min(compact?1.35:2,devicePixelRatio)
  if(big.canvas.width!==Math.floor(w*d))big.canvas.width=w*d
  if(big.canvas.height!==Math.floor(h*d))big.canvas.height=h*d
  big.setTransform(d,0,0,d,0,0)
  draw(big,w,h,mx,mz,0,zoom,true)
 }
 function sourceLink(id,p){
  const a=$(id)
  const comparison=$(id==='photoLink'?'compareSelection':'compareRoad')
  comparison.hidden=p.index==null
  comparison.href=(p.regional?'?review=regional#':'?review=roads#')+(p.index+1)
  a.href=p.url
  a.textContent=(p.photo?'View source photo '+p.photo:'View source photo')+' ↗'
 }
 function select(s,focus=false){
  $('compareSelection').hidden=$('photoLink').hidden=!s?.profile
  if(s?.profile)sourceLink('photoLink',s.profile)
  selected=s;preview=plan(s)
  $('target').textContent=s?s.e.r.en||s.e.r.zh||'Side street':'Free drive'
  $('info').textContent=s?([s.e.r.zh,preview?distance(preview.len)+' via mapped streets':'No through route found'].filter(Boolean).join(' · ')):'Tap a place or road to plan a route. Drag to pan.'
  if(s?.profile)$('info').textContent=s.profile.spot
  if(s?.poi){
   $('target').textContent=s.poi.name
   $('info').textContent=s.poi.zh+' · '+s.e.r.en+' · '+(preview?distance(preview.len)+' drive':'No through route found')
  }
  $('autoRoute').hidden=player.spec.id!=='ev'
  $('autoRoute').disabled=!preview
  $('jump').disabled=!s;$('nav').disabled=!preview;$('clear').hidden=!goal
  if(focus&&s){
   mx=s.x;mz=s.z;zoom=.94
   if(preview){
    const pts=s.poi?[...preview.points,s.poi]:preview.points,xx=pts.map(p=>p.x),zz=pts.map(p=>p.z)
    const l=Math.min(...xx),r=Math.max(...xx),a=Math.min(...zz),b=Math.max(...zz)
    mx=(l+r)/2;mz=(a+b)/2;zoom=clamp(Math.min((big.canvas.clientWidth-82)/(r-l+20),(big.canvas.clientHeight-92)/(b-a+20)),.004,1.12)
   }
  }
  redraw()
 }
 let names=new Map
 for(let e of net.links){
  if(!e.r.en)continue
  if(!names.has(e.r.en))names.set(e.r.en,[])
  names.get(e.r.en).push(e)
 }
 const streetNames=[...names].sort(([a],[b])=>a.localeCompare(b))
 const favorites=deckStarts(net).map(s=>[s.place,s]).concat(places.map(p=>[p,locate(net,p,names)]).filter(([,s])=>s))
 const isLocalTab=()=>region<2||region===5
 let region=0
 function search(){
  const v=$('search').value.trim().toLowerCase(),results=$('results');results.replaceChildren()
  function button(label,sub,s){
   let b=document.createElement('button'),sm=document.createElement('small')
   if(s.poi){b.className='poi';b.style.setProperty('--badge',categories[s.poi.type][0])}
   b.textContent=label;sm.textContent=sub;b.append(sm);b.onclick=()=>{
    results.querySelector('.chosen')?.classList.remove('chosen');b.classList.add('chosen')
    select(s,true);$('target').textContent=label
   };results.append(b)
  }
  if(region===4||v&&isLocalTab()){
   const rank=({poi:p})=>v&&[p.name,p.zh].some(n=>n.toLowerCase()===v)?-1:p.type==='Landmark'?0:1
   const d=({poi:p})=>Math.hypot(p.x-player.x,p.z-player.z)
   for(const s of sights.filter(s=>s.poi.search.includes(v)).sort((a,b)=>rank(a)-rank(b)||d(a)-d(b))){
    button(s.poi.name,s.poi.zh+' · '+s.poi.type+' · '+distance(d(s)),s)
   }
  }
  if(region===3){
   for(const s of tunnelStarts(net)){
    if(v&&!(s.label+' '+s.sub+' '+s.tube.r.zh).toLowerCase().includes(v))continue
    button(s.label,s.sub,s)
   }
  }else if(region===2){
   for(const s of stops){
    const p=s.profile
    if(v&&!(p.road+' '+s.e.r.zh+' '+p.spot).toLowerCase().includes(v))continue
    button(p.road+'  '+s.e.r.zh,p.spot,s)
   }
  }else if(isLocalTab())for(const [p,s] of favorites){
   if(v?!p.slice(0,7).join(' ').toLowerCase().includes(v):placeRegion(p)!==region&&!(p[0]==='Victoria Harbour'&&region<2))continue
   button(p[0]+'  '+p[1],p[2]+(p[6]?' · '+p[6]:''),s)
  }
  if(v&&isLocalTab())for(const [name,es] of streetNames){
   if(!(name+' '+es[0].r.zh).toLowerCase().includes(v))continue
   const e=es.reduce((a,b)=>a.len>b.len?a:b)
   let s=net.nearest((e.a.x+e.b.x)/2,(e.a.z+e.b.z)/2,null,null,es)
   button(name,e.r.zh+' · '+district(s,e.r).split(' ·')[0],s)
   if(results.childElementCount>48)break
  }
  if(!results.childElementCount)results.textContent='No matching places or streets'
  results.scrollTop=0
  $('poiTab').classList.toggle('active',region===4)
  $('tunnelTab').classList.toggle('active',region===3)
  $('photoTab').classList.toggle('active',region===2)
  $('hkTab').classList.toggle('active',region===0&&!v);$('klTab').classList.toggle('active',region===1&&!v);$('ntTab').classList.toggle('active',region===5&&!v)
 }
 function regionView(i){
  region=i;$('search').value='';search()
  const [x,z,w,h]=i===5?[-4500,-10400,57000,34700]:i===1?[2400,-1650,12600,7800]:[1380,5440,14900,9700]
  mx=x;mz=z;zoom=Math.min(big.canvas.clientWidth/w,big.canvas.clientHeight/h);redraw()
 }
 function showPhoto(s){
  const p=s?.profile
  $('reference').hidden=!p
  if(!p)return
  const i=stops.indexOf(s)
  $('refSpot').textContent=p.spot
  $('refIndex').textContent='ROAD '+String(i+1).padStart(2,'0')+' / '+stops.length
  $('refNote').textContent='In the photo · '+p.note
  sourceLink('refSource',p)
  const jump=delta=>{
   goal=route=null
   warp(stops[(i+delta+stops.length)%stops.length])
  }
  $('prevPhoto').onclick=()=>jump(-1)
  $('nextPhoto').onclick=()=>jump(1)
  $('closePhoto').onclick=()=>{$('reference').hidden=true}
 }
 function photos(){
  region=2;$('search').value='';search()
  select(stops[0],true)
  $('results').firstElementChild?.classList.add('chosen')
 }
 $('tunnelTab').onclick=()=>{
  region=3;$('search').value='';search()
  $('results').firstElementChild?.click()
 }
 $('poiTab').onclick=()=>{
  region=4;$('search').value='';search()
  mx=player.x;mz=player.z;zoom=.38;redraw()
 }
 $('photoTab').onclick=photos
 $('hkTab').onclick=()=>regionView(0);$('klTab').onclick=()=>regionView(1);$('ntTab').onclick=()=>regionView(5)
 $('overview').onclick=()=>{
  const [l,t,r,b]=atlasBounds
  mx=(l+r)/2;mz=(t+b)/2
  zoom=Math.min(big.canvas.clientWidth/(r-l),big.canvas.clientHeight/(b-t));redraw()
 }
 $('search').oninput=search
 function open(guide=false){change('atlas');if(guide===true){photos();return}region=roadRegion(player,player.e?.r);$('search').value='';search();mx=player.x;mz=player.z;zoom=.6;select(goal,true)}
 $('map').onclick=$('mini').onclick=open
 $('jump').onclick=()=>{if(selected){goal=route=null;warp(selected);change('')}}
 function useRoute(){
  if(!preview)return
  auto?.cancel()
  goal=selected;route=preview;change('')
 }
 $('nav').onclick=useRoute
 $('autoRoute').onclick=()=>{
  if(!preview||player.spec.id!=='ev')return
  useRoute()
  $('autopilot').click()
 }
 $('clear').onclick=()=>{auto?.cancel();goal=route=null;select(null)}
 $('center').onclick=()=>{mx=player.x;mz=player.z;zoom=.77;redraw()}
 function adjust(k){zoom=clamp(zoom*k,.004,4);redraw()}
 $('plus').onclick=()=>adjust(1.5);$('minus').onclick=()=>adjust(1/1.5)
 big.canvas.onwheel=e=>{e.preventDefault();adjust(Math.exp(-e.deltaY*.002))}
 let drag
 big.canvas.onpointerdown=e=>{big.canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,mx,mz]}
 big.canvas.onpointermove=e=>{if(!drag)return;mx=clamp(drag[2]-(e.clientX-drag[0])/zoom,atlasBounds[0],atlasBounds[2]);mz=clamp(drag[3]-(e.clientY-drag[1])/zoom,atlasBounds[1],atlasBounds[3]);redraw()}
 big.canvas.onpointerup=e=>{
  if(drag&&Math.hypot(drag[0]-e.clientX,drag[1]-e.clientY)<6){
   let b=big.canvas.getBoundingClientRect(),x=mx+(e.clientX-b.x-b.width/2)/zoom,z=mz+(e.clientY-b.y-b.height/2)/zoom
   const u=(x-mx)*zoom,v=(z-mz)*zoom
   const hit=hits.find(h=>Math.hypot(h.a-u,h.b-v)<16)||hits.find(({label:l})=>l&&Math.abs(l[0]-u)<=l[2]&&Math.abs(l[1]-v)<10)
   const s=hit?.stop||net.nearest(x,z,null,null,net.around(x,z,3))
   if(s&&s.d<75){$('results').querySelector('.chosen')?.classList.remove('chosen');select(s,!!hit)}
  }drag=null
 }
 big.canvas.onpointercancel=()=>drag=null;window.addEventListener('resize',redraw)
 function arrive(){
  goal=route=null
  tell('Destination reached')
 }
 function stepNavigation(n,time){
  near=n
  const refresh=goal&&time-lastCalc>.5
  if(auto?.active){
   if(refresh||!route){route=auto.remaining();lastCalc=time}
   return
  }
  if(refresh){
   lastCalc=time
   if(Math.hypot(player.x-goal.x,player.z-goal.z)<15)arrive()
  }
  route=guide(near,goal,route,refresh)
 }
 function update(n,time){
  if(Math.abs(player.v)>1.5&&!$('reference').hidden)$('reference').hidden=true
  near=n;let v=Math.round(Math.abs(player.v)*3.6)
  if(km!==v||dialTop!==player.spec.top){km=v;dialTop=player.spec.top;$('speed').textContent=v;speedometer(v,dialTop)}
  $('gear').textContent=player.v<-.2?'R':v?(player.spec?.id==='ev'?'D':'D'+(player.gear||1)):'N'
  const condition=$('condition')
  condition.hidden=!player.damage
  if(player.damage)condition.textContent=player.damage+'% damage · Repair'
  $('trip').textContent=(player.trip/1000).toFixed(2)+' KM'
  const grade=Math.round((player.grade||0)*100)
  const reading=(player.e?.r.deck&&player.altitude-height(player.x,player.z)>2?"Elevated · ":"")+Math.round(player.altitude||0)+' m  ·  '+(grade>0?'↗ +':grade<0?'↘ ':'')+grade+'%'
  if($('grade').textContent!==reading)$('grade').textContent=reading
  let r=n?.e.r
  if(r?.en&&label!==r.en){
   label=r.en;let zh=document.createElement('small');zh.textContent=r.zh
   $('street').replaceChildren(label,zh)
  }
  let wrong=r?.one&&player.v>2&&Math.cos(player.ang-n.e.ang)<-.68
  const loc=wrong?'Wrong way · 逆線行車':district(player,r)
  if($('area').textContent!==loc){$('area').textContent=loc;$('area').style.color=wrong?'#ff735a':''}
  const button=$('autopilot')
  button.hidden=player.spec.id!=='ev'||!$('reference').hidden
  if(!button.hidden){
   const engaged=!!auto?.active
   const label=engaged?auto.status:'Autopilot'
   const hint=engaged?'Turn off autopilot':goal?'Engage autopilot':'Set a GPS route for autopilot'
   if(button.title!==hint+' (G)'){
    button.title=hint+' (G)'
    button.setAttribute('aria-label',hint)
    button.setAttribute('aria-pressed',String(engaged))
   }
   if($('autoLabel').textContent!==label)$('autoLabel').textContent=label
  }
  $('guide').hidden=!goal
  if(goal){
   let a=route?.path,dir='Continue',meters=0
   if(a)for(let i=0;i<a.length;i++){
    meters+=Math.hypot(route.points[i].x-route.points[i+1].x,route.points[i].z-route.points[i+1].z)
    if(a[i+1]&&Math.abs(wrap(a[i+1].ang-a[i].ang))>.56){dir=wrap(a[i+1].ang-a[i].ang)<0?'Turn left':'Turn right';break}
   }
   let b=document.createElement('b');b.textContent=route?dir+' · '+distance(meters):'Recalculating'
   $('guide').replaceChildren(b,route?distance(route.len)+' left':goal.e.r.en)
  }
  if(time-ref>.065||time===0){ref=time;draw(mini,512,512,player.x,player.z,player.ang,1.9-.012*Math.min(65,v),false)}
 }
 return {open,update,stepNavigation,showPhoto,arrive,get goal(){return goal},get route(){return route},navigate(end){auto?.cancel();goal=end;route=plan(end);update(near,0)}}
}
