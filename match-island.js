import {IslandModel} from './island-model.js'

const steel = 0x748781
const concrete = 0xb6aea0
const bronze = 0x504b41
const warm = 0xffd17e
const cool = 0xabddff

function bridge(m, a, b, bottom, depth, type = 'open') {
  const [x0,d0] = a, [x1,d1] = b
  const dx = x1-x0, dd = d1-d0, length = Math.hypot(dx,dd), yaw = Math.atan2(dd,dx)
  const pos = (t, offset = 0) => [x0 + t*dx - dd/length*offset, d0 + t*dd + dx/length*offset]
  const [x,d] = pos(.5)
  const closed = type === 'glass', green = type === 'green'
  const edge = green ? 0x748d79 : closed ? 0x9b9e93 : concrete
  const tall = closed ? 2.55 : 1.15
  m.box(x,bottom+.31,d,length,.62,depth,concrete,yaw,true)
  for (const side of [-1,1]) {
    const [px,pd] = pos(.5,side*(depth/2-.12))
    m.box(px,bottom+.74,pd,length,.34,.24,edge,yaw)
    m.box(px,bottom+.68+tall,pd,length,.16,.23,edge,yaw)
    if (closed) m.pane(px,bottom+.79+tall/2,pd,length,tall,.14,0x638888,yaw)
    const panels = Math.ceil(length / (closed ? 1.95 : 2.8))
    for (let j=0;j<=panels;j++) {
      const [qx,qd] = pos(j/panels, side*(depth/2-.10))
      m.box(qx,bottom+.74+tall/2,qd,.13,tall,.15,edge,yaw)
      if (green && j < panels) {
        const [rx,rd] = pos((j+1)/panels, side*(depth/2-.10))
        m.beam([qx,bottom+.68,qd],[rx,bottom+1.9,rd],.14,.17,edge)
      }
    }
  }
  if (closed) m.box(x,bottom+3.43,d,length,.25,depth+.33,edge,yaw,true)
  for (const [px,pd] of [a,b]) {
    m.post(px,pd,bottom+.15,edge,.64)
    m.box(px,bottom-.16,pd,1.43,.43,1.57,edge,yaw)
  }
}

function shopfront(m, x, d, step, color, sign, glow = false) {
  const y = m.ground(x,d) + .13, inward = Math.sign(-x), yaw = inward * Math.PI / 2
  m.box(x,y+1.51,d,.16,2.96,step,color)
  const slots = {PARKnSHOP:0,NOODLES:7,PHARMACY:8,CAFE:1,GROCERY:12,BAKERY:6,HERBS:14,
    'TEA SHOP':13,'DRIED SEAFOOD':12,'ROAST MEATS':6,RESTAURANT:13,'CHINESE MEDICINE':8}
  const slot=slots[sign[1]] ?? [0,1,3,6,7,9,12,13,14,15][Math.round(Math.abs(d*2.3+x))%10]
  m.display(x+inward*.1,y+1.44,d,2.47,step*.93,slot)
  for (const k of [-3,-1,1,3])
    m.box(x+inward*.14,y+1.44,d+k*step*.155,.08,2.52,.055,bronze)
  m.box(x+inward*.14,y+2.32,d,.09,.055,step*.93,bronze)
  if(glow)m.light(x+inward*.17,y+2.7,d,.04,.055,step*.89,0xf4d7a0)
  m.box(x+inward*.48,y+2.97,d,1.13,.18,step+.1,color)
  m.sign(x+inward*.25,y+3.33,d,step*.9,.74,sign,glow?'#334b63':'#345549','#fff2d1',yaw)
}

function tenement(m, x, d, length, floors, facade, band, awning) {
  const y = m.ground(x, d), sign = Math.sign(-x)
  const bays = Math.ceil(length/2.16), spacing = length/bays
  for (let floor=0;floor<floors;floor++) {
    const level = y + 4.1 + floor*2.83
    m.box(x,level+1.29,d,.22,2.76,length,facade)
    m.box(x+sign*.2,level+.04,d,.68,.36,length,band)
    for (let j=0;j<bays;j++) {
      const p = d-length/2+(j+.5)*spacing
      m.pane(x+sign*.13,level+1.49,p,.09,1.81,spacing*.85, (floor+j)%3 ? 0x536e70 : 0x7c8581)
      for (const z of [-.28,.28]) m.box(x+sign*.2,level+1.49,p+z,.12,1.88,.035,band)
      if ((floor+j*2)%4!==1) {
        const ac = p+spacing*.23
        m.box(x+sign*.34,level+.65,ac,.46,.39,.58,0xc1b9a8)
        for (let v=-1;v<=1;v++)m.box(x+sign*.575,level+.64+v*.075,ac,.02,.034,.39,0x6a716b)
      }
    }
  }
  if (awning) m.box(x+sign*.7,y+2.9,d,1.6,.24,length,awning)
}

