import {southSite,seeded,tree,palm,stones,fence,lamps} from './south-geometry.js'

const stone=0x807968, concrete=0xb8b1a3, metal=0x626f67, glass=0x506d73

function woodland(s, ranges, seed) {
  const random=seeded(seed)
  for(const [x0,x1,z0,z1,count,h,w] of ranges)for(let i=0;i<count;i++){
    const x=x0+(x1-x0)*random(),z=z0+(z1-z0)*random()
    if(s.clearance(x,z)>1.5)tree(s,x,z,h*(.68+random()*.57),w*(.65+random()*.68),random)
  }
}

function walkway(s, path, {width=3.4, enclosed=false, rail=0x83978d}={}) {
  for(let i=1;i<path.length;i++){
    const a=path[i-1], b=path[i], dx=b[0]-a[0], dz=b[2]-a[2]
    const length=Math.hypot(dx,dz), nx=dz/length, nz=-dx/length
    const p=(pt,y,offset=0)=>[pt[0]+nx*offset,pt[1]+y,pt[2]+nz*offset]
    s.beam(p(a,-.50),p(b,-.50),width,1,concrete)
    s.beam(p(a,.02),p(b,.02),width-.3,.09,0x87847b)
    s.beam(p(a,2.82),p(b,2.82),width+.31,.24,0xcfccc0)
    const bays=Math.ceil(length/2.2)
    for(const side of [-1,1]){
      const off=side*(width/2-.09)
      for(const y of [.13,1.05])s.beam(p(a,y,off),p(b,y,off),.14,.13,rail)
      if(enclosed)s.beam(p(a,2.65,off),p(b,2.65,off),.16,.24,rail)
      for(let j=0;j<bays;j++){
        const t=(j+.5)/bays
        const x=a[0]+t*dx+off*nx,z=a[2]+t*dz+off*nz,y=a[1]+(b[1]-a[1])*t
        s.box(x,y+1.37,z,.105,2.85,.105,rail)
        if(enclosed)s.beam([x-dx/bays*.47,y+1.44,z-dz/bays*.47],[x+dx/bays*.47,y+1.44,z+dz/bays*.47],.075,2.49,glass)
        else for(let k=-3;k<=3;k++)s.box(x+k*dx/bays*.11,y+.51,z+k*dz/bays*.11,.043,1.01,.043,rail)
      }
    }
    for(let j=0;j<=Math.ceil(length/22);j++){
      const t=j/Math.ceil(length/22), x=a[0]+t*dx,z=a[2]+t*dz,y=a[1]+t*(b[1]-a[1])-1
      const h=s.ground(x,z)
      if(y-h<.45||s.clearance(x,z)<1.5)continue
      s.box(x,(y+h)/2,z,.9,y-h+.2,1.15,0xaaa79d)
      s.box(x,y-.16,z,width*.72,.50,.97,concrete)
    }
  }
}

function stairs(s,a,b,width=2.3) {
  const dx=b[0]-a[0], dy=b[1]-a[1], dz=b[2]-a[2], length=Math.hypot(dx,dz)
  const steps=Math.max(1,Math.ceil(Math.abs(dy)/.19)), yaw=Math.atan2(dx,-dz)
  s.beam(a,b,width,.42,concrete)
  for(let i=0;i<steps;i++){
    const t=(i+.5)/steps,x=a[0]+t*dx,y=a[1]+t*dy,z=a[2]+t*dz
    s.box(x,y+.14,z,width,.24,length/steps+.01,0xc4bfb4,yaw)
  }
  for(const side of [-1,1]){
    const x=side*width*.47*dz/length,z=-side*width*.47*dx/length
    s.beam([a[0]+x,a[1]+1.18,a[2]+z],[b[0]+x,b[1]+1.18,b[2]+z],.065,.065,metal)
    for(let i=0;i<=1;i+=1/6){
      s.box(a[0]+x+i*dx,a[1]+i*dy+.57,a[2]+z+i*dz,.06,1.12,.06,metal)
    }
  }
}

