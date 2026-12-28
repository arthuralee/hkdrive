import {regionalPhotos} from './regional-photos.js'
// Finishes and street furnishings observed in the corresponding local
// photos. Restrict a treatment to its own corridor and nearby blocks.
const treatments={
 'cheung-sha-wan-road':'market c3b9aa 617073 695c54 canopy bands ac shutters railing',
 'wong-tai-sin-road':'residential d6d6ca 7d8784 7c8781 bands balconies retaining lamps',
 'hoi-bun-road':'industrial c4b9a0 546878 818c8c fins louvers ac railing',
 'shing-kai-road':'office c0c7c9 62798c 687b8d fins stone lamps',
 'muk-tai-street':'residential bcb9b4 687580 888c85 balconies hedge lamps',
 'tseung-kwan-o-road':'residential d3c4a1 7c847e a2947c balconies bands barrier',
 'clear-water-bay-road':'market cfc4aa 5e7374 918572 arcade bands railing',
 'castle-peak-road-yuen-long':'tram c9b59d 68797c 827464 canopy bands railing lamps',
 'castle-peak-road-tsuen-wan':'market bdbfb4 557879 75867e bands ac canopy railing',
 'north-lantau-highway':'express bdc3c2 596e7d 929995 barrier lamps',
 'hing-fong-road':'residential d5b69f 6e8784 86725f bands canopy railing',
 'tuen-mun-chek-lap-kok-tunnel-road':'express c5c3b8 7b8583 888980 barrier',
 'sheung-yee-road':'office b4ada6 596978 876865 fins stone lamps',
 'kai-fuk-road':'industrial bbb7b0 61717c 868988 louvers barrier',
 'hirams-highway':'mountain c4bdb2 667877 757771 retaining lamps',
 'tai-mong-tsai-road':'coastal c3b9ae 728684 8b8171 stone railing',
 'see-cheung-street':'market cdc4b6 718487 407199 awnings ac railing',
 'tai-po-road-sha-tin':'express c8c7bd 74837e 878e8d barrier lamps',
 'tai-chung-kiu-road':'residential c4bba7 6c8077 628272 hedge railing lamps',
 'ma-on-shan-road':'residential b9beb1 617b73 728878 balconies canopy hedge lamps',
 'tai-po-tai-wo-road':'residential ccbca8 6b7977 8b8777 bands planters lamps',
 'lam-kam-road':'mountain bdb39b 71786e 808579 retaining',
 'sha-tau-kok-road-shek-chung-au':'mountain c2b9ab 79867d 768373 stone',
 'yeung-uk-road':'office a4b1b7 466578 76838b bands fins hedge lamps',
 'cheung-tsing-highway':'express c8c5bc 67777e 818683 barrier lamps',
 'north-west-tsing-yi-interchange':'express bcbebf 67777e 818683 barrier lamps',
 'tuen-mun-road':'express b3bdb5 50756c 578471 lamps',
 'kam-tin-road':'market c9bcac 71817b 888070 shutters canopy railing',
 'kam-sheung-road':'residential c8bfb2 788382 948776 bands railing',
 'tai-o-road':'coastal c9bbac 70858b 7b8483 canopy railing',
 'ngong-ping-road':'mountain d4ccbd 82928d 807669 stone railing'
}
export const regionalStyles=regionalPhotos.map(p=>{
 const [style,wall,glass,accent,...features]=treatments[p.id].split(' ')
 return {...p,style,features,has:name=>features.includes(name),wallColor:parseInt(wall,16),
  glassColor:parseInt(glass,16),accentColor:parseInt(accent,16),reach:style==='mountain'?470:270}
})
const mapped=new Map(regionalStyles.map(p=>[p.roadId,p]))
export function regionalStyle(road){
 const exact=mapped.get(road.dataId??road.id)
 if(exact)return exact
 if(!road.regional||!road.en)return
 return regionalStyles.find(p=>p.road===road.en&&road.p.some(([x,z])=>Math.hypot(x-p.x,z-p.z)<620))
}
