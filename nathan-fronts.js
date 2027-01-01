import * as T from 'three'
import {height} from './elevation.js'
import {compact} from './mobile-profile.js'
import {shopRecords} from './shop-records.js'
import {localTenant} from './storefronts.js'
import {photosReady,shopTexture} from './photo-fronts.js'
import {nightFactor} from './world.js'
import {nathanArtwork,nathanTile,drawNathanFront} from './nathan-shops.js'
import corridorSurvey from './pilot-data/corridors.json' with {type:'json'}
import selection from './pilot-data/selection.json' with {type:'json'}

const south=-780,north=-1275
const across=([x,z])=>(x-.192*z-133)/Math.hypot(1,.192)
const origins=new Set(selection['mong-kok'].replace)
const argyleLandmarks=new Set([5259,5279,5369,5370])
const crossStreets=new Set(['Shantung Street','Argyle Street','Fife Street','Mong Kok Road','Nelson Street','Soy Street','Dundas Street'])
const surveyedUpperFloors=new Set([5431,18611,5430,15776,5090,5210,...corridorSurvey.map(row=>row[0])])
// Anchor the reference podiums to their clipped ground-floor footprints.
const anchors=new Map([
 [5350,{id:'grand',en:'GRAND PLAZA',zh:'雅蘭中心',u:.44}],
 [5504,{id:'hollywood',en:'HOLLYWOOD PLAZA',zh:'荷李活商業中心',u:.25}],
 [5476,{id:'sincere',en:'SINCERE',zh:'先施',u:.46}],
 [5210,{id:'wai-fung',en:'WAI FUNG PLAZA',zh:'惠豐中心',u:.81}],
 [5499,{id:'sun-hing',en:'TOKYO TOWN',zh:'東京銀座',u:.55}],
 [18609,{id:'dbs',en:'DBS',zh:'星展銀行'}],
])
const area=points=>points.reduce((total,[x,z],i)=>{
 const [a,b]=points[(i+1)%points.length]
 return total+x*b-z*a
},0)
const faceKey=(a,b)=>`${a[0]},${a[1]}:${b[0]},${b[1]}`

function frame(a,b){
 const width=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/width,tz=(b[1]-a[1])/width
 const nx=-tz,nz=tx
 const point=(u,d=0)=>[a[0]+u*tx+d*nx,a[1]+u*tz+d*nz]
 const mid=point(width/2)
 return {a,b,width,tx,tz,nx,nz,point,mid,side:Math.sign(across(mid)),depth:Math.abs(across(mid))}
}

function crossSegments(roads){
 return roads.flatMap(({en,p,w,tunnel,deck})=>tunnel||deck||!crossStreets.has(en)?[]:p.slice(1).map((b,i)=>({a:p[i],b,w})))
  .filter(({a,b})=>Math.min(Math.abs(across(a)),Math.abs(across(b)))<52&&Math.min(a[1],b[1])<south+30&&Math.max(a[1],b[1])>north-25)
}

function crossFront(face,segments){
 if(face.width>21||Math.min(Math.abs(across(face.a)),Math.abs(across(face.b)))>23||face.depth>30)return false
 const [x,z]=face.mid
 return segments.some(({a,b,w})=>{
  const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
  if(l<.15||Math.abs((dx*face.tx+dz*face.tz)/l)<.96)return false
  const t=((x-a[0])*dx+(z-a[1])*dz)/(l*l)
  if(t<-.08||t>1.08)return false
  const nx=a[0]+dx*t-x,nz=a[1]+dz*t-z,d=nx*face.nx+nz*face.nz
  return d>Math.max(2,w/2-.4)&&d<w/2+7
 })
}

function buildingBase(points){
 let y=-Infinity
 for(let i=0;i<points.length;i++){
  const [x,z]=points[i],[a,b]=points[(i+1)%points.length]
  const steps=Math.max(1,Math.ceil(Math.hypot(a-x,b-z)/8))
  for(let j=0;j<=steps;j++)y=Math.max(y,height(x+(a-x)*j/steps,z+(b-z)*j/steps))
 }
 return y
}

