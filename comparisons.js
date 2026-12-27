import {sources,licenses} from './street-photos.js'

// Survey camera and drive start are distinct. A camera may stand across the
// street or on a pavement. The car always starts in the adjacent lane.
const locations=[
 ['lkfcorner','Lan Kwai Fong',"D'Aguilar Street",'Lan Kwai Fong',[-1489.1,27.9,3203.2],[-1496,29.55,3213.0],52],
 ['sohobar','SoHo','Staunton Street','Shelley Street',[-1744.8,46.75,3126],[-1752.96,47.79,3128.5],49],
 ['sogo','Causeway Bay','Hennessy Road','East Point Road',[1551,8.95,3319],[1504,14.6,3291],33],
 ['newtown','Mong Kok','Argyle Street','Sai Yeung Choi Street South',[10.5,8,-1035],[-12,17.22,-1059],47],
 ['pedder','Central','Pedder Street','Queen’s Road Central',[-1333.7,12.15,3149.35],[-1323.4,16.23,3160.5],62],
 ['queens','Central','Queen\'s Road Central','Pedder Street',[-1345,13.63,3186.5],[-1334.35,15.68,3178.2],46],
 ['bank','Mong Kok','Nathan Road','Argyle Street',[-83,7.9,-1012],[-49,29,-1059],74]
]
const approaches=[
 ['queensway-east','Queensway · Cotton Tree Drive approach',882502505,[-878.2,10.68,3346.75],[-849.2,8.99,3365.25],29],
 ['queensway-west','Queensway · Cotton Tree Drive ramp',882502505,[-831.9,11.35,3361.1],[-857.2,8.3,3364.4],42],
 ['queensway-side','Queensway · ramp edge',882502505,[-850.2,9.41,3354.2],[-853.2,8.35,3365.4],48],
 ['justice-in','Queensway · Justice Drive entrance',1206722411,[-393,11.5,3531.9],[-358,10.05,3530.7],49],
 ['justice-out','Queensway · Justice Drive exit',242113667,[-354,13.2,3537],[-327.5,12.56,3529.3],49],
 ['arsenal','Arsenal Street Flyover',41501961,[53.7, 9.59, 3361.75],[62.02, 6.57, 3388.66]],
 ['gascoigne','Gascoigne Road Flyover',53470406,[840.34, 13.64, 432.48],[837.48, 12.12, 452.66]],
 ['hill','Hill Road Flyover',31846855,[-3358.85, 14.05, 2456.69],[-3351.2, 12.11, 2437.72]],
 ['cotton','Cotton Tree Drive',85320760,[-930.38, 19.67, 3500.55],[-906.61, 17.69, 3507.02]]
]
export function comparisonViews(net){
 function shot(key,title,road,cross,eye,aim,fov,id){
  const [x,,z]=eye,[tx,,tz]=aim,angle=Math.atan2(tx-x,z-tz)
  const point=net.nearest(x,z,angle,e=>id?e.r.id===id:e.r.en===road&&!e.r.deck&&!e.r.tunnel,net.around(x,z,5))
  if(!point)throw Error('No mapped start for '+key)
  return {...point,key,title,road,cross,id,view:{eye,aim,fov,heading:angle*180/Math.PI,pitch:0,time:'day'}}
 }
 return {fronts:locations.map(row=>shot(...row)),landings:approaches.map(([key,name,id,eye,aim,fov=36])=>shot(key,name,name,'',eye,aim,fov,id))}
}
export async function compare(rows,capture,landing){
 const root=document.createElement('main')
 document.body.style.touchAction='pan-y'
 root.id='comparison'
 root.innerHTML=`<style>
 #comparison{position:fixed;inset:0;z-index:2000;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;background:#10151b;color:#f6f6f5;font:14px system-ui;text-align:left;padding:0 max(3vw,calc((100vw - 1360px)/2)) 44px}
 #comparison *{touch-action:pan-y;box-sizing:border-box}
 #comparison header{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:16px;background:#10151bf7;padding:calc(17px + env(safe-area-inset-top)) 0 15px;border-bottom:1px solid #ffffff29;flex-wrap:wrap}
 #comparison nav{display:flex;gap:14px;flex-wrap:wrap;margin-top:14px;color:#ccd5da}
 #comparison article{scroll-margin-top:114px}
 #comparison h1{font-size:21px;letter-spacing:-.45px;margin:0 auto 0 0}
 #comparison h2{font-weight:650;font-size:18px;margin:0 0 10px;letter-spacing:-.3px}
 #comparison a{color:inherit;text-decoration:none}
 #comparison a:hover{color:#ffcb51}
 #comparison article{max-width:1220px;margin:32px auto 56px}
 #comparison .pair{display:grid;gap:10px;grid-template-columns:repeat(2,minmax(0,1fr))}
 #comparison img,#comparison canvas{display:block;width:100%;height:auto;background:#202932;border-radius:6px}
 #comparison .pair a{position:relative;display:block;align-self:start}
 #comparison .pair span{position:absolute;top:10px;left:10px;padding:6px 10px;background:#10161eea;border-radius:4px;color:white;font-weight:600;font-size:12px}
 #comparison small{display:block;margin:9px 0;color:#b5bec9;line-height:1.6;font-size:12px}
 #comparison h2 em,#comparison output{color:#ffd05e;font:600 13px system-ui;letter-spacing:.2px}
 #comparison h2 em{display:block;margin-bottom:4px}
 #comparison .single{max-width:900px}
 #comparison .single .pair{grid-template-columns:1fr}
 #comparison footer{padding:18px 0;color:#bec6d0;border-top:1px solid #ffffff29}
 @media(max-width:650px){#comparison header{gap:10px;font-size:12px}#comparison h1{font-size:17px}#comparison h2{font-size:16px}#comparison article{margin:20px auto 38px}
 #comparison .pair{gap:5px}#comparison .pair span{font-size:10px;top:4px;left:4px;padding:3px 5px}#comparison small{font-size:11px}#comparison .stack .pair{grid-template-columns:1fr} }
 @media(min-width:651px){#comparison button{display:none}}
 #comparison button{background:#26333e;color:white;border-radius:5px;padding:7px}
 </style><header><h1>${landing?'Flyover landings':'Hong Kong storefronts'}</h1><output>Rendering…</output>
 ${landing?'':'<button>Stack views</button>'}<a href="?review=${landing?'fronts':'landings'}">${landing?'Storefronts':'Flyover landings'}</a>
 <a href="?review=roads">Roads</a><a href="./">Free drive ↗</a></header><nav aria-label="Jump to view"></nav><section></section><footer>© OpenStreetMap contributors · <a href="credits.txt">Sources and licences ↗</a></footer>`
 const section=root.querySelector('section'),progress=root.querySelector('output'),button=root.querySelector('button')
 if(button)button.onclick=()=>{button.textContent=section.classList.toggle('stack')?'Side by side':'Stack views'}
 const shots=[]
 for(const p of rows){
  const source=sources[p.key],article=document.createElement('article')
  article.id=p.key
  const jump=document.createElement('a')
  jump.href='#'+p.key
  jump.textContent=landing?p.title:({lkfcorner:'Lan Kwai Fong',sohobar:'SoHo',sogo:'SOGO',newtown:'New Town Mall',pedder:'Pedder Street',queens:'Queen’s Road',bank:'Shanghai Commercial Bank'})[p.key]
  root.querySelector('nav').append(jump)
  if(landing)article.className='single'
  const driver='?view='+p.key
  article.innerHTML=`<h2>${landing?p.title:'<em>'+p.title+'</em>'+p.road+' × '+p.cross}</h2><div class="pair">
   ${source?`<a href="${source.url}" target="_blank" rel="noopener"><img src="shop-photos/${p.key}.webp" width="${source.size[0]}" height="${source.size[1]}" alt="${p.title} street photograph"><span>Photo · ${source.year}</span></a>`:''}
   <a href="${driver}"><canvas aria-label="In-game view at ${p.title}"></canvas><span>In game · Drive ↗</span></a></div>
   <small>${source?`<a href="${source.url}" target="_blank" rel="noopener">${source.author} · Wikimedia Commons</a> · <a href="${licenses[source.license]}">${source.license}</a> · Perspective-corrected textures on modelled surfaces.${p.key==='sogo'?[sources.entrance,sources.interior].map(q=>' <a href="'+q.url+'">'+q.author+' · '+q.license+' ↗</a>').join(' · '):''}`:'Select the image to drive the approach.'}</small>`
  const canvas=article.querySelector('canvas')
  canvas.width=p.key==='bank'?636:864;canvas.height=source?Math.round(canvas.width*source.size[1]/source.size[0]):486
  section.append(article);shots.push({p,canvas})
 }
 document.body.append(root)
 const initial=rows.find(p=>p.key===location.hash.slice(1))
 if(initial)document.getElementById(initial.key).scrollIntoView()
 for(const [i,{p,canvas}] of shots.entries()){
  await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,30)))
  const img=capture(p,canvas)
  canvas.getContext('2d').drawImage(img,0,0)
  progress.textContent=(i+1)+' / '+rows.length
 }
}
