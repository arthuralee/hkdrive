// OSM way 25590249. The clipped city layer stops short of the ICC.
// The notched corners, sloping shingles and flared lower wall follow
// https://www.kpf.com/project/international-commerce-centre
export const icc={name:'International Commerce Centre',h:484,p:[[-1002.54,773.35],[-966.84,734.23],[-968.92,733.53],[-971.06,731.56],[-969.13,729.52],[-967.12,728.64],[-1006.19,692.97],[-1006.66,694.98],[-1008.73,697.17],[-1010.99,695.16],[-1011.66,693.23],[-1047.31,732.31],[-1045.23,732.84],[-1043.19,734.96],[-1045.08,737.09],[-1047.19,738.02],[-1007.96,773.42],[-1007.57,771.56],[-1005.42,769.28],[-1003.17,771.46]]}

export function buildICC(m,{p}){
 const cx=-1007.1,cz=733.2,steel=0x95aab4
 const pt=(i,y,flare=0)=>{
  const [x,z]=p[i%20],factor=1-.065*y/484+flare
  return [cx+(x-cx)*factor,y,cz+(z-cz)*factor]
 }
 m.solid(p,-2,1,0x8a9091)
 const floors=[1,7,12,18,27,40,57,85,102,108,178,184,254,260,330,336,392,402,460,466,480,484]
 const flare=y=>.18*Math.exp(-y/11)
 for(let i=0;i<20;i++){
  const corner=i%5!==0
  for(let j=1;j<floors.length;j++){
   const y=floors[j-1],top=floors[j]
   const a=pt(i,y,flare(y)),b=pt(i+1,y,flare(y))
   const c=pt(i+1,top,flare(top)),d=pt(i,top,flare(top))
   if([102,178,254,330,392,460,480].includes(y)){
    m.quad(a,b,c,d,0x425862)
    for(let k=y;k<top;k+=1.25)m.beam(pt(i,k,.002),pt(i+1,k,.002),.19,steel)
   }else if(corner||y<18)m.glass(a,b,c,d,corner?'dark':'lobby',1.55,4.3)
   else{
    // Overlapping courses, each pane leaning out above the next.
    const n=Math.round((top-y)/4.25)
    for(let k=0;k<n;k++){
     const lo=y+(top-y)*k/n,hi=y+(top-y)*(k+1)/n
     const l=pt(i,lo,flare(lo)),r=pt(i+1,lo,flare(lo))
     const u=pt(i,hi,flare(hi)+.008),v=pt(i+1,hi,flare(hi)+.008)
     m.glass(l,r,v,u,'blue',1.51,4.25)
     m.quad(u,v,pt(i+1,hi,flare(hi)),pt(i,hi,flare(hi)),steel)
    }
   }
   if(!corner||i%5===1)m.beam(a,d,.38,steel)
   if(i%5===3)m.light(a,d,.29,0x718997,0xaddbff)
   if(!corner&&y===480)m.light(d,c,.65,0xb4c5cb,0xe4f6ff)
  }
  if(!corner){
   const a=pt(i,1,.17),b=pt(i+1,1,.17)
   for(let k=1;k<16;k++){
    const mix=y=>pt(i,y,flare(y)).map((v,j)=>v+(pt(i+1,y,flare(y))[j]-v)*k/16)
    m.beam(mix(1),mix(7),.3,steel);m.beam(mix(7),mix(18),.23,steel)
   }
   m.quad(pt(i,1),pt(i+1,1),b,a,0xaab9be)
  }
 }
 m.slab(p.map((_,i)=>{const [x,,z]=pt(i,484);return [x,z]}),483,484,0x62727b)
}