function arches(m,x,d1,d2,base,bays,floor,stone,tone) {
  const width=(d2-d1)/bays, r=width*.4, sign=Math.sign(-x)
  m.box(x,base+floor*.5,(d1+d2)/2,.29,floor,d2-d1,stone)
  for(let j=0;j<bays;j++) {
    const d=d1+(j+.5)*width, y=base+floor-r-.7, gx=x+sign*.2
    m.pane(gx,(base+y)/2,d,.10,y-base,r*2,tone)
    for(let k=-4;k<=4;k++) {
      const u=k*r/4.8, rise=Math.sqrt(r*r-u*u)
      m.pane(gx,y+rise/2,d+u,.1,rise,r/4.45,tone)
    }
    for(let k=0;k<12;k++) {
      const a=k*Math.PI/12,b=(k+1)*Math.PI/12
      m.beam([gx,y+Math.sin(a)*r,d+Math.cos(a)*r],[gx,y+Math.sin(b)*r,d+Math.cos(b)*r],.23,.29,0x968777)
    }
    for(const s of [-1,1])m.box(gx,(base+y)/2,d+s*r,.28,y-base,.24,0xa69685)
    for(let k=-2;k<=2;k++)m.box(gx+sign*.062,base+floor*.4,d+k*r*.34,.072,floor*.8,.035,0x44595a)
    for(let k=1;k<=3;k++)m.box(gx+sign*.063,base+k*floor/5,d,.075,.06,r*1.95,0x44595a)
  }
}

function shelter(m,x,d,length,width,color,light) {
  const y=m.ground(x,d)
  m.box(x,y+.13,d,width,.23,length,0xaead9f,0,true)
  const edge=x-width*.47
  m.box(edge,y+.27,d,.10,.07,length,0xe1ba47)
  for(let k=-1;k<=1;k++) m.post(x+width*.26,d+k*length*.39,y+2.67,color,.15)
  for(let i=0;i<7;i++) {
    const lateral=(i-3)*width/7
    const roof=y+2.97-.21*(lateral/width*2)**2
    m.box(x+lateral,roof,d,width/7+.04,.14,length+.65,color)
    if(i===1||i===5)m.light(x+lateral,roof-.091,d,.085,.023,length+.35,light)
  }
  m.box(x+width*.47,y+1.49,d,.11,2.41,length,0x6e99a1)
  for(let n=-1;n<=1;n++) m.pane(x+width*.43,y+1.63,d+n*length/3,.064,1.88,length/3-.10,0x547e8d)
}

function king(m) {
  shelter(m,9.44,17,28,.78,0xa9ad9d,cool)
  m.sign(9.76,1.66,13.2,3.8,1.27,['炮台山','Fortress Hill'],'#275792','#dceeff',-Math.PI/2)
  m.railing(9.49,32,46,steel)
  for(let j=0;j<8;j++) {
    const d=3.5+j*5.8
    shopfront(m,d<6?-5.64:-5.2,d,5.6,[0xaf7359,0x3a5b64,0x8d594d,0x9d8265][j%4],[["百佳",'PARKnSHOP'],['粥麵','NOODLES'],['北角','NORTH POINT'],['藥房','PHARMACY']][j%4],true)
    m.sign(-4.8,5.2+j%3*1.1,d,1.3,.86,[['超市'],['茶餐廳'],['藥房'],['北角']][j%4],['#9c3528','#2865a8','#cf6d28','#3b7964'][j%4])
    m.light(-4.97,2.73,d,.11,.045,3.7,j%2 ? cool : 0xffa866)
  }
  m.damp([[4,0],[5,16],[6,47]],1.3,0x58626d)
  m.damp([[7,0],[8,20],[9,47]],1.29,0x65626b)
}