function facade(s,line,base,floors,{floor=3.2,wall=0xe0dcd0,band=0xc9c8be,window=glass,bays=1.6,balconies=false,ac=false}={}) {
  for(let k=1;k<line.length;k++){
    const a=line[k-1],b=line[k],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
    if(length<.75)continue
    const n=Math.ceil(length/bays), yaw=Math.atan2(dx,-dz),nx=dz/length,nz=-dx/length
    const offset=(p,d,y)=>[p[0]+nx*d,y,p[1]+nz*d]
    for(let i=0;i<floors;i++){
      const y=base+(i+.5)*floor
      s.beam(offset(a,.005,y),offset(b,.005,y),.13,floor,wall)
      s.beam(offset(a,.15,y-floor*.38),offset(b,.15,y-floor*.38),.22,floor*.25,band)
      if(balconies)s.beam(offset(a,.48,y-floor*.27),offset(b,.48,y-floor*.27),.91,.15,wall)
      for(let j=0;j<n;j++){
        const t=(j+.5)/n, x=a[0]+dx*t,z=a[1]+dz*t
        const tint=(i+j)%6===2?0x98acaa:(i+j)%5===1?0x385058:window
        s.box(x+nx*.105,y+.25,z+nz*.105,.05,floor*.57,length/n*.82,tint,yaw)
        s.box(x+nx*.155,y+.25,z+nz*.155,.075,floor*.57,.045,wall,yaw)
        if(balconies) {
          s.box(x+nx*.85,y-floor*.30,z+nz*.85,.075,.52,length/n*.77,0x869893,yaw)
          s.box(x+nx*.9,y-floor*.215,z+nz*.9,.075,.07,length/n*.81,wall,yaw)
        }
        if(ac&&(j+i)%3===0) {
          s.box(x+nx*.30,y-floor*.09,z+nz*.30,.37,.43,length/n*.35,0xb9b3a2,yaw)
          s.box(x+nx*.51,y-floor*.09,z+nz*.51,.055,.26,length/n*.25,0x646562,yaw)
        }
      }
    }
  }
}

function towers(s,data,selected,settings,verticalBands=false) {
  for(const b of data.buildings) {
    if(!selected(b))continue
    let pts=b.p.map(s.coordinates)
    if(Math.hypot(pts[0][0]-pts.at(-1)[0],pts[0][1]-pts.at(-1)[1])<.05)pts.pop()
    const score=pts.reduce((sum,p,i)=>sum+p[0]*pts[(i+1)%pts.length][1]-p[1]*pts[(i+1)%pts.length][0],0)
    if(score<0)pts.reverse()
    const base=Math.max(...pts.map(([x,z])=>s.ground(x,z)))+.06
    const floors=Math.floor(b.h/3)
    for (const [i,a] of pts.entries()) {
      const q=pts[(i+1)%pts.length]
      const dx=q[0]-a[0],dz=q[1]-a[1],length=Math.hypot(dx,dz)
      const mx=(a[0]+q[0])*.5,mz=(a[1]+q[1])*.5
      const incidence=(dx*mz-dz*mx)/(length*Math.hypot(mx,mz))
      if(length<2.1||incidence<.14)continue
      facade(s,[a,q],base,floors,{floor:b.h/floors,...settings})
      if(verticalBands){
        const normalX=dz/length,normalZ=-dx/length
        if(length>8.0)for(const t of [.06,.5,.94]){
          const x=a[0]+dx*t+normalX*.67,z=a[1]+dz*t+normalZ*.67
          s.box(x,base+b.h*.5,z,.62,b.h+.32,.68,0xf3efe5,Math.atan2(dx,-dz))
        }
        s.beam([a[0]+normalX*.4,base+b.h,a[1]+normalZ*.4],[q[0]+normalX*.4,base+b.h,q[1]+normalZ*.4],.83,.52,0xf1ece0)
      }
    }
  }
}

function taiTam(s) {
  const random=seeded(3301)
  for(const side of [-1,1]){
    stones(s,[[side*3.25,-2],[side*3.25,10],[side*3.25,32],[side*3.25,75],[side*3.25,108],[side*3.25,129]],1.03,.46,0x817e70)
    for(let z=0;z<=130;z+=13){
      if(s.clearance(side*3.29,z)>.30)s.box(side*3.29,s.ground(side*3.29,z)+.49,z,.66,1.4,.68,0x8b887b)
    }
    for(let i=0;i<15;i++){
      const x=side*(5+random()*8),z=-2+random()*29
      if(s.clearance(x,z)>1.6)tree(s,x,z,6+random()*5,2.8+random()*2.1,random)
    }
    for(let z=24;z<145;z+=3.6) {
      const x=side*(6+2.8*random())
      if(s.clearance(x,z)>1.4)s.form('crown',x,s.ground(x,z)+1.8,z,2.4,2.8,2.9,0x3d542d,random()*6)
    }
  }
  for (const z of [29,86,131])lamps(s,4.2,z,Math.PI/2,5.6)
}

