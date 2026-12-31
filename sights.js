import {regionSights} from './regional-places.js'

// Category, English and local names, OSM feature location, then a separate
// pickup point on the connected street network. Never route inside a building.
const records=[
 ["Landmark","Hong Kong Observation Wheel","香港摩天輪",-850,2735,"Man Kwong Street",-868.36,2677.31,"Ferris Wheel"],
 ["Landmark","Peak Tower","凌霄閣",-2062,4291,"Mount Austin Road",-2111.952,4290.114,"Victoria Peak 山頂"],
 ["Landmark","International Commerce Centre","環球貿易廣場",-1007,733,"Nga Cheung Road",-1054.624,713.275,"ICC sky100"],
 ["Landmark","M+","M+博物館",-1118,1016,"Museum Drive",-1141.47,882.983,"museum West Kowloon"],
 ["Landmark","Hong Kong Space Museum","香港太空館",207,1742,"Salisbury Road",200.57,1704.32,"planetarium"],
 ["Landmark","Kowloon Mosque","九龍清真寺",177,1248,"Nathan Road",211.14,1249.22,"Islamic Centre"],
 ["Landmark","Western Market","西港城",-2023,2513,"Morrison Street",-2004.79,2517.77,"Sheung Wan"],
 ["Landmark","Two International Finance Centre","國際金融中心二期",-1105,2736,"Finance Street",-1081.228,2695.499,"IFC 2IFC"],
 ["Landmark","Bank of China Tower","中銀大廈",-872,3397,"Queensway",-856.765,3354.41,"BOC"],
 ["Landmark","Tsim Sha Tsui Clock Tower","前九廣鐵路鐘樓",-48,1817,"Salisbury Road",-77.91,1780.06,"TST"],
 ["Landmark","Central Plaza","中環廣場",375,3326,"Fleming Road",413.69,3378.93,"Wan Chai"],
 ["Landmark","SOGO Causeway Bay","崇光百貨",1463,3276,"Hennessy Road",1463.69,3302.34,"East Point Centre"],
 ["Landmark","HSBC Main Building","滙豐總行大廈",-1099,3288,"Queen's Road Central",-1110.49,3330.014,"HSBC headquarters"],
 ["Landmark","The Peninsula","半島酒店",184,1649,"Salisbury Road",187.14,1688.71,"hotel"],
 ["Landmark","Court of Final Appeal","終審法院",-997,3224,"Des Voeux Road Central",-1009.375,3271.863],
 ["Landmark","Chungking Mansions","重慶大廈",278,1510,"Nathan Road",237.51,1520.04],
 ["Landmark","Argyle Centre","旺角中心",-50,-1080,"Nathan Road",-68.14,-1078.73,"Mong Kok"],
 ["Landmark","Hong Kong Convention and Exhibition Centre","香港會議展覽中心",265,3044,"Expo Drive Central",263.99,3032.61,"HKCEC"],
 ["Culture","Hong Kong Cultural Centre","香港文化中心",16,1797,"Salisbury Road",3.158,1720.329],
 ["Culture","Hong Kong Museum of Art","香港藝術館",209,1824,"Salisbury Road",200.57,1704.32],
 ["Culture","Hong Kong Museum of History","香港歷史博物館",749,889,"Chatham Road South",702.899,873.687],
 ["Culture","Hong Kong Science Museum","香港科學館",783,983,"Granville Road",811.38,1015.45],
 ["Culture","Xiqu Centre","戲曲中心",-286,890,"Canton Road",-216.204,884.312],
 ["Culture","Hong Kong Film Archive","香港電影資料館",5371,2754,"Lei King Road",5384.361,2741.199],
 ["Culture","Man Mo Temple","文武廟",-2042,2891,"Hollywood Road",-2025.945,2870.718],
 ["Culture","Tai Kwun","大館",-1648,3178,"Old Bailey Street",-1691.79,3154.78],
 ["Culture","Blue House","藍屋",431,3999,"Hing Wan Street",426.009,4011.369],
 ["Culture","Hong Kong Central Library","香港中央圖書館",2028,3319,"Causeway Road",1995.23,3274.25],
 ["Culture","Flagstaff House Museum of Tea Ware","茶具文物館",-771,3514,"Cotton Tree Drive",-830.56,3448.36],
 ["Culture","Hong Kong Arts Centre","香港藝術中心",88,3305,"Fenwick Street",58.64,3311.85],
 ["Culture","The Hong Kong Racing Museum","香港賽馬博物館",1024,3966,"Wong Nai Chung Road",986.813,3954.626],
 ["Culture","Government House","香港禮賓府",-1315,3460,"Upper Albert Road",-1325.79,3398.75],
 ["Culture","St. John's Cathedral","聖約翰座堂",-1068,3450,"Garden Road",-1024.8,3490.85],
 ["Culture","University Museum and Art Gallery","香港大學美術博物館",-3184,2907,"Bonham Road",-3176.99,2879.219],
 ["Culture","Police Museum","警隊博物館",-73,4689,"Coombe Road",-56.41,4723.93],
 ["Culture","1881 Heritage","前水警總區總部",3,1660,"Salisbury Road",9.18,1707.75],
 ["Culture","Lin Fa Temple","蓮花宮",2359,3367,"Lin Fa Kung Street West",2345.72,3357.23],
 ["Culture","PMQ","元創方",-1865,2933,"Hollywood Road",-1854.308,2900.179],
 ["Culture","Hong Kong Visual Arts Centre","香港視覺藝術中心",-1101,3690,"Kennedy Road",-1096.788,3730.459],
 ["Culture","Hong Kong Heritage Discovery Centre","香港文物探知館",-23,1187,"Kowloon Park Drive",-67.406,1200.838],
 ["Culture","Shau Kei Wan Tin Hau Temple","筲箕灣天后廟",6236,3314,"Shau Kei Wan Main Street East",6215.648,3318.581],
 ["Culture","Lo Pan Temple","魯班先師廟",-3923,2991,"Pok Fu Lam Road",-3858.788,3014.267],
 ["Culture","K11 MUSEA","K11人文購物藝術館",518,1723,"Salisbury Road",494.71,1664.98],
 ["Outdoors","Victoria Park","維多利亞公園",1927,3032,"Victoria Park Road",1862.45,2855.32],
 ["Outdoors","Kowloon Park","九龍公園",48,1045,"Nathan Road",197.8,1035.28],
 ["Outdoors","Tamar Park","添馬公園",-444,3224,"Tim Mei Avenue",-348.346,3247.869],
 ["Outdoors","Hong Kong Park","香港公園",-845,3614,"Kennedy Road",-799.921,3672.05],
 ["Outdoors","Avenue of Stars","星光大道",519,1761,"Salisbury Road",482.44,1669.9],
 ["Outdoors","Ocean Park","海洋公園",442,6805,"Ocean Park Road",389.698,6866.656],
 ["Outdoors","Golden Bauhinia Square","金紫荊廣場",397,2852,"Expo Drive East",416.729,2858.364],
 ["Outdoors","Sun Yat Sen Memorial Park","中山紀念公園",-2543,2231,"Connaught Road West",-2556.18,2350.54],
 ["Outdoors","Repulse Bay Beach","淺水灣泳灘",2662,8212,"Beach Road",2775.253,8055.121],
 ["Outdoors","Wan Chai Gap Park","灣仔峽公園",-57,4758,"Mount Cameron Road",-26.97,4749.647],
 ["Outdoors","Aberdeen Promenade","香港仔海濱公園",-1567,6951,"Aberdeen Praya Road",-1561.959,6936.644],
 ["Outdoors","Hung Hom Promenade","紅磡海濱花園",1868,1047,"Hung Luen Road",1821.778,951.084],
 ["Outdoors","Ap Lei Chau Waterfront Promenade","鴨脷洲海濱長廊",-1433,7192,"Wai Fung Street",-1399.58,7243.32],
 ["Outdoors","Aldrich Bay Promenade","愛秩序灣海濱花園",6000,3004,"Oi Yin Street",5990.759,3036.17],
 ["Outdoors","Stanley Ma Hang Park","赤柱馬坑公園",3978,10193,"Stanley Main Street",4153.41,10107.62],
 ["Outdoors","Kowloon Walled City Park","九龍寨城公園",1949,-2486,"Carpenter Road",1935.73,-2285.16],
 ["Outdoors","Cyberport Waterfront Park","數碼港海濱公園",-4043,5758,"Bel-air Avenue",-3905.138,5690.464],
 ["Outdoors","Happy Valley Racecourse","跑馬地馬場",1094,4272,"Wong Nai Chung Road",1096.57,4268.5],
 ["Outdoors","Hong Kong Stadium","香港大球場",1919,4058,"Eastern Hospital Road",1918.999,3969.729],
 ["Outdoors","Hong Kong Coliseum","香港體育館",1234,972,"Salisbury Road",1120.98,960.39],
 ["Outdoors","Southorn Playground","修頓遊樂場",201,3656,"Luard Road",160.49,3654.55],
 ["Outdoors","Wan Chai Sports Ground","灣仔運動場",784,3182,"Tonnochy Road",737.69,3200.45],
 ["Outdoors","Queen Elizabeth Stadium","伊利沙伯體育館",925,3865,"Morrison Hill Road",928.075,3895.237],
 ["Outdoors","Kowloon Tsai Park","九龍仔公園",1402,-2418,"La Salle Road",1232.081,-2366.116],
 ["Outdoors","Wan Chai Park","灣仔公園",625,3787,"Cross Lane",617.747,3718.616],
 ["Shopping","Times Square","時代廣場",1251,3500,"Sharp Street East",1267.57,3541.85],
 ["Shopping","Pacific Place","太古廣場",-505,3632,"Supreme Court Road",-523.59,3698.83],
 ["Shopping","The Peak Galleria","山頂廣場",-2058,4365,"Peak Road",-2116.23,4369.32],
 ["Shopping","Langham Place Shopping Mall","朗豪坊購物商場",-153,-947,"Shanghai Street",-180.4,-941.86],
 ["Shopping","Harbour City","海港城",-244,1508,"Canton Road",-90.62,1474.84],
 ["Shopping","Cityplaza I","太古城中心第一期",4884,2685,"King's Road",4865.62,2723.85],
 ["Shopping","Stanley Plaza","赤柱廣場",4059,9974,"Carmel Road",4080.82,9948.18],
 ["Shopping","Stanley Market","赤柱市集",4381,10166,"Stanley New Street",4366.543,10125.177],
 ["Shopping","Temple Street Night Market (North)","廟街夜市",28,-119,"Temple Street",25.18,-118.46],
 ["Shopping","Wanchai Market","灣仔街市",384,3869,"Wan Chai Road",411.965,3867.544],
 ["Shopping","Causeway Bay Market","銅鑼灣街市",2241,2648,"Electric Road",2221.114,2639.615],
 ["Shopping","Sai Ying Pun Market","西營盤街市",-2846,2669,"Second Street",-2845.05,2641.52],
 ["Shopping","North Point Market","北角街市",3654,2082,"Pak Fuk Road",3654.539,2106.466],
 ["Shopping","Ocean Terminal","海運大廈",-283,1640,"Canton Road",-64.98,1599.6],
 ["Shopping","Mong Kok Computer Centre","旺角電腦中心",112,-944,"Nelson Street",109.98,-953.68],
 ["Shopping","Hollywood Shopping Centre","荷李活購物中心",52,-814,"Sai Yeung Choi Street South",42.769,-812.344],
 ["Shopping","The Landmark","置地廣場",-1204,3186,"Ice House Street",-1155.199,3200.153],
 ["Shopping","Elements","圓方",-897,586,"Nga Cheung Road",-986.82,548.52],
 ["Shopping","MOKO","新世紀廣場",266,-1490,"Luen Wan Street",189.896,-1381.311],
 ["Shopping","Hysan Place","希慎廣場",1415,3354,"Kai Chiu Road",1426.65,3382.39],
 ["Shopping","Central Market","中環街市",-1503,2877,"Jubilee Street",-1519.596,2856.959],
 ["Shopping","The One","尖沙咀",279,1122,"Granville Road",284.26,1142.36],
 ["Landmark","Jardine House","怡和大廈",-1117,2986,"Connaught Road Central",-1134.76,3020],
 ["Landmark","One Island East","港島東中心",4469,2644,"Westlands Road",4432.84,2644.189],
 ["Landmark","The Center","中環中心",-1575,2814,"Queen's Road Central",-1614.309,2869.11],
 ["Transport","Central Star Ferry Pier","中環天星碼頭",-914,2555,"Man Kwong Street",-944.779,2621.88],
 ["Transport","Tsim Sha Tsui Star Ferry Pier","尖沙咀碼頭",-107,1757,"Salisbury Road",-93.54,1770.27],
 ["Transport","North Point (East) Ferry Pier","北角（東）渡輪碼頭",3180,1744,"Java Road",3222.08,1933.54],
 ["Transport","North Point (West) Ferry Pier","北角（西）渡輪碼頭",3072,1770,"North Point Estate Lane",3076.48,1927.57],
 ["Transport","Sai Wan Ho Ferry Pier","西灣河渡輪碼頭",5571,2616,"Tai Hong Street",5561.24,2626],
 ["Transport","Central-Mid-Levels Escalator System","中環至半山自動扶手電梯系統",-1604,2975,"Wellington Street",-1607.49,2968.79],
 ["Transport","Peak Tram • Garden Road","花園道",-1138,3588,"Garden Road",-1144.208,3572.192],
 ["Transport","Fortress Hill Station","炮台山站",2402,2485,"King's Road",2381.61,2475.74,"MTR"],
 ["Transport","East Tsim Sha Tsui Station","尖東站",523,1599,"Chatham Road South",537.9,1595.83,"MTR"],
 ["Transport","North Point Station","北角站",3169,2114,"Tsat Tsz Mui Road",3175.35,2141.6,"MTR"],
 ["Transport","Sai Wan Ho Station","西灣河站",5388,3142,"Shau Kei Wan Road",5390.24,3139.59,"MTR"],
 ["Transport","Tai Koo Station","太古站",4773,2809,"Kornhill Road",4771.37,2800.79,"MTR"],
 ["Transport","Shau Kei Wan Station","筲箕灣站",6068,3426,"Tung Hei Road",6064.256,3415.392,"MTR"],
 ["Transport","Sai Ying Pun Station","西營盤站",-2819,2720,"Third Street",-2818.17,2697.6,"MTR"],
 ["Transport","Heng Fa Chuen Station","杏花邨站",7183,3691,"Shing Tai Road",7221.76,3654.49,"MTR"],
 ["Transport","Wan Chai Station","灣仔站",295,3590,"Hennessy Road",294.41,3584.84,"MTR"],
 ["Transport","Chai Wan Station","柴灣站",6917,5027,"Lee Chung Street",6891.83,5021.521,"MTR"],
 ["Transport","Tin Hau Station","天后站",2258,3070,"King's Road",2251.992,3064.035,"MTR"],
 ["Transport","HKU Station","香港大學站",-3554,2882,"Pok Fu Lam Road",-3561.38,2891.96,"MTR"],
 ["Transport","Kowloon Station","九龍站",-865,562,"Nga Cheung Road",-974.92,519.14,"MTR"],
 ["Transport","Prince Edward Station","太子站",-175,-1601,"Nathan Road",-180.27,-1599.96,"MTR"],
 ["Transport","Quarry Bay Station","鰂魚涌站",4018,2418,"King's Road",4103.96,2385.47,"MTR"],
 ["Transport","Austin Station","柯士甸站",-350,638,"Wui Cheung Road",-353.37,615.03,"MTR"],
 ["Transport","Hung Hom Station","紅磡站",1262,786,"Salisbury Road",1137.64,771.29,"MTR"],
 ["Transport","Hong Kong West Kowloon Station","香港西九龍站",-523,700,"Lin Cheung Road",-607.986,691.334,"High Speed Rail"],
 ["Transport","To Kwa Wan Station","土瓜灣站",1818,-772,"Ma Tau Wai Road",1818.184,-772.0,"MTR"],
 ["Transport","Kennedy Town Station","堅尼地城站",-4288,3187,"Smithfield",-4284.729,3193.994,"MTR"],
 ["Transport","Exhibition Centre Station","會展站",586,3144,"Hung Hing Road",585.595,3110.729,"MTR"],
 ["Transport","Wong Chuk Hang Station","黃竹坑站",-256,6881,"Heung Yip Road",-257.26,6875.6,"MTR"],
 ["Transport","Mong Kok East Station","旺角東站",271,-1328,"Luen Wan Street",213.769,-1306.508,"MTR"],
 ["Transport","Olympic Station","奧運站",-1007,-870,"Sham Mong Road",-967.78,-885.25,"MTR"],
 ["Transport","Mong Kok Station","旺角站",-69,-1055,"Nathan Road",-63.76,-1056.01,"MTR"],
 ["Transport","Yau Ma Tei Station","油麻地站",57,-336,"Waterloo Road",57.17,-335.15,"MTR"],
 ["Transport","Sheung Wan Station","上環站",-1790,2570,"Man Wa Lane",-1790.95,2569.75,"MTR"],
 ["Transport","Central Station","中環站",-1144,3133,"Chater Road",-1141.84,3131.91,"MTR"],
 ["Transport","Admiralty Station","金鐘站",-504,3433,"Drake Street",-507.018,3431.577,"MTR"],
 ["Transport","Causeway Bay Station","銅鑼灣站",1376,3319,"Hennessy Road",1376.01,3319.28,"MTR"],
 ["Transport","Sham Shui Po Station","深水埗站",-784,-2292,"Yu Chau Street",-865.14,-2194.89,"MTR"],
 ["Transport","Jordan Station","佐敦站",172,560,"Nathan Road",175.82,559.73,"MTR"],
 ["Transport","Ho Man Tin Station","何文田站",1297,65,"Chung Hau Street",1264.667,52.826,"MTR"],
 ["Transport","Whampoa Station","黃埔站",2015,563,"Hung Hom Road",1933.44,508.4,"MTR"],
 ["Transport","Lei Tung Station","利東站",-1448,7540,"Lei Tung Estate Road",-1447.72,7528.73,"MTR"],
 ["Transport","South Horizons Station","海怡半島站",-2194,7426,"Yi Nam Road",-2195.68,7431.78,"MTR"],
 ["Transport","Tsim Sha Tsui Station","尖沙咀站",239,1370,"Carnarvon Road",238.855,1368.198,"MTR"],
 ["Transport","Shek Kip Mei Station","石硤尾站",-115,-2422,"Tai Hang Tung Road",90.997,-2378.956,"MTR"],
 ["Transport","Hong Kong Station","香港站",-1278,2746,"Man Cheung Street",-1269.83,2727.04,"MTR Airport Express"]
]
export const categories={
 Landmark:['#ffcb4e','M0 -6L1.8 -2L6 -2L2.7 1L3.7 5.6L0 3L-3.7 5.6L-2.7 1L-6 -2L-1.8 -2Z'],
 Culture:['#dfbaff','M-6 -2L0 -6L6 -2Z M-5 4H5V6H-5Z M-4 -1H-2V3H-4Z M-1 -1H1V3H-1Z M2 -1H4V3H2Z'],
 Outdoors:['#78e4ac','M0 -7L-5 0H-3L-6 4H-1V6H1V4H6L3 0H5Z'],
 Shopping:['#ffa78e','M-5 -2H5L6 5H-6Z M-3 -2V-3A3 3 0 0 1 3 -3V-2H1.5V-3A1.5 1.5 0 0 0 -1.5 -3V-2Z'],
 Transport:['#8edaff','M-4 -5Q0 -7 4 -5V3L2 4L4 6H2L0 4L-2 6H-4L-2 4L-4 3Z M-2.8 -3.5H2.8V0H-2.8Z M-2 1A1 1 0 1 0 -2 3A1 1 0 1 0 -2 1 M2 1A1 1 0 1 0 2 3A1 1 0 1 0 2 1']
}
const cache=new WeakMap()
export function destinations(net){
 if(!cache.has(net)){
  const list=[]
  for(const [rows,regional] of [[records,false],[regionSights,true]])for(const [type,name,zh,x,z,street,ax,az,alias=''] of rows){
   const stop=net.nearest(ax,az,null,e=>Boolean(e.r.regional)===regional&&e.r.en===street&&!e.r.deck&&!(regional?e.r.covered:e.r.tunnel))
   if(!stop||stop.d>2)continue
   stop.poi={name,zh,x,z,type,alias,regional,search:[name,zh,type,alias,street].join(' ').toLowerCase()}
   list.push(stop)
  }
  cache.set(net,list)
 }
 return cache.get(net)
}
export function findSight(net,value){
 if(!value)return
 const key=value.toLowerCase()
 return destinations(net).find(({poi:p})=>[p.name,p.zh,p.alias,...p.alias.split(' ')].some(k=>k.toLowerCase()===key))
}
const shapes={}
export function badge(c,p,x,y,r){
 const [color,d]=categories[p.type]
 c.save();c.translate(x,y);c.scale(r/10,r/10)
 c.beginPath();c.arc(0,0,10,0,Math.PI*2);c.fillStyle=color;c.fill()
 c.strokeStyle='#132331';c.lineWidth=1.8;c.stroke()
 c.fillStyle='#132331';c.fill(shapes[p.type]??=new Path2D(d),'evenodd');c.restore()
}
