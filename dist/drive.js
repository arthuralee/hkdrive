(()=>{var Ri=[["Causeway Bay","\u9285\u947C\u7063","Hennessy Road",1478,3302,90,"SOGO crossing"],["Central","\u4E2D\u74B0","Chater Road",-1114,3138,107,"Statue Square & Court of Final Appeal"],["Admiralty","\u91D1\u9418","Queensway",-660,3460,285,"Bank of China Tower"],["Wan Chai","\u7063\u4ED4","Johnston Road",320,3670,80,"Tram corridor"],["Sheung Wan","\u4E0A\u74B0","Des Voeux Road Central",-1890,2610,110,"Western Market district"],["Sai Ying Pun","\u897F\u71DF\u76E4","Des Voeux Road West",-3030,2455,265],["Kennedy Town","\u5805\u5C3C\u5730\u57CE","Belcher's Street",-4296,2978,260],["Happy Valley","\u8DD1\u99AC\u5730","Wong Nai Chung Road",1470,4350,180,"Racecourse"],["Tin Hau","\u5929\u540E","King's Road",2220,3010,0],["Fortress Hill","\u70AE\u53F0\u5C71","King's Road",2440,2440,55],["North Point","\u5317\u89D2","King's Road",3150,2090,85],["Quarry Bay","\u9C02\u9B5A\u6D8C","King's Road",4210,2410,150],["Taikoo","\u592A\u53E4","King's Road",4720,2780,100],["Sai Wan Ho","\u897F\u7063\u6CB3","Shau Kei Wan Road",5440,3130,100],["Shau Kei Wan","\u7B72\u7B95\u7063","Shau Kei Wan Road",6e3,3320,100],["Chai Wan","\u67F4\u7063","Chai Wan Road",7200,4800,90],["Aberdeen","\u9999\u6E2F\u4ED4","Aberdeen Main Road",-1500,6840,80],["Wong Chuk Hang","\u9EC3\u7AF9\u5751","Wong Chuk Hang Road",-95,6600,85],["Ap Lei Chau","\u9D28\u8137\u6D32","Main Street, Ap Lei Chau",-1360,7410,90],["Repulse Bay","\u6DFA\u6C34\u7063","Repulse Bay Road",3100,7980,150],["Stanley","\u8D64\u67F1","Stanley Main Street",4290,10140,140],["Pok Fu Lam","\u8584\u6276\u6797","Pok Fu Lam Road",-3440,5130,155],["Mid-Levels","\u534A\u5C71\u5340","Robinson Road",-1880,3340,80],["The Peak","\u5C71\u9802","Peak Road",-2080,4370,280],["Tai Hang","\u5927\u5751","Tai Hang Road",2230,4e3,180],["Cyberport","\u6578\u78BC\u6E2F","Cyberport Road",-3870,5720,160],["Chung Hom Kok","\u8202\u574E\u89D2","Chung Hom Kok Road",3390,9770,90],["Tai Tam","\u5927\u6F6D","Tai Tam Road",5300,6910,185],["Mong Kok","\u65FA\u89D2","Nathan Road",-54,-927,350,"Argyle Centre"],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Salisbury Road",200,1693,270,"The Peninsula"],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Nathan Road",231,1594,357,"Chungking Mansions"],["Jordan","\u4F50\u6566","Temple Street",-18,464,0,"Night market district"],["Yau Ma Tei","\u6CB9\u9EBB\u5730","Nathan Road",72,-285,350],["Prince Edward","\u592A\u5B50","Prince Edward Road West",-157,-1530,90],["Tsim Sha Tsui East","\u5C16\u6771","Mody Road",683,1450,90],["Hung Hom","\u7D05\u78E1","Cross-Harbour Tunnel",1082,1030,170,"Kowloon portal"],["Victoria Harbour","\u7DAD\u591A\u5229\u4E9E\u6E2F","Cross-Harbour Tunnel",1218,1900,170,"Southbound bore"],["West Kowloon","\u897F\u4E5D\u9F8D","Austin Road West",-646,721,270],["Tai Kok Tsui","\u5927\u89D2\u5480","Tai Kok Tsui Road",-890,-1040,340],["Ho Man Tin","\u4F55\u6587\u7530","Waterloo Road",238,-560,20],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Canton Road",-137,1375,175,"Harbour City"]];function tr(n,t){let[e,i,s,r,o,a]=t,l=n.links.filter(f=>f.r.en===s),c=a*Math.PI/180;if(!l.length)return;let h=n.nearest(r,o,null,f=>Math.cos(f.ang-c)>.45,l),u=n.nearest(r,o,null,null,l);return h&&h.d<u.d+22?h:u}function Wa({x:n,z:t},e){if(e?.tunnel)return"Victoria Harbour \xB7 \u7DAD\u591A\u5229\u4E9E\u6E2F";let i=t>1930||n>2e3||n<-1200,s=1/0,r;for(let o of Ri){if(o[0]==="Victoria Harbour"||o[4]>1930!==i)continue;let a=(o[3]-n)**2+(o[4]-t)**2;a<s&&(s=a,r=o)}return r[0]+" \xB7 "+r[1]}var Id=0,Gh=1,Pd=2;var ga=1,Ld=2,Zn=3,vi=0,We=1,me=2,gi=0,Ss=1,Wh=2,Xh=3,qh=4,Ud=5,Ni=100,Dd=101,zd=102,Nd=103,Fd=104,Od=200,Bd=201,kd=202,Hd=203,wl=204,Tl=205,Vd=206,Gd=207,Wd=208,Xd=209,qd=210,Yd=211,Zd=212,$d=213,Kd=214,El=0,Al=1,Rl=2,As=3,Cl=4,Il=5,Pl=6,Ll=7,xa=0,Jd=1,jd=2,xi=0,Qd=1,tp=2,ep=3,np=4,ip=5,sp=6,rp=7;var nf=300,Rs=301,Cs=302,mr=303,Ul=304,va=306,gr=1e3,Bi=1001,Dl=1002,on=1003,op=1004;var no=1005;var $e=1006,Xa=1007;var ki=1008;var jn=1009,sf=1010,rf=1011,xr=1012,Gc=1013,Hi=1014,Dn=1015,Ar=1016,Wc=1017,Xc=1018,Is=1020,of=35902,af=1021,lf=1022,En=1023,cf=1024,hf=1025,ws=1026,Ps=1027,qc=1028,Yc=1029,uf=1030,Zc=1031;var $c=1033,Po=33776,Lo=33777,Uo=33778,Do=33779,zl=35840,Nl=35841,Fl=35842,Ol=35843,Bl=36196,kl=37492,Hl=37496,Vl=37808,Gl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,$l=37815,Kl=37816,Jl=37817,jl=37818,Ql=37819,tc=37820,ec=37821,zo=36492,nc=36494,ic=36495,ff=36283,sc=36284,rc=36285,oc=36286;var No=2300,ac=2301,qa=2302,Yh=2400,Zh=2401,$h=2402;var ap=3200,lp=3201;var ya=0,cp=1,mi="",ue="srgb",Bs="srgb-linear",_a="linear",fe="srgb";var rs=7680;var Kh=519,hp=512,up=513,fp=514,df=515,dp=516,pp=517,mp=518,gp=519,Jh=35044,Kc=35048;var jh="300 es",Kn=2e3,Fo=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,hr=Math.PI/180,vr=180/Math.PI;function Yi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function Jc(n,t){return(n%t+t)%t}function xp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function vp(n,t,e){return n!==t?(e-n)/(t-n):0}function ur(n,t,e){return(1-e)*n+e*t}function yp(n,t,e,i){return ur(n,t,1-Math.exp(-e*i))}function _p(n,t=1){return t-Math.abs(Jc(n,t*2)-t)}function Mp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function bp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Sp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function wp(n,t){return n+Math.random()*(t-n)}function Tp(n){return n*(.5-Math.random())}function Ep(n){n!==void 0&&(Qh=n);let t=Qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ap(n){return n*hr}function Rp(n){return n*vr}function Cp(n){return(n&n-1)===0&&n!==0}function Ip(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _s(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Be={DEG2RAD:hr,RAD2DEG:vr,generateUUID:Yi,clamp:Ne,euclideanModulo:Jc,mapLinear:xp,inverseLerp:vp,lerp:ur,damp:yp,pingpong:_p,smoothstep:Mp,smootherstep:bp,randInt:Sp,randFloat:wp,randFloatSpread:Tp,seededRandom:Ep,degToRad:Ap,radToDeg:Rp,isPowerOfTwo:Cp,ceilPowerOfTwo:Ip,floorPowerOfTwo:Pp,setQuaternionFromProperEuler:Lp,normalize:qe,denormalize:_s},ft=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],g=s[0],m=s[3],x=s[6],v=s[1],y=s[4],_=s[7],T=s[2],S=s[5],w=s[8];return r[0]=o*g+a*v+l*T,r[3]=o*m+a*y+l*S,r[6]=o*x+a*_+l*w,r[1]=c*g+h*v+u*T,r[4]=c*m+h*y+u*S,r[7]=c*x+h*_+u*w,r[2]=f*g+d*v+p*T,r[5]=f*m+d*y+p*S,r[8]=f*x+d*_+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ya=new Jt;function pf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Up(){let n=Oo("canvas");return n.style.display="block",n}var tu={};function lr(n){n in tu||(tu[n]=!0,console.warn(n))}function Dp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function zp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Np(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(n.r=Jn(n.r),n.g=Jn(n.g),n.b=Jn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(n.r=Ts(n.r),n.g=Ts(n.g),n.b=Ts(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mi?_a:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eu=[.64,.33,.3,.6,.15,.06],nu=[.2126,.7152,.0722],iu=[.3127,.329],su=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[Bs]:{primaries:eu,whitePoint:iu,transfer:_a,toXYZ:su,fromXYZ:ru,luminanceCoefficients:nu,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:eu,whitePoint:iu,transfer:fe,toXYZ:su,fromXYZ:ru,luminanceCoefficients:nu,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}});var os,lc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{os===void 0&&(os=Oo("canvas")),os.width=t.width,os.height=t.height;let i=os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Jn(e[i]/255)*255):e[i]=Jn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,Bo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Za(s[o].image)):r.push(Za(s[o]))}else r=Za(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Za(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Op=0,Je=class n extends yi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=$e,o=ki,a=En,l=jn,c=n.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Yi(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gr:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gr:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=nf;Je.DEFAULT_ANISOTROPY=1;var we=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,T=(x+1)/2,S=(h+f)/4,w=(u+g)/4,A=(p+m)/4;return y>_&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=w/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=A/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=w/r,s=A/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends yi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Je(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Bo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends cc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ko=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==p){let m=1-a,x=l*f+c*d+h*p+u*g,v=x>=0?1:-1,y=1-x*x;if(y>Number.EPSILON){let T=Math.sqrt(y),S=Math.atan2(T,x*v);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let _=a*v;if(l=l*m+f*_,c=c*m+d*_,h=h*m+p*_,u=u*m+g*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $a.copy(this).projectOnVector(t),this.sub($a)}reflect(t){return this.sub($a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$a=new F,ou=new Nn,ti=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),io.copy(i.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),so.subVectors(this.max,er),as.subVectors(t.a,er),ls.subVectors(t.b,er),cs.subVectors(t.c,er),ci.subVectors(ls,as),hi.subVectors(cs,ls),Ci.subVectors(as,cs);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ci.z,Ci.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ci.z,0,-Ci.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ci.y,Ci.x,0];return!Ka(e,as,ls,cs,so)||(e=[1,0,0,0,1,0,0,0,1],!Ka(e,as,ls,cs,so))?!1:(ro.crossVectors(ci,hi),e=[ro.x,ro.y,ro.z],Ka(e,as,ls,cs,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Gn=[new F,new F,new F,new F,new F,new F,new F,new F],Sn=new F,io=new ti,as=new F,ls=new F,cs=new F,ci=new F,hi=new F,Ci=new F,er=new F,so=new F,ro=new F,Ii=new F;function Ka(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ii.fromArray(n,r);let a=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=t.dot(Ii),c=e.dot(Ii),h=i.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bp=new ti,nr=new F,Ja=new F,_i=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Ja)),this.expandByPoint(nr.copy(t.center).sub(Ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new F,ja=new F,oo=new F,ui=new F,Qa=new F,ao=new F,tl=new F,Ho=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ja.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(ja);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oo),a=ui.dot(this.direction),l=-ui.dot(oo),c=ui.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ja).addScaledVector(oo,f),d}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){Qa.subVectors(e,t),ao.subVectors(i,t),tl.crossVectors(Qa,ao);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);let l=a*this.direction.dot(ao.crossVectors(ui,ao));if(l<0)return null;let c=a*this.direction.dot(Qa.cross(ui));if(c<0||l+c>o)return null;let h=-a*ui.dot(tl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,p,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,g,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,g,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),o=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f+g*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,g=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,Hp)}lookAt(t,e,i){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),fi.crossVectors(i,sn),fi.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),fi.crossVectors(i,sn)),fi.normalize(),lo.crossVectors(sn,fi),s[0]=fi.x,s[4]=lo.x,s[8]=sn.x,s[1]=fi.y,s[5]=lo.y,s[9]=sn.y,s[2]=fi.z,s[6]=lo.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],g=i[6],m=i[10],x=i[14],v=i[3],y=i[7],_=i[11],T=i[15],S=s[0],w=s[4],A=s[8],b=s[12],M=s[1],E=s[5],I=s[9],U=s[13],z=s[2],B=s[6],k=s[10],j=s[14],W=s[3],L=s[7],tt=s[11],et=s[15];return r[0]=o*S+a*M+l*z+c*W,r[4]=o*w+a*E+l*B+c*L,r[8]=o*A+a*I+l*k+c*tt,r[12]=o*b+a*U+l*j+c*et,r[1]=h*S+u*M+f*z+d*W,r[5]=h*w+u*E+f*B+d*L,r[9]=h*A+u*I+f*k+d*tt,r[13]=h*b+u*U+f*j+d*et,r[2]=p*S+g*M+m*z+x*W,r[6]=p*w+g*E+m*B+x*L,r[10]=p*A+g*I+m*k+x*tt,r[14]=p*b+g*U+m*j+x*et,r[3]=v*S+y*M+_*z+T*W,r[7]=v*w+y*E+_*B+T*L,r[11]=v*A+y*I+_*k+T*tt,r[15]=v*b+y*U+_*j+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],m=t[11],x=t[15];return p*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+g*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+x*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],m=t[14],x=t[15],v=u*m*c-g*f*c+g*l*d-a*m*d-u*l*x+a*f*x,y=p*f*c-h*m*c-p*l*d+o*m*d+h*l*x-o*f*x,_=h*g*c-p*u*c+p*a*d-o*g*d-h*a*x+o*u*x,T=p*u*l-h*g*l-p*a*f+o*g*f+h*a*m-o*u*m,S=e*v+i*y+s*_+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=v*w,t[1]=(g*f*r-u*m*r-g*s*d+i*m*d+u*s*x-i*f*x)*w,t[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*x+i*l*x)*w,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*w,t[4]=y*w,t[5]=(h*m*r-p*f*r+p*s*d-e*m*d-h*s*x+e*f*x)*w,t[6]=(p*l*r-o*m*r-p*s*c+e*m*c+o*s*x-e*l*x)*w,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*w,t[8]=_*w,t[9]=(p*u*r-h*g*r-p*i*d+e*g*d+h*i*x-e*u*x)*w,t[10]=(o*g*r-p*a*r+p*i*c-e*g*c-o*i*x+e*a*x)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*w,t[12]=T*w,t[13]=(h*g*s-p*u*s+p*i*f-e*g*f-h*i*m+e*u*m)*w,t[14]=(p*a*s-o*g*s-p*i*l+e*g*l+o*i*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,g=o*h,m=o*u,x=a*u,v=l*c,y=l*h,_=l*u,T=i.x,S=i.y,w=i.z;return s[0]=(1-(g+x))*T,s[1]=(d+_)*T,s[2]=(p-y)*T,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+x))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+y)*w,s[9]=(m-v)*w,s[10]=(1-(f+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);let c=1/r,h=1/o,u=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Kn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,p;if(a===Kn)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Fo)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Kn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h,p,g;if(a===Kn)p=(o+r)*u,g=-2*u;else if(a===Fo)p=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},hs=new F,wn=new se,kp=new F(0,0,0),Hp=new F(1,1,1),fi=new F,lo=new F,sn=new F,au=new se,lu=new Nn,dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,cu=new F,us=new Nn,Xn=new se,co=new F,ir=new F,Gp=new F,Wp=new Nn,hu=new F(1,0,0),uu=new F(0,1,0),fu=new F(0,0,1),du={type:"added"},Xp={type:"removed"},fs={type:"childadded",child:null},el={type:"childremoved",child:null},de=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new dn,i=new Nn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Jt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?co.copy(t):co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(ir,co,this.up):Xn.lookAt(co,ir,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Xn),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};de.DEFAULT_UP=new F(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new F,qn=new F,nl=new F,Yn=new F,ds=new F,ps=new F,pu=new F,il=new F,sl=new F,rl=new F,ol=new we,al=new we,ll=new we,Fi=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Tn.subVectors(s,e),qn.subVectors(i,e),nl.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(qn),l=Tn.dot(nl),c=qn.dot(qn),h=qn.dot(nl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ol.setScalar(0),al.setScalar(0),ll.setScalar(0),ol.fromBufferAttribute(t,e),al.fromBufferAttribute(t,i),ll.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ol,r.x),o.addScaledVector(al,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(t,e,i,s){return Tn.subVectors(i,e),qn.subVectors(t,e),Tn.cross(qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Tn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ds.subVectors(s,i),ps.subVectors(r,i),il.subVectors(t,i);let l=ds.dot(il),c=ps.dot(il);if(l<=0&&c<=0)return e.copy(i);sl.subVectors(t,s);let h=ds.dot(sl),u=ps.dot(sl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ds,o);rl.subVectors(t,r);let d=ds.dot(rl),p=ps.dot(rl);if(p>=0&&d<=p)return e.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ps,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return pu.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(pu,a);let x=1/(m+g+f);return o=g*x,a=f*x,e.copy(i).addScaledVector(ds,o).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},ho={h:0,s:0,l:0};function cl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=Jc(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=cl(o,r,t+1/3),this.g=cl(o,r,t),this.b=cl(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=ue){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let i=mf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return ne.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Ne(Ge.r*255,0,255))*65536+Math.round(Ne(Ge.g*255,0,255))*256+Math.round(Ne(Ge.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ge.copy(this),e);let i=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=ue){ne.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,s=Ge.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(ho);let i=ur(di.h,ho.h,e),s=ur(di.s,ho.s,e),r=ur(di.l,ho.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Nt;Nt.NAMES=mf;var qp=0,Fn=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Yi(),this.name="",this.blending=Ss,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Tl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(i.blending=this.blending),this.side!==vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wl&&(i.blendSrc=this.blendSrc),this.blendDst!==Tl&&(i.blendDst=this.blendDst),this.blendEquation!==Ni&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ve=class extends Fn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new F,uo=new ft,Ae=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jh,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_s(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_s(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_s(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_s(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jh&&(t.usage=this.usage),t}},Ls=class extends Ae{constructor(t,e,i){super(new Int8Array(t),e,i)}},Vi=class extends Ae{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var Go=class extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wo=class extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yp=0,fn=new se,hl=new de,ms=new F,rn=new ti,sr=new ti,ze=new F,ee=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pf(t)?Wo:Go)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,i){return fn.makeTranslation(t,e,i),this.applyMatrix4(fn),this}scale(t,e,i){return fn.makeScale(t,e,i),this.applyMatrix4(fn),this}lookAt(t){return hl.lookAt(t),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(rn.min,sr.min),rn.expandByPoint(ze),ze.addVectors(rn.max,sr.max),rn.expandByPoint(ze)):(rn.expandByPoint(sr.min),rn.expandByPoint(sr.max))}rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ze.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(t,c),ze.add(ms)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new F,l[A]=new F;let c=new F,h=new F,u=new F,f=new ft,d=new ft,p=new ft,g=new F,m=new F;function x(A,b,M){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(E),a[A].add(g),a[b].add(g),a[M].add(g),l[A].add(m),l[b].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,b=v.length;A<b;++A){let M=v[A],E=M.start,I=M.count;for(let U=E,z=E+I;U<z;U+=3)x(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new F,_=new F,T=new F,S=new F;function w(A){T.fromBufferAttribute(s,A),S.copy(T);let b=a[A];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(S,b);let E=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,E)}for(let A=0,b=v.length;A<b;++A){let M=v[A],E=M.start,I=M.count;for(let U=E,z=E+I;U<z;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new Ae(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new se,Pi=new Ho,fo=new _i,gu=new F,po=new F,mo=new F,go=new F,ul=new F,xo=new F,xu=new F,vo=new F,$t=class extends de{constructor(t=new ee,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ul.fromBufferAttribute(u,t),o?xo.addScaledVector(ul,h):xo.addScaledVector(ul.sub(e),h))}e.add(xo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(fo.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(fo,gu)===null||Pi.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(mu),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let S=a.getX(_),w=a.getX(_+1),A=a.getX(_+2);s=yo(this,x,t,i,c,h,u,S,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=yo(this,o,t,i,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let S=_,w=_+1,A=_+2;s=yo(this,x,t,i,c,h,u,S,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let v=m,y=m+1,_=m+2;s=yo(this,o,t,i,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zp(n,t,e,i,s,r,o,a){let l;if(t.side===We?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===vi,a),l===null)return null;vo.copy(a),vo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:n}}function yo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,po),n.getVertexPosition(l,mo),n.getVertexPosition(c,go);let h=Zp(n,t,e,i,po,mo,go,xu);if(h){let u=new F;Fi.getBarycoord(xu,po,mo,go,u),s&&(h.uv=Fi.getInterpolatedAttribute(s,a,l,c,u,new ft)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,l,c,u,new ft)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Fi.getNormal(po,mo,go,f.normal),h.face=f,h.barycoord=u}return h}var Ce=class n extends ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function p(g,m,x,v,y,_,T,S,w,A,b){let M=_/w,E=T/A,I=_/2,U=T/2,z=S/2,B=w+1,k=A+1,j=0,W=0,L=new F;for(let tt=0;tt<k;tt++){let et=tt*E-U;for(let it=0;it<B;it++){let dt=it*M-I;L[g]=dt*v,L[m]=et*y,L[x]=z,c.push(L.x,L.y,L.z),L[g]=0,L[m]=0,L[x]=S>0?1:-1,h.push(L.x,L.y,L.z),u.push(it/w),u.push(1-tt/A),j+=1}}for(let tt=0;tt<A;tt++)for(let et=0;et<w;et++){let it=f+et+B*tt,dt=f+et+B*(tt+1),q=f+(et+1)+B*(tt+1),Y=f+(et+1)+B*tt;l.push(it,dt,Y),l.push(dt,q,Y),W+=6}a.addGroup(d,W,b),d+=W,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Us(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ye(n){let t={};for(let e=0;e<n.length;e++){let i=Us(n[e]);for(let s in i)t[s]=i[s]}return t}function $p(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Kp={clone:Us,merge:Ye},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Fn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Xo=class extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new F,vu=new ft,yu=new ft,Ze=class extends Xo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,vu,yu),e.subVectors(yu,vu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gs=-90,xs=1,uc=class extends de{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(gs,xs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(gs,xs,t,e);r.layers=this.layers,this.add(r);let o=new Ze(gs,xs,t,e);o.layers=this.layers,this.add(o);let a=new Ze(gs,xs,t,e);a.layers=this.layers,this.add(a);let l=new Ze(gs,xs,t,e);l.layers=this.layers,this.add(l);let c=new Ze(gs,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qo=class extends Je{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fc=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:gi});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=$e),new uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},fl=new F,Qp=new F,t0=new Jt,$n=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=fl.subVectors(i,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||t0.getNormalMatrix(t),s=this.coplanarPoint(fl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new _i,_o=new F,yr=class{constructor(t=new $n,e=new $n,i=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],g=s[10],m=s[11],x=s[12],v=s[13],y=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,m-d,_-x).normalize(),i[1].setComponents(l+r,f+c,m+d,_+x).normalize(),i[2].setComponents(l+o,f+h,m+p,_+v).normalize(),i[3].setComponents(l-o,f-h,m-p,_-v).normalize(),i[4].setComponents(l-a,f-u,m-g,_-y).normalize(),e===Kn)i[5].setComponents(l+a,f+u,m+g,_+y).normalize();else if(e===Fo)i[5].setComponents(a,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function e0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ie=class n extends ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let v=x*f-o;for(let y=0;y<c;y++){let _=y*u-r;p.push(_,-v,0),g.push(0,0,1),m.push(y/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let y=v+c*x,_=v+c*(x+1),T=v+1+c*(x+1),S=v+1+c*x;d.push(y,_,S),d.push(_,T,S)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(g,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,E0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,tm=`struct PhysicalMaterial {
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
}`,em=`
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,Sg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Lg=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:o0,alphatest_pars_fragment:a0,aomap_fragment:l0,aomap_pars_fragment:c0,batching_pars_vertex:h0,batching_vertex:u0,begin_vertex:f0,beginnormal_vertex:d0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:_0,color_fragment:M0,color_pars_fragment:b0,color_pars_vertex:S0,color_vertex:w0,common:T0,cube_uv_reflection_fragment:E0,defaultnormal_vertex:A0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:I0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:U0,envmap_fragment:D0,envmap_common_pars_fragment:z0,envmap_pars_fragment:N0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:Z0,envmap_vertex:O0,fog_vertex:B0,fog_pars_vertex:k0,fog_fragment:H0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:$0,lights_toon_pars_fragment:K0,lights_phong_fragment:J0,lights_phong_pars_fragment:j0,lights_physical_fragment:Q0,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:am,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:xm,morphtarget_vertex:vm,normal_fragment_begin:ym,normal_fragment_maps:_m,normal_pars_fragment:Mm,normal_pars_vertex:bm,normal_vertex:Sm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Rm,opaque_fragment:Cm,packing:Im,premultiplied_alpha_fragment:Pm,project_vertex:Lm,dithering_fragment:Um,dithering_pars_fragment:Dm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:Om,shadowmap_vertex:Bm,shadowmask_pars_fragment:km,skinbase_vertex:Hm,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:Zm,transmission_fragment:$m,transmission_pars_fragment:Km,uv_pars_fragment:Jm,uv_pars_vertex:jm,uv_vertex:Qm,worldpos_vertex:tg,background_vert:eg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:og,depth_vert:ag,depth_frag:lg,distanceRGBA_vert:cg,distanceRGBA_frag:hg,equirect_vert:ug,equirect_frag:fg,linedashed_vert:dg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:xg,meshlambert_frag:vg,meshmatcap_vert:yg,meshmatcap_frag:_g,meshnormal_vert:Mg,meshnormal_frag:bg,meshphong_vert:Sg,meshphong_frag:wg,meshphysical_vert:Tg,meshphysical_frag:Eg,meshtoon_vert:Ag,meshtoon_frag:Rg,points_vert:Cg,points_frag:Ig,shadow_vert:Pg,shadow_frag:Lg,sprite_vert:Ug,sprite_frag:Dg},yt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Un={basic:{uniforms:Ye([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ye([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ye([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ye([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ye([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ye([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ye([yt.points,yt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ye([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ye([yt.common,yt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ye([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ye([yt.sprite,yt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ye([yt.common,yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ye([yt.lights,yt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Un.physical={uniforms:Ye([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Mo={r:0,b:0,g:0},Ui=new dn,zg=new se;function Ng(n,t,e,i,s,r,o){let a=new Nt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,_=p(v);_===null?x(a,l):_&&_.isColor&&(x(_,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let _=p(y);_&&(_.isCubeTexture||_.mapping===va)?(h===void 0&&(h=new $t(new Ce(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Us(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(y.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(Ui)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==fe,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new $t(new Ie(2,2),new pn({name:"BackgroundMaterial",uniforms:Us(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function x(v,y){v.getRGB(Mo,gf(n)),i.buffers.color.setClear(Mo.r,Mo.g,Mo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,x(a,l)},render:g,addToRenderList:m}}function Fg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,E,I,U,z){let B=!1,k=u(U,I,E);r!==k&&(r=k,c(r.object)),B=d(M,U,I,z),B&&p(M,U,I,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(M,E,I,U),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,E,I){let U=I.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let B=z[E.id];B===void 0&&(B={},z[E.id]=B);let k=B[U];return k===void 0&&(k=f(l()),B[U]=k),k}function f(M){let E=[],I=[],U=[];for(let z=0;z<e;z++)E[z]=0,I[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,E,I,U){let z=r.attributes,B=E.attributes,k=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let tt=z[W],et=B[W];if(et===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),tt===void 0||tt.attribute!==et||et&&tt.data!==et.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function p(M,E,I,U){let z={},B=E.attributes,k=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let tt=B[W];tt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor));let et={};et.attribute=tt,tt&&tt.data&&(et.data=tt.data),z[W]=et,k++}r.attributes=z,r.attributesNum=k,r.index=U}function g(){let M=r.newAttributes;for(let E=0,I=M.length;E<I;E++)M[E]=0}function m(M){x(M,0)}function x(M,E){let I=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;I[M]=1,U[M]===0&&(n.enableVertexAttribArray(M),U[M]=1),z[M]!==E&&(n.vertexAttribDivisor(M,E),z[M]=E)}function v(){let M=r.newAttributes,E=r.enabledAttributes;for(let I=0,U=E.length;I<U;I++)E[I]!==M[I]&&(n.disableVertexAttribArray(I),E[I]=0)}function y(M,E,I,U,z,B,k){k===!0?n.vertexAttribIPointer(M,E,I,z,B):n.vertexAttribPointer(M,E,I,U,z,B)}function _(M,E,I,U){g();let z=U.attributes,B=I.getAttributes(),k=E.defaultAttributeValues;for(let j in B){let W=B[j];if(W.location>=0){let L=z[j];if(L===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(L=M.instanceColor)),L!==void 0){let tt=L.normalized,et=L.itemSize,it=t.get(L);if(it===void 0)continue;let dt=it.buffer,q=it.type,Y=it.bytesPerElement,ht=q===n.INT||q===n.UNSIGNED_INT||L.gpuType===Gc;if(L.isInterleavedBufferAttribute){let rt=L.data,Ct=rt.stride,wt=L.offset;if(rt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<W.locationSize;Dt++)x(W.location+Dt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Dt=0;Dt<W.locationSize;Dt++)m(W.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let Dt=0;Dt<W.locationSize;Dt++)y(W.location+Dt,et/W.locationSize,q,tt,Ct*Y,(wt+et/W.locationSize*Dt)*Y,ht)}else{if(L.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)x(W.location+rt,L.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let rt=0;rt<W.locationSize;rt++)m(W.location+rt);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let rt=0;rt<W.locationSize;rt++)y(W.location+rt,et/W.locationSize,q,tt,et*Y,et/W.locationSize*rt*Y,ht)}}else if(k!==void 0){let tt=k[j];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(W.location,tt);break;case 3:n.vertexAttrib3fv(W.location,tt);break;case 4:n.vertexAttrib4fv(W.location,tt);break;default:n.vertexAttrib1fv(W.location,tt)}}}}v()}function T(){A();for(let M in i){let E=i[M];for(let I in E){let U=E[I];for(let z in U)h(U[z].object),delete U[z];delete E[I]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let E=i[M.id];for(let I in E){let U=E[I];for(let z in U)h(U[z].object),delete U[z];delete E[I]}delete i[M.id]}function w(M){for(let E in i){let I=i[E];if(I[M.id]===void 0)continue;let U=I[M.id];for(let z in U)h(U[z].object),delete U[z];delete I[M.id]}}function A(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Og(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*f[g];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Bg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==En&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Ar&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==jn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Dn&&!A)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function kg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new $n,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,y=v*4,_=x.clippingState||null;l.value=_,_=h(p,f,y,d);for(let T=0;T!==y;++T)_[T]=e[T];x.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,_=d;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Hg(n){let t=new WeakMap;function e(o,a){return a===mr?o.mapping=Rs:a===Ul&&(o.mapping=Cs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===mr||a===Ul)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new fc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Yo=class extends Xo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ms=4,_u=[.125,.215,.35,.446,.526,.582],Oi=20,dl=new Yo,Mu=new Nt,pl=null,ml=0,gl=0,xl=!1,zi=(1+Math.sqrt(5))/2,vs=1/zi,bu=[new F(-zi,vs,0),new F(zi,vs,0),new F(-vs,0,zi),new F(vs,0,zi),new F(0,zi,-vs),new F(0,zi,vs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Zo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=xl,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Ar,format:En,colorSpace:Bs,depthBuffer:!1},s=Su(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vg(r)),this._blurMaterial=Gg(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,dl)}_sceneToCubeUV(t,e,i,s){let a=new Ze(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Mu),h.toneMapping=xi,h.autoClear=!1;let d=new ve({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),p=new $t(new Ce,d),g=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy(Mu),g=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(a.up.set(0,l[x],0),a.lookAt(c[x],0,0)):v===1?(a.up.set(0,0,l[x]),a.lookAt(0,c[x],0)):(a.up.set(0,l[x],0),a.lookAt(0,0,c[x]));let y=this._cubeSize;bo(s,v*y,x>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,dl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bu[(s-r-1)%bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),g=r/p,m=isFinite(r)?1+Math.floor(h*g):Oi;m>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);let x=[],v=0;for(let w=0;w<Oi;++w){let A=w/g,b=Math.exp(-A*A/2);x.push(b),w===0?v+=b:w<m&&(v+=2*b)}for(let w=0;w<x.length;w++)x[w]=x[w]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=x,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;let _=this._sizeLods[s],T=3*_*(s>y-Ms?s-y+Ms:0),S=4*(this._cubeSize-_);bo(e,T,S,3*_,2*_),l.setRenderTarget(e),l.render(u,dl)}};function Vg(n){let t=[],e=[],i=[],s=n,r=n-Ms+1+_u.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ms?l=_u[o-n+Ms-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,g=3,m=2,x=1,v=new Float32Array(g*p*d),y=new Float32Array(m*p*d),_=new Float32Array(x*p*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,A=S>2?0:-1,b=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];v.set(b,g*p*S),y.set(f,m*p*S);let M=[S,S,S,S,S,S];_.set(M,x*p*S)}let T=new ee;T.setAttribute("position",new Ae(v,g)),T.setAttribute("uv",new Ae(y,m)),T.setAttribute("faceIndex",new Ae(_,x)),t.push(T),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Su(n,t,e){let i=new Qn(n,t,e);return i.texture.mapping=va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Gg(n,t,e){let i=new Float32Array(Oi),s=new F(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function wu(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Tu(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function Wg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===mr||l===Ul,h=l===Rs||l===Cs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Zo(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Zo(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Xg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qg(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let g=f.morphAttributes[p];for(let m=0,x=g.length;m<x;m++)t.remove(g[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let g=d[p];for(let m=0,x=g.length;m<x;m++)t.update(g[m],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,p=u.attributes.position,g=0;if(d!==null){let v=d.array;g=d.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],S=v[y+1],w=v[y+2];f.push(T,S,S,w,w,T)}}else if(p!==void 0){let v=p.array;g=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,S=y+1,w=y+2;f.push(T,S,S,w,w,T)}}else return;let m=new(pf(f)?Wo:Go)(f,1);m.version=g;let x=r.get(u);x&&t.remove(x),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Yg(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x];e.update(m,i,1)}function u(f,d,p,g){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f.length;x++)c(f[x]/o,d[x],g[x]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,p);let x=0;for(let v=0;v<p;v++)x+=d[v]*g[v];e.update(x,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $g(n,t,e){let i=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*T*4*u),w=new ko(S,_,T,u);w.type=Dn,w.needsUpdate=!0;let A=y*4;for(let M=0;M<u;M++){let E=m[M],I=x[M],U=v[M],z=_*T*4*M;for(let B=0;B<E.count;B++){let k=B*A;d===!0&&(s.fromBufferAttribute(E,B),S[z+k+0]=s.x,S[z+k+1]=s.y,S[z+k+2]=s.z,S[z+k+3]=0),p===!0&&(s.fromBufferAttribute(I,B),S[z+k+4]=s.x,S[z+k+5]=s.y,S[z+k+6]=s.z,S[z+k+7]=0),g===!0&&(s.fromBufferAttribute(U,B),S[z+k+8]=s.x,S[z+k+9]=s.y,S[z+k+10]=s.z,S[z+k+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new ft(_,T)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Kg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var $o=class extends Je{constructor(t,e,i,s,r,o,a,l,c,h=ws){if(h!==ws&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ws&&(i=Hi),i===void 0&&h===Ps&&(i=Is),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vf=new Je,Eu=new $o(1,1),yf=new ko,_f=new hc,Mf=new qo,Au=[],Ru=[],Cu=new Float32Array(16),Iu=new Float32Array(9),Pu=new Float32Array(4);function ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Au[s];if(r===void 0&&(r=new Float32Array(s),Au[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ma(n,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function ex(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Pu.set(i),n.uniformMatrix2fv(this.addr,!1,Pu),Le(e,i)}}function nx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Iu.set(i),n.uniformMatrix3fv(this.addr,!1,Iu),Le(e,i)}}function ix(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Cu.set(i),n.uniformMatrix4fv(this.addr,!1,Cu),Le(e,i)}}function sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function lx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function fx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Eu.compareFunction=df,r=Eu):r=vf,e.setTexture2D(t||r,s)}function dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||_f,s)}function px(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Mf,s)}function mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||yf,s)}function gx(n){switch(n){case 5126:return Jg;case 35664:return jg;case 35665:return Qg;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function xx(n,t){n.uniform1fv(this.addr,t)}function vx(n,t){let e=ks(t,this.size,2);n.uniform2fv(this.addr,e)}function yx(n,t){let e=ks(t,this.size,3);n.uniform3fv(this.addr,e)}function _x(n,t){let e=ks(t,this.size,4);n.uniform4fv(this.addr,e)}function Mx(n,t){let e=ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bx(n,t){let e=ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Sx(n,t){let e=ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wx(n,t){n.uniform1iv(this.addr,t)}function Tx(n,t){n.uniform2iv(this.addr,t)}function Ex(n,t){n.uniform3iv(this.addr,t)}function Ax(n,t){n.uniform4iv(this.addr,t)}function Rx(n,t){n.uniform1uiv(this.addr,t)}function Cx(n,t){n.uniform2uiv(this.addr,t)}function Ix(n,t){n.uniform3uiv(this.addr,t)}function Px(n,t){n.uniform4uiv(this.addr,t)}function Lx(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vf,r[o])}function Ux(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_f,r[o])}function Dx(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Mf,r[o])}function zx(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yf,r[o])}function Nx(n){switch(n){case 5126:return xx;case 35664:return vx;case 35665:return yx;case 35666:return _x;case 35674:return Mx;case 35675:return bx;case 35676:return Sx;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ex;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Ix;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return zx}}var dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gx(e.type)}},pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nx(e.type)}},mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},vl=/(\w+)(\])?(\[|\.)?/g;function Lu(n,t){n.seq.push(t),n.map[t.id]=t}function Fx(n,t,e){let i=n.name,s=i.length;for(vl.lastIndex=0;;){let r=vl.exec(i),o=vl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lu(e,c===void 0?new dc(a,n,t):new pc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new mc(a),Lu(e,u)),e=u}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Fx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Uu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ox=37297,Bx=0;function kx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Du=new Jt;function Hx(n){ne._getMatrix(Du,ne.workingColorSpace,n);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case _a:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+kx(n.getShaderSource(t),o)}else return s}function Vx(n,t){let e=Hx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gx(n,t){let e;switch(t){case Qd:e="Linear";break;case tp:e="Reinhard";break;case ep:e="Cineon";break;case np:e="ACESFilmic";break;case sp:e="AgX";break;case rp:e="Neutral";break;case ip:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new F;function Wx(){ne.getLuminanceCoefficients(So);let n=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function qx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function cr(n){return n!==""}function Nu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(n){return n.replace(Zx,Kx)}var $x=new Map;function Kx(n,t){let e=jt[t];if(e===void 0){let i=$x.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}var Jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(n){return n.replace(Jx,jx)}function jx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Qx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ga?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ld?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function t1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Cs&&(t="ENVMAP_MODE_REFRACTION"),t}function n1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xa:t="ENVMAP_BLENDING_MULTIPLY";break;case Jd:t="ENVMAP_BLENDING_MIX";break;case jd:t="ENVMAP_BLENDING_ADD";break}return t}function i1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function s1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Qx(e),c=t1(e),h=e1(e),u=n1(e),f=i1(e),d=Xx(e),p=qx(r),g=s.createProgram(),m,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(cr).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(cr).join(`
`),x.length>0&&(x+=`
`)):(m=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),x=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?jt.tonemapping_pars_fragment:"",e.toneMapping!==xi?Gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Vx("linearToOutputTexel",e.outputColorSpace),Wx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),o=gc(o),o=Nu(o,e),o=Fu(o,e),a=gc(a),a=Nu(a,e),a=Fu(a,e),o=Ou(o),a=Ou(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=v+m+o,_=v+x+a,T=Uu(s,s.VERTEX_SHADER,y),S=Uu(s,s.FRAGMENT_SHADER,_);s.attachShader(g,T),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(T).trim(),z=s.getShaderInfoLog(S).trim(),B=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,S);else{let j=zu(s,T,"vertex"),W=zu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+j+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||z==="")&&(k=!1);k&&(E.diagnostics={runnable:B,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:x}})}s.deleteShader(T),s.deleteShader(S),A=new Es(s,g),b=Yx(s,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,Ox)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=S,this}var r1=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vc(t),e.set(t,i)),i}},vc=class{constructor(t){this.id=r1++,this.code=t,this.usedTimes=0}};function o1(n,t,e,i,s,r,o){let a=new Vo,l=new xc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,E,I,U){let z=I.fog,B=U.geometry,k=b.isMeshStandardMaterial?I.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),W=j&&j.mapping===va?j.image.height:null,L=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,et=tt!==void 0?tt.length:0,it=0;B.morphAttributes.position!==void 0&&(it=1),B.morphAttributes.normal!==void 0&&(it=2),B.morphAttributes.color!==void 0&&(it=3);let dt,q,Y,ht;if(L){let he=Un[L];dt=he.vertexShader,q=he.fragmentShader}else dt=b.vertexShader,q=b.fragmentShader,l.update(b),Y=l.getVertexShaderID(b),ht=l.getFragmentShaderID(b);let rt=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),wt=U.isInstancedMesh===!0,Dt=U.isBatchedMesh===!0,Wt=!!b.map,Z=!!b.matcap,at=!!j,D=!!b.aoMap,It=!!b.lightMap,ot=!!b.bumpMap,pt=!!b.normalMap,ct=!!b.displacementMap,zt=!!b.emissiveMap,Tt=!!b.metalnessMap,P=!!b.roughnessMap,R=b.anisotropy>0,X=b.clearcoat>0,O=b.dispersion>0,N=b.iridescence>0,J=b.sheen>0,Mt=b.transmission>0,lt=R&&!!b.anisotropyMap,xt=X&&!!b.clearcoatMap,Gt=X&&!!b.clearcoatNormalMap,st=X&&!!b.clearcoatRoughnessMap,mt=N&&!!b.iridescenceMap,Pt=N&&!!b.iridescenceThicknessMap,Lt=J&&!!b.sheenColorMap,bt=J&&!!b.sheenRoughnessMap,Xt=!!b.specularMap,Zt=!!b.specularColorMap,Qt=!!b.specularIntensityMap,H=Mt&&!!b.transmissionMap,vt=Mt&&!!b.thicknessMap,Q=!!b.gradientMap,nt=!!b.alphaMap,Et=b.alphaTest>0,St=!!b.alphaHash,qt=!!b.extensions,_e=xi;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(_e=n.toneMapping);let He={shaderID:L,shaderType:b.type,shaderName:b.name,vertexShader:dt,fragmentShader:q,defines:b.defines,customVertexShaderID:Y,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Dt,batchingColor:Dt&&U._colorsTexture!==null,instancing:wt,instancingColor:wt&&U.instanceColor!==null,instancingMorph:wt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Bs,alphaToCoverage:!!b.alphaToCoverage,map:Wt,matcap:Z,envMap:at,envMapMode:at&&j.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:It,bumpMap:ot,normalMap:pt,displacementMap:f&&ct,emissiveMap:zt,normalMapObjectSpace:pt&&b.normalMapType===cp,normalMapTangentSpace:pt&&b.normalMapType===ya,metalnessMap:Tt,roughnessMap:P,anisotropy:R,anisotropyMap:lt,clearcoat:X,clearcoatMap:xt,clearcoatNormalMap:Gt,clearcoatRoughnessMap:st,dispersion:O,iridescence:N,iridescenceMap:mt,iridescenceThicknessMap:Pt,sheen:J,sheenColorMap:Lt,sheenRoughnessMap:bt,specularMap:Xt,specularColorMap:Zt,specularIntensityMap:Qt,transmission:Mt,transmissionMap:H,thicknessMap:vt,gradientMap:Q,opaque:b.transparent===!1&&b.blending===Ss&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:Et,alphaHash:St,combine:b.combine,mapUv:Wt&&g(b.map.channel),aoMapUv:D&&g(b.aoMap.channel),lightMapUv:It&&g(b.lightMap.channel),bumpMapUv:ot&&g(b.bumpMap.channel),normalMapUv:pt&&g(b.normalMap.channel),displacementMapUv:ct&&g(b.displacementMap.channel),emissiveMapUv:zt&&g(b.emissiveMap.channel),metalnessMapUv:Tt&&g(b.metalnessMap.channel),roughnessMapUv:P&&g(b.roughnessMap.channel),anisotropyMapUv:lt&&g(b.anisotropyMap.channel),clearcoatMapUv:xt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&g(b.sheenRoughnessMap.channel),specularMapUv:Xt&&g(b.specularMap.channel),specularColorMapUv:Zt&&g(b.specularColorMap.channel),specularIntensityMapUv:Qt&&g(b.specularIntensityMap.channel),transmissionMapUv:H&&g(b.transmissionMap.channel),thicknessMapUv:vt&&g(b.thicknessMap.channel),alphaMapUv:nt&&g(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(pt||R),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Wt||nt),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:it,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:Wt&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===fe,decodeVideoTextureEmissive:zt&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===me,flipSided:b.side===We,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&b.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function x(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)M.push(E),M.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=p[b.type],E;if(M){let I=Un[M];E=Kp.clone(I.uniforms)}else E=b.uniforms;return E}function T(b,M){let E;for(let I=0,U=h.length;I<U;I++){let z=h[I];if(z.cacheKey===M){E=z,++E.usedTimes;break}}return E===void 0&&(E=new s1(n,M,b,r),h.push(E)),E}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:A}}function a1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function l1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ku(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,p,g,m){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:g,group:m},n[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=d,x.groupOrder=p,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function a(u,f,d,p,g,m){let x=o(u,f,d,p,g,m);d.transmission>0?i.push(x):d.transparent===!0?s.push(x):e.push(x)}function l(u,f,d,p,g,m){let x=o(u,f,d,p,g,m);d.transmission>0?i.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function c(u,f){e.length>1&&e.sort(u||l1),i.length>1&&i.sort(f||ku),s.length>1&&s.sort(f||ku)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function c1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Hu,n.set(i,[o])):s>=r.length?(o=new Hu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function h1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Nt};break;case"SpotLight":e={position:new F,direction:new F,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function u1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var f1=0;function d1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function p1(n){let t=new h1,e=u1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new se,o=new se;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,p=0,g=0,m=0,x=0,v=0,y=0,_=0,T=0,S=0,w=0;c.sort(d1);for(let b=0,M=c.length;b<M;b++){let E=c[b],I=E.color,U=E.intensity,z=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=I.r*U,u+=I.g*U,f+=I.b*U;else if(E.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(E.sh.coefficients[k],U);w++}else if(E.isDirectionalLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let j=E.shadow,W=e.get(E);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=E.shadow.matrix,v++}i.directional[d]=k,d++}else if(E.isSpotLight){let k=t.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(I).multiplyScalar(U),k.distance=z,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,i.spot[g]=k;let j=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,j.updateMatrices(E),E.castShadow&&S++),i.spotLightMatrix[g]=j.matrix,E.castShadow){let W=e.get(E);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[g]=W,i.spotShadowMap[g]=B,_++}g++}else if(E.isRectAreaLight){let k=t.get(E);k.color.copy(I).multiplyScalar(U),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=k,m++}else if(E.isPointLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){let j=E.shadow,W=e.get(E);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=E.shadow.matrix,y++}i.point[p]=k,p++}else if(E.isHemisphereLight){let k=t.get(E);k.skyColor.copy(E.color).multiplyScalar(U),k.groundColor.copy(E.groundColor).multiplyScalar(U),i.hemi[x]=k,x++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==x||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==T||A.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=p,i.hemi.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,A.directionalLength=d,A.pointLength=p,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=x,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=T,A.numLightProbes=w,i.version=f1++)}function l(c,h){let u=0,f=0,d=0,p=0,g=0,m=h.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let y=c[x];if(y.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Vu(n){let t=new p1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function m1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vu(n),t.set(s,[a])):r>=o.length?(a=new Vu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var yc=class extends Fn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_c=class extends Fn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
}`;function v1(n,t,e){let i=new yr,s=new ft,r=new ft,o=new we,a=new yc({depthPacking:lp}),l=new _c,c={},h=e.maxTextureSize,u={[vi]:We,[We]:vi,[me]:me},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:g1,fragmentShader:x1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ee;p.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new $t(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let x=this.type;this.render=function(S,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),I=n.state;I.setBlending(gi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=x!==Zn&&this.type===Zn,z=x===Zn&&this.type!==Zn;for(let B=0,k=S.length;B<k;B++){let j=S[B],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let L=W.getFrameExtents();if(s.multiply(L),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,W.mapSize.y=r.y)),W.map===null||U===!0||z===!0){let et=this.type!==Zn?{minFilter:on,magFilter:on}:{};W.map!==null&&W.map.dispose(),W.map=new Qn(s.x,s.y,et),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let tt=W.getViewportCount();for(let et=0;et<tt;et++){let it=W.getViewport(et);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),I.viewport(o),W.updateMatrices(j,et),i=W.getFrustum(),_(w,A,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Zn&&v(W,A),W.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,E)};function v(S,w){let A=t.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Qn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,A,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,A,d,g,null)}function y(S,w,A,b){let M=null,E=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)M=E;else if(M=A.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let I=M.uuid,U=w.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let B=z[U];B===void 0&&(B=M.clone(),z[U]=B,w.addEventListener("dispose",T)),M=B}if(M.visible=w.visible,M.wireframe=w.wireframe,b===Zn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=n.properties.get(M);I.light=A}return M}function _(S,w,A,b,M){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Zn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let U=t.update(S),z=S.material;if(Array.isArray(z)){let B=U.groups;for(let k=0,j=B.length;k<j;k++){let W=B[k],L=z[W.materialIndex];if(L&&L.visible){let tt=y(S,L,b,M);S.onBeforeShadow(n,S,w,A,U,tt,W),n.renderBufferDirect(A,null,U,tt,S,W),S.onAfterShadow(n,S,w,A,U,tt,W)}}}else if(z.visible){let B=y(S,z,b,M);S.onBeforeShadow(n,S,w,A,U,B,null),n.renderBufferDirect(A,null,U,B,S,null),S.onAfterShadow(n,S,w,A,U,B,null)}}let I=S.children;for(let U=0,z=I.length;U<z;U++)_(I[U],w,A,b,M)}function T(S){S.target.removeEventListener("dispose",T);for(let A in c){let b=c[A],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var y1={[El]:Al,[Rl]:Pl,[Cl]:Ll,[As]:Il,[Al]:El,[Pl]:Rl,[Ll]:Cl,[Il]:As};function _1(n,t){function e(){let H=!1,vt=new we,Q=null,nt=new we(0,0,0,0);return{setMask:function(Et){Q!==Et&&!H&&(n.colorMask(Et,Et,Et,Et),Q=Et)},setLocked:function(Et){H=Et},setClear:function(Et,St,qt,_e,He){He===!0&&(Et*=_e,St*=_e,qt*=_e),vt.set(Et,St,qt,_e),nt.equals(vt)===!1&&(n.clearColor(Et,St,qt,_e),nt.copy(vt))},reset:function(){H=!1,Q=null,nt.set(-1,0,0,0)}}}function i(){let H=!1,vt=!1,Q=null,nt=null,Et=null;return{setReversed:function(St){if(vt!==St){let qt=t.get("EXT_clip_control");vt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let _e=Et;Et=null,this.setClear(_e)}vt=St},getReversed:function(){return vt},setTest:function(St){St?rt(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(St){Q!==St&&!H&&(n.depthMask(St),Q=St)},setFunc:function(St){if(vt&&(St=y1[St]),nt!==St){switch(St){case El:n.depthFunc(n.NEVER);break;case Al:n.depthFunc(n.ALWAYS);break;case Rl:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case Cl:n.depthFunc(n.EQUAL);break;case Il:n.depthFunc(n.GEQUAL);break;case Pl:n.depthFunc(n.GREATER);break;case Ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=St}},setLocked:function(St){H=St},setClear:function(St){Et!==St&&(vt&&(St=1-St),n.clearDepth(St),Et=St)},reset:function(){H=!1,Q=null,nt=null,Et=null,vt=!1}}}function s(){let H=!1,vt=null,Q=null,nt=null,Et=null,St=null,qt=null,_e=null,He=null;return{setTest:function(he){H||(he?rt(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(he){vt!==he&&!H&&(n.stencilMask(he),vt=he)},setFunc:function(he,Mn,Hn){(Q!==he||nt!==Mn||Et!==Hn)&&(n.stencilFunc(he,Mn,Hn),Q=he,nt=Mn,Et=Hn)},setOp:function(he,Mn,Hn){(St!==he||qt!==Mn||_e!==Hn)&&(n.stencilOp(he,Mn,Hn),St=he,qt=Mn,_e=Hn)},setLocked:function(he){H=he},setClear:function(he){He!==he&&(n.clearStencil(he),He=he)},reset:function(){H=!1,vt=null,Q=null,nt=null,Et=null,St=null,qt=null,_e=null,He=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,g=!1,m=null,x=null,v=null,y=null,_=null,T=null,S=null,w=new Nt(0,0,0),A=0,b=!1,M=null,E=null,I=null,U=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=j>=2);let L=null,tt={},et=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),dt=new we().fromArray(et),q=new we().fromArray(it);function Y(H,vt,Q,nt){let Et=new Uint8Array(4),St=n.createTexture();n.bindTexture(H,St),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<Q;qt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(vt+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return St}let ht={};ht[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(As),ot(!1),pt(Gh),rt(n.CULL_FACE),D(gi);function rt(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Ct(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function wt(H,vt){return u[H]!==vt?(n.bindFramebuffer(H,vt),u[H]=vt,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function Dt(H,vt){let Q=d,nt=!1;if(H){Q=f.get(vt),Q===void 0&&(Q=[],f.set(vt,Q));let Et=H.textures;if(Q.length!==Et.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let St=0,qt=Et.length;St<qt;St++)Q[St]=n.COLOR_ATTACHMENT0+St;Q.length=Et.length,nt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,nt=!0);nt&&n.drawBuffers(Q)}function Wt(H){return p!==H?(n.useProgram(H),p=H,!0):!1}let Z={[Ni]:n.FUNC_ADD,[Dd]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};Z[Nd]=n.MIN,Z[Fd]=n.MAX;let at={[Od]:n.ZERO,[Bd]:n.ONE,[kd]:n.SRC_COLOR,[wl]:n.SRC_ALPHA,[qd]:n.SRC_ALPHA_SATURATE,[Wd]:n.DST_COLOR,[Vd]:n.DST_ALPHA,[Hd]:n.ONE_MINUS_SRC_COLOR,[Tl]:n.ONE_MINUS_SRC_ALPHA,[Xd]:n.ONE_MINUS_DST_COLOR,[Gd]:n.ONE_MINUS_DST_ALPHA,[Yd]:n.CONSTANT_COLOR,[Zd]:n.ONE_MINUS_CONSTANT_COLOR,[$d]:n.CONSTANT_ALPHA,[Kd]:n.ONE_MINUS_CONSTANT_ALPHA};function D(H,vt,Q,nt,Et,St,qt,_e,He,he){if(H===gi){g===!0&&(Ct(n.BLEND),g=!1);return}if(g===!1&&(rt(n.BLEND),g=!0),H!==Ud){if(H!==m||he!==b){if((x!==Ni||_!==Ni)&&(n.blendEquation(n.FUNC_ADD),x=Ni,_=Ni),he)switch(H){case Ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wh:n.blendFunc(n.ONE,n.ONE);break;case Xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,y=null,T=null,S=null,w.set(0,0,0),A=0,m=H,b=he}return}Et=Et||vt,St=St||Q,qt=qt||nt,(vt!==x||Et!==_)&&(n.blendEquationSeparate(Z[vt],Z[Et]),x=vt,_=Et),(Q!==v||nt!==y||St!==T||qt!==S)&&(n.blendFuncSeparate(at[Q],at[nt],at[St],at[qt]),v=Q,y=nt,T=St,S=qt),(_e.equals(w)===!1||He!==A)&&(n.blendColor(_e.r,_e.g,_e.b,He),w.copy(_e),A=He),m=H,b=!1}function It(H,vt){H.side===me?Ct(n.CULL_FACE):rt(n.CULL_FACE);let Q=H.side===We;vt&&(Q=!Q),ot(Q),H.blending===Ss&&H.transparent===!1?D(gi):D(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let nt=H.stencilWrite;a.setTest(nt),nt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),zt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(H){M!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),M=H)}function pt(H){H!==Id?(rt(n.CULL_FACE),H!==E&&(H===Gh?n.cullFace(n.BACK):H===Pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),E=H}function ct(H){H!==I&&(k&&n.lineWidth(H),I=H)}function zt(H,vt,Q){H?(rt(n.POLYGON_OFFSET_FILL),(U!==vt||z!==Q)&&(n.polygonOffset(vt,Q),U=vt,z=Q)):Ct(n.POLYGON_OFFSET_FILL)}function Tt(H){H?rt(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function P(H){H===void 0&&(H=n.TEXTURE0+B-1),L!==H&&(n.activeTexture(H),L=H)}function R(H,vt,Q){Q===void 0&&(L===null?Q=n.TEXTURE0+B-1:Q=L);let nt=tt[Q];nt===void 0&&(nt={type:void 0,texture:void 0},tt[Q]=nt),(nt.type!==H||nt.texture!==vt)&&(L!==Q&&(n.activeTexture(Q),L=Q),n.bindTexture(H,vt||ht[H]),nt.type=H,nt.texture=vt)}function X(){let H=tt[L];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function O(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function N(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Gt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(H){dt.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),dt.copy(H))}function bt(H){q.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),q.copy(H))}function Xt(H,vt){let Q=c.get(vt);Q===void 0&&(Q=new WeakMap,c.set(vt,Q));let nt=Q.get(H);nt===void 0&&(nt=n.getUniformBlockIndex(vt,H.name),Q.set(H,nt))}function Zt(H,vt){let nt=c.get(vt).get(H);l.get(vt)!==nt&&(n.uniformBlockBinding(vt,nt,H.__bindingPointIndex),l.set(vt,nt))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},L=null,tt={},u={},f=new WeakMap,d=[],p=null,g=!1,m=null,x=null,v=null,y=null,_=null,T=null,S=null,w=new Nt(0,0,0),A=0,b=!1,M=null,E=null,I=null,U=null,z=null,dt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Ct,bindFramebuffer:wt,drawBuffers:Dt,useProgram:Wt,setBlending:D,setMaterial:It,setFlipSided:ot,setCullFace:pt,setLineWidth:ct,setPolygonOffset:zt,setScissorTest:Tt,activeTexture:P,bindTexture:R,unbindTexture:X,compressedTexImage2D:O,compressedTexImage3D:N,texImage2D:mt,texImage3D:Pt,updateUBOMapping:Xt,uniformBlockBinding:Zt,texStorage2D:Gt,texStorage3D:st,texSubImage2D:J,texSubImage3D:Mt,compressedTexSubImage2D:lt,compressedTexSubImage3D:xt,scissor:Lt,viewport:bt,reset:Qt}}function Gu(n,t,e,i){let s=M1(i);switch(e){case af:return n*t;case cf:return n*t;case hf:return n*t*2;case qc:return n*t/s.components*s.byteLength;case Yc:return n*t/s.components*s.byteLength;case uf:return n*t*2/s.components*s.byteLength;case Zc:return n*t*2/s.components*s.byteLength;case lf:return n*t*3/s.components*s.byteLength;case En:return n*t*4/s.components*s.byteLength;case $c:return n*t*4/s.components*s.byteLength;case Po:case Lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Ol:return Math.max(n,16)*Math.max(t,8)/4;case zl:case Fl:return Math.max(n,8)*Math.max(t,8)/2;case Bl:case kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zo:case nc:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ff:case sc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case rc:case oc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function M1(n){switch(n){case jn:case sf:return{byteLength:1,components:1};case xr:case rf:case Ar:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case Hi:case Gc:case Dn:return{byteLength:4,components:1};case of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function b1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,R){return d?new OffscreenCanvas(P,R):Oo("canvas")}function g(P,R,X){let O=1,N=Tt(P);if((N.width>X||N.height>X)&&(O=X/Math.max(N.width,N.height)),O<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor(O*N.width),Mt=Math.floor(O*N.height);u===void 0&&(u=p(J,Mt));let lt=R?p(J,Mt):u;return lt.width=J,lt.height=Mt,lt.getContext("2d").drawImage(P,0,0,J,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+J+"x"+Mt+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),P;return P}function m(P){return P.generateMipmaps}function x(P){n.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,R,X,O,N=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=R;if(R===n.RED&&(X===n.FLOAT&&(J=n.R32F),X===n.HALF_FLOAT&&(J=n.R16F),X===n.UNSIGNED_BYTE&&(J=n.R8)),R===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.R8UI),X===n.UNSIGNED_SHORT&&(J=n.R16UI),X===n.UNSIGNED_INT&&(J=n.R32UI),X===n.BYTE&&(J=n.R8I),X===n.SHORT&&(J=n.R16I),X===n.INT&&(J=n.R32I)),R===n.RG&&(X===n.FLOAT&&(J=n.RG32F),X===n.HALF_FLOAT&&(J=n.RG16F),X===n.UNSIGNED_BYTE&&(J=n.RG8)),R===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RG8UI),X===n.UNSIGNED_SHORT&&(J=n.RG16UI),X===n.UNSIGNED_INT&&(J=n.RG32UI),X===n.BYTE&&(J=n.RG8I),X===n.SHORT&&(J=n.RG16I),X===n.INT&&(J=n.RG32I)),R===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RGB8UI),X===n.UNSIGNED_SHORT&&(J=n.RGB16UI),X===n.UNSIGNED_INT&&(J=n.RGB32UI),X===n.BYTE&&(J=n.RGB8I),X===n.SHORT&&(J=n.RGB16I),X===n.INT&&(J=n.RGB32I)),R===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),X===n.UNSIGNED_INT&&(J=n.RGBA32UI),X===n.BYTE&&(J=n.RGBA8I),X===n.SHORT&&(J=n.RGBA16I),X===n.INT&&(J=n.RGBA32I)),R===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),R===n.RGBA){let Mt=N?_a:ne.getTransfer(O);X===n.FLOAT&&(J=n.RGBA32F),X===n.HALF_FLOAT&&(J=n.RGBA16F),X===n.UNSIGNED_BYTE&&(J=Mt===fe?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(P,R){let X;return P?R===null||R===Hi||R===Is?X=n.DEPTH24_STENCIL8:R===Dn?X=n.DEPTH32F_STENCIL8:R===xr&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Hi||R===Is?X=n.DEPTH_COMPONENT24:R===Dn?X=n.DEPTH_COMPONENT32F:R===xr&&(X=n.DEPTH_COMPONENT16),X}function T(P,R){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==on&&P.minFilter!==$e?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function S(P){let R=P.target;R.removeEventListener("dispose",S),A(R),R.isVideoTexture&&h.delete(R)}function w(P){let R=P.target;R.removeEventListener("dispose",w),M(R)}function A(P){let R=i.get(P);if(R.__webglInit===void 0)return;let X=P.source,O=f.get(X);if(O){let N=O[R.__cacheKey];N.usedTimes--,N.usedTimes===0&&b(P),Object.keys(O).length===0&&f.delete(X)}i.remove(P)}function b(P){let R=i.get(P);n.deleteTexture(R.__webglTexture);let X=P.source,O=f.get(X);delete O[R.__cacheKey],o.memory.textures--}function M(P){let R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(R.__webglFramebuffer[O]))for(let N=0;N<R.__webglFramebuffer[O].length;N++)n.deleteFramebuffer(R.__webglFramebuffer[O][N]);else n.deleteFramebuffer(R.__webglFramebuffer[O]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[O])}else{if(Array.isArray(R.__webglFramebuffer))for(let O=0;O<R.__webglFramebuffer.length;O++)n.deleteFramebuffer(R.__webglFramebuffer[O]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let O=0;O<R.__webglColorRenderbuffer.length;O++)R.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[O]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let X=P.textures;for(let O=0,N=X.length;O<N;O++){let J=i.get(X[O]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(X[O])}i.remove(P)}let E=0;function I(){E=0}function U(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function z(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function B(P,R){let X=i.get(P);if(P.isVideoTexture&&ct(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let O=P.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,P,R);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+R)}function k(P,R){let X=i.get(P);if(P.version>0&&X.__version!==P.version){q(X,P,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+R)}function j(P,R){let X=i.get(P);if(P.version>0&&X.__version!==P.version){q(X,P,R);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+R)}function W(P,R){let X=i.get(P);if(P.version>0&&X.__version!==P.version){Y(X,P,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+R)}let L={[gr]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Dl]:n.MIRRORED_REPEAT},tt={[on]:n.NEAREST,[op]:n.NEAREST_MIPMAP_NEAREST,[no]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[Xa]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},et={[hp]:n.NEVER,[gp]:n.ALWAYS,[up]:n.LESS,[df]:n.LEQUAL,[fp]:n.EQUAL,[mp]:n.GEQUAL,[dp]:n.GREATER,[pp]:n.NOTEQUAL};function it(P,R){if(R.type===Dn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===$e||R.magFilter===Xa||R.magFilter===no||R.magFilter===ki||R.minFilter===$e||R.minFilter===Xa||R.minFilter===no||R.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,L[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,L[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,L[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,tt[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,tt[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,et[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===on||R.minFilter!==no&&R.minFilter!==ki||R.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function dt(P,R){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",S));let O=R.source,N=f.get(O);N===void 0&&(N={},f.set(O,N));let J=z(R);if(J!==P.__cacheKey){N[J]===void 0&&(N[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),N[J].usedTimes++;let Mt=N[P.__cacheKey];Mt!==void 0&&(N[P.__cacheKey].usedTimes--,Mt.usedTimes===0&&b(R)),P.__cacheKey=J,P.__webglTexture=N[J].texture}return X}function q(P,R,X){let O=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(O=n.TEXTURE_3D);let N=dt(P,R),J=R.source;e.bindTexture(O,P.__webglTexture,n.TEXTURE0+X);let Mt=i.get(J);if(J.version!==Mt.__version||N===!0){e.activeTexture(n.TEXTURE0+X);let lt=ne.getPrimaries(ne.workingColorSpace),xt=R.colorSpace===mi?null:ne.getPrimaries(R.colorSpace),Gt=R.colorSpace===mi||lt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let st=g(R.image,!1,s.maxTextureSize);st=zt(R,st);let mt=r.convert(R.format,R.colorSpace),Pt=r.convert(R.type),Lt=y(R.internalFormat,mt,Pt,R.colorSpace,R.isVideoTexture);it(O,R);let bt,Xt=R.mipmaps,Zt=R.isVideoTexture!==!0,Qt=Mt.__version===void 0||N===!0,H=J.dataReady,vt=T(R,st);if(R.isDepthTexture)Lt=_(R.format===Ps,R.type),Qt&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,Lt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Lt,st.width,st.height,0,mt,Pt,null));else if(R.isDataTexture)if(Xt.length>0){Zt&&Qt&&e.texStorage2D(n.TEXTURE_2D,vt,Lt,Xt[0].width,Xt[0].height);for(let Q=0,nt=Xt.length;Q<nt;Q++)bt=Xt[Q],Zt?H&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,bt.width,bt.height,mt,Pt,bt.data):e.texImage2D(n.TEXTURE_2D,Q,Lt,bt.width,bt.height,0,mt,Pt,bt.data);R.generateMipmaps=!1}else Zt?(Qt&&e.texStorage2D(n.TEXTURE_2D,vt,Lt,st.width,st.height),H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,mt,Pt,st.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,st.width,st.height,0,mt,Pt,st.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Zt&&Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Lt,Xt[0].width,Xt[0].height,st.depth);for(let Q=0,nt=Xt.length;Q<nt;Q++)if(bt=Xt[Q],R.format!==En)if(mt!==null)if(Zt){if(H)if(R.layerUpdates.size>0){let Et=Gu(bt.width,bt.height,R.format,R.type);for(let St of R.layerUpdates){let qt=bt.data.subarray(St*Et/bt.data.BYTES_PER_ELEMENT,(St+1)*Et/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,St,bt.width,bt.height,1,mt,qt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,bt.width,bt.height,st.depth,mt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Lt,bt.width,bt.height,st.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,bt.width,bt.height,st.depth,mt,Pt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,Lt,bt.width,bt.height,st.depth,0,mt,Pt,bt.data)}else{Zt&&Qt&&e.texStorage2D(n.TEXTURE_2D,vt,Lt,Xt[0].width,Xt[0].height);for(let Q=0,nt=Xt.length;Q<nt;Q++)bt=Xt[Q],R.format!==En?mt!==null?Zt?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,bt.width,bt.height,mt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,Lt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?H&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,bt.width,bt.height,mt,Pt,bt.data):e.texImage2D(n.TEXTURE_2D,Q,Lt,bt.width,bt.height,0,mt,Pt,bt.data)}else if(R.isDataArrayTexture)if(Zt){if(Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Lt,st.width,st.height,st.depth),H)if(R.layerUpdates.size>0){let Q=Gu(st.width,st.height,R.format,R.type);for(let nt of R.layerUpdates){let Et=st.data.subarray(nt*Q/st.data.BYTES_PER_ELEMENT,(nt+1)*Q/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,st.width,st.height,1,mt,Pt,Et)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,mt,Pt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,st.width,st.height,st.depth,0,mt,Pt,st.data);else if(R.isData3DTexture)Zt?(Qt&&e.texStorage3D(n.TEXTURE_3D,vt,Lt,st.width,st.height,st.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,mt,Pt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,st.width,st.height,st.depth,0,mt,Pt,st.data);else if(R.isFramebufferTexture){if(Qt)if(Zt)e.texStorage2D(n.TEXTURE_2D,vt,Lt,st.width,st.height);else{let Q=st.width,nt=st.height;for(let Et=0;Et<vt;Et++)e.texImage2D(n.TEXTURE_2D,Et,Lt,Q,nt,0,mt,Pt,null),Q>>=1,nt>>=1}}else if(Xt.length>0){if(Zt&&Qt){let Q=Tt(Xt[0]);e.texStorage2D(n.TEXTURE_2D,vt,Lt,Q.width,Q.height)}for(let Q=0,nt=Xt.length;Q<nt;Q++)bt=Xt[Q],Zt?H&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,mt,Pt,bt):e.texImage2D(n.TEXTURE_2D,Q,Lt,mt,Pt,bt);R.generateMipmaps=!1}else if(Zt){if(Qt){let Q=Tt(st);e.texStorage2D(n.TEXTURE_2D,vt,Lt,Q.width,Q.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Pt,st)}else e.texImage2D(n.TEXTURE_2D,0,Lt,mt,Pt,st);m(R)&&x(O),Mt.__version=J.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Y(P,R,X){if(R.image.length!==6)return;let O=dt(P,R),N=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+X);let J=i.get(N);if(N.version!==J.__version||O===!0){e.activeTexture(n.TEXTURE0+X);let Mt=ne.getPrimaries(ne.workingColorSpace),lt=R.colorSpace===mi?null:ne.getPrimaries(R.colorSpace),xt=R.colorSpace===mi||Mt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Gt=R.isCompressedTexture||R.image[0].isCompressedTexture,st=R.image[0]&&R.image[0].isDataTexture,mt=[];for(let nt=0;nt<6;nt++)!Gt&&!st?mt[nt]=g(R.image[nt],!0,s.maxCubemapSize):mt[nt]=st?R.image[nt].image:R.image[nt],mt[nt]=zt(R,mt[nt]);let Pt=mt[0],Lt=r.convert(R.format,R.colorSpace),bt=r.convert(R.type),Xt=y(R.internalFormat,Lt,bt,R.colorSpace),Zt=R.isVideoTexture!==!0,Qt=J.__version===void 0||O===!0,H=N.dataReady,vt=T(R,Pt);it(n.TEXTURE_CUBE_MAP,R);let Q;if(Gt){Zt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Xt,Pt.width,Pt.height);for(let nt=0;nt<6;nt++){Q=mt[nt].mipmaps;for(let Et=0;Et<Q.length;Et++){let St=Q[Et];R.format!==En?Lt!==null?Zt?H&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,0,0,St.width,St.height,Lt,St.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,Xt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,0,0,St.width,St.height,Lt,bt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,Xt,St.width,St.height,0,Lt,bt,St.data)}}}else{if(Q=R.mipmaps,Zt&&Qt){Q.length>0&&vt++;let nt=Tt(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Xt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(st){Zt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,mt[nt].width,mt[nt].height,Lt,bt,mt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Xt,mt[nt].width,mt[nt].height,0,Lt,bt,mt[nt].data);for(let Et=0;Et<Q.length;Et++){let qt=Q[Et].image[nt].image;Zt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,0,0,qt.width,qt.height,Lt,bt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,Xt,qt.width,qt.height,0,Lt,bt,qt.data)}}else{Zt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Lt,bt,mt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Xt,Lt,bt,mt[nt]);for(let Et=0;Et<Q.length;Et++){let St=Q[Et];Zt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,0,0,Lt,bt,St.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,Xt,Lt,bt,St.image[nt])}}}m(R)&&x(n.TEXTURE_CUBE_MAP),J.__version=N.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function ht(P,R,X,O,N,J){let Mt=r.convert(X.format,X.colorSpace),lt=r.convert(X.type),xt=y(X.internalFormat,Mt,lt,X.colorSpace),Gt=i.get(R),st=i.get(X);if(st.__renderTarget=R,!Gt.__hasExternalTextures){let mt=Math.max(1,R.width>>J),Pt=Math.max(1,R.height>>J);N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?e.texImage3D(N,J,xt,mt,Pt,R.depth,0,Mt,lt,null):e.texImage2D(N,J,xt,mt,Pt,0,Mt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,N,st.__webglTexture,0,ot(R)):(N===n.TEXTURE_2D||N>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,N,st.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(P,R,X){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){let O=R.depthTexture,N=O&&O.isDepthTexture?O.type:null,J=_(R.stencilBuffer,N),Mt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=ot(R);pt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,J,R.width,R.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,J,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,J,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,P)}else{let O=R.textures;for(let N=0;N<O.length;N++){let J=O[N],Mt=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),xt=y(J.internalFormat,Mt,lt,J.colorSpace),Gt=ot(R);X&&pt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,xt,R.width,R.height):pt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt,xt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,xt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(R.depthTexture);O.__renderTarget=R,(!O.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),B(R.depthTexture,0);let N=O.__webglTexture,J=ot(R);if(R.depthTexture.format===ws)pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,N,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,N,0);else if(R.depthTexture.format===Ps)pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,N,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,N,0);else throw new Error("Unknown depthTexture format")}function wt(P){let R=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let O=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),O){let N=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,O.removeEventListener("dispose",N)};O.addEventListener("dispose",N),R.__depthDisposeCallback=N}R.__boundDepthTexture=O}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ct(R.__webglFramebuffer,P)}else if(X){R.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[O]),R.__webglDepthbuffer[O]===void 0)R.__webglDepthbuffer[O]=n.createRenderbuffer(),rt(R.__webglDepthbuffer[O],P,!1);else{let N=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,N,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),rt(R.__webglDepthbuffer,P,!1);else{let O=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,N),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,N)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(P,R,X){let O=i.get(P);R!==void 0&&ht(O.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&wt(P)}function Wt(P){let R=P.texture,X=i.get(P),O=i.get(R);P.addEventListener("dispose",w);let N=P.textures,J=P.isWebGLCubeRenderTarget===!0,Mt=N.length>1;if(Mt||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=R.version,o.memory.textures++),J){X.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[lt]=[];for(let xt=0;xt<R.mipmaps.length;xt++)X.__webglFramebuffer[lt][xt]=n.createFramebuffer()}else X.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let lt=0;lt<R.mipmaps.length;lt++)X.__webglFramebuffer[lt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let lt=0,xt=N.length;lt<xt;lt++){let Gt=i.get(N[lt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&pt(P)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let lt=0;lt<N.length;lt++){let xt=N[lt];X.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[lt]);let Gt=r.convert(xt.format,xt.colorSpace),st=r.convert(xt.type),mt=y(xt.internalFormat,Gt,st,xt.colorSpace,P.isXRRenderTarget===!0),Pt=ot(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,mt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,X.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),it(n.TEXTURE_CUBE_MAP,R);for(let lt=0;lt<6;lt++)if(R.mipmaps&&R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)ht(X.__webglFramebuffer[lt][xt],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt);else ht(X.__webglFramebuffer[lt],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(R)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let lt=0,xt=N.length;lt<xt;lt++){let Gt=N[lt],st=i.get(Gt);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),it(n.TEXTURE_2D,Gt),ht(X.__webglFramebuffer,P,Gt,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,0),m(Gt)&&x(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,O.__webglTexture),it(lt,R),R.mipmaps&&R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)ht(X.__webglFramebuffer[xt],P,R,n.COLOR_ATTACHMENT0,lt,xt);else ht(X.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,lt,0);m(R)&&x(lt),e.unbindTexture()}P.depthBuffer&&wt(P)}function Z(P){let R=P.textures;for(let X=0,O=R.length;X<O;X++){let N=R[X];if(m(N)){let J=v(P),Mt=i.get(N).__webglTexture;e.bindTexture(J,Mt),x(J),e.unbindTexture()}}}let at=[],D=[];function It(P){if(P.samples>0){if(pt(P)===!1){let R=P.textures,X=P.width,O=P.height,N=n.COLOR_BUFFER_BIT,J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(P),lt=R.length>1;if(lt)for(let xt=0;xt<R.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<R.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(N|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(N|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let Gt=i.get(R[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,X,O,0,0,X,O,N,n.NEAREST),l===!0&&(at.length=0,D.length=0,at.push(n.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(at.push(J),D.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let xt=0;xt<R.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let Gt=i.get(R[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ot(P){return Math.min(s.maxSamples,P.samples)}function pt(P){let R=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ct(P){let R=o.render.frame;h.get(P)!==R&&(h.set(P,R),P.update())}function zt(P,R){let X=P.colorSpace,O=P.format,N=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Bs&&X!==mi&&(ne.getTransfer(X)===fe?(O!==En||N!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function Tt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Dt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=pt}function S1(n,t){function e(i,s=mi){let r,o=ne.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===Wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===of)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sf)return n.BYTE;if(i===rf)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===Gc)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===Ar)return n.HALF_FLOAT;if(i===af)return n.ALPHA;if(i===lf)return n.RGB;if(i===En)return n.RGBA;if(i===cf)return n.LUMINANCE;if(i===hf)return n.LUMINANCE_ALPHA;if(i===ws)return n.DEPTH_COMPONENT;if(i===Ps)return n.DEPTH_STENCIL;if(i===qc)return n.RED;if(i===Yc)return n.RED_INTEGER;if(i===uf)return n.RG;if(i===Zc)return n.RG_INTEGER;if(i===$c)return n.RGBA_INTEGER;if(i===Po||i===Lo||i===Uo||i===Do)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zl||i===Nl||i===Fl||i===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bl||i===kl||i===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bl||i===kl)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===$l||i===Kl||i===Jl||i===jl||i===Ql||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$l)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ql)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zo||i===nc||i===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zo)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ff||i===sc||i===rc||i===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Mc=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ce=class extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}},w1={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pn({vertexShader:T1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Ie(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends yi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,g=new bc,m=e.getContextAttributes(),x=null,v=null,y=[],_=[],T=new ft,S=null,w=new Ze;w.viewport=new we;let A=new Ze;A.viewport=new we;let b=[w,A],M=new Mc,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Y=y[q];return Y===void 0&&(Y=new fr,y[q]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(q){let Y=y[q];return Y===void 0&&(Y=new fr,y[q]=Y),Y.getGripSpace()},this.getHand=function(q){let Y=y[q];return Y===void 0&&(Y=new fr,y[q]=Y),Y.getHandSpace()};function U(q){let Y=_.indexOf(q.inputSource);if(Y===-1)return;let ht=y[Y];ht!==void 0&&(ht.update(q.inputSource,q.frame,c||o),ht.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let q=0;q<y.length;q++){let Y=_[q];Y!==null&&(_[q]=null,y[q].disconnect(Y))}E=null,I=null,g.reset(),t.setRenderTarget(x),d=null,f=null,u=null,s=null,v=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Qn(d.framebufferWidth,d.framebufferHeight,{format:En,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,ht=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=m.stencil?Ps:ws,ht=m.stencil?Is:Hi);let Ct={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Qn(f.textureWidth,f.textureHeight,{format:En,type:jn,depthTexture:new $o(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(q){for(let Y=0;Y<q.removed.length;Y++){let ht=q.removed[Y],rt=_.indexOf(ht);rt>=0&&(_[rt]=null,y[rt].disconnect(ht))}for(let Y=0;Y<q.added.length;Y++){let ht=q.added[Y],rt=_.indexOf(ht);if(rt===-1){for(let wt=0;wt<y.length;wt++)if(wt>=_.length){_.push(ht),rt=wt;break}else if(_[wt]===null){_[wt]=ht,rt=wt;break}if(rt===-1)break}let Ct=y[rt];Ct&&Ct.connect(ht)}}let k=new F,j=new F;function W(q,Y,ht){k.setFromMatrixPosition(Y.matrixWorld),j.setFromMatrixPosition(ht.matrixWorld);let rt=k.distanceTo(j),Ct=Y.projectionMatrix.elements,wt=ht.projectionMatrix.elements,Dt=Ct[14]/(Ct[10]-1),Wt=Ct[14]/(Ct[10]+1),Z=(Ct[9]+1)/Ct[5],at=(Ct[9]-1)/Ct[5],D=(Ct[8]-1)/Ct[0],It=(wt[8]+1)/wt[0],ot=Dt*D,pt=Dt*It,ct=rt/(-D+It),zt=ct*-D;if(Y.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(zt),q.translateZ(ct),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ct[10]===-1)q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Tt=Dt+ct,P=Wt+ct,R=ot-zt,X=pt+(rt-zt),O=Z*Wt/P*Tt,N=at*Wt/P*Tt;q.projectionMatrix.makePerspective(R,X,O,N,Tt,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function L(q,Y){Y===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Y.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Y=q.near,ht=q.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),M.near=A.near=w.near=Y,M.far=A.far=w.far=ht,(E!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,I=M.far),w.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,M.layers.mask=w.layers.mask|A.layers.mask;let rt=q.parent,Ct=M.cameras;L(M,rt);for(let wt=0;wt<Ct.length;wt++)L(Ct[wt],rt);Ct.length===2?W(M,w,A):M.projectionMatrix.copy(w.projectionMatrix),tt(q,M,rt)};function tt(q,Y,ht){ht===null?q.matrix.copy(Y.matrixWorld):(q.matrix.copy(ht.matrixWorld),q.matrix.invert(),q.matrix.multiply(Y.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=vr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let et=null;function it(q,Y){if(h=Y.getViewerPose(c||o),p=Y,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let rt=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let wt=0;wt<ht.length;wt++){let Dt=ht[wt],Wt=null;if(d!==null)Wt=d.getViewport(Dt);else{let at=u.getViewSubImage(f,Dt);Wt=at.viewport,wt===0&&(t.setRenderTargetTextures(v,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(v))}let Z=b[wt];Z===void 0&&(Z=new Ze,Z.layers.enable(wt),Z.viewport=new we,b[wt]=Z),Z.matrix.fromArray(Dt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Dt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),wt===0&&(M.matrix.copy(Z.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push(Z)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let wt=u.getDepthInformation(ht[0]);wt&&wt.isValid&&wt.texture&&g.init(t,wt,s.renderState)}}for(let ht=0;ht<y.length;ht++){let rt=_[ht],Ct=y[ht];rt!==null&&Ct!==void 0&&Ct.update(rt,Y,c||o)}et&&et(q,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),p=null}let dt=new xf;dt.setAnimationLoop(it),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}},Di=new dn,A1=new se;function R1(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,gf(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,y,_){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(m,x):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,y):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===We&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===We&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Di.copy(_),Di.x*=-1,Di.y*=-1,Di.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(Di)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,v){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===We&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(p(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let T=y.program;i.updateUBOMapping(v,T);let S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let y=u();v.__bindingPointIndex=y;let _=n.createBuffer(),T=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,w=_.length;S<w;S++){let A=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,M=A.length;b<M;b++){let E=A[b];if(d(E,S,b,T)===!0){let I=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],z=0;for(let B=0;B<U.length;B++){let k=U[B],j=g(k);typeof k=="number"||typeof k=="boolean"?(E.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,I+z,E.__data)):k.isMatrix3?(E.__data[0]=k.elements[0],E.__data[1]=k.elements[1],E.__data[2]=k.elements[2],E.__data[3]=0,E.__data[4]=k.elements[3],E.__data[5]=k.elements[4],E.__data[6]=k.elements[5],E.__data[7]=0,E.__data[8]=k.elements[6],E.__data[9]=k.elements[7],E.__data[10]=k.elements[8],E.__data[11]=0):(k.toArray(E.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,y,_,T){let S=v.value,w=y+"_"+_;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{let A=T[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[w]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(v){let y=v.uniforms,_=0,T=16;for(let w=0,A=y.length;w<A;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,E=b.length;M<E;M++){let I=b[M],U=Array.isArray(I.value)?I.value:[I.value];for(let z=0,B=U.length;z<B;z++){let k=U[z],j=g(k),W=_%T,L=W%j.boundary,tt=W+L;_+=L,tt!==0&&T-tt<j.storage&&(_+=T-tt),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=j.storage}}}let S=_%T;return S>0&&(_+=T-S),v.__size=_,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:x}}var Ko=class{constructor(t={}){let{canvas:e=Up(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),g=new Int32Array(4),m=null,x=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this.toneMapping=xi,this.toneMappingExposure=1;let _=this,T=!1,S=0,w=0,A=null,b=-1,M=null,E=new we,I=new we,U=null,z=new Nt(0),B=0,k=e.width,j=e.height,W=1,L=null,tt=null,et=new we(0,0,k,j),it=new we(0,0,k,j),dt=!1,q=new yr,Y=!1,ht=!1,rt=new se,Ct=new se,wt=new F,Dt=new we,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function at(){return A===null?W:1}let D=i;function It(C,V){return e.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",St,!1),D===null){let V="webgl2";if(D=It(V,C),D===null)throw It(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ot,pt,ct,zt,Tt,P,R,X,O,N,J,Mt,lt,xt,Gt,st,mt,Pt,Lt,bt,Xt,Zt,Qt,H;function vt(){ot=new Xg(D),ot.init(),Zt=new S1(D,ot),pt=new Bg(D,ot,t,Zt),ct=new _1(D,ot),pt.reverseDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),zt=new Zg(D),Tt=new a1,P=new b1(D,ot,ct,Tt,pt,Zt,zt),R=new Hg(_),X=new Wg(_),O=new e0(D),Qt=new Fg(D,O),N=new qg(D,O,zt,Qt),J=new Kg(D,N,O,zt),Lt=new $g(D,pt,P),st=new kg(Tt),Mt=new o1(_,R,X,ot,pt,Qt,st),lt=new R1(_,Tt),xt=new c1,Gt=new m1(ot),Pt=new Ng(_,R,X,ct,J,d,l),mt=new v1(_,J,pt),H=new C1(D,zt,pt,ct),bt=new Og(D,ot,zt),Xt=new Yg(D,ot,zt),zt.programs=Mt.programs,_.capabilities=pt,_.extensions=ot,_.properties=Tt,_.renderLists=xt,_.shadowMap=mt,_.state=ct,_.info=zt}vt();let Q=new Sc(_,D);this.xr=Q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=ot.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ot.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(k,j,!1))},this.getSize=function(C){return C.set(k,j)},this.setSize=function(C,V,$=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,j=V,e.width=Math.floor(C*W),e.height=Math.floor(V*W),$===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(k*W,j*W).floor()},this.setDrawingBufferSize=function(C,V,$){k=C,j=V,W=$,e.width=Math.floor(C*$),e.height=Math.floor(V*$),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(et)},this.setViewport=function(C,V,$,K){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,V,$,K),ct.viewport(E.copy(et).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(it)},this.setScissor=function(C,V,$,K){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,V,$,K),ct.scissor(I.copy(it).multiplyScalar(W).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(C){ct.setScissorTest(dt=C)},this.setOpaqueSort=function(C){L=C},this.setTransparentSort=function(C){tt=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(C=!0,V=!0,$=!0){let K=0;if(C){let G=!1;if(A!==null){let ut=A.texture.format;G=ut===$c||ut===Zc||ut===Yc}if(G){let ut=A.texture.type,Rt=ut===jn||ut===Hi||ut===xr||ut===Is||ut===Wc||ut===Xc,Ft=Pt.getClearColor(),Ot=Pt.getClearAlpha(),Yt=Ft.r,Kt=Ft.g,Bt=Ft.b;Rt?(p[0]=Yt,p[1]=Kt,p[2]=Bt,p[3]=Ot,D.clearBufferuiv(D.COLOR,0,p)):(g[0]=Yt,g[1]=Kt,g[2]=Bt,g[3]=Ot,D.clearBufferiv(D.COLOR,0,g))}else K|=D.COLOR_BUFFER_BIT}V&&(K|=D.DEPTH_BUFFER_BIT),$&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",St,!1),xt.dispose(),Gt.dispose(),Tt.dispose(),R.dispose(),X.dispose(),J.dispose(),Qt.dispose(),H.dispose(),Mt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",zh),Q.removeEventListener("sessionend",Nh),Ai.stop()};function nt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=zt.autoReset,V=mt.enabled,$=mt.autoUpdate,K=mt.needsUpdate,G=mt.type;vt(),zt.autoReset=C,mt.enabled=V,mt.autoUpdate=$,mt.needsUpdate=K,mt.type=G}function St(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function qt(C){let V=C.target;V.removeEventListener("dispose",qt),_e(V)}function _e(C){He(C),Tt.remove(C)}function He(C){let V=Tt.get(C).programs;V!==void 0&&(V.forEach(function($){Mt.releaseProgram($)}),C.isShaderMaterial&&Mt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,$,K,G,ut){V===null&&(V=Wt);let Rt=G.isMesh&&G.matrixWorld.determinant()<0,Ft=Ad(C,V,$,K,G);ct.setMaterial(K,Rt);let Ot=$.index,Yt=1;if(K.wireframe===!0){if(Ot=N.getWireframeAttribute($),Ot===void 0)return;Yt=2}let Kt=$.drawRange,Bt=$.attributes.position,ie=Kt.start*Yt,pe=(Kt.start+Kt.count)*Yt;ut!==null&&(ie=Math.max(ie,ut.start*Yt),pe=Math.min(pe,(ut.start+ut.count)*Yt)),Ot!==null?(ie=Math.max(ie,0),pe=Math.min(pe,Ot.count)):Bt!=null&&(ie=Math.max(ie,0),pe=Math.min(pe,Bt.count));let ge=pe-ie;if(ge<0||ge===1/0)return;Qt.setup(G,K,Ft,$,Ot);let Ke,ae=bt;if(Ot!==null&&(Ke=O.get(Ot),ae=Xt,ae.setIndex(Ke)),G.isMesh)K.wireframe===!0?(ct.setLineWidth(K.wireframeLinewidth*at()),ae.setMode(D.LINES)):ae.setMode(D.TRIANGLES);else if(G.isLine){let kt=K.linewidth;kt===void 0&&(kt=1),ct.setLineWidth(kt*at()),G.isLineSegments?ae.setMode(D.LINES):G.isLineLoop?ae.setMode(D.LINE_LOOP):ae.setMode(D.LINE_STRIP)}else G.isPoints?ae.setMode(D.POINTS):G.isSprite&&ae.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ae.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let kt=G._multiDrawStarts,Vn=G._multiDrawCounts,le=G._multiDrawCount,bn=Ot?O.get(Ot).bytesPerElement:1,ss=Tt.get(K).currentProgram.getUniforms();for(let nn=0;nn<le;nn++)ss.setValue(D,"_gl_DrawID",nn),ae.render(kt[nn]/bn,Vn[nn])}else if(G.isInstancedMesh)ae.renderInstances(ie,ge,G.count);else if($.isInstancedBufferGeometry){let kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Vn=Math.min($.instanceCount,kt);ae.renderInstances(ie,ge,Vn)}else ae.render(ie,ge)};function he(C,V,$){C.transparent===!0&&C.side===me&&C.forceSinglePass===!1?(C.side=We,C.needsUpdate=!0,eo(C,V,$),C.side=vi,C.needsUpdate=!0,eo(C,V,$),C.side=me):eo(C,V,$)}this.compile=function(C,V,$=null){$===null&&($=C),x=Gt.get($),x.init(V),y.push(x),$.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(x.pushLight(G),G.castShadow&&x.pushShadow(G))}),C!==$&&C.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(x.pushLight(G),G.castShadow&&x.pushShadow(G))}),x.setupLights();let K=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ut=G.material;if(ut)if(Array.isArray(ut))for(let Rt=0;Rt<ut.length;Rt++){let Ft=ut[Rt];he(Ft,$,G),K.add(Ft)}else he(ut,$,G),K.add(ut)}),y.pop(),x=null,K},this.compileAsync=function(C,V,$=null){let K=this.compile(C,V,$);return new Promise(G=>{function ut(){if(K.forEach(function(Rt){Tt.get(Rt).currentProgram.isReady()&&K.delete(Rt)}),K.size===0){G(C);return}setTimeout(ut,10)}ot.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Mn=null;function Hn(C){Mn&&Mn(C)}function zh(){Ai.stop()}function Nh(){Ai.start()}let Ai=new xf;Ai.setAnimationLoop(Hn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(C){Mn=C,Q.setAnimationLoop(C),C===null?Ai.stop():Ai.start()},Q.addEventListener("sessionstart",zh),Q.addEventListener("sessionend",Nh),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,V,A),x=Gt.get(C,y.length),x.init(V),y.push(x),Ct.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),q.setFromProjectionMatrix(Ct),ht=this.localClippingEnabled,Y=st.init(this.clippingPlanes,ht),m=xt.get(C,v.length),m.init(),v.push(m),Q.enabled===!0&&Q.isPresenting===!0){let ut=_.xr.getDepthSensingMesh();ut!==null&&Ga(ut,V,-1/0,_.sortObjects)}Ga(C,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(L,tt),Z=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Z&&Pt.addToRenderList(m,C),this.info.render.frame++,Y===!0&&st.beginShadows();let $=x.state.shadowsArray;mt.render($,C,V),Y===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,G=m.transmissive;if(x.setupLights(),V.isArrayCamera){let ut=V.cameras;if(G.length>0)for(let Rt=0,Ft=ut.length;Rt<Ft;Rt++){let Ot=ut[Rt];Oh(K,G,C,Ot)}Z&&Pt.render(C);for(let Rt=0,Ft=ut.length;Rt<Ft;Rt++){let Ot=ut[Rt];Fh(m,C,Ot,Ot.viewport)}}else G.length>0&&Oh(K,G,C,V),Z&&Pt.render(C),Fh(m,C,V);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(_,C,V),Qt.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(x=y[y.length-1],Y===!0&&st.setGlobalState(_.clippingPlanes,x.state.camera)):x=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ga(C,V,$,K){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){K&&Dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ct);let Rt=J.update(C),Ft=C.material;Ft.visible&&m.push(C,Rt,Ft,$,Dt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){let Rt=J.update(C),Ft=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Dt.copy(C.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Dt.copy(Rt.boundingSphere.center)),Dt.applyMatrix4(C.matrixWorld).applyMatrix4(Ct)),Array.isArray(Ft)){let Ot=Rt.groups;for(let Yt=0,Kt=Ot.length;Yt<Kt;Yt++){let Bt=Ot[Yt],ie=Ft[Bt.materialIndex];ie&&ie.visible&&m.push(C,Rt,ie,$,Dt.z,Bt)}}else Ft.visible&&m.push(C,Rt,Ft,$,Dt.z,null)}}let ut=C.children;for(let Rt=0,Ft=ut.length;Rt<Ft;Rt++)Ga(ut[Rt],V,$,K)}function Fh(C,V,$,K){let G=C.opaque,ut=C.transmissive,Rt=C.transparent;x.setupLightsView($),Y===!0&&st.setGlobalState(_.clippingPlanes,$),K&&ct.viewport(E.copy(K)),G.length>0&&to(G,V,$),ut.length>0&&to(ut,V,$),Rt.length>0&&to(Rt,V,$),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Oh(C,V,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[K.id]===void 0&&(x.state.transmissionRenderTarget[K.id]=new Qn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Ar:jn,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let ut=x.state.transmissionRenderTarget[K.id],Rt=K.viewport||E;ut.setSize(Rt.z,Rt.w);let Ft=_.getRenderTarget();_.setRenderTarget(ut),_.getClearColor(z),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Z&&Pt.render($);let Ot=_.toneMapping;_.toneMapping=xi;let Yt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),x.setupLightsView(K),Y===!0&&st.setGlobalState(_.clippingPlanes,K),to(C,$,K),P.updateMultisampleRenderTarget(ut),P.updateRenderTargetMipmap(ut),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Bt=0,ie=V.length;Bt<ie;Bt++){let pe=V[Bt],ge=pe.object,Ke=pe.geometry,ae=pe.material,kt=pe.group;if(ae.side===me&&ge.layers.test(K.layers)){let Vn=ae.side;ae.side=We,ae.needsUpdate=!0,Bh(ge,$,K,Ke,ae,kt),ae.side=Vn,ae.needsUpdate=!0,Kt=!0}}Kt===!0&&(P.updateMultisampleRenderTarget(ut),P.updateRenderTargetMipmap(ut))}_.setRenderTarget(Ft),_.setClearColor(z,B),Yt!==void 0&&(K.viewport=Yt),_.toneMapping=Ot}function to(C,V,$){let K=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ut=C.length;G<ut;G++){let Rt=C[G],Ft=Rt.object,Ot=Rt.geometry,Yt=K===null?Rt.material:K,Kt=Rt.group;Ft.layers.test($.layers)&&Bh(Ft,V,$,Ot,Yt,Kt)}}function Bh(C,V,$,K,G,ut){C.onBeforeRender(_,V,$,K,G,ut),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(_,V,$,K,C,ut),G.transparent===!0&&G.side===me&&G.forceSinglePass===!1?(G.side=We,G.needsUpdate=!0,_.renderBufferDirect($,V,K,G,C,ut),G.side=vi,G.needsUpdate=!0,_.renderBufferDirect($,V,K,G,C,ut),G.side=me):_.renderBufferDirect($,V,K,G,C,ut),C.onAfterRender(_,V,$,K,G,ut)}function eo(C,V,$){V.isScene!==!0&&(V=Wt);let K=Tt.get(C),G=x.state.lights,ut=x.state.shadowsArray,Rt=G.state.version,Ft=Mt.getParameters(C,G.state,ut,V,$),Ot=Mt.getProgramCacheKey(Ft),Yt=K.programs;K.environment=C.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(C.isMeshStandardMaterial?X:R).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",qt),Yt=new Map,K.programs=Yt);let Kt=Yt.get(Ot);if(Kt!==void 0){if(K.currentProgram===Kt&&K.lightsStateVersion===Rt)return Hh(C,Ft),Kt}else Ft.uniforms=Mt.getUniforms(C),C.onBeforeCompile(Ft,_),Kt=Mt.acquireProgram(Ft,Ot),Yt.set(Ot,Kt),K.uniforms=Ft.uniforms;let Bt=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=st.uniform),Hh(C,Ft),K.needsLights=Cd(C),K.lightsStateVersion=Rt,K.needsLights&&(Bt.ambientLightColor.value=G.state.ambient,Bt.lightProbe.value=G.state.probe,Bt.directionalLights.value=G.state.directional,Bt.directionalLightShadows.value=G.state.directionalShadow,Bt.spotLights.value=G.state.spot,Bt.spotLightShadows.value=G.state.spotShadow,Bt.rectAreaLights.value=G.state.rectArea,Bt.ltc_1.value=G.state.rectAreaLTC1,Bt.ltc_2.value=G.state.rectAreaLTC2,Bt.pointLights.value=G.state.point,Bt.pointLightShadows.value=G.state.pointShadow,Bt.hemisphereLights.value=G.state.hemi,Bt.directionalShadowMap.value=G.state.directionalShadowMap,Bt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Bt.spotShadowMap.value=G.state.spotShadowMap,Bt.spotLightMatrix.value=G.state.spotLightMatrix,Bt.spotLightMap.value=G.state.spotLightMap,Bt.pointShadowMap.value=G.state.pointShadowMap,Bt.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Kt,K.uniformsList=null,Kt}function kh(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Es.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Hh(C,V){let $=Tt.get(C);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Ad(C,V,$,K,G){V.isScene!==!0&&(V=Wt),P.resetTextureUnits();let ut=V.fog,Rt=K.isMeshStandardMaterial?V.environment:null,Ft=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bs,Ot=(K.isMeshStandardMaterial?X:R).get(K.envMap||Rt),Yt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Kt=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Bt=!!$.morphAttributes.position,ie=!!$.morphAttributes.normal,pe=!!$.morphAttributes.color,ge=xi;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ge=_.toneMapping);let Ke=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ae=Ke!==void 0?Ke.length:0,kt=Tt.get(K),Vn=x.state.lights;if(Y===!0&&(ht===!0||C!==M)){let un=C===M&&K.id===b;st.setState(K,C,un)}let le=!1;K.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Vn.state.version||kt.outputColorSpace!==Ft||G.isBatchedMesh&&kt.batching===!1||!G.isBatchedMesh&&kt.batching===!0||G.isBatchedMesh&&kt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&kt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&kt.instancing===!1||!G.isInstancedMesh&&kt.instancing===!0||G.isSkinnedMesh&&kt.skinning===!1||!G.isSkinnedMesh&&kt.skinning===!0||G.isInstancedMesh&&kt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&kt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&kt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&kt.instancingMorph===!1&&G.morphTexture!==null||kt.envMap!==Ot||K.fog===!0&&kt.fog!==ut||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==st.numPlanes||kt.numIntersection!==st.numIntersection)||kt.vertexAlphas!==Yt||kt.vertexTangents!==Kt||kt.morphTargets!==Bt||kt.morphNormals!==ie||kt.morphColors!==pe||kt.toneMapping!==ge||kt.morphTargetsCount!==ae)&&(le=!0):(le=!0,kt.__version=K.version);let bn=kt.currentProgram;le===!0&&(bn=eo(K,V,G));let ss=!1,nn=!1,js=!1,xe=bn.getUniforms(),Ln=kt.uniforms;if(ct.useProgram(bn.program)&&(ss=!0,nn=!0,js=!0),K.id!==b&&(b=K.id,nn=!0),ss||M!==C){ct.buffers.depth.getReversed()?(rt.copy(C.projectionMatrix),zp(rt),Np(rt),xe.setValue(D,"projectionMatrix",rt)):xe.setValue(D,"projectionMatrix",C.projectionMatrix),xe.setValue(D,"viewMatrix",C.matrixWorldInverse);let ai=xe.map.cameraPosition;ai!==void 0&&ai.setValue(D,wt.setFromMatrixPosition(C.matrixWorld)),pt.logarithmicDepthBuffer&&xe.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&xe.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,nn=!0,js=!0)}if(G.isSkinnedMesh){xe.setOptional(D,G,"bindMatrix"),xe.setOptional(D,G,"bindMatrixInverse");let un=G.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),xe.setValue(D,"boneTexture",un.boneTexture,P))}G.isBatchedMesh&&(xe.setOptional(D,G,"batchingTexture"),xe.setValue(D,"batchingTexture",G._matricesTexture,P),xe.setOptional(D,G,"batchingIdTexture"),xe.setValue(D,"batchingIdTexture",G._indirectTexture,P),xe.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&xe.setValue(D,"batchingColorTexture",G._colorsTexture,P));let Qs=$.morphAttributes;if((Qs.position!==void 0||Qs.normal!==void 0||Qs.color!==void 0)&&Lt.update(G,$,bn),(nn||kt.receiveShadow!==G.receiveShadow)&&(kt.receiveShadow=G.receiveShadow,xe.setValue(D,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Ln.envMap.value=Ot,Ln.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(Ln.envMapIntensity.value=V.environmentIntensity),nn&&(xe.setValue(D,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&Rd(Ln,js),ut&&K.fog===!0&&lt.refreshFogUniforms(Ln,ut),lt.refreshMaterialUniforms(Ln,K,W,j,x.state.transmissionRenderTarget[C.id]),Es.upload(D,kh(kt),Ln,P)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Es.upload(D,kh(kt),Ln,P),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&xe.setValue(D,"center",G.center),xe.setValue(D,"modelViewMatrix",G.modelViewMatrix),xe.setValue(D,"normalMatrix",G.normalMatrix),xe.setValue(D,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let un=K.uniformsGroups;for(let ai=0,li=un.length;ai<li;ai++){let Vh=un[ai];H.update(Vh,bn),H.bind(Vh,bn)}}return bn}function Rd(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Cd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,V,$){Tt.get(C.texture).__webglTexture=V,Tt.get(C.depthTexture).__webglTexture=$;let K=Tt.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let $=Tt.get(C);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,$=0){A=C,S=V,w=$;let K=!0,G=null,ut=!1,Rt=!1;if(C){let Ot=Tt.get(C);if(Ot.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(Ot.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Ot.__hasExternalTextures)P.rebindTextures(C,Tt.get(C.texture).__webglTexture,Tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Bt=C.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&Tt.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Rt=!0);let Kt=Tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[V])?G=Kt[V][$]:G=Kt[V],ut=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?G=Tt.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?G=Kt[$]:G=Kt,E.copy(C.viewport),I.copy(C.scissor),U=C.scissorTest}else E.copy(et).multiplyScalar(W).floor(),I.copy(it).multiplyScalar(W).floor(),U=dt;if(ct.bindFramebuffer(D.FRAMEBUFFER,G)&&K&&ct.drawBuffers(C,G),ct.viewport(E),ct.scissor(I),ct.setScissorTest(U),ut){let Ot=Tt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ot.__webglTexture,$)}else if(Rt){let Ot=Tt.get(C.texture),Yt=V||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,$||0,Yt)}b=-1},this.readRenderTargetPixels=function(C,V,$,K,G,ut,Rt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ft=Ft[Rt]),Ft){ct.bindFramebuffer(D.FRAMEBUFFER,Ft);try{let Ot=C.texture,Yt=Ot.format,Kt=Ot.type;if(!pt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-K&&$>=0&&$<=C.height-G&&D.readPixels(V,$,K,G,Zt.convert(Yt),Zt.convert(Kt),ut)}finally{let Ot=A!==null?Tt.get(A).__webglFramebuffer:null;ct.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(C,V,$,K,G,ut,Rt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ft=Ft[Rt]),Ft){let Ot=C.texture,Yt=Ot.format,Kt=Ot.type;if(!pt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-K&&$>=0&&$<=C.height-G){ct.bindFramebuffer(D.FRAMEBUFFER,Ft);let Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),D.readPixels(V,$,K,G,Zt.convert(Yt),Zt.convert(Kt),0);let ie=A!==null?Tt.get(A).__webglFramebuffer:null;ct.bindFramebuffer(D.FRAMEBUFFER,ie);let pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dp(D,pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.deleteBuffer(Bt),D.deleteSync(pe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,$=0){C.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);let K=Math.pow(2,-$),G=Math.floor(C.image.width*K),ut=Math.floor(C.image.height*K),Rt=V!==null?V.x:0,Ft=V!==null?V.y:0;P.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Rt,Ft,G,ut),ct.unbindTexture()},this.copyTextureToTexture=function(C,V,$=null,K=null,G=0){C.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],V=arguments[2],G=arguments[3]||0,$=null);let ut,Rt,Ft,Ot,Yt,Kt,Bt,ie,pe,ge=C.isCompressedTexture?C.mipmaps[G]:C.image;$!==null?(ut=$.max.x-$.min.x,Rt=$.max.y-$.min.y,Ft=$.isBox3?$.max.z-$.min.z:1,Ot=$.min.x,Yt=$.min.y,Kt=$.isBox3?$.min.z:0):(ut=ge.width,Rt=ge.height,Ft=ge.depth||1,Ot=0,Yt=0,Kt=0),K!==null?(Bt=K.x,ie=K.y,pe=K.z):(Bt=0,ie=0,pe=0);let Ke=Zt.convert(V.format),ae=Zt.convert(V.type),kt;V.isData3DTexture?(P.setTexture3D(V,0),kt=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),kt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),kt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let Vn=D.getParameter(D.UNPACK_ROW_LENGTH),le=D.getParameter(D.UNPACK_IMAGE_HEIGHT),bn=D.getParameter(D.UNPACK_SKIP_PIXELS),ss=D.getParameter(D.UNPACK_SKIP_ROWS),nn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ge.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Kt);let js=C.isDataArrayTexture||C.isData3DTexture,xe=V.isDataArrayTexture||V.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Ln=Tt.get(C),Qs=Tt.get(V),un=Tt.get(Ln.__renderTarget),ai=Tt.get(Qs.__renderTarget);ct.bindFramebuffer(D.READ_FRAMEBUFFER,un.__webglFramebuffer),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let li=0;li<Ft;li++)js&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(C).__webglTexture,G,Kt+li),C.isDepthTexture?(xe&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(V).__webglTexture,G,pe+li),D.blitFramebuffer(Ot,Yt,ut,Rt,Bt,ie,ut,Rt,D.DEPTH_BUFFER_BIT,D.NEAREST)):xe?D.copyTexSubImage3D(kt,G,Bt,ie,pe+li,Ot,Yt,ut,Rt):D.copyTexSubImage2D(kt,G,Bt,ie,pe+li,Ot,Yt,ut,Rt);ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xe?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(kt,G,Bt,ie,pe,ut,Rt,Ft,Ke,ae,ge.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(kt,G,Bt,ie,pe,ut,Rt,Ft,Ke,ge.data):D.texSubImage3D(kt,G,Bt,ie,pe,ut,Rt,Ft,Ke,ae,ge):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,G,Bt,ie,ut,Rt,Ke,ae,ge.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,G,Bt,ie,ge.width,ge.height,Ke,ge.data):D.texSubImage2D(D.TEXTURE_2D,G,Bt,ie,ut,Rt,Ke,ae,ge);D.pixelStorei(D.UNPACK_ROW_LENGTH,Vn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le),D.pixelStorei(D.UNPACK_SKIP_PIXELS,bn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ss),D.pixelStorei(D.UNPACK_SKIP_IMAGES,nn),G===0&&V.generateMipmaps&&D.generateMipmap(kt),ct.unbindTexture()},this.copyTextureToTexture3D=function(C,V,$=null,K=null,G=0){return C.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,K=arguments[1]||null,C=arguments[2],V=arguments[3],G=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,$,K,G)},this.initRenderTarget=function(C){Tt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),ct.unbindTexture()},this.resetState=function(){S=0,w=0,A=null,ct.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}},Jo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var jo=class extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gi=class extends Je{constructor(t=null,e=1,i=1,s,r,o,a,l,c=on,h=on,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends Ae{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new se,Wu=new se,wo=[],Xu=new ti,I1=new se,rr=new $t,or=new _i,je=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,I1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),Xu.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),or.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(i),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),Wu.multiplyMatrices(i,ys),rr.matrixWorld=Wu,rr.raycast(t,wo);for(let o=0,a=wo.length;o<a;o++){let l=wo[o];l.instanceId=r,l.object=this,e.push(l)}wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gi(new Float32Array(s*this.count),s,this.count,qc,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Mr=class extends Fn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qo=new F,ta=new F,qu=new se,ar=new Ho,To=new _i,yl=new F,Yu=new F,wc=class extends de{constructor(t=new ee,e=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Qo.fromBufferAttribute(e,s-1),ta.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Qo.distanceTo(ta);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(s),To.radius+=r,t.ray.intersectsSphere(To)===!1)return;qu.copy(s).invert(),ar.copy(t.ray).applyMatrix4(qu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=c){let x=h.getX(g),v=h.getX(g+1),y=Eo(this,t,ar,l,x,v);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(d),x=Eo(this,t,ar,l,g,m);x&&e.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=c){let x=Eo(this,t,ar,l,g,g+1);x&&e.push(x)}if(this.isLineLoop){let g=Eo(this,t,ar,l,p-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Eo(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Qo.fromBufferAttribute(o,s),ta.fromBufferAttribute(o,r),e.distanceSqToSegment(Qo,ta,yl,Yu)>i)return;yl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(yl);if(!(l<t.near||l>t.far))return{distance:l,point:Yu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Zu=new F,$u=new F,ea=class extends wc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Zu.fromBufferAttribute(e,s),$u.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Zu.distanceTo($u);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ue=class extends Je{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new F,s=[],r=[],o=[],a=new F,l=new se;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},br=class extends mn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends br{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ao=new F,_l=new Qc,Ml=new Qc,bl=new Qc,Sr=class extends mn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ao.subVectors(s[0],s[1]).add(s[0]),c=Ao);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),_l.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,g,m),Ml.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,g,m),bl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ml.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),bl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(_l.calc(l),Ml.calc(l),bl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function P1(n,t){let e=1-n;return e*e*t}function L1(n,t){return 2*(1-n)*n*t}function U1(n,t){return n*n*t}function dr(n,t,e,i){return P1(n,t)+L1(n,e)+U1(n,i)}function D1(n,t){let e=1-n;return e*e*e*t}function z1(n,t){let e=1-n;return 3*e*e*n*t}function N1(n,t){return 3*(1-n)*n*n*t}function F1(n,t){return n*n*n*t}function pr(n,t,e,i,s){return D1(n,t)+z1(n,e)+N1(n,i)+F1(n,s)}var na=class extends mn{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends mn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y),pr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends mn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends mn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends mn{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends mn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y),dr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Ku(a,l.x,c.x,h.x,u.x),Ku(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},aa=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Sr,CubicBezierCurve:na,CubicBezierCurve3:Ec,EllipseCurve:br,LineCurve:ia,LineCurve3:Ac,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:oa}),Rc=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new aa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new aa[s.type]().fromJSON(s))}return this}},la=class extends Rc{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ia(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new sa(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new na(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new oa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new br(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ds=class n extends ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xe=class n extends ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,g=[],m=i/2,x=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function v(){let _=new F,T=new F,S=0,w=(e-t)/i;for(let A=0;A<=r;A++){let b=[],M=A/r,E=M*(e-t)+t;for(let I=0;I<=s;I++){let U=I/s,z=U*l+a,B=Math.sin(z),k=Math.cos(z);T.x=E*B,T.y=-M*i+m,T.z=E*k,u.push(T.x,T.y,T.z),_.set(B,w,k).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-M),b.push(p++)}g.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let M=g[b][A],E=g[b+1][A],I=g[b+1][A+1],U=g[b][A+1];(t>0||b!==0)&&(h.push(M,E,U),S+=3),(e>0||b!==r-1)&&(h.push(E,I,U),S+=3)}c.addGroup(x,S,0),x+=S}function y(_){let T=p,S=new ft,w=new F,A=0,b=_===!0?t:e,M=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let z=I/s*l+a,B=Math.cos(z),k=Math.sin(z);w.x=b*k,w.y=m*M,w.z=b*B,u.push(w.x,w.y,w.z),f.push(0,M,0),S.x=B*.5+.5,S.y=k*.5*M+.5,d.push(S.x,S.y),p++}for(let I=0;I<s;I++){let U=T+I,z=E+I;_===!0?h.push(z,z+1,U):h.push(z+1,z,U),A+=3}c.addGroup(x,A,_===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var An=class extends la{constructor(t){super(t),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}},O1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=bf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=G1(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let p=e;p<s;p+=e)u=n[p],f=n[p+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return wr(r,o,e,a,l,d,0),o}};function bf(n,t,e,i,s){let r,o;if(s===tv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Ju(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Ju(r,n[r],n[r+1],o);return o&&ba(o,o.next)&&(Er(o),o=o.next),o}function Wi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ba(e,e.next)||be(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Z1(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?k1(n,i,s,r):B1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Er(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=H1(Wi(n),t,e),wr(n,t,e,i,s,r,2)):o===2&&V1(n,t,e,i,s,r):wr(Wi(n),t,e,i,s,r,1);break}}}function B1(n){let t=n.prev,e=n,i=n.next;if(be(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&bs(s,a,r,l,o,c,p.x,p.y)&&be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function k1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,g=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,x=Cc(d,p,t,e,i),v=Cc(g,m,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=x&&_&&_.z<=v;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&bs(a,h,l,u,c,f,y.x,y.y)&&be(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&bs(a,h,l,u,c,f,_.x,_.y)&&be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=x;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&bs(a,h,l,u,c,f,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&bs(a,h,l,u,c,f,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function H1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ba(s,r)&&Sf(s,i,i.next,r)&&Tr(s,r)&&Tr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Er(i),Er(i.next),i=n=r),i=i.next}while(i!==n);return Wi(i)}function V1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&J1(o,a)){let l=wf(o,a);o=Wi(o,o.next),l=Wi(l,l.next),wr(o,t,e,i,s,r,0),wr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function G1(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=bf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(K1(c));for(s.sort(W1),r=0;r<s.length;r++)e=X1(s[r],e);return e}function W1(n,t){return n.x-t.x}function X1(n,t){let e=q1(n,t);if(!e)return t;let i=wf(e,n);return Wi(i,i.next),Wi(e,e.next)}function q1(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&bs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Tr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Y1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Y1(n,t){return be(n.prev,n,t.prev)<0&&be(t.next,n,n.next)<0}function Z1(n,t,e,i){let s=n;do s.z===0&&(s.z=Cc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$1(s)}function $1(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Cc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function K1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function bs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function J1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!j1(n,t)&&(Tr(n,t)&&Tr(t,n)&&Q1(n,t)&&(be(n.prev,n,t.prev)||be(n,t.prev,t))||ba(n,t)&&be(n.prev,n,n.next)>0&&be(t.prev,t,t.next)>0)}function be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ba(n,t){return n.x===t.x&&n.y===t.y}function Sf(n,t,e,i){let s=Co(be(n,t,e)),r=Co(be(n,t,i)),o=Co(be(e,i,n)),a=Co(be(e,i,t));return!!(s!==r&&o!==a||s===0&&Ro(n,e,t)||r===0&&Ro(n,i,t)||o===0&&Ro(e,n,i)||a===0&&Ro(e,t,i))}function Ro(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Co(n){return n>0?1:n<0?-1:0}function j1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Sf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Tr(n,t){return be(n.prev,n,n.next)<0?be(n,t,n.next)>=0&&be(n,n.prev,t)>=0:be(n,t,n.prev)<0||be(n,n.next,t)<0}function Q1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function wf(n,t){let e=new Ic(n.i,n.x,n.y),i=new Ic(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ju(n,t,e,i){let s=new Ic(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Er(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ic(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var zn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ju(t),Qu(i,t);let o=t.length;e.forEach(ju);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Qu(i,e[l]);let a=O1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ju(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Qu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var zs=class n extends ee{constructor(t=new An([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ev,y,_=!1,T,S,w,A;x&&(y=x.getSpacedPoints(h),_=!0,f=!1,T=x.computeFrenetFrames(h,!1),S=new F,w=new F,A=new F),f||(m=0,d=0,p=0,g=0);let b=a.extractPoints(c),M=b.shape,E=b.holes;if(!zn.isClockWise(M)){M=M.reverse();for(let Z=0,at=E.length;Z<at;Z++){let D=E[Z];zn.isClockWise(D)&&(E[Z]=D.reverse())}}let U=zn.triangulateShape(M,E),z=M;for(let Z=0,at=E.length;Z<at;Z++){let D=E[Z];M=M.concat(D)}function B(Z,at,D){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(at,D)}let k=M.length,j=U.length;function W(Z,at,D){let It,ot,pt,ct=Z.x-at.x,zt=Z.y-at.y,Tt=D.x-Z.x,P=D.y-Z.y,R=ct*ct+zt*zt,X=ct*P-zt*Tt;if(Math.abs(X)>Number.EPSILON){let O=Math.sqrt(R),N=Math.sqrt(Tt*Tt+P*P),J=at.x-zt/O,Mt=at.y+ct/O,lt=D.x-P/N,xt=D.y+Tt/N,Gt=((lt-J)*P-(xt-Mt)*Tt)/(ct*P-zt*Tt);It=J+ct*Gt-Z.x,ot=Mt+zt*Gt-Z.y;let st=It*It+ot*ot;if(st<=2)return new ft(It,ot);pt=Math.sqrt(st/2)}else{let O=!1;ct>Number.EPSILON?Tt>Number.EPSILON&&(O=!0):ct<-Number.EPSILON?Tt<-Number.EPSILON&&(O=!0):Math.sign(zt)===Math.sign(P)&&(O=!0),O?(It=-zt,ot=ct,pt=Math.sqrt(R)):(It=ct,ot=zt,pt=Math.sqrt(R/2))}return new ft(It/pt,ot/pt)}let L=[];for(let Z=0,at=z.length,D=at-1,It=Z+1;Z<at;Z++,D++,It++)D===at&&(D=0),It===at&&(It=0),L[Z]=W(z[Z],z[D],z[It]);let tt=[],et,it=L.concat();for(let Z=0,at=E.length;Z<at;Z++){let D=E[Z];et=[];for(let It=0,ot=D.length,pt=ot-1,ct=It+1;It<ot;It++,pt++,ct++)pt===ot&&(pt=0),ct===ot&&(ct=0),et[It]=W(D[It],D[pt],D[ct]);tt.push(et),it=it.concat(et)}for(let Z=0;Z<m;Z++){let at=Z/m,D=d*Math.cos(at*Math.PI/2),It=p*Math.sin(at*Math.PI/2)+g;for(let ot=0,pt=z.length;ot<pt;ot++){let ct=B(z[ot],L[ot],It);rt(ct.x,ct.y,-D)}for(let ot=0,pt=E.length;ot<pt;ot++){let ct=E[ot];et=tt[ot];for(let zt=0,Tt=ct.length;zt<Tt;zt++){let P=B(ct[zt],et[zt],It);rt(P.x,P.y,-D)}}}let dt=p+g;for(let Z=0;Z<k;Z++){let at=f?B(M[Z],it[Z],dt):M[Z];_?(w.copy(T.normals[0]).multiplyScalar(at.x),S.copy(T.binormals[0]).multiplyScalar(at.y),A.copy(y[0]).add(w).add(S),rt(A.x,A.y,A.z)):rt(at.x,at.y,0)}for(let Z=1;Z<=h;Z++)for(let at=0;at<k;at++){let D=f?B(M[at],it[at],dt):M[at];_?(w.copy(T.normals[Z]).multiplyScalar(D.x),S.copy(T.binormals[Z]).multiplyScalar(D.y),A.copy(y[Z]).add(w).add(S),rt(A.x,A.y,A.z)):rt(D.x,D.y,u/h*Z)}for(let Z=m-1;Z>=0;Z--){let at=Z/m,D=d*Math.cos(at*Math.PI/2),It=p*Math.sin(at*Math.PI/2)+g;for(let ot=0,pt=z.length;ot<pt;ot++){let ct=B(z[ot],L[ot],It);rt(ct.x,ct.y,u+D)}for(let ot=0,pt=E.length;ot<pt;ot++){let ct=E[ot];et=tt[ot];for(let zt=0,Tt=ct.length;zt<Tt;zt++){let P=B(ct[zt],et[zt],It);_?rt(P.x,P.y+y[h-1].y,y[h-1].x+D):rt(P.x,P.y,u+D)}}}q(),Y();function q(){let Z=s.length/3;if(f){let at=0,D=k*at;for(let It=0;It<j;It++){let ot=U[It];Ct(ot[2]+D,ot[1]+D,ot[0]+D)}at=h+m*2,D=k*at;for(let It=0;It<j;It++){let ot=U[It];Ct(ot[0]+D,ot[1]+D,ot[2]+D)}}else{for(let at=0;at<j;at++){let D=U[at];Ct(D[2],D[1],D[0])}for(let at=0;at<j;at++){let D=U[at];Ct(D[0]+k*h,D[1]+k*h,D[2]+k*h)}}i.addGroup(Z,s.length/3-Z,0)}function Y(){let Z=s.length/3,at=0;ht(z,at),at+=z.length;for(let D=0,It=E.length;D<It;D++){let ot=E[D];ht(ot,at),at+=ot.length}i.addGroup(Z,s.length/3-Z,1)}function ht(Z,at){let D=Z.length;for(;--D>=0;){let It=D,ot=D-1;ot<0&&(ot=Z.length-1);for(let pt=0,ct=h+m*2;pt<ct;pt++){let zt=k*pt,Tt=k*(pt+1),P=at+It+zt,R=at+ot+zt,X=at+ot+Tt,O=at+It+Tt;wt(P,R,X,O)}}}function rt(Z,at,D){l.push(Z),l.push(at),l.push(D)}function Ct(Z,at,D){Dt(Z),Dt(at),Dt(D);let It=s.length/3,ot=v.generateTopUV(i,s,It-3,It-2,It-1);Wt(ot[0]),Wt(ot[1]),Wt(ot[2])}function wt(Z,at,D,It){Dt(Z),Dt(at),Dt(It),Dt(at),Dt(D),Dt(It);let ot=s.length/3,pt=v.generateSideWallUV(i,s,ot-6,ot-3,ot-2,ot-1);Wt(pt[0]),Wt(pt[1]),Wt(pt[3]),Wt(pt[1]),Wt(pt[2]),Wt(pt[3])}function Dt(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function Wt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return nv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new aa[s.type]().fromJSON(s)),new n(i,t.options)}},ev={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],g=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-u),new ft(f,1-p),new ft(g,1-x)]:[new ft(a,1-l),new ft(h,1-u),new ft(d,1-p),new ft(m,1-x)]}};function nv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ns=class n extends ee{constructor(t=new An([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;zn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=p.length;m<x;m++){let v=p[m];zn.isClockWise(v)===!0&&(p[m]=v.reverse())}let g=zn.triangulateShape(d,p);for(let m=0,x=p.length;m<x;m++){let v=p[m];d=d.concat(v)}for(let m=0,x=d.length;m<x;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,x=g.length;m<x;m++){let v=g[m],y=v[0]+u,_=v[1]+u,T=v[2]+u;i.push(y,_,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return iv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function iv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ei=class n extends ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],p=[],g=[],m=[];for(let x=0;x<=i;x++){let v=[],y=x/i,_=0;x===0&&o===0?_=.5/e:x===i&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let S=T/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(S+_,1-y),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let y=h[x][v+1],_=h[x][v],T=h[x+1][v],S=h[x+1][v+1];(x!==0||o>0)&&d.push(y,_,S),(x!==i-1||l<Math.PI)&&d.push(_,T,S)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(g,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ca=class n extends ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let g=p/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let g=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,x=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(g,m,v),o.push(m,x,v)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ha=class n extends ee{constructor(t=new ra(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new ft,h=new F,u=[],f=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function g(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),x()}function m(y){h=t.getPointAt(y/e,h);let _=o.normals[y],T=o.binormals[y];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,A=Math.sin(w),b=-Math.cos(w);l.x=b*_.x+A*T.x,l.y=b*_.y+A*T.y,l.z=b*_.z+A*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let T=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),w=(s+1)*y+_,A=(s+1)*(y-1)+_;p.push(T,S,A),p.push(S,w,A)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Qe=class extends Fn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fs=class extends Qe{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ua=class extends Fn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Nt(16777215),this.specular=new Nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fe=class extends Fn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Io(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Os=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends Os{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-i;break;case $h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,l=2*i-e;break;case $h:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),g=p*p,m=g*p,x=-f*m+2*f*g-f*p,v=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*g+.5*p,_=d*m-d*g;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+v*o[c+T]+y*o[l+T]+_*o[u+T];return r}},Lc=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Uc=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Io(e,this.TimeBufferType),this.values=Io(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Io(t.times,Array),values:Io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case No:e=this.InterpolantFactoryMethodDiscrete;break;case ac:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let g=e[u+p];if(g!==e[f+p]||g!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ac;var Xi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=No;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Rn{};Dc.prototype.ValueTypeName="color";var zc=class extends Rn{};zc.prototype.ValueTypeName="number";var Nc=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends Rn{InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Rn{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=No;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Rn{};Fc.prototype.ValueTypeName="vector";var Oc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},rv=new Oc,Bc=class{constructor(t){this.manager=t!==void 0?t:rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},pa=class extends da{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sl=new se,tf=new F,ef=new F,kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Hc=class extends kc{constructor(){super(new Yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new Hc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var th="\\[\\]\\.:\\/",ov=new RegExp("["+th+"]","g"),eh="[^"+th+"]",av="[^"+th.replace("\\.","")+"]",lv=/((?:WC+[\/:])*)/.source.replace("WC",eh),cv=/(WCOD+)?/.source.replace("WCOD",av),hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),fv=new RegExp("^"+lv+cv+hv+uv+"$"),dv=["material","materials","bones","map"],Vc=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ov,"")}static parseTrackName(t){let e=fv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Vc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Hs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ee,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Tf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);let p=Tf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Tf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ae(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let g=h.getComponent(f,p);a.setComponent(f+u,p,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var nh=1.067,$i=5.65,Zi=128,pv=new Ce(1,1,1),mv=new Xe(1,1,1,8),gv=new F(0,1,0),Cf=[["\u5805\u5C3C\u5730\u57CE","KENNEDY TOWN"],["\u7B72\u7B95\u7063","SHAU KEI WAN"],["\u8DD1\u99AC\u5730","HAPPY VALLEY"]],sh=[[120,2380864,15194275,15842914,"HONG KONG TRAMWAYS"],[94,2514038,14999240,11000026,"\u9999\u6E2F\u96FB\u8ECA  HONG KONG TRAMWAYS"],[58,8727341,15326660,15772518,"\u6E2F\u5CF6\u96FB\u8ECA  ISLAND TRAM"],[173,4286558,15460042,16238986,"DING DING  \u53EE\u53EE"]],xv=new Qe({vertexColors:!0,roughness:.48,metalness:.28}),vv=new Qe({vertexColors:!0,roughness:.77}),yv=new Mr({color:4210233}),_v=new Qe({color:11323852,metalness:.08,roughness:.24,transparent:!0,opacity:.3,depthWrite:!1,side:me,forceSinglePass:!0});function If(n){if(!n.length)return null;let t=Hs(n);for(let e of n)e.dispose();return t}function ih(){let n=[],t=new Nt,e=new se,i=new de,s=new F;function r(a,l,c=!0){let h=a.clone().applyMatrix4(e);if(c){t.setHex(l);let u=h.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<f.length;d+=3)f[d]=t.r,f[d+1]=t.g,f[d+2]=t.b;h.setAttribute("color",new Ae(f,3))}n.push(h)}let o=new Ie(1,1);return{box(a,l,c,h,u,f,d,p=0){i.position.set(a,l,c),i.rotation.set(0,p,0),i.scale.set(h,u,f),i.updateMatrix(),e.copy(i.matrix),r(pv,d)},rod(a,l,c,h){s.set(l[0]-a[0],l[1]-a[1],l[2]-a[2]);let u=s.length();u<1e-4||(i.position.set((a[0]+l[0])/2,(a[1]+l[1])/2,(a[2]+l[2])/2),i.quaternion.setFromUnitVectors(gv,s.multiplyScalar(1/u)),i.scale.set(c,u,c),i.updateMatrix(),e.copy(i.matrix),r(mv,h))},pane(a,l,c,h,u,f){i.position.set(a,l,c),i.rotation.set(0,f,0),i.scale.set(h,u,1),i.updateMatrix(),e.copy(i.matrix),r(o,16777215,!1)},finish(){return o.dispose(),If(n)}}}var Mv=(n,t,e)=>`${Math.floor(n/e)},${Math.floor(t/e)}`,bv=(n,t)=>Math.hypot(t.x-n.x,t.z-n.z);function Sv(n){let t=new Map,e=new Set,i=[],s=new Map,r=32;function o([u,f]){let d=`${Math.round(u*10)},${Math.round(f*10)}`;return t.has(d)||t.set(d,{id:t.size,x:u,z:f,edges:[]}),t.get(d)}for(let{p:u,reverse:f=!1}of n)for(let d=1;d<u.length;d++){let p=o(u[d-1]),g=o(u[d]),m=bv(p,g),x=p.id<g.id?`${p.id},${g.id}`:`${g.id},${p.id}`;if(m<.08||e.has(x))continue;e.add(x);let v={a:p,b:g,length:m,reverse:f,dx:(g.x-p.x)/m,dz:(g.z-p.z)/m};p.edges.push(v),g.edges.push(v),i.push(v);for(let y=Math.floor(Math.min(p.x,g.x)/r);y<=Math.floor(Math.max(p.x,g.x)/r);y++)for(let _=Math.floor(Math.min(p.z,g.z)/r);_<=Math.floor(Math.max(p.z,g.z)/r);_++){let T=`${y},${_}`;s.has(T)||s.set(T,[]),s.get(T).push(v)}}function a(u,f){let d=new Set;for(let p=Math.floor((u-10)/r);p<=Math.floor((u+10)/r);p++)for(let g=Math.floor((f-10)/r);g<=Math.floor((f+10)/r);g++)for(let m of s.get(`${p},${g}`)||[])d.add(m);return d}function l(u,f,d,p,g){let m=7,x=0;for(let v of a(u,f)){if(v===g||Math.abs(v.dx*d+v.dz*p)<.89)continue;let y=(u-v.a.x)*v.dx+(f-v.a.z)*v.dz;if(y<0||y>v.length)continue;let _=v.a.x+v.dx*y-u,T=v.a.z+v.dz*y-f,S=Math.hypot(_,T);S<2.05||S>=m||(m=S,x=d*T-p*_)}return x}for(let u of t.values()){let f=u.edges.slice();for(u.continuation=new Map;f.length>1;){let d=.02,p;for(let x=0;x<f.length;x++){let v=f[x],y=v.b===u?1:-1;for(let _=x+1;_<f.length;_++){let T=f[_],S=T.a===u?1:-1,w=(v.dx*T.dx+v.dz*T.dz)*y*S;w>d&&(d=w,p=[x,_])}}if(!p)break;let g=f.splice(p[1],1)[0],m=f.splice(p[0],1)[0];u.continuation.set(m,g),u.continuation.set(g,m)}}let c=[];function h(u,f){if(f.traced)return;let d=u,p=f,g=[d],m=[],x=0,v=0;for(;p&&!p.traced;){p.traced=!0,m.push(p);let S=p.a===d?p.b:p.a,w=p.a===d?1:-1,A=p.dx*w,b=p.dz*w,M=Math.min(p.length,32),E=l((d.x+S.x)/2,(d.z+S.z)/2,A,b,p);x+=Math.sign(E)*M,v+=w*M*(p.reverse?-1:1),d=S,g.push(d),p=d.continuation.get(p)}(x<-10||Math.abs(x)<=10&&v<0)&&(g.reverse(),m.reverse());let y=0,_=m.map((S,w)=>{let A=g[w],b=S.a===A?1:-1,M={track:S,a:A,start:y,dx:S.dx*b,dz:S.dz*b};return y+=S.length,S.span=M,M}),T={spans:_,length:y,closed:g.at(-1)===g[0],stops:[]};for(let S of _)S.trail=T;c.push(T)}for(let u of t.values())for(let f of u.edges)u.continuation.has(f)||h(u,f);for(let u of i)h(u.a,u);return{trails:c,edges:i,near:a,parallel:l}}function Rr(n,t,e){let{spans:i,length:s}=n,r=0,o=i.length-1,a=n.closed?(t%s+s)%s:Math.max(0,Math.min(s,t));for(;r<o;){let c=r+o+1>>1;i[c].start<=a?r=c:o=c-1}let l=i[r];return e.x=l.a.x+l.dx*(a-l.start),e.z=l.a.z+l.dz*(a-l.start),l}function Ef(n,t){let e=n.continuation.get(t);if(!e)return[-t.dz,t.dx];let i=e.a===n==(t.a===n)?-1:1,s=t.dx+e.dx*i,r=t.dz+e.dz*i,o=s*t.dx+r*t.dz;return[-r/o,s/o]}function Af(n,t,e,i,s,r,o,a,l){let c=new Nt(l),h=r-o/2,u=r+o/2,f=[[e.a.x+i[0]*h,e.a.z+i[1]*h],[e.a.x+i[0]*u,e.a.z+i[1]*u],[e.b.x+s[0]*u,e.b.z+s[1]*u],[e.b.x+s[0]*h,e.b.z+s[1]*h]];for(let d of[0,1,2,0,2,3])n.push(f[d][0],a,f[d][1]),t.push(c.r,c.g,c.b)}function rh(n,t,e){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new Ue(i);return s.colorSpace=ue,s.anisotropy=4,new ve({map:s})}function wv(n,t,e,i,s,r,o,a){let l=n.props,c=Math.atan2(i,s),h=(m,x,v)=>[t+i*x-s*m,v,e+s*x+i*m],u=(m,x,v,y,_,T,S)=>l.box(...h(m,x,v),y,_,T,S,c),f=Array.isArray(r)?r[2]:r.en,d=Array.isArray(r)?r[3]:r.zh;if(o%4!==1&&a.length>120){u(-1.71,-1.25,.078,1.14,.156,11.6,11183773),u(-1.19,-1.25,.161,.08,.009,11.55,15255401),u(-1.71,-1,2.57,1.23,.15,9.5,14803676),u(-1.13,-1,2.52,.038,.055,9.43,4746077),u(-2.23,-2.48,1.11,.05,.065,6.35,10528935),u(-2.23,-2.48,.43,.05,.065,6.35,10528935);for(let m of[-6,-3,0,3])l.rod(h(-2.19,m,.16),h(-2.19,m,2.52),.044,11515570);for(let m=-5.5;m<=.7;m+=.47)l.rod(h(-2.23,m,.41),h(-2.23,m,1.12),.016,10265761);u(-1.91,-2.25,.61,.42,.12,2.9,7042929),u(-2.11,-2.25,.37,.07,.47,2.7,8227459)}l.rod(h(-1.75,4.4,.12),h(-1.75,4.4,2.63),.048,5993832);let g=f||d?rh((m,x,v)=>{m.fillStyle="#f3f0e2",m.fillRect(0,0,x,v),m.fillStyle="#285b48",m.fillRect(0,0,x,31),m.textAlign="center",m.fillStyle="#fff",m.font="bold 20px sans-serif",m.fillText("\u96FB\u8ECA\u7AD9  TRAM STOP",x/2,23,x-12),m.fillStyle="#203731",m.font="bold 26px sans-serif",m.fillText(d||"",x/2,63,x-12),m.font="bold 18px sans-serif",m.fillText(f||"",x/2,92,x-10)},256,104):null;n.signs.push({x:t+i*4.4+s*1.75,z:e+s*4.4-i*1.75,yaw:c,signMaterial:g})}function Tv(n,t,e,i){let s=new Map;function r(h,u){let f=Mv(h,u,Zi);return s.has(f)||s.set(f,{x:Math.floor(h/Zi)*Zi+Zi/2,z:Math.floor(u/Zi)*Zi+Zi/2,rails:[],colors:[],wires:[],props:ih(),signs:[]}),s.get(f)}for(let h of t.edges){let{a:u,b:f}=h,d=r((u.x+f.x)/2,(u.z+f.z)/2),p=Ef(u,h),g=Ef(f,h);for(let m of[-1,1]){let x=m*nh/2;Af(d.rails,d.colors,h,p,g,x,.145,.032,3618354),Af(d.rails,d.colors,h,p,g,x+m*.019,.063,.036,10527391)}d.wires.push(u.x,$i,u.z,f.x,$i,f.z)}for(let h of t.trails){let u={};for(let f=14;f<h.length-3;f+=34){let{dx:d,dz:p,track:g}=Rr(h,f,u),{x:m,z:x}=u,v=t.parallel(m,x,d,p,g);if(v<0)continue;let y=r(m,x),_,T=i.around(m,x);for(let A=4.95;A<16;A+=.5){let b=m+A*p,M=x-A*d,E=i.nearest(b,M,null,null,T,!0);if(!(E&&E.d<E.e.r.w/2+.55)){_=[b,0,M];break}}if(!_)continue;let S=[_[0],6.32,_[2]],w=[m-p*(v+.25),5.93,x+d*(v+.25)];y.props.rod(_,S,.085,6517611),y.props.rod(_,[_[0],.62,_[2]],.12,5595739),y.wires.push(...S,...w,m,$i+.42,x,m,$i,x),v&&y.wires.push(...w,w[0],$i,w[2])}}let o=[];for(let[h,u]of e.entries()){let[f,d]=Array.isArray(u)?u:u.p||[u.x,u.z],p=9,g;for(let b of t.near(f,d)){let M=Math.max(0,Math.min(b.length,(f-b.a.x)*b.dx+(d-b.a.z)*b.dz)),E=b.a.x+b.dx*M,I=b.a.z+b.dz*M,U=Math.hypot(f-E,d-I);U>=p||(p=U,g={x:E,z:I,t:M,edge:b})}if(!g)continue;let{edge:m,t:x}=g,{trail:v,start:y,dx:_,dz:T}=m.span,S=y+(m.a===m.span.a?x:m.length-x);if(v.stops.some(b=>Math.abs(b-S)<16))continue;v.stops.push(S);let w=g.x,A=g.z;o.some(b=>(b.x-w)**2+(b.z-A)**2<3.4**2&&b.dx*_+b.dz*T>.6)||(o.push({x:w,z:A,dx:_,dz:T}),wv(r(w,A),w,A,_,T,u,h,v))}let a=rh((h,u,f)=>{h.fillStyle="#f5f3e7",h.fillRect(0,0,u,f),h.fillStyle="#2d5e4d",h.fillRect(10,10,u-20,88),h.textAlign="center",h.fillStyle="white",h.font="bold 65px sans-serif",h.fillText("\u96FB",u/2,77),h.fillStyle="#2d5e4d",h.font="bold 29px sans-serif",h.fillText("\u96FB\u8ECA\u7AD9",u/2,142),h.font="bold 17px sans-serif",h.fillText("TRAM STOP",u/2,177)},128,192)||new ve({color:16118759}),l=new Ie(.37,.54),c=[];for(let h of s.values()){let u=new ce;if(u.visible=!1,c.push({x:h.x,z:h.z,group:u}),h.rails.length){let d=new ee;d.setAttribute("position",new Vt(h.rails,3)),d.setAttribute("color",new Vt(h.colors,3)),d.computeVertexNormals();let p=new $t(d,xv);p.receiveShadow=!0,u.add(p)}let f=h.props.finish();if(f){let d=new $t(f,vv);d.receiveShadow=!0,u.add(d)}if(h.wires.length){let d=new ee;d.setAttribute("position",new Vt(h.wires,3)),u.add(new ea(d,yv))}for(let{x:d,z:p,yaw:g,signMaterial:m}of h.signs){let x=new $t(l,m||a);x.scale.x=m?2.6:1,x.rotation.y=g+Math.PI/2,x.position.set(d+.055*Math.cos(g),2.37,p-.055*Math.sin(g));let v=x.clone();v.rotation.y+=Math.PI,v.position.set(d-.055*Math.cos(g),2.37,p+.055*Math.sin(g)),u.add(x,v)}n.add(u)}return(h,u)=>{for(let f of c)f.group.visible=Math.abs(f.x-h)<348&&Math.abs(f.z-u)<348}}function Ev(n){let[,t,e,i]=sh[n],s=ih(),r=ih(),o=2632747,a=8748137,l=n===0?6503723:t,c=s.box;c(0,.4,0,1.72,.33,8.18,o),c(0,.79,0,1.99,.51,8.44,t),c(0,2.64,0,2.01,.81,8.47,t),c(0,4.37,0,1.97,.23,8.48,t);for(let[f,d,p,g]of[[4.49,2.04,8.57,12104872],[4.56,1.96,8.51,14276297],[4.61,1.75,8.38,14144196],[4.65,1.48,8.22,13091252]])c(0,f,0,d,.085,p,g);for(let f of[-1,1]){c(f*1.004,2.7,0,.023,.47,7.98,e),c(f*1.022,2.425,0,.017,.044,8.33,i),c(f*1.004,.835,0,.024,.26,7.96,e),c(f*1.024,1.012,0,.025,.043,8.37,i);for(let[d,p]of[[1.65,1.22],[3.68,1.29]]){c(f,d+p/2-.024,0,.084,.064,8.42,t),c(f,d-p/2+.024,0,.084,.064,8.42,t);for(let g=0;g<=9;g++){let m=(g-4.5)*.928;if(c(f,d,m,.092,p,g===0||g===9?.14:.08,t),g===9)continue;let x=f===-1&&d<2&&(g===0||g===8),v=m+.464;if(r.pane(f*.989,d,v,.84,p-.12,f*Math.PI/2),x)c(f*1.027,d,v,.045,p,.037,l),c(f*1.036,d-.16,v-.1,.052,.28,.026,14990955),c(f*1.036,d-.16,v+.1,.052,.28,.026,14990955),c(f*1.005,.54,v,.08,.12,.88,o);else if(c(f*1.006,d-.12,v,.035,.035,.85,l),c(f*.73,d-.38,v,.46,.09,.42,5651761),c(f*.72,d-.17,v-.22,.44,.46,.08,7754308),(g+n+ +(f>0))%3===0){let y=[7110800,7816017,10128229,4941408][(g+n)%4];c(f*.67,d-.12,v,.27,.44,.24,y);let _=g%2?13012584:11893854;s.rod([f*.67,d+.11,v],[f*.67,d+.34,v],.101,_),c(f*.67,d+.315,v-.046,.19,.105,.13,2565923)}}}}for(let f of[-1,1]){c(0,.78,f*4.28,1.78,.68,.2,t),c(0,.81,f*4.387,1.54,.49,.018,e),c(0,2.64,f*4.25,1.83,.82,.24,t),c(0,2.68,f*4.377,1.64,.54,.018,e),c(0,4.38,f*4.28,1.78,.26,.15,t),c(0,.36,f*4.34,1.78,.13,.14,o);for(let[d,p]of[[1.65,1.22],[3.68,1.29]]){r.pane(0,d,f*4.355,1.78,p-.09,f<0?Math.PI:0);for(let g of[-.886,-.298,.298,.886])c(g,d,f*4.37,.084,p,.1,t);c(0,d+p/2-.027,f*4.37,1.86,.058,.1,t),c(0,d-p/2+.027,f*4.37,1.86,.058,.1,t)}c(0,4.77,f*3.82,.89,.18,.26,e),s.rod([0,.729,f*4.4],[0,.729,f*4.45],.15,a),s.rod([0,.729,f*4.45],[0,.729,f*4.47],.115,f>0?16772523:15575649);for(let d of[-1,1])s.rod([d*.67,.56,f*4.4],[d*.67,.56,f*4.435],.054,10237738)}for(let f of[-1.52,1.52]){s.rod([-.69,.29,f],[.69,.29,f],.1,o);for(let d of[-nh/2,nh/2])s.rod([d-.09,.31,f],[d+.09,.31,f],.3,o),s.rod([d+.095,.31,f],[d+.11,.31,f],.178,5000521)}c(.43,1.47,3.58,.38,.64,.28,5076105),s.rod([.43,1.83,3.6],[.43,2.06,3.6],.12,12421988),c(.43,2.045,3.58,.24,.08,.24,2435883),c(0,4.76,.63,.46,.16,.51,o),s.rod([0,4.81,.64],[0,$i-.04,-2.68],.047,o),s.rod([0,4.75,.17],[0,5.21,-.91],.024,a),c(0,$i-.035,-2.69,.13,.064,.27,4275764);let h=new ce,u=new $t(s.finish(),new Qe({vertexColors:!0,roughness:.55,metalness:.09}));return u.receiveShadow=!0,h.add(u,new $t(r.finish(),_v)),h}function Av(){let n=[];function t(e,i,s,r,o,a,l,c=1){let h=new Ie(e,i);h.rotateY(a),h.translate(s,r,o);let u=h.attributes.uv;for(let f=0;f<u.count;f++)u.setXY(f,.001+u.getX(f)*(c-.002),1-(l+1)/4+.004+u.getY(f)*.242);n.push(h)}for(let e of[-1,1]){let i=e>0?0:Math.PI;t(.99,.32,0,2.68,e*4.39,i,1,.25),t(.85,.13,0,4.775,e*3.953,i,2,.25),t(5,.43,e*1.019,2.7,0,e*Math.PI/2,0)}return If(n)}function Rv(n,t){let[e,i,s,,r]=sh[n],[o,a]=Cf[t],l=c=>"#"+c.toString(16).padStart(6,"0");return rh((c,h)=>{c.fillStyle=l(s),c.fillRect(0,0,h,128),c.fillStyle=l(i),c.fillRect(0,9,h,4),c.fillRect(0,115,h,4),c.textAlign="center",c.font="bold 53px serif",c.fillText(r,h/2,83,h-68),c.fillStyle="#1a2521",c.fillRect(0,128,256,128),c.fillStyle="#f8e6b4",c.font="bold 46px sans-serif",c.fillText(o,128,185,241),c.font="bold 24px sans-serif",c.fillText(a,128,226,244),c.fillStyle="#ede3c5",c.fillRect(0,256,256,128),c.fillStyle="#3f4e43",c.font="bold 87px sans-serif",c.fillText(String(e),128,351)},1024,512)}function Cv(){let t=new Uint8Array(4096);for(let s=0;s<32;s++){let r=(s-15.5)/16;for(let o=0;o<32;o++){let a=(o-15.5)/16;t[(s*32+o)*4+3]=Math.round(84*Math.exp(-((a*1.9)**4+(r*1.15)**10)))}}let e=new Gi(t,32,32);e.magFilter=e.minFilter=$e,e.needsUpdate=!0;let i=new $t(new Ie(3.4,10.2),new ve({map:e,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.021,i}var Sa=7.2,Iv=1.25;function Pv(n){let t=[],e=n.length-(n.closed?0:4.6),i=n.stops.sort((o,a)=>o-a).filter(o=>o>12&&o<e-12),s=n.closed?0:4.6,r=0;for(let o of[...i,e]){let a=(o-s)/Sa,l=Math.min(Iv,a),c=!n.closed||s>0?l:0,h=!n.closed||o<e?l:0,u=a+(c+h)/2,f=o===e?0:6.4;t.push({from:s,to:o,start:r,duration:u,dwell:f,acceleration:c,braking:h}),s=o,r+=u+f}return{trips:t,cycle:r+(n.closed?0:3)}}function Rf(n,t){let e=0,i=n.trips.length-1;for(;e<i;){let o=e+i+1>>1;n.trips[o].start<=t?e=o:i=o-1}let s=n.trips[e],r=t-s.start;return r<s.acceleration?s.from+Sa*r*r/(2*s.acceleration):r<=s.duration-s.braking?s.from+Sa*(r-s.acceleration/2):r<=s.duration?s.to-Sa*(s.duration-r)**2/(2*s.braking):r<s.duration+s.dwell?s.to:null}function Pf(n,t,e){if(!t.tracks?.length)return()=>{};let i=Sv(t.tracks),s=Tv(n,i,t.tramStops||[],e),r=[];for(let d of i.trails){if(d.length<58)continue;let p=Pv(d),g=d.spans.reduce((_,T)=>T.a.x<_.a.x?T:_),x=(d.spans.reduce((_,T)=>T.a.x>_.a.x?T:_).start-g.start+d.length)%d.length,v=d.spans.reduce((_,T)=>T.a.z>_.a.z?T:_).start,y=Math.max(1,Math.round(d.length/205));for(let _=0;_<y;_++){let T=(r.length+Math.round(d.length))%sh.length;r.push({trail:d,service:p,offset:(_+.34)*p.cycle/y,variant:T,west:g.start,eastboundLength:x,turnaround:v,model:null,labels:null})}}let o=new Map,a=new Map,l=Av(),c=Cv(),h={},u={},f={};return(d,p,g)=>{s(d,p);for(let m of r){let x=(g+m.offset)%m.service.cycle,v=Rf(m.service,x);if(v!==null){let w=Rr(m.trail,v,h);if(Math.abs(h.z-3307)<8&&Math.abs(h.x-1510)<44&&(g%32<16||g%32>30)){let A=w.dx>0?1494-h.x:h.x-1527;if(A>=-2&&A<10){let b=g-(m.lastTime??g),M=Math.min(b,Math.max(0,b*(1-A/10)));m.offset=(m.offset-M+m.service.cycle)%m.service.cycle,x=(g+m.offset)%m.service.cycle,v=Rf(m.service,x),v!==null&&Rr(m.trail,v,h)}}}m.lastTime=g;let y=v!==null&&(h.x-d)**2+(h.z-p)**2<255**2;if(m.model&&(m.model.visible=y),!y)continue;let _=(v-m.west+m.trail.length)%m.trail.length,T=0;m.trail.closed?T=+(_<m.eastboundLength):v<m.turnaround&&(T=2);let S=m.variant*Cf.length+T;a.has(S)||a.set(S,Rv(m.variant,T)),m.model||(o.has(m.variant)||o.set(m.variant,Ev(m.variant)),m.model=o.get(m.variant).clone(),m.model.add(c.clone()),m.labels=new $t(l,a.get(S)),m.labels.material&&m.model.add(m.labels),n.add(m.model)),m.labels.material=a.get(S),Rr(m.trail,v+1.52,u),Rr(m.trail,v-1.52,f),m.model.position.set((u.x+f.x)/2,0,(u.z+f.z)/2),m.model.rotation.y=Math.atan2(u.x-f.x,u.z-f.z)}}}var Te=.135,ni=128,Ki=32,Ta=9148054,Vs=4279888,Lv=11119008,Uv=4683879,Dv='Arial, "Noto Sans CJK TC", "PingFang TC", sans-serif',zv=/^(primary|secondary|trunk)(?:_link)?$/,Nv=[["Sham Shui Po","\u6DF1\u6C34\u57D7",-785,-2292],["Prince Edward","\u592A\u5B50",-175,-1601],["Mong Kok","\u65FA\u89D2",-69,-1057],["Mong Kok East","\u65FA\u89D2\u6771",272,-1330],["Olympic","\u5967\u904B",-1005,-867],["Yau Ma Tei","\u6CB9\u9EBB\u5730",57,-334],["Jordan","\u4F50\u6566",172,558],["Tsim Sha Tsui","\u5C16\u6C99\u5480",240,1373],["East Tsim Sha Tsui","\u5C16\u6771",449,1535],["Kowloon","\u4E5D\u9F8D",-865,562],["Austin","\u67EF\u58EB\u7538",-350,638],["Hung Hom","\u7D05\u78E1",1262,786],["Ho Man Tin","\u4F55\u6587\u7530",1303,69],["To Kwa Wan","\u571F\u74DC\u7063",1818,-772],["Whampoa","\u9EC3\u57D4",2013,561],["Nam Cheong","\u5357\u660C",-1699,-1801],["Shek Kip Mei","\u77F3\u7864\u5C3E",-115,-2425],["Sung Wong Toi","\u5B8B\u7687\u81FA",2171,-1751],["Kennedy Town","\u5805\u5C3C\u5730\u57CE",-4288,3187],["HKU","\u9999\u6E2F\u5927\u5B78",-3554,2882],["Sai Ying Pun","\u897F\u71DF\u76E4",-2819,2720],["Sheung Wan","\u4E0A\u74B0",-1788,2570],["Hong Kong","\u9999\u6E2F",-1289,2911],["Central","\u4E2D\u74B0",-1142,3134],["Admiralty","\u91D1\u9418",-506,3432],["Wan Chai","\u7063\u4ED4",295,3590],["Exhibition Centre","\u6703\u5C55",586,3144],["Causeway Bay","\u9285\u947C\u7063",1374,3319],["Tin Hau","\u5929\u540E",2258,3070],["Fortress Hill","\u70AE\u53F0\u5C71",2402,2485],["North Point","\u5317\u89D2",3169,2114],["Quarry Bay","\u9C02\u9B5A\u6D8C",4018,2418],["Tai Koo","\u592A\u53E4",4773,2809],["Sai Wan Ho","\u897F\u7063\u6CB3",5388,3142],["Shau Kei Wan","\u7B72\u7B95\u7063",6068,3426],["Heng Fa Chuen","\u674F\u82B1\u90A8",7183,3691],["Chai Wan","\u67F4\u7063",6917,5027],["Ocean Park","\u6D77\u6D0B\u516C\u5712",445,6805],["Wong Chuk Hang","\u9EC3\u7AF9\u5751",-256,6881],["Lei Tung","\u5229\u6771",-1450,7541],["South Horizons","\u6D77\u6021\u534A\u5CF6",-2194,7426]];function Cr(n,t,e=Ki){return`${Math.floor(n/e)},${Math.floor(t/e)}`}function Ji(n,t,e,i,s,r){for(let o=Math.floor(e/Ki);o<=Math.floor(s/Ki);o++)for(let a=Math.floor(i/Ki);a<=Math.floor(r/Ki);a++){let l=`${o},${a}`;n.has(l)||n.set(l,[]),n.get(l).push(t)}}function Fv(n,t){let e=new Map,i=new Map;for(let l of n)if(!(!(l.w>2)||l.tunnel))for(let c=1;c<l.p.length;c++){let[h,u]=l.p[c-1],[f,d]=l.p[c],p=Math.hypot(f-h,d-u);if(p<.06)continue;let g={x:h,z:u,length:p,dx:(f-h)/p,dz:(d-u)/p,half:l.w/2,kind:l.kind,name:l.en||l.name,zh:l.zh},m=g.half+20;Ji(e,g,Math.min(h,f)-m,Math.min(u,d)-m,Math.max(h,f)+m,Math.max(u,d)+m)}for(let l of t){let c=l.p.map(u=>u[0]),h=l.p.map(u=>u[1]);Ji(i,l.p,Math.min(...c),Math.min(...h),Math.max(...c),Math.max(...h))}function s(l,c){for(let h of i.get(Cr(l,c))||[]){let u=!1;for(let f=0,d=h.length-1;f<h.length;d=f++){let[p,g]=h[f],[m,x]=h[d];g>c!=x>c&&l<(m-p)*(c-g)/(x-g)+p&&(u=!u)}if(u)return!0}return!1}function r(l,c){let h=1/0;for(let u of e.get(Cr(l,c))||[]){let f=Math.max(0,Math.min(u.length,(l-u.x)*u.dx+(c-u.z)*u.dz));h=Math.min(h,Math.hypot(l-u.x-f*u.dx,c-u.z-f*u.dz)-u.half)}return h}function o(l,c,h){let u=[];for(let f of e.get(Cr(l,c))||[]){let d=Math.max(0,Math.min(f.length,(l-f.x)*f.dx+(c-f.z)*f.dz)),p=f.x+d*f.dx,g=f.z+d*f.dz,m=Math.sign((c-g)*f.dx-(l-p)*f.dz)||1,x=-f.dz*m,v=f.dx*m,y=Math.hypot(l-p,c-g)-f.half;if(y>h||y<-5)continue;let _={x:p+x*(f.half+.6),z:g+v*(f.half+.6),dx:f.dx*m,dz:f.dz*m},T=Math.hypot(l-_.x,c-_.z)+(zv.test(f.kind)?0:1.4);u.push({..._,edge:f,score:T})}return u.sort((f,d)=>f.score-d.score),u.find(f=>r(f.x,f.z)>.19&&!s(f.x,f.z))}function a(l,c=0,h=0){for(let u of[-c/2,0,c/2])for(let f of[-h/2,h/2]){let d=At(l,u,f);if(r(d.x,d.z)<.16||s(d.x,d.z))return!1}return!0}return{curb:o,roadClearance:r,insideBuilding:s,free:a}}function At(n,t,e){return{...n,x:n.x+n.dx*t-n.dz*e,z:n.z+n.dz*t+n.dx*e}}function Ir(n,t){let e=Math.hypot(t[0]-n[0],t[1]-n[1]);return{x:n[0],z:n[1],dx:(t[0]-n[0])/e,dz:(t[1]-n[1])/e,length:e}}function Ov(){let n=[],t=new Map,e=1024;function i(s,r,o,a){if(t.has(s))return t.get(s);let l=n.at(-1);if(l&&l.x+r+2>e&&(l.x=2,l.y+=l.row,l.row=0),!l||l.y+o+2>e){let d=document.createElement("canvas");d.width=d.height=e;let p=new Ue(d);p.colorSpace=ue,p.anisotropy=4,l={c:d.getContext("2d"),x:2,y:2,row:0,material:new ve({map:p,alphaTest:.42,toneMapped:!1})},n.push(l)}let{x:c,y:h,c:u}=l;u.save(),u.translate(c,h),u.beginPath(),u.rect(0,0,r,o),u.clip(),a(u,r,o),u.restore();let f={material:l.material,u:(c+.5)/e,v:1-(h+o-.5)/e,U:(c+r-.5)/e,V:1-(h+.5)/e};return t.set(s,f),l.x+=r+4,l.row=Math.max(l.row,o+4),f}return i}function Df(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#ba172b",n.beginPath(),n.arc(0,0,1,0,Math.PI*2),n.fill(),n.lineWidth=.13,n.lineCap="round",n.strokeStyle="white",n.beginPath(),n.moveTo(0,-.68),n.lineTo(0,.68),n.moveTo(-.51,-.53),n.bezierCurveTo(-.53,-.19,-.21,-.12,0,-.12),n.bezierCurveTo(.21,-.12,.53,-.19,.51,-.53),n.moveTo(-.51,.53),n.bezierCurveTo(-.53,.19,-.21,.12,0,.12),n.bezierCurveTo(.21,.12,.53,.19,.51,.53),n.stroke(),n.restore()}function tn(n,t,e,i,s,r,o=600){n.font=`${o} ${r}px ${Dv}`,n.fillText(t,e,i,s)}function Lf(n,t,e,i){return n(`mtr:${t}:${i}`,256,64,s=>{s.fillStyle="#30363c",s.fillRect(0,0,256,64),s.fillStyle="#51595e",s.fillRect(0,59,256,5),Df(s,31,32,21),s.fillStyle="#f3f5f7",tn(s,e,61,29,i?123:179,22),tn(s,t,61,48,i?123:179,16),i&&(s.fillStyle="#178653",s.fillRect(188,9,23,46),s.fillStyle="#f7fcf6",tn(s,"\u51FA\u53E3",189,28,20,12),tn(s,"EXIT",191,44,17,8),s.fillStyle="#267293",s.fillRect(214,9,38,46),s.fillStyle="#f7fbff",tn(s,i,218,44,30,29,700))})}function Bv(n,t,e){let i=t.name||"Bus Stop",s=t.zh||t["name:zh"]||"\u5DF4\u58EB\u7AD9",r=`bus:${e}:${i}:${s}`;return n(r,96,128,o=>{o.fillStyle=e?"#ffd439":"#b51728",o.fillRect(0,0,96,128),o.fillStyle=e?"#173c75":"#f9f7ec",tn(o,e?"\u57CE\u5DF4 CITYBUS":"\u4E5D\u5DF4 KMB",7,19,83,17,750),o.fillStyle="#f5f2e9",o.fillRect(5,27,86,95),o.fillStyle="#16202b",tn(o,s,10,43,76,13),tn(o,i,10,54,76,9);for(let a=62;a<115;a+=11)o.fillStyle=a===62?e?"#244b76":"#a32230":"#575e62",o.fillRect(10,a,16,6),o.fillStyle="#959da0",o.fillRect(31,a,49,2),o.fillRect(31,a+4,34,1)})}function kv(n){return n("kmb-middle-road",128,160,t=>{t.fillStyle="#ad1c36",t.beginPath(),t.arc(64,62,59,0,Math.PI*2),t.fill(),t.fillRect(9,127,110,31),t.fillStyle="#f7f3ee",tn(t,"\u4E5D\u5DF4 KMB",30,27,67,17,750),tn(t,"BUS STOP",29,105,70,17,750),tn(t,"\u5C16\u6C99\u5480\u4E2D\u9593\u9053",23,139,84,11),tn(t,"MIDDLE ROAD TSIM SHA TSUI",17,153,95,8,750),t.fillRect(20,37,88,50),t.strokeStyle="#a7a2a0",t.beginPath();for(let e=1;e<4;e++)t.moveTo(20+22*e,37),t.lineTo(20+22*e,87),t.moveTo(20,37+12.5*e),t.lineTo(108,37+12.5*e);t.stroke(),t.fillStyle="#313032",tn(t,"\u8DEF\u7DDA\u865F  ROUTE NOS.",26,47,75,9,750);for(let e=54;e<81;e+=12)for(let i=26;i<100;i+=22)t.fillRect(i,e,10,5)})}function Hv(n){let t=new Map,e=new Fe,i=new Fe({transparent:!0,opacity:.39,depthWrite:!1}),s=new Ce(1,1,1),r=new de,o=new Nt;function a(f){let d=Cr(f.x,f.z,ni);return t.has(d)||t.set(d,{x:(Math.floor(f.x/ni)+.5)*ni,z:(Math.floor(f.z/ni)+.5)*ni,boxes:new Map,faces:new Map}),t.get(d)}function l(f,d,p,g,m,x,v=!1,y=0,_=0){let T=a(f),S=v?i:e;T.boxes.has(S)||T.boxes.set(S,[]),T.boxes.get(S).push({p:f,y:d,length:p,height:g,width:m,hex:x,roll:y,pitch:_})}function c(f,d,p,g,m,x,v=m){let y=Ir([f.x,f.z],[p.x,p.z]);y.length<.025||l(At(y,y.length/2,0),(d+g)/2,Math.hypot(y.length,g-d),m,v,x,!1,0,Math.atan2(g-d,y.length))}function h(f,d,p,g,m,x=!1){let v=a(f);v.faces.has(m.material)||v.faces.set(m.material,{pos:[],uv:[]});let{pos:y,uv:_}=v.faces.get(m.material),T=At(f,(x?1:-1)*p/2,0),S=At(f,(x?-1:1)*p/2,0),w=[T.x,d-g/2,T.z],A=[S.x,d-g/2,S.z],b=[T.x,d+g/2,T.z],M=[S.x,d+g/2,S.z];y.push(...w,...A,...M,...w,...M,...b);let{u:E,v:I,U,V:z}=m;_.push(E,I,U,I,U,z,E,I,U,z,E,z)}function u(){for(let p of t.values()){let g=new ce;for(let[m,x]of p.boxes){let v=new je(s,m,x.length);for(let y=0;y<x.length;y++){let{p:_,y:T,length:S,height:w,width:A,hex:b,roll:M,pitch:E}=x[y];r.position.set(_.x,T,_.z),r.rotation.set(M,-Math.atan2(_.dz,_.dx),E,"YZX"),r.scale.set(S,w,A),r.updateMatrix(),v.setMatrixAt(y,r.matrix),v.setColorAt(y,o.setHex(b))}v.receiveShadow=m===e,g.add(v)}for(let[m,{pos:x,uv:v}]of p.faces){let y=new ee;y.setAttribute("position",new Vt(x,3)),y.setAttribute("uv",new Vt(v,2)),g.add(new $t(y,m))}p.boxes.clear(),p.faces.clear(),p.chunk=g,g.visible=!1,n.add(g)}let f=1/0,d=1/0;return(p,g)=>{if(!(Math.abs(f-p)<12&&Math.abs(d-g)<12)){f=p,d=g;for(let m of t.values())m.chunk.visible=Math.abs(p-m.x)<415&&Math.abs(g-m.z)<415}}}return{box:l,beam:c,sign:h,flush:u}}function Vv(n,t){if(n.z>1200&&n.z<1850&&n.x>90&&n.x<700)return/^[J-NP-R]/.test(n.ref)?["East Tsim Sha Tsui","\u5C16\u6771"]:["Tsim Sha Tsui","\u5C16\u6C99\u5480"];if(n.x>-1390&&n.x<-935&&n.z>3e3&&n.z<3270)return["Central","\u4E2D\u74B0"];let e=["MTR","\u6E2F\u9435"],i=390;for(let[s,r,o,a]of t){let l=Math.hypot(o-n.x,a-n.z);if(l<310&&[n.station,n.name].some(c=>c===s||c===r))return[s,r];l<i&&(i=l,e=[s,r])}return e}function oh(n,t,e,i,s,r,o,a=!1,l=5){let c=s/l,h=u=>e+r*(1-(2*u/s)**2);for(let u=0;u<l;u++){let f=u*c-s/2,d=f+c,p=h(f),g=h(d),m=-Math.atan2(g-p,c);n.box(At(t,0,(f+d)/2),(p+g)/2,i,.09,Math.hypot(c,g-p)+.025,o,a,m)}}function Gv(n,t,e){n.box(t,3.39,7.2,.52,8.25,11579306),n.box(At(t,7.2/2,0),1.69,.28,3.38,8.25,2764848),n.box(t,Te+.11,7.2,.22,8.25,7304561);for(let l of[-1,1]){let c=At(t,0,l*3.895);n.box(c,1.68,7.2,3.36,.46,11579306),n.box(At(c,0,-l*.27),.96,7.2-.66,.047,.05,Ta)}for(let l=0;l<3;l++){let c=.084*(l+1);n.box(At(t,-7.2/2-.9+l*.32,0),Te+c/2,.33,c,8.25-.48,11579306)}n.box(At(t,-7.2/2-1.13,0),Te+.01,.33,.02,8.25-.48,13675863),n.box(At(t,-7.2/2-2.58,.7),Te+.01,2.6,.02,.31,13675863);let a={...At(t,-7.2/2-.045,0),dx:-t.dz,dz:t.dx};n.box(a,3.15,8.25-.85,.41,.14,Vs),n.sign(At(a,0,.078),3.15,2.6,.4,e),n.box(At(t,0,-8.25/2),2.5,1.75,.44,.12,Vs),n.sign(At(t,0,-8.25/2-.065),2.5,1.75,.438,e,!0)}function Wv(n,t,e,i,s,r){let[o,a]=Vv(i,s),l=String(i.ref||"").trim().slice(0,4),c=e.curb(i.x,i.z,21);if(o==="Central"&&l==="K"){let B={x:i.x,z:i.z,dx:.294,dz:-.956},k=At(B,-4,0);e.free(k,7.2,8.25)&&Gv(n,k,Lf(t,o,a,l));return}if(!c)return;let h=`${o}:${l}`;if(r.some(B=>B.unique===h&&Math.hypot(B.x-i.x,B.z-i.z)<6))return;r.push({x:i.x,z:i.z,unique:h});let u=Lf(t,o,a,l),f=t("mtr-roundel",64,64,B=>Df(B,32,32,29)),d=/SOGO|Landmark|iSQUARE|World-Wide House|Alexandra House|Hysan Place|Chater House|Times Square|K11/i.test(i.destination||i.name),p=e.insideBuilding(i.x,i.z),g=[At(c,0,.25),At(c,1.4,.4),At(c,-1.4,.4),c].find(B=>e.free(B,.45,.23)),m={x:i.x,z:i.z,dx:c.dx,dz:c.dz},x;for(let[B,k]of[[5.6,2.7],[4.5,2.15],[3.4,1.55]]){if(d||p||x)break;let W=[m,At(c,0,k/2+.15),At(c,1.8,k/2+.15),At(c,-1.8,k/2+.15)].find(L=>Math.hypot(i.x-L.x,i.z-L.z)<6.8&&e.free(L,B,k));W&&(x={p:W,length:B,width:k})}if(g){let B=g;n.box(B,Te+1.39,.115,2.78,.105,Ta),n.box(B,Te+.065,.24,.13,.23,Vs),n.sign(At(B,0,.065),2.84,.63,.63,f),n.sign(At(B,0,-.065),2.84,.63,.63,f,!0),x||(n.box(B,2.31,1.16,.29,.095,Vs),n.sign(At(B,0,.052),2.31,1.15,.2875,u),n.sign(At(B,0,-.052),2.31,1.15,.2875,u,!0))}if(!x)return;let{p:v,length:y,width:_}=x,T=2.6,S=o==="Mong Kok"&&l==="D2",w=o==="Mong Kok"||o==="Tsim Sha Tsui",A=w?11186605:7568757,b=w?7837582:4024153,M=w?9870747:10921112;n.box(v,Te+.016,y,.032,_,3423293);for(let B=0;B<7;B++){let k=At(v,-y*.27+B*y*.075,0);n.box(k,Te+.025,y*.072,.033,_-.27,B===0?13742156:B%2?5594716:6383973),n.box(At(k,-y*.034,0),Te+.047,.026,.008,_-.28,B===0?15844428:10462106)}n.box(At(v,y/2-.11,0),1.13,.16,2,_-.14,2502192),n.box(At(v,-y/2-.23,0),Te+.009,.34,.018,_*.81,11900228);for(let B of[-1,1]){let k=At(v,0,B*(_/2-.08));n.box(k,Te+.53,y,1.06,.15,M),n.box(k,1.26,y+.05,.1,.2,A),n.box(k,1.92,y-.22,1.19,.035,Uv,!0),n.box(k,T-.1,y+.1,.18,.12,A),n.box(At(k,.34,-B*.16),.98,y*.68,.037,.046,11909032);for(let j of[-.48,-.17,.17,.48])n.box(At(k,j*y,0),1.95,.075,1.26,.095,A)}if(oh(n,v,T,y+.58,_+.47,.16,b,w),S){let B=At(v,-y/2-.45,0);n.box(B,T+.105,1.18,.22,_+.74,12106418);for(let k of[-1,1]){let j=At(v,-y/2+.07,k*(_/2-.07));n.box(j,Te+1.18,.29,2.32,.28,11449003),n.box(At(j,-.155,0),Te+1.24,.025,1.58,.045,10102577)}}let E=At(v,-y/2-.06,0),I={x:E.x,z:E.z,dx:-v.dz,dz:v.dx};n.box(I,T-.15,_,_/4,.11,Vs),n.sign(At(I,0,.062),T-.15,_,_/4,u);let U=At(v,0,-_/2),z=Math.min(y*.63,2.75);n.box(U,T-.35,z,z/4,.12,Vs),n.sign(At(U,0,-.067),T-.35,z,z/4,u,!0)}function wa(n,t,e){let i=Math.floor(t.x/Ki),s=Math.floor(t.z/Ki);for(let r=i-1;r<=i+1;r++)for(let o=s-1;o<=s+1;o++)if((n.get(`${r},${o}`)||[]).some(a=>Math.hypot(t.x-a.x,t.z-a.z)<e))return!0;return!1}function Xv(n,t,e,i,s,r,o){let a=e.curb(i.x,i.z,9);if(!a||wa(r,a,4.8))return;let l=At(a,0,.17);if(!e.free(l,.65,.2))return;Ji(r,l,l.x,l.z,l.x,l.z);let c=/ctb|citybus|城巴|nwfb|新巴/i.test(i.operator||"")||!i.operator&&i.z>2160,h=c?15778865:12000561,u=!c&&i.name==="Middle Road Tsim Sha Tsui",f=i.zh||(a.edge.name&&i.name?.includes(a.edge.name)?a.edge.zh:void 0),d=u?kv(t):Bv(t,{...i,zh:f},c),p=u?.76:.62,g=u?.95:.827;n.box(l,Te+1.03,.088,2.06,.088,c?2377067:Ta),n.box(l,Te+.075,.2,.15,.18,Ta),u||n.box(l,2.17,p,g,.085,h),n.sign(At(l,0,.049),2.17,p,g,d),n.sign(At(l,0,-.049),2.17,p,g,d,!0);let m=i.shelter==="yes"||i.shelter===!0||wa(s,l,12),x=/Nathan Road|Salisbury Road|Hennessy Road|Des Voeux Road Central|Queensway|Gloucester Road/.test(a.edge.name||"");if(!m&&(i.shelter==="no"||!x||!i.name)||wa(o,l,22))return;let v=[4.4,-4.4,5.8,-5.8].map(S=>At(l,S,1.08)).find(S=>e.free(S,6.4,1.73));if(!v)return;Ji(o,v,v.x,v.z,v.x,v.z);let y=c?6783624:7439226,_=7897727;for(let S of[-2.66,0,2.66]){let w=At(v,S,.65);n.box(w,Te+1.19,.13,2.38,.14,_),n.box(At(w,0,-.4),2.52,.097,.12,1.2,_)}oh(n,v,2.62,6.05,1.94,.19,y),n.box(At(v,0,-.94),2.6,6.11,.16,.095,_),n.box(At(v,0,-.996),2.61,6.12,.046,.018,h),n.box(At(v,0,.67),1.44,5.35,1.38,.033,7442313,!0),n.box(At(v,0,.65),.76,5.4,.079,.1,_),n.box(At(v,-1.58,.3),Te+.48,1.58,.115,.35,10199448),n.box(At(v,-1.58,.31),Te+.22,.11,.44,.28,_);let T=t("bus-shelter",192,40,S=>{S.fillStyle="#ebc741",S.fillRect(0,0,192,40),S.fillStyle="#20282b",tn(S,"\u5DF4\u58EB\u7AD9  BUS STOP",12,29,165,23,750)});n.sign(At(v,1.92,-.999),2.602,1.18,.245,T,!0)}function Uf(n,t){let e=n.z>1320&&n.z<1870&&n.x>340&&n.x<1080,i=n.z>-1400&&n.z<-1120&&n.x>-155&&n.x<160,s=n.z>3070&&n.z<3730&&n.x>-550&&n.x<1100,r=n.z>2710&&n.z<3280&&n.x>-1750&&n.x<-570,o=e;return{roofed:t.covered==="yes"||t.covered===!0||t.covered!=="no"&&(e||s),roof:e?5536360:i?4153688:r?12173242:11120808,deck:r?9608602:Lv,trim:o?14146004:i?11770766:s?12107181:10397604,handrail:r?9676200:7437944,truss:o,glazed:e||r}}function qv(n){let t=[];for(let e=0;e<n.length;e++){let i=n[e],s=t.at(-1),r=n[e+1];if(s){let o=Ir(s,i);if(o.length<.18)continue;if(r){let a=Ir(i,r);if(a.length>.2&&o.dx*a.dx+o.dz*a.dz>.9986)continue}}t.push(i)}return t}function Yv(n,t,e,i,s,r,o){t.roadClearance(i.x,i.z)<.85||t.insideBuilding(i.x,i.z)||wa(e,i,8.6)||(Ji(e,i,i.x,i.z,i.x,i.z),n.box(i,Te+.12,1.02,.24,1.27,10001813),n.box(i,(s+Te-.51)/2,.71,s-Te-.51,o>4?.95:.78,r.deck),n.box(i,s-.66,1.22,.31,Math.min(2.6,o-.45),r.deck))}function Zv(n,t,e,i,s,r,o){let a=Math.max(1,Math.ceil(i.length/5.7)),l=i.length/a;for(let c=0;c<a;c++){let h=At(i,l*(c+.5),0),u=l+.04;n.box(h,r-.28,u,.55,s,o.deck),n.box(h,r+.023,u,.052,s,8752514),o.roofed&&(oh(n,h,r+2.82,u,s+.43,o.truss?.17:.3,o.roof,!1,3),n.box(At(h,-.5*l+.1,0),r+2.77,.13,.11,s+.24,o.trim));for(let f of[-1,1]){let d=At(h,0,f*(s/2-.075));if(n.box(d,r-.03,u,.2,.12,o.trim),n.box(d,r+1.06,u,.055,.066,o.handrail),n.box(d,r+.26,u,.045,.046,o.handrail),o.glazed?n.box(d,r+.62,u-.04,.81,.042,7312784,!0):(n.sign(At(d,0,.012),r+.65,l,.8,o.rails),n.sign(At(d,0,-.012),r+.65,l,.8,o.rails,!0)),o.roofed){let p=At(d,-.5*l+.055,0);n.box(p,r+1.4,.14,2.83,.14,o.trim),n.box(At(d,0,f*.17),r+2.79,u,.12,.095,o.trim),o.truss&&l>2.3&&(n.beam(p,r+.04,At(d,0,0),r+2.7,.14,o.trim,.13),n.beam(At(d,0,0),r+2.7,At(d,.49*l,0),r+.04,.14,o.trim,.13))}}}if(i.length>4.5){let c=Math.max(2,Math.ceil(i.length/5));for(let h=0;h<=c;h++){let u=At(i,i.length*h/c,0);(h===0||h===c||h%4===0||t.roadClearance(u.x,u.z)<2.2)&&Yv(n,t,e,u,r,o,s)}}}function $v(n,t,e,i,s,r,o){let a=o?e.slice().reverse():e,l=[],c=0;for(let u=1;u<a.length;u++){let f=Ir(a[u-1],a[u]);f.length<.18||(l.push({...f,offset:c}),c+=f.length)}if(c<4)return;let h=(s-Te)/c;h=Math.min(h,.71);for(let u of l){let f=Math.ceil(u.length/.34),d=u.length/f,p=At(u,u.length/2,0);if(s-(u.offset+u.length/2)*h<4.6&&t.roadClearance(p.x,p.z)<.15)return;for(let v=0;v<f;v++){let y=At(u,d*(v+.5),0),_=s-(u.offset+d*v)*h;n.box(y,_-.18,d+.018,.36,i,r.deck),n.box(At(y,d*.41,0),_+.012,.048,.025,i-.08,11183765)}let m=s-u.offset*h,x=m-u.length*h;for(let v of[-1,1]){let y=At(u,0,v*i/2),_=At(u,u.length,v*i/2);n.beam(y,m+.98,_,x+.98,.075,r.trim),n.beam(y,m+.25,_,x+.25,.05,r.handrail);for(let T=0;T<f;T+=3){let S=At(y,T*d,0);n.box(S,m-T*d*h+.54,.035,.91,.035,r.handrail)}}r.roofed&&n.beam(u,m+2.62,At(u,u.length,0),x+2.62,.11,r.roof,i+.28)}}function Kv(n,t,e,i){let s=new Map,r=new Map,o=[],a=t("bridge-railings",256,32,l=>{l.fillStyle="#788680";for(let c=7;c<256;c+=16)l.fillRect(c,0,3,32)});for(let l of i){if(l.p.length<2||l.name==="Avenue of Stars")continue;let c=qv(l.p);if(c.length<2)continue;if(l.kind==="steps"||l.highway==="steps"){o.push({...l,p:c});continue}let h=[],u=!1;for(let g=1;g<c.length;g++){let m=Ir(c[g-1],c[g]),x=Math.max(2,Math.ceil(m.length/10));for(let v=0;v<=x;v++){let y=At(m,m.length*v/x,0);e.roadClearance(y.x,y.z)<(l.covered==="yes"?8:3.5)&&(u=!0)}h.push(m)}if(!u)continue;let f=Uf(h[0],l);f.rails=a;let d=Math.max(1.55,Math.min(7,Number(l.width)||3.65)),p=5.62+Math.max(0,Math.min(2,(Number(l.layer)||1)-1))*2.54;for(let g of h)Zv(n,e,s,g,d,p,f);for(let[g,m]of c)Ji(r,{x:g,z:m,deckY:p},g-4,m-4,g+4,m+4)}for(let l of o){let c=l.p,h=c[0],u=c.at(-1),f=([m,x])=>(r.get(Cr(m,x))||[]).filter(v=>Math.hypot(m-v.x,x-v.z)<3.5).sort((v,y)=>Math.hypot(m-v.x,x-v.z)-Math.hypot(m-y.x,x-y.z))[0],d=f(h),p=f(u);if(!!d==!!p)continue;let g=d||p;$v(n,e,c,Math.max(1.45,Math.min(3,Number(l.width)||2.2)),g.deckY,Uf(g,l),!!p)}}function zf(n,t){let e=new ce;e.name="Mapped transit entrances, bus stops and footbridges";let i=Hv(e),s=Ov(),r=Fv(t.roads||[],t.buildings||[]),o=new Map,a=new Map,l=new Map,c=Nv.slice(),h=t.stations||[];for(let d of h)/MTR|香港鐵路/i.test(d.operator||"")&&!c.some(p=>p[0]===d.name)&&c.push([d.name,d.zh||"\u6E2F\u9435",d.x,d.z]);let u=[];for(let d of t.exits||[])Wv(i,s,r,d,c,u);for(let d of t.busShelters||[]){let p=d.x??d[0],g=d.z??d[1];Number.isFinite(p)&&Number.isFinite(g)&&Ji(o,{x:p,z:g},p,g,p,g)}let f=(t.busStops||[]).slice().sort((d,p)=>Math.floor(d.x/ni)-Math.floor(p.x/ni)||Math.floor(d.z/ni)-Math.floor(p.z/ni)||+(p.shelter==="yes")-+(d.shelter==="yes"));for(let d of f)Xv(i,s,r,d,o,l,a);return Kv(i,s,r,t.bridges||[]),n.add(e),i.flush()}var Gs=.135,Jv=new Ce(1,1,1),jv=new F(0,1,0);function Ur(n){return n.reduce(([t,e],i)=>[t+i[0]/n.length,e+i[1]/n.length],[0,0])}function xn(n){let t=n.reduce((e,[i,s],r)=>{let[o,a]=n[(r+1)%n.length];return e+i*a-s*o},0);return n.map(([e,i],s)=>{let[r,o]=n[(s+1)%n.length],a=Math.hypot(r-e,o-i),l=Math.sign(t)*(o-i)/a,c=Math.sign(t)*(e-r)/a;return{x:(e+r)/2,z:(i+o)/2,nx:l,nz:c,length:a,angle:Math.atan2(l,c)}}).filter(e=>e.length>.01)}function Mi(n,t,e){return xn(n).reduce((i,s)=>s.length*(s.nx*t+s.nz*e)>i.length*(i.nx*t+i.nz*e)?s:i)}function Oe(n,t,e=0){return[n.x+n.nz*t+n.nx*e,n.z-n.nx*t+n.nz*e]}function gn(n,t){let[e,i]=Ur(n);return n.map(([s,r])=>[e+(s-e)*t,i+(r-i)*t])}function bi(n,t){let e=new ce;e.name=t;let i=new Map,s=new Map,r=new Map,o=new de,a=new F;function l(v){return s.has(v)||s.set(v,new Fe({color:v,side:me})),s.get(v)}function c(v){o.updateMatrix(),i.has(v)||i.set(v,[]),i.get(v).push(o.matrix.clone())}function h(v,y,_,T,S,w,A,b=0){o.position.set(v,y,_),o.rotation.set(0,b,0),o.scale.set(T,S,w),c(A)}function u(v,y,_,T,S,w,A,b=0){let[M,E]=Oe(v,y,b+w/2);h(M,_,E,T,S,w,A,v.angle)}function f(v,y,_,T){a.set(y[0]-v[0],y[1]-v[1],y[2]-v[2]),o.position.set((v[0]+y[0])/2,(v[1]+y[1])/2,(v[2]+y[2])/2),o.scale.set(_,a.length(),_),o.quaternion.setFromUnitVectors(jv,a.normalize()),c(T)}function d(v,y,_=0,T=0,S=0){let w=new $t(v,l(y));return w.position.set(_,T,S),r.has(y)||r.set(y,[]),r.get(y).push(w),w}function p(v,y,_,T){let S=new An(v.map(([A,b])=>new ft(A,-b))),w=new zs(S,{depth:_-y,bevelEnabled:!1});w.rotateX(-Math.PI/2),d(w,T,0,y,0)}function g(v,y){let _=new ee;_.setAttribute("position",new Vt(v.flat(),3)),_.computeVertexNormals(),d(_,y)}function m(v,y,_,T,S,w,A,b,M=.16){if(typeof document>"u")return;let E=document.createElement("canvas");E.width=1024,E.height=Math.max(128,Math.round(E.width*S/T));let I=E.getContext("2d");I.fillStyle=w,I.fillRect(0,0,E.width,E.height),I.fillStyle=A,I.textAlign="center",I.textBaseline="middle";let U=E.height/b.length;if(b.forEach((W,L)=>{I.font=`700 ${Math.floor(U*.69)}px Arial, sans-serif`,I.fillText(W,E.width/2,U*(L+.5),E.width*.92)}),b[1]==="CAUSEWAY BAY"){let et=function(it,dt){I.fillStyle=dt,I.beginPath(),I.arc(0,0,it,0,Math.PI*2),I.fill()},W=E.height,L=I.createRadialGradient(445,414,20,455,370,870);L.addColorStop(0,"#538987"),L.addColorStop(.48,"#174b51"),L.addColorStop(1,"#04151d"),I.fillStyle=L,I.fillRect(0,0,1024,W),I.save(),I.translate(512,408),I.rotate(-.31);let tt=I.createLinearGradient(-258,0,258,0);["#8d572c","#ffd8a9","#ab6946","#ffefce","#cc9664","#91522a","#ffe4ba"].forEach((it,dt)=>tt.addColorStop(dt/6,it)),I.fillStyle=tt,I.fillRect(-107,-500,214,920);for(let it=-500;it<405;it+=27)I.fillStyle="#19090299",I.fillRect(-107,it,214,3),I.fillStyle="#ffffff55",I.fillRect(-107,it+4,214,3);et(267,tt),et(248,"#775336"),et(241,tt),et(228,L),et(223,"#0b2630");for(let it=0;it<60;it++)I.fillStyle=tt,I.fillRect(it%5?-1:-5,-214,it%5?2:10,it%5?10:32),I.rotate(Math.PI/30);I.fillStyle="#fbe8cc",I.font="22px Georgia",I.fillText("H O N G   K O N G",0,-95);for(let[it,dt]of[[-.94,135],[1.04,192],[2.9,197]])I.save(),I.rotate(it),I.fillStyle=tt,I.fillRect(-4,-dt,it===2.9?3:9,dt+20),I.restore();et(14,tt),I.restore(),I.fillStyle="#031c24",I.fillRect(0,802,1024,W-802),I.fillStyle="#faeacd",I.font="102px Georgia",I.fillText("S O G O",512,901),I.font="32px Arial",I.fillText("C A U S E W A Y    B A Y     /     \u9285  \u947C  \u7063",512,999)}let z=new Ue(E);z.colorSpace=ue,z.anisotropy=8;let B=new $t(new Ie(T,S),new ve({map:z})),[k,j]=Oe(v,y,M);B.position.set(k,_,j),B.rotation.y=v.angle,e.add(B)}function x(){for(let[v,y]of r){let _=y.map(S=>{S.updateMatrix();let w=S.geometry.index?S.geometry.toNonIndexed():S.geometry;return w.deleteAttribute("uv"),w.applyMatrix4(S.matrix),w}),T=Hs(_);T.computeBoundingSphere(),e.add(new $t(T,l(v))),_.forEach(S=>S.dispose())}for(let[v,y]of i){let _=new je(Jv,l(v),y.length);y.forEach((T,S)=>_.setMatrixAt(S,T)),_.computeBoundingSphere(),e.add(_)}n.add(e)}return{block:h,panel:u,beam:f,mesh:d,mass:p,surface:g,sign:m,finish:x}}function Pr(n,t,e,i,s,r,o,a,l=.75,c=.69){let h=Math.max(1,Math.round(t.length/r)),u=t.length/h;for(let f=e+s*.5,d=0;f<i;f+=s,d++)for(let p=0;p<h;p++){let g=(p+.5)*u-t.length/2;n.panel(t,g,f,u*l+.13,s*c+.13,.04,o),n.panel(t,g,f,u*l,s*c,.05,a[(d+p*2)%a.length],.04)}}function Lr(n,t,e,i,s,r,o,a,l){let c=[[-s/2,0],[s/2,0],[s/2,r]];for(let p=1;p<=10;p++){let g=Math.PI*p/10;c.push([Math.cos(g)*s/2,r+Math.sin(g)*o])}let[h,u]=Oe(t,e,.04),f=new An(c.map(([p,g])=>new ft(p,g))),d=n.mesh(new Ns(f),l,h,i,u);d.rotation.y=t.angle;for(let p=3;p<c.length;p++){let[g,m]=c[p-1],[x,v]=c[p],y=Oe(t,e+g,.15),_=Oe(t,e+x,.15);n.beam([y[0],i+m,y[1]],[_[0],i+v,_[1]],.15,a)}}function Qv(n,t){let e=bi(n,"Tsim Sha Tsui Clock Tower"),[i,s]=Ur(t.p),r=10047292,o=13548971,a=5653562,l=5134415;e.mass(gn(t.p,1.1),Gs,1.4,o),e.mass(t.p,1.4,32.9,r),e.mass(gn(t.p,1.08),30.8,31.8,o);let c=gn(t.p,.87);e.mass(c,32.9,39.8,r);for(let h of xn(t.p)){for(let u of[2.5,28.9,30.6,32.3])e.panel(h,0,u,h.length,.36,.12,o);for(let u of[-h.length*.4,h.length*.4])e.panel(h,u,16,.46,28,.08,o);Lr(e,h,0,21.1,1.45,5,.73,o,a),Lr(e,h,0,.9,1.9,3.7,.95,o,a)}for(let h of xn(c)){let[u,f]=Oe(h,0,.14),d=e.mesh(new Ds(1.44,32),15918278,u,36.55,f);d.rotation.y=h.angle;for(let p=0;p<12;p++){let g=p*Math.PI/6;e.panel(h,Math.sin(g)*1.16,36.55+Math.cos(g)*1.16,.11,.12,.03,a,.16)}e.panel(h,0,37.04,.085,.94,.03,a,.17),e.panel(h,.38,36.51,.76,.11,.03,a,.17)}e.mass(gn(t.p,1.12),39.65,40.35,l),e.mesh(new Xe(.8,3.9,2.45,8),l,i,41.54,s),e.mesh(new Xe(.21,.61,2.1,8),l,i,43.55,s),e.mesh(new Xe(.045,.055,5.7,8),o,i,46.2,s),e.finish()}function ty(n,t){let e=bi(n,"Chungking Mansions, Nathan Road"),i=Mi(t.p,-1,0),s=3946549,r=12558685,o={...i,length:10.7};e.panel(o,0,3.16,10.7,6.05,.68,s),e.panel(o,0,2.1,8.5,3.85,.08,1383457,.68),e.panel(o,0,4.8,11.2,.38,.75,s,.3);for(let a of[-5.27,5.27])e.panel(o,a,3.22,.13,5.95,.09,r,.68);e.panel(o,0,6,10.7,.09,.08,r,.68),e.panel(o,0,4.79,10.7,.11,.08,r,.7),e.sign(o,0,5.39,10.36,1.18,"#403833","#efca72",["\u91CD \u6176 \u5927 \u5EC8","CHUNGKING MANSIONS"],.7),e.sign(o,0,3.47,6.4,.65,"#102126","#81ead4",["\u91CD\u6176\u5927\u5EC8 Chungking Mansions"],.78),e.finish()}function ey(n,t,e){let i=bi(n,"The Peninsula Hong Kong, Salisbury Road"),s=14208445,r=15195341,o=13089189,a=[5259063,6910319,4540739,10521202];i.mass(t.p,Gs,38.8,s);let l=gn(t.p,1.005);for(let h of xn(l)){Pr(i,h,8.8,37,4.23,2.6,o,a,.56,.63);for(let f of[1.2,8.4,9.05,13.12,21.65,30.1,34.25,38.1,39])i.panel(h,0,f,h.length+.2,f>38?.53:.25,f>38?.67:.18,r);let u=Math.max(2,Math.floor(h.length/6));for(let f=0;f<u;f++){let d=((f+.5)/u-.5)*h.length;Lr(i,h,d,.38,Math.min(3.6,h.length/u*.65),4.4,1.42,o,4408643)}}let c=xn(t.p).find(h=>h.length>40&&h.length<55&&h.nz>.8);if(c){i.panel(c,0,5.48,25,.8,5.1,2702920),i.sign(c,0,5.5,23,.71,"#293e48","#f1e3bc",["T H E   P E N I N S U L A"],5.12),i.panel(c,0,8.85,c.length,.9,.52,4027018);let h=Math.floor(c.length/.66);for(let u=0;u<h;u+=2)i.panel(c,(u+.5)*.66-c.length/2,8.85,.31,.87,.025,r,.53);for(let u of[-11.1,11.1])i.panel(c,u,2.65,.59,5.1,.59,o,4.3)}if(e){i.mass(e.p,38.8,112,s);for(let h of xn(e.p))if(!(h.length<4.5)){if(Pr(i,h,40,108,4.05,3.17,o,a,.61),h.length>16){i.panel(h,0,75.5,h.length*.25,70.2,.09,4478047,.08);for(let u of[-.12,-.06,0,.06,.12])i.panel(h,u*h.length,75.5,.105,70.2,.024,s,.18)}for(let u of[108.8,110.2,112.6])i.panel(h,0,u,h.length+.32,.58,.82,r)}i.mass(gn(e.p,.92),112,115,o)}i.finish()}function ny(n,t){let e=bi(n,"Bank of China Tower, Garden Road"),i=t.p,s=12965850,r=11975609,o=[5404557,4284790,6917790,3495789];e.mass(i,Gs,19,r);for(let g of xn(i))Pr(e,g,2,17,6.2,4.85,s,[2240569,3160901],.75,.83),e.panel(g,0,18.5,g.length,1.6,.42,s);let[a,l]=Ur(i),c=19,h=gn(i,.985);function u(g,m,x,v,y){e.beam([g[0],x,g[1]],[m[0],v,m[1]],y,s)}function f(g,m,x,v,y){let _=[g[0],c,g[1]],T=[m[0],c,m[1]],S=[g[0],x,g[1]],w=[m[0],v,m[1]];e.surface([_,T,S,T,w,S],y),u(g,g,c,x,1.2),u(m,m,c,v,1.2),u(g,m,x,v,1.05);let A=Math.hypot(m[0]-g[0],m[1]-g[1]);for(let b=1;b<A/1.9;b++){let M=b/Math.round(A/1.9);if(M>=1)break;let E=[g[0]+(m[0]-g[0])*M,g[1]+(m[1]-g[1])*M];e.beam([E[0],c,E[1]],[E[0],x+(v-x)*M,E[1]],.078,10466748)}for(let b=c+3.7;b<Math.max(x,v);b+=3.7){let M=Math.max(0,Math.min(1,(b-x)/(v-x))),E=[g[0]+(m[0]-g[0])*M,g[1]+(m[1]-g[1])*M],I=b<=Math.min(x,v),U=I||x>v?g:E,z=I||x<v?m:E;e.beam([U[0],b,U[1]],[z[0],b,z[1]],.09,10466748)}}let d=[[165,119,183],[211,169,231],[270,227,267],[315,283,315]],p=[a,l];for(let g=0;g<4;g++){let m=h[g],x=h[(g+1)%4],[v,y,_]=d[g];f(m,x,v,y,o[g]),f(x,p,y,_,o[(g+1)%4]),f(p,m,_,v,o[(g+2)%4]),e.surface([[m[0],v,m[1]],[x[0],y,x[1]],[a,_,l]],9412515);let T=Math.min(v,y);for(let S=c;S+35<T;S+=61){let w=Math.min(S+61,T);u(m,x,S,w,.94),u(x,m,S,w,.94)}}for(let g of[h[3],p])e.mesh(new Xe(.15,.32,47,8),s,g[0],338.5,g[1]),e.mesh(new Xe(.12,.13,5,8),s,g[0],364.5,g[1]);for(let[g,m,x,v]of[[h[3],p,240,298],[h[0],p,242,305],[h[2],p,190,246]])u(g,m,x,v,.9),u(m,g,x,v,.9);e.finish()}function iy(n,t){let e=bi(n,"HSBC Main Building, Queen\u2019s Road Central"),i=[[-1102.08,3254.91],[-1039.13,3271.34],[-1053.5,3326.16],[-1116.48,3310.02]].map(([d,p])=>t.p.reduce((g,m)=>Math.hypot(m[0]-d,m[1]-p)<Math.hypot(g[0]-d,g[1]-p)?m:g)),s=Mi(i,0,-1),r=Mi(i,0,1),o=12830920,a=14080729,l=3423810,c=5141117,h=gn(i,.83),u=Mi(h,0,-1),f=Mi(h,0,1);e.mass(gn(i,.92),.02,.65,10789792),e.mass(h,13.2,151,c),e.mass(gn(i,.63),151,166,c),e.mass(gn(i,.53),166,176.4,c);for(let d of[u,f]){for(let p=15;p<151;p+=3.65)e.panel(d,0,p,d.length,.48,.2,10792369),Math.round(p/3.65)%4===0&&e.panel(d,0,p-.87,d.length,.43,.14,l);for(let p=-15;p<=15;p++)e.panel(d,p*d.length/32,82.1,.12,137.5,.16,o)}for(let d of[s,r]){let p=d.length/2,g=p*.62;for(let m of[-g,g]){e.panel(d,m,80.5,4.4,160,5.2,o,-2.6),e.panel(d,m-2.05,81,.44,160,.38,a,2.63),e.panel(d,m+2.05,81,.44,160,.38,a,2.63);for(let x=10;x<158;x+=4.9)e.panel(d,m,x,3.03,2.81,.12,l,2.63),e.panel(d,m,x+1.47,3.32,.33,.56,a,2.67);for(let x=36;x<156;x+=30)e.panel(d,m,x,5.15,1.62,6.95,a,-3)}for(let m of[34,63,93,122,151]){let[x,v]=Oe(d,0,2.85),y=Oe(d,-g,2.85),_=Oe(d,g,2.85);e.beam([y[0],m+7,y[1]],[x,m,v],1.15,a),e.beam([_[0],m+7,_[1]],[x,m,v],1.15,a),e.beam([y[0],m-.6,y[1]],[_[0],m-.6,_[1]],.6,o)}for(let m of[-p*.8,p*.8]){e.panel(d,m,58.1,p*.27,112,3.2,o,-3.4);for(let x=15;x<114;x+=4.1)e.panel(d,m,x,p*.25,.1,.06,l,-.17)}}for(let d of xn(h).filter(p=>p.length<50))for(let p=16;p<146;p+=3.65)e.panel(d,0,p,d.length,.46,.27,o);e.sign(u,0,14.65,10.5,2.08,"#426471","#ffffff",["\u25C6 HSBC"],.28);for(let d of[-8.5,8.5]){let p=Oe(s,d,-3),g=Oe(s,d,-25);e.beam([p[0],.8,p[1]],[g[0],13,g[1]],2.5,o)}e.finish()}function sy(n,t){let e=bi(n,"Court of Final Appeal, Jackson Road"),i=t.p,[s,r]=Ur(i),o=12891811,a=14997438,l=3420976,c=4866364;e.mass(i,Gs,12.4,o),e.mass(gn(i,1.018),12.2,13.34,a);let h=Mi(i,-1,0),u=69.5,f=38,d=(M,E,I)=>{let[U,z]=Oe({...h,x:s,z:r},M,E);return[U,I,z]},p=d(-u/2,-f/2,13.55),g=d(u/2,-f/2,13.55),m=d(u/2,f/2,13.55),x=d(-u/2,f/2,13.55),v=d(-22,0,18.3),y=d(22,0,18.3);e.surface([p,g,v,g,y,v,g,m,y,m,x,y,x,v,y,x,p,v],c);for(let M of xn(i)){let E=Math.max(2,Math.round(M.length/4.8)),I=M.length/E;for(let U=0;U<E;U++){let z=(U+.5-E/2)*I;Lr(e,M,z,.53,I*.64,3.75,I*.3,a,l),Lr(e,M,z,7,I*.62,2.64,I*.26,a,l);let[B,k]=Oe(M,z-I/2,.43);e.mesh(new Xe(.34,.42,5.02,12),a,B,9.73,k),e.panel(M,z-I/2,7.23,.91,.23,.88,a),e.panel(M,z-I/2,12.25,.99,.28,.9,a);for(let j=0;j<7;j++)e.panel(M,z+(j-3)*I/8,7.52,.12,.76,.22,a,.14)}for(let U of[.53,6.72,7.12,8,12.42,13.13])e.panel(M,0,U,M.length+.25,.23,.38,a)}let _={...h,x:s+h.nx*(f/2+.51),z:r+h.nz*(f/2+.51)},[T,S]=Oe(_,-11),[w,A]=Oe(_,11);e.surface([[T,13.1,S],[w,13.1,A],[_.x,16.9,_.z]],o),e.beam([T,13.1,S],[_.x,16.9,_.z],.44,a),e.beam([w,13.1,A],[_.x,16.9,_.z],.44,a),e.mesh(new Xe(5.25,5.55,3.5,24),o,s,18.8,r);for(let M=0;M<16;M++){let E=Math.PI*M/8;e.mesh(new Xe(.18,.22,2.51,8),a,s+Math.cos(E)*5.36,19,r+Math.sin(E)*5.36)}let b=e.mesh(new ei(5.35,24,12,0,Math.PI*2,0,Math.PI/2),11114882,s,20.5,r);b.scale.y=1.19,e.mesh(new Xe(.6,.84,2.1,12),a,s,27.4,r),e.mesh(new ei(.58,12,8),c,s,28.67,r),e.finish()}function ry(n,t){let e=bi(n,"SOGO East Point Centre, Causeway Bay"),i=Mi(t.p,0,1),s=Mi(t.p,1,0),r=15131869,o=12567748,a=[],l=[];e.mass(t.p,Gs,77,r);for(let h of xn(t.p)){if(h.length<2)continue;Pr(e,h,34,74.5,3.64,2.6,9343638,[9283252,5469326,5599882,7244190],.91,.75);let u=Math.max(1,Math.round(h.length/2.45));for(let f=8;f<33;f+=2.26)for(let d=0;d<u;d++){let p=((d+.5)/u-.5)*h.length,[g,m]=Oe(h,p,.044),[x,v]=Oe(h,p-.93,.014),[y,_]=Oe(h,p+.93,.014);a.push([x,f,v],[g,f+.83,m],[y,f,_]),l.push([x,f,v],[y,f,_],[g,f-.83,m])}for(let f=0;f<u;f++){let d=((f+.5)/u-.5)*h.length;e.panel(h,d,2.8,Math.max(.2,h.length/u-.16),5.25,.07,f%3===1?6576976:2700088),h.length>10&&(e.panel(h,d,4.81,h.length/u-.24,.11,.12,16773071,.1),e.panel(h,d,3.41,h.length/u-.24,.095,.12,o,.09),e.panel(h,d,2.37,.053,2.04,.13,o,.1),e.panel(h,d-.13,1.65,.07,.84,.2,15386519,.12)),e.panel(h,d,1,Math.max(.2,h.length/u-.3),.67,.09,f%3===1?9604721:6581351,.08)}e.panel(h,0,5.65,h.length+.25,.6,1.6,r),e.panel(h,0,74.7,h.length,1.4,.28,o)}for(let[h,u,f]of[[i,i.length/2-7.2,12.4],[s,-s.length/2+6.3,10.5]])e.panel(h,u,7.85,f+1,4.35,.8,r),e.sign(h,u,7.92,f,3.68,"#e1e0db","#087caf",["SOGO","\u5D07 \u5149"],.84);e.surface(a,15724777),e.surface(l,13750729);let c=25.8;e.panel(i,c,17.4,16.5,17.3,.53,2369844),e.sign(i,c,17.4,16.05,16.8,"#1d4449","#f3d5b4",["SOGO","CAUSEWAY BAY"],.56),e.finish()}function oy(n,t,e,i){let s=bi(n,"Argyle Centre, Nathan Road and Argyle Street"),r=3954269,o=11049870,a=13221294;for(let l of[t,e].filter(Boolean)){s.mass(l.p,13.1,l.h,r);for(let c of xn(l.p))if(!(c.length<1.7)){Pr(s,c,13.4,l.h-1.45,3.36,2.06,2370866,[7639706,5601666,5599351,7178897],.91,.9);for(let h of[14,20.8,l.h-.68])s.panel(c,0,h,c.length,.38,.18,7042423)}}for(let l of i){s.mass(l.p,Gs,13.2,o);for(let c of xn(l.p)){let h=Math.max(2,Math.round(c.length/3.45));for(let u=0;u<h;u++){let f=((u+.5)/h-.5)*c.length,d=c.length/h*.91;s.panel(c,f,2.1,d,3.77,.06,[6707012,6380099,2506310,3286560][u%4]),s.panel(c,f,3.67,d,.65,.25,[8679486,6908497,4868442,6042679][u%4])}s.panel(c,0,4.32,c.length+.15,.54,1.2,a),(c.nx<-.6||c.nz>.7)&&(s.panel(c,0,8.79,c.length*.84,7.12,.22,4407360),s.sign(c,0,8.83,c.length*.8,6.86,"#cec1ac","#3d3230",["\u65FA \u89D2 \u4E2D \u5FC3","ARGYLE CENTRE"],.25),s.sign(c,0,4.32,c.length*.65,.41,"#654b3c","#ede2cf",["\u65FA\u89D2\u4E2D\u5FC3   ARGYLE CENTRE"],1.22))}}s.finish()}function Nf(n,t){let e=new Set;function i(h){return t.buildings.find(u=>u.name===h)}function s(h,u,f){return t.buildings.find(d=>{if(!f(d))return!1;let[p,g]=Ur(d.p);return Math.hypot(h-p,u-g)<2.3})}for(let[h,u,f]of[["Tsim Sha Tsui Clock Tower",Qv,!0],["Chungking Mansions",ty,!1],["Bank of China Tower",ny,!0],["HSBC Main Building",iy,!0],["The Court of Final Appeal",sy,!0],["East Point Centre",ry,!0]]){let d=i(h);d&&(u(n,d),f&&e.add(d))}let r=s(184,1649,h=>h.type==="hotel"&&h.h===40),o=s(181,1618,h=>h.type==="hotel"&&h.h===115);r&&(ey(n,r,o),e.add(r),o&&e.add(o));let a=s(-48,-1067,h=>h.h===71.5),l=s(-54,-1093,h=>h.h===65),c=[s(-47,-1067,h=>h.h===13),s(-52,-1092,h=>h.h===13)].filter(Boolean);if(a&&c.length){oy(n,a,l,c);for(let h of[a,l,...c].filter(Boolean))e.add(h)}return e}function Ff(n,t){let e=new ce,i=new ce;n.add(e,i);let s=new Ce,r=new se,o=new Nn,a=new F(0,1,0),l=new Map;function c(f,d,p,g,m,x,v,y,_){o.setFromAxisAngle(a,-y),r.compose(new F(d,p,g),o,new F(m,x,v));let T=f.id+":"+Math.floor(g/135);l.has(T)||l.set(T,{root:f,items:[]}),l.get(T).items.push([r.clone(),_])}function h(f,d,p,g){let m=document.createElement("canvas");m.width=1024,m.height=192;let x=m.getContext("2d");x.fillStyle="#d6d1bd",x.fillRect(0,0,1024,192),x.fillStyle="#252924",x.font="bold 60px Arial",x.textAlign="center",x.fillText("CROSS-HARBOUR TUNNEL",512,75,980),x.font="bold 56px sans-serif",x.fillText("\u6D77 \u5E95 \u96A7 \u9053",512,153);let v=new Ue(m);v.colorSpace=ue;let y=new $t(new Ie(9.4,1.76),new ve({map:v}));y.position.set(f,6.5,d),y.rotation.y=-p,i.add(y);for(let _ of[-1,1]){let T=f+_*1.8*Math.cos(p),S=d+_*1.8*Math.sin(p);c(i,T,5.15,S,.92,.74,.13,p,398606);let w=new An;w.moveTo(-.075,.28),w.lineTo(.075,.28),w.lineTo(.075,.01),w.lineTo(.27,.01),w.lineTo(0,-.28),w.lineTo(-.27,.01),w.lineTo(-.075,.01);let A=new $t(new Ns(w),new ve({color:4915077,side:me}));A.rotation.y=-p,A.position.set(T-.095*Math.sin(p),5.15,S+.095*Math.cos(p)),i.add(A)}}for(let f of t.roads.filter(d=>d.tunnel))for(let d=1;d<f.p.length;d++){let[p,g]=f.p[d-1],[m,x]=f.p[d],v=Math.hypot(m-p,x-g),y=(m-p)/v,_=(x-g)/v,T=Math.atan2(y,-_),S=f.w/2+.43,w=(b,M,E,I,U,z,B,k=e)=>c(k,p+y*E-_*b,M,g+_*E+y*b,I,U,z,T,B),A=Math.max(1,Math.ceil(v/12));for(let b=0;b<A;b++){let M=v/A,E=(b+.5)*M;w(0,.14,E,S*2,.12,M+.12,6314321),w(0,5.76,E,S*2+.6,.36,M+.55,2500391);for(let U of[-1,1]){w(S*U,2.9,E,.27,5.73,M+.6,13219992),w((S-.14)*U,.78,E,.16,1.16,M+.1,7564638),w((S-.25)*U,.42,E,.23,.38,M+.1,3618871),w((S-.29)*U,1.33,E,.08,.12,M+.15,14139261),w((S-.16)*U,3.6,E,.05,4,.045,9142382);for(let z=1.9;z<5.4;z+=.58)w((S-.141)*U,z,E,.02,.015,M+.06,10852480);w((S-.18)*U,5.15,E,.1,.22,M+.15,8616293),w((S-.24)*U,5.27,E,.16,.045,M+.1,16770744),w((S-.24)*U,.93,E,.06,.042,M+.13,4802881),w((S-.55)*U,.21,E,.12,.012,M+.08,16377021),w(U*2.35,5.52,E,.22,.09,M*.46,16772542),w(U*.09,.213,E,.103,.017,M+.08,16773836),b%4===0&&(w((S-.23)*U,2.52,E,.09,1.16,.73,U<0?10961965:1468498),w((S-.29)*U,2.85,E,.04,.28,.47,16774879),w((S-.29)*U,2.39,E,.05,.08,.33,3618355))}w(0,5.49,E,.23,.12,M*.96,15989759)}if(g<1100&&_>0||g>2900&&_<0){h(p-y*20.54,g-_*20.54,T),w(0,6.52,-20,S*2+1.8,1.87,.95,13092022,i);for(let b of[-1,1]){for(let M=0;M>=-20;M-=5)w(b*(S+.43),3.6,M,.9,M===0||M===-20?7.3:5.1,.86,12367782,i);for(let M=0;M<6;M++)w(b*S,1.1,-M*2.5,.4,2.1,2.56,10065290,i)}w(0,6.52,.41,S*2+1.8,1.87,1.28,13092022,i);for(let b=1;b<5;b++)w(0,5.95,-b*5,S*2+1.6,.44,.8,10330009,i)}}let u=new ve;for(let{root:f,items:d}of l.values()){let p=new je(s,u,d.length);d.forEach(([g,m],x)=>{p.setMatrixAt(x,g),p.setColorAt(x,new Nt(m))}),f.add(p)}return(f,d,p,g)=>{let m=!!d?.e.r.tunnel,x=m&&f.z>1119&&f.z<2891;p.visible=!x,e.visible=m||d?.e.r.en==="Cross-Harbour Tunnel"||Math.abs(f.x-1090)<13&&Math.abs(f.z-1092)<50||Math.abs(f.x-1330)<16&&Math.abs(f.z-2917)<50;for(let v of g.cars)v.model.visible=v.e.r.tunnel?e.visible:!x,v.model.position.y=v.e.r.tunnel?.217:.016;return m}}var ah=40,lh=22,Bn=30,Dr=105,ay=21,Of=.135,ly=[3230819,7702414,12692120,9596264,6583124,13090734,4082501,9721407,12304321],cy=[3158073,5198683,4538955,3688540,7695191,3358014],hy=[13209710,14724750,10974038,15844514,9132612,13804930],uy=[2695976,3485740,4470325,1974307,5456182],fy=[4932932,7233869,5330784,4802638];function ch(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[l,c]=n[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(i=!i)}return i}function Bf(n,t){let e=new Map;for(let i of n){let[s,r,o,a]=t(i);for(let l=Math.floor(r/Bn);l<=Math.floor(a/Bn);l++)for(let c=Math.floor(s/Bn);c<=Math.floor(o/Bn);c++){let h=c+":"+l;e.has(h)||e.set(h,[]),e.get(h).push(i)}}return e}function kf(n){let t=1/0,e=-1/0,i=1/0,s=-1/0;for(let[r,o]of n)t=Math.min(t,r),e=Math.max(e,r),i=Math.min(i,o),s=Math.max(s,o);return[t,i,e,s]}function Hf(n,t){let e=Bf(t.buildings.filter(A=>A.p?.length>2),A=>kf(A.p)),i=new Map((t.chunks??[]).map(([A,b,M])=>[A+":"+b,M.filter(E=>E.length>0).map(E=>({rings:E,box:kf(E[0])}))]));function s(A,b){return i.size&&!(i.get(Math.floor(A/200)*200+":"+Math.floor(b/200)*200)??[]).some(({rings:I,box:[U,z,B,k]})=>A>=U&&A<=B&&b>=z&&b<=k&&ch(I[0],A,b)&&!I.slice(1).some(j=>ch(j,A,b)))?!1:!e.get(Math.floor(A/Bn)+":"+Math.floor(b/Bn))?.some(M=>ch(M.p,A,b))}let r=201347,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,a=A=>A[Math.floor(o()*A.length)],l=[];for(let A of t.roads)if(/^(primary|secondary|tertiary|residential|unclassified|living_street)$/.test(A.kind))for(let b=1;b<A.p.length;b++){let[M,E]=A.p[b-1],[I,U]=A.p[b],z=Math.hypot(I-M,U-E);if(z<9)continue;let B=(I-M)/z,k=(U-E)/z,j=Math.ceil(z/26);for(let W=0;W<j;W++){let L=(W+.5)*z/j;for(let tt of[-1,1]){if(o()>(A.name?.83:.62))continue;let et=tt*(A.w/2+.8+o()*.17);l.push({x:M+B*L-k*et,z:E+k*L+B*et,dx:B,dz:k,reach:Math.min(8,z/j*.36),pace:.88+o()*.47,phase:o()*40,size:.88+o()*.18,build:.88+o()*.24,shirt:a(ly),pants:a(cy),skin:a(hy),hair:a(uy),shoes:o()<.23?10921120:3026224,bag:o()<.36?a(fy):0,sleeves:o()<.49})}}}let c=Bf(l,A=>[A.x,A.z,A.x,A.z]),h=Array.from({length:lh},(A,b)=>{let M=b%11*1.09+o()*.24,E=1513.5+M,I=3294.45+M*.15,U=1498.4+M,z=3316.96+M*.08,B=Math.hypot(U-E,z-I);return{...l[b*17],x:(U+E)/2,z:(z+I)/2,dx:(U-E)/B,dz:(z-I)/B,reach:B/2,delay:.55+o()*.95,span:13.3+o()*1.2,south:b<11}}),u=new je(new ei(1,8,6),new Fe,(ah+lh)*ay),f=new je(new Ds(1,12),new ve({color:2366488,transparent:!0,opacity:.18,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),ah+lh);u.count=f.count=0,u.frustumCulled=f.frustumCulled=!1,u.instanceMatrix.setUsage(Kc),f.instanceMatrix.setUsage(Kc),n.add(u,f);let d=new de,p=new de,g=new se,m=new Nt,x=[],v=1/0,y=1/0,_=0;function T(A,b,M,E,I,U,z,B=0){p.position.set(A,b,M),p.scale.set(E,I,U),p.rotation.set(B,0,0),p.updateMatrix(),u.setMatrixAt(_,g.multiplyMatrices(d.matrix,p.matrix)),u.setColorAt(_++,m.setHex(z))}function S(A,b,M,E,I,U,z){let B=b-Math.cos(z)*E,k=M-Math.sin(z)*E;return T(A,(b+B)/2,(M+k)/2,I,E*.61,I*.91,U,z),[B,k]}function w(A,b){let M=[];for(let E=Math.floor((A-Dr)/Bn);E<=Math.floor((A+Dr)/Bn);E++)for(let I=Math.floor((b-Dr)/Bn);I<=Math.floor((b+Dr)/Bn);I++)for(let U of c.get(E+":"+I)??[]){let z=(U.x-A)**2+(U.z-b)**2;z<Dr**2&&M.push({route:U,d:z})}M.sort((E,I)=>E.d-I.d),x=[];for(let{route:E}of M){if(x.length===ah)break;if(E.valid===void 0){E.valid=!0;for(let I of[-1,-.5,0,.5,1]){let U=E.x+E.dx*E.reach*I,z=E.z+E.dz*E.reach*I;if(!s(U,z)||!s(U-E.dz*.22,z+E.dx*.22)||!s(U+E.dz*.22,z-E.dx*.22)){E.valid=!1;break}}}E.valid&&!x.some(I=>(I.x-E.x)**2+(I.z-E.z)**2<22)&&x.push(E)}Math.hypot(A-1508,b-3307)<125&&x.push(...h)}return(A,b,M)=>{(A-v)**2+(b-y)**2>13**2&&(w(A,b),v=A,y=b),_=0;for(let E=0;E<x.length;E++){let I=x[E],U=(M*I.pace+I.phase)%(I.reach*4),z=I.span?Math.min(1,Math.max(0,(M%32-I.delay)/I.span)):null,B=I.span?Math.floor(M/32)%2===0===I.south:U<I.reach*2,k=I.span?(2*z-1)*I.reach*(B?1:-1):B?U-I.reach:I.reach*3-U,j=I.span?z*Math.PI*38:(M*I.pace+I.phase)*5.1,W=Math.sin(j),L=-.008+Math.abs(W)*.026,tt=I.x+I.dx*k,et=I.z+I.dz*k,it=I.span?Of*Math.max(0,1-Math.min(z,1-z)*17):Of;d.position.set(tt,it+L,et),d.rotation.y=Math.atan2(I.dx,I.dz)+(B?0:Math.PI),d.scale.set(I.size*I.build,I.size,I.size),d.updateMatrix(),T(0,1.28,0,.205,.294,.108,I.shirt,.024),T(0,.991,0,.161,.133,.092,I.pants),T(0,1.51,.005,.058,.083,.052,I.skin),T(0,1.66,.014,.093,.128,.084,I.skin),T(0,1.705,-.011,.095,.101,.091,I.hair),T(0,1.65,.085,.023,.026,.02,I.skin);for(let dt of[-1,1]){let q=W*dt,[Y,ht]=S(dt*.085,.965,0,.415,.074,I.pants,q*.52),rt=Math.max(0,q),[Ct,wt]=S(dt*.085,Y,ht,.442,.054,I.pants,q*.37+rt*.47);T(dt*.085,Math.max(.047,Ct-.053),wt+.052,.056,.048,.117,I.shoes,q*.15);let[Dt,Wt]=S(dt*.205,1.417,0,.251,.057,I.shirt,-q*.47),[Z,at]=S(dt*.22,Dt,Wt,.249,.041,I.sleeves?I.shirt:I.skin,-q*.41-.17);T(dt*.221,Z-.024,at,.038,.052,.034,I.skin,-q*.34)}if(I.bag){T(0,1.253,-.132,.142,.208,.095,I.bag,.048);for(let dt of[-1,1])T(dt*.128,1.347,.088,.022,.136,.019,I.bag,.18)}p.position.set(tt,it+.009,et),p.scale.set(.35,.26,1),p.rotation.set(-Math.PI/2,0,0),p.updateMatrix(),f.setMatrixAt(E,p.matrix)}u.count=_,f.count=x.length,u.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}}var an=Uint8Array,Ws=Uint16Array,dy=Int32Array,Vf=new an([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Gf=new an([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),py=new an([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Wf=function(n,t){for(var e=new Ws(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new dy(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},Xf=Wf(Vf,2),qf=Xf.b,my=Xf.r;qf[28]=258,my[258]=28;var Yf=Wf(Gf,0),gy=Yf.b,sM=Yf.r,fh=new Ws(32768);for(oe=0;oe<32768;++oe)ii=(oe&43690)>>1|(oe&21845)<<1,ii=(ii&52428)>>2|(ii&13107)<<2,ii=(ii&61680)>>4|(ii&3855)<<4,fh[oe]=((ii&65280)>>8|(ii&255)<<8)>>1;var ii,oe,zr=(function(n,t,e){for(var i=n.length,s=0,r=new Ws(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new Ws(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Ws(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[fh[u]>>l]=c}else for(a=new Ws(i),s=0;s<i;++s)n[s]&&(a[s]=fh[o[n[s]-1]++]>>15-n[s]);return a}),Nr=new an(288);for(oe=0;oe<144;++oe)Nr[oe]=8;var oe;for(oe=144;oe<256;++oe)Nr[oe]=9;var oe;for(oe=256;oe<280;++oe)Nr[oe]=7;var oe;for(oe=280;oe<288;++oe)Nr[oe]=8;var oe,Zf=new an(32);for(oe=0;oe<32;++oe)Zf[oe]=5;var oe;var xy=zr(Nr,9,1);var vy=zr(Zf,5,1),hh=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Cn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},uh=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},yy=function(n){return(n+7)/8|0},$f=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new an(n.subarray(t,e))};var _y=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],vn=function(n,t,e){var i=new Error(t||_y[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,vn),!e)throw i;return i},My=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,p=t.d,g=t.m,m=t.n;if(!s||h&&!d)return a?new an(0):e.subarray(0,t.b||0);a&&(e=new an(s*3));var x=function(Wt){var Z=e.length;if(Wt>Z){var at=new an(Math.max(Z*2,Wt));at.set(e),e=at}};do{if(!d){h=Cn(n,u,1);var v=Cn(n,u+1,3);if(u+=3,v)if(v==1)d=xy,p=vy,g=9,m=5;else if(v==2){var S=Cn(n,u,31)+257,w=Cn(n,u+10,15)+4,A=S+Cn(n,u+5,31)+1;u+=14;for(var b=new an(A),M=new an(19),E=0;E<w;++E)M[py[E]]=Cn(n,u+E*3,7);u+=w*3;for(var I=hh(M),U=(1<<I)-1,z=zr(M,I,1),E=0;E<A;){var B=z[Cn(n,u,U)];u+=B&15;var y=B>>4;if(y<16)b[E++]=y;else{var k=0,j=0;for(y==16?(j=3+Cn(n,u,3),u+=2,k=b[E-1]):y==17?(j=3+Cn(n,u,7),u+=3):y==18&&(j=11+Cn(n,u,127),u+=7);j--;)b[E++]=k}}var W=b.subarray(0,S),L=b.subarray(S);g=hh(W),m=hh(L),d=zr(W,g,1),p=zr(L,m,1)}else vn(1);else{var y=yy(u)+4,_=n[y-4]|n[y-3]<<8,T=y+_;if(T>s){l&&vn(0);break}c&&x(f+_),e.set(n.subarray(y,Math.min(T,y+e.length-f)),f),t.b=f+=_,t.p=u=T*8,t.f=h;continue}if(u>o){l&&vn(0);break}}c&&x(f+131072);for(var tt=(1<<g)-1,et=(1<<m)-1,it=u;;it=u){var k=d[uh(n,u)&tt],dt=k>>4;if(u+=k&15,u>o){l&&vn(0);break}if(k||vn(2),dt<256)e[f++]=dt;else if(dt==256){it=u,d=null;break}else{var q=dt-254;if(dt>264){var E=dt-257,Y=Vf[E];q=Cn(n,u,(1<<Y)-1)+qf[E],u+=Y}var ht=p[uh(n,u)&et],rt=ht>>4;ht||vn(3),u+=ht&15;var L=gy[rt];if(rt>3){var Y=Gf[rt];L+=uh(n,u)&(1<<Y)-1,u+=Y}if(u>o){l&&vn(0);break}c&&x(f+131072);var Ct=f+q;if(f<L){var wt=r-L,Dt=Math.min(L,Ct);for(wt+f<0&&vn(3);f<Dt;++f)e[f]=i[wt+f]}for(;f<Ct;++f)e[f]=e[f-L]}}t.l=d,t.p=it,t.b=f,t.f=h,d&&(h=1,t.m=g,t.d=p,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&a?$f(e,0,f):e.subarray(0,f)};var by=new an(0);var Sy=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&vn(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},wy=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function Kf(n,t){var e=Sy(n),i=n.length-e-8,s=wy(n);return(i<0||s>i*1032)&&vn(6,"invalid gzip data"),My(n.subarray(e,-8),{i:2},t&&t.out||new an(s),t&&t.dictionary)}var dh=typeof TextDecoder<"u"&&new TextDecoder,Ty=0;try{dh.decode(by,{stream:!0}),Ty=1}catch{}var Ey=function(n){for(var t="",e=0;;){var i=n[e++],s=(i>127)+(i>223)+(i>239);if(e+s>n.length)return{s:t,r:$f(n,e-1)};s?s==3?(i=((i&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?t+=String.fromCharCode((i&31)<<6|n[e++]&63):t+=String.fromCharCode((i&15)<<12|(n[e++]&63)<<6|n[e++]&63):t+=String.fromCharCode(i)}};function Jf(n,t){if(t){for(var e="",i=0;i<n.length;i+=16384)e+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return e}else{if(dh)return dh.decode(n);var s=Ey(n),r=s.s,e=s.r;return e.length&&vn(8),r}}var Ht=256,ln=5,si=8;var Ay=[{tiles:[1,2,3],floor:3.08,bay:2.55,tones:[15126698,14602924,14797497,13947314,14141867],relief:"air"},{tiles:[4,5,6],floor:3.28,bay:2.38,tones:[15722190,13885396,14343377,15193540,13162191],relief:"air"},{tiles:[7,8,9],floor:3.16,bay:3.13,tones:[15063225,13950154,15124145,15065035],relief:"balcony"},{tiles:[10,11],floor:3.5,bay:3.35,tones:[14405312,13816782,14009774,14933199],relief:"sill"},{tiles:[12,13,14],floor:3.82,bay:2.15,tones:[11721959,10007494,11978695,12638944,11847352],relief:"glass"},{tiles:[15,16,17],floor:3.58,bay:3.68,tones:[14929077,13419192,14081227,14931647],relief:"sill"}],gh=[["\u8336\u9910\u5EF3","CHA CHAAN TENG","#b92b23","#ffe6a4"],["\u7965\u8A18\u8ECA\u4ED4\u9EB5","CHEUNG KEE NOODLES","#e8ba52","#362e28"],["\u6C38\u767C\u51B0\u5BA4","WING FAT CAFE","#155c58","#fff3c9"],["\u9F8D\u57CE\u85E5\u623F","LUNG SHING DISPENSARY","#f1e6cf","#b31320"],["\u91D1\u8A18\u71D2\u5473","KAM KEE ROAST MEAT","#ae2821","#ffe292"],["\u7F8E\u9E97\u90FD\u9418\u9336","MIRADOR WATCH CO.","#184c56","#f3d998"],["\u9999\u6E2F\u8336\u838A","HONG KONG TEA CO.","#733f31","#f0d99f"],["\u661F\u5149\u773C\u93E1","STAR OPTICAL","#284d77","#f5ead2"],["\u767E\u6A02\u9905\u5BB6","PARK BAKERY","#b88d3c","#333320"],["\u73CD\u73E0\u5976\u8336","PEARL MILK TEA","#7f4466","#ffe5de"],["\u5FB7\u660C\u767E\u8CA8","TAK CHEONG STORE","#ede5d0","#8a362b"],["\u5229\u5B89\u627E\u63DB","LI ON EXCHANGE","#15745e","#fff0a0"],["\u9806\u8208\u91D1\u884C","SHUN HING JEWELLERY","#7f2028","#ffdf83"],["\u5EE3\u6771\u9053","CANTON ROAD","#1e514e","#e6ede0"],["\u5C16\u6C99\u5480","TSIM SHA TSUI","#702530","#f6d886"],["\u88D5\u83EF\u570B\u8CA8","YUE HWA EMPORIUM","#ce9a40","#713020"]];function Xs(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function _t(n,t,e,i,s,r){n.fillStyle=t,n.fillRect(e,i,s,r)}function ph(n,t,e,i,s,r,o,a,l){for(let c=0;c<e;c++)_t(n,i[c%i.length],s+t()*o,r+t()*a,t()*l+1,t()*l+1)}function Ry(n,t,e,i,s,r,o,a){let l=n.createLinearGradient(e,i,e+s*.35,i+r);if(o?(l.addColorStop(0,"#caac72"),l.addColorStop(.56,"#e4d4a6"),l.addColorStop(1,"#8c8066")):a?(l.addColorStop(0,"#80a4ae"),l.addColorStop(.26,"#608596"),l.addColorStop(.61,"#55768a"),l.addColorStop(1,"#294553")):(l.addColorStop(0,"#719095"),l.addColorStop(.4,"#4a6367"),l.addColorStop(1,"#283d40")),_t(n,l,e,i,s,r),n.save(),n.beginPath(),n.rect(e,i,s,r),n.clip(),n.fillStyle="rgba(199,226,226,0.14)",n.beginPath(),n.moveTo(e,i+r*.13),n.lineTo(e+s,i-r*.08),n.lineTo(e+s,i+r*.32),n.lineTo(e,i+r*.47),n.fill(),!a&&t()>.38){_t(n,"rgba(223,217,190,.33)",e+s*.65,i,s*.35,r);for(let c=e+s*.66;c<e+s;c+=6)_t(n,"#ddd6bc42",c,i,1,r)}if(a&&t()>.35)for(let c=i+r*.5;c<i+r*.87;c+=5)_t(n,"#d7d9c339",e,c,s,1);n.restore()}function jf(n,t,e,i,s){_t(n,"#242c2a65",t+5,e+6,i,s),_t(n,"#a9ac9e",t,e,i,s),_t(n,"#d7d5c5",t,e,i,s*.19),_t(n,"#76796e",t+i*.08,e+s*.21,i*.59,s*.7),n.beginPath(),n.arc(t+i*.38,e+s*.56,s*.29,0,Math.PI*2),n.fillStyle="#424947",n.fill();for(let r=e+s*.21;r<e+s*.9;r+=Math.max(2,s/10))_t(n,"#adb1a2",t+i*.07,r,i*.61,1);_t(n,"#8e3e28",t+i*.79,e+s*.31,i*.11,s*.08),_t(n,"#cbcbbd",t+i*.78,e+s*.43,i*.13,s*.31)}function Cy(n,t,e){let i=t>=12&&t<=14,s=t>=4&&t<=6,r=t>=7&&t<=9,o=t>=15,a=t>=10;if(_t(n,i?"#829aa3":"#e8e3d8",0,0,Ht,Ht),!i){let d=n.createLinearGradient(0,0,70,255);if(d.addColorStop(0,"#605d531e"),d.addColorStop(.21,"#f6f0d41e"),d.addColorStop(1,"#87817329"),_t(n,d,0,0,Ht,Ht),s||o){let p=o?42:14;for(let g=0;g<Ht;g+=p){_t(n,"#665f543d",0,g,Ht,1.1);for(let m=o&&Math.round(g/p)%2?p:0;m<Ht;m+=o?p*2:p)_t(n,"#6f675836",m,g,1.1,p)}}for(let p=0;p<22;p++)_t(n,p%3===0?"#594f432c":"#594f4315",e()*252,e()*65,.8+e()*4,18+e()*143);ph(n,e,350,["#1d23140f","#fff9e527","#382d2616"],0,0,256,256,3)}let l=i?8:r?26:a?21:44,c=i?7:41,h=i?240:r?205:a?215:166,u=i?215:r?178:a?171:132;_t(n,"#28313391",l-6,c-6,h+12,u+13),_t(n,"#3c4141",l-2,c-2,h+4,u+4),_t(n,i?"#a6bcc2":"#b0ad9e",l,c,h,u);let f=r||i?2:3;for(let d=0;d<f;d++){let p=h/f,g=l+d*p+3;Ry(n,e,g,c+4,p-6,u-8,e()<(t%3===1?.19:.07),i),!i&&!r&&(_t(n,"#a4a69e",g,c+u*.34,p-6,3),_t(n,"#444c4a",g+p*.68,c+u*.58,2,7))}if(_t(n,i?"#8098a1":"#f0ede2",l-8,c+u+1,h+18,i?2:6),_t(n,"#3b403f85",l-4,c+u+7,h+13,4),i)_t(n,"#3a4850",0,224,Ht,25),_t(n,"#778a91",0,228,Ht,3),_t(n,"#a8b7bc",0,250,Ht,3),_t(n,"#ced9d9",2,0,3,Ht),t===14&&_t(n,"#bac7bf",126,0,5,Ht);else if(r){_t(n,"#3d454648",17,160,225,65);for(let d=18;d<=243;d+=13)_t(n,"#484f4a",d,166,2.5,60);_t(n,"#363d3a",16,159,226,5),_t(n,"#e1ddd2",15,224,229,9),t===8&&_t(n,"#a3ac9eb3",132,173,49,49)}else if((!a||t===17)&&(t%3!==1&&jf(n,140,190,72,44),_t(n,"#5f605970",t%2?19:230,0,3,Ht),_t(n,"#8b8d84",t%2?17:228,0,2,Ht),t===3||t===5)){_t(n,"#4f5251",l+5,c+u*.55,h-9,3);for(let d=l+9;d<l+h;d+=15)_t(n,"#555952",d,c+10,2,u-12)}i||(_t(n,"#6f6d6152",0,7,Ht,4),_t(n,"#f9f4e8b0",0,10,Ht,3),o&&_t(n,"#9c9588",0,15,Ht,11))}function Iy(n,t,e){let i=["#5e422e","#555d4f","#6c312e","#395258","#777468","#624a36"][t%6];if(_t(n,i,0,0,256,256),_t(n,"#b8a38b",4,3,248,250),_t(n,"#382d25",11,19,235,230),t===23){_t(n,"#8d8f87",22,36,211,199);for(let s=40;s<235;s+=6)_t(n,"#555950",22,s,211,1),_t(n,"#a5a69b",22,s+1,211,1);_t(n,"#4d4b41",22,227,211,8)}else{_t(n,"#58422e",23,36,211,187);let s=n.createLinearGradient(0,35,0,232);s.addColorStop(0,"#d0b887"),s.addColorStop(.14,"#9c8051"),s.addColorStop(.5,"#4a452e"),s.addColorStop(1,"#39382e"),_t(n,s,25,38,207,179);for(let r=30;r<218;r+=37)_t(n,"#ffdb99",r,46,22,4),_t(n,"#eecb8e76",r-3,44,29,8);for(let r=105;r<215;r+=32){_t(n,"#443729",30,r,198,8);for(let o=34;o<224;o+=9+e()*12){let a=9+e()*16;_t(n,["#b85f37","#bfaa71","#adb08d","#8a9c6e","#d1c3a1"][Math.floor(e()*5)],o,r-a,5+e()*7,a)}}_t(n,"#295c5e37",25,36,207,188),_t(n,"#d2ded523",30,43,193,14);for(let r=23;r<240;r+=69)_t(n,"#352f28",r,38,5,187),_t(n,"#ad9f80",r+4,38,2,187);_t(n,"#b4aca0",20,223,219,4),_t(n,"#6f6860",13,233,232,7)}_t(n,i,10,16,235,15)}function Py(n,t,e){let[i,s,r,o]=gh[t];_t(n,r,0,0,256,256);let a=n.createLinearGradient(0,0,0,256);a.addColorStop(0,"#fff1d236"),a.addColorStop(.53,"#fff1d207"),a.addColorStop(1,"#231c1b49"),_t(n,a,0,0,256,256),n.strokeStyle=o,n.lineWidth=2.2,n.strokeRect(5,7,246,242),n.globalAlpha=.43,n.strokeRect(10,14,236,228),n.globalAlpha=1,n.textAlign="center",n.textBaseline="middle",n.fillStyle=o;let l='"Noto Sans CJK HK", "Noto Sans CJK TC", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';if(n.shadowColor="#24161680",n.shadowOffsetY=3,e){n.font="bold 88px "+l;let c=[...i];for(let h=0;h<c.length;h++){let u=22+(h+.5)*182/c.length;n.save(),n.translate(128,u),n.scale(1.5,Math.min(.57,2.05/c.length)),n.fillText(c[h],0,0),n.restore()}n.font="bold 18px Arial, sans-serif",n.fillText(s,128,227,209)}else n.save(),n.translate(128,100),n.scale(1,2.55),n.font="bold "+Math.floor(220/i.length)+"px "+l,n.fillText(i,0,0,224),n.restore(),n.save(),n.translate(128,198),n.scale(1,1.72),n.font="bold 20px Arial, sans-serif",n.fillText(s,0,0,222),n.restore()}function Ly(){let n=document.createElement("canvas");n.width=n.height=Ht*si;let t=n.getContext("2d"),e=document.createElement("canvas");e.width=e.height=Ht;let i=e.getContext("2d"),s=Xs(95817);for(let o=0;o<si*si;o++){if(i.clearRect(0,0,Ht,Ht),o===0)_t(i,"#fff",0,0,Ht,Ht);else if(o<=17)Cy(i,o,s);else if(o<=23)Iy(i,o,s);else if(o===24)_t(i,"#9f9b8e",0,0,Ht,Ht),ph(i,s,1500,["#716f6540","#c7c0ad55","#514c3c32"],0,0,256,256,5),_t(i,"#66655a5f",1,0,2,Ht),_t(i,"#66655a5f",0,1,Ht,2);else if(o===25)_t(i,"#c7c6b7",0,0,Ht,Ht),jf(i,3,1,249,246);else if(o===26||o===27){_t(i,o===26?"#c8c3ae":"#758981",0,0,Ht,Ht),ph(i,s,500,["#6e665234","#c6c1a54b","#6f6c4d3d"],0,0,256,256,4);for(let h=0;h<Ht;h+=42)_t(i,"#6c64564e",0,h,Ht,1.5)}else if(o===28||o===29){for(let h=0;h<Ht;h+=32)_t(i,h%64?"#e8dbc0":o===28?"#a92f28":"#2d786f",h,0,32,Ht);_t(i,"#39332552",0,215,Ht,41)}else if(o===30||o===31){_t(i,o===30?"#426466":"#b7b4aa",0,0,Ht,Ht);for(let h=4;h<Ht;h+=13)_t(i,"#1c232642",h,0,2,Ht),_t(i,"#e4e6d730",h+2,0,2,Ht)}else Py(i,(o-32)%gh.length,o>=48);let a=o%si*Ht,l=Math.floor(o/si)*Ht,c=Ht-2*ln;t.drawImage(e,a+ln,l+ln,c,c),t.drawImage(e,0,0,1,Ht,a,l+ln,ln,c),t.drawImage(e,Ht-1,0,1,Ht,a+Ht-ln,l+ln,ln,c),t.drawImage(e,0,0,Ht,1,a,l,Ht,ln),t.drawImage(e,0,Ht-1,Ht,1,a,l+Ht-ln,Ht,ln)}let r=new Ue(n);return r.flipY=!1,r.colorSpace=ue,r.anisotropy=4,r}function Uy(){let n=new Fe({map:Ly(),vertexColors:!0}),t=Ht*si;return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float tileId;
      varying float vTileId;`).replace("#include <uv_vertex>",`#include <uv_vertex>
      vTileId = tileId;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      varying float vTileId;`).replace("#include <map_fragment>",`
      float cell = floor(vTileId + 0.5);
      vec2 bay = floor(vMapUv + vec2(0.0001));
      float variation = fract(sin(dot(bay, vec2(36.871, 78.233)) + cell * 13.6) * 43758.5453);
      if (cell >= 1.0 && cell <= 17.0) {
        if (cell <= 9.0) cell = 1.0 + floor((cell - 1.0) / 3.0) * 3.0 + floor(variation * 3.0);
        else if (cell <= 11.0) cell = 10.0 + floor(variation * 2.0);
        else cell = 12.0 + floor((cell - 12.0) / 3.0) * 3.0 + floor(variation * 3.0);
      }
      vec2 tileOrigin = vec2(mod(cell, ${si}.0), floor(cell / ${si}.0)) / ${si}.0;
      vec2 localUv = vec2(vMapUv.x, -vMapUv.y);
      vec2 derivativesX = dFdx(localUv);
      vec2 derivativesY = dFdy(localUv);
      float tileScale = ${Ht-ln*2}.0 / ${t}.0;
      vec2 atlasUv = tileOrigin + ${ln}.0 / ${t}.0 + fract(localUv + vec2(0.0, 0.00001)) * tileScale;
      vec4 facadeSample = textureGrad(map, atlasUv, derivativesX * tileScale, derivativesY * tileScale);
      if (cell >= 1.0 && cell <= 17.0) {
        facadeSample.rgb *= 0.84 + variation * 0.24;
        float reflection = smoothstep(0.07, 0.42, normalize(vViewPosition).y * -1.0);
        if(cell>=12.0&&cell<=14.0)facadeSample.rgb=mix(facadeSample.rgb,vec3(.66,.82,.96),.34*reflection);
      }
      diffuseColor *= facadeSample;
    `).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if (cell >= 32.0) totalEmissiveRadiance += 0.155 * facadeSample.rgb;
      if (cell >= 18.0 && cell <= 22.0) totalEmissiveRadiance += 0.125 * facadeSample.rgb;`)},n}var mh=class{constructor(t,e){this.x=t,this.z=e,this.positions=[],this.normals=[],this.uv=[],this.colors=[],this.tiles=[],this.indices=[],this.color=new Nt,this.colorCache=new Map}face(t,e,i,s,r,o=!1){let[a,l,c]=t,h=l[0]-a[0],u=l[1]-a[1],f=l[2]-a[2],d=c[0]-a[0],p=c[1]-a[1],g=c[2]-a[2],m=u*g-f*p,x=f*d-h*g,v=h*p-u*d,y=Math.hypot(m,x,v);if(y<1e-4)return;let _=this.colorCache.get(i);_||(this.color.setHex(i),_=[Math.round(this.color.r*255),Math.round(this.color.g*255),Math.round(this.color.b*255)],this.colorCache.set(i,_));let T=this.tiles.length;for(let S=0;S<t.length;S++){let[w,A,b]=t[S];this.positions.push(w-this.x,A,b-this.z),this.normals.push(Math.round(m/y*127),Math.round(x/y*127),Math.round(v/y*127)),o?this.uv.push(w/4,b/4):this.uv.push(S===1||S===2?s:0,S>=2?r:0),this.colors.push(_[0],_[1],_[2]),this.tiles.push(e)}this.indices.push(T,T+1,T+2),t.length===4&&this.indices.push(T,T+2,T+3)}mesh(t){let e=new ee;e.setAttribute("position",new Vt(this.positions,3)),e.setAttribute("normal",new Ls(this.normals,3,!0)),e.setAttribute("uv",new Vt(this.uv,2)),e.setAttribute("color",new Vi(this.colors,3,!0)),e.setAttribute("tileId",new Vi(this.tiles,1)),e.setIndex(this.indices),e.computeBoundingSphere();let i=new $t(e,t);return i.position.set(this.x,0,this.z),i.castShadow=!0,i.receiveShadow=!0,i}};function Qf(n,t){let e=Math.hypot(t[0]-n[0],t[1]-n[1]),i=(t[0]-n[0])/e,s=(t[1]-n[1])/e;return{length:e,point:(r,o,a=0)=>[n[0]+i*r-s*a,o,n[1]+s*r+i*a],nx:-s,nz:i}}function ji(n,t,e,i,s,r,o,a,l=16777215,c=1,h=1){n.face([t.point(e,s,o),t.point(i,s,o),t.point(i,r,o),t.point(e,r,o)],a,l,c,h)}function cn(n,t,e,i,s,r,o,a,l,c,h=0,u=1,f=!1){let d=t.point(e,s,o),p=t.point(i,s,o),g=t.point(i,s,a),m=t.point(e,s,a),x=t.point(e,r,o),v=t.point(i,r,o),y=t.point(i,r,a),_=t.point(e,r,a);n.face([m,g,y,_],l,c,u,1),n.face([x,_,y,v],h,c,u,1),n.face([m,d,x,_],h,c,1,1),n.face([p,g,y,v],h,c,1,1),n.face([d,p,g,m],h,c,1,1),f&&n.face([p,d,x,v],l,c,u,1)}function Dy(n){let e=new Map;for(let i of n){let s=i.p||[],r=Math.max(2,Number(i.w)||6);for(let o=1;o<s.length;o++){let[a,l]=s[o-1],[c,h]=s[o],u=c-a,f=h-l,d=u*u+f*f;if(d<.04)continue;let p={ax:a,az:l,dx:u,dz:f,lengthSq:d,width:r},g=27+r/2;for(let m=Math.floor((Math.min(a,c)-g)/55);m<=Math.floor((Math.max(a,c)+g)/55);m++)for(let x=Math.floor((Math.min(l,h)-g)/55);x<=Math.floor((Math.max(l,h)+g)/55);x++){let v=`${m},${x}`;e.has(v)||e.set(v,[]),e.get(v).push(p)}}}return i=>{let[s,,r]=i.point(i.length/2,0),o,a=30,l=e.get(`${Math.floor(s/55)},${Math.floor(r/55)}`)||[];for(let c of l){let h=Math.max(0,Math.min(1,((s-c.ax)*c.dx+(r-c.az)*c.dz)/c.lengthSq)),u=c.ax+c.dx*h-s,f=c.az+c.dz*h-r,d=Math.hypot(u,f),p=(u*i.nx+f*i.nz)/Math.max(.01,d);if(p<.35||d<c.width*.24)continue;let g=d-c.width*.5,m=g+5*(1-p);m<a&&(a=m,o={clearance:g,width:c.width})}return o}}function zy(n,t,e,i,s,r,o){let a=Math.max(1,Math.min(12,Math.round(t.length/(r?5.8:4.6)))),l=t.length/a;for(let c=0;c<a;c++){let h=c*l,u=h+l,f=Math.min(.38,l*.08),d=Math.floor(i()*gh.length),p=18+Math.floor(i()*6),g=Xs(Math.floor(i()*4294967296));if(!o){ji(n,t,h,u,.05,e,0,p),ji(n,t,h+f,u-f,e*.69,e*.94,.105,32+d);continue}if(s>1.6&&g()<.42){let m=g()<.5?28:29;n.face([t.point(h+f,e*.65,.03),t.point(h+f,e*.57,1.18),t.point(u-f,e*.57,1.18),t.point(u-f,e*.65,.03)],m,16777215,1,1),ji(n,t,h+f,u-f,e*.53,e*.57,1.18,m)}if(g()>.52&&cn(n,t,h+.04,h+f,.03,e*.7,0,.12,0,12626573),g()<.32&&s>1.6&&l>3.3){let m=Math.max(4.15,e*.89),x=2.7+g()*1.5,v=h+l*.72,y=Math.min(s+1.2,2.2+g()*1.4);cn(n,t,v-.06,v+.06,m+x-.32,m+x-.19,0,y,0,5855055),cn(n,t,v-.04,v+.04,m+.24,m+.31,0,y,0,7433314),cn(n,{point:(T,S,w=0)=>t.point(v-w,S,T)},.58,y,m,m+x,-.085,.085,48+d,16246737,0,1,!0)}}}function Ny(n,t,e,i,s,r,o,a,l){if(o==="glass"||t.length<3.2)return;let c=t.length/r;for(let h=0;h<Math.min(i,3);h++){let u=e+h*s;for(let f=0;f<Math.min(r,14);f++){let d=(f+.5)*c;if(o==="balcony"){if(h>1||l()<.24)continue;cn(n,t,d-c*.43,d+c*.43,u+s*.087,u+s*.14,0,.53,0,a),cn(n,t,d-c*.43,d+c*.43,u+s*.36,u+s*.383,.49,.54,0,5725012);for(let p=0;p<3;p++){let g=d+(p-1)*c*.4;ji(n,t,g-.016,g+.016,u+s*.14,u+s*.36,.535,0,5462355)}}else{if(o==="air"&&l()<.46){let p=d+c*.19;cn(n,t,p-c*.14,p+c*.14,u+s*.087,u+s*.252,.035,.25,25,15196882)}if(h<3&&l()<.37){let p=o==="sill"?.17:.3;cn(n,t,d-c*.36,d+c*.36,u+s*p,u+s*(p+.023),0,.13,0,a)}}}}}function td(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=n[i][0]*n[e][1]-n[e][0]*n[i][1];return t/2}function Fy(n,t,e,i,s,r,o,a,l){let c=[13155250,11709855,12499370,11975344][Math.floor(o()*4)];if(!l){let y=zn.triangulateShape(t.map(_=>new ft(_[0],_[1])),[]);for(let _ of y){let T=_.map(S=>t[S]);td(T)>0&&T.reverse(),n.face(T.map(([S,w])=>[S,i,w]),24,c,1,1,!0)}return}if(i<5||s<27)return;let h=a.relief==="glass"?.46:.54;for(let y of r)y.length<.6||cn(n,y,0,y.length,i-.13,i+h,-.19,.095,0,c);let[u,f]=e,d=!1,p=1/0;for(let y=0,_=t.length-1;y<t.length;_=y++){let[T,S]=t[_],[w,A]=t[y];S>f!=A>f&&u<T+(w-T)*(f-S)/(A-S)&&(d=!d);let b=w-T,M=A-S,E=Math.max(0,Math.min(1,((u-T)*b+(f-S)*M)/(b*b+M*M)));p=Math.min(p,Math.hypot(T+E*b-u,S+E*M-f))}if(!d||p<2.6)return;let g=Math.min(5.7,p*.8),m=Math.min(4.25,p*.65),x=Qf([u-g/2,f-m/2],[u+g/2,f-m/2]),v=1.8+o()*1.4;cn(n,x,0,g,i,i+v,0,m,o()>.72?27:26,12040364,26,1,!0),cn(n,x,-.08,g+.08,i+v-.02,i+v+.13,-.09,m+.09,0,12632760,24,1,!0),p>5&&(cn(n,x,.23,g*.58,i,i+1.08,-1.7,-.42,31,12961470,31,1,!0),cn(n,x,g*.66,g*.94,i,i+.86,-1.55,-.44,31,11843502,31,1,!0))}function Oy(n,t){let e=[];for(let _ of n.p||[])_.every(Number.isFinite)&&(!e.length||Math.hypot(_[0]-e.at(-1)[0],_[1]-e.at(-1)[1])>.03)&&e.push(_);if(e.length>2&&Math.hypot(e[0][0]-e.at(-1)[0],e[0][1]-e.at(-1)[1])<.03&&e.pop(),e.length<3)return;let i=td(e);if(Math.abs(i)<.5)return;i>0&&e.reverse();let s=[0,0];for(let[_,T]of e)s[0]+=_/e.length,s[1]+=T/e.length;let[r,o]=s,a=Math.max(1.65,Math.min(410,Number(n.h)||12)),l=(Math.imul(Math.round(r*10),19349663)^Math.imul(Math.round(o*10),83492791))>>>0,c=Xs(l),h=`${n.type||""} ${n.name||""}`.toLowerCase(),u=/retail|commercial|shop|shopping|mall|market|arcade|plaza|centre|center|商場|中心/.test(h),f=/temple|museum|theatre|theater|cathedral|church|mosque|school|mtr|文化|博物館|清真寺|學校/.test(h),d=/apartment|residential|dwellings|house|mansion|court|garden|花園|大廈/.test(h)&&!u,p=!f&&(a>120||!d&&(a>88||/office|tower|hotel|酒店|寫字樓/.test(h)||a>49&&u&&c()<.76)),g=Ay[p?4:f?5:u&&Math.abs(i)>270?3:Math.floor(c()*3)],m=g.tones[Math.floor(c()*g.tones.length)],x=Math.min(a*.71,a<8?3.3:p||u?5.3:4),v=Math.max(1,Math.round((a-x)/g.floor)),y=e.map((_,T)=>{let S=Qf(_,e[(T+1)%e.length]),w=S.length>=3?t(S):void 0,A=w&&w.clearance<11.5&&w.clearance>-.7&&x>2.6&&!f;return Object.assign(S,{road:w,columns:Math.max(1,Math.round(S.length/g.bay)),tile:g.tiles[Math.floor(c()*g.tiles.length)],storefront:A&&(a>6||u)&&c()<(u?.94:.76),seed:Math.floor(c()*4294967296)})});return{points:e,center:s,height:a,area:Math.abs(i),seed:l,commercial:u,office:p,style:g,tint:m,ground:x,floorCount:v,edges:y}}function By(n,t,e){let{points:i,center:s,height:r,area:o,seed:a,commercial:l,office:c,style:h,tint:u,ground:f,floorCount:d,edges:p}=t,g=(r-f)/d;for(let m of p){if(m.length<.09)continue;let{road:x,columns:v,tile:y,storefront:_}=m;e||(ji(n,m,0,m.length,f,r,0,r<3.6||m.length<1.1?26:y,u,v,d),_||ji(n,m,0,m.length,.01,f,0,c&&x?13:26,u,v,1),r>=6&&m.length>2.2&&h.relief!=="glass"&&ji(n,m,0,m.length,r-.37,r-.03,.018,26,u,v,1)),_&&zy(n,m,f,Xs(m.seed),x.clearance,l,e),e&&x&&x.clearance<8.5&&r>8&&o>=35&&Ny(n,m,f,d,g,v,h.relief,u,Xs(m.seed))}Fy(n,i,s,r,o,p,Xs(a),h,e)}function ed(n,t,e=[],i={}){let s=Uy(),r=Dy(e),o=new Map,a=new Map,l=new ce,c=150;for(let d of t){let p=0,g=0;for(let x of d.p)p+=x[0],g+=x[1];p=Math.floor(p/d.p.length/c),g=Math.floor(g/d.p.length/c);let m=p+1e3*g;o.has(m)||o.set(m,{x:p*c,z:g*c,blocks:[]}),o.get(m).blocks.push(d)}let h=1e8,u=1e8,f=[];return l.update=(d,p,g=2)=>{if(Math.hypot(d-h,p-u)>14){h=d,u=p,f=[];for(let[m,x]of a)if(!(Math.hypot(d-x.x-c/2,p-x.z-c/2)<735)){for(let y of[x.base,x.detail])y&&(l.remove(y),y.geometry.dispose());a.delete(m)}for(let m=Math.floor(d/c)-5;m<=Math.floor(d/c)+5;m++)for(let x=Math.floor(p/c)-5;x<=Math.floor(p/c)+5;x++){let v=m+1e3*x,y=o.get(v);if(!y)continue;let _=Math.hypot(d-y.x-c/2,p-y.z-c/2);_>620||(!a.has(v)||!a.get(v).detailed&&_<245)&&f.push({t:y,d:_,key:v})}f.sort((m,x)=>m.d-x.d)}for(;f.length&&(g-- >0||f[0].d<240);){let{t:m,d:x,key:v}=f.shift(),y=a.get(v)||{x:m.x,z:m.z},_=m.blocks.map(T=>Oy(T,r)).filter(Boolean);for(let T of[!1,!0]){if(T?x>245:a.has(v))continue;let S=new mh(m.x,m.z);for(let w of _)By(S,w,T);if(S.tiles.length){let w=S.mesh(s);l.add(w),y[T?"detail":"base"]=w}T&&(y.detailed=!0)}a.set(v,y)}},n.add(l),l.update(i.x||0,i.z||0,22),l}function Fr(n,t){let e=(t+(n?0:16))%32;return e<12.5?2:e<15?1:0}var qs=16,Br=112,kn=.135,Ra=15065559,kr=15248676,xh=5332823,Or=7501936,Ea=2369315;var ky=/^(trunk|primary|secondary|tertiary)(?:_link)?$/,Hy=/^(residential|unclassified|living_street)$/,Vy=/^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|road)(?:_link)?$/,Gy=/^(motorway|trunk)(?:_link)?$/,Wy=10;function Aa(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function Xy(n,t,e=0){return Aa(Math.imul(Math.round(n*2),73856093)^Math.imul(Math.round(t*2),19349663)^e)}function Si(n,t){let e=Math.hypot(n,t)||1;return{x:n/e,z:t/e}}function ye(n,t,e=.024){return[n,e,t]}function re(n,t,e,i=n){return{x:n.x+i.dx*t-i.dz*e,z:n.z+i.dz*t+i.dx*e}}function vh(n,t,e){let i=n.get(t);i||n.set(t,i=[]),i.push(e)}function qy(n){let t=[],e=new Map,i=new Map;for(let o of n){if(!Vy.test(o.kind)||!(o.w>2))continue;let a=[];for(let[c,h]of o.p){if(!Number.isFinite(c)||!Number.isFinite(h))continue;let u=a.at(-1),f=u?Math.hypot(c-u.x,h-u.z):0;u&&f<.035||a.push({x:c,z:h,s:u?u.s+f:0})}if(a.length<2)continue;let l={...o,pts:a,length:a.at(-1).s,gaps:[],dataId:o.id,id:t.length,half:o.w*.5,main:ky.test(o.kind),auto:Gy.test(o.kind),local:Hy.test(o.kind)};t.push(l);for(let c=0;c<a.length;c++){let h=a[c],u=a[c+1],f=a[c-1],d=f?Si(h.x-f.x,h.z-f.z):null,p=u?Si(u.x-h.x,u.z-h.z):null,g=d&&p?Si(d.x+p.x,d.z+p.z):d||p,m=p?p.x*g.x+p.z*g.z:1;if(h.nx=-g.z/Math.max(.64,m),h.nz=g.x/Math.max(.64,m),p&&(h.dx=p.x,h.dz=p.z),vh(i,`${Math.round(h.x*10)},${Math.round(h.z*10)}`,{road:l,i:c,p:h}),!u)continue;let x={a:h,b:u,road:l,len:u.s-h.s},v=l.half+4;for(let y=Math.floor((Math.min(h.x,u.x)-v)/qs);y<=Math.floor((Math.max(h.x,u.x)+v)/qs);y++)for(let _=Math.floor((Math.min(h.z,u.z)-v)/qs);_<=Math.floor((Math.max(h.z,u.z)+v)/qs);_++)vh(e,`${y},${_}`,x)}}function s(o,a=0){let l=e.get(`${Math.floor(o.x/qs)},${Math.floor(o.z/qs)}`),c=1/0;if(l)for(let{a:h,road:u,len:f}of l){let d=o.x-h.x,p=o.z-h.z,g=Math.min(f,Math.max(0,d*h.dx+p*h.dz));if(c=Math.min(c,Math.hypot(d-g*h.dx,p-g*h.dz)-u.half),c<a-.5)return c}return c}let r=[];for(let o of i.values()){let a=[];for(let h of o){let{road:u,i:f,p:d}=h;for(let p of[-1,1]){let g=u.pts[f+p];if(!g)continue;let m=Si(g.x-d.x,g.z-d.z),x=a.findIndex(y=>y.dx*m.x+y.dz*m.z>.953),v={...h,dx:m.x,dz:m.z,dir:p,entry:!u.one||p===-1,exit:!u.one||p===1,reach:p===1?u.length-d.s:d.s};x===-1?a.push(v):a[x].road.w<u.w&&(a[x]=v)}}if(a.length<3)continue;let l=o[0].p,c=a.filter(h=>h.road.main||h.road.local||h.road.w>6.5);for(let{road:h,p:u}of o){let f=a.filter(g=>g.road!==h),d=Math.max(3,...f.map(g=>g.road.half)),p=Math.min(17,d+(c.length>=3?5.3:2));h.gaps.push([u.s-p,u.s+p])}r.push({x:l.x,z:l.z,arms:a,relevant:c})}for(let o of t){o.gaps.sort((c,h)=>c[0]-h[0]);let a=[],l=0;for(let[c,h]of o.gaps)c>l&&a.push([l,c]),l=Math.max(l,h);l<o.length&&a.push([l,o.length]),o.spans=a}return{roads:t,junctions:r,nearest:s}}function wi(n,t,e=0){let i=n.pts,s=0,r=i.length-1;for(;r-s>1;){let c=r+s>>1;i[c].s<=t?s=c:r=c}let o=i[s],a=i[r],l=Be.clamp((t-o.s)/(a.s-o.s),0,1);return{x:o.x+(a.x-o.x)*l+(o.nx+(a.nx-o.nx)*l)*e,z:o.z+(a.z-o.z)*l+(o.nz+(a.nz-o.nz)*l)*e,dx:o.dx,dz:o.dz,end:a.s}}function Yy(n,t){let e=new Map,i=new Map,s=new Fe({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),r=new Fe({vertexColors:!0}),o=new ve({vertexColors:!0,side:me,toneMapped:!1}),a=h=>(i.has(h)||i.set(h,new Nt(h)),i.get(h));function l(h,u,f=16777215,d,p,g){let m=u.reduce((A,b)=>A+b[0],0)/u.length,x=u.reduce((A,b)=>A+b[2],0)/u.length;if(t&&!t(m,x))return;let v=Math.floor(m/Br)*Br,y=Math.floor(x/Br)*Br,_=`${v}:${y}:${h.id}`,T=e.get(_);if(T||(T={material:h,tileX:v,tileZ:y,pos:[],col:[],idx:[],uv:[],norm:[]},e.set(_,T)),!p){let[A,b,M]=u,E=[b[0]-A[0],b[1]-A[1],b[2]-A[2]],I=[M[0]-A[0],M[1]-A[1],M[2]-A[2]],U=[E[1]*I[2]-E[2]*I[1],E[2]*I[0]-E[0]*I[2],E[0]*I[1]-E[1]*I[0]],z=Math.hypot(...U)||1;p=U.map(B=>B/z)}let S=T.pos.length/3,w=h.vertexColors?a(f):null;for(let[A,b]of u.entries()){T.pos.push(b[0]-v,b[1],b[2]-y);let M=Array.isArray(p[0])?p[A]:p;T.norm.push(Math.round(M[0]*127),Math.round(M[1]*127),Math.round(M[2]*127)),w&&T.col.push(Math.round(w.r*255),Math.round(w.g*255),Math.round(w.b*255)),d&&T.uv.push(...d[A]),!g&&A>=2&&T.idx.push(S,S+A-1,S+A)}if(g)for(let A of g)T.idx.push(S+A)}function c(){for(let h of e.values()){let{material:u,tileX:f,tileZ:d,pos:p,idx:g,norm:m,col:x,uv:v}=h,y=new ee;y.setAttribute("position",new Vt(p,3)),y.setAttribute("normal",new Ls(m,3,!0)),x.length&&y.setAttribute("color",new Vi(x,3,!0)),v.length&&y.setAttribute("uv",new Vt(v,2)),y.setIndex(g),y.computeBoundingSphere();let _=new $t(y,u);_.position.set(f,0,d),_.receiveShadow=u!==o,_.castShadow=u===r,(u===s||u.userData.groundPaint)&&(_.renderOrder=1),n.add(_)}e.clear()}return{face:l,paint:s,fixture:r,glows:o,flush:c}}function Zy(n){let{face:t,paint:e,fixture:i,glows:s}=n;function r(u,f,d=.024){let p=u.map(v=>ye(v.x,v.z,d)),[g,m,x]=p;(m[2]-g[2])*(x[0]-g[0])-(m[0]-g[0])*(x[2]-g[2])<0&&(p=p.reverse()),t(e,p,f,void 0,[0,1,0])}function o(u,f,d,p,g){let m=Si(f.x-u.x,f.z-u.z),x=m.z*d*.5,v=-m.x*d*.5;r([{x:u.x+x,z:u.z+v},{x:f.x+x,z:f.z+v},{x:f.x-x,z:f.z-v},{x:u.x-x,z:u.z-v}],p,g)}function a(u,f,d,p,g,m){let x=f;for(;x+.006<d;){let v=wi(u,x,p-g/2),y=Math.min(d,v.end);if(y<=x)break;r([v,wi(u,y,p-g/2),wi(u,y,p+g/2),wi(u,x,p+g/2)],m),x=y}}function l(u,f,d,p,g,m,x=i){let v=[re(u,-d/2,-p/2),re(u,-d/2,p/2),re(u,d/2,p/2),re(u,d/2,-p/2)],y=v.map(T=>ye(T.x,T.z,f)),_=v.map(T=>ye(T.x,T.z,f+g));t(x,_,m),t(x,y.slice().reverse(),m);for(let T=0;T<4;T++){let S=(T+1)%4;t(x,[y[T],y[S],_[S],_[T]],m)}}function c(u,f,d,p,g,m=7){let x=new F(f[0]-u[0],f[1]-u[1],f[2]-u[2]).normalize(),v=new F().crossVectors(x,Math.abs(x.y)>.9?new F(1,0,0):new F(0,1,0)).normalize(),y=new F().crossVectors(x,v),_=[[],[]],T=[];for(let w=0;w<m;w++){let A=w*Math.PI*2/m,b=Math.cos(A),M=Math.sin(A),E=[v.x*b+y.x*M,v.y*b+y.y*M,v.z*b+y.z*M];T.push(E),_[0].push(u.map((I,U)=>I+E[U]*d)),_[1].push(f.map((I,U)=>I+E[U]*p))}let S=[];for(let w=0;w<m;w++){let A=(w+1)%m;S.push(w,A,A+m,w,A+m,w+m)}t(i,_.flat(),g,void 0,[...T,...T],S),t(i,_[1],g,void 0,[x.x,x.y,x.z])}function h(u,f,d,p){let g=[];for(let m=0;m<10;++m){let x=m*Math.PI/5,v=re(u,0,Math.cos(x)*d);g.push(ye(v.x,v.z,f+Math.sin(x)*d))}t(s,g,p)}return{flat:r,stripe:o,roadStripe:a,box:l,rod:c,lens:h}}function $y(n,t){for(let e of n.roads){let{half:i,kind:s,spans:r,length:o}=e;if(s==="service"&&i<3.8||o<5)continue;let a=Math.min(Math.max(e.lanes||(e.one?1:2),1),Math.max(1,Math.round(e.w/2.35))),l=!e.one&&a>=2&&i>=2.35,c=!e.auto&&i>=2.45&&(e.main||e.local&&Aa(e.id+532)>.18),h=Aa(e.id+315)>.78,u=h?13158073:Ra,f=h?13737767:kr,d=e.main?.57:.45;for(let[p,g]of r){if(g-p<2)continue;if(c)for(let _ of[-1,1])t.roadStripe(e,p+.15,g-.15,_*(i-d),.105,f),t.roadStripe(e,p+.15,g-.15,_*(i-d-.235),.105,f);if(e.auto&&i>=3)for(let _ of[-1,1])t.roadStripe(e,p,g,_*(i-.43),.13,u);if(a<2)continue;let m=i-(c?.65:.28),x=[];if(l){x.push(0);let _=Math.ceil(a/2),T=a-_;for(let S=1;S<_;S++)x.push(-S*m/_);for(let S=1;S<T;S++)x.push(S*m/T)}else for(let _=1;_<a;_++)x.push(-m+_*(m*2/a));let v=e.main||e.auto?Wy:6,y=e.main||e.auto?4.1:2.5;for(let _ of x)for(let T=Math.floor(p/v)*v;T<g;T+=v){let S=Math.max(T,p),w=Math.min(g,T+y);w-S>.5&&t.roadStripe(e,S,w,_,_===0?.14:.115,u)}}}}function Ky(n,t,e=0){let i=Ra;if(n.stripe(re(t,-1.55,0),re(t,e?-.3:.77,0),.24,i,.028),!e){n.flat([re(t,.55,-.42),re(t,1.57,0),re(t,.55,.42)],i,.028);return}let s=re(t,.12,e*.34);n.stripe(re(t,-.39,0),s,.24,i,.028),n.stripe(s,re(t,.12,e*.75),.24,i,.028),n.flat([re(t,.12-.34,e*.61),re(t,.12,e*1.27),re(t,.12+.34,e*.61)],i,.028)}function Jy(n,t,e,i){let s=Math.abs(e.dx*i.dz-e.dz*i.dx),r=Math.max(2.1,i.road.half-.55)/s,o=Math.max(2.1,e.road.half-.55)/s,a=(l,c)=>({x:t.x+e.dx*r*l+i.dx*o*c,z:t.z+e.dz*r*l+i.dz*o*c});for(let l of[-1,1]){n.stripe(a(-1,l),a(1,l),.155,kr,.03),n.stripe(a(l,-1),a(l,1),.155,kr,.03);let c=1.05/Math.max(r,o);for(let h=-2+c;h<2-.05;h+=c){let u=Math.max(-1,-1-h),f=Math.min(1,1-h);n.stripe(a(u,l*(u+h)),a(f,l*(f+h)),.11,kr,.03)}}}function jy(n,t,e,i,s){let{road:r,dir:o,p:a,dx:l,dz:c}=e,h=i.relevant.reduce((p,g)=>{if(g===e)return p;let m=Math.abs(l*g.dz-c*g.dx);return m>.52?Math.max(p,g.road.half/m):p},3),u=Math.max(5,Math.min(12.6,h+1.55)),f=(p,g)=>wi(r,a.s+p*o,g*o);if(e.reach<u+3||r.half<2.15)return null;if(s&&!n.markings.some(([,p])=>Math.hypot(p[0][0]-i.x,p[0][1]-i.z)<21)){let p=Math.max(.75,r.half-.55),g=Math.max(3,Math.floor(p*2/.78)),m=2*p/g;for(let x=0;x<g;x++){let v=-p+m*(x+.5);t.stripe(f(u-1.35,v),f(u+1.35,v),m*.62,kr,.032)}}if(e.entry){let p=u+(s?2.16:.05),g=r.one?-r.half+.38:.1;if(t.stripe(f(p,g),f(p,r.half-.34),.33,Ra,.035),e.reach>p+5&&r.w>5.3){let m=r.one&&r.lanes>1&&r.w>5.9,x=m?Math.min(4,r.lanes):1,v=i.arms.some(_=>_!==e&&_.exit&&l*_.dz-c*_.dx>.65),y=i.arms.some(_=>_!==e&&_.exit&&l*_.dz-c*_.dx<-.65);for(let _=0;_<x;_++){let T=r.one?(r.w-.65)*(.5-(_+.5)/x):r.half*.54,S=f(p+5.6,T);S.dx*=-o,S.dz*=-o;let w=m&&_===0&&v?-1:m&&_===x-1&&y?1:0;Ky(t,S,w)}}}let d=f(u-1.6,r.half+.52);return n.nearest(d,.27)<.27?null:{signalPos:{...d,dx:l,dz:c},setback:u,pointAt:f}}function Qy(n){if(typeof document>"u")return()=>{};let t=document.createElement("canvas");t.width=192,t.height=384;let e=t.getContext("2d");e.fillStyle="#e5e1d8",e.textAlign="center",e.textBaseline="middle",e.font='bold 88px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif',e.fillText("\u6162\u99DB",96,100,176),e.font='900 102px "Arial Narrow", Arial, sans-serif',e.fillText("SLOW",96,281,172);let i=new Ue(t);i.colorSpace=ue,i.anisotropy=4;let s=new Qe({map:i,roughness:.88,alphaTest:.38,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return s.userData.groundPaint=!0,r=>{let o=[re(r,-2.15,-1.15),re(r,-2.15,1.15),re(r,2.15,1.15),re(r,2.15,-1.15)];n.face(s,o.map(a=>ye(a.x,a.z,.03)),void 0,[[0,0],[1,0],[1,1],[0,1]],[0,1,0])}}function t_(n,t){if(typeof document>"u")return()=>{};let e=new Map,i=256,s=92,r=4,o=6,a,l=0;function c(h){let u=`${h.en||""}
${h.zh||""}`;if(e.has(u))return e.get(u);if(l%(r*o)===0){let A=document.createElement("canvas");A.width=r*i,A.height=o*s;let b=A.getContext("2d",{alpha:!1}),M=new Ue(A);M.colorSpace=ue,M.anisotropy=4,a={canvas:A,ctx:b,tex:M,material:new Qe({map:M,roughness:.72,metalness:.06})}}let f=l++%(r*o),d=f%r*i,p=Math.floor(f/r)*s,{ctx:g,tex:m,canvas:x,material:v}=a;g.fillStyle="#28343a",g.fillRect(d,p,i,s),g.fillStyle="#eeefdf",g.fillRect(d+5,p+5,i-10,s-10),g.fillStyle="#e5e7d9",g.fillRect(d+5,p+82,i-10,5),g.fillStyle="#202827",g.textAlign="center",g.textBaseline="middle",h.en&&(g.font="bold 28px Arial, sans-serif",g.fillText(h.en,d+i/2,p+(h.zh?29:47),i-26)),h.zh&&(g.font='bold 31px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif',g.fillText(h.zh,d+i/2,p+(h.en?61:47),i-28)),m.needsUpdate=!0;let y=(d+1)/x.width,_=(d+i-1)/x.width,T=1-(p+1)/x.height,S=1-(p+s-1)/x.height,w={material:v,uv:[[y,S],[_,S],[_,T],[y,T]]};return e.set(u,w),w}return(h,u)=>{let f=Be.clamp((u.en?.length||11)*.072+.32,1.02,2.02),d=.43,p=2.25,{material:g,uv:m}=c(u);t.rod(ye(h.x,h.z,kn),ye(h.x,h.z,p+.16),.042,.041,xh),t.box(h,p,.043,f,d,Ea);for(let x of[1,-1]){let v=re(h,x*.0234,x*f/2),y=re(h,x*.0234,-x*f/2);n.face(g,[ye(v.x,v.z,p),ye(y.x,y.z,p),ye(y.x,y.z,p+d),ye(v.x,v.z,p+d)],void 0,m)}}}function e_(n,t){let e=new Map;function i(l,c,h){if(n.nearest(l,c)<c)return!1;let u=Math.floor(l.x/4),f=Math.floor(l.z/4);for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++)if(e.get(`${u+d},${f+p}`)?.some(m=>Math.hypot(m.x-l.x,m.z-l.z)<h))return!1;return vh(e,`${u},${f}`,l),!0}function s(l,c,h){t.rod(ye(l.x,l.z,kn),ye(l.x,l.z,3.71),.069,.064,xh),t.rod(ye(l.x,l.z,kn),ye(l.x,l.z,kn+.19),.115,.088,Or);let f=re(l,.08,0);Object.assign(f,{dx:l.dx,dz:l.dz}),t.box(f,2.43-.08,.075,.42,1.1,2369568),t.box(f,2.43,.24,.292,.94,Ea);let d=c?[16711680,65280,255]:[16711935,65535,16776960];for(let v=0;v<d.length;v++){let y=2.43+(2-v)*.284+.17,_=re(f,.127,0);Object.assign(_,{dx:l.dx,dz:l.dz}),t.lens(_,y,.096,d[v]);let T=re(_,.055,0);Object.assign(T,{dx:l.dx,dz:l.dz}),t.box(T,y+.071,.2,.244,.056,Ea)}if(!h)return;let p={x:l.x,z:l.z,dx:l.dz,dz:-l.dx},g={...re(p,.13,0),dx:p.dx,dz:p.dz};t.box(g,1.92,.2,.206,.47,Ea);let m={...re(g,.102,0),dx:g.dx,dz:g.dz};t.lens(m,2.26,.061,c?255:16776960),t.lens(m,2.04,.061,c?16711680:16711935);let x={...re(p,.085,0),dx:p.dx,dz:p.dz};t.box(x,1.07,.1,.14,.2,12097329)}function r(l,c){let{road:h}=l,u=h.half+.23,f=c.setback+2.25;for(let d of[-1,1]){let p=[c.pointAt(f,u*d),c.pointAt(f+3.2,u*d)];if(l.reach<f+3.2||!p.every(_=>n.nearest(_,.12)>=.12))continue;let g={x:(p[0].x+p[1].x)/2,z:(p[0].z+p[1].z)/2};if(!i(g,.1,2.35))continue;let m=Si(p[1].x-p[0].x,p[1].z-p[0].z),x=Math.hypot(p[1].x-p[0].x,p[1].z-p[0].z),v={...g,dx:m.x,dz:m.z},y=h.main?5402727:Or;t.box(v,1.13,x,.045,.042,y),t.box(v,.46,x,.035,.034,y);for(let _=0;_<=12;++_){let T={...re(v,x*(_/12-.5),0),dx:m.x,dz:m.z};_%6===0?t.box(T,kn,.056,.057,1.065,y):t.rod(ye(T.x,T.z,.48),ye(T.x,T.z,1.135),.015,.015,y,4)}}}function o(l,c,h){let u=h?9.15:7.2,f=h?2.24:1.38,d=re(l,0,-c*f),p=re(l,0,-c*.55);t.rod(ye(l.x,l.z,kn),ye(l.x,l.z,u-.82),h?.105:.083,.054,Or),t.rod(ye(l.x,l.z,kn),ye(l.x,l.z,kn+.2),.142,.12,xh),t.rod(ye(l.x,l.z,u-.82),ye(p.x,p.z,u-.2),.055,.047,Or),t.rod(ye(p.x,p.z,u-.2),ye(d.x,d.z,u),.047,.038,Or);let g={...d,dx:l.dz*c,dz:-l.dx*c};t.box(g,u-.08,.65,.28,.13,5265490),t.box(g,u-.104,.49,.185,.025,13947564)}function a(l){let c=kn+.055;t.box(l,kn,.49,.87,.072,8882048),t.box(l,c,.46,.79,.94,6911340),t.box(l,c+.94,.5,.83,.049,5924446);let h={...re(l,.235,0),dx:l.dx,dz:l.dz};t.box(h,c+.62,.013,.18,.19,4672839),t.box(h,c+.67,.015,.105,.08,13810789)}return{reserve:i,signal:s,railing:r,lamp:o,utility:a}}function n_(n,t,e,i,s){let r=n.junctions.sort((h,u)=>u.relevant.length-h.relevant.length),o=new Map,a=new Map,l=new Map;function c(h,u,f){let d=Math.floor(u.x/f),p=Math.floor(u.z/f);for(let g=-1;g<=1;g++)for(let m=-1;m<=1;m++){let x=h.get(`${d+g},${p+m}`);if(x&&Math.hypot(u.x-x.x,u.z-x.z)<f)return!1}return h.set(`${d},${p}`,u),!0}for(let h of r){let{relevant:u}=h;if(u.length<3||u.every(y=>y.road.auto))continue;let f=u.slice().sort((y,_)=>Number(_.road.main)-Number(y.road.main)||_.road.w-y.road.w),d=f[0],p=f.filter(y=>y.road.main).length,g=Xy(h.x,h.z),m=(p>=2||u.length>=4&&g<.38)&&c(l,h,23),x=m&&c(a,h,29),v=f.find(y=>Math.abs(d.dx*y.dz-d.dz*y.dx)>.75);m&&v&&u.length>=4&&g<.54&&Math.hypot(h.x-1506,h.z-3309)>45&&!n.markings.some(([,y])=>Math.hypot(y[0][0]-h.x,y[0][1]-h.z)<8)&&Jy(t,h,d,v);for(let y of f){if(y.road.auto)continue;let _=m||y.road.main||u.length>=4?jy(n,t,y,h,m):null;if(x&&_){let{signalPos:w}=_;g<.75&&e.railing(y,_)}if(m&&_&&g>.73&&y.entry&&!y.road.one&&y.reach>_.setback+15){let w=_.pointAt(_.setback+14,y.road.half*.53),A=_.pointAt(_.setback+12,y.road.half*.53),b=Si(A.x-w.x,A.z-w.z);i({...w,dx:b.x,dz:b.z})}if(!y.road.en&&!y.road.zh||y.reach<6)continue;let T=Math.min(y.reach-.5,(_?.setback||5.45)+1.8),S=wi(y.road,y.p.s+y.dir*T,-y.dir*(y.road.half+.75));if(!(n.nearest(S,.32)<.32||!c(o,S,19))&&(e.reserve(S,.28,1.25)&&s(S,y.road),x&&g<.19)){let w=wi(y.road,y.p.s+y.dir*(T+2.1),-y.dir*(y.road.half+1.03));e.reserve(w,.62,1.6)&&e.utility(w)}}}}function i_(n,t){for(let e of n.roads){if(e.length<15||!(e.main||e.local||e.auto))continue;let i=e.main||e.auto,s=Aa(e.dataId+214),r=(i?35:55)+s*10;for(let[o,a]of e.spans){if(a-o<12)continue;let l=0;for(let c=o+Math.min((a-o)*.5,8+s*r*.44);c<a-5;c+=r){let h=(e.id+l++)%2?-1:1;for(let u of[h,-h]){let f=wi(e,c,u*(e.half+.59));if(t.reserve(f,.34,3.8)){t.lamp(f,u,i);break}}}}}}function s_(n,t,e=[],i,s=[]){let r=new ce;r.name="Kowloon road markings and street furniture";let o=qy(t),a=Yy(r,i),l=Zy(a),c=e_(o,l);o.markings=s;for(let[d,p]of s)l.flat(p.map(([g,m])=>({x:g,z:m})),d?Ra:16762167,.04);$y(o,l),n_(o,l,c,Qy(a),t_(a,l));let h=new Set(e.map(d=>d.join(",")));for(let d of o.roads)for(let p=0;p<d.pts.length;p++){let g=d.pts[p];if(h.has(g.x+","+g.z))for(let m of d.one?[1]:[1,-1]){let x=d.pts[p-m];if(!x)continue;let v=Si(g.x-x.x,g.z-x.z);for(let y of[0,1.7,3.4]){let _={x:g.x+v.z*(d.half+.54)-v.x*y,z:g.z-v.x*(d.half+.54)-v.z*y,dx:-v.x,dz:-v.z};if(c.reserve(_,.18,1.65)){c.signal(_,Math.abs(v.z)>=Math.abs(v.x),!0);break}}}}i_(o,c),a.flush();let u=r.children.filter(d=>d.material===a.glows).map(d=>{let p=d.geometry.attributes.color,g=[];for(let m=0;m<p.array.length;m+=3){let x=(p.array[m]>100?4:0)+(p.array[m+1]>100?2:0)+(p.array[m+2]>100?1:0);g.push([0,2,1,4,0,3,5][x])}return[p,g]}),f=-1;return r.tick=d=>{let p=Fr(!0,d),g=Fr(!1,d),m=p+3*g;if(m===f)return;f=m;let x=[[255,9,3],[255,114,0],[14,255,69]],v=[[21,2,2],[17,7,1],[1,14,4]];for(let[y,_]of u){for(let T=0;T<_.length;T++){let S=_[T],w=S%3;y.array.set((w===(S<3?p:g)?x:v)[w],T*3)}y.needsUpdate=!0}},r.tick(0),n.add(r),r}function nd(n,t){let e=Br*3,i=new Map,s=new Map;function r(c,h,u,f){let d=1e6,p=-1e6,g=1e6,m=-1e6;for(let[x,v]of c)d=Math.min(d,x),p=Math.max(p,x),g=Math.min(g,v),m=Math.max(m,v);for(let x=Math.floor((d-f)/e);x<=Math.floor((p+f)/e);x++)for(let v=Math.floor((g-f)/e);v<=Math.floor((m+f)/e);v++){let y=x+v*1e3;i.has(y)||i.set(y,{x:x*e,z:v*e,roads:[],signals:[],paint:[]}),i.get(y)[h].push(u)}}for(let c of t.roads)c.tunnel||r(c.p,"roads",c,32);for(let c of t.signals)r([c],"signals",c,10);for(let c of t.paint)r(c[1],"paint",c,28);let o=1e6,a=1e6,l=[];return(c,h,u)=>{if(Math.hypot(o-c,a-h)>18){o=c,a=h,l=[];for(let[d,p]of i){let g=Math.hypot(Math.max(Math.abs(c-p.x-e/2)-e/2,0),Math.max(Math.abs(h-p.z-e/2)-e/2,0));if(g<270&&!s.has(d)&&p.roads.length&&l.push({tile:p,d:g,id:d}),g>400&&s.has(d)){let m=s.get(d);n.remove(m);let x=new Set;for(let v of m.children)v.geometry.dispose(),x.add(v.material);for(let v of x)v.map?.dispose(),v.dispose();s.delete(d)}}l.sort((d,p)=>d.d-p.d)}let f=1;for(;l.length&&(f-- >0||l[0].d<100);){let{tile:d,id:p}=l.shift(),g=(m,x)=>m>=d.x&&m<d.x+e&&x>=d.z&&x<d.z+e;s.set(p,s_(n,d.roads,d.signals,g,d.paint))}for(let d of s.values()){d.tick(u);for(let p of d.children)p.visible=Math.hypot(p.position.x+56-c,p.position.z+56-h)<278}}}var Hr=new F;function yn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Hr.copy(t),Hr[i]=0,Hr.normalize();let c=.5*o/(o+a),h=1-Hr.angleTo(n)/l;return Math.sign(Hr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ca=class extends Ce{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new F,l=new F,c=new F(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new F,g=.5/s;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:p.set(1,0,0),f[x+0]=yn(p,l,"z","y",r,i),f[x+1]=1-yn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),f[x+0]=1-yn(p,l,"z","y",r,i),f[x+1]=1-yn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),f[x+0]=1-yn(p,l,"x","z",r,t),f[x+1]=yn(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),f[x+0]=1-yn(p,l,"x","z",r,t),f[x+1]=1-yn(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),f[x+0]=1-yn(p,l,"x","y",r,t),f[x+1]=1-yn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),f[x+0]=yn(p,l,"x","y",r,t),f[x+1]=1-yn(p,l,"y","x",r,e);break}}};var De=(n,t=.45,e=0,i={})=>new Qe({color:n,roughness:t,metalness:e,...i}),Ua=De(2105636,.91),id=De(1381655,.95),ke=De(1119257,.62,.12),_n=De(2698289,.45,.48),ts=De(4278093,.32,.67),Ti=De(13159632,.23,.75),sd=De(10133927,.33,.72),r_=De(6842730,.54,.67),ri=new Fs({color:1582638,roughness:.17,metalness:.43,clearcoat:.85,clearcoatRoughness:.12,side:me}),Wr=De(527634,.29,.31),Da=De(15694870,.29,.23,{emissive:11219456,emissiveIntensity:.24}),Xr=De(14478825,.18,.32,{emissive:10337230,emissiveIntensity:.38}),Ia=De(5310739,.24,.36,{emissive:5244427,emissiveIntensity:.28}),o_=De(16777215,.44,.26,{vertexColors:!0}),a_=new Fs({color:16777215,vertexColors:!0,roughness:.27,metalness:.29,clearcoat:.7,clearcoatRoughness:.19,side:me}),yh=new Map;function Zs(n){return new Fs({color:n,roughness:.22,metalness:.36,clearcoat:.94,clearcoatRoughness:.13,side:me})}function oi(n,t,e,i=0,s=0,r=0){let o=new $t(t,e);return o.position.set(i,s,r),o.castShadow=!1,o.receiveShadow=!0,n.add(o),o}function gt(n,t,e,i,s,r,o,a,l=0){let c=Math.min(e,i,s)<.18?1:2,h=l?new Ca(e,i,s,c,l):new Ce(e,i,s);return oi(n,h,t,r,o,a)}function In(n,t,e,i,s,r,o,a=32){let l=oi(n,new Xe(e,e,i,a,1),t,s,r,o);return l.rotation.z=Math.PI*.5,l}function Ys(n,t,e,i,s,r,o,a=40){let l=oi(n,new ca(e,i,a>24?8:5,a),t,s,r,o);return l.rotation.y=Math.PI*.5,l}function od(n,t){let e=new ee;return e.setAttribute("position",new Vt(n.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}function Vr(n,t,e,i,s,r=!1){let o=[],a=[];for(let l=0;l<=i;l++)for(let c=0;c<=e;c++)if(o.push(s(c/e,l/i)),c&&l){let h=l*(e+1)+c,u=h-e-2,f=h-e-1,d=h-1;a.push(...r?[u,f,d,d,f,h]:[u,d,f,d,h,f])}return oi(n,od(o,a),t)}function Qi(n,t,e,i,s=16){let r=new Sr(e.map(o=>new F(...o)));return oi(n,new ha(r,s,i,6,!1),t)}function za(n,t){let e=n.length-1;if(t<=n[0][0])return n[0].slice(1);if(t>=n[e][0])return n[e].slice(1);let i=0;for(;n[i+1][0]<t;)i++;let s=n[i],r=n[i+1],o=n[Math.max(0,i-1)],a=n[Math.min(e,i+2)],l=r[0]-s[0],c=(t-s[0])/l,h=c*c,u=h*c;return s.slice(1).map((f,d)=>{let p=d+1,g=r[p]-f,m=(r[p]-o[p])/(r[0]-o[0]),x=(a[p]-f)/(a[0]-s[0]),v=y=>!g||Math.sign(g)!==Math.sign(y)?0:Math.sign(g)*Math.min(Math.abs(y*l),2*Math.abs(g));return(2*u-3*h+1)*f+(-2*u+3*h)*r[p]+(u-2*h+c)*v(m)+(u-h)*v(x)})}function l_(n,t,e,i){if(yh.has(n))return yh.get(n);let s;if(typeof document<"u"?s=document.createElement("canvas"):typeof OffscreenCanvas<"u"&&(s=new OffscreenCanvas(t,e)),!s)return null;s.width=t,s.height=e;let r=s.getContext("2d");i(r,t,e);let o=new Ue(s);return o.colorSpace=ue,o.anisotropy=4,yh.set(n,o),o}var _h=new Map;function es(n,t,e,i,s,r,o,a=0){if(!_h.has(t)){let c=l_(t,e,i,s);_h.set(t,new Qe({map:c,color:c?16777215:12303018,roughness:.6,transparent:!0,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}))}let l=oi(n,new Ie(...r),_h.get(t),...o);return l.rotation.y=a,l.castShadow=!1,l}var Gr;function rd(n,t,e,i){let s=`${t}-${e}-${i.join(",")}`;if(Gr||(Gr=new Map),!Gr.has(s)){let c=new Uint8Array(36864),h=e*1.82,u=t+1.5;for(let p=0;p<96;p++)for(let g=0;g<96;g++){let m=(g/95-.5)*h,x=(p/95-.5)*u,v=Math.exp(-Math.pow(m/(e*.59),6)-Math.pow(x/(t*.51),8)),y=0;for(let T of i)y=Math.max(y,Math.exp(-Math.pow((Math.abs(m)-e*.43)/.19,2)-Math.pow((x-T)/.37,2)));let _=(p*96+g)*4;c.set([9,9,12,Math.round((v*.71+y*.28)*255)],_)}let f=new Gi(c,96,96);f.magFilter=$e,f.minFilter=$e,f.needsUpdate=!0;let d=new ve({map:f,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});Gr.set(s,[new Ie(h,u),d])}let[r,o]=Gr.get(s),a=new $t(r,o);a.rotation.x=-Math.PI/2,a.position.y=.014,a.renderOrder=1,n.add(a)}var ad=[[-2.33,.73,.65,.72,.32],[-2.25,.86,.69,.77,.25],[-2.06,.937,.75,.8,.24],[-1.64,.973,.8,.84,.245],[-1.37,.975,.83,.87,.245],[-1,.945,.86,.9,.235],[-.46,.925,.87,.92,.225],[.25,.932,.885,.93,.225],[.83,.966,.902,.95,.23],[1.38,.99,.93,.978,.235],[1.72,.975,.93,.96,.235],[2.07,.93,.88,.925,.24],[2.25,.87,.845,.902,.27],[2.33,.76,.795,.857,.31]],c_=[[-2.31,.77,.72,.78,.34],[-2.19,.89,.77,.83,.26],[-1.61,.94,.83,.88,.23],[-1.2,.925,.86,.92,.23],[-.59,.92,.89,.96,.23],[.45,.923,.92,.98,.23],[1.28,.948,.938,.99,.23],[1.87,.927,.91,.96,.23],[2.19,.87,.86,.91,.24],[2.31,.78,.79,.87,.34]];function h_(n,t,e,i,s,r){let o=e[0][0],a=e.at(-1)[0],l=new Set(e.map(p=>p[0]));for(let p=0;p<=r;p++)l.add(Be.lerp(o,a,p/r));for(let p of i)for(let g=0;g<=14;g++)l.add(p+Math.cos(g*Math.PI/14)*(s+.049));let h=[...l].sort((p,g)=>p-g).filter((p,g,m)=>g===0||p-m[g-1]>1e-5).map(p=>{let[g,m,x,v]=za(e,p),y=Math.min(...i.map(b=>Math.abs(b-p))),_=s+.049,T=y<_?s+Math.sqrt(_**2-y**2):v,S=Math.max(v,T),w=Be.lerp(S,m,.59),A=[[g-.095,S-.002,p],[g-.034,S,p],[g,w,p],[g-.018,m-.018,p],[g-.072,m+.019,p],[g*.69,x-.029,p],[g*.36,x-.007,p]];return[...A.map(([b,M,E])=>[-b,M,E]),[0,x,p],...A.reverse()]}),u=h.flat(),f=[],d=h[0].length;for(let p=1;p<h.length;p++)for(let g=1;g<d;g++){let m=p*d+g,x=m-d-1;f.push(x,m-1,m-d,m-1,m,m-d)}for(let p of[0,1]){let g=p?u.length-d:0,m=u.length,x=p?h.at(-1):h[0];u.push([0,x[0][1]+.13,p?a:o]);for(let v=1;v<d;v++)p?f.push(m,g+v,g+v-1):f.push(m,g+v-1,g+v);p?f.push(m,g,g+d-1):f.push(m,g+d-1,g)}oi(n,od(u,f),t)}var u_=[[-1.16,.765,.715,.884,.903],[-.96,.762,.681,.907,1.06],[-.69,.753,.635,.92,1.302],[-.44,.736,.625,.927,1.456],[-.17,.729,.618,.936,1.503],[.28,.738,.615,.948,1.476],[.57,.757,.602,.963,1.402],[.9,.78,.593,.972,1.255],[1.22,.793,.598,.98,1.1],[1.59,.782,.72,.97,.984]],f_=[[-1.12,.795,.704,.909,.938],[-.98,.79,.696,.929,1.116],[-.67,.793,.696,.951,1.446],[-.43,.795,.708,.96,1.559],[.12,.797,.705,.972,1.576],[.65,.793,.702,.975,1.562],[.93,.78,.687,.981,1.49],[1.15,.78,.686,.982,1.302],[1.49,.765,.68,.977,.986]],d_=[[-1.13,.76,.71,.91,.93],[-.9,.76,.66,.934,1.118],[-.57,.76,.644,.95,1.43],[-.3,.758,.643,.958,1.51],[.28,.775,.644,.961,1.525],[.68,.788,.65,.976,1.445],[.93,.789,.654,.98,1.302],[1.43,.763,.684,.98,.996]];function p_(n,t,e,i){let s=e[0][0],r=e.at(-1)[0],o=i==="player"?[.53,1.45]:i==="taxi"?[.949,1.42]:[.76,1.36],a=i==="player"?[-1.076,-.462]:[-1.025,-.493];function l(h,u,f=0){let[,d,p,g]=za(e,u),m=Math.min(.077,(g-p)*.21);return[h*d,g-m*Math.pow(Math.abs(h),2.25)+f,u]}function c(h,u,f,d=0){let[p,g,m,x]=za(e,f),v=Math.min(.077,(x-m)*.21);return[h*(Be.lerp(p,g,u)+Math.sin(u*Math.PI)*.019+d),Be.lerp(m,x-v,u),f]}Vr(n,t,12,27,(h,u)=>l(2*h-1,Be.lerp(s,r,u)));for(let h of[-1,1]){Vr(n,t,6,27,(f,d)=>c(h,f,Be.lerp(s,r,d)),h===1);let u=i==="player"?[[[-.96,.12],[-.48,.076]],[[.18,1.28],[.14,.91]]]:[[[-.95,.09],[-.53,.069]],[[.15,1.24],[.12,.89]]];for(let[f,d]of u)for(let[p,g,m]of[[Wr,.007,0],[ri,.012,.02]])Vr(n,p,10,5,(x,v)=>{let y=Be.lerp(f[0]+m,d[0]+m,v),_=Be.lerp(f[1]-m,d[1]-m,v);return c(h,Be.lerp(.11+m*3,.956-m*2,v),Be.lerp(y,_,x),g)},h===-1)}for(let[h,u]of[a,o])Vr(n,Wr,14,14,(f,d)=>l((f*2-1)*.954,Be.lerp(h,u,d),.009)),Vr(n,ri,14,14,(f,d)=>l((f*2-1)*.919,Be.lerp(h+.018,u-.018,d),.013))}function Mh(n,t,e,i,s,r=!1,o=!1){let a=new ce,l=Math.sign(t);a.position.set(t,i,e),n.add(a);let c=r?48:24;In(a,Ua,i-.021,s,0,0,0,c);for(let p of[-1,1])Ys(a,Ua,i-.026,.027,p*(s*.5-.017),0,0,c);let h=i*(r?.745:o?.62:.65),u=l*(s*.5+.002);if(In(a,ke,h,.014,u-l*.022,0,0,c),Ys(a,Ti,h-.009,r?.01:.012,u,0,0,c),!r){In(a,o?ts:sd,h*.86,.021,u-l*.005,0,0,c);let p=o?6:5;for(let g=0;g<p;g++){let m=g/p*Math.PI*2;In(a,ke,h*.119,.01,u+l*.009,Math.cos(m)*h*.66,Math.sin(m)*h*.66,8)}return In(a,Ti,h*.32,.024,u+l*.008,0,0,16),a}for(let p of[-.065,0,.065])Ys(a,id,i-.001,.0028,p,0,0,c);Ys(a,id,i-.047,.004,u-l*.001,0,0,c),Ys(a,Ua,i-.068,.004,u+l*.0015,0,0,c),In(a,r_,h*.8,.012,u-l*.019,0,0,36),Ys(a,ts,h*.688,.003,u-l*.011,0,0,36);for(let p=0;p<16;p++){let g=p/16*Math.PI*2;In(a,ts,.0062,.0035,u-l*.011,Math.cos(g)*h*.73,Math.sin(g)*h*.73,6)}let f=new An;f.moveTo(-.017,.045),f.lineTo(-.027,.112),f.lineTo(-.053,h-.009),f.lineTo(-.027,h-.007),f.lineTo(-.004,.13),f.lineTo(.014,h-.007),f.lineTo(.034,h-.009),f.lineTo(.02,.104),f.lineTo(.017,.045),f.closePath();let d=new zs(f,{depth:.01,bevelEnabled:!0,bevelThickness:.003,bevelSize:.0025,bevelSegments:1,steps:1,curveSegments:1});d.rotateY(l*Math.PI/2);for(let p=0;p<5;p++){let g=oi(a,d,sd,u-l*.006,0,0);g.rotation.x=p/5*Math.PI*2;let m=g.rotation.x;In(a,ts,.011,.006,u+l*.007,Math.cos(m)*.054,Math.sin(m)*.054,8)}return In(a,ts,.048,.015,u+l*.003,0,0,24),In(a,Ti,.022,.016,u+l*.006,0,0,18),a}function $s(n,t,e,i,s,r,o){gt(n,ke,r+.018,r*.228,.014,e,i,s,.005);let l=[e,i,s+(t?.009:-.009)];es(n,`plate-${t}-${o}`,256,59,(c,h,u)=>{c.fillStyle=t?"#f6c62c":"#eeeeda",c.fillRect(0,0,h,u),c.strokeStyle="#423d24",c.lineWidth=2,c.strokeRect(3,3,h-6,u-6),c.fillStyle="#181716",c.font="bold 47px Arial, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(o,h/2,u/2+2),c.fillRect(9,u/2,4,3),c.fillRect(h-13,u/2,4,3)},[r,r*.226],l,t?0:Math.PI)}function m_(n,t,e){gt(n,ke,1.63,.12,4.16,0,.25,0,.045),gt(n,t,1.73,.29,.19,0,.457,2.231,.072),gt(n,ke,1.68,.174,.175,0,.303,2.245,.039),gt(n,_n,1.23,.072,.12,0,.234,2.269,.022),gt(n,ke,.64,.248,.072,0,.467,2.316,.042),gt(n,Wr,1.59,.143,.094,0,.762,2.263,.055),gt(n,Ia,1.49,.024,.028,0,.779,2.317,.011);let i=De(16723997,.22,.2,{emissive:16716810,emissiveIntensity:.61}),s=De(9114395,.19,.31,{emissive:7866123,emissiveIntensity:.24});for(let r of[-1,1]){let o=h=>h.map(([u,f,d])=>[r*u,f,d]);Qi(n,s,o([[.258,.755,2.325],[.448,.748,2.33],[.68,.764,2.309],[.82,.79,2.253],[.911,.827,2.158],[.943,.83,2.073]]),.04,22),Qi(n,i,o([[.261,.764,2.366],[.44,.762,2.372],[.66,.778,2.348],[.814,.808,2.284],[.903,.842,2.192],[.942,.848,2.111]]),.013,22),gt(n,Ia,.13,.018,.029,r*.8,.407,2.313,.007),gt(n,Ti,.207,.078,.106,r*.663,.277,2.324,.028),gt(n,ke,.168,.047,.069,r*.663,.277,2.358,.017);for(let h of[.27,.39,.51])gt(n,ke,.028,.084,.179,r*h,.228,2.222,.006);let a=gt(n,t,.11,.135,2.13,r*.866,.288,-.01,.038);a.rotation.y=r*.011,gt(n,_n,.11,.047,2,r*.877,.235,-.007,.016),Qi(n,Ia,o([[.926,.865,-.815],[.932,.757,-.745],[.938,.605,-.732],[.917,.403,-.699],[.904,.313,-.65],[.919,.31,.605],[.954,.438,.727],[.966,.626,.72],[.95,.875,.67]]),.0045,32),gt(n,Wr,.022,.034,.174,r*.936,.821,.45,.01),gt(n,t,.026,.018,.125,r*.947,.824,.454,.007);let l=gt(n,_n,.151,.042,.061,r*.838,1.025,-.753,.015);l.rotation.z=r*.2;let c=gt(n,t,.209,.115,.217,r*.965,1.06,-.76,.047);c.rotation.y=r*.18,gt(n,ts,.168,.071,.012,r*.959,1.062,-.659,.026),gt(n,Xr,.12,.009,.01,r*.977,1.065,-.869,.004);for(let h of e){let u=[];for(let d=0;d<=16;d++){let p=d/16*Math.PI,g=h+Math.cos(p)*.397,m=.347+Math.sin(p)*.397,[x,v]=za(ad,g),y=Be.lerp(x-.046,x-.006,.63+.18*(v-m));u.push([r*y,m,g])}Qi(n,t,u,.019,20);let f=gt(n,i,.037,.117,.083,r*.925,.393,h+.153,.013);f.rotation.x=-.33}Qi(n,Ia,o([[.45,.906,-1.11],[.528,.867,-1.6],[.587,.828,-1.99],[.613,.77,-2.215]]),.004,16),Qi(n,Wr,o([[.425,.69,-2.307],[.592,.715,-2.301],[.756,.741,-2.231],[.863,.776,-2.082]]),.049,16),Qi(n,Xr,o([[.444,.704,-2.348],[.6,.732,-2.339],[.757,.754,-2.265],[.851,.784,-2.111]]),.014,16),gt(n,ke,.3,.155,.11,r*.67,.435,-2.223,.04),gt(n,Da,.101,.013,.024,r*.683,.364,-2.29,.005)}gt(n,Ti,.104,.027,.012,0,.806,2.321,.006),es(n,"coupe-emblem",256,48,(r,o,a)=>{r.fillStyle="#d5ccd0",r.textAlign="center",r.textBaseline="middle",r.font="bold 32px Arial",r.fillText("A R D E N",o/2,a/2)},[.49,.067],[0,.672,2.338]),$s(n,!0,0,.49,2.358,.429,"KU 8142"),gt(n,ke,1.53,.18,.148,0,.42,-2.24,.048),gt(n,_n,1.68,.047,.143,0,.272,-2.235,.02);for(let r of[.364,.4,.438,.475])gt(n,_n,.862,.013,.025,0,r,-2.32,.004);return $s(n,!1,0,.483,-2.34,.36,"KU 8142"),i}function g_(n,t,e){gt(n,ke,1.52,.162,4.14,0,.29,0,.04),gt(n,t,1.72,.3,.16,0,.451,2.196,.062),gt(n,t,1.73,.261,.19,0,.452,-2.215,.065),gt(n,ke,1.51,.088,.073,0,.343,2.286,.027),gt(n,ke,1.43,.157,.097,0,.469,-2.282,.029),gt(n,Ti,.88,.024,.024,0,.55,-2.341,.006),gt(n,ke,.49,.112,.045,0,.578,2.316,.021);let i=De(15411485,.32,.12,{emissive:11012869,emissiveIntensity:.35});for(let s of[-1,1]){let r=gt(n,i,.311,.097,.115,s*.668,.75,2.256,.024);r.rotation.y=s*.32,gt(n,Xr,.265,.026,.042,s*.66,.748,2.319,.009).rotation.y=s*.3,gt(n,Xr,.325,.083,.088,s*.669,.746,-2.239,.027).rotation.y=-s*.33,gt(n,Da,.065,.031,.031,s*.77,.719,-2.284,.013).rotation.y=-s*.28,gt(n,t,.18,.091,.16,s*.954,1.027,-.727,.032),gt(n,ts,.123,.057,.01,s*.954,1.028,-.647,.018);for(let o of[-.256,.618])gt(n,Ti,.02,.025,.127,s*.928,.808,o,.006)}$s(n,!0,0,.574,2.348,.396,e?"UC 7261":"MD 3619"),$s(n,!1,0,.476,-2.352,.345,e?"UC 7261":"MD 3619")}function x_(n){let t=De(15984084,.37,.16);gt(n,_n,.43,.037,.184,0,1.587,-.2,.013),gt(n,t,.4,.115,.155,0,1.656,-.2,.028);for(let e of[-1,1])es(n,"taxi-roof",192,55,(i,s,r)=>{i.fillStyle="#b01d20",i.textAlign="center",i.textBaseline="middle",i.font="900 46px Arial, sans-serif",i.fillText("TAXI",s/2,r/2+1)},[.327,.093],[0,1.656,-.2+e*.08],e>0?0:Math.PI),es(n,"taxi-door",168,96,(i,s,r)=>{i.fillStyle="#fff4e7",i.textAlign="center",i.textBaseline="middle",i.font="bold 45px Arial, sans-serif",i.fillText("\u7684\u58EB",s/2,27),i.font="bold 38px Arial, sans-serif",i.fillText("TAXI",s/2,71)},[.3,.17],[e*.933,.652,-.284],e*Math.PI/2)}function v_(n){let t=Zs(11303229),e=Zs(13017448),i=Zs(6770745),s=Zs(11478818),r=De(2434600,.37,.24),o=De(14954532,.37,.12,{emissive:11736336,emissiveIntensity:.4});gt(n,t,2.47,3.685,10.76,0,2.31,0,.18),gt(n,e,2.4,.31,10.55,0,4.095,.02,.122),gt(n,i,2.455,.33,10.53,0,.58,.01,.123),gt(n,ke,2.25,.211,10.44,0,.365,.026,.081),gt(n,_n,2.35,.221,.225,0,.516,-5.29,.082),gt(n,_n,2.35,.224,.215,0,.523,5.294,.077),gt(n,r,2.31,.89,.137,0,3.531,-5.336,.058),gt(n,ri,2.18,.761,.06,0,3.53,-5.409,.047),gt(n,r,2.24,1.02,.127,0,1.803,-5.34,.058),gt(n,ri,2.12,.9,.068,0,1.81,-5.41,.048),gt(n,r,2.18,.721,.11,0,3.538,5.342,.056),gt(n,ri,2.052,.6,.052,0,3.555,5.405,.048),gt(n,r,1.79,.68,.109,0,1.795,5.338,.054),gt(n,ri,1.671,.556,.052,0,1.805,5.401,.044),gt(n,_n,.024,.76,.023,0,3.53,-5.44,.007),gt(n,_n,.025,.84,.021,0,1.807,-5.436,.006),gt(n,r,1.92,.55,.12,0,2.63,-5.35,.037),gt(n,r,.61,.32,.08,0,2.63,5.38,.025),$s(n,!1,0,.59,-5.43,.49,"VD 6508"),$s(n,!0,0,.68,5.425,.49,"VD 6508");let l=[-3.13,2.31,3.68];for(let c of[-1,1]){gt(n,s,.047,.124,10.505,c*1.219,2.564,0,.022),gt(n,r,.072,.868,10.43,c*1.215,3.521,0,.028),gt(n,r,.078,.908,10.42,c*1.212,1.832,0,.026);for(let h=0;h<8;h++){let u=-4.537+h*1.295;gt(n,ri,.025,.753,1.222,c*1.26,3.514,u,.011),gt(n,_n,.026,.034,1.215,c*1.268,3.69,u,.008);let f=c===-1&&(h===0||h===3);gt(n,ri,.028,f?1.543:.775,1.19,c*1.263,f?1.452:1.83,u,.011),f&&(gt(n,r,.047,1.604,.063,c*1.27,1.443,u,.012),gt(n,_n,.051,.045,1.196,c*1.276,.668,u,.009))}for(let h of l)In(n,ke,.568,.058,c*1.227,.464,h,24),Mh(n,c*1.146,h,.465,.287,!1,!0);gt(n,ke,.21,.213,.119,c*1.287,1.994,-4.998,.029),gt(n,Ti,.151,.146,.015,c*1.302,1.994,-4.931,.019),gt(n,Xr,.381,.124,.094,c*.849,.846,-5.362,.04),gt(n,Da,.19,.052,.086,c*.907,.749,-5.36,.02),gt(n,o,.15,.272,.075,c*.987,1.031,5.375,.029),gt(n,Da,.138,.057,.075,c*.987,1.203,5.375,.019),es(n,"bus-livery",480,95,(h,u,f)=>{h.fillStyle="#efe6d1",h.textBaseline="middle",h.textAlign="center",h.font="bold 42px Arial, sans-serif",h.fillText("K O W L O O N   B U S",u/2,f/2)},[2.49,.48],[c*1.247,2.834,.72],c*Math.PI/2)}for(let c of[5.39,-5.39])gt(n,s,2.2,.092,.042,0,2.518,c,.017);return es(n,"bus-route-front",448,112,(c,h,u)=>{c.fillStyle="#1c2119",c.fillRect(0,0,h,u),c.fillStyle="#f6b842",c.textBaseline="middle",c.font="bold 73px monospace",c.fillText("1A",18,u*.51),c.font="bold 36px Arial, sans-serif",c.fillText("\u5C16\u6C99\u5480\u78BC\u982D",138,34),c.font="bold 30px Arial, sans-serif",c.fillText("STAR FERRY",138,79)},[1.89,.475],[0,2.634,-5.416],Math.PI),es(n,"bus-route-rear",160,66,(c,h,u)=>{c.fillStyle="#1c2119",c.fillRect(0,0,h,u),c.fillStyle="#f6b842",c.font="bold 56px monospace",c.textAlign="center",c.textBaseline="middle",c.fillText("1A",h/2,u/2+2)},[.57,.238],[0,2.628,5.43]),l}function Pa(n,t){let e=new Map,i=new Set;n.updateMatrixWorld(!0),n.traverse(s=>{if(!s.isMesh)return;let r=s.material,o=r;t&&r!==ri&&r!==Ua&&!r.map&&!r.transparent&&(o=r.isMeshPhysicalMaterial?a_:o_);let a=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();i.add(s.geometry),a.applyMatrix4(s.matrixWorld);for(let l of Object.keys(a.attributes))!["position","normal"].includes(l)&&!(l==="uv"&&o.map)&&a.deleteAttribute(l);if(o.vertexColors){let l=a.getAttribute("position").count,c=new Float32Array(3*l),h=r.color;for(let u=0;u<l;u++)c.set([h.r,h.g,h.b],u*3);a.setAttribute("color",new Ae(c,3))}e.has(o)||e.set(o,[]),e.get(o).push(a)}),n.clear();for(let[s,r]of e){let o=r.length===1?r[0]:Hs(r);if(r.length>1)for(let l of r)l.dispose();let a=oi(n,o,s);s.transparent&&(a.castShadow=!1)}for(let s of i)s.dispose()}var La=new Map;function Na(n,t){let e=n==="player",i=n==="taxi",s=i||n==="bus"?n:`car:${t??"default"}`;if(!e&&La.has(s))return La.get(s).clone();let r=new ce;r.name=n;let o=new ce;if(r.add(o),n==="bus"){let f=v_(o);return Pa(o,!0),rd(r,10.8,2.5,f),La.set(s,r),r.clone()}let a=e?.351:.336,l=e?[-1.46,1.43]:[-1.49,1.46],c=Zs(e?t??13770772:i?11936801:t??3559266);h_(o,c,e?ad:c_,l,a,e?49:25);let h=i?Zs(12764355):c;p_(o,h,e?u_:i?f_:d_,n);let u=[];if(e){let f=m_(o,c,l);Pa(o,!1);for(let d of l)for(let p of[-1,1]){let g=Mh(r,p*.863,d,a,.242,!0),m=g.position.clone();g.position.set(0,0,0),g.removeFromParent(),Pa(g,!1),r.add(g),g.position.copy(m),u.push(g)}r.userData.wheels=u,r.userData.brake=f}else{g_(o,c,i),i&&x_(o);for(let f of l)for(let d of[-1,1])Mh(o,d*.839,f,a,.202);Pa(o,!0)}return rd(r,4.63,1.94,l),e?r:(La.set(s,r),r.clone())}var en=(n,t,e)=>Math.max(t,Math.min(n,e)),Pn=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ei=(n,t,e)=>n+(t-n)*e;function ld(n){let t=new Map,e=new Map,i=[],s=new Map;function r([g,m]){let x=g+","+m;return t.has(x)||t.set(x,{x:g,z:m,out:[]}),t.get(x)}for(let[g,m,x]of n.bans)s.has(g)||s.set(g,{no:new Set,only:new Set}),s.get(g)[x.startsWith("only")?"only":"no"].add(m);function o(g,m,x){let v=m.x-g.x,y=m.z-g.z,_=Math.hypot(v,y),T={a:g,b:m,r:x,len:_,dx:v/_,dz:y/_,ang:Math.atan2(v,-y),id:i.length};return g.out.push(T),i.push(T),T}let a=(g,m)=>Math.floor(g/40)+Math.floor(m/40)*1e3;for(let g of n.roads){let m=r(g.p[0]);for(let x of g.p.slice(1)){let v=r(x);if(m===v)continue;let y=o(m,v,g);g.one||(y.rev=o(v,m,g));for(let _=0;_<=Math.ceil(y.len/15);_++){let T=a(Ei(m.x,v.x,_/Math.ceil(y.len/15)),Ei(m.z,v.z,_/Math.ceil(y.len/15)));e.has(T)||e.set(T,[]);let S=e.get(T);S.at(-1)!==y&&S.push(y)}m=v}}for(let g of n.signals||[]){let m=t.get(g.join(","));m&&(m.signal=!0)}function l(g,m,x=1){let v=a(g,m),y=new Set;for(let _=-x;_<=x;_++)for(let T=-x;T<=x;T++){let S=e.get(v+_*1e3+T);if(S)for(let w of S)y.add(w)}return[...y]}function c(g,m,x,v,y=l(g,m),_=!1){let T=1/0,S;for(let w of y){if(v&&!v(w))continue;x!=null&&w.rev&&Math.cos(x-w.ang)<0&&(w=w.rev);let A=en((g-w.a.x)*w.dx+(m-w.a.z)*w.dz,0,w.len),b=w.a.x+A*w.dx,M=w.a.z+A*w.dz,E=Math.hypot(b-g,M-m),I=E-(_?w.r.w*.5:0)+(x==null?0:1.5*(1-Math.cos(x-w.ang)));I<T&&(T=I,S={e:w,t:A,x:b,z:M,d:E})}return S}function h(g,m,x){return l(g,m).filter(v=>!x.r.tunnel&&!v.r.tunnel?!0:v.dz*x.dz<=0?!1:v.r.en==="Cross-Harbour Tunnel"&&x.r.en===v.r.en)}function u(g){if(g.options)return g.options;let m=s.get(g.r.id),x=g.b.out.filter(v=>v.b!==g.a&&!m?.no.has(v.r.id));return m?.only.size&&x.some(v=>m.only.has(v.r.id))&&(x=x.filter(v=>m.only.has(v.r.id))),g.options=x}function f(g,m){if(!g||!m)return null;let x=[],v=new Map,y=new Map;function _(S,w,A){if(v.has(S)&&v.get(S)<=w)return;v.set(S,w),y.set(S,A);let b=x.length,M={e:S,d:w,f:w+Math.hypot(m.x-S.b.x,m.z-S.b.z)};for(;b>0&&x[b-1>>1].f>M.f;)x[b]=x[b-1>>1],b=b-1>>1;x[b]=M}let T=g.e===m.e&&m.t<g.t?{...g.e}:g.e;if(_(T,g.e.len-g.t,null),!g.e.r.one){let S=g.e.b.out.find(w=>w.b===g.e.a);S&&_(S,g.t,null)}for(;x.length;){let{e:S,d:w}=x[0],A=x.pop();if(x.length){let b=0;for(;2*b+1<x.length;){let M=2*b+1;if(M+1<x.length&&x[M+1].f<x[M].f&&M++,x[M].f>=A.f)break;x[b]=x[M],b=M}x[b]=A}if(!(w>v.get(S))){if((S===m.e||!S.r.one&&S.b===m.e.a&&S.a===m.e.b)&&(y.get(S)||(S===g.e?m.t>=g.t:m.t<=g.t))){let b=[];for(let E=S;E;E=y.get(E))b.push(E);b.reverse();let M=[g,...b.slice(1).map(E=>E.a),m];return{path:b,points:M,len:M.slice(1).reduce((E,I,U)=>E+Math.hypot(I.x-M[U].x,I.z-M[U].z),0)}}for(let b of u(S))_(b,w+b.len+Math.abs(Pn(S.ang-b.ang))*4,S)}}return null}function d(g,m=0){let x=g.r.lanes;return g.r.one?((x-1)/2-en(m,0,x-1))*g.r.w/x:x>1?g.r.w/Math.max(x,2)*.5:0}function p(g,m,x=d(g)){return{x:g.a.x+m*g.dx+g.dz*x,z:g.a.z+m*g.dz-g.dx*x,ang:g.ang}}return{nodes:t,links:i,around:l,driveable:h,nearest:c,options:u,route:f,pose:p,lane:d}}function cd(n,t,e){let i=[],s=[15000286,1585216,4473926,9675180,15657441],r=729,o=0;function a(){return r=r*16807%2147483647,r/2147483647}function l(p,g,m,x){let v=t.pose(p,g,t.lane(p,x));if(v.x>1498&&v.x<1526&&v.z>3293&&v.z<3317||i.some(T=>Math.hypot(T.x-v.x,T.z-v.z)<8))return;let y=Na(m,m==="car"?s[Math.floor(a()*s.length)]:void 0);n.add(y),y.position.set(v.x,.015,v.z),y.rotation.y=-v.ang;let _=m==="bus"?8:7.5+a()*5.2;i.push({...v,e:p,t:g,kind:m,lane:x,model:y,v:_,cruise:_,len:m==="bus"?10.8:4.7,stuck:0})}function c(){for(let g=i.length-1;g>=0;g--){let m=i[g];(m.kill||Math.hypot(m.x-e.x,m.z-e.z)>245)&&(n.remove(m.model),i.splice(g,1))}let p=t.around(e.x,e.z,5);for(let g=0;g<130&&i.length<34;g++){let m=p[Math.floor(a()*p.length)];if(!m||m.len<8||!m.r.one&&m.r.w<5.7)continue;m.rev&&a()<.5&&(m=m.rev);let x=m.len*a(),v=t.pose(m,x),y=Math.hypot(v.x-e.x,v.z-e.z);if(y<(o<.1?32:94)||y>200)continue;let _=a();l(m,x,_<.12&&m.r.w>7&&m.r.kind==="primary"?"bus":_<.5?"taxi":"car",Math.floor(a()*m.r.lanes))}}function h(p){for(let m of i)n.remove(m.model);i.length=0,o=0;let g=p.e;for(let[m,x,v]of[[19,"taxi",0],[37,"bus",0],[54,"car",1],[86,"taxi",1]]){let y=t.nearest(p.x+m*g.dx,p.z+m*g.dz,g.ang,_=>_.r.name===g.r.name&&Math.cos(g.ang-_.ang)>.7);y&&y.d<5&&(x!=="bus"||y.e.r.w>6.6)&&l(y.e,y.t,x,v)}c()}function u(p,g){return p.r.tunnel!==g.r.tunnel&&(p.r.en!=="Cross-Harbour Tunnel"||g.r.en!=="Cross-Harbour Tunnel")}function f(p,g,m){let x=o;o+=p,Math.floor(o)!==Math.floor(x)&&c();for(let v of i){let y=v.cruise,_=Math.sin(v.ang),T=-Math.cos(v.ang);for(let M of[...i,e]){if(M===v||u(v.e,M.e||m))continue;let E=M.x-v.x,I=M.z-v.z,U=E*_+I*T,z=E*T-I*_;if(U>0&&U<24&&Math.abs(z)<1.94){let B=U-(v.len+(M.len||4.8))*.5;y=Math.min(y,Math.max(0,(B-1.65)*1.4))}}let S=v.e,w=S.len-v.t;for(let M=0;M<6&&w<22;M++){if(S.b.signal){let I=Fr(Math.abs(S.dz)>=Math.abs(S.dx),g),U=w-v.len/2-.9;I!==2&&U>-.6&&(I===0||U>v.v*.8)&&(y=Math.min(y,Math.sqrt(Math.max(0,11*U)),Math.max(0,U*1.8)));break}let E=t.options(S);if(E.length!==1)break;S=E[0],w+=S.len}v.e.r.kind==="residential"&&(y=Math.min(7,y)),v.v=en(y,v.v-p*9,v.v+p*2.6),v.stuck=v.v<.1?v.stuck+p:0,v.stuck>27&&Math.hypot(v.x-e.x,v.z-e.z)>32&&(v.kill=!0),v.t+=p*v.v;for(let M=0;M<8&&v.t>v.e.len;M++){v.t-=v.e.len;let E=t.options(v.e).filter(U=>Math.abs(Pn(U.ang-v.e.ang))<2.69);if(!E.length){v.kill=!0,v.t=v.e.len;break}let I=U=>Math.abs(Pn(U.ang-v.e.ang))+(U.r.name===v.e.r.name?0:.7);E.sort((U,z)=>I(U)-I(z)),v.e=a()<.87?E[0]:E[Math.floor(a()*E.length)],v.lane=Math.min(v.e.r.lanes-1,v.lane)}let A=t.pose(v.e,v.t,t.lane(v.e,v.lane)),b=1-Math.exp(-p*7);v.x=Ei(v.x,A.x,b),v.z=Ei(v.z,A.z,b),v.ang+=Pn(A.ang-v.ang)*b,v.model.position.set(v.x,.015,v.z),v.model.rotation.y=-v.ang}}function d(p,g,m,x){for(let v of i)if(!(u(v.e,x)||Math.abs(v.x-p)>9||Math.abs(v.z-g)>9))for(let y of[-1.35,0,1.35]){let _=p+y*Math.sin(m)-v.x,T=g-y*Math.cos(m)-v.z,S=_*Math.sin(v.ang)-T*Math.cos(v.ang),w=_*Math.cos(v.ang)+T*Math.sin(v.ang);if(Math.hypot(Math.max(0,Math.abs(S)-v.len/2+.84),w)<(v.kind==="bus"?2.05:1.8))return v}}return{update:f,init:h,hits:d,cars:i}}var Zr=new Set,bh=[],Sh=!1,pd=0,Ch=0;function Ih(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length;Zr.size&&Zr.clear(),pd=Ch=0;let r=md(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,l=0,c=0;if(i&&(r=w_(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}for(hd(r,o,a,l,c);bh.length;)hd(bh.pop(),o,a,l,c);return o}function md(n,t,e,i,s){let r=null,o=F_(n,t,e,i);if(pd+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=i)r=dd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=dd(a/i|0,n[a],n[a+1],r);return r&&$r(r,r.next)&&(Jr(r),r=r.next),r}function is(n,t=n){let e=t===n,i=n,s;do s=!1,i!==i.next&&(Zr.size===0||!Zr.has(i))&&($r(i,i.next)||Se(i.prev,i,i.next)===0)?((e||i===t)&&(t=i.prev),Sh=!0,Jr(i),i=i.prev,s=!0):(e||i!==t)&&(i=i.next,s=!e);while(s||i!==t);return t}function hd(n,t,e,i,s){s&&P_(n,e,i,s);let r=n,o=!1,a=s?y_(n):!1,l=0;for(;n.prev!==n.next;){let c=n.prev,h=n.next,u=Se(c,n,h);if(u<0&&(a||(s?M_(n,e,i,s):__(n)))){t.push(c.i,n.i,h.i),l-=u,Jr(n),n=h,r=h;continue}if(a=!1,n=h,n===r){if(Sh=!1,n=is(n),Sh){r=n;continue}if(!o){n=b_(n,t),r=n,o=!0;continue}S_(n);break}}Ch+=l}function y_(n){let t=n;do{if(Se(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==n);return!0}function __(n){let t=n.prev,e=n,i=n.next,s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&!(s===p.x&&a===p.y)&&ka(s,a,r,l,o,c,p.x,p.y)&&Se(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function M_(n,t,e,i){let s=n.prev,r=n,o=n.next,a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),g=Math.max(a,l,c),m=Math.max(h,u,f),x=Ah(d,p,t,e,i),v=Ah(g,m,t,e,i),y=n.prevZ;for(;y&&y.z>=x;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==o&&!(a===y.x&&h===y.y)&&ka(a,h,l,u,c,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let _=n.nextZ;for(;_&&_.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==o&&!(a===_.x&&h===_.y)&&ka(a,h,l,u,c,f,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function b_(n,t){let e=n,i=!1;do{let s=e.prev,r=e.next.next;vd(s,e,e.next,r,!1)&&Kr(s,r)&&Kr(r,s)&&(t.push(s.i,e.i,r.i),Ch+=Math.abs(Se(s,e,r)),Jr(e),Jr(e.next),e=n=r,i=!0),e=e.next}while(e!==n);return i?is(e):e}function S_(n){let t=n;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&D_(t,e)){let i=yd(t,e);t=is(t,t.next),i=is(i,i.next),bh.push(i,t);return}e=e.next}t=t.next}while(t!==n)}var wh=!1;function w_(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=md(n,a,l,i,!1);c===c.next&&Zr.add(c),s.push(U_(c))}s.sort(T_),A_(n.length/i,t.length),xd(e,e),wh=!0;for(let r=0;r<s.length;r++)e=E_(s[r],e);return wh=!1,is(e)}function T_(n,t){return n.x-t.x||n.y-t.y||(n.next.y-n.y)/(n.next.x-n.x)-(t.next.y-t.y)/(t.next.x-t.x)}function E_(n,t){let e=C_(n,t);if(!e)return t;let i=yd(e,n),s=i.next;xd(e,s.next),is(i.prev,i);let r=e.prev;return Se(r,e,n)===0&&(r.x-e.x)*(n.x-e.x)+(r.y-e.y)*(n.y-e.y)<0?e:is(e,e.next)}var gd=16,Ee=new Float64Array(0),Ba=0,Th=[],Eh=[];function A_(n,t){let e=Math.ceil((n+2*t)/gd)+t+2;Ee.length<e*4&&(Ee=new Float64Array(e*4)),Ba=0}function xd(n,t){let e=n;do{let i=Ba++;Th[i]=e;let s=e.x,r=e.y,o=e.x,a=e.y,l=0;do{let h=e.next;e.z=i,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++l<gd&&e!==t);Eh[i]=e;let c=i*4;Ee[c]=s,Ee[c+1]=r,Ee[c+2]=o,Ee[c+3]=a}while(e!==t)}function R_(n,t){let e=n.z*4;t.x<Ee[e]&&(Ee[e]=t.x),t.y<Ee[e+1]&&(Ee[e+1]=t.y),t.x>Ee[e+2]&&(Ee[e+2]=t.x),t.y>Ee[e+3]&&(Ee[e+3]=t.y)}function ud(n){let t=Eh[n];for(;t.prev.next!==t;)t=t.next;return Eh[n]=t,t}function fd(n){let t=Th[n];for(;t.prev.next!==t;)t=t.next;return Th[n]=t,t}function C_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if($r(n,e))return e;for(let f=0,d=0;f<Ba;f++,d+=4){if(s<Ee[d+1]||s>Ee[d+3]||Ee[d]>i||Ee[d+2]<=r)continue;let p=ud(f);e=fd(f);do{if($r(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>r&&(r=g,o=e.x<e.next.x?e:e.next,g===i))return o}e=e.next}while(e!==p)}if(!o)return null;let a=o.x,l=o.y,c=Math.min(s,l),h=Math.max(s,l),u=1/0;for(let f=0,d=0;f<Ba;f++,d+=4){if(Ee[d+2]<a||Ee[d]>i||Ee[d+3]<c||Ee[d+1]>h)continue;let p=ud(f);e=fd(f);do{if(i>=e.x&&e.x>=a&&i!==e.x&&ka(s<l?i:r,s,a,l,s<l?r:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);(Kr(e,n)||e.y===s&&e.next.y===s&&e.next.x>i)&&(g<u||g===u&&(e.x>o.x||e.x===o.x&&I_(o,e)))&&(o=e,u=g)}e=e.next}while(e!==p)}return o}function I_(n,t){return Se(n.prev,n,t.prev)<0&&Se(t.next,n,n.next)<0}var hn=[],Ks=[],ns=new Uint32Array(0),qr=new Uint32Array(0),Yr=new Uint32Array(256);function P_(n,t,e,i){let s=n,r=0;do s.z=Ah(s.x,s.y,t,e,i),hn[r++]=s,s=s.next;while(s!==n);L_(r);let o=null;for(let a=0;a<r;a++){let l=hn[a];l.prevZ=o,o&&(o.nextZ=l),o=l}o.nextZ=null,hn.fill(null,0,r),Ks.fill(null,0,r)}function L_(n){if(n<=32){for(let t=1;t<n;t++){let e=hn[t],i=e.z,s=t-1;for(;s>=0&&hn[s].z>i;)hn[s+1]=hn[s],s--;hn[s+1]=e}return}ns.length<n&&(ns=new Uint32Array(n),qr=new Uint32Array(n),Ks=new Array(n));for(let t=0;t<n;t++)ns[t]=hn[t].z;Fa(n,hn,ns,Ks,qr,0),Fa(n,Ks,qr,hn,ns,8),Fa(n,hn,ns,Ks,qr,16),Fa(n,Ks,qr,hn,ns,24)}function Fa(n,t,e,i,s,r){Yr.fill(0);for(let a=0;a<n;a++)Yr[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let l=Yr[a];Yr[a]=o,o+=l}for(let a=0;a<n;a++){let l=e[a],c=Yr[l>>>r&255]++;i[c]=t[a],s[c]=l}}function Ah(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function U_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ka(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function D_(n,t){let e=$r(n,t)&&Se(n.prev,n,n.next)>0&&Se(t.prev,t,t.next)>0;return n.next.i!==t.i&&(e||Kr(n,t)&&Kr(t,n)&&(Se(n.prev,n,t.prev)!==0||Se(n,t.prev,t)!==0))&&!z_(n,t)&&(e||N_(n,t))}function Se(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $r(n,t){return n.x===t.x&&n.y===t.y}function vd(n,t,e,i,s=!0){let r=Se(n,t,e),o=Se(n,t,i),a=Se(e,i,n),l=Se(e,i,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&l<0||a<0&&l>0)?!0:s?!!(r===0&&Oa(n,e,t)||o===0&&Oa(n,i,t)||a===0&&Oa(e,n,i)||l===0&&Oa(e,t,i)):!1}function Oa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function z_(n,t){let e=Math.min(n.x,t.x),i=Math.max(n.x,t.x),s=Math.min(n.y,t.y),r=Math.max(n.y,t.y),o=n;do{let a=o.next;if(o.x>i&&a.x>i||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==n.i&&a.i!==n.i&&o.i!==t.i&&a.i!==t.i&&vd(o,a,n,t))return!0;o=a}while(o!==n);return!1}function Kr(n,t){return Se(n.prev,n,n.next)<0?Se(n,t,n.next)>=0&&Se(n,n.prev,t)>=0:Se(n,t,n.prev)<0||Se(n,n.next,t)<0}function N_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(i=!i),e=o}while(e!==n);return i}function yd(n,t){let e=Rh(n.i,n.x,n.y),i=Rh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dd(n,t,e,i){let s=Rh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Jr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),wh&&R_(n.prev,n.next)}function Rh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function F_(n,t,e,i){let s=n[t+1],r=0;for(let o=t,a=e-i;o<e;o+=i)r+=(n[a]-n[o])*(n[o+1]-s+(n[a+1]-s)),a=o;return r}var Ph=401;function te(){return Ph=Ph*16807%2147483647,Ph/2147483647}function Lh(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ue(i);return s.colorSpace=ue,s.wrapS=s.wrapT=gr,s.anisotropy=4,s}function _d(n){let t=Lh(1024,512,(c,h,u)=>{let f=c.createLinearGradient(0,0,0,u);f.addColorStop(0,"#5997c7"),f.addColorStop(.44,"#fcf9f4"),f.addColorStop(.52,"#aaa69b"),f.addColorStop(1,"#48454a"),c.fillStyle=f,c.fillRect(0,0,h,u);for(let d=0;d<h;){let p=18+te()*44,g=50+te()*130;c.fillStyle=["#687787","#a7b1be","#353e46","#777477","#495256"][Math.floor(te()*5)],c.fillRect(d,g,p,281-g);for(let m=g+3;m<280;m+=7)c.fillStyle=te()<.8?"#213041":"#c2d2de",c.fillRect(d+1,m,p-2,3);d+=p+te()*10}c.fillStyle="#fff",c.fillRect(100,55,145,78)});t.mapping=mr,n.environment=t,n.environmentIntensity=1.12,n.background=new Nt(13361902),n.fog=new Jo(12045270,.00415);let e=new $t(new ei(1350,48,32),new pn({side:We,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
 }`}));e.renderOrder=900,n.add(e);let i=new ma(16771792,2.48);i.castShadow=!0,i.shadow.mapSize.set(1536,1536),Object.assign(i.shadow.camera,{left:-62,right:62,bottom:-62,top:62,near:1,far:350}),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-15e-5,i.shadow.normalBias=.045,i.shadow.radius=2,n.add(i,i.target,new pa(15201023,12104105,1.68));let s=new ce;n.add(s);for(let c=0;c<2;c++){let h=[],u=[],f=240;for(let p=0;p<=f;p++){let g=p/f*Math.PI*2,m=1080-c*110,x=100+38*Math.sin(g*5+c*1.2)+36*Math.cos(g*11)+12*te()+9*Math.sin(g*35)+45*Math.cos(2*g);h.push(Math.sin(g)*m,-25,Math.cos(g)*m,Math.sin(g)*m,x*(1-c*.23),Math.cos(g)*m);let v=2*p;p&&u.push(v-2,v-1,v,v,v-1,v+1)}let d=new ee;d.setAttribute("position",new Vt(h,3)),d.setIndex(u),s.add(new $t(d,new ve({color:c?10533060:11914198,side:me,fog:!1})))}let r=new je(new Ce(1,1,1),new ve({fog:!1}),360),o=new de;for(let c=0;c<360;c++){let h=te()*Math.PI*2,u=730+te()*138,f=14+te()**2*84;o.position.set(Math.sin(h)*u,f/2-4,Math.cos(h)*u),o.scale.set(13+te()*24,f,14+te()*14),o.rotation.y=te()*1.4,o.updateMatrix(),r.setMatrixAt(c,o.matrix),r.setColorAt(c,new Nt().setHSL(.56,.17,.465+te()*.08))}s.add(r);let a=new $t(new Ie(32e3,32e3),new ua({color:3770519,shininess:36,specular:11462125}));a.rotation.x=-Math.PI/2,a.position.y=-1.2,n.add(a);let l=new F(9999,9999,9999);return(c,h,u)=>{e.position.copy(c.position),s.position.set(h.x,0,h.z);let f=h.x+Math.sin(h.ang)*18,d=h.z-Math.cos(h.ang)*18;(l.x-f)**2+(l.z-d)**2>16&&(l.set(f,0,d),i.position.set(f+72,161,d+54),i.target.position.copy(l),u.shadowMap.needsUpdate=!0)}}function O_(n){return Lh(512,512,(t,e,i)=>{if(t.fillStyle=["#56565a","#b7afa7","#6b8c51"][n],t.fillRect(0,0,e,i),n===1)for(let r=-1;r<17;r++)for(let o=-1;o<9;o++){t.fillStyle="rgba(90,65,55,"+te()*.19+")";let a=(o+r%2*.5)*64;t.fillRect(a,r*32,64,32),t.strokeStyle="#867e76",t.strokeRect(a,r*32,64,32)}if(n===0)for(let r=0;r<320;r++){let o=te()*512,a=te()*512,l=4+te()*100,c=t.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,te()<.5?"#10101619":"#c7c2ac11"),c.addColorStop(1,"#77777700"),t.fillStyle=c,t.fillRect(o-l,a-l,2*l,2*l)}let s=t.getImageData(0,0,e,i);for(let r=0;r<s.data.length;r+=4){let o=(te()+te()-1)*(n===1?13:34);for(let a=0;a<3;a++)s.data[r+a]+=o}t.putImageData(s,0,0)})}function Md(n,t){let e=[0,1,2].map(l=>new Fe({map:O_(l),side:me})),i=new Fe({color:9538949,side:me}),s=new Map,r=1e8,o=1e8;function a(l){let[c,h,u,f,d]=l,p=new ce;for(let[g,m]of[f,u,d].entries()){if(!m.length)continue;let x=[],v=[],y=[],_=[],T=[0,.135,.145][g],S=[7,5,6][g];for(let b of m){let M=[],E=[],I=x.length/3;for(let U of b){E.length&&M.push(E.length/2);let z=U.at(-1);for(let[B,k]of U){if(x.push(B,T,k),v.push(B/S,k/S),E.push(B,k),g===1&&(B!==z[0]||B%200)&&(k!==z[1]||k%200)){let[j,W]=z;_.push(j,-.14,W,B,T,k,j,T,W,j,-.14,W,B,-.14,k,B,T,k)}z=[B,k]}}for(let U of Ih(E,M))y.push(I+U)}let w=new ee;w.setAttribute("position",new Vt(x,3)),w.setAttribute("uv",new Vt(v,2)),w.setIndex(y),w.computeVertexNormals();let A=new $t(w,e[g]);if(A.receiveShadow=!0,p.add(A),_.length){let b=new ee;b.setAttribute("position",new Vt(_,3)),b.computeVertexNormals(),p.add(new $t(b,i))}}return n.add(p),s.set(l,p),p}return(l,c)=>{if(!(Math.hypot(l-r,c-o)<12)){r=l,o=c;for(let h of t.chunks){let u=Math.max(Math.abs(h[0]+100-l),Math.abs(h[1]+100-c)),f=s.get(h);!f&&u<535&&(f=a(h)),f&&(f.visible=u<535,u>850&&(n.remove(f),f.children.forEach(d=>d.geometry.dispose()),s.delete(h)))}}}}function bd(n,t){let e=Lh(384,384,l=>{function c(h,u,f,d,p){let g=h+d*Math.cos(f),m=u+d*Math.sin(f);if(l.strokeStyle="#4d4536",l.lineWidth=p*p*.44,l.beginPath(),l.moveTo(h,u),l.lineTo(g,m),l.stroke(),p>1)for(let x=-1;x<=1;x++)c(g,m,f+x*(.43+te()*.33)+te()*.45-.225,d*(.56+te()*.16),p-1);if(p<=3)for(let x=0;x<95;x++){let v=g+(te()+te()-1)*42,y=m+(te()+te()-1)*34;l.fillStyle="hsl("+(75+te()*33)+"deg "+(23+te()*21)+"% "+(21+te()*19+(180-y)*.082)+"%)",l.beginPath(),l.ellipse(v,y,2+te()*4,1+te()*2,te()*3,0,6.29),l.fill()}}c(192,384,-Math.PI/2,116,6)}),i=new Fe({map:e,side:me,alphaTest:.37}),s=new Ie(1,1),r=new Map;for(let[l,c]of t){let h=Math.floor(l/96)+Math.floor(c/96)*1e3;r.has(h)||r.set(h,[]),r.get(h).push([l,c])}let o=[],a=new de;for(let l of r.values()){let c=new je(s,i,l.length*3),h=0;for(let[u,f]of l){let d=6.4+te()*5.5,p=d*(.96+te()*.27),g=te()*3;for(let m=0;m<3;m++)a.position.set(u,d*.5,f),a.rotation.y=g+m*1.047,a.scale.set(p,d,1),a.updateMatrix(),c.setMatrixAt(h++,a.matrix)}c.castShadow=c.receiveShadow=!0,n.add(c),o.push([c,...l[0]])}return(l,c)=>{for(let[h,u,f]of o)h.visible=Math.abs(u-l)<200&&Math.abs(f-c)<200}}var Ut=n=>document.getElementById(n),Ha=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',Sd={cam:"M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",map:"M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15M15 6v15",pause:"M6 5h3v14H6zM15 5h3v14h-3z",center:"M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0"};for(let n in Sd)Ut(n).innerHTML=Ha(Sd[n]);for(let n of document.querySelectorAll(".close"))n.innerHTML=Ha("M6 6l12 12M6 18L18 6");document.querySelectorAll(".touch button").forEach((n,t)=>n.innerHTML=Ha(["M15 5l-7 7 7 7","M9 5l7 7-7 7","M5 11l7 7 7-7M5 5h14","M5 16l7-7 7 7M5 10l7-7 7 7"][t]));var Dh=n=>Ut("audio").innerHTML=Ha("M3 9h4l5-4v14l-5-4H3z "+(n?"M16 9q3 3 0 6M19 5q6 7 0 14":"M16 10l5 5m-5 0 5-5")),wd;function Va(n){Ut("message").textContent=n,Ut("message").hidden=!1,clearTimeout(wd),wd=setTimeout(()=>Ut("message").hidden=!0,1900)}var Uh=n=>n>=1e3?(n/1e3).toFixed(2)+" km":Math.round(n)+" m",jr=Math.PI,Qr="#ffcd38";function B_(n){let t=Ut("dial").getContext("2d");t.clearRect(0,0,500,500),t.save(),t.translate(250,250);let e=t.createRadialGradient(0,0,15,0,0,242);e.addColorStop(0,"#0b151ea6"),e.addColorStop(.75,"#0b151ec9"),e.addColorStop(1,"#0b151e00"),t.fillStyle=e,t.fillRect(-250,-250,500,500);let i=jr*.78,s=jr*1.44,r=Math.min(1,n/150);function o(a,l,c,h,u){t.strokeStyle=u,t.lineWidth=h,t.beginPath(),t.arc(0,0,a,i+s*l,i+s*c),t.stroke()}o(228,0,1,7,"#ffffff59"),o(228,0,Math.max(.014,r),10,Qr),o(228,.885,1,7,"#ff634f");for(let a=0;a<=60;a++){let l=i+s*a/60;t.save(),t.rotate(l),t.fillStyle=a<r*60?Qr:a>52?"#ff6156":a%4?"#ffffff99":"white",t.fillRect(a%4?200:185,-2,a%4?11:26,a%4?3:5),t.restore()}t.restore()}function Td(n,t){n.beginPath();for(let[e,i]of t)n.lineTo(e,i)}function k_(n){let t=new Map,e=new Map,i={land:[],roads:[],buildings:[]};function s(a,l,c,h,u,f){a!=="buildings"&&i[a].push(l);for(let d=Math.floor((c-14)/512);d<=Math.floor((u+14)/512);d++)for(let p=Math.floor((h-14)/512);p<=Math.floor((f+14)/512);p++){let g=d+p*1e3;t.has(g)||t.set(g,{land:[],roads:[],buildings:[]}),t.get(g)[a].push(l)}}for(let a of n.chunks)s("land",a,a[0],a[1],a[0]+200,a[1]+200);for(let[a,l]of[["roads",n.roads],["buildings",n.buildings]])for(let c of l){let h=1/0,u=-1/0,f=1/0,d=-1/0;for(let[p,g]of c.p)h=Math.min(h,p),u=Math.max(u,p),f=Math.min(f,g),d=Math.max(d,g);s(a,c,h,f,u,d)}function r(a,l,c,h,u,f){let d=document.createElement("canvas");d.width=h*f,d.height=u*f;let p=d.getContext("2d");p.scale(f,f),p.translate(-l,-c),p.fillStyle="#1b475b",p.fillRect(l,c,h,u);for(let[g,m,x,v,y]of a.land)for(let[_,T]of[[x,"#26343d"],[v,"#26343d"],[y,"#275149"]]){p.fillStyle=T;for(let S of _){p.beginPath();for(let w of S)if(w.length){p.moveTo(...w[0]);for(let A of w)p.lineTo(...A);p.closePath()}p.fill("evenodd")}}p.fillStyle="#3d4d57";for(let g of a.buildings)Td(p,g.p),p.fill();p.lineJoin=p.lineCap="round";for(let g of[1,0])for(let m of a.roads){let x=/^(primary|trunk)$/.test(m.kind);f<1&&!x&&g||(p.lineWidth=Math.max(5,m.w)+(f<1&&x?4:0)+g*3,p.strokeStyle=g?"#16242d":m.tunnel?"#65d5e0":x?"#e4eaef":f<1?"#728996":"#a1b1ba",Td(p,m.p),p.stroke())}return d}let o;return(a,l,c,h,u,f,d)=>{if(d&&f<.47){o??(o=r(i,-5600,-2800,14800,13600,.2)),a.drawImage(o,-5600,-2800,14800,13600);return}let p=(d?l:Math.hypot(l,c))/f/2,g=(d?c:Math.hypot(l,c))/f/2;for(let m=Math.floor((h-p)/512);m<=Math.floor((h+p)/512);m++)for(let x=Math.floor((u-g)/512);x<=Math.floor((u+g)/512);x++){let v=m+x*1e3;t.has(v)&&(e.has(v)||(e.size>=28&&e.delete(e.keys().next().value),e.set(v,r(t.get(v),m*512-1,x*512-1,514,514,1))),a.drawImage(e.get(v),m*512-1,x*512-1))}}}function Ed(n,t,e,i,s){let r=k_(n),o=Ut("radar").getContext("2d"),a=Ut("big").getContext("2d"),l=Ut("atlas"),c=null,h=null,u=null,f=null,d=null,p=.56,g=0,m=0,x=0,v=-1,y="",_=0;function T(L){return!L||!d?null:t.route(d,L)}function S(L,tt,et,it){L.fillStyle="#14202c",L.beginPath(),L.arc(tt,et,it*1.35,0,2*jr),L.fill(),L.fillStyle=Qr,L.beginPath(),L.arc(tt,et,it,0,2*jr),L.fill()}function w(L,tt,et,it,dt,q,Y,ht){if(L.save(),L.fillStyle="#204658",L.fillRect(0,0,tt,et),L.translate(tt/2,et/2),L.rotate(-q),L.scale(Y,Y),L.translate(-it,-dt),r(L,tt,et,it,dt,Y,ht),ht){let Dt=new Set,Wt=[];if(L.lineJoin="round",L.textAlign="center",Y<.47)for(let[Z,,at,D,It]of Ri){[e,c].some(ct=>ct&&Math.abs(ct.x-D)*Y<55&&Math.abs(ct.z-It)*Y<25)&&(It-=30/Y);let ot=(D-it)*Y,pt=(It-dt)*Y;Dt.has(Z)||Math.abs(ot)>tt/2-40||Math.abs(pt)>et/2-14||Wt.some(([ct,zt])=>Math.abs(ot-ct)<106&&Math.abs(pt-zt)<31)||(Wt.push([ot,pt]),Dt.add(Z),L.font="bold "+13/Y+"px Arial",L.lineWidth=4/Y,L.strokeStyle="#142633",L.strokeText(Z,D,It),L.fillStyle="#fff",L.fillText(Z,D,It))}if(Y>=.47)for(let Z of n.roads){if(!Z.en||Dt.has(Z.en)||Y<.65&&Z.kind!=="primary"||Y<1.4&&!/primary|secondary/.test(Z.kind))continue;let[at,D]=Z.p[0],[It,ot]=Z.p.at(-1);if(Math.hypot(It-at,ot-D)<28)continue;let pt=(at+It)/2,ct=(D+ot)/2,zt=(pt-it)*Y,Tt=(ct-dt)*Y;Math.abs(zt)>tt/2-73||Math.abs(Tt)>et/2-25||Wt.some(([P,R])=>Math.abs(zt-P)<150&&Math.abs(Tt-R)<39)||(Wt.push([zt,Tt]),Dt.add(Z.en),L.font="bold "+13/Y+"px Arial",L.lineWidth=3.5/Y,L.strokeStyle="#16252e",L.strokeText(Z.en,pt,ct),L.fillStyle="#fff",L.fillText(Z.en,pt,ct))}if(Y>1.3){L.fillStyle="#26343e";for(let Z of t.around(it,dt,Math.min(14,Math.ceil(Math.max(tt,et)/Y/80))))!Z.r.one||Z.len<19||(L.save(),L.translate((Z.a.x+Z.b.x)/2,(Z.a.z+Z.b.z)/2),L.rotate(Z.ang),L.beginPath(),L.moveTo(0,-3),L.lineTo(1.8,2),L.lineTo(-1.8,2),L.fill(),L.restore())}}let rt=ht?h:f,Ct=ht?c:u;if(rt){L.beginPath();for(let Dt of rt.points)L.lineTo(Dt.x,Dt.z);L.lineJoin=L.lineCap="round",L.lineWidth=(ht?10:18)/Y,L.strokeStyle="#5b4619",L.stroke(),L.lineWidth=(ht?6:12)/Y,L.strokeStyle=Qr,L.stroke()}Ct&&S(L,Ct.x,Ct.z,(ht?8:13)/Y),L.translate(e.x,e.z),L.rotate(e.ang);let wt=(ht?16:31)/Y;L.scale(wt,wt),L.fillStyle=Qr,L.strokeStyle="#15202b",L.lineWidth=.19,L.lineJoin="round",L.beginPath(),L.moveTo(0,-1.3),L.lineTo(.78,.92),L.lineTo(0,.56),L.lineTo(-.78,.92),L.closePath(),L.stroke(),L.fill(),L.restore(),ht||(L.save(),L.translate(tt/2,et/2),L.rotate(-q),L.translate(0,-217),L.rotate(q),L.fillStyle="#12202b",L.beginPath(),L.arc(0,0,29,0,2*jr),L.fill(),L.fillStyle="#fff",L.textAlign="center",L.font="bold 33px Arial",L.fillText("N",0,11),L.restore())}function A(){let L=a.canvas.clientWidth,tt=a.canvas.clientHeight;if(!L||!tt)return;let et=Math.min(2,devicePixelRatio);a.canvas.width=L*et,a.canvas.height=tt*et,a.setTransform(et,0,0,et,0,0),w(a,L,tt,g,m,0,p,!0)}function b(L,tt=!1){if(c=L,h=T(L),Ut("target").textContent=L?L.e.r.en||L.e.r.zh||"Side street":"Free drive",Ut("info").textContent=L?L.e.r.zh+" \xB7 "+(h?Uh(h.len)+" via mapped streets":"No through route found"):"Tap a road to plan a route or move your car. Drag to pan.",Ut("jump").disabled=!L,Ut("nav").disabled=!h,Ut("clear").hidden=!u,tt&&L&&(g=L.x,m=L.z,p=.94,h)){let et=h.points.map(rt=>rt.x),it=h.points.map(rt=>rt.z),dt=Math.min(...et),q=Math.max(...et),Y=Math.min(...it),ht=Math.max(...it);g=(dt+q)/2,m=(Y+ht)/2,p=en(Math.min((a.canvas.clientWidth-82)/(q-dt+20),(a.canvas.clientHeight-92)/(ht-Y+20)),.027,1.12)}A()}let M=new Map;for(let L of t.links)L.r.en&&(M.has(L.r.en)||M.set(L.r.en,[]),M.get(L.r.en).push(L));let E=Ri.map(L=>[L,tr(t,L)]).filter(([L,tt])=>tt),I=0;function U(){let L=Ut("search").value.trim().toLowerCase(),tt=Ut("results");tt.replaceChildren();function et(it,dt,q){let Y=document.createElement("button"),ht=document.createElement("small");Y.textContent=it,ht.textContent=dt,Y.append(ht),Y.onclick=()=>{b(q,!0),Ut("target").textContent=it},tt.append(Y)}for(let[it,dt]of E)(L?!it.join(" ").toLowerCase().includes(L):it[0]!=="Victoria Harbour"&&+(it[4]<1930)!==I)||et(it[0]+"  "+it[1],it[2]+(it[6]?" \xB7 "+it[6]:""),dt);if(L)for(let[it,dt]of[...M].sort(([q],[Y])=>q.localeCompare(Y))){if(!(it+" "+dt[0].r.zh).toLowerCase().includes(L))continue;let q=dt.reduce((ht,rt)=>ht.len>rt.len?ht:rt),Y=t.nearest((q.a.x+q.b.x)/2,(q.a.z+q.b.z)/2,null,null,dt);if(et(it,q.r.zh+" \xB7 "+Wa(Y,q.r).split(" \xB7")[0],Y),tt.childElementCount>48)break}tt.childElementCount||(tt.textContent="No matching streets or districts"),tt.scrollTop=0,Ut("hkTab").classList.toggle("active",I===0&&!L),Ut("klTab").classList.toggle("active",I===1&&!L)}function z(L){I=L,Ut("search").value="",U(),g=L?250:1380,m=L?-230:5440,p=Math.min(a.canvas.clientWidth/(L?3700:14900),a.canvas.clientHeight/(L?5e3:9700)),A()}Ut("hkTab").onclick=()=>z(0),Ut("klTab").onclick=()=>z(1),Ut("search").oninput=U;function B(){s("atlas"),I=+(e.z<1930&&e.x<2e3&&e.x>-1200),Ut("search").value="",U(),g=e.x,m=e.z,p=.6,b(u,!0)}Ut("map").onclick=Ut("mini").onclick=B,Ut("jump").onclick=()=>{c&&(u=f=null,i(c),s(""))},Ut("nav").onclick=()=>{h&&(u=c,f=h,s(""))},Ut("clear").onclick=()=>{u=f=null,b(null)},Ut("center").onclick=()=>{g=e.x,m=e.z,p=.77,A()};function k(L){p=en(p*L,.021,4),A()}Ut("plus").onclick=()=>k(1.5),Ut("minus").onclick=()=>k(1/1.5),a.canvas.onwheel=L=>{L.preventDefault(),k(Math.exp(-L.deltaY*.002))};let j;a.canvas.onpointerdown=L=>{a.canvas.setPointerCapture(L.pointerId),j=[L.clientX,L.clientY,g,m]},a.canvas.onpointermove=L=>{j&&(g=en(j[2]-(L.clientX-j[0])/p,-5600,8680),m=en(j[3]-(L.clientY-j[1])/p,-2540,10600),A())},a.canvas.onpointerup=L=>{if(j&&Math.hypot(j[0]-L.clientX,j[1]-L.clientY)<6){let tt=a.canvas.getBoundingClientRect(),et=g+(L.clientX-tt.x-tt.width/2)/p,it=m+(L.clientY-tt.y-tt.height/2)/p,dt=t.nearest(et,it,null,null,t.around(et,it,3));dt&&dt.d<75&&b(dt)}j=null},a.canvas.onpointercancel=()=>j=null,window.addEventListener("resize",A);function W(L,tt){d=L;let et=Math.round(Math.abs(e.v)*3.6);v!==et&&(v=et,Ut("speed").textContent=et,B_(et)),Ut("gear").textContent=e.v<-.2?"R":et?"D"+Math.min(6,Math.floor(et/28)+1):"N",Ut("trip").textContent=(e.trip/1e3).toFixed(2)+" KM";let it=L?.e.r;if(it?.en&&y!==it.en){y=it.en;let Y=document.createElement("small");Y.textContent=it.zh,Ut("street").replaceChildren(y,Y)}let dt=it?.one&&e.v>2&&Math.cos(e.ang-L.e.ang)<-.68,q=dt?"Wrong way \xB7 \u9006\u7DDA\u884C\u8ECA":Wa(e,it);if(Ut("area").textContent!==q&&(Ut("area").textContent=q,Ut("area").style.color=dt?"#ff735a":""),u&&tt-_>.5&&(_=tt,Math.hypot(e.x-u.x,e.z-u.z)<15?(u=f=null,Va("Destination reached")):f=T(u)),Ut("guide").hidden=!u,u){let Y=f?.path,ht="Continue",rt=0;if(Y){for(let wt=0;wt<Y.length;wt++)if(rt+=Math.hypot(f.points[wt].x-f.points[wt+1].x,f.points[wt].z-f.points[wt+1].z),Y[wt+1]&&Math.abs(Pn(Y[wt+1].ang-Y[wt].ang))>.56){ht=Pn(Y[wt+1].ang-Y[wt].ang)<0?"Turn left":"Turn right";break}}let Ct=document.createElement("b");Ct.textContent=f?ht+" \xB7 "+Uh(rt):"Recalculating",Ut("guide").replaceChildren(Ct,f?Uh(f.len)+" left":u.e.r.en)}(tt-x>.065||tt===0)&&(x=tt,w(o,512,512,e.x,e.z,e.ang,1.9-.012*Math.min(65,et),!1))}return{open:B,update:W,navigate(L){u=L,f=T(L),W(d,0)}}}var Js=async n=>{Ut("load").textContent=n,await new Promise(t=>setTimeout(t,20))};async function H_(){let n=matchMedia("(pointer:coarse)").matches,t=new Ko({canvas:Ut("view"),antialias:!n,powerPreference:"high-performance",alpha:!1}),e=new jo,i=new Ze(60,1,.12,1600),s=!n,r=0,o=1;t.shadowMap.enabled=!0,t.shadowMap.type=ga,t.shadowMap.autoUpdate=!1;let a={x:0,z:0,ang:0,v:0,steer:0,trip:0,slip:0},l=new Set,c="",h=0,u=0,f=0,d=0,p=0,g=0,m,x,v=0,y=null,_=0,T=!1,S=-10,w=null,A,b,M,E=!1;function I(){let O=innerWidth,N=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((s?21e5:93e4)/O/N),s?1.65:1.2)*o),t.setSize(O,N,!1),i.aspect=O/N,i.updateProjectionMatrix(),Ut("quality").textContent=s?"Graphics \xB7 High":"Graphics \xB7 Eco",t.shadowMap.needsUpdate=!0}addEventListener("resize",I),I();let U=await fetch("kowloon.bin");if(!U.ok)throw Error("Map download failed. Reload to try again.");let z=JSON.parse(Jf(Kf(new Uint8Array(await U.arrayBuffer())))),B=ld(z),k=new URLSearchParams(location.search),j=O=>Ri.find(N=>N[0].toLowerCase()===k.get(O)?.toLowerCase()||N[1]===k.get(O)),W=tr(B,j("start")||Ri[0]),L=new ce;e.add(L);let tt=Ff(e,z);await Js("Mapping Hong Kong\u2026");let et=_d(e),it=Md(L,z),dt=bd(L,z.trees.filter(([O,N])=>!(Math.abs(O-1500)<147&&Math.abs(N-3310)<52||O>1020&&O<1420&&N>1e3&&N<3020&&B.nearest(O,N,null,Mt=>Mt.r.en==="Cross-Harbour Tunnel")?.d<12)));it(W.x,W.z),dt(W.x,W.z),await Js("Painting lanes and crossings\u2026");let q=nd(L,z);q(W.x,W.z,0),await Js("Laying tramlines\u2026");let Y=Pf(L,z,B),ht=zf(L,z);await Js("Building the skyline\u2026");let rt=Nf(L,z),Ct=ed(L,z.buildings.filter(O=>!rt.has(O)),z.roads.filter(O=>!O.tunnel),{x:W.x,z:W.z,radius:175}),wt=Na("player",14691353);e.add(wt),await Js("Starting traffic\u2026");let Dt=cd(e,B,a),Wt=Hf(L,z);function Z(O){c=O,l.clear(),y=null,document.querySelectorAll(".down").forEach(N=>N.classList.remove("down")),Ut("atlas").hidden=O!=="atlas",Ut("pauseScreen").hidden=O!=="pauseScreen",Ut("hud").hidden=!!O,A&&A.gain.setTargetAtTime(O||!E?0:.052,w.currentTime,.05),p=performance.now()}function at(O){if(!O)return;let N=B.pose(O.e,O.t,B.lane(O.e,Math.floor((O.e.r.lanes-1)/2)));Object.assign(a,N,{v:0,steer:0,slip:0}),u=N.ang,f=d=0,m=O,_=0,Dt.init(O),it(N.x,N.z),dt(N.x,N.z),Ct.update(N.x,N.z,5),t.shadowMap.needsUpdate=!0,x?.update(O,0)}function D(O=!0){if(!w){let N=window.AudioContext||window.webkitAudioContext;if(!N)return;w=new N,A=w.createGain(),A.gain.value=0,A.connect(w.destination),M=w.createBiquadFilter(),M.type="lowpass",M.frequency.value=300,M.connect(A),b=[1,1.014,2.01,.5].map((J,Mt)=>{let lt=w.createOscillator(),xt=w.createGain();return lt.type=Mt===3?"triangle":"sawtooth",lt.frequency.value=J*48,xt.gain.value=[.46,.3,.18,.5][Mt],lt.connect(xt).connect(M),lt.start(),[lt,J]})}w.resume(),O&&(E=!E),Dh(E),A.gain.setTargetAtTime(E?.052:0,w.currentTime,.04)}function It(){if(E||D(),!!w)for(let O of[370,466]){let N=w.createOscillator(),J=w.createGain();J.gain.value=.035,N.frequency.value=O,N.type="sawtooth",N.connect(J).connect(w.destination),N.start(),J.gain.setTargetAtTime(0,w.currentTime+.24,.02),N.stop(w.currentTime+.37)}}function ot(){h=(h+1)%3,d=f=0,u=a.ang,Va(["Chase camera","Bonnet camera","High chase camera"][h])}function pt(){at(B.nearest(a.x,a.z,a.ang)||W),Z(""),Va("Back on the road")}x=Ed(z,B,a,at,Z),at(W),Dh(!1),j("to")&&x.navigate(tr(B,j("to"))),Ut("audio").onclick=()=>D(),Ut("cam").onclick=ot,Ut("pause").onclick=()=>Z("pauseScreen"),Ut("resume").onclick=()=>Z(""),Ut("reset").onclick=pt,Ut("quality").onclick=()=>{s=!s,o=1,r=-500,I()},document.querySelectorAll(".close").forEach(O=>O.onclick=()=>Z(""));let ct={ArrowUp:"KeyW",ArrowDown:"KeyS",ArrowLeft:"KeyA",ArrowRight:"KeyD"};addEventListener("keydown",O=>{if(O.code==="Escape"||O.code==="KeyP"&&O.target!==Ut("search")){O.repeat||Z(c?"":"pauseScreen");return}if(O.target===Ut("search")&&!Ut("atlas").hidden)return;if(O.code==="KeyM"){O.repeat||(c==="atlas"?Z(""):x.open());return}if(c)return;let N=ct[O.code]||O.code;["KeyW","KeyA","KeyS","KeyD","Space"].includes(N)&&(O.preventDefault(),l.add(N)),O.repeat||{KeyC:ot,KeyR:pt,KeyF:()=>D(),KeyH:It}[N]?.()}),addEventListener("keyup",O=>l.delete(ct[O.code]||O.code)),addEventListener("blur",()=>{l.clear(),!c&&Math.abs(a.v)>1&&Z("pauseScreen")}),document.addEventListener("visibilitychange",()=>{document.hidden&&!c&&Z("pauseScreen")});for(let O of document.querySelectorAll("[data-key]"))O.onpointerdown=N=>{N.preventDefault(),O.setPointerCapture(N.pointerId),O.classList.add("down"),l.add(O.dataset.key)},O.onlostpointercapture=O.onpointercancel=O.onpointerup=()=>{O.classList.remove("down"),l.delete(O.dataset.key)};Ut("view").onpointerdown=O=>{y=[O.clientX,O.clientY,f,d],Ut("view").setPointerCapture(O.pointerId)},Ut("view").onpointermove=O=>{y&&(f=y[2]-(O.clientX-y[0])*.006,d=en(y[3]+(O.clientY-y[1])*.006,-.25,.61))},Ut("view").onpointerup=Ut("view").onpointercancel=()=>y=null;let zt=O=>+l.has(O);function Tt(O){let N=a,J=zt("KeyW"),Mt=zt("KeyS"),lt=zt("Space"),xt=zt("KeyD")-zt("KeyA"),Gt=Math.abs(N.v);!T&&(J||Mt)&&(T=!0,Ut("hint").style.opacity="0"),lt?N.v=Math.sign(N.v)*Math.max(0,Gt-14.2*O):J&&N.v<0||Mt&&N.v>0?(N.v=Math.sign(N.v)*Math.max(0,Gt-12.4*O),_=.27):J?(N.v+=O*(7.7-Gt*.129),_=0):Mt?_<=0?N.v=Math.max(-10,N.v-O*5):_-=O:(_=0,N.v=Math.sign(N.v)*Math.max(0,Gt-O*(.63+.032*Gt))),N.v-=N.v*Gt*.0024*O;let st=1-Math.exp(-O*(xt?6.7:10.5));N.steer=Ei(N.steer,xt,st);let mt=N.steer*(.635/(1+Gt*.046)),Pt=en(N.v*Math.tan(mt)/2.77,-1.33,1.33);N.slip=Ei(N.slip,lt?en(-Pt*.45,-.64,.64):0,1-Math.exp(-O*(lt?5:3.9)));let Lt=N.ang+Pt*O*(lt?1.45:1),bt=N.x+Math.sin(Lt+N.slip)*N.v*O,Xt=N.z-Math.cos(Lt+N.slip)*N.v*O,Zt=B.driveable(bt,Xt,m.e),Qt=B.nearest(bt,Xt,null,null,Zt,!0),H=Qt?.e.r,vt=(H?.w||0)/2-.73;if(Qt&&Qt.d>vt){let nt=Qt.d-vt,Et=(bt-Qt.x)/Qt.d,St=(Xt-Qt.z)/Qt.d,qt=Math.sign(N.v)*(Math.sin(Lt)*Et-Math.cos(Lt)*St);if(bt-=Et*nt,Xt-=St*nt,qt>.2){let _e=Math.cos(Lt-Qt.e.ang)>0?Qt.e.ang:Qt.e.ang+Math.PI;Gt>2&&(Lt+=Pn(_e-Lt)*Math.min(1,O*5)),N.v*=Math.exp(-O*(qt*9))}}let Q=Dt.hits(bt,Xt,Lt,m.e);Q&&Math.hypot(bt-Q.x,Xt-Q.z)<Math.hypot(N.x-Q.x,N.z-Q.z)&&(bt=N.x,Xt=N.z,N.v*=-.16),N.x=bt,N.z=Xt,N.ang=Lt,v+=N.v*O,N.trip+=Math.abs(N.v)*O,m=B.nearest(bt,Xt,Lt,null,Zt)||m,Dt.update(O,g,m.e)}let P=new F;function R(O){let N=a,J=Math.abs(N.v);u+=Pn(N.ang-u)*(1-Math.exp(-O*8.7)),y||(f*=Math.exp(-O*6),d*=Math.exp(-O*6));let Mt=tt(N,m,L,Dt);wt.position.set(N.x,Mt?.217:.017,N.z),wt.rotation.order="YXZ",wt.rotation.y=-N.ang,wt.rotation.z=N.steer*Math.min(J/340,.04),wt.userData.wheels.forEach((st,mt)=>{st.rotation.order="YXZ",st.rotation.x=-v/.351,mt<2&&(st.rotation.y=-N.steer*.34)}),wt.userData.brake.emissiveIntensity=zt("KeyS")||zt("Space")?2.7:.66;let lt=(h===1?N.ang:u)+f,xt=i.aspect<1,Gt=(xt?73:59)+J*.24;if(i.fov!==Gt&&(i.fov=Gt,i.updateProjectionMatrix()),h===1)i.position.set(N.x+Math.sin(N.ang)*1.09,1.36,N.z-Math.cos(N.ang)*1.09),P.set(i.position.x+Math.sin(lt)*12,1.03+d*9,i.position.z-Math.cos(lt)*12);else{let st=(h===2?10.6:7.75)+(xt?1.3:0)+J*.025,mt=(h===2?5.45:3.16)+d*5;for(let Pt=2.8;Pt<=st;Pt+=.6){let Lt=B.nearest(N.x-Math.sin(lt)*Pt,N.z+Math.cos(lt)*Pt,null);if(Lt&&Lt.d>Lt.e.r.w/2+1.5){st=Pt-.45;break}}i.position.set(N.x-Math.sin(lt)*st,Math.max(1.85,mt),N.z+Math.cos(lt)*st),P.set(N.x+Math.sin(lt)*5.5,1.12+d*2,N.z-Math.cos(lt)*5.5)}if(Mt&&(i.position.y=Math.min(4.12,i.position.y+.2),P.y+=.2),i.lookAt(P),w&&E){let st=Math.floor(J*3.6/28),mt=47+J*4+J%7.78*4.9-st*6+zt("KeyW")*12;for(let[Pt,Lt]of b)Pt.frequency.setTargetAtTime(mt*Lt,w.currentTime,.085);M.frequency.setTargetAtTime(220+J*18+zt("KeyW")*280,w.currentTime,.06)}Wt(N.x,N.z,g),q(N.x,N.z,g),Y(N.x,N.z,g),ht(N.x,N.z,g),et(i,N,t),it(N.x,N.z),dt(N.x,N.z),Ct.update(N.x,N.z,1);for(let st of[Ct])for(let mt of st.children){let Pt=mt.geometry;if(!Pt)continue;Pt.boundingSphere||Pt.computeBoundingSphere();let Lt=Pt.boundingSphere.center;mt.visible=Math.hypot(Lt.x+mt.position.x-N.x,Lt.z+mt.position.z-N.z)<Pt.boundingSphere.radius+(st===Ct?s?465:340:s?198:140)}(g-S>1/30||g===0)&&(x.update(m,g),S=g),t.render(e,i)}function X(O){let N=en((O-p)*.001,0,.22);if(p=O,!c){N>.052&&r>=0&&o>.6?++r>7&&(o=Math.max(.58,o*.79),r=0,I()):r>0&&r--,g+=N;let J=Math.ceil(N*75);for(let Mt=0;Mt<J;Mt++)Tt(N/J);R(N)}requestAnimationFrame(X)}await Js("Starting engine\u2026"),R(0),Ut("cover").hidden=!0,p=performance.now(),requestAnimationFrame(X)}H_().catch(n=>{console.error(n),Ut("load").textContent=n.message.includes("WebGL")?"This game requires WebGL 2. Enable hardware acceleration to drive.":n.message});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