export function nathanFrontPlan(data,installed){
 const found=[],cross=crossSegments(data.roads),survey=installed?.has('mong-kok')
 for(const [i,raw] of data.buildings.entries()){
  if(raw.regional||raw.openBelow||!raw.p?.some(p=>p[1]>north-20&&p[1]<south+20&&Math.abs(across(p))<29))continue
  if(argyleLandmarks.has(i))continue
  const points=raw.p.filter((p,j)=>!j||Math.hypot(p[0]-raw.p[j-1][0],p[1]-raw.p[j-1][1])>.03)
  const end=points.at(-1),start=points[0]
  if(points.length>2&&Math.hypot(end[0]-start[0],end[1]-start[1])<.03)points.pop()
  if(points.length<3||Math.abs(area(points))<1)continue
  if(area(points)>0)points.reverse()
  const y=buildingBase(points),high=Math.max(1.65,Math.min(410,+raw.h||12))
  if(high<4.5)continue
  const faces=points.map((a,k)=>frame(a,points[(k+1)%points.length]))
  for(const face of faces){
   const {mid,side,nx,nz,width,depth}=face
   if(mid[1]>south||mid[1]<north||width<3.4||depth<12||depth>28.5)continue
   const main=side*(nx-.192*nz)<-.78
   if(!main&&!crossFront(face,cross))continue
   // A small E/W group duplicates a podium polygon under an adjoining tower.
   // Keep the frontage whose wall actually faces the carriageway.
   const seed=(Math.imul(Math.round(mid[0]*10),19349663)^Math.imul(Math.round(mid[1]*10),83492791))>>>0
   const anchor=main?anchors.get(i):undefined
   const style=(anchor?.id==='wai-fung'||/Hollywood|commercial/i.test(`${raw.name||''} ${raw.type||''}`)&&width>13||width>28)?'podium':high>40&&seed%3===0?'glass':seed%4===2?'stone':'tile'
   const mural=survey&&origins.has(i)
   const floors=style==='podium'?[4.65,8.20,11.55]:style==='glass'?[4.12,7.38,10.55]:[3.82,6.76,9.68]
   const top=y+Math.min(high-.19,floors[2])
   found.push({...face,main,raw,seed,style,y,top,mural,floors,high,anchor,index:i,shops:[]})
  }
 }
 const fronts=found.filter(face=>!face.main||!found.some(other=>{
  if(other===face||!other.main||other.side!==face.side||other.depth>face.depth+.075)return false
  // Coextensive footprints can be shopping podiums under separately mapped towers.
  if(other.depth>=face.depth-.075&&other.high>=face.high)return false
  const a=Math.min(face.a[1],face.b[1]),b=Math.max(face.a[1],face.b[1])
  const c=Math.min(other.a[1],other.b[1]),d=Math.max(other.a[1],other.b[1])
  return Math.min(b,d)-Math.max(a,c)>(b-a)*.57
 }))
 // The clipped map layer omits the Nathan Road wall of the Hua Chiao podium.
 // LandsD already supplies the complete building where the survey is loaded.
 const hua=frame([-70.57,-1138.73],[-63.78,-1104.03])
 const y=height(...hua.mid)
 fronts.push({...hua,main:true,mural:survey,style:'podium',y,top:y+11.55,high:14.5,
  floors:[4.65,8.2,11.55],seed:95819,index:-1,anchor:{id:'hua',en:'HUA CHIAO COMMERCIAL CENTRE',zh:'華僑商業中心'},
  shops:[{u:7.1,record:[0,0,'Bonjour','卓悅','cosmetics']},
   {u:17.7,record:[0,0,'Bank of Communications','交通銀行','bank']},
   {u:27.2,record:[0,0,'Café de Coral','大家樂','restaurant']}]})
 for(const record of shopRecords){
  const [x,z]=record
  if(z>south+5||z<north-6||Math.abs(across(record))>44)continue
  let best=Infinity,matched
  for(const f of fronts){
   const dx=x-f.a[0],dz=z-f.a[1],u=dx*f.tx+dz*f.tz,d=dx*f.nx+dz*f.nz
   if(u<-.55||u>f.width+.55||d< -9||d>3)continue
   const score=Math.abs(d)+(f.main?0:1.2)+Math.max(-u,u-f.width,0)*3
   if(score<best){best=score;matched=[f,T.MathUtils.clamp(u,.65,f.width-.65)]}
  }
  if(matched&&!matched[0].shops.some(s=>s.record[2]===record[2]&&Math.abs(s.u-matched[1])<2.5)){
   matched[0].shops.push({u:matched[1],record})
  }
 }
 for(const f of fronts){
  const {anchor,shops,width}=f
  if(anchor?.u){
   const desired=anchor.u*width
   const choices=[desired,desired+5,desired-5,desired+9,desired-9]
   const u=choices.find(at=>at>2.2&&at<width-2.2&&shops.every(p=>Math.abs(at-p.u)>3.6))
   if(u!==undefined)shops.push({u,record:[0,0,anchor.en,anchor.zh,'mall_entry']})
  }
  shops.sort((a,b)=>a.u-b.u)
 }
 return fronts
}