function chaiWan(m) {
  bridge(m,[-18.9,52.7],[15.7,59.6],6.55,3.28,'green')
  for(const [x,d,reach] of [[-17.5,54,-1],[14,59,1]]) m.beam([x,6.9,d],[x+reach*8,2.6,d+8],1.98,.57,0x758577)
  for(let j=0;j<10;j++) {
    const d=7+j*9, center=d<28?6.1:2.5-(d-34)*.19
    if(d<21||d>29)m.planter(center,d,1.41,7,.12)
  }
  m.damp([[.05,-8],[-.2,12],[-.9,23],[-2.9,34],[-12.5,83]],6.5,0x848884)
  m.damp([[12.5,-6],[12.8,4],[10.6,25],[8.1,41],[1.6,77]],6.65,0x879190)
}

function gloucester(m) {
  for(let j=0;j<13;j++) {
    const d=9+j*7.3
    if(d<49||d>64&&d<94)m.planter(8.04,d,1.31,7.18)
  }
  for(let j=0;j<5;j++) {
    const x=42+j*2.02, d=16+j*7.8, y=m.ground(x,d)
    m.pane(x,y+12,d,1.18,22.1,6.2,0x416577)
    m.box(x-.62,y+12,d,.26,22.5,6.65,0xbfbab1)
    for(let k=1;k<8;k++)m.box(x-.7,y+k*2.85,d,.13,.12,6.4,0xadb1ab)
  }
}

function connaughtWest(m) {
  const front=15.5
  for(let j=0;j<8;j++) {
    const d=front+j*6.1
    const x=-7.4+(d-15)*.17
    m.planter(x,d,1.6,5.3,-.15)
    m.box(x+1.01,m.ground(x,d)+.34,d,.32,.7,5.9,0xbab4a9,-.15,true)
  }
  m.sign(-7.4,3.67,17.3,3.42,1.42,['Sai Ying Pun','西營盤'],'#135477','#f9f6e5',0,'↖')
  m.sign(-7.4,2.08,17.3,4.14,1.36,['Eastern Street','東邊街'],'#dfa629','#2a302e',0,'↖')
  for(const x of [-8.8,-6.2])m.post(x,17.3,4.5,0x727b76,.17)
  m.post(-6.55,9.5,1.12,0xe4b735,.32)
  m.box(-6.55,1.14,9.5,.37,.15,.39,0xece4ce)
}

function hennessy(m) {
  for(const x of [3.72,6.04])m.post(x,15.6,2.7,steel,.12)
  m.sign(4.92,2.69,15.6,3.18,.87,['Hennessy Road','軒尼詩道'],'#ded7c2','#252725',.14,'↔')
  m.railing(4.26,16.8,24,0xb4a473)
}

function ecoTree(m) {
  tenement(m,-6.64,29,24.5,10,0xc58e57,0xad7347,0xbc8630)
  tenement(m,-7.12,11,7.5,6,0xb6aa8c,0xd2be99,0x355555)
  m.sign(-6.93,9.02,11.3,4.9,4.5,['頤庭酒店','ECO TREE HOTEL'],'#242d30','#f4eee1',Math.PI/2)
  m.sign(-7.05,3.02,11.7,4.77,.86,['頤庭酒店','Eco Tree Hotel'],'#20292b','#fff9de',Math.PI/2)
  for(const d of [8.1,10.5,12.9,15.3]) {
    m.beam([-7.10,5.21,d],[-4.51,3.95,d],.12,.13,steel)
    m.beam([-6.97,3.9,d],[-4.51,3.95,d],.12,.12,steel)
  }
  m.slopedPane(-7.10,5.21,-4.51,3.95,11.66,7.39,0x486d7b)
  m.box(-5.73,3.94,11.66,2.55,.08,7.39,0x759597)
  for (const [d,color] of [[19,0x5a6449],[23.5,0x316552],[28,0x964a31],[32.5,0x866939],[37,0x74443f]]) shopfront(m,-6.42,d,4.45,color,['海味','DRIED SEAFOOD'])
  m.railing(-3.2,7.3,32,0x777c68)
}