function pokFuLam(s,data) {
  towers(s,data,b=>/(Fu Fai|Fu On|Fu Lai|Fu King|Fu Ho|Fu Yat|Fu Yi) Y[eu]/.test(b.name||b.n||''),{wall:0xece7dd,band:0xe1dbd0,window:0x454d55,bays:2.3,balconies:true},true)
  woodland(s,[[-85,54,25,108,95,8.2,3.9],[-112,-24,81,153,45,9.2,4.4],[24,95,43,133,33,8.0,3.9]],3401)
}

function shekO(s) {
  const random=seeded(3507)
  for(let z=-3;z<84;z+=2.4){
    let edge=-7-z*.22
    for(let j=0;j<4;j++){
      const x=edge-j*2.8-random()
      if(s.clearance(x,z)<2)continue
      const base=s.ground(x,z), h=2+j*1.42+random()*2.4
      s.form('rock',x,base+h*.16,z,3.4+random(),h,3.5+random()*2,[0xa47b65,0x875e50,0xae8972,0x775f50][j],random()*1.9)
      s.form('rock',x-2,base+.6,z+.4,3.05,1.7,2.4,0xa28067,random()*2.5)
    }
  }
  stones(s,[[15,14],[8,30],[2,45],[-5,58],[-23,94]],.80,.51,stone)
  lamps(s,3.2,28,0,7.2);lamps(s,-7,57,0,7.6);lamps(s,-23,88,0,7.7)
  woodland(s,[[12,50,30,85,15,2.7,2.2]],3509)
}

function victoria(s) {
  const p=[[-1,46],[1,46],[5,47],[8,50],[10,53],[12,59],[13,65],[14,73]]
  const y=-8
  const shades=[0xd0dad3,0xc5d2ca,0xcbd7d1]
  // Recessed ground arcade and a curved curtain wall above it.
  for(let i=1;i<p.length;i++){
    const [x,z]=p[i-1],[X,Z]=p[i]
    for(let floor=0;floor<9;floor++){
      const h=y+4.1+floor*2.8
      s.beam([x,h,z],[X,h,Z],1.3,2.71,0x4f777e)
      s.beam([x,h+1.24,z],[X,h+1.24,Z],1.48,.19,shades[i%3])
      for(let j=0;j<3;j++){
        const f=j/3
        s.box(x+(X-x)*f,h,z+(Z-z)*f,.095,2.8,1.5,shades[i%3],Math.atan2(X-x,-(Z-z)))
      }
    }
    s.box(x,y+1.45,z,.65,3.2,.72,0xd1d6ca)
  }
  s.box(10,6.55,63,14,23,24,0xadc1bc)
  fence(s,[[-5.9,4],[-7,16],[-9,26],[-10.6,40],[-14,48],[-16,58]],1.07,0x607f70)
  woodland(s,[[-23,-13,12,46,9,6.0,3.4],[20,36,8,38,8,6.1,3.6]],3601)
}