function kind(type){
 if(type==='mall_entry')return 'lobby'
 if(/journal|convenience|supermarket|bakery|grocery/.test(type))return 'market'
 if(/cafe|fast_food|restaurant|food|bar/.test(type))return 'food'
 if(/medical|pharmacy|herbalist|chemist/.test(type))return 'health'
 if(/jewell?ery|watches/.test(type))return 'gold'
 if(/bank|exchange|office/.test(type))return 'bank'
 if(/fashion|clothes|cosmetics|tailor|shoes/.test(type))return 'fashion'
 return 'service'
}

export function units(face){
 const {width,shops,raw={}}=face,profile=face.architecture?.shop
 const seed=profile?(face.seed^Math.imul(face.edge+1,0x9e3779b1))>>>0:face.seed
 const lobby=profile?.lobby??3,half=(profile?.knownBay??6.9)/2
 const slots=[]
 const add=(l,r,shop)=>{
  const index=slots.length,hash=(seed>>>3)+(index+1)*17
  if(shop){
   const [, ,en,zh,type]=shop.record
   slots.push({l,r,en,zh,kind:kind(type),id:hash,known:true})
  }else if(r-l<3.0||index===0&&width>13&&(seed%lobby===0||raw.name&&seed%lobby===1)){
   const en=raw.name&&!/[㐀-鿿]/.test(raw.name)?raw.name:'ENTRANCE'
   slots.push({l,r,en,zh:raw.name&&/[\u3400-\u9fff]/.test(raw.name)?raw.name:'住客入口',kind:'lobby',id:hash})
  }else{
   const options=profile?.kinds??['service','food','market','fashion','health','bank']
   const k=options[hash%options.length],tenant=k==='gold'?
    [{en:'Kam Shing Jewellery',zh:'金盛珠寶'},{en:'Wing Yu',zh:'永裕金行'},{en:'Hang Fook',zh:'恒福珠寶'}][(hash>>>6)%3]:
    localTenant({service:4,food:1,market:0,fashion:3,health:2,bank:5}[k],hash>>>6)
   slots.push({l,r,en:tenant.en,zh:tenant.zh,kind:k,id:hash})
  }
 }
 const fill=(from,to)=>{
  const span=to-from,n=Math.max(1,Math.round(span/(profile?.bay??4.2+seed%7*.22)))
  for(let i=0;i<n;i++)if(span>.55)add(from+span*i/n,from+span*(i+1)/n)
 }
 let last=0
 for(let i=0;i<shops.length;i++){
  const s=shops[i],previous=shops[i-1],next=shops[i+1]
  if(previous&&s.u-previous.u<1.55)continue
  let lo=Math.max(last,s.u-half),hi=Math.min(width,s.u+half)
  if(previous)lo=Math.max(lo,(s.u+previous.u)/2)
  if(next&&next.u-s.u>=1.55)hi=Math.min(hi,(s.u+next.u)/2)
  if(lo-last<2.75)lo=last
  if(width-hi<2.75)hi=width
  if(hi-lo<1.95)continue
  fill(last,lo);add(lo,hi,s);last=hi
 }
 fill(last,width)
 return slots
}