function connaughtCentral(m) {
  bridge(m,[-23,9.6],[43,15.4],7.35,4.4,'glass')
  bridge(m,[-23,38.2],[43,40.4],8.05,4.8,'glass')
  // Shape the island with low parapets where the mapped slip roads divide.
  const ribbon = [[-4.06,9.2],[.7,12.1],[7.9,13.9],[15.4,13.8],[20.1,12.0],[24.4,9.4],[27.1,5.9]]
  for (let i=1;i<ribbon.length;i++) {
    const [a,ad]=ribbon[i-1], [b,bd]=ribbon[i]
    for(const side of [-1,1]) {
      const offset=side*1.17
      const x=(a+b)/2,d=(ad+bd)/2+offset
      const h=m.ground(x,d)
      const len=Math.hypot(a-b,ad-bd), yaw=Math.atan2(bd-ad,b-a)
      m.box(x,h+.37,d,len+.18,.62,.28,0xb0a18c,yaw,true)
      m.light(x,h+.68,d,len-.08,.075,.12,warm,yaw)
    }
    const x=(a+b)/2,d=(ad+bd)/2
    m.box(x,m.ground(x,d)+.16,d,Math.hypot(a-b,ad-bd)+.18,.23,2.27,0x5e5b53,Math.atan2(bd-ad,b-a))
  }
  for (const d of [9,18,36,46,65]) {
    m.lamp(-17.8,d,7.65,2.8,warm)
    m.lamp(d>27?44:26.7,d,7.1,-2.1,warm)
  }
  for(let j=0;j<13;j++) {
    const x=-28-j*.3,d=4.2+j*.40
    m.pane(x,11.1,d,.25,13.4,1.04,j%3 ? 0x50838e : 0x71aeb9,.61)
    for(let f=0;f<5;f++)m.light(x+.14,6.2+f*2.15,d,.035,.11,.75,j%2 ? cool : 0xefcba5,.61)
  }
}

function shauKeiWan(m) {
  for(let j=0;j<9;j++) {
    const d=7+j*6.17
    const x=d<19?18.18:(17.4-(d-19)*.388)
    shopfront(m,x,d,6.05,[0x934a3d,0x985349,0x8e4f46,0x7c6452][j%4],[['茶餐廳','CAFE'],['雜貨','GROCERY'],['藥房','PHARMACY']][j%3])
    tenement(m,x+.33,d,6.28,5,0xb88a83,0xcba8a1,0x8d554d)
  }
  for(const [x,d] of [[-9,23],[-11.5,30],[-14,36],[-16.9,42]]) tenement(m,x,d,5.45,5,0xac817d,0xbf9289,0x664e48)
  m.railing(13.1,7.4,16.2,0xa7a08a)
}

function harcourt(m) {
  bridge(m,[-10,76.6],[49,54.4],7.45,3.8,'open')
  bridge(m,[1.2,90.1],[65.5,77],10.3,4.35,'glass')
  bridge(m,[-16.6,44.1],[-8.8,76.6],7.45,3.35,'open')
  for(let d=11;d<=74;d+=10.3) {
    const left=-18.1 + d*d/586
    const right=25.4+d*d/274
    m.lamp(left,d,8.7,3.95)
    m.lamp(right,d,11,-3.5)
  }
  m.damp([[-2,-11],[-1.5,17],[2.6,40],[9.4,63],[23,86]],6.4,0x75624b)
  m.damp([[13,-11],[13.5,0],[13.8,17],[16,36],[22.5,54],[36,76]],7.2,0x77624d)
}

function desVoeux(m) {
  arches(m,17.75,11.8,35.9,1.18,4,11.4,0x9d9081,0x44606a)
  arches(m,19.66,37.3,53.7,1.18,3,6.9,0xa69d8e,0x516568)
  m.sign(-6.12,11.75,9.27,1.55,5.6,['中藥','HERBS'],'#e7dfd4','#243b40')
  for(let j=0;j<5;j++) shopfront(m,-6.65,8.7+j*6.18,5.96,0x7f7466,[['西港城','WESTERN MARKET'],['茶行','TEA SHOP'],['藥材','HERBS']][j%3])
  for(let j=0;j<4;j++) shopfront(m,17.61,14.9+j*6.05,5.75,0x544e49,[['海味','SEAFOOD'],['餅家','BAKERY']][j%2])
  for(const [x,d] of [[4.8,7.8],[3.5,11.4],[15.4,10.1]]) m.post(x,d,2.08,steel,.095)
}