function repulse(s) {
  const random=seeded(3702)
  const a=-6.3, b=6, end=41, roofY=2.55
  fence(s,[[a-1.26,-4],[a-1.26,56],[a-1.2,72]],1.1,0x405b51)
  for(let z=b;z<end;z+=3.2){
    const top=s.ground(a,z)+roofY
    s.box(a,top-.15,z,2.48,.18,3.23,0x6b7771)
    s.box(a-.95,top-1.32,z-1.6,.12,2.55,.12,0x5d665f)
    s.box(a+.96,top-1.32,z+1.6,.105,2.55,.10,0x707972)
    s.box(a-.96,top-1.36,z,.055,1.54,2.89,0x88a0a0)
    s.box(a-.64,top-2.06,z,.49,.12,2.86,0x535951)
    s.join([a-1.10,top+.10,z-1.6],[a+1.10,top-.03,z+1.6],.11,.11,0xadb2a5)
  }
  for(const [x,z,h] of [[-11,7,5.8],[-14,20,5.3],[-14,39,5.5],[-16,56,6.6],[7,18,6.5],[9,27,7.5],[11,38,7.9],[15,49,7.4],[18,60,8.0]]) {
    if(s.clearance(x,z)>1.1)palm(s,x,z,h,random)
  }
  for(let z=8;z<70;z+=2.1){
    const x=-10.6-random()*4
    s.form('crown',x,s.ground(x,z)+.6,z,1.6,1.05,2.1,0x4b663c,random()*6)
  }
  for(const [x,z,w,d,floors] of [[-79,164,28,15,5],[-56,172,25,18,5],[-31,181,24,17,5],[43,167,25,17,6],[56,184,23,16,6],[64,202,22,16,7],[70,224,23,17,7],[83,241,26,18,7]]) {
    const h=s.ground(x,z)
    for(let i=0;i<floors;i++){
      const step=i*.72
      s.box(x+step*.42,h+1.5+i*2.85,z+step,w,2.85,d,0xe3e4dc)
      const front=z+step-d*.5-.14
      s.box(x+step*.42,h+1.49+i*2.85,front,w*.95,1.38,.18,0x769ea4)
      s.box(x+step*.42,h+.53+i*2.85,front-.27,w+.33,.22,.82,0xf0eee3)
      for(let j=-4;j<=4;j++)s.box(x+step*.42+j*w/10,h+1.49+i*2.85,front-.12,.115,1.41,.12,0xe4e1d6)
    }
  }
}

function stubbs(s) {
  const edge=[[-5.5,-4],[-5.7,13],[-6.2,28],[-6.4,43],[-3.8,53],[.4,58],[5.1,65],[11,73],[16,78],[24,88]]
  fence(s,edge,1.20,0x74837e)
  stones(s,[[-7,6],[-7.3,18],[-8,36],[-8,47],[-5,56],[-.6,62]],.66,.43,stone)
  stones(s,[[8,12],[8,27],[8,41],[8,48],[13,57],[17,64]],2.4,.6,stone)
  const x=-5,z=10,y=s.ground(x,z)
  s.box(x,y+1.47,z,.085,2.96,.085,0x515b4d)
  s.box(x,y+2.50,z,.48,.75,.10,0xe1b32e)
  for(let i=0;i<4;i++)s.box(x,y+2.44+i*.13,z-.063,.31,.032,.023,0x51493b)
  s.box(x,y+1.25,z-.06,.57,.48,.12,0x2d7953)
  s.box(x,y+1.25,z-.127,.44,.34,.025,0xd3dfc4)
  s.box(x,y+.37,z,.34,.64,.31,0x347957)
  woodland(s,[[-27,-10,8,80,27,7.7,3.8],[-39,-5,69,119,25,8,4.3]],3802)
}

function wongChuk(s) {
  const random=seeded(3901)
  for(const [x,z,h] of [[-9,14,8.8],[-10,28,9.7],[-11,42,8.9],[-14,62,10.1],[28,33,7.2],[28,57,8.4]]){
    if(s.clearance(x,z)>1.15)palm(s,x,z,h,random)
  }
  for(let i=0;i<29;i++){
    const z=20+i*1.55,x=27.7
    const y=s.ground(x,z)
    if(s.clearance(x,z)<.5)continue
    const color=i%2?0xdbded4:0xce592f
    s.box(x,y+.16,z,.64,.28,1.55,color)
    s.box(x,y+.42,z,.42,.31,1.56,color)
    s.box(x,y+.62,z,.25,.12,1.42,color)
  }
}

function peak(s) {
  stones(s,[[-17,5],[-24,12],[-36,14],[-47,15],[-57,13],[-72,13],[-86,8]],1.2,.67,stone)
  stones(s,[[20,23],[27,23],[38,23],[47,25],[56,28]],1.07,.66,stone)
  const a=[-23,134],b=[4,118],base=-5
  s.box(-14,base+8,137,29,16,15,0xe7dcc1,.31)
  facade(s,[a,[-9,122],b],base,5,{wall:0xe5dcc6,band:0xd8c6ad,window:0x626e70,bays:2.0,balconies:true})
  woodland(s,[[-55,-19,19,57,9,6.3,4.1],[23,56,0,22,7,6,3.9]],4001)
  lamps(s,-15,13,0,6.6)
  lamps(s,1,56,0,6.8)
}

