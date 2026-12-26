import * as T from 'three'

export const wetness={value:0}
export const sunset={value:0}

// Streaks move in world space, sharing the camera's neighbourhood. Depth
// testing puts them behind traffic. Suppress precipitation inside bores.
export function atmosphere(scene){
 const geometry=new T.BufferGeometry(),positions=[],end=[]
 let hash=371
 function random(){hash=(Math.imul(hash,1664525)+1013904223)>>>0;return hash/4294967296}
 for(let i=0;i<1850;i++){
  const x=random()*44,y=random()*16,z=random()*44
  positions.push(x,y,z,x,y,z);end.push(0,.16+random()*.27)
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('tip',new T.Float32BufferAttribute(end,1))
 const clock={value:0}
 const rain=new T.LineSegments(geometry,new T.ShaderMaterial({
  uniforms:{clock},transparent:true,depthWrite:false,
  vertexShader:`
   uniform float clock;
   attribute float tip;
   varying float alpha;
   void main(){
    vec3 area=vec3(44.,16.,44.);
    vec3 wind=vec3(1.9,-14.,.54);
    vec3 d=mod(position+wind*clock-cameraPosition,area)-area*.5;
    alpha=.29*smoothstep(1.,4.,length(d))*(1.-smoothstep(11.,22.,length(d)))*(1.-1.6*tip);
    gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+d+tip*normalize(wind),1.);
   }`,
  fragmentShader:'varying float alpha; void main(){gl_FragColor=vec4(.76,.85,.94,alpha);}'
 }))
 rain.frustumCulled=false
 scene.add(rain)
 const beam=new T.SpotLight(0xfff2d8,0,58,.45,.61,1.62)
 scene.add(beam,beam.target)
 // Ease exposure when moving between the open road and the tunnel mouth.
 let exposure=1
 return (camera,p,renderer,under,dt,sim)=>{
  const rainOn=!!p.rain&&!under
  rain.visible=rainOn;clock.value=sim
  wetness.value=rainOn?1:0
  sunset.value=p.sunset?1:0
  const forward=Math.sin(p.ang),z=-Math.cos(p.ang)
  const nose=p.spec.len*.5+.08
  beam.position.set(p.x+forward*nose,p.altitude+.84,p.z+z*nose)
  beam.target.position.set(p.x+forward*20,p.altitude+.07+20*(p.grade||0),p.z+z*20)
  beam.intensity=under?170:p.night?260:p.sunset||rainOn?80:0
  const desired=under?1.28:1
  exposure=dt?exposure+(desired-exposure)*(1-Math.exp(-dt*3.3)):desired
  const filter=exposure<1.005?'':'brightness('+exposure.toFixed(3)+')'
  if(renderer.domElement.style.filter!==filter)renderer.domElement.style.filter=filter
 }
}
