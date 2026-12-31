// Cotton Tree Drive. Distances are chainage along the individual way, in
// metres. Keep the controls independent of rounded/resampled node keys.
// The two close forks sit above other roads. Retain clearance at the
// crossings and bring the slip to the main grade while they share asphalt.
const profiles=new Map([
 [131023315,[[0,107.48],[6.25,108.15],[12.5,108.8],[18.75,109.04],[22.5,108.55],[26,107.9]]],
 [42258231,[[0,107.48],[5,108.04],[10,108.56],[15,108.97],[20,109.10],[28,108.90]]],
 [31821593,[[0,38.27],[8.76,39.53],[17.5,40.46],[22.8,40.91],[28,41.22],[33,41.47],[38.1,41.75],[45.5,42.12],[53,42.67],[59,43.24],[65,43.9]]],
 [42255312,[[0,38.27],[8.85,39.44],[14.6,40.02],[18.2,40.04],[24.3,39.24],[30.2,37.75],[36,36.30],[40.5,35.10]]],
 [42257929,[[0,41.75],[3.9,41.60],[7,41.43],[11.9,41.1],[15.4,40.64],[19.6,39.94],[25.2,38.72],[30.3,37.63]]],
 [492673700,[[0,61.51],[7.26,62.49],[14.5,63.23],[21.8,63.64],[30.7,63.85],[39.7,64.13],[46.6,64.68]]],
 [31821616,[[0,61.51],[5.1,62.12],[10.2,62.62],[17,63.06],[22.5,63.17]]]
])
export function fitCottonGrades(net,edges){
 const seen=new Set()
 for(const {r} of edges){
  const profile=profiles.get(r.id)
  if(!profile||seen.has(r))continue
  seen.add(r)
  const pts=r.id===42257929||r.id===131023315?[...r.p].reverse():r.p
  let d=0,k=1
  for(const [i,[x,z]] of pts.entries()){
   if(i)d+=Math.hypot(x-pts[i-1][0],z-pts[i-1][1])
   if(d>profile.at(-1)[0]+.1)break
   while(k+1<profile.length&&d>profile[k][0])k++
   const [a,y]=profile[k-1],[b,Y]=profile[k],n=net.nodes.get(pts[i].join(','))
   if(!n.atGrade)n.fitted=y+(Y-y)*(d-a)/(b-a)
  }
 }
}