function trafalgar(s) {
  const z=7.48, base=s.ground(3,z)+.11
  const random=seeded(4102), granite=[0xb9b1a3,0xaaa499,0xb4ac9f,0xa6a094,0xc0b8ab]
  function wall(a,b,y0,y1){
    const courses=Math.ceil((y1-y0)/.49), columns=Math.ceil((b-a)/1.05)
    const h=(y1-y0)/courses,w=(b-a)/columns
    for(let i=0;i<courses;i++)for(let j=0;j<columns;j++){
      const x=a+(j+.5)*w,y=base+y0+(i+.5)*h
      const tone=granite[Math.floor(random()*granite.length)]
      s.box(x,y,z-.03,w-.018,h-.019,.53,tone)
      if(i%2===0)s.box(x,y,z-.302,w*.43,.024,.006,0x959086)
    }
  }
  wall(-10,-2.2,-1.7,3.88);wall(-.56,1.4,-.55,3.88);wall(-2.2,-.56,3.0,3.88)
  wall(1.4,2.19,.9,3.0);wall(4.32,5.23,.9,3.0);wall(1.4,5.23,3.0,5.24)
  wall(1.4,5.23,0,.9)
  s.box(3.29,base+1.73,z+.19,2.10,2.44,.40,0x292722)
  s.box(3.28,base+.64,z-.37,3.88,1.31,.52,0x393b38)
  s.box(-1.39,base+1.4,z+.12,1.68,2.78,.15,0x262825)
  for(let i=0;i<8;i++)s.box(-2.16+i*.22,base+1.38,z-.36,.045,2.74,.045,0x222721)
  for(let i=0;i<6;i++){
    const y=base+.2+i*.46
    s.join([-2.1,y,z-.40],[-.67,y+.47,z-.40],.034,.034,0x665442)
    s.join([-.67,y,z-.40],[-2.10,y+.47,z-.40],.034,.034,0x665442)
  }
  for(let i=0;i<14;i++){
    const theta=Math.PI*i/14, next=Math.PI*(i+1)/14, a=[-1.38+.96*Math.cos(theta),base+2.85+.65*Math.sin(theta)], b=[-1.38+.96*Math.cos(next),base+2.85+.65*Math.sin(next)]
    s.beam([a[0],a[1],z-.92],[b[0],b[1],z-.92],.86,.085,0x978679)
  }
  for(let i=0;i<12;i++)s.box(-2.27+i*.163,base+2.78,z-1.33,.155,.16+(i%2)*.065,.095,0xd9ccba)
  s.box(-1.37,base+2.90,z-1.28,1.83,.11,.12,0xab9989)
  for(let i=0;i<19;i++){
    const a=1.37+i*.204,b=a+.204
    const top=x=>base+5.25+.31*Math.sin(Math.PI*(x-1.37)/3.88)
    s.beam([a,top(a),z],[b,top(b),z],.67,.18,0xc9c0b0)
  }
  for(let i=0;i<38;i++){
    const x=-10+i*.302
    s.box(x,base+4.40,z,.045,1.03,.065,0x302e28)
    s.form('trunk',x,base+4.95,z,.083,.11,.083,0x393629)
  }
  for(const y of [4.02,4.81])s.box(-4.4,base+y,z,11.2,.045,.065,0x34332c)
  s.plaque(3.29,base+4.01,z-.306,3.69,1.97,(c,w,h)=>{
    c.textAlign='center';c.fillStyle='#343d32'
    c.font='bold '+Math.round(h*.33)+'px serif';c.fillText('大 寶 閣',w/2,h*.39)
    c.font='italic bold '+Math.round(h*.21)+'px Georgia';c.fillStyle='#222a28';c.fillText('Trafalgar Court',w/2,h*.74)
  })
  s.form('trunk',4.10,base+.31,z-1.73,1.01,.67,.99,0x37352e)
  for(let i=0;i<11;i++){
    const a=i*2.399
    s.form('crown',4.10+Math.cos(a)*.38,base+1.08+random()*.40,z-1.73+Math.sin(a)*.34,.36,.42,.35,i%2?0x647f3e:0x426022,a)
  }
  s.box(-2.35,base-.14,z-1.20,14.9,.36,2.41,0xbab4a8)
  s.box(-1.38,base+.115,z-.53,1.72,.25,.49,0xb2a89b)
  for(let i=0;i<3;i++){
    const h=base-.17-.16*i
    s.box(2.4,h,z-2.41-i*.24,4.98,.17,.30,0xa9a396)
  }
}

