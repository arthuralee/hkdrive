import {journeys,itinerary} from './journeys.js'

// The Nathan Road reference in the photo tour is in Mong Kok.
// Use a second checkpoint here for the mature banyans in Tsim Sha Tsui.
export function parkBanyans(net){
 const point=net.nearest(193,820,null,e=>e.r.en==='Nathan Road'&&e.dz>0)
 return {...point,profile:{road:'Nathan Road',spot:'Kowloon Park banyans',key:'kowloon-park',
  url:'https://commons.wikimedia.org/wiki/File:HK_TST_Nathan_Road_green_Sidewalk_Chinese_Banyan_trees_Aug-2015_DSC_(18).JPG'}}
}

// Use the game's own chase camera, streamed meshes and WebGL renderer.
// Copy the drawing buffer before yielding, so no preserveDrawingBuffer is needed.
export async function review(net,capture,stops,initial,views){
 const trips=journeys.map((_,i)=>itinerary(net,i))
 const root=document.createElement('main')
 root.id='review'
 root.innerHTML=`<style>
 #review{position:fixed;inset:0;z-index:9999;overflow:auto;touch-action:pan-y;background:#10171f;color:#f8fafb;font:14px system-ui;padding:0 3vw 30px;text-align:left}
 #review *{touch-action:pan-y;box-sizing:border-box}
 #review header{position:sticky;top:0;background:#10171ff7;padding:calc(16px + env(safe-area-inset-top)) 0 14px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
 #review h1{font-size:20px;margin:0 auto 0 0;letter-spacing:-.4px}
 #review select,#review header a{font:600 14px system-ui;background:#263342;color:white;border:0;border-radius:8px;padding:9px}
 #review select{max-width:100%}
 #review section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,265px),1fr));gap:18px 12px}
 #review a{display:block;color:white;text-decoration:none}
 #review section a:hover{color:#ffca42}
 #review canvas{display:block;width:100%;height:auto;background:#1d2835;border-radius:8px;margin-bottom:7px}
 #review small{display:block;color:#adbdcb;margin-top:3px;font-size:12px}
 #review span{color:#ffca42;font-variant-numeric:tabular-nums}
 </style><header><h1>Harbour drives</h1><span></span><select aria-label="Camera checkpoints">
 <option>All 20 routes</option><option>Western · both directions</option><option>Cross-Harbour · both directions</option><option>Eastern · both directions</option><option>City approaches</option><option>Beyond the harbour</option><option>Street trees · highlights</option></select><a href="?review=roads">Road comparisons</a><a href="?review=fronts">Storefronts</a><a href="./">Free drive</a></header><section></section>`
 document.body.append(root)
 const select=root.querySelector('select'),grid=root.querySelector('section'),progress=root.querySelector('span')
 const pages=Math.ceil(stops.length/18)
 for(let i=0;i<pages;i++)select.add(new Option('Street trees · '+(18*i+1)+'–'+Math.min(18*i+18,stops.length)))
 const skyline=select.length
 select.add(new Option('Landmark towers'))
 select.add(new Option('Shopping streets'))
 if(initial==='skyline')select.selectedIndex=skyline
 if(initial==='shops')select.selectedIndex=skyline+1
 if(initial==='trees')select.selectedIndex=6
 const retail=document.createElement('select')
 retail.setAttribute('aria-label','Drive from an intersection')
 retail.add(new Option('Drive from any of '+views.junctions.length+' junctions…',''))
 for(const p of views.junctions)retail.add(new Option(p.title,p.key))
 retail.onchange=()=>{if(retail.value)location.href='?view='+retail.value}
 select.after(retail)
 let token=0
 async function show(){
  const generation=++token,mode=select.selectedIndex
  retail.style.display=mode===skyline+1?'':'none'
  grid.replaceChildren()
  root.scrollTop=0
  progress.textContent='Rendering…'
  const shots=[]
  function add(i,d,tag){
   const t=trips[i],p=t.sample(d)
   const a=document.createElement('a'),canvas=document.createElement('canvas')
   canvas.width=480;canvas.height=270
   a.href='?journey='+(i+1)
   const caption=document.createElement('small')
   caption.textContent=mode?tag+' · '+(p.d/1000).toFixed(2)+' km from start':tag+' · '+(t.distance/1000).toFixed(1)+' km'
   a.append(canvas,(i+1)+'. '+t.from+' → '+t.to+'   ↗',caption)
   a.title='Drive from '+t.from+' to '+t.to
   grid.append(a)
   shots.push({p,canvas})
  }
  root.querySelector('h1').textContent=mode>=6?'Street trees':'Harbour drives'
  grid.style.gridTemplateColumns=mode>=skyline?'repeat(auto-fit,minmax(min(100%,335px),1fr))':''
  if(mode>=skyline){
   const high=mode===skyline
   root.querySelector('h1').textContent=high?'Hong Kong skyline':'Shopping streets'
   for(const p of high?views.skyline:views.shops){
    const a=document.createElement('a'),canvas=document.createElement('canvas')
    canvas.width=high?480:720;canvas.height=high?596:432
    a.href='?view='+p.key
    const caption=document.createElement('small')
    caption.textContent=p.road+' · '+({day:'Daylight',sunset:'Sunset',night:'Night'})[p.view.time]+(p.view.rain?' · Rain':'')
    a.append(canvas,p.title,caption)
    grid.append(a)
    shots.push({p,canvas})
   }
  }else if(mode>=6){
   const sample=[0,-1,3,20,26,16,27,51,10,28,31,18,1,45,39,44,79,8,17,36]
   const rows=mode===6?sample.map(i=>i<0?parkBanyans(net):stops.find(s=>s.profile.index===i)).filter(Boolean):stops.slice((mode-7)*18,(mode-6)*18)
   for(const {profile,e,t,x,z} of rows){
    const item=document.createElement('article'),a=document.createElement('a'),canvas=document.createElement('canvas')
    canvas.width=480;canvas.height=270
    a.href='?street='+encodeURIComponent(profile.key||profile.road)
    a.append(canvas,profile.road+'   ↗')
    const ref=document.createElement('a'),caption=document.createElement('small')
    ref.href=profile.url;ref.target='_blank';ref.rel='noopener'
    caption.textContent='Reference photo · '+profile.spot+'   ↗'
    ref.append(caption);item.append(a,ref);grid.append(item)
    shots.push({p:{e,t,x,z},canvas})
   }
  }else if(mode>=1&&mode<=3){
   for(const i of [[0,7],[8,9],[14,15]][mode-1]){
    const {entry,exit}=trips[i]
    for(const [delta,label] of [[-85,'Approach'],[-18,'Entrance'],[8,'Portal'],[140,'Descent']])add(i,entry+delta,label)
    add(i,(entry+exit)/2,'Midpoint')
    for(const delta of [-140,-45,-19,-6,9,72])add(i,exit+delta,delta<0?'Exit':'Departure')
   }
  }else trips.forEach(({entry,exit,distance,crossing},i)=>{
   const d=mode===4?entry*.61:mode===5?exit+(distance-exit)*.54:
    [entry-65,entry-26,entry+12,entry+220,(entry+exit)/2,exit-66,exit-12,exit+40][i%8]
   add(i,d,mode?trips[i].sample(d).e.r.en||'On route':crossing)
  })
  for(const [j,{p,canvas}] of shots.entries()){
   await new Promise(r=>setTimeout(r,30))
   if(token!==generation)return
   canvas.getContext('2d').drawImage(capture(p,canvas),0,0)
   progress.textContent=(j+1)+' / '+shots.length
  }
 }
 select.onchange=show
 await show()
}
