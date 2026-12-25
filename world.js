import * as T from 'three'
import earcut from 'earcut'
let seed=401
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function paint(w,h,fn){
 let c=document.createElement('canvas');c.width=w;c.height=h
 fn(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
}
export function environment(scene){
 const env=paint(1024,512,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5997c7');g.addColorStop(.44,'#fcf9f4');g.addColorStop(.52,'#aaa69b');g.addColorStop(1,'#48454a');c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let x=0;x<w;){
   let a=18+rand()*44,y=50+rand()*130;c.fillStyle=['#687787','#a7b1be','#353e46','#777477','#495256'][Math.floor(rand()*5)];c.fillRect(x,y,a,281-y)
   for(let j=y+3;j<280;j+=7){c.fillStyle=rand()<.8?'#213041':'#c2d2de';c.fillRect(x+1,j,a-2,3)}
   x+=a+rand()*10
  }
  c.fillStyle='#fff';c.fillRect(100,55,145,78)
 });env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;scene.environmentIntensity=1.12;
 scene.background=new T.Color(0xcbe2ee);scene.fog=new T.FogExp2(0xb7cbd6,.00415)
 const sky=new T.Mesh(new T.SphereGeometry(1350,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;
 float hash(vec2 p){return fract(sin(dot(mod(p,330.),vec2(52.31,92.21)))*4225.8);}
 float n(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 i=floor(p);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(v);float alt=clamp(d.y,0.,1.);
 vec3 color=mix(vec3(.77,.87,.94),vec3(.085,.355,.65),pow(alt,.56));
 vec2 p=d.xz/(alt+.08)*2.7;
 float cloud=n(p)*.58+n(p*2.3)*.25+n(p*4.9)*.14+n(p*10.8)*.07;
 color=mix(color,vec3(1.,.985,.966),smoothstep(.53,.84,cloud)*.82*smoothstep(.02,.22,alt));
 float sun=max(0.,dot(d,normalize(vec3(.47,.97,.36))));
 color+=vec3(1.,.8,.59)*(.19*pow(sun,9.)+.78*pow(sun,160.));
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`}))
 sky.renderOrder=900;scene.add(sky)
 const sun=new T.DirectionalLight(0xffead0,2.48);sun.castShadow=true
 sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-62,right:62,bottom:-62,top:62,near:1,far:350});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.00015;sun.shadow.normalBias=.045;sun.shadow.radius=2
 scene.add(sun,sun.target,new T.HemisphereLight(0xe7f2ff,0xb8b1a9,1.68))
 const far=new T.Group();scene.add(far)
 for(let l=0;l<2;l++){
  let pos=[],idx=[],N=240
  for(let i=0;i<=N;i++){
   let a=i/N*Math.PI*2,r=1080-l*110,y=(100+38*Math.sin(a*5+l*1.2)+36*Math.cos(a*11)+12*rand()+9*Math.sin(a*35))+45*Math.cos(2*a)
   pos.push(Math.sin(a)*r,-25,Math.cos(a)*r,Math.sin(a)*r,y*(1-l*.23),Math.cos(a)*r);let j=2*i
   if(i)idx.push(j-2,j-1,j,j,j-1,j+1)
  }
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx)
  far.add(new T.Mesh(g,new T.MeshBasicMaterial({color:l?0xa0b8c4:0xb5cbd6,side:T.DoubleSide,fog:false})))
 }
 const city=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({fog:false}),360),dummy=new T.Object3D()
 for(let i=0;i<360;i++){
  let a=rand()*Math.PI*2,r=730+rand()*138,h=14+rand()**2*84
  dummy.position.set(Math.sin(a)*r,h/2-4,Math.cos(a)*r);dummy.scale.set(13+rand()*24,h,14+rand()*14);dummy.rotation.y=rand()*1.4;dummy.updateMatrix();city.setMatrixAt(i,dummy.matrix);city.setColorAt(i,new T.Color().setHSL(.56,.17,.465+rand()*.08))
 }
 far.add(city)
 const sea=new T.Mesh(new T.PlaneGeometry(32000,32000),new T.MeshPhongMaterial({color:0x398897,shininess:36,specular:0xaee5ed}))
 sea.rotation.x=-Math.PI/2;sea.position.y=-1.2;scene.add(sea)
 let anchor=new T.Vector3(9999,9999,9999)
 return (camera,player,renderer)=>{
  sky.position.copy(camera.position);far.position.set(player.x,0,player.z)
  const x=player.x+Math.sin(player.ang)*18,z=player.z-Math.cos(player.ang)*18
  if((anchor.x-x)**2+(anchor.z-z)**2>16){
   anchor.set(x,0,z);sun.position.set(x+72,161,z+54);sun.target.position.copy(anchor);renderer.shadowMap.needsUpdate=true
  }
 }
}
function texture(type){
 return paint(512,512,(c,w,h)=>{
  c.fillStyle=['#56565a','#b7afa7','#6b8c51'][type];c.fillRect(0,0,w,h)
  if(type===1)for(let j=-1;j<17;j++)for(let i=-1;i<9;i++){c.fillStyle='rgba(90,65,55,'+rand()*.19+')';let x=(i+j%2*.5)*64;c.fillRect(x,j*32,64,32);c.strokeStyle='#867e76';c.strokeRect(x,j*32,64,32)}
  if(type===0)for(let i=0;i<320;i++){
   const x=rand()*512,y=rand()*512,r=4+rand()*100,g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,rand()<.5?'#10101619':'#c7c2ac11');g.addColorStop(1,'#77777700');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  let im=c.getImageData(0,0,w,h)
  for(let i=0;i<im.data.length;i+=4){let n=(rand()+rand()-1)*(type===1?13:34);for(let j=0;j<3;j++)im.data[i+j]+=n}
  c.putImageData(im,0,0)
 })
}
export function surface(scene,data){
 let mats=[0,1,2].map(i=>new T.MeshLambertMaterial({map:texture(i),side:T.DoubleSide})),curb=new T.MeshLambertMaterial({color:0x918d85,side:T.DoubleSide})
 const built=new Map();let lastX=1e8,lastZ=1e8
 function build(chunk){
  const [x,z,s,a,gr]=chunk,g=new T.Group
  for(const [kind,list] of [a,s,gr].entries()){
   if(!list.length)continue
   let pos=[],uv=[],idx=[],edges=[]
   const y=[0,.135,.145][kind],scale=[7,5,6][kind]
   for(const poly of list){
    let holes=[],coords=[],start=pos.length/3
    for(let ring of poly){
     if(coords.length)holes.push(coords.length/2)
     let prev=ring.at(-1)
     for(let [px,pz] of ring){
      pos.push(px,y,pz);uv.push(px/scale,pz/scale);coords.push(px,pz)
      if(kind===1&&(px!==prev[0]||px%200)&&(pz!==prev[1]||pz%200)){
       let [ax,az]=prev;edges.push(ax,-.14,az,px,y,pz,ax,y,az,ax,-.14,az,px,-.14,pz,px,y,pz)
      }prev=[px,pz]
     }
    }
    for(let i of earcut(coords,holes))idx.push(start+i)
   }
   let geom=new T.BufferGeometry;geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(idx);geom.computeVertexNormals()
   let mesh=new T.Mesh(geom,mats[kind]);mesh.receiveShadow=true;g.add(mesh)
   if(edges.length){let e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(edges,3));e.computeVertexNormals();g.add(new T.Mesh(e,curb))}
  }
  scene.add(g);built.set(chunk,g);return g
 }
 return (x,z)=>{
  if(Math.hypot(x-lastX,z-lastZ)<12)return;lastX=x;lastZ=z
  for(let chunk of data.chunks){
   const d=Math.max(Math.abs(chunk[0]+100-x),Math.abs(chunk[1]+100-z))
   let g=built.get(chunk);if(!g&&d<535)g=build(chunk);if(g){g.visible=d<535;if(d>850){scene.remove(g);g.children.forEach(m=>m.geometry.dispose());built.delete(chunk)}}
  }
 }
}
export function foliage(scene,trees){
 const tex=paint(384,384,(c)=>{
  function twig(x,y,a,len,b){
   const u=x+len*Math.cos(a),v=y+len*Math.sin(a)
   c.strokeStyle='#4d4536';c.lineWidth=b*b*.44;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
   if(b>1)for(let i=-1;i<=1;i++)twig(u,v,a+i*(.43+rand()*.33)+rand()*.45-.225,len*(.56+rand()*.16),b-1)
   if(b<=3){
    for(let j=0;j<95;j++){
     const px=u+(rand()+rand()-1)*42,py=v+(rand()+rand()-1)*34
     c.fillStyle='hsl('+(75+rand()*33)+'deg '+(23+rand()*21)+'% '+(21+rand()*19+(180-py)*.082)+'%)'
     c.beginPath();c.ellipse(px,py,2+rand()*4,1+rand()*2,rand()*3,0,6.29);c.fill()
    }
   }
  }
  twig(192,384,-Math.PI/2,116,6)
 })
 const mat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,alphaTest:.37}),geom=new T.PlaneGeometry(1,1)
 let grid=new Map()
 for(let [x,z] of trees){
  let k=Math.floor(x/96)+Math.floor(z/96)*1000;if(!grid.has(k))grid.set(k,[]);grid.get(k).push([x,z])
 }
 let list=[],dummy=new T.Object3D
 for(let points of grid.values()){
  let mesh=new T.InstancedMesh(geom,mat,points.length*3),n=0
  for(let [x,z] of points){
   let h=6.4+rand()*5.5,w=h*(.96+rand()*.27),angle=rand()*3
   for(let j=0;j<3;j++){
    dummy.position.set(x,h*.5,z);dummy.rotation.y=angle+j*1.047;dummy.scale.set(w,h,1);dummy.updateMatrix();mesh.setMatrixAt(n++,dummy.matrix)
   }
  }
  mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);list.push([mesh,...points[0]])
 }
 return (x,z)=>{for(let [m,px,pz] of list)m.visible=Math.abs(px-x)<200&&Math.abs(pz-z)<200}
}