function aberdeen(s) {
  walkway(s,[[-17,6.23,24],[1,6.23,25],[21,6.30,29],[25,6.34,33],[27,6.35,44],[24,6.34,57],[21,6.34,71]],{width:3.7,enclosed:true,rail:0x9f8b80})
  walkway(s,[[-10,6.29,24],[-13,6.27,41],[-15,6.28,58],[-17,6.3,70],[-21,6.3,82]],{width:3.2,enclosed:true,rail:0x978982})
  stairs(s,[26,6.36,44],[29,.27,59],1.9)
  stairs(s,[-17,6.3,70],[-20,.1,83],1.9)
  // Deep vertical bands on the residential side beyond the skywalk.
  facade(s,[[33,82],[31,98],[31,112],[32,126]],0,14,{wall:0xaa8e86,band:0xc3a99e,window:0x595658,bays:2.2,balconies:true})
}

function apLei(s) {
  walkway(s,[[-31,7.8,48],[-21,7.71,47],[-11,7.62,43],[-1,7.63,40],[11,7.72,37],[21,7.80,40],[26,7.85,48]],{width:3.55,rail:0x828f87})
  stairs(s,[-31,7.80,48],[-33,4.19,36],2.4)
  stairs(s,[26,7.85,48],[23,1.31,66],2.4)
  stones(s,[[-11,3],[-13,16],[-14,29],[-19,40],[-23,52],[-24,60]],1.18,.66,0xaeaaa3)
  stones(s,[[4,2],[4,11],[2,19],[-1,27],[-4,35],[-7,42],[-11,49],[-15,58]],.92,.48,0xa29f94)
  fence(s,[[-12,4],[-13,12],[-15,28],[-19,39],[-23,51]],1.01,0x6f7f74,true,.5)
  woodland(s,[[-57,-28,20,47,14,6.9,3.2],[-48,-27,78,114,19,8.4,4.2]],4312)
}

function deepWater(s) {
  stones(s,[[-17,14],[-13,16],[-11,17],[-6,18],[0,18],[3,19]],1.12,.65,0x858273)
  stones(s,[[-31,9],[-30,21],[-27,30],[-22,37],[-16,38],[-10,34],[-6,31],[-2,29],[2,26]],2.1,.75,stone)
  tree(s,-9.5,12.4,10.7,6.1,seeded(4402),true)
  woodland(s,[[-38,-9,18,42,29,8.0,4.3],[-17,2,25,37,8,8.2,4.2],[9,28,33,54,20,8.4,3.5]],4406)
}

function wongNai(s,data) {
  towers(s,data,b=>['Peace House','Yu Fung Building','Hooley Mansion','Hang Fung Mansion','Winner House','Winner Building'].includes(b.name||b.n),{wall:0xe2ded6,band:0xc7c6bd,window:0x58676b,bays:2.0,balconies:true,ac:true})
  const edge=[[7.6,-3],[8,12],[10,22],[14.8,37],[21.4,51],[30,64],[42,76],[52,84],[65,91]]
  stones(s,edge,.96,.55,0x8c8879)
  fence(s,edge,1.03,0x485b4e,true,.92)
  woodland(s,[[12,18,4,29,9,7,3.3],[19,27,30,54,10,8.1,3.7],[32,56,56,78,16,8,3.6]],4504)
}

function magazine(s) {
  stones(s,[[6.1,-5],[6.5,4],[6.7,12],[4.9,18],[5,22],[-.2,21],[-7.8,23],[-14,22],[-20,20]],1.06,.63,0x797b6e)
  stones(s,[[-12,-9],[-9,0],[-8,4],[-7,8],[-7,11],[-8,12],[-11,12],[-13,11],[-14,8],[-14,4],[-12,1]],2.65,.71,0x686a5d)
  stones(s,[[-7,25],[-3,31],[2,37],[10,43],[19,49],[31,55],[45,61]],2.38,.68,0x79776a)
  woodland(s,[[-40,-23,-5,37,28,8.3,4.3],[-27,-5,28,51,22,7.1,3.8],[-15,25,45,96,40,7.9,4.1]],4602)
  lamps(s,8.1,10,0,5.6)
}

