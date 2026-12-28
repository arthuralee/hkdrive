import {regionStarts} from './regional-places.js'

// Fixed camera starts on mapped carriageways, not straight-line links between districts.
// district, local name, street, approximate X/Z, preferred compass heading, landmark
export const places=[
 ['Causeway Bay','銅鑼灣','Hennessy Road',1478,3302,90,'SOGO crossing'],
 ['Central','中環','Chater Road',-1114,3138,107,'Statue Square & Court of Final Appeal'],
 ['Lan Kwai Fong','蘭桂坊',"D'Aguilar Street",-1483,3193,210,'California Tower'],
 ['SoHo','蘇豪','Staunton Street',-1743,3129,320,'Shelley Street escalator'],
 ['Admiralty','金鐘','Queensway',-660,3460,285,'Bank of China Tower'],
 ['Wan Chai','灣仔','Johnston Road',320,3670,80,'Tram corridor'],
 ['Sheung Wan','上環','Des Voeux Road Central',-1890,2610,110,'Western Market district'],
 ['Sai Ying Pun','西營盤','Des Voeux Road West',-3030,2455,265],
 ['Kennedy Town','堅尼地城','Belcher\'s Street',-4296,2978,260],
 ['Happy Valley','跑馬地','Wong Nai Chung Road',1470,4350,180,'Racecourse'],
 ['Tin Hau','天后',"King's Road",2220,3010,0],
 ['Fortress Hill','炮台山',"King's Road",2440,2440,55],
 ['North Point','北角',"King's Road",3150,2090,85],
 ['Quarry Bay','鰂魚涌',"King's Road",4210,2410,150],
 ['Taikoo','太古',"King's Road",4720,2780,100],
 ['Sai Wan Ho','西灣河','Shau Kei Wan Road',5440,3130,100],
 ['Shau Kei Wan','筲箕灣','Shau Kei Wan Road',6000,3320,100],
 ['Chai Wan','柴灣','Chai Wan Road',7200,4800,90],
 ['Aberdeen','香港仔','Aberdeen Main Road',-1500,6840,80],
 ['Aberdeen Tunnel (Wan Chai entrance)','香港仔隧道（灣仔入口）','Aberdeen Tunnel',1089,4339,165,'Southbound portal'],
 ['Aberdeen Tunnel (Wong Chuk Hang entrance)','香港仔隧道（黃竹坑入口）','Aberdeen Tunnel',916,6322,27,'Northbound portal'],
 ['Wong Chuk Hang','黃竹坑','Wong Chuk Hang Road',-95,6600,85],
 ['Ap Lei Chau','鴨脷洲','Main Street, Ap Lei Chau',-1360,7410,90],
 ['Repulse Bay','淺水灣','Repulse Bay Road',3100,7980,150],
 ['Stanley','赤柱','Stanley Main Street',4290,10140,140],
 ['Pok Fu Lam','薄扶林','Pok Fu Lam Road',-3440,5130,155],
 ['Mid-Levels','半山區','Robinson Road',-1880,3340,80],
 ['The Peak','山頂','Peak Road',-2050,4478,117],
 ['Tai Hang','大坑','Tai Hang Road',2230,4000,180],
 ['Cyberport','數碼港','Cyberport Road',-3870,5720,160],
 ['Chung Hom Kok','舂坎角','Chung Hom Kok Road',3390,9770,90],
 ['Tai Tam','大潭','Tai Tam Road',5300,6910,185],
 ['Mong Kok','旺角','Nathan Road',-54,-927,350,'Argyle Centre'],
 ['Tsim Sha Tsui','尖沙咀','Salisbury Road',200,1693,270,'The Peninsula'],
 ['Moreton Terrace','摩頓臺','Moreton Terrace',1951.7,3357.7,324,'Tai Hang Road Flyover crossing'],
 ['Tsim Sha Tsui','尖沙咀','Nathan Road',231,1594,357,'Chungking Mansions'],
 ['Jordan','佐敦','Temple Street',-18,464,0,'Night market district'],
 ['Yau Ma Tei','油麻地','Nathan Road',72,-285,350],
 ['Prince Edward','太子','Prince Edward Road West',-157,-1530,90],
 ['Tsim Sha Tsui East','尖東','Mody Road',683,1450,90],
 ['Hung Hom','紅磡','Cross-Harbour Tunnel',1082,1030,170,'Kowloon portal'],
 ['Victoria Harbour','維多利亞港','Cross-Harbour Tunnel',1218,1900,170,'Southbound bore'],
 ['West Kowloon','西九龍','Austin Road West',-646,721,270],
 ['Tai Kok Tsui','大角咀','Tai Kok Tsui Road',-890,-1040,340],
 ['Ho Man Tin','何文田','Waterloo Road',238,-560,20],
 ['Tsim Sha Tsui','尖沙咀','Canton Road',-137,1375,175,'Harbour City']
]
export const allPlaces=places.concat(regionStarts)
export const placeRegion=p=>p[7]??Number(p[4]<1930)

export function locate(net,p,names){
 const [,,street,x,z,heading]=p,dir=heading*Math.PI/180
 const regional=p[7]!=null
 const links=regional?net.around(x,z).filter(e=>e.r.regional&&e.r.en===street):names?.get(street)??net.links.filter(e=>e.r.en===street)
 if(!links.length)return
 const closest=net.nearest(x,z,null,null,links)
 if(regional&&closest.d>3)return
 const preferred=net.nearest(x,z,null,e=>Math.cos(e.ang-dir)>.45,links)
 return preferred&&preferred.d<closest.d+(regional?2:22)?preferred:closest
}

export function roadRegion({x,z},r){
 if(r?.easternTunnelLink)return x>8200?5:1
 if((r?.bore||r?.tunnel)&&!r.regional)return z<1930?1:0
 // The eastern harbour shore bends around Lei Yue Mun.
 if(x>-5700&&x<9100&&z>(x<4900?1940:x<6350?2570:2880))return 0
 if(x>-4100&&x<8250&&z>-5500)return 1
 return 5
}
export function district({x,z},r){
 if(r?.easternTunnelLink){
  if(x>8200)return 'Tseung Kwan O · 將軍澳'
  if(x>5400)return 'Lam Tin · 藍田'
  return 'Kai Tak · 啟德'
 }
 if(r?.bore)return r.zh?'Tunnel · 隧道':r.en||'Road underpass · 行車隧道'
 if(r?.tunnel&&!r.regional)return 'Victoria Harbour · 維多利亞港'
 const region=roadRegion({x,z},r)
 let best=Infinity,which
 for(const p of allPlaces){
  if(p[0]==='Victoria Harbour'||p[0].startsWith('Aberdeen Tunnel (')||placeRegion(p)!==region)continue
  const d=(p[3]-x)**2+(p[4]-z)**2
  if(d<best){best=d;which=p}
 }
 return which?which[0]+' · '+which[1]:'New Territories · 新界'
}
