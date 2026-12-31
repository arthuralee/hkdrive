import * as T from 'three'

// Short wind waves modulate the harbour's long swell. Perturb the
// reflected skyline rather than adding geometry to the whole sea.
export function harbour(sky,night,wet,sunset){
 const size=128,pixels=new Uint8Array(size*size)
 let seed=43572
 for(let i=0;i<pixels.length;i++){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  pixels[i]=seed>>>24
 }
 const noise=new T.DataTexture(pixels,size,size,T.RedFormat)
 noise.wrapS=noise.wrapT=T.RepeatWrapping
 noise.magFilter=T.LinearFilter
 noise.generateMipmaps=true
 noise.minFilter=T.LinearMipmapLinearFilter
 noise.needsUpdate=true
 const time={value:0}
 const sea=new T.Mesh(new T.PlaneGeometry(90000,90000),new T.ShaderMaterial({
  uniforms:{sky,night,wet,sunset,time,ripple:{value:noise}},
  vertexShader:`
   varying vec3 p;
   void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec3 p;
   uniform sampler2D ripple,sky;
   uniform float night,wet,sunset,time;
   void main(){
    vec3 eye=cameraPosition-p;
    float range=length(eye);
    eye/=range;
    vec2 q=p.xz;
    vec2 tide=vec2(time*.031,time*.061);
    vec2 waves=vec2(texture2D(ripple,q*vec2(.019,.067)+tide).r,
                    texture2D(ripple,q*vec2(.061,.025)-tide*.76).r)-.5;
    vec2 roll=vec2(texture2D(ripple,q*vec2(.006,.002)+tide*.1).r,
                   texture2D(ripple,q*vec2(.002,.009)-tide*.14).r)-.5;
    vec2 slope=(waves*.29+roll*.17)*(1.+wet*.35);
    vec3 normal=normalize(vec3(slope.x,1.,slope.y));
    vec3 ray=reflect(-eye,normal);
    float angle=atan(ray.z,ray.x)*.15915494+.5;
    float grazing=pow(1.-clamp(dot(eye,normal),0.,1.),4.);
    vec3 mirror=textureLod(sky,vec2(angle,.54+.24*abs(ray.y)),3.+grazing*1.7).rgb;
    vec3 skyLight=mix(vec3(.41,.55,.66),vec3(.74,.47,.28),sunset);
    vec3 seaLight=mix(vec3(.022,.113,.122),skyLight,.08+grazing*.25+roll.x*.10);
    vec3 color=mix(seaLight,mirror*vec3(.57,.69,.75),.15+grazing*.19);
    float glitter=pow(max(0.,dot(ray,normalize(mix(vec3(.56,.79,.39),vec3(-1.,.31,.35),sunset)))),135.);
    color=color*(1.-night*.89)+vec3(1.,.83,.58)*glitter*(1.-night);
    vec3 haze=mix(vec3(.58,.68,.76),vec3(.78,.49,.34),sunset)*(1.-night*.91);
    color=mix(color,haze,1.-exp(-range*.00074));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`
 }))
 sea.onBeforeRender=()=>{time.value=performance.now()*.001}
 sea.rotation.x=-Math.PI/2
 sea.position.y=-.1
 return sea
}