// Use a single cut through the two main decks. The slip also starts on
// this cut, then eases back to its own perpendicular section. This avoids
// exposed triangular ends and keeps the adjoining-deck tests reciprocal.
const forks=new Map([
 ['-701.59,3321.75',[85243299,88822725,148784057]],
 ['-1087.5,3590.49',[494518834,495249764,42255288]],
 ['-1121.33,3601.53',[495249764,31821593,42255312]],
 ['-1227.76,3662.29',[31821593,249578516,31821589]],
 ['-1277.78,3671.64',[28110765,722645931,84832500]],
 ['-1293.64,3673.47',[722645931,492673700,31821616]]
])
export function cottonSections(r,points,normals,widths,flare,lengths,legs,node){
 const last=points.length-1
 for(const end of [0,last]){
  const fork=forks.get(points[end].join(','))
  if(!fork||!fork.includes(r.id))continue
  const arms=legs.get(node(end))
  const a=arms.find(l=>l.e.r.id===fork[0]),b=arms.find(l=>l.e.r.id===fork[1])
  if(!a||!b)continue
  const k=1/(1-a.dx*b.dx-a.dz*b.dz),nx=(a.dz-b.dz)*k,nz=(b.dx-a.dx)*k
  const slip=r.id===fork[2]
  if(r.id!==85243299&&r.id!==88822725)widths[end]=r.w/2
  for(let j=0;j<=last;j++){
   const i=end?last-j:j,d=Math.abs(lengths[i]-lengths[end])
   if(j&&(!slip||d>=14))break
   const t=Math.max(0,(d-4)/10)
   const [x,z]=normals[i]
   normals[i]=[nx+(x-nx)*t,nz+(z-nz)*t]
  }
 }
 // Continue both halves of the two-way deck through the Y at Robinson.
 if([131023315,42258231,42258238].includes(r.id)){
  const side=r.id===42258231?-1:1
  const i=r.id===131023315?last:0
  widths[i]=3.52
  normals[i]=[-.458*side,.889*side]
  if(r.id===131023315)for(let j=1;j<=Math.min(4,last-1);j++){
   widths[last-j]=Math.max(widths[last-j],3.52-.30*(lengths[last]-lengths[last-j]))
  }
 }
 // The double-decker's overhang sweeps outside the lane on the tight
 // slip curves. Keep the rails on the edge of the widened slab.
 if([31821616,42255312,42257929,84832500,84809517,42255288,42258231].includes(r.id)){
  const add=points.map(()=>[0,0])
  for(let i=1;i<last;i++){
   const [a,b]=normals[i-1],[x,z]=normals[i+1],bend=a*z-b*x
   const extra=Math.min(1.62,Math.max(0,21*Math.abs(bend)/(lengths[i+1]-lengths[i-1])-.22))
   for(let j=0;j<=last;j++){
    const run=Math.abs(lengths[j]-lengths[i])
    const side=bend>0?0:1
    add[j][side]=Math.max(add[j][side],extra*Math.min(1,(14-run)/8))
   }
  }
  for(let j=1;j<last;j++)for(const k of [0,1])flare[j][k]+=add[j][k]
 }
 if(r.id===84809517)flare[0][1]=1.1
 if(r.id===42258231)flare[last][1]=1.1
 if(r.id===131023315)for(let i=1;i<last;i++){
  const u=Math.max(0,1-lengths[i]/15)
  flare[i][0]+=.7*u;flare[i][1]+=.7*u
 }
 // The first taper shares the corridor with a parallel surface lane.
 // Delay just the left shoulder until the lower carriageway bends away.
 if(r.id===85243299)for(let i=1;i<last;i++){
  const d=lengths[last]-lengths[i]
  flare[i][0]-=.35*Math.max(0,Math.min(1,d/6,(21-d)/7))
 }
 // Outside overhang of the bus on the five-to-four lane bend.
 if(r.id===284647186)for(let i=0;i<=last;i++)
  flare[i][0]+=.42*Math.max(0,1-Math.abs(lengths[i]-16)/12)
}

// The mapped parallel footways sit on the side of the structure. Keep
// their elevation and mitres tied to the wearing surface. The outer
// rail is beyond the existing vehicle parapet.
export function deckWalk(r,i,at,quad){
 const magazine=r.id===156335550||r.id===863710753
 const slip=r.id===31821616
 if(!magazine&&!slip&&r.id!==84832500&&r.id!==722645931&&r.id!==492673700)return
 if(slip&&(i<5||i>17))return
 const count=Math.ceil(Math.hypot(r.p[i][0]-r.p[i-1][0],r.p[i][1]-r.p[i-1][1])/1.65)
 for(const side of magazine?[-1,1]:[-1]){
  const p=(t,s,h)=>at(t,side*(r.w/2+.34+s),h)
  const far=magazine?1.42:1.26
  function face(a,h,b,k,color,f=0,g=1,part=6){
   quad(part,p(f,a,h),p(f,b,k),p(g,b,k),p(g,a,h),color)
  }
  face(-.035,-.38,-.035,.12,0x89857b)
  face(-.035,.12,far,.12,0xbab6ad)
  face(far,.12,far,-.25,0x9f9a8e)
  face(far,-.25,-.035,-.38,0x8a877f)
  for(const t of [0,1])quad(6,p(t,-.035,.12),p(t,far,.12),p(t,far,-.25),p(t,-.035,-.38),0xa29f95)
  for(const h of [.46,.79,1.11])face(far,h,far,h+.06,0x53645f,0,1,2)
  for(let j=0;j<count;j++)face(far,.12,far,1.17,0x55625f,j/count,(j+.05)/count,2)
 }
}