function robinson(s) {
  const edge=[[-10,6],[-6,14],[-4,22],[-4,31],[-4,40],[-1,45],[0,52],[-4,67]]
  stones(s,edge,(x,z)=>1.5+z*.045,.81,0x7e7b6c)
  fence(s,[[18,8],[16,16],[15,22],[16,31],[16,39],[16,50],[12,68]],1.1,0x6b7972)
  woodland(s,[[-24,-12,6,28,8,8.9,4.1],[25,38,10,36,12,9.5,3.8],[-40,-24,34,56,10,9.6,4.2]],4715)
}

function shekPai(s) {
  const y=s.ground(4,20), front=[[1.1,14.5],[2.5,13.8],[4.1,13.7],[6,14.6],[8.6,16.3],[11.5,18.3],[14,20.7]]
  const left=[[-3.8,23],[-2.9,20],[-1.31,17.7],[1.1,14.5]]
  const back=[[14,20.7],[14.7,22.2],[11.8,26.8],[4.8,33.5],[-2.2,28.1],[-3.8,23]]
  const shell=[...left,...front.slice(1),...back.slice(1)]
  for(let k=1;k<shell.length;k++){
    const a=shell[k-1],b=shell[k]
    s.beam([a[0],y+11.65,a[1]],[b[0],y+11.65,b[1]],.065,17.9,0xb9987e)
    s.beam([a[0],y+20.55,a[1]],[b[0],y+20.55,b[1]],1.16,.37,0x756a5c)
    s.beam([a[0],y+2.8,a[1]],[b[0],y+2.8,b[1]],1.27,.45,0x69332f)
    s.beam([a[0],y+1.33,a[1]],[b[0],y+1.33,b[1]],.44,2.58,0x777267)
    const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.36)
    for(let i=0;i<n;i++){
      const t=i/n
      const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t
      if(s.clearance(x,z)>.45)s.box(x,y+1.22,z-.31,.31,2.35,.07,(i+k)%2?0x918a7b:0x858171)
    }
  }
  for(let i=0;i<6;i++){
    const base=y+3.03+i*2.91
    facade(s,shell,base,1,{floor:2.91,wall:i%2?0xc29f80:0xab6f61,band:i%2?0xc7a784:0x8e4d47,window:0x657c7e,bays:1.09,ac:true})
    for(let k=1;k<shell.length;k++){
      const a=shell[k-1],b=shell[k],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len
      for(const h of [1.02,2.52]){
        s.beam([a[0]+nx*.29,base+h,a[1]+nz*.29],[b[0]+nx*.29,base+h,b[1]+nz*.29],.15,.09,i%2?0xd1b18f:0xb38874)
      }
    }
  }
  s.plaque(6.8,y+2.56,14.2,2.02,.45,(c,w,h)=>{
    c.fillStyle='#a56755';c.fillRect(0,0,w,h);c.textAlign='center';c.fillStyle='#f0e5cb'
    c.font='bold '+Math.round(h*.49)+'px sans-serif';c.fillText('五金工程',w*.5,h*.69)
  })
}

const builders=[taiTam,pokFuLam,shekO,victoria,repulse,stubbs,wongChuk,peak,trafalgar,aberdeen,apLei,deepWater,wongNai,magazine,robinson,shekPai]

export function matchSouth(world,data,stops,net) {
  const sites=[]
  for(const stop of stops){
    const build=builders[stop.profile.index-32]
    if(!build)continue
    const painter=southSite(stop,net)
    build(painter,data)
    const site=painter.finish()
    world.add(site);sites.push({site,x:stop.x,z:stop.z})
  }
  return (x,z)=>{
    for(const item of sites)item.site.visible=Math.hypot(x-item.x,z-item.z)<355
  }
}

export function keepSouthBuilding(building) {
  // The two low placeholder masses share the modeled corner's footprint.
  if(building.name || (building.h !== 9.5 && building.h !== 11))return true
  const [x,z] = building.p[0]
  if(x < -2204 || x > -2172 || z < 6747 || z > 6780)return true
  const center=building.p.reduce(([sx,sz],[px,pz])=>[sx+px,sz+pz],[0,0])
  center[0]/=building.p.length
  center[1]/=building.p.length
  return ![[-2189.1,6760.4],[-2185.7,6762.5]].some(([x,z])=>Math.hypot(center[0]-x,center[1]-z)<.8)
}