function johnston(m) {
  shelter(m,3.36,19.3,13.9,1.36,0x40806d,0xe6eeee)
  m.railing(2.72,12.0,26.1,0x46816c)
  const signX = 3.5, signDepth = 12.17, signYaw = -.016
  const signHeight = m.ground(signX, signDepth) + 2.93
  for (const offset of [-.58, .58]) {
    m.post(signX + offset * Math.cos(signYaw), signDepth + offset * Math.sin(signYaw), signHeight - .60, steel, .095)
  }
  m.sign(signX,signHeight,signDepth,1.6,1.14,["柯布連道","O'Brien Road"],'#e7e5d1','#294e42',signYaw)
  for(let j=0;j<10;j++) {
    const d=16.3+j*3.2, x=15.53+j*.07, y=m.ground(x,d)
    m.box(x+.25,y+8.34,d,.17,12.6,3.21,j%2 ? 0x4d8560 : 0x528261)
    m.post(x,d,y+14.65,0x486f4e,.15)
    for(let f=0;f<7;f++) {
      const h=y+2.13+f*1.91
      m.box(x-.035,h,d,.14,.1,3.22,0x8c825a)
      if((j+f)%2===0)m.beam([x-.08,h,d-1.6],[x-.08,h+1.88,d+1.6],.07,.075,0x6f7852)
    }
  }
}

function queensway(m,installed) {
  bridge(m,[-24,36.8],[33,42.2],8.18,4.45,'open')
  for(let j=0;j<14;j++) {
    const x=-24+j*4.05,d=37+j*.365
    m.beam([x,8.77,d-2.1],[x+3.93,10.55,d-1.74],.13,.13,0xe1ded0)
    m.beam([x,10.55,d-2.1],[x+3.93,8.77,d-1.74],.13,.13,0xe1ded0)
  }
  for(const [x,d] of [[5.69,13],[5.01,26],[4.43,38],[4.8,50],[6.15,62]]) m.railing(x,d,d+11,0x9a8471)
  if(installed?.has('united'))return
  m.sign(29.72,9.8,27.9,8.4,1.68,['統一中心','UNITED CENTRE'],'#23343f','#e0e3d7',-Math.PI/2)
  for(let j=0;j<12;j++) {
    const d=23+j*3.3,x=-24.3-j*.07
    for(let f=0;f<4;f++) {
      m.box(x,2.4+f*3.2,d,1.3,.58,3.32,0xd7d7c9)
      m.pane(x+.38,3.5+f*3.2,d,.19,1.7,3.26,0x627d88)
    }
  }
}

function queensCentral(m) {
  for(const [x,d,len] of [[-7.8,7.9,11.8],[-7.78,19.8,11.8],[-7.8,32.1,12.2],[6.79,11.7,8.2],[6.82,33.7,8.7]]) {
    tenement(m,x,d,len,9,x<0?0xb7ada3:0xd1c5b3,x<0?0x9e968d:0xa59b89,0x4d6256)
    for(let j=-1;j<=1;j++) shopfront(m,x+Math.sign(-x)*.37,d+j*len/3,len/3,[0x447f48,0xaa7c32,0x4b5150][j+1],[['百貨','STORE'],['燒味','ROAST MEATS'],['中醫','CHINESE MEDICINE']][j+1])
  }
  for(const [x,d,signs,c] of [[-6.98,12.6,['金行','JEWELLER'],'#29518b'],[-6.77,32.3,['茶莊','TEA'],'#557249'],[6.2,41.6,['藥房','PHARMACY'],'#477645']]) m.sign(x,4.72,d,1.37,1.55,signs,c)
}