function surveyedBack(face,shop,mesh){
 if(!mesh?.length||!face.main||!shop.known)return
 const ray=new T.Raycaster()
 ray.near=0;ray.far=8
 ray.ray.direction.set(-face.nx,0,-face.nz)
 const depths=[],inset=Math.min(1.15,(shop.r-shop.l)*.20)
 const maxDepth=Math.min(1.42,face.depth-12.45)
 for(const u of [shop.l+inset,(shop.l+shop.r)/2,shop.r-inset]){
  for(const y of [1.40,2.48]){
   const [x,z]=face.point(u,5),[wx,wz]=face.point(u)
   ray.ray.origin.set(x,height(wx,wz)+y,z)
   const hit=ray.intersectObjects(mesh,false).find(h=>h.face&&Math.abs(h.face.normal.dot(ray.ray.direction))>.7)
   if(hit&&hit.distance>=5-maxDepth&&hit.distance<=7.45)depths.push(5-hit.distance)
  }
 }
 if(depths.length<3||Math.max(...depths)-Math.min(...depths)>.46)return
 return Math.max(...depths)+.036
}

export function nathanFronts(world,data,net,{installed}={}){
 const plates=shopTexture('nathan',[-62,-1030]),towers=shopTexture('nathan-towers',[-56,-923])
 const fronts=nathanFrontPlan(data,installed),covered=new Map(),surveyCutoffs=new Map(),tiles=new Map()
 for(const f of fronts){
  if(!f.mural&&f.raw){
   if(!covered.has(f.raw))covered.set(f.raw,new Map())
   covered.get(f.raw).set(faceKey(f.a,f.b),f.top)
   if(surveyedUpperFloors.has(f.index))surveyCutoffs.set(f.raw,Math.max(surveyCutoffs.get(f.raw)??0,f.top))
  }
  f.units=units(f)
  const key=Math.floor(f.mid[1]/68)
  if(!tiles.has(key))tiles.set(key,{fronts:[],z:(key+.5)*68})
  tiles.get(key).fronts.push(f)
 }
 let art,requested=false,lastX=Infinity,lastZ=Infinity,pending=[]
 const fade=compact?165:260
 const distance=(tile,x,z)=>Math.hypot(x-(.192*tile.z+133),z-tile.z)
 const update=(x,z,dt)=>{
  if(Math.hypot(x-lastX,z-lastZ)>=8){
   lastX=x;lastZ=z
   pending=[]
   for(const tile of tiles.values()){
    const active=distance(tile,x,z)<fade
    if(tile.group)tile.group.visible=active
    else if(active)pending.push(tile)
   }
   pending.sort((a,b)=>distance(a,x,z)-distance(b,x,z))
  }
  for(let i=0,budget=dt?1:3;i<budget&&pending.length;i++){
   const tile=pending.shift()
   if(!art){
    const map=shopTexture('windows',[.192*(north+south)/2+133,(north+south)/2])
    art=nathanArtwork(map,nightFactor,plates,towers)
   }
   if(!requested){requested=true;void photosReady({x:-62,z:-1030})}
   const batch=nathanTile(art,tile.z)
   const surveyed=world.getObjectByName('LandsD mong-kok')?.children
   for(const face of tile.fronts){
    const survey=face.mural?surveyed?.filter(({geometry})=>{
     if(!geometry.boundingBox)geometry.computeBoundingBox()
     const {min,max}=geometry.boundingBox,[a,b]=[face.a,face.b]
     return min.x<Math.max(a[0],b[0])+7&&max.x>Math.min(a[0],b[0])-7&&
      min.z<Math.max(a[1],b[1])+4&&max.z>Math.min(a[1],b[1])-4&&min.y<face.y+2.6
    }):null
    drawNathanFront(batch,face,face.units,face.mural?slot=>surveyedBack(face,slot,survey):null)
   }
   tile.group=batch.finish()
   world.add(tile.group)
  }
 }
 update.owns=raw=>covered.has(raw)
 update.facadeTop=(raw,edge)=>{
  const faces=covered.get(raw)
  if(!faces)return
  const [x,,z]=edge.point(0,0),[a,,b]=edge.point(edge.length,0)
  return faces.get(faceKey([+x.toFixed(2),+z.toFixed(2)],[+a.toFixed(2),+b.toFixed(2)]))
 }
 update.surveyCutoff=raw=>surveyCutoffs.get(raw)
 return update
}
