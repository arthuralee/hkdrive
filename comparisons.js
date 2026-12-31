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
