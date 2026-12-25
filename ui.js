import {clamp,wrap} from './net.js'
export const $=id=>document.getElementById(id)
const svg=p=>'<svg viewBox="0 0 24 24"><path d="'+p+'"/></svg>'
const icons={cam:'M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15M15 6v15',pause:'M6 5h3v14H6zM15 5h3v14h-3z',center:'M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0'}
for(let k in icons)$(k).innerHTML=svg(icons[k])
for(let b of document.querySelectorAll('.close'))b.innerHTML=svg('M6 6l12 12M6 18L18 6')
document.querySelectorAll('.touch button').forEach((b,i)=>b.innerHTML=svg(['M15 5l-7 7 7 7','M9 5l7 7-7 7','M5 11l7 7 7-7M5 5h14','M5 16l7-7 7 7M5 10l7-7 7 7'][i]))
export const soundIcon=on=>$('audio').innerHTML=svg('M3 9h4l5-4v14l-5-4H3z '+(on?'M16 9q3 3 0 6M19 5q6 7 0 14':'M16 10l5 5m-5 0 5-5'))
let timeout
export function tell(s){$('message').textContent=s;$('message').hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>$('message').hidden=true,1900)}
function district({x,z}){
 if(z < -1580)return x<-705?'Tai Kok Tsui · 大角咀':'Prince Edward · 太子'
 if(z < -550)return x<-625?'Tai Kok Tsui · 大角咀':x>550?'Ho Man Tin · 何文田':'Mong Kok · 旺角'
 if(x<-520)return 'West Kowloon · 西九龍'
 if(z<155)return 'Yau Ma Tei · 油麻地'
 if(z<755)return 'Jordan · 佐敦'
 return x>710?'Tsim Sha Tsui East · 尖東':'Tsim Sha Tsui · 尖沙咀'
}
const distance=d=>d>=1000?(d/1000).toFixed(2)+' km':Math.round(d)+' m'
const PI=Math.PI,Y='#ffcd38'
function speedometer(kph){
 const c=$('dial').getContext('2d');c.clearRect(0,0,500,500);c.save();c.translate(250,250)
 let bg=c.createRadialGradient(0,0,15,0,0,242);bg.addColorStop(0,'#0b151ea6');bg.addColorStop(.75,'#0b151ec9');bg.addColorStop(1,'#0b151e00')
 c.fillStyle=bg;c.fillRect(-250,-250,500,500)
 const start=PI*.78,span=PI*1.44,level=Math.min(1,kph/150)
 function arc(r,a,b,w,color){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(0,0,r,start+span*a,start+span*b);c.stroke()}
 arc(228,0,1,7,'#ffffff59');arc(228,0,Math.max(.014,level),10,Y);arc(228,.885,1,7,'#ff634f')
 for(let i=0;i<=60;i++){let a=start+span*i/60;c.save();c.rotate(a);c.fillStyle=i<level*60?Y:i>52?'#ff6156':i%4?'#ffffff99':'white';c.fillRect(i%4?200:185,-2,i%4?11:26,i%4?3:5);c.restore()}
 c.restore()
}
function drawPath(c,pts){c.beginPath();for(let [x,z] of pts)c.lineTo(x,z)}
function basemap(d){
 const canvas=document.createElement('canvas');canvas.width=3200;canvas.height=5000
 const c=canvas.getContext('2d');c.translate(1500,2800);c.fillStyle='#225366';c.fillRect(-1500,-2800,3200,5000)
 for(let [x,z,s,a,g] of d.chunks){
  for(let [arr,col] of [[s,'#26333b'],[a,'#26333b'],[g,'#2a524a']]){
   c.fillStyle=col;for(let poly of arr){c.beginPath();for(let ring of poly){c.moveTo(...ring[0]);for(let p of ring)c.lineTo(...p);c.closePath()}c.fill('evenodd')}
  }
 }
 c.fillStyle='#3a4851';for(let b of d.buildings){drawPath(c,b.p);c.fill()}
 c.lineJoin=c.lineCap='round'
 for(let i of [1,0])for(let r of d.roads){
  c.lineWidth=Math.max(5,r.w)+i*3;c.strokeStyle=i?'#17232a':r.kind==='primary'?'#eef1ef':'#a1b1ba'
  drawPath(c,r.p);c.stroke()
 }
 return canvas
}
export function createUI(data,net,player,warp,change){
 const base=basemap(data),mini=$('radar').getContext('2d'),big=$('big').getContext('2d'),map=$('atlas')
 let selected=null,preview=null,goal=null,route=null,near=null,zoom=.56,mx=0,mz=0,ref=0,km=-1,label='',lastCalc=0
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
  c.drawImage(base,-1500,-2800)
  if(full){
   let used=new Set,occupied=[]
   c.lineJoin='round';c.textAlign='center'
   for(let r of data.roads){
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
  let path=full?preview:route,dest=full?selected:goal
  if(path){
   c.beginPath();for(let p of path.points)c.lineTo(p.x,p.z)
   c.lineJoin=c.lineCap='round';c.lineWidth=(full?10:18)/scale;c.strokeStyle='#5b4619';c.stroke()
   c.lineWidth=(full?6:12)/scale;c.strokeStyle=Y;c.stroke()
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
  let d=Math.min(2,devicePixelRatio);big.canvas.width=w*d;big.canvas.height=h*d;big.setTransform(d,0,0,d,0,0)
  draw(big,w,h,mx,mz,0,zoom,true)
 }
 function select(s,focus=false){
  selected=s;preview=plan(s)
  $('target').textContent=s?s.e.r.en||s.e.r.zh||'Side street':'Free drive'
  $('info').textContent=s?(s.e.r.zh+' · '+(preview?distance(preview.len)+' via mapped streets':'No through route found')):'Tap a road to plan a route or move your car. Drag to pan.'
  $('jump').disabled=!s;$('nav').disabled=!preview;$('clear').hidden=!goal
  if(focus&&s){mx=s.x;mz=s.z;zoom=1.25}
  redraw()
 }
 let names=new Map
 for(let e of net.links){
  if(!e.r.en)continue
  if(!names.has(e.r.en))names.set(e.r.en,[])
  names.get(e.r.en).push(e)
 }
 const favorites=[['Nathan Road',235,1605],['Argyle Street',-158,-995],['Salisbury Road',182,1692],['Temple Street',-6,424],['Canton Road',-120,1399],['Mody Road',507,1416],['Prince Edward Road West',-161,-1530],['Granville Road',365,1126]]
 function search(){
  const v=$('search').value.trim().toLowerCase(),results=$('results');results.replaceChildren()
  let list=v?[...names].filter(([n,e])=>(n+' '+e[0].r.zh).toLowerCase().includes(v)).sort(([a],[b])=>a.localeCompare(b)).slice(0,45).map(([n])=>[n]):favorites
  for(let [name,x,z] of list){
   let es=names.get(name);if(!es)continue
   let e=es.reduce((a,b)=>a.len>b.len?a:b),s=net.nearest(x??(e.a.x+e.b.x)/2,z??(e.a.z+e.b.z)/2,null,null,es)
   let b=document.createElement('button'),sm=document.createElement('small')
   b.textContent=name;sm.textContent=e.r.zh+'   ·   '+district(s).split(' ·')[0];b.append(sm);b.onclick=()=>select(s,true);results.append(b)
  }
  if(!list.length)results.textContent='No matching streets'
  results.scrollTop=0
 }
 $('search').oninput=search
 function open(){change('atlas');$('search').value='';search();mx=player.x;mz=player.z;zoom=.77;select(goal)}
 $('map').onclick=$('mini').onclick=open
 $('jump').onclick=()=>{if(selected){goal=route=null;warp(selected);change('')}}
 $('nav').onclick=()=>{if(preview){goal=selected;route=preview;change('')}}
 $('clear').onclick=()=>{goal=route=null;select(null)}
 $('center').onclick=()=>{mx=player.x;mz=player.z;redraw()}
 function adjust(k){zoom=clamp(zoom*k,.14,4);redraw()}
 $('plus').onclick=()=>adjust(1.5);$('minus').onclick=()=>adjust(1/1.5)
 big.canvas.onwheel=e=>{e.preventDefault();adjust(Math.exp(-e.deltaY*.002))}
 let drag
 big.canvas.onpointerdown=e=>{big.canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,mx,mz]}
 big.canvas.onpointermove=e=>{if(!drag)return;mx=clamp(drag[2]-(e.clientX-drag[0])/zoom,-1180,1480);mz=clamp(drag[3]-(e.clientY-drag[1])/zoom,-2410,1970);redraw()}
 big.canvas.onpointerup=e=>{
  if(drag&&Math.hypot(drag[0]-e.clientX,drag[1]-e.clientY)<6){
   let b=big.canvas.getBoundingClientRect(),x=mx+(e.clientX-b.x-b.width/2)/zoom,z=mz+(e.clientY-b.y-b.height/2)/zoom
   let s=net.nearest(x,z,null,null,net.around(x,z,3));if(s&&s.d<75)select(s)
  }drag=null
 }
 big.canvas.onpointercancel=()=>drag=null;window.addEventListener('resize',redraw)
 function update(n,time){
  near=n;let v=Math.round(Math.abs(player.v)*3.6)
  if(km!==v){km=v;$('speed').textContent=v;speedometer(v)}
  $('gear').textContent=player.v<-.2?'R':v?'D'+Math.min(6,Math.floor(v/28)+1):'N'
  $('trip').textContent=(player.trip/1000).toFixed(2)+' KM'
  let r=n?.e.r
  if(r?.en&&label!==r.en){
   label=r.en;let zh=document.createElement('small');zh.textContent=r.zh
   $('street').replaceChildren(label,zh)
  }
  let wrong=r?.one&&player.v>2&&Math.cos(player.ang-n.e.ang)<-.68
  const loc=wrong?'Wrong way · 逆線行車':district(player)
  if($('area').textContent!==loc){$('area').textContent=loc;$('area').style.color=wrong?'#ff735a':''}
  if(goal&&time-lastCalc>.5){
   lastCalc=time
   if(Math.hypot(player.x-goal.x,player.z-goal.z)<15){goal=route=null;tell('Destination reached')}
   else route=plan(goal)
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
 return {open,update}
}
