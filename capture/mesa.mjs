// Linux batch renderer. Use Mesa's GLES3 pbuffer for the Three.js WebGL2
// calls used by this game. No window system, camera or material substitutes.
import koffi from 'koffi'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {createCanvas} from '@napi-rs/canvas'
const require=createRequire(import.meta.url)
export function surface(canvas){
 process.env.EGL_PLATFORM='surfaceless'
 process.env.LIBGL_ALWAYS_SOFTWARE='1'
 process.env.LP_NUM_THREADS='4'
 const egl=koffi.load('libEGL.so.1'),lib=koffi.load('libGLESv2.so.2')
 const run=(s,...args)=>{const v=egl.func(s)(...args);if(!v)throw Error(s);return v}
 const d=run('void *eglGetDisplay(void *)',null)
 run('int eglInitialize(void *,void *,void *)',d,null,null)
 const conf=[null],count=[0],I=Int32Array.of.bind(Int32Array)
 run('int eglChooseConfig(void *,int *,_Out_ void **,int,_Out_ int *)',d,I(0x3033,1,0x3040,64,0x3024,8,0x3023,8,0x3022,8,0x3025,24,0x3038),conf,1,count)
 if(!count[0])throw Error('No GLES framebuffer')
 const p=run('void *eglCreatePbufferSurface(void *,void *,int *)',d,conf[0],I(0x3057,1280,0x3056,1280,0x3038))
 const ctx=run('void *eglCreateContext(void *,void *,void *,int *)',d,conf[0],null,I(0x3098,3,0x3038))
 run('int eglMakeCurrent(void *,void *,void *,void *)',d,p,p,ctx)
 const gl={ONE:1,ZERO:0,NONE:0,NO_ERROR:0,canvas,getContextAttributes:()=>({alpha:false,depth:true,stencil:false,antialias:false}),getExtension:k=>k==='EXT_color_buffer_float'?{}:null,getSupportedExtensions:()=>[],isContextLost:()=>false}
 const dom=readFileSync(require.resolve('typescript/lib/lib.dom.d.ts'),'utf8')
 for(const [,s,n] of dom.matchAll(/readonly ([A-Z0-9_]+): (0x[0-9A-Fa-f]+);/g))gl[s]=Number(n)
 const dtype={i:'int',v:'void',s:'str',f:'float',p:'void *',z:'intptr_t',b:'uint8_t'}
 const fun=(name,args,r='v')=>lib.func('gl'+name,dtype[r],Array.from(args,x=>dtype[x]))
 const unwrap=a=>a===null?0:a?.handle??a
 const api=`Enable:i Disable:i Viewport:iiii Scissor:iiii DepthFunc:i DepthMask:b ClearDepthf:f ClearStencil:i Clear:i ClearColor:ffff ColorMask:bbbb DepthRangef:ff
 FrontFace:i CullFace:i PolygonOffset:ff LineWidth:f BlendFunc:ii BlendFuncSeparate:iiii BlendEquation:i BlendEquationSeparate:ii BlendColor:ffff
 StencilFunc:iii StencilMask:i StencilOp:iii ActiveTexture:i BindTexture:ii GenerateMipmap:i TexParameteri:iii TexParameterf:iif TexStorage2D:iiiii TexStorage3D:iiiiii
 BindBuffer:ii BindVertexArray:i EnableVertexAttribArray:i DisableVertexAttribArray:i VertexAttribDivisor:ii
 AttachShader:ii BindAttribLocation:iis CompileShader:i LinkProgram:i UseProgram:i DeleteProgram:i DeleteShader:i
 BindFramebuffer:ii BindRenderbuffer:ii FramebufferTexture2D:iiiii FramebufferRenderbuffer:iiii RenderbufferStorage:iiii
 DrawArrays:iii DrawArraysInstanced:iiii ReadBuffer:i Finish: Flush: ReadPixels:iiiiiip`
 for(const pair of api.split(/\s+/)){
  const [name,s]=pair.split(':'),f=fun(name,s)
  gl[name[0].toLowerCase()+name.slice(1)]=(...a)=>f(...a.map((v,i)=>s[i]==="b"?+v:unwrap(v)))
 }
 gl.clearDepth=gl.clearDepthf;gl.depthRange=gl.depthRangef
 for(const kind of ['Buffer','Texture','VertexArray','Framebuffer','Renderbuffer']){
  const gen=fun('Gen'+kind+'s','ip'),del=fun('Delete'+kind+'s','ip')
  gl['create'+kind]=()=>{const p=I(0);gen(1,p);return {handle:p[0]}}
  gl['delete'+kind]=o=>del(1,I(unwrap(o)))
 }
 const param=fun('GetIntegerv','ip')
 gl.getParameter=n=>{
  if(n===gl.VERSION)return 'WebGL 2.0 (Mesa GLES 3)'
  if(n===gl.SHADING_LANGUAGE_VERSION)return 'WebGL GLSL ES 3.00'
  if(n===gl.ALIASED_LINE_WIDTH_RANGE)return [1,1]
  const a=new Int32Array(16);param(n,a)
  return [gl.VIEWPORT,gl.SCISSOR_BOX].includes(n)?a.slice(0,4):a[0]
 }
 gl.getShaderPrecisionFormat=()=>({precision:23,rangeMin:127,rangeMax:127})
 for(const k of ['Shader','Program']){
  const make=fun('Create'+k,k==='Shader'?'i':'','i'),get=fun('Get'+k+'iv','iip'),info=fun('Get'+k+'InfoLog','iipp')
  gl['create'+k]=(...a)=>({handle:make(...a)})
  gl['get'+k+'Parameter']=(o,n)=>{const a=I(0);get(o.handle,n,a);return a[0]}
  gl['get'+k+'InfoLog']=o=>{const b=Buffer.alloc(8192);info(o.handle,b.length,null,b);return b.toString().split('\0')[0]}
 }
 const source=lib.func('void glShaderSource(int, int, const char **, void *)')
 gl.shaderSource=(o,s)=>{o.code=s;source(o.handle,1,[s],null)}
 gl.getShaderSource=o=>o.code
 for(const k of ['Attrib','Uniform']){
  const active=fun('GetActive'+k,'iiipppp'),loc=fun('Get'+k+'Location','is','i')
  gl['getActive'+k]=(o,i)=>{const b=Buffer.alloc(512),n=I(0),type=I(0),size=I(0);active(o.handle,i,b.length,n,size,type,b);return {type:type[0],name:b.toString('utf8',0,n[0]),size:size[0]}}
  gl['get'+k+'Location']=(o,s)=>loc(o.handle,s)
 }
 for(let n=1;n<=4;n++){
  for(const t of ['i','f']){
   const f=fun('Uniform'+n+t,'i'+t.repeat(n)),v=fun('Uniform'+n+t+'v','iip')
   gl['uniform'+n+t]=t==='i'?(...a)=>f(...a.map(Number)):f
   gl['uniform'+n+t+'v']=(l,a)=>v(l,a.length/n,ArrayBuffer.isView(a)?a:t==='i'?Int32Array.from(a):Float32Array.from(a))
  }
  const attr=fun('VertexAttrib'+n+'fv','ip')
  gl['vertexAttrib'+n+'fv']=(l,a)=>attr(l,Float32Array.from(a))
  if(n>1){const m=fun('UniformMatrix'+n+'fv','iibp');gl['uniformMatrix'+n+'fv']=(l,trans,a)=>m(l,a.length/(n*n),Number(trans),ArrayBuffer.isView(a)?a:Float32Array.from(a))}
 }
 const buffer=fun('BufferData','izpi'),sub=fun('BufferSubData','izzp')
 gl.bufferData=(k,a,h)=>buffer(k,a.byteLength??a,typeof a==='number'?null:a,h)
 gl.bufferSubData=(k,d,a,s=0,n=a.length)=>{a=a.subarray(s,s+n);sub(k,d,a.byteLength,a)}
 const attrib=fun('VertexAttribPointer','iiibiz');gl.vertexAttribPointer=(a,b,c,d,e,f)=>attrib(a,b,c,+d,e,f)
 gl.vertexAttribIPointer=fun('VertexAttribIPointer','iiiiz')
 gl.drawElements=fun('DrawElements','iiiz')
 gl.drawElementsInstanced=fun('DrawElementsInstanced','iiizi')
 const draws=fun('DrawBuffers','ip')
 gl.drawBuffers=a=>draws(a.length,I(...a))
 const store=fun('PixelStorei','ii')
 let flip=false
 gl.pixelStorei=(k,v)=>{if(k===gl.UNPACK_FLIP_Y_WEBGL)flip=v;else if(k<0x9240)store(k,+v)}
 for(const [name,s] of [['TexImage2D','iiiiiiiip'],['TexSubImage2D','iiiiiiiip'],['TexImage3D','iiiiiiiiip'],['TexSubImage3D','iiiiiiiiiip']]){
  const upload=fun(name,s)
  gl['t'+name.slice(1)]=(...a)=>{
   let img=a.pop()
   if(img?.width){
    const {width:w,height:h}=img
    if(a.length===5)a.splice(3,0,w,h,0)
    if(a.length===6)a.splice(4,0,w,h)
    const c=createCanvas(w,h).getContext('2d')
    if(flip){c.translate(0,h);c.scale(1,-1)}
    c.drawImage(img,0,0);img=c.getImageData(0,0,w,h).data
   }
   upload(...a,img)
  }
 }
 gl.getError=fun('GetError','','i')
 return gl
}
