(()=>{var kg=0,pd=1,Hg=2;var ql=1,Vg=2,Ui=3,ai=0,sn=1,re=2,cs=0,Mr=1,md=2,gd=3,xd=4,Gg=5,Es=100,Wg=101,Xg=102,Yg=103,qg=104,Zg=200,Kg=201,$g=202,Jg=203,Th=204,Ah=205,jg=206,Qg=207,tx=208,ex=209,nx=210,ix=211,sx=212,rx=213,ox=214,Eh=0,Rh=1,Ch=2,Tr=3,Ih=4,Ph=5,zh=6,Lh=7,Zl=0,ax=1,lx=2,hs=0,cx=1,hx=2,ux=3,fx=4,dx=5,px=6,mx=7;var Rp=300,Ar=301,Er=302,Co=303,Dh=304,Kl=306,Io=1e3,Cs=1001,Uh=1002,Nn=1003,gx=1004;var La=1005;var ln=1006,Yc=1007;var Is=1008;var Fi=1009,Cp=1010,Ip=1011,Po=1012,Xu=1013,Ps=1014,vi=1015,Ho=1016,Yu=1017,qu=1018,Rr=1020,Pp=35902,zp=1021,Lp=1022,oi=1023,Dp=1024,Up=1025,br=1026,Cr=1027,Vo=1028,Zu=1029,Np=1030,Ku=1031;var $u=1033,ll=33776,cl=33777,hl=33778,ul=33779,Nh=35840,Bh=35841,Fh=35842,Oh=35843,kh=36196,Hh=37492,Vh=37496,Gh=37808,Wh=37809,Xh=37810,Yh=37811,qh=37812,Zh=37813,Kh=37814,$h=37815,Jh=37816,jh=37817,Qh=37818,tu=37819,eu=37820,nu=37821,fl=36492,iu=36494,su=36495,Bp=36283,ru=36284,ou=36285,au=36286;var dl=2300,lu=2301,qc=2302,vd=2400,yd=2401,_d=2402;var xx=3200,vx=3201;var $l=0,yx=1,ls="",de="srgb",Fr="srgb-linear",Jl="linear",ye="srgb";var ir=7680;var Md=519,_x=512,Mx=513,bx=514,Fp=515,Sx=516,wx=517,Tx=518,Ax=519,bd=35044,Ju=35048;var Sd="300 es",Ni=2e3,pl=2001,us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,wo=Math.PI/180,zo=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function Je(n,t,e){return Math.max(t,Math.min(e,n))}function ju(n,t){return(n%t+t)%t}function Ex(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Rx(n,t,e){return n!==t?(e-n)/(t-n):0}function To(n,t,e){return(1-e)*n+e*t}function Cx(n,t,e,i){return To(n,t,1-Math.exp(-e*i))}function Ix(n,t=1){return t-Math.abs(ju(n,t*2)-t)}function Px(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function zx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Lx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Dx(n,t){return n+Math.random()*(t-n)}function Ux(n){return n*(.5-Math.random())}function Nx(n){n!==void 0&&(wd=n);let t=wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bx(n){return n*wo}function Fx(n){return n*zo}function Ox(n){return(n&n-1)===0&&n!==0}function kx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),c=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*f,l*u,a*h);break;case"YZY":n.set(l*u,a*c,l*f,a*h);break;case"ZXZ":n.set(l*f,l*u,a*c,a*h);break;case"XZX":n.set(a*c,l*p,l*d,a*h);break;case"YXY":n.set(l*d,a*c,l*p,a*h);break;case"ZYZ":n.set(l*p,l*d,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var We={DEG2RAD:wo,RAD2DEG:zo,generateUUID:Us,clamp:Je,euclideanModulo:ju,mapLinear:Ex,inverseLerp:Rx,lerp:To,damp:Cx,pingpong:Ix,smoothstep:Px,smootherstep:zx,randInt:Lx,randFloat:Dx,randFloatSpread:Ux,seededRandom:Nx,degToRad:Bx,radToDeg:Fx,isPowerOfTwo:Ox,ceilPowerOfTwo:kx,floorPowerOfTwo:Hx,setQuaternionFromProperEuler:Vx,normalize:mn,denormalize:vr},gt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],f=i[7],u=i[2],d=i[5],p=i[8],g=s[0],x=s[3],m=s[6],_=s[1],v=s[4],y=s[7],T=s[2],S=s[5],w=s[8];return r[0]=o*g+a*_+l*T,r[3]=o*x+a*v+l*S,r[6]=o*m+a*y+l*w,r[1]=h*g+c*_+f*T,r[4]=h*x+c*v+f*S,r[7]=h*m+c*y+f*w,r[2]=u*g+d*_+p*T,r[5]=u*x+d*v+p*S,r[8]=u*m+d*y+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=c*o-a*h,u=a*l-c*r,d=h*r-o*l,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(s*h-c*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(c*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*l-h*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zc.makeScale(t,e)),this}rotate(t){return this.premultiply(Zc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zc=new Jt;function Op(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ml(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gx(){let n=ml("canvas");return n.style.display="block",n}var Td={};function bo(n){n in Td||(Td[n]=!0,console.warn(n))}function Wx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Xx(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yx(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(n.r=Bi(n.r),n.g=Bi(n.g),n.b=Bi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(n.r=Sr(n.r),n.g=Sr(n.g),n.b=Sr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ls?Jl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ad=[.64,.33,.3,.6,.15,.06],Ed=[.2126,.7152,.0722],Rd=[.3127,.329],Cd=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[Fr]:{primaries:Ad,whitePoint:Rd,transfer:Jl,toXYZ:Cd,fromXYZ:Id,luminanceCoefficients:Ed,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:Ad,whitePoint:Rd,transfer:ye,toXYZ:Cd,fromXYZ:Id,luminanceCoefficients:Ed,outputColorSpaceConfig:{drawingBufferColorSpace:de}}});var sr,cu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{sr===void 0&&(sr=ml("canvas")),sr.width=t.width,sr.height=t.height;let i=sr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=sr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ml("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bi(e[i]/255)*255):e[i]=Bi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qx=0,gl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kc(s[o].image)):r.push(Kc(s[o]))}else r=Kc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zx=0,Sn=class n extends us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Cs,s=Cs,r=ln,o=Is,a=oi,l=Fi,h=n.DEFAULT_ANISOTROPY,c=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Us(),this.name="",this.source=new gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Io:t.x=t.x-Math.floor(t.x);break;case Cs:t.x=t.x<0?0:1;break;case Uh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Io:t.y=t.y-Math.floor(t.y);break;case Cs:t.y=t.y<0?0:1;break;case Uh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Rp;Sn.DEFAULT_ANISOTROPY=1;var Oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+x)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,y=(d+1)/2,T=(m+1)/2,S=(c+u)/4,w=(f+g)/4,A=(p+x)/4;return v>y&&v>T?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=w/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=A/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=w/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-p)*(x-p)+(f-g)*(f-g)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(f-g)/_,this.z=(u-c)/_,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hu=class extends us{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new gl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends hu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xl=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uu=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(f!==g||l!==u||h!==d||c!==p){let x=1-a,m=l*u+h*d+c*p+f*g,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,m*_);x=Math.sin(x*S)/T,a=Math.sin(a*S)/T}let y=a*_;if(l=l*x+u*y,h=h*x+d*y,c=c*x+p*y,f=f*x+g*y,x===1-a){let T=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=T,h*=T,c*=T,f*=T}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+c*f+l*d-h*u,t[e+1]=l*p+c*u+h*f-a*d,t[e+2]=h*p+c*d+a*u-l*f,t[e+3]=c*p-a*f-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*c*f+h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f-u*d*p;break;case"YXZ":this._x=u*c*f+h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f+u*d*p;break;case"ZXY":this._x=u*c*f-h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f-u*d*p;break;case"ZYX":this._x=u*c*f-h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f+u*d*p;break;case"YZX":this._x=u*c*f+h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f-u*d*p;break;case"XZY":this._x=u*c*f-h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),f=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),c=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*h+o*f-a*c,this.y=i+l*c+a*h-r*f,this.z=s+l*f+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $c.copy(this).projectOnVector(t),this.sub($c)}reflect(t){return this.sub($c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new U,Pd=new _i,we=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Ua.subVectors(this.max,mo),rr.subVectors(t.a,mo),or.subVectors(t.b,mo),ar.subVectors(t.c,mo),ns.subVectors(or,rr),is.subVectors(ar,or),_s.subVectors(rr,ar);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-_s.z,_s.y,ns.z,0,-ns.x,is.z,0,-is.x,_s.z,0,-_s.x,-ns.y,ns.x,0,-is.y,is.x,0,-_s.y,_s.x,0];return!Jc(e,rr,or,ar,Ua)||(e=[1,0,0,0,1,0,0,0,1],!Jc(e,rr,or,ar,Ua))?!1:(Na.crossVectors(ns,is),e=[Na.x,Na.y,Na.z],Jc(e,rr,or,ar,Ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ii=[new U,new U,new U,new U,new U,new U,new U,new U],ii=new U,Da=new we,rr=new U,or=new U,ar=new U,ns=new U,is=new U,_s=new U,mo=new U,Ua=new U,Na=new U,Ms=new U;function Jc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ms.fromArray(n,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),h=e.dot(Ms),c=i.dot(Ms);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Kx=new we,go=new U,jc=new U,Xn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(jc)),this.expandByPoint(go.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new U,Qc=new U,Ba=new U,ss=new U,th=new U,Fa=new U,eh=new U,Ir=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Qc.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(Qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=ss.dot(this.direction),l=-ss.dot(Ba),h=ss.lengthSq(),c=Math.abs(1-o*o),f,u,d,p;if(c>0)if(f=o*l-a,u=o*a-l,p=r*c,f>=0)if(u>=-p)if(u<=p){let g=1/c;f*=g,u*=g,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+h}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qc).addScaledVector(Ba,u),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(i=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(i=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){th.subVectors(e,t),Fa.subVectors(i,t),eh.crossVectors(th,Fa);let o=this.direction.dot(eh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,t);let l=a*this.direction.dot(Fa.crossVectors(ss,Fa));if(l<0)return null;let h=a*this.direction.dot(th.cross(ss));if(h<0||l+h>o)return null;let c=-a*ss.dot(eh);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class n{constructor(t,e,i,s,r,o,a,l,h,c,f,u,d,p,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,c,f,u,d,p,g,x)}set(t,e,i,s,r,o,a,l,h,c,f,u,d,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*c,d=o*f,p=a*c,g=a*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+p*h,e[5]=u-g*h,e[9]=-a*l,e[2]=g-u*h,e[6]=p+d*h,e[10]=o*l}else if(t.order==="YXZ"){let u=l*c,d=l*f,p=h*c,g=h*f;e[0]=u+g*a,e[4]=p*a-d,e[8]=o*h,e[1]=o*f,e[5]=o*c,e[9]=-a,e[2]=d*a-p,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*c,d=l*f,p=h*c,g=h*f;e[0]=u-g*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*c,e[9]=g-u*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*c,d=o*f,p=a*c,g=a*f;e[0]=l*c,e[4]=p*h-d,e[8]=u*h+g,e[1]=l*f,e[5]=g*h+u,e[9]=d*h-p,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*h,p=a*l,g=a*h;e[0]=l*c,e[4]=g-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*f+p,e[10]=u-g*f}else if(t.order==="XZY"){let u=o*l,d=o*h,p=a*l,g=a*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+g,e[5]=o*c,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*c,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($x,t,Jx)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),rs.crossVectors(i,Ln),rs.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),rs.crossVectors(i,Ln)),rs.normalize(),Oa.crossVectors(Ln,rs),s[0]=rs.x,s[4]=Oa.x,s[8]=Ln.x,s[1]=rs.y,s[5]=Oa.y,s[9]=Ln.y,s[2]=rs.z,s[6]=Oa.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],f=i[5],u=i[9],d=i[13],p=i[2],g=i[6],x=i[10],m=i[14],_=i[3],v=i[7],y=i[11],T=i[15],S=s[0],w=s[4],A=s[8],b=s[12],M=s[1],E=s[5],R=s[9],C=s[13],P=s[2],F=s[6],L=s[10],k=s[14],O=s[3],X=s[7],J=s[11],nt=s[15];return r[0]=o*S+a*M+l*P+h*O,r[4]=o*w+a*E+l*F+h*X,r[8]=o*A+a*R+l*L+h*J,r[12]=o*b+a*C+l*k+h*nt,r[1]=c*S+f*M+u*P+d*O,r[5]=c*w+f*E+u*F+d*X,r[9]=c*A+f*R+u*L+d*J,r[13]=c*b+f*C+u*k+d*nt,r[2]=p*S+g*M+x*P+m*O,r[6]=p*w+g*E+x*F+m*X,r[10]=p*A+g*R+x*L+m*J,r[14]=p*b+g*C+x*k+m*nt,r[3]=_*S+v*M+y*P+T*O,r[7]=_*w+v*E+y*F+T*X,r[11]=_*A+v*R+y*L+T*J,r[15]=_*b+v*C+y*k+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],p=t[3],g=t[7],x=t[11],m=t[15];return p*(+r*l*f-s*h*f-r*a*u+i*h*u+s*a*d-i*l*d)+g*(+e*l*d-e*h*u+r*o*u-s*o*d+s*h*c-r*l*c)+x*(+e*h*f-e*a*d-r*o*f+i*o*d+r*a*c-i*h*c)+m*(-s*a*c-e*l*f+e*a*u+s*o*f-i*o*u+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],p=t[12],g=t[13],x=t[14],m=t[15],_=f*x*h-g*u*h+g*l*d-a*x*d-f*l*m+a*u*m,v=p*u*h-c*x*h-p*l*d+o*x*d+c*l*m-o*u*m,y=c*g*h-p*f*h+p*a*d-o*g*d-c*a*m+o*f*m,T=p*f*l-c*g*l-p*a*u+o*g*u+c*a*x-o*f*x,S=e*_+i*v+s*y+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=_*w,t[1]=(g*u*r-f*x*r-g*s*d+i*x*d+f*s*m-i*u*m)*w,t[2]=(a*x*r-g*l*r+g*s*h-i*x*h-a*s*m+i*l*m)*w,t[3]=(f*l*r-a*u*r-f*s*h+i*u*h+a*s*d-i*l*d)*w,t[4]=v*w,t[5]=(c*x*r-p*u*r+p*s*d-e*x*d-c*s*m+e*u*m)*w,t[6]=(p*l*r-o*x*r-p*s*h+e*x*h+o*s*m-e*l*m)*w,t[7]=(o*u*r-c*l*r+c*s*h-e*u*h-o*s*d+e*l*d)*w,t[8]=y*w,t[9]=(p*f*r-c*g*r-p*i*d+e*g*d+c*i*m-e*f*m)*w,t[10]=(o*g*r-p*a*r+p*i*h-e*g*h-o*i*m+e*a*m)*w,t[11]=(c*a*r-o*f*r-c*i*h+e*f*h+o*i*d-e*a*d)*w,t[12]=T*w,t[13]=(c*g*s-p*f*s+p*i*u-e*g*u-c*i*x+e*f*x)*w,t[14]=(p*a*s-o*g*s-p*i*l+e*g*l+o*i*x-e*a*x)*w,t[15]=(o*f*s-c*a*s+c*i*l-e*f*l-o*i*u+e*a*u)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,f=a+a,u=r*h,d=r*c,p=r*f,g=o*c,x=o*f,m=a*f,_=l*h,v=l*c,y=l*f,T=i.x,S=i.y,w=i.z;return s[0]=(1-(g+m))*T,s[1]=(d+y)*T,s[2]=(p-v)*T,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+m))*S,s[6]=(x+_)*S,s[7]=0,s[8]=(p+v)*w,s[9]=(x-_)*w,s[10]=(1-(u+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],si.copy(this);let h=1/r,c=1/o,f=1/a;return si.elements[0]*=h,si.elements[1]*=h,si.elements[2]*=h,si.elements[4]*=c,si.elements[5]*=c,si.elements[6]*=c,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,e.setFromRotationMatrix(si),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ni){let l=this.elements,h=2*r/(e-t),c=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),d,p;if(a===Ni)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===pl)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ni){let l=this.elements,h=1/(e-t),c=1/(i-s),f=1/(o-r),u=(e+t)*h,d=(i+s)*c,p,g;if(a===Ni)p=(o+r)*f,g=-2*f;else if(a===pl)p=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},lr=new U,si=new qt,$x=new U(0,0,0),Jx=new U(1,1,1),rs=new U,Oa=new U,Ln=new U,zd=new qt,Ld=new _i,Yn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var vl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jx=0,Dd=new U,cr=new _i,zi=new qt,ka=new U,xo=new U,Qx=new U,t1=new _i,Ud=new U(1,0,0),Nd=new U(0,1,0),Bd=new U(0,0,1),Fd={type:"added"},e1={type:"removed"},hr={type:"childadded",child:null},nh={type:"childremoved",child:null},le=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Yn,i=new _i,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Jt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Bd,t)}translateOnAxis(t,e){return Dd.copy(t).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ka.copy(t):ka.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(xo,ka,this.up):zi.lookAt(ka,xo,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(zi),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),hr.child=t,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e1),nh.child=t,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,Qx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};le.DEFAULT_UP=new U(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new U,Li=new U,ih=new U,Di=new U,ur=new U,fr=new U,Od=new U,sh=new U,rh=new U,oh=new U,ah=new Oe,lh=new Oe,ch=new Oe,vn=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Li.subVectors(i,e),ih.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Li),l=ri.dot(ih),h=Li.dot(Li),c=Li.dot(ih),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(h*l-a*c)*u,p=(o*c-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ah.setScalar(0),lh.setScalar(0),ch.setScalar(0),ah.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,i),ch.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ah,r.x),o.addScaledVector(lh,r.y),o.addScaledVector(ch,r.z),o}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Li.subVectors(t,e),ri.cross(Li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ri.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,i),fr.subVectors(r,i),sh.subVectors(t,i);let l=ur.dot(sh),h=fr.dot(sh);if(l<=0&&h<=0)return e.copy(i);rh.subVectors(t,s);let c=ur.dot(rh),f=fr.dot(rh);if(c>=0&&f<=c)return e.copy(s);let u=l*f-c*h;if(u<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(ur,o);oh.subVectors(t,r);let d=ur.dot(oh),p=fr.dot(oh);if(p>=0&&d<=p)return e.copy(r);let g=d*h-l*p;if(g<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(fr,a);let x=c*p-d*f;if(x<=0&&f-c>=0&&d-p>=0)return Od.subVectors(r,s),a=(f-c)/(f-c+(d-p)),e.copy(s).addScaledVector(Od,a);let m=1/(x+g+u);return o=g*m,a=u*m,e.copy(i).addScaledVector(ur,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function hh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=ju(t,1),e=Je(e,0,1),i=Je(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hh(o,r,t+1/3),this.g=hh(o,r,t),this.b=hh(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let i=kp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return ae.fromWorkingColorSpace(dn.copy(this),t),Math.round(Je(dn.r*255,0,255))*65536+Math.round(Je(dn.g*255,0,255))*256+Math.round(Je(dn.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(dn.copy(this),e);let i=dn.r,s=dn.g,r=dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=de){ae.fromWorkingColorSpace(dn.copy(this),t);let e=dn.r,i=dn.g,s=dn.b;return t!==de?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(Ha);let i=To(os.h,Ha.h,e),s=To(os.s,Ha.s,e),r=To(os.l,Ha.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Nt;Nt.NAMES=kp;var n1=0,Mi=class extends us{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Us(),this.name="",this.blending=Mr,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=Ah,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(i.blending=this.blending),this.side!==ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Th&&(i.blendSrc=this.blendSrc),this.blendDst!==Ah&&(i.blendDst=this.blendDst),this.blendEquation!==Es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Md&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ce=class extends Mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new U,Va=new gt,Re=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bd,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=mn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bd&&(t.usage=this.usage),t}},Pr=class extends Re{constructor(t,e,i){super(new Int8Array(t),e,i)}},fs=class extends Re{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var yl=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _l=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ft=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}},i1=0,Wn=new qt,uh=new le,dr=new U,Dn=new we,vo=new we,nn=new U,ne=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?_l:yl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,i){return Wn.makeTranslation(t,e,i),this.applyMatrix4(Wn),this}scale(t,e,i){return Wn.makeScale(t,e,i),this.applyMatrix4(Wn),this}lookAt(t){return uh.lookAt(t),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new we);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Dn.min,vo.min),Dn.expandByPoint(nn),nn.addVectors(Dn.max,vo.max),Dn.expandByPoint(nn)):(Dn.expandByPoint(vo.min),Dn.expandByPoint(vo.max))}Dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)nn.fromBufferAttribute(a,h),l&&(dr.fromBufferAttribute(t,h),nn.add(dr)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new U,l[A]=new U;let h=new U,c=new U,f=new U,u=new gt,d=new gt,p=new gt,g=new U,x=new U;function m(A,b,M){h.fromBufferAttribute(i,A),c.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),c.sub(h),f.sub(h),d.sub(u),p.sub(u);let E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(g.copy(c).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(E),x.copy(f).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(E),a[A].add(g),a[b].add(g),a[M].add(g),l[A].add(x),l[b].add(x),l[M].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,b=_.length;A<b;++A){let M=_[A],E=M.start,R=M.count;for(let C=E,P=E+R;C<P;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new U,y=new U,T=new U,S=new U;function w(A){T.fromBufferAttribute(s,A),S.copy(T);let b=a[A];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(S,b);let E=y.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,E)}for(let A=0,b=_.length;A<b;++A){let M=_[A],E=M.start,R=M.count;for(let C=E,P=E+R;C<P;C+=3)w(t.getX(C+0)),w(t.getX(C+1)),w(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,h=new U,c=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),g=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),h.fromBufferAttribute(i,x),a.add(c),l.add(c),h.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,f=a.normalized,u=new h.constructor(l.length*c),d=0,p=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*c;for(let m=0;m<c;m++)u[p++]=h[d++]}return new Re(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,f=h.length;c<f;c++){let u=h[c],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){let d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new qt,bs=new Ir,Ga=new Xn,Hd=new U,Wa=new U,Xa=new U,Ya=new U,fh=new U,qa=new U,Vd=new U,Za=new U,Zt=class extends le{constructor(t=new ne,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qa.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],f=r[l];c!==0&&(fh.fromBufferAttribute(f,t),o?qa.addScaledVector(fh,c):qa.addScaledVector(fh.sub(e),c))}e.add(qa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Ga.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Ga,Hd)===null||bs.origin.distanceToSquared(Hd)>(t.far-t.near)**2))&&(kd.copy(r).invert(),bs.copy(t.ray).applyMatrix4(kd),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let x=u[p],m=o[x.materialIndex],_=Math.max(x.start,d.start),v=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,T=v;y<T;y+=3){let S=a.getX(y),w=a.getX(y+1),A=a.getX(y+2);s=Ka(this,m,t,i,h,c,f,S,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let _=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);s=Ka(this,o,t,i,h,c,f,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let x=u[p],m=o[x.materialIndex],_=Math.max(x.start,d.start),v=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,T=v;y<T;y+=3){let S=y,w=y+1,A=y+2;s=Ka(this,m,t,i,h,c,f,S,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let _=x,v=x+1,y=x+2;s=Ka(this,o,t,i,h,c,f,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function s1(n,t,e,i,s,r,o,a){let l;if(t.side===sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ai,a),l===null)return null;Za.copy(a),Za.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Za);return h<e.near||h>e.far?null:{distance:h,point:Za.clone(),object:n}}function Ka(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,Wa),n.getVertexPosition(l,Xa),n.getVertexPosition(h,Ya);let c=s1(n,t,e,i,Wa,Xa,Ya,Vd);if(c){let f=new U;vn.getBarycoord(Vd,Wa,Xa,Ya,f),s&&(c.uv=vn.getInterpolatedAttribute(s,a,l,h,f,new gt)),r&&(c.uv1=vn.getInterpolatedAttribute(r,a,l,h,f,new gt)),o&&(c.normal=vn.getInterpolatedAttribute(o,a,l,h,f,new U),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new U,materialIndex:0};vn.getNormal(Wa,Xa,Ya,u.normal),c.face=u,c.barycoord=f}return c}var Ne=class n extends ne{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(f,2));function p(g,x,m,_,v,y,T,S,w,A,b){let M=y/w,E=T/A,R=y/2,C=T/2,P=S/2,F=w+1,L=A+1,k=0,O=0,X=new U;for(let J=0;J<L;J++){let nt=J*E-C;for(let vt=0;vt<F;vt++){let B=vt*M-R;X[g]=B*_,X[x]=nt*v,X[m]=P,h.push(X.x,X.y,X.z),X[g]=0,X[x]=0,X[m]=S>0?1:-1,c.push(X.x,X.y,X.z),f.push(vt/w),f.push(1-J/A),k+=1}}for(let J=0;J<A;J++)for(let nt=0;nt<w;nt++){let vt=u+nt+F*J,B=u+nt+F*(J+1),V=u+(nt+1)+F*(J+1),$=u+(nt+1)+F*J;l.push(vt,B,$),l.push(B,V,$),O+=6}a.addGroup(d,O,b),d+=O,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=zr(n[e]);for(let s in i)t[s]=i[s]}return t}function r1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var o1={clone:zr,merge:gn},a1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a1,this.fragmentShader=l1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=r1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ml=class extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new U,Gd=new gt,Wd=new gt,xn=class extends Ml{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Gd,Wd),e.subVectors(Wd,Gd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pr=-90,mr=1,fu=class extends le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new xn(pr,mr,t,e);r.layers=this.layers,this.add(r);let o=new xn(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new xn(pr,mr,t,e);a.layers=this.layers,this.add(a);let l=new xn(pr,mr,t,e);l.layers=this.layers,this.add(l);let h=new xn(pr,mr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},bl=class extends Sn{constructor(t,e,i,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Ar,super(t,e,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},du=class extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new bl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ne(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:cs});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=ln),new fu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},dh=new U,c1=new U,h1=new Jt,Un=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dh.subVectors(i,e).cross(c1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(dh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||h1.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new Xn,$a=new U,Lo=class{constructor(t=new Un,e=new Un,i=new Un,s=new Un,r=new Un,o=new Un){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],f=s[6],u=s[7],d=s[8],p=s[9],g=s[10],x=s[11],m=s[12],_=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,u-h,x-d,y-m).normalize(),i[1].setComponents(l+r,u+h,x+d,y+m).normalize(),i[2].setComponents(l+o,u+c,x+p,y+_).normalize(),i[3].setComponents(l-o,u-c,x-p,y-_).normalize(),i[4].setComponents(l-a,u-f,x-g,y-v).normalize(),e===Ni)i[5].setComponents(l+a,u+f,x+g,y+v).normalize();else if(e===pl)i[5].setComponents(a,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function u1(n){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,h,c),a.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,h){let c=l.array,f=l.updateRanges;if(n.bindBuffer(h,a),f.length===0)n.bufferSubData(h,0,c);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let g=f[d];n.bufferSubData(h,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Ve=class n extends ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,f=t/a,u=e/l,d=[],p=[],g=[],x=[];for(let m=0;m<c;m++){let _=m*u-o;for(let v=0;v<h;v++){let y=v*f-r;p.push(y,-_,0),g.push(0,0,1),x.push(v/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let v=_+h*m,y=_+h*(m+1),T=_+1+h*(m+1),S=_+1+h*m;d.push(v,y,S),d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(g,3)),this.setAttribute("uv",new Ft(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},f1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,p1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,y1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,M1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,T1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,A1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,U1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,N1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,B1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V1="gl_FragColor = linearToOutputTexel( gl_FragColor );",G1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,sv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ov=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$v=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_y=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ty=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ly=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,By=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ky=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:f1,alphahash_pars_fragment:d1,alphamap_fragment:p1,alphamap_pars_fragment:m1,alphatest_fragment:g1,alphatest_pars_fragment:x1,aomap_fragment:v1,aomap_pars_fragment:y1,batching_pars_vertex:_1,batching_vertex:M1,begin_vertex:b1,beginnormal_vertex:S1,bsdfs:w1,iridescence_fragment:T1,bumpmap_pars_fragment:A1,clipping_planes_fragment:E1,clipping_planes_pars_fragment:R1,clipping_planes_pars_vertex:C1,clipping_planes_vertex:I1,color_fragment:P1,color_pars_fragment:z1,color_pars_vertex:L1,color_vertex:D1,common:U1,cube_uv_reflection_fragment:N1,defaultnormal_vertex:B1,displacementmap_pars_vertex:F1,displacementmap_vertex:O1,emissivemap_fragment:k1,emissivemap_pars_fragment:H1,colorspace_fragment:V1,colorspace_pars_fragment:G1,envmap_fragment:W1,envmap_common_pars_fragment:X1,envmap_pars_fragment:Y1,envmap_pars_vertex:q1,envmap_physical_pars_fragment:sv,envmap_vertex:Z1,fog_vertex:K1,fog_pars_vertex:$1,fog_fragment:J1,fog_pars_fragment:j1,gradientmap_pars_fragment:Q1,lightmap_pars_fragment:tv,lights_lambert_fragment:ev,lights_lambert_pars_fragment:nv,lights_pars_begin:iv,lights_toon_fragment:rv,lights_toon_pars_fragment:ov,lights_phong_fragment:av,lights_phong_pars_fragment:lv,lights_physical_fragment:cv,lights_physical_pars_fragment:hv,lights_fragment_begin:uv,lights_fragment_maps:fv,lights_fragment_end:dv,logdepthbuf_fragment:pv,logdepthbuf_pars_fragment:mv,logdepthbuf_pars_vertex:gv,logdepthbuf_vertex:xv,map_fragment:vv,map_pars_fragment:yv,map_particle_fragment:_v,map_particle_pars_fragment:Mv,metalnessmap_fragment:bv,metalnessmap_pars_fragment:Sv,morphinstance_vertex:wv,morphcolor_vertex:Tv,morphnormal_vertex:Av,morphtarget_pars_vertex:Ev,morphtarget_vertex:Rv,normal_fragment_begin:Cv,normal_fragment_maps:Iv,normal_pars_fragment:Pv,normal_pars_vertex:zv,normal_vertex:Lv,normalmap_pars_fragment:Dv,clearcoat_normal_fragment_begin:Uv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Bv,iridescence_pars_fragment:Fv,opaque_fragment:Ov,packing:kv,premultiplied_alpha_fragment:Hv,project_vertex:Vv,dithering_fragment:Gv,dithering_pars_fragment:Wv,roughnessmap_fragment:Xv,roughnessmap_pars_fragment:Yv,shadowmap_pars_fragment:qv,shadowmap_pars_vertex:Zv,shadowmap_vertex:Kv,shadowmask_pars_fragment:$v,skinbase_vertex:Jv,skinning_pars_vertex:jv,skinning_vertex:Qv,skinnormal_vertex:ty,specularmap_fragment:ey,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:hy,background_vert:uy,background_frag:fy,backgroundCube_vert:dy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:xy,depth_frag:vy,distanceRGBA_vert:yy,distanceRGBA_frag:_y,equirect_vert:My,equirect_frag:by,linedashed_vert:Sy,linedashed_frag:wy,meshbasic_vert:Ty,meshbasic_frag:Ay,meshlambert_vert:Ey,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Iy,meshnormal_vert:Py,meshnormal_frag:zy,meshphong_vert:Ly,meshphong_frag:Dy,meshphysical_vert:Uy,meshphysical_frag:Ny,meshtoon_vert:By,meshtoon_frag:Fy,points_vert:Oy,points_frag:ky,shadow_vert:Hy,shadow_frag:Vy,sprite_vert:Gy,sprite_frag:Wy},Rt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},xi={basic:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:gn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:gn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:gn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:gn([Rt.points,Rt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:gn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:gn([Rt.common,Rt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:gn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:gn([Rt.sprite,Rt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:gn([Rt.common,Rt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:gn([Rt.lights,Rt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};xi.physical={uniforms:gn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Ja={r:0,b:0,g:0},ws=new Yn,Xy=new qt;function Yy(n,t,e,i,s,r,o){let a=new Nt(0),l=r===!0?0:1,h,c,f=null,u=0,d=null;function p(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function g(_){let v=!1,y=p(_);y===null?m(a,l):y&&y.isColor&&(m(y,1),v=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,v){let y=p(v);y&&(y.isCubeTexture||y.mapping===Kl)?(c===void 0&&(c=new Zt(new Ne(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:zr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ws.copy(v.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(ws)),c.material.toneMapped=ae.getTransfer(y.colorSpace)!==ye,(f!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Zt(new Ve(2,2),new qn({name:"BackgroundMaterial",uniforms:zr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=ae.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function m(_,v){_.getRGB(Ja,Hp(n)),i.buffers.color.setClear(Ja.r,Ja.g,Ja.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:g,addToRenderList:x}}function qy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(M,E,R,C,P){let F=!1,L=f(C,R,E);r!==L&&(r=L,h(r.object)),F=d(M,C,R,P),F&&p(M,C,R,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(M,E,R,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function h(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function f(M,E,R){let C=R.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let F=P[E.id];F===void 0&&(F={},P[E.id]=F);let L=F[C];return L===void 0&&(L=u(l()),F[C]=L),L}function u(M){let E=[],R=[],C=[];for(let P=0;P<e;P++)E[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:C,object:M,attributes:{},index:null}}function d(M,E,R,C){let P=r.attributes,F=E.attributes,L=0,k=R.getAttributes();for(let O in k)if(k[O].location>=0){let J=P[O],nt=F[O];if(nt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),J===void 0||J.attribute!==nt||nt&&J.data!==nt.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function p(M,E,R,C){let P={},F=E.attributes,L=0,k=R.getAttributes();for(let O in k)if(k[O].location>=0){let J=F[O];J===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let nt={};nt.attribute=J,J&&J.data&&(nt.data=J.data),P[O]=nt,L++}r.attributes=P,r.attributesNum=L,r.index=C}function g(){let M=r.newAttributes;for(let E=0,R=M.length;E<R;E++)M[E]=0}function x(M){m(M,0)}function m(M,E){let R=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;R[M]=1,C[M]===0&&(n.enableVertexAttribArray(M),C[M]=1),P[M]!==E&&(n.vertexAttribDivisor(M,E),P[M]=E)}function _(){let M=r.newAttributes,E=r.enabledAttributes;for(let R=0,C=E.length;R<C;R++)E[R]!==M[R]&&(n.disableVertexAttribArray(R),E[R]=0)}function v(M,E,R,C,P,F,L){L===!0?n.vertexAttribIPointer(M,E,R,P,F):n.vertexAttribPointer(M,E,R,C,P,F)}function y(M,E,R,C){g();let P=C.attributes,F=R.getAttributes(),L=E.defaultAttributeValues;for(let k in F){let O=F[k];if(O.location>=0){let X=P[k];if(X===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){let J=X.normalized,nt=X.itemSize,vt=t.get(X);if(vt===void 0)continue;let B=vt.buffer,V=vt.type,$=vt.bytesPerElement,at=V===n.INT||V===n.UNSIGNED_INT||X.gpuType===Xu;if(X.isInterleavedBufferAttribute){let j=X.data,pt=j.stride,Q=X.offset;if(j.isInstancedInterleavedBuffer){for(let rt=0;rt<O.locationSize;rt++)m(O.location+rt,j.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let rt=0;rt<O.locationSize;rt++)x(O.location+rt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let rt=0;rt<O.locationSize;rt++)v(O.location+rt,nt/O.locationSize,V,J,pt*$,(Q+nt/O.locationSize*rt)*$,at)}else{if(X.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)m(O.location+j,X.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let j=0;j<O.locationSize;j++)x(O.location+j);n.bindBuffer(n.ARRAY_BUFFER,B);for(let j=0;j<O.locationSize;j++)v(O.location+j,nt/O.locationSize,V,J,nt*$,nt/O.locationSize*j*$,at)}}else if(L!==void 0){let J=L[k];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(O.location,J);break;case 3:n.vertexAttrib3fv(O.location,J);break;case 4:n.vertexAttrib4fv(O.location,J);break;default:n.vertexAttrib1fv(O.location,J)}}}}_()}function T(){A();for(let M in i){let E=i[M];for(let R in E){let C=E[R];for(let P in C)c(C[P].object),delete C[P];delete E[R]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let E=i[M.id];for(let R in E){let C=E[R];for(let P in C)c(C[P].object),delete C[P];delete E[R]}delete i[M.id]}function w(M){for(let E in i){let R=i[E];if(R[M.id]===void 0)continue;let C=R[M.id];for(let P in C)c(C[P].object),delete C[P];delete R[M.id]}}function A(){b(),o=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function Zy(n,t,e){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),e.update(c,i,1)}function o(h,c,f){f!==0&&(n.drawArraysInstanced(i,h,c,f),e.update(c,i,f))}function a(h,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,f);let d=0;for(let p=0;p<f;p++)d+=c[p];e.update(d,i,1)}function l(h,c,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h.length;p++)o(h[p],c[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=c[g]*u[g];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ky(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==oi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Fi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==vi&&!A)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function $y(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Un,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!x)r?c(null):h();else{let _=r?0:i,v=_*4,y=m.clippingState||null;l.value=y,y=c(p,u,v,d);for(let T=0;T!==v;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(f,u,d,p){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let m=d+g*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,y=d;v!==g;++v,y+=4)o.copy(f[v]).applyMatrix4(_,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function Jy(n){let t=new WeakMap;function e(o,a){return a===Co?o.mapping=Ar:a===Dh&&(o.mapping=Er),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Co||a===Dh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new du(l.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Sl=class extends Ml{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yr=4,Xd=[.125,.215,.35,.446,.526,.582],Rs=20,ph=new Sl,Yd=new Nt,mh=null,gh=0,xh=0,vh=!1,As=(1+Math.sqrt(5))/2,gr=1/As,qd=[new U(-As,gr,0),new U(As,gr,0),new U(-gr,0,As),new U(gr,0,As),new U(0,As,-gr),new U(0,As,gr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],wl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mh,gh,xh),this._renderer.xr.enabled=vh,t.scissorTest=!1,ja(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ar||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Ho,format:oi,colorSpace:Fr,depthBuffer:!1},s=Zd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jy(r)),this._blurMaterial=Qy(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,ph)}_sceneToCubeUV(t,e,i,s){let a=new xn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,u=c.toneMapping;c.getClearColor(Yd),c.toneMapping=hs,c.autoClear=!1;let d=new Ce({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),p=new Zt(new Ne,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(Yd),g=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let v=this._cubeSize;ja(s,_*v,m>2?v:0,v,v),c.setRenderTarget(s),g&&c.render(p,a),c.render(t,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=u,c.autoClear=f,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ar||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ja(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ph)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qd[(s-r-1)%qd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new Zt(this._lodPlanes[s],h),u=h.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),g=r/p,x=isFinite(r)?1+Math.floor(c*g):Rs;x>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Rs}`);let m=[],_=0;for(let w=0;w<Rs;++w){let A=w/g,b=Math.exp(-A*A/2);m.push(b),w===0?_+=b:w<x&&(_+=2*b)}for(let w=0;w<m.length;w++)m[w]=m[w]/_;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let y=this._sizeLods[s],T=3*y*(s>v-yr?s-v+yr:0),S=4*(this._cubeSize-y);ja(e,T,S,3*y,2*y),l.setRenderTarget(e),l.render(f,ph)}};function jy(n){let t=[],e=[],i=[],s=n,r=n-yr+1+Xd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-yr?l=Xd[o-n+yr-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,f=1+h,u=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,p=6,g=3,x=2,m=1,_=new Float32Array(g*p*d),v=new Float32Array(x*p*d),y=new Float32Array(m*p*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,A=S>2?0:-1,b=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];_.set(b,g*p*S),v.set(u,x*p*S);let M=[S,S,S,S,S,S];y.set(M,m*p*S)}let T=new ne;T.setAttribute("position",new Re(_,g)),T.setAttribute("uv",new Re(v,x)),T.setAttribute("faceIndex",new Re(y,m)),t.push(T),s>yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zd(n,t,e){let i=new Oi(n,t,e);return i.texture.mapping=Kl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ja(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qy(n,t,e){let i=new Float32Array(Rs),s=new U(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Kd(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function $d(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Qu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function t_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===Co||l===Dh,c=l===Ar||l===Er;if(h||c){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new wl(n)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return h&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new wl(n)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function e_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&bo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function n_(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let g=u.morphAttributes[p];for(let x=0,m=g.length;x<m;x++)t.remove(g[x])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let g=d[p];for(let x=0,m=g.length;x<m;x++)t.update(g[x],n.ARRAY_BUFFER)}}function h(f){let u=[],d=f.index,p=f.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let v=0,y=_.length;v<y;v+=3){let T=_[v+0],S=_[v+1],w=_[v+2];u.push(T,S,S,w,w,T)}}else if(p!==void 0){let _=p.array;g=p.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let T=v+0,S=v+1,w=v+2;u.push(T,S,S,w,w,T)}}else return;let x=new(Op(u)?_l:yl)(u,1);x.version=g;let m=r.get(f);m&&t.remove(m),r.set(f,x)}function c(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function i_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function h(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),e.update(d,i,p))}function c(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,i,1)}function f(u,d,p,g){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<u.length;m++)h(u[m]/o,d[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,g,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*g[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function s_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function r_(n,t,e){let i=new WeakMap,s=new Oe;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==f){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*T*4*f),w=new xl(S,y,T,f);w.type=vi,w.needsUpdate=!0;let A=v*4;for(let M=0;M<f;M++){let E=x[M],R=m[M],C=_[M],P=y*T*4*M;for(let F=0;F<E.count;F++){let L=F*A;d===!0&&(s.fromBufferAttribute(E,F),S[P+L+0]=s.x,S[P+L+1]=s.y,S[P+L+2]=s.z,S[P+L+3]=0),p===!0&&(s.fromBufferAttribute(R,F),S[P+L+4]=s.x,S[P+L+5]=s.y,S[P+L+6]=s.z,S[P+L+7]=0),g===!0&&(s.fromBufferAttribute(C,F),S[P+L+8]=s.x,S[P+L+9]=s.y,S[P+L+10]=s.z,S[P+L+11]=C.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new gt(y,T)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<h.length;g++)d+=h[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function o_(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,f=t.get(l,c);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Tl=class extends Sn{constructor(t,e,i,s,r,o,a,l,h,c=br){if(c!==br&&c!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===br&&(i=Ps),i===void 0&&c===Cr&&(i=Rr),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gp=new Sn,Jd=new Tl(1,1),Wp=new xl,Xp=new uu,Yp=new bl,jd=[],Qd=[],tp=new Float32Array(16),ep=new Float32Array(9),np=new Float32Array(4);function Or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jl(n,t){let e=Qd[t];e===void 0&&(e=new Int32Array(t),Qd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function a_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function u_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;np.set(i),n.uniformMatrix2fv(this.addr,!1,np),Qe(e,i)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),Qe(e,i)}}function d_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;tp.set(i),n.uniformMatrix4fv(this.addr,!1,tp),Qe(e,i)}}function p_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function v_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Jd.compareFunction=Fp,r=Jd):r=Gp,e.setTexture2D(t||r,s)}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xp,s)}function w_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Yp,s)}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wp,s)}function A_(n){switch(n){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return v_;case 36294:return y_;case 36295:return __;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}function E_(n,t){n.uniform1fv(this.addr,t)}function R_(n,t){let e=Or(t,this.size,2);n.uniform2fv(this.addr,e)}function C_(n,t){let e=Or(t,this.size,3);n.uniform3fv(this.addr,e)}function I_(n,t){let e=Or(t,this.size,4);n.uniform4fv(this.addr,e)}function P_(n,t){let e=Or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function z_(n,t){let e=Or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function L_(n,t){let e=Or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function D_(n,t){n.uniform1iv(this.addr,t)}function U_(n,t){n.uniform2iv(this.addr,t)}function N_(n,t){n.uniform3iv(this.addr,t)}function B_(n,t){n.uniform4iv(this.addr,t)}function F_(n,t){n.uniform1uiv(this.addr,t)}function O_(n,t){n.uniform2uiv(this.addr,t)}function k_(n,t){n.uniform3uiv(this.addr,t)}function H_(n,t){n.uniform4uiv(this.addr,t)}function V_(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gp,r[o])}function G_(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xp,r[o])}function W_(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yp,r[o])}function X_(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wp,r[o])}function Y_(n){switch(n){case 5126:return E_;case 35664:return R_;case 35665:return C_;case 35666:return I_;case 35674:return P_;case 35675:return z_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return U_;case 35668:case 35672:return N_;case 35669:case 35673:return B_;case 5125:return F_;case 36294:return O_;case 36295:return k_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},yh=/(\w+)(\])?(\[|\.)?/g;function ip(n,t){n.seq.push(t),n.map[t.id]=t}function q_(n,t,e){let i=n.name,s=i.length;for(yh.lastIndex=0;;){let r=yh.exec(i),o=yh.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){ip(e,h===void 0?new pu(a,n,t):new mu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new gu(a),ip(e,f)),e=f}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);q_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function sp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Z_=37297,K_=0;function $_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var rp=new Jt;function J_(n){ae._getMatrix(rp,ae.workingColorSpace,n);let t=`mat3( ${rp.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case Jl:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function op(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$_(n.getShaderSource(t),o)}else return s}function j_(n,t){let e=J_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q_(n,t){let e;switch(t){case cx:e="Linear";break;case hx:e="Reinhard";break;case ux:e="Cineon";break;case fx:e="ACESFilmic";break;case px:e="AgX";break;case mx:e="Neutral";break;case dx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qa=new U;function t2(){ae.getLuminanceCoefficients(Qa);let n=Qa.x.toFixed(4),t=Qa.y.toFixed(4),e=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function n2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function i2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function So(n){return n!==""}function ap(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(n){return n.replace(s2,o2)}var r2=new Map;function o2(n,t){let e=ee[t];if(e===void 0){let i=r2.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return xu(e)}var a2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(n){return n.replace(a2,l2)}function l2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function c2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ql?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vg?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function h2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ar:case Er:t="ENVMAP_TYPE_CUBE";break;case Kl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function u2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Er&&(t="ENVMAP_MODE_REFRACTION"),t}function f2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zl:t="ENVMAP_BLENDING_MULTIPLY";break;case ax:t="ENVMAP_BLENDING_MIX";break;case lx:t="ENVMAP_BLENDING_ADD";break}return t}function d2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function p2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=c2(e),h=h2(e),c=u2(e),f=f2(e),u=d2(e),d=e2(e),p=n2(r),g=s.createProgram(),x,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(So).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(So).join(`
`),m.length>0&&(m+=`
`)):(x=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),m=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?ee.tonemapping_pars_fragment:"",e.toneMapping!==hs?Q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,j_("linearToOutputTexel",e.outputColorSpace),t2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),o=xu(o),o=ap(o,e),o=lp(o,e),a=xu(a),a=ap(a,e),a=lp(a,e),o=cp(o),a=cp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+x+o,y=_+m+a,T=sp(s,s.VERTEX_SHADER,v),S=sp(s,s.FRAGMENT_SHADER,y);s.attachShader(g,T),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g).trim(),C=s.getShaderInfoLog(T).trim(),P=s.getShaderInfoLog(S).trim(),F=!0,L=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,S);else{let k=op(s,T,"vertex"),O=op(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+k+`
`+O)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(C===""||P==="")&&(L=!1);L&&(E.diagnostics={runnable:F,programLog:R,vertexShader:{log:C,prefix:x},fragmentShader:{log:P,prefix:m}})}s.deleteShader(T),s.deleteShader(S),A=new wr(s,g),b=i2(s,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,Z_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=S,this}var m2=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yu(t),e.set(t,i)),i}},yu=class{constructor(t){this.id=m2++,this.code=t,this.usedTimes=0}};function g2(n,t,e,i,s,r,o){let a=new vl,l=new vu,h=new Set,c=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return h.add(b),b===0?"uv":`uv${b}`}function x(b,M,E,R,C){let P=R.fog,F=C.geometry,L=b.isMeshStandardMaterial?R.environment:null,k=(b.isMeshStandardMaterial?e:t).get(b.envMap||L),O=k&&k.mapping===Kl?k.image.height:null,X=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,nt=J!==void 0?J.length:0,vt=0;F.morphAttributes.position!==void 0&&(vt=1),F.morphAttributes.normal!==void 0&&(vt=2),F.morphAttributes.color!==void 0&&(vt=3);let B,V,$,at;if(X){let te=xi[X];B=te.vertexShader,V=te.fragmentShader}else B=b.vertexShader,V=b.fragmentShader,l.update(b),$=l.getVertexShaderID(b),at=l.getFragmentShaderID(b);let j=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),Q=C.isInstancedMesh===!0,rt=C.isBatchedMesh===!0,lt=!!b.map,Y=!!b.matcap,ot=!!k,N=!!b.aoMap,dt=!!b.lightMap,st=!!b.bumpMap,It=!!b.normalMap,xt=!!b.displacementMap,Bt=!!b.emissiveMap,At=!!b.metalnessMap,D=!!b.roughnessMap,I=b.anisotropy>0,K=b.clearcoat>0,ct=b.dispersion>0,ft=b.iridescence>0,ht=b.sheen>0,zt=b.transmission>0,St=I&&!!b.anisotropyMap,bt=K&&!!b.clearcoatMap,jt=K&&!!b.clearcoatNormalMap,mt=K&&!!b.clearcoatRoughnessMap,Ut=ft&&!!b.iridescenceMap,Ot=ft&&!!b.iridescenceThicknessMap,Yt=ht&&!!b.sheenColorMap,Lt=ht&&!!b.sheenRoughnessMap,Qt=!!b.specularMap,Xt=!!b.specularColorMap,he=!!b.specularIntensityMap,G=zt&&!!b.transmissionMap,wt=zt&&!!b.thicknessMap,it=!!b.gradientMap,ut=!!b.alphaMap,Pt=b.alphaTest>0,W=!!b.alphaHash,H=!!b.extensions,ie=hs;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ie=n.toneMapping);let se={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:B,fragmentShader:V,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:at,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:rt,batchingColor:rt&&C._colorsTexture!==null,instancing:Q,instancingColor:Q&&C.instanceColor!==null,instancingMorph:Q&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Fr,alphaToCoverage:!!b.alphaToCoverage,map:lt,matcap:Y,envMap:ot,envMapMode:ot&&k.mapping,envMapCubeUVHeight:O,aoMap:N,lightMap:dt,bumpMap:st,normalMap:It,displacementMap:u&&xt,emissiveMap:Bt,normalMapObjectSpace:It&&b.normalMapType===yx,normalMapTangentSpace:It&&b.normalMapType===$l,metalnessMap:At,roughnessMap:D,anisotropy:I,anisotropyMap:St,clearcoat:K,clearcoatMap:bt,clearcoatNormalMap:jt,clearcoatRoughnessMap:mt,dispersion:ct,iridescence:ft,iridescenceMap:Ut,iridescenceThicknessMap:Ot,sheen:ht,sheenColorMap:Yt,sheenRoughnessMap:Lt,specularMap:Qt,specularColorMap:Xt,specularIntensityMap:he,transmission:zt,transmissionMap:G,thicknessMap:wt,gradientMap:it,opaque:b.transparent===!1&&b.blending===Mr&&b.alphaToCoverage===!1,alphaMap:ut,alphaTest:Pt,alphaHash:W,combine:b.combine,mapUv:lt&&g(b.map.channel),aoMapUv:N&&g(b.aoMap.channel),lightMapUv:dt&&g(b.lightMap.channel),bumpMapUv:st&&g(b.bumpMap.channel),normalMapUv:It&&g(b.normalMap.channel),displacementMapUv:xt&&g(b.displacementMap.channel),emissiveMapUv:Bt&&g(b.emissiveMap.channel),metalnessMapUv:At&&g(b.metalnessMap.channel),roughnessMapUv:D&&g(b.roughnessMap.channel),anisotropyMapUv:St&&g(b.anisotropyMap.channel),clearcoatMapUv:bt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:jt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&g(b.sheenRoughnessMap.channel),specularMapUv:Qt&&g(b.specularMap.channel),specularColorMapUv:Xt&&g(b.specularColorMap.channel),specularIntensityMapUv:he&&g(b.specularIntensityMap.channel),transmissionMapUv:G&&g(b.transmissionMap.channel),thicknessMapUv:wt&&g(b.thicknessMap.channel),alphaMapUv:ut&&g(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(It||I),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(lt||ut),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:pt,skinning:C.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:lt&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===ye,decodeVideoTextureEmissive:Bt&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===ye,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===re,flipSided:b.side===sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:H&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&b.extensions.multiDraw===!0||rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return se.vertexUv1s=h.has(1),se.vertexUv2s=h.has(2),se.vertexUv3s=h.has(3),h.clear(),se}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)M.push(E),M.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=p[b.type],E;if(M){let R=xi[M];E=o1.clone(R.uniforms)}else E=b.uniforms;return E}function T(b,M){let E;for(let R=0,C=c.length;R<C;R++){let P=c[R];if(P.cacheKey===M){E=P,++E.usedTimes;break}}return E===void 0&&(E=new p2(n,M,b,r),c.push(E)),E}function S(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),b.destroy()}}function w(b){l.remove(b)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:A}}function x2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function v2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function up(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,d,p,g,x){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:g,group:x},n[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=g,m.group=x),t++,m}function a(f,u,d,p,g,x){let m=o(f,u,d,p,g,x);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,g,x){let m=o(f,u,d,p,g,x);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function h(f,u){e.length>1&&e.sort(f||v2),i.length>1&&i.sort(u||up),s.length>1&&s.sort(u||up)}function c(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function y2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new fp,n.set(i,[o])):s>=r.length?(o=new fp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function _2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Nt};break;case"SpotLight":e={position:new U,direction:new U,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function M2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var b2=0;function S2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function w2(n){let t=new _2,e=M2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new U);let s=new U,r=new qt,o=new qt;function a(h){let c=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,p=0,g=0,x=0,m=0,_=0,v=0,y=0,T=0,S=0,w=0;h.sort(S2);for(let b=0,M=h.length;b<M;b++){let E=h[b],R=E.color,C=E.intensity,P=E.distance,F=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)c+=R.r*C,f+=R.g*C,u+=R.b*C;else if(E.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(E.sh.coefficients[L],C);w++}else if(E.isDirectionalLight){let L=t.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,O=e.get(E);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=E.shadow.matrix,_++}i.directional[d]=L,d++}else if(E.isSpotLight){let L=t.get(E);L.position.setFromMatrixPosition(E.matrixWorld),L.color.copy(R).multiplyScalar(C),L.distance=P,L.coneCos=Math.cos(E.angle),L.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),L.decay=E.decay,i.spot[g]=L;let k=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,k.updateMatrices(E),E.castShadow&&S++),i.spotLightMatrix[g]=k.matrix,E.castShadow){let O=e.get(E);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.spotShadow[g]=O,i.spotShadowMap[g]=F,y++}g++}else if(E.isRectAreaLight){let L=t.get(E);L.color.copy(R).multiplyScalar(C),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),i.rectArea[x]=L,x++}else if(E.isPointLight){let L=t.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),L.distance=E.distance,L.decay=E.decay,E.castShadow){let k=E.shadow,O=e.get(E);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,i.pointShadow[p]=O,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=E.shadow.matrix,v++}i.point[p]=L,p++}else if(E.isHemisphereLight){let L=t.get(E);L.skyColor.copy(E.color).multiplyScalar(C),L.groundColor.copy(E.groundColor).multiplyScalar(C),i.hemi[m]=L,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==T||A.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=x,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,A.directionalLength=d,A.pointLength=p,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=T,A.numLightProbes=w,i.version=b2++)}function l(h,c){let f=0,u=0,d=0,p=0,g=0,x=c.matrixWorldInverse;for(let m=0,_=h.length;m<_;m++){let v=h[m];if(v.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(v.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),u++}else if(v.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function dp(n){let t=new w2(n),e=[],i=[];function s(c){h.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function T2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dp(n),t.set(s,[a])):r>=o.length?(a=new dp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var _u=class extends Mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mu=class extends Mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},A2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function R2(n,t,e){let i=new Lo,s=new gt,r=new gt,o=new Oe,a=new _u({depthPacking:vx}),l=new Mu,h={},c=e.maxTextureSize,f={[ai]:sn,[sn]:ai,[re]:re},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:A2,fragmentShader:E2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ne;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Zt(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let m=this.type;this.render=function(S,w,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),R=n.state;R.setBlending(cs),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=m!==Ui&&this.type===Ui,P=m===Ui&&this.type!==Ui;for(let F=0,L=S.length;F<L;F++){let k=S[F],O=k.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();if(s.multiply(X),r.copy(O.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/X.y),s.y=r.y*X.y,O.mapSize.y=r.y)),O.map===null||C===!0||P===!0){let nt=this.type!==Ui?{minFilter:Nn,magFilter:Nn}:{};O.map!==null&&O.map.dispose(),O.map=new Oi(s.x,s.y,nt),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let J=O.getViewportCount();for(let nt=0;nt<J;nt++){let vt=O.getViewport(nt);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),R.viewport(o),O.updateMatrices(k,nt),i=O.getFrustum(),y(w,A,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===Ui&&_(O,A),O.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(b,M,E)};function _(S,w){let A=t.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Oi(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,A,u,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,A,d,g,null)}function v(S,w,A,b){let M=null,E=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)M=E;else if(M=A.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let R=M.uuid,C=w.uuid,P=h[R];P===void 0&&(P={},h[R]=P);let F=P[C];F===void 0&&(F=M.clone(),P[C]=F,w.addEventListener("dispose",T)),M=F}if(M.visible=w.visible,M.wireframe=w.wireframe,b===Ui?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:f[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=n.properties.get(M);R.light=A}return M}function y(S,w,A,b,M){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ui)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let C=t.update(S),P=S.material;if(Array.isArray(P)){let F=C.groups;for(let L=0,k=F.length;L<k;L++){let O=F[L],X=P[O.materialIndex];if(X&&X.visible){let J=v(S,X,b,M);S.onBeforeShadow(n,S,w,A,C,J,O),n.renderBufferDirect(A,null,C,J,S,O),S.onAfterShadow(n,S,w,A,C,J,O)}}}else if(P.visible){let F=v(S,P,b,M);S.onBeforeShadow(n,S,w,A,C,F,null),n.renderBufferDirect(A,null,C,F,S,null),S.onAfterShadow(n,S,w,A,C,F,null)}}let R=S.children;for(let C=0,P=R.length;C<P;C++)y(R[C],w,A,b,M)}function T(S){S.target.removeEventListener("dispose",T);for(let A in h){let b=h[A],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var C2={[Eh]:Rh,[Ch]:zh,[Ih]:Lh,[Tr]:Ph,[Rh]:Eh,[zh]:Ch,[Lh]:Ih,[Ph]:Tr};function I2(n,t){function e(){let G=!1,wt=new Oe,it=null,ut=new Oe(0,0,0,0);return{setMask:function(Pt){it!==Pt&&!G&&(n.colorMask(Pt,Pt,Pt,Pt),it=Pt)},setLocked:function(Pt){G=Pt},setClear:function(Pt,W,H,ie,se){se===!0&&(Pt*=ie,W*=ie,H*=ie),wt.set(Pt,W,H,ie),ut.equals(wt)===!1&&(n.clearColor(Pt,W,H,ie),ut.copy(wt))},reset:function(){G=!1,it=null,ut.set(-1,0,0,0)}}}function i(){let G=!1,wt=!1,it=null,ut=null,Pt=null;return{setReversed:function(W){if(wt!==W){let H=t.get("EXT_clip_control");wt?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT);let ie=Pt;Pt=null,this.setClear(ie)}wt=W},getReversed:function(){return wt},setTest:function(W){W?j(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(W){it!==W&&!G&&(n.depthMask(W),it=W)},setFunc:function(W){if(wt&&(W=C2[W]),ut!==W){switch(W){case Eh:n.depthFunc(n.NEVER);break;case Rh:n.depthFunc(n.ALWAYS);break;case Ch:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case Ih:n.depthFunc(n.EQUAL);break;case Ph:n.depthFunc(n.GEQUAL);break;case zh:n.depthFunc(n.GREATER);break;case Lh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=W}},setLocked:function(W){G=W},setClear:function(W){Pt!==W&&(wt&&(W=1-W),n.clearDepth(W),Pt=W)},reset:function(){G=!1,it=null,ut=null,Pt=null,wt=!1}}}function s(){let G=!1,wt=null,it=null,ut=null,Pt=null,W=null,H=null,ie=null,se=null;return{setTest:function(te){G||(te?j(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(te){wt!==te&&!G&&(n.stencilMask(te),wt=te)},setFunc:function(te,ze,qe){(it!==te||ut!==ze||Pt!==qe)&&(n.stencilFunc(te,ze,qe),it=te,ut=ze,Pt=qe)},setOp:function(te,ze,qe){(W!==te||H!==ze||ie!==qe)&&(n.stencilOp(te,ze,qe),W=te,H=ze,ie=qe)},setLocked:function(te){G=te},setClear:function(te){se!==te&&(n.clearStencil(te),se=te)},reset:function(){G=!1,wt=null,it=null,ut=null,Pt=null,W=null,H=null,ie=null,se=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,h=new WeakMap,c={},f={},u=new WeakMap,d=[],p=null,g=!1,x=null,m=null,_=null,v=null,y=null,T=null,S=null,w=new Nt(0,0,0),A=0,b=!1,M=null,E=null,R=null,C=null,P=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,k=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=k>=2);let X=null,J={},nt=n.getParameter(n.SCISSOR_BOX),vt=n.getParameter(n.VIEWPORT),B=new Oe().fromArray(nt),V=new Oe().fromArray(vt);function $(G,wt,it,ut){let Pt=new Uint8Array(4),W=n.createTexture();n.bindTexture(G,W),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let H=0;H<it;H++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(wt,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,Pt):n.texImage2D(wt+H,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pt);return W}let at={};at[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Tr),st(!1),It(pd),j(n.CULL_FACE),N(cs);function j(G){c[G]!==!0&&(n.enable(G),c[G]=!0)}function pt(G){c[G]!==!1&&(n.disable(G),c[G]=!1)}function Q(G,wt){return f[G]!==wt?(n.bindFramebuffer(G,wt),f[G]=wt,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=wt),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=wt),!0):!1}function rt(G,wt){let it=d,ut=!1;if(G){it=u.get(wt),it===void 0&&(it=[],u.set(wt,it));let Pt=G.textures;if(it.length!==Pt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let W=0,H=Pt.length;W<H;W++)it[W]=n.COLOR_ATTACHMENT0+W;it.length=Pt.length,ut=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,ut=!0);ut&&n.drawBuffers(it)}function lt(G){return p!==G?(n.useProgram(G),p=G,!0):!1}let Y={[Es]:n.FUNC_ADD,[Wg]:n.FUNC_SUBTRACT,[Xg]:n.FUNC_REVERSE_SUBTRACT};Y[Yg]=n.MIN,Y[qg]=n.MAX;let ot={[Zg]:n.ZERO,[Kg]:n.ONE,[$g]:n.SRC_COLOR,[Th]:n.SRC_ALPHA,[nx]:n.SRC_ALPHA_SATURATE,[tx]:n.DST_COLOR,[jg]:n.DST_ALPHA,[Jg]:n.ONE_MINUS_SRC_COLOR,[Ah]:n.ONE_MINUS_SRC_ALPHA,[ex]:n.ONE_MINUS_DST_COLOR,[Qg]:n.ONE_MINUS_DST_ALPHA,[ix]:n.CONSTANT_COLOR,[sx]:n.ONE_MINUS_CONSTANT_COLOR,[rx]:n.CONSTANT_ALPHA,[ox]:n.ONE_MINUS_CONSTANT_ALPHA};function N(G,wt,it,ut,Pt,W,H,ie,se,te){if(G===cs){g===!0&&(pt(n.BLEND),g=!1);return}if(g===!1&&(j(n.BLEND),g=!0),G!==Gg){if(G!==x||te!==b){if((m!==Es||y!==Es)&&(n.blendEquation(n.FUNC_ADD),m=Es,y=Es),te)switch(G){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case md:n.blendFunc(n.ONE,n.ONE);break;case gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case md:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,v=null,T=null,S=null,w.set(0,0,0),A=0,x=G,b=te}return}Pt=Pt||wt,W=W||it,H=H||ut,(wt!==m||Pt!==y)&&(n.blendEquationSeparate(Y[wt],Y[Pt]),m=wt,y=Pt),(it!==_||ut!==v||W!==T||H!==S)&&(n.blendFuncSeparate(ot[it],ot[ut],ot[W],ot[H]),_=it,v=ut,T=W,S=H),(ie.equals(w)===!1||se!==A)&&(n.blendColor(ie.r,ie.g,ie.b,se),w.copy(ie),A=se),x=G,b=!1}function dt(G,wt){G.side===re?pt(n.CULL_FACE):j(n.CULL_FACE);let it=G.side===sn;wt&&(it=!it),st(it),G.blending===Mr&&G.transparent===!1?N(cs):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ut=G.stencilWrite;a.setTest(ut),ut&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Bt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function It(G){G!==kg?(j(n.CULL_FACE),G!==E&&(G===pd?n.cullFace(n.BACK):G===Hg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),E=G}function xt(G){G!==R&&(L&&n.lineWidth(G),R=G)}function Bt(G,wt,it){G?(j(n.POLYGON_OFFSET_FILL),(C!==wt||P!==it)&&(n.polygonOffset(wt,it),C=wt,P=it)):pt(n.POLYGON_OFFSET_FILL)}function At(G){G?j(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function D(G){G===void 0&&(G=n.TEXTURE0+F-1),X!==G&&(n.activeTexture(G),X=G)}function I(G,wt,it){it===void 0&&(X===null?it=n.TEXTURE0+F-1:it=X);let ut=J[it];ut===void 0&&(ut={type:void 0,texture:void 0},J[it]=ut),(ut.type!==G||ut.texture!==wt)&&(X!==it&&(n.activeTexture(it),X=it),n.bindTexture(G,wt||at[G]),ut.type=G,ut.texture=wt)}function K(){let G=J[X];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ct(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function jt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ut(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(G){B.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),B.copy(G))}function Lt(G){V.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),V.copy(G))}function Qt(G,wt){let it=h.get(wt);it===void 0&&(it=new WeakMap,h.set(wt,it));let ut=it.get(G);ut===void 0&&(ut=n.getUniformBlockIndex(wt,G.name),it.set(G,ut))}function Xt(G,wt){let ut=h.get(wt).get(G);l.get(wt)!==ut&&(n.uniformBlockBinding(wt,ut,G.__bindingPointIndex),l.set(wt,ut))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},X=null,J={},f={},u=new WeakMap,d=[],p=null,g=!1,x=null,m=null,_=null,v=null,y=null,T=null,S=null,w=new Nt(0,0,0),A=0,b=!1,M=null,E=null,R=null,C=null,P=null,B.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:pt,bindFramebuffer:Q,drawBuffers:rt,useProgram:lt,setBlending:N,setMaterial:dt,setFlipSided:st,setCullFace:It,setLineWidth:xt,setPolygonOffset:Bt,setScissorTest:At,activeTexture:D,bindTexture:I,unbindTexture:K,compressedTexImage2D:ct,compressedTexImage3D:ft,texImage2D:Ut,texImage3D:Ot,updateUBOMapping:Qt,uniformBlockBinding:Xt,texStorage2D:jt,texStorage3D:mt,texSubImage2D:ht,texSubImage3D:zt,compressedTexSubImage2D:St,compressedTexSubImage3D:bt,scissor:Yt,viewport:Lt,reset:he}}function pp(n,t,e,i){let s=P2(i);switch(e){case zp:return n*t;case Dp:return n*t;case Up:return n*t*2;case Vo:return n*t/s.components*s.byteLength;case Zu:return n*t/s.components*s.byteLength;case Np:return n*t*2/s.components*s.byteLength;case Ku:return n*t*2/s.components*s.byteLength;case Lp:return n*t*3/s.components*s.byteLength;case oi:return n*t*4/s.components*s.byteLength;case $u:return n*t*4/s.components*s.byteLength;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bh:case Oh:return Math.max(n,16)*Math.max(t,8)/4;case Nh:case Fh:return Math.max(n,8)*Math.max(t,8)/2;case kh:case Hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fl:case iu:case su:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bp:case ru:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ou:case au:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function P2(n){switch(n){case Fi:case Cp:return{byteLength:1,components:1};case Po:case Ip:case Ho:return{byteLength:2,components:1};case Yu:case qu:return{byteLength:2,components:4};case Ps:case Xu:case vi:return{byteLength:4,components:1};case Pp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function z2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new gt,c=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,I){return d?new OffscreenCanvas(D,I):ml("canvas")}function g(D,I,K){let ct=1,ft=At(D);if((ft.width>K||ft.height>K)&&(ct=K/Math.max(ft.width,ft.height)),ct<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ht=Math.floor(ct*ft.width),zt=Math.floor(ct*ft.height);f===void 0&&(f=p(ht,zt));let St=I?p(ht,zt):f;return St.width=ht,St.height=zt,St.getContext("2d").drawImage(D,0,0,ht,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ht+"x"+zt+")."),St}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function x(D){return D.generateMipmaps}function m(D){n.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,I,K,ct,ft=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ht=I;if(I===n.RED&&(K===n.FLOAT&&(ht=n.R32F),K===n.HALF_FLOAT&&(ht=n.R16F),K===n.UNSIGNED_BYTE&&(ht=n.R8)),I===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ht=n.R8UI),K===n.UNSIGNED_SHORT&&(ht=n.R16UI),K===n.UNSIGNED_INT&&(ht=n.R32UI),K===n.BYTE&&(ht=n.R8I),K===n.SHORT&&(ht=n.R16I),K===n.INT&&(ht=n.R32I)),I===n.RG&&(K===n.FLOAT&&(ht=n.RG32F),K===n.HALF_FLOAT&&(ht=n.RG16F),K===n.UNSIGNED_BYTE&&(ht=n.RG8)),I===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ht=n.RG8UI),K===n.UNSIGNED_SHORT&&(ht=n.RG16UI),K===n.UNSIGNED_INT&&(ht=n.RG32UI),K===n.BYTE&&(ht=n.RG8I),K===n.SHORT&&(ht=n.RG16I),K===n.INT&&(ht=n.RG32I)),I===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),K===n.UNSIGNED_INT&&(ht=n.RGB32UI),K===n.BYTE&&(ht=n.RGB8I),K===n.SHORT&&(ht=n.RGB16I),K===n.INT&&(ht=n.RGB32I)),I===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),K===n.UNSIGNED_INT&&(ht=n.RGBA32UI),K===n.BYTE&&(ht=n.RGBA8I),K===n.SHORT&&(ht=n.RGBA16I),K===n.INT&&(ht=n.RGBA32I)),I===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),I===n.RGBA){let zt=ft?Jl:ae.getTransfer(ct);K===n.FLOAT&&(ht=n.RGBA32F),K===n.HALF_FLOAT&&(ht=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ht=zt===ye?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function y(D,I){let K;return D?I===null||I===Ps||I===Rr?K=n.DEPTH24_STENCIL8:I===vi?K=n.DEPTH32F_STENCIL8:I===Po&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Ps||I===Rr?K=n.DEPTH_COMPONENT24:I===vi?K=n.DEPTH_COMPONENT32F:I===Po&&(K=n.DEPTH_COMPONENT16),K}function T(D,I){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==Nn&&D.minFilter!==ln?Math.log2(Math.max(I.width,I.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?I.mipmaps.length:1}function S(D){let I=D.target;I.removeEventListener("dispose",S),A(I),I.isVideoTexture&&c.delete(I)}function w(D){let I=D.target;I.removeEventListener("dispose",w),M(I)}function A(D){let I=i.get(D);if(I.__webglInit===void 0)return;let K=D.source,ct=u.get(K);if(ct){let ft=ct[I.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(D),Object.keys(ct).length===0&&u.delete(K)}i.remove(D)}function b(D){let I=i.get(D);n.deleteTexture(I.__webglTexture);let K=D.source,ct=u.get(K);delete ct[I.__cacheKey],o.memory.textures--}function M(D){let I=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(I.__webglFramebuffer[ct]))for(let ft=0;ft<I.__webglFramebuffer[ct].length;ft++)n.deleteFramebuffer(I.__webglFramebuffer[ct][ft]);else n.deleteFramebuffer(I.__webglFramebuffer[ct]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ct])}else{if(Array.isArray(I.__webglFramebuffer))for(let ct=0;ct<I.__webglFramebuffer.length;ct++)n.deleteFramebuffer(I.__webglFramebuffer[ct]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ct=0;ct<I.__webglColorRenderbuffer.length;ct++)I.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ct]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let K=D.textures;for(let ct=0,ft=K.length;ct<ft;ct++){let ht=i.get(K[ct]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),o.memory.textures--),i.remove(K[ct])}i.remove(D)}let E=0;function R(){E=0}function C(){let D=E;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),E+=1,D}function P(D){let I=[];return I.push(D.wrapS),I.push(D.wrapT),I.push(D.wrapR||0),I.push(D.magFilter),I.push(D.minFilter),I.push(D.anisotropy),I.push(D.internalFormat),I.push(D.format),I.push(D.type),I.push(D.generateMipmaps),I.push(D.premultiplyAlpha),I.push(D.flipY),I.push(D.unpackAlignment),I.push(D.colorSpace),I.join()}function F(D,I){let K=i.get(D);if(D.isVideoTexture&&xt(D),D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){let ct=D.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(K,D,I);return}}e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+I)}function L(D,I){let K=i.get(D);if(D.version>0&&K.__version!==D.version){V(K,D,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+I)}function k(D,I){let K=i.get(D);if(D.version>0&&K.__version!==D.version){V(K,D,I);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+I)}function O(D,I){let K=i.get(D);if(D.version>0&&K.__version!==D.version){$(K,D,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+I)}let X={[Io]:n.REPEAT,[Cs]:n.CLAMP_TO_EDGE,[Uh]:n.MIRRORED_REPEAT},J={[Nn]:n.NEAREST,[gx]:n.NEAREST_MIPMAP_NEAREST,[La]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[Yc]:n.LINEAR_MIPMAP_NEAREST,[Is]:n.LINEAR_MIPMAP_LINEAR},nt={[_x]:n.NEVER,[Ax]:n.ALWAYS,[Mx]:n.LESS,[Fp]:n.LEQUAL,[bx]:n.EQUAL,[Tx]:n.GEQUAL,[Sx]:n.GREATER,[wx]:n.NOTEQUAL};function vt(D,I){if(I.type===vi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===ln||I.magFilter===Yc||I.magFilter===La||I.magFilter===Is||I.minFilter===ln||I.minFilter===Yc||I.minFilter===La||I.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,X[I.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,X[I.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,X[I.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,J[I.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,J[I.minFilter]),I.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,nt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Nn||I.minFilter!==La&&I.minFilter!==Is||I.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function B(D,I){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,I.addEventListener("dispose",S));let ct=I.source,ft=u.get(ct);ft===void 0&&(ft={},u.set(ct,ft));let ht=P(I);if(ht!==D.__cacheKey){ft[ht]===void 0&&(ft[ht]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ft[ht].usedTimes++;let zt=ft[D.__cacheKey];zt!==void 0&&(ft[D.__cacheKey].usedTimes--,zt.usedTimes===0&&b(I)),D.__cacheKey=ht,D.__webglTexture=ft[ht].texture}return K}function V(D,I,K){let ct=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ct=n.TEXTURE_3D);let ft=B(D,I),ht=I.source;e.bindTexture(ct,D.__webglTexture,n.TEXTURE0+K);let zt=i.get(ht);if(ht.version!==zt.__version||ft===!0){e.activeTexture(n.TEXTURE0+K);let St=ae.getPrimaries(ae.workingColorSpace),bt=I.colorSpace===ls?null:ae.getPrimaries(I.colorSpace),jt=I.colorSpace===ls||St===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let mt=g(I.image,!1,s.maxTextureSize);mt=Bt(I,mt);let Ut=r.convert(I.format,I.colorSpace),Ot=r.convert(I.type),Yt=v(I.internalFormat,Ut,Ot,I.colorSpace,I.isVideoTexture);vt(ct,I);let Lt,Qt=I.mipmaps,Xt=I.isVideoTexture!==!0,he=zt.__version===void 0||ft===!0,G=ht.dataReady,wt=T(I,mt);if(I.isDepthTexture)Yt=y(I.format===Cr,I.type),he&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,Yt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Yt,mt.width,mt.height,0,Ut,Ot,null));else if(I.isDataTexture)if(Qt.length>0){Xt&&he&&e.texStorage2D(n.TEXTURE_2D,wt,Yt,Qt[0].width,Qt[0].height);for(let it=0,ut=Qt.length;it<ut;it++)Lt=Qt[it],Xt?G&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Lt.width,Lt.height,Ut,Ot,Lt.data):e.texImage2D(n.TEXTURE_2D,it,Yt,Lt.width,Lt.height,0,Ut,Ot,Lt.data);I.generateMipmaps=!1}else Xt?(he&&e.texStorage2D(n.TEXTURE_2D,wt,Yt,mt.width,mt.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt.width,mt.height,Ut,Ot,mt.data)):e.texImage2D(n.TEXTURE_2D,0,Yt,mt.width,mt.height,0,Ut,Ot,mt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Xt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Yt,Qt[0].width,Qt[0].height,mt.depth);for(let it=0,ut=Qt.length;it<ut;it++)if(Lt=Qt[it],I.format!==oi)if(Ut!==null)if(Xt){if(G)if(I.layerUpdates.size>0){let Pt=pp(Lt.width,Lt.height,I.format,I.type);for(let W of I.layerUpdates){let H=Lt.data.subarray(W*Pt/Lt.data.BYTES_PER_ELEMENT,(W+1)*Pt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,W,Lt.width,Lt.height,1,Ut,H)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Lt.width,Lt.height,mt.depth,Ut,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Yt,Lt.width,Lt.height,mt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Lt.width,Lt.height,mt.depth,Ut,Ot,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Yt,Lt.width,Lt.height,mt.depth,0,Ut,Ot,Lt.data)}else{Xt&&he&&e.texStorage2D(n.TEXTURE_2D,wt,Yt,Qt[0].width,Qt[0].height);for(let it=0,ut=Qt.length;it<ut;it++)Lt=Qt[it],I.format!==oi?Ut!==null?Xt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,Lt.width,Lt.height,Ut,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Yt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?G&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Lt.width,Lt.height,Ut,Ot,Lt.data):e.texImage2D(n.TEXTURE_2D,it,Yt,Lt.width,Lt.height,0,Ut,Ot,Lt.data)}else if(I.isDataArrayTexture)if(Xt){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Yt,mt.width,mt.height,mt.depth),G)if(I.layerUpdates.size>0){let it=pp(mt.width,mt.height,I.format,I.type);for(let ut of I.layerUpdates){let Pt=mt.data.subarray(ut*it/mt.data.BYTES_PER_ELEMENT,(ut+1)*it/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,mt.width,mt.height,1,Ut,Ot,Pt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Ut,Ot,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Yt,mt.width,mt.height,mt.depth,0,Ut,Ot,mt.data);else if(I.isData3DTexture)Xt?(he&&e.texStorage3D(n.TEXTURE_3D,wt,Yt,mt.width,mt.height,mt.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Ut,Ot,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Yt,mt.width,mt.height,mt.depth,0,Ut,Ot,mt.data);else if(I.isFramebufferTexture){if(he)if(Xt)e.texStorage2D(n.TEXTURE_2D,wt,Yt,mt.width,mt.height);else{let it=mt.width,ut=mt.height;for(let Pt=0;Pt<wt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,Yt,it,ut,0,Ut,Ot,null),it>>=1,ut>>=1}}else if(Qt.length>0){if(Xt&&he){let it=At(Qt[0]);e.texStorage2D(n.TEXTURE_2D,wt,Yt,it.width,it.height)}for(let it=0,ut=Qt.length;it<ut;it++)Lt=Qt[it],Xt?G&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Ut,Ot,Lt):e.texImage2D(n.TEXTURE_2D,it,Yt,Ut,Ot,Lt);I.generateMipmaps=!1}else if(Xt){if(he){let it=At(mt);e.texStorage2D(n.TEXTURE_2D,wt,Yt,it.width,it.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,Ot,mt)}else e.texImage2D(n.TEXTURE_2D,0,Yt,Ut,Ot,mt);x(I)&&m(ct),zt.__version=ht.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function $(D,I,K){if(I.image.length!==6)return;let ct=B(D,I),ft=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+K);let ht=i.get(ft);if(ft.version!==ht.__version||ct===!0){e.activeTexture(n.TEXTURE0+K);let zt=ae.getPrimaries(ae.workingColorSpace),St=I.colorSpace===ls?null:ae.getPrimaries(I.colorSpace),bt=I.colorSpace===ls||zt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let jt=I.isCompressedTexture||I.image[0].isCompressedTexture,mt=I.image[0]&&I.image[0].isDataTexture,Ut=[];for(let ut=0;ut<6;ut++)!jt&&!mt?Ut[ut]=g(I.image[ut],!0,s.maxCubemapSize):Ut[ut]=mt?I.image[ut].image:I.image[ut],Ut[ut]=Bt(I,Ut[ut]);let Ot=Ut[0],Yt=r.convert(I.format,I.colorSpace),Lt=r.convert(I.type),Qt=v(I.internalFormat,Yt,Lt,I.colorSpace),Xt=I.isVideoTexture!==!0,he=ht.__version===void 0||ct===!0,G=ft.dataReady,wt=T(I,Ot);vt(n.TEXTURE_CUBE_MAP,I);let it;if(jt){Xt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Qt,Ot.width,Ot.height);for(let ut=0;ut<6;ut++){it=Ut[ut].mipmaps;for(let Pt=0;Pt<it.length;Pt++){let W=it[Pt];I.format!==oi?Yt!==null?Xt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,0,0,W.width,W.height,Yt,W.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,Qt,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,0,0,W.width,W.height,Yt,Lt,W.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,Qt,W.width,W.height,0,Yt,Lt,W.data)}}}else{if(it=I.mipmaps,Xt&&he){it.length>0&&wt++;let ut=At(Ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Qt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(mt){Xt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Ut[ut].width,Ut[ut].height,Yt,Lt,Ut[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Qt,Ut[ut].width,Ut[ut].height,0,Yt,Lt,Ut[ut].data);for(let Pt=0;Pt<it.length;Pt++){let H=it[Pt].image[ut].image;Xt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,0,0,H.width,H.height,Yt,Lt,H.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,Qt,H.width,H.height,0,Yt,Lt,H.data)}}else{Xt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Yt,Lt,Ut[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Qt,Yt,Lt,Ut[ut]);for(let Pt=0;Pt<it.length;Pt++){let W=it[Pt];Xt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,0,0,Yt,Lt,W.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,Qt,Yt,Lt,W.image[ut])}}}x(I)&&m(n.TEXTURE_CUBE_MAP),ht.__version=ft.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function at(D,I,K,ct,ft,ht){let zt=r.convert(K.format,K.colorSpace),St=r.convert(K.type),bt=v(K.internalFormat,zt,St,K.colorSpace),jt=i.get(I),mt=i.get(K);if(mt.__renderTarget=I,!jt.__hasExternalTextures){let Ut=Math.max(1,I.width>>ht),Ot=Math.max(1,I.height>>ht);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,ht,bt,Ut,Ot,I.depth,0,zt,St,null):e.texImage2D(ft,ht,bt,Ut,Ot,0,zt,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),It(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,ft,mt.__webglTexture,0,st(I)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,ft,mt.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function j(D,I,K){if(n.bindRenderbuffer(n.RENDERBUFFER,D),I.depthBuffer){let ct=I.depthTexture,ft=ct&&ct.isDepthTexture?ct.type:null,ht=y(I.stencilBuffer,ft),zt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=st(I);It(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,ht,I.width,I.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,ht,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ht,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,D)}else{let ct=I.textures;for(let ft=0;ft<ct.length;ft++){let ht=ct[ft],zt=r.convert(ht.format,ht.colorSpace),St=r.convert(ht.type),bt=v(ht.internalFormat,zt,St,ht.colorSpace),jt=st(I);K&&It(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,bt,I.width,I.height):It(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt,bt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,bt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(D,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=i.get(I.depthTexture);ct.__renderTarget=I,(!ct.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),F(I.depthTexture,0);let ft=ct.__webglTexture,ht=st(I);if(I.depthTexture.format===br)It(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(I.depthTexture.format===Cr)It(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Q(D){let I=i.get(D),K=D.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==D.depthTexture){let ct=D.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ct){let ft=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ct.removeEventListener("dispose",ft)};ct.addEventListener("dispose",ft),I.__depthDisposeCallback=ft}I.__boundDepthTexture=ct}if(D.depthTexture&&!I.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");pt(I.__webglFramebuffer,D)}else if(K){I.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[ct]),I.__webglDepthbuffer[ct]===void 0)I.__webglDepthbuffer[ct]=n.createRenderbuffer(),j(I.__webglDepthbuffer[ct],D,!1);else{let ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=I.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,ht)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),j(I.__webglDepthbuffer,D,!1);else{let ct=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(D,I,K){let ct=i.get(D);I!==void 0&&at(ct.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Q(D)}function lt(D){let I=D.texture,K=i.get(D),ct=i.get(I);D.addEventListener("dispose",w);let ft=D.textures,ht=D.isWebGLCubeRenderTarget===!0,zt=ft.length>1;if(zt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=I.version,o.memory.textures++),ht){K.__webglFramebuffer=[];for(let St=0;St<6;St++)if(I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer[St]=[];for(let bt=0;bt<I.mipmaps.length;bt++)K.__webglFramebuffer[St][bt]=n.createFramebuffer()}else K.__webglFramebuffer[St]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer=[];for(let St=0;St<I.mipmaps.length;St++)K.__webglFramebuffer[St]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(zt)for(let St=0,bt=ft.length;St<bt;St++){let jt=i.get(ft[St]);jt.__webglTexture===void 0&&(jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&It(D)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let St=0;St<ft.length;St++){let bt=ft[St];K.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[St]);let jt=r.convert(bt.format,bt.colorSpace),mt=r.convert(bt.type),Ut=v(bt.internalFormat,jt,mt,bt.colorSpace,D.isXRRenderTarget===!0),Ot=st(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,Ut,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,K.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),j(K.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),vt(n.TEXTURE_CUBE_MAP,I);for(let St=0;St<6;St++)if(I.mipmaps&&I.mipmaps.length>0)for(let bt=0;bt<I.mipmaps.length;bt++)at(K.__webglFramebuffer[St][bt],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,bt);else at(K.__webglFramebuffer[St],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);x(I)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let St=0,bt=ft.length;St<bt;St++){let jt=ft[St],mt=i.get(jt);e.bindTexture(n.TEXTURE_2D,mt.__webglTexture),vt(n.TEXTURE_2D,jt),at(K.__webglFramebuffer,D,jt,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),x(jt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(St=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,ct.__webglTexture),vt(St,I),I.mipmaps&&I.mipmaps.length>0)for(let bt=0;bt<I.mipmaps.length;bt++)at(K.__webglFramebuffer[bt],D,I,n.COLOR_ATTACHMENT0,St,bt);else at(K.__webglFramebuffer,D,I,n.COLOR_ATTACHMENT0,St,0);x(I)&&m(St),e.unbindTexture()}D.depthBuffer&&Q(D)}function Y(D){let I=D.textures;for(let K=0,ct=I.length;K<ct;K++){let ft=I[K];if(x(ft)){let ht=_(D),zt=i.get(ft).__webglTexture;e.bindTexture(ht,zt),m(ht),e.unbindTexture()}}}let ot=[],N=[];function dt(D){if(D.samples>0){if(It(D)===!1){let I=D.textures,K=D.width,ct=D.height,ft=n.COLOR_BUFFER_BIT,ht=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(D),St=I.length>1;if(St)for(let bt=0;bt<I.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let bt=0;bt<I.length;bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[bt]);let jt=i.get(I[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,jt,0)}n.blitFramebuffer(0,0,K,ct,0,0,K,ct,ft,n.NEAREST),l===!0&&(ot.length=0,N.length=0,ot.push(n.COLOR_ATTACHMENT0+bt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ot.push(ht),N.push(ht),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let bt=0;bt<I.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,zt.__webglColorRenderbuffer[bt]);let jt=i.get(I[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let I=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function st(D){return Math.min(s.maxSamples,D.samples)}function It(D){let I=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function xt(D){let I=o.render.frame;c.get(D)!==I&&(c.set(D,I),D.update())}function Bt(D,I){let K=D.colorSpace,ct=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Fr&&K!==ls&&(ae.getTransfer(K)===ye?(ct!==oi||ft!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),I}function At(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=F,this.setTexture2DArray=L,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=rt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=at,this.useMultisampledRTT=It}function L2(n,t){function e(i,s=ls){let r,o=ae.getTransfer(s);if(i===Fi)return n.UNSIGNED_BYTE;if(i===Yu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cp)return n.BYTE;if(i===Ip)return n.SHORT;if(i===Po)return n.UNSIGNED_SHORT;if(i===Xu)return n.INT;if(i===Ps)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Ho)return n.HALF_FLOAT;if(i===zp)return n.ALPHA;if(i===Lp)return n.RGB;if(i===oi)return n.RGBA;if(i===Dp)return n.LUMINANCE;if(i===Up)return n.LUMINANCE_ALPHA;if(i===br)return n.DEPTH_COMPONENT;if(i===Cr)return n.DEPTH_STENCIL;if(i===Vo)return n.RED;if(i===Zu)return n.RED_INTEGER;if(i===Np)return n.RG;if(i===Ku)return n.RG_INTEGER;if(i===$u)return n.RGBA_INTEGER;if(i===ll||i===cl||i===hl||i===ul)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nh||i===Bh||i===Fh||i===Oh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kh||i===Hh||i===Vh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kh||i===Hh)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gh||i===Wh||i===Xh||i===Yh||i===qh||i===Zh||i===Kh||i===$h||i===Jh||i===jh||i===Qh||i===tu||i===eu||i===nu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$h)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tu)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eu)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nu)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fl||i===iu||i===su)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fl)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bp||i===ru||i===ou||i===au)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ou)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var bu=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fe=class extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}},D2={type:"move"},Ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),m=this._getHandJoint(h,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,p=.005;h.inputState.pinching&&u>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},U2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qn({vertexShader:U2,fragmentShader:N2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Ve(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends us{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,p=null,g=new Su,x=e.getContextAttributes(),m=null,_=null,v=[],y=[],T=new gt,S=null,w=new xn;w.viewport=new Oe;let A=new xn;A.viewport=new Oe;let b=[w,A],M=new bu,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=v[V];return $===void 0&&($=new Ao,v[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=v[V];return $===void 0&&($=new Ao,v[V]=$),$.getGripSpace()},this.getHand=function(V){let $=v[V];return $===void 0&&($=new Ao,v[V]=$),$.getHandSpace()};function C(V){let $=y.indexOf(V.inputSource);if($===-1)return;let at=v[$];at!==void 0&&(at.update(V.inputSource,V.frame,h||o),at.dispatchEvent({type:V.type,data:V.inputSource}))}function P(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",F);for(let V=0;V<v.length;V++){let $=y[V];$!==null&&(y[V]=null,v[V].disconnect($))}E=null,R=null,g.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,_=null,B.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",P),s.addEventListener("inputsourceschange",F),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let $={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Oi(d.framebufferWidth,d.framebufferHeight,{format:oi,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let $=null,at=null,j=null;x.depth&&(j=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=x.stencil?Cr:br,at=x.stencil?Rr:Ps);let pt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Oi(u.textureWidth,u.textureHeight,{format:oi,type:Fi,depthTexture:new Tl(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(V){for(let $=0;$<V.removed.length;$++){let at=V.removed[$],j=y.indexOf(at);j>=0&&(y[j]=null,v[j].disconnect(at))}for(let $=0;$<V.added.length;$++){let at=V.added[$],j=y.indexOf(at);if(j===-1){for(let Q=0;Q<v.length;Q++)if(Q>=y.length){y.push(at),j=Q;break}else if(y[Q]===null){y[Q]=at,j=Q;break}if(j===-1)break}let pt=v[j];pt&&pt.connect(at)}}let L=new U,k=new U;function O(V,$,at){L.setFromMatrixPosition($.matrixWorld),k.setFromMatrixPosition(at.matrixWorld);let j=L.distanceTo(k),pt=$.projectionMatrix.elements,Q=at.projectionMatrix.elements,rt=pt[14]/(pt[10]-1),lt=pt[14]/(pt[10]+1),Y=(pt[9]+1)/pt[5],ot=(pt[9]-1)/pt[5],N=(pt[8]-1)/pt[0],dt=(Q[8]+1)/Q[0],st=rt*N,It=rt*dt,xt=j/(-N+dt),Bt=xt*-N;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Bt),V.translateZ(xt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),pt[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let At=rt+xt,D=lt+xt,I=st-Bt,K=It+(j-Bt),ct=Y*lt/D*At,ft=ot*lt/D*At;V.projectionMatrix.makePerspective(I,K,ct,ft,At,D),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function X(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let $=V.near,at=V.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(at=g.depthFar)),M.near=A.near=w.near=$,M.far=A.far=w.far=at,(E!==M.near||R!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,R=M.far),w.layers.mask=V.layers.mask|2,A.layers.mask=V.layers.mask|4,M.layers.mask=w.layers.mask|A.layers.mask;let j=V.parent,pt=M.cameras;X(M,j);for(let Q=0;Q<pt.length;Q++)X(pt[Q],j);pt.length===2?O(M,w,A):M.projectionMatrix.copy(w.projectionMatrix),J(V,M,j)};function J(V,$,at){at===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(at.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=zo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let nt=null;function vt(V,$){if(c=$.getViewerPose(h||o),p=$,c!==null){let at=c.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let j=!1;at.length!==M.cameras.length&&(M.cameras.length=0,j=!0);for(let Q=0;Q<at.length;Q++){let rt=at[Q],lt=null;if(d!==null)lt=d.getViewport(rt);else{let ot=f.getViewSubImage(u,rt);lt=ot.viewport,Q===0&&(t.setRenderTargetTextures(_,ot.colorTexture,u.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(_))}let Y=b[Q];Y===void 0&&(Y=new xn,Y.layers.enable(Q),Y.viewport=new Oe,b[Q]=Y),Y.matrix.fromArray(rt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(rt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(lt.x,lt.y,lt.width,lt.height),Q===0&&(M.matrix.copy(Y.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),j===!0&&M.cameras.push(Y)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){let Q=f.getDepthInformation(at[0]);Q&&Q.isValid&&Q.texture&&g.init(t,Q,s.renderState)}}for(let at=0;at<v.length;at++){let j=y[at],pt=v[at];j!==null&&pt!==void 0&&pt.update(j,$,h||o)}nt&&nt(V,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),p=null}let B=new Vp;B.setAnimationLoop(vt),this.setAnimationLoop=function(V){nt=V},this.dispose=function(){}}},Ts=new Yn,B2=new qt;function F2(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Hp(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,_,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),c(x,m)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&d(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,_,v):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===sn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===sn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,y=_.envMapRotation;v&&(x.envMap.value=v,Ts.copy(y),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),x.envMapRotation.value.setFromMatrix4(B2.makeRotationFromEuler(Ts)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,_,v){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=v*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,_){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let _=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O2(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function h(_,v){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",x));let T=v.program;i.updateUBOMapping(_,T);let S=t.render.frame;r[_.id]!==S&&(u(_),r[_.id]=S)}function c(_){let v=f();_.__bindingPointIndex=v;let y=n.createBuffer(),T=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let v=s[_.id],y=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,w=y.length;S<w;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=A.length;b<M;b++){let E=A[b];if(d(E,S,b,T)===!0){let R=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],P=0;for(let F=0;F<C.length;F++){let L=C[F],k=g(L);typeof L=="number"||typeof L=="boolean"?(E.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,R+P,E.__data)):L.isMatrix3?(E.__data[0]=L.elements[0],E.__data[1]=L.elements[1],E.__data[2]=L.elements[2],E.__data[3]=0,E.__data[4]=L.elements[3],E.__data[5]=L.elements[4],E.__data[6]=L.elements[5],E.__data[7]=0,E.__data[8]=L.elements[6],E.__data[9]=L.elements[7],E.__data[10]=L.elements[8],E.__data[11]=0):(L.toArray(E.__data,P),P+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,T){let S=_.value,w=v+"_"+y;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{let A=T[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[w]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(_){let v=_.uniforms,y=0,T=16;for(let w=0,A=v.length;w<A;w++){let b=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,E=b.length;M<E;M++){let R=b[M],C=Array.isArray(R.value)?R.value:[R.value];for(let P=0,F=C.length;P<F;P++){let L=C[P],k=g(L),O=y%T,X=O%k.boundary,J=O+X;y+=X,J!==0&&T-J<k.storage&&(y+=T-J),R.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=k.storage}}}let S=y%T;return S>0&&(y+=T-S),_.__size=y,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){let v=_.target;v.removeEventListener("dispose",x);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:h,dispose:m}}var Al=class{constructor(t={}){let{canvas:e=Gx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this.toneMapping=hs,this.toneMappingExposure=1;let y=this,T=!1,S=0,w=0,A=null,b=-1,M=null,E=new Oe,R=new Oe,C=null,P=new Nt(0),F=0,L=e.width,k=e.height,O=1,X=null,J=null,nt=new Oe(0,0,L,k),vt=new Oe(0,0,L,k),B=!1,V=new Lo,$=!1,at=!1,j=new qt,pt=new qt,Q=new U,rt=new Oe,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function ot(){return A===null?O:1}let N=i;function dt(z,q){return e.getContext(z,q)}try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",W,!1),N===null){let q="webgl2";if(N=dt(q,z),N===null)throw dt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let st,It,xt,Bt,At,D,I,K,ct,ft,ht,zt,St,bt,jt,mt,Ut,Ot,Yt,Lt,Qt,Xt,he,G;function wt(){st=new e_(N),st.init(),Xt=new L2(N,st),It=new Ky(N,st,t,Xt),xt=new I2(N,st),It.reverseDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),Bt=new s_(N),At=new x2,D=new z2(N,st,xt,At,It,Xt,Bt),I=new Jy(y),K=new t_(y),ct=new u1(N),he=new qy(N,ct),ft=new n_(N,ct,Bt,he),ht=new o_(N,ft,ct,Bt),Yt=new r_(N,It,D),mt=new $y(At),zt=new g2(y,I,K,st,It,he,mt),St=new F2(y,At),bt=new y2,jt=new T2(st),Ot=new Yy(y,I,K,xt,ht,d,l),Ut=new R2(y,ht,It),G=new O2(N,Bt,It,xt),Lt=new Zy(N,st,Bt),Qt=new i_(N,st,Bt),Bt.programs=zt.programs,y.capabilities=It,y.extensions=st,y.properties=At,y.renderLists=bt,y.shadowMap=Ut,y.state=xt,y.info=Bt}wt();let it=new wu(y,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let z=st.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=st.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(z){z!==void 0&&(O=z,this.setSize(L,k,!1))},this.getSize=function(z){return z.set(L,k)},this.setSize=function(z,q,tt=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=z,k=q,e.width=Math.floor(z*O),e.height=Math.floor(q*O),tt===!0&&(e.style.width=z+"px",e.style.height=q+"px"),this.setViewport(0,0,z,q)},this.getDrawingBufferSize=function(z){return z.set(L*O,k*O).floor()},this.setDrawingBufferSize=function(z,q,tt){L=z,k=q,O=tt,e.width=Math.floor(z*tt),e.height=Math.floor(q*tt),this.setViewport(0,0,z,q)},this.getCurrentViewport=function(z){return z.copy(E)},this.getViewport=function(z){return z.copy(nt)},this.setViewport=function(z,q,tt,et){z.isVector4?nt.set(z.x,z.y,z.z,z.w):nt.set(z,q,tt,et),xt.viewport(E.copy(nt).multiplyScalar(O).round())},this.getScissor=function(z){return z.copy(vt)},this.setScissor=function(z,q,tt,et){z.isVector4?vt.set(z.x,z.y,z.z,z.w):vt.set(z,q,tt,et),xt.scissor(R.copy(vt).multiplyScalar(O).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(z){xt.setScissorTest(B=z)},this.setOpaqueSort=function(z){X=z},this.setTransparentSort=function(z){J=z},this.getClearColor=function(z){return z.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(z=!0,q=!0,tt=!0){let et=0;if(z){let Z=!1;if(A!==null){let _t=A.texture.format;Z=_t===$u||_t===Ku||_t===Zu}if(Z){let _t=A.texture.type,Dt=_t===Fi||_t===Ps||_t===Po||_t===Rr||_t===Yu||_t===qu,kt=Ot.getClearColor(),Ht=Ot.getClearAlpha(),Kt=kt.r,$t=kt.g,Vt=kt.b;Dt?(p[0]=Kt,p[1]=$t,p[2]=Vt,p[3]=Ht,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=Kt,g[1]=$t,g[2]=Vt,g[3]=Ht,N.clearBufferiv(N.COLOR,0,g))}else et|=N.COLOR_BUFFER_BIT}q&&(et|=N.DEPTH_BUFFER_BIT),tt&&(et|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",W,!1),bt.dispose(),jt.dispose(),At.dispose(),I.dispose(),K.dispose(),ht.dispose(),he.dispose(),G.dispose(),zt.dispose(),it.dispose(),it.removeEventListener("sessionstart",ys),it.removeEventListener("sessionend",ji),Pn.stop()};function ut(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let z=Bt.autoReset,q=Ut.enabled,tt=Ut.autoUpdate,et=Ut.needsUpdate,Z=Ut.type;wt(),Bt.autoReset=z,Ut.enabled=q,Ut.autoUpdate=tt,Ut.needsUpdate=et,Ut.type=Z}function W(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function H(z){let q=z.target;q.removeEventListener("dispose",H),ie(q)}function ie(z){se(z),At.remove(z)}function se(z){let q=At.get(z).programs;q!==void 0&&(q.forEach(function(tt){zt.releaseProgram(tt)}),z.isShaderMaterial&&zt.releaseShaderCache(z))}this.renderBufferDirect=function(z,q,tt,et,Z,_t){q===null&&(q=lt);let Dt=Z.isMesh&&Z.matrixWorld.determinant()<0,kt=za(z,q,tt,et,Z);xt.setMaterial(et,Dt);let Ht=tt.index,Kt=1;if(et.wireframe===!0){if(Ht=ft.getWireframeAttribute(tt),Ht===void 0)return;Kt=2}let $t=tt.drawRange,Vt=tt.attributes.position,ue=$t.start*Kt,Se=($t.start+$t.count)*Kt;_t!==null&&(ue=Math.max(ue,_t.start*Kt),Se=Math.min(Se,(_t.start+_t.count)*Kt)),Ht!==null?(ue=Math.max(ue,0),Se=Math.min(Se,Ht.count)):Vt!=null&&(ue=Math.max(ue,0),Se=Math.min(Se,Vt.count));let Ae=Se-ue;if(Ae<0||Ae===1/0)return;he.setup(Z,et,kt,tt,Ht);let bn,me=Lt;if(Ht!==null&&(bn=ct.get(Ht),me=Qt,me.setIndex(bn)),Z.isMesh)et.wireframe===!0?(xt.setLineWidth(et.wireframeLinewidth*ot()),me.setMode(N.LINES)):me.setMode(N.TRIANGLES);else if(Z.isLine){let Wt=et.linewidth;Wt===void 0&&(Wt=1),xt.setLineWidth(Wt*ot()),Z.isLineSegments?me.setMode(N.LINES):Z.isLineLoop?me.setMode(N.LINE_LOOP):me.setMode(N.LINE_STRIP)}else Z.isPoints?me.setMode(N.POINTS):Z.isSprite&&me.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)me.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))me.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Wt=Z._multiDrawStarts,Ci=Z._multiDrawCounts,ge=Z._multiDrawCount,ni=Ht?ct.get(Ht).bytesPerElement:1,nr=At.get(et).currentProgram.getUniforms();for(let zn=0;zn<ge;zn++)nr.setValue(N,"_gl_DrawID",zn),me.render(Wt[zn]/ni,Ci[zn])}else if(Z.isInstancedMesh)me.renderInstances(ue,Ae,Z.count);else if(tt.isInstancedBufferGeometry){let Wt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ci=Math.min(tt.instanceCount,Wt);me.renderInstances(ue,Ae,Ci)}else me.render(ue,Ae)};function te(z,q,tt){z.transparent===!0&&z.side===re&&z.forceSinglePass===!1?(z.side=sn,z.needsUpdate=!0,Te(z,q,tt),z.side=ai,z.needsUpdate=!0,Te(z,q,tt),z.side=re):Te(z,q,tt)}this.compile=function(z,q,tt=null){tt===null&&(tt=z),m=jt.get(tt),m.init(q),v.push(m),tt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),z!==tt&&z.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let et=new Set;return z.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _t=Z.material;if(_t)if(Array.isArray(_t))for(let Dt=0;Dt<_t.length;Dt++){let kt=_t[Dt];te(kt,tt,Z),et.add(kt)}else te(_t,tt,Z),et.add(_t)}),v.pop(),m=null,et},this.compileAsync=function(z,q,tt=null){let et=this.compile(z,q,tt);return new Promise(Z=>{function _t(){if(et.forEach(function(Dt){At.get(Dt).currentProgram.isReady()&&et.delete(Dt)}),et.size===0){Z(z);return}setTimeout(_t,10)}st.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ze=null;function qe(z){ze&&ze(z)}function ys(){Pn.stop()}function ji(){Pn.start()}let Pn=new Vp;Pn.setAnimationLoop(qe),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(z){ze=z,it.setAnimationLoop(z),z===null?Pn.stop():Pn.start()},it.addEventListener("sessionstart",ys),it.addEventListener("sessionend",ji),this.render=function(z,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(q),q=it.getCamera()),z.isScene===!0&&z.onBeforeRender(y,z,q,A),m=jt.get(z,v.length),m.init(q),v.push(m),pt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),V.setFromProjectionMatrix(pt),at=this.localClippingEnabled,$=mt.init(this.clippingPlanes,at),x=bt.get(z,_.length),x.init(),_.push(x),it.enabled===!0&&it.isPresenting===!0){let _t=y.xr.getDepthSensingMesh();_t!==null&&Vn(_t,q,-1/0,y.sortObjects)}Vn(z,q,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(X,J),Y=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Y&&Ot.addToRenderList(x,z),this.info.render.frame++,$===!0&&mt.beginShadows();let tt=m.state.shadowsArray;Ut.render(tt,z,q),$===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=x.opaque,Z=x.transmissive;if(m.setupLights(),q.isArrayCamera){let _t=q.cameras;if(Z.length>0)for(let Dt=0,kt=_t.length;Dt<kt;Dt++){let Ht=_t[Dt];Qi(et,Z,z,Ht)}Y&&Ot.render(z);for(let Dt=0,kt=_t.length;Dt<kt;Dt++){let Ht=_t[Dt];er(x,z,Ht,Ht.viewport)}}else Z.length>0&&Qi(et,Z,z,q),Y&&Ot.render(z),er(x,z,q);A!==null&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),z.isScene===!0&&z.onAfterRender(y,z,q),he.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],$===!0&&mt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function Vn(z,q,tt,et){if(z.visible===!1)return;if(z.layers.test(q.layers)){if(z.isGroup)tt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(q);else if(z.isLight)m.pushLight(z),z.castShadow&&m.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||V.intersectsSprite(z)){et&&rt.setFromMatrixPosition(z.matrixWorld).applyMatrix4(pt);let Dt=ht.update(z),kt=z.material;kt.visible&&x.push(z,Dt,kt,tt,rt.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||V.intersectsObject(z))){let Dt=ht.update(z),kt=z.material;if(et&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),rt.copy(z.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),rt.copy(Dt.boundingSphere.center)),rt.applyMatrix4(z.matrixWorld).applyMatrix4(pt)),Array.isArray(kt)){let Ht=Dt.groups;for(let Kt=0,$t=Ht.length;Kt<$t;Kt++){let Vt=Ht[Kt],ue=kt[Vt.materialIndex];ue&&ue.visible&&x.push(z,Dt,ue,tt,rt.z,Vt)}}else kt.visible&&x.push(z,Dt,kt,tt,rt.z,null)}}let _t=z.children;for(let Dt=0,kt=_t.length;Dt<kt;Dt++)Vn(_t[Dt],q,tt,et)}function er(z,q,tt,et){let Z=z.opaque,_t=z.transmissive,Dt=z.transparent;m.setupLightsView(tt),$===!0&&mt.setGlobalState(y.clippingPlanes,tt),et&&xt.viewport(E.copy(et)),Z.length>0&&Ri(Z,q,tt),_t.length>0&&Ri(_t,q,tt),Dt.length>0&&Ri(Dt,q,tt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Qi(z,q,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[et.id]===void 0&&(m.state.transmissionRenderTarget[et.id]=new Oi(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Ho:Fi,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let _t=m.state.transmissionRenderTarget[et.id],Dt=et.viewport||E;_t.setSize(Dt.z,Dt.w);let kt=y.getRenderTarget();y.setRenderTarget(_t),y.getClearColor(P),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Y&&Ot.render(tt);let Ht=y.toneMapping;y.toneMapping=hs;let Kt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),m.setupLightsView(et),$===!0&&mt.setGlobalState(y.clippingPlanes,et),Ri(z,tt,et),D.updateMultisampleRenderTarget(_t),D.updateRenderTargetMipmap(_t),st.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Vt=0,ue=q.length;Vt<ue;Vt++){let Se=q[Vt],Ae=Se.object,bn=Se.geometry,me=Se.material,Wt=Se.group;if(me.side===re&&Ae.layers.test(et.layers)){let Ci=me.side;me.side=sn,me.needsUpdate=!0,Pa(Ae,tt,et,bn,me,Wt),me.side=Ci,me.needsUpdate=!0,$t=!0}}$t===!0&&(D.updateMultisampleRenderTarget(_t),D.updateRenderTargetMipmap(_t))}y.setRenderTarget(kt),y.setClearColor(P,F),Kt!==void 0&&(et.viewport=Kt),y.toneMapping=Ht}function Ri(z,q,tt){let et=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,_t=z.length;Z<_t;Z++){let Dt=z[Z],kt=Dt.object,Ht=Dt.geometry,Kt=et===null?Dt.material:et,$t=Dt.group;kt.layers.test(tt.layers)&&Pa(kt,q,tt,Ht,Kt,$t)}}function Pa(z,q,tt,et,Z,_t){z.onBeforeRender(y,q,tt,et,Z,_t),z.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Z.onBeforeRender(y,q,tt,et,z,_t),Z.transparent===!0&&Z.side===re&&Z.forceSinglePass===!1?(Z.side=sn,Z.needsUpdate=!0,y.renderBufferDirect(tt,q,et,Z,z,_t),Z.side=ai,Z.needsUpdate=!0,y.renderBufferDirect(tt,q,et,Z,z,_t),Z.side=re):y.renderBufferDirect(tt,q,et,Z,z,_t),z.onAfterRender(y,q,tt,et,Z,_t)}function Te(z,q,tt){q.isScene!==!0&&(q=lt);let et=At.get(z),Z=m.state.lights,_t=m.state.shadowsArray,Dt=Z.state.version,kt=zt.getParameters(z,Z.state,_t,q,tt),Ht=zt.getProgramCacheKey(kt),Kt=et.programs;et.environment=z.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(z.isMeshStandardMaterial?K:I).get(z.envMap||et.environment),et.envMapRotation=et.environment!==null&&z.envMap===null?q.environmentRotation:z.envMapRotation,Kt===void 0&&(z.addEventListener("dispose",H),Kt=new Map,et.programs=Kt);let $t=Kt.get(Ht);if($t!==void 0){if(et.currentProgram===$t&&et.lightsStateVersion===Dt)return mi(z,kt),$t}else kt.uniforms=zt.getUniforms(z),z.onBeforeCompile(kt,y),$t=zt.acquireProgram(kt,Ht),Kt.set(Ht,$t),et.uniforms=kt.uniforms;let Vt=et.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Vt.clippingPlanes=mt.uniform),mi(z,kt),et.needsLights=Og(z),et.lightsStateVersion=Dt,et.needsLights&&(Vt.ambientLightColor.value=Z.state.ambient,Vt.lightProbe.value=Z.state.probe,Vt.directionalLights.value=Z.state.directional,Vt.directionalLightShadows.value=Z.state.directionalShadow,Vt.spotLights.value=Z.state.spot,Vt.spotLightShadows.value=Z.state.spotShadow,Vt.rectAreaLights.value=Z.state.rectArea,Vt.ltc_1.value=Z.state.rectAreaLTC1,Vt.ltc_2.value=Z.state.rectAreaLTC2,Vt.pointLights.value=Z.state.point,Vt.pointLightShadows.value=Z.state.pointShadow,Vt.hemisphereLights.value=Z.state.hemi,Vt.directionalShadowMap.value=Z.state.directionalShadowMap,Vt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Vt.spotShadowMap.value=Z.state.spotShadowMap,Vt.spotLightMatrix.value=Z.state.spotLightMatrix,Vt.spotLightMap.value=Z.state.spotLightMap,Vt.pointShadowMap.value=Z.state.pointShadowMap,Vt.pointShadowMatrix.value=Z.state.pointShadowMatrix),et.currentProgram=$t,et.uniformsList=null,$t}function an(z){if(z.uniformsList===null){let q=z.currentProgram.getUniforms();z.uniformsList=wr.seqWithValue(q.seq,z.uniforms)}return z.uniformsList}function mi(z,q){let tt=At.get(z);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.batchingColor=q.batchingColor,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.instancingMorph=q.instancingMorph,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function za(z,q,tt,et,Z){q.isScene!==!0&&(q=lt),D.resetTextureUnits();let _t=q.fog,Dt=et.isMeshStandardMaterial?q.environment:null,kt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Fr,Ht=(et.isMeshStandardMaterial?K:I).get(et.envMap||Dt),Kt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,$t=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Vt=!!tt.morphAttributes.position,ue=!!tt.morphAttributes.normal,Se=!!tt.morphAttributes.color,Ae=hs;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=y.toneMapping);let bn=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,me=bn!==void 0?bn.length:0,Wt=At.get(et),Ci=m.state.lights;if($===!0&&(at===!0||z!==M)){let Gn=z===M&&et.id===b;mt.setState(et,z,Gn)}let ge=!1;et.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ci.state.version||Wt.outputColorSpace!==kt||Z.isBatchedMesh&&Wt.batching===!1||!Z.isBatchedMesh&&Wt.batching===!0||Z.isBatchedMesh&&Wt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Wt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Wt.instancing===!1||!Z.isInstancedMesh&&Wt.instancing===!0||Z.isSkinnedMesh&&Wt.skinning===!1||!Z.isSkinnedMesh&&Wt.skinning===!0||Z.isInstancedMesh&&Wt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Wt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Wt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Wt.instancingMorph===!1&&Z.morphTexture!==null||Wt.envMap!==Ht||et.fog===!0&&Wt.fog!==_t||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==mt.numPlanes||Wt.numIntersection!==mt.numIntersection)||Wt.vertexAlphas!==Kt||Wt.vertexTangents!==$t||Wt.morphTargets!==Vt||Wt.morphNormals!==ue||Wt.morphColors!==Se||Wt.toneMapping!==Ae||Wt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Wt.__version=et.version);let ni=Wt.currentProgram;ge===!0&&(ni=Te(et,q,Z));let nr=!1,zn=!1,fo=!1,Ee=ni.getUniforms(),gi=Wt.uniforms;if(xt.useProgram(ni.program)&&(nr=!0,zn=!0,fo=!0),et.id!==b&&(b=et.id,zn=!0),nr||M!==z){xt.buffers.depth.getReversed()?(j.copy(z.projectionMatrix),Xx(j),Yx(j),Ee.setValue(N,"projectionMatrix",j)):Ee.setValue(N,"projectionMatrix",z.projectionMatrix),Ee.setValue(N,"viewMatrix",z.matrixWorldInverse);let ts=Ee.map.cameraPosition;ts!==void 0&&ts.setValue(N,Q.setFromMatrixPosition(z.matrixWorld)),It.logarithmicDepthBuffer&&Ee.setValue(N,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ee.setValue(N,"isOrthographic",z.isOrthographicCamera===!0),M!==z&&(M=z,zn=!0,fo=!0)}if(Z.isSkinnedMesh){Ee.setOptional(N,Z,"bindMatrix"),Ee.setOptional(N,Z,"bindMatrixInverse");let Gn=Z.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Ee.setValue(N,"boneTexture",Gn.boneTexture,D))}Z.isBatchedMesh&&(Ee.setOptional(N,Z,"batchingTexture"),Ee.setValue(N,"batchingTexture",Z._matricesTexture,D),Ee.setOptional(N,Z,"batchingIdTexture"),Ee.setValue(N,"batchingIdTexture",Z._indirectTexture,D),Ee.setOptional(N,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ee.setValue(N,"batchingColorTexture",Z._colorsTexture,D));let po=tt.morphAttributes;if((po.position!==void 0||po.normal!==void 0||po.color!==void 0)&&Yt.update(Z,tt,ni),(zn||Wt.receiveShadow!==Z.receiveShadow)&&(Wt.receiveShadow=Z.receiveShadow,Ee.setValue(N,"receiveShadow",Z.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(gi.envMap.value=Ht,gi.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&q.environment!==null&&(gi.envMapIntensity.value=q.environmentIntensity),zn&&(Ee.setValue(N,"toneMappingExposure",y.toneMappingExposure),Wt.needsLights&&Fg(gi,fo),_t&&et.fog===!0&&St.refreshFogUniforms(gi,_t),St.refreshMaterialUniforms(gi,et,O,k,m.state.transmissionRenderTarget[z.id]),wr.upload(N,an(Wt),gi,D)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(wr.upload(N,an(Wt),gi,D),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ee.setValue(N,"center",Z.center),Ee.setValue(N,"modelViewMatrix",Z.modelViewMatrix),Ee.setValue(N,"normalMatrix",Z.normalMatrix),Ee.setValue(N,"modelMatrix",Z.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Gn=et.uniformsGroups;for(let ts=0,es=Gn.length;ts<es;ts++){let dd=Gn[ts];G.update(dd,ni),G.bind(dd,ni)}}return ni}function Fg(z,q){z.ambientLightColor.needsUpdate=q,z.lightProbe.needsUpdate=q,z.directionalLights.needsUpdate=q,z.directionalLightShadows.needsUpdate=q,z.pointLights.needsUpdate=q,z.pointLightShadows.needsUpdate=q,z.spotLights.needsUpdate=q,z.spotLightShadows.needsUpdate=q,z.rectAreaLights.needsUpdate=q,z.hemisphereLights.needsUpdate=q}function Og(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(z,q,tt){At.get(z.texture).__webglTexture=q,At.get(z.depthTexture).__webglTexture=tt;let et=At.get(z);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,q){let tt=At.get(z);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(z,q=0,tt=0){A=z,S=q,w=tt;let et=!0,Z=null,_t=!1,Dt=!1;if(z){let Ht=At.get(z);if(Ht.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(N.FRAMEBUFFER,null),et=!1;else if(Ht.__webglFramebuffer===void 0)D.setupRenderTarget(z);else if(Ht.__hasExternalTextures)D.rebindTextures(z,At.get(z.texture).__webglTexture,At.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Vt=z.depthTexture;if(Ht.__boundDepthTexture!==Vt){if(Vt!==null&&At.has(Vt)&&(z.width!==Vt.image.width||z.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(z)}}let Kt=z.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Dt=!0);let $t=At.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray($t[q])?Z=$t[q][tt]:Z=$t[q],_t=!0):z.samples>0&&D.useMultisampledRTT(z)===!1?Z=At.get(z).__webglMultisampledFramebuffer:Array.isArray($t)?Z=$t[tt]:Z=$t,E.copy(z.viewport),R.copy(z.scissor),C=z.scissorTest}else E.copy(nt).multiplyScalar(O).floor(),R.copy(vt).multiplyScalar(O).floor(),C=B;if(xt.bindFramebuffer(N.FRAMEBUFFER,Z)&&et&&xt.drawBuffers(z,Z),xt.viewport(E),xt.scissor(R),xt.setScissorTest(C),_t){let Ht=At.get(z.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ht.__webglTexture,tt)}else if(Dt){let Ht=At.get(z.texture),Kt=q||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.__webglTexture,tt||0,Kt)}b=-1},this.readRenderTargetPixels=function(z,q,tt,et,Z,_t,Dt){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=At.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt){xt.bindFramebuffer(N.FRAMEBUFFER,kt);try{let Ht=z.texture,Kt=Ht.format,$t=Ht.type;if(!It.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=z.width-et&&tt>=0&&tt<=z.height-Z&&N.readPixels(q,tt,et,Z,Xt.convert(Kt),Xt.convert($t),_t)}finally{let Ht=A!==null?At.get(A).__webglFramebuffer:null;xt.bindFramebuffer(N.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(z,q,tt,et,Z,_t,Dt){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=At.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt){let Ht=z.texture,Kt=Ht.format,$t=Ht.type;if(!It.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=z.width-et&&tt>=0&&tt<=z.height-Z){xt.bindFramebuffer(N.FRAMEBUFFER,kt);let Vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Vt),N.bufferData(N.PIXEL_PACK_BUFFER,_t.byteLength,N.STREAM_READ),N.readPixels(q,tt,et,Z,Xt.convert(Kt),Xt.convert($t),0);let ue=A!==null?At.get(A).__webglFramebuffer:null;xt.bindFramebuffer(N.FRAMEBUFFER,ue);let Se=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Wx(N,Se,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_t),N.deleteBuffer(Vt),N.deleteSync(Se),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,q=null,tt=0){z.isTexture!==!0&&(bo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,z=arguments[1]);let et=Math.pow(2,-tt),Z=Math.floor(z.image.width*et),_t=Math.floor(z.image.height*et),Dt=q!==null?q.x:0,kt=q!==null?q.y:0;D.setTexture2D(z,0),N.copyTexSubImage2D(N.TEXTURE_2D,tt,0,0,Dt,kt,Z,_t),xt.unbindTexture()},this.copyTextureToTexture=function(z,q,tt=null,et=null,Z=0){z.isTexture!==!0&&(bo("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,z=arguments[1],q=arguments[2],Z=arguments[3]||0,tt=null);let _t,Dt,kt,Ht,Kt,$t,Vt,ue,Se,Ae=z.isCompressedTexture?z.mipmaps[Z]:z.image;tt!==null?(_t=tt.max.x-tt.min.x,Dt=tt.max.y-tt.min.y,kt=tt.isBox3?tt.max.z-tt.min.z:1,Ht=tt.min.x,Kt=tt.min.y,$t=tt.isBox3?tt.min.z:0):(_t=Ae.width,Dt=Ae.height,kt=Ae.depth||1,Ht=0,Kt=0,$t=0),et!==null?(Vt=et.x,ue=et.y,Se=et.z):(Vt=0,ue=0,Se=0);let bn=Xt.convert(q.format),me=Xt.convert(q.type),Wt;q.isData3DTexture?(D.setTexture3D(q,0),Wt=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(D.setTexture2DArray(q,0),Wt=N.TEXTURE_2D_ARRAY):(D.setTexture2D(q,0),Wt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);let Ci=N.getParameter(N.UNPACK_ROW_LENGTH),ge=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ni=N.getParameter(N.UNPACK_SKIP_PIXELS),nr=N.getParameter(N.UNPACK_SKIP_ROWS),zn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ae.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ae.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ht),N.pixelStorei(N.UNPACK_SKIP_ROWS,Kt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$t);let fo=z.isDataArrayTexture||z.isData3DTexture,Ee=q.isDataArrayTexture||q.isData3DTexture;if(z.isRenderTargetTexture||z.isDepthTexture){let gi=At.get(z),po=At.get(q),Gn=At.get(gi.__renderTarget),ts=At.get(po.__renderTarget);xt.bindFramebuffer(N.READ_FRAMEBUFFER,Gn.__webglFramebuffer),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let es=0;es<kt;es++)fo&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(z).__webglTexture,Z,$t+es),z.isDepthTexture?(Ee&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(q).__webglTexture,Z,Se+es),N.blitFramebuffer(Ht,Kt,_t,Dt,Vt,ue,_t,Dt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ee?N.copyTexSubImage3D(Wt,Z,Vt,ue,Se+es,Ht,Kt,_t,Dt):N.copyTexSubImage2D(Wt,Z,Vt,ue,Se+es,Ht,Kt,_t,Dt);xt.bindFramebuffer(N.READ_FRAMEBUFFER,null),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ee?z.isDataTexture||z.isData3DTexture?N.texSubImage3D(Wt,Z,Vt,ue,Se,_t,Dt,kt,bn,me,Ae.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(Wt,Z,Vt,ue,Se,_t,Dt,kt,bn,Ae.data):N.texSubImage3D(Wt,Z,Vt,ue,Se,_t,Dt,kt,bn,me,Ae):z.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Z,Vt,ue,_t,Dt,bn,me,Ae.data):z.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Z,Vt,ue,Ae.width,Ae.height,bn,Ae.data):N.texSubImage2D(N.TEXTURE_2D,Z,Vt,ue,_t,Dt,bn,me,Ae);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ci),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ge),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ni),N.pixelStorei(N.UNPACK_SKIP_ROWS,nr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,zn),Z===0&&q.generateMipmaps&&N.generateMipmap(Wt),xt.unbindTexture()},this.copyTextureToTexture3D=function(z,q,tt=null,et=null,Z=0){return z.isTexture!==!0&&(bo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,et=arguments[1]||null,z=arguments[2],q=arguments[3],Z=arguments[4]||0),bo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,q,tt,et,Z)},this.initRenderTarget=function(z){At.get(z).__webglFramebuffer===void 0&&D.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?D.setTextureCube(z,0):z.isData3DTexture?D.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?D.setTexture2DArray(z,0):D.setTexture2D(z,0),xt.unbindTexture()},this.resetState=function(){S=0,w=0,A=null,xt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}},El=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rl=class extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ki=class extends Sn{constructor(t=null,e=1,i=1,s,r,o,a,l,h=Nn,c=Nn,f,u){super(null,o,a,l,h,c,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Do=class extends Re{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new qt,mp=new qt,tl=[],gp=new we,k2=new qt,yo=new Zt,_o=new Xn,cn=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Do(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,k2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new we),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),gp.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(gp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),_o.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),t.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),mp.multiplyMatrices(i,xr),yo.matrixWorld=mp,yo.raycast(t,tl);for(let o=0,a=tl.length;o<a;o++){let l=tl[o];l.instanceId=r,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Do(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,Vo,vi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Uo=class extends Mi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Cl=new U,Il=new U,xp=new qt,Mo=new Ir,el=new Xn,_h=new U,vp=new U,Tu=class extends le{constructor(t=new ne,e=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Cl.fromBufferAttribute(e,s-1),Il.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Cl.distanceTo(Il);t.setAttribute("lineDistance",new Ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;xp.copy(s).invert(),Mo.copy(t.ray).applyMatrix4(xp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p-1;g<x;g+=h){let m=c.getX(g),_=c.getX(g+1),v=nl(this,t,Mo,l,m,_);v&&e.push(v)}if(this.isLineLoop){let g=c.getX(p-1),x=c.getX(d),m=nl(this,t,Mo,l,g,x);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p-1;g<x;g+=h){let m=nl(this,t,Mo,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=nl(this,t,Mo,l,p-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nl(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Cl.fromBufferAttribute(o,s),Il.fromBufferAttribute(o,r),e.distanceSqToSegment(Cl,Il,_h,vp)>i)return;_h.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(_h);if(!(l<t.near||l>t.far))return{distance:l,point:vp.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var yp=new U,_p=new U,Pl=class extends Tu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)yp.fromBufferAttribute(e,s),_p.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yp.distanceTo(_p);t.setAttribute("lineDistance",new Ft(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ge=class extends Sn{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],u=i[s+1]-c,d=(o-c)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new U,s=[],r=[],o=[],a=new U,l=new qt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),u<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Je(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},No=class extends Zn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*c-d*f+this.aX,h=u*f+d*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Au=class extends No{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,f){let u=(o-r)/h-(a-r)/(h+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+f)+(l-a)/f;u*=c,d*=c,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var il=new U,Mh=new tf,bh=new tf,Sh=new tf,Bo=class extends Zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(il.subVectors(s[0],s[1]).add(s[0]),h=il);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(il.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=il),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(c),d);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),Mh.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,p,g,x),bh.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,p,g,x),Sh.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,p,g,x)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),bh.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),Sh.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return i.set(Mh.calc(l),bh.calc(l),Sh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function H2(n,t){let e=1-n;return e*e*t}function V2(n,t){return 2*(1-n)*n*t}function G2(n,t){return n*n*t}function Eo(n,t,e,i){return H2(n,t)+V2(n,e)+G2(n,i)}function W2(n,t){let e=1-n;return e*e*e*t}function X2(n,t){let e=1-n;return 3*e*e*n*t}function Y2(n,t){return 3*(1-n)*n*n*t}function q2(n,t){return n*n*n*t}function Ro(n,t,e,i,s){return W2(n,t)+X2(n,e)+Y2(n,i)+q2(n,s)}var zl=class extends Zn{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ro(t,s.x,r.x,o.x,a.x),Ro(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eu=class extends Zn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ro(t,s.x,r.x,o.x,a.x),Ro(t,s.y,r.y,o.y,a.y),Ro(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends Zn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ru=class extends Zn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends Zn{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends Zn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y),Eo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Mp(a,l.x,h.x,c.x,f.x),Mp(a,l.y,h.y,c.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Au,CatmullRomCurve3:Bo,CubicBezierCurve:zl,CubicBezierCurve3:Eu,EllipseCurve:No,LineCurve:Ll,LineCurve3:Ru,QuadraticBezierCurve:Dl,QuadraticBezierCurve3:Ul,SplineCurve:Nl}),Cu=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Bl[s.type]().fromJSON(s))}return this}},Fl=class extends Cu{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ll(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Dl(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new zl(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Nl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let h=new No(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Lr=class n extends ne{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new U,c=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,l.push(c.x,c.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ke=class n extends ne{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],u=[],d=[],p=0,g=[],x=i/2,m=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Ft(f,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(d,2));function _(){let y=new U,T=new U,S=0,w=(e-t)/i;for(let A=0;A<=r;A++){let b=[],M=A/r,E=M*(e-t)+t;for(let R=0;R<=s;R++){let C=R/s,P=C*l+a,F=Math.sin(P),L=Math.cos(P);T.x=E*F,T.y=-M*i+x,T.z=E*L,f.push(T.x,T.y,T.z),y.set(F,w,L).normalize(),u.push(y.x,y.y,y.z),d.push(C,1-M),b.push(p++)}g.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let M=g[b][A],E=g[b+1][A],R=g[b+1][A+1],C=g[b][A+1];(t>0||b!==0)&&(c.push(M,E,C),S+=3),(e>0||b!==r-1)&&(c.push(E,R,C),S+=3)}h.addGroup(m,S,0),m+=S}function v(y){let T=p,S=new gt,w=new U,A=0,b=y===!0?t:e,M=y===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,x*M,0),u.push(0,M,0),d.push(.5,.5),p++;let E=p;for(let R=0;R<=s;R++){let P=R/s*l+a,F=Math.cos(P),L=Math.sin(P);w.x=b*L,w.y=x*M,w.z=b*F,f.push(w.x,w.y,w.z),u.push(0,M,0),S.x=F*.5+.5,S.y=L*.5*M+.5,d.push(S.x,S.y),p++}for(let R=0;R<s;R++){let C=T+R,P=E+R;y===!0?c.push(P,P+1,C):c.push(P+1,P,C),A+=3}h.addGroup(m,A,y===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Iu=class n extends ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new U,y=new U,T=new U;for(let S=0;S<e.length;S+=3)d(e[S+0],v),d(e[S+1],y),d(e[S+2],T),l(v,y,T,_)}function l(_,v,y,T){let S=T+1,w=[];for(let A=0;A<=S;A++){w[A]=[];let b=_.clone().lerp(y,A/S),M=v.clone().lerp(y,A/S),E=S-A;for(let R=0;R<=E;R++)R===0&&A===S?w[A][R]=b:w[A][R]=b.clone().lerp(M,R/E)}for(let A=0;A<S;A++)for(let b=0;b<2*(S-A)-1;b++){let M=Math.floor(b/2);b%2===0?(u(w[A][M+1]),u(w[A+1][M]),u(w[A][M])):(u(w[A][M+1]),u(w[A+1][M+1]),u(w[A+1][M]))}}function h(_){let v=new U;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function c(){let _=new U;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=x(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;o.push(y,1-T)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],T=o[_+4],S=Math.max(v,y,T),w=Math.min(v,y,T);S>.9&&w<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let _=new U,v=new U,y=new U,T=new U,S=new gt,w=new gt,A=new gt;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),T.copy(_).add(v).add(y).divideScalar(3);let E=x(T);g(S,M+0,_,E),g(w,M+2,v,E),g(A,M+4,y,E)}}function g(_,v,y,T){T<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=T/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var li=class extends Fl{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fl().fromJSON(s))}return this}},Z2={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=qp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,f,u,d;if(i&&(r=Q2(n,t,r,e)),n.length>80*e){a=h=n[0],l=c=n[1];for(let p=e;p<s;p+=e)f=n[p],u=n[p+1],f<a&&(a=f),u<l&&(l=u),f>h&&(h=f),u>c&&(c=u);d=Math.max(h-a,c-l),d=d!==0?32767/d:0}return Fo(r,o,e,a,l,d,0),o}};function qp(n,t,e,i,s){let r,o;if(s===hM(n,t,e,i)>0)for(r=t;r<e;r+=i)o=bp(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=bp(r,n[r],n[r+1],o);return o&&Ql(o,o.next)&&(ko(o),o=o.next),o}function zs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ql(e,e.next)||Ue(e.prev,e,e.next)===0)){if(ko(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Fo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&sM(n,i,s,r);let a=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?$2(n,i,s,r):K2(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),ko(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=J2(zs(n),t,e),Fo(n,t,e,i,s,r,2)):o===2&&j2(n,t,e,i,s,r):Fo(zs(n),t,e,i,s,r,1);break}}}function K2(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,h=i.y,c=s<r?s<o?s:o:r<o?r:o,f=a<l?a<h?a:h:l<h?l:h,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>h?a:h:l>h?l:h,p=i.next;for(;p!==t;){if(p.x>=c&&p.x<=u&&p.y>=f&&p.y<=d&&_r(s,a,r,l,o,h,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,f=r.y,u=o.y,d=a<l?a<h?a:h:l<h?l:h,p=c<f?c<u?c:u:f<u?f:u,g=a>l?a>h?a:h:l>h?l:h,x=c>f?c>u?c:u:f>u?f:u,m=Pu(d,p,t,e,i),_=Pu(g,x,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=d&&v.x<=g&&v.y>=p&&v.y<=x&&v!==s&&v!==o&&_r(a,c,l,f,h,u,v.x,v.y)&&Ue(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=g&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&_r(a,c,l,f,h,u,y.x,y.y)&&Ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=g&&v.y>=p&&v.y<=x&&v!==s&&v!==o&&_r(a,c,l,f,h,u,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&_r(a,c,l,f,h,u,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function J2(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ql(s,r)&&Zp(s,i,i.next,r)&&Oo(s,r)&&Oo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ko(i),ko(i.next),i=n=r),i=i.next}while(i!==n);return zs(i)}function j2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&aM(o,a)){let l=Kp(o,a);o=zs(o,o.next),l=zs(l,l.next),Fo(o,t,e,i,s,r,0),Fo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Q2(n,t,e,i){let s=[],r,o,a,l,h;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,h=qp(n,a,l,i,!1),h===h.next&&(h.steiner=!0),s.push(oM(h));for(s.sort(tM),r=0;r<s.length;r++)e=eM(s[r],e);return e}function tM(n,t){return n.x-t.x}function eM(n,t){let e=nM(n,t);if(!e)return t;let i=Kp(e,n);return zs(i,i.next),zs(e,e.next)}function nM(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&_r(o<h?r:i,o,l,h,o<h?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Oo(e,n)&&(f<c||f===c&&(e.x>s.x||e.x===s.x&&iM(s,e)))&&(s=e,c=f)),e=e.next;while(e!==a);return s}function iM(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function sM(n,t,e,i){let s=n;do s.z===0&&(s.z=Pu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,rM(s)}function rM(n){let t,e,i,s,r,o,a,l,h=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<h&&(a++,i=i.nextZ,!!i);t++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(o>1);return n}function Pu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function oM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function _r(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function aM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!lM(n,t)&&(Oo(n,t)&&Oo(t,n)&&cM(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||Ql(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ql(n,t){return n.x===t.x&&n.y===t.y}function Zp(n,t,e,i){let s=rl(Ue(n,t,e)),r=rl(Ue(n,t,i)),o=rl(Ue(e,i,n)),a=rl(Ue(e,i,t));return!!(s!==r&&o!==a||s===0&&sl(n,e,t)||r===0&&sl(n,i,t)||o===0&&sl(e,n,i)||a===0&&sl(e,t,i))}function sl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function rl(n){return n>0?1:n<0?-1:0}function lM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Zp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Oo(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function cM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Kp(n,t){let e=new zu(n.i,n.x,n.y),i=new zu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bp(n,t,e,i){let s=new zu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ko(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hM(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var yi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Sp(t),wp(i,t);let o=t.length;e.forEach(Sp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,wp(i,e[l]);let a=Z2.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Sp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function wp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Dr=class n extends ne{constructor(t=new li([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new Ft(s,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:uM,v,y=!1,T,S,w,A;m&&(v=m.getSpacedPoints(c),y=!0,u=!1,T=m.computeFrenetFrames(c,!1),S=new U,w=new U,A=new U),u||(x=0,d=0,p=0,g=0);let b=a.extractPoints(h),M=b.shape,E=b.holes;if(!yi.isClockWise(M)){M=M.reverse();for(let Y=0,ot=E.length;Y<ot;Y++){let N=E[Y];yi.isClockWise(N)&&(E[Y]=N.reverse())}}let C=yi.triangulateShape(M,E),P=M;for(let Y=0,ot=E.length;Y<ot;Y++){let N=E[Y];M=M.concat(N)}function F(Y,ot,N){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ot,N)}let L=M.length,k=C.length;function O(Y,ot,N){let dt,st,It,xt=Y.x-ot.x,Bt=Y.y-ot.y,At=N.x-Y.x,D=N.y-Y.y,I=xt*xt+Bt*Bt,K=xt*D-Bt*At;if(Math.abs(K)>Number.EPSILON){let ct=Math.sqrt(I),ft=Math.sqrt(At*At+D*D),ht=ot.x-Bt/ct,zt=ot.y+xt/ct,St=N.x-D/ft,bt=N.y+At/ft,jt=((St-ht)*D-(bt-zt)*At)/(xt*D-Bt*At);dt=ht+xt*jt-Y.x,st=zt+Bt*jt-Y.y;let mt=dt*dt+st*st;if(mt<=2)return new gt(dt,st);It=Math.sqrt(mt/2)}else{let ct=!1;xt>Number.EPSILON?At>Number.EPSILON&&(ct=!0):xt<-Number.EPSILON?At<-Number.EPSILON&&(ct=!0):Math.sign(Bt)===Math.sign(D)&&(ct=!0),ct?(dt=-Bt,st=xt,It=Math.sqrt(I)):(dt=xt,st=Bt,It=Math.sqrt(I/2))}return new gt(dt/It,st/It)}let X=[];for(let Y=0,ot=P.length,N=ot-1,dt=Y+1;Y<ot;Y++,N++,dt++)N===ot&&(N=0),dt===ot&&(dt=0),X[Y]=O(P[Y],P[N],P[dt]);let J=[],nt,vt=X.concat();for(let Y=0,ot=E.length;Y<ot;Y++){let N=E[Y];nt=[];for(let dt=0,st=N.length,It=st-1,xt=dt+1;dt<st;dt++,It++,xt++)It===st&&(It=0),xt===st&&(xt=0),nt[dt]=O(N[dt],N[It],N[xt]);J.push(nt),vt=vt.concat(nt)}for(let Y=0;Y<x;Y++){let ot=Y/x,N=d*Math.cos(ot*Math.PI/2),dt=p*Math.sin(ot*Math.PI/2)+g;for(let st=0,It=P.length;st<It;st++){let xt=F(P[st],X[st],dt);j(xt.x,xt.y,-N)}for(let st=0,It=E.length;st<It;st++){let xt=E[st];nt=J[st];for(let Bt=0,At=xt.length;Bt<At;Bt++){let D=F(xt[Bt],nt[Bt],dt);j(D.x,D.y,-N)}}}let B=p+g;for(let Y=0;Y<L;Y++){let ot=u?F(M[Y],vt[Y],B):M[Y];y?(w.copy(T.normals[0]).multiplyScalar(ot.x),S.copy(T.binormals[0]).multiplyScalar(ot.y),A.copy(v[0]).add(w).add(S),j(A.x,A.y,A.z)):j(ot.x,ot.y,0)}for(let Y=1;Y<=c;Y++)for(let ot=0;ot<L;ot++){let N=u?F(M[ot],vt[ot],B):M[ot];y?(w.copy(T.normals[Y]).multiplyScalar(N.x),S.copy(T.binormals[Y]).multiplyScalar(N.y),A.copy(v[Y]).add(w).add(S),j(A.x,A.y,A.z)):j(N.x,N.y,f/c*Y)}for(let Y=x-1;Y>=0;Y--){let ot=Y/x,N=d*Math.cos(ot*Math.PI/2),dt=p*Math.sin(ot*Math.PI/2)+g;for(let st=0,It=P.length;st<It;st++){let xt=F(P[st],X[st],dt);j(xt.x,xt.y,f+N)}for(let st=0,It=E.length;st<It;st++){let xt=E[st];nt=J[st];for(let Bt=0,At=xt.length;Bt<At;Bt++){let D=F(xt[Bt],nt[Bt],dt);y?j(D.x,D.y+v[c-1].y,v[c-1].x+N):j(D.x,D.y,f+N)}}}V(),$();function V(){let Y=s.length/3;if(u){let ot=0,N=L*ot;for(let dt=0;dt<k;dt++){let st=C[dt];pt(st[2]+N,st[1]+N,st[0]+N)}ot=c+x*2,N=L*ot;for(let dt=0;dt<k;dt++){let st=C[dt];pt(st[0]+N,st[1]+N,st[2]+N)}}else{for(let ot=0;ot<k;ot++){let N=C[ot];pt(N[2],N[1],N[0])}for(let ot=0;ot<k;ot++){let N=C[ot];pt(N[0]+L*c,N[1]+L*c,N[2]+L*c)}}i.addGroup(Y,s.length/3-Y,0)}function $(){let Y=s.length/3,ot=0;at(P,ot),ot+=P.length;for(let N=0,dt=E.length;N<dt;N++){let st=E[N];at(st,ot),ot+=st.length}i.addGroup(Y,s.length/3-Y,1)}function at(Y,ot){let N=Y.length;for(;--N>=0;){let dt=N,st=N-1;st<0&&(st=Y.length-1);for(let It=0,xt=c+x*2;It<xt;It++){let Bt=L*It,At=L*(It+1),D=ot+dt+Bt,I=ot+st+Bt,K=ot+st+At,ct=ot+dt+At;Q(D,I,K,ct)}}}function j(Y,ot,N){l.push(Y),l.push(ot),l.push(N)}function pt(Y,ot,N){rt(Y),rt(ot),rt(N);let dt=s.length/3,st=_.generateTopUV(i,s,dt-3,dt-2,dt-1);lt(st[0]),lt(st[1]),lt(st[2])}function Q(Y,ot,N,dt){rt(Y),rt(ot),rt(dt),rt(ot),rt(N),rt(dt);let st=s.length/3,It=_.generateSideWallUV(i,s,st-6,st-3,st-2,st-1);lt(It[0]),lt(It[1]),lt(It[3]),lt(It[1]),lt(It[2]),lt(It[3])}function rt(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function lt(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return fM(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bl[s.type]().fromJSON(s)),new n(i,t.options)}},uM={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],h=t[s*3],c=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(h,c)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],g=t[r*3],x=t[r*3+1],m=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new gt(o,1-l),new gt(h,1-f),new gt(u,1-p),new gt(g,1-m)]:[new gt(a,1-l),new gt(c,1-f),new gt(d,1-p),new gt(x,1-m)]}};function fM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ol=class n extends Iu{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ur=class n extends ne{constructor(t=new li([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(o,2));function h(c){let f=s.length/3,u=c.extractPoints(e),d=u.shape,p=u.holes;yi.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,m=p.length;x<m;x++){let _=p[x];yi.isClockWise(_)===!0&&(p[x]=_.reverse())}let g=yi.triangulateShape(d,p);for(let x=0,m=p.length;x<m;x++){let _=p[x];d=d.concat(_)}for(let x=0,m=d.length;x<m;x++){let _=d[x];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let x=0,m=g.length;x<m;x++){let _=g[x],v=_[0]+f,y=_[1]+f,T=_[2]+f;i.push(v,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return dM(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function dM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Hi=class n extends ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],f=new U,u=new U,d=[],p=[],g=[],x=[];for(let m=0;m<=i;m++){let _=[],v=m/i,y=0;m===0&&o===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let S=T/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),x.push(S+y,1-v),_.push(h++)}c.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let v=c[m][_+1],y=c[m][_],T=c[m+1][_],S=c[m+1][_+1];(m!==0||o>0)&&d.push(v,y,S),(m!==i-1||l<Math.PI)&&d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(g,3)),this.setAttribute("uv",new Ft(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kl=class n extends ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new U,f=new U,u=new U;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let g=p/s*r,x=d/i*Math.PI*2;f.x=(t+e*Math.cos(x))*Math.cos(g),f.y=(t+e*Math.cos(x))*Math.sin(g),f.z=e*Math.sin(x),a.push(f.x,f.y,f.z),c.x=t*Math.cos(g),c.y=t*Math.sin(g),u.subVectors(f,c).normalize(),l.push(u.x,u.y,u.z),h.push(p/s),h.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let g=(s+1)*d+p-1,x=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(g,x,_),o.push(x,m,_)}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Hl=class n extends ne{constructor(t=new Ul(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,h=new gt,c=new U,f=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Ft(f,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(d,2));function g(){for(let v=0;v<e;v++)x(v);x(r===!1?e:0),_(),m()}function x(v){c=t.getPointAt(v/e,c);let y=o.normals[v],T=o.binormals[v];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,A=Math.sin(w),b=-Math.cos(w);l.x=b*y.x+A*T.x,l.y=b*y.y+A*T.y,l.z=b*y.z+A*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let T=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),w=(s+1)*v+y,A=(s+1)*(v-1)+y;p.push(T,S,A),p.push(S,w,A)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)h.x=v/e,h.y=y/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Bl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var wn=class extends Mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nr=class extends wn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Vl=class extends Mi{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Nt(16777215),this.specular=new Nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xe=class extends Mi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ol(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function pM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Br=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lu=class extends Br{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vd,endingEnd:vd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yd:r=t,a=2*e-i;break;case _d:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:o=t,l=2*i-e;break;case _d:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),g=p*p,x=g*p,m=-u*x+2*u*g-u*p,_=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*p+1,v=(-1-d)*x+(1.5+d)*g+.5*p,y=d*x-d*g;for(let T=0;T!==a;++T)r[T]=m*o[c+T]+_*o[h+T]+v*o[l+T]+y*o[f+T];return r}},Du=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(s-e),f=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*f+o[l+u]*c;return r}},Uu=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ol(e,this.TimeBufferType),this.values=ol(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ol(t.times,Array),values:ol(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case dl:e=this.InterpolantFactoryMethodDiscrete;break;case lu:e=this.InterpolantFactoryMethodLinear;break;case qc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dl;case this.InterpolantFactoryMethodLinear:return lu;case this.InterpolantFactoryMethodSmooth:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&pM(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let g=e[f+p];if(g!==e[u+p]||g!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=lu;var Ls=class extends ci{constructor(t,e,i){super(t,e,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=dl;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Nu=class extends ci{};Nu.prototype.ValueTypeName="color";var Bu=class extends ci{};Bu.prototype.ValueTypeName="number";var Fu=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)_i.slerpFlat(r,0,o,h-a,o,h,l);return r}},Gl=class extends ci{InterpolantFactoryMethodLinear(t){return new Fu(this.times,this.values,this.getValueSize(),t)}};Gl.prototype.ValueTypeName="quaternion";Gl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ci{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=dl;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ou=class extends ci{};Ou.prototype.ValueTypeName="vector";var ku=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let d=h[f],p=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null}}},mM=new ku,Hu=class{constructor(t){this.manager=t!==void 0?t:mM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Hu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wl=class extends le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xl=class extends Wl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wh=new qt,Tp=new U,Ap=new U,Vu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lo,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tp),Ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ap),e.updateMatrixWorld(),wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Gu=class extends Vu{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yl=class extends Wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ef="\\[\\]\\.:\\/",gM=new RegExp("["+ef+"]","g"),nf="[^"+ef+"]",xM="[^"+ef.replace("\\.","")+"]",vM=/((?:WC+[\/:])*)/.source.replace("WC",nf),yM=/(WCOD+)?/.source.replace("WCOD",xM),_M=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),MM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),bM=new RegExp("^"+vM+yM+_M+MM+"$"),SM=["material","materials","bones","map"],Wu=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gM,"")}static parseTrackName(t){let e=bM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);SM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Wu;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xw=new Float32Array(1);var Ep=new U,al=new U,Tn=class{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ep.subVectors(t,this.start),al.subVectors(this.end,this.start);let i=al.dot(al),r=al.dot(Ep)/i;return e&&(r=Je(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var kr;function $p(n){if(n.length!==1521*1401)throw new Error("Invalid Hong Kong elevation grid");kr=n}function Mt(n,t){if(!kr)return 0;let e=(n+5800)*.1,i=(t+3e3)*.1,s=Math.floor(e),r=Math.floor(i);if(s<0||s>=1520||r<0||r>=1400)return 0;let o=r*1521+s,a=e-s,l=i-r,h=kr[o],c=kr[o+1521+1];if(a>=l){let u=kr[o+1];return(h+(u-h)*a+(c-u)*l)*.02}let f=kr[o+1521];return(h+(f-h)*l+(c-f)*a)*.02}var wM=[{road:"Connaught Road West",decks:[{ids:[995099194,437408674,1195057094,1195057095,1195057093,258343928,1195057097],width:10.7,clearance:9,line:[[-2434.78,2371.08],[-2425.31,2372],[-2297.51,2385.97],[-2263.54,2390.67],[-2255.13,2392.21],[-2238.36,2398.14],[-2230.86,2401.2],[-2184.18,2411.21]]},{ids:[1195057098,263962409,1195057099,1195057100],width:10.7,clearance:9,line:[[-2460.35,2325.64],[-2438.21,2324.34],[-2411.03,2325.19],[-2396.63,2326.98],[-2373.13,2331.31],[-2345.81,2338.41],[-2329.27,2344.64],[-2284.09,2362.1],[-2222.03,2385.63]]},{ids:[1475325547,1475325546,210937824,1195057096],width:7.1,clearance:6.8,line:[[-2439.07,2386.86],[-2384.31,2390.81],[-2348.13,2394.53],[-2264.92,2401.93],[-2256.74,2402.66]]}]},{road:"Robinson Road",decks:[{ids:[155738198],width:4.6,clearance:11,line:[[-1804.95,3594.4],[-1799.1,3600.79],[-1791.86,3605.17],[-1784.82,3606.86],[-1778.07,3606.04],[-1770.29,3602.35],[-1767.22,3599.98],[-1730.97,3568.04]]},{ids:[84809510],width:7,clearance:6.4,line:[[-1759.82,3580.33],[-1751.58,3576.9],[-1743.23,3571.36],[-1738.9,3566.94],[-1734.37,3559.52],[-1732,3553.43],[-1730.97,3548.22],[-1731.59,3542.9],[-1734.89,3537.04]]},{ids:[451886564,84809507],width:5.6,clearance:6.4,line:[[-1734.89,3537.04],[-1714.44,3549.54],[-1706.79,3552.99],[-1699.05,3555.88],[-1688.16,3559.14],[-1675.88,3559.53]]},{ids:[666131616],width:4.3,clearance:6.4,line:[[-1730.97,3568.04],[-1725.82,3564.72],[-1720.67,3562.51],[-1715.52,3561.4],[-1692.02,3559.46],[-1688.16,3559.14]]}]},{road:"Wong Chuk Hang Road",panels:[1207943319,376510160,1207943316]}];function TM(n,t,e){let i=[];for(let s of n)if(!s.tunnel)for(let r=1;r<s.p.length;r++){let o=s.p[r-1],a=s.p[r];if(Math.max(o[0],a[0])<t-390||Math.min(o[0],a[0])>t+390||Math.max(o[1],a[1])<e-390||Math.min(o[1],a[1])>e+390)continue;let l=a[0]-o[0],h=a[1]-o[1],c=l*l+h*h;c>.01&&i.push({a:o,dx:l,dz:h,lengthSquared:c,width:s.w||6,id:s.id})}return i}function Jp(n,t,e,i){let s=1/0;for(let{a:r,dx:o,dz:a,lengthSquared:l,width:h,id:c}of e){if(c===i)continue;let f=We.clamp(((n-r[0])*o+(t-r[1])*a)/l,0,1);s=Math.min(s,Math.hypot(n-r[0]-o*f,t-r[1]-a*f)-h/2)}return s}function jp(n){let t=[n[0]];for(let e=1;e<n.length;e++){let[i,s]=n[e-1],[r,o]=n[e],a=Math.max(1,Math.ceil(Math.hypot(r-i,o-s)/7));for(let l=1;l<=a;l++)t.push([We.lerp(i,r,l/a),We.lerp(s,o,l/a)])}return t}function AM(n,t,e){let i=jp(t.line),s=i.map(([r,o])=>Mt(r,o)+t.clearance);for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[l,h]=i[r],c=Mt((o+l)/2,(a+h)/2)+6.2;s[r-1]=Math.max(s[r-1],c),s[r]=Math.max(s[r],c)}for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[l,h]=i[r],c=l-o,f=h-a,u=Math.hypot(c,f),d=f/u,p=-c/u,g=(o+l)/2,x=(a+h)/2,m=(s[r-1]+s[r])/2,_=Math.atan2(c,f),v=s[r]-s[r-1];n.push([g,m-.72,x,t.width,1.45,u+.33,_,10591633,v]),n.push([g,m-.025,x,t.width-.2,.12,u+.25,_,6909033,v]);for(let T of[-1,1]){let S=T*(t.width/2-.21),w=g+d*S,A=x+p*S;n.push([w,m+.3,A,.42,.66,u+.38,_,11907494,v]),n.push([w,m+.7,A,.13,.12,u+.24,_,7437430,v])}if(r%5!==2)continue;let y=[0,-t.width*.27,t.width*.27];for(let T of y){let S=g+d*T,w=x+p*T;if(Jp(S,w,e)<1.9)continue;let A=Mt(S,w),b=m-1.43;if(!(b-A<2)){n.push([S,A+.22,w,2.05,.54,2.15,_,10196876,0]),n.push([S,(A+b)/2,w,1.18,b-A,1.43,_,11183770,0]),n.push([S,b-.2,w,2.65,.48,1.72,_,10393995,0]);break}}}}function EM(n,t,e){let i=jp(t.p);for(let s=1;s<i.length;s++){let[r,o]=i[s-1],[a,l]=i[s],h=a-r,c=l-o,f=Math.hypot(h,c),u=Math.atan2(h,c),d=Mt(a,l)-Mt(r,o);for(let p of[-1,1]){let g=p*(t.w/2+.24)/f,x=(r+a)/2+c*g,m=(o+l)/2-h*g;if(Jp(x,m,e,t.id)<.33)continue;let _=Mt((r+a)/2,(o+l)/2);n.push([x,_+.1,m,.32,.66,f+.04,u,9606281,d]),n.push([x,_+.91,m,.19,1.27,f+.04,u,4236907,d]),n.push([x,_+1.57,m,.19,.07,f+.04,u,2653781,d])}}}function Qp(n,t,e){let i=new Ne,s=new xe,r=new le,o=new Nt,a=new Map(t.roads.map(h=>[h.id,h])),l=[];for(let h of wM){let c=e.find(x=>x.profile.road===h.road);if(!c)continue;let{x:f,z:u}=c,d=TM(t.roads,f,u),p=[];for(let x of h.decks||[])x.ids.some(m=>a.has(m))||AM(p,x,d);for(let x of h.panels||[]){let m=a.get(x);m&&EM(p,m,d)}if(!p.length)continue;let g=new cn(i,s,p.length);g.name=h.road+" elevated structure",g.userData.solid=!0,g.receiveShadow=!0,g.visible=!1;for(let[x,[m,_,v,y,T,S,w,A,b]]of p.entries())r.position.set(m,_,v),r.rotation.set(0,w,0,"YXZ"),r.scale.set(y,T,S),r.updateMatrix(),r.matrix.elements[9]=b,g.setMatrixAt(x,r.matrix),g.setColorAt(x,o.setHex(A));g.computeBoundingSphere(),n.add(g),l.push({x:f,z:u,mesh:g})}return(h,c)=>{for(let f of l)f.mesh.visible=Math.hypot(h-f.x,c-f.z)<720}}var tc=new xe({color:7568768}),RM=new xe({color:4476240}),t0=new xe({color:7100485}),CM=[5009465,6785865,3891515].map(n=>new xe({color:n})),IM=new xe({color:6652736,side:re}),PM=new Ce({color:16769184}),ec=new Ne(1,1,1),nc=new Ke(.43,.5,1,8),zM=new Ol(1,1);function Vi(n,t,e,i,s,r=!1){let o=new Zt(e,t);return o.scale.set(...i),o.position.set(...s),r&&(o.userData.solid=!0),n.add(o),o}function LM(n,t,e){let i=document.createElement("canvas");i.width=768,i.height=256;let s=i.getContext("2d");s.fillStyle=t,s.fillRect(0,0,768,256),s.strokeStyle="#faf8ed",s.lineWidth=e==="shop"?5:9,s.strokeRect(13,13,742,230),e!=="wayfinding"&&(s.fillStyle=e==="shop"?n.accent:t,s.globalAlpha=e==="shop"?.65:1,s.fillRect(24,24,720,208),s.globalAlpha=1),s.fillStyle="#fffdf5",s.textAlign="center",s.textBaseline="middle",s.font='700 75px "PingFang HK", "Microsoft JhengHei", sans-serif',s.fillText(n.sign[0],384,89,650),s.font="600 53px Arial, sans-serif",s.fillText(n.sign[1],384,164,675),e==="gantry"&&(s.beginPath(),s.moveTo(372,200),s.lineTo(396,200),s.lineTo(396,215),s.lineTo(416,215),s.lineTo(384,237),s.lineTo(352,215),s.lineTo(372,215),s.closePath(),s.fill());let r=new Ge(i);return r.colorSpace=de,new Ce({map:r})}function e0(n,t,e,i,s,r,o){let a=e==="shop"?"#283839":e==="gantry"&&["express","coastal","mountain","industrial"].includes(t.style)?"#176449":"#15558a";Vi(n,RM,ec,[i,s,.15],[r,o,0],!0);let l=new Zt(new Ve(i,s),LM(t,a,e));l.position.set(r,o,.081),n.add(l)}function n0(n,t,e,i,s){if(!s){Vi(n,t0,nc,[.55,5.6,.55],[t,e+2.8,i],!0);for(let[a,l,h,c,f]of[[0,0,6.2,0,2.2],[1,1.35,5.25,-.7,1.65],[2,-1.4,5.35,.7,1.8]])Vi(n,CM[a],zM,[f,f*.78,f],[t+l,e+h,i+c]);return}Vi(n,t0,nc,[.38,7.2,.38],[t,e+3.6,i],!0);let r=[];for(let a=0;a<8;a++){let l=a*Math.PI/4,h=Math.cos(l),c=Math.sin(l),f=t+h*2.8,u=i+c*2.8,d=t+h*1.15,p=i+c*1.15,g=[d-c*.52,e+7.49,p+h*.52],x=[d+c*.52,e+7.49,p-h*.52];r.push(t,e+7.1,i,...g,...x,...x,...g,f,e+6.3,u)}let o=new ne;o.setAttribute("position",new Ft(r,3)),o.computeVertexNormals(),n.add(new Zt(o,IM))}function DM(n,t,e){let i=[];for(let s of n)if(!s.tunnel)for(let r=1;r<s.p.length;r++){let[o,a]=s.p[r-1],[l,h]=s.p[r];if(Math.max(o,l)<t-110||Math.min(o,l)>t+110||Math.max(a,h)<e-110||Math.min(a,h)>e+110)continue;let c=Math.hypot(l-o,h-a);c>0&&i.push({ax:o,az:a,len:c,dx:(l-o)/c,dz:(h-a)/c,r:s})}return i}function s0(n,t,e){let{ax:i,az:s,len:r,dx:o,dz:a}=n,l=Math.max(0,Math.min(r,(t-i)*o+(e-s)*a)),h=i+l*o,c=s+l*a;return{x:h,z:c,d:Math.hypot(h-t,c-e)}}function Go(n,t,e,i=n.profile.heading*Math.PI/180){let s=Math.sin(i),r=-Math.cos(i),o=n.x+s*e,a=n.z+r*e,l=1/0,h;for(let c of t){if(c.r.en!==n.profile.road)continue;let f=c.dx*s+c.dz*r;if(Math.abs(f)<.66)continue;let u=s0(c,o,a),d=u.d+5*(1-Math.abs(f));if(d>=l)continue;l=d;let p=Math.sign(f);h={...u,dx:c.dx*p,dz:c.dz*p,width:c.r.w}}return h}function Wo(n,t,e,i){let s=n.width/2+i;for(let r=s;r<=s+19;r+=1){let o=n.x-n.dz*e*r,a=n.z+n.dx*e*r;if(t.every(l=>s0(l,o,a).d>l.r.w/2+i))return{x:o,z:a,offset:e*r}}}function i0(n,t,e,i,s){let r=!s&&["market","tram","luxury"].includes(i.style),o=r?2.3:1.4,a=Wo(t,e,-1,o),l=Wo(t,e,1,o);if(!a&&!l)return;let h=new fe,c=Mt(t.x,t.z);h.position.set(t.x,c,t.z),h.rotation.y=Math.atan2(-t.dx,-t.dz),n.add(h);let f=s?[a,l].filter(Boolean):[i.road==="Tai Tam Road"?l||a:a||l],u=s?6.7:2.7;for(let d of f){let p=Mt(d.x,d.z)-c-.15,g=u-p,x=s?.44:.18;Vi(h,tc,nc,[x,g,x],[d.offset,p+g/2,0],!0)}if(s){let d=Math.min(a?.offset??0,l?.offset??0),p=Math.max(a?.offset??0,l?.offset??0);Vi(h,tc,ec,[p-d+.38,.34,.35],[(d+p)/2,u,0],!0),e0(h,i,"gantry",Math.min(8.1,Math.max(4.6,t.width*.72)),2,0,u+.67)}else e0(h,i,r?"shop":"wayfinding",r?3.6:3.1,1.22,f[0].offset,u+.47)}function r0(n,t,e){let i=[];for(let s of e){let{x:r,z:o,profile:a}=s,l=DM(t.roads,r,o),h=new fe;h.visible=!1,n.add(h),i.push({x:r,z:o,group:h});let c=a.has("gantry");for(let u of c?[27,8,15]:[15,8,24]){let d=Go(s,l,u);if(!(!d||d.d>14)&&(i0(h,d,l,a,c),h.children.length))break}if(!h.children.length){let u=Go(s,l,12,s.e.ang);u&&i0(h,u,l,a,c)}let f=a.has("palms");if(a.road==="Tai Tam Road")for(let u of[-1,1])for(let d=0;d<12;d++){let p=Go(s,l,d*1.4-11);if(!p)continue;let g=Wo(p,l,u,3+Math.sin(d)*1.4);g&&n0(h,g.x,Mt(g.x,g.z),g.z,!1)}else if(f||a.has("trees"))for(let[u,d]of[[22,-1],[34,1],[51,-1]]){let p=Go(s,l,u);if(!p||p.d>15)continue;let g=Wo(p,l,d,2.7);g&&n0(h,g.x,Mt(g.x,g.z),g.z,f)}if(a.has("masts"))for(let u of[20,46]){let d=Go(s,l,u);if(!d||d.d>15)continue;let p=Wo(d,l,1,1.6);if(!p)continue;let g=Mt(p.x,p.z);Vi(h,tc,nc,[.32,9.8,.32],[p.x,g+4.9,p.z],!0);let x=Vi(h,tc,ec,[1.55,.15,.2],[p.x,g+9.65,p.z]);x.rotation.y=Math.atan2(-d.dx,-d.dz),Vi(h,PM,ec,[.3,.08,.29],[p.x+d.dz*.65,g+9.56,p.z-d.dx*.65])}}return n.updateMatrixWorld(!0),(s,r)=>{for(let o of i)o.group.visible=(o.x-s)**2+(o.z-r)**2<280**2}}var o0=Math.pow(2,-24),ic=Symbol("SKIP_GENERATION");function UM(n){return n.index?n.index.count:n.attributes.position.count}function bi(n){return UM(n)/3}function NM(n,t=ArrayBuffer){return n>65535?new Uint32Array(new t(4*n)):new Uint16Array(new t(2*n))}function a0(n,t){if(!n.index){let e=n.attributes.position.count,i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=NM(e,i);n.setIndex(new Re(s,1));for(let r=0;r<e;r++)s[r]=r}}function sf(n,t){let e=bi(n),i=t||n.drawRange,s=i.start/3,r=(i.start+i.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function rf(n,t){if(!n.groups||!n.groups.length)return sf(n,t);let e=[],i=new Set,s=t||n.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let l of n.groups){let h=l.start/3,c=(l.start+l.count)/3;i.add(Math.max(r,h)),i.add(Math.min(o,c))}let a=Array.from(i.values()).sort((l,h)=>l-h);for(let l=0;l<a.length-1;l++){let h=a[l],c=a[l+1];e.push({offset:Math.floor(h),count:Math.floor(c-h)})}return e}function l0(n,t){let e=bi(n),i=rf(n,t).sort((o,a)=>o.offset-a.offset),s=i[i.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return i.forEach(({count:o})=>r+=o),e!==r}function sc(n,t,e,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,h=-1/0,c=-1/0,f=1/0,u=1/0,d=1/0,p=-1/0,g=-1/0,x=-1/0;for(let m=t*6,_=(t+e)*6;m<_;m+=6){let v=n[m+0],y=n[m+1],T=v-y,S=v+y;T<r&&(r=T),S>l&&(l=S),v<f&&(f=v),v>p&&(p=v);let w=n[m+2],A=n[m+3],b=w-A,M=w+A;b<o&&(o=b),M>h&&(h=M),w<u&&(u=w),w>g&&(g=w);let E=n[m+4],R=n[m+5],C=E-R,P=E+R;C<a&&(a=C),P>c&&(c=P),E<d&&(d=E),E>x&&(x=E)}i[0]=r,i[1]=o,i[2]=a,i[3]=l,i[4]=h,i[5]=c,s[0]=f,s[1]=u,s[2]=d,s[3]=p,s[4]=g,s[5]=x}function c0(n,t=null,e=null,i=null){let s=n.attributes.position,r=n.index?n.index.array:null,o=bi(n),a=s.normalized,l;t===null?(l=new Float32Array(o*6),e=0,i=o):(l=t,e=e||0,i=i||o);let h=s.array,c=s.offset||0,f=3;s.isInterleavedBufferAttribute&&(f=s.data.stride);let u=["getX","getY","getZ"];for(let d=e;d<e+i;d++){let p=d*3,g=d*6,x=p+0,m=p+1,_=p+2;r&&(x=r[x],m=r[m],_=r[_]),a||(x=x*f+c,m=m*f+c,_=_*f+c);for(let v=0;v<3;v++){let y,T,S;a?(y=s[u[v]](x),T=s[u[v]](m),S=s[u[v]](_)):(y=h[x+v],T=h[m+v],S=h[_+v]);let w=y;T<w&&(w=T),S<w&&(w=S);let A=y;T>A&&(A=T),S>A&&(A=S);let b=(A-w)/2,M=v*2;l[g+M+0]=w+b,l[g+M+1]=b+(Math.abs(w)+b)*o0}}return l}function Me(n,t,e){return e.min.x=t[n],e.min.y=t[n+1],e.min.z=t[n+2],e.max.x=t[n+3],e.max.y=t[n+4],e.max.z=t[n+5],e}function of(n){let t=-1,e=-1/0;for(let i=0;i<3;i++){let s=n[i+3]-n[i];s>e&&(e=s,t=i)}return t}function af(n,t){t.set(n)}function lf(n,t,e){let i,s;for(let r=0;r<3;r++){let o=r+3;i=n[r],s=t[r],e[r]=i<s?i:s,i=n[o],s=t[o],e[o]=i>s?i:s}}function Xo(n,t,e){for(let i=0;i<3;i++){let s=t[n+2*i],r=t[n+2*i+1],o=s-r,a=s+r;o<e[i]&&(e[i]=o),a>e[i+3]&&(e[i+3]=a)}}function Hr(n){let t=n[3]-n[0],e=n[4]-n[1],i=n[5]-n[2];return 2*(t*e+e*i+i*t)}var Gi=32,FM=(n,t)=>n.candidate-t.candidate,ds=new Array(Gi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),rc=new Float32Array(6);function f0(n,t,e,i,s,r){let o=-1,a=0;if(r===0)o=of(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=of(n),o!==-1&&(a=OM(e,i,s,o));else if(r===2){let l=Hr(n),h=1.25*s,c=i*6,f=(i+s)*6;for(let u=0;u<3;u++){let d=t[u],x=(t[u+3]-d)/Gi;if(s<Gi/4){let m=[...ds];m.length=s;let _=0;for(let y=c;y<f;y+=6,_++){let T=m[_];T.candidate=e[y+2*u],T.count=0;let{bounds:S,leftCacheBounds:w,rightCacheBounds:A}=T;for(let b=0;b<3;b++)A[b]=1/0,A[b+3]=-1/0,w[b]=1/0,w[b+3]=-1/0,S[b]=1/0,S[b+3]=-1/0;Xo(y,e,S)}m.sort(FM);let v=s;for(let y=0;y<v;y++){let T=m[y];for(;y+1<v&&m[y+1].candidate===T.candidate;)m.splice(y+1,1),v--}for(let y=c;y<f;y+=6){let T=e[y+2*u];for(let S=0;S<v;S++){let w=m[S];T>=w.candidate?Xo(y,e,w.rightCacheBounds):(Xo(y,e,w.leftCacheBounds),w.count++)}}for(let y=0;y<v;y++){let T=m[y],S=T.count,w=s-T.count,A=T.leftCacheBounds,b=T.rightCacheBounds,M=0;S!==0&&(M=Hr(A)/l);let E=0;w!==0&&(E=Hr(b)/l);let R=1+1.25*(M*S+E*w);R<h&&(o=u,h=R,a=T.candidate)}}else{for(let v=0;v<Gi;v++){let y=ds[v];y.count=0,y.candidate=d+x+v*x;let T=y.bounds;for(let S=0;S<3;S++)T[S]=1/0,T[S+3]=-1/0}for(let v=c;v<f;v+=6){let S=~~((e[v+2*u]-d)/x);S>=Gi&&(S=Gi-1);let w=ds[S];w.count++,Xo(v,e,w.bounds)}let m=ds[Gi-1];af(m.bounds,m.rightCacheBounds);for(let v=Gi-2;v>=0;v--){let y=ds[v],T=ds[v+1];lf(y.bounds,T.rightCacheBounds,y.rightCacheBounds)}let _=0;for(let v=0;v<Gi-1;v++){let y=ds[v],T=y.count,S=y.bounds,A=ds[v+1].rightCacheBounds;T!==0&&(_===0?af(S,rc):lf(S,rc,rc)),_+=T;let b=0,M=0;_!==0&&(b=Hr(rc)/l);let E=s-_;E!==0&&(M=Hr(A)/l);let R=1+1.25*(b*_+M*E);R<h&&(o=u,h=R,a=y.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function OM(n,t,e,i){let s=0;for(let r=t,o=t+e;r<o;r++)s+=n[r*6+i*2];return s/e}var Vr=class{constructor(){this.boundingData=new Float32Array(6)}};function d0(n,t,e,i,s,r){let o=i,a=i+s-1,l=r.pos,h=r.axis*2;for(;;){for(;o<=a&&e[o*6+h]<l;)o++;for(;o<=a&&e[a*6+h]>=l;)a--;if(o<a){for(let c=0;c<3;c++){let f=t[o*3+c];t[o*3+c]=t[a*3+c],t[a*3+c]=f}for(let c=0;c<6;c++){let f=e[o*6+c];e[o*6+c]=e[a*6+c],e[a*6+c]=f}o++,a--}else return o}}function p0(n,t,e,i,s,r){let o=i,a=i+s-1,l=r.pos,h=r.axis*2;for(;;){for(;o<=a&&e[o*6+h]<l;)o++;for(;o<=a&&e[a*6+h]>=l;)a--;if(o<a){let c=n[o];n[o]=n[a],n[a]=c;for(let f=0;f<6;f++){let u=e[o*6+f];e[o*6+f]=e[a*6+f],e[a*6+f]=u}o++,a--}else return o}}function Be(n,t){return t[n+15]===65535}function Xe(n,t){return t[n+6]}function $e(n,t){return t[n+14]}function rn(n){return n+8}function on(n,t){return t[n+6]}function oc(n,t){return t[n+7]}var m0,Yo,ac,g0,kM=Math.pow(2,32);function lc(n){return"count"in n?1:1+lc(n.left)+lc(n.right)}function x0(n,t,e){return m0=new Float32Array(e),Yo=new Uint32Array(e),ac=new Uint16Array(e),g0=new Uint8Array(e),cf(n,t)}function cf(n,t){let e=n/4,i=n/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)m0[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;g0.set(new Uint8Array(o),n);for(let a=n,l=n+o.byteLength;a<l;a+=32){let h=a/2;Be(h,ac)||(Yo[a/4+6]+=e)}return n+o.byteLength}else{let o=t.offset,a=t.count;return Yo[e+6]=o,ac[i+14]=a,ac[i+15]=65535,n+32}else{let o=t.left,a=t.right,l=t.splitAxis,h;if(h=cf(n+32,o),h/4>kM)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Yo[e+6]=h/4,h=cf(h,a),Yo[e+7]=l,h}}function HM(n,t){let e=(n.index?n.index.count:n.attributes.position.count)/3,i=e>2**16,s=i?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=i?new Uint32Array(r):new Uint16Array(r);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function VM(n,t,e,i,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:l,onProgress:h,indirect:c}=s,f=n._indirectBuffer,u=n.geometry,d=u.index?u.index.array:null,p=c?p0:d0,g=bi(u),x=new Float32Array(6),m=!1,_=new Vr;return sc(t,e,i,_.boundingData,x),y(_,e,i,x),_;function v(T){h&&h(T/g)}function y(T,S,w,A=null,b=0){if(!m&&b>=r&&(m=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(u))),w<=a||b>=r)return v(S+w),T.offset=S,T.count=w,T;let M=f0(T.boundingData,A,t,S,w,l);if(M.axis===-1)return v(S+w),T.offset=S,T.count=w,T;let E=p(f,d,t,S,w,M);if(E===S||E===S+w)v(S+w),T.offset=S,T.count=w;else{T.splitAxis=M.axis;let R=new Vr,C=S,P=E-S;T.left=R,sc(t,C,P,R.boundingData,x),y(R,C,P,x,b+1);let F=new Vr,L=E,k=w-P;T.right=F,sc(t,L,k,F.boundingData,x),y(F,L,k,x,b+1)}return T}}function v0(n,t){let e=n.geometry;t.indirect&&(n._indirectBuffer=HM(e,t.useSharedArrayBuffer),l0(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),n._indirectBuffer||a0(e,t);let i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=c0(e),r=t.indirect?sf(e,t.range):rf(e,t.range);n._roots=r.map(o=>{let a=VM(n,s,o.offset,o.count,t),l=lc(a),h=new i(32*l);return x0(0,a,h),h})}var An=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let i=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let l=t[r][e];i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}setFromPoints(t,e){let i=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],l=t.dot(a);i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};An.prototype.setFromBox=(function(){let n=new U;return function(e,i){let s=i.min,r=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let c=0;c<=1;c++){n.x=s.x*l+r.x*(1-l),n.y=s.y*h+r.y*(1-h),n.z=s.z*c+r.z*(1-c);let f=e.dot(n);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var S3=(function(){let n=new An;return function(e,i){let s=e.points,r=e.satAxes,o=e.satBounds,a=i.points,l=i.satAxes,h=i.satBounds;for(let c=0;c<3;c++){let f=o[c],u=r[c];if(n.setFromPoints(u,a),f.isSeparated(n))return!1}for(let c=0;c<3;c++){let f=h[c],u=l[c];if(n.setFromPoints(u,s),f.isSeparated(n))return!1}}})();var GM=(function(){let n=new U,t=new U,e=new U;return function(s,r,o){let a=s.start,l=n,h=r.start,c=t;e.subVectors(a,h),n.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let f=e.dot(c),u=c.dot(l),d=c.dot(c),p=e.dot(l),x=l.dot(l)*d-u*u,m,_;x!==0?m=(f*u-p*d)/x:m=0,_=(f+m*u)/d,o.x=m,o.y=_}})(),Zo=(function(){let n=new gt,t=new U,e=new U;return function(s,r,o,a){GM(s,r,n);let l=n.x,h=n.y;if(l>=0&&l<=1&&h>=0&&h<=1){s.at(l,o),r.at(h,a);return}else if(l>=0&&l<=1){h<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(h>=0&&h<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let c;l<0?c=s.start:c=s.end;let f;h<0?f=r.start:f=r.end;let u=t,d=e;if(s.closestPointToPoint(f,!0,t),r.closestPointToPoint(c,!0,e),u.distanceToSquared(f)<=d.distanceToSquared(c)){o.copy(u),a.copy(f);return}else{o.copy(c),a.copy(d);return}}}})(),y0=(function(){let n=new U,t=new U,e=new Un,i=new Tn;return function(r,o){let{radius:a,center:l}=r,{a:h,b:c,c:f}=o;if(i.start=h,i.end=c,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=h,i.end=f,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=c,i.end=f,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let g=o.getPlane(e);if(Math.abs(g.distanceToPoint(l))<=a){let m=g.projectPoint(l,t);if(o.containsPoint(m))return!0}return!1}})();var WM=1e-15;function hf(n){return Math.abs(n)<WM}var tn=class extends vn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new U),this.satBounds=new Array(4).fill().map(()=>new An),this.points=[this.a,this.b,this.c],this.sphere=new Xn,this.plane=new Un,this.needsUpdate=!0}intersectsSphere(t){return y0(t,this)}update(){let t=this.a,e=this.b,i=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let h=r[1],c=o[1];h.subVectors(t,e),c.setFromPoints(h,s);let f=r[2],u=o[2];f.subVectors(e,i),u.setFromPoints(f,s);let d=r[3],p=o[3];d.subVectors(i,t),p.setFromPoints(d,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};tn.prototype.closestPointToSegment=(function(){let n=new U,t=new U,e=new Tn;return function(s,r=null,o=null){let{start:a,end:l}=s,h=this.points,c,f=1/0;for(let u=0;u<3;u++){let d=(u+1)%3;e.start.copy(h[u]),e.end.copy(h[d]),Zo(e,s,n,t),c=n.distanceToSquared(t),c<f&&(f=c,r&&r.copy(n),o&&o.copy(t))}return this.closestPointToPoint(a,n),c=a.distanceToSquared(n),c<f&&(f=c,r&&r.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),c=l.distanceToSquared(n),c<f&&(f=c,r&&r.copy(n),o&&o.copy(l)),Math.sqrt(f)}})();tn.prototype.intersectsTriangle=(function(){let n=new tn,t=new Array(3),e=new Array(3),i=new An,s=new An,r=new U,o=new U,a=new U,l=new U,h=new U,c=new Tn,f=new Tn,u=new Tn,d=new U;function p(g,x,m){let _=g.points,v=0,y=-1;for(let T=0;T<3;T++){let{start:S,end:w}=c;S.copy(_[T]),w.copy(_[(T+1)%3]),c.delta(o);let A=hf(x.distanceToPoint(S));if(hf(x.normal.dot(o))&&A){m.copy(c),v=2;break}let b=x.intersectLine(c,d);if(!b&&A&&d.copy(S),(b||A)&&!hf(d.distanceTo(w))){if(v<=1)(v===1?m.start:m.end).copy(d),A&&(y=v);else if(v>=2){(y===1?m.start:m.end).copy(d),v=2;break}if(v++,v===2&&y===-1)break}}return v}return function(x,m=null,_=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(n.copy(x),n.update(),x=n);let v=this.plane,y=x.plane;if(Math.abs(v.normal.dot(y.normal))>1-1e-10){let T=this.satBounds,S=this.satAxes;e[0]=x.a,e[1]=x.b,e[2]=x.c;for(let b=0;b<4;b++){let M=T[b],E=S[b];if(i.setFromPoints(E,e),M.isSeparated(i))return!1}let w=x.satBounds,A=x.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let b=0;b<4;b++){let M=w[b],E=A[b];if(i.setFromPoints(E,t),M.isSeparated(i))return!1}for(let b=0;b<4;b++){let M=S[b];for(let E=0;E<4;E++){let R=A[E];if(r.crossVectors(M,R),i.setFromPoints(r,t),s.setFromPoints(r,e),i.isSeparated(s))return!1}}return m&&(_||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),m.start.set(0,0,0),m.end.set(0,0,0)),!0}else{let T=p(this,y,f);if(T===1&&x.containsPoint(f.end))return m&&(m.start.copy(f.end),m.end.copy(f.end)),!0;if(T!==2)return!1;let S=p(x,v,u);if(S===1&&this.containsPoint(u.end))return m&&(m.start.copy(u.end),m.end.copy(u.end)),!0;if(S!==2)return!1;if(f.delta(a),u.delta(l),a.dot(l)<0){let C=u.start;u.start=u.end,u.end=C}let w=f.start.dot(a),A=f.end.dot(a),b=u.start.dot(a),M=u.end.dot(a),E=A<b,R=w<M;return w!==M&&b!==A&&E===R?!1:(m&&(h.subVectors(f.start,u.start),h.dot(a)>0?m.start.copy(f.start):m.start.copy(u.start),h.subVectors(f.end,u.end),h.dot(a)<0?m.end.copy(f.end):m.end.copy(u.end)),!0)}}})();tn.prototype.distanceToPoint=(function(){let n=new U;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}})();tn.prototype.distanceToTriangle=(function(){let n=new U,t=new U,e=["a","b","c"],i=new Tn,s=new Tn;return function(o,a=null,l=null){let h=a||l?i:null;if(this.intersectsTriangle(o,h))return(a||l)&&(a&&h.getCenter(a),l&&h.getCenter(l)),0;let c=1/0;for(let f=0;f<3;f++){let u,d=e[f],p=o[d];this.closestPointToPoint(p,n),u=p.distanceToSquared(n),u<c&&(c=u,a&&a.copy(n),l&&l.copy(p));let g=this[d];o.closestPointToPoint(g,n),u=g.distanceToSquared(n),u<c&&(c=u,a&&a.copy(g),l&&l.copy(n))}for(let f=0;f<3;f++){let u=e[f],d=e[(f+1)%3];i.set(this[u],this[d]);for(let p=0;p<3;p++){let g=e[p],x=e[(p+1)%3];s.set(o[g],o[x]),Zo(i,s,n,t);let m=n.distanceToSquared(t);m<c&&(c=m,a&&a.copy(n),l&&l.copy(t))}}return Math.sqrt(c)}})();var ke=class{constructor(t,e,i){this.isOrientedBox=!0,this.min=new U,this.max=new U,this.matrix=new qt,this.invMatrix=new qt,this.points=new Array(8).fill().map(()=>new U),this.satAxes=new Array(3).fill().map(()=>new U),this.satBounds=new Array(3).fill().map(()=>new An),this.alignedSatBounds=new Array(3).fill().map(()=>new An),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),i&&this.matrix.copy(i)}set(t,e,i){this.min.copy(t),this.max.copy(e),this.matrix.copy(i),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};ke.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,i=this.max,s=this.points;for(let h=0;h<=1;h++)for(let c=0;c<=1;c++)for(let f=0;f<=1;f++){let u=1*h|2*c|4*f,d=s[u];d.x=h?i.x:e.x,d.y=c?i.y:e.y,d.z=f?i.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let h=0;h<3;h++){let c=o[h],f=r[h],u=1<<h,d=s[u];c.subVectors(a,d),f.setFromPoints(c,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();ke.prototype.intersectsBox=(function(){let n=new An;return function(e){this.needsUpdate&&this.update();let i=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let h=o[l],c=r[l];if(n.setFromBox(h,e),c.isSeparated(n))return!1}return!0}})();ke.prototype.intersectsTriangle=(function(){let n=new tn,t=new Array(3),e=new An,i=new An,s=new U;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let u=0;u<3;u++){let d=a[u],p=l[u];if(e.setFromPoints(p,t),d.isSeparated(e))return!1}let h=o.satBounds,c=o.satAxes,f=this.points;for(let u=0;u<3;u++){let d=h[u],p=c[u];if(e.setFromPoints(p,f),d.isSeparated(e))return!1}for(let u=0;u<3;u++){let d=l[u];for(let p=0;p<4;p++){let g=c[p];if(s.crossVectors(d,g),e.setFromPoints(s,t),i.setFromPoints(s,f),e.isSeparated(i))return!1}}return!0}})();ke.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();ke.prototype.distanceToPoint=(function(){let n=new U;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}})();ke.prototype.distanceToBox=(function(){let n=["x","y","z"],t=new Array(12).fill().map(()=>new Tn),e=new Array(12).fill().map(()=>new Tn),i=new U,s=new U;return function(o,a=0,l=null,h=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||h)&&(o.getCenter(s),this.closestPointToPoint(s,i),o.closestPointToPoint(i,s),l&&l.copy(i),h&&h.copy(s)),0;let c=a*a,f=o.min,u=o.max,d=this.points,p=1/0;for(let x=0;x<8;x++){let m=d[x];s.copy(m).clamp(f,u);let _=m.distanceToSquared(s);if(_<p&&(p=_,l&&l.copy(m),h&&h.copy(s),_<c))return Math.sqrt(_)}let g=0;for(let x=0;x<3;x++)for(let m=0;m<=1;m++)for(let _=0;_<=1;_++){let v=(x+1)%3,y=(x+2)%3,T=m<<v|_<<y,S=1<<x|m<<v|_<<y,w=d[T],A=d[S];t[g].set(w,A);let M=n[x],E=n[v],R=n[y],C=e[g],P=C.start,F=C.end;P[M]=f[M],P[E]=m?f[E]:u[E],P[R]=_?f[R]:u[E],F[M]=u[M],F[E]=m?f[E]:u[E],F[R]=_?f[R]:u[E],g++}for(let x=0;x<=1;x++)for(let m=0;m<=1;m++)for(let _=0;_<=1;_++){s.x=x?u.x:f.x,s.y=m?u.y:f.y,s.z=_?u.z:f.z,this.closestPointToPoint(s,i);let v=s.distanceToSquared(i);if(v<p&&(p=v,l&&l.copy(i),h&&h.copy(s),v<c))return Math.sqrt(v)}for(let x=0;x<12;x++){let m=t[x];for(let _=0;_<12;_++){let v=e[_];Zo(m,v,i,s);let y=i.distanceToSquared(s);if(y<p&&(p=y,l&&l.copy(i),h&&h.copy(s),y<c))return Math.sqrt(y)}}return Math.sqrt(p)}})();var ps=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var uf=class extends ps{constructor(){super(()=>new tn)}},yn=new uf;var ff=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=i=>{e&&t.push(e),e=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},ce=new ff;var ms,Wr,Gr=[],hc=new ps(()=>new we);function _0(n,t,e,i,s,r){ms=hc.getPrimitive(),Wr=hc.getPrimitive(),Gr.push(ms,Wr),ce.setBuffer(n._roots[t]);let o=df(0,n.geometry,e,i,s,r);ce.clearBuffer(),hc.releasePrimitive(ms),hc.releasePrimitive(Wr),Gr.pop(),Gr.pop();let a=Gr.length;return a>0&&(Wr=Gr[a-1],ms=Gr[a-2]),o}function df(n,t,e,i,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:h}=ce,c=n*2;if(Be(c,l)){let u=Xe(n,h),d=$e(c,l);return Me(n,a,ms),i(u,d,!1,o,r+n,ms)}else{let M=function(R){let{uint16Array:C,uint32Array:P}=ce,F=R*2;for(;!Be(F,C);)R=rn(R),F=R*2;return Xe(R,P)},E=function(R){let{uint16Array:C,uint32Array:P}=ce,F=R*2;for(;!Be(F,C);)R=on(R,P),F=R*2;return Xe(R,P)+$e(F,C)},u=rn(n),d=on(n,h),p=u,g=d,x,m,_,v;if(s&&(_=ms,v=Wr,Me(p,a,_),Me(g,a,v),x=s(_),m=s(v),m<x)){p=d,g=u;let R=x;x=m,m=R,_=v}_||(_=ms,Me(p,a,_));let y=Be(p*2,l),T=e(_,y,x,o+1,r+p),S;if(T===2){let R=M(p),P=E(p)-R;S=i(R,P,!0,o+1,r+p,_)}else S=T&&df(p,t,e,i,s,r,o+1);if(S)return!0;v=Wr,Me(g,a,v);let w=Be(g*2,l),A=e(v,w,m,o+1,r+g),b;if(A===2){let R=M(g),P=E(g)-R;b=i(R,P,!0,o+1,r+g,v)}else b=A&&df(g,t,e,i,s,r,o+1);return!!b}}var Ko=new U,mf=new U;function M0(n,t,e={},i=0,s=1/0){let r=i*i,o=s*s,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:c=>(Ko.copy(t).clamp(c.min,c.max),Ko.distanceToSquared(t)),intersectsBounds:(c,f,u)=>u<a&&u<o,intersectsTriangle:(c,f)=>{c.closestPointToPoint(t,Ko);let u=t.distanceToSquared(Ko);return u<a&&(mf.copy(Ko),a=u,l=f),u<r}}),a===1/0)return null;let h=Math.sqrt(a);return e.point?e.point.copy(mf):e.point=mf.clone(),e.distance=h,e.faceIndex=l,e}var qM=parseInt("170")>=169,Ns=new U,Bs=new U,Fs=new U,uc=new gt,fc=new gt,dc=new gt,b0=new U,S0=new U,w0=new U,$o=new U;function ZM(n,t,e,i,s,r,o,a){let l;if(r===sn?l=n.intersectTriangle(i,e,t,!0,s):l=n.intersectTriangle(t,e,i,r!==re,s),l===null)return null;let h=n.origin.distanceTo(s);return h<o||h>a?null:{distance:h,point:s.clone()}}function KM(n,t,e,i,s,r,o,a,l,h,c){Ns.fromBufferAttribute(t,r),Bs.fromBufferAttribute(t,o),Fs.fromBufferAttribute(t,a);let f=ZM(n,Ns,Bs,Fs,$o,l,h,c);if(f){let u=new U;vn.getBarycoord($o,Ns,Bs,Fs,u),i&&(uc.fromBufferAttribute(i,r),fc.fromBufferAttribute(i,o),dc.fromBufferAttribute(i,a),f.uv=vn.getInterpolation($o,Ns,Bs,Fs,uc,fc,dc,new gt)),s&&(uc.fromBufferAttribute(s,r),fc.fromBufferAttribute(s,o),dc.fromBufferAttribute(s,a),f.uv1=vn.getInterpolation($o,Ns,Bs,Fs,uc,fc,dc,new gt)),e&&(b0.fromBufferAttribute(e,r),S0.fromBufferAttribute(e,o),w0.fromBufferAttribute(e,a),f.normal=vn.getInterpolation($o,Ns,Bs,Fs,b0,S0,w0,new U),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:r,b:o,c:a,normal:new U,materialIndex:0};vn.getNormal(Ns,Bs,Fs,d.normal),f.face=d,f.faceIndex=r,qM&&(f.barycoord=u)}return f}function Xr(n,t,e,i,s,r,o){let a=i*3,l=a+0,h=a+1,c=a+2,f=n.index;n.index&&(l=f.getX(l),h=f.getX(h),c=f.getX(c));let{position:u,normal:d,uv:p,uv1:g}=n.attributes,x=KM(e,u,d,p,g,l,h,c,t,r,o);return x?(x.faceIndex=i,s&&s.push(x),x):null}function be(n,t,e,i){let s=n.a,r=n.b,o=n.c,a=t,l=t+1,h=t+2;e&&(a=e.getX(a),l=e.getX(l),h=e.getX(h)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),r.x=i.getX(l),r.y=i.getY(l),r.z=i.getZ(l),o.x=i.getX(h),o.y=i.getY(h),o.z=i.getZ(h)}function T0(n,t,e,i,s,r,o,a){let{geometry:l,_indirectBuffer:h}=n;for(let c=i,f=i+s;c<f;c++)Xr(l,t,e,c,r,o,a)}function A0(n,t,e,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,h=1/0,c=null;for(let f=i,u=i+s;f<u;f++){let d;d=Xr(a,t,e,f,null,r,o),d&&d.distance<h&&(c=d,h=d.distance)}return c}function E0(n,t,e,i,s,r,o){let{geometry:a}=e,{index:l}=a,h=a.attributes.position;for(let c=n,f=t+n;c<f;c++){let u;if(u=c,be(o,u*3,l,h),o.needsUpdate=!0,i(o,u,s,r))return!0}return!1}function R0(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=n.geometry,i=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,h=0,c=n._roots;for(let u=0,d=c.length;u<d;u++)r=c[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,h),h+=r.byteLength;function f(u,d,p=!1){let g=u*2;if(a[g+15]===65535){let m=o[u+6],_=a[g+14],v=1/0,y=1/0,T=1/0,S=-1/0,w=-1/0,A=-1/0;for(let b=3*m,M=3*(m+_);b<M;b++){let E=i[b],R=s.getX(E),C=s.getY(E),P=s.getZ(E);R<v&&(v=R),R>S&&(S=R),C<y&&(y=C),C>w&&(w=C),P<T&&(T=P),P>A&&(A=P)}return l[u+0]!==v||l[u+1]!==y||l[u+2]!==T||l[u+3]!==S||l[u+4]!==w||l[u+5]!==A?(l[u+0]=v,l[u+1]=y,l[u+2]=T,l[u+3]=S,l[u+4]=w,l[u+5]=A,!0):!1}else{let m=u+8,_=o[u+6],v=m+d,y=_+d,T=p,S=!1,w=!1;t?T||(S=t.has(v),w=t.has(y),T=!S&&!w):(S=!0,w=!0);let A=T||S,b=T||w,M=!1;A&&(M=f(m,d,T));let E=!1;b&&(E=f(_,d,T));let R=M||E;if(R)for(let C=0;C<3;C++){let P=m+C,F=_+C,L=l[P],k=l[P+3],O=l[F],X=l[F+3];l[u+C]=L<O?L:O,l[u+C+3]=k>X?k:X}return R}}}function Kn(n,t,e,i,s){let r,o,a,l,h,c,f=1/e.direction.x,u=1/e.direction.y,d=1/e.direction.z,p=e.origin.x,g=e.origin.y,x=e.origin.z,m=t[n],_=t[n+3],v=t[n+1],y=t[n+3+1],T=t[n+2],S=t[n+3+2];return f>=0?(r=(m-p)*f,o=(_-p)*f):(r=(_-p)*f,o=(m-p)*f),u>=0?(a=(v-g)*u,l=(y-g)*u):(a=(y-g)*u,l=(v-g)*u),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(h=(T-x)*d,c=(S-x)*d):(h=(S-x)*d,c=(T-x)*d),r>c||h>o)?!1:((h>r||r!==r)&&(r=h),(c<o||o!==o)&&(o=c),r<=s&&o>=i)}function C0(n,t,e,i,s,r,o,a){let{geometry:l,_indirectBuffer:h}=n;for(let c=i,f=i+s;c<f;c++){let u=h?h[c]:c;Xr(l,t,e,u,r,o,a)}}function I0(n,t,e,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,h=1/0,c=null;for(let f=i,u=i+s;f<u;f++){let d;d=Xr(a,t,e,l?l[f]:f,null,r,o),d&&d.distance<h&&(c=d,h=d.distance)}return c}function P0(n,t,e,i,s,r,o){let{geometry:a}=e,{index:l}=a,h=a.attributes.position;for(let c=n,f=t+n;c<f;c++){let u;if(u=e.resolveTriangleIndex(c),be(o,u*3,l,h),o.needsUpdate=!0,i(o,u,s,r))return!0}return!1}function z0(n,t,e,i,s,r,o){ce.setBuffer(n._roots[t]),gf(0,n,e,i,s,r,o),ce.clearBuffer()}function gf(n,t,e,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:h}=ce,c=n*2;if(Be(c,l)){let u=Xe(n,h),d=$e(c,l);T0(t,e,i,u,d,s,r,o)}else{let u=rn(n);Kn(u,a,i,r,o)&&gf(u,t,e,i,s,r,o);let d=on(n,h);Kn(d,a,i,r,o)&&gf(d,t,e,i,s,r,o)}}var $M=["x","y","z"];function L0(n,t,e,i,s,r){ce.setBuffer(n._roots[t]);let o=xf(0,n,e,i,s,r);return ce.clearBuffer(),o}function xf(n,t,e,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=ce,h=n*2;if(Be(h,a)){let f=Xe(n,l),u=$e(h,a);return A0(t,e,i,f,u,s,r)}else{let f=oc(n,l),u=$M[f],p=i.direction[u]>=0,g,x;p?(g=rn(n),x=on(n,l)):(g=on(n,l),x=rn(n));let _=Kn(g,o,i,s,r)?xf(g,t,e,i,s,r):null;if(_){let T=_.point[u];if(p?T<=o[x+f]:T>=o[x+f+3])return _}let y=Kn(x,o,i,s,r)?xf(x,t,e,i,s,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var pc=new we,Yr=new tn,qr=new tn,Jo=new qt,D0=new ke,mc=new ke;function U0(n,t,e,i){ce.setBuffer(n._roots[t]);let s=vf(0,n,e,i);return ce.clearBuffer(),s}function vf(n,t,e,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ce,l=n*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),D0.set(e.boundingBox.min,e.boundingBox.max,i),s=D0),Be(l,o)){let c=t.geometry,f=c.index,u=c.attributes.position,d=e.index,p=e.attributes.position,g=Xe(n,a),x=$e(l,o);if(Jo.copy(i).invert(),e.boundsTree)return Me(n,r,mc),mc.matrix.copy(Jo),mc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>mc.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let v=g*3,y=(x+g)*3;v<y;v+=3)if(be(qr,v,f,u),qr.needsUpdate=!0,_.intersectsTriangle(qr))return!0;return!1}});for(let m=g*3,_=(x+g)*3;m<_;m+=3){be(Yr,m,f,u),Yr.a.applyMatrix4(Jo),Yr.b.applyMatrix4(Jo),Yr.c.applyMatrix4(Jo),Yr.needsUpdate=!0;for(let v=0,y=d.count;v<y;v+=3)if(be(qr,v,d,p),qr.needsUpdate=!0,Yr.intersectsTriangle(qr))return!0}}else{let c=n+8,f=a[n+6];return Me(c,r,pc),!!(s.intersectsBox(pc)&&vf(c,t,e,i,s)||(Me(f,r,pc),s.intersectsBox(pc)&&vf(f,t,e,i,s)))}}var gc=new qt,yf=new ke,jo=new ke,JM=new U,jM=new U,QM=new U,tb=new U;function N0(n,t,e,i={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),yf.set(t.boundingBox.min,t.boundingBox.max,e),yf.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,h=a.index,c=t.attributes.position,f=t.index,u=yn.getPrimitive(),d=yn.getPrimitive(),p=JM,g=jM,x=null,m=null;s&&(x=QM,m=tb);let _=1/0,v=null,y=null;return gc.copy(e).invert(),jo.matrix.copy(gc),n.shapecast({boundsTraverseOrder:T=>yf.distanceToBox(T),intersectsBounds:(T,S,w)=>w<_&&w<o?(S&&(jo.min.copy(T.min),jo.max.copy(T.max),jo.needsUpdate=!0),!0):!1,intersectsRange:(T,S)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:A=>jo.distanceToBox(A),intersectsBounds:(A,b,M)=>M<_&&M<o,intersectsRange:(A,b)=>{for(let M=A,E=A+b;M<E;M++){be(d,3*M,f,c),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let R=T,C=T+S;R<C;R++){be(u,3*R,h,l),u.needsUpdate=!0;let P=u.distanceToTriangle(d,p,x);if(P<_&&(g.copy(p),m&&m.copy(x),_=P,v=R,y=M),P<r)return!0}}}});{let w=bi(t);for(let A=0,b=w;A<b;A++){be(d,3*A,f,c),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=T,E=T+S;M<E;M++){be(u,3*M,h,l),u.needsUpdate=!0;let R=u.distanceToTriangle(d,p,x);if(R<_&&(g.copy(p),m&&m.copy(x),_=R,v=M,y=A),R<r)return!0}}}}}),yn.releasePrimitive(u),yn.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(g):i.point=g.clone(),i.distance=_,i.faceIndex=v,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(gc),g.applyMatrix4(gc),s.distance=g.sub(s.point).length(),s.faceIndex=y),i)}function B0(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=n.geometry,i=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,h=0,c=n._roots;for(let u=0,d=c.length;u<d;u++)r=c[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,h),h+=r.byteLength;function f(u,d,p=!1){let g=u*2;if(a[g+15]===65535){let m=o[u+6],_=a[g+14],v=1/0,y=1/0,T=1/0,S=-1/0,w=-1/0,A=-1/0;for(let b=m,M=m+_;b<M;b++){let E=3*n.resolveTriangleIndex(b);for(let R=0;R<3;R++){let C=E+R;C=i?i[C]:C;let P=s.getX(C),F=s.getY(C),L=s.getZ(C);P<v&&(v=P),P>S&&(S=P),F<y&&(y=F),F>w&&(w=F),L<T&&(T=L),L>A&&(A=L)}}return l[u+0]!==v||l[u+1]!==y||l[u+2]!==T||l[u+3]!==S||l[u+4]!==w||l[u+5]!==A?(l[u+0]=v,l[u+1]=y,l[u+2]=T,l[u+3]=S,l[u+4]=w,l[u+5]=A,!0):!1}else{let m=u+8,_=o[u+6],v=m+d,y=_+d,T=p,S=!1,w=!1;t?T||(S=t.has(v),w=t.has(y),T=!S&&!w):(S=!0,w=!0);let A=T||S,b=T||w,M=!1;A&&(M=f(m,d,T));let E=!1;b&&(E=f(_,d,T));let R=M||E;if(R)for(let C=0;C<3;C++){let P=m+C,F=_+C,L=l[P],k=l[P+3],O=l[F],X=l[F+3];l[u+C]=L<O?L:O,l[u+C+3]=k>X?k:X}return R}}}function F0(n,t,e,i,s,r,o){ce.setBuffer(n._roots[t]),_f(0,n,e,i,s,r,o),ce.clearBuffer()}function _f(n,t,e,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:h}=ce,c=n*2;if(Be(c,l)){let u=Xe(n,h),d=$e(c,l);C0(t,e,i,u,d,s,r,o)}else{let u=rn(n);Kn(u,a,i,r,o)&&_f(u,t,e,i,s,r,o);let d=on(n,h);Kn(d,a,i,r,o)&&_f(d,t,e,i,s,r,o)}}var eb=["x","y","z"];function O0(n,t,e,i,s,r){ce.setBuffer(n._roots[t]);let o=Mf(0,n,e,i,s,r);return ce.clearBuffer(),o}function Mf(n,t,e,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=ce,h=n*2;if(Be(h,a)){let f=Xe(n,l),u=$e(h,a);return I0(t,e,i,f,u,s,r)}else{let f=oc(n,l),u=eb[f],p=i.direction[u]>=0,g,x;p?(g=rn(n),x=on(n,l)):(g=on(n,l),x=rn(n));let _=Kn(g,o,i,s,r)?Mf(g,t,e,i,s,r):null;if(_){let T=_.point[u];if(p?T<=o[x+f]:T>=o[x+f+3])return _}let y=Kn(x,o,i,s,r)?Mf(x,t,e,i,s,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var xc=new we,Zr=new tn,Kr=new tn,Qo=new qt,k0=new ke,vc=new ke;function H0(n,t,e,i){ce.setBuffer(n._roots[t]);let s=bf(0,n,e,i);return ce.clearBuffer(),s}function bf(n,t,e,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ce,l=n*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),k0.set(e.boundingBox.min,e.boundingBox.max,i),s=k0),Be(l,o)){let c=t.geometry,f=c.index,u=c.attributes.position,d=e.index,p=e.attributes.position,g=Xe(n,a),x=$e(l,o);if(Qo.copy(i).invert(),e.boundsTree)return Me(n,r,vc),vc.matrix.copy(Qo),vc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>vc.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let v=g,y=x+g;v<y;v++)if(be(Kr,3*t.resolveTriangleIndex(v),f,u),Kr.needsUpdate=!0,_.intersectsTriangle(Kr))return!0;return!1}});for(let m=g,_=x+g;m<_;m++){let v=t.resolveTriangleIndex(m);be(Zr,3*v,f,u),Zr.a.applyMatrix4(Qo),Zr.b.applyMatrix4(Qo),Zr.c.applyMatrix4(Qo),Zr.needsUpdate=!0;for(let y=0,T=d.count;y<T;y+=3)if(be(Kr,y,d,p),Kr.needsUpdate=!0,Zr.intersectsTriangle(Kr))return!0}}else{let c=n+8,f=a[n+6];return Me(c,r,xc),!!(s.intersectsBox(xc)&&bf(c,t,e,i,s)||(Me(f,r,xc),s.intersectsBox(xc)&&bf(f,t,e,i,s)))}}var yc=new qt,Sf=new ke,ta=new ke,nb=new U,ib=new U,sb=new U,rb=new U;function V0(n,t,e,i={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Sf.set(t.boundingBox.min,t.boundingBox.max,e),Sf.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,h=a.index,c=t.attributes.position,f=t.index,u=yn.getPrimitive(),d=yn.getPrimitive(),p=nb,g=ib,x=null,m=null;s&&(x=sb,m=rb);let _=1/0,v=null,y=null;return yc.copy(e).invert(),ta.matrix.copy(yc),n.shapecast({boundsTraverseOrder:T=>Sf.distanceToBox(T),intersectsBounds:(T,S,w)=>w<_&&w<o?(S&&(ta.min.copy(T.min),ta.max.copy(T.max),ta.needsUpdate=!0),!0):!1,intersectsRange:(T,S)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:A=>ta.distanceToBox(A),intersectsBounds:(A,b,M)=>M<_&&M<o,intersectsRange:(A,b)=>{for(let M=A,E=A+b;M<E;M++){let R=w.resolveTriangleIndex(M);be(d,3*R,f,c),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let C=T,P=T+S;C<P;C++){let F=n.resolveTriangleIndex(C);be(u,3*F,h,l),u.needsUpdate=!0;let L=u.distanceToTriangle(d,p,x);if(L<_&&(g.copy(p),m&&m.copy(x),_=L,v=C,y=M),L<r)return!0}}}})}else{let w=bi(t);for(let A=0,b=w;A<b;A++){be(d,3*A,f,c),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=T,E=T+S;M<E;M++){let R=n.resolveTriangleIndex(M);be(u,3*R,h,l),u.needsUpdate=!0;let C=u.distanceToTriangle(d,p,x);if(C<_&&(g.copy(p),m&&m.copy(x),_=C,v=M,y=A),C<r)return!0}}}}}),yn.releasePrimitive(u),yn.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(g):i.point=g.clone(),i.distance=_,i.faceIndex=v,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(yc),g.applyMatrix4(yc),s.distance=g.sub(s.point).length(),s.faceIndex=y),i)}function G0(){return typeof SharedArrayBuffer<"u"}var ea=new ce.constructor,_c=new ce.constructor,gs=new ps(()=>new we),$r=new we,Jr=new we,wf=new we,Tf=new we,Af=!1;function W0(n,t,e,i){if(Af)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Af=!0;let s=n._roots,r=t._roots,o,a=0,l=0,h=new qt().copy(e).invert();for(let c=0,f=s.length;c<f;c++){ea.setBuffer(s[c]),l=0;let u=gs.getPrimitive();Me(0,ea.float32Array,u),u.applyMatrix4(h);for(let d=0,p=r.length;d<p&&(_c.setBuffer(r[d]),o=hi(0,0,e,h,i,a,l,0,0,u),_c.clearBuffer(),l+=r[d].length,!o);d++);if(gs.releasePrimitive(u),ea.clearBuffer(),a+=s[c].length,o)break}return Af=!1,o}function hi(n,t,e,i,s,r=0,o=0,a=0,l=0,h=null,c=!1){let f,u;c?(f=_c,u=ea):(f=ea,u=_c);let d=f.float32Array,p=f.uint32Array,g=f.uint16Array,x=u.float32Array,m=u.uint32Array,_=u.uint16Array,v=n*2,y=t*2,T=Be(v,g),S=Be(y,_),w=!1;if(S&&T)c?w=s(Xe(t,m),$e(t*2,_),Xe(n,p),$e(n*2,g),l,o+t,a,r+n):w=s(Xe(n,p),$e(n*2,g),Xe(t,m),$e(t*2,_),a,r+n,l,o+t);else if(S){let A=gs.getPrimitive();Me(t,x,A),A.applyMatrix4(e);let b=rn(n),M=on(n,p);Me(b,d,$r),Me(M,d,Jr);let E=A.intersectsBox($r),R=A.intersectsBox(Jr);w=E&&hi(t,b,i,e,s,o,r,l,a+1,A,!c)||R&&hi(t,M,i,e,s,o,r,l,a+1,A,!c),gs.releasePrimitive(A)}else{let A=rn(t),b=on(t,m);Me(A,x,wf),Me(b,x,Tf);let M=h.intersectsBox(wf),E=h.intersectsBox(Tf);if(M&&E)w=hi(n,A,e,i,s,r,o,a,l+1,h,c)||hi(n,b,e,i,s,r,o,a,l+1,h,c);else if(M)if(T)w=hi(n,A,e,i,s,r,o,a,l+1,h,c);else{let R=gs.getPrimitive();R.copy(wf).applyMatrix4(e);let C=rn(n),P=on(n,p);Me(C,d,$r),Me(P,d,Jr);let F=R.intersectsBox($r),L=R.intersectsBox(Jr);w=F&&hi(A,C,i,e,s,o,r,l,a+1,R,!c)||L&&hi(A,P,i,e,s,o,r,l,a+1,R,!c),gs.releasePrimitive(R)}else if(E)if(T)w=hi(n,b,e,i,s,r,o,a,l+1,h,c);else{let R=gs.getPrimitive();R.copy(Tf).applyMatrix4(e);let C=rn(n),P=on(n,p);Me(C,d,$r),Me(P,d,Jr);let F=R.intersectsBox($r),L=R.intersectsBox(Jr);w=F&&hi(b,C,i,e,s,o,r,l,a+1,R,!c)||L&&hi(b,P,i,e,s,o,r,l,a+1,R,!c),gs.releasePrimitive(R)}}return w}var Mc=new ke,X0=new we,ob={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},na=class n{static serialize(t,e={}){e={cloneBuffers:!0,...e};let i=t.geometry,s=t._roots,r=t._indirectBuffer,o=i.getIndex(),a;return e.cloneBuffers?a={roots:s.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,i={}){i={setIndex:!0,indirect:!!t.indirectBuffer,...i};let{index:s,roots:r,indirectBuffer:o}=t,a=new n(e,{...i,[ic]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){let l=e.getIndex();if(l===null){let h=new Re(t.index,1,!1);e.setIndex(h)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...ob,[ic]:!1},e),e.useSharedArrayBuffer&&!G0())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[ic]||(v0(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new we))),this.resolveTriangleIndex=e.indirect?i=>this._indirectBuffer[i]:i=>i}refit(t=null){return(this.indirect?B0:R0)(this,t)}traverse(t,e=0){let i=this._roots[e],s=new Uint32Array(i),r=new Uint16Array(i);o(0);function o(a,l=0){let h=a*2,c=r[h+15]===65535;if(c){let f=s[a+6],u=r[h+14];t(l,c,new Float32Array(i,a*4,6),f,u)}else{let f=a+32/4,u=s[a+6],d=s[a+7];t(l,c,new Float32Array(i,a*4,6),d)||(o(f,l+1),o(u,l+1))}}}raycast(t,e=ai,i=0,s=1/0){let r=this._roots,o=this.geometry,a=[],l=e.isMaterial,h=Array.isArray(e),c=o.groups,f=l?e.side:e,u=this.indirect?F0:z0;for(let d=0,p=r.length;d<p;d++){let g=h?e[c[d].materialIndex].side:f,x=a.length;if(u(this,d,g,t,a,i,s),h){let m=c[d].materialIndex;for(let _=x,v=a.length;_<v;_++)a[_].face.materialIndex=m}}return a}raycastFirst(t,e=ai,i=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,l=Array.isArray(e),h=null,c=o.groups,f=a?e.side:e,u=this.indirect?O0:L0;for(let d=0,p=r.length;d<p;d++){let g=l?e[c[d].materialIndex].side:f,x=u(this,d,g,t,i,s);x!=null&&(h==null||x.distance<h.distance)&&(h=x,l&&(x.face.materialIndex=c[d].materialIndex))}return h}intersectsGeometry(t,e){let i=!1,s=this._roots,r=this.indirect?H0:U0;for(let o=0,a=s.length;o<a&&(i=r(this,o,t,e),!i);o++);return i}shapecast(t){let e=yn.getPrimitive(),i=this.indirect?P0:E0,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let f=o;o=(u,d,p,g,x)=>f(u,d,p,g,x)?!0:i(u,d,this,a,p,g,e)}else o||(a?o=(f,u,d,p)=>i(f,u,this,a,d,p,e):o=(f,u,d)=>d);let l=!1,h=0,c=this._roots;for(let f=0,u=c.length;f<u;f++){let d=c[f];if(l=_0(this,f,r,o,s,h),l)break;h+=d.byteLength}return yn.releasePrimitive(e),l}bvhcast(t,e,i){let{intersectsRanges:s,intersectsTriangles:r}=i,o=yn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,h=this.indirect?p=>{let g=this.resolveTriangleIndex(p);be(o,g*3,a,l)}:p=>{be(o,p*3,a,l)},c=yn.getPrimitive(),f=t.geometry.index,u=t.geometry.attributes.position,d=t.indirect?p=>{let g=t.resolveTriangleIndex(p);be(c,g*3,f,u)}:p=>{be(c,p*3,f,u)};if(r){let p=(g,x,m,_,v,y,T,S)=>{for(let w=m,A=m+_;w<A;w++){d(w),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let b=g,M=g+x;b<M;b++)if(h(b),o.needsUpdate=!0,r(o,c,b,w,v,y,T,S))return!0}return!1};if(s){let g=s;s=function(x,m,_,v,y,T,S,w){return g(x,m,_,v,y,T,S,w)?!0:p(x,m,_,v,y,T,S,w)}}else s=p}return W0(this,t,e,s)}intersectsBox(t,e){return Mc.set(t.min,t.max,e),Mc.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Mc.intersectsBox(i),intersectsTriangle:i=>Mc.intersectsTriangle(i)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,i={},s={},r=0,o=1/0){return(this.indirect?V0:N0)(this,t,e,i,s,r,o)}closestPointToPoint(t,e={},i=0,s=1/0){return M0(this,t,e,i,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(i=>{Me(0,new Float32Array(i),X0),t.union(X0)}),t}};var Y0=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var q0=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var NA=`
	${Y0}
	${q0}
`;var bc=26,lb=650,Z0=-24,K0=n=>n*n*(3-2*n);function Wi(n,t){let e=t<2007,i=e?1095.89:2915.56,s=e?1:-1,r=(t-i)*s;if(r<=bc)return Mt(n,t);let o=r-bc,a=Math.min(1,o/lb);if(a===1)return Z0;let l=Math.min(12,o),h=bc+l*(1-l/24),c=K0(Math.min(1,o/55)),u=Mt(e?1092:1344,i+s*(bc+6)),d=e?.17:.5,p=c===1?u:Mt(n-(r-h)*d,i+s*h)*(1-c)+u*c;return p+(Z0-p)*K0(a)}function Sc(n,t=Mt,e=3){let i=Math.sin(n.ang)*e,s=-Math.cos(n.ang)*e;return(t(n.x+i,n.z+s)-t(n.x-i,n.z-s))/(2*e)}function Os(n,t,e){let i=e?Wi:Mt,s=Math.cos(t.ang)*.86,r=Math.sin(t.ang)*.86,o=(i(t.x+s,t.z+r)-i(t.x-s,t.z-r))/1.72,a=Sc(t,i,t.kind==="bus"?3.2:1.45),l=i(t.x,t.z)+(e?.045:0);return n.position.set(t.x,l+.017+(t.lift||0),t.z),n.rotation.set(Math.atan(a)+(t.pitch||0),-t.ang,Math.atan(o)+(t.roll||0),"YXZ"),l}function $0(n,t,e){if(!n)return 0;let i=n-9.81*t/Math.hypot(1,t)*e;return n*i>0?i:0}var ve=(n,t,e)=>Math.max(t,Math.min(n,e)),En=n=>Math.atan2(Math.sin(n),Math.cos(n)),ui=(n,t,e)=>n+(t-n)*e;function J0(n){let t=new Map,e=new Map,i=[],s=new Map;function r([g,x]){let m=g+","+x;return t.has(m)||t.set(m,{x:g,z:x,out:[]}),t.get(m)}for(let[g,x,m]of n.bans)s.has(g)||s.set(g,{no:new Set,only:new Set}),s.get(g)[m.startsWith("only")?"only":"no"].add(x);function o(g,x,m){let _=x.x-g.x,v=x.z-g.z,y=Math.hypot(_,v),T={a:g,b:x,r:m,len:y,dx:_/y,dz:v/y,ang:Math.atan2(_,-v),id:i.length};return g.out.push(T),i.push(T),T}let a=(g,x)=>Math.floor(g/40)+Math.floor(x/40)*1e3;for(let g of n.roads){let x=r(g.p[0]);for(let m of g.p.slice(1)){let _=r(m);if(x===_)continue;let v=o(x,_,g);g.one||(v.rev=o(_,x,g));for(let y=0;y<=Math.ceil(v.len/15);y++){let T=a(ui(x.x,_.x,y/Math.ceil(v.len/15)),ui(x.z,_.z,y/Math.ceil(v.len/15)));e.has(T)||e.set(T,[]);let S=e.get(T);S.at(-1)!==v&&S.push(v)}x=_}}for(let g of n.signals||[]){let x=t.get(g.join(","));x&&(x.signal=!0)}function l(g,x,m=1){let _=a(g,x),v=new Set;for(let y=-m;y<=m;y++)for(let T=-m;T<=m;T++){let S=e.get(_+y*1e3+T);if(S)for(let w of S)v.add(w)}return[...v]}function h(g,x,m,_,v=l(g,x),y=!1){let T=1/0,S;for(let w of v){if(_&&!_(w))continue;m!=null&&w.rev&&Math.cos(m-w.ang)<0&&(w=w.rev);let A=ve((g-w.a.x)*w.dx+(x-w.a.z)*w.dz,0,w.len),b=w.a.x+A*w.dx,M=w.a.z+A*w.dz,E=Math.hypot(b-g,M-x),R=E-(y?w.r.w*.5:0)+(m==null?0:1.5*(1-Math.cos(m-w.ang)));R<T&&(T=R,S={e:w,t:A,x:b,z:M,d:E})}return S}function c(g,x,m){return l(g,x).filter(_=>!m.r.tunnel&&!_.r.tunnel?!0:_.dz*m.dz<=0?!1:_.r.en==="Cross-Harbour Tunnel"&&m.r.en===_.r.en)}function f(g){if(g.options)return g.options;let x=s.get(g.r.id),m=g.b.out.filter(_=>_.b!==g.a&&!x?.no.has(_.r.id));return x?.only.size&&m.some(_=>x.only.has(_.r.id))&&(m=m.filter(_=>x.only.has(_.r.id))),g.options=m}function u(g,x){if(!g||!x)return null;let m=[],_=new Map,v=new Map;function y(S,w,A){if(_.has(S)&&_.get(S)<=w)return;_.set(S,w),v.set(S,A);let b=m.length,M={e:S,d:w,f:w+Math.hypot(x.x-S.b.x,x.z-S.b.z)};for(;b>0&&m[b-1>>1].f>M.f;)m[b]=m[b-1>>1],b=b-1>>1;m[b]=M}let T=g.e===x.e&&x.t<g.t?{...g.e}:g.e;if(y(T,g.e.len-g.t,null),!g.e.r.one){let S=g.e.b.out.find(w=>w.b===g.e.a);S&&y(S,g.t,null)}for(;m.length;){let{e:S,d:w}=m[0],A=m.pop();if(m.length){let b=0;for(;2*b+1<m.length;){let M=2*b+1;if(M+1<m.length&&m[M+1].f<m[M].f&&M++,m[M].f>=A.f)break;m[b]=m[M],b=M}m[b]=A}if(!(w>_.get(S))){if((S===x.e||!S.r.one&&S.b===x.e.a&&S.a===x.e.b)&&(v.get(S)||(S===g.e?x.t>=g.t:x.t<=g.t))){let b=[];for(let E=S;E;E=v.get(E))b.push(E);b.reverse();let M=[g,...b.slice(1).map(E=>E.a),x];return{path:b,points:M,len:M.slice(1).reduce((E,R,C)=>E+Math.hypot(R.x-M[C].x,R.z-M[C].z),0)}}for(let b of f(S))y(b,w+b.len+Math.abs(En(S.ang-b.ang))*4,S)}}return null}function d(g,x=0){let m=g.r.lanes;return g.r.one?((m-1)/2-ve(x,0,m-1))*g.r.w/m:m>1?g.r.w/Math.max(m,2)*.5:0}function p(g,x,m=d(g)){return{x:g.a.x+x*g.dx+g.dz*m,z:g.a.z+x*g.dz-g.dx*m,ang:g.ang}}return{nodes:t,links:i,around:l,driveable:c,nearest:h,options:f,route:u,pose:p,lane:d}}function em(n){if(!n.length)return null;let t=new ne;return t.setAttribute("position",new Ft(n,3)),t.computeBoundingBox(),new na(t,{maxLeafTris:5})}var $n=new U,Si=$n.clone(),wi=$n.clone(),wc=new qt,j0=wc.clone();function Tc(n,t,e,i,s,r,o,a=!1){let l=n.geometry,h=l.attributes.position,c=l.index,f=c?c.count:h.count;for(let u=0;u<f;u+=3)$n.fromBufferAttribute(h,c?c.getX(u):u).applyMatrix4(e),Si.fromBufferAttribute(h,c?c.getX(u+1):u+1).applyMatrix4(e),wi.fromBufferAttribute(h,c?c.getX(u+2):u+2).applyMatrix4(e),!(Math.min($n.x,Si.x,wi.x)>i+r||Math.max($n.x,Si.x,wi.x)<i-r||Math.min($n.z,Si.z,wi.z)>s+r||Math.max($n.z,Si.z,wi.z)<s-r||Math.min($n.y,Si.y,wi.y)>o+r||Math.max($n.y,Si.y,wi.y)<o-r)&&(a&&l.userData.rolling?.some(([d,p])=>u>=d&&u<p)||t.push($n.x,$n.y,$n.z,Si.x,Si.y,Si.z,wi.x,wi.y,wi.z))}function Q0(n){let t=[],e=n.children[0];return e.updateMatrixWorld(!0),e.traverse(i=>{i.isMesh&&Tc(i,t,i.matrix,0,0,10,0,!0)}),em(t)}var Ti=new le,cb=new Ke(1,1,1,8),tm=new qt,xs=new Xn;function hb(n,t,e,i,s,r){let o=[];return n.traverseVisible(a=>{if(!a.isMesh||!(a.userData.solid||a.userData.trunks)||r&&!a.userData.bore)return;let l=a.isInstancedMesh?a:a.geometry;if(l.boundingSphere||l.computeBoundingSphere(),a.updateWorldMatrix(!0,!1),xs.copy(l.boundingSphere).applyMatrix4(a.matrixWorld),!(Math.hypot(xs.center.x-t,xs.center.z-e)>xs.radius+s*1.42))if(a.userData.trunks)for(let[h,c,f,u,d]of a.userData.trunks)Math.hypot(t-h,e-f)>s+1||(tm.makeScale(u,d,u).setPosition(h,c+d/2,f),Tc({geometry:cb},o,tm,t,e,s,i));else if(a.isInstancedMesh)for(let h=0;h<a.count;h++)a.getMatrixAt(h,j0),wc.multiplyMatrices(a.matrixWorld,j0),a.geometry.boundingSphere||a.geometry.computeBoundingSphere(),xs.copy(a.geometry.boundingSphere).applyMatrix4(wc),!(Math.hypot(xs.center.x-t,xs.center.z-e)>xs.radius+s*1.42)&&Tc(a,o,wc,t,e,s,i);else Tc(a,o,a.matrixWorld,t,e,s,i)}),em(o)}function ub(n,t,e,i,s){let r=Math.sin(t.ang),o=Math.cos(t.ang),a=t.kind==="bus",l=a?.465:t.kind?.336:.351,h=a?1.146:t.kind?.839:.863,c=a?3.3:t.kind?1.49:1.46,f=a?-3.3:t.kind?-1.46:-1.43,u=t.patches??(t.patches=[0,0,0,0]),d=0,p=0,g=0;for(let S=0;S<4;S++){let w=S<2?c:f,A=S%2?h:-h,b=t.x+r*w+o*A,M=t.z-o*w+r*A,E=e?0:n.heightAt(b,M);E==null&&(g++,E=0),E===.145&&p++;let R=l*.55,C=l-Math.sqrt(l*l-R*R);!e&&s?E=Math.max(E,s(b,M,l),s(b+r*R,M-o*R,l)-C,s(b-r*R,M+o*R,l)-C):e||(E=Math.max(E,(n.heightAt(b+r*R,M-o*R)??0)-C,(n.heightAt(b-r*R,M+o*R)??0)-C)),d+=Math.max(0,E-u[S]),u[S]=E}let[x,m,_,v]=u,y=(x+m+_+v)/4,T=1-Math.exp(-i*32);if(t.lift=(t.lift||0)+(y-(t.lift||0))*T,t.pitch=(t.pitch||0)+((x+m-_-v)/(2*(c-f))-(t.pitch||0))*T,t.roll=(t.roll||0)+((m+v-x-_)/(4*h)-(t.roll||0))*T,!t.kind){let S=Math.abs(t.v),w=Math.min(S*.085,9.81*d/(4*Math.max(1,S)));t.v=Math.sign(t.v)*(S-w)*Math.exp(-i*p*.045),t.wet=g}return u}function nm(n,t,e){let i=new Map([["player",Q0(t)]]),s=new U,r=new Ir,o,a=1/0,l=1/0,h=!1;function c(b,M,E,R=!1){!R&&Math.hypot(b-a,M-l)<12&&E===h||(a=b,l=M,h=E,o=hb(n,b,M,(E?Wi:Mt)(b,M),35,E))}let f=new qt,u=new we,d=new tn,p,g={intersectsBounds:b=>b.intersectsTriangle(d),intersectsTriangle:b=>b.intersectsTriangle(d)},x={intersectsBounds:b=>u.intersectsBox(b),intersectsTriangle:b=>(d.a.copy(b.a).applyMatrix4(f),d.b.copy(b.b).applyMatrix4(f),d.c.copy(b.c).applyMatrix4(f),d.needsUpdate=!0,!p.geometry.boundingBox.intersectsTriangle(d)||!p.shapecast(g)?!1:(b.getNormal(s),!0))};function m(b){let M=b.kind||"player";return i.has(M)||i.set(M,Q0(b.model)),i.get(M)}let _={intersectsTriangles:(b,M)=>b.intersectsTriangle(M)};function v(b,M){let E=m(b),R=m(M);return Os(Ti,b,!!b.e?.r.tunnel),Ti.updateMatrix(),f.copy(Ti.matrix).invert(),Os(Ti,M,!!M.e?.r.tunnel),Ti.updateMatrix(),f.multiply(Ti.matrix),E.bvhcast(R,f,_)}let y={};function T(b,M,E,R,C){if(!o)return!1;let P=m(b);return P?(Object.assign(y,{x:M,z:E,ang:R,kind:b.kind,pitch:b.pitch,roll:b.roll,lift:b.lift}),Os(Ti,y,C),Ti.updateMatrix(),p=P,f.copy(Ti.matrix).invert(),u.copy(P.geometry.boundingBox).applyMatrix4(Ti.matrix),o.shapecast(x)):!1}function S(b,M,E){if(!o)return 0;let R=Mt(b,M);r.origin.set(b,R+E,M),r.direction.set(0,-1,0);let C=o.raycastFirst(r,re,0,E);return C?E-C.distance:0}function w(b,M,E,R){let C=b.x-M.x,P=b.z-M.z,F=En(b.ang-M.ang),L=Math.hypot(C,P)+Math.abs(F)*b.len/2,k=Math.max(1,Math.ceil(L/.14)),O=M.x,X=M.z,J=M.ang,nt=0;for(let vt=1;vt<=k;vt++){let B=vt/k,V=M.x+C*B,$=M.z+P*B,at=M.ang+F*B;if(!T(b,V,$,at,E)){O=V,X=$,J=at;continue}let j=s.x,pt=s.z;(Math.hypot(j,pt)<.05||Math.abs(j*C+pt*P)<1e-6)&&(j=C,pt=P);let Q=Math.hypot(j,pt)||1;j/=Q,pt/=Q,j*C+pt*P<0&&(j=-j,pt=-pt);let rt=(b.x-O)*j+(b.z-X)*pt,lt=b.x-j*rt,Y=b.z-pt*rt;T(b,lt,Y,J,E)||(O=lt,X=Y);let ot=Math.sin(J+(b.slip||0)),N=Math.cos(J+(b.slip||0)),dt=b.kind?b.vx:ot*b.v+N*b.side,st=b.kind?b.vz:-N*b.v+ot*b.side;nt=Math.max(0,dt*j+st*pt),dt-=j*nt*1.08,st-=pt*nt*1.08,b.kind?(b.vx=dt,b.vz=st,b.v=Math.hypot(dt,st)):(b.v=dt*ot-st*N,b.side=dt*N+st*ot),b.spin*=.35;break}return b.x=O,b.z=X,b.ang=J,ub(e,b,E,R,S),nt}function A(b,M,E){if(!o)return E;r.set(b,M);let R=o.raycastFirst(r,re,0,E);return R?Math.max(.55,R.distance-.22):E}return{refresh:c,move:w,blocked:T,touching:v,cameraDistance:A}}var Jn=n=>"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(n.replaceAll(" ","_")),im=[{road:"Nathan Road",url:Jn("HK MK \u65FA\u89D2 Mongkok Nathan Road near Argyle Street September 2021 SS2 02.jpg"),spot:"T.O.P, Mong Kok",x:-87.1,z:-1118.3,heading:37,pitch:19,style:"market",wall:"#d3c3a8",glass:"#35516c",accent:"#be532f",features:["billboard","hedge","lamps","bands","arcade"],sign:["\u5F4C\u6566\u9053","Nathan Road"],note:"Blue curtain-wall glazing rises over a red, rust and cream tiled retail podium with a large black display and a clipped median hedge."},{road:"Waterloo Road",url:Jn("Waterloo Road (Hong Kong).JPG"),spot:"Yau Ma Tei Fruit Market",x:-226.3,z:-282.6,heading:80,style:"market",wall:"#c3b9a9",glass:"#657675",accent:"#864036",features:["awnings","balconies","ac","barrier","shutters"],sign:["\u6CB9\u9EBB\u5730\u679C\u6B04","Yau Ma Tei Fruit Market"],note:"Low red-roofed market sheds run alongside older flats crowded with air conditioners, with tall blue-grey apartment slabs beyond."},{road:"Hung Hom Bypass",url:Jn("Hung Hom Bypass pedestrian walkway (Hong Kong).jpg"),spot:"Tsim Sha Tsui East footway",x:988.9,z:1268.1,heading:248,style:"coastal",wall:"#a79b88",glass:"#537e83",accent:"#438a91",features:["railing","stone","bands","billboard","gantry"],sign:["\u5C16\u6C99\u5480\u6771","Tsim Sha Tsui East"],note:"The footway curves along teal railings above the road, facing blue direction boards and bronze-framed hotel fa\xE7ades."},{road:"Argyle Street",url:Jn("HK MK \u65FA\u89D2 Mongkok Argyle Street near Nathan Road November 2020 SS2 05.jpg"),spot:"Mong Kok Commercial Centre at Nathan Road",x:-92.6,z:-1024.9,heading:109,style:"market",wall:"#bfb29a",glass:"#515456",accent:"#a72f3a",features:["blades","canopy","stone","scaffold","billboard"],sign:["\u65FA\u89D2\u5546\u696D\u5927\u5EC8","Mong Kok Commercial Centre"],note:"A cantilevered canopy covers stacked white bilingual tenant boards, a wine-red vertical shop sign and a beige stone entrance."},{road:"Princess Margaret Road",url:Jn("Princess Margaret Road 2023.jpg"),spot:"Hong Kong Metropolitan University",x:876.1,z:-842.6,heading:24,style:"residential",wall:"#9b8272",glass:"#556d73",accent:"#817360",features:["retaining","trees","hedge","lamps","bands"],sign:["\u9999\u6E2F\u90FD\u6703\u5927\u5B78","Hong Kong Metropolitan University"],note:"A divided concrete road bends between red-brown residential towers and a tree-covered slope above a stone retaining wall."},{road:"Prince Edward Road West",url:"https://www.discoverhongkong.com/ru/interactive-map/prince-edward-road-west.html",spot:"Flower Market shophouses at Yuen Ngai Street",x:190.3,z:-1628.3,heading:63,style:"market",wall:"#e0dfd5",glass:"#365258",accent:"#708e92",features:["arcade","balconies","bands","blades"],sign:["\u82B1\u589F","Flower Market"],note:"Long white floor bands wrap the rounded four-storey shophouse corners, above recessed shopfronts and enclosed verandahs."},{road:"Cross-Harbour Tunnel",url:Jn("HK Hung Hom \u5EB7\u838A\u9053 Hong Chong Road tunnel bus view \u9999\u6E2F\u6D77\u5E95\u96A7\u9053 Cross-Harbour Tunnel name sign Mar-2013.JPG"),spot:"Hung Hom portal",x:1082,z:1030,heading:172,style:"express",wall:"#bbb4a1",glass:"#51747b",accent:"#4e666a",features:["gantry","retaining","canopy","billboard","barrier"],sign:["\u9999\u6E2F\u6D77\u5E95\u96A7\u9053","Cross-Harbour Tunnel"],note:"A lettered concrete crossbeam spans the portal, with glazed canopy panels, suspended signal boxes and a tall billboard beside the retaining wall."},{road:"Ferry Street",url:Jn("HK \u4F50\u6566 Jordan \u6E21\u8239\u8857 Ferry Street near \u67EF\u58EB\u7538\u9053 Austin Road March 2020 SS2 02.jpg"),spot:"Ferry Point near Austin Road",x:-304.9,z:440.3,heading:15,style:"residential",wall:"#9d9e96",glass:"#535d62",accent:"#b46c37",features:["ac","canopy","blades","billboard","trees","railing"],sign:["\u6E21\u8239\u8857","Ferry Street"],note:"A white projecting sign hangs below grey apartment balconies, with a tall orange vertical banner further along the tree-lined road."},{road:"Salisbury Road",url:Jn("HK TST Salisbury Road Peninsula Hotel facade KMB bus stop sign HKCC \u9999\u6E2F\u6587\u5316\u4E2D\u5FC3 Cultural Centre.JPG"),spot:"The Peninsula opposite the Cultural Centre",x:200.3,z:1704.3,heading:315,style:"luxury",wall:"#d5d1bf",glass:"#3c545b",accent:"#418289",features:["stone","arcade","canopy","planters","bands"],sign:["\u9999\u6E2F\u534A\u5CF6\u9152\u5E97","The Peninsula Hong Kong"],note:"The pale stone hotel has deep rectangular windows, an arched ground floor and blue-green entrance canopies behind the roadside bus stop."},{road:"Lin Cheung Road",url:Jn("Hong Kong West Kowloon Station exterior\uFF08West\uFF092021 08 part2.jpg"),spot:"West Kowloon Station west entrance",x:-607,z:542.4,heading:140,style:"office",wall:"#c5c9c3",glass:"#62848b",accent:"#79913e",features:["canopy","fins","bands","planters","stone"],sign:["\u9999\u6E2F\u897F\u4E5D\u9F8D\u7AD9","Hong Kong West Kowloon Station"],note:"A sloping silver roof meets a pale glass entrance canopy beside broad stone stairs and a granite plaza with low planting beds."},{road:"Canton Road",url:Jn("HK TST \u5C16\u6C99\u5480 Tsim Sha Tsui \u5EE3\u6771\u9053 Canton Road bus stop signs near \u6D77\u6E2F\u57CE Harbour City \u4E2D\u5FC3 Centre March 2020 SS2 08.jpg"),spot:"Harbour City near Haiphong Road",x:-114.4,z:1360.3,heading:348,style:"luxury",wall:"#c5b4a2",glass:"#3d4244",accent:"#9a8351",features:["fins","bands","stone","billboard","trees"],sign:["\u6D77\u6E2F\u57CE","Harbour City"],note:"Gold cladding, perforated brown panels and pale stone form a continuous luxury storefront beneath deep horizontal upper floors."},{road:"Boundary Street",url:"https://zolimacitymag.com/boundary-street-hong-kongs-invisible-frontier/",spot:"Western terminus near Tung Chau Street",x:-959,z:-1801.1,heading:90,style:"market",wall:"#c9c0a5",glass:"#566969",accent:"#54826b",features:["balconies","ac","awnings","blades","bands"],sign:["\u754C\u9650\u8857","Boundary Street"],note:"A slim green-tiled block with red trim stands between rounded buff tenements at the entrance to a street of older shopfronts."},{road:"Jordan Road",url:"https://www.nomadicnotes.com/daxiong-hotel-hong-kong/",spot:"Nathan Road at New Lucky House",x:143,z:516.3,heading:66,style:"residential",wall:"#d3cdb7",glass:"#566667",accent:"#438a77",features:["ac","balconies","bands","blades","lamps"],sign:["\u83EF\u8C50\u5927\u5EC8","New Lucky House"],note:"Green triangular panels alternate under enclosed windows around a rounded concrete corner crowded with air conditioners."},{road:"Ma Tau Wai Road",url:Jn("HK TKW To Kwa Wan MTR Station A exit and entrance Ma Tau Wai Road n Lok Shan Road March 2025 R12S.jpg"),spot:"To Kwa Wan Station Exit A at Lok Shan Road",x:1805.1,z:-874,heading:350,style:"residential",wall:"#b9afa1",glass:"#5c6f75",accent:"#4c7e8e",features:["canopy","railing","stone","scaffold","bands"],sign:["\u571F\u74DC\u7063\u7AD9","To Kwa Wan Station"],note:"A boxy pale stone station canopy sits below pastel towers and a green-netted construction site, facing a blue mid-rise across the corner."},{road:"Chatham Road South",url:Jn("Chatham Road South near Ramada Hotel Kowloon.jpg"),spot:"Granville Road near the former Ramada",x:639.7,z:1069.9,heading:198,style:"office",wall:"#a5a49a",glass:"#4c6269",accent:"#727b4e",features:["trees","planters","lamps","bands","blades","canopy"],sign:["\u5C16\u6C99\u5480\u6771","Tsim Sha Tsui East"],note:"A green median with tall black lamps separates bus lanes, with trees on one side and gridded hotel walls and hanging shop signs on the other."},{road:"Chatham Road North",url:"https://www.explorest.com/places/hong-kong/hung-hom/fat-kwong-st-view-of-chatham-rd-north-chatham-gate",spot:"Below Fat Kwong Street bridge at Chatham Gate",x:1535,z:-.9,heading:43,style:"express",wall:"#a9aeaa",glass:"#536d70",accent:"#386886",features:["gantry","barrier","railing","balconies","bands","trees"],sign:["\u4E5D\u9F8D\u57CE","Kowloon City"],note:"Blue overhead lane boards frame a wide divided road and tall grey residential slabs with a central open slot."}];var sm=[{road:"King's Road",url:"https://commons.wikimedia.org/wiki/File:HK_North_Point_King%27s_Road_night_tram_stop_visitors_May-2014.JPG",spot:"Fortress Hill tram stop",x:2495.43,z:2307.8,heading:38,style:"tram",wall:"#736863",glass:"#374760",accent:"#4a8dc8",features:["canopy","railing","billboard","balconies","ac"],sign:["\u70AE\u53F0\u5C71","Fortress Hill"],note:"A rounded blue-lit tram shelter and red shop signs reflect in wet rails below tightly packed flats."},{road:"Chai Wan Road",photo:4,url:"https://fpf.ccidahk.gov.hk/en/location/detail.php?id=1295",spot:"Yee Tai Street footbridge",x:7137.97,z:5158.7,heading:63,style:"residential",wall:"#b19791",glass:"#657374",accent:"#57796d",features:["railing","trees","hedge","balconies","barrier"],sign:["\u6021\u6CF0\u8857","Yee Tai Street"],note:"Green footbridge beams frame a wet dual carriageway, with a clipped median and pink apartment slabs behind thick roadside trees."},{road:"Gloucester Road",photo:3,url:"https://fpf.ccidahk.gov.hk/en/location/detail.php?id=110",spot:"Wan Chai office corridor near Fleming Road",x:411.13,z:3380.5,heading:84,style:"office",wall:"#999c91",glass:"#507381",accent:"#277fa7",features:["palms","trees","gantry","hedge","railing","bands"],sign:["\u83F2\u6797\u660E\u9053","Fleming Road"],note:"A broad traffic channel runs between heavy tree cover and blue office glass, with a row of palms screening the service lanes."},{road:"Connaught Road West",url:"https://the-sun.on.cc/cnt/news/20130805/00410_030.html",spot:"Queen Street bus island",x:-2339.28,z:2387.71,heading:85,style:"express",wall:"#b3aaa1",glass:"#777e80",accent:"#b79b54",features:["barrier","planters","gantry","lamps","parapet"],sign:["\u7687\u540E\u8857","Queen Street"],note:"A deep concrete flyover shades the bus island, with sloped barriers and a narrow raised planter between the traffic lanes."},{road:"Hennessy Road",url:"https://www.travphotos.cn/travel/detail.jsp?id=52269233&kind=1964",spot:"Canal Road Flyover at Bowrington",x:1169.59,z:3394.8,heading:247,style:"market",wall:"#9a8e81",glass:"#63818e",accent:"#a84637",features:["parapet","railing","awnings","blades","bands"],sign:["\u8ED2\u5C3C\u8A69\u9053","Hennessy Road"],note:"A white arrow-shaped street sign points along the tram corridor beneath the ribbed concrete deck of the flyover."},{road:"Des Voeux Road West",url:"https://en.dayuse.com.hk/hotels/hong-kong/eco-tree-hotel",spot:"Eco Tree Hotel and Eastern Street tram stop",x:-2702.45,z:2454.43,heading:270,style:"tram",wall:"#c2a97c",glass:"#4e6877",accent:"#338064",features:["railing","billboard","awnings","bands","ac"],sign:["\u9824\u5EAD\u9152\u5E97","Eco Tree Hotel"],note:"A green-and-white tram passes a black hotel sign, sharply angled glass over the entrance and an orange shop block packed with window units."},{road:"Connaught Road Central",url:"https://commons.wikimedia.org/wiki/File:Connaught_Road_C_-_Central_(7318769180).jpg",spot:"Central underpass near Pedder Street",x:-1220.38,z:3018.3,heading:125,style:"express",wall:"#a29070",glass:"#41667a",accent:"#e0a941",features:["retaining","barrier","lamps","bands","railing"],sign:["\u7562\u6253\u8857","Pedder Street"],note:"Headlight trails follow the divided road around an amber-lit underpass, with a rounded glass tower and the Bank of China Tower behind."},{road:"Lung Wo Road",photo:1,url:"https://fpf.ccidahk.gov.hk/en/location/detail.php?id=1902",spot:"West approach to the Tamar Park underpass",x:-591.05,z:3031.25,heading:100,style:"coastal",wall:"#a8aaa2",glass:"#758b91",accent:"#648046",features:["retaining","hedge","trees","barrier","lamps"],sign:["\u6DFB\u99AC\u516C\u5712","Tamar Park"],note:"Low grass and hedges top the twin underpass portals, while pale retaining walls lead down toward the opening."},{road:"Shau Kei Wan Road",url:"https://commons.wikimedia.org/wiki/File:Shau_Kei_Wan_Road_towards_Nam_On_Lane.jpg",spot:"Bend at Nam On Lane",x:5866.82,z:3585.05,heading:141,style:"residential",wall:"#af8583",glass:"#5e6869",accent:"#8e4439",features:["ac","bands","awnings","railing","balconies"],sign:["\u5357\u5B89\u91CC","Nam On Lane"],note:"Tram rails lead into a bend squeezed between pink tiled apartments and older flats with balconies and projecting air conditioners."},{road:"Harcourt Road",url:"https://arthistory.hku.hk/HKinTransition/image_detail.php?id=17926",spot:"Admiralty footbridges near Tim Mei Avenue",x:-417.62,z:3365.58,heading:278,style:"express",wall:"#90816d",glass:"#263e50",accent:"#d9a353",features:["lamps","barrier","railing","hedge","parapet"],sign:["\u6DFB\u7F8E\u9053","Tim Mei Avenue"],note:"Amber streetlights trace a sweeping bend beneath stacked pedestrian walkways, with dark towers beyond."},{road:"Des Voeux Road Central",url:"https://commons.wikimedia.org/wiki/File:Des_Voeux_Road_Central_at_Morrison_Street_(Hong_Kong).jpg",spot:"Morrison Street and Western Market terminus",x:-2009.77,z:2548.54,heading:104,style:"tram",wall:"#8c8780",glass:"#465e67",accent:"#ad3b34",features:["arcade","stone","blades","railing","canopy"],sign:["\u897F\u6E2F\u57CE","Western Market"],note:"Curving tram rails cross a yellow box junction beside tall masonry arches and a narrow vertical shop sign."},{road:"Johnston Road",url:"https://commons.wikimedia.org/wiki/File:HK_%E7%81%A3%E4%BB%94_Wan_Chai_%E8%8E%8A%E5%A3%AB%E6%95%A6%E9%81%93_Johnston_Road_56W_%E6%9F%AF%E5%B8%83%E9%80%A3%E9%81%93_O%27Brien_Road_tram_stop_sign_Dec-2013_black_78_tram_body_ads_No18_On_Lan_Street.JPG",spot:"O'Brien Road tram stop",x:355.87,z:3693.73,heading:83,style:"tram",wall:"#a8937c",glass:"#455c62",accent:"#408574",features:["railing","scaffold","blades","billboard","awnings"],sign:["\u67EF\u5E03\u9023\u9053","O'Brien Road"],note:"A black double-decker tram fills the near lane beside green shelter posts, crowded pavements and green construction netting."},{road:"Queensway",url:"https://commons.wikimedia.org/wiki/File:Queensway_200908.jpg",spot:"Admiralty tram stop at United Centre",x:-500.53,z:3512.22,heading:284,style:"office",wall:"#aab1af",glass:"#375965",accent:"#31695e",features:["canopy","railing","trees","bands","fins"],sign:["\u91D1\u9418","Admiralty"],note:"The Bank of China Tower's white diagonals rise behind a footbridge, with trams using their own channels at the edge of the six-lane road."},{road:"Queen's Road Central",url:"https://www.pic2map.com/cynozz.html",spot:"Sheung Wan near number 290",x:-2000.13,z:2791.99,heading:123,style:"market",wall:"#b5a18c",glass:"#526972",accent:"#a64034",features:["blades","awnings","arcade","bands","ac"],sign:["\u7687\u540E\u5927\u9053\u4E2D","Queen's Road Central"],note:"A green corner storefront and small hanging signs sit beneath concrete balcony grids, with glass towers rising along the sightline."},{road:"Queen's Road East",url:"https://commons.wikimedia.org/wiki/File:Queen%27s_Road_East_near_Wu_Chung_House_in_June_2025.jpg",spot:"Wu Chung House frontage",x:282.47,z:3920.44,heading:106,style:"office",wall:"#b5a796",glass:"#637987",accent:"#33373c",features:["billboard","fins","trees","canopy","stone"],sign:["\u80E1\u5FE0\u5927\u5EC8","Wu Chung House"],note:"A long view of the narrow road is framed by tall podium walls, with a dark billboard above a crowded bus stop."},{road:"Chater Road",url:"https://www.360cities.net/image/chater-road-pedestrian-precinct-central-hong-kong",spot:"Pedder Street crossing at Chater House",x:-1254.1,z:3097.05,heading:109,style:"luxury",wall:"#c8baaa",glass:"#5b737f",accent:"#b49254",features:["stone","canopy","fins","trees","bands"],sign:["\u906E\u6253\u9053","Chater Road"],note:"Bright yellow crossing stripes run between flush shop glass and a stone colonnade, with a thin enclosed skybridge spanning the road."}];var rm=[{road:"Tai Tam Road",url:"https://commons.wikimedia.org/wiki/File:Tai_Tam_Road_near_Tai_Tam_Tuk_Reservoir.jpg",spot:"Tai Tam Tuk dam approach",x:5265.29,z:7222.25,heading:157,style:"mountain",wall:"#777f72",glass:"#617e8a",accent:"#2e587b",features:["parapet","stone","trees","lamps"],sign:["\u5927\u6F6D\u7BE4\u6C34\u5858","Tai Tam Tuk Reservoir"],note:"Dense foliage frames the narrow dam crossing, with low stone sides, a blue roadside board and a pointed hill in the distance."},{road:"Pok Fu Lam Road",url:"https://commons.wikimedia.org/wiki/File:HK_Pokfulam_Road_%E8%96%84%E6%89%B6%E6%9E%97%E9%81%93_Pok_Fu_Lam_Road_view_Chi_Fu_Fa_Yuen_March-2012.jpg",spot:"Below Chi Fu Fa Yuen",x:-3265.81,z:6129.68,heading:44,style:"residential",wall:"#d2cfc3",glass:"#5f7380",accent:"#948778",features:["trees","balconies","bands"],sign:["\u7F6E\u5BCC\u82B1\u5712","Chi Fu Fa Yuen"],note:"Pale slab towers rise above a densely wooded slope, with closely spaced dark balcony openings and strong white vertical divisions."},{road:"Shek O Road",url:"https://commons.wikimedia.org/wiki/File:Shek_O_Road_driving_-_Jan_31_2006.jpg",spot:"Cape D\u2019Aguilar Road turnoff",x:7551.75,z:9472.15,heading:67,style:"coastal",wall:"#a58979",glass:"#708d9d",accent:"#356180",features:["stone","retaining","lamps","barrier"],sign:["\u9DB4\u5480\u9053","Cape D\u2019Aguilar Road"],note:"The two-lane road curves past exposed russet rock, twin-head lamps and a blue turnoff sign, with a glimpse of the sea ahead."},{road:"Victoria Road",url:"https://commons.wikimedia.org/wiki/File:Consort_Rise_at_Victoria_Road_-_Mapillary_(606253230318929).jpg",spot:"Consort Rise junction",x:-4436.45,z:4288.43,heading:61,style:"residential",wall:"#d2d3cb",glass:"#66818c",accent:"#7da298",features:["railing","trees","lamps","fins"],sign:["\u91D1\u7C9F\u8857","Consort Rise"],note:"Green fence panels and mature trees edge a tight bend beside a pale building with a dense grid of green-blue windows."},{road:"Repulse Bay Road",url:"https://commons.wikimedia.org/wiki/File:Repulse_Bay_Road_2015.jpg",spot:"Above the beach at The Repulse Bay",x:2591.25,z:7908.87,heading:281,style:"coastal",wall:"#e1ddd0",glass:"#6e9ca8",accent:"#617971",features:["palms","canopy","balconies","trees","retaining"],sign:["\u5F71\u7063\u5712","The Repulse Bay"],note:"The road drops past a long bus shelter and lush palms, with turquoise water and white terraced apartment blocks beyond."},{road:"Stubbs Road",url:"https://commons.wikimedia.org/wiki/File:Tung_Shan_Terrace_bus_stop_19-03-2022.jpg",spot:"Tung Shan Terrace stop",x:1221.17,z:4600.03,heading:145,style:"mountain",wall:"#b2aca0",glass:"#777f7f",accent:"#738983",features:["railing","trees","lamps"],sign:["\u6771\u5C71\u81FA","Tung Shan Terrace"],note:"Grey rails follow the narrow bus-stop sidewalk above dense foliage, with a yellow route board and a green timetable box at the bend."},{road:"Wong Chuk Hang Road",url:"https://commons.wikimedia.org/wiki/File:Wong_Chuk_Hang_Road_towards_Island_Road.JPG",spot:"Ocean Park Road flyover",x:318.11,z:6640.71,heading:105,style:"express",wall:"#aca99d",glass:"#789697",accent:"#40a66b",features:["bands","palms","trees","lamps","barrier"],sign:["\u9999\u5CF6\u9053","Island Road"],note:"A vivid green flyover cuts across the view above the carriageway. Palms, sparse street trees and orange-white barriers line the edges."},{road:"Peak Road",url:"https://commons.wikimedia.org/wiki/File:Peak_Road_near_Magazine_Gap_Road_in_2018.jpg",spot:"Magazine Gap junction from Peak Road",x:-470.76,z:4532.3,heading:35,style:"mountain",wall:"#a59c86",glass:"#7c8a8a",accent:"#645946",features:["stone","retaining","trees","parapet","lamps"],sign:["\u99AC\u5DF1\u4ED9\u5CFD\u9053","Magazine Gap Road"],note:"The climb opens onto a junction framed by a low stone wall, curved double-head lamps, dense trees and a cream apartment block."},{road:"Tai Hang Road",url:"https://commons.wikimedia.org/wiki/File:HK_CWB_Mid-Levels_%E5%A4%A7%E5%9D%91%E9%81%93_Tai_Hang_Road_1655pm_March_2021_SS2_32.jpg",spot:"Trafalgar Court",x:2248.83,z:3676.88,heading:214,style:"luxury",wall:"#aca59a",glass:"#5e6c6f",accent:"#635950",features:["stone","railing","awnings","louvers","planters"],sign:["\u5927\u5BF6\u95A3","Trafalgar Court"],note:"Speckled stone, a small scalloped taupe awning, pointed black fencing and a round potted shrub frame the entrance."},{road:"Aberdeen Praya Road",url:"https://commons.wikimedia.org/wiki/File:Aberdeen_Praya_Road_-_Mapillary_(545153983145286).jpg",spot:"Aberdeen Centre footbridges",x:-2190.44,z:6797.32,heading:103,style:"express",wall:"#ac9e95",glass:"#586873",accent:"#7e6a65",features:["arcade","barrier","canopy","lamps","balconies"],sign:["\u9999\u6E2F\u4ED4\u4E2D\u5FC3","Aberdeen Centre"],note:"Enclosed pedestrian bridges cross and follow the wide divided road beside rose-brown residential towers."},{road:"Ap Lei Chau Bridge Road",url:"https://commons.wikimedia.org/wiki/File:Ap_Lei_Chau_Bridge_Road_near_Ap_Lei_Chau_Drive_viewed_from_East.jpg",spot:"Ap Lei Chau Drive footbridge",x:-1244.75,z:7281.36,heading:235,style:"express",wall:"#b9aea3",glass:"#576e79",accent:"#7ca0a5",features:["barrier","canopy","railing","lamps","trees"],sign:["\u9D28\u8137\u6D32\u5F91","Ap Lei Chau Drive"],note:"A pale pedestrian bridge rounds the divided road above long concrete barriers, with tower walls on both sides and a green slope behind."},{road:"Deep Water Bay Road",url:"https://commons.wikimedia.org/wiki/File:Black%27s_Link_near_Deep_Water_Bay_Road.jpg",spot:"Black\u2019s Link junction",x:2274.11,z:5844.37,heading:73,style:"mountain",wall:"#a39f90",glass:"#6b7f7d",accent:"#75826d",features:["stone","retaining","trees"],sign:["\u5E03\u529B\u5F91","Black\u2019s Link"],note:"The wooded junction has a low block retaining wall and a large tree with exposed roots spreading across the corner."},{road:"Wong Nai Chung Road",url:"https://commons.wikimedia.org/wiki/File:HK_HV_Happy_Valley_Wong_Nai_Chung_Road.jpg",spot:"Racecourse edge by Sing Woo Road",x:1500.74,z:4405.62,heading:216,style:"tram",wall:"#e0ddd1",glass:"#5b6c71",accent:"#56745b",features:["masts","awnings","balconies","trees","hedge"],sign:["\u8DD1\u99AC\u5730\u99AC\u5834","Happy Valley Racecourse"],note:"Tram rails and wires follow the bend between white apartment balconies and the low, tree-lined racecourse wall."},{road:"Magazine Gap Road",url:"https://commons.wikimedia.org/wiki/File:Magazine_Gap_Road_near_May_Road.jpg",spot:"May Road bend",x:-1204.39,z:4059.32,heading:261,style:"mountain",wall:"#88877c",glass:"#70827e",accent:"#c6a638",features:["stone","parapet","retaining","trees","lamps"],sign:["\u6885\u9053","May Road"],note:"A yellow-box junction wraps tightly around the wooded cut, with an uphill stone retaining wall and a low parapet at the drop."},{road:"Robinson Road",url:"https://commons.wikimedia.org/wiki/File:Glenealy_Flyover_and_Robinson_Road.jpg",spot:"Glenealy flyover",x:-1773.22,z:3582.44,heading:84,style:"residential",wall:"#9d9d8a",glass:"#6a7978",accent:"#738e81",features:["stone","retaining","trees","parapet","railing"],sign:["\u5DF1\u9023\u62FF\u5229","Glenealy"],note:"Foliage frames stacked concrete road decks and a narrow turning lane curling around a rough stone retaining wall."},{road:"Shek Pai Wan Road",url:"https://commons.wikimedia.org/wiki/File:Shek_Pai_Wan_Road_202108.jpg",spot:"Shek Pai Wan Road near Aberdeen Main Road",x:-2185.78,z:6740.45,heading:159,style:"market",wall:"#be9883",glass:"#626979",accent:"#864f42",features:["bands","awnings","railing","shutters","ac","lamps"],sign:["\u9999\u6E2F\u4ED4\u5927\u9053","Aberdeen Main Road"],note:"A rust-banded corner tenement hooks around the junction, with close-set windows, projecting air conditioners and shuttered shops over the curb rails."}];var Ef=[...im,...sm,...rm].map((n,t)=>({...n,index:t,has:e=>n.features.includes(e),wallColor:parseInt(n.wall.slice(1),16),glassColor:parseInt(n.glass.slice(1),16),accentColor:parseInt(n.accent.slice(1),16)})),fb=new Map(Ef.map(n=>[n.road,n])),ia=n=>fb.get(n);function om(n){let t=new Map(Ef.map(i=>[i.road,[]]));for(let i of n.links)i.r.tunnel||t.get(i.r.en)?.push(i);let e=[];for(let i of Ef){let{x:s,z:r,heading:o,road:a}=i,l=t.get(a),h=o*Math.PI/180,c=1/0,f;for(let u of l){let d=Math.max(0,Math.min(u.len,(s-u.a.x)*u.dx+(r-u.a.z)*u.dz)),p=u.a.x+d*u.dx,g=u.a.z+d*u.dz,x=Math.hypot(p-s,g-r),m=x+24*(1-Math.cos(u.ang-h))+(u.len<3?2:0);m<c&&(c=m,f={e:u,t:d,x:p,z:g,d:x,profile:i})}f&&e.push(f)}return e}function ks(n,t){let e=(t+(n?0:16))%32;return e<12.5?2:e<15?1:0}var db=n=>{let t=ve(n,0,1);return t*t*(3-2*t)};function pb(n){let t=n.createBuffer(1,Math.floor(n.sampleRate*.78),n.sampleRate),e=t.getChannelData(0),i=[[748,.19,7.2],[1332,.31,12],[1915,.21,17],[2590,.12,27],[3416,.07,42]],s=[0,.142];for(let r=0;r<e.length;r++){let o=0;for(let a of s){let l=r/n.sampleRate-a;if(l<0)continue;let h=Math.min(1,l*900);for(let[c,f,u]of i)o+=h*f*Math.sin(2*Math.PI*c*l)*Math.exp(-l*u)}e[r]=o*.68}return t}function am(n,t,e){let i=m=>n.createPeriodicWave(new Float32Array(m.length),new Float32Array(m)),s=i([0,.64,.88,.45,.37,.15,.16,.09]),r=i([0,.84,.35,.6,.18,.35,.18,.11,.07,.08]),o=i([0,.17,.39,.06,.14,.04,.11]);function a(m,_){let v=n.createStereoPanner(),y=n.createGain();y.gain.value=0,y.connect(v).connect(t);let T=n.createBiquadFilter();T.type="lowpass",T.Q.value=.25,T.connect(y);let S=n.createOscillator();S.setPeriodicWave(m?o:s);let w=n.createGain();w.gain.value=0,S.connect(w).connect(T),S.start();let A=n.createBufferSource();A.buffer=e,A.loop=!0;let b=n.createBiquadFilter();b.type="bandpass",b.Q.value=m?.92:.66;let M=n.createGain();return M.gain.value=0,A.connect(b).connect(M).connect(T),A.start(0,e.duration*(_+.5)/8),{pan:v,reach:y,air:T,motor:S,tone:w,rolling:A,road:b,texture:M,key:null,bus:!1,bell:null}}let l=Array.from({length:5},(m,_)=>a(!1,_)),h=Array.from({length:2},(m,_)=>a(!0,_+5)),c=0,f=0,u,d=4,p;function g(m,_){p??(p=pb(n));let v=n.createBufferSource();v.buffer=p;let y=n.createGain();y.gain.value=.58,v.connect(y).connect(m.reach),v.onended=()=>{v.disconnect(),y.disconnect(),m.bell===v&&(m.bell=null)},v.start(_),m.bell=v}function x(m,_,v,y,T,S){let w=[];for(let M of _){let E=M.kind==="bus";if(!y&&(!M.model?.visible||!!M.e?.r.tunnel!==T))continue;let R=y||E?75:62,C=M.x-v.x,P=M.z-v.z,F=C*C+P*P;if(F>=R*R)continue;let L=y?M.id:M,k=m.find(X=>X.key===L),O=Math.sqrt(F);w.push({item:M,key:L,distance:O,dx:C,dz:P,range:R,bus:E,voice:k,rank:O/R-(k?.065:0)})}let A=w.sort((M,E)=>M.rank-E.rank).slice(0,m.length),b=new Set(A.map(M=>M.voice));for(let M of m)b.has(M)||(M.key=null,M.reach.gain.setTargetAtTime(0,S,.055),M.bell&&(M.bell.stop(S),M.bell=null));for(let M of A){let{item:E,key:R,distance:C,dx:P,dz:F,range:L,bus:k}=M,O=M.voice||m.find(N=>N.key===null),X=y?E.speed:Math.abs(E.v),J=Math.max(1.5,C),nt=E.x-O.x,vt=E.z-O.z,B=Math.hypot(nt,vt),V=y&&M.voice&&B>.002&&B<4,$=y?V?X*nt/B:0:E.vx,at=y?V?X*vt/B:0:E.vz,j=(P*(v.vx-$)+F*(v.vz-at))/J,pt=343/(343-ve(j,-55,55)),Q=ve((P*v.rightX+F*v.rightZ)/Math.max(3,C),-.88,.88),rt=db(1-C/L)/(1+C/(y||k?13:9)),lt=ve(X/(y?10:15),0,1.2),Y=y?40+X*7:k?28+X*1.35:36+X*2.15;!y&&O.bus!==k&&(O.motor.setPeriodicWave(k?r:s),O.bus=k),O.key=R,O.x=E.x,O.z=E.z,O.pan.pan.setTargetAtTime(Q,S,.06);let ot=y?.15:k?.2:.16;O.reach.gain.setTargetAtTime(rt*ot,S,.065),O.air.frequency.setTargetAtTime(660+3300*rt,S,.09),O.motor.frequency.setTargetAtTime(Y*pt,S,.11),O.tone.gain.setTargetAtTime(y?.14*lt:.23+.17*lt,S,.09),O.rolling.playbackRate.setTargetAtTime(pt*(.84+.27*lt),S,.09),O.road.frequency.setTargetAtTime(y?580+510*lt:(k?260:450)+500*lt,S,.12),O.texture.gain.setTargetAtTime(y?.57*lt:.04+.44*lt,S,.09),y&&X>3&&C<19&&j>.3&&c>=d&&(g(O,S),d=c+17+c*3.71%11)}}return(m,_,v,y,T,S)=>{if(c+=S,f+=S,f<1/30&&T===u)return;f=0,u=T;let w={x:m.x,z:m.z,vx:m.v*Math.sin(m.ang),vz:-m.v*Math.cos(m.ang),rightX:Math.cos(y),rightZ:Math.sin(y)},A=n.currentTime;x(l,_,w,!1,T,A),x(h,T?[]:v,w,!0,T,A)}}var fi=n=>ve(n,0,1),jr=n=>fi(n)**2*(3-2*fi(n)),lm=[112,75,54,42,34,27];function Rf(){return{gear:1,rpm:910,load:0,shift:0,lock:0,throttle:!1,coast:0}}function cm(n,t,e,i,s,r){let o=Math.abs(t.v)*3.6,a=t.v<-.15,l=!!(!s&&(a?i:e));n.lock=Math.max(0,n.lock-r),n.shift=Math.max(0,n.shift-r),n.coast=l?0:n.coast+r;let h=n.gear;if(a||o<10)n.gear=1;else if(!n.lock){let x=o*lm[h-1];h<6&&x>(n.coast>.52?3100:5460)?n.gear++:h>1&&x<(l?2040:1380)&&n.gear--}let c=n.gear!==h&&o>10&&!a;c&&(n.shift=.18,n.lock=.5);let f=l?fi(1-.18*fi(o/160)+(t.grade||0)*(a?-1:1)*1.4):0;n.load=ui(n.load,f,1-Math.exp(-r*(l?10:6)));let u=a?99:lm[n.gear-1],d=jr(o/22),p=910+1450*n.load,g=ve(Math.max(910,p*(1-d)+d*o*u),900,6650);return n.rpm=ui(n.rpm,g,1-Math.exp(-r*(n.shift?17:10))),n.throttle=l,t.gear=n.gear,c}var hm=["idle","cruise","power","city","rubber","horn","hit"];function um(){return Object.fromEntries(hm.map(n=>[n,fetch("sfx/"+n+".wav").then(t=>{if(!t.ok)throw Error("Sound "+n+" unavailable");return t.arrayBuffer()}).catch(()=>null)]))}function fm(n,t){let e=n.createGain(),i=n.createGain(),s=n.createGain(),r=n.createDynamicsCompressor();r.threshold.value=-12,r.ratio.value=5,r.knee.value=8,r.attack.value=.003,r.release.value=.16,s.gain.value=0;let o=n.createWaveShaper();o.curve=Float32Array.from({length:2049},(Q,rt)=>{let lt=rt/1024-1,Y=Math.abs(lt);return Y<=.72?lt:Math.sign(lt)*(.72+.25*Math.tanh((Y-.72)/.25))}),e.connect(r).connect(o).connect(s).connect(n.destination);let a=(Q,rt,lt=.7)=>{let Y=n.createBiquadFilter();return Y.type=Q,Y.frequency.value=rt,Y.Q.value=lt,Y},l=a("lowpass",15200);i.connect(l).connect(e);function h(Q,rt=0){let lt=n.createGain();return lt.gain.value=rt,lt.connect(Q),lt}let c=(Q,rt,lt=.045)=>Q.setTargetAtTime(rt,n.currentTime,lt);function f(Q){let rt=n.createBuffer(1,Math.round(n.sampleRate*Q),n.sampleRate),lt=rt.getChannelData(0);for(let Y=0;Y<lt.length;Y++)lt[Y]=Math.random()*2-1;return rt}let u=f(2.9);function d(Q,rt,lt=0){let Y=n.createBufferSource(),ot=h(rt);return Y.buffer=Q,Y.loop=!0,Y.connect(ot),Y.start(n.currentTime,lt),(N,dt=1,st=.052)=>{c(ot.gain,N,st),c(Y.playbackRate,dt,.035)}}let p={},g={},x=a("lowpass",2800);x.connect(e);let m=Promise.all(hm.map(async Q=>{let rt=await t[Q];if(!rt)return!1;try{let lt=await n.decodeAudioData(rt.slice(0));return p[Q]=lt,Q==="city"||Q==="rubber"?g[Q]=d(lt,i):["idle","cruise","power"].includes(Q)&&(g[Q]=d(lt,x)),!0}catch{return!1}})),_=n.createConvolver(),v=n.createBuffer(2,Math.floor(n.sampleRate*1.25),n.sampleRate);for(let Q=0;Q<2;Q++){let rt=v.getChannelData(Q);for(let lt=0;lt<rt.length;lt++){let Y=lt/n.sampleRate;Y>.023&&(rt[lt]=(Math.random()*2-1)*.035*Math.exp(-5.7*Y))}for(let[lt,Y]of[[.013,.49],[.032,.28],[.056,.21],[.097,.14]])rt[Math.floor((lt+Q*.004)*n.sampleRate)]+=Y}_.normalize=!1,_.buffer=v;let y=h(r),T=a("lowpass",3850);e.connect(T).connect(_).connect(y);let S=am(n,i,u);function w(Q,rt,lt){let Y=a("bandpass",Q,rt);return Y.connect(i),d(u,Y,lt)}let A=w(680,.69,.23),b=w(146,1.2,.96),M=w(350,.5,1.72),E=a("bandpass",500,.9);E.connect(x);let R=d(u,E,.74),C=n.createOscillator(),P=h(e);C.connect(P),C.start();function F(Q,rt,lt=.14){let Y=n.currentTime,ot=n.createOscillator(),N=h(e),dt=n.createBufferSource(),st=a("lowpass",rt*5);ot.frequency.setValueAtTime(rt,Y),ot.frequency.exponentialRampToValueAtTime(rt*.45,Y+lt),N.gain.setValueAtTime(0,Y),N.gain.linearRampToValueAtTime(Q,Y+.003),N.gain.exponentialRampToValueAtTime(1e-4,Y+lt),dt.buffer=u,dt.connect(st).connect(N),ot.connect(N),ot.start(Y),dt.start(Y,Math.random()),ot.stop(Y+lt),dt.stop(Y+lt)}function L(Q){let rt=fi(Q/21);if(F(.09+.23*rt,100+Math.random()*30,.12+.19*rt),!p.hit||Q<3.5)return;let lt=n.createBufferSource();lt.buffer=p.hit,lt.playbackRate.value=1.08-.18*rt+Math.random()*.09;let Y=h(i,.12+.65*rt);lt.connect(Y),lt.start(n.currentTime)}let k=null,O=!1,X=!1,J=0;function nt(Q){O=Q;let rt=n.currentTime;if(!Q){if(k){let ot=Math.max(rt,J+.145);k.g.gain.setTargetAtTime(0,ot,.024),k.src.stop(ot+.15),k=null}return}if(!p.horn){X=!0;return}if(k)return;let lt=n.createBufferSource(),Y=h(i);lt.buffer=p.horn,lt.loop=!0,lt.connect(Y),J=rt,Y.gain.setTargetAtTime(.51,rt,.011),lt.start(rt),k={src:lt,g:Y}}m.then(()=>{if(X&&p.horn){let Q=!O;nt(!0),Q&&nt(!1)}X=!1});let vt=0,B=-1,V=n.createStereoPanner();V.connect(i);function $(Q){let rt=n.createBuffer(1,Math.round(n.sampleRate/Q),n.sampleRate),lt=rt.getChannelData(0);for(let Y=0;Y<lt.length&&Y<n.sampleRate*.044;Y++){let ot=Y/n.sampleRate;lt[Y]=Math.min(1,ot*1900)*Math.exp(-157*ot)*(.53*Math.sin(6283*ot)+.27*Math.sin(12930*ot)+.32*(Math.random()*2-1))}return d(rt,V)}let at=$(8),j=$(1.2);function pt(Q,rt,lt,Y,ot,N,dt,st,It,xt,Bt=[],At=0){let D=Math.abs(Q.v),I=rt.rpm,K=rt.load,ct=n.currentTime,ft=jr((I-1040)/650),ht=jr((I-2050)/1260),zt=1-.64*jr(rt.shift/.12),St=(.29+.42*K)*zt*(dt===1?.83:1);g.idle?.(Math.sqrt(1-ft)*(.28+.13*K),ve(I/1020,.75,1.66)),g.cruise?.(Math.sqrt(ft*(1-ht))*St,ve(I/1490,.66,2.23)),g.power?.(Math.sqrt(ht)*St*.88,ve(I/4695,.43,1.5)),c(x.frequency,(dt===1?.66:1)*(920+I*.38+K*3600),.07),c(E.frequency,260+I*.17),R(.22*K*zt);let bt=fi(D/39);A(.33*Math.pow(bt,.75),.77+bt*.72),b(.38*Math.sqrt(bt),.8+bt*.48),M(.58*bt*bt,.8+bt*.5),c(C.frequency,175+D*43),c(P.gain,Q.v<-.2?.019*fi(D/5):0);let jt=Math.abs(Q.steer)*D*D/(1+.046*D),mt=Math.max(It?1:0,st?.38:0,fi((jt-53)/95),fi(Math.abs(Q.side)/5),fi(Math.abs(Q.slip)*2));g.rubber?.(.46*mt*jr((D-1)/6),.84+.27*bt+.07*mt,.045),Math.abs(Q.lift-vt)>.012&&ct-B>.1&&D>1.8&&(B=ct,F(.04+.1*fi(D/20),94,.12)),vt=Q.lift,g.city?.(N?0:.132-.075*bt,1,.36),c(y.gain,N?.63:.043,.14),c(l.frequency,dt===1?3900:14700,.12);let Ot=24,Yt=0,Lt=!1;if(!N)for(let Xt of Bt){let he=Xt.x-Q.x,G=Xt.z-Q.z;if(Math.abs(he)>Ot||Math.abs(G)>Ot)continue;let wt=Math.hypot(he,G);wt>=Ot||(Ot=wt,Yt=ve((he*Math.cos(ot)+G*Math.sin(ot))/Math.max(3,Ot),-.9,.9),Lt=ks(!Xt.north,At)===2)}let Qt=.135*jr(1-Ot/24);c(V.pan,Yt,.08),at(Lt?Qt:0),j(Lt?0:Qt*1.15),S(Q,lt,Y,ot,N,xt)}return{ready:m,update:pt,impact:L,honk:nt,shift:()=>F(.057,138,.097),volume(Q){c(s.gain,Q,.032),Q||(X=!1,nt(!1))}}}function dm(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[l,h]=n[r];a>e!=h>e&&t<(l-o)*(e-a)/(h-a)+o&&(i=!i)}return i}var Cf=(n,t,e)=>dm(n[0],t,e)&&!n.slice(1).some(i=>dm(i,t,e)),pm=(n,t)=>Math.floor(n/200)+1e3*Math.floor(t/200);function mm(n,t){let e=new Map(t.chunks.map(([r,o,a,l,h])=>[pm(r,o),{walk:a,road:l,grass:h}]));function i(r,o){let a=e.get(pm(r,o));return a?a.road.some(l=>Cf(l,r,o))?0:a.grass.some(l=>Cf(l,r,o))?.145:a.walk.some(l=>Cf(l,r,o))?.135:null:null}function s(r,o,a){if(a?.e.r.tunnel)return null;let l=i(r,o);return l===null?null:{height:l}}return s.heightAt=i,s}var Hs=[["Causeway Bay","\u9285\u947C\u7063","Hennessy Road",1478,3302,90,"SOGO crossing"],["Central","\u4E2D\u74B0","Chater Road",-1114,3138,107,"Statue Square & Court of Final Appeal"],["Admiralty","\u91D1\u9418","Queensway",-660,3460,285,"Bank of China Tower"],["Wan Chai","\u7063\u4ED4","Johnston Road",320,3670,80,"Tram corridor"],["Sheung Wan","\u4E0A\u74B0","Des Voeux Road Central",-1890,2610,110,"Western Market district"],["Sai Ying Pun","\u897F\u71DF\u76E4","Des Voeux Road West",-3030,2455,265],["Kennedy Town","\u5805\u5C3C\u5730\u57CE","Belcher's Street",-4296,2978,260],["Happy Valley","\u8DD1\u99AC\u5730","Wong Nai Chung Road",1470,4350,180,"Racecourse"],["Tin Hau","\u5929\u540E","King's Road",2220,3010,0],["Fortress Hill","\u70AE\u53F0\u5C71","King's Road",2440,2440,55],["North Point","\u5317\u89D2","King's Road",3150,2090,85],["Quarry Bay","\u9C02\u9B5A\u6D8C","King's Road",4210,2410,150],["Taikoo","\u592A\u53E4","King's Road",4720,2780,100],["Sai Wan Ho","\u897F\u7063\u6CB3","Shau Kei Wan Road",5440,3130,100],["Shau Kei Wan","\u7B72\u7B95\u7063","Shau Kei Wan Road",6e3,3320,100],["Chai Wan","\u67F4\u7063","Chai Wan Road",7200,4800,90],["Aberdeen","\u9999\u6E2F\u4ED4","Aberdeen Main Road",-1500,6840,80],["Wong Chuk Hang","\u9EC3\u7AF9\u5751","Wong Chuk Hang Road",-95,6600,85],["Ap Lei Chau","\u9D28\u8137\u6D32","Main Street, Ap Lei Chau",-1360,7410,90],["Repulse Bay","\u6DFA\u6C34\u7063","Repulse Bay Road",3100,7980,150],["Stanley","\u8D64\u67F1","Stanley Main Street",4290,10140,140],["Pok Fu Lam","\u8584\u6276\u6797","Pok Fu Lam Road",-3440,5130,155],["Mid-Levels","\u534A\u5C71\u5340","Robinson Road",-1880,3340,80],["The Peak","\u5C71\u9802","Peak Road",-2050,4478,117],["Tai Hang","\u5927\u5751","Tai Hang Road",2230,4e3,180],["Cyberport","\u6578\u78BC\u6E2F","Cyberport Road",-3870,5720,160],["Chung Hom Kok","\u8202\u574E\u89D2","Chung Hom Kok Road",3390,9770,90],["Tai Tam","\u5927\u6F6D","Tai Tam Road",5300,6910,185],["Mong Kok","\u65FA\u89D2","Nathan Road",-54,-927,350,"Argyle Centre"],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Salisbury Road",200,1693,270,"The Peninsula"],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Nathan Road",231,1594,357,"Chungking Mansions"],["Jordan","\u4F50\u6566","Temple Street",-18,464,0,"Night market district"],["Yau Ma Tei","\u6CB9\u9EBB\u5730","Nathan Road",72,-285,350],["Prince Edward","\u592A\u5B50","Prince Edward Road West",-157,-1530,90],["Tsim Sha Tsui East","\u5C16\u6771","Mody Road",683,1450,90],["Hung Hom","\u7D05\u78E1","Cross-Harbour Tunnel",1082,1030,170,"Kowloon portal"],["Victoria Harbour","\u7DAD\u591A\u5229\u4E9E\u6E2F","Cross-Harbour Tunnel",1218,1900,170,"Southbound bore"],["West Kowloon","\u897F\u4E5D\u9F8D","Austin Road West",-646,721,270],["Tai Kok Tsui","\u5927\u89D2\u5480","Tai Kok Tsui Road",-890,-1040,340],["Ho Man Tin","\u4F55\u6587\u7530","Waterloo Road",238,-560,20],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Canton Road",-137,1375,175,"Harbour City"]];function sa(n,t){let[e,i,s,r,o,a]=t,l=n.links.filter(u=>u.r.en===s),h=a*Math.PI/180;if(!l.length)return;let c=n.nearest(r,o,null,u=>Math.cos(u.ang-h)>.45,l),f=n.nearest(r,o,null,null,l);return c&&c.d<f.d+22?c:f}function If({x:n,z:t},e){if(e?.tunnel)return"Victoria Harbour \xB7 \u7DAD\u591A\u5229\u4E9E\u6E2F";let i=t>1930||n>2e3||n<-1200,s=1/0,r;for(let o of Hs){if(o[0]==="Victoria Harbour"||o[4]>1930!==i)continue;let a=(o[3]-n)**2+(o[4]-t)**2;a<s&&(s=a,r=o)}return r[0]+" \xB7 "+r[1]}var Vs=10,_n=1e-8,xm=n=>n[0],vm=n=>n[2],Pf=n=>n[0]-n[2];function ym(n,t,e){return n.map((i,s)=>i+(t[s]-i)*e)}function _m(n,t,e){let i=[],s=[],r=n.at(-1),o=t(r)-e;for(let a of n){let l=t(a)-e;if(o<-_n&&l>_n||o>_n&&l<-_n){let h=ym(r,a,o/(o-l));i.push(h),s.push(h)}l<=_n&&i.push(a),l>=-_n&&s.push(a),r=a,o=l}return[i,s]}function gm(n,t,e){let i=1/0,s=-1/0;for(let o of n){let a=t(o);i=Math.min(i,a),s=Math.max(s,a)}let r=Math.floor((i+_n)/Vs)*Vs;for(let o=r+Vs;o<s-_n;o+=Vs){let[a,l]=_m(n,t,o);a.length>=3&&e(a,r),n=l,r=o}n.length>=3&&e(n,r)}function ra(n,t){function e(i){let s=0;for(let r=2;r<i.length;r++){let[o,,a]=i[0],[l,,h]=i[r-1],[c,,f]=i[r];s+=(l-o)*(f-a)-(h-a)*(c-o)}Math.abs(s)<=_n||t(i.map(([r,o,a,...l])=>[r,o+Mt(r,a),a,...l]))}gm(n,xm,(i,s)=>{gm(i,vm,(r,o)=>{let a=!1,l=!1,h=s-o;for(let c of r){let f=Pf(c)-h;a||(a=f<-_n),l||(l=f>_n)}if(a&&l)for(let c of _m(r,Pf,h))e(c);else e(r)})})}function zf(n,t,e){let i=[0,1];for(let r of[xm,vm,Pf]){let o=r(n),a=r(t),l=Math.min(o,a),h=Math.max(o,a);for(let c=Math.floor(l/Vs+1)*Vs;c<h-_n;c+=Vs){let f=(c-o)/(a-o);f>_n&&f<1-_n&&i.push(f)}}i.sort((r,o)=>r-o);let s=-1;for(let r of i){if(r-s<=_n)continue;let o=ym(n,t,r);o[1]+=Mt(o[0],o[2]),e(o),s=r}}function Mm(n,t){let e=[],i=[];for(let s=0;s<n.length;s+=9){let r=[];for(let o=s;o<s+9;o+=3){let a=Array.from(n.slice(o,o+3));t&&a.push(...t.slice(o,o+3)),r.push(a)}ra(r,o=>{for(let a=2;a<o.length;a++)for(let l of[o[0],o[a-1],o[a]])e.push(l[0],l[1],l[2]),t&&i.push(l[3],l[4],l[5])})}return{positions:e,colors:i}}function bm(n){let t=[];for(let e=0;e<n.length;e+=6){let i;zf(Array.from(n.slice(e,e+3)),Array.from(n.slice(e+3,e+6)),s=>{i&&t.push(...i,...s),i=s})}return t}function Qr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ne,h=0;for(let c=0;c<n.length;++c){let f=n[c],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+c);c+=n[u].attributes.position.count}l.setIndex(f)}for(let c in r){let f=Sm(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in o){let f=o[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){let d=[];for(let g=0;g<o[c].length;++g)d.push(o[c][g][u]);let p=Sm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}return l}function Sm(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Re(o,e,i),l=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=c.count;u<d;u++)for(let p=0;p<e;p++){let g=c.getComponent(u,p);a.setComponent(u+f,p,g)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var Lf=1.067,Ws=5.65,Gs=128,mb=new Ne(1,1,1),gb=new Ke(1,1,1,8),xb=new U(0,1,0),Em=[["\u5805\u5C3C\u5730\u57CE","KENNEDY TOWN"],["\u7B72\u7B95\u7063","SHAU KEI WAN"],["\u8DD1\u99AC\u5730","HAPPY VALLEY"]],Uf=[[120,2380864,15194275,15842914,"HONG KONG TRAMWAYS"],[94,2514038,14999240,11000026,"\u9999\u6E2F\u96FB\u8ECA  HONG KONG TRAMWAYS"],[58,8727341,15326660,15772518,"\u6E2F\u5CF6\u96FB\u8ECA  ISLAND TRAM"],[173,4286558,15460042,16238986,"DING DING  \u53EE\u53EE"]],vb=new wn({vertexColors:!0,roughness:.48,metalness:.28}),yb=new wn({vertexColors:!0,roughness:.77}),_b=new Uo({color:4210233}),Mb=new wn({color:11323852,metalness:.08,roughness:.24,transparent:!0,opacity:.3,depthWrite:!1,side:re,forceSinglePass:!0});function Rm(n){if(!n.length)return null;let t=Qr(n);for(let e of n)e.dispose();return t}function Df(){let n=[],t=new Nt,e=new qt,i=new le,s=new U;function r(a,l,h=!0){let c=a.clone().applyMatrix4(e);if(h){t.setHex(l);let f=c.attributes.position.count,u=new Float32Array(f*3);for(let d=0;d<u.length;d+=3)u[d]=t.r,u[d+1]=t.g,u[d+2]=t.b;c.setAttribute("color",new Re(u,3))}n.push(c)}let o=new Ve(1,1);return{box(a,l,h,c,f,u,d,p=0){i.position.set(a,l,h),i.rotation.set(0,p,0),i.scale.set(c,f,u),i.updateMatrix(),e.copy(i.matrix),r(mb,d)},rod(a,l,h,c){s.set(l[0]-a[0],l[1]-a[1],l[2]-a[2]);let f=s.length();f<1e-4||(i.position.set((a[0]+l[0])/2,(a[1]+l[1])/2,(a[2]+l[2])/2),i.quaternion.setFromUnitVectors(xb,s.multiplyScalar(1/f)),i.scale.set(h,f,h),i.updateMatrix(),e.copy(i.matrix),r(gb,c))},pane(a,l,h,c,f,u){i.position.set(a,l,h),i.rotation.set(0,u,0),i.scale.set(c,f,1),i.updateMatrix(),e.copy(i.matrix),r(o,16777215,!1)},finish(){return o.dispose(),Rm(n)}}}var bb=(n,t,e)=>`${Math.floor(n/e)},${Math.floor(t/e)}`,Sb=(n,t)=>Math.hypot(t.x-n.x,t.z-n.z);function wb(n){let t=new Map,e=new Set,i=[],s=new Map,r=32;function o([f,u]){let d=`${Math.round(f*10)},${Math.round(u*10)}`;return t.has(d)||t.set(d,{id:t.size,x:f,z:u,edges:[]}),t.get(d)}for(let{p:f,reverse:u=!1}of n)for(let d=1;d<f.length;d++){let p=o(f[d-1]),g=o(f[d]),x=Sb(p,g),m=p.id<g.id?`${p.id},${g.id}`:`${g.id},${p.id}`;if(x<.08||e.has(m))continue;e.add(m);let _={a:p,b:g,length:x,reverse:u,dx:(g.x-p.x)/x,dz:(g.z-p.z)/x};p.edges.push(_),g.edges.push(_),i.push(_);for(let v=Math.floor(Math.min(p.x,g.x)/r);v<=Math.floor(Math.max(p.x,g.x)/r);v++)for(let y=Math.floor(Math.min(p.z,g.z)/r);y<=Math.floor(Math.max(p.z,g.z)/r);y++){let T=`${v},${y}`;s.has(T)||s.set(T,[]),s.get(T).push(_)}}function a(f,u){let d=new Set;for(let p=Math.floor((f-10)/r);p<=Math.floor((f+10)/r);p++)for(let g=Math.floor((u-10)/r);g<=Math.floor((u+10)/r);g++)for(let x of s.get(`${p},${g}`)||[])d.add(x);return d}function l(f,u,d,p,g){let x=7,m=0;for(let _ of a(f,u)){if(_===g||Math.abs(_.dx*d+_.dz*p)<.89)continue;let v=(f-_.a.x)*_.dx+(u-_.a.z)*_.dz;if(v<0||v>_.length)continue;let y=_.a.x+_.dx*v-f,T=_.a.z+_.dz*v-u,S=Math.hypot(y,T);S<2.05||S>=x||(x=S,m=d*T-p*y)}return m}for(let f of t.values()){let u=f.edges.slice();for(f.continuation=new Map;u.length>1;){let d=.02,p;for(let m=0;m<u.length;m++){let _=u[m],v=_.b===f?1:-1;for(let y=m+1;y<u.length;y++){let T=u[y],S=T.a===f?1:-1,w=(_.dx*T.dx+_.dz*T.dz)*v*S;w>d&&(d=w,p=[m,y])}}if(!p)break;let g=u.splice(p[1],1)[0],x=u.splice(p[0],1)[0];f.continuation.set(x,g),f.continuation.set(g,x)}}let h=[];function c(f,u){if(u.traced)return;let d=f,p=u,g=[d],x=[],m=0,_=0;for(;p&&!p.traced;){p.traced=!0,x.push(p);let S=p.a===d?p.b:p.a,w=p.a===d?1:-1,A=p.dx*w,b=p.dz*w,M=Math.min(p.length,32),E=l((d.x+S.x)/2,(d.z+S.z)/2,A,b,p);m+=Math.sign(E)*M,_+=w*M*(p.reverse?-1:1),d=S,g.push(d),p=d.continuation.get(p)}(m<-10||Math.abs(m)<=10&&_<0)&&(g.reverse(),x.reverse());let v=0,y=x.map((S,w)=>{let A=g[w],b=S.a===A?1:-1,M={track:S,a:A,start:v,dx:S.dx*b,dz:S.dz*b};return v+=S.length,S.span=M,M}),T={spans:y,length:v,closed:g.at(-1)===g[0],stops:[]};for(let S of y)S.trail=T;h.push(T)}for(let f of t.values())for(let u of f.edges)f.continuation.has(u)||c(f,u);for(let f of i)c(f.a,f);return{trails:h,edges:i,near:a,parallel:l}}function oa(n,t,e){let{spans:i,length:s}=n,r=0,o=i.length-1,a=n.closed?(t%s+s)%s:Math.max(0,Math.min(s,t));for(;r<o;){let h=r+o+1>>1;i[h].start<=a?r=h:o=h-1}let l=i[r];return e.x=l.a.x+l.dx*(a-l.start),e.z=l.a.z+l.dz*(a-l.start),l}function wm(n,t){let e=n.continuation.get(t);if(!e)return[-t.dz,t.dx];let i=e.a===n==(t.a===n)?-1:1,s=t.dx+e.dx*i,r=t.dz+e.dz*i,o=s*t.dx+r*t.dz;return[-r/o,s/o]}function Tm(n,t,e,i,s,r,o,a,l){let h=new Nt(l),c=r-o/2,f=r+o/2,u=[[e.a.x+i[0]*c,e.a.z+i[1]*c],[e.a.x+i[0]*f,e.a.z+i[1]*f],[e.b.x+s[0]*f,e.b.z+s[1]*f],[e.b.x+s[0]*c,e.b.z+s[1]*c]];for(let d of[0,1,2,0,2,3])n.push(u[d][0],a,u[d][1]),t.push(h.r,h.g,h.b)}function Nf(n,t,e){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new Ge(i);return s.colorSpace=de,s.anisotropy=4,new Ce({map:s})}function Tb(n,t,e,i,s,r,o,a){let l=n.props,h=Math.atan2(i,s),c=(x,m,_)=>[t+i*m-s*x,_,e+s*m+i*x],f=(x,m,_,v,y,T,S)=>l.box(...c(x,m,_),v,y,T,S,h),u=Array.isArray(r)?r[2]:r.en,d=Array.isArray(r)?r[3]:r.zh;if(o%4!==1&&a.length>120){f(-1.71,-1.25,.078,1.14,.156,11.6,11183773),f(-1.19,-1.25,.161,.08,.009,11.55,15255401),f(-1.71,-1,2.57,1.23,.15,9.5,14803676),f(-1.13,-1,2.52,.038,.055,9.43,4746077),f(-2.23,-2.48,1.11,.05,.065,6.35,10528935),f(-2.23,-2.48,.43,.05,.065,6.35,10528935);for(let x of[-6,-3,0,3])l.rod(c(-2.19,x,.16),c(-2.19,x,2.52),.044,11515570);for(let x=-5.5;x<=.7;x+=.47)l.rod(c(-2.23,x,.41),c(-2.23,x,1.12),.016,10265761);f(-1.91,-2.25,.61,.42,.12,2.9,7042929),f(-2.11,-2.25,.37,.07,.47,2.7,8227459)}l.rod(c(-1.75,4.4,.12),c(-1.75,4.4,2.63),.048,5993832);let g=u||d?Nf((x,m,_)=>{x.fillStyle="#f3f0e2",x.fillRect(0,0,m,_),x.fillStyle="#285b48",x.fillRect(0,0,m,31),x.textAlign="center",x.fillStyle="#fff",x.font="bold 20px sans-serif",x.fillText("\u96FB\u8ECA\u7AD9  TRAM STOP",m/2,23,m-12),x.fillStyle="#203731",x.font="bold 26px sans-serif",x.fillText(d||"",m/2,63,m-12),x.font="bold 18px sans-serif",x.fillText(u||"",m/2,92,m-10)},256,104):null;n.signs.push({x:t+i*4.4+s*1.75,z:e+s*4.4-i*1.75,yaw:h,signMaterial:g})}function Ab(n,t,e,i){let s=new Map;function r(c,f){let u=bb(c,f,Gs);return s.has(u)||s.set(u,{x:Math.floor(c/Gs)*Gs+Gs/2,z:Math.floor(f/Gs)*Gs+Gs/2,rails:[],colors:[],wires:[],props:Df(),signs:[]}),s.get(u)}for(let c of t.edges){let{a:f,b:u}=c,d=r((f.x+u.x)/2,(f.z+u.z)/2),p=wm(f,c),g=wm(u,c);for(let x of[-1,1]){let m=x*Lf/2;Tm(d.rails,d.colors,c,p,g,m,.145,.032,3618354),Tm(d.rails,d.colors,c,p,g,m+x*.019,.063,.036,10527391)}d.wires.push(f.x,Ws,f.z,u.x,Ws,u.z)}for(let c of t.trails){let f={};for(let u=14;u<c.length-3;u+=34){let{dx:d,dz:p,track:g}=oa(c,u,f),{x,z:m}=f,_=t.parallel(x,m,d,p,g);if(_<0)continue;let v=r(x,m),y,T=i.around(x,m);for(let A=4.95;A<16;A+=.5){let b=x+A*p,M=m-A*d,E=i.nearest(b,M,null,null,T,!0);if(!(E&&E.d<E.e.r.w/2+.55)){y=[b,0,M];break}}if(!y)continue;let S=[y[0],6.32,y[2]],w=[x-p*(_+.25),5.93,m+d*(_+.25)];v.props.rod(y,S,.085,6517611),v.props.rod(y,[y[0],.62,y[2]],.12,5595739),v.wires.push(...S,...w,x,Ws+.42,m,x,Ws,m),_&&v.wires.push(...w,w[0],Ws,w[2])}}let o=[];for(let[c,f]of e.entries()){let[u,d]=Array.isArray(f)?f:f.p||[f.x,f.z],p=9,g;for(let b of t.near(u,d)){let M=Math.max(0,Math.min(b.length,(u-b.a.x)*b.dx+(d-b.a.z)*b.dz)),E=b.a.x+b.dx*M,R=b.a.z+b.dz*M,C=Math.hypot(u-E,d-R);C>=p||(p=C,g={x:E,z:R,t:M,edge:b})}if(!g)continue;let{edge:x,t:m}=g,{trail:_,start:v,dx:y,dz:T}=x.span,S=v+(x.a===x.span.a?m:x.length-m);if(_.stops.some(b=>Math.abs(b-S)<16))continue;_.stops.push(S);let w=g.x,A=g.z;o.some(b=>(b.x-w)**2+(b.z-A)**2<3.4**2&&b.dx*y+b.dz*T>.6)||(o.push({x:w,z:A,dx:y,dz:T}),Tb(r(w,A),w,A,y,T,f,c,_))}let a=Nf((c,f,u)=>{c.fillStyle="#f5f3e7",c.fillRect(0,0,f,u),c.fillStyle="#2d5e4d",c.fillRect(10,10,f-20,88),c.textAlign="center",c.fillStyle="white",c.font="bold 65px sans-serif",c.fillText("\u96FB",f/2,77),c.fillStyle="#2d5e4d",c.font="bold 29px sans-serif",c.fillText("\u96FB\u8ECA\u7AD9",f/2,142),c.font="bold 17px sans-serif",c.fillText("TRAM STOP",f/2,177)},128,192)||new Ce({color:16118759}),l=new Ve(.37,.54),h=[];for(let c of s.values()){let f=new fe;if(f.visible=!1,h.push({x:c.x,z:c.z,group:f}),c.rails.length){let d=new ne,p=Mm(c.rails,c.colors);d.setAttribute("position",new Ft(p.positions,3)),d.setAttribute("color",new Ft(p.colors,3)),d.computeVertexNormals();let g=new Zt(d,vb);g.receiveShadow=!0,f.add(g)}let u=c.props.finish();if(u){let d=u.attributes.position;for(let g=0;g<d.count;g++)d.setY(g,d.getY(g)+Mt(d.getX(g),d.getZ(g)));let p=new Zt(u,yb);p.userData.solid=!0,p.receiveShadow=!0,f.add(p)}if(c.wires.length){let d=new ne;d.setAttribute("position",new Ft(bm(c.wires),3)),f.add(new Pl(d,_b))}for(let{x:d,z:p,yaw:g,signMaterial:x}of c.signs){let m=new Zt(l,x||a);m.scale.x=x?2.6:1,m.rotation.y=g+Math.PI/2,m.position.set(d+.055*Math.cos(g),Mt(d,p)+2.37,p-.055*Math.sin(g));let _=m.clone();_.rotation.y+=Math.PI,_.position.set(d-.055*Math.cos(g),Mt(d,p)+2.37,p+.055*Math.sin(g)),f.add(m,_)}n.add(f)}return(c,f)=>{for(let u of h)u.group.visible=Math.abs(u.x-c)<348&&Math.abs(u.z-f)<348}}function Eb(n){let[,t,e,i]=Uf[n],s=Df(),r=Df(),o=2632747,a=8748137,l=n===0?6503723:t,h=s.box;h(0,.4,0,1.72,.33,8.18,o),h(0,.79,0,1.99,.51,8.44,t),h(0,2.64,0,2.01,.81,8.47,t),h(0,4.37,0,1.97,.23,8.48,t);for(let[u,d,p,g]of[[4.49,2.04,8.57,12104872],[4.56,1.96,8.51,14276297],[4.61,1.75,8.38,14144196],[4.65,1.48,8.22,13091252]])h(0,u,0,d,.085,p,g);for(let u of[-1,1]){h(u*1.004,2.7,0,.023,.47,7.98,e),h(u*1.022,2.425,0,.017,.044,8.33,i),h(u*1.004,.835,0,.024,.26,7.96,e),h(u*1.024,1.012,0,.025,.043,8.37,i);for(let[d,p]of[[1.65,1.22],[3.68,1.29]]){h(u,d+p/2-.024,0,.084,.064,8.42,t),h(u,d-p/2+.024,0,.084,.064,8.42,t);for(let g=0;g<=9;g++){let x=(g-4.5)*.928;if(h(u,d,x,.092,p,g===0||g===9?.14:.08,t),g===9)continue;let m=u===-1&&d<2&&(g===0||g===8),_=x+.464;if(r.pane(u*.989,d,_,.84,p-.12,u*Math.PI/2),m)h(u*1.027,d,_,.045,p,.037,l),h(u*1.036,d-.16,_-.1,.052,.28,.026,14990955),h(u*1.036,d-.16,_+.1,.052,.28,.026,14990955),h(u*1.005,.54,_,.08,.12,.88,o);else if(h(u*1.006,d-.12,_,.035,.035,.85,l),h(u*.73,d-.38,_,.46,.09,.42,5651761),h(u*.72,d-.17,_-.22,.44,.46,.08,7754308),(g+n+ +(u>0))%3===0){let v=[7110800,7816017,10128229,4941408][(g+n)%4];h(u*.67,d-.12,_,.27,.44,.24,v);let y=g%2?13012584:11893854;s.rod([u*.67,d+.11,_],[u*.67,d+.34,_],.101,y),h(u*.67,d+.315,_-.046,.19,.105,.13,2565923)}}}}for(let u of[-1,1]){h(0,.78,u*4.28,1.78,.68,.2,t),h(0,.81,u*4.387,1.54,.49,.018,e),h(0,2.64,u*4.25,1.83,.82,.24,t),h(0,2.68,u*4.377,1.64,.54,.018,e),h(0,4.38,u*4.28,1.78,.26,.15,t),h(0,.36,u*4.34,1.78,.13,.14,o);for(let[d,p]of[[1.65,1.22],[3.68,1.29]]){r.pane(0,d,u*4.355,1.78,p-.09,u<0?Math.PI:0);for(let g of[-.886,-.298,.298,.886])h(g,d,u*4.37,.084,p,.1,t);h(0,d+p/2-.027,u*4.37,1.86,.058,.1,t),h(0,d-p/2+.027,u*4.37,1.86,.058,.1,t)}h(0,4.77,u*3.82,.89,.18,.26,e),s.rod([0,.729,u*4.4],[0,.729,u*4.45],.15,a),s.rod([0,.729,u*4.45],[0,.729,u*4.47],.115,u>0?16772523:15575649);for(let d of[-1,1])s.rod([d*.67,.56,u*4.4],[d*.67,.56,u*4.435],.054,10237738)}for(let u of[-1.52,1.52]){s.rod([-.69,.29,u],[.69,.29,u],.1,o);for(let d of[-Lf/2,Lf/2])s.rod([d-.09,.31,u],[d+.09,.31,u],.3,o),s.rod([d+.095,.31,u],[d+.11,.31,u],.178,5000521)}h(.43,1.47,3.58,.38,.64,.28,5076105),s.rod([.43,1.83,3.6],[.43,2.06,3.6],.12,12421988),h(.43,2.045,3.58,.24,.08,.24,2435883),h(0,4.76,.63,.46,.16,.51,o),s.rod([0,4.81,.64],[0,Ws-.04,-2.68],.047,o),s.rod([0,4.75,.17],[0,5.21,-.91],.024,a),h(0,Ws-.035,-2.69,.13,.064,.27,4275764);let c=new fe,f=new Zt(s.finish(),new wn({vertexColors:!0,roughness:.55,metalness:.09}));return f.receiveShadow=!0,c.add(f,new Zt(r.finish(),Mb)),c}function Rb(){let n=[];function t(e,i,s,r,o,a,l,h=1){let c=new Ve(e,i);c.rotateY(a),c.translate(s,r,o);let f=c.attributes.uv;for(let u=0;u<f.count;u++)f.setXY(u,.001+f.getX(u)*(h-.002),1-(l+1)/4+.004+f.getY(u)*.242);n.push(c)}for(let e of[-1,1]){let i=e>0?0:Math.PI;t(.99,.32,0,2.68,e*4.39,i,1,.25),t(.85,.13,0,4.775,e*3.953,i,2,.25),t(5,.43,e*1.019,2.7,0,e*Math.PI/2,0)}return Rm(n)}function Cb(n,t){let[e,i,s,,r]=Uf[n],[o,a]=Em[t],l=h=>"#"+h.toString(16).padStart(6,"0");return Nf((h,c)=>{h.fillStyle=l(s),h.fillRect(0,0,c,128),h.fillStyle=l(i),h.fillRect(0,9,c,4),h.fillRect(0,115,c,4),h.textAlign="center",h.font="bold 53px serif",h.fillText(r,c/2,83,c-68),h.fillStyle="#1a2521",h.fillRect(0,128,256,128),h.fillStyle="#f8e6b4",h.font="bold 46px sans-serif",h.fillText(o,128,185,241),h.font="bold 24px sans-serif",h.fillText(a,128,226,244),h.fillStyle="#ede3c5",h.fillRect(0,256,256,128),h.fillStyle="#3f4e43",h.font="bold 87px sans-serif",h.fillText(String(e),128,351)},1024,512)}function Ib(){let t=new Uint8Array(4096);for(let s=0;s<32;s++){let r=(s-15.5)/16;for(let o=0;o<32;o++){let a=(o-15.5)/16;t[(s*32+o)*4+3]=Math.round(84*Math.exp(-((a*1.9)**4+(r*1.15)**10)))}}let e=new ki(t,32,32);e.magFilter=e.minFilter=ln,e.needsUpdate=!0;let i=new Zt(new Ve(3.4,10.2),new Ce({map:e,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.021,i}var aa=7.2,Pb=1.25;function zb(n){let t=[],e=n.length-(n.closed?0:4.6),i=n.stops.sort((o,a)=>o-a).filter(o=>o>12&&o<e-12),s=n.closed?0:4.6,r=0;for(let o of[...i,e]){let a=(o-s)/aa,l=Math.min(Pb,a),h=!n.closed||s>0?l:0,c=!n.closed||o<e?l:0,f=a+(h+c)/2,u=o===e?0:6.4;t.push({from:s,to:o,start:r,duration:f,dwell:u,acceleration:h,braking:c}),s=o,r+=f+u}return{trips:t,cycle:r+(n.closed?0:3)}}function Am(n,t){let e=0,i=n.trips.length-1;for(;e<i;){let o=e+i+1>>1;n.trips[o].start<=t?e=o:i=o-1}let s=n.trips[e],r=t-s.start;return r<s.acceleration?s.from+aa*r*r/(2*s.acceleration):r<=s.duration-s.braking?s.from+aa*(r-s.acceleration/2):r<=s.duration?s.to-aa*(s.duration-r)**2/(2*s.braking):r<s.duration+s.dwell?s.to:null}function Cm(n,t,e){if(!t.tracks?.length)return()=>[];let i=wb(t.tracks),s=Ab(n,i,t.tramStops||[],e),r=[];for(let d of i.trails){if(d.length<58)continue;let p=zb(d),g=d.spans.reduce((y,T)=>T.a.x<y.a.x?T:y),m=(d.spans.reduce((y,T)=>T.a.x>y.a.x?T:y).start-g.start+d.length)%d.length,_=d.spans.reduce((y,T)=>T.a.z>y.a.z?T:y).start,v=Math.max(1,Math.round(d.length/205));for(let y=0;y<v;y++){let T=(r.length+Math.round(d.length))%Uf.length;r.push({trail:d,service:p,offset:(y+.34)*p.cycle/v,variant:T,west:g.start,eastboundLength:m,turnaround:_,model:null,labels:null})}}let o=new Map,a=new Map,l=Rb(),h=Ib(),c={},f={},u={};return(d,p,g)=>{s(d,p);let x=[];for(let m of r){let _=(g+m.offset)%m.service.cycle,v=Am(m.service,_);if(v!==null){let R=oa(m.trail,v,c);if(Math.abs(c.z-3307)<8&&Math.abs(c.x-1510)<44&&(g%32<16||g%32>30)){let C=R.dx>0?1494-c.x:c.x-1527;if(C>=-2&&C<10){let P=g-(m.lastTime??g),F=Math.min(P,Math.max(0,P*(1-C/10)));m.offset=(m.offset-F+m.service.cycle)%m.service.cycle,_=(g+m.offset)%m.service.cycle,v=Am(m.service,_),v!==null&&oa(m.trail,v,c)}}}let y=g-m.lastTime,T=y>0&&v!==null&&m.previous!=null?Math.min(aa,Math.abs(v-m.previous)/y):0;m.previous=v,m.lastTime=g;let S=v!==null&&(c.x-d)**2+(c.z-p)**2<255**2;if(m.model&&(m.model.visible=S),!S)continue;Math.hypot(c.x-d,c.z-p)<76&&x.push({id:m,x:c.x,z:c.z,speed:T});let w=(v-m.west+m.trail.length)%m.trail.length,A=0;m.trail.closed?A=+(w<m.eastboundLength):v<m.turnaround&&(A=2);let b=m.variant*Em.length+A;a.has(b)||a.set(b,Cb(m.variant,A)),m.model||(o.has(m.variant)||o.set(m.variant,Eb(m.variant)),m.model=o.get(m.variant).clone(),m.model.add(h.clone()),m.labels=new Zt(l,a.get(b)),m.labels.material&&m.model.add(m.labels),n.add(m.model)),m.labels.material=a.get(b),oa(m.trail,v+1.52,f),oa(m.trail,v-1.52,u);let M=Mt(f.x,f.z),E=Mt(u.x,u.z);m.model.rotation.order="YXZ",m.model.rotation.x=-Math.atan2(M-E,3.04),m.model.position.set((f.x+u.x)/2,(M+E)/2,(f.z+u.z)/2),m.model.rotation.y=Math.atan2(f.x-u.x,f.z-u.z)}return x}}var De=.135,Xi=128,Xs=32,Ec=9148054,to=4279888,Lb=11119008,Db=4683879,Ub='Arial, "Noto Sans CJK TC", "PingFang TC", sans-serif',Nb=/^(primary|secondary|trunk)(?:_link)?$/,Bb=[["Sham Shui Po","\u6DF1\u6C34\u57D7",-785,-2292],["Prince Edward","\u592A\u5B50",-175,-1601],["Mong Kok","\u65FA\u89D2",-69,-1057],["Mong Kok East","\u65FA\u89D2\u6771",272,-1330],["Olympic","\u5967\u904B",-1005,-867],["Yau Ma Tei","\u6CB9\u9EBB\u5730",57,-334],["Jordan","\u4F50\u6566",172,558],["Tsim Sha Tsui","\u5C16\u6C99\u5480",240,1373],["East Tsim Sha Tsui","\u5C16\u6771",449,1535],["Kowloon","\u4E5D\u9F8D",-865,562],["Austin","\u67EF\u58EB\u7538",-350,638],["Hung Hom","\u7D05\u78E1",1262,786],["Ho Man Tin","\u4F55\u6587\u7530",1303,69],["To Kwa Wan","\u571F\u74DC\u7063",1818,-772],["Whampoa","\u9EC3\u57D4",2013,561],["Nam Cheong","\u5357\u660C",-1699,-1801],["Shek Kip Mei","\u77F3\u7864\u5C3E",-115,-2425],["Sung Wong Toi","\u5B8B\u7687\u81FA",2171,-1751],["Kennedy Town","\u5805\u5C3C\u5730\u57CE",-4288,3187],["HKU","\u9999\u6E2F\u5927\u5B78",-3554,2882],["Sai Ying Pun","\u897F\u71DF\u76E4",-2819,2720],["Sheung Wan","\u4E0A\u74B0",-1788,2570],["Hong Kong","\u9999\u6E2F",-1289,2911],["Central","\u4E2D\u74B0",-1142,3134],["Admiralty","\u91D1\u9418",-506,3432],["Wan Chai","\u7063\u4ED4",295,3590],["Exhibition Centre","\u6703\u5C55",586,3144],["Causeway Bay","\u9285\u947C\u7063",1374,3319],["Tin Hau","\u5929\u540E",2258,3070],["Fortress Hill","\u70AE\u53F0\u5C71",2402,2485],["North Point","\u5317\u89D2",3169,2114],["Quarry Bay","\u9C02\u9B5A\u6D8C",4018,2418],["Tai Koo","\u592A\u53E4",4773,2809],["Sai Wan Ho","\u897F\u7063\u6CB3",5388,3142],["Shau Kei Wan","\u7B72\u7B95\u7063",6068,3426],["Heng Fa Chuen","\u674F\u82B1\u90A8",7183,3691],["Chai Wan","\u67F4\u7063",6917,5027],["Ocean Park","\u6D77\u6D0B\u516C\u5712",445,6805],["Wong Chuk Hang","\u9EC3\u7AF9\u5751",-256,6881],["Lei Tung","\u5229\u6771",-1450,7541],["South Horizons","\u6D77\u6021\u534A\u5CF6",-2194,7426]];function la(n,t,e=Xs){return`${Math.floor(n/e)},${Math.floor(t/e)}`}function Ys(n,t,e,i,s,r){for(let o=Math.floor(e/Xs);o<=Math.floor(s/Xs);o++)for(let a=Math.floor(i/Xs);a<=Math.floor(r/Xs);a++){let l=`${o},${a}`;n.has(l)||n.set(l,[]),n.get(l).push(t)}}function Fb(n,t){let e=new Map,i=new Map;for(let l of n)if(!(!(l.w>2)||l.tunnel))for(let h=1;h<l.p.length;h++){let[c,f]=l.p[h-1],[u,d]=l.p[h],p=Math.hypot(u-c,d-f);if(p<.06)continue;let g={x:c,z:f,length:p,dx:(u-c)/p,dz:(d-f)/p,half:l.w/2,kind:l.kind,name:l.en||l.name,zh:l.zh},x=g.half+20;Ys(e,g,Math.min(c,u)-x,Math.min(f,d)-x,Math.max(c,u)+x,Math.max(f,d)+x)}for(let l of t){let h=l.p.map(f=>f[0]),c=l.p.map(f=>f[1]);Ys(i,l.p,Math.min(...h),Math.min(...c),Math.max(...h),Math.max(...c))}function s(l,h){for(let c of i.get(la(l,h))||[]){let f=!1;for(let u=0,d=c.length-1;u<c.length;d=u++){let[p,g]=c[u],[x,m]=c[d];g>h!=m>h&&l<(x-p)*(h-g)/(m-g)+p&&(f=!f)}if(f)return!0}return!1}function r(l,h){let c=1/0;for(let f of e.get(la(l,h))||[]){let u=Math.max(0,Math.min(f.length,(l-f.x)*f.dx+(h-f.z)*f.dz));c=Math.min(c,Math.hypot(l-f.x-u*f.dx,h-f.z-u*f.dz)-f.half)}return c}function o(l,h,c){let f=[];for(let u of e.get(la(l,h))||[]){let d=Math.max(0,Math.min(u.length,(l-u.x)*u.dx+(h-u.z)*u.dz)),p=u.x+d*u.dx,g=u.z+d*u.dz,x=Math.sign((h-g)*u.dx-(l-p)*u.dz)||1,m=-u.dz*x,_=u.dx*x,v=Math.hypot(l-p,h-g)-u.half;if(v>c||v<-5)continue;let y={x:p+m*(u.half+.6),z:g+_*(u.half+.6),dx:u.dx*x,dz:u.dz*x},T=Math.hypot(l-y.x,h-y.z)+(Nb.test(u.kind)?0:1.4);f.push({...y,edge:u,score:T})}return f.sort((u,d)=>u.score-d.score),f.find(u=>r(u.x,u.z)>.19&&!s(u.x,u.z))}function a(l,h=0,c=0){for(let f of[-h/2,0,h/2])for(let u of[-c/2,c/2]){let d=Tt(l,f,u);if(r(d.x,d.z)<.16||s(d.x,d.z))return!1}return!0}return{curb:o,roadClearance:r,insideBuilding:s,free:a}}function Tt(n,t,e){return{...n,x:n.x+n.dx*t-n.dz*e,z:n.z+n.dz*t+n.dx*e}}function Bn(n){return Mt(n.x,n.z)}function ca(n,t){return{box:(e,i,...s)=>n.box(e,t+i,...s),sign:(e,i,...s)=>n.sign(e,t+i,...s)}}function zm(n,t,e,i,s,r){let o=Math.min(s,...[-1,0,1].flatMap(a=>[-1,0,1].map(l=>Bn(Tt(t,a*e/2,l*i/2))-.35)));n.box(t,(o+s)/2,e,s-o,i,r)}function eo(n,t){let e=Math.hypot(t[0]-n[0],t[1]-n[1]);return{x:n[0],z:n[1],dx:(t[0]-n[0])/e,dz:(t[1]-n[1])/e,length:e}}function Ob(){let n=[],t=new Map,e=1024;function i(s,r,o,a){if(t.has(s))return t.get(s);let l=n.at(-1);if(l&&l.x+r+2>e&&(l.x=2,l.y+=l.row,l.row=0),!l||l.y+o+2>e){let d=document.createElement("canvas");d.width=d.height=e;let p=new Ge(d);p.colorSpace=de,p.anisotropy=4,l={c:d.getContext("2d"),x:2,y:2,row:0,material:new Ce({map:p,alphaTest:.42,toneMapped:!1})},n.push(l)}let{x:h,y:c,c:f}=l;f.save(),f.translate(h,c),f.beginPath(),f.rect(0,0,r,o),f.clip(),a(f,r,o),f.restore();let u={material:l.material,u:(h+.5)/e,v:1-(c+o-.5)/e,U:(h+r-.5)/e,V:1-(c+.5)/e};return t.set(s,u),l.x+=r+4,l.row=Math.max(l.row,o+4),u}return i}function Lm(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#ba172b",n.beginPath(),n.arc(0,0,1,0,Math.PI*2),n.fill(),n.lineWidth=.13,n.lineCap="round",n.strokeStyle="white",n.beginPath(),n.moveTo(0,-.68),n.lineTo(0,.68),n.moveTo(-.51,-.53),n.bezierCurveTo(-.53,-.19,-.21,-.12,0,-.12),n.bezierCurveTo(.21,-.12,.53,-.19,.51,-.53),n.moveTo(-.51,.53),n.bezierCurveTo(-.53,.19,-.21,.12,0,.12),n.bezierCurveTo(.21,.12,.53,.19,.51,.53),n.stroke(),n.restore()}function Rn(n,t,e,i,s,r,o=600){n.font=`${o} ${r}px ${Ub}`,n.fillText(t,e,i,s)}function Im(n,t,e,i){return n(`mtr:${t}:${i}`,256,64,s=>{s.fillStyle="#30363c",s.fillRect(0,0,256,64),s.fillStyle="#51595e",s.fillRect(0,59,256,5),Lm(s,31,32,21),s.fillStyle="#f3f5f7",Rn(s,e,61,29,i?123:179,22),Rn(s,t,61,48,i?123:179,16),i&&(s.fillStyle="#178653",s.fillRect(188,9,23,46),s.fillStyle="#f7fcf6",Rn(s,"\u51FA\u53E3",189,28,20,12),Rn(s,"EXIT",191,44,17,8),s.fillStyle="#267293",s.fillRect(214,9,38,46),s.fillStyle="#f7fbff",Rn(s,i,218,44,30,29,700))})}function kb(n,t,e){let i=t.name||"Bus Stop",s=t.zh||t["name:zh"]||"\u5DF4\u58EB\u7AD9",r=`bus:${e}:${i}:${s}`;return n(r,96,128,o=>{o.fillStyle=e?"#ffd439":"#b51728",o.fillRect(0,0,96,128),o.fillStyle=e?"#173c75":"#f9f7ec",Rn(o,e?"\u57CE\u5DF4 CITYBUS":"\u4E5D\u5DF4 KMB",7,19,83,17,750),o.fillStyle="#f5f2e9",o.fillRect(5,27,86,95),o.fillStyle="#16202b",Rn(o,s,10,43,76,13),Rn(o,i,10,54,76,9);for(let a=62;a<115;a+=11)o.fillStyle=a===62?e?"#244b76":"#a32230":"#575e62",o.fillRect(10,a,16,6),o.fillStyle="#959da0",o.fillRect(31,a,49,2),o.fillRect(31,a+4,34,1)})}function Hb(n){return n("kmb-middle-road",128,160,t=>{t.fillStyle="#ad1c36",t.beginPath(),t.arc(64,62,59,0,Math.PI*2),t.fill(),t.fillRect(9,127,110,31),t.fillStyle="#f7f3ee",Rn(t,"\u4E5D\u5DF4 KMB",30,27,67,17,750),Rn(t,"BUS STOP",29,105,70,17,750),Rn(t,"\u5C16\u6C99\u5480\u4E2D\u9593\u9053",23,139,84,11),Rn(t,"MIDDLE ROAD TSIM SHA TSUI",17,153,95,8,750),t.fillRect(20,37,88,50),t.strokeStyle="#a7a2a0",t.beginPath();for(let e=1;e<4;e++)t.moveTo(20+22*e,37),t.lineTo(20+22*e,87),t.moveTo(20,37+12.5*e),t.lineTo(108,37+12.5*e);t.stroke(),t.fillStyle="#313032",Rn(t,"\u8DEF\u7DDA\u865F  ROUTE NOS.",26,47,75,9,750);for(let e=54;e<81;e+=12)for(let i=26;i<100;i+=22)t.fillRect(i,e,10,5)})}function Vb(n){let t=new Map,e=new xe,i=new xe({transparent:!0,opacity:.39,depthWrite:!1}),s=new Ne(1,1,1),r=new le,o=new Nt;function a(u){let d=la(u.x,u.z,Xi);return t.has(d)||t.set(d,{x:(Math.floor(u.x/Xi)+.5)*Xi,z:(Math.floor(u.z/Xi)+.5)*Xi,boxes:new Map,faces:new Map}),t.get(d)}function l(u,d,p,g,x,m,_=!1,v=0,y=0){let T=a(u),S=_?i:e;T.boxes.has(S)||T.boxes.set(S,[]),T.boxes.get(S).push({p:u,y:d,length:p,height:g,width:x,hex:m,roll:v,pitch:y})}function h(u,d,p,g,x,m,_=x){let v=eo([u.x,u.z],[p.x,p.z]);v.length<.025||l(Tt(v,v.length/2,0),(d+g)/2,Math.hypot(v.length,g-d),x,_,m,!1,0,Math.atan2(g-d,v.length))}function c(u,d,p,g,x,m=!1,_=0){let v=a(u);v.faces.has(x.material)||v.faces.set(x.material,{pos:[],uv:[]});let{pos:y,uv:T}=v.faces.get(x.material),S=Tt(u,(m?1:-1)*p/2,0),w=Tt(u,(m?-1:1)*p/2,0),A=(m?-1:1)*p/2*Math.tan(_),b=[S.x,d-g/2-A,S.z],M=[w.x,d-g/2+A,w.z],E=[S.x,d+g/2-A,S.z],R=[w.x,d+g/2+A,w.z];y.push(...b,...M,...R,...b,...R,...E);let{u:C,v:P,U:F,V:L}=x;T.push(C,P,F,P,F,L,C,P,F,L,C,L)}function f(){for(let p of t.values()){let g=new fe;for(let[x,m]of p.boxes){let _=new cn(s,x,m.length);for(let v=0;v<m.length;v++){let{p:y,y:T,length:S,height:w,width:A,hex:b,roll:M,pitch:E}=m[v];r.position.set(y.x,T,y.z),r.rotation.set(M,-Math.atan2(y.dz,y.dx),E,"YZX"),r.scale.set(S,w,A),r.updateMatrix(),_.setMatrixAt(v,r.matrix),_.setColorAt(v,o.setHex(b))}_.receiveShadow=x===e,_.userData.solid=!0,g.add(_)}for(let[x,{pos:m,uv:_}]of p.faces){let v=new ne;v.setAttribute("position",new Ft(m,3)),v.setAttribute("uv",new Ft(_,2)),g.add(new Zt(v,x))}p.boxes.clear(),p.faces.clear(),p.chunk=g,g.visible=!1,n.add(g)}let u=1/0,d=1/0;return(p,g)=>{if(Math.abs(u-p)<12&&Math.abs(d-g)<12)return;u=p,d=g;let x=415+Math.min(115,Math.max(0,Bn({x:p,z:g})-20));for(let m of t.values())m.chunk.visible=Math.abs(p-m.x)<x&&Math.abs(g-m.z)<x}}return{box:l,beam:h,sign:c,flush:f}}function Gb(n,t){if(n.z>1200&&n.z<1850&&n.x>90&&n.x<700)return/^[J-NP-R]/.test(n.ref)?["East Tsim Sha Tsui","\u5C16\u6771"]:["Tsim Sha Tsui","\u5C16\u6C99\u5480"];if(n.x>-1390&&n.x<-935&&n.z>3e3&&n.z<3270)return["Central","\u4E2D\u74B0"];let e=["MTR","\u6E2F\u9435"],i=390;for(let[s,r,o,a]of t){let l=Math.hypot(o-n.x,a-n.z);if(l<310&&[n.station,n.name].some(h=>h===s||h===r))return[s,r];l<i&&(i=l,e=[s,r])}return e}function Bf(n,t,e,i,s,r,o,a=!1,l=5){let h=s/l,c=f=>e+r*(1-(2*f/s)**2);for(let f=0;f<l;f++){let u=f*h-s/2,d=u+h,p=c(u),g=c(d),x=-Math.atan2(g-p,h);n.box(Tt(t,0,(u+d)/2),(p+g)/2,i,.09,Math.hypot(h,g-p)+.025,o,a,x)}}function Wb(n,t,e){let o=Bn(Tt(t,-3.6,0));zm(n,t,7.2,8.25,o+De,11579306),n=ca(n,o),n.box(t,3.39,7.2,.52,8.25,11579306),n.box(Tt(t,7.2/2,0),1.69,.28,3.38,8.25,2764848),n.box(t,De+.11,7.2,.22,8.25,7304561);for(let h of[-1,1]){let c=Tt(t,0,h*3.895);n.box(c,1.68,7.2,3.36,.46,11579306),n.box(Tt(c,0,-h*.27),.96,7.2-.66,.047,.05,Ec)}for(let h=0;h<3;h++){let c=.084*(h+1);n.box(Tt(t,-7.2/2-.9+h*.32,0),De+c/2,.33,c,8.25-.48,11579306)}n.box(Tt(t,-7.2/2-1.13,0),De+.01,.33,.02,8.25-.48,13675863),n.box(Tt(t,-7.2/2-2.58,.7),De+.01,2.6,.02,.31,13675863);let l={...Tt(t,-7.2/2-.045,0),dx:-t.dz,dz:t.dx};n.box(l,3.15,8.25-.85,.41,.14,to),n.sign(Tt(l,0,.078),3.15,2.6,.4,e),n.box(Tt(t,0,-8.25/2),2.5,1.75,.44,.12,to),n.sign(Tt(t,0,-8.25/2-.065),2.5,1.75,.438,e,!0)}function Xb(n,t,e,i,s,r){let[o,a]=Gb(i,s),l=String(i.ref||"").trim().slice(0,4),h=e.curb(i.x,i.z,21);if(o==="Central"&&l==="K"){let L={x:i.x,z:i.z,dx:.294,dz:-.956},k=Tt(L,-4,0);e.free(k,7.2,8.25)&&Wb(n,k,Im(t,o,a,l));return}if(!h)return;let c=`${o}:${l}`;if(r.some(L=>L.unique===c&&Math.hypot(L.x-i.x,L.z-i.z)<6))return;r.push({x:i.x,z:i.z,unique:c});let f=Im(t,o,a,l),u=t("mtr-roundel",64,64,L=>Lm(L,32,32,29)),d=/SOGO|Landmark|iSQUARE|World-Wide House|Alexandra House|Hysan Place|Chater House|Times Square|K11/i.test(i.destination||i.name),p=e.insideBuilding(i.x,i.z),g=[Tt(h,0,.25),Tt(h,1.4,.4),Tt(h,-1.4,.4),h].find(L=>e.free(L,.45,.23)),x={x:i.x,z:i.z,dx:h.dx,dz:h.dz},m;for(let[L,k]of[[5.6,2.7],[4.5,2.15],[3.4,1.55]]){if(d||p||m)break;let X=[x,Tt(h,0,k/2+.15),Tt(h,1.8,k/2+.15),Tt(h,-1.8,k/2+.15)].find(J=>Math.hypot(i.x-J.x,i.z-J.z)<6.8&&e.free(J,L,k));X&&(m={p:X,length:L,width:k})}if(g){let L=g,k=ca(n,Bn(L));k.box(L,De+1.39,.115,2.78,.105,Ec),k.box(L,De+.065,.24,.13,.23,to),k.sign(Tt(L,0,.065),2.84,.63,.63,u),k.sign(Tt(L,0,-.065),2.84,.63,.63,u,!0),m||(k.box(L,2.31,1.16,.29,.095,to),k.sign(Tt(L,0,.052),2.31,1.15,.2875,f),k.sign(Tt(L,0,-.052),2.31,1.15,.2875,f,!0))}if(!m)return;let{p:_,length:v,width:y}=m,T=2.6,S=o==="Mong Kok"&&l==="D2",w=o==="Mong Kok"||o==="Tsim Sha Tsui",A=w?11186605:7568757,b=w?7837582:4024153,M=w?9870747:10921112,E=Bn(Tt(_,-v/2,0));zm(n,_,v,y,E+De,M),n=ca(n,E),n.box(_,De+.016,v,.032,y,3423293);for(let L=0;L<7;L++){let k=Tt(_,-v*.27+L*v*.075,0);n.box(k,De+.025,v*.072,.033,y-.27,L===0?13742156:L%2?5594716:6383973),n.box(Tt(k,-v*.034,0),De+.047,.026,.008,y-.28,L===0?15844428:10462106)}n.box(Tt(_,v/2-.11,0),1.13,.16,2,y-.14,2502192),n.box(Tt(_,-v/2-.23,0),De+.009,.34,.018,y*.81,11900228);for(let L of[-1,1]){let k=Tt(_,0,L*(y/2-.08));n.box(k,De+.53,v,1.06,.15,M),n.box(k,1.26,v+.05,.1,.2,A),n.box(k,1.92,v-.22,1.19,.035,Db,!0),n.box(k,T-.1,v+.1,.18,.12,A),n.box(Tt(k,.34,-L*.16),.98,v*.68,.037,.046,11909032);for(let O of[-.48,-.17,.17,.48])n.box(Tt(k,O*v,0),1.95,.075,1.26,.095,A)}if(Bf(n,_,T,v+.58,y+.47,.16,b,w),S){let L=Tt(_,-v/2-.45,0);n.box(L,T+.105,1.18,.22,y+.74,12106418);for(let k of[-1,1]){let O=Tt(_,-v/2+.07,k*(y/2-.07));n.box(O,De+1.18,.29,2.32,.28,11449003),n.box(Tt(O,-.155,0),De+1.24,.025,1.58,.045,10102577)}}let R=Tt(_,-v/2-.06,0),C={x:R.x,z:R.z,dx:-_.dz,dz:_.dx};n.box(C,T-.15,y,y/4,.11,to),n.sign(Tt(C,0,.062),T-.15,y,y/4,f);let P=Tt(_,0,-y/2),F=Math.min(v*.63,2.75);n.box(P,T-.35,F,F/4,.12,to),n.sign(Tt(P,0,-.067),T-.35,F,F/4,f,!0)}function Ac(n,t,e){let i=Math.floor(t.x/Xs),s=Math.floor(t.z/Xs);for(let r=i-1;r<=i+1;r++)for(let o=s-1;o<=s+1;o++)if((n.get(`${r},${o}`)||[]).some(a=>Math.hypot(t.x-a.x,t.z-a.z)<e))return!0;return!1}function Yb(n,t,e,i,s,r,o){let a=e.curb(i.x,i.z,9);if(!a||Ac(r,a,4.8))return;let l=Tt(a,0,.17);if(!e.free(l,.65,.2))return;Ys(r,l,l.x,l.z,l.x,l.z);let h=/ctb|citybus|城巴|nwfb|新巴/i.test(i.operator||"")||!i.operator&&i.z>2160,c=h?15778865:12000561,f=!h&&i.name==="Middle Road Tsim Sha Tsui",u=i.zh||(a.edge.name&&i.name?.includes(a.edge.name)?a.edge.zh:void 0),d=f?Hb(t):kb(t,{...i,zh:u},h),p=ca(n,Bn(l)),g=f?.76:.62,x=f?.95:.827;p.box(l,De+1.03,.088,2.06,.088,h?2377067:Ec),p.box(l,De+.075,.2,.15,.18,Ec),f||p.box(l,2.17,g,x,.085,c),p.sign(Tt(l,0,.049),2.17,g,x,d),p.sign(Tt(l,0,-.049),2.17,g,x,d,!0);let m=i.shelter==="yes"||i.shelter===!0||Ac(s,l,12),_=/Nathan Road|Salisbury Road|Hennessy Road|Des Voeux Road Central|Queensway|Gloucester Road/.test(a.edge.name||"");if(!m&&(i.shelter==="no"||!_||!i.name)||Ac(o,l,22))return;let v=[4.4,-4.4,5.8,-5.8].map(R=>Tt(l,R,1.08)).find(R=>e.free(R,6.4,1.73));if(!v)return;Ys(o,v,v.x,v.z,v.x,v.z);let y=h?6783624:7439226,T=Math.max(...[-2.66,0,2.66].map(R=>Bn(Tt(v,R,.65)))),S=ca(n,T),w=7897727;for(let R of[-2.66,0,2.66]){let C=Tt(v,R,.65),P=Bn(C)+De,F=T+De+2.38;n.box(C,(P+F)/2,.13,F-P,.14,w),S.box(Tt(C,0,-.4),2.52,.097,.12,1.2,w)}Bf(S,v,2.62,6.05,1.94,.19,y),S.box(Tt(v,0,-.94),2.6,6.11,.16,.095,w),S.box(Tt(v,0,-.996),2.61,6.12,.046,.018,c),S.box(Tt(v,0,.67),1.44,5.35,1.38,.033,7442313,!0),S.box(Tt(v,0,.65),.76,5.4,.079,.1,w),S.box(Tt(v,-1.58,.3),De+.48,1.58,.115,.35,10199448);let A=Tt(v,-1.58,.31),b=Bn(A)+De,M=T+De+.44;n.box(A,(b+M)/2,.11,Math.max(.04,M-b),.28,w);let E=t("bus-shelter",192,40,R=>{R.fillStyle="#ebc741",R.fillRect(0,0,192,40),R.fillStyle="#20282b",Rn(R,"\u5DF4\u58EB\u7AD9  BUS STOP",12,29,165,23,750)});S.sign(Tt(v,1.92,-.999),2.602,1.18,.245,E,!0)}function Pm(n,t){let e=n.z>1320&&n.z<1870&&n.x>340&&n.x<1080,i=n.z>-1400&&n.z<-1120&&n.x>-155&&n.x<160,s=n.z>3070&&n.z<3730&&n.x>-550&&n.x<1100,r=n.z>2710&&n.z<3280&&n.x>-1750&&n.x<-570,o=e;return{roofed:t.covered==="yes"||t.covered===!0||t.covered!=="no"&&(e||s),roof:e?5536360:i?4153688:r?12173242:11120808,deck:r?9608602:Lb,trim:o?14146004:i?11770766:s?12107181:10397604,handrail:r?9676200:7437944,truss:o,glazed:e||r}}function qb(n){let t=[];for(let e=0;e<n.length;e++){let i=n[e],s=t.at(-1),r=n[e+1];if(s){let o=eo(s,i);if(o.length<.18)continue;if(r){let a=eo(i,r);if(a.length>.2&&o.dx*a.dx+o.dz*a.dz>.9986)continue}}t.push(i)}return t}function Zb(n,t,e,i,s,r,o){let a=Bn(i)+De;s-a<=.75||t.roadClearance(i.x,i.z)<.85||t.insideBuilding(i.x,i.z)||Ac(e,i,8.6)||(Ys(e,i,i.x,i.z,i.x,i.z),n.box(i,a+.06,1.02,.36,1.27,10001813),n.box(i,(s+a-.51)/2,.71,s-a-.51,o>4?.95:.78,r.deck),n.box(i,s-.66,1.22,.31,Math.min(2.6,o-.45),r.deck))}function Kb(n,t,e,i,s,r,o){let a=Bn(i),h=(Bn(Tt(i,i.length,0))-a)/i.length,c=Math.atan(h),f=x=>a+((x.x-i.x)*i.dx+(x.z-i.z)*i.dz)*h,u={box(x,m,_,v,y,T,S,w){let A=_>.25;n.box(x,m+f(x),A?_/Math.cos(c):_,v,y,T,S,w,A?c:0)},beam:(x,m,_,v,...y)=>n.beam(x,m+f(x),_,v+f(_),...y),sign:(x,m,_,v,y,T)=>n.sign(x,m+f(x),_,v,y,T,c)},d=r,p=Math.max(1,Math.ceil(i.length/5.7)),g=i.length/p;for(let x=0;x<p;x++){let m=Tt(i,g*(x+.5),0),_=g+.04;u.box(m,d-.28,_,.55,s,o.deck),u.box(m,d+.023,_,.052,s,8752514),o.roofed&&(Bf(u,m,d+2.82,_,s+.43,o.truss?.17:.3,o.roof,!1,3),u.box(Tt(m,-.5*g+.1,0),d+2.77,.13,.11,s+.24,o.trim));for(let v of[-1,1]){let y=Tt(m,0,v*(s/2-.075));if(u.box(y,d-.03,_,.2,.12,o.trim),u.box(y,d+1.06,_,.055,.066,o.handrail),u.box(y,d+.26,_,.045,.046,o.handrail),o.glazed?u.box(y,d+.62,_-.04,.81,.042,7312784,!0):(u.sign(Tt(y,0,.012),d+.65,g,.8,o.rails),u.sign(Tt(y,0,-.012),d+.65,g,.8,o.rails,!0)),o.roofed){let T=Tt(y,-.5*g+.055,0);u.box(T,d+1.4,.14,2.83,.14,o.trim),u.box(Tt(y,0,v*.17),d+2.79,_,.12,.095,o.trim),o.truss&&g>2.3&&(u.beam(T,d+.04,Tt(y,0,0),d+2.7,.14,o.trim,.13),u.beam(Tt(y,0,0),d+2.7,Tt(y,.49*g,0),d+.04,.14,o.trim,.13))}}}if(i.length>4.5){let x=Math.max(2,Math.ceil(i.length/5));for(let m=0;m<=x;m++){let _=Tt(i,i.length*m/x,0);(m===0||m===x||m%4===0||t.roadClearance(_.x,_.z)<2.2)&&Zb(n,t,e,_,d+f(_),o,s)}}}function $b(n,t,e,i,s,r,o){let a=o?e.slice().reverse():e,l=[],h=0;for(let u=1;u<a.length;u++){let d=eo(a[u-1],a[u]);d.length<.18||(l.push({...d,offset:h}),h+=d.length)}if(h<4)return;let c=Mt(...a.at(-1))+De,f=(s-c)/h;for(let u of l){let d=Math.ceil(u.length/.34),p=u.length/d,g=Tt(u,u.length/2,0);if(s-(u.offset+u.length/2)*f-Bn(g)<4.6&&t.roadClearance(g.x,g.z)<.15)return;for(let v=0;v<d;v++){let y=Tt(u,p*(v+.5),0),T=s-(u.offset+p*v)*f,S=Math.max(.36,Math.abs(p*f)+.04);n.box(y,T-S/2,p+.018,S,i,r.deck),n.box(Tt(y,p*.41,0),T+.012,.048,.025,i-.08,11183765)}let m=s-u.offset*f,_=m-u.length*f;for(let v of[-1,1]){let y=Tt(u,0,v*i/2),T=Tt(u,u.length,v*i/2);n.beam(y,m+.98,T,_+.98,.075,r.trim),n.beam(y,m+.25,T,_+.25,.05,r.handrail);for(let S=0;S<d;S+=3){let w=Tt(y,S*p,0);n.box(w,m-S*p*f+.54,.035,.91,.035,r.handrail)}}r.roofed&&n.beam(u,m+2.62,Tt(u,u.length,0),_+2.62,.11,r.roof,i+.28)}}function Jb(n,t,e,i){let s=new Map,r=new Map,o=[],a=t("bridge-railings",256,32,l=>{l.fillStyle="#788680";for(let h=7;h<256;h+=16)l.fillRect(h,0,3,32)});for(let l of i){if(l.p.length<2||l.name==="Avenue of Stars")continue;let h=qb(l.p);if(h.length<2)continue;if(l.kind==="steps"||l.highway==="steps"){o.push({...l,p:h});continue}let c=[],f=!1;for(let g=1;g<h.length;g++){let x=eo(h[g-1],h[g]),m=Math.max(2,Math.ceil(x.length/10));for(let _=0;_<=m;_++){let v=Tt(x,x.length*_/m,0);e.roadClearance(v.x,v.z)<(l.covered==="yes"?8:3.5)&&(f=!0)}c.push(x)}if(!f)continue;let u=Pm(c[0],l);u.rails=a;let d=Math.max(1.55,Math.min(7,Number(l.width)||3.65)),p=5.62+Math.max(0,Math.min(2,(Number(l.layer)||1)-1))*2.54;for(let g of c){let x=Math.max(1,Math.ceil(g.length/12));for(let m=0;m<x;m++){let _=Tt(g,g.length*m/x,0),v=Tt(g,g.length*(m+1)/x,0);Kb(n,e,s,eo([_.x,_.z],[v.x,v.z]),d,p,u)}}for(let[g,x]of h)Ys(r,{x:g,z:x,deckY:Mt(g,x)+p},g-4,x-4,g+4,x+4)}for(let l of o){let h=l.p,c=h[0],f=h.at(-1),u=([x,m])=>(r.get(la(x,m))||[]).filter(_=>Math.hypot(x-_.x,m-_.z)<3.5).sort((_,v)=>Math.hypot(x-_.x,m-_.z)-Math.hypot(x-v.x,m-v.z))[0],d=u(c),p=u(f);if(!!d==!!p)continue;let g=d||p;$b(n,e,h,Math.max(1.45,Math.min(3,Number(l.width)||2.2)),g.deckY,Pm(g,l),!!p)}}function Dm(n,t){let e=new fe;e.name="Mapped transit entrances, bus stops and footbridges";let i=Vb(e),s=Ob(),r=Fb(t.roads||[],t.buildings||[]),o=new Map,a=new Map,l=new Map,h=Bb.slice(),c=t.stations||[];for(let d of c)/MTR|香港鐵路/i.test(d.operator||"")&&!h.some(p=>p[0]===d.name)&&h.push([d.name,d.zh||"\u6E2F\u9435",d.x,d.z]);let f=[];for(let d of t.exits||[])Xb(i,s,r,d,h,f);for(let d of t.busShelters||[]){let p=d.x??d[0],g=d.z??d[1];Number.isFinite(p)&&Number.isFinite(g)&&Ys(o,{x:p,z:g},p,g,p,g)}let u=(t.busStops||[]).slice().sort((d,p)=>Math.floor(d.x/Xi)-Math.floor(p.x/Xi)||Math.floor(d.z/Xi)-Math.floor(p.z/Xi)||+(p.shelter==="yes")-+(d.shelter==="yes"));for(let d of u)Yb(i,s,r,d,o,l,a);return Jb(i,s,r,t.bridges||[]),n.add(e),i.flush()}var Zs=.135,jb=new Ne(1,1,1),Qb=new U(0,1,0);function qs(n){return n.reduce(([t,e],i)=>[t+i[0]/n.length,e+i[1]/n.length],[0,0])}function Mn(n){let t=n.reduce((e,[i,s],r)=>{let[o,a]=n[(r+1)%n.length];return e+i*a-s*o},0);return n.map(([e,i],s)=>{let[r,o]=n[(s+1)%n.length],a=Math.hypot(r-e,o-i),l=Math.sign(t)*(o-i)/a,h=Math.sign(t)*(e-r)/a;return{x:(e+r)/2,z:(i+o)/2,nx:l,nz:h,length:a,angle:Math.atan2(l,h)}}).filter(e=>e.length>.01)}function Fn(n,t,e){return Mn(n).reduce((i,s)=>s.length*(s.nx*t+s.nz*e)>i.length*(i.nx*t+i.nz*e)?s:i)}function Ie(n,t,e=0){return[n.x+n.nz*t+n.nx*e,n.z-n.nx*t+n.nz*e]}function Cn(n,t){let[e,i]=qs(n);return n.map(([s,r])=>[e+(s-e)*t,i+(r-i)*t])}function Yi(n,t,e){let i=new fe;i.name=t,i.position.y=e;let s=new Map,r=new Map,o=new Map,a=new le,l=new U;function h(v){return r.has(v)||r.set(v,new xe({color:v,side:re})),r.get(v)}function c(v){a.updateMatrix(),s.has(v)||s.set(v,[]),s.get(v).push(a.matrix.clone())}function f(v,y,T,S,w,A,b,M=0){a.position.set(v,y,T),a.rotation.set(0,M,0),a.scale.set(S,w,A),c(b)}function u(v,y,T,S,w,A,b,M=0,E=!1){let[R,C]=Ie(v,y,M+A/2);f(R,E?T+Mt(R,C)-e:T,C,S,w,A,b,v.angle)}function d(v,y,T,S){l.set(y[0]-v[0],y[1]-v[1],y[2]-v[2]),a.position.set((v[0]+y[0])/2,(v[1]+y[1])/2,(v[2]+y[2])/2),a.scale.set(T,l.length(),T),a.quaternion.setFromUnitVectors(Qb,l.normalize()),c(S)}function p(v,y,T=0,S=0,w=0){let A=new Zt(v,h(y));return A.position.set(T,S,w),o.has(y)||o.set(y,[]),o.get(y).push(A),A}function g(v,y,T,S){if(y<=Zs)for(let b of Mn(v)){let M=Math.max(1,Math.ceil(b.length/5));for(let E=0;E<=M;E++){let[R,C]=Ie(b,b.length*(E/M-.5));y=Math.min(y,Mt(R,C)-e-.4)}}let w=new li(v.map(([b,M])=>new gt(b,-M))),A=new Dr(w,{depth:T-y,bevelEnabled:!1});A.rotateX(-Math.PI/2),p(A,S,0,y,0)}function x(v,y){let T=new ne;T.setAttribute("position",new Ft(v.flat(),3)),T.computeVertexNormals(),p(T,y)}function m(v,y,T,S,w,A,b,M,E=.16){if(typeof document>"u")return;let R=document.createElement("canvas");R.width=1024,R.height=Math.max(128,Math.round(R.width*w/S));let C=R.getContext("2d");C.fillStyle=A,C.fillRect(0,0,R.width,R.height),C.fillStyle=b,C.textAlign="center",C.textBaseline="middle";let P=R.height/M.length;if(M.forEach((X,J)=>{C.font=`700 ${Math.floor(P*.69)}px Arial, sans-serif`,C.fillText(X,R.width/2,P*(J+.5),R.width*.92)}),M[1]==="CAUSEWAY BAY"){let vt=function(B,V){C.fillStyle=V,C.beginPath(),C.arc(0,0,B,0,Math.PI*2),C.fill()},X=R.height,J=C.createRadialGradient(445,414,20,455,370,870);J.addColorStop(0,"#538987"),J.addColorStop(.48,"#174b51"),J.addColorStop(1,"#04151d"),C.fillStyle=J,C.fillRect(0,0,1024,X),C.save(),C.translate(512,408),C.rotate(-.31);let nt=C.createLinearGradient(-258,0,258,0);["#8d572c","#ffd8a9","#ab6946","#ffefce","#cc9664","#91522a","#ffe4ba"].forEach((B,V)=>nt.addColorStop(V/6,B)),C.fillStyle=nt,C.fillRect(-107,-500,214,920);for(let B=-500;B<405;B+=27)C.fillStyle="#19090299",C.fillRect(-107,B,214,3),C.fillStyle="#ffffff55",C.fillRect(-107,B+4,214,3);vt(267,nt),vt(248,"#775336"),vt(241,nt),vt(228,J),vt(223,"#0b2630");for(let B=0;B<60;B++)C.fillStyle=nt,C.fillRect(B%5?-1:-5,-214,B%5?2:10,B%5?10:32),C.rotate(Math.PI/30);C.fillStyle="#fbe8cc",C.font="22px Georgia",C.fillText("H O N G   K O N G",0,-95);for(let[B,V]of[[-.94,135],[1.04,192],[2.9,197]])C.save(),C.rotate(B),C.fillStyle=nt,C.fillRect(-4,-V,B===2.9?3:9,V+20),C.restore();vt(14,nt),C.restore(),C.fillStyle="#031c24",C.fillRect(0,802,1024,X-802),C.fillStyle="#faeacd",C.font="102px Georgia",C.fillText("S O G O",512,901),C.font="32px Arial",C.fillText("C A U S E W A Y    B A Y     /     \u9285  \u947C  \u7063",512,999)}let F=new Ge(R);F.colorSpace=de,F.anisotropy=8;let L=new Zt(new Ve(S,w),new Ce({map:F})),[k,O]=Ie(v,y,E);L.position.set(k,T,O),L.rotation.y=v.angle,i.add(L)}function _(){for(let[v,y]of o){let T=y.map(w=>{w.updateMatrix();let A=w.geometry.index?w.geometry.toNonIndexed():w.geometry;return A.deleteAttribute("uv"),A.applyMatrix4(w.matrix),A}),S=Qr(T);S.computeBoundingSphere(),i.add(new Zt(S,h(v))),T.forEach(w=>w.dispose())}for(let[v,y]of s){let T=new cn(jb,h(v),y.length);y.forEach((S,w)=>T.setMatrixAt(w,S)),T.computeBoundingSphere(),i.add(T)}i.traverse(v=>{v.isMesh&&(v.userData.solid=!0)}),n.add(i)}return{block:f,panel:u,beam:d,mesh:p,mass:g,surface:x,sign:m,finish:_}}function no(n,t,e,i,s,r,o,a,l=.75,h=.69){let c=Math.max(1,Math.round(t.length/r)),f=t.length/c;for(let u=e+s*.5,d=0;u<i;u+=s,d++)for(let p=0;p<c;p++){let g=(p+.5)*f-t.length/2;n.panel(t,g,u,f*l+.13,s*h+.13,.04,o),n.panel(t,g,u,f*l,s*h,.05,a[(d+p*2)%a.length],.04)}}function ha(n,t,e,i,s,r,o,a,l){let h=[[-s/2,0],[s/2,0],[s/2,r]];for(let p=1;p<=10;p++){let g=Math.PI*p/10;h.push([Math.cos(g)*s/2,r+Math.sin(g)*o])}let[c,f]=Ie(t,e,.04),u=new li(h.map(([p,g])=>new gt(p,g))),d=n.mesh(new Ur(u),l,c,i,f);d.rotation.y=t.angle;for(let p=3;p<h.length;p++){let[g,x]=h[p-1],[m,_]=h[p],v=Ie(t,e+g,.15),y=Ie(t,e+m,.15);n.beam([v[0],i+x,v[1]],[y[0],i+_,y[1]],.15,a)}}function tS(n,t){let e=Yi(n,"Tsim Sha Tsui Clock Tower",Mt(...qs(t.p))),[i,s]=qs(t.p),r=10047292,o=13548971,a=5653562,l=5134415;e.mass(Cn(t.p,1.1),Zs,1.4,o),e.mass(t.p,1.4,32.9,r),e.mass(Cn(t.p,1.08),30.8,31.8,o);let h=Cn(t.p,.87);e.mass(h,32.9,39.8,r);for(let c of Mn(t.p)){for(let f of[2.5,28.9,30.6,32.3])e.panel(c,0,f,c.length,.36,.12,o);for(let f of[-c.length*.4,c.length*.4])e.panel(c,f,16,.46,28,.08,o);ha(e,c,0,21.1,1.45,5,.73,o,a),ha(e,c,0,.9,1.9,3.7,.95,o,a)}for(let c of Mn(h)){let[f,u]=Ie(c,0,.14),d=e.mesh(new Lr(1.44,32),15918278,f,36.55,u);d.rotation.y=c.angle;for(let p=0;p<12;p++){let g=p*Math.PI/6;e.panel(c,Math.sin(g)*1.16,36.55+Math.cos(g)*1.16,.11,.12,.03,a,.16)}e.panel(c,0,37.04,.085,.94,.03,a,.17),e.panel(c,.38,36.51,.76,.11,.03,a,.17)}e.mass(Cn(t.p,1.12),39.65,40.35,l),e.mesh(new Ke(.8,3.9,2.45,8),l,i,41.54,s),e.mesh(new Ke(.21,.61,2.1,8),l,i,43.55,s),e.mesh(new Ke(.045,.055,5.7,8),o,i,46.2,s),e.finish()}function eS(n,t){let e=Fn(t.p,-1,0),i=Yi(n,"Chungking Mansions, Nathan Road",Mt(...Ie(e,0,.5))),s=3946549,r=12558685,o={...e,length:10.7};i.panel(o,0,3.16,10.7,6.05,.68,s),i.panel(o,0,2.1,8.5,3.85,.08,1383457,.68),i.panel(o,0,4.8,11.2,.38,.75,s,.3);for(let a of[-5.27,5.27])i.panel(o,a,3.22,.13,5.95,.09,r,.68);i.panel(o,0,6,10.7,.09,.08,r,.68),i.panel(o,0,4.79,10.7,.11,.08,r,.7),i.sign(o,0,5.39,10.36,1.18,"#403833","#efca72",["\u91CD \u6176 \u5927 \u5EC8","CHUNGKING MANSIONS"],.7),i.sign(o,0,3.47,6.4,.65,"#102126","#81ead4",["\u91CD\u6176\u5927\u5EC8 Chungking Mansions"],.78),i.finish()}function nS(n,t,e){let i=Yi(n,"The Peninsula Hong Kong, Salisbury Road",Mt(...Ie(Fn(t.p,0,1),0))),s=14208445,r=15195341,o=13089189,a=[5259063,6910319,4540739,10521202];i.mass(t.p,Zs,38.8,s);let l=Cn(t.p,1.005);for(let c of Mn(l)){no(i,c,8.8,37,4.23,2.6,o,a,.56,.63);for(let u of[1.2,8.4,9.05,13.12,21.65,30.1,34.25,38.1,39])i.panel(c,0,u,c.length+.2,u>38?.53:.25,u>38?.67:.18,r);let f=Math.max(2,Math.floor(c.length/6));for(let u=0;u<f;u++){let d=((u+.5)/f-.5)*c.length;ha(i,c,d,.38,Math.min(3.6,c.length/f*.65),4.4,1.42,o,4408643)}}let h=Mn(t.p).find(c=>c.length>40&&c.length<55&&c.nz>.8);if(h){i.panel(h,0,5.48,25,.8,5.1,2702920),i.sign(h,0,5.5,23,.71,"#293e48","#f1e3bc",["T H E   P E N I N S U L A"],5.12),i.panel(h,0,8.85,h.length,.9,.52,4027018);let c=Math.floor(h.length/.66);for(let f=0;f<c;f+=2)i.panel(h,(f+.5)*.66-h.length/2,8.85,.31,.87,.025,r,.53);for(let f of[-11.1,11.1])i.panel(h,f,2.65,.59,5.1,.59,o,4.3)}if(e){i.mass(e.p,38.8,112,s);for(let c of Mn(e.p))if(!(c.length<4.5)){if(no(i,c,40,108,4.05,3.17,o,a,.61),c.length>16){i.panel(c,0,75.5,c.length*.25,70.2,.09,4478047,.08);for(let f of[-.12,-.06,0,.06,.12])i.panel(c,f*c.length,75.5,.105,70.2,.024,s,.18)}for(let f of[108.8,110.2,112.6])i.panel(c,0,f,c.length+.32,.58,.82,r)}i.mass(Cn(e.p,.92),112,115,o)}i.finish()}function iS(n,t){let e=Yi(n,"Bank of China Tower, Garden Road",Mt(...qs(t.p))),i=t.p,s=12965850,r=11975609,o=[5404557,4284790,6917790,3495789];e.mass(i,Zs,19,r);for(let g of Mn(i))no(e,g,2,17,6.2,4.85,s,[2240569,3160901],.75,.83),e.panel(g,0,18.5,g.length,1.6,.42,s);let[a,l]=qs(i),h=19,c=Cn(i,.985);function f(g,x,m,_,v){e.beam([g[0],m,g[1]],[x[0],_,x[1]],v,s)}function u(g,x,m,_,v){let y=[g[0],h,g[1]],T=[x[0],h,x[1]],S=[g[0],m,g[1]],w=[x[0],_,x[1]];e.surface([y,T,S,T,w,S],v),f(g,g,h,m,1.2),f(x,x,h,_,1.2),f(g,x,m,_,1.05);let A=Math.hypot(x[0]-g[0],x[1]-g[1]);for(let b=1;b<A/1.9;b++){let M=b/Math.round(A/1.9);if(M>=1)break;let E=[g[0]+(x[0]-g[0])*M,g[1]+(x[1]-g[1])*M];e.beam([E[0],h,E[1]],[E[0],m+(_-m)*M,E[1]],.078,10466748)}for(let b=h+3.7;b<Math.max(m,_);b+=3.7){let M=Math.max(0,Math.min(1,(b-m)/(_-m))),E=[g[0]+(x[0]-g[0])*M,g[1]+(x[1]-g[1])*M],R=b<=Math.min(m,_),C=R||m>_?g:E,P=R||m<_?x:E;e.beam([C[0],b,C[1]],[P[0],b,P[1]],.09,10466748)}}let d=[[165,119,183],[211,169,231],[270,227,267],[315,283,315]],p=[a,l];for(let g=0;g<4;g++){let x=c[g],m=c[(g+1)%4],[_,v,y]=d[g];u(x,m,_,v,o[g]),u(m,p,v,y,o[(g+1)%4]),u(p,x,y,_,o[(g+2)%4]),e.surface([[x[0],_,x[1]],[m[0],v,m[1]],[a,y,l]],9412515);let T=Math.min(_,v);for(let S=h;S+35<T;S+=61){let w=Math.min(S+61,T);f(x,m,S,w,.94),f(m,x,S,w,.94)}}for(let g of[c[3],p])e.mesh(new Ke(.15,.32,47,8),s,g[0],338.5,g[1]),e.mesh(new Ke(.12,.13,5,8),s,g[0],364.5,g[1]);for(let[g,x,m,_]of[[c[3],p,240,298],[c[0],p,242,305],[c[2],p,190,246]])f(g,x,m,_,.9),f(x,g,m,_,.9);e.finish()}function sS(n,t){let e=Yi(n,"HSBC Main Building, Queen\u2019s Road Central",Mt(...Ie(Fn(t.p,0,-1),0))),i=[[-1102.08,3254.91],[-1039.13,3271.34],[-1053.5,3326.16],[-1116.48,3310.02]].map(([d,p])=>t.p.reduce((g,x)=>Math.hypot(x[0]-d,x[1]-p)<Math.hypot(g[0]-d,g[1]-p)?x:g)),s=Fn(i,0,-1),r=Fn(i,0,1),o=12830920,a=14080729,l=3423810,h=5141117,c=Cn(i,.83),f=Fn(c,0,-1),u=Fn(c,0,1);e.mass(Cn(i,.92),.02,.65,10789792),e.mass(c,13.2,151,h),e.mass(Cn(i,.63),151,166,h),e.mass(Cn(i,.53),166,176.4,h);for(let d of[f,u]){for(let p=15;p<151;p+=3.65)e.panel(d,0,p,d.length,.48,.2,10792369),Math.round(p/3.65)%4===0&&e.panel(d,0,p-.87,d.length,.43,.14,l);for(let p=-15;p<=15;p++)e.panel(d,p*d.length/32,82.1,.12,137.5,.16,o)}for(let d of[s,r]){let p=d.length/2,g=p*.62;for(let x of[-g,g]){e.panel(d,x,80.5,4.4,160,5.2,o,-2.6),e.panel(d,x-2.05,81,.44,160,.38,a,2.63),e.panel(d,x+2.05,81,.44,160,.38,a,2.63);for(let m=10;m<158;m+=4.9)e.panel(d,x,m,3.03,2.81,.12,l,2.63),e.panel(d,x,m+1.47,3.32,.33,.56,a,2.67);for(let m=36;m<156;m+=30)e.panel(d,x,m,5.15,1.62,6.95,a,-3)}for(let x of[34,63,93,122,151]){let[m,_]=Ie(d,0,2.85),v=Ie(d,-g,2.85),y=Ie(d,g,2.85);e.beam([v[0],x+7,v[1]],[m,x,_],1.15,a),e.beam([y[0],x+7,y[1]],[m,x,_],1.15,a),e.beam([v[0],x-.6,v[1]],[y[0],x-.6,y[1]],.6,o)}for(let x of[-p*.8,p*.8]){e.panel(d,x,58.1,p*.27,112,3.2,o,-3.4);for(let m=15;m<114;m+=4.1)e.panel(d,x,m,p*.25,.1,.06,l,-.17)}}for(let d of Mn(c).filter(p=>p.length<50))for(let p=16;p<146;p+=3.65)e.panel(d,0,p,d.length,.46,.27,o);e.sign(f,0,14.65,10.5,2.08,"#426471","#ffffff",["\u25C6 HSBC"],.28);for(let d of[-8.5,8.5]){let p=Ie(s,d,-3),g=Ie(s,d,-25);e.beam([p[0],.8,p[1]],[g[0],13,g[1]],2.5,o)}e.finish()}function rS(n,t){let e=Yi(n,"Court of Final Appeal, Jackson Road",Mt(...Ie(Fn(t.p,-1,0),0))),i=t.p,[s,r]=qs(i),o=12891811,a=14997438,l=3420976,h=4866364;e.mass(i,Zs,12.4,o),e.mass(Cn(i,1.018),12.2,13.34,a);let c=Fn(i,-1,0),f=69.5,u=38,d=(M,E,R)=>{let[C,P]=Ie({...c,x:s,z:r},M,E);return[C,R,P]},p=d(-f/2,-u/2,13.55),g=d(f/2,-u/2,13.55),x=d(f/2,u/2,13.55),m=d(-f/2,u/2,13.55),_=d(-22,0,18.3),v=d(22,0,18.3);e.surface([p,g,_,g,v,_,g,x,v,x,m,v,m,_,v,m,p,_],h);for(let M of Mn(i)){let E=Math.max(2,Math.round(M.length/4.8)),R=M.length/E;for(let C=0;C<E;C++){let P=(C+.5-E/2)*R;ha(e,M,P,.53,R*.64,3.75,R*.3,a,l),ha(e,M,P,7,R*.62,2.64,R*.26,a,l);let[F,L]=Ie(M,P-R/2,.43);e.mesh(new Ke(.34,.42,5.02,12),a,F,9.73,L),e.panel(M,P-R/2,7.23,.91,.23,.88,a),e.panel(M,P-R/2,12.25,.99,.28,.9,a);for(let k=0;k<7;k++)e.panel(M,P+(k-3)*R/8,7.52,.12,.76,.22,a,.14)}for(let C of[.53,6.72,7.12,8,12.42,13.13])e.panel(M,0,C,M.length+.25,.23,.38,a)}let y={...c,x:s+c.nx*(u/2+.51),z:r+c.nz*(u/2+.51)},[T,S]=Ie(y,-11),[w,A]=Ie(y,11);e.surface([[T,13.1,S],[w,13.1,A],[y.x,16.9,y.z]],o),e.beam([T,13.1,S],[y.x,16.9,y.z],.44,a),e.beam([w,13.1,A],[y.x,16.9,y.z],.44,a),e.mesh(new Ke(5.25,5.55,3.5,24),o,s,18.8,r);for(let M=0;M<16;M++){let E=Math.PI*M/8;e.mesh(new Ke(.18,.22,2.51,8),a,s+Math.cos(E)*5.36,19,r+Math.sin(E)*5.36)}let b=e.mesh(new Hi(5.35,24,12,0,Math.PI*2,0,Math.PI/2),11114882,s,20.5,r);b.scale.y=1.19,e.mesh(new Ke(.6,.84,2.1,12),a,s,27.4,r),e.mesh(new Hi(.58,12,8),h,s,28.67,r),e.finish()}function oS(n,t){let e=Yi(n,"SOGO East Point Centre, Causeway Bay",Mt(...Ie(Fn(t.p,0,1),0))),i=Fn(t.p,0,1),s=Fn(t.p,1,0),r=15131869,o=12567748,a=[],l=[];e.mass(t.p,Zs,77,r);for(let c of Mn(t.p)){if(c.length<2)continue;no(e,c,34,74.5,3.64,2.6,9343638,[9283252,5469326,5599882,7244190],.91,.75);let f=Math.max(1,Math.round(c.length/2.45));for(let u=8;u<33;u+=2.26)for(let d=0;d<f;d++){let p=((d+.5)/f-.5)*c.length,[g,x]=Ie(c,p,.044),[m,_]=Ie(c,p-.93,.014),[v,y]=Ie(c,p+.93,.014);a.push([m,u,_],[g,u+.83,x],[v,u,y]),l.push([m,u,_],[v,u,y],[g,u-.83,x])}for(let u=0;u<f;u++){let d=((u+.5)/f-.5)*c.length;e.panel(c,d,2.8,Math.max(.2,c.length/f-.16),5.25,.07,u%3===1?6576976:2700088,0,!0),c.length>10&&(e.panel(c,d,4.81,c.length/f-.24,.11,.12,16773071,.1,!0),e.panel(c,d,3.41,c.length/f-.24,.095,.12,o,.09,!0),e.panel(c,d,2.37,.053,2.04,.13,o,.1,!0),e.panel(c,d-.13,1.65,.07,.84,.2,15386519,.12,!0)),e.panel(c,d,1,Math.max(.2,c.length/f-.3),.67,.09,u%3===1?9604721:6581351,.08,!0)}e.panel(c,0,5.65,c.length+.25,.6,1.6,r),e.panel(c,0,74.7,c.length,1.4,.28,o)}for(let[c,f,u]of[[i,i.length/2-7.2,12.4],[s,-s.length/2+6.3,10.5]])e.panel(c,f,7.85,u+1,4.35,.8,r),e.sign(c,f,7.92,u,3.68,"#e1e0db","#087caf",["SOGO","\u5D07 \u5149"],.84);e.surface(a,15724777),e.surface(l,13750729);let h=25.8;e.panel(i,h,17.4,16.5,17.3,.53,2369844),e.sign(i,h,17.4,16.05,16.8,"#1d4449","#f3d5b4",["SOGO","CAUSEWAY BAY"],.56),e.finish()}function aS(n,t,e,i){let s=Yi(n,"Argyle Centre, Nathan Road and Argyle Street",Mt(...Ie(Fn(t.p,-1,0),0))),r=3954269,o=11049870,a=13221294;for(let l of[t,e].filter(Boolean)){s.mass(l.p,13.1,l.h,r);for(let h of Mn(l.p))if(!(h.length<1.7)){no(s,h,13.4,l.h-1.45,3.36,2.06,2370866,[7639706,5601666,5599351,7178897],.91,.9);for(let c of[14,20.8,l.h-.68])s.panel(h,0,c,h.length,.38,.18,7042423)}}for(let l of i){s.mass(l.p,Zs,13.2,o);for(let h of Mn(l.p)){let c=Math.max(2,Math.round(h.length/3.45));for(let f=0;f<c;f++){let u=((f+.5)/c-.5)*h.length,d=h.length/c*.91;s.panel(h,u,2.1,d,3.77,.06,[6707012,6380099,2506310,3286560][f%4],0,!0),s.panel(h,u,3.67,d,.65,.25,[8679486,6908497,4868442,6042679][f%4],0,!0)}s.panel(h,0,4.32,h.length+.15,.54,1.2,a),(h.nx<-.6||h.nz>.7)&&(s.panel(h,0,8.79,h.length*.84,7.12,.22,4407360),s.sign(h,0,8.83,h.length*.8,6.86,"#cec1ac","#3d3230",["\u65FA \u89D2 \u4E2D \u5FC3","ARGYLE CENTRE"],.25),s.sign(h,0,4.32,h.length*.65,.41,"#654b3c","#ede2cf",["\u65FA\u89D2\u4E2D\u5FC3   ARGYLE CENTRE"],1.22))}}s.finish()}function lS(n){let t=[[-71.5,-1144.5],[-80.6,-1194],[-42,-1201.2],[-32.4,-1152.3]],e=Mt(-72,-1146),i=Yi(n,"700 Nathan Road \xB7 T.O.P",e),s=Cn(t,.81);i.mass(Cn(t,.925),0,5,2434601),i.mass(t,4.8,22.6,3420471),i.mass(s,22.5,79.5,3427168);for(let o of Mn(s)){no(i,o,22.65,79.2,3.76,2.02,1912119,[7117247,7904689,5668774,8957642,4682394],.96,.94);for(let a=0;a<15;a++)i.panel(o,0,22.7+3.76*a,o.length,.22,.15,1386550)}let r=[9386281,12274217,12874307,14855794,12100233,15128241,3552823,2698289];for(let o of Mn(t)){let a=o.length,l=Math.round(a/1.65),h=a/l;for(let c=0;c<l;c++){let f=(c+.5)*h-a/2;c%3===1&&i.panel(o,f,2.52,.42,5.1,.48,3749689,-.39,!0);for(let u=0;u<10;u++){let d=Math.sin(c*71.3+u*133.5)*12345.6%1,p=Math.max(0,Math.min(5,Math.floor(u*.59+d*2.45))),g=u<3+d*1.9||d>.86?6+(c+u)%2:p;i.panel(o,f,5.94+u*1.74,h-.045,1.68,.09,r[g])}}i.panel(o,0,5.02,a,.44,.74,13485751),o.nx<-.7&&(i.panel(o,-a*.31,17.05,9,5.8,.37,2631464),i.sign(o,-a*.31,17.05,8.4,5.35,"#151a20","#e29158",["\u4E03 \u767E","NATHAN ROAD"],.4),i.sign(o,-a*.11,16.7,9.1,3.46,"#392b29","#f9ac6f",["T.O.P"],.25),i.sign(o,a*.22,9.55,15,6.7,"#ebe4cd","#963321",["\u65FA \u89D2","MONG KOK"],.18))}i.finish()}function Um(n,t){lS(n);let e=new Set;function i(c){return t.buildings.find(f=>f.name===c)}function s(c,f,u){return t.buildings.find(d=>{if(!u(d))return!1;let[p,g]=qs(d.p);return Math.hypot(c-p,f-g)<2.3})}for(let[c,f,u]of[["Tsim Sha Tsui Clock Tower",tS,!0],["Chungking Mansions",eS,!1],["Bank of China Tower",iS,!0],["HSBC Main Building",sS,!0],["The Court of Final Appeal",rS,!0],["East Point Centre",oS,!0]]){let d=i(c);d&&(f(n,d),u&&e.add(d))}let r=s(184,1649,c=>c.type==="hotel"&&c.h===40),o=s(181,1618,c=>c.type==="hotel"&&c.h===115);r&&(nS(n,r,o),e.add(r),o&&e.add(o));let a=s(-48,-1067,c=>c.h===71.5),l=s(-54,-1093,c=>c.h===65),h=[s(-47,-1067,c=>c.h===13),s(-52,-1092,c=>c.h===13)].filter(Boolean);if(a&&h.length){aS(n,a,l,h);for(let c of[a,l,...h].filter(Boolean))e.add(c)}return e}function Nm(n,t){let e=new fe,i=new fe;n.add(e,i);let s=new Ne,r=new qt,o=new _i,a=new U(0,1,0),l=new Map;function h(u,d,p,g,x,m,_,v,y,T=0){o.setFromAxisAngle(a,-v),r.compose(new U(d,p,g),o,new U(x,m,_)),r.elements[9]=T;let S=u.id+":"+Math.floor(g/135);l.has(S)||l.set(S,{root:u,items:[]}),l.get(S).items.push([r.clone(),y])}function c(u,d,p,g){let x=document.createElement("canvas");x.width=1024,x.height=192;let m=x.getContext("2d");m.fillStyle="#d6d1bd",m.fillRect(0,0,1024,192),m.fillStyle="#252924",m.font="bold 60px Arial",m.textAlign="center",m.fillText("CROSS-HARBOUR TUNNEL",512,75,980),m.font="bold 56px sans-serif",m.fillText("\u6D77 \u5E95 \u96A7 \u9053",512,153);let _=new Ge(x);_.colorSpace=de;let v=new Zt(new Ve(9.4,1.76),new Ce({map:_}));v.position.set(u,g+6.5,d),v.rotation.y=-p,i.add(v);for(let y of[-1,1]){let T=u+y*1.8*Math.cos(p),S=d+y*1.8*Math.sin(p);h(i,T,g+5.15,S,.92,.74,.13,p,398606);let w=new li;w.moveTo(-.075,.28),w.lineTo(.075,.28),w.lineTo(.075,.01),w.lineTo(.27,.01),w.lineTo(0,-.28),w.lineTo(-.27,.01),w.lineTo(-.075,.01);let A=new Zt(new Ur(w),new Ce({color:4915077,side:re}));A.rotation.y=-p,A.position.set(T-.095*Math.sin(p),g+5.15,S+.095*Math.cos(p)),i.add(A)}}for(let u of t.roads.filter(d=>d.tunnel))for(let d=1;d<u.p.length;d++){let b=function(R){return A.has(R)||A.set(R,w(R)),A.get(R)},M=function(R,C,P,F,L,k,O,X=e){let J=b(P-k/2),nt=b(P+k/2);h(X,p+v*P-y*R,C+(J+nt)/2,g+y*P+v*R,F,L,k,T,O,J-nt)},[p,g]=u.p[d-1],[x,m]=u.p[d],_=Math.hypot(x-p,m-g),v=(x-p)/_,y=(m-g)/_,T=Math.atan2(v,-y),S=u.w/2+.43,w=R=>Wi(p+v*R,g+y*R)-.155,A=new Map,E=Math.max(1,Math.ceil(_/12));for(let R=0;R<E;R++){let C=_/E,P=(R+.5)*C;M(0,.14,P,S*2,.12,C+.12,6314321),M(0,5.76,P,S*2+.6,.36,C+.55,2500391);for(let L of[-1,1]){M(S*L,2.9,P,.27,5.73,C+.6,13219992),M((S-.14)*L,.78,P,.16,1.16,C+.1,7564638),M((S-.25)*L,.42,P,.23,.38,C+.1,3618871),M((S-.29)*L,1.33,P,.08,.12,C+.15,14139261),M((S-.16)*L,3.6,P,.05,4,.045,9142382);for(let k=1.9;k<5.4;k+=.58)M((S-.141)*L,k,P,.02,.015,C+.06,10852480);M((S-.18)*L,5.15,P,.1,.22,C+.15,8616293),M((S-.24)*L,5.27,P,.16,.045,C+.1,16770744),M((S-.24)*L,.93,P,.06,.042,C+.13,4802881),M((S-.55)*L,.21,P,.12,.012,C+.08,16377021),M(L*2.35,5.52,P,.22,.09,C*.46,16772542),M(L*.09,.213,P,.103,.017,C+.08,16773836),R%4===0&&(M((S-.23)*L,2.52,P,.09,1.16,.73,L<0?10961965:1468498),M((S-.29)*L,2.85,P,.04,.28,.47,16774879),M((S-.29)*L,2.39,P,.05,.08,.33,3618355))}M(0,5.49,P,.23,.12,C*.96,15989759)}if(g<1100&&y>0||g>2900&&y<0){c(p-v*20.54,g-y*20.54,T,w(-20.54)),M(0,6.52,-20,S*2+1.8,1.87,.95,13092022,i);for(let R of[-1,1]){for(let C=0;C>=-20;C-=5)M(R*(S+.43),3.6,C,.9,C===0||C===-20?7.3:5.1,.86,12367782,i);for(let C=0;C<6;C++)M(R*S,1.1,-C*2.5,.4,2.1,2.56,10065290,i)}M(0,6.52,.41,S*2+1.8,1.87,1.28,13092022,i);for(let R=1;R<5;R++)M(0,5.95,-R*5,S*2+1.6,.44,.8,10330009,i)}}let f=new Ce;for(let{root:u,items:d}of l.values()){let p=new cn(s,f,d.length);d.forEach(([g,x],m)=>{p.setMatrixAt(m,g),p.setColorAt(m,new Nt(x))}),p.userData.solid=!0,p.userData.bore=!0,u.add(p)}return(u,d,p,g)=>{let x=!!d?.e.r.tunnel,m=x&&u.z>1119&&u.z<2891;p.visible=!m,e.visible=x||d?.e.r.en==="Cross-Harbour Tunnel"||Math.abs(u.x-1090)<13&&Math.abs(u.z-1092)<50||Math.abs(u.x-1330)<16&&Math.abs(u.z-2917)<50;for(let _ of g.cars)_.model.visible=_.e.r.tunnel?e.visible:!m;return x}}var Ff=40,Of=22,Ai=30,ua=105,cS=21,Bm=.135,hS=[3230819,7702414,12692120,9596264,6583124,13090734,4082501,9721407,12304321],uS=[3158073,5198683,4538955,3688540,7695191,3358014],fS=[13209710,14724750,10974038,15844514,9132612,13804930],dS=[2695976,3485740,4470325,1974307,5456182],pS=[4932932,7233869,5330784,4802638];function kf(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[l,h]=n[r];a>e!=h>e&&t<(l-o)*(e-a)/(h-a)+o&&(i=!i)}return i}function Fm(n,t){let e=new Map;for(let i of n){let[s,r,o,a]=t(i);for(let l=Math.floor(r/Ai);l<=Math.floor(a/Ai);l++)for(let h=Math.floor(s/Ai);h<=Math.floor(o/Ai);h++){let c=h+":"+l;e.has(c)||e.set(c,[]),e.get(c).push(i)}}return e}function Om(n){let t=1/0,e=-1/0,i=1/0,s=-1/0;for(let[r,o]of n)t=Math.min(t,r),e=Math.max(e,r),i=Math.min(i,o),s=Math.max(s,o);return[t,i,e,s]}function km(n,t){let e=Fm(t.buildings.filter(A=>A.p?.length>2),A=>Om(A.p)),i=new Map((t.chunks??[]).map(([A,b,M])=>[A+":"+b,M.filter(E=>E.length>0).map(E=>({rings:E,box:Om(E[0])}))]));function s(A,b){return i.size&&!(i.get(Math.floor(A/200)*200+":"+Math.floor(b/200)*200)??[]).some(({rings:R,box:[C,P,F,L]})=>A>=C&&A<=F&&b>=P&&b<=L&&kf(R[0],A,b)&&!R.slice(1).some(k=>kf(k,A,b)))?!1:!e.get(Math.floor(A/Ai)+":"+Math.floor(b/Ai))?.some(M=>kf(M.p,A,b))}let r=201347,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,a=A=>A[Math.floor(o()*A.length)],l=[];for(let A of t.roads)if(/^(primary|secondary|tertiary|residential|unclassified|living_street)$/.test(A.kind))for(let b=1;b<A.p.length;b++){let[M,E]=A.p[b-1],[R,C]=A.p[b],P=Math.hypot(R-M,C-E);if(P<9)continue;let F=(R-M)/P,L=(C-E)/P,k=Math.ceil(P/26);for(let O=0;O<k;O++){let X=(O+.5)*P/k;for(let J of[-1,1]){if(o()>(A.name?.83:.62))continue;let nt=J*(A.w/2+.8+o()*.17);l.push({x:M+F*X-L*nt,z:E+L*X+F*nt,dx:F,dz:L,reach:Math.min(8,P/k*.36),pace:.88+o()*.47,phase:o()*40,size:.88+o()*.18,build:.88+o()*.24,shirt:a(hS),pants:a(uS),skin:a(fS),hair:a(dS),shoes:o()<.23?10921120:3026224,bag:o()<.36?a(pS):0,sleeves:o()<.49})}}}let h=Fm(l,A=>[A.x,A.z,A.x,A.z]),c=Array.from({length:Of},(A,b)=>{let M=b%11*1.09+o()*.24,E=1513.5+M,R=3294.45+M*.15,C=1498.4+M,P=3316.96+M*.08,F=Math.hypot(C-E,P-R);return{...l[b*17],x:(C+E)/2,z:(P+R)/2,dx:(C-E)/F,dz:(P-R)/F,reach:F/2,delay:.55+o()*.95,span:13.3+o()*1.2,south:b<11}}),f=new cn(new Hi(1,8,6),new xe,(Ff+Of)*cS),u=new cn(new Lr(1,12),new Ce({color:2366488,transparent:!0,opacity:.18,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Ff+Of);f.count=u.count=0,f.frustumCulled=u.frustumCulled=!1,f.instanceMatrix.setUsage(Ju),u.instanceMatrix.setUsage(Ju),n.add(f,u);let d=new le,p=new le,g=new qt,x=new Nt,m=[],_=1/0,v=1/0,y=0;function T(A,b,M,E,R,C,P,F=0){p.position.set(A,b,M),p.scale.set(E,R,C),p.rotation.set(F,0,0),p.updateMatrix(),f.setMatrixAt(y,g.multiplyMatrices(d.matrix,p.matrix)),f.setColorAt(y++,x.setHex(P))}function S(A,b,M,E,R,C,P){let F=b-Math.cos(P)*E,L=M-Math.sin(P)*E;return T(A,(b+F)/2,(M+L)/2,R,E*.61,R*.91,C,P),[F,L]}function w(A,b){let M=[];for(let E=Math.floor((A-ua)/Ai);E<=Math.floor((A+ua)/Ai);E++)for(let R=Math.floor((b-ua)/Ai);R<=Math.floor((b+ua)/Ai);R++)for(let C of h.get(E+":"+R)??[]){let P=(C.x-A)**2+(C.z-b)**2;P<ua**2&&M.push({route:C,d:P})}M.sort((E,R)=>E.d-R.d),m=[];for(let{route:E}of M){if(m.length===Ff)break;if(E.valid===void 0){E.valid=!0;for(let R of[-1,-.5,0,.5,1]){let C=E.x+E.dx*E.reach*R,P=E.z+E.dz*E.reach*R;if(!s(C,P)||!s(C-E.dz*.22,P+E.dx*.22)||!s(C+E.dz*.22,P-E.dx*.22)){E.valid=!1;break}}}E.valid&&!m.some(R=>(R.x-E.x)**2+(R.z-E.z)**2<22)&&m.push(E)}Math.hypot(A-1508,b-3307)<125&&m.push(...c)}return(A,b,M)=>{(A-_)**2+(b-v)**2>13**2&&(w(A,b),_=A,v=b),y=0;for(let E=0;E<m.length;E++){let R=m[E],C=(M*R.pace+R.phase)%(R.reach*4),P=R.span?Math.min(1,Math.max(0,(M%32-R.delay)/R.span)):null,F=R.span?Math.floor(M/32)%2===0===R.south:C<R.reach*2,L=R.span?(2*P-1)*R.reach*(F?1:-1):F?C-R.reach:R.reach*3-C,k=R.span?P*Math.PI*38:(M*R.pace+R.phase)*5.1,O=Math.sin(k),X=-.008+Math.abs(O)*.026,J=R.x+R.dx*L,nt=R.z+R.dz*L,vt=Mt(J,nt)+(R.span?Bm*Math.max(0,1-Math.min(P,1-P)*17):Bm);d.position.set(J,vt+X,nt),d.rotation.y=Math.atan2(R.dx,R.dz)+(F?0:Math.PI),d.scale.set(R.size*R.build,R.size,R.size),d.updateMatrix(),T(0,1.28,0,.205,.294,.108,R.shirt,.024),T(0,.991,0,.161,.133,.092,R.pants),T(0,1.51,.005,.058,.083,.052,R.skin),T(0,1.66,.014,.093,.128,.084,R.skin),T(0,1.705,-.011,.095,.101,.091,R.hair),T(0,1.65,.085,.023,.026,.02,R.skin);for(let B of[-1,1]){let V=O*B,[$,at]=S(B*.085,.965,0,.415,.074,R.pants,V*.52),j=Math.max(0,V),[pt,Q]=S(B*.085,$,at,.442,.054,R.pants,V*.37+j*.47);T(B*.085,Math.max(.047,pt-.053),Q+.052,.056,.048,.117,R.shoes,V*.15);let[rt,lt]=S(B*.205,1.417,0,.251,.057,R.shirt,-V*.47),[Y,ot]=S(B*.22,rt,lt,.249,.041,R.sleeves?R.shirt:R.skin,-V*.41-.17);T(B*.221,Y-.024,ot,.038,.052,.034,R.skin,-V*.34)}if(R.bag){T(0,1.253,-.132,.142,.208,.095,R.bag,.048);for(let B of[-1,1])T(B*.128,1.347,.088,.022,.136,.019,R.bag,.18)}p.position.set(J,vt+.009,nt),p.scale.set(.35,.26,1),p.rotation.set(-Math.PI/2,0,0),p.updateMatrix(),u.setMatrixAt(E,p.matrix)}f.count=y,u.count=m.length,f.instanceMatrix.needsUpdate=u.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0)}}var On=Uint8Array,io=Uint16Array,mS=Int32Array,Hm=new On([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Vm=new On([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),gS=new On([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Gm=function(n,t){for(var e=new io(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new mS(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},Wm=Gm(Hm,2),Xm=Wm.b,xS=Wm.r;Xm[28]=258,xS[258]=28;var Ym=Gm(Vm,0),vS=Ym.b,HE=Ym.r,Gf=new io(32768);for(pe=0;pe<32768;++pe)qi=(pe&43690)>>1|(pe&21845)<<1,qi=(qi&52428)>>2|(qi&13107)<<2,qi=(qi&61680)>>4|(qi&3855)<<4,Gf[pe]=((qi&65280)>>8|(qi&255)<<8)>>1;var qi,pe,fa=(function(n,t,e){for(var i=n.length,s=0,r=new io(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new io(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new io(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var h=s<<4|n[s],c=t-n[s],f=o[n[s]-1]++<<c,u=f|(1<<c)-1;f<=u;++f)a[Gf[f]>>l]=h}else for(a=new io(i),s=0;s<i;++s)n[s]&&(a[s]=Gf[o[n[s]-1]++]>>15-n[s]);return a}),da=new On(288);for(pe=0;pe<144;++pe)da[pe]=8;var pe;for(pe=144;pe<256;++pe)da[pe]=9;var pe;for(pe=256;pe<280;++pe)da[pe]=7;var pe;for(pe=280;pe<288;++pe)da[pe]=8;var pe,qm=new On(32);for(pe=0;pe<32;++pe)qm[pe]=5;var pe;var yS=fa(da,9,1);var _S=fa(qm,5,1),Hf=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},di=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Vf=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},MS=function(n){return(n+7)/8|0},Zm=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new On(n.subarray(t,e))};var bS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],jn=function(n,t,e){var i=new Error(t||bS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,jn),!e)throw i;return i},SS=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,l=t.i,h=a||l!=2,c=t.f||0,f=t.p||0,u=t.b||0,d=t.l,p=t.d,g=t.m,x=t.n;if(!s||c&&!d)return a?new On(0):e.subarray(0,t.b||0);a&&(e=new On(s*3));var m=function(lt){var Y=e.length;if(lt>Y){var ot=new On(Math.max(Y*2,lt));ot.set(e),e=ot}};do{if(!d){c=di(n,f,1);var _=di(n,f+1,3);if(f+=3,_)if(_==1)d=yS,p=_S,g=9,x=5;else if(_==2){var S=di(n,f,31)+257,w=di(n,f+10,15)+4,A=S+di(n,f+5,31)+1;f+=14;for(var b=new On(A),M=new On(19),E=0;E<w;++E)M[gS[E]]=di(n,f+E*3,7);f+=w*3;for(var R=Hf(M),C=(1<<R)-1,P=fa(M,R,1),E=0;E<A;){var F=P[di(n,f,C)];f+=F&15;var v=F>>4;if(v<16)b[E++]=v;else{var L=0,k=0;for(v==16?(k=3+di(n,f,3),f+=2,L=b[E-1]):v==17?(k=3+di(n,f,7),f+=3):v==18&&(k=11+di(n,f,127),f+=7);k--;)b[E++]=L}}var O=b.subarray(0,S),X=b.subarray(S);g=Hf(O),x=Hf(X),d=fa(O,g,1),p=fa(X,x,1)}else jn(1);else{var v=MS(f)+4,y=n[v-4]|n[v-3]<<8,T=v+y;if(T>s){l&&jn(0);break}h&&m(u+y),e.set(n.subarray(v,Math.min(T,v+e.length-u)),u),t.b=u+=y,t.p=f=T*8,t.f=c;continue}if(f>o){l&&jn(0);break}}h&&m(u+131072);for(var J=(1<<g)-1,nt=(1<<x)-1,vt=f;;vt=f){var L=d[Vf(n,f)&J],B=L>>4;if(f+=L&15,f>o){l&&jn(0);break}if(L||jn(2),B<256)e[u++]=B;else if(B==256){vt=f,d=null;break}else{var V=B-254;if(B>264){var E=B-257,$=Hm[E];V=di(n,f,(1<<$)-1)+Xm[E],f+=$}var at=p[Vf(n,f)&nt],j=at>>4;at||jn(3),f+=at&15;var X=vS[j];if(j>3){var $=Vm[j];X+=Vf(n,f)&(1<<$)-1,f+=$}if(f>o){l&&jn(0);break}h&&m(u+131072);var pt=u+V;if(u<X){var Q=r-X,rt=Math.min(X,pt);for(Q+u<0&&jn(3);u<rt;++u)e[u]=i[Q+u]}for(;u<pt;++u)e[u]=e[u-X]}}t.l=d,t.p=vt,t.b=u,t.f=c,d&&(c=1,t.m=g,t.d=p,t.n=x)}while(!c&&(h||u<e.length));return u!=e.length&&a?Zm(e,0,u):e.subarray(0,u)};var wS=new On(0);var TS=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&jn(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},AS=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function Xf(n,t){var e=TS(n),i=n.length-e-8,s=AS(n);return(i<0||s>i*1032)&&jn(6,"invalid gzip data"),SS(n.subarray(e,-8),{i:2},t&&t.out||new On(s),t&&t.dictionary)}var Wf=typeof TextDecoder<"u"&&new TextDecoder,ES=0;try{Wf.decode(wS,{stream:!0}),ES=1}catch{}var RS=function(n){for(var t="",e=0;;){var i=n[e++],s=(i>127)+(i>223)+(i>239);if(e+s>n.length)return{s:t,r:Zm(n,e-1)};s?s==3?(i=((i&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?t+=String.fromCharCode((i&31)<<6|n[e++]&63):t+=String.fromCharCode((i&15)<<12|(n[e++]&63)<<6|n[e++]&63):t+=String.fromCharCode(i)}};function Km(n,t){if(t){for(var e="",i=0;i<n.length;i+=16384)e+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return e}else{if(Wf)return Wf.decode(n);var s=RS(n),r=s.s,e=s.r;return e.length&&jn(8),r}}var Gt=256,kn=5,Zi=8;var Rc=[{tiles:[1,2,3],floor:3.08,bay:2.55,tones:[15126698,14602924,14797497,13947314,14141867],relief:"air"},{tiles:[4,5,6],floor:3.28,bay:2.38,tones:[15722190,13885396,14343377,15193540,13162191],relief:"air"},{tiles:[7,8,9],floor:3.16,bay:3.13,tones:[15063225,13950154,15124145,15065035],relief:"balcony"},{tiles:[10,11],floor:3.5,bay:3.35,tones:[14405312,13816782,14009774,14933199],relief:"sill"},{tiles:[12,13,14],floor:3.82,bay:2.15,tones:[11721959,10007494,11978695,12638944,11847352],relief:"glass"},{tiles:[15,16,17],floor:3.58,bay:3.68,tones:[14929077,13419192,14081227,14931647],relief:"sill"}],CS={market:{facade:1,retail:.84},office:{facade:4,retail:.16},luxury:{facade:5,retail:.58},residential:{facade:1,retail:.19},industrial:{facade:3,retail:.05},express:{facade:3,retail:0},coastal:{facade:2,retail:.13},mountain:{facade:2,retail:.03},tram:{facade:0,retail:.66}},$m=[["\u8336\u9910\u5EF3","CHA CHAAN TENG","#b92b23","#ffe6a4"],["\u7965\u8A18\u8ECA\u4ED4\u9EB5","CHEUNG KEE NOODLES","#e8ba52","#362e28"],["\u6C38\u767C\u51B0\u5BA4","WING FAT CAFE","#155c58","#fff3c9"],["\u9F8D\u57CE\u85E5\u623F","LUNG SHING DISPENSARY","#f1e6cf","#b31320"],["\u91D1\u8A18\u71D2\u5473","KAM KEE ROAST MEAT","#ae2821","#ffe292"],["\u7F8E\u9E97\u90FD\u9418\u9336","MIRADOR WATCH CO.","#184c56","#f3d998"],["\u9999\u6E2F\u8336\u838A","HONG KONG TEA CO.","#733f31","#f0d99f"],["\u661F\u5149\u773C\u93E1","STAR OPTICAL","#284d77","#f5ead2"],["\u767E\u6A02\u9905\u5BB6","PARK BAKERY","#b88d3c","#333320"],["\u73CD\u73E0\u5976\u8336","PEARL MILK TEA","#7f4466","#ffe5de"],["\u5FB7\u660C\u767E\u8CA8","TAK CHEONG STORE","#ede5d0","#8a362b"],["\u5229\u5B89\u627E\u63DB","LI ON EXCHANGE","#15745e","#fff0a0"],["\u9806\u8208\u91D1\u884C","SHUN HING JEWELLERY","#7f2028","#ffdf83"],["\u5EE3\u6771\u9053","CANTON ROAD","#1e514e","#e6ede0"],["\u5C16\u6C99\u5480","TSIM SHA TSUI","#702530","#f6d886"],["\u88D5\u83EF\u570B\u8CA8","YUE HWA EMPORIUM","#ce9a40","#713020"]];function so(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Ct(n,t,e,i,s,r){n.fillStyle=t,n.fillRect(e,i,s,r)}function Yf(n,t,e,i,s,r,o,a,l){for(let h=0;h<e;h++)Ct(n,i[h%i.length],s+t()*o,r+t()*a,t()*l+1,t()*l+1)}function IS(n,t,e,i,s,r,o,a){let l=n.createLinearGradient(e,i,e+s*.35,i+r);if(o?(l.addColorStop(0,"#caac72"),l.addColorStop(.56,"#e4d4a6"),l.addColorStop(1,"#8c8066")):a?(l.addColorStop(0,"#80a4ae"),l.addColorStop(.26,"#608596"),l.addColorStop(.61,"#55768a"),l.addColorStop(1,"#294553")):(l.addColorStop(0,"#719095"),l.addColorStop(.4,"#4a6367"),l.addColorStop(1,"#283d40")),Ct(n,l,e,i,s,r),n.save(),n.beginPath(),n.rect(e,i,s,r),n.clip(),n.fillStyle="rgba(199,226,226,0.14)",n.beginPath(),n.moveTo(e,i+r*.13),n.lineTo(e+s,i-r*.08),n.lineTo(e+s,i+r*.32),n.lineTo(e,i+r*.47),n.fill(),!a&&t()>.38){Ct(n,"rgba(223,217,190,.33)",e+s*.65,i,s*.35,r);for(let h=e+s*.66;h<e+s;h+=6)Ct(n,"#ddd6bc42",h,i,1,r)}if(a&&t()>.35)for(let h=i+r*.5;h<i+r*.87;h+=5)Ct(n,"#d7d9c339",e,h,s,1);n.restore()}function Jm(n,t,e,i,s){Ct(n,"#242c2a65",t+5,e+6,i,s),Ct(n,"#a9ac9e",t,e,i,s),Ct(n,"#d7d5c5",t,e,i,s*.19),Ct(n,"#76796e",t+i*.08,e+s*.21,i*.59,s*.7),n.beginPath(),n.arc(t+i*.38,e+s*.56,s*.29,0,Math.PI*2),n.fillStyle="#424947",n.fill();for(let r=e+s*.21;r<e+s*.9;r+=Math.max(2,s/10))Ct(n,"#adb1a2",t+i*.07,r,i*.61,1);Ct(n,"#8e3e28",t+i*.79,e+s*.31,i*.11,s*.08),Ct(n,"#cbcbbd",t+i*.78,e+s*.43,i*.13,s*.31)}function PS(n,t,e){let i=t>=12&&t<=14,s=t>=4&&t<=6,r=t>=7&&t<=9,o=t>=15,a=t>=10;if(Ct(n,i?"#829aa3":"#e8e3d8",0,0,Gt,Gt),!i){let d=n.createLinearGradient(0,0,70,255);if(d.addColorStop(0,"#605d531e"),d.addColorStop(.21,"#f6f0d41e"),d.addColorStop(1,"#87817329"),Ct(n,d,0,0,Gt,Gt),s||o){let p=o?42:14;for(let g=0;g<Gt;g+=p){Ct(n,"#665f543d",0,g,Gt,1.1);for(let x=o&&Math.round(g/p)%2?p:0;x<Gt;x+=o?p*2:p)Ct(n,"#6f675836",x,g,1.1,p)}}for(let p=0;p<22;p++)Ct(n,p%3===0?"#594f432c":"#594f4315",e()*252,e()*65,.8+e()*4,18+e()*143);Yf(n,e,350,["#1d23140f","#fff9e527","#382d2616"],0,0,256,256,3)}let l=i?8:r?26:a?21:44,h=i?7:41,c=i?240:r?205:a?215:166,f=i?215:r?178:a?171:132;Ct(n,"#28313391",l-6,h-6,c+12,f+13),Ct(n,"#3c4141",l-2,h-2,c+4,f+4),Ct(n,i?"#a6bcc2":"#b0ad9e",l,h,c,f);let u=r||i?2:3;for(let d=0;d<u;d++){let p=c/u,g=l+d*p+3;IS(n,e,g,h+4,p-6,f-8,e()<(t%3===1?.19:.07),i),!i&&!r&&(Ct(n,"#a4a69e",g,h+f*.34,p-6,3),Ct(n,"#444c4a",g+p*.68,h+f*.58,2,7))}if(Ct(n,i?"#8098a1":"#f0ede2",l-8,h+f+1,c+18,i?2:6),Ct(n,"#3b403f85",l-4,h+f+7,c+13,4),i)Ct(n,"#3a4850",0,224,Gt,25),Ct(n,"#778a91",0,228,Gt,3),Ct(n,"#a8b7bc",0,250,Gt,3),Ct(n,"#ced9d9",2,0,3,Gt),t===14&&Ct(n,"#bac7bf",126,0,5,Gt);else if(r){Ct(n,"#3d454648",17,160,225,65);for(let d=18;d<=243;d+=13)Ct(n,"#484f4a",d,166,2.5,60);Ct(n,"#363d3a",16,159,226,5),Ct(n,"#e1ddd2",15,224,229,9),t===8&&Ct(n,"#a3ac9eb3",132,173,49,49)}else if((!a||t===17)&&(t%3!==1&&Jm(n,140,190,72,44),Ct(n,"#5f605970",t%2?19:230,0,3,Gt),Ct(n,"#8b8d84",t%2?17:228,0,2,Gt),t===3||t===5)){Ct(n,"#4f5251",l+5,h+f*.55,c-9,3);for(let d=l+9;d<l+c;d+=15)Ct(n,"#555952",d,h+10,2,f-12)}i||(Ct(n,"#6f6d6152",0,7,Gt,4),Ct(n,"#f9f4e8b0",0,10,Gt,3),o&&Ct(n,"#9c9588",0,15,Gt,11))}function zS(n,t,e){let i=["#5e422e","#555d4f","#6c312e","#395258","#777468","#624a36"][t%6];if(Ct(n,i,0,0,256,256),Ct(n,"#b8a38b",4,3,248,250),Ct(n,"#382d25",11,19,235,230),t===23){Ct(n,"#8d8f87",22,36,211,199);for(let s=40;s<235;s+=6)Ct(n,"#555950",22,s,211,1),Ct(n,"#a5a69b",22,s+1,211,1);Ct(n,"#4d4b41",22,227,211,8)}else{Ct(n,"#58422e",23,36,211,187);let s=n.createLinearGradient(0,35,0,232);s.addColorStop(0,"#d0b887"),s.addColorStop(.14,"#9c8051"),s.addColorStop(.5,"#4a452e"),s.addColorStop(1,"#39382e"),Ct(n,s,25,38,207,179);for(let r=30;r<218;r+=37)Ct(n,"#ffdb99",r,46,22,4),Ct(n,"#eecb8e76",r-3,44,29,8);for(let r=105;r<215;r+=32){Ct(n,"#443729",30,r,198,8);for(let o=34;o<224;o+=9+e()*12){let a=9+e()*16;Ct(n,["#b85f37","#bfaa71","#adb08d","#8a9c6e","#d1c3a1"][Math.floor(e()*5)],o,r-a,5+e()*7,a)}}Ct(n,"#295c5e37",25,36,207,188),Ct(n,"#d2ded523",30,43,193,14);for(let r=23;r<240;r+=69)Ct(n,"#352f28",r,38,5,187),Ct(n,"#ad9f80",r+4,38,2,187);Ct(n,"#b4aca0",20,223,219,4),Ct(n,"#6f6860",13,233,232,7)}Ct(n,i,10,16,235,15)}function LS(n,t,e){let[i,s,r,o]=$m[t];Ct(n,r,0,0,256,256);let a=n.createLinearGradient(0,0,0,256);a.addColorStop(0,"#fff1d236"),a.addColorStop(.53,"#fff1d207"),a.addColorStop(1,"#231c1b49"),Ct(n,a,0,0,256,256),n.strokeStyle=o,n.lineWidth=2.2,n.strokeRect(5,7,246,242),n.globalAlpha=.43,n.strokeRect(10,14,236,228),n.globalAlpha=1,n.textAlign="center",n.textBaseline="middle",n.fillStyle=o;let l='"Noto Sans CJK HK", "Noto Sans CJK TC", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';if(n.shadowColor="#24161680",n.shadowOffsetY=3,e){n.font="bold 88px "+l;let h=[...i];for(let c=0;c<h.length;c++){let f=22+(c+.5)*182/h.length;n.save(),n.translate(128,f),n.scale(1.5,Math.min(.57,2.05/h.length)),n.fillText(h[c],0,0),n.restore()}n.font="bold 18px Arial, sans-serif",n.fillText(s,128,227,209)}else n.save(),n.translate(128,100),n.scale(1,2.55),n.font="bold "+Math.floor(220/i.length)+"px "+l,n.fillText(i,0,0,224),n.restore(),n.save(),n.translate(128,198),n.scale(1,1.72),n.font="bold 20px Arial, sans-serif",n.fillText(s,0,0,222),n.restore()}function DS(){let n=document.createElement("canvas");n.width=n.height=Gt*Zi;let t=n.getContext("2d"),e=document.createElement("canvas");e.width=e.height=Gt;let i=e.getContext("2d"),s=so(95817);for(let o=0;o<Zi*Zi;o++){if(i.clearRect(0,0,Gt,Gt),o===0)Ct(i,"#fff",0,0,Gt,Gt);else if(o<=17)PS(i,o,s);else if(o<=23)zS(i,o,s);else if(o===24)Ct(i,"#9f9b8e",0,0,Gt,Gt),Yf(i,s,1500,["#716f6540","#c7c0ad55","#514c3c32"],0,0,256,256,5),Ct(i,"#66655a5f",1,0,2,Gt),Ct(i,"#66655a5f",0,1,Gt,2);else if(o===25)Ct(i,"#c7c6b7",0,0,Gt,Gt),Jm(i,3,1,249,246);else if(o===26||o===27){Ct(i,o===26?"#c8c3ae":"#758981",0,0,Gt,Gt),Yf(i,s,500,["#6e665234","#c6c1a54b","#6f6c4d3d"],0,0,256,256,4);for(let c=0;c<Gt;c+=42)Ct(i,"#6c64564e",0,c,Gt,1.5)}else if(o===28||o===29){for(let c=0;c<Gt;c+=32)Ct(i,c%64?"#e8dbc0":o===28?"#a92f28":"#2d786f",c,0,32,Gt);Ct(i,"#39332552",0,215,Gt,41)}else if(o===30||o===31){Ct(i,o===30?"#426466":"#b7b4aa",0,0,Gt,Gt);for(let c=4;c<Gt;c+=13)Ct(i,"#1c232642",c,0,2,Gt),Ct(i,"#e4e6d730",c+2,0,2,Gt)}else LS(i,(o-32)%$m.length,o>=48);let a=o%Zi*Gt,l=Math.floor(o/Zi)*Gt,h=Gt-2*kn;t.drawImage(e,a+kn,l+kn,h,h),t.drawImage(e,0,0,1,Gt,a,l+kn,kn,h),t.drawImage(e,Gt-1,0,1,Gt,a+Gt-kn,l+kn,kn,h),t.drawImage(e,0,0,Gt,1,a,l,Gt,kn),t.drawImage(e,0,Gt-1,Gt,1,a,l+Gt-kn,Gt,kn)}let r=new Ge(n);return r.flipY=!1,r.colorSpace=de,r.anisotropy=4,r}function US(){let n=new xe({map:DS(),vertexColors:!0}),t=Gt*Zi;return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float tileId;
      attribute vec4 facadeGlass;
      varying float vTileId;
      varying vec4 vFacadeGlass;`).replace("#include <uv_vertex>",`#include <uv_vertex>
      vTileId = tileId;
      vFacadeGlass = facadeGlass;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      varying float vTileId;
      varying vec4 vFacadeGlass;`).replace("#include <map_fragment>",`
      float cell = floor(vTileId + 0.5);
      vec2 bay = floor(vMapUv + vec2(0.0001));
      float variation = fract(sin(dot(bay, vec2(36.871, 78.233)) + cell * 13.6) * 43758.5453);
      if (cell >= 1.0 && cell <= 17.0) {
        if (cell <= 9.0) cell = 1.0 + floor((cell - 1.0) / 3.0) * 3.0 + floor(variation * 3.0);
        else if (cell <= 11.0) cell = 10.0 + floor(variation * 2.0);
        else cell = 12.0 + floor((cell - 12.0) / 3.0) * 3.0 + floor(variation * 3.0);
      }
      vec2 tileOrigin = vec2(mod(cell, ${Zi}.0), floor(cell / ${Zi}.0)) / ${Zi}.0;
      vec2 localUv = vec2(vMapUv.x, -vMapUv.y);
      vec2 derivativesX = dFdx(localUv);
      vec2 derivativesY = dFdy(localUv);
      float tileScale = ${Gt-kn*2}.0 / ${t}.0;
      vec2 atlasUv = tileOrigin + ${kn}.0 / ${t}.0 + fract(localUv + vec2(0.0, 0.00001)) * tileScale;
      vec4 facadeSample = textureGrad(map, atlasUv, derivativesX * tileScale, derivativesY * tileScale);
      if (cell >= 1.0 && cell <= 17.0) {
        facadeSample.rgb *= 0.84 + variation * 0.24;
        float reflection = smoothstep(0.07, 0.42, normalize(vViewPosition).y * -1.0);
        if(cell>=12.0&&cell<=14.0)facadeSample.rgb=mix(facadeSample.rgb,vec3(.66,.82,.96),.34*reflection);
      }
      if (vFacadeGlass.a > 0.5 && cell >= 1.0 && cell <= 17.0) {
        vec2 artwork = fract(localUv + vec2(0.0, 0.00001)) * ${Gt}.0;
        bool office = cell >= 12.0 && cell <= 14.0;
        bool balcony = cell >= 7.0 && cell <= 9.0;
        bool broad = cell >= 10.0;
        vec2 windowStart = vec2(office ? 8.0 : balcony ? 26.0 : broad ? 21.0 : 44.0, office ? 7.0 : 41.0);
        vec2 windowSize = vec2(office ? 240.0 : balcony ? 205.0 : broad ? 215.0 : 166.0, office ? 215.0 : balcony ? 178.0 : broad ? 171.0 : 132.0);
        vec2 windowPixel = artwork - windowStart;
        float bayWidth = windowSize.x / (office || balcony ? 2.0 : 3.0);
        float pane = mod(windowPixel.x, bayWidth);
        float brightness = dot(facadeSample.rgb, vec3(.2126, .7152, .0722));
        bool glazing = windowPixel.x >= 0.0 && windowPixel.x < windowSize.x
          && windowPixel.y >= 4.0 && windowPixel.y < windowSize.y - 4.0
          && pane >= 3.0 && pane < bayWidth - 3.0;
        if (glazing) {
          float light = .50 + brightness * 2.5;
          float interior = smoothstep(.035, .115, facadeSample.r - facadeSample.b);
          diffuseColor.rgb = mix(vFacadeGlass.rgb * light, facadeSample.rgb, interior * .75);
        } else {
          diffuseColor.rgb *= .43 + brightness * .75;
        }
      } else {
        diffuseColor *= facadeSample;
      }
    `).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if (cell >= 32.0) totalEmissiveRadiance += 0.155 * facadeSample.rgb;
      if (cell >= 18.0 && cell <= 22.0) totalEmissiveRadiance += 0.125 * facadeSample.rgb;`)},n}var qf=class{constructor(t,e){this.x=t,this.z=e,this.positions=[],this.normals=[],this.uv=[],this.colors=[],this.facadeGlass=[],this.tiles=[],this.indices=[],this.color=new Nt,this.colorCache=new Map}channels(t){let e=this.colorCache.get(t);return e||(this.color.setHex(t),e=[Math.round(this.color.r*255),Math.round(this.color.g*255),Math.round(this.color.b*255)],this.colorCache.set(t,e)),e}face(t,e,i,s,r,o=!1,a){let[l,h,c]=t,f=h[0]-l[0],u=h[1]-l[1],d=h[2]-l[2],p=c[0]-l[0],g=c[1]-l[1],x=c[2]-l[2],m=u*x-d*g,_=d*p-f*x,v=f*g-u*p,y=Math.hypot(m,_,v);if(y<1e-4)return;let T=this.channels(i),S=a===void 0?null:this.channels(a),w=this.tiles.length;for(let A=0;A<t.length;A++){let[b,M,E]=t[A];this.positions.push(b-this.x,M,E-this.z),this.normals.push(Math.round(m/y*127),Math.round(_/y*127),Math.round(v/y*127)),o?this.uv.push(b/4,E/4):this.uv.push(A===1||A===2?s:0,A>=2?r:0),this.colors.push(T[0],T[1],T[2]),S?this.facadeGlass.push(S[0],S[1],S[2],255):this.facadeGlass.push(0,0,0,0),this.tiles.push(e)}this.indices.push(w,w+1,w+2),t.length===4&&this.indices.push(w,w+2,w+3)}mesh(t){let e=new ne;e.setAttribute("position",new Ft(this.positions,3)),e.setAttribute("normal",new Pr(this.normals,3,!0)),e.setAttribute("uv",new Ft(this.uv,2)),e.setAttribute("color",new fs(this.colors,3,!0)),e.setAttribute("facadeGlass",new fs(this.facadeGlass,4,!0)),e.setAttribute("tileId",new fs(this.tiles,1)),e.setIndex(this.indices),e.computeBoundingSphere();let i=new Zt(e,t);return i.position.set(this.x,0,this.z),i.castShadow=!0,i.receiveShadow=!0,i.userData.solid=!0,i}};function jm(n,t){let e=Math.hypot(t[0]-n[0],t[1]-n[1]),i=(t[0]-n[0])/e,s=(t[1]-n[1])/e;return{length:e,point:(r,o,a=0)=>[n[0]+i*r-s*a,o,n[1]+s*r+i*a],nx:-s,nz:i}}function In(n,t,e,i,s,r,o,a,l=16777215,h=1,c=1,f){n.face([t.point(e,s,o),t.point(i,s,o),t.point(i,r,o),t.point(e,r,o)],a,l,h,c,!1,f)}function Ye(n,t,e,i,s,r,o,a,l,h,c=0,f=1,u=!1){let d=t.point(e,s,o),p=t.point(i,s,o),g=t.point(i,s,a),x=t.point(e,s,a),m=t.point(e,r,o),_=t.point(i,r,o),v=t.point(i,r,a),y=t.point(e,r,a);n.face([x,g,v,y],l,h,f,1),n.face([m,y,v,_],c,h,f,1),n.face([x,d,m,y],c,h,1,1),n.face([p,g,v,_],c,h,1,1),n.face([d,p,g,x],c,h,1,1),u&&n.face([p,d,m,_],l,h,f,1)}function NS(n){let e=new Map;for(let i of n){if(i.tunnel)continue;let s=i.p||[],r=Math.max(2,Number(i.w)||6),o=ia(i.en),a=/^(motorway|trunk_link|motorway_link)$/.test(i.kind)||/\b(Bypass|Tunnel|Highway|Expressway|Corridor)\b/.test(i.en||"");for(let l=1;l<s.length;l++){let[h,c]=s[l-1],[f,u]=s[l],d=f-h,p=u-c,g=d*d+p*p;if(g<.04)continue;let x={ax:h,az:c,dx:d,dz:p,lengthSq:g,width:r,profile:o,limitedAccess:a},m=27+r/2;for(let _=Math.floor((Math.min(h,f)-m)/55);_<=Math.floor((Math.max(h,f)+m)/55);_++)for(let v=Math.floor((Math.min(c,u)-m)/55);v<=Math.floor((Math.max(c,u)+m)/55);v++){let y=`${_},${v}`;e.has(y)||e.set(y,[]),e.get(y).push(x)}}}return i=>{let[s,,r]=i.point(i.length/2,0),o,a=30,l=e.get(`${Math.floor(s/55)},${Math.floor(r/55)}`)||[];for(let h of l){let c=Math.max(0,Math.min(1,((s-h.ax)*h.dx+(r-h.az)*h.dz)/h.lengthSq)),f=h.ax+h.dx*c-s,u=h.az+h.dz*c-r,d=Math.hypot(f,u),p=(f*i.nx+u*i.nz)/Math.max(.01,d);if(p<.35||d<h.width*.24)continue;let g=d-h.width*.5,x=g+5*(1-p)-(h.profile?2:0);x<a&&(a=x,o={clearance:g,profile:h.profile,limitedAccess:h.limitedAccess})}return o}}function BS(n,t,e,i,s,r){let{road:o,profile:a}=t,{clearance:l}=o,h=a?.style==="luxury",c=a?.style==="office"||a?.style==="residential",f=Math.max(1,Math.min(12,Math.round(t.length/(h?8.5:s?5.8:4.6)))),u=t.length/f,d=Math.floor(i()*13);for(let p=0;p<f;p++){let g=p*u,x=g+u,[m,,_]=t.point((g+x)/2,0),v=Mt(m,_),y={point:(C,P,F=0)=>t.point(C,P+v,F)},T=Math.min(.38,u*.08),S=(d+p*5)%13,w=h||c&&p%3!==0,A=a?.has("shutters")?.65:.1,b=i()<A&&!h?23:18+Math.floor(i()*5),M=so(Math.floor(i()*4294967296));if(!r){h?(In(n,y,g+T,x-T,.05,e*.8,.028,13,a.wallColor,2,1,a.glassColor),In(n,y,g,x,e*.8,e,.029,0,a.accentColor)):In(n,y,g,x,.05,e,.014,b),w||In(n,y,g+T,x-T,e*.69,e*.94,.105,32+S);continue}let E=a?a.has("awnings")?.78:.08:.42;if(l>1.6&&!h&&M()<E){let C=M()<.5?28:29;n.face([y.point(g+T,e*.65,.03),y.point(g+T,e*.57,1.18),y.point(x-T,e*.57,1.18),y.point(x-T,e*.65,.03)],C,16777215,1,1),In(n,y,g+T,x-T,e*.53,e*.57,1.18,C)}M()>.52&&Ye(n,y,g+.04,g+T,.03,e*.7,0,.12,0,12626573);let R=a?a.has("blades")?.58:.03:.32;if(!w&&M()<R&&l>1.6&&u>3.3){let C=Math.max(4.15,e*.89),P=2.7+M()*1.5,F=g+u*.72,L=Math.min(l+1.2,2.2+M()*1.4);Ye(n,y,F-.06,F+.06,C+P-.32,C+P-.19,0,L,0,5855055),Ye(n,y,F-.04,F+.04,C+.24,C+.31,0,L,0,7433314),Ye(n,{point:(O,X,J=0)=>y.point(F-J,X,O)},.58,L,C,C+P,-.085,.085,48+S,16246737,0,1,!0)}}}function FS(n,t,e,i,s,r){let{profile:o,road:a}=t;if(!o||t.length<3.2||a.clearance<.55||i-e<4.2)return;let l=t.length,h=o.wallColor,c=o.accentColor,f=Math.min(2.1,a.clearance*.62),u=e+s;if(o.has("arcade")||o.has("canopy")){let d=o.has("arcade")?l:Math.min(8.5,l*.76),p=(l-d)/2;if(Ye(n,t,p,p+d,u-.27,u+.05,0,f,0,c),o.has("arcade")&&f>=.7){let g=Math.min(7,Math.max(2,Math.ceil(d/4.6)));for(let x=0;x<g;x++){let m=p+.25+x*(d-.5)/(g-1),[_,,v]=t.point(m,0,f-.16);Ye(n,t,m-.16,m+.16,Mt(_,v),u,f-.34,f,0,h)}}}if(o.has("stone")){let d=t.storefront?u:e+.45;In(n,t,0,l,d,Math.min(i,d+.55),.038,26,h,Math.max(1,l/2),1)}if(o.has("bands")){let d=Math.min(5,Math.floor((i-u)/t.floorHeight));for(let p=1;p<=d;p++){let g=u+p*t.floorHeight-.21;Ye(n,t,0,l,g,g+.18,0,.18,0,p===1?c:h)}}if(o.has("fins")||o.has("louvers")){let d=Math.min(10,l*.82),p=(l-d)/2,g=Math.min(u+.35,i-1.4),x=Math.min(i-.22,g+(o.has("fins")?11:3.4)),m=Math.min(9,Math.max(2,Math.floor(d/.86)));if(o.has("louvers")&&In(n,t,p,p+d,g,x,.022,30,c,m/4,1),o.has("fins"))for(let _=0;_<m;_++){let v=p+(_+.5)*d/m;Ye(n,t,v-.058,v+.058,g,x,.02,.36,0,c)}}if(o.has("billboard")&&l>=6&&r()<.42&&i-u>3.2){let d=Math.min(l*.67,10),p=(l-d)*.5,g=u+.5,x=Math.min(i-g-.2,d*.49);Ye(n,t,p,p+d,g,g+x,.05,.22,0,c),In(n,t,p+.1,p+d-.1,g+.1,g+x-.1,.225,0,o.glassColor)}if(o.has("scaffold")&&a.clearance>=1.4&&l>=5&&r()<.31){let d=Math.min(l*.78,10),p=(l-d)/2,g=Math.min(i-.2,u+6.8),x=10389870,m=Math.ceil(d/1.85);for(let _=0;_<=m;_++){let v=p+_*d/m;Ye(n,t,v-.032,v+.032,e,g,.62,.69,0,x)}for(let _=e+1.8;_<g;_+=1.8)Ye(n,t,p-.13,p+d+.13,_,_+.06,.61,.67,0,x)}}function OS(n,t,e,i,s,r,o,a,l,h){if(o==="glass"&&!h||t.length<3.2)return;let c=t.length/r;for(let f=0;f<Math.min(i,3);f++){let u=e+f*s;for(let d=0;d<Math.min(r,14);d++){let p=(d+.5)*c;if(o==="balcony"){if(f>1||l()<.24)continue;Ye(n,t,p-c*.43,p+c*.43,u+s*.087,u+s*.14,0,.53,0,a),Ye(n,t,p-c*.43,p+c*.43,u+s*.36,u+s*.383,.49,.54,0,5725012);for(let g=0;g<3;g++){let x=p+(g-1)*c*.4;In(n,t,x-.016,x+.016,u+s*.14,u+s*.36,.535,0,5462355)}h&&l()<.46&&Ye(n,t,p+c*.14,p+c*.36,u+s*.16,u+s*.28,.34,.51,25,15196882)}else{if((o==="air"||h)&&l()<.46){let g=p+c*.19;Ye(n,t,g-c*.14,g+c*.14,u+s*.087,u+s*.252,.035,.25,25,15196882)}if(f<3&&l()<.37){let g=o==="sill"?.17:.3;Ye(n,t,p-c*.36,p+c*.36,u+s*g,u+s*(g+.023),0,.13,0,a)}}}}}function Qm(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=n[i][0]*n[e][1]-n[e][0]*n[i][1];return t/2}function kS(n,t,e,i,s,r,o,a,l,h){let c=[13155250,11709855,12499370,11975344][Math.floor(o()*4)];if(!l){let y=yi.triangulateShape(t.map(T=>new gt(T[0],T[1])),[]);for(let T of y){let S=T.map(w=>t[w]);Qm(S)>0&&S.reverse(),n.face(S.map(([w,A])=>[w,i,A]),24,c,1,1,!0)}return}if(h<5||s<27)return;let f=a.relief==="glass"?.46:.54;for(let y of r)y.length<.6||Ye(n,y,0,y.length,i-.13,i+f,-.19,.095,0,c);let[u,d]=e,p=!1,g=1/0;for(let y=0,T=t.length-1;y<t.length;T=y++){let[S,w]=t[T],[A,b]=t[y];w>d!=b>d&&u<S+(A-S)*(d-w)/(b-w)&&(p=!p);let M=A-S,E=b-w,R=Math.max(0,Math.min(1,((u-S)*M+(d-w)*E)/(M*M+E*E)));g=Math.min(g,Math.hypot(S+R*M-u,w+R*E-d))}if(!p||g<2.6)return;let x=Math.min(5.7,g*.8),m=Math.min(4.25,g*.65),_=jm([u-x/2,d-m/2],[u+x/2,d-m/2]),v=1.8+o()*1.4;Ye(n,_,0,x,i,i+v,0,m,o()>.72?27:26,12040364,26,1,!0),Ye(n,_,-.08,x+.08,i+v-.02,i+v+.13,-.09,m+.09,0,12632760,24,1,!0),g>5&&(Ye(n,_,.23,x*.58,i,i+1.08,-1.7,-.42,31,12961470,31,1,!0),Ye(n,_,x*.66,x*.94,i,i+.86,-1.55,-.44,31,11843502,31,1,!0))}function HS(n,t){let e=[];for(let y of n.p||[])y.every(Number.isFinite)&&(!e.length||Math.hypot(y[0]-e.at(-1)[0],y[1]-e.at(-1)[1])>.03)&&e.push(y);if(e.length>2&&Math.hypot(e[0][0]-e.at(-1)[0],e[0][1]-e.at(-1)[1])<.03&&e.pop(),e.length<3)return;let i=Qm(e);if(Math.abs(i)<.5)return;i>0&&e.reverse();let s=[0,0];for(let[y,T]of e)s[0]+=y/e.length,s[1]+=T/e.length;let[r,o]=s,a=Math.max(1.65,Math.min(410,Number(n.h)||12)),l=(Math.imul(Math.round(r*10),19349663)^Math.imul(Math.round(o*10),83492791))>>>0,h=so(l),c=`${n.type||""} ${n.name||""}`.toLowerCase(),f=/retail|commercial|shop|shopping|mall|market|arcade|plaza|centre|center|商場|中心/.test(c),u=/temple|museum|theatre|theater|cathedral|church|mosque|school|mtr|文化|博物館|清真寺|學校/.test(c),d=/apartment|residential|dwellings|house|mansion|court|garden|花園|大廈/.test(c)&&!f,p=!u&&(a>120||!d&&(a>88||/office|tower|hotel|酒店|寫字樓/.test(c)||a>49&&f&&h()<.76)),g=Rc[p?4:u?5:f&&Math.abs(i)>270?3:Math.floor(h()*3)],x=g.tones[Math.floor(h()*g.tones.length)],m=Math.min(a*.71,a<8?3.3:p||f?5.3:4),_=-1/0,v=e.map((y,T)=>{let S=jm(y,e[(T+1)%e.length]),w=1/0,A=Math.max(1,Math.ceil(S.length/8));for(let k=0;k<=A;k++){let[O,,X]=S.point(S.length*k/A,0),J=Mt(O,X);_=Math.max(_,J),w=Math.min(w,J)}let b=S.length>=3?t(S):void 0,M=b?.profile,E=M&&CS[M.style],R=g;E&&(M.has("balconies")&&!p?R=Rc[2]:M.has("stone")?R=Rc[5]:(!p||E.facade===4)&&(R=Rc[E.facade]));let C=Math.max(1,Math.round((a-m)/R.floor)),F=b&&b.clearance<11.5&&b.clearance>-.7&&m>2.6&&!u&&!b.limitedAccess&&M?.style!=="express",L=E?Math.min(.98,E.retail+(f?.3:0)):f?.94:.76;return Object.assign(S,{minGrade:w,road:b,profile:M,floorCount:C,floorHeight:(a-m)/C,facade:R,columns:Math.max(1,Math.round(S.length/R.bay)),tile:R.tiles[Math.floor(h()*R.tiles.length)],storefront:F&&(a>6||f)&&h()<L,seed:Math.floor(h()*4294967296)})});return{points:e,center:s,base:_,height:a,area:Math.abs(i),seed:l,commercial:f,office:p,style:g,tint:x,ground:m,edges:v}}function VS(n,t,e){let{points:i,center:s,base:r,height:o,area:a,seed:l,commercial:h,office:c,style:f,tint:u,ground:d,edges:p}=t;for(let g of p){if(g.length<.09)continue;let{road:x,columns:m,tile:_,storefront:v,profile:y,facade:T,floorCount:S,floorHeight:w}=g,A=y?.wallColor??u,b=y?.glassColor,M=T.relief==="glass";if(!e){In(n,g,0,g.length,r+d,r+o,0,o<3.6||g.length<1.1?26:_,A,m,S,b);let E=!v&&x&&(M||!y&&c)?13:26;if(In(n,g,0,g.length,r+.01,r+d,0,E,A,m,1,b),In(n,g,0,g.length,g.minGrade-.4,r+.01,0,26,A,m,1),o>=6&&g.length>2.2&&!M&&In(n,g,0,g.length,r+o-.37,r+o-.03,.018,26,A,m,1),!v&&y?.has("shutters")&&g.length>=4&&d>2.6&&x.clearance>.65){let R=Math.min(3.6,g.length*.65),C=(g.length-R)/2;In(n,g,C,C+R,r+.09,r+d*.93,.025,23,A)}}if(v&&BS(n,g,d,so(g.seed),h,e),e&&x&&x.clearance<(y?17:8.5)){let E=so(g.seed);o>8&&a>=35&&OS(n,g,r+d,S,w,m,T.relief,A,E,y?.has("ac")),y&&FS(n,g,r,r+o,d,E)}}kS(n,i,s,r+o,a,p,so(l),f,e,o)}function tg(n,t,e=[],i={}){let s=US(),r=NS(e),o=new Map,a=new Map,l=new fe,h=150;for(let d of t){let p=0,g=0;for(let m of d.p)p+=m[0],g+=m[1];p=Math.floor(p/d.p.length/h),g=Math.floor(g/d.p.length/h);let x=p+1e3*g;o.has(x)||o.set(x,{x:p*h,z:g*h,blocks:[]}),o.get(x).blocks.push(d)}let c=1e8,f=1e8,u=[];return l.update=(d,p,g=2)=>{if(Math.hypot(d-c,p-f)>14){c=d,f=p,u=[];let x=620+Math.min(500,Math.max(0,(Mt(d,p)-20)*3)),m=Math.ceil(x/h);for(let[_,v]of a)if(!(Math.hypot(d-v.x-h/2,p-v.z-h/2)<x+115)){for(let T of[v.base,v.detail])T&&(l.remove(T),T.geometry.dispose());a.delete(_)}for(let _=Math.floor(d/h)-m;_<=Math.floor(d/h)+m;_++)for(let v=Math.floor(p/h)-m;v<=Math.floor(p/h)+m;v++){let y=_+1e3*v,T=o.get(y);if(!T)continue;let S=Math.hypot(d-T.x-h/2,p-T.z-h/2);S>x||(!a.has(y)||!a.get(y).detailed&&S<245)&&u.push({t:T,d:S,key:y})}u.sort((_,v)=>_.d-v.d)}for(;u.length&&(g-- >0||u[0].d<240);){let{t:x,d:m,key:_}=u.shift(),v=a.get(_)||{x:x.x,z:x.z},y=x.blocks.map(T=>HS(T,r)).filter(Boolean);for(let T of[!1,!0]){if(T?m>245:a.has(_))continue;let S=new qf(x.x,x.z);for(let w of y)VS(S,w,T);if(S.tiles.length){let w=S.mesh(s);l.add(w),v[T?"detail":"base"]=w}T&&(v.detailed=!0)}a.set(_,v)}},n.add(l),l.update(i.x||0,i.z||0,22),l}var ro=16,pa=112,Qn=.135,Pc=15065559,ga=15248676,Kf=5332823,oo=7501936,Cc=2369315;var GS=/^(trunk|primary|secondary|tertiary)(?:_link)?$/,WS=/^(residential|unclassified|living_street)$/,XS=/^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|road)(?:_link)?$/,YS=/^(motorway|trunk)(?:_link)?$/,qS=10;function Ic(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function eg(n,t,e=0){return Ic(Math.imul(Math.round(n*2),73856093)^Math.imul(Math.round(t*2),19349663)^e)}function Ki(n,t){let e=Math.hypot(n,t)||1;return{x:n/e,z:t/e}}function Pe(n,t,e=.024){return[n,e,t]}function oe(n,t,e,i=n){return{x:n.x+i.dx*t-i.dz*e,z:n.z+i.dz*t+i.dx*e}}function $f(n,t,e){let i=n.get(t);i||n.set(t,i=[]),i.push(e)}function ZS(n){let t=[],e=new Map,i=new Map;for(let o of n){if(!XS.test(o.kind)||!(o.w>2))continue;let a=[];for(let[h,c]of o.p){if(!Number.isFinite(h)||!Number.isFinite(c))continue;let f=a.at(-1),u=f?Math.hypot(h-f.x,c-f.z):0;f&&u<.035||a.push({x:h,z:c,s:f?f.s+u:0})}if(a.length<2)continue;let l={...o,pts:a,length:a.at(-1).s,gaps:[],dataId:o.id,id:t.length,half:o.w*.5,main:GS.test(o.kind),auto:YS.test(o.kind),local:WS.test(o.kind)};t.push(l);for(let h=0;h<a.length;h++){let c=a[h],f=a[h+1],u=a[h-1],d=u?Ki(c.x-u.x,c.z-u.z):null,p=f?Ki(f.x-c.x,f.z-c.z):null,g=d&&p?Ki(d.x+p.x,d.z+p.z):d||p,x=p?p.x*g.x+p.z*g.z:1;if(c.nx=-g.z/Math.max(.64,x),c.nz=g.x/Math.max(.64,x),p&&(c.dx=p.x,c.dz=p.z),$f(i,`${Math.round(c.x*10)},${Math.round(c.z*10)}`,{road:l,i:h,p:c}),!f)continue;let m={a:c,b:f,road:l,len:f.s-c.s},_=l.half+4;for(let v=Math.floor((Math.min(c.x,f.x)-_)/ro);v<=Math.floor((Math.max(c.x,f.x)+_)/ro);v++)for(let y=Math.floor((Math.min(c.z,f.z)-_)/ro);y<=Math.floor((Math.max(c.z,f.z)+_)/ro);y++)$f(e,`${v},${y}`,m)}}function s(o,a=0,l=null){let h=e.get(`${Math.floor(o.x/ro)},${Math.floor(o.z/ro)}`),c=1/0;if(h)for(let{a:f,road:u,len:d}of h){if(l&&!l(u,f))continue;let p=o.x-f.x,g=o.z-f.z,x=Math.min(d,Math.max(0,p*f.dx+g*f.dz));if(c=Math.min(c,Math.hypot(p-x*f.dx,g-x*f.dz)-u.half),c<a-.5)return c}return c}let r=[];for(let o of i.values()){let a=[];for(let c of o){let{road:f,i:u,p:d}=c;for(let p of[-1,1]){let g=f.pts[u+p];if(!g)continue;let x=Ki(g.x-d.x,g.z-d.z),m=a.findIndex(v=>v.dx*x.x+v.dz*x.z>.953),_={...c,dx:x.x,dz:x.z,dir:p,entry:!f.one||p===-1,exit:!f.one||p===1,reach:p===1?f.length-d.s:d.s};m===-1?a.push(_):a[m].road.w<f.w&&(a[m]=_)}}if(a.length<3)continue;let l=o[0].p,h=a.filter(c=>c.road.main||c.road.local||c.road.w>6.5);for(let{road:c,p:f}of o){let u=a.filter(g=>g.road!==c),d=Math.max(3,...u.map(g=>g.road.half)),p=Math.min(17,d+(h.length>=3?5.3:2));c.gaps.push([f.s-p,f.s+p])}r.push({x:l.x,z:l.z,arms:a,relevant:h})}for(let o of t){o.gaps.sort((h,c)=>h[0]-c[0]);let a=[],l=0;for(let[h,c]of o.gaps)h>l&&a.push([l,h]),l=Math.max(l,c);l<o.length&&a.push([l,o.length]),o.spans=a}return{roads:t,junctions:r,nearest:s}}function hn(n,t,e=0){let i=n.pts,s=0,r=i.length-1;for(;r-s>1;){let h=r+s>>1;i[h].s<=t?s=h:r=h}let o=i[s],a=i[r],l=We.clamp((t-o.s)/(a.s-o.s),0,1);return{x:o.x+(a.x-o.x)*l+(o.nx+(a.nx-o.nx)*l)*e,z:o.z+(a.z-o.z)*l+(o.nz+(a.nz-o.nz)*l)*e,dx:o.dx,dz:o.dz,end:a.s}}function KS(n,t){let e=new Map,i=new Map,s=new xe({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),r=new xe({vertexColors:!0}),o=new Ce({vertexColors:!0,side:re,toneMapped:!1}),a=f=>(i.has(f)||i.set(f,new Nt(f)),i.get(f));function l(f,u,d=16777215,p,g,x){let m=u.reduce((A,b)=>A+b[0],0)/u.length,_=u.reduce((A,b)=>A+b[2],0)/u.length;if(t&&!t(m,_))return;let v=Math.floor(m/pa)*pa,y=Math.floor(_/pa)*pa,T=`${v}:${y}:${f.id}`,S=e.get(T);S||(S={material:f,tileX:v,tileZ:y,pos:[],col:[],idx:[],uv:[],norm:[]},e.set(T,S));let w=f.vertexColors?a(d):null;if(f===s||f.userData.groundPaint){for(let A=2;A<u.length;A++){let b=[0,A-1,A].map(M=>p?[...u[M],...p[M]]:u[M]);ra(b,M=>{h(S,M,w,p?M.map(E=>E.slice(3)):void 0)})}return}h(S,u,w,p,g,x)}function h(f,u,d,p,g,x){let{tileX:m,tileZ:_}=f;if(!g){let y=u[0];g=[0,0,0];for(let T=2;T<u.length;T++){let S=u[T-1],w=u[T],A=[S[0]-y[0],S[1]-y[1],S[2]-y[2]],b=[w[0]-y[0],w[1]-y[1],w[2]-y[2]],M=[A[1]*b[2]-A[2]*b[1],A[2]*b[0]-A[0]*b[2],A[0]*b[1]-A[1]*b[0]],E=Math.hypot(...M);if(E>1e-8){g=M.map(R=>R/E);break}}}let v=f.pos.length/3;for(let[y,T]of u.entries()){f.pos.push(T[0]-m,T[1],T[2]-_);let S=Array.isArray(g[0])?g[y]:g;f.norm.push(Math.round(S[0]*127),Math.round(S[1]*127),Math.round(S[2]*127)),d&&f.col.push(Math.round(d.r*255),Math.round(d.g*255),Math.round(d.b*255)),p&&f.uv.push(...p[y]),!x&&y>=2&&f.idx.push(v,v+y-1,v+y)}if(x)for(let y of x)f.idx.push(v+y)}function c(){for(let f of e.values()){let{material:u,tileX:d,tileZ:p,pos:g,idx:x,norm:m,col:_,uv:v}=f,y=new ne;y.setAttribute("position",new Ft(g,3)),y.setAttribute("normal",new Pr(m,3,!0)),_.length&&y.setAttribute("color",new fs(_,3,!0)),v.length&&y.setAttribute("uv",new Ft(v,2)),y.setIndex(x),y.computeBoundingSphere();let T=new Zt(y,u);T.position.set(d,0,p),T.receiveShadow=u!==o,T.castShadow=u===r,u===r&&(T.userData.solid=!0),(u===s||u.userData.groundPaint)&&(T.renderOrder=1),n.add(T)}e.clear()}return{face:l,paint:s,fixture:r,glows:o,flush:c}}function $S(n){let{face:t,paint:e,fixture:i,glows:s}=n;function r(f,u,d=.024){let p=f.map(_=>Pe(_.x,_.z,d)),[g,x,m]=p;(x[2]-g[2])*(m[0]-g[0])-(x[0]-g[0])*(m[2]-g[2])<0&&(p=p.reverse()),t(e,p,u)}function o(f,u,d,p,g){let x=Ki(u.x-f.x,u.z-f.z),m=x.z*d*.5,_=-x.x*d*.5;r([{x:f.x+m,z:f.z+_},{x:u.x+m,z:u.z+_},{x:u.x-m,z:u.z-_},{x:f.x-m,z:f.z-_}],p,g)}function a(f,u,d,p,g,x){let m=u;for(;m+.006<d;){let _=hn(f,m,p-g/2),v=Math.min(d,_.end);if(v<=m)break;r([_,hn(f,v,p-g/2),hn(f,v,p+g/2),hn(f,m,p+g/2)],x),m=v}}function l(f,u,d,p,g,x,m){let _=[oe(f,-d/2,-p/2),oe(f,-d/2,p/2),oe(f,d/2,p/2),oe(f,d/2,-p/2)],v=i,y=_.map(S=>Pe(S.x,S.z,u+(m?m(S):0))),T=y.map(([S,w,A])=>Pe(S,A,w+g));t(v,T,x),t(v,y.slice().reverse(),x);for(let S=0;S<4;S++){let w=(S+1)%4;t(v,[y[S],y[w],T[w],T[S]],x)}}function h(f,u,d,p,g,x=7){let m=new U(u[0]-f[0],u[1]-f[1],u[2]-f[2]).normalize(),_=new U().crossVectors(m,Math.abs(m.y)>.9?new U(1,0,0):new U(0,1,0)).normalize(),v=new U().crossVectors(m,_),y=[[],[]],T=[];for(let w=0;w<x;w++){let A=w*Math.PI*2/x,b=Math.cos(A),M=Math.sin(A),E=[_.x*b+v.x*M,_.y*b+v.y*M,_.z*b+v.z*M];T.push(E),y[0].push(f.map((R,C)=>R+E[C]*d)),y[1].push(u.map((R,C)=>R+E[C]*p))}let S=[];for(let w=0;w<x;w++){let A=(w+1)%x;S.push(w,A,A+x,w,A+x,w+x)}t(i,y.flat(),g,void 0,[...T,...T],S),t(i,y[1],g,void 0,[m.x,m.y,m.z])}function c(f,u,d,p){let g=[];for(let x=0;x<10;++x){let m=x*Math.PI/5,_=oe(f,0,Math.cos(m)*d);g.push(Pe(_.x,_.z,u+Math.sin(m)*d))}t(s,g,p)}return{flat:r,stripe:o,roadStripe:a,box:l,rod:h,lens:c}}function JS(n,t){for(let e of n.roads){let{half:i,kind:s,spans:r,length:o}=e;if(s==="service"&&i<3.8||o<5)continue;let a=Math.min(Math.max(e.lanes||(e.one?1:2),1),Math.max(1,Math.round(e.w/2.35))),l=!e.one&&a>=2&&i>=2.35,h=!e.auto&&i>=2.45&&(e.main||e.local&&Ic(e.id+532)>.18),c=Ic(e.id+315)>.78,f=c?13158073:Pc,u=c?13737767:ga,d=e.main?.57:.45;for(let[p,g]of r){if(g-p<2)continue;if(h)for(let y of[-1,1])t.roadStripe(e,p+.15,g-.15,y*(i-d),.105,u),t.roadStripe(e,p+.15,g-.15,y*(i-d-.235),.105,u);if(e.auto&&i>=3)for(let y of[-1,1])t.roadStripe(e,p,g,y*(i-.43),.13,f);if(a<2)continue;let x=i-(h?.65:.28),m=[];if(l){m.push(0);let y=Math.ceil(a/2),T=a-y;for(let S=1;S<y;S++)m.push(-S*x/y);for(let S=1;S<T;S++)m.push(S*x/T)}else for(let y=1;y<a;y++)m.push(-x+y*(x*2/a));let _=e.main||e.auto?qS:6,v=e.main||e.auto?4.1:2.5;for(let y of m)for(let T=Math.floor(p/_)*_;T<g;T+=_){let S=Math.max(T,p),w=Math.min(g,T+v);w-S>.5&&t.roadStripe(e,S,w,y,y===0?.14:.115,f)}}}}function jS(n,t,e=0){let i=Pc;if(n.stripe(oe(t,-1.55,0),oe(t,e?-.3:.77,0),.24,i,.028),!e){n.flat([oe(t,.55,-.42),oe(t,1.57,0),oe(t,.55,.42)],i,.028);return}let s=oe(t,.12,e*.34);n.stripe(oe(t,-.39,0),s,.24,i,.028),n.stripe(s,oe(t,.12,e*.75),.24,i,.028),n.flat([oe(t,.12-.34,e*.61),oe(t,.12,e*1.27),oe(t,.12+.34,e*.61)],i,.028)}function QS(n,t,e,i){let s=Math.abs(e.dx*i.dz-e.dz*i.dx),r=Math.max(2.1,i.road.half-.55)/s,o=Math.max(2.1,e.road.half-.55)/s,a=(l,h)=>({x:t.x+e.dx*r*l+i.dx*o*h,z:t.z+e.dz*r*l+i.dz*o*h});for(let l of[-1,1]){n.stripe(a(-1,l),a(1,l),.155,ga,.03),n.stripe(a(l,-1),a(l,1),.155,ga,.03);let h=1.05/Math.max(r,o);for(let c=-2+h;c<2-.05;c+=h){let f=Math.max(-1,-1-c),u=Math.min(1,1-c);n.stripe(a(f,l*(f+c)),a(u,l*(u+c)),.11,ga,.03)}}}function tw(n,t,e,i,s){let{road:r,dir:o,p:a,dx:l,dz:h}=e,c=i.relevant.reduce((p,g)=>{if(g===e)return p;let x=Math.abs(l*g.dz-h*g.dx);return x>.52?Math.max(p,g.road.half/x):p},3),f=Math.max(5,Math.min(12.6,c+1.55)),u=(p,g)=>hn(r,a.s+p*o,g*o);if(e.reach<f+3||r.half<2.15)return null;if(s&&!n.markings.some(([,p])=>Math.hypot(p[0][0]-i.x,p[0][1]-i.z)<21)){let p=Math.max(.75,r.half-.55),g=Math.max(3,Math.floor(p*2/.78)),x=2*p/g;for(let m=0;m<g;m++){let _=-p+x*(m+.5);t.stripe(u(f-1.35,_),u(f+1.35,_),x*.62,ga,.032)}}if(e.entry){let p=f+(s?2.16:.05),g=r.one?-r.half+.38:.1;if(t.stripe(u(p,g),u(p,r.half-.34),.33,Pc,.035),e.reach>p+5&&r.w>5.3){let x=r.one&&r.lanes>1&&r.w>5.9,m=x?Math.min(4,r.lanes):1,_=i.arms.some(y=>y!==e&&y.exit&&l*y.dz-h*y.dx>.65),v=i.arms.some(y=>y!==e&&y.exit&&l*y.dz-h*y.dx<-.65);for(let y=0;y<m;y++){let T=r.one?(r.w-.65)*(.5-(y+.5)/m):r.half*.54,S=u(p+5.6,T);S.dx*=-o,S.dz*=-o;let w=x&&y===0&&_?-1:x&&y===m-1&&v?1:0;jS(t,S,w)}}}let d=u(f-1.6,r.half+.52);return n.nearest(d,.27)<.27?null:{signalPos:{...d,dx:l,dz:h},setback:f,pointAt:u}}function ew(n){if(typeof document>"u")return()=>{};let t=document.createElement("canvas");t.width=192,t.height=384;let e=t.getContext("2d");e.fillStyle="#e5e1d8",e.textAlign="center",e.textBaseline="middle",e.font='bold 88px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif',e.fillText("\u6162\u99DB",96,100,176),e.font='900 102px "Arial Narrow", Arial, sans-serif',e.fillText("SLOW",96,281,172);let i=new Ge(t);i.colorSpace=de,i.anisotropy=4;let s=new wn({map:i,roughness:.88,alphaTest:.38,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return s.userData.groundPaint=!0,r=>{let o=[oe(r,-2.15,-1.15),oe(r,-2.15,1.15),oe(r,2.15,1.15),oe(r,2.15,-1.15)];n.face(s,o.map(a=>Pe(a.x,a.z,.03)),void 0,[[0,0],[1,0],[1,1],[0,1]])}}function nw(n,t){if(typeof document>"u")return()=>{};let e=new Map,i=256,s=92,r=4,o=6,a,l=0;function h(c){let f=`${c.en||""}
${c.zh||""}`;if(e.has(f))return e.get(f);if(l%(r*o)===0){let A=document.createElement("canvas");A.width=r*i,A.height=o*s;let b=A.getContext("2d",{alpha:!1}),M=new Ge(A);M.colorSpace=de,M.anisotropy=4,a={canvas:A,ctx:b,tex:M,material:new wn({map:M,roughness:.72,metalness:.06})}}let u=l++%(r*o),d=u%r*i,p=Math.floor(u/r)*s,{ctx:g,tex:x,canvas:m,material:_}=a;g.fillStyle="#28343a",g.fillRect(d,p,i,s),g.fillStyle="#eeefdf",g.fillRect(d+5,p+5,i-10,s-10),g.fillStyle="#e5e7d9",g.fillRect(d+5,p+82,i-10,5),g.fillStyle="#202827",g.textAlign="center",g.textBaseline="middle",c.en&&(g.font="bold 28px Arial, sans-serif",g.fillText(c.en,d+i/2,p+(c.zh?29:47),i-26)),c.zh&&(g.font='bold 31px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif',g.fillText(c.zh,d+i/2,p+(c.en?61:47),i-28)),x.needsUpdate=!0;let v=(d+1)/m.width,y=(d+i-1)/m.width,T=1-(p+1)/m.height,S=1-(p+s-1)/m.height,w={material:_,uv:[[v,S],[y,S],[y,T],[v,T]]};return e.set(f,w),w}return(c,f)=>{let u=We.clamp((f.en?.length||11)*.072+.32,1.02,2.02),d=.43,p=Mt(c.x,c.z),g=p+2.25,{material:x,uv:m}=h(f);t.rod(Pe(c.x,c.z,p+Qn),Pe(c.x,c.z,g+.16),.042,.041,Kf),t.box(c,g,.043,u,d,Cc);for(let _ of[1,-1]){let v=oe(c,_*.0234,_*u/2),y=oe(c,_*.0234,-_*u/2);n.face(x,[Pe(v.x,v.z,g),Pe(y.x,y.z,g),Pe(y.x,y.z,g+d),Pe(v.x,v.z,g+d)],void 0,m)}}}function iw(n,t){let e=new Map;function i(l,h,c){if(n.nearest(l,h)<h)return!1;let f=Math.floor(l.x/4),u=Math.floor(l.z/4);for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++)if(e.get(`${f+d},${u+p}`)?.some(x=>Math.hypot(x.x-l.x,x.z-l.z)<c))return!1;return $f(e,`${f},${u}`,l),!0}function s(l,h,c){let f=Mt(l.x,l.z),u=f+2.43;t.rod(Pe(l.x,l.z,f+Qn),Pe(l.x,l.z,f+3.71),.069,.064,Kf),t.rod(Pe(l.x,l.z,f+Qn),Pe(l.x,l.z,f+Qn+.19),.115,.088,oo);let d=oe(l,.08,0);Object.assign(d,{dx:l.dx,dz:l.dz}),t.box(d,u-.08,.075,.42,1.1,2369568),t.box(d,u,.24,.292,.94,Cc);let p=h?[16711680,65280,255]:[16711935,65535,16776960];for(let v=0;v<p.length;v++){let y=u+(2-v)*.284+.17,T=oe(d,.127,0);Object.assign(T,{dx:l.dx,dz:l.dz}),t.lens(T,y,.096,p[v]);let S=oe(T,.055,0);Object.assign(S,{dx:l.dx,dz:l.dz}),t.box(S,y+.071,.2,.244,.056,Cc)}if(!c)return;let g={x:l.x,z:l.z,dx:l.dz,dz:-l.dx},x={...oe(g,.13,0),dx:g.dx,dz:g.dz};t.box(x,f+1.92,.2,.206,.47,Cc);let m={...oe(x,.102,0),dx:x.dx,dz:x.dz};t.lens(m,f+2.26,.061,h?255:16776960),t.lens(m,f+2.04,.061,h?16711680:16711935);let _={...oe(g,.085,0),dx:g.dx,dz:g.dz};t.box(_,f+1.07,.1,.14,.2,12097329)}function r(l,h){let{road:c}=l,f=c.half+.23,u=h.setback+2.25;for(let d of[-1,1]){let p=[h.pointAt(u,f*d),h.pointAt(u+3.2,f*d)];if(l.reach<u+3.2||!p.every(w=>n.nearest(w,.12)>=.12))continue;let g={x:(p[0].x+p[1].x)/2,z:(p[0].z+p[1].z)/2};if(!i(g,.1,2.35))continue;let x=Ki(p[1].x-p[0].x,p[1].z-p[0].z),m=Math.hypot(p[1].x-p[0].x,p[1].z-p[0].z),_={...g,dx:x.x,dz:x.z},v=c.main?5402727:oo,y=Mt(p[0].x,p[0].z),T=Mt(p[1].x,p[1].z),S=w=>y+(T-y)*((w.x-p[0].x)*x.x+(w.z-p[0].z)*x.z)/m;t.box(_,1.13,m,.045,.042,v,S),t.box(_,.46,m,.035,.034,v,S);for(let w=0;w<=12;++w){let A={...oe(_,m*(w/12-.5),0),dx:x.x,dz:x.z},b=w%6===0,M=S(A);if(b){let E=Math.min(M+Qn,Mt(A.x,A.z)+Qn);t.box(A,E,.056,.057,M+Qn+1.065-E,v)}else t.rod(Pe(A.x,A.z,M+.48),Pe(A.x,A.z,M+1.135),.015,.015,v,4)}}}function o(l,h,c,f=oo){let u=Mt(l.x,l.z),d=u+(c?9.15:7.2),p=c?2.24:1.38,g=oe(l,0,-h*p),x=oe(l,0,-h*.55);t.rod(Pe(l.x,l.z,u+Qn),Pe(l.x,l.z,d-.82),c?.105:.083,.054,f),t.rod(Pe(l.x,l.z,u+Qn),Pe(l.x,l.z,u+Qn+.2),.142,.12,Kf),t.rod(Pe(l.x,l.z,d-.82),Pe(x.x,x.z,d-.2),.055,.047,f),t.rod(Pe(x.x,x.z,d-.2),Pe(g.x,g.z,d),.047,.038,f);let m={...g,dx:l.dz*h,dz:-l.dx*h};t.box(m,d-.08,.65,.28,.13,5265490),t.box(m,d-.104,.49,.185,.025,13947564)}function a(l){let h=Mt(l.x,l.z),c=h+Qn+.055;t.box(l,h+Qn,.49,.87,.072,8882048),t.box(l,c,.46,.79,.94,6911340),t.box(l,c+.94,.5,.83,.049,5924446);let f={...oe(l,.235,0),dx:l.dx,dz:l.dz};t.box(f,c+.62,.013,.18,.19,4672839),t.box(f,c+.67,.015,.105,.08,13810789)}return{reserve:i,signal:s,railing:r,lamp:o,utility:a}}function sw(n,t,e,i,s){let r=n.junctions.sort((c,f)=>f.relevant.length-c.relevant.length),o=new Map,a=new Map,l=new Map;function h(c,f,u){let d=Math.floor(f.x/u),p=Math.floor(f.z/u);for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++){let m=c.get(`${d+g},${p+x}`);if(m&&Math.hypot(f.x-m.x,f.z-m.z)<u)return!1}return c.set(`${d},${p}`,f),!0}for(let c of r){let{relevant:f}=c;if(f.length<3||f.every(v=>v.road.auto))continue;let u=f.slice().sort((v,y)=>Number(y.road.main)-Number(v.road.main)||y.road.w-v.road.w),d=u[0],p=u.filter(v=>v.road.main).length,g=eg(c.x,c.z),x=(p>=2||f.length>=4&&g<.38)&&h(l,c,23),m=x&&h(a,c,29),_=u.find(v=>Math.abs(d.dx*v.dz-d.dz*v.dx)>.75);x&&_&&f.length>=4&&g<.54&&Math.hypot(c.x-1506,c.z-3309)>45&&!n.markings.some(([,v])=>Math.hypot(v[0][0]-c.x,v[0][1]-c.z)<8)&&QS(t,c,d,_);for(let v of u){if(v.road.auto)continue;let y=x||v.road.main||f.length>=4?tw(n,t,v,c,x):null;if(m&&y){let{signalPos:w}=y;g<.75&&e.railing(v,y)}if(x&&y&&g>.73&&v.entry&&!v.road.one&&v.reach>y.setback+15){let w=y.pointAt(y.setback+14,v.road.half*.53),A=y.pointAt(y.setback+12,v.road.half*.53),b=Ki(A.x-w.x,A.z-w.z);i({...w,dx:b.x,dz:b.z})}if(!v.road.en&&!v.road.zh||v.reach<6)continue;let T=Math.min(v.reach-.5,(y?.setback||5.45)+1.8),S=hn(v.road,v.p.s+v.dir*T,-v.dir*(v.road.half+.75));if(!(n.nearest(S,.32)<.32||!h(o,S,19))&&(e.reserve(S,.28,1.25)&&s(S,v.road),m&&g<.19)){let w=hn(v.road,v.p.s+v.dir*(T+2.1),-v.dir*(v.road.half+1.03));e.reserve(w,.62,1.6)&&e.utility(w)}}}}function rw(n,t){for(let e of n.roads){if(e.length<15||!(e.main||e.local||e.auto))continue;let i=e.main||e.auto,s=Ic(e.dataId+214),r=ia(e.en),o=r?.has("lamps"),a=o&&["parapet","railing","barrier"].some(r.has)?1.18:.59,l=(i?35:55)+s*10,h=o?ma(oo,r.accentColor,.38):oo;for(let[c,f]of e.spans){if(f-c<12)continue;let u=0;for(let d=c+Math.min((f-c)*.5,8+s*l*.44);d<f-5;){let p=(e.id+u++)%2?-1:1;for(let m of[p,-p]){let _=hn(e,d,m*(e.half+a));if(!(o&&ng(n,e,d,m))&&t.reserve(_,.34,3.8)){t.lamp(_,m,i,h);break}}let g=hn(e,d),x=o&&Math.hypot(g.x-r.x,g.z-r.z)<170;d+=x?l*.63:l}}}}function ma(n,t,e){return new Nt(n).lerp(new Nt(t),e).getHex()}function ng(n,t,e,i){if(!t.one)return!1;let s=hn(t,e),r=(o,a)=>o!==t&&o.one&&Math.abs(s.dx*a.dx+s.dz*a.dz)>.85&&(o.en===t.en||o.main&&t.main);for(let o of[4,8,13]){let a=hn(t,e,i*(t.half+o));if(n.nearest(a,1,r)<1)return!0}return!1}function Zf(n,t,e,i,s,r,o){let a=hn(t,e,s),l=hn(t,i,s),h=Ki(l.x-a.x,l.z-a.z),c={x:(a.x+l.x)*.5,z:(a.z+l.z)*.5,dx:h.x,dz:h.z},f=r*.5+.1;if([a,c,l].some(x=>n.nearest(x,f)<f))return;let u=Math.hypot(l.x-a.x,l.z-a.z);if(u<1.8)return;let d=Mt(a.x,a.z),p=Mt(l.x,l.z);o(c,u,x=>d+(p-d)*((x.x-a.x)*h.x+(x.z-a.z)*h.z)/u)}function ow(n,t,e,i){for(let s of n.roads){let r=ia(s.en);if(!r||s.length<8||s.kind.endsWith("_link"))continue;let o=r.has("parapet"),a=r.has("railing"),l=r.has("hedge"),h=r.has("planters"),c=r.has("retaining"),f=r.has("barrier");if(!(o||a||l||h||c||f))continue;let u=ma(9538431,r.wallColor,.68),d=ma(13354167,r.wallColor,.43),p=ma(oo,r.accentColor,.44),g=ma(4546358,r.accentColor,.15),x=r.has("stone");for(let[m,_]of s.spans)for(let v=m+1.5;v+3.7<_-1.4;){let y=hn(s,v+1.85),T=Math.hypot(y.x-r.x,y.z-r.z)<170,S=eg(y.x,y.z,1939),w=T?3.7:4.8,A=Math.min(_-1.4,v+w);if(!T&&S<.38){v+=13;continue}for(let b of[-1,1]){if(ng(n,s,(v+A)*.5,b))continue;let M=b*(s.half+.62),E=hn(s,(v+A)*.5,M);if(i&&!i(E.x,E.z)&&!i(y.x,y.z))continue;let R=hn(s,(v+A)*.5,M+b*2),C=Mt(R.x,R.z)-Mt(E.x,E.z),P=c&&C>.25,F=o&&(!c||T&&C<.1),L=f||F||a,k=M+b*(P&&L?1.1:0);if(!(!T&&(b===-1?S>.57:S<.82)&&!P)&&(P&&Zf(n,s,v,A,k,.52,(X,J,nt)=>{let vt=Math.min(2.65,C*.88+.62);if(t.box(X,-.09,J,.5,vt,u,nt),t.box(X,vt-.13,J+.015,.61,.13,d,nt),T&&x){let B={...oe(X,0,-b*.254),dx:X.dx,dz:X.dz};t.box(B,vt*.5,J,.018,.035,d,nt)}}),L&&Zf(n,s,v,A,M,f||F?.64:.1,(X,J,nt)=>{if(f||F){let B=f?.79:.69;t.box(X,-.045,J,f?.55:.47,B,u,nt),t.box(X,B-.08,J,f?.36:.56,.11,d,nt);return}t.box(X,1.08,J,.055,.055,p,nt),t.box(X,.49,J,.044,.045,p,nt);let vt=T?.37:.61;for(let B=-J/2+.07;B<J/2;B+=vt){let V={...oe(X,B,0),dx:X.dx,dz:X.dz},$=B<-.5*J+.17,at=$?.065:.031,j=$?.03:.5;t.box(V,j,at,at,1.09-j,p,nt)}}),l&&!P&&Zf(n,s,v,A,M+b*1.26,.72,(X,J,nt)=>{t.box(X,-.03,J,.7,.59,g,nt),t.box(X,.55,J-.05,.56,.25,g,nt)}),h&&!P&&S<(T?.45:.2))){let X=hn(s,(v+A)*.5,M+b*1.93);if(!e.reserve(X,.59,2.2))continue;let J=Mt(X.x,X.z);t.box(X,J+.04,1.28,.94,.44,u),t.box(X,J+.44,1.36,1.02,.1,d),t.box(X,J+.52,1.15,.78,.31,g)}}v+=T?w:13}}}function aw(n,t,e=[],i,s=[]){let r=new fe;r.name="Kowloon road markings and street furniture";let o=ZS(t),a=KS(r,i),l=$S(a),h=iw(o,l);o.markings=s;for(let[d,p]of s)l.flat(p.map(([g,x])=>({x:g,z:x})),d?Pc:16762167,.04);JS(o,l),sw(o,l,h,ew(a),nw(a,l));let c=new Set(e.map(d=>d.join(",")));for(let d of o.roads)for(let p=0;p<d.pts.length;p++){let g=d.pts[p];if(c.has(g.x+","+g.z))for(let x of d.one?[1]:[1,-1]){let m=d.pts[p-x];if(!m)continue;let _=Ki(g.x-m.x,g.z-m.z);for(let v of[0,1.7,3.4]){let y={x:g.x+_.z*(d.half+.54)-_.x*v,z:g.z-_.x*(d.half+.54)-_.z*v,dx:-_.x,dz:-_.z};if(h.reserve(y,.18,1.65)){h.signal(y,Math.abs(_.z)>=Math.abs(_.x),!0);break}}}}rw(o,h),ow(o,l,h,i),a.flush();let f=r.children.filter(d=>d.material===a.glows).map(d=>{let p=d.geometry.attributes.color,g=[];for(let x=0;x<p.array.length;x+=3){let m=(p.array[x]>100?4:0)+(p.array[x+1]>100?2:0)+(p.array[x+2]>100?1:0);g.push([0,2,1,4,0,3,5][m])}return[p,g]}),u=-1;return r.tick=d=>{let p=ks(!0,d),g=ks(!1,d),x=p+3*g;if(x===u)return;u=x;let m=[[255,9,3],[255,114,0],[14,255,69]],_=[[21,2,2],[17,7,1],[1,14,4]];for(let[v,y]of f){for(let T=0;T<y.length;T++){let S=y[T],w=S%3;v.array.set((w===(S<3?p:g)?m:_)[w],T*3)}v.needsUpdate=!0}},r.tick(0),n.add(r),r}function ig(n,t){let e=pa*3,i=new Map,s=new Map;function r(h,c,f,u){let d=1e6,p=-1e6,g=1e6,x=-1e6;for(let[m,_]of h)d=Math.min(d,m),p=Math.max(p,m),g=Math.min(g,_),x=Math.max(x,_);for(let m=Math.floor((d-u)/e);m<=Math.floor((p+u)/e);m++)for(let _=Math.floor((g-u)/e);_<=Math.floor((x+u)/e);_++){let v=m+_*1e3;i.has(v)||i.set(v,{x:m*e,z:_*e,roads:[],signals:[],paint:[]}),i.get(v)[c].push(f)}}for(let h of t.roads)h.tunnel||r(h.p,"roads",h,32);for(let h of t.signals)r([h],"signals",h,10);for(let h of t.paint)r(h[1],"paint",h,28);let o=1e6,a=1e6,l=[];return(h,c,f)=>{if(Math.hypot(o-h,a-c)>18){o=h,a=c,l=[];for(let[d,p]of i){let g=Math.hypot(Math.max(Math.abs(h-p.x-e/2)-e/2,0),Math.max(Math.abs(c-p.z-e/2)-e/2,0));if(g<270&&!s.has(d)&&p.roads.length&&l.push({tile:p,d:g,id:d}),g>400&&s.has(d)){let x=s.get(d);n.remove(x);let m=new Set;for(let _ of x.children)_.geometry.dispose(),m.add(_.material);for(let _ of m)_.map?.dispose(),_.dispose();s.delete(d)}}l.sort((d,p)=>d.d-p.d)}let u=1;for(;l.length&&(u-- >0||l[0].d<100);){let{tile:d,id:p}=l.shift(),g=(x,m)=>x>=d.x&&x<d.x+e&&m>=d.z&&m<d.z+e;s.set(p,aw(n,d.roads,d.signals,g,d.paint))}for(let d of s.values()){d.tick(f);for(let p of d.children)p.visible=Math.hypot(p.position.x+56-h,p.position.z+56-c)<278}}}var xa=new U;function ti(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;xa.copy(t),xa[i]=0,xa.normalize();let h=.5*o/(o+a),c=1-xa.angleTo(n)/l;return Math.sign(xa[e])===1?c*h:a/(o+a)+h+h*(1-c)}var zc=class extends Ne{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,h=new U(t,e,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=c.length/6,p=new U,g=.5/s;for(let x=0,m=0;x<c.length;x+=3,m+=2)switch(a.fromArray(c,x),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),c[x+0]=h.x*Math.sign(a.x)+l.x*r,c[x+1]=h.y*Math.sign(a.y)+l.y*r,c[x+2]=h.z*Math.sign(a.z)+l.z*r,f[x+0]=l.x,f[x+1]=l.y,f[x+2]=l.z,Math.floor(x/d)){case 0:p.set(1,0,0),u[m+0]=ti(p,l,"z","y",r,i),u[m+1]=1-ti(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),u[m+0]=1-ti(p,l,"z","y",r,i),u[m+1]=1-ti(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),u[m+0]=1-ti(p,l,"x","z",r,t),u[m+1]=ti(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),u[m+0]=1-ti(p,l,"x","z",r,t),u[m+1]=1-ti(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),u[m+0]=1-ti(p,l,"x","y",r,t),u[m+1]=1-ti(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),u[m+0]=ti(p,l,"x","y",r,t),u[m+1]=1-ti(p,l,"y","x",r,e);break}}};var en=(n,t=.45,e=0,i={})=>new wn({color:n,roughness:t,metalness:e,...i}),Nc=en(2105636,.91),sg=en(1381655,.95),un=en(1119257,.62,.12),ei=en(2698289,.45,.48),$s=en(4278093,.32,.67),vs=en(13159632,.23,.75),rg=en(10133927,.33,.72),lw=en(6842730,.54,.67),$i=new Nr({color:1582638,roughness:.17,metalness:.43,clearcoat:.85,clearcoatRoughness:.12,side:re}),_a=en(527634,.29,.31),Bc=en(15694870,.29,.23,{emissive:11219456,emissiveIntensity:.24}),Ma=en(14478825,.18,.32,{emissive:10337230,emissiveIntensity:.38}),Lc=en(5310739,.24,.36,{emissive:5244427,emissiveIntensity:.28}),cw=en(16777215,.44,.26,{vertexColors:!0}),hw=new Nr({color:16777215,vertexColors:!0,roughness:.27,metalness:.29,clearcoat:.7,clearcoatRoughness:.19,side:re}),Jf=new Map;function lo(n){return new Nr({color:n,roughness:.22,metalness:.36,clearcoat:.94,clearcoatRoughness:.13,side:re})}function Ji(n,t,e,i=0,s=0,r=0){let o=new Zt(t,e);return o.position.set(i,s,r),o.castShadow=!1,o.receiveShadow=!0,n.add(o),o}function Et(n,t,e,i,s,r,o,a,l=0){let h=Math.min(e,i,s)<.18?1:2,c=l?new zc(e,i,s,h,l):new Ne(e,i,s);return Ji(n,c,t,r,o,a)}function pi(n,t,e,i,s,r,o,a=32){let l=Ji(n,new Ke(e,e,i,a,1),t,s,r,o);return l.rotation.z=Math.PI*.5,l}function ao(n,t,e,i,s,r,o,a=40){let l=Ji(n,new kl(e,i,a>24?8:5,a),t,s,r,o);return l.rotation.y=Math.PI*.5,l}function ag(n,t){let e=new ne;return e.setAttribute("position",new Ft(n.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}function va(n,t,e,i,s,r=!1){let o=[],a=[];for(let l=0;l<=i;l++)for(let h=0;h<=e;h++)if(o.push(s(h/e,l/i)),h&&l){let c=l*(e+1)+h,f=c-e-2,u=c-e-1,d=c-1;a.push(...r?[f,u,d,d,u,c]:[f,d,u,d,c,u])}return Ji(n,ag(o,a),t)}function Ks(n,t,e,i,s=16){let r=new Bo(e.map(o=>new U(...o)));return Ji(n,new Hl(r,s,i,6,!1),t)}function Fc(n,t){let e=n.length-1;if(t<=n[0][0])return n[0].slice(1);if(t>=n[e][0])return n[e].slice(1);let i=0;for(;n[i+1][0]<t;)i++;let s=n[i],r=n[i+1],o=n[Math.max(0,i-1)],a=n[Math.min(e,i+2)],l=r[0]-s[0],h=(t-s[0])/l,c=h*h,f=c*h;return s.slice(1).map((u,d)=>{let p=d+1,g=r[p]-u,x=(r[p]-o[p])/(r[0]-o[0]),m=(a[p]-u)/(a[0]-s[0]),_=v=>!g||Math.sign(g)!==Math.sign(v)?0:Math.sign(g)*Math.min(Math.abs(v*l),2*Math.abs(g));return(2*f-3*c+1)*u+(-2*f+3*c)*r[p]+(f-2*c+h)*_(x)+(f-c)*_(m)})}function uw(n,t,e,i){if(Jf.has(n))return Jf.get(n);let s;if(typeof document<"u"?s=document.createElement("canvas"):typeof OffscreenCanvas<"u"&&(s=new OffscreenCanvas(t,e)),!s)return null;s.width=t,s.height=e;let r=s.getContext("2d");i(r,t,e);let o=new Ge(s);return o.colorSpace=de,o.anisotropy=4,Jf.set(n,o),o}var jf=new Map;function Js(n,t,e,i,s,r,o,a=0){if(!jf.has(t)){let h=uw(t,e,i,s);jf.set(t,new wn({map:h,color:h?16777215:12303018,roughness:.6,transparent:!0,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}))}let l=Ji(n,new Ve(...r),jf.get(t),...o);return l.rotation.y=a,l.castShadow=!1,l}var ya;function og(n,t,e,i){let s=`${t}-${e}-${i.join(",")}`;if(ya||(ya=new Map),!ya.has(s)){let h=new Uint8Array(36864),c=e*1.82,f=t+1.5;for(let p=0;p<96;p++)for(let g=0;g<96;g++){let x=(g/95-.5)*c,m=(p/95-.5)*f,_=Math.exp(-Math.pow(x/(e*.59),6)-Math.pow(m/(t*.51),8)),v=0;for(let T of i)v=Math.max(v,Math.exp(-Math.pow((Math.abs(x)-e*.43)/.19,2)-Math.pow((m-T)/.37,2)));let y=(p*96+g)*4;h.set([9,9,12,Math.round((_*.71+v*.28)*255)],y)}let u=new ki(h,96,96);u.magFilter=ln,u.minFilter=ln,u.needsUpdate=!0;let d=new Ce({map:u,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});ya.set(s,[new Ve(c,f),d])}let[r,o]=ya.get(s),a=new Zt(r,o);a.rotation.x=-Math.PI/2,a.position.y=.014,a.renderOrder=1,n.add(a)}var lg=[[-2.33,.73,.65,.72,.32],[-2.25,.86,.69,.77,.25],[-2.06,.937,.75,.8,.24],[-1.64,.973,.8,.84,.245],[-1.37,.975,.83,.87,.245],[-1,.945,.86,.9,.235],[-.46,.925,.87,.92,.225],[.25,.932,.885,.93,.225],[.83,.966,.902,.95,.23],[1.38,.99,.93,.978,.235],[1.72,.975,.93,.96,.235],[2.07,.93,.88,.925,.24],[2.25,.87,.845,.902,.27],[2.33,.76,.795,.857,.31]],fw=[[-2.31,.77,.72,.78,.34],[-2.19,.89,.77,.83,.26],[-1.61,.94,.83,.88,.23],[-1.2,.925,.86,.92,.23],[-.59,.92,.89,.96,.23],[.45,.923,.92,.98,.23],[1.28,.948,.938,.99,.23],[1.87,.927,.91,.96,.23],[2.19,.87,.86,.91,.24],[2.31,.78,.79,.87,.34]];function dw(n,t,e,i,s,r){let o=e[0][0],a=e.at(-1)[0],l=new Set(e.map(p=>p[0]));for(let p=0;p<=r;p++)l.add(We.lerp(o,a,p/r));for(let p of i)for(let g=0;g<=14;g++)l.add(p+Math.cos(g*Math.PI/14)*(s+.049));let c=[...l].sort((p,g)=>p-g).filter((p,g,x)=>g===0||p-x[g-1]>1e-5).map(p=>{let[g,x,m,_]=Fc(e,p),v=Math.min(...i.map(b=>Math.abs(b-p))),y=s+.049,T=v<y?s+Math.sqrt(y**2-v**2):_,S=Math.max(_,T),w=We.lerp(S,x,.59),A=[[g-.095,S-.002,p],[g-.034,S,p],[g,w,p],[g-.018,x-.018,p],[g-.072,x+.019,p],[g*.69,m-.029,p],[g*.36,m-.007,p]];return[...A.map(([b,M,E])=>[-b,M,E]),[0,m,p],...A.reverse()]}),f=c.flat(),u=[],d=c[0].length;for(let p=1;p<c.length;p++)for(let g=1;g<d;g++){let x=p*d+g,m=x-d-1;u.push(m,x-1,x-d,x-1,x,x-d)}for(let p of[0,1]){let g=p?f.length-d:0,x=f.length,m=p?c.at(-1):c[0];f.push([0,m[0][1]+.13,p?a:o]);for(let _=1;_<d;_++)p?u.push(x,g+_,g+_-1):u.push(x,g+_-1,g+_);p?u.push(x,g,g+d-1):u.push(x,g+d-1,g)}Ji(n,ag(f,u),t)}var pw=[[-1.16,.765,.715,.884,.903],[-.96,.762,.681,.907,1.06],[-.69,.753,.635,.92,1.302],[-.44,.736,.625,.927,1.456],[-.17,.729,.618,.936,1.503],[.28,.738,.615,.948,1.476],[.57,.757,.602,.963,1.402],[.9,.78,.593,.972,1.255],[1.22,.793,.598,.98,1.1],[1.59,.782,.72,.97,.984]],mw=[[-1.12,.795,.704,.909,.938],[-.98,.79,.696,.929,1.116],[-.67,.793,.696,.951,1.446],[-.43,.795,.708,.96,1.559],[.12,.797,.705,.972,1.576],[.65,.793,.702,.975,1.562],[.93,.78,.687,.981,1.49],[1.15,.78,.686,.982,1.302],[1.49,.765,.68,.977,.986]],gw=[[-1.13,.76,.71,.91,.93],[-.9,.76,.66,.934,1.118],[-.57,.76,.644,.95,1.43],[-.3,.758,.643,.958,1.51],[.28,.775,.644,.961,1.525],[.68,.788,.65,.976,1.445],[.93,.789,.654,.98,1.302],[1.43,.763,.684,.98,.996]];function xw(n,t,e,i){let s=e[0][0],r=e.at(-1)[0],o=i==="player"?[.53,1.45]:i==="taxi"?[.949,1.42]:[.76,1.36],a=i==="player"?[-1.076,-.462]:[-1.025,-.493];function l(c,f,u=0){let[,d,p,g]=Fc(e,f),x=Math.min(.077,(g-p)*.21);return[c*d,g-x*Math.pow(Math.abs(c),2.25)+u,f]}function h(c,f,u,d=0){let[p,g,x,m]=Fc(e,u),_=Math.min(.077,(m-x)*.21);return[c*(We.lerp(p,g,f)+Math.sin(f*Math.PI)*.019+d),We.lerp(x,m-_,f),u]}va(n,t,12,27,(c,f)=>l(2*c-1,We.lerp(s,r,f)));for(let c of[-1,1]){va(n,t,6,27,(u,d)=>h(c,u,We.lerp(s,r,d)),c===1);let f=i==="player"?[[[-.96,.12],[-.48,.076]],[[.18,1.28],[.14,.91]]]:[[[-.95,.09],[-.53,.069]],[[.15,1.24],[.12,.89]]];for(let[u,d]of f)for(let[p,g,x]of[[_a,.007,0],[$i,.012,.02]])va(n,p,10,5,(m,_)=>{let v=We.lerp(u[0]+x,d[0]+x,_),y=We.lerp(u[1]-x,d[1]-x,_);return h(c,We.lerp(.11+x*3,.956-x*2,_),We.lerp(v,y,m),g)},c===-1)}for(let[c,f]of[a,o])va(n,_a,14,14,(u,d)=>l((u*2-1)*.954,We.lerp(c,f,d),.009)),va(n,$i,14,14,(u,d)=>l((u*2-1)*.919,We.lerp(c+.018,f-.018,d),.013))}function Qf(n,t,e,i,s,r=!1,o=!1){let a=new fe,l=Math.sign(t);a.position.set(t,i,e),a.userData.wheel=!0,n.add(a);let h=r?48:24;pi(a,Nc,i-.021,s,0,0,0,h);for(let p of[-1,1])ao(a,Nc,i-.026,.027,p*(s*.5-.017),0,0,h);let c=i*(r?.745:o?.62:.65),f=l*(s*.5+.002);if(pi(a,un,c,.014,f-l*.022,0,0,h),ao(a,vs,c-.009,r?.01:.012,f,0,0,h),!r){pi(a,o?$s:rg,c*.86,.021,f-l*.005,0,0,h);let p=o?6:5;for(let g=0;g<p;g++){let x=g/p*Math.PI*2;pi(a,un,c*.119,.01,f+l*.009,Math.cos(x)*c*.66,Math.sin(x)*c*.66,8)}return pi(a,vs,c*.32,.024,f+l*.008,0,0,16),a}for(let p of[-.065,0,.065])ao(a,sg,i-.001,.0028,p,0,0,h);ao(a,sg,i-.047,.004,f-l*.001,0,0,h),ao(a,Nc,i-.068,.004,f+l*.0015,0,0,h),pi(a,lw,c*.8,.012,f-l*.019,0,0,36),ao(a,$s,c*.688,.003,f-l*.011,0,0,36);for(let p=0;p<16;p++){let g=p/16*Math.PI*2;pi(a,$s,.0062,.0035,f-l*.011,Math.cos(g)*c*.73,Math.sin(g)*c*.73,6)}let u=new li;u.moveTo(-.017,.045),u.lineTo(-.027,.112),u.lineTo(-.053,c-.009),u.lineTo(-.027,c-.007),u.lineTo(-.004,.13),u.lineTo(.014,c-.007),u.lineTo(.034,c-.009),u.lineTo(.02,.104),u.lineTo(.017,.045),u.closePath();let d=new Dr(u,{depth:.01,bevelEnabled:!0,bevelThickness:.003,bevelSize:.0025,bevelSegments:1,steps:1,curveSegments:1});d.rotateY(l*Math.PI/2);for(let p=0;p<5;p++){let g=Ji(a,d,rg,f-l*.006,0,0);g.rotation.x=p/5*Math.PI*2;let x=g.rotation.x;pi(a,$s,.011,.006,f+l*.007,Math.cos(x)*.054,Math.sin(x)*.054,8)}return pi(a,$s,.048,.015,f+l*.003,0,0,24),pi(a,vs,.022,.016,f+l*.006,0,0,18),a}function co(n,t,e,i,s,r,o){Et(n,un,r+.018,r*.228,.014,e,i,s,.005);let l=[e,i,s+(t?.009:-.009)];Js(n,`plate-${t}-${o}`,256,59,(h,c,f)=>{h.fillStyle=t?"#f6c62c":"#eeeeda",h.fillRect(0,0,c,f),h.strokeStyle="#423d24",h.lineWidth=2,h.strokeRect(3,3,c-6,f-6),h.fillStyle="#181716",h.font="bold 47px Arial, sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(o,c/2,f/2+2),h.fillRect(9,f/2,4,3),h.fillRect(c-13,f/2,4,3)},[r,r*.226],l,t?0:Math.PI)}function vw(n,t,e){Et(n,un,1.63,.12,4.16,0,.25,0,.045),Et(n,t,1.73,.29,.19,0,.457,2.231,.072),Et(n,un,1.68,.174,.175,0,.303,2.245,.039),Et(n,ei,1.23,.072,.12,0,.234,2.269,.022),Et(n,un,.64,.248,.072,0,.467,2.316,.042),Et(n,_a,1.59,.143,.094,0,.762,2.263,.055),Et(n,Lc,1.49,.024,.028,0,.779,2.317,.011);let i=en(16723997,.22,.2,{emissive:16716810,emissiveIntensity:.61}),s=en(9114395,.19,.31,{emissive:7866123,emissiveIntensity:.24});for(let r of[-1,1]){let o=c=>c.map(([f,u,d])=>[r*f,u,d]);Ks(n,s,o([[.258,.755,2.325],[.448,.748,2.33],[.68,.764,2.309],[.82,.79,2.253],[.911,.827,2.158],[.943,.83,2.073]]),.04,22),Ks(n,i,o([[.261,.764,2.366],[.44,.762,2.372],[.66,.778,2.348],[.814,.808,2.284],[.903,.842,2.192],[.942,.848,2.111]]),.013,22),Et(n,Lc,.13,.018,.029,r*.8,.407,2.313,.007),Et(n,vs,.207,.078,.106,r*.663,.277,2.324,.028),Et(n,un,.168,.047,.069,r*.663,.277,2.358,.017);for(let c of[.27,.39,.51])Et(n,un,.028,.084,.179,r*c,.228,2.222,.006);let a=Et(n,t,.11,.135,2.13,r*.866,.288,-.01,.038);a.rotation.y=r*.011,Et(n,ei,.11,.047,2,r*.877,.235,-.007,.016),Ks(n,Lc,o([[.926,.865,-.815],[.932,.757,-.745],[.938,.605,-.732],[.917,.403,-.699],[.904,.313,-.65],[.919,.31,.605],[.954,.438,.727],[.966,.626,.72],[.95,.875,.67]]),.0045,32),Et(n,_a,.022,.034,.174,r*.936,.821,.45,.01),Et(n,t,.026,.018,.125,r*.947,.824,.454,.007);let l=Et(n,ei,.151,.042,.061,r*.838,1.025,-.753,.015);l.rotation.z=r*.2;let h=Et(n,t,.209,.115,.217,r*.965,1.06,-.76,.047);h.rotation.y=r*.18,Et(n,$s,.168,.071,.012,r*.959,1.062,-.659,.026),Et(n,Ma,.12,.009,.01,r*.977,1.065,-.869,.004);for(let c of e){let f=[];for(let d=0;d<=16;d++){let p=d/16*Math.PI,g=c+Math.cos(p)*.397,x=.347+Math.sin(p)*.397,[m,_]=Fc(lg,g),v=We.lerp(m-.046,m-.006,.63+.18*(_-x));f.push([r*v,x,g])}Ks(n,t,f,.019,20);let u=Et(n,i,.037,.117,.083,r*.925,.393,c+.153,.013);u.rotation.x=-.33}Ks(n,Lc,o([[.45,.906,-1.11],[.528,.867,-1.6],[.587,.828,-1.99],[.613,.77,-2.215]]),.004,16),Ks(n,_a,o([[.425,.69,-2.307],[.592,.715,-2.301],[.756,.741,-2.231],[.863,.776,-2.082]]),.049,16),Ks(n,Ma,o([[.444,.704,-2.348],[.6,.732,-2.339],[.757,.754,-2.265],[.851,.784,-2.111]]),.014,16),Et(n,un,.3,.155,.11,r*.67,.435,-2.223,.04),Et(n,Bc,.101,.013,.024,r*.683,.364,-2.29,.005)}Et(n,vs,.104,.027,.012,0,.806,2.321,.006),Js(n,"coupe-emblem",256,48,(r,o,a)=>{r.fillStyle="#d5ccd0",r.textAlign="center",r.textBaseline="middle",r.font="bold 32px Arial",r.fillText("A R D E N",o/2,a/2)},[.49,.067],[0,.672,2.338]),co(n,!0,0,.49,2.358,.429,"KU 8142"),Et(n,un,1.53,.18,.148,0,.42,-2.24,.048),Et(n,ei,1.68,.047,.143,0,.272,-2.235,.02);for(let r of[.364,.4,.438,.475])Et(n,ei,.862,.013,.025,0,r,-2.32,.004);return co(n,!1,0,.483,-2.34,.36,"KU 8142"),i}function yw(n,t,e){Et(n,un,1.52,.162,4.14,0,.29,0,.04),Et(n,t,1.72,.3,.16,0,.451,2.196,.062),Et(n,t,1.73,.261,.19,0,.452,-2.215,.065),Et(n,un,1.51,.088,.073,0,.343,2.286,.027),Et(n,un,1.43,.157,.097,0,.469,-2.282,.029),Et(n,vs,.88,.024,.024,0,.55,-2.341,.006),Et(n,un,.49,.112,.045,0,.578,2.316,.021);let i=en(15411485,.32,.12,{emissive:11012869,emissiveIntensity:.35});for(let s of[-1,1]){let r=Et(n,i,.311,.097,.115,s*.668,.75,2.256,.024);r.rotation.y=s*.32,Et(n,Ma,.265,.026,.042,s*.66,.748,2.319,.009).rotation.y=s*.3,Et(n,Ma,.325,.083,.088,s*.669,.746,-2.239,.027).rotation.y=-s*.33,Et(n,Bc,.065,.031,.031,s*.77,.719,-2.284,.013).rotation.y=-s*.28,Et(n,t,.18,.091,.16,s*.954,1.027,-.727,.032),Et(n,$s,.123,.057,.01,s*.954,1.028,-.647,.018);for(let o of[-.256,.618])Et(n,vs,.02,.025,.127,s*.928,.808,o,.006)}co(n,!0,0,.574,2.348,.396,e?"UC 7261":"MD 3619"),co(n,!1,0,.476,-2.352,.345,e?"UC 7261":"MD 3619")}function _w(n){let t=en(15984084,.37,.16);Et(n,ei,.43,.037,.184,0,1.587,-.2,.013),Et(n,t,.4,.115,.155,0,1.656,-.2,.028);for(let e of[-1,1])Js(n,"taxi-roof",192,55,(i,s,r)=>{i.fillStyle="#b01d20",i.textAlign="center",i.textBaseline="middle",i.font="900 46px Arial, sans-serif",i.fillText("TAXI",s/2,r/2+1)},[.327,.093],[0,1.656,-.2+e*.08],e>0?0:Math.PI),Js(n,"taxi-door",168,96,(i,s,r)=>{i.fillStyle="#fff4e7",i.textAlign="center",i.textBaseline="middle",i.font="bold 45px Arial, sans-serif",i.fillText("\u7684\u58EB",s/2,27),i.font="bold 38px Arial, sans-serif",i.fillText("TAXI",s/2,71)},[.3,.17],[e*.933,.652,-.284],e*Math.PI/2)}function Mw(n){let t=lo(11303229),e=lo(13017448),i=lo(6770745),s=lo(11478818),r=en(2434600,.37,.24),o=en(14954532,.37,.12,{emissive:11736336,emissiveIntensity:.4});Et(n,t,2.47,3.685,10.76,0,2.31,0,.18),Et(n,e,2.4,.31,10.55,0,4.095,.02,.122),Et(n,i,2.455,.33,10.53,0,.58,.01,.123),Et(n,un,2.25,.211,10.44,0,.365,.026,.081),Et(n,ei,2.35,.221,.225,0,.516,-5.29,.082),Et(n,ei,2.35,.224,.215,0,.523,5.294,.077),Et(n,r,2.31,.89,.137,0,3.531,-5.336,.058),Et(n,$i,2.18,.761,.06,0,3.53,-5.409,.047),Et(n,r,2.24,1.02,.127,0,1.803,-5.34,.058),Et(n,$i,2.12,.9,.068,0,1.81,-5.41,.048),Et(n,r,2.18,.721,.11,0,3.538,5.342,.056),Et(n,$i,2.052,.6,.052,0,3.555,5.405,.048),Et(n,r,1.79,.68,.109,0,1.795,5.338,.054),Et(n,$i,1.671,.556,.052,0,1.805,5.401,.044),Et(n,ei,.024,.76,.023,0,3.53,-5.44,.007),Et(n,ei,.025,.84,.021,0,1.807,-5.436,.006),Et(n,r,1.92,.55,.12,0,2.63,-5.35,.037),Et(n,r,.61,.32,.08,0,2.63,5.38,.025),co(n,!1,0,.59,-5.43,.49,"VD 6508"),co(n,!0,0,.68,5.425,.49,"VD 6508");let l=[-3.13,2.31,3.68];for(let h of[-1,1]){Et(n,s,.047,.124,10.505,h*1.219,2.564,0,.022),Et(n,r,.072,.868,10.43,h*1.215,3.521,0,.028),Et(n,r,.078,.908,10.42,h*1.212,1.832,0,.026);for(let c=0;c<8;c++){let f=-4.537+c*1.295;Et(n,$i,.025,.753,1.222,h*1.26,3.514,f,.011),Et(n,ei,.026,.034,1.215,h*1.268,3.69,f,.008);let u=h===-1&&(c===0||c===3);Et(n,$i,.028,u?1.543:.775,1.19,h*1.263,u?1.452:1.83,f,.011),u&&(Et(n,r,.047,1.604,.063,h*1.27,1.443,f,.012),Et(n,ei,.051,.045,1.196,h*1.276,.668,f,.009))}for(let c of l)pi(n,un,.568,.058,h*1.227,.464,c,24),Qf(n,h*1.146,c,.465,.287,!1,!0);Et(n,un,.21,.213,.119,h*1.287,1.994,-4.998,.029),Et(n,vs,.151,.146,.015,h*1.302,1.994,-4.931,.019),Et(n,Ma,.381,.124,.094,h*.849,.846,-5.362,.04),Et(n,Bc,.19,.052,.086,h*.907,.749,-5.36,.02),Et(n,o,.15,.272,.075,h*.987,1.031,5.375,.029),Et(n,Bc,.138,.057,.075,h*.987,1.203,5.375,.019),Js(n,"bus-livery",480,95,(c,f,u)=>{c.fillStyle="#efe6d1",c.textBaseline="middle",c.textAlign="center",c.font="bold 42px Arial, sans-serif",c.fillText("K O W L O O N   B U S",f/2,u/2)},[2.49,.48],[h*1.247,2.834,.72],h*Math.PI/2)}for(let h of[5.39,-5.39])Et(n,s,2.2,.092,.042,0,2.518,h,.017);return Js(n,"bus-route-front",448,112,(h,c,f)=>{h.fillStyle="#1c2119",h.fillRect(0,0,c,f),h.fillStyle="#f6b842",h.textBaseline="middle",h.font="bold 73px monospace",h.fillText("1A",18,f*.51),h.font="bold 36px Arial, sans-serif",h.fillText("\u5C16\u6C99\u5480\u78BC\u982D",138,34),h.font="bold 30px Arial, sans-serif",h.fillText("STAR FERRY",138,79)},[1.89,.475],[0,2.634,-5.416],Math.PI),Js(n,"bus-route-rear",160,66,(h,c,f)=>{h.fillStyle="#1c2119",h.fillRect(0,0,c,f),h.fillStyle="#f6b842",h.font="bold 56px monospace",h.textAlign="center",h.textBaseline="middle",h.fillText("1A",c/2,f/2+2)},[.57,.238],[0,2.628,5.43]),l}function Dc(n,t){let e=new Map,i=new Set;n.updateMatrixWorld(!0),n.traverse(s=>{if(!s.isMesh)return;let r=s.material,o=r;t&&r!==$i&&r!==Nc&&!r.map&&!r.transparent&&(o=r.isMeshPhysicalMaterial?hw:cw);let a=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();i.add(s.geometry),a.applyMatrix4(s.matrixWorld),t&&s.parent.userData.wheel&&(a.userData.wheel=!0);for(let l of Object.keys(a.attributes))!["position","normal"].includes(l)&&!(l==="uv"&&o.map)&&a.deleteAttribute(l);if(o.vertexColors){let l=a.getAttribute("position").count,h=new Float32Array(3*l),c=r.color;for(let f=0;f<l;f++)h.set([c.r,c.g,c.b],f*3);a.setAttribute("color",new Re(h,3))}e.has(o)||e.set(o,[]),e.get(o).push(a)}),n.clear();for(let[s,r]of e){let o=r.length===1?r[0]:Qr(r);if(t){let l=0,h=[];for(let c of r){let f=l+c.attributes.position.count;c.userData.wheel&&h.push([l,f]),l=f}o.userData.rolling=h}if(r.length>1)for(let l of r)l.dispose();let a=Ji(n,o,s);s.transparent&&(a.castShadow=!1)}for(let s of i)s.dispose()}var Uc=new Map;function Oc(n,t){let e=n==="player",i=n==="taxi",s=i||n==="bus"?n:`car:${t??"default"}`;if(!e&&Uc.has(s))return Uc.get(s).clone();let r=new fe;r.name=n;let o=new fe;if(r.add(o),n==="bus"){let u=Mw(o);return Dc(o,!0),og(r,10.8,2.5,u),Uc.set(s,r),r.clone()}let a=e?.351:.336,l=e?[-1.46,1.43]:[-1.49,1.46],h=lo(e?t??13770772:i?11936801:t??3559266);dw(o,h,e?lg:fw,l,a,e?49:25);let c=i?lo(12764355):h;xw(o,c,e?pw:i?mw:gw,n);let f=[];if(e){let u=vw(o,h,l);Dc(o,!1);for(let d of l)for(let p of[-1,1]){let g=Qf(r,p*.863,d,a,.242,!0),x=g.position.clone();g.position.set(0,0,0),g.removeFromParent(),Dc(g,!1),r.add(g),g.position.copy(x),f.push(g)}r.userData.wheels=f,r.userData.brake=u}else{yw(o,h,i),i&&_w(o);for(let u of l)for(let d of[-1,1])Qf(o,d*.839,u,a,.202);Dc(o,!0)}return og(r,4.63,1.94,l),e?r:(Uc.set(s,r),r.clone())}var Ei=(n,t,e,i)=>n*e+t*i,ba=(n,t,e,i)=>n*i-t*e,fg=(n,t,e)=>Math.max(t,Math.min(e,n));function cg(n){let t=Math.sin(n.ang),e=Math.cos(n.ang);return[{x:t,z:-e,half:n.len/2},{x:e,z:t,half:n.width/2}]}function kc(n,t,e){return n.reduce((i,s)=>i+s.half*Math.abs(Ei(s.x,s.z,t,e)),0)}function hg(n,t,e,i,s,r){let o=Ei(n.x,n.z,s,r),a=0;for(let l of t){let h=Ei(l.x,l.z,e,i),c=Ei(l.x,l.z,s,r)*l.half;Math.abs(h)<1e-8?a+=Math.abs(c):o+=Math.sign(h)*c}return[o-a,o+a]}function ug(n,t,e,i,s,r,o){n.vx+=t*r,n.vz+=e*r,n.spin=fg(n.spin+ba(i,s,t,e)*o,-3,3)}function dg(n,t,e){let i=cg(n),s=cg(t),r=1/0,o,a;for(let B of[...i,...s]){let V=Ei(t.x-n.x,t.z-n.z,B.x,B.z),$=kc(i,B.x,B.z)+kc(s,B.x,B.z)-Math.abs(V);if($<0)return 0;if($<r){r=$;let at=Math.sign(V||Ei(n.vx-t.vx,n.vz-t.vz,B.x,B.z))||1;o=B.x*at,a=B.z*at}}if(e&&!e(n,t))return 0;let l=-a,h=o,[c,f]=hg(n,i,o,a,l,h),[u,d]=hg(t,s,-o,-a,l,h),p=(Math.max(c,u)+Math.min(f,d))/2,g=(Ei(n.x,n.z,o,a)+kc(i,o,a)+Ei(t.x,t.z,o,a)-kc(s,o,a))/2,x=o*g+l*p-n.x,m=a*g+h*p-n.z,_=o*g+l*p-t.x,v=a*g+h*p-t.z,y=1/n.mass,T=1/t.mass,S=y+T,w=12*y/(n.len**2+n.width**2),A=12*T/(t.len**2+t.width**2),b=t.vx-t.spin*v-n.vx+n.spin*m,M=t.vz+t.spin*_-n.vz-n.spin*x,E=-Ei(b,M,o,a);if(r>0){let B=(r+.001)/S;n.x-=o*B*y,n.z-=a*B*y,t.x+=o*B*T,t.z+=a*B*T}if(E<=0)return 0;let R=ba(x,m,o,a),C=ba(_,v,o,a),P=ba(x,m,l,h),F=ba(_,v,l,h),L=E*1.2/(S+R**2*w+C**2*A),k=R*P*w+C*F*A,O=Ei(b,M,l,h)+L*k,X=L*.4,J=fg(-O/(S+P**2*w+F**2*A),-X,X),nt=o*L+l*J,vt=a*L+h*J;return ug(n,-nt,-vt,x,m,y,w),ug(t,nt,vt,_,v,T,A),E}function pg(n,t,e,i,s){let r=[],o=[15000286,1585216,4473926,9675180,15657441],a=729,l=0,h=0;function c(){return a=a*16807%2147483647,a/2147483647}function f(v,y,T,S){let w=t.pose(v,y,t.lane(v,S));if(w.x>1498&&w.x<1526&&w.z>3293&&w.z<3317||r.some(M=>Math.hypot(M.x-w.x,M.z-w.z)<8))return;let A=Oc(T,T==="car"?o[Math.floor(c()*o.length)]:void 0);n.add(A),A.position.set(w.x,.015,w.z),A.rotation.y=-w.ang;let b=T==="bus"?8:7.5+c()*5.2;r.push({...w,e:v,t:y,kind:T,lane:S,model:A,v:b,vx:b*v.dx,vz:b*v.dz,cruise:b,len:T==="bus"?10.8:4.7,width:T==="bus"?2.5:1.88,mass:T==="bus"?12900:T==="taxi"?1540:1410,spin:0,free:0,stuck:0})}function u(){for(let y=r.length-1;y>=0;y--){let T=r[y];(T.kill||Math.hypot(T.x-e.x,T.z-e.z)>245)&&(n.remove(T.model),r.splice(y,1))}let v=t.around(e.x,e.z,5);for(let y=0;y<130&&r.length<34;y++){let T=v[Math.floor(c()*v.length)];if(!T||T.len<8||!T.r.one&&T.r.w<5.7)continue;T.rev&&c()<.5&&(T=T.rev);let S=T.len*c(),w=t.pose(T,S),A=Math.hypot(w.x-e.x,w.z-e.z);if(A<(l<.1?32:94)||A>200)continue;let b=c();f(T,S,b<.12&&T.r.w>7&&T.r.kind==="primary"?"bus":b<.5?"taxi":"car",Math.floor(c()*T.r.lanes))}}function d(v){for(let T of r)n.remove(T.model);r.length=0,l=0;let y=v.e;for(let[T,S,w]of[[19,"taxi",0],[37,"bus",0],[54,"car",1],[86,"taxi",1]]){let A=t.nearest(v.x+T*y.dx,v.z+T*y.dz,y.ang,b=>b.r.name===y.r.name&&Math.cos(y.ang-b.ang)>.7);A&&A.d<5&&(S!=="bus"||A.e.r.w>6.6)&&f(A.e,A.t,S,w)}u()}function p(v,y){return v.r.tunnel!==y.r.tunnel&&(v.r.en!=="Cross-Harbour Tunnel"||y.r.en!=="Cross-Harbour Tunnel")}function g(v,y,T){h=v;let S=l;l+=v,Math.floor(l)!==Math.floor(S)&&u();for(let w of r){if(w.previous={x:w.x,z:w.z,ang:w.ang},w.free>0){x(w,v);continue}let A=w.cruise,b=Math.sin(w.ang),M=-Math.cos(w.ang);for(let F of[...r,e]){if(F===w||p(w.e,F.e||T))continue;let L=F.x-w.x,k=F.z-w.z,O=L*b+k*M,X=L*M-k*b;if(O>0&&O<24&&Math.abs(X)<1.94){let J=O-(w.len+(F.len||4.8))*.5;A=Math.min(A,Math.max(0,(J-1.65)*1.4))}}let E=w.e,R=E.len-w.t;for(let F=0;F<6&&R<22;F++){if(E.b.signal){let k=ks(Math.abs(E.dz)>=Math.abs(E.dx),y),O=R-w.len/2-.9;k!==2&&O>-.6&&(k===0||O>w.v*.8)&&(A=Math.min(A,Math.sqrt(Math.max(0,11*O)),Math.max(0,O*1.8)));break}let L=t.options(E);if(L.length!==1)break;E=L[0],R+=E.len}w.e.r.kind==="residential"&&(A=Math.min(7,A)),w.v=ve(A,w.v-v*9,w.v+v*2.6),w.stuck=w.v<.1?w.stuck+v:0,w.stuck>27&&Math.hypot(w.x-e.x,w.z-e.z)>32&&(w.kill=!0),w.t+=v*w.v;for(let F=0;F<8&&w.t>w.e.len;F++){w.t-=w.e.len;let L=t.options(w.e).filter(O=>Math.abs(En(O.ang-w.e.ang))<2.69);if(!L.length){w.kill=!0,w.t=w.e.len;break}let k=O=>Math.abs(En(O.ang-w.e.ang))+(O.r.name===w.e.r.name?0:.7);L.sort((O,X)=>k(O)-k(X)),w.e=c()<.87?L[0]:L[Math.floor(c()*L.length)],w.lane=Math.min(w.e.r.lanes-1,w.lane)}let C=t.pose(w.e,w.t,t.lane(w.e,w.lane)),P=1-Math.exp(-v*7);if(w.rejoin){let F=Math.hypot(C.x-w.x,C.z-w.z);P=Math.min(P,(w.v+1.9)*v/Math.max(.01,F)),F<.53&&Math.abs(En(C.ang-w.ang))<.15&&(w.rejoin=!1)}w.x=ui(w.x,C.x,P),w.z=ui(w.z,C.z,P),w.ang+=ve(En(C.ang-w.ang)*(1-Math.exp(-v*7)),-v*1.85,v*1.85),w.vx=w.v*Math.sin(w.ang),w.vz=-w.v*Math.cos(w.ang)}}function x(v,y){let T=v.x+y*v.vx,S=v.z+y*v.vz;v.ang+=y*v.spin,v.spin*=Math.exp(-2.35*y);let w=t.driveable(T,S,v.e);v.x=T,v.z=S;let A=Math.hypot(v.vx,v.vz),b=Math.max(0,1-y*(.36+2.25/Math.max(.01,A)));if(v.vx*=b,v.vz*=b,v.v=A*b,v.free=Math.max(.001,v.free-y),v.free<=.001&&v.v<2.5){let M=t.nearest(v.x,v.z,v.ang,null,w);if(!M)return;v.e=M.e,v.t=M.t,v.stuck=0,v.free=0,v.spin=0,v.rejoin=!0;let E=1/0;for(let R=0;R<(v.e.r.one?v.e.r.lanes:1);R++){let C=t.pose(v.e,v.t,t.lane(v.e,R)),P=Math.hypot(v.x-C.x,v.z-C.z);P<E&&(v.lane=R,E=P)}}}function m(v,y){let T=(v.len+y.len)*.5+.65;if(Math.abs(v.x-y.x)>T||Math.abs(v.z-y.z)>T||p(v.e,y.e))return 0;let S=v.x,w=v.z,A=dg(v,y,s?.touching);if(A>0||S!==v.x||w!==v.z)for(let b of[v,y])b!==e&&(b.free=Math.max(b.free,Math.min(2.4,.65+A*.08)),b.stuck=0,b.kill=!1,b.v=Math.hypot(b.vx,b.vz));return A}function _(v){let y=e;y.e=v;let T=Math.sin(y.ang+y.slip),S=Math.cos(y.ang+y.slip);y.vx=y.v*T+y.side*S,y.vz=-y.v*S+y.side*T;let w=0;for(let A of r)w=Math.max(w,m(y,A));for(let A=0;A<r.length;A++){let b=r[A];if(!(b.free<=0))for(let M=0;M<r.length;M++){let E=r[M];M===A||M<A&&E.free>0||m(b,E)}}y.v=y.vx*T-y.vz*S,y.side=y.vx*S+y.vz*T;for(let A of r)(A.free||A.rejoin)&&s&&A.previous?s.move(A,A.previous,A.e.r.tunnel,h):(A.lift=(A.free||A.rejoin)&&i.heightAt(A.x,A.z)||0,A.pitch=A.roll=0),A.model.position.set(A.x,.015+A.lift,A.z),A.model.rotation.y=-A.ang;return w}return{update:g,init:d,collide:_,cars:r}}function mg(n,t){let e=[],i=new le;function s(o,a,l,h,c,f,u,d,p=0){i.position.set(o,a,l),i.scale.set(h,c,f),i.rotation.y=u,i.updateMatrix(),i.matrix.elements[9]=p,e.push([i.matrix.clone(),d])}for(let o of t){if(o.en!=="Ap Lei Chau Bridge")continue;let a=o.p[0],l=0;for(let h of o.p.slice(1)){let[c,f]=a,[u,d]=h;a=h;let p=Math.hypot(u-c,d-f);if(!p||c<-1210||c>-923||f<6994||f>7240)continue;let g=Math.ceil(p/3),x=p/g,m=(u-c)/p,_=(d-f)/p,v=Math.atan2(m,_);for(let y=0;y<g;y++){let T=c+m*(y+.5)*x,S=f+_*(y+.5)*x,w=Mt(T,S),A=Mt(T+m*x/2,S+_*x/2)-Mt(T-m*x/2,S-_*x/2);s(T,w-1,S,o.w+.35,1.62,x+.1,v,8882048,A),l++%14===7&&s(T,(w-2.4)/2,S,4.7,w-.4,2.4,v,10263958);for(let b of[-1,1]){let M=b*(o.w/2+.04),E=T+_*M,R=S-m*M,C=Mt(E,R);s(E,C-.13,R,.35,.82,x+.12,v,12238008,A),s(E,C+.59,R,.095,.83,.095,v,6714229);for(let P of[.54,.96])s(E,C+P,R,.105,.085,x+.1,v,8557462,A)}}}}let r=new cn(new Ne,new xe,e.length);return e.forEach(([o,a],l)=>{r.setMatrixAt(l,o),r.setColorAt(l,new Nt(a))}),r.userData.solid=!0,r.receiveShadow=!0,n.add(r),r}function gg(n,t,e){let r=new Uint8Array(2130921),o=[],a=372;function l(){return a=a*16807%2147483647,a/2147483647}for(let c=0;c<1401;c++)for(let f=0;f<1521;f++){let u=Mt(f*10-5800,c*10-3e3);r[c*1521+f]=Math.max(0,Math.min(255,(u-12)*8))}for(let{p:c}of n.buildings){let f=1521,u=0,d=1401,p=0;for(let[g,x]of c){let m=(g+5800)/10,_=(x+3e3)/10;f=Math.min(f,m),u=Math.max(u,m),d=Math.min(d,_),p=Math.max(p,_)}for(let g=Math.floor(d);g<=Math.ceil(p);g++)r.fill(0,g*1521+Math.floor(f),g*1521+Math.ceil(u)+1)}for(let c of n.roads){if(c.tunnel)continue;let[f,u]=c.p[0];for(let[d,p]of c.p.slice(1)){let g=Math.max(1,Math.ceil(Math.hypot(d-f,p-u)/5));for(let x=0;x<=g;x++){let m=(f+(d-f)*x/g+5800)/10,_=(u+(p-u)*x/g+3e3)/10;for(let v=Math.floor(_)-2;v<=_+3;v++)for(let y=Math.floor(m)-2;y<=m+3;y++){let T=Math.hypot(y-m,v-_)*10-c.w/2;r[v*1521+y]=Math.min(r[v*1521+y],Math.max(0,(T-5)*34))}}f=d,u=p}}for(let c=1;c<1400;c++)for(let f=1;f<1520;f++){if(r[c*1521+f]<210||l()>.35)continue;let u=f*10-5800,d=c*10-3e3;d<1700&&(u<-1600||u>2400)||o.push([u+l()*7-3.5,d+l()*7-3.5])}let h=new ki(r,1521,1401,Vo);return h.magFilter=h.minFilter=ln,h.needsUpdate=!0,t.onBeforeCompile=c=>{c.uniforms.bankCover={value:h},c.uniforms.grass={value:e},c.fragmentShader=`uniform sampler2D grass; uniform sampler2D bankCover;
`+c.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   vec2 grid=(vMapUv*.5+vec2(580.5,300.5))/vec2(1521.,1401.);
   float amount=smoothstep(.14,.85,texture2D(bankCover,grid).r);
   vec3 turf=texture2D(grass,vMapUv*.77).rgb;
   float patches=sin(vMapUv.x*.87+sin(vMapUv.y*.83))*sin(vMapUv.y*1.41);
   diffuseColor.rgb=mix(diffuseColor.rgb,turf*(.53+.19*patches),amount);
  `)},o}function xg(n){let t=new xe({vertexColors:!0,side:re});return t.onBeforeCompile=e=>{e.vertexShader=`varying vec3 horizonPoint;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
horizonPoint=position;`),e.fragmentShader=`varying vec3 horizonPoint;
`+e.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(length(cameraPosition.xz-horizonPoint.xz)<`+n+".0)discard;")},t.customProgramCacheKey=()=>String(n),t}function vg(n,t,e,i,s){if(!s.length)return;let r=new ne;r.setAttribute("position",new Ft(e,3)),r.setAttribute("color",new Ft(i,3)),r.setIndex(s),r.computeVertexNormals(),n.add(new Zt(r,t))}function yg(n,t){let e=xg(395),i=xg(460),s=new Nt(4548678),r=new Nt(9672074),o=new Nt,a=30,l=30,h=a*l,c=new Map;for(let f of t.buildings){if(f.h<13)continue;let[u,d]=f.p[0],p=Math.floor((u+5800)/h)+100*Math.floor((d+3e3)/h);c.has(p)||c.set(p,[]),c.get(p).push(f)}for(let f=0;f<16;f++)for(let u=0;u<17;u++){let d=-5800+u*h,p=-3e3+f*h,g=[],x=[],m=[];for(let v=0;v<=l;v++)for(let y=0;y<=l;y++){let T=d+y*a,S=p+v*a,w=Mt(T,S);if(g.push(T,w-2.6,S),o.copy(r).lerp(s,Math.min(1,w/68)).multiplyScalar(.9+.1*Math.sin(.042*T+.071*S)),x.push(o.r,o.g,o.b),y&&v){let A=v*(l+1)+y,b=A-l-2,M=b+1,E=A-1;[b,M,A,E].some(R=>g[3*R+1]>-1)&&m.push(b,E,A,b,A,M)}}vg(n,e,g,x,m);let _=c.get(u+100*f);if(_){g.length=x.length=m.length=0;for(let{p:v,h:y}of _){let T=1,S=0,w=0,A=v.at(-1),b=0;for(let[L,k]of v){let O=Math.hypot(L-A[0],k-A[1]);O>w&&(w=O,T=(L-A[0])/O,S=(k-A[1])/O),A=[L,k],b=Math.max(b,Mt(L,k))}let M=1/0,E=-1/0,R=1/0,C=-1/0;for(let[L,k]of v){let O=L*T+k*S,X=-L*S+k*T;M=Math.min(M,O),E=Math.max(E,O),R=Math.min(R,X),C=Math.max(C,X)}let P=Math.min(3,(E-M)*.075,(C-R)*.075);M+=P,E-=P,R+=P,C-=P,o.setHex(y>100?7902111:11644583).multiplyScalar(.74+.23*Math.sin(M));let F=g.length/3;for(let L of[b-24,b+y-.8])for(let[k,O]of[[M,R],[E,R],[E,C],[M,C]])g.push(k*T-O*S,L,O*T+k*S),x.push(o.r,o.g,o.b);for(let L=0;L<4;L++){let k=(L+1)%4;m.push(F+L,F+L+4,F+k+4,F+L,F+k+4,F+k)}m.push(F+4,F+7,F+6,F+4,F+6,F+5)}vg(n,i,g,x,m)}}}var Ta=new Set,td=[],ed=!1,wg=0,ad=0;function ld(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length;Ta.size&&Ta.clear(),wg=ad=0;let r=Tg(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,l=0,h=0;if(i&&(r=Ew(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let c=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],p=n[u+1];d<a&&(a=d),p<l&&(l=p),d>c&&(c=d),p>f&&(f=p)}h=Math.max(c-a,f-l),h=h!==0?32767/h:0}for(_g(r,o,a,l,h);td.length;)_g(td.pop(),o,a,l,h);return o}function Tg(n,t,e,i,s){let r=null,o=kw(n,t,e,i);if(wg+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=i)r=Sg(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Sg(a/i|0,n[a],n[a+1],r);return r&&Aa(r,r.next)&&(Ra(r),r=r.next),r}function Qs(n,t=n){let e=t===n,i=n,s;do s=!1,i!==i.next&&(Ta.size===0||!Ta.has(i))&&(Aa(i,i.next)||Fe(i.prev,i,i.next)===0)?((e||i===t)&&(t=i.prev),ed=!0,Ra(i),i=i.prev,s=!0):(e||i!==t)&&(i=i.next,s=!e);while(s||i!==t);return t}function _g(n,t,e,i,s){s&&Dw(n,e,i,s);let r=n,o=!1,a=s?bw(n):!1,l=0;for(;n.prev!==n.next;){let h=n.prev,c=n.next,f=Fe(h,n,c);if(f<0&&(a||(s?ww(n,e,i,s):Sw(n)))){t.push(h.i,n.i,c.i),l-=f,Ra(n),n=c,r=c;continue}if(a=!1,n=c,n===r){if(ed=!1,n=Qs(n),ed){r=n;continue}if(!o){n=Tw(n,t),r=n,o=!0;continue}Aw(n);break}}ad+=l}function bw(n){let t=n;do{if(Fe(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==n);return!0}function Sw(n){let t=n.prev,e=n,i=n.next,s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,h=i.y,c=Math.min(s,r,o),f=Math.min(a,l,h),u=Math.max(s,r,o),d=Math.max(a,l,h),p=i.next;for(;p!==t;){if(p.x>=c&&p.x<=u&&p.y>=f&&p.y<=d&&!(s===p.x&&a===p.y)&&Wc(s,a,r,l,o,h,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ww(n,t,e,i){let s=n.prev,r=n,o=n.next,a=s.x,l=r.x,h=o.x,c=s.y,f=r.y,u=o.y,d=Math.min(a,l,h),p=Math.min(c,f,u),g=Math.max(a,l,h),x=Math.max(c,f,u),m=rd(d,p,t,e,i),_=rd(g,x,t,e,i),v=n.prevZ;for(;v&&v.z>=m;){if(v.x>=d&&v.x<=g&&v.y>=p&&v.y<=x&&v!==o&&!(a===v.x&&c===v.y)&&Wc(a,c,l,f,h,u,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}let y=n.nextZ;for(;y&&y.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=x&&y!==o&&!(a===y.x&&c===y.y)&&Wc(a,c,l,f,h,u,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tw(n,t){let e=n,i=!1;do{let s=e.prev,r=e.next.next;Rg(s,e,e.next,r,!1)&&Ea(s,r)&&Ea(r,s)&&(t.push(s.i,e.i,r.i),ad+=Math.abs(Fe(s,e,r)),Ra(e),Ra(e.next),e=n=r,i=!0),e=e.next}while(e!==n);return i?Qs(e):e}function Aw(n){let t=n;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&Bw(t,e)){let i=Cg(t,e);t=Qs(t,t.next),i=Qs(i,i.next),td.push(i,t);return}e=e.next}t=t.next}while(t!==n)}var nd=!1;function Ew(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,h=Tg(n,a,l,i,!1);h===h.next&&Ta.add(h),s.push(Nw(h))}s.sort(Rw),Iw(n.length/i,t.length),Eg(e,e),nd=!0;for(let r=0;r<s.length;r++)e=Cw(s[r],e);return nd=!1,Qs(e)}function Rw(n,t){return n.x-t.x||n.y-t.y||(n.next.y-n.y)/(n.next.x-n.x)-(t.next.y-t.y)/(t.next.x-t.x)}function Cw(n,t){let e=zw(n,t);if(!e)return t;let i=Cg(e,n),s=i.next;Eg(e,s.next),Qs(i.prev,i);let r=e.prev;return Fe(r,e,n)===0&&(r.x-e.x)*(n.x-e.x)+(r.y-e.y)*(n.y-e.y)<0?e:Qs(e,e.next)}var Ag=16,He=new Float64Array(0),Gc=0,id=[],sd=[];function Iw(n,t){let e=Math.ceil((n+2*t)/Ag)+t+2;He.length<e*4&&(He=new Float64Array(e*4)),Gc=0}function Eg(n,t){let e=n;do{let i=Gc++;id[i]=e;let s=e.x,r=e.y,o=e.x,a=e.y,l=0;do{let c=e.next;e.z=i,c.x<s&&(s=c.x),c.x>o&&(o=c.x),c.y<r&&(r=c.y),c.y>a&&(a=c.y),e=c}while(++l<Ag&&e!==t);sd[i]=e;let h=i*4;He[h]=s,He[h+1]=r,He[h+2]=o,He[h+3]=a}while(e!==t)}function Pw(n,t){let e=n.z*4;t.x<He[e]&&(He[e]=t.x),t.y<He[e+1]&&(He[e+1]=t.y),t.x>He[e+2]&&(He[e+2]=t.x),t.y>He[e+3]&&(He[e+3]=t.y)}function Mg(n){let t=sd[n];for(;t.prev.next!==t;)t=t.next;return sd[n]=t,t}function bg(n){let t=id[n];for(;t.prev.next!==t;)t=t.next;return id[n]=t,t}function zw(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Aa(n,e))return e;for(let u=0,d=0;u<Gc;u++,d+=4){if(s<He[d+1]||s>He[d+3]||He[d]>i||He[d+2]<=r)continue;let p=Mg(u);e=bg(u);do{if(Aa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>r&&(r=g,o=e.x<e.next.x?e:e.next,g===i))return o}e=e.next}while(e!==p)}if(!o)return null;let a=o.x,l=o.y,h=Math.min(s,l),c=Math.max(s,l),f=1/0;for(let u=0,d=0;u<Gc;u++,d+=4){if(He[d+2]<a||He[d]>i||He[d+3]<h||He[d+1]>c)continue;let p=Mg(u);e=bg(u);do{if(i>=e.x&&e.x>=a&&i!==e.x&&Wc(s<l?i:r,s,a,l,s<l?r:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);(Ea(e,n)||e.y===s&&e.next.y===s&&e.next.x>i)&&(g<f||g===f&&(e.x>o.x||e.x===o.x&&Lw(o,e)))&&(o=e,f=g)}e=e.next}while(e!==p)}return o}function Lw(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}var Hn=[],ho=[],js=new Uint32Array(0),Sa=new Uint32Array(0),wa=new Uint32Array(256);function Dw(n,t,e,i){let s=n,r=0;do s.z=rd(s.x,s.y,t,e,i),Hn[r++]=s,s=s.next;while(s!==n);Uw(r);let o=null;for(let a=0;a<r;a++){let l=Hn[a];l.prevZ=o,o&&(o.nextZ=l),o=l}o.nextZ=null,Hn.fill(null,0,r),ho.fill(null,0,r)}function Uw(n){if(n<=32){for(let t=1;t<n;t++){let e=Hn[t],i=e.z,s=t-1;for(;s>=0&&Hn[s].z>i;)Hn[s+1]=Hn[s],s--;Hn[s+1]=e}return}js.length<n&&(js=new Uint32Array(n),Sa=new Uint32Array(n),ho=new Array(n));for(let t=0;t<n;t++)js[t]=Hn[t].z;Hc(n,Hn,js,ho,Sa,0),Hc(n,ho,Sa,Hn,js,8),Hc(n,Hn,js,ho,Sa,16),Hc(n,ho,Sa,Hn,js,24)}function Hc(n,t,e,i,s,r){wa.fill(0);for(let a=0;a<n;a++)wa[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let l=wa[a];wa[a]=o,o+=l}for(let a=0;a<n;a++){let l=e[a],h=wa[l>>>r&255]++;i[h]=t[a],s[h]=l}}function rd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Nw(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Wc(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Bw(n,t){let e=Aa(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0;return n.next.i!==t.i&&(e||Ea(n,t)&&Ea(t,n)&&(Fe(n.prev,n,t.prev)!==0||Fe(n,t.prev,t)!==0))&&!Fw(n,t)&&(e||Ow(n,t))}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Aa(n,t){return n.x===t.x&&n.y===t.y}function Rg(n,t,e,i,s=!0){let r=Fe(n,t,e),o=Fe(n,t,i),a=Fe(e,i,n),l=Fe(e,i,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&l<0||a<0&&l>0)?!0:s?!!(r===0&&Vc(n,e,t)||o===0&&Vc(n,i,t)||a===0&&Vc(e,n,i)||l===0&&Vc(e,t,i)):!1}function Vc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fw(n,t){let e=Math.min(n.x,t.x),i=Math.max(n.x,t.x),s=Math.min(n.y,t.y),r=Math.max(n.y,t.y),o=n;do{let a=o.next;if(o.x>i&&a.x>i||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==n.i&&a.i!==n.i&&o.i!==t.i&&a.i!==t.i&&Rg(o,a,n,t))return!0;o=a}while(o!==n);return!1}function Ea(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function Ow(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(i=!i),e=o}while(e!==n);return i}function Cg(n,t){let e=od(n.i,n.x,n.y),i=od(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Sg(n,t,e,i){let s=od(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ra(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),nd&&Pw(n.prev,n.next)}function od(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function kw(n,t,e,i){let s=n[t+1],r=0;for(let o=t,a=e-i;o<e;o+=i)r+=(n[a]-n[o])*(n[o+1]-s+(n[a+1]-s)),a=o;return r}var cd=401;function _e(){return cd=cd*16807%2147483647,cd/2147483647}function hd(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ge(i);return s.colorSpace=de,s.wrapS=s.wrapT=Io,s.anisotropy=4,s}function Ig(n,t,e){let i=hd(1024,512,(l,h,c)=>{let f=l.createLinearGradient(0,0,0,c);f.addColorStop(0,"#5997c7"),f.addColorStop(.44,"#fcf9f4"),f.addColorStop(.52,"#aaa69b"),f.addColorStop(1,"#48454a"),l.fillStyle=f,l.fillRect(0,0,h,c);for(let u=0;u<h;){let d=18+_e()*44,p=50+_e()*130;l.fillStyle=["#687787","#a7b1be","#353e46","#777477","#495256"][Math.floor(_e()*5)],l.fillRect(u,p,d,281-p);for(let g=p+3;g<280;g+=7)l.fillStyle=_e()<.8?"#213041":"#c2d2de",l.fillRect(u+1,g,d-2,3);u+=d+_e()*10}l.fillStyle="#fff",l.fillRect(100,55,145,78)});i.mapping=Co,n.environment=i,n.environmentIntensity=1.12,n.background=new Nt(13361902),n.fog=new El(12045270,48e-5);let s=new Zt(new Hi(5900,48,32),new qn({side:sn,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
 }`}));s.renderOrder=900,n.add(s);let r=new Yl(16771792,2.48);r.castShadow=!0,r.shadow.mapSize.set(1536,1536),Object.assign(r.shadow.camera,{left:-62,right:62,bottom:-62,top:62,near:1,far:350}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-15e-5,r.shadow.normalBias=.045,r.shadow.radius=2,n.add(r,r.target,new Xl(15201023,12104105,1.68)),yg(t,e),mg(t,e.roads);let o=new Zt(new Ve(32e3,32e3),new Vl({color:3770519,shininess:36,specular:11462125}));o.rotation.x=-Math.PI/2,o.position.y=-.1,t.add(o);let a=new U(9999,9999,9999);return(l,h,c)=>{s.position.copy(l.position);let f=h.x+Math.sin(h.ang)*18,u=h.z-Math.cos(h.ang)*18;(a.x-f)**2+(a.z-u)**2>16&&(a.set(f,Mt(f,u),u),r.position.set(f+72,a.y+161,u+54),r.target.position.copy(a),c.shadowMap.needsUpdate=!0)}}function Hw(n){return hd(512,512,(t,e,i)=>{if(t.fillStyle=["#56565a","#b7afa7","#6b8c51"][n],t.fillRect(0,0,e,i),n===1)for(let r=-1;r<17;r++)for(let o=-1;o<9;o++){t.fillStyle="rgba(90,65,55,"+_e()*.19+")";let a=(o+r%2*.5)*64;t.fillRect(a,r*32,64,32),t.strokeStyle="#867e76",t.strokeRect(a,r*32,64,32)}if(n===0)for(let r=0;r<320;r++){let o=_e()*512,a=_e()*512,l=4+_e()*100,h=t.createRadialGradient(o,a,0,o,a,l);h.addColorStop(0,_e()<.5?"#10101619":"#c7c2ac11"),h.addColorStop(1,"#77777700"),t.fillStyle=h,t.fillRect(o-l,a-l,2*l,2*l)}let s=t.getImageData(0,0,e,i);for(let r=0;r<s.data.length;r+=4){let o=(_e()+_e()-1)*(n===1?13:34);for(let a=0;a<3;a++)s.data[r+a]+=o}t.putImageData(s,0,0)})}function Pg(n,t){let e=[0,1,2].map(c=>new xe({map:Hw(c),side:re})),i=new xe({color:9538949,side:re}),s=gg(t,e[1],e[2].map),r=new Map,o=1e8,a=1e8;function l(c){let[f,u,d,p,g]=c,x=new fe;for(let[m,_]of[p,d,g].entries()){let b=function(R,C,P,F){let L;zf([R,0,C],[P,0,F],([k,O,X])=>{if(L){let[J,nt,vt]=L,B=nt<25?-2:nt-.14,V=O<25?-2:O-.14;S.push(J,B,vt,k,O+w,X,J,nt+w,vt,J,B,vt,k,V,X,k,O+w,X)}L=[k,O,X]})};if(!_.length)continue;let v=[],y=[],T=[],S=[],w=[0,.135,.145][m],A=[7,5,6][m];for(let R of _){let C=[],P=[];for(let L of R){P.length&&C.push(P.length/2);let[k,O]=L.at(-1);for(let[X,J]of L)P.push(X,J),m===1&&(X!==k||X%200)&&(J!==O||J%200)&&b(k,O,X,J),k=X,O=J}let F=ld(P,C);for(let L=0;L<F.length;L+=3){let k=F.slice(L,L+3).map(O=>[P[O*2],w,P[O*2+1]]);ra(k,O=>{let X=v.length/3;for(let[J,nt,vt]of O)v.push(J,nt,vt),y.push(J/A,vt/A);for(let J=2;J<O.length;J++)T.push(X,X+J-1,X+J)})}}let M=new ne;M.setAttribute("position",new Ft(v,3)),M.setAttribute("uv",new Ft(y,2)),M.setIndex(T),M.computeVertexNormals();let E=new Zt(M,e[m]);if(E.userData.solid=!0,E.receiveShadow=!0,x.add(E),S.length){let R=new ne;R.setAttribute("position",new Ft(S,3)),R.computeVertexNormals(),x.add(new Zt(R,i))}}return n.add(x),r.set(c,x),x}function h(c,f){if(!(Math.hypot(c-o,f-a)<12)){o=c,a=f;for(let u of t.chunks){let d=Math.max(Math.abs(u[0]+100-c),Math.abs(u[1]+100-f)),p=r.get(u);!p&&d<535&&(p=l(u)),p&&(p.visible=d<535,d>850&&(n.remove(p),p.children.forEach(g=>g.geometry.dispose()),r.delete(u)))}}}return h.woods=s,h}function zg(n,t){let e=hd(384,384,l=>{function h(c,f,u,d,p){let g=c+d*Math.cos(u),x=f+d*Math.sin(u);if(l.strokeStyle="#4d4536",l.lineWidth=p*p*.44,l.beginPath(),l.moveTo(c,f),l.lineTo(g,x),l.stroke(),p>1)for(let m=-1;m<=1;m++)h(g,x,u+m*(.43+_e()*.33)+_e()*.45-.225,d*(.56+_e()*.16),p-1);if(p<=3)for(let m=0;m<95;m++){let _=g+(_e()+_e()-1)*42,v=x+(_e()+_e()-1)*34;l.fillStyle="hsl("+(75+_e()*33)+"deg "+(23+_e()*21)+"% "+(21+_e()*19+(180-v)*.082)+"%)",l.beginPath(),l.ellipse(_,v,2+_e()*4,1+_e()*2,_e()*3,0,6.29),l.fill()}}h(192,384,-Math.PI/2,116,6)}),i=new xe({map:e,side:re,alphaTest:.37}),s=new Ve(1,1),r=new Map;for(let[l,h]of t){let c=Math.floor(l/96)+Math.floor(h/96)*1e3;r.has(c)||r.set(c,[]),r.get(c).push([l,h])}let o=[],a=new le;for(let l of r.values()){let h=new cn(s,i,l.length*3),c=0;h.userData.trunks=[];for(let[f,u]of l){let d=6.4+_e()*5.5,p=d*(.96+_e()*.27),g=_e()*3;h.userData.trunks.push([f,Mt(f,u),u,p*.0206,d*.36]);for(let x=0;x<3;x++)a.position.set(f,d*.5+Mt(f,u),u),a.rotation.y=g+x*1.047,a.scale.set(p,d,1),a.updateMatrix(),h.setMatrixAt(c++,a.matrix)}h.castShadow=h.receiveShadow=!0,n.add(h),o.push([h,...l[0]])}return(l,h)=>{for(let[c,f,u]of o)c.visible=Math.abs(f-l)<200&&Math.abs(u-h)<200}}function Lg(n,t){return n.trees.filter(([e,i])=>!(Math.abs(e-1500)<147&&Math.abs(i-3310)<52||e>1020&&e<1420&&i>1e3&&i<3020&&t.nearest(e,i,null,r=>r.r.en==="Cross-Harbour Tunnel")?.d<12||i>7242&&i<7404&&Math.abs(e-5265.29-(i-7222.25)*.485)<12||e>-83&&e<-37&&i>-1194&&i<-1133))}var yt=n=>document.getElementById(n),Xc=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',Dg={cam:"M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",map:"M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15M15 6v15",pause:"M6 5h3v14H6zM15 5h3v14h-3z",center:"M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0"};for(let n in Dg)yt(n).innerHTML=Xc(Dg[n]);for(let n of document.querySelectorAll(".close"))n.innerHTML=Xc("M6 6l12 12M6 18L18 6");document.querySelectorAll(".touch button").forEach((n,t)=>n.innerHTML=Xc(["M15 5l-7 7 7 7","M9 5l7 7-7 7","M5 11l7 7 7-7M5 5h14","M5 16l7-7 7 7M5 10l7-7 7 7"][t]));var fd=n=>yt("audio").innerHTML=Xc("M3 9h4l5-4v14l-5-4H3z "+(n?"M16 9q3 3 0 6M19 5q6 7 0 14":"M16 10l5 5m-5 0 5-5")),Ug;function tr(n){yt("message").textContent=n,yt("message").hidden=!1,clearTimeout(Ug),Ug=setTimeout(()=>yt("message").hidden=!0,1900)}var ud=n=>n>=1e3?(n/1e3).toFixed(2)+" km":Math.round(n)+" m",Ca=Math.PI,Ia="#ffcd38";function Vw(n){let t=yt("dial").getContext("2d");t.clearRect(0,0,500,500),t.save(),t.translate(250,250);let e=t.createRadialGradient(0,0,15,0,0,242);e.addColorStop(0,"#0b151ea6"),e.addColorStop(.75,"#0b151ec9"),e.addColorStop(1,"#0b151e00"),t.fillStyle=e,t.fillRect(-250,-250,500,500);let i=Ca*.78,s=Ca*1.44,r=Math.min(1,n/150);function o(a,l,h,c,f){t.strokeStyle=f,t.lineWidth=c,t.beginPath(),t.arc(0,0,a,i+s*l,i+s*h),t.stroke()}o(228,0,1,7,"#ffffff59"),o(228,0,Math.max(.014,r),10,Ia),o(228,.885,1,7,"#ff634f");for(let a=0;a<=60;a++){let l=i+s*a/60;t.save(),t.rotate(l),t.fillStyle=a<r*60?Ia:a>52?"#ff6156":a%4?"#ffffff99":"white",t.fillRect(a%4?200:185,-2,a%4?11:26,a%4?3:5),t.restore()}t.restore()}function Ng(n,t){n.beginPath();for(let[e,i]of t)n.lineTo(e,i)}function Gw(n){let t=new Map,e=new Map,i={land:[],roads:[],buildings:[]};function s(a,l,h,c,f,u){a!=="buildings"&&i[a].push(l);for(let d=Math.floor((h-14)/512);d<=Math.floor((f+14)/512);d++)for(let p=Math.floor((c-14)/512);p<=Math.floor((u+14)/512);p++){let g=d+p*1e3;t.has(g)||t.set(g,{land:[],roads:[],buildings:[]}),t.get(g)[a].push(l)}}for(let a of n.chunks)s("land",a,a[0],a[1],a[0]+200,a[1]+200);for(let[a,l]of[["roads",n.roads],["buildings",n.buildings]])for(let h of l){let c=1/0,f=-1/0,u=1/0,d=-1/0;for(let[p,g]of h.p)c=Math.min(c,p),f=Math.max(f,p),u=Math.min(u,g),d=Math.max(d,g);s(a,h,c,u,f,d)}function r(a,l,h,c,f,u){let d=document.createElement("canvas");d.width=c*u,d.height=f*u;let p=d.getContext("2d");p.scale(u,u),p.translate(-l,-h),p.fillStyle="#1b475b",p.fillRect(l,h,c,f);for(let[g,x,m,_,v]of a.land)for(let[y,T]of[[m,"#26343d"],[_,"#26343d"],[v,"#275149"]]){p.fillStyle=T;for(let S of y){p.beginPath();for(let w of S)if(w.length){p.moveTo(...w[0]);for(let A of w)p.lineTo(...A);p.closePath()}p.fill("evenodd")}}p.fillStyle="#3d4d57";for(let g of a.buildings)Ng(p,g.p),p.fill();p.lineJoin=p.lineCap="round";for(let g of[1,0])for(let x of a.roads){let m=/^(primary|trunk)$/.test(x.kind);u<1&&!m&&g||(p.lineWidth=Math.max(5,x.w)+(u<1&&m?4:0)+g*3,p.strokeStyle=g?"#16242d":x.tunnel?"#65d5e0":m?"#e4eaef":u<1?"#728996":"#a1b1ba",Ng(p,x.p),p.stroke())}return d}let o;return(a,l,h,c,f,u,d)=>{if(d&&u<.47){o??(o=r(i,-5600,-2800,14800,13600,.2)),a.drawImage(o,-5600,-2800,14800,13600);return}let p=(d?l:Math.hypot(l,h))/u/2,g=(d?h:Math.hypot(l,h))/u/2;for(let x=Math.floor((c-p)/512);x<=Math.floor((c+p)/512);x++)for(let m=Math.floor((f-g)/512);m<=Math.floor((f+g)/512);m++){let _=x+m*1e3;t.has(_)&&(e.has(_)||(e.size>=28&&e.delete(e.keys().next().value),e.set(_,r(t.get(_),x*512-1,m*512-1,514,514,1))),a.drawImage(e.get(_),x*512-1,m*512-1))}}}function Bg(n,t,e,i,s,r){let o=Gw(n),a=yt("radar").getContext("2d"),l=yt("big").getContext("2d"),h=yt("atlas"),c=null,f=null,u=null,d=null,p=null,g=.56,x=0,m=0,_=0,v=-1,y="",T=0;function S(B){return!B||!p?null:t.route(p,B)}function w(B,V,$,at){B.fillStyle="#14202c",B.beginPath(),B.arc(V,$,at*1.35,0,2*Ca),B.fill(),B.fillStyle=Ia,B.beginPath(),B.arc(V,$,at,0,2*Ca),B.fill()}function A(B,V,$,at,j,pt,Q,rt){if(B.save(),B.fillStyle="#204658",B.fillRect(0,0,V,$),B.translate(V/2,$/2),B.rotate(-pt),B.scale(Q,Q),B.translate(-at,-j),o(B,V,$,at,j,Q,rt),rt){let N=new Set,dt=[];if(B.lineJoin="round",B.textAlign="center",Q<.47)for(let[st,,It,xt,Bt]of Hs){[e,c].some(I=>I&&Math.abs(I.x-xt)*Q<55&&Math.abs(I.z-Bt)*Q<25)&&(Bt-=30/Q);let At=(xt-at)*Q,D=(Bt-j)*Q;N.has(st)||Math.abs(At)>V/2-40||Math.abs(D)>$/2-14||dt.some(([I,K])=>Math.abs(At-I)<106&&Math.abs(D-K)<31)||(dt.push([At,D]),N.add(st),B.font="bold "+13/Q+"px Arial",B.lineWidth=4/Q,B.strokeStyle="#142633",B.strokeText(st,xt,Bt),B.fillStyle="#fff",B.fillText(st,xt,Bt))}if(Q>=.47)for(let st of n.roads){if(!st.en||N.has(st.en)||Q<.65&&st.kind!=="primary"||Q<1.4&&!/primary|secondary/.test(st.kind))continue;let[It,xt]=st.p[0],[Bt,At]=st.p.at(-1);if(Math.hypot(Bt-It,At-xt)<28)continue;let D=(It+Bt)/2,I=(xt+At)/2,K=(D-at)*Q,ct=(I-j)*Q;Math.abs(K)>V/2-73||Math.abs(ct)>$/2-25||dt.some(([ft,ht])=>Math.abs(K-ft)<150&&Math.abs(ct-ht)<39)||(dt.push([K,ct]),N.add(st.en),B.font="bold "+13/Q+"px Arial",B.lineWidth=3.5/Q,B.strokeStyle="#16252e",B.strokeText(st.en,D,I),B.fillStyle="#fff",B.fillText(st.en,D,I))}if(Q>1.3){B.fillStyle="#26343e";for(let st of t.around(at,j,Math.min(14,Math.ceil(Math.max(V,$)/Q/80))))!st.r.one||st.len<19||(B.save(),B.translate((st.a.x+st.b.x)/2,(st.a.z+st.b.z)/2),B.rotate(st.ang),B.beginPath(),B.moveTo(0,-3),B.lineTo(1.8,2),B.lineTo(-1.8,2),B.fill(),B.restore())}}let lt=rt?f:d,Y=rt?c:u;if(lt){B.beginPath();for(let N of lt.points)B.lineTo(N.x,N.z);B.lineJoin=B.lineCap="round",B.lineWidth=(rt?10:18)/Q,B.strokeStyle="#5b4619",B.stroke(),B.lineWidth=(rt?6:12)/Q,B.strokeStyle=Ia,B.stroke()}Y&&w(B,Y.x,Y.z,(rt?8:13)/Q),B.translate(e.x,e.z),B.rotate(e.ang);let ot=(rt?16:31)/Q;B.scale(ot,ot),B.fillStyle=Ia,B.strokeStyle="#15202b",B.lineWidth=.19,B.lineJoin="round",B.beginPath(),B.moveTo(0,-1.3),B.lineTo(.78,.92),B.lineTo(0,.56),B.lineTo(-.78,.92),B.closePath(),B.stroke(),B.fill(),B.restore(),rt||(B.save(),B.translate(V/2,$/2),B.rotate(-pt),B.translate(0,-217),B.rotate(pt),B.fillStyle="#12202b",B.beginPath(),B.arc(0,0,29,0,2*Ca),B.fill(),B.fillStyle="#fff",B.textAlign="center",B.font="bold 33px Arial",B.fillText("N",0,11),B.restore())}function b(){let B=l.canvas.clientWidth,V=l.canvas.clientHeight;if(!B||!V)return;let $=Math.min(2,devicePixelRatio);l.canvas.width=B*$,l.canvas.height=V*$,l.setTransform($,0,0,$,0,0),A(l,B,V,x,m,0,g,!0)}function M(B,V){let $=yt(B);$.href=V.url,$.textContent=(V.photo?"View source photo "+V.photo:"View source photo")+" \u2197"}function E(B,V=!1){if(yt("photoLink").hidden=!B?.profile,B?.profile&&M("photoLink",B.profile),c=B,f=S(B),yt("target").textContent=B?B.e.r.en||B.e.r.zh||"Side street":"Free drive",yt("info").textContent=B?B.e.r.zh+" \xB7 "+(f?ud(f.len)+" via mapped streets":"No through route found"):"Tap a road to plan a route or move your car. Drag to pan.",B?.profile&&(yt("info").textContent=B.profile.spot),yt("jump").disabled=!B,yt("nav").disabled=!f,yt("clear").hidden=!u,V&&B&&(x=B.x,m=B.z,g=.94,f)){let $=f.points.map(lt=>lt.x),at=f.points.map(lt=>lt.z),j=Math.min(...$),pt=Math.max(...$),Q=Math.min(...at),rt=Math.max(...at);x=(j+pt)/2,m=(Q+rt)/2,g=ve(Math.min((l.canvas.clientWidth-82)/(pt-j+20),(l.canvas.clientHeight-92)/(rt-Q+20)),.027,1.12)}b()}let R=new Map;for(let B of t.links)B.r.en&&(R.has(B.r.en)||R.set(B.r.en,[]),R.get(B.r.en).push(B));let C=Hs.map(B=>[B,sa(t,B)]).filter(([B,V])=>V),P=0;function F(){let B=yt("search").value.trim().toLowerCase(),V=yt("results");V.replaceChildren();function $(at,j,pt){let Q=document.createElement("button"),rt=document.createElement("small");Q.textContent=at,rt.textContent=j,Q.append(rt),Q.onclick=()=>{V.querySelector(".chosen")?.classList.remove("chosen"),Q.classList.add("chosen"),E(pt,!0),yt("target").textContent=at},V.append(Q)}if(P===2)for(let at of r){let j=at.profile;B&&!(j.road+" "+at.e.r.zh+" "+j.spot).toLowerCase().includes(B)||$(j.road+"  "+at.e.r.zh,j.spot,at)}else for(let[at,j]of C)(B?!at.join(" ").toLowerCase().includes(B):at[0]!=="Victoria Harbour"&&+(at[4]<1930)!==P)||$(at[0]+"  "+at[1],at[2]+(at[6]?" \xB7 "+at[6]:""),j);if(B&&P!==2)for(let[at,j]of[...R].sort(([pt],[Q])=>pt.localeCompare(Q))){if(!(at+" "+j[0].r.zh).toLowerCase().includes(B))continue;let pt=j.reduce((rt,lt)=>rt.len>lt.len?rt:lt),Q=t.nearest((pt.a.x+pt.b.x)/2,(pt.a.z+pt.b.z)/2,null,null,j);if($(at,pt.r.zh+" \xB7 "+If(Q,pt.r).split(" \xB7")[0],Q),V.childElementCount>48)break}V.childElementCount||(V.textContent="No matching streets or districts"),V.scrollTop=0,yt("photoTab").classList.toggle("active",P===2),yt("hkTab").classList.toggle("active",P===0&&!B),yt("klTab").classList.toggle("active",P===1&&!B)}function L(B){P=B,yt("search").value="",F(),x=B?250:1380,m=B?-230:5440,g=Math.min(l.canvas.clientWidth/(B?3700:14900),l.canvas.clientHeight/(B?5e3:9700)),b()}function k(B){let V=B?.profile;if(yt("reference").hidden=!V,!V)return;let $=r.indexOf(B);yt("refSpot").textContent=V.spot,yt("refIndex").textContent="ROAD "+String($+1).padStart(2,"0")+" / "+r.length,yt("refNote").textContent="In the photo \xB7 "+V.note,M("refSource",V);let at=j=>{u=d=null,i(r[($+j+r.length)%r.length])};yt("prevPhoto").onclick=()=>at(-1),yt("nextPhoto").onclick=()=>at(1),yt("closePhoto").onclick=()=>{yt("reference").hidden=!0}}function O(){P=2,yt("search").value="",F(),E(r[0],!0),yt("results").firstElementChild?.classList.add("chosen")}yt("photoTab").onclick=O,yt("hkTab").onclick=()=>L(0),yt("klTab").onclick=()=>L(1),yt("search").oninput=F;function X(B=!1){if(s("atlas"),B===!0){O();return}P=+(e.z<1930&&e.x<2e3&&e.x>-1200),yt("search").value="",F(),x=e.x,m=e.z,g=.6,E(u,!0)}yt("map").onclick=yt("mini").onclick=X,yt("jump").onclick=()=>{c&&(u=d=null,i(c),s(""))},yt("nav").onclick=()=>{f&&(u=c,d=f,s(""))},yt("clear").onclick=()=>{u=d=null,E(null)},yt("center").onclick=()=>{x=e.x,m=e.z,g=.77,b()};function J(B){g=ve(g*B,.021,4),b()}yt("plus").onclick=()=>J(1.5),yt("minus").onclick=()=>J(1/1.5),l.canvas.onwheel=B=>{B.preventDefault(),J(Math.exp(-B.deltaY*.002))};let nt;l.canvas.onpointerdown=B=>{l.canvas.setPointerCapture(B.pointerId),nt=[B.clientX,B.clientY,x,m]},l.canvas.onpointermove=B=>{nt&&(x=ve(nt[2]-(B.clientX-nt[0])/g,-5600,8680),m=ve(nt[3]-(B.clientY-nt[1])/g,-2540,10600),b())},l.canvas.onpointerup=B=>{if(nt&&Math.hypot(nt[0]-B.clientX,nt[1]-B.clientY)<6){let V=l.canvas.getBoundingClientRect(),$=x+(B.clientX-V.x-V.width/2)/g,at=m+(B.clientY-V.y-V.height/2)/g,j=t.nearest($,at,null,null,t.around($,at,3));j&&j.d<75&&E(j)}nt=null},l.canvas.onpointercancel=()=>nt=null,window.addEventListener("resize",b);function vt(B,V){Math.abs(e.v)>1.5&&!yt("reference").hidden&&(yt("reference").hidden=!0),p=B;let $=Math.round(Math.abs(e.v)*3.6);v!==$&&(v=$,yt("speed").textContent=$,Vw($)),yt("gear").textContent=e.v<-.2?"R":$?"D"+(e.gear||1):"N",yt("trip").textContent=(e.trip/1e3).toFixed(2)+" KM";let at=Math.round((e.grade||0)*100),j=Math.round(e.altitude||0)+" m  \xB7  "+(at>0?"\u2197 +":at<0?"\u2198 ":"")+at+"%";yt("grade").textContent!==j&&(yt("grade").textContent=j);let pt=B?.e.r;if(pt?.en&&y!==pt.en){y=pt.en;let lt=document.createElement("small");lt.textContent=pt.zh,yt("street").replaceChildren(y,lt)}let Q=pt?.one&&e.v>2&&Math.cos(e.ang-B.e.ang)<-.68,rt=Q?"Wrong way \xB7 \u9006\u7DDA\u884C\u8ECA":If(e,pt);if(yt("area").textContent!==rt&&(yt("area").textContent=rt,yt("area").style.color=Q?"#ff735a":""),u&&V-T>.5&&(T=V,Math.hypot(e.x-u.x,e.z-u.z)<15?(u=d=null,tr("Destination reached")):d=S(u)),yt("guide").hidden=!u,u){let lt=d?.path,Y="Continue",ot=0;if(lt){for(let dt=0;dt<lt.length;dt++)if(ot+=Math.hypot(d.points[dt].x-d.points[dt+1].x,d.points[dt].z-d.points[dt+1].z),lt[dt+1]&&Math.abs(En(lt[dt+1].ang-lt[dt].ang))>.56){Y=En(lt[dt+1].ang-lt[dt].ang)<0?"Turn left":"Turn right";break}}let N=document.createElement("b");N.textContent=d?Y+" \xB7 "+ud(ot):"Recalculating",yt("guide").replaceChildren(N,d?ud(d.len)+" left":u.e.r.en)}(V-_>.065||V===0)&&(_=V,A(a,512,512,e.x,e.z,e.ang,1.9-.012*Math.min(65,$),!1))}return{open:X,update:vt,showPhoto:k,navigate(B){u=B,d=S(B),vt(p,0)}}}var uo=async n=>{yt("load").textContent=n,await new Promise(t=>setTimeout(t,20))};async function Ww(){let n=matchMedia("(pointer:coarse)").matches,t=new Al({canvas:yt("view"),antialias:!n,powerPreference:"high-performance",alpha:!1}),e=new Rl,i=new xn(60,1,.16,6300),s=!n,r=0,o=1;t.shadowMap.enabled=!0,t.shadowMap.type=ql,t.shadowMap.autoUpdate=!1;let a={x:0,z:0,ang:0,v:0,steer:0,trip:0,slip:0},l=new Set,h="",c=0,f=0,u=0,d=0,p=0,g=0,x,m,_=0,v=null,y=0,T=!1,S=-10,w=0,A=-1,b=!0,M=null,E=0,R=um(),C=null,P=null,F=!1,L=!1,k=.8,O=Rf();try{L=localStorage.getItem("hk-muted")==="1";let W=localStorage.getItem("hk-level");W!==null&&Number.isFinite(+W)&&(k=ve(+W,.01,1))}catch{}function X(){let W=F&&!h&&!document.hidden;P?.volume(W?k:0),fd(F),yt("audio").setAttribute("aria-pressed",String(F))}function J(){if(!L)try{if(!C){let W=window.AudioContext||window.webkitAudioContext;if(!W){tr("Audio unavailable");return}C=new W({latencyHint:"interactive"}),P=fm(C,R),P.ready.then(H=>{H.includes(!1)&&tr("Some sounds could not load")})}C.state!=="running"&&C.resume().catch(()=>{F=!1,X()}),F=!0,X()}catch(W){console.warn("Audio unavailable",W),F=!1,X()}}function nt(){L=F,!L&&k===0&&(k=.8,yt("volume").value=80),L?(F=!1,X()):J();try{localStorage.setItem("hk-muted",L?"1":"0")}catch{}}yt("volume").value=Math.round(k*100),yt("volume").oninput=W=>{k=+W.target.value/100,k>0?(L=!1,J()):(L=!0,F=!1,X());try{localStorage.setItem("hk-level",String(k||.8)),localStorage.setItem("hk-muted",L?"1":"0")}catch{}};function vt(){let W=innerWidth,H=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((s?21e5:93e4)/W/H),s?1.65:1.2)*o),t.setSize(W,H,!1),i.aspect=W/H,i.updateProjectionMatrix(),yt("quality").textContent=s?"Graphics \xB7 High":"Graphics \xB7 Eco",t.shadowMap.needsUpdate=!0}addEventListener("resize",vt),vt();let[B,V]=await Promise.all(["kowloon.bin","terrain.bin"].map(W=>fetch(W)));if(!B.ok||!V.ok)throw Error("Map download failed. Reload to try again.");let $=JSON.parse(Km(Xf(new Uint8Array(await B.arrayBuffer())))),at=Xf(new Uint8Array(await V.arrayBuffer()));$p(new Int16Array(at.buffer,at.byteOffset,at.length/2));let j=J0($),pt=mm(j,$),Q=[];for(let W of j.nodes.values()){let H=W.out.find(se=>!se.r.tunnel);if(!W.signal||!H)continue;let ie=H.r.w/2+.54;Q.push({x:W.x+H.dz*ie,z:W.z-H.dx*ie,north:Math.abs(H.dz)>=Math.abs(H.dx)})}let rt=new URLSearchParams(location.search),lt=W=>Hs.find(H=>H[0].toLowerCase()===rt.get(W)?.toLowerCase()||H[1]===rt.get(W)),Y=om(j),N=Y.find(W=>W.profile.road.toLowerCase()===rt.get("road")?.toLowerCase())||sa(j,lt("start")||Hs[0]),dt=new fe;e.add(dt);let st=Nm(e,$);await uo("Mapping Hong Kong\u2026");let It=Ig(e,dt,$),xt=Pg(dt,$),Bt=zg(dt,Lg($,j).concat(xt.woods));xt(N.x,N.z),Bt(N.x,N.z),await uo("Painting lanes and crossings\u2026");let At=ig(dt,$);At(N.x,N.z,0),await uo("Laying tramlines\u2026");let D=r0(dt,$,Y),I=Qp(dt,$,Y),K=Cm(dt,$,j),ct=Dm(dt,$);await uo("Building the skyline\u2026");let ft=Um(dt,$),ht=tg(dt,$.buildings.filter(W=>!ft.has(W)),$.roads.filter(W=>!W.tunnel),{x:N.x,z:N.z,radius:175}),zt=Oc("player",14691353);e.add(zt),await uo("Starting traffic\u2026");let St=nm(e,zt,pt),bt=pg(e,j,a,pt,St),jt=km(dt,$);function mt(W){h=W,l.clear(),v=null,document.querySelectorAll(".down").forEach(H=>H.classList.remove("down")),yt("atlas").hidden=W!=="atlas",yt("pauseScreen").hidden=W!=="pauseScreen",yt("hud").hidden=!!W,X(),p=performance.now()}function Ut(W){if(!W)return;let H=j.pose(W.e,W.t,j.lane(W.e,Math.floor((W.e.r.lanes-1)/2)));Object.assign(a,H,{v:0,side:0,spin:0,mass:1690,len:4.63,width:1.94,steer:0,slip:0,lift:0,roll:0,pitch:0,patches:[0,0,0,0],wet:0}),f=H.ang,u=d=0,x=W,y=0,E=(W.profile?.pitch||2)*Math.PI/180,b=!0,M=W.profile?En(W.profile.heading*Math.PI/180-H.ang):null,O=Rf(),a.gear=1,w=0,bt.init(W),xt(H.x,H.z),Bt(H.x,H.z),ht.update(H.x,H.z,5),t.shadowMap.needsUpdate=!0,m?.showPhoto(W),m?.update(W,0)}function Ot(W){W<2||g-A<.16||(A=g,w=Math.max(w,Math.min(.19,W*.008)),F&&P?.impact(W))}function Yt(){M=null,c=(c+1)%3,d=u=0,f=a.ang,tr(["Chase camera","Bonnet camera","High chase camera"][c])}function Lt(){Ut(j.nearest(a.x,a.z,a.ang)||N),mt(""),tr("Back on the road")}m=Bg($,j,a,Ut,mt,Y),Ut(N),fd(!1),lt("to")&&m.navigate(sa(j,lt("to"))),yt("audio").onclick=()=>nt(),yt("cam").onclick=Yt,yt("pause").onclick=()=>mt("pauseScreen"),yt("resume").onclick=()=>mt(""),yt("reset").onclick=Lt,yt("quality").onclick=()=>{s=!s,o=1,r=-500,vt()},document.querySelectorAll(".close").forEach(W=>W.onclick=()=>mt(""));let Qt={ArrowUp:"KeyW",ArrowDown:"KeyS",ArrowLeft:"KeyA",ArrowRight:"KeyD"};addEventListener("keydown",W=>{if(W.code==="Escape"||W.code==="KeyP"&&W.target!==yt("search")){W.repeat||mt(h?"":"pauseScreen");return}if(W.target===yt("search")&&!yt("atlas").hidden)return;if(W.code==="KeyM"){W.repeat||(h==="atlas"?mt(""):m.open());return}if(h)return;let H=Qt[W.code]||W.code;["KeyW","KeyA","KeyS","KeyD","Space"].includes(H)&&(W.preventDefault(),!W.repeat&&!L&&(!F||C?.state!=="running")&&J(),l.add(H)),W.repeat||{KeyC:Yt,KeyR:Lt,KeyF:()=>nt(),KeyH:()=>{J(),F&&P?.honk(!0)}}[H]?.()}),addEventListener("keyup",W=>{l.delete(Qt[W.code]||W.code),W.code==="KeyH"&&P?.honk(!1)}),addEventListener("blur",()=>{P?.honk(!1),l.clear(),!h&&Math.abs(a.v)>1&&mt("pauseScreen")}),document.addEventListener("visibilitychange",()=>{document.hidden&&!h&&mt("pauseScreen")});for(let W of document.querySelectorAll("[data-key]"))W.onpointerdown=H=>{H.preventDefault(),(!F||C?.state!=="running")&&J(),W.setPointerCapture(H.pointerId),W.classList.add("down"),l.add(W.dataset.key)},W.onlostpointercapture=W.onpointercancel=W.onpointerup=H=>{W.classList.remove("down"),l.delete(W.dataset.key),H.type==="pointerup"&&!L&&C?.state!=="running"&&J()};yt("view").onpointerdown=W=>{M=null,v=[W.clientX,W.clientY,u,d],yt("view").setPointerCapture(W.pointerId)},yt("view").onpointermove=W=>{v&&(u=v[2]-(W.clientX-v[0])*.006,d=ve(v[3]+(W.clientY-v[1])*.006,-.25,.61))},yt("view").onpointerup=yt("view").onpointercancel=()=>v=null;let Xt=W=>+l.has(W);function he(W){let H=a,ie=Xt("KeyW"),se=Xt("KeyS"),te=Xt("Space"),ze=Xt("KeyD")-Xt("KeyA"),qe=Math.abs(H.v);(ie||se)&&(M=null),!T&&(ie||se)&&(T=!0,yt("hint").style.opacity="0"),te?H.v=Math.sign(H.v)*Math.max(0,qe-14.2*W):ie&&H.v<0||se&&H.v>0?(H.v=Math.sign(H.v)*Math.max(0,qe-12.4*W),y=.27):ie?(H.v+=W*(7.7-qe*.129),y=0):se?y<=0?H.v=Math.max(-10,H.v-W*5):y-=W:(y=0,H.v=Math.sign(H.v)*Math.max(0,qe-W*(.63+.032*qe)));let ys=Sc(H,x.e.r.tunnel?Wi:Mt);H.v=$0(H.v,ys,W),H.v-=H.v*qe*.0024*W;let ji=1-Math.exp(-W*(ze?6.7:10.5));H.steer=ui(H.steer,ze,ji);let Pn=H.steer*(.635/(1+qe*.046)),Vn=ve(H.v*Math.tan(Pn)/2.77,-1.33,1.33);H.slip=ui(H.slip,te?ve(-Vn*.45,-.64,.64):0,1-Math.exp(-W*(te?5:3.9))),H.side*=Math.exp(-W*3.6),H.spin*=Math.exp(-W*3.8);let er={x:H.x,z:H.z,ang:H.ang};H.ang+=W*(Vn*(te?1.45:1)+H.spin),H.x+=W*(Math.sin(H.ang+H.slip)*H.v+Math.cos(H.ang+H.slip)*H.side),H.z+=W*(-Math.cos(H.ang+H.slip)*H.v+Math.sin(H.ang+H.slip)*H.side),bt.update(W,g,x.e),Ot(bt.collide(x.e));let Qi=j.driveable(H.x,H.z,x.e),Ri=j.nearest(H.x,H.z,H.ang,null,Qi);if(Ot(St.move(H,er,!!Ri?.e.r.tunnel,W)),H.wet===4){Ut(x),tr("In the water \xB7 Back on the road");return}cm(O,H,ie,se,te,W)&&F&&P?.shift(),_+=H.v*W,H.trip+=Math.abs(H.v)*W,x=j.nearest(H.x,H.z,H.ang,null,Qi)||x}let G=new U,wt=new U,it=new U;function ut(W){let H=a,ie=Math.abs(H.v);f+=En(H.ang-f)*(1-Math.exp(-W*8.7)),yt("reference").hidden&&(M=null),M!==null?u=M:v||(u*=Math.exp(-W*6),d*=Math.exp(-W*6));let se=st(H,x,dt,bt),te=se?Wi:Mt;H.altitude=Os(zt,H,se),H.grade=Sc(H,te,6),zt.rotation.z+=H.steer*Math.min(ie/340,.04);for(let Te of bt.cars)Te.model.visible&&Os(Te.model,Te,Te.e.r.tunnel);zt.userData.wheels.forEach((Te,an)=>{Te.rotation.order="YXZ",Te.rotation.x=-_/.351;let mi=H.patches[an]-H.lift-H.pitch*(an<2?1.46:-1.43)-H.roll*(an%2?.863:-.863);Te.position.y=.351+ve(mi,-.12,.125),an<2&&(Te.rotation.y=-H.steer*.34)}),zt.userData.brake.emissiveIntensity=Xt("KeyS")||Xt("Space")?2.7:.66;let ze=(c===1?H.ang:f)+u,qe=i.aspect<1,ys=(qe?73:59)+ie*.24;if(i.fov!==ys&&(i.fov=ys,i.updateProjectionMatrix()),c===1||M!==null)i.position.set(H.x+Math.sin(H.ang)*1.09,M!==null?1.85:1.36,H.z-Math.cos(H.ang)*1.09),G.set(i.position.x+Math.sin(ze)*12,M!==null?1.85+12*Math.tan(E):1.03+d*9,i.position.z-Math.cos(ze)*12);else{let Te=(c===2?10.6:7.75)+(qe?1.3:0)+ie*.025,an=(c===2?5.45:3.16)+d*5;i.position.set(H.x-Math.sin(ze)*Te,Math.max(1.85,an),H.z+Math.cos(ze)*Te),G.set(H.x+Math.sin(ze)*5.5,1.12+d*2,H.z-Math.cos(ze)*5.5)}let ji=Math.sin(ze),Pn=-Math.cos(ze),Vn=c===1?5:8,er=(te(H.x+ji*Vn,H.z+Pn*Vn)-te(H.x-ji*Vn,H.z-Pn*Vn))/(2*Vn),Qi=Te=>er*((Te.x-H.x)*ji+(Te.z-H.z)*Pn),Ri=te(i.position.x,i.position.z)+(se?.045:0);i.position.y+=H.altitude+Qi(i.position),i.position.y=Math.max(Ri+.9,i.position.y),se&&(i.position.y=Math.min(Ri+4.12,i.position.y)),G.y+=H.altitude+Qi(G),i.position.y+=H.lift*(c===1?1:.55),G.y+=H.lift*.5,w>1e-4&&(i.position.y+=w*Math.sin((g-A)*82),i.position.x+=w*.6*Math.cos((g-A)*69),w*=Math.exp(-W*10)),jt(H.x,H.z,g),At(H.x,H.z,g);let Pa=K(H.x,H.z,g);if(ct(H.x,H.z,g),D(H.x,H.z),I(H.x,H.z),It(i,H,t),xt(H.x,H.z),Bt(H.x,H.z),ht.update(H.x,H.z,1),St.refresh(H.x,H.z,se,b),b=!1,c!==1&&M===null){wt.set(H.x,H.altitude+1.19+H.lift,H.z),it.subVectors(i.position,wt);let Te=it.length();it.normalize();let an=St.cameraDistance(wt,it,Te);i.position.copy(wt).addScaledVector(it,an),zt.visible=an>2.65}else zt.visible=M===null;i.lookAt(G),F&&P?.update(H,O,bt.cars,Pa,ze,se,c,H.v>0?Xt("KeyS"):Xt("KeyW"),Xt("Space"),W,Q,g);for(let Te of[ht])for(let an of Te.children){let mi=an.geometry;if(!mi)continue;mi.boundingSphere||mi.computeBoundingSphere();let za=mi.boundingSphere.center;an.visible=Math.hypot(za.x+an.position.x-H.x,za.z+an.position.z-H.z)<mi.boundingSphere.radius+(Te===ht?(s?465:340)+Math.min(500,Math.max(0,(H.altitude-20)*3)):s?198:140)}(g-S>1/30||g===0)&&(m.update(x,g),S=g),t.render(e,i)}function Pt(W){let H=ve((W-p)*.001,0,.22);if(p=W,!h){H>.052&&r>=0&&o>.6?++r>7&&(o=Math.max(.58,o*.79),r=0,vt()):r>0&&r--,g+=H;let ie=Math.ceil(H*75);for(let se=0;se<ie;se++)he(H/ie);ut(H)}requestAnimationFrame(Pt)}await uo("Starting engine\u2026"),ut(0),yt("cover").hidden=!0,p=performance.now(),requestAnimationFrame(Pt),rt.has("photos")&&m.open(!0)}Ww().catch(n=>{console.error(n),yt("load").textContent=n.message.includes("WebGL")?"This game requires WebGL 2. Enable hardware acceleration to drive.":n.message});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