function queensEast(m) {
  const right=15.45
  for(let j=0;j<15;j++) {
    const d=3+j*2.38
    m.box(right+.17,6,d,.29,11.6,2.38,0xb6a591)
    m.box(right-.12,6.42,d,.52,12.22,.44,0xc6b8a1)
  }
  m.sign(right-.42,7.72,17.1,13.6,5.75,['胡忠大廈','WU CHUNG HOUSE'],'#252b31','#eae8df',-Math.PI/2)
  m.sign(right-.43,7.8,28.9,8.54,5.74,['CENTRAL','WAN CHAI'],'#262d39','#bac5cf',-Math.PI/2)
  for(let j=0;j<7;j++) {
    const d=9+j*3.2
    m.pane(right-.45,1.55,d,.11,2.68,3.06,0x536468)
    m.box(right-1.5,3,d,2.55,.24,3.25,0xb5ab97)
  }
  shelter(m,9.76,26,14.5,2.1,0x6b7977,0xf1f1da)
  m.sign(9.2,2.7,18.7,2.52,.87,['巴士站','BUS STOP'],'#5a6d77','#fcf7dc')
  for(const d of [11,21,29,38]) {
    shopfront(m,-8.9,d,6.2,0xafaaa0,[['灣仔','WAN CHAI'],['酒樓','RESTAURANT']][d%2])
    m.box(-8.7,5.04,d,.29,1.63,6.23,d%2 ? 0x34465a : 0x2e3337)
  }
}

function chater(m,installed) {
  bridge(m,[-13.6,52.55],[10.5,55.22],7.45,4.16,'glass')
  if(installed?.has('central'))return
  for(let j=0;j<9;j++) {
    const z=20+j*3.74, y=m.ground(-11.1,z)
    m.pane(-11.16,y+2.35,z,.13,4.24,3.58,0x526974)
    m.box(-10.96,y+3.44,z,.51,7.05,.41,0xcec2b1)
    m.box(-11.05,y+7.15,z,.49,.56,3.75,0xd2c7b7)
  }
  m.sign(-10.82,5.15,29.2,6.85,1.42,['遮打大廈','CHATER HOUSE'],'#383a39','#ede5d1',Math.PI/2)
  for(let j=0;j<7;j++) {
    const d=57+j*4,x=8.66-j*.1, y=m.ground(x,d)
    m.pane(x,y+5.51,d,.15,9.8,3.59,0x586a6c)
    m.box(x-.13,y+5.51,d,.76,10.55,.54,0xc5b6a3)
  }
}

const designs = new Map([
  [17,king],[18,chaiWan],[19,gloucester],[20,connaughtWest],[21,hennessy],[22,ecoTree],
  [23,connaughtCentral],[25,shauKeiWan],[26,harcourt],[27,desVoeux],[28,johnston],
  [29,queensway],[30,queensCentral],[31,queensEast],[32,chater],
])

export function matchIsland(world, data, stops, net, installed) {
  const scenes = []
  for (const stop of stops) {
    const design = designs.get(stop.profile.index+1)
    if (!design || (data.storePilot && design === queensCentral)) continue
    const anchor = design === connaughtCentral ? {...stop,x:-1208.83,z:2983.87} : stop
    const model = new IslandModel(world, anchor)
    design(model,installed)
    scenes.push({stop, group:model.finish()})
  }
  return (x,z) => {
    for (const {stop,group} of scenes) group.visible = (stop.x-x)**2+(stop.z-z)**2 < 290**2
  }
}

// Preserve the mapped approaches and stairs, while drawing each replaced span once.
const replacedSpans = new Map([
  // Sidewalks carried by the road decks in cotton-fit.js.
  ['-1368.86,3905.45', 2],
  ['-1372.63,3915.21', 1],
  ['-1358.51,3690.03', 10],
  ['-1329.09,3663.99', 8],
  ['7195.87,5143.32', 2],
  ['-1189.49,2971.28', 2],
  ['-1200.6,3042.64', 1],
  ['-494.22,3374.13', 1],
  ['-488.02,3304.99', 6],
  ['-536.77,3491.24', 3],
  ['-1198.28,3102.07', 2],
])

export function islandFootbridges(bridges) {
  return bridges.flatMap(bridge => {
    if(bridge.p[0]?.join(',')==='-1418.82,3710.03')return [
      bridge,
      {kind:'steps',p:[bridge.p[0],[-1432.9,3713.9]]},
      {kind:'steps',p:[bridge.p.at(-1),[-1425.1,3681.2]]}
    ]
    const count = replacedSpans.get(bridge.p[0]?.join(','))
    if (count === undefined) return [bridge]
    return bridge.p.length-count >= 2 ? [{...bridge,p:bridge.p.slice(count)}] : []
  })
}
