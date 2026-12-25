(()=>{var Ne=(n,t,e)=>Math.max(t,Math.min(n,e)),pn=n=>Math.atan2(Math.sin(n),Math.cos(n)),hi=(n,t,e)=>n+(t-n)*e;function $h(n){let t=new Map,e=new Map,i=[],s=new Map;function r([x,g]){let m=x+","+g;return t.has(m)||t.set(m,{x,z:g,out:[]}),t.get(m)}for(let[x,g,m]of n.bans)s.has(x)||s.set(x,{no:new Set,only:new Set}),s.get(x)[m.startsWith("only")?"only":"no"].add(g);function o(x,g,m){let v=g.x-x.x,y=g.z-x.z,_=Math.hypot(v,y),w={a:x,b:g,r:m,len:_,dx:v/_,dz:y/_,ang:Math.atan2(v,-y),id:i.length};return x.out.push(w),i.push(w),w}let a=(x,g)=>Math.floor(x/40)+Math.floor(g/40)*1e3;for(let x of n.roads){let g=r(x.p[0]);for(let m of x.p.slice(1)){let v=r(m);if(g===v)continue;let y=o(g,v,x);x.one||(y.rev=o(v,g,x));for(let _=0;_<=Math.ceil(y.len/15);_++){let w=a(hi(g.x,v.x,_/Math.ceil(y.len/15)),hi(g.z,v.z,_/Math.ceil(y.len/15)));e.has(w)||e.set(w,[]);let S=e.get(w);S.at(-1)!==y&&S.push(y)}g=v}}for(let x of n.signals||[]){let g=t.get(x.join(","));g&&(g.signal=!0)}function l(x,g,m=1){let v=a(x,g),y=new Set;for(let _=-m;_<=m;_++)for(let w=-m;w<=m;w++){let S=e.get(v+_*1e3+w);if(S)for(let T of S)y.add(T)}return[...y]}function c(x,g,m,v,y=l(x,g),_=!1){let w=1/0,S;for(let T of y){if(v&&!v(T))continue;m!=null&&T.rev&&Math.cos(m-T.ang)<0&&(T=T.rev);let A=Ne((x-T.a.x)*T.dx+(g-T.a.z)*T.dz,0,T.len),M=T.a.x+A*T.dx,b=T.a.z+A*T.dz,E=Math.hypot(M-x,b-g),C=E-(_?T.r.w*.5:0)+(m==null?0:1.5*(1-Math.cos(m-T.ang)));C<w&&(w=C,S={e:T,t:A,x:M,z:b,d:E})}return S}function h(x,g,m){return l(x,g).filter(v=>!m.r.tunnel&&!v.r.tunnel?!0:v.dz*m.dz<=0?!1:v.r.en==="Cross-Harbour Tunnel"&&m.r.en===v.r.en)}function u(x){if(x.options)return x.options;let g=s.get(x.r.id),m=x.b.out.filter(v=>v.b!==x.a&&!g?.no.has(v.r.id));return g?.only.size&&m.some(v=>g.only.has(v.r.id))&&(m=m.filter(v=>g.only.has(v.r.id))),x.options=m}function f(x,g){if(!x||!g)return null;let m=[],v=new Map,y=new Map;function _(S,T,A){if(v.has(S)&&v.get(S)<=T)return;v.set(S,T),y.set(S,A);let M=m.length,b={e:S,d:T,f:T+Math.hypot(g.x-S.b.x,g.z-S.b.z)};for(;M>0&&m[M-1>>1].f>b.f;)m[M]=m[M-1>>1],M=M-1>>1;m[M]=b}let w=x.e===g.e&&g.t<x.t?{...x.e}:x.e;if(_(w,x.e.len-x.t,null),!x.e.r.one){let S=x.e.b.out.find(T=>T.b===x.e.a);S&&_(S,x.t,null)}for(;m.length;){let{e:S,d:T}=m[0],A=m.pop();if(m.length){let M=0;for(;2*M+1<m.length;){let b=2*M+1;if(b+1<m.length&&m[b+1].f<m[b].f&&b++,m[b].f>=A.f)break;m[M]=m[b],M=b}m[M]=A}if(!(T>v.get(S))){if((S===g.e||!S.r.one&&S.b===g.e.a&&S.a===g.e.b)&&(y.get(S)||(S===x.e?g.t>=x.t:g.t<=x.t))){let M=[];for(let E=S;E;E=y.get(E))M.push(E);M.reverse();let b=[x,...M.slice(1).map(E=>E.a),g];return{path:M,points:b,len:b.slice(1).reduce((E,C,L)=>E+Math.hypot(C.x-b[L].x,C.z-b[L].z),0)}}for(let M of u(S))_(M,T+M.len+Math.abs(pn(S.ang-M.ang))*4,S)}}return null}function d(x,g=0){let m=x.r.lanes;return x.r.one?((m-1)/2-Ne(g,0,m-1))*x.r.w/m:m>1?x.r.w/Math.max(m,2)*.5:0}function p(x,g,m=d(x)){return{x:x.a.x+g*x.dx+x.dz*m,z:x.a.z+g*x.dz-x.dx*m,ang:x.ang}}return{nodes:t,links:i,around:l,driveable:h,nearest:c,options:u,route:f,pose:p,lane:d}}function Ja(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[l,c]=n[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(i=!i)}return i}var $a=(n,t,e)=>Ja(n[0],t,e)&&!n.slice(1).some(i=>Ja(i,t,e)),Ka=(n,t)=>Math.floor(n/200)+1e3*Math.floor(t/200);function Kh(n,t){let e=new Map(t.chunks.map(([r,o,a,l,c])=>[Ka(r,o),{walk:a,road:l,grass:c,blocks:[]}]));for(let{p:r}of t.buildings){let o=1/0,a=1/0,l=-1/0,c=-1/0;for(let[h,u]of r)o=Math.min(o,h),l=Math.max(l,h),a=Math.min(a,u),c=Math.max(c,u);for(let h=Math.floor((o-1)/200);h<=Math.floor((l+1)/200);h++)for(let u=Math.floor((a-1)/200);u<=Math.floor((c+1)/200);u++)e.get(h+u*1e3)?.blocks.push({p:r,x0:o-1,z0:a-1,x1:l+1,z1:c+1})}function i(r,o){let a=e.get(Ka(r,o));return a?a.road.some(l=>$a(l,r,o))?0:a.grass.some(l=>$a(l,r,o))?.145:a.walk.some(l=>$a(l,r,o))?.135:null:null}function s(r,o,a,l){if(!a||!a.e.r.one||a.e.r.tunnel||a.e.r.en==="Cross-Harbour Tunnel")return null;let{e:c}=a,h=r-a.x,u=o-a.z,f=a.d-c.r.w/2;if(f<-.8||f>8)return null;let d=c.dx*u-c.dz*h;if(Math.abs(d)<.78*a.d)return null;for(let p of l||n.around(r,o)){if(p===c||!p.r.one||p.r.tunnel||p.r.en==="Cross-Harbour Tunnel")continue;let x=c.dx*p.dx+c.dz*p.dz,g=c.r.name&&p.r.name===c.r.name;if(Math.abs(x)<.78||x>0&&!g||x<0&&d<0)continue;let m=Ne((r-p.a.x)*p.dx+(o-p.a.z)*p.dz,0,p.len),v=r-p.a.x-p.dx*m,y=o-p.a.z-p.dz*m,_=Math.hypot(v,y);if(h*v+u*y>-.66*a.d*_||Math.abs(p.dx*y-p.dz*v)<.77*_||f+_-p.r.w/2>(g?15:4.5))continue;let w=e.get(Ka(r,o));if(!w)return null;for(let T of w.blocks){if(r<T.x0||r>T.x1||o<T.z0||o>T.z1)continue;if(Ja(T.p,r,o))return null;let A=T.p.at(-1);for(let M of T.p){let b=M[0]-A[0],E=M[1]-A[1],C=Ne(((r-A[0])*b+(o-A[1])*E)/(b*b+E*E||1),0,1);if(Math.hypot(r-A[0]-C*b,o-A[1]-C*E)<.93)return null;A=M}}let S=i(r,o);if(S!=null)return{height:S}}return null}return s.heightAt=i,s}function Jh(n,t,e,i){let s=Math.sin(t.ang),r=Math.cos(t.ang),o=(f,d)=>i?n.heightAt(t.x+s*f+r*d,t.z-r*f+s*d)??0:0,a=o(1.46,-.863),l=o(1.46,.863),c=o(-1.43,-.863),h=o(-1.43,.863),u=1-Math.exp(-e*22);t.lift+=((a+l+c+h)/4-t.lift)*u,t.pitch+=((a+l-c-h)/5.78-t.pitch)*u,t.roll+=((l+h-a-c)/3.452-t.roll)*u}var Ci=[["Causeway Bay","\u9285\u947C\u7063","Hennessy Road",1478,3302,90,"SOGO crossing"],["Central","\u4E2D\u74B0","Chater Road",-1114,3138,107,"Statue Square & Court of Final Appeal"],["Admiralty","\u91D1\u9418","Queensway",-660,3460,285,"Bank of China Tower"],["Wan Chai","\u7063\u4ED4","Johnston Road",320,3670,80,"Tram corridor"],["Sheung Wan","\u4E0A\u74B0","Des Voeux Road Central",-1890,2610,110,"Western Market district"],["Sai Ying Pun","\u897F\u71DF\u76E4","Des Voeux Road West",-3030,2455,265],["Kennedy Town","\u5805\u5C3C\u5730\u57CE","Belcher's Street",-4296,2978,260],["Happy Valley","\u8DD1\u99AC\u5730","Wong Nai Chung Road",1470,4350,180,"Racecourse"],["Tin Hau","\u5929\u540E","King's Road",2220,3010,0],["Fortress Hill","\u70AE\u53F0\u5C71","King's Road",2440,2440,55],["North Point","\u5317\u89D2","King's Road",3150,2090,85],["Quarry Bay","\u9C02\u9B5A\u6D8C","King's Road",4210,2410,150],["Taikoo","\u592A\u53E4","King's Road",4720,2780,100],["Sai Wan Ho","\u897F\u7063\u6CB3","Shau Kei Wan Road",5440,3130,100],["Shau Kei Wan","\u7B72\u7B95\u7063","Shau Kei Wan Road",6e3,3320,100],["Chai Wan","\u67F4\u7063","Chai Wan Road",7200,4800,90],["Aberdeen","\u9999\u6E2F\u4ED4","Aberdeen Main Road",-1500,6840,80],["Wong Chuk Hang","\u9EC3\u7AF9\u5751","Wong Chuk Hang Road",-95,6600,85],["Ap Lei Chau","\u9D28\u8137\u6D32","Main Street, Ap Lei Chau",-1360,7410,90],["Repulse Bay","\u6DFA\u6C34\u7063","Repulse Bay Road",3100,7980,150],["Stanley","\u8D64\u67F1","Stanley Main Street",4290,10140,140],["Pok Fu Lam","\u8584\u6276\u6797","Pok Fu Lam Road",-3440,5130,155],["Mid-Levels","\u534A\u5C71\u5340","Robinson Road",-1880,3340,80],["The Peak","\u5C71\u9802","Peak Road",-2080,4370,280],["Tai Hang","\u5927\u5751","Tai Hang Road",2230,4e3,180],["Cyberport","\u6578\u78BC\u6E2F","Cyberport Road",-3870,5720,160],["Chung Hom Kok","\u8202\u574E\u89D2","Chung Hom Kok Road",3390,9770,90],["Tai Tam","\u5927\u6F6D","Tai Tam Road",5300,6910,185],["Mong Kok","\u65FA\u89D2","Nathan Road",-54,-927,350,"Argyle Centre"],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Salisbury Road",200,1693,270,"The Peninsula"],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Nathan Road",231,1594,357,"Chungking Mansions"],["Jordan","\u4F50\u6566","Temple Street",-18,464,0,"Night market district"],["Yau Ma Tei","\u6CB9\u9EBB\u5730","Nathan Road",72,-285,350],["Prince Edward","\u592A\u5B50","Prince Edward Road West",-157,-1530,90],["Tsim Sha Tsui East","\u5C16\u6771","Mody Road",683,1450,90],["Hung Hom","\u7D05\u78E1","Cross-Harbour Tunnel",1082,1030,170,"Kowloon portal"],["Victoria Harbour","\u7DAD\u591A\u5229\u4E9E\u6E2F","Cross-Harbour Tunnel",1218,1900,170,"Southbound bore"],["West Kowloon","\u897F\u4E5D\u9F8D","Austin Road West",-646,721,270],["Tai Kok Tsui","\u5927\u89D2\u5480","Tai Kok Tsui Road",-890,-1040,340],["Ho Man Tin","\u4F55\u6587\u7530","Waterloo Road",238,-560,20],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Canton Road",-137,1375,175,"Harbour City"]];function nr(n,t){let[e,i,s,r,o,a]=t,l=n.links.filter(f=>f.r.en===s),c=a*Math.PI/180;if(!l.length)return;let h=n.nearest(r,o,null,f=>Math.cos(f.ang-c)>.45,l),u=n.nearest(r,o,null,null,l);return h&&h.d<u.d+22?h:u}function ja({x:n,z:t},e){if(e?.tunnel)return"Victoria Harbour \xB7 \u7DAD\u591A\u5229\u4E9E\u6E2F";let i=t>1930||n>2e3||n<-1200,s=1/0,r;for(let o of Ci){if(o[0]==="Victoria Harbour"||o[4]>1930!==i)continue;let a=(o[3]-n)**2+(o[4]-t)**2;a<s&&(s=a,r=o)}return r[0]+" \xB7 "+r[1]}var Gd=0,jh=1,Wd=2;var _a=1,Xd=2,$n=3,_i=0,Xe=1,ge=2,vi=0,ws=1,Qh=2,tu=3,eu=4,Yd=5,Fi=100,qd=101,Zd=102,$d=103,Kd=104,Jd=200,jd=201,Qd=202,tp=203,Ll=204,Ul=205,ep=206,np=207,ip=208,sp=209,rp=210,op=211,ap=212,lp=213,cp=214,Dl=0,zl=1,Nl=2,Rs=3,Fl=4,Ol=5,Bl=6,kl=7,Ma=0,hp=1,up=2,yi=0,fp=1,dp=2,pp=3,mp=4,gp=5,xp=6,vp=7;var ff=300,Cs=301,Is=302,xr=303,Hl=304,ba=306,vr=1e3,ki=1001,Vl=1002,an=1003,yp=1004;var oo=1005;var Ke=1006,Qa=1007;var Hi=1008;var Qn=1009,df=1010,pf=1011,yr=1012,Jc=1013,Vi=1014,zn=1015,Cr=1016,jc=1017,Qc=1018,Ps=1020,mf=35902,gf=1021,xf=1022,Rn=1023,vf=1024,yf=1025,Ts=1026,Ls=1027,th=1028,eh=1029,_f=1030,nh=1031;var ih=1033,zo=33776,No=33777,Fo=33778,Oo=33779,Gl=35840,Wl=35841,Xl=35842,Yl=35843,ql=36196,Zl=37492,$l=37496,Kl=37808,Jl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,Bo=36492,hc=36494,uc=36495,Mf=36283,fc=36284,dc=36285,pc=36286;var ko=2300,mc=2301,tl=2302,nu=2400,iu=2401,su=2402;var _p=3200,Mp=3201;var Sa=0,bp=1,xi="",fe="srgb",ks="srgb-linear",wa="linear",de="srgb";var os=7680;var ru=519,Sp=512,wp=513,Tp=514,bf=515,Ep=516,Ap=517,Rp=518,Cp=519,ou=35044,sh=35048;var au="300 es",Jn=2e3,Ho=2001,Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lu=1234567,fr=Math.PI/180,_r=180/Math.PI;function Zi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Oe(n,t,e){return Math.max(t,Math.min(e,n))}function rh(n,t){return(n%t+t)%t}function Ip(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Pp(n,t,e){return n!==t?(e-n)/(t-n):0}function dr(n,t,e){return(1-e)*n+e*t}function Lp(n,t,e,i){return dr(n,t,1-Math.exp(-e*i))}function Up(n,t=1){return t-Math.abs(rh(n,t*2)-t)}function Dp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function zp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Np(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Fp(n,t){return n+Math.random()*(t-n)}function Op(n){return n*(.5-Math.random())}function Bp(n){n!==void 0&&(lu=n);let t=lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(n){return n*fr}function Hp(n){return n*_r}function Vp(n){return(n&n-1)===0&&n!==0}function Gp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ms(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var He={DEG2RAD:fr,RAD2DEG:_r,generateUUID:Zi,clamp:Oe,euclideanModulo:rh,mapLinear:Ip,inverseLerp:Pp,lerp:dr,damp:Lp,pingpong:Up,smoothstep:Dp,smootherstep:zp,randInt:Np,randFloat:Fp,randFloatSpread:Op,seededRandom:Bp,degToRad:kp,radToDeg:Hp,isPowerOfTwo:Vp,ceilPowerOfTwo:Gp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:Xp,normalize:qe,denormalize:Ms},xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],y=s[4],_=s[7],w=s[2],S=s[5],T=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*g+a*y+l*S,r[6]=o*m+a*_+l*T,r[1]=c*x+h*v+u*w,r[4]=c*g+h*y+u*S,r[7]=c*m+h*_+u*T,r[2]=f*x+d*v+p*w,r[5]=f*g+d*y+p*S,r[8]=f*m+d*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new Jt;function Sf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yp(){let n=Vo("canvas");return n.style.display="block",n}var cu={};function hr(n){n in cu||(cu[n]=!0,console.warn(n))}function qp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Zp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $p(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(n.r=jn(n.r),n.g=jn(n.g),n.b=jn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(n.r=Es(n.r),n.g=Es(n.g),n.b=Es(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===xi?wa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hu=[.64,.33,.3,.6,.15,.06],uu=[.2126,.7152,.0722],fu=[.3127,.329],du=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[ks]:{primaries:hu,whitePoint:fu,transfer:wa,toXYZ:du,fromXYZ:pu,luminanceCoefficients:uu,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:hu,whitePoint:fu,transfer:de,toXYZ:du,fromXYZ:pu,luminanceCoefficients:uu,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}});var as,gc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=Vo("canvas")),as.width=t.width,as.height=t.height;let i=as.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(jn(e[i]/255)*255):e[i]=jn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jp=0,Qe=class n extends Mi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ki,s=ki,r=Ke,o=Hi,a=Rn,l=Qn,c=n.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Zi(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=ff;Qe.DEFAULT_ANISOTROPY=1;var we=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,w=(m+1)/2,S=(h+f)/4,T=(u+x)/4,A=(p+g)/4;return y>_&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=T/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=A/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=A/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends Mi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Qe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Go(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends xc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wo=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let w=Math.sqrt(y),S=Math.atan2(w,m*v);g=Math.sin(g*S)/w,a=Math.sin(a*S)/w}let _=a*v;if(l=l*g+f*_,c=c*g+d*_,h=h*g+p*_,u=u*g+x*_,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new F,mu=new Fn,ei=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),lo.subVectors(this.max,ir),ls.subVectors(t.a,ir),cs.subVectors(t.b,ir),hs.subVectors(t.c,ir),ui.subVectors(cs,ls),fi.subVectors(hs,cs),Ii.subVectors(ls,hs);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ii.z,Ii.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ii.z,0,-Ii.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ii.y,Ii.x,0];return!sl(e,ls,cs,hs,lo)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,ls,cs,hs,lo))?!1:(co.crossVectors(ui,fi),e=[co.x,co.y,co.z],sl(e,ls,cs,hs,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wn=[new F,new F,new F,new F,new F,new F,new F,new F],Tn=new F,ao=new ei,ls=new F,cs=new F,hs=new F,ui=new F,fi=new F,Ii=new F,ir=new F,lo=new F,co=new F,Pi=new F;function sl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Pi.fromArray(n,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),h=i.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var jp=new ei,sr=new F,rl=new F,bi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(sr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(rl)),this.expandByPoint(sr.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new F,ol=new F,ho=new F,di=new F,al=new F,uo=new F,ll=new F,Xo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ol.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),di.copy(this.origin).sub(ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ho),a=di.dot(this.direction),l=-di.dot(ho),c=di.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(ho,f),d}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);let i=Xn.dot(this.direction),s=Xn.dot(Xn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,i,s,r){al.subVectors(e,t),uo.subVectors(i,t),ll.crossVectors(al,uo);let o=this.direction.dot(ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);let l=a*this.direction.dot(uo.crossVectors(di,uo));if(l<0)return null;let c=a*this.direction.dot(al.cross(di));if(c<0||l+c>o)return null;let h=-a*di.dot(ll);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qp,t,t0)}lookAt(t,e,i){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),pi.crossVectors(i,rn),pi.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),pi.crossVectors(i,rn)),pi.normalize(),fo.crossVectors(rn,pi),s[0]=pi.x,s[4]=fo.x,s[8]=rn.x,s[1]=pi.y,s[5]=fo.y,s[9]=rn.y,s[2]=pi.z,s[6]=fo.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],y=i[7],_=i[11],w=i[15],S=s[0],T=s[4],A=s[8],M=s[12],b=s[1],E=s[5],C=s[9],L=s[13],z=s[2],B=s[6],N=s[10],Y=s[14],X=s[3],U=s[7],tt=s[11],et=s[15];return r[0]=o*S+a*b+l*z+c*X,r[4]=o*T+a*E+l*B+c*U,r[8]=o*A+a*C+l*N+c*tt,r[12]=o*M+a*L+l*Y+c*et,r[1]=h*S+u*b+f*z+d*X,r[5]=h*T+u*E+f*B+d*U,r[9]=h*A+u*C+f*N+d*tt,r[13]=h*M+u*L+f*Y+d*et,r[2]=p*S+x*b+g*z+m*X,r[6]=p*T+x*E+g*B+m*U,r[10]=p*A+x*C+g*N+m*tt,r[14]=p*M+x*L+g*Y+m*et,r[3]=v*S+y*b+_*z+w*X,r[7]=v*T+y*E+_*B+w*U,r[11]=v*A+y*C+_*N+w*tt,r[15]=v*M+y*L+_*Y+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,y=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,_=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,w=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,S=e*v+i*y+s*_+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=v*T,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*T,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*m+i*l*m)*T,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*T,t[4]=y*T,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*T,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=_*T,t[9]=(p*u*r-h*x*r-p*i*d+e*x*d+h*i*m-e*u*m)*T,t[10]=(o*x*r-p*a*r+p*i*c-e*x*c-o*i*m+e*a*m)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*T,t[12]=w*T,t[13]=(h*x*s-p*u*s+p*i*f-e*x*f-h*i*g+e*u*g)*T,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=l*c,y=l*h,_=l*u,w=i.x,S=i.y,T=i.z;return s[0]=(1-(x+m))*w,s[1]=(d+_)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+y)*T,s[9]=(g-v)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let c=1/r,h=1/o,u=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Jn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,p;if(a===Jn)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ho)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Jn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h,p,x;if(a===Jn)p=(o+r)*u,x=-2*u;else if(a===Ho)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},us=new F,En=new re,Qp=new F(0,0,0),t0=new F(1,1,1),pi=new F,fo=new F,rn=new F,gu=new re,xu=new Fn,gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},e0=0,vu=new F,fs=new Fn,Yn=new re,po=new F,rr=new F,n0=new F,i0=new Fn,yu=new F(1,0,0),_u=new F(0,1,0),Mu=new F(0,0,1),bu={type:"added"},s0={type:"removed"},ds={type:"childadded",child:null},cl={type:"childremoved",child:null},pe=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new gn,i=new Fn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Jt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?po.copy(t):po.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(rr,po,this.up):Yn.lookAt(po,rr,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(Yn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s0),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,n0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,i0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pe.DEFAULT_UP=new F(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new F,qn=new F,hl=new F,Zn=new F,ps=new F,ms=new F,Su=new F,ul=new F,fl=new F,dl=new F,pl=new we,ml=new we,gl=new we,Oi=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),qn.subVectors(i,e),hl.subVectors(t,e);let o=An.dot(An),a=An.dot(qn),l=An.dot(hl),c=qn.dot(qn),h=qn.dot(hl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(o,Zn.y),l.addScaledVector(a,Zn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,i),gl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(gl,r.z),o}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),qn.subVectors(t,e),An.cross(qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),An.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,i),ms.subVectors(r,i),ul.subVectors(t,i);let l=ps.dot(ul),c=ms.dot(ul);if(l<=0&&c<=0)return e.copy(i);fl.subVectors(t,s);let h=ps.dot(fl),u=ms.dot(fl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ps,o);dl.subVectors(t,r);let d=ps.dot(dl),p=ms.dot(dl);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ms,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Su.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Su,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},mo={h:0,s:0,l:0};function xl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=rh(t,1),e=Oe(e,0,1),i=Oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=xl(o,r,t+1/3),this.g=xl(o,r,t),this.b=xl(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=fe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){let i=wf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return ne.fromWorkingColorSpace(We.copy(this),t),Math.round(Oe(We.r*255,0,255))*65536+Math.round(Oe(We.g*255,0,255))*256+Math.round(Oe(We.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(We.copy(this),e);let i=We.r,s=We.g,r=We.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=fe){ne.fromWorkingColorSpace(We.copy(this),t);let e=We.r,i=We.g,s=We.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(mo);let i=dr(mi.h,mo.h,e),s=dr(mi.s,mo.s,e),r=dr(mi.l,mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Nt;Nt.NAMES=wf;var r0=0,On=class extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Zi(),this.name="",this.blending=ws,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Ul,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Ul&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ru&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ye=class extends On{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new F,go=new xt,Re=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ou,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ms(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ou&&(t.usage=this.usage),t}},Us=class extends Re{constructor(t,e,i){super(new Int8Array(t),e,i)}},Gi=class extends Re{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var qo=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zo=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}},o0=0,mn=new re,vl=new pe,gs=new F,on=new ei,or=new ei,Fe=new F,ee=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sf(t)?Zo:qo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,i){return mn.makeTranslation(t,e,i),this.applyMatrix4(mn),this}scale(t,e,i){return mn.makeScale(t,e,i),this.applyMatrix4(mn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(on.min,or.min),on.expandByPoint(Fe),Fe.addVectors(on.max,or.max),on.expandByPoint(Fe)):(on.expandByPoint(or.min),on.expandByPoint(or.max))}on.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fe.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(t,c),Fe.add(gs)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new F,l[A]=new F;let c=new F,h=new F,u=new F,f=new xt,d=new xt,p=new xt,x=new F,g=new F;function m(A,M,b){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(E),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(E),a[A].add(x),a[M].add(x),a[b].add(x),l[A].add(g),l[M].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,M=v.length;A<M;++A){let b=v[A],E=b.start,C=b.count;for(let L=E,z=E+C;L<z;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new F,_=new F,w=new F,S=new F;function T(A){w.fromBufferAttribute(s,A),S.copy(w);let M=a[A];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(S,M);let E=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,E)}for(let A=0,M=v.length;A<M;++A){let b=v[A],E=b.start,C=b.count;for(let L=E,z=E+C;L<z;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Re(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wu=new re,Li=new Xo,xo=new bi,Tu=new F,vo=new F,yo=new F,_o=new F,yl=new F,Mo=new F,Eu=new F,bo=new F,$t=class extends pe{constructor(t=new ee,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(yl.fromBufferAttribute(u,t),o?Mo.addScaledVector(yl,h):Mo.addScaledVector(yl.sub(e),h))}e.add(Mo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(xo.containsPoint(Li.origin)===!1&&(Li.intersectSphere(xo,Tu)===null||Li.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),Li.copy(t.ray).applyMatrix4(wu),!(i.boundingBox!==null&&Li.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=y;_<w;_+=3){let S=a.getX(_),T=a.getX(_+1),A=a.getX(_+2);s=So(this,m,t,i,c,h,u,S,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=So(this,o,t,i,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=y;_<w;_+=3){let S=_,T=_+1,A=_+2;s=So(this,m,t,i,c,h,u,S,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,y=g+1,_=g+2;s=So(this,o,t,i,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function a0(n,t,e,i,s,r,o,a){let l;if(t.side===Xe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===_i,a),l===null)return null;bo.copy(a),bo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:n}}function So(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,vo),n.getVertexPosition(l,yo),n.getVertexPosition(c,_o);let h=a0(n,t,e,i,vo,yo,_o,Eu);if(h){let u=new F;Oi.getBarycoord(Eu,vo,yo,_o,u),s&&(h.uv=Oi.getInterpolatedAttribute(s,a,l,c,u,new xt)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,a,l,c,u,new xt)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Oi.getNormal(vo,yo,_o,f.normal),h.face=f,h.barycoord=u}return h}var Ie=class n extends ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function p(x,g,m,v,y,_,w,S,T,A,M){let b=_/T,E=w/A,C=_/2,L=w/2,z=S/2,B=T+1,N=A+1,Y=0,X=0,U=new F;for(let tt=0;tt<N;tt++){let et=tt*E-L;for(let Q=0;Q<B;Q++){let vt=Q*b-C;U[x]=vt*v,U[g]=et*y,U[m]=z,c.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[m]=S>0?1:-1,h.push(U.x,U.y,U.z),u.push(Q/T),u.push(1-tt/A),Y+=1}}for(let tt=0;tt<A;tt++)for(let et=0;et<T;et++){let Q=f+et+B*tt,vt=f+et+B*(tt+1),q=f+(et+1)+B*(tt+1),Z=f+(et+1)+B*tt;l.push(Q,vt,Z),l.push(vt,q,Z),X+=6}a.addGroup(d,X,M),d+=X,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ds(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=Ds(n[e]);for(let s in i)t[s]=i[s]}return t}function l0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Tf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var c0={clone:Ds,merge:Ze},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends On{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=l0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},$o=class extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new F,Au=new xt,Ru=new xt,$e=class extends $o{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Au,Ru),e.subVectors(Ru,Au)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,vs=1,yc=class extends pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(xs,vs,t,e);s.layers=this.layers,this.add(s);let r=new $e(xs,vs,t,e);r.layers=this.layers,this.add(r);let o=new $e(xs,vs,t,e);o.layers=this.layers,this.add(o);let a=new $e(xs,vs,t,e);a.layers=this.layers,this.add(a);let l=new $e(xs,vs,t,e);l.layers=this.layers,this.add(l);let c=new $e(xs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ko=class extends Qe{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_c=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ko(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:vi});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Ke),new yc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},_l=new F,f0=new F,d0=new Jt,Kn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=_l.subVectors(i,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(_l),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||d0.getNormalMatrix(t),s=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new bi,wo=new F,Mr=class{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],v=s[13],y=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,g-d,_-m).normalize(),i[1].setComponents(l+r,f+c,g+d,_+m).normalize(),i[2].setComponents(l+o,f+h,g+p,_+v).normalize(),i[3].setComponents(l-o,f-h,g-p,_-v).normalize(),i[4].setComponents(l-a,f-u,g-x,_-y).normalize(),e===Jn)i[5].setComponents(l+a,f+u,g+x,_+y).normalize();else if(e===Ho)i[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ef(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function p0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Pe=class n extends ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let y=0;y<c;y++){let _=y*u-r;p.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let y=v+c*m,_=v+c*(m+1),w=v+1+c*(m+1),S=v+1+c*m;d.push(y,_,S),d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:v0,alphatest_fragment:y0,alphatest_pars_fragment:_0,aomap_fragment:M0,aomap_pars_fragment:b0,batching_pars_vertex:S0,batching_vertex:w0,begin_vertex:T0,beginnormal_vertex:E0,bsdfs:A0,iridescence_fragment:R0,bumpmap_pars_fragment:C0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:U0,color_fragment:D0,color_pars_fragment:z0,color_pars_vertex:N0,color_vertex:F0,common:O0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:k0,displacementmap_pars_vertex:H0,displacementmap_vertex:V0,emissivemap_fragment:G0,emissivemap_pars_fragment:W0,colorspace_fragment:X0,colorspace_pars_fragment:Y0,envmap_fragment:q0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:$0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:am,envmap_vertex:J0,fog_vertex:j0,fog_pars_vertex:Q0,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:_m,map_fragment:Mm,map_pars_fragment:bm,map_particle_fragment:Sm,map_particle_pars_fragment:wm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Im,morphtarget_vertex:Pm,normal_fragment_begin:Lm,normal_fragment_maps:Um,normal_pars_fragment:Dm,normal_pars_vertex:zm,normal_vertex:Nm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Hm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:Ym,dithering_pars_fragment:qm,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Jm,shadowmap_vertex:jm,shadowmask_pars_fragment:Qm,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:vg,cube_frag:yg,depth_vert:_g,depth_frag:Mg,distanceRGBA_vert:bg,distanceRGBA_frag:Sg,equirect_vert:wg,equirect_frag:Tg,linedashed_vert:Eg,linedashed_frag:Ag,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Ig,meshlambert_frag:Pg,meshmatcap_vert:Lg,meshmatcap_frag:Ug,meshnormal_vert:Dg,meshnormal_frag:zg,meshphong_vert:Ng,meshphong_frag:Fg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:kg,meshtoon_frag:Hg,points_vert:Vg,points_frag:Gg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:Yg,sprite_frag:qg},bt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Dn={basic:{uniforms:Ze([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ze([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ze([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ze([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ze([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ze([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ze([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ze([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ze([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ze([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ze([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ze([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ze([bt.lights,bt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Dn.physical={uniforms:Ze([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var To={r:0,b:0,g:0},Di=new gn,Zg=new re;function $g(n,t,e,i,s,r,o){let a=new Nt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=p(v);_===null?m(a,l):_&&_.isColor&&(m(_,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){let _=p(y);_&&(_.isCubeTexture||_.mapping===ba)?(h===void 0&&(h=new $t(new Ie(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ds(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(y.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(Di)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==de,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new $t(new Pe(2,2),new xn({name:"BackgroundMaterial",uniforms:Ds(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,y){v.getRGB(To,Tf(n)),i.buffers.color.setClear(To.r,To.g,To.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:x,addToRenderList:g}}function Kg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,E,C,L,z){let B=!1,N=u(L,C,E);r!==N&&(r=N,c(r.object)),B=d(b,L,C,z),B&&p(b,L,C,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(b,E,C,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,E,C){let L=C.wireframe===!0,z=i[b.id];z===void 0&&(z={},i[b.id]=z);let B=z[E.id];B===void 0&&(B={},z[E.id]=B);let N=B[L];return N===void 0&&(N=f(l()),B[L]=N),N}function f(b){let E=[],C=[],L=[];for(let z=0;z<e;z++)E[z]=0,C[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:L,object:b,attributes:{},index:null}}function d(b,E,C,L){let z=r.attributes,B=E.attributes,N=0,Y=C.getAttributes();for(let X in Y)if(Y[X].location>=0){let tt=z[X],et=B[X];if(et===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),tt===void 0||tt.attribute!==et||et&&tt.data!==et.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function p(b,E,C,L){let z={},B=E.attributes,N=0,Y=C.getAttributes();for(let X in Y)if(Y[X].location>=0){let tt=B[X];tt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));let et={};et.attribute=tt,tt&&tt.data&&(et.data=tt.data),z[X]=et,N++}r.attributes=z,r.attributesNum=N,r.index=L}function x(){let b=r.newAttributes;for(let E=0,C=b.length;E<C;E++)b[E]=0}function g(b){m(b,0)}function m(b,E){let C=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;C[b]=1,L[b]===0&&(n.enableVertexAttribArray(b),L[b]=1),z[b]!==E&&(n.vertexAttribDivisor(b,E),z[b]=E)}function v(){let b=r.newAttributes,E=r.enabledAttributes;for(let C=0,L=E.length;C<L;C++)E[C]!==b[C]&&(n.disableVertexAttribArray(C),E[C]=0)}function y(b,E,C,L,z,B,N){N===!0?n.vertexAttribIPointer(b,E,C,z,B):n.vertexAttribPointer(b,E,C,L,z,B)}function _(b,E,C,L){x();let z=L.attributes,B=C.getAttributes(),N=E.defaultAttributeValues;for(let Y in B){let X=B[Y];if(X.location>=0){let U=z[Y];if(U===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(U=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(U=b.instanceColor)),U!==void 0){let tt=U.normalized,et=U.itemSize,Q=t.get(U);if(Q===void 0)continue;let vt=Q.buffer,q=Q.type,Z=Q.bytesPerElement,ht=q===n.INT||q===n.UNSIGNED_INT||U.gpuType===Jc;if(U.isInterleavedBufferAttribute){let at=U.data,Rt=at.stride,Ct=U.offset;if(at.isInstancedInterleavedBuffer){for(let Dt=0;Dt<X.locationSize;Dt++)m(X.location+Dt,at.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)g(X.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let Dt=0;Dt<X.locationSize;Dt++)y(X.location+Dt,et/X.locationSize,q,tt,Rt*Z,(Ct+et/X.locationSize*Dt)*Z,ht)}else{if(U.isInstancedBufferAttribute){for(let at=0;at<X.locationSize;at++)m(X.location+at,U.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let at=0;at<X.locationSize;at++)g(X.location+at);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let at=0;at<X.locationSize;at++)y(X.location+at,et/X.locationSize,q,tt,et*Z,et/X.locationSize*at*Z,ht)}}else if(N!==void 0){let tt=N[Y];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(X.location,tt);break;case 3:n.vertexAttrib3fv(X.location,tt);break;case 4:n.vertexAttrib4fv(X.location,tt);break;default:n.vertexAttrib1fv(X.location,tt)}}}}v()}function w(){A();for(let b in i){let E=i[b];for(let C in E){let L=E[C];for(let z in L)h(L[z].object),delete L[z];delete E[C]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let E=i[b.id];for(let C in E){let L=E[C];for(let z in L)h(L[z].object),delete L[z];delete E[C]}delete i[b.id]}function T(b){for(let E in i){let C=i[E];if(C[b.id]===void 0)continue;let L=C[b.id];for(let z in L)h(L[z].object),delete L[z];delete C[b.id]}}function A(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Jg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Rn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Qn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!A)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:S}}function Qg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Kn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,y=v*4,_=m.clippingState||null;l.value=_,_=h(p,f,y,d);for(let w=0;w!==y;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function tx(n){let t=new WeakMap;function e(o,a){return a===xr?o.mapping=Cs:a===Hl&&(o.mapping=Is),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xr||a===Hl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _c(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Jo=class extends $o{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bs=4,Cu=[.125,.215,.35,.446,.526,.582],Bi=20,Ml=new Jo,Iu=new Nt,bl=null,Sl=0,wl=0,Tl=!1,Ni=(1+Math.sqrt(5))/2,ys=1/Ni,Pu=[new F(-Ni,ys,0),new F(Ni,ys,0),new F(-ys,0,Ni),new F(ys,0,Ni),new F(0,Ni,-ys),new F(0,Ni,ys),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],jo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bl,Sl,wl),this._renderer.xr.enabled=Tl,t.scissorTest=!1,Eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:Cr,format:Rn,colorSpace:ks,depthBuffer:!1},s=Lu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ex(r)),this._blurMaterial=nx(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Ml)}_sceneToCubeUV(t,e,i,s){let a=new $e(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Iu),h.toneMapping=yi,h.autoClear=!1;let d=new ye({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),p=new $t(new Ie,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Iu),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;Eo(s,v*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Cs||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Eo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ml)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pu[(s-r-1)%Pu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bi-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Bi;g>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);let m=[],v=0;for(let T=0;T<Bi;++T){let A=T/x,M=Math.exp(-A*A/2);m.push(M),T===0?v+=M:T<g&&(v+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;let _=this._sizeLods[s],w=3*_*(s>y-bs?s-y+bs:0),S=4*(this._cubeSize-_);Eo(e,w,S,3*_,2*_),l.setRenderTarget(e),l.render(u,Ml)}};function ex(n){let t=[],e=[],i=[],s=n,r=n-bs+1+Cu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-bs?l=Cu[o-n+bs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*d),y=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,A=S>2?0:-1,M=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];v.set(M,x*p*S),y.set(f,g*p*S);let b=[S,S,S,S,S,S];_.set(b,m*p*S)}let w=new ee;w.setAttribute("position",new Re(v,x)),w.setAttribute("uv",new Re(y,g)),w.setAttribute("faceIndex",new Re(_,m)),t.push(w),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Lu(n,t,e){let i=new ti(n,t,e);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Eo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function nx(n,t,e){let i=new Float32Array(Bi),s=new F(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Uu(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Du(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function ix(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===xr||l===Hl,h=l===Cs||l===Is;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new jo(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new jo(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function sx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function rx(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let w=v[y+0],S=v[y+1],T=v[y+2];f.push(w,S,S,T,T,w)}}else if(p!==void 0){let v=p.array;x=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let w=y+0,S=y+1,T=y+2;f.push(w,S,S,T,T,w)}}else return;let g=new(Sf(f)?Zo:qo)(f,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ox(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(f,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*x[v];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ax(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function lx(n,t,e){let i=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*w*4*u),T=new Wo(S,_,w,u);T.type=zn,T.needsUpdate=!0;let A=y*4;for(let b=0;b<u;b++){let E=g[b],C=m[b],L=v[b],z=_*w*4*b;for(let B=0;B<E.count;B++){let N=B*A;d===!0&&(s.fromBufferAttribute(E,B),S[z+N+0]=s.x,S[z+N+1]=s.y,S[z+N+2]=s.z,S[z+N+3]=0),p===!0&&(s.fromBufferAttribute(C,B),S[z+N+4]=s.x,S[z+N+5]=s.y,S[z+N+6]=s.z,S[z+N+7]=0),x===!0&&(s.fromBufferAttribute(L,B),S[z+N+8]=s.x,S[z+N+9]=s.y,S[z+N+10]=s.z,S[z+N+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new xt(_,w)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function cx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Qo=class extends Qe{constructor(t,e,i,s,r,o,a,l,c,h=Ts){if(h!==Ts&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ts&&(i=Vi),i===void 0&&h===Ls&&(i=Ps),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Af=new Qe,zu=new Qo(1,1),Rf=new Wo,Cf=new vc,If=new Ko,Nu=[],Fu=[],Ou=new Float32Array(16),Bu=new Float32Array(9),ku=new Float32Array(4);function Hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Nu[s];if(r===void 0&&(r=new Float32Array(s),Nu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ta(n,t){let e=Fu[t];e===void 0&&(e=new Int32Array(t),Fu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function px(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,i))return;ku.set(i),n.uniformMatrix2fv(this.addr,!1,ku),Ue(e,i)}}function mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,i))return;Bu.set(i),n.uniformMatrix3fv(this.addr,!1,Bu),Ue(e,i)}}function gx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,i))return;Ou.set(i),n.uniformMatrix4fv(this.addr,!1,Ou),Ue(e,i)}}function xx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function Mx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function Tx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zu.compareFunction=bf,r=zu):r=Af,e.setTexture2D(t||r,s)}function Ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cf,s)}function Ax(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||If,s)}function Rx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Rf,s)}function Cx(n){switch(n){case 5126:return hx;case 35664:return ux;case 35665:return fx;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return vx;case 35668:case 35672:return yx;case 35669:case 35673:return _x;case 5125:return Mx;case 36294:return bx;case 36295:return Sx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}function Ix(n,t){n.uniform1fv(this.addr,t)}function Px(n,t){let e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function Lx(n,t){let e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function Ux(n,t){let e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function Dx(n,t){let e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zx(n,t){let e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Nx(n,t){let e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fx(n,t){n.uniform1iv(this.addr,t)}function Ox(n,t){n.uniform2iv(this.addr,t)}function Bx(n,t){n.uniform3iv(this.addr,t)}function kx(n,t){n.uniform4iv(this.addr,t)}function Hx(n,t){n.uniform1uiv(this.addr,t)}function Vx(n,t){n.uniform2uiv(this.addr,t)}function Gx(n,t){n.uniform3uiv(this.addr,t)}function Wx(n,t){n.uniform4uiv(this.addr,t)}function Xx(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Af,r[o])}function Yx(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cf,r[o])}function qx(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||If,r[o])}function Zx(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rf,r[o])}function $x(n){switch(n){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Ux;case 35674:return Dx;case 35675:return zx;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return kx;case 5125:return Hx;case 36294:return Vx;case 36295:return Gx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Zx}}var Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cx(e.type)}},bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}},Sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},El=/(\w+)(\])?(\[|\.)?/g;function Hu(n,t){n.seq.push(t),n.map[t.id]=t}function Kx(n,t,e){let i=n.name,s=i.length;for(El.lastIndex=0;;){let r=El.exec(i),o=El.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hu(e,c===void 0?new Mc(a,n,t):new bc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Sc(a),Hu(e,u)),e=u}}}var As=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Kx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Vu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Jx=37297,jx=0;function Qx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Gu=new Jt;function t1(n){ne._getMatrix(Gu,ne.workingColorSpace,n);let t=`mat3( ${Gu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case wa:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Wu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Qx(n.getShaderSource(t),o)}else return s}function e1(n,t){let e=t1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n1(n,t){let e;switch(t){case fp:e="Linear";break;case dp:e="Reinhard";break;case pp:e="Cineon";break;case mp:e="ACESFilmic";break;case xp:e="AgX";break;case vp:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ao=new F;function i1(){ne.getLuminanceCoefficients(Ao);let n=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function r1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function o1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ur(n){return n!==""}function Xu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(n){return n.replace(a1,c1)}var l1=new Map;function c1(n,t){let e=jt[t];if(e===void 0){let i=l1.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wc(e)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(n){return n.replace(h1,u1)}function u1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function f1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_a?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function d1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cs:case Is:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function m1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ma:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case up:t="ENVMAP_BLENDING_ADD";break}return t}function g1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function x1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=f1(e),c=d1(e),h=p1(e),u=m1(e),f=g1(e),d=s1(e),p=r1(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ur).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ur).join(`
`),m.length>0&&(m+=`
`)):(g=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),m=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?jt.tonemapping_pars_fragment:"",e.toneMapping!==yi?n1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,e1("linearToOutputTexel",e.outputColorSpace),i1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=wc(o),o=Xu(o,e),o=Yu(o,e),a=wc(a),a=Xu(a,e),a=Yu(a,e),o=qu(o),a=qu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+g+o,_=v+m+a,w=Vu(s,s.VERTEX_SHADER,y),S=Vu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(E){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(w).trim(),z=s.getShaderInfoLog(S).trim(),B=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,S);else{let Y=Wu(s,w,"vertex"),X=Wu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+Y+`
`+X)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(L===""||z==="")&&(N=!1);N&&(E.diagnostics={runnable:B,programLog:C,vertexShader:{log:L,prefix:g},fragmentShader:{log:z,prefix:m}})}s.deleteShader(w),s.deleteShader(S),A=new As(s,x),M=o1(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Jx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var v1=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ec(t),e.set(t,i)),i}},Ec=class{constructor(t){this.id=v1++,this.code=t,this.usedTimes=0}};function y1(n,t,e,i,s,r,o){let a=new Yo,l=new Tc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,E,C,L){let z=C.fog,B=L.geometry,N=M.isMeshStandardMaterial?C.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||N),X=Y&&Y.mapping===ba?Y.image.height:null,U=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,et=tt!==void 0?tt.length:0,Q=0;B.morphAttributes.position!==void 0&&(Q=1),B.morphAttributes.normal!==void 0&&(Q=2),B.morphAttributes.color!==void 0&&(Q=3);let vt,q,Z,ht;if(U){let ie=Dn[U];vt=ie.vertexShader,q=ie.fragmentShader}else vt=M.vertexShader,q=M.fragmentShader,l.update(M),Z=l.getVertexShaderID(M),ht=l.getFragmentShaderID(M);let at=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Ct=L.isInstancedMesh===!0,Dt=L.isBatchedMesh===!0,Yt=!!M.map,K=!!M.matcap,ct=!!Y,D=!!M.aoMap,_t=!!M.lightMap,lt=!!M.bumpMap,yt=!!M.normalMap,ut=!!M.displacementMap,Ht=!!M.emissiveMap,wt=!!M.metalnessMap,P=!!M.roughnessMap,R=M.anisotropy>0,W=M.clearcoat>0,nt=M.dispersion>0,rt=M.iridescence>0,it=M.sheen>0,Pt=M.transmission>0,H=R&&!!M.anisotropyMap,O=W&&!!M.clearcoatMap,Lt=W&&!!M.clearcoatNormalMap,ot=W&&!!M.clearcoatRoughnessMap,dt=rt&&!!M.iridescenceMap,zt=rt&&!!M.iridescenceThicknessMap,Ut=it&&!!M.sheenColorMap,pt=it&&!!M.sheenRoughnessMap,Xt=!!M.specularMap,kt=!!M.specularColorMap,Qt=!!M.specularIntensityMap,k=Pt&&!!M.transmissionMap,mt=Pt&&!!M.thicknessMap,j=!!M.gradientMap,st=!!M.alphaMap,Tt=M.alphaTest>0,ft=!!M.alphaHash,qt=!!M.extensions,ue=yi;M.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ue=n.toneMapping);let Ae={shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:vt,fragmentShader:q,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:ht,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Dt,batchingColor:Dt&&L._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&L.instanceColor!==null,instancingMorph:Ct&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ks,alphaToCoverage:!!M.alphaToCoverage,map:Yt,matcap:K,envMap:ct,envMapMode:ct&&Y.mapping,envMapCubeUVHeight:X,aoMap:D,lightMap:_t,bumpMap:lt,normalMap:yt,displacementMap:f&&ut,emissiveMap:Ht,normalMapObjectSpace:yt&&M.normalMapType===bp,normalMapTangentSpace:yt&&M.normalMapType===Sa,metalnessMap:wt,roughnessMap:P,anisotropy:R,anisotropyMap:H,clearcoat:W,clearcoatMap:O,clearcoatNormalMap:Lt,clearcoatRoughnessMap:ot,dispersion:nt,iridescence:rt,iridescenceMap:dt,iridescenceThicknessMap:zt,sheen:it,sheenColorMap:Ut,sheenRoughnessMap:pt,specularMap:Xt,specularColorMap:kt,specularIntensityMap:Qt,transmission:Pt,transmissionMap:k,thicknessMap:mt,gradientMap:j,opaque:M.transparent===!1&&M.blending===ws&&M.alphaToCoverage===!1,alphaMap:st,alphaTest:Tt,alphaHash:ft,combine:M.combine,mapUv:Yt&&x(M.map.channel),aoMapUv:D&&x(M.aoMap.channel),lightMapUv:_t&&x(M.lightMap.channel),bumpMapUv:lt&&x(M.bumpMap.channel),normalMapUv:yt&&x(M.normalMap.channel),displacementMapUv:ut&&x(M.displacementMap.channel),emissiveMapUv:Ht&&x(M.emissiveMap.channel),metalnessMapUv:wt&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:H&&x(M.anisotropyMap.channel),clearcoatMapUv:O&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(M.sheenRoughnessMap.channel),specularMapUv:Xt&&x(M.specularMap.channel),specularColorMapUv:kt&&x(M.specularColorMap.channel),specularIntensityMapUv:Qt&&x(M.specularIntensityMap.channel),transmissionMapUv:k&&x(M.transmissionMap.channel),thicknessMapUv:mt&&x(M.thicknessMap.channel),alphaMapUv:st&&x(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(yt||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Yt||st),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:Yt&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===de,decodeVideoTextureEmissive:Ht&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===de,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ge,flipSided:M.side===Xe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&M.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)b.push(E),b.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=p[M.type],E;if(b){let C=Dn[b];E=c0.clone(C.uniforms)}else E=M.uniforms;return E}function w(M,b){let E;for(let C=0,L=h.length;C<L;C++){let z=h[C];if(z.cacheKey===b){E=z,++E.usedTimes;break}}return E===void 0&&(E=new x1(n,b,M,r),h.push(E)),E}function S(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function _1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function M1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $u(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ku(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||M1),i.length>1&&i.sort(f||$u),s.length>1&&s.sort(f||$u)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function b1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ku,n.set(i,[o])):s>=r.length?(o=new Ku,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function S1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Nt};break;case"SpotLight":e={position:new F,direction:new F,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function w1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var T1=0;function E1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function A1(n){let t=new S1,e=w1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new re,o=new re;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,y=0,_=0,w=0,S=0,T=0;c.sort(E1);for(let M=0,b=c.length;M<b;M++){let E=c[M],C=E.color,L=E.intensity,z=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=C.r*L,u+=C.g*L,f+=C.b*L;else if(E.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(E.sh.coefficients[N],L);T++}else if(E.isDirectionalLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Y=E.shadow,X=e.get(E);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=E.shadow.matrix,v++}i.directional[d]=N,d++}else if(E.isSpotLight){let N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(C).multiplyScalar(L),N.distance=z,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,i.spot[x]=N;let Y=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,Y.updateMatrices(E),E.castShadow&&S++),i.spotLightMatrix[x]=Y.matrix,E.castShadow){let X=e.get(E);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=B,_++}x++}else if(E.isRectAreaLight){let N=t.get(E);N.color.copy(C).multiplyScalar(L),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=N,g++}else if(E.isPointLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let Y=E.shadow,X=e.get(E);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,i.pointShadow[p]=X,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=E.shadow.matrix,y++}i.point[p]=N,p++}else if(E.isHemisphereLight){let N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(L),N.groundColor.copy(E.groundColor).multiplyScalar(L),i.hemi[m]=N,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==w||A.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+w-S,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,A.directionalLength=d,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=w,A.numLightProbes=T,i.version=T1++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let y=c[m];if(y.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Ju(n){let t=new A1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function R1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ju(n),t.set(s,[a])):r>=o.length?(a=new Ju(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ac=class extends On{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends On{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`;function P1(n,t,e){let i=new Mr,s=new xt,r=new xt,o=new we,a=new Ac({depthPacking:Mp}),l=new Rc,c={},h=e.maxTextureSize,u={[_i]:Xe,[Xe]:_i,[ge]:ge},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:C1,fragmentShader:I1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ee;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let m=this.type;this.render=function(S,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(vi),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=m!==$n&&this.type===$n,z=m===$n&&this.type!==$n;for(let B=0,N=S.length;B<N;B++){let Y=S[B],X=Y.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let U=X.getFrameExtents();if(s.multiply(U),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,X.mapSize.y=r.y)),X.map===null||L===!0||z===!0){let et=this.type!==$n?{minFilter:an,magFilter:an}:{};X.map!==null&&X.map.dispose(),X.map=new ti(s.x,s.y,et),X.map.texture.name=Y.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let tt=X.getViewportCount();for(let et=0;et<tt;et++){let Q=X.getViewport(et);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),C.viewport(o),X.updateMatrices(Y,et),i=X.getFrustum(),_(T,A,X.camera,Y,this.type)}X.isPointLightShadow!==!0&&this.type===$n&&v(X,A),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,E)};function v(S,T){let A=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ti(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,A,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,A,d,x,null)}function y(S,T,A,M){let b=null,E=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)b=E;else if(b=A.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let C=b.uuid,L=T.uuid,z=c[C];z===void 0&&(z={},c[C]=z);let B=z[L];B===void 0&&(B=b.clone(),z[L]=B,T.addEventListener("dispose",w)),b=B}if(b.visible=T.visible,b.wireframe=T.wireframe,M===$n?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=n.properties.get(b);C.light=A}return b}function _(S,T,A,M,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===$n)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let L=t.update(S),z=S.material;if(Array.isArray(z)){let B=L.groups;for(let N=0,Y=B.length;N<Y;N++){let X=B[N],U=z[X.materialIndex];if(U&&U.visible){let tt=y(S,U,M,b);S.onBeforeShadow(n,S,T,A,L,tt,X),n.renderBufferDirect(A,null,L,tt,S,X),S.onAfterShadow(n,S,T,A,L,tt,X)}}}else if(z.visible){let B=y(S,z,M,b);S.onBeforeShadow(n,S,T,A,L,B,null),n.renderBufferDirect(A,null,L,B,S,null),S.onAfterShadow(n,S,T,A,L,B,null)}}let C=S.children;for(let L=0,z=C.length;L<z;L++)_(C[L],T,A,M,b)}function w(S){S.target.removeEventListener("dispose",w);for(let A in c){let M=c[A],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var L1={[Dl]:zl,[Nl]:Bl,[Fl]:kl,[Rs]:Ol,[zl]:Dl,[Bl]:Nl,[kl]:Fl,[Ol]:Rs};function U1(n,t){function e(){let k=!1,mt=new we,j=null,st=new we(0,0,0,0);return{setMask:function(Tt){j!==Tt&&!k&&(n.colorMask(Tt,Tt,Tt,Tt),j=Tt)},setLocked:function(Tt){k=Tt},setClear:function(Tt,ft,qt,ue,Ae){Ae===!0&&(Tt*=ue,ft*=ue,qt*=ue),mt.set(Tt,ft,qt,ue),st.equals(mt)===!1&&(n.clearColor(Tt,ft,qt,ue),st.copy(mt))},reset:function(){k=!1,j=null,st.set(-1,0,0,0)}}}function i(){let k=!1,mt=!1,j=null,st=null,Tt=null;return{setReversed:function(ft){if(mt!==ft){let qt=t.get("EXT_clip_control");mt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let ue=Tt;Tt=null,this.setClear(ue)}mt=ft},getReversed:function(){return mt},setTest:function(ft){ft?at(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(ft){j!==ft&&!k&&(n.depthMask(ft),j=ft)},setFunc:function(ft){if(mt&&(ft=L1[ft]),st!==ft){switch(ft){case Dl:n.depthFunc(n.NEVER);break;case zl:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}st=ft}},setLocked:function(ft){k=ft},setClear:function(ft){Tt!==ft&&(mt&&(ft=1-ft),n.clearDepth(ft),Tt=ft)},reset:function(){k=!1,j=null,st=null,Tt=null,mt=!1}}}function s(){let k=!1,mt=null,j=null,st=null,Tt=null,ft=null,qt=null,ue=null,Ae=null;return{setTest:function(ie){k||(ie?at(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(ie){mt!==ie&&!k&&(n.stencilMask(ie),mt=ie)},setFunc:function(ie,Je,fn){(j!==ie||st!==Je||Tt!==fn)&&(n.stencilFunc(ie,Je,fn),j=ie,st=Je,Tt=fn)},setOp:function(ie,Je,fn){(ft!==ie||qt!==Je||ue!==fn)&&(n.stencilOp(ie,Je,fn),ft=ie,qt=Je,ue=fn)},setLocked:function(ie){k=ie},setClear:function(ie){Ae!==ie&&(n.clearStencil(ie),Ae=ie)},reset:function(){k=!1,mt=null,j=null,st=null,Tt=null,ft=null,qt=null,ue=null,Ae=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,y=null,_=null,w=null,S=null,T=new Nt(0,0,0),A=0,M=!1,b=null,E=null,C=null,L=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Y=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),N=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),N=Y>=2);let U=null,tt={},et=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),vt=new we().fromArray(et),q=new we().fromArray(Q);function Z(k,mt,j,st){let Tt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(k,ft),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<j;qt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,st,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(mt+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return ft}let ht={};ht[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(Rs),lt(!1),yt(jh),at(n.CULL_FACE),D(vi);function at(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function Rt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Ct(k,mt){return u[k]!==mt?(n.bindFramebuffer(k,mt),u[k]=mt,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=mt),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function Dt(k,mt){let j=d,st=!1;if(k){j=f.get(mt),j===void 0&&(j=[],f.set(mt,j));let Tt=k.textures;if(j.length!==Tt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,qt=Tt.length;ft<qt;ft++)j[ft]=n.COLOR_ATTACHMENT0+ft;j.length=Tt.length,st=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,st=!0);st&&n.drawBuffers(j)}function Yt(k){return p!==k?(n.useProgram(k),p=k,!0):!1}let K={[Fi]:n.FUNC_ADD,[qd]:n.FUNC_SUBTRACT,[Zd]:n.FUNC_REVERSE_SUBTRACT};K[$d]=n.MIN,K[Kd]=n.MAX;let ct={[Jd]:n.ZERO,[jd]:n.ONE,[Qd]:n.SRC_COLOR,[Ll]:n.SRC_ALPHA,[rp]:n.SRC_ALPHA_SATURATE,[ip]:n.DST_COLOR,[ep]:n.DST_ALPHA,[tp]:n.ONE_MINUS_SRC_COLOR,[Ul]:n.ONE_MINUS_SRC_ALPHA,[sp]:n.ONE_MINUS_DST_COLOR,[np]:n.ONE_MINUS_DST_ALPHA,[op]:n.CONSTANT_COLOR,[ap]:n.ONE_MINUS_CONSTANT_COLOR,[lp]:n.CONSTANT_ALPHA,[cp]:n.ONE_MINUS_CONSTANT_ALPHA};function D(k,mt,j,st,Tt,ft,qt,ue,Ae,ie){if(k===vi){x===!0&&(Rt(n.BLEND),x=!1);return}if(x===!1&&(at(n.BLEND),x=!0),k!==Yd){if(k!==g||ie!==M){if((m!==Fi||_!==Fi)&&(n.blendEquation(n.FUNC_ADD),m=Fi,_=Fi),ie)switch(k){case ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qh:n.blendFunc(n.ONE,n.ONE);break;case tu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case tu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,w=null,S=null,T.set(0,0,0),A=0,g=k,M=ie}return}Tt=Tt||mt,ft=ft||j,qt=qt||st,(mt!==m||Tt!==_)&&(n.blendEquationSeparate(K[mt],K[Tt]),m=mt,_=Tt),(j!==v||st!==y||ft!==w||qt!==S)&&(n.blendFuncSeparate(ct[j],ct[st],ct[ft],ct[qt]),v=j,y=st,w=ft,S=qt),(ue.equals(T)===!1||Ae!==A)&&(n.blendColor(ue.r,ue.g,ue.b,Ae),T.copy(ue),A=Ae),g=k,M=!1}function _t(k,mt){k.side===ge?Rt(n.CULL_FACE):at(n.CULL_FACE);let j=k.side===Xe;mt&&(j=!j),lt(j),k.blending===ws&&k.transparent===!1?D(vi):D(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let st=k.stencilWrite;a.setTest(st),st&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ht(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(k){b!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),b=k)}function yt(k){k!==Gd?(at(n.CULL_FACE),k!==E&&(k===jh?n.cullFace(n.BACK):k===Wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),E=k}function ut(k){k!==C&&(N&&n.lineWidth(k),C=k)}function Ht(k,mt,j){k?(at(n.POLYGON_OFFSET_FILL),(L!==mt||z!==j)&&(n.polygonOffset(mt,j),L=mt,z=j)):Rt(n.POLYGON_OFFSET_FILL)}function wt(k){k?at(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function P(k){k===void 0&&(k=n.TEXTURE0+B-1),U!==k&&(n.activeTexture(k),U=k)}function R(k,mt,j){j===void 0&&(U===null?j=n.TEXTURE0+B-1:j=U);let st=tt[j];st===void 0&&(st={type:void 0,texture:void 0},tt[j]=st),(st.type!==k||st.texture!==mt)&&(U!==j&&(n.activeTexture(j),U=j),n.bindTexture(k,mt||ht[k]),st.type=k,st.texture=mt)}function W(){let k=tt[U];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function O(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(k){vt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),vt.copy(k))}function pt(k){q.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),q.copy(k))}function Xt(k,mt){let j=c.get(mt);j===void 0&&(j=new WeakMap,c.set(mt,j));let st=j.get(k);st===void 0&&(st=n.getUniformBlockIndex(mt,k.name),j.set(k,st))}function kt(k,mt){let st=c.get(mt).get(k);l.get(mt)!==st&&(n.uniformBlockBinding(mt,st,k.__bindingPointIndex),l.set(mt,st))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},U=null,tt={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,y=null,_=null,w=null,S=null,T=new Nt(0,0,0),A=0,M=!1,b=null,E=null,C=null,L=null,z=null,vt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Rt,bindFramebuffer:Ct,drawBuffers:Dt,useProgram:Yt,setBlending:D,setMaterial:_t,setFlipSided:lt,setCullFace:yt,setLineWidth:ut,setPolygonOffset:Ht,setScissorTest:wt,activeTexture:P,bindTexture:R,unbindTexture:W,compressedTexImage2D:nt,compressedTexImage3D:rt,texImage2D:dt,texImage3D:zt,updateUBOMapping:Xt,uniformBlockBinding:kt,texStorage2D:Lt,texStorage3D:ot,texSubImage2D:it,texSubImage3D:Pt,compressedTexSubImage2D:H,compressedTexSubImage3D:O,scissor:Ut,viewport:pt,reset:Qt}}function ju(n,t,e,i){let s=D1(i);switch(e){case gf:return n*t;case vf:return n*t;case yf:return n*t*2;case th:return n*t/s.components*s.byteLength;case eh:return n*t/s.components*s.byteLength;case _f:return n*t*2/s.components*s.byteLength;case nh:return n*t*2/s.components*s.byteLength;case xf:return n*t*3/s.components*s.byteLength;case Rn:return n*t*4/s.components*s.byteLength;case ih:return n*t*4/s.components*s.byteLength;case zo:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:case Yl:return Math.max(n,16)*Math.max(t,8)/4;case Gl:case Xl:return Math.max(n,8)*Math.max(t,8)/2;case ql:case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bo:case hc:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Mf:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case dc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D1(n){switch(n){case Qn:case df:return{byteLength:1,components:1};case yr:case pf:case Cr:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case Vi:case Jc:case zn:return{byteLength:4,components:1};case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function z1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,R){return d?new OffscreenCanvas(P,R):Vo("canvas")}function x(P,R,W){let nt=1,rt=wt(P);if((rt.width>W||rt.height>W)&&(nt=W/Math.max(rt.width,rt.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let it=Math.floor(nt*rt.width),Pt=Math.floor(nt*rt.height);u===void 0&&(u=p(it,Pt));let H=R?p(it,Pt):u;return H.width=it,H.height=Pt,H.getContext("2d").drawImage(P,0,0,it,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+it+"x"+Pt+")."),H}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,R,W,nt,rt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let it=R;if(R===n.RED&&(W===n.FLOAT&&(it=n.R32F),W===n.HALF_FLOAT&&(it=n.R16F),W===n.UNSIGNED_BYTE&&(it=n.R8)),R===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(it=n.R8UI),W===n.UNSIGNED_SHORT&&(it=n.R16UI),W===n.UNSIGNED_INT&&(it=n.R32UI),W===n.BYTE&&(it=n.R8I),W===n.SHORT&&(it=n.R16I),W===n.INT&&(it=n.R32I)),R===n.RG&&(W===n.FLOAT&&(it=n.RG32F),W===n.HALF_FLOAT&&(it=n.RG16F),W===n.UNSIGNED_BYTE&&(it=n.RG8)),R===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(it=n.RG8UI),W===n.UNSIGNED_SHORT&&(it=n.RG16UI),W===n.UNSIGNED_INT&&(it=n.RG32UI),W===n.BYTE&&(it=n.RG8I),W===n.SHORT&&(it=n.RG16I),W===n.INT&&(it=n.RG32I)),R===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(it=n.RGB8UI),W===n.UNSIGNED_SHORT&&(it=n.RGB16UI),W===n.UNSIGNED_INT&&(it=n.RGB32UI),W===n.BYTE&&(it=n.RGB8I),W===n.SHORT&&(it=n.RGB16I),W===n.INT&&(it=n.RGB32I)),R===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),W===n.UNSIGNED_INT&&(it=n.RGBA32UI),W===n.BYTE&&(it=n.RGBA8I),W===n.SHORT&&(it=n.RGBA16I),W===n.INT&&(it=n.RGBA32I)),R===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),R===n.RGBA){let Pt=rt?wa:ne.getTransfer(nt);W===n.FLOAT&&(it=n.RGBA32F),W===n.HALF_FLOAT&&(it=n.RGBA16F),W===n.UNSIGNED_BYTE&&(it=Pt===de?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(P,R){let W;return P?R===null||R===Vi||R===Ps?W=n.DEPTH24_STENCIL8:R===zn?W=n.DEPTH32F_STENCIL8:R===yr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Vi||R===Ps?W=n.DEPTH_COMPONENT24:R===zn?W=n.DEPTH_COMPONENT32F:R===yr&&(W=n.DEPTH_COMPONENT16),W}function w(P,R){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==Ke?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function S(P){let R=P.target;R.removeEventListener("dispose",S),A(R),R.isVideoTexture&&h.delete(R)}function T(P){let R=P.target;R.removeEventListener("dispose",T),b(R)}function A(P){let R=i.get(P);if(R.__webglInit===void 0)return;let W=P.source,nt=f.get(W);if(nt){let rt=nt[R.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(P),Object.keys(nt).length===0&&f.delete(W)}i.remove(P)}function M(P){let R=i.get(P);n.deleteTexture(R.__webglTexture);let W=P.source,nt=f.get(W);delete nt[R.__cacheKey],o.memory.textures--}function b(P){let R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let rt=0;rt<R.__webglFramebuffer[nt].length;rt++)n.deleteFramebuffer(R.__webglFramebuffer[nt][rt]);else n.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)n.deleteFramebuffer(R.__webglFramebuffer[nt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let W=P.textures;for(let nt=0,rt=W.length;nt<rt;nt++){let it=i.get(W[nt]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove(W[nt])}i.remove(P)}let E=0;function C(){E=0}function L(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function z(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function B(P,R){let W=i.get(P);if(P.isVideoTexture&&ut(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){let nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,P,R);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+R)}function N(P,R){let W=i.get(P);if(P.version>0&&W.__version!==P.version){q(W,P,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+R)}function Y(P,R){let W=i.get(P);if(P.version>0&&W.__version!==P.version){q(W,P,R);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+R)}function X(P,R){let W=i.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+R)}let U={[vr]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[Vl]:n.MIRRORED_REPEAT},tt={[an]:n.NEAREST,[yp]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[Ke]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},et={[Sp]:n.NEVER,[Cp]:n.ALWAYS,[wp]:n.LESS,[bf]:n.LEQUAL,[Tp]:n.EQUAL,[Rp]:n.GEQUAL,[Ep]:n.GREATER,[Ap]:n.NOTEQUAL};function Q(P,R){if(R.type===zn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ke||R.magFilter===Qa||R.magFilter===oo||R.magFilter===Hi||R.minFilter===Ke||R.minFilter===Qa||R.minFilter===oo||R.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,U[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,U[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,U[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,tt[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,tt[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,et[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===an||R.minFilter!==oo&&R.minFilter!==Hi||R.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function vt(P,R){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",S));let nt=R.source,rt=f.get(nt);rt===void 0&&(rt={},f.set(nt,rt));let it=z(R);if(it!==P.__cacheKey){rt[it]===void 0&&(rt[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),rt[it].usedTimes++;let Pt=rt[P.__cacheKey];Pt!==void 0&&(rt[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&M(R)),P.__cacheKey=it,P.__webglTexture=rt[it].texture}return W}function q(P,R,W){let nt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(nt=n.TEXTURE_3D);let rt=vt(P,R),it=R.source;e.bindTexture(nt,P.__webglTexture,n.TEXTURE0+W);let Pt=i.get(it);if(it.version!==Pt.__version||rt===!0){e.activeTexture(n.TEXTURE0+W);let H=ne.getPrimaries(ne.workingColorSpace),O=R.colorSpace===xi?null:ne.getPrimaries(R.colorSpace),Lt=R.colorSpace===xi||H===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ot=x(R.image,!1,s.maxTextureSize);ot=Ht(R,ot);let dt=r.convert(R.format,R.colorSpace),zt=r.convert(R.type),Ut=y(R.internalFormat,dt,zt,R.colorSpace,R.isVideoTexture);Q(nt,R);let pt,Xt=R.mipmaps,kt=R.isVideoTexture!==!0,Qt=Pt.__version===void 0||rt===!0,k=it.dataReady,mt=w(R,ot);if(R.isDepthTexture)Ut=_(R.format===Ls,R.type),Qt&&(kt?e.texStorage2D(n.TEXTURE_2D,1,Ut,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Ut,ot.width,ot.height,0,dt,zt,null));else if(R.isDataTexture)if(Xt.length>0){kt&&Qt&&e.texStorage2D(n.TEXTURE_2D,mt,Ut,Xt[0].width,Xt[0].height);for(let j=0,st=Xt.length;j<st;j++)pt=Xt[j],kt?k&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,pt.width,pt.height,dt,zt,pt.data):e.texImage2D(n.TEXTURE_2D,j,Ut,pt.width,pt.height,0,dt,zt,pt.data);R.generateMipmaps=!1}else kt?(Qt&&e.texStorage2D(n.TEXTURE_2D,mt,Ut,ot.width,ot.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,dt,zt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Ut,ot.width,ot.height,0,dt,zt,ot.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){kt&&Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ut,Xt[0].width,Xt[0].height,ot.depth);for(let j=0,st=Xt.length;j<st;j++)if(pt=Xt[j],R.format!==Rn)if(dt!==null)if(kt){if(k)if(R.layerUpdates.size>0){let Tt=ju(pt.width,pt.height,R.format,R.type);for(let ft of R.layerUpdates){let qt=pt.data.subarray(ft*Tt/pt.data.BYTES_PER_ELEMENT,(ft+1)*Tt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,ft,pt.width,pt.height,1,dt,qt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,pt.width,pt.height,ot.depth,dt,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Ut,pt.width,pt.height,ot.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,pt.width,pt.height,ot.depth,dt,zt,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,Ut,pt.width,pt.height,ot.depth,0,dt,zt,pt.data)}else{kt&&Qt&&e.texStorage2D(n.TEXTURE_2D,mt,Ut,Xt[0].width,Xt[0].height);for(let j=0,st=Xt.length;j<st;j++)pt=Xt[j],R.format!==Rn?dt!==null?kt?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,Ut,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?k&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,pt.width,pt.height,dt,zt,pt.data):e.texImage2D(n.TEXTURE_2D,j,Ut,pt.width,pt.height,0,dt,zt,pt.data)}else if(R.isDataArrayTexture)if(kt){if(Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ut,ot.width,ot.height,ot.depth),k)if(R.layerUpdates.size>0){let j=ju(ot.width,ot.height,R.format,R.type);for(let st of R.layerUpdates){let Tt=ot.data.subarray(st*j/ot.data.BYTES_PER_ELEMENT,(st+1)*j/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,ot.width,ot.height,1,dt,zt,Tt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,dt,zt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,ot.width,ot.height,ot.depth,0,dt,zt,ot.data);else if(R.isData3DTexture)kt?(Qt&&e.texStorage3D(n.TEXTURE_3D,mt,Ut,ot.width,ot.height,ot.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,dt,zt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,ot.width,ot.height,ot.depth,0,dt,zt,ot.data);else if(R.isFramebufferTexture){if(Qt)if(kt)e.texStorage2D(n.TEXTURE_2D,mt,Ut,ot.width,ot.height);else{let j=ot.width,st=ot.height;for(let Tt=0;Tt<mt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Ut,j,st,0,dt,zt,null),j>>=1,st>>=1}}else if(Xt.length>0){if(kt&&Qt){let j=wt(Xt[0]);e.texStorage2D(n.TEXTURE_2D,mt,Ut,j.width,j.height)}for(let j=0,st=Xt.length;j<st;j++)pt=Xt[j],kt?k&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,dt,zt,pt):e.texImage2D(n.TEXTURE_2D,j,Ut,dt,zt,pt);R.generateMipmaps=!1}else if(kt){if(Qt){let j=wt(ot);e.texStorage2D(n.TEXTURE_2D,mt,Ut,j.width,j.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,zt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Ut,dt,zt,ot);g(R)&&m(nt),Pt.__version=it.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Z(P,R,W){if(R.image.length!==6)return;let nt=vt(P,R),rt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let it=i.get(rt);if(rt.version!==it.__version||nt===!0){e.activeTexture(n.TEXTURE0+W);let Pt=ne.getPrimaries(ne.workingColorSpace),H=R.colorSpace===xi?null:ne.getPrimaries(R.colorSpace),O=R.colorSpace===xi||Pt===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let Lt=R.isCompressedTexture||R.image[0].isCompressedTexture,ot=R.image[0]&&R.image[0].isDataTexture,dt=[];for(let st=0;st<6;st++)!Lt&&!ot?dt[st]=x(R.image[st],!0,s.maxCubemapSize):dt[st]=ot?R.image[st].image:R.image[st],dt[st]=Ht(R,dt[st]);let zt=dt[0],Ut=r.convert(R.format,R.colorSpace),pt=r.convert(R.type),Xt=y(R.internalFormat,Ut,pt,R.colorSpace),kt=R.isVideoTexture!==!0,Qt=it.__version===void 0||nt===!0,k=rt.dataReady,mt=w(R,zt);Q(n.TEXTURE_CUBE_MAP,R);let j;if(Lt){kt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Xt,zt.width,zt.height);for(let st=0;st<6;st++){j=dt[st].mipmaps;for(let Tt=0;Tt<j.length;Tt++){let ft=j[Tt];R.format!==Rn?Ut!==null?kt?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,0,0,ft.width,ft.height,Ut,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,Xt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,0,0,ft.width,ft.height,Ut,pt,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,Xt,ft.width,ft.height,0,Ut,pt,ft.data)}}}else{if(j=R.mipmaps,kt&&Qt){j.length>0&&mt++;let st=wt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Xt,st.width,st.height)}for(let st=0;st<6;st++)if(ot){kt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,dt[st].width,dt[st].height,Ut,pt,dt[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Xt,dt[st].width,dt[st].height,0,Ut,pt,dt[st].data);for(let Tt=0;Tt<j.length;Tt++){let qt=j[Tt].image[st].image;kt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,0,0,qt.width,qt.height,Ut,pt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,Xt,qt.width,qt.height,0,Ut,pt,qt.data)}}else{kt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ut,pt,dt[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Xt,Ut,pt,dt[st]);for(let Tt=0;Tt<j.length;Tt++){let ft=j[Tt];kt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,0,0,Ut,pt,ft.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,Xt,Ut,pt,ft.image[st])}}}g(R)&&m(n.TEXTURE_CUBE_MAP),it.__version=rt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function ht(P,R,W,nt,rt,it){let Pt=r.convert(W.format,W.colorSpace),H=r.convert(W.type),O=y(W.internalFormat,Pt,H,W.colorSpace),Lt=i.get(R),ot=i.get(W);if(ot.__renderTarget=R,!Lt.__hasExternalTextures){let dt=Math.max(1,R.width>>it),zt=Math.max(1,R.height>>it);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,it,O,dt,zt,R.depth,0,Pt,H,null):e.texImage2D(rt,it,O,dt,zt,0,Pt,H,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),yt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,rt,ot.__webglTexture,0,lt(R)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,rt,ot.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(P,R,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){let nt=R.depthTexture,rt=nt&&nt.isDepthTexture?nt.type:null,it=_(R.stencilBuffer,rt),Pt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=lt(R);yt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,it,R.width,R.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,it,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,it,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,P)}else{let nt=R.textures;for(let rt=0;rt<nt.length;rt++){let it=nt[rt],Pt=r.convert(it.format,it.colorSpace),H=r.convert(it.type),O=y(it.internalFormat,Pt,H,it.colorSpace),Lt=lt(R);W&&yt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,O,R.width,R.height):yt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,O,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,O,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(R.depthTexture);nt.__renderTarget=R,(!nt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),B(R.depthTexture,0);let rt=nt.__webglTexture,it=lt(R);if(R.depthTexture.format===Ts)yt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(R.depthTexture.format===Ls)yt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Ct(P){let R=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let nt=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),nt){let rt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,nt.removeEventListener("dispose",rt)};nt.addEventListener("dispose",rt),R.__depthDisposeCallback=rt}R.__boundDepthTexture=nt}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Rt(R.__webglFramebuffer,P)}else if(W){R.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[nt]),R.__webglDepthbuffer[nt]===void 0)R.__webglDepthbuffer[nt]=n.createRenderbuffer(),at(R.__webglDepthbuffer[nt],P,!1);else{let rt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,it)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),at(R.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(P,R,W){let nt=i.get(P);R!==void 0&&ht(nt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ct(P)}function Yt(P){let R=P.texture,W=i.get(P),nt=i.get(R);P.addEventListener("dispose",T);let rt=P.textures,it=P.isWebGLCubeRenderTarget===!0,Pt=rt.length>1;if(Pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=R.version,o.memory.textures++),it){W.__webglFramebuffer=[];for(let H=0;H<6;H++)if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[H]=[];for(let O=0;O<R.mipmaps.length;O++)W.__webglFramebuffer[H][O]=n.createFramebuffer()}else W.__webglFramebuffer[H]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let H=0;H<R.mipmaps.length;H++)W.__webglFramebuffer[H]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let H=0,O=rt.length;H<O;H++){let Lt=i.get(rt[H]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&yt(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let H=0;H<rt.length;H++){let O=rt[H];W.__webglColorRenderbuffer[H]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[H]);let Lt=r.convert(O.format,O.colorSpace),ot=r.convert(O.type),dt=y(O.internalFormat,Lt,ot,O.colorSpace,P.isXRRenderTarget===!0),zt=lt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,dt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,W.__webglColorRenderbuffer[H])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),at(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Q(n.TEXTURE_CUBE_MAP,R);for(let H=0;H<6;H++)if(R.mipmaps&&R.mipmaps.length>0)for(let O=0;O<R.mipmaps.length;O++)ht(W.__webglFramebuffer[H][O],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,O);else ht(W.__webglFramebuffer[H],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);g(R)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let H=0,O=rt.length;H<O;H++){let Lt=rt[H],ot=i.get(Lt);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),Q(n.TEXTURE_2D,Lt),ht(W.__webglFramebuffer,P,Lt,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,0),g(Lt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let H=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(H,nt.__webglTexture),Q(H,R),R.mipmaps&&R.mipmaps.length>0)for(let O=0;O<R.mipmaps.length;O++)ht(W.__webglFramebuffer[O],P,R,n.COLOR_ATTACHMENT0,H,O);else ht(W.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,H,0);g(R)&&m(H),e.unbindTexture()}P.depthBuffer&&Ct(P)}function K(P){let R=P.textures;for(let W=0,nt=R.length;W<nt;W++){let rt=R[W];if(g(rt)){let it=v(P),Pt=i.get(rt).__webglTexture;e.bindTexture(it,Pt),m(it),e.unbindTexture()}}}let ct=[],D=[];function _t(P){if(P.samples>0){if(yt(P)===!1){let R=P.textures,W=P.width,nt=P.height,rt=n.COLOR_BUFFER_BIT,it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(P),H=R.length>1;if(H)for(let O=0;O<R.length;O++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let O=0;O<R.length;O++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),H){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[O]);let Lt=i.get(R[O]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,W,nt,0,0,W,nt,rt,n.NEAREST),l===!0&&(ct.length=0,D.length=0,ct.push(n.COLOR_ATTACHMENT0+O),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ct.push(it),D.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),H)for(let O=0;O<R.length;O++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[O]);let Lt=i.get(R[O]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function lt(P){return Math.min(s.maxSamples,P.samples)}function yt(P){let R=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ut(P){let R=o.render.frame;h.get(P)!==R&&(h.set(P,R),P.update())}function Ht(P,R){let W=P.colorSpace,nt=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==ks&&W!==xi&&(ne.getTransfer(W)===de?(nt!==Rn||rt!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}function wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=Y,this.setTextureCube=X,this.rebindTextures=Dt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=yt}function N1(n,t){function e(i,s=xi){let r,o=ne.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===df)return n.BYTE;if(i===pf)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===Jc)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Cr)return n.HALF_FLOAT;if(i===gf)return n.ALPHA;if(i===xf)return n.RGB;if(i===Rn)return n.RGBA;if(i===vf)return n.LUMINANCE;if(i===yf)return n.LUMINANCE_ALPHA;if(i===Ts)return n.DEPTH_COMPONENT;if(i===Ls)return n.DEPTH_STENCIL;if(i===th)return n.RED;if(i===eh)return n.RED_INTEGER;if(i===_f)return n.RG;if(i===nh)return n.RG_INTEGER;if(i===ih)return n.RGBA_INTEGER;if(i===zo||i===No||i===Fo||i===Oo)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Wl||i===Xl||i===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ql||i===Zl||i===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ql||i===Zl)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$l)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kl||i===Jl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bo||i===hc||i===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bo)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mf||i===fc||i===dc||i===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Cc=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},he=class extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},F1={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new he;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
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

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xn({vertexShader:O1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Pe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends Mi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=new Ic,g=e.getContextAttributes(),m=null,v=null,y=[],_=[],w=new xt,S=null,T=new $e;T.viewport=new we;let A=new $e;A.viewport=new we;let M=[T,A],b=new Cc,E=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=y[q];return Z===void 0&&(Z=new pr,y[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=y[q];return Z===void 0&&(Z=new pr,y[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=y[q];return Z===void 0&&(Z=new pr,y[q]=Z),Z.getHandSpace()};function L(q){let Z=_.indexOf(q.inputSource);if(Z===-1)return;let ht=y[Z];ht!==void 0&&(ht.update(q.inputSource,q.frame,c||o),ht.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let q=0;q<y.length;q++){let Z=_[q];Z!==null&&(_[q]=null,y[q].disconnect(Z))}E=null,C=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,v=null,vt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let Z={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ti(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,ht=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=g.stencil?Ls:Ts,ht=g.stencil?Ps:Vi);let Rt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ti(f.textureWidth,f.textureHeight,{format:Rn,type:Qn,depthTexture:new Qo(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(q){for(let Z=0;Z<q.removed.length;Z++){let ht=q.removed[Z],at=_.indexOf(ht);at>=0&&(_[at]=null,y[at].disconnect(ht))}for(let Z=0;Z<q.added.length;Z++){let ht=q.added[Z],at=_.indexOf(ht);if(at===-1){for(let Ct=0;Ct<y.length;Ct++)if(Ct>=_.length){_.push(ht),at=Ct;break}else if(_[Ct]===null){_[Ct]=ht,at=Ct;break}if(at===-1)break}let Rt=y[at];Rt&&Rt.connect(ht)}}let N=new F,Y=new F;function X(q,Z,ht){N.setFromMatrixPosition(Z.matrixWorld),Y.setFromMatrixPosition(ht.matrixWorld);let at=N.distanceTo(Y),Rt=Z.projectionMatrix.elements,Ct=ht.projectionMatrix.elements,Dt=Rt[14]/(Rt[10]-1),Yt=Rt[14]/(Rt[10]+1),K=(Rt[9]+1)/Rt[5],ct=(Rt[9]-1)/Rt[5],D=(Rt[8]-1)/Rt[0],_t=(Ct[8]+1)/Ct[0],lt=Dt*D,yt=Dt*_t,ut=at/(-D+_t),Ht=ut*-D;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ht),q.translateZ(ut),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Rt[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let wt=Dt+ut,P=Yt+ut,R=lt-Ht,W=yt+(at-Ht),nt=K*Yt/P*wt,rt=ct*Yt/P*wt;q.projectionMatrix.makePerspective(R,W,nt,rt,wt,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function U(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Z=q.near,ht=q.far;x.texture!==null&&(x.depthNear>0&&(Z=x.depthNear),x.depthFar>0&&(ht=x.depthFar)),b.near=A.near=T.near=Z,b.far=A.far=T.far=ht,(E!==b.near||C!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,C=b.far),T.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,b.layers.mask=T.layers.mask|A.layers.mask;let at=q.parent,Rt=b.cameras;U(b,at);for(let Ct=0;Ct<Rt.length;Ct++)U(Rt[Ct],at);Rt.length===2?X(b,T,A):b.projectionMatrix.copy(T.projectionMatrix),tt(q,b,at)};function tt(q,Z,ht){ht===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(ht.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=_r*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let et=null;function Q(q,Z){if(h=Z.getViewerPose(c||o),p=Z,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let at=!1;ht.length!==b.cameras.length&&(b.cameras.length=0,at=!0);for(let Ct=0;Ct<ht.length;Ct++){let Dt=ht[Ct],Yt=null;if(d!==null)Yt=d.getViewport(Dt);else{let ct=u.getViewSubImage(f,Dt);Yt=ct.viewport,Ct===0&&(t.setRenderTargetTextures(v,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(v))}let K=M[Ct];K===void 0&&(K=new $e,K.layers.enable(Ct),K.viewport=new we,M[Ct]=K),K.matrix.fromArray(Dt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Dt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Ct===0&&(b.matrix.copy(K.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),at===!0&&b.cameras.push(K)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Ct=u.getDepthInformation(ht[0]);Ct&&Ct.isValid&&Ct.texture&&x.init(t,Ct,s.renderState)}}for(let ht=0;ht<y.length;ht++){let at=_[ht],Rt=y[ht];at!==null&&Rt!==void 0&&Rt.update(at,Z,c||o)}et&&et(q,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),p=null}let vt=new Ef;vt.setAnimationLoop(Q),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}},zi=new gn,k1=new re;function H1(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Tf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,zi.copy(_),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),g.envMapRotation.value.setFromMatrix4(k1.makeRotationFromEuler(zi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function V1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(p(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let w=y.program;i.updateUBOMapping(v,w);let S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let y=u();v.__bindingPointIndex=y;let _=n.createBuffer(),w=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,T=_.length;S<T;S++){let A=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,b=A.length;M<b;M++){let E=A[M];if(d(E,S,M,w)===!0){let C=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],z=0;for(let B=0;B<L.length;B++){let N=L[B],Y=x(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,C+z,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,y,_,w){let S=v.value,T=y+"_"+_;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let A=w[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return w[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(v){let y=v.uniforms,_=0,w=16;for(let T=0,A=y.length;T<A;T++){let M=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,E=M.length;b<E;b++){let C=M[b],L=Array.isArray(C.value)?C.value:[C.value];for(let z=0,B=L.length;z<B;z++){let N=L[z],Y=x(N),X=_%w,U=X%Y.boundary,tt=X+U;_+=U,tt!==0&&w-tt<Y.storage&&(_+=w-tt),C.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=Y.storage}}}let S=_%w;return S>0&&(_+=w-S),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ta=class{constructor(t={}){let{canvas:e=Yp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fe,this.toneMapping=yi,this.toneMappingExposure=1;let _=this,w=!1,S=0,T=0,A=null,M=-1,b=null,E=new we,C=new we,L=null,z=new Nt(0),B=0,N=e.width,Y=e.height,X=1,U=null,tt=null,et=new we(0,0,N,Y),Q=new we(0,0,N,Y),vt=!1,q=new Mr,Z=!1,ht=!1,at=new re,Rt=new re,Ct=new F,Dt=new we,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function ct(){return A===null?X:1}let D=i;function _t(I,V){return e.getContext(I,V)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){let V="webgl2";if(D=_t(V,I),D===null)throw _t(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let lt,yt,ut,Ht,wt,P,R,W,nt,rt,it,Pt,H,O,Lt,ot,dt,zt,Ut,pt,Xt,kt,Qt,k;function mt(){lt=new sx(D),lt.init(),kt=new N1(D,lt),yt=new jg(D,lt,t,kt),ut=new U1(D,lt),yt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Ht=new ax(D),wt=new _1,P=new z1(D,lt,ut,wt,yt,kt,Ht),R=new tx(_),W=new ix(_),nt=new p0(D),Qt=new Kg(D,nt),rt=new rx(D,nt,Ht,Qt),it=new cx(D,rt,nt,Ht),Ut=new lx(D,yt,P),ot=new Qg(wt),Pt=new y1(_,R,W,lt,yt,Qt,ot),H=new H1(_,wt),O=new b1,Lt=new R1(lt),zt=new $g(_,R,W,ut,it,d,l),dt=new P1(_,it,yt),k=new V1(D,Ht,yt,ut),pt=new Jg(D,lt,Ht),Xt=new ox(D,lt,Ht),Ht.programs=Pt.programs,_.capabilities=yt,_.extensions=lt,_.properties=wt,_.renderLists=O,_.shadowMap=dt,_.state=ut,_.info=Ht}mt();let j=new Pc(_,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=lt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=lt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(I){I!==void 0&&(X=I,this.setSize(N,Y,!1))},this.getSize=function(I){return I.set(N,Y)},this.setSize=function(I,V,$=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,Y=V,e.width=Math.floor(I*X),e.height=Math.floor(V*X),$===!0&&(e.style.width=I+"px",e.style.height=V+"px"),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(N*X,Y*X).floor()},this.setDrawingBufferSize=function(I,V,$){N=I,Y=V,X=$,e.width=Math.floor(I*$),e.height=Math.floor(V*$),this.setViewport(0,0,I,V)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(et)},this.setViewport=function(I,V,$,J){I.isVector4?et.set(I.x,I.y,I.z,I.w):et.set(I,V,$,J),ut.viewport(E.copy(et).multiplyScalar(X).round())},this.getScissor=function(I){return I.copy(Q)},this.setScissor=function(I,V,$,J){I.isVector4?Q.set(I.x,I.y,I.z,I.w):Q.set(I,V,$,J),ut.scissor(C.copy(Q).multiplyScalar(X).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(I){ut.setScissorTest(vt=I)},this.setOpaqueSort=function(I){U=I},this.setTransparentSort=function(I){tt=I},this.getClearColor=function(I){return I.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(I=!0,V=!0,$=!0){let J=0;if(I){let G=!1;if(A!==null){let gt=A.texture.format;G=gt===ih||gt===nh||gt===eh}if(G){let gt=A.texture.type,At=gt===Qn||gt===Vi||gt===yr||gt===Ps||gt===jc||gt===Qc,Ft=zt.getClearColor(),Ot=zt.getClearAlpha(),Zt=Ft.r,Kt=Ft.g,Bt=Ft.b;At?(p[0]=Zt,p[1]=Kt,p[2]=Bt,p[3]=Ot,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Zt,x[1]=Kt,x[2]=Bt,x[3]=Ot,D.clearBufferiv(D.COLOR,0,x))}else J|=D.COLOR_BUFFER_BIT}V&&(J|=D.DEPTH_BUFFER_BIT),$&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),O.dispose(),Lt.dispose(),wt.dispose(),R.dispose(),W.dispose(),it.dispose(),Qt.dispose(),k.dispose(),Pt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Qs),j.removeEventListener("sessionend",io),Ri.stop()};function st(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=Ht.autoReset,V=dt.enabled,$=dt.autoUpdate,J=dt.needsUpdate,G=dt.type;mt(),Ht.autoReset=I,dt.enabled=V,dt.autoUpdate=$,dt.needsUpdate=J,dt.type=G}function ft(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function qt(I){let V=I.target;V.removeEventListener("dispose",qt),ue(V)}function ue(I){Ae(I),wt.remove(I)}function Ae(I){let V=wt.get(I).programs;V!==void 0&&(V.forEach(function($){Pt.releaseProgram($)}),I.isShaderMaterial&&Pt.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,$,J,G,gt){V===null&&(V=Yt);let At=G.isMesh&&G.matrixWorld.determinant()<0,Ft=kd(I,V,$,J,G);ut.setMaterial(J,At);let Ot=$.index,Zt=1;if(J.wireframe===!0){if(Ot=rt.getWireframeAttribute($),Ot===void 0)return;Zt=2}let Kt=$.drawRange,Bt=$.attributes.position,se=Kt.start*Zt,me=(Kt.start+Kt.count)*Zt;gt!==null&&(se=Math.max(se,gt.start*Zt),me=Math.min(me,(gt.start+gt.count)*Zt)),Ot!==null?(se=Math.max(se,0),me=Math.min(me,Ot.count)):Bt!=null&&(se=Math.max(se,0),me=Math.min(me,Bt.count));let xe=me-se;if(xe<0||xe===1/0)return;Qt.setup(G,J,Ft,$,Ot);let je,le=pt;if(Ot!==null&&(je=nt.get(Ot),le=Xt,le.setIndex(je)),G.isMesh)J.wireframe===!0?(ut.setLineWidth(J.wireframeLinewidth*ct()),le.setMode(D.LINES)):le.setMode(D.TRIANGLES);else if(G.isLine){let Vt=J.linewidth;Vt===void 0&&(Vt=1),ut.setLineWidth(Vt*ct()),G.isLineSegments?le.setMode(D.LINES):G.isLineLoop?le.setMode(D.LINE_LOOP):le.setMode(D.LINE_STRIP)}else G.isPoints?le.setMode(D.POINTS):G.isSprite&&le.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)le.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Vt=G._multiDrawStarts,Gn=G._multiDrawCounts,ce=G._multiDrawCount,wn=Ot?nt.get(Ot).bytesPerElement:1,rs=wt.get(J).currentProgram.getUniforms();for(let sn=0;sn<ce;sn++)rs.setValue(D,"_gl_DrawID",sn),le.render(Vt[sn]/wn,Gn[sn])}else if(G.isInstancedMesh)le.renderInstances(se,xe,G.count);else if($.isInstancedBufferGeometry){let Vt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Gn=Math.min($.instanceCount,Vt);le.renderInstances(se,xe,Gn)}else le.render(se,xe)};function ie(I,V,$){I.transparent===!0&&I.side===ge&&I.forceSinglePass===!1?(I.side=Xe,I.needsUpdate=!0,ro(I,V,$),I.side=_i,I.needsUpdate=!0,ro(I,V,$),I.side=ge):ro(I,V,$)}this.compile=function(I,V,$=null){$===null&&($=I),m=Lt.get($),m.init(V),y.push(m),$.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),I!==$&&I.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let J=new Set;return I.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let gt=G.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let Ft=gt[At];ie(Ft,$,G),J.add(Ft)}else ie(gt,$,G),J.add(gt)}),y.pop(),m=null,J},this.compileAsync=function(I,V,$=null){let J=this.compile(I,V,$);return new Promise(G=>{function gt(){if(J.forEach(function(At){wt.get(At).currentProgram.isReady()&&J.delete(At)}),J.size===0){G(I);return}setTimeout(gt,10)}lt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Je=null;function fn(I){Je&&Je(I)}function Qs(){Ri.stop()}function io(){Ri.start()}let Ri=new Ef;Ri.setAnimationLoop(fn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(I){Je=I,j.setAnimationLoop(I),I===null?Ri.stop():Ri.start()},j.addEventListener("sessionstart",Qs),j.addEventListener("sessionend",io),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(V),V=j.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,V,A),m=Lt.get(I,y.length),m.init(V),y.push(m),Rt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),q.setFromProjectionMatrix(Rt),ht=this.localClippingEnabled,Z=ot.init(this.clippingPlanes,ht),g=O.get(I,v.length),g.init(),v.push(g),j.enabled===!0&&j.isPresenting===!0){let gt=_.xr.getDepthSensingMesh();gt!==null&&Za(gt,V,-1/0,_.sortObjects)}Za(I,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(U,tt),K=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,K&&zt.addToRenderList(g,I),this.info.render.frame++,Z===!0&&ot.beginShadows();let $=m.state.shadowsArray;dt.render($,I,V),Z===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,G=g.transmissive;if(m.setupLights(),V.isArrayCamera){let gt=V.cameras;if(G.length>0)for(let At=0,Ft=gt.length;At<Ft;At++){let Ot=gt[At];Wh(J,G,I,Ot)}K&&zt.render(I);for(let At=0,Ft=gt.length;At<Ft;At++){let Ot=gt[At];Gh(g,I,Ot,Ot.viewport)}}else G.length>0&&Wh(J,G,I,V),K&&zt.render(I),Gh(g,I,V);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(_,I,V),Qt.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],Z===!0&&ot.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Za(I,V,$,J){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||q.intersectsSprite(I)){J&&Dt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Rt);let At=it.update(I),Ft=I.material;Ft.visible&&g.push(I,At,Ft,$,Dt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||q.intersectsObject(I))){let At=it.update(I),Ft=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Dt.copy(I.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Dt.copy(At.boundingSphere.center)),Dt.applyMatrix4(I.matrixWorld).applyMatrix4(Rt)),Array.isArray(Ft)){let Ot=At.groups;for(let Zt=0,Kt=Ot.length;Zt<Kt;Zt++){let Bt=Ot[Zt],se=Ft[Bt.materialIndex];se&&se.visible&&g.push(I,At,se,$,Dt.z,Bt)}}else Ft.visible&&g.push(I,At,Ft,$,Dt.z,null)}}let gt=I.children;for(let At=0,Ft=gt.length;At<Ft;At++)Za(gt[At],V,$,J)}function Gh(I,V,$,J){let G=I.opaque,gt=I.transmissive,At=I.transparent;m.setupLightsView($),Z===!0&&ot.setGlobalState(_.clippingPlanes,$),J&&ut.viewport(E.copy(J)),G.length>0&&so(G,V,$),gt.length>0&&so(gt,V,$),At.length>0&&so(At,V,$),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Wh(I,V,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new ti(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Cr:Qn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let gt=m.state.transmissionRenderTarget[J.id],At=J.viewport||E;gt.setSize(At.z,At.w);let Ft=_.getRenderTarget();_.setRenderTarget(gt),_.getClearColor(z),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),K&&zt.render($);let Ot=_.toneMapping;_.toneMapping=yi;let Zt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),Z===!0&&ot.setGlobalState(_.clippingPlanes,J),so(I,$,J),P.updateMultisampleRenderTarget(gt),P.updateRenderTargetMipmap(gt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Bt=0,se=V.length;Bt<se;Bt++){let me=V[Bt],xe=me.object,je=me.geometry,le=me.material,Vt=me.group;if(le.side===ge&&xe.layers.test(J.layers)){let Gn=le.side;le.side=Xe,le.needsUpdate=!0,Xh(xe,$,J,je,le,Vt),le.side=Gn,le.needsUpdate=!0,Kt=!0}}Kt===!0&&(P.updateMultisampleRenderTarget(gt),P.updateRenderTargetMipmap(gt))}_.setRenderTarget(Ft),_.setClearColor(z,B),Zt!==void 0&&(J.viewport=Zt),_.toneMapping=Ot}function so(I,V,$){let J=V.isScene===!0?V.overrideMaterial:null;for(let G=0,gt=I.length;G<gt;G++){let At=I[G],Ft=At.object,Ot=At.geometry,Zt=J===null?At.material:J,Kt=At.group;Ft.layers.test($.layers)&&Xh(Ft,V,$,Ot,Zt,Kt)}}function Xh(I,V,$,J,G,gt){I.onBeforeRender(_,V,$,J,G,gt),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),G.onBeforeRender(_,V,$,J,I,gt),G.transparent===!0&&G.side===ge&&G.forceSinglePass===!1?(G.side=Xe,G.needsUpdate=!0,_.renderBufferDirect($,V,J,G,I,gt),G.side=_i,G.needsUpdate=!0,_.renderBufferDirect($,V,J,G,I,gt),G.side=ge):_.renderBufferDirect($,V,J,G,I,gt),I.onAfterRender(_,V,$,J,G,gt)}function ro(I,V,$){V.isScene!==!0&&(V=Yt);let J=wt.get(I),G=m.state.lights,gt=m.state.shadowsArray,At=G.state.version,Ft=Pt.getParameters(I,G.state,gt,V,$),Ot=Pt.getProgramCacheKey(Ft),Zt=J.programs;J.environment=I.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(I.isMeshStandardMaterial?W:R).get(I.envMap||J.environment),J.envMapRotation=J.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,Zt===void 0&&(I.addEventListener("dispose",qt),Zt=new Map,J.programs=Zt);let Kt=Zt.get(Ot);if(Kt!==void 0){if(J.currentProgram===Kt&&J.lightsStateVersion===At)return qh(I,Ft),Kt}else Ft.uniforms=Pt.getUniforms(I),I.onBeforeCompile(Ft,_),Kt=Pt.acquireProgram(Ft,Ot),Zt.set(Ot,Kt),J.uniforms=Ft.uniforms;let Bt=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Bt.clippingPlanes=ot.uniform),qh(I,Ft),J.needsLights=Vd(I),J.lightsStateVersion=At,J.needsLights&&(Bt.ambientLightColor.value=G.state.ambient,Bt.lightProbe.value=G.state.probe,Bt.directionalLights.value=G.state.directional,Bt.directionalLightShadows.value=G.state.directionalShadow,Bt.spotLights.value=G.state.spot,Bt.spotLightShadows.value=G.state.spotShadow,Bt.rectAreaLights.value=G.state.rectArea,Bt.ltc_1.value=G.state.rectAreaLTC1,Bt.ltc_2.value=G.state.rectAreaLTC2,Bt.pointLights.value=G.state.point,Bt.pointLightShadows.value=G.state.pointShadow,Bt.hemisphereLights.value=G.state.hemi,Bt.directionalShadowMap.value=G.state.directionalShadowMap,Bt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Bt.spotShadowMap.value=G.state.spotShadowMap,Bt.spotLightMatrix.value=G.state.spotLightMatrix,Bt.spotLightMap.value=G.state.spotLightMap,Bt.pointShadowMap.value=G.state.pointShadowMap,Bt.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=Kt,J.uniformsList=null,Kt}function Yh(I){if(I.uniformsList===null){let V=I.currentProgram.getUniforms();I.uniformsList=As.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function qh(I,V){let $=wt.get(I);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function kd(I,V,$,J,G){V.isScene!==!0&&(V=Yt),P.resetTextureUnits();let gt=V.fog,At=J.isMeshStandardMaterial?V.environment:null,Ft=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ks,Ot=(J.isMeshStandardMaterial?W:R).get(J.envMap||At),Zt=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Kt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Bt=!!$.morphAttributes.position,se=!!$.morphAttributes.normal,me=!!$.morphAttributes.color,xe=yi;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(xe=_.toneMapping);let je=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,le=je!==void 0?je.length:0,Vt=wt.get(J),Gn=m.state.lights;if(Z===!0&&(ht===!0||I!==b)){let dn=I===b&&J.id===M;ot.setState(J,I,dn)}let ce=!1;J.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Gn.state.version||Vt.outputColorSpace!==Ft||G.isBatchedMesh&&Vt.batching===!1||!G.isBatchedMesh&&Vt.batching===!0||G.isBatchedMesh&&Vt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Vt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Vt.instancing===!1||!G.isInstancedMesh&&Vt.instancing===!0||G.isSkinnedMesh&&Vt.skinning===!1||!G.isSkinnedMesh&&Vt.skinning===!0||G.isInstancedMesh&&Vt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Vt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Vt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Vt.instancingMorph===!1&&G.morphTexture!==null||Vt.envMap!==Ot||J.fog===!0&&Vt.fog!==gt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ot.numPlanes||Vt.numIntersection!==ot.numIntersection)||Vt.vertexAlphas!==Zt||Vt.vertexTangents!==Kt||Vt.morphTargets!==Bt||Vt.morphNormals!==se||Vt.morphColors!==me||Vt.toneMapping!==xe||Vt.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Vt.__version=J.version);let wn=Vt.currentProgram;ce===!0&&(wn=ro(J,V,G));let rs=!1,sn=!1,tr=!1,ve=wn.getUniforms(),Un=Vt.uniforms;if(ut.useProgram(wn.program)&&(rs=!0,sn=!0,tr=!0),J.id!==M&&(M=J.id,sn=!0),rs||b!==I){ut.buffers.depth.getReversed()?(at.copy(I.projectionMatrix),Zp(at),$p(at),ve.setValue(D,"projectionMatrix",at)):ve.setValue(D,"projectionMatrix",I.projectionMatrix),ve.setValue(D,"viewMatrix",I.matrixWorldInverse);let li=ve.map.cameraPosition;li!==void 0&&li.setValue(D,Ct.setFromMatrixPosition(I.matrixWorld)),yt.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ve.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,sn=!0,tr=!0)}if(G.isSkinnedMesh){ve.setOptional(D,G,"bindMatrix"),ve.setOptional(D,G,"bindMatrixInverse");let dn=G.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ve.setValue(D,"boneTexture",dn.boneTexture,P))}G.isBatchedMesh&&(ve.setOptional(D,G,"batchingTexture"),ve.setValue(D,"batchingTexture",G._matricesTexture,P),ve.setOptional(D,G,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",G._indirectTexture,P),ve.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",G._colorsTexture,P));let er=$.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&Ut.update(G,$,wn),(sn||Vt.receiveShadow!==G.receiveShadow)&&(Vt.receiveShadow=G.receiveShadow,ve.setValue(D,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Un.envMap.value=Ot,Un.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Un.envMapIntensity.value=V.environmentIntensity),sn&&(ve.setValue(D,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Hd(Un,tr),gt&&J.fog===!0&&H.refreshFogUniforms(Un,gt),H.refreshMaterialUniforms(Un,J,X,Y,m.state.transmissionRenderTarget[I.id]),As.upload(D,Yh(Vt),Un,P)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(As.upload(D,Yh(Vt),Un,P),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ve.setValue(D,"center",G.center),ve.setValue(D,"modelViewMatrix",G.modelViewMatrix),ve.setValue(D,"normalMatrix",G.normalMatrix),ve.setValue(D,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let dn=J.uniformsGroups;for(let li=0,ci=dn.length;li<ci;li++){let Zh=dn[li];k.update(Zh,wn),k.bind(Zh,wn)}}return wn}function Hd(I,V){I.ambientLightColor.needsUpdate=V,I.lightProbe.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function Vd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,V,$){wt.get(I.texture).__webglTexture=V,wt.get(I.depthTexture).__webglTexture=$;let J=wt.get(I);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,V){let $=wt.get(I);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(I,V=0,$=0){A=I,S=V,T=$;let J=!0,G=null,gt=!1,At=!1;if(I){let Ot=wt.get(I);if(Ot.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Ot.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Ot.__hasExternalTextures)P.rebindTextures(I,wt.get(I.texture).__webglTexture,wt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Bt=I.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&wt.has(Bt)&&(I.width!==Bt.image.width||I.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}let Zt=I.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(At=!0);let Kt=wt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Kt[V])?G=Kt[V][$]:G=Kt[V],gt=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?G=wt.get(I).__webglMultisampledFramebuffer:Array.isArray(Kt)?G=Kt[$]:G=Kt,E.copy(I.viewport),C.copy(I.scissor),L=I.scissorTest}else E.copy(et).multiplyScalar(X).floor(),C.copy(Q).multiplyScalar(X).floor(),L=vt;if(ut.bindFramebuffer(D.FRAMEBUFFER,G)&&J&&ut.drawBuffers(I,G),ut.viewport(E),ut.scissor(C),ut.setScissorTest(L),gt){let Ot=wt.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ot.__webglTexture,$)}else if(At){let Ot=wt.get(I.texture),Zt=V||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,$||0,Zt)}M=-1},this.readRenderTargetPixels=function(I,V,$,J,G,gt,At){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=wt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&At!==void 0&&(Ft=Ft[At]),Ft){ut.bindFramebuffer(D.FRAMEBUFFER,Ft);try{let Ot=I.texture,Zt=Ot.format,Kt=Ot.type;if(!yt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-J&&$>=0&&$<=I.height-G&&D.readPixels(V,$,J,G,kt.convert(Zt),kt.convert(Kt),gt)}finally{let Ot=A!==null?wt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(I,V,$,J,G,gt,At){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=wt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&At!==void 0&&(Ft=Ft[At]),Ft){let Ot=I.texture,Zt=Ot.format,Kt=Ot.type;if(!yt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=I.width-J&&$>=0&&$<=I.height-G){ut.bindFramebuffer(D.FRAMEBUFFER,Ft);let Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,gt.byteLength,D.STREAM_READ),D.readPixels(V,$,J,G,kt.convert(Zt),kt.convert(Kt),0);let se=A!==null?wt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,se);let me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await qp(D,me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,gt),D.deleteBuffer(Bt),D.deleteSync(me),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,V=null,$=0){I.isTexture!==!0&&(hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,I=arguments[1]);let J=Math.pow(2,-$),G=Math.floor(I.image.width*J),gt=Math.floor(I.image.height*J),At=V!==null?V.x:0,Ft=V!==null?V.y:0;P.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,At,Ft,G,gt),ut.unbindTexture()},this.copyTextureToTexture=function(I,V,$=null,J=null,G=0){I.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,I=arguments[1],V=arguments[2],G=arguments[3]||0,$=null);let gt,At,Ft,Ot,Zt,Kt,Bt,se,me,xe=I.isCompressedTexture?I.mipmaps[G]:I.image;$!==null?(gt=$.max.x-$.min.x,At=$.max.y-$.min.y,Ft=$.isBox3?$.max.z-$.min.z:1,Ot=$.min.x,Zt=$.min.y,Kt=$.isBox3?$.min.z:0):(gt=xe.width,At=xe.height,Ft=xe.depth||1,Ot=0,Zt=0,Kt=0),J!==null?(Bt=J.x,se=J.y,me=J.z):(Bt=0,se=0,me=0);let je=kt.convert(V.format),le=kt.convert(V.type),Vt;V.isData3DTexture?(P.setTexture3D(V,0),Vt=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),Vt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),Vt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let Gn=D.getParameter(D.UNPACK_ROW_LENGTH),ce=D.getParameter(D.UNPACK_IMAGE_HEIGHT),wn=D.getParameter(D.UNPACK_SKIP_PIXELS),rs=D.getParameter(D.UNPACK_SKIP_ROWS),sn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,Zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Kt);let tr=I.isDataArrayTexture||I.isData3DTexture,ve=V.isDataArrayTexture||V.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let Un=wt.get(I),er=wt.get(V),dn=wt.get(Un.__renderTarget),li=wt.get(er.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,dn.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let ci=0;ci<Ft;ci++)tr&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.get(I).__webglTexture,G,Kt+ci),I.isDepthTexture?(ve&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.get(V).__webglTexture,G,me+ci),D.blitFramebuffer(Ot,Zt,gt,At,Bt,se,gt,At,D.DEPTH_BUFFER_BIT,D.NEAREST)):ve?D.copyTexSubImage3D(Vt,G,Bt,se,me+ci,Ot,Zt,gt,At):D.copyTexSubImage2D(Vt,G,Bt,se,me+ci,Ot,Zt,gt,At);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ve?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(Vt,G,Bt,se,me,gt,At,Ft,je,le,xe.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Vt,G,Bt,se,me,gt,At,Ft,je,xe.data):D.texSubImage3D(Vt,G,Bt,se,me,gt,At,Ft,je,le,xe):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,G,Bt,se,gt,At,je,le,xe.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,G,Bt,se,xe.width,xe.height,je,xe.data):D.texSubImage2D(D.TEXTURE_2D,G,Bt,se,gt,At,je,le,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Gn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce),D.pixelStorei(D.UNPACK_SKIP_PIXELS,wn),D.pixelStorei(D.UNPACK_SKIP_ROWS,rs),D.pixelStorei(D.UNPACK_SKIP_IMAGES,sn),G===0&&V.generateMipmaps&&D.generateMipmap(Vt),ut.unbindTexture()},this.copyTextureToTexture3D=function(I,V,$=null,J=null,G=0){return I.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,J=arguments[1]||null,I=arguments[2],V=arguments[3],G=arguments[4]||0),hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,V,$,J,G)},this.initRenderTarget=function(I){wt.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),ut.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,ut.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}},ea=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var na=class extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Wi=class extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=an,h=an,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends Re{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new re,Qu=new re,Ro=[],tf=new ei,G1=new re,ar=new $t,lr=new bi,tn=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,G1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),tf.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),lr.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(i),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Qu.multiplyMatrices(i,_s),ar.matrixWorld=Qu,ar.raycast(t,Ro);for(let o=0,a=Ro.length;o<a;o++){let l=Ro[o];l.instanceId=r,l.object=this,e.push(l)}Ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,th,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Sr=class extends On{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ia=new F,sa=new F,ef=new re,cr=new Xo,Co=new bi,Al=new F,nf=new F,Lc=class extends pe{constructor(t=new ee,e=new Sr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ia.fromBufferAttribute(e,s-1),sa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ia.distanceTo(sa);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;ef.copy(s).invert(),cr.copy(t.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),y=Io(this,t,cr,l,m,v);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Io(this,t,cr,l,x,g);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=Io(this,t,cr,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Io(this,t,cr,l,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Io(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ia.fromBufferAttribute(o,s),sa.fromBufferAttribute(o,r),e.distanceSqToSegment(ia,sa,Al,nf)>i)return;Al.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Al);if(!(l<t.near||l>t.far))return{distance:l,point:nf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var sf=new F,rf=new F,ra=class extends Lc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)sf.fromBufferAttribute(e,s),rf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+sf.distanceTo(rf);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var De=class extends Qe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new F,s=[],r=[],o=[],a=new F,l=new re;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends vn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uc=class extends wr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Po=new F,Rl=new ah,Cl=new ah,Il=new ah,Tr=class extends vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Po.subVectors(s[0],s[1]).add(s[0]),c=Po);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Po.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Rl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),Cl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),Il.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Cl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Il.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Rl.calc(l),Cl.calc(l),Il.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function of(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function W1(n,t){let e=1-n;return e*e*t}function X1(n,t){return 2*(1-n)*n*t}function Y1(n,t){return n*n*t}function mr(n,t,e,i){return W1(n,t)+X1(n,e)+Y1(n,i)}function q1(n,t){let e=1-n;return e*e*e*t}function Z1(n,t){let e=1-n;return 3*e*e*n*t}function $1(n,t){return 3*(1-n)*n*n*t}function K1(n,t){return n*n*n*t}function gr(n,t,e,i,s){return q1(n,t)+Z1(n,e)+$1(n,i)+K1(n,s)}var oa=class extends vn{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dc=class extends vn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y),gr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends vn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends vn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends vn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends vn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y),mr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(of(a,l.x,c.x,h.x,u.x),of(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},ua=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:Tr,CubicBezierCurve:oa,CubicBezierCurve3:Dc,EllipseCurve:wr,LineCurve:aa,LineCurve3:zc,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:ha}),Nc=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ua[s.type]().fromJSON(s))}return this}},fa=class extends Nc{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new aa(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new la(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new oa(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ha(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new wr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var zs=class n extends ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ye=class n extends ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=i/2,m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function v(){let _=new F,w=new F,S=0,T=(e-t)/i;for(let A=0;A<=r;A++){let M=[],b=A/r,E=b*(e-t)+t;for(let C=0;C<=s;C++){let L=C/s,z=L*l+a,B=Math.sin(z),N=Math.cos(z);w.x=E*B,w.y=-b*i+g,w.z=E*N,u.push(w.x,w.y,w.z),_.set(B,T,N).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-b),M.push(p++)}x.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let b=x[M][A],E=x[M+1][A],C=x[M+1][A+1],L=x[M][A+1];(t>0||M!==0)&&(h.push(b,E,L),S+=3),(e>0||M!==r-1)&&(h.push(E,C,L),S+=3)}c.addGroup(m,S,0),m+=S}function y(_){let w=p,S=new xt,T=new F,A=0,M=_===!0?t:e,b=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;let E=p;for(let C=0;C<=s;C++){let z=C/s*l+a,B=Math.cos(z),N=Math.sin(z);T.x=M*N,T.y=g*b,T.z=M*B,u.push(T.x,T.y,T.z),f.push(0,b,0),S.x=B*.5+.5,S.y=N*.5*b+.5,d.push(S.x,S.y),p++}for(let C=0;C<s;C++){let L=w+C,z=E+C;_===!0?h.push(z,z+1,L):h.push(z+1,z,L),A+=3}c.addGroup(m,A,_===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cn=class extends fa{constructor(t){super(t),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new fa().fromJSON(s))}return this}},J1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Pf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=nv(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let p=e;p<s;p+=e)u=n[p],f=n[p+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Er(r,o,e,a,l,d,0),o}};function Pf(n,t,e,i,s){let r,o;if(s===dv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=af(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=af(r,n[r],n[r+1],o);return o&&Ea(o,o.next)&&(Rr(o),o=o.next),o}function Xi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ea(e,e.next)||be(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Er(n,t,e,i,s,r,o){if(!n)return;!o&&r&&av(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Q1(n,i,s,r):j1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Rr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=tv(Xi(n),t,e),Er(n,t,e,i,s,r,2)):o===2&&ev(n,t,e,i,s,r):Er(Xi(n),t,e,i,s,r,1);break}}}function j1(n){let t=n.prev,e=n,i=n.next;if(be(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ss(s,a,r,l,o,c,p.x,p.y)&&be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Q1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,m=Fc(d,p,t,e,i),v=Fc(x,g,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ss(a,h,l,u,c,f,y.x,y.y)&&be(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ss(a,h,l,u,c,f,_.x,_.y)&&be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ss(a,h,l,u,c,f,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ss(a,h,l,u,c,f,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function tv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ea(s,r)&&Lf(s,i,i.next,r)&&Ar(s,r)&&Ar(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Rr(i),Rr(i.next),i=n=r),i=i.next}while(i!==n);return Xi(i)}function ev(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hv(o,a)){let l=Uf(o,a);o=Xi(o,o.next),l=Xi(l,l.next),Er(o,t,e,i,s,r,0),Er(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function nv(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Pf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(cv(c));for(s.sort(iv),r=0;r<s.length;r++)e=sv(s[r],e);return e}function iv(n,t){return n.x-t.x}function sv(n,t){let e=rv(n,t);if(!e)return t;let i=Uf(e,n);return Xi(i,i.next),Xi(e,e.next)}function rv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ss(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ar(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ov(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function ov(n,t){return be(n.prev,n,t.prev)<0&&be(t.next,n,n.next)<0}function av(n,t,e,i){let s=n;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lv(s)}function lv(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Fc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function cv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ss(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function hv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!uv(n,t)&&(Ar(n,t)&&Ar(t,n)&&fv(n,t)&&(be(n.prev,n,t.prev)||be(n,t.prev,t))||Ea(n,t)&&be(n.prev,n,n.next)>0&&be(t.prev,t,t.next)>0)}function be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ea(n,t){return n.x===t.x&&n.y===t.y}function Lf(n,t,e,i){let s=Uo(be(n,t,e)),r=Uo(be(n,t,i)),o=Uo(be(e,i,n)),a=Uo(be(e,i,t));return!!(s!==r&&o!==a||s===0&&Lo(n,e,t)||r===0&&Lo(n,i,t)||o===0&&Lo(e,n,i)||a===0&&Lo(e,t,i))}function Lo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Uo(n){return n>0?1:n<0?-1:0}function uv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ar(n,t){return be(n.prev,n,n.next)<0?be(n,t,n.next)>=0&&be(n,n.prev,t)>=0:be(n,t,n.prev)<0||be(n,n.next,t)<0}function fv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Uf(n,t){let e=new Oc(n.i,n.x,n.y),i=new Oc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function af(n,t,e,i){let s=new Oc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Rr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Nn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];lf(t),cf(i,t);let o=t.length;e.forEach(lf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,cf(i,e[l]);let a=J1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function lf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ns=class n extends ee{constructor(t=new Cn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:pv,y,_=!1,w,S,T,A;m&&(y=m.getSpacedPoints(h),_=!0,f=!1,w=m.computeFrenetFrames(h,!1),S=new F,T=new F,A=new F),f||(g=0,d=0,p=0,x=0);let M=a.extractPoints(c),b=M.shape,E=M.holes;if(!Nn.isClockWise(b)){b=b.reverse();for(let K=0,ct=E.length;K<ct;K++){let D=E[K];Nn.isClockWise(D)&&(E[K]=D.reverse())}}let L=Nn.triangulateShape(b,E),z=b;for(let K=0,ct=E.length;K<ct;K++){let D=E[K];b=b.concat(D)}function B(K,ct,D){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ct,D)}let N=b.length,Y=L.length;function X(K,ct,D){let _t,lt,yt,ut=K.x-ct.x,Ht=K.y-ct.y,wt=D.x-K.x,P=D.y-K.y,R=ut*ut+Ht*Ht,W=ut*P-Ht*wt;if(Math.abs(W)>Number.EPSILON){let nt=Math.sqrt(R),rt=Math.sqrt(wt*wt+P*P),it=ct.x-Ht/nt,Pt=ct.y+ut/nt,H=D.x-P/rt,O=D.y+wt/rt,Lt=((H-it)*P-(O-Pt)*wt)/(ut*P-Ht*wt);_t=it+ut*Lt-K.x,lt=Pt+Ht*Lt-K.y;let ot=_t*_t+lt*lt;if(ot<=2)return new xt(_t,lt);yt=Math.sqrt(ot/2)}else{let nt=!1;ut>Number.EPSILON?wt>Number.EPSILON&&(nt=!0):ut<-Number.EPSILON?wt<-Number.EPSILON&&(nt=!0):Math.sign(Ht)===Math.sign(P)&&(nt=!0),nt?(_t=-Ht,lt=ut,yt=Math.sqrt(R)):(_t=ut,lt=Ht,yt=Math.sqrt(R/2))}return new xt(_t/yt,lt/yt)}let U=[];for(let K=0,ct=z.length,D=ct-1,_t=K+1;K<ct;K++,D++,_t++)D===ct&&(D=0),_t===ct&&(_t=0),U[K]=X(z[K],z[D],z[_t]);let tt=[],et,Q=U.concat();for(let K=0,ct=E.length;K<ct;K++){let D=E[K];et=[];for(let _t=0,lt=D.length,yt=lt-1,ut=_t+1;_t<lt;_t++,yt++,ut++)yt===lt&&(yt=0),ut===lt&&(ut=0),et[_t]=X(D[_t],D[yt],D[ut]);tt.push(et),Q=Q.concat(et)}for(let K=0;K<g;K++){let ct=K/g,D=d*Math.cos(ct*Math.PI/2),_t=p*Math.sin(ct*Math.PI/2)+x;for(let lt=0,yt=z.length;lt<yt;lt++){let ut=B(z[lt],U[lt],_t);at(ut.x,ut.y,-D)}for(let lt=0,yt=E.length;lt<yt;lt++){let ut=E[lt];et=tt[lt];for(let Ht=0,wt=ut.length;Ht<wt;Ht++){let P=B(ut[Ht],et[Ht],_t);at(P.x,P.y,-D)}}}let vt=p+x;for(let K=0;K<N;K++){let ct=f?B(b[K],Q[K],vt):b[K];_?(T.copy(w.normals[0]).multiplyScalar(ct.x),S.copy(w.binormals[0]).multiplyScalar(ct.y),A.copy(y[0]).add(T).add(S),at(A.x,A.y,A.z)):at(ct.x,ct.y,0)}for(let K=1;K<=h;K++)for(let ct=0;ct<N;ct++){let D=f?B(b[ct],Q[ct],vt):b[ct];_?(T.copy(w.normals[K]).multiplyScalar(D.x),S.copy(w.binormals[K]).multiplyScalar(D.y),A.copy(y[K]).add(T).add(S),at(A.x,A.y,A.z)):at(D.x,D.y,u/h*K)}for(let K=g-1;K>=0;K--){let ct=K/g,D=d*Math.cos(ct*Math.PI/2),_t=p*Math.sin(ct*Math.PI/2)+x;for(let lt=0,yt=z.length;lt<yt;lt++){let ut=B(z[lt],U[lt],_t);at(ut.x,ut.y,u+D)}for(let lt=0,yt=E.length;lt<yt;lt++){let ut=E[lt];et=tt[lt];for(let Ht=0,wt=ut.length;Ht<wt;Ht++){let P=B(ut[Ht],et[Ht],_t);_?at(P.x,P.y+y[h-1].y,y[h-1].x+D):at(P.x,P.y,u+D)}}}q(),Z();function q(){let K=s.length/3;if(f){let ct=0,D=N*ct;for(let _t=0;_t<Y;_t++){let lt=L[_t];Rt(lt[2]+D,lt[1]+D,lt[0]+D)}ct=h+g*2,D=N*ct;for(let _t=0;_t<Y;_t++){let lt=L[_t];Rt(lt[0]+D,lt[1]+D,lt[2]+D)}}else{for(let ct=0;ct<Y;ct++){let D=L[ct];Rt(D[2],D[1],D[0])}for(let ct=0;ct<Y;ct++){let D=L[ct];Rt(D[0]+N*h,D[1]+N*h,D[2]+N*h)}}i.addGroup(K,s.length/3-K,0)}function Z(){let K=s.length/3,ct=0;ht(z,ct),ct+=z.length;for(let D=0,_t=E.length;D<_t;D++){let lt=E[D];ht(lt,ct),ct+=lt.length}i.addGroup(K,s.length/3-K,1)}function ht(K,ct){let D=K.length;for(;--D>=0;){let _t=D,lt=D-1;lt<0&&(lt=K.length-1);for(let yt=0,ut=h+g*2;yt<ut;yt++){let Ht=N*yt,wt=N*(yt+1),P=ct+_t+Ht,R=ct+lt+Ht,W=ct+lt+wt,nt=ct+_t+wt;Ct(P,R,W,nt)}}}function at(K,ct,D){l.push(K),l.push(ct),l.push(D)}function Rt(K,ct,D){Dt(K),Dt(ct),Dt(D);let _t=s.length/3,lt=v.generateTopUV(i,s,_t-3,_t-2,_t-1);Yt(lt[0]),Yt(lt[1]),Yt(lt[2])}function Ct(K,ct,D,_t){Dt(K),Dt(ct),Dt(_t),Dt(ct),Dt(D),Dt(_t);let lt=s.length/3,yt=v.generateSideWallUV(i,s,lt-6,lt-3,lt-2,lt-1);Yt(yt[0]),Yt(yt[1]),Yt(yt[3]),Yt(yt[1]),Yt(yt[2]),Yt(yt[3])}function Dt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Yt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return mv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ua[s.type]().fromJSON(s)),new n(i,t.options)}},pv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-u),new xt(f,1-p),new xt(x,1-m)]:[new xt(a,1-l),new xt(h,1-u),new xt(d,1-p),new xt(g,1-m)]}};function mv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fs=class n extends ee{constructor(t=new Cn([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Nn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Nn.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Nn.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],y=v[0]+u,_=v[1]+u,w=v[2]+u;i.push(y,_,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function gv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ni=class n extends ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],y=m/i,_=0;m===0&&o===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let S=w/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+_,1-y),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let y=h[m][v+1],_=h[m][v],w=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&d.push(y,_,S),(m!==i-1||l<Math.PI)&&d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var da=class n extends ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var pa=class n extends ee{constructor(t=new ca(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new xt,h=new F,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),v(),m()}function g(y){h=t.getPointAt(y/e,h);let _=o.normals[y],w=o.binormals[y];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,A=Math.sin(T),M=-Math.cos(T);l.x=M*_.x+A*w.x,l.y=M*_.y+A*w.y,l.z=M*_.z+A*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let w=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),T=(s+1)*y+_,A=(s+1)*(y-1)+_;p.push(w,S,A),p.push(S,T,A)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ua[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var en=class extends On{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Os=class extends en{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ma=class extends On{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Nt(16777215),this.specular=new Nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Be=class extends On{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Do(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function xv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case iu:r=t,a=2*e-i;break;case su:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:o=t,l=2*i-e;break;case su:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,_=d*g-d*x;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+v*o[c+w]+y*o[l+w]+_*o[u+w];return r}},kc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Hc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Do(e,this.TimeBufferType),this.values=Do(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Do(t.times,Array),values:Do(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&xv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=mc;var Yi=class extends In{constructor(t,e,i){super(t,e,i)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=ko;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends In{};Vc.prototype.ValueTypeName="color";var Gc=class extends In{};Gc.prototype.ValueTypeName="number";var Wc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ga=class extends In{InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends In{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ko;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends In{};Xc.prototype.ValueTypeName="vector";var Yc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},vv=new Yc,qc=class{constructor(t){this.manager=t!==void 0?t:vv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=class extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},va=class extends xa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pl=new re,hf=new F,uf=new F,Zc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),Pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $c=class extends Zc{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new $c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var lh="\\[\\]\\.:\\/",yv=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",_v="[^"+lh.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",ch),bv=/(WCOD+)?/.source.replace("WCOD",_v),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),Tv=new RegExp("^"+Mv+bv+Sv+wv+"$"),Ev=["material","materials","bones","map"],Kc=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yv,"")}static parseTrackName(t){let e=Tv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ev.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Kc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Vs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ee,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Df(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Df(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Df(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Re(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var hh=1.067,Ki=5.65,$i=128,Av=new Ie(1,1,1),Rv=new Ye(1,1,1,8),Cv=new F(0,1,0),Of=[["\u5805\u5C3C\u5730\u57CE","KENNEDY TOWN"],["\u7B72\u7B95\u7063","SHAU KEI WAN"],["\u8DD1\u99AC\u5730","HAPPY VALLEY"]],fh=[[120,2380864,15194275,15842914,"HONG KONG TRAMWAYS"],[94,2514038,14999240,11000026,"\u9999\u6E2F\u96FB\u8ECA  HONG KONG TRAMWAYS"],[58,8727341,15326660,15772518,"\u6E2F\u5CF6\u96FB\u8ECA  ISLAND TRAM"],[173,4286558,15460042,16238986,"DING DING  \u53EE\u53EE"]],Iv=new en({vertexColors:!0,roughness:.48,metalness:.28}),Pv=new en({vertexColors:!0,roughness:.77}),Lv=new Sr({color:4210233}),Uv=new en({color:11323852,metalness:.08,roughness:.24,transparent:!0,opacity:.3,depthWrite:!1,side:ge,forceSinglePass:!0});function Bf(n){if(!n.length)return null;let t=Vs(n);for(let e of n)e.dispose();return t}function uh(){let n=[],t=new Nt,e=new re,i=new pe,s=new F;function r(a,l,c=!0){let h=a.clone().applyMatrix4(e);if(c){t.setHex(l);let u=h.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<f.length;d+=3)f[d]=t.r,f[d+1]=t.g,f[d+2]=t.b;h.setAttribute("color",new Re(f,3))}n.push(h)}let o=new Pe(1,1);return{box(a,l,c,h,u,f,d,p=0){i.position.set(a,l,c),i.rotation.set(0,p,0),i.scale.set(h,u,f),i.updateMatrix(),e.copy(i.matrix),r(Av,d)},rod(a,l,c,h){s.set(l[0]-a[0],l[1]-a[1],l[2]-a[2]);let u=s.length();u<1e-4||(i.position.set((a[0]+l[0])/2,(a[1]+l[1])/2,(a[2]+l[2])/2),i.quaternion.setFromUnitVectors(Cv,s.multiplyScalar(1/u)),i.scale.set(c,u,c),i.updateMatrix(),e.copy(i.matrix),r(Rv,h))},pane(a,l,c,h,u,f){i.position.set(a,l,c),i.rotation.set(0,f,0),i.scale.set(h,u,1),i.updateMatrix(),e.copy(i.matrix),r(o,16777215,!1)},finish(){return o.dispose(),Bf(n)}}}var Dv=(n,t,e)=>`${Math.floor(n/e)},${Math.floor(t/e)}`,zv=(n,t)=>Math.hypot(t.x-n.x,t.z-n.z);function Nv(n){let t=new Map,e=new Set,i=[],s=new Map,r=32;function o([u,f]){let d=`${Math.round(u*10)},${Math.round(f*10)}`;return t.has(d)||t.set(d,{id:t.size,x:u,z:f,edges:[]}),t.get(d)}for(let{p:u,reverse:f=!1}of n)for(let d=1;d<u.length;d++){let p=o(u[d-1]),x=o(u[d]),g=zv(p,x),m=p.id<x.id?`${p.id},${x.id}`:`${x.id},${p.id}`;if(g<.08||e.has(m))continue;e.add(m);let v={a:p,b:x,length:g,reverse:f,dx:(x.x-p.x)/g,dz:(x.z-p.z)/g};p.edges.push(v),x.edges.push(v),i.push(v);for(let y=Math.floor(Math.min(p.x,x.x)/r);y<=Math.floor(Math.max(p.x,x.x)/r);y++)for(let _=Math.floor(Math.min(p.z,x.z)/r);_<=Math.floor(Math.max(p.z,x.z)/r);_++){let w=`${y},${_}`;s.has(w)||s.set(w,[]),s.get(w).push(v)}}function a(u,f){let d=new Set;for(let p=Math.floor((u-10)/r);p<=Math.floor((u+10)/r);p++)for(let x=Math.floor((f-10)/r);x<=Math.floor((f+10)/r);x++)for(let g of s.get(`${p},${x}`)||[])d.add(g);return d}function l(u,f,d,p,x){let g=7,m=0;for(let v of a(u,f)){if(v===x||Math.abs(v.dx*d+v.dz*p)<.89)continue;let y=(u-v.a.x)*v.dx+(f-v.a.z)*v.dz;if(y<0||y>v.length)continue;let _=v.a.x+v.dx*y-u,w=v.a.z+v.dz*y-f,S=Math.hypot(_,w);S<2.05||S>=g||(g=S,m=d*w-p*_)}return m}for(let u of t.values()){let f=u.edges.slice();for(u.continuation=new Map;f.length>1;){let d=.02,p;for(let m=0;m<f.length;m++){let v=f[m],y=v.b===u?1:-1;for(let _=m+1;_<f.length;_++){let w=f[_],S=w.a===u?1:-1,T=(v.dx*w.dx+v.dz*w.dz)*y*S;T>d&&(d=T,p=[m,_])}}if(!p)break;let x=f.splice(p[1],1)[0],g=f.splice(p[0],1)[0];u.continuation.set(g,x),u.continuation.set(x,g)}}let c=[];function h(u,f){if(f.traced)return;let d=u,p=f,x=[d],g=[],m=0,v=0;for(;p&&!p.traced;){p.traced=!0,g.push(p);let S=p.a===d?p.b:p.a,T=p.a===d?1:-1,A=p.dx*T,M=p.dz*T,b=Math.min(p.length,32),E=l((d.x+S.x)/2,(d.z+S.z)/2,A,M,p);m+=Math.sign(E)*b,v+=T*b*(p.reverse?-1:1),d=S,x.push(d),p=d.continuation.get(p)}(m<-10||Math.abs(m)<=10&&v<0)&&(x.reverse(),g.reverse());let y=0,_=g.map((S,T)=>{let A=x[T],M=S.a===A?1:-1,b={track:S,a:A,start:y,dx:S.dx*M,dz:S.dz*M};return y+=S.length,S.span=b,b}),w={spans:_,length:y,closed:x.at(-1)===x[0],stops:[]};for(let S of _)S.trail=w;c.push(w)}for(let u of t.values())for(let f of u.edges)u.continuation.has(f)||h(u,f);for(let u of i)h(u.a,u);return{trails:c,edges:i,near:a,parallel:l}}function Ir(n,t,e){let{spans:i,length:s}=n,r=0,o=i.length-1,a=n.closed?(t%s+s)%s:Math.max(0,Math.min(s,t));for(;r<o;){let c=r+o+1>>1;i[c].start<=a?r=c:o=c-1}let l=i[r];return e.x=l.a.x+l.dx*(a-l.start),e.z=l.a.z+l.dz*(a-l.start),l}function zf(n,t){let e=n.continuation.get(t);if(!e)return[-t.dz,t.dx];let i=e.a===n==(t.a===n)?-1:1,s=t.dx+e.dx*i,r=t.dz+e.dz*i,o=s*t.dx+r*t.dz;return[-r/o,s/o]}function Nf(n,t,e,i,s,r,o,a,l){let c=new Nt(l),h=r-o/2,u=r+o/2,f=[[e.a.x+i[0]*h,e.a.z+i[1]*h],[e.a.x+i[0]*u,e.a.z+i[1]*u],[e.b.x+s[0]*u,e.b.z+s[1]*u],[e.b.x+s[0]*h,e.b.z+s[1]*h]];for(let d of[0,1,2,0,2,3])n.push(f[d][0],a,f[d][1]),t.push(c.r,c.g,c.b)}function dh(n,t,e){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new De(i);return s.colorSpace=fe,s.anisotropy=4,new ye({map:s})}function Fv(n,t,e,i,s,r,o,a){let l=n.props,c=Math.atan2(i,s),h=(g,m,v)=>[t+i*m-s*g,v,e+s*m+i*g],u=(g,m,v,y,_,w,S)=>l.box(...h(g,m,v),y,_,w,S,c),f=Array.isArray(r)?r[2]:r.en,d=Array.isArray(r)?r[3]:r.zh;if(o%4!==1&&a.length>120){u(-1.71,-1.25,.078,1.14,.156,11.6,11183773),u(-1.19,-1.25,.161,.08,.009,11.55,15255401),u(-1.71,-1,2.57,1.23,.15,9.5,14803676),u(-1.13,-1,2.52,.038,.055,9.43,4746077),u(-2.23,-2.48,1.11,.05,.065,6.35,10528935),u(-2.23,-2.48,.43,.05,.065,6.35,10528935);for(let g of[-6,-3,0,3])l.rod(h(-2.19,g,.16),h(-2.19,g,2.52),.044,11515570);for(let g=-5.5;g<=.7;g+=.47)l.rod(h(-2.23,g,.41),h(-2.23,g,1.12),.016,10265761);u(-1.91,-2.25,.61,.42,.12,2.9,7042929),u(-2.11,-2.25,.37,.07,.47,2.7,8227459)}l.rod(h(-1.75,4.4,.12),h(-1.75,4.4,2.63),.048,5993832);let x=f||d?dh((g,m,v)=>{g.fillStyle="#f3f0e2",g.fillRect(0,0,m,v),g.fillStyle="#285b48",g.fillRect(0,0,m,31),g.textAlign="center",g.fillStyle="#fff",g.font="bold 20px sans-serif",g.fillText("\u96FB\u8ECA\u7AD9  TRAM STOP",m/2,23,m-12),g.fillStyle="#203731",g.font="bold 26px sans-serif",g.fillText(d||"",m/2,63,m-12),g.font="bold 18px sans-serif",g.fillText(f||"",m/2,92,m-10)},256,104):null;n.signs.push({x:t+i*4.4+s*1.75,z:e+s*4.4-i*1.75,yaw:c,signMaterial:x})}function Ov(n,t,e,i){let s=new Map;function r(h,u){let f=Dv(h,u,$i);return s.has(f)||s.set(f,{x:Math.floor(h/$i)*$i+$i/2,z:Math.floor(u/$i)*$i+$i/2,rails:[],colors:[],wires:[],props:uh(),signs:[]}),s.get(f)}for(let h of t.edges){let{a:u,b:f}=h,d=r((u.x+f.x)/2,(u.z+f.z)/2),p=zf(u,h),x=zf(f,h);for(let g of[-1,1]){let m=g*hh/2;Nf(d.rails,d.colors,h,p,x,m,.145,.032,3618354),Nf(d.rails,d.colors,h,p,x,m+g*.019,.063,.036,10527391)}d.wires.push(u.x,Ki,u.z,f.x,Ki,f.z)}for(let h of t.trails){let u={};for(let f=14;f<h.length-3;f+=34){let{dx:d,dz:p,track:x}=Ir(h,f,u),{x:g,z:m}=u,v=t.parallel(g,m,d,p,x);if(v<0)continue;let y=r(g,m),_,w=i.around(g,m);for(let A=4.95;A<16;A+=.5){let M=g+A*p,b=m-A*d,E=i.nearest(M,b,null,null,w,!0);if(!(E&&E.d<E.e.r.w/2+.55)){_=[M,0,b];break}}if(!_)continue;let S=[_[0],6.32,_[2]],T=[g-p*(v+.25),5.93,m+d*(v+.25)];y.props.rod(_,S,.085,6517611),y.props.rod(_,[_[0],.62,_[2]],.12,5595739),y.wires.push(...S,...T,g,Ki+.42,m,g,Ki,m),v&&y.wires.push(...T,T[0],Ki,T[2])}}let o=[];for(let[h,u]of e.entries()){let[f,d]=Array.isArray(u)?u:u.p||[u.x,u.z],p=9,x;for(let M of t.near(f,d)){let b=Math.max(0,Math.min(M.length,(f-M.a.x)*M.dx+(d-M.a.z)*M.dz)),E=M.a.x+M.dx*b,C=M.a.z+M.dz*b,L=Math.hypot(f-E,d-C);L>=p||(p=L,x={x:E,z:C,t:b,edge:M})}if(!x)continue;let{edge:g,t:m}=x,{trail:v,start:y,dx:_,dz:w}=g.span,S=y+(g.a===g.span.a?m:g.length-m);if(v.stops.some(M=>Math.abs(M-S)<16))continue;v.stops.push(S);let T=x.x,A=x.z;o.some(M=>(M.x-T)**2+(M.z-A)**2<3.4**2&&M.dx*_+M.dz*w>.6)||(o.push({x:T,z:A,dx:_,dz:w}),Fv(r(T,A),T,A,_,w,u,h,v))}let a=dh((h,u,f)=>{h.fillStyle="#f5f3e7",h.fillRect(0,0,u,f),h.fillStyle="#2d5e4d",h.fillRect(10,10,u-20,88),h.textAlign="center",h.fillStyle="white",h.font="bold 65px sans-serif",h.fillText("\u96FB",u/2,77),h.fillStyle="#2d5e4d",h.font="bold 29px sans-serif",h.fillText("\u96FB\u8ECA\u7AD9",u/2,142),h.font="bold 17px sans-serif",h.fillText("TRAM STOP",u/2,177)},128,192)||new ye({color:16118759}),l=new Pe(.37,.54),c=[];for(let h of s.values()){let u=new he;if(u.visible=!1,c.push({x:h.x,z:h.z,group:u}),h.rails.length){let d=new ee;d.setAttribute("position",new Wt(h.rails,3)),d.setAttribute("color",new Wt(h.colors,3)),d.computeVertexNormals();let p=new $t(d,Iv);p.receiveShadow=!0,u.add(p)}let f=h.props.finish();if(f){let d=new $t(f,Pv);d.receiveShadow=!0,u.add(d)}if(h.wires.length){let d=new ee;d.setAttribute("position",new Wt(h.wires,3)),u.add(new ra(d,Lv))}for(let{x:d,z:p,yaw:x,signMaterial:g}of h.signs){let m=new $t(l,g||a);m.scale.x=g?2.6:1,m.rotation.y=x+Math.PI/2,m.position.set(d+.055*Math.cos(x),2.37,p-.055*Math.sin(x));let v=m.clone();v.rotation.y+=Math.PI,v.position.set(d-.055*Math.cos(x),2.37,p+.055*Math.sin(x)),u.add(m,v)}n.add(u)}return(h,u)=>{for(let f of c)f.group.visible=Math.abs(f.x-h)<348&&Math.abs(f.z-u)<348}}function Bv(n){let[,t,e,i]=fh[n],s=uh(),r=uh(),o=2632747,a=8748137,l=n===0?6503723:t,c=s.box;c(0,.4,0,1.72,.33,8.18,o),c(0,.79,0,1.99,.51,8.44,t),c(0,2.64,0,2.01,.81,8.47,t),c(0,4.37,0,1.97,.23,8.48,t);for(let[f,d,p,x]of[[4.49,2.04,8.57,12104872],[4.56,1.96,8.51,14276297],[4.61,1.75,8.38,14144196],[4.65,1.48,8.22,13091252]])c(0,f,0,d,.085,p,x);for(let f of[-1,1]){c(f*1.004,2.7,0,.023,.47,7.98,e),c(f*1.022,2.425,0,.017,.044,8.33,i),c(f*1.004,.835,0,.024,.26,7.96,e),c(f*1.024,1.012,0,.025,.043,8.37,i);for(let[d,p]of[[1.65,1.22],[3.68,1.29]]){c(f,d+p/2-.024,0,.084,.064,8.42,t),c(f,d-p/2+.024,0,.084,.064,8.42,t);for(let x=0;x<=9;x++){let g=(x-4.5)*.928;if(c(f,d,g,.092,p,x===0||x===9?.14:.08,t),x===9)continue;let m=f===-1&&d<2&&(x===0||x===8),v=g+.464;if(r.pane(f*.989,d,v,.84,p-.12,f*Math.PI/2),m)c(f*1.027,d,v,.045,p,.037,l),c(f*1.036,d-.16,v-.1,.052,.28,.026,14990955),c(f*1.036,d-.16,v+.1,.052,.28,.026,14990955),c(f*1.005,.54,v,.08,.12,.88,o);else if(c(f*1.006,d-.12,v,.035,.035,.85,l),c(f*.73,d-.38,v,.46,.09,.42,5651761),c(f*.72,d-.17,v-.22,.44,.46,.08,7754308),(x+n+ +(f>0))%3===0){let y=[7110800,7816017,10128229,4941408][(x+n)%4];c(f*.67,d-.12,v,.27,.44,.24,y);let _=x%2?13012584:11893854;s.rod([f*.67,d+.11,v],[f*.67,d+.34,v],.101,_),c(f*.67,d+.315,v-.046,.19,.105,.13,2565923)}}}}for(let f of[-1,1]){c(0,.78,f*4.28,1.78,.68,.2,t),c(0,.81,f*4.387,1.54,.49,.018,e),c(0,2.64,f*4.25,1.83,.82,.24,t),c(0,2.68,f*4.377,1.64,.54,.018,e),c(0,4.38,f*4.28,1.78,.26,.15,t),c(0,.36,f*4.34,1.78,.13,.14,o);for(let[d,p]of[[1.65,1.22],[3.68,1.29]]){r.pane(0,d,f*4.355,1.78,p-.09,f<0?Math.PI:0);for(let x of[-.886,-.298,.298,.886])c(x,d,f*4.37,.084,p,.1,t);c(0,d+p/2-.027,f*4.37,1.86,.058,.1,t),c(0,d-p/2+.027,f*4.37,1.86,.058,.1,t)}c(0,4.77,f*3.82,.89,.18,.26,e),s.rod([0,.729,f*4.4],[0,.729,f*4.45],.15,a),s.rod([0,.729,f*4.45],[0,.729,f*4.47],.115,f>0?16772523:15575649);for(let d of[-1,1])s.rod([d*.67,.56,f*4.4],[d*.67,.56,f*4.435],.054,10237738)}for(let f of[-1.52,1.52]){s.rod([-.69,.29,f],[.69,.29,f],.1,o);for(let d of[-hh/2,hh/2])s.rod([d-.09,.31,f],[d+.09,.31,f],.3,o),s.rod([d+.095,.31,f],[d+.11,.31,f],.178,5000521)}c(.43,1.47,3.58,.38,.64,.28,5076105),s.rod([.43,1.83,3.6],[.43,2.06,3.6],.12,12421988),c(.43,2.045,3.58,.24,.08,.24,2435883),c(0,4.76,.63,.46,.16,.51,o),s.rod([0,4.81,.64],[0,Ki-.04,-2.68],.047,o),s.rod([0,4.75,.17],[0,5.21,-.91],.024,a),c(0,Ki-.035,-2.69,.13,.064,.27,4275764);let h=new he,u=new $t(s.finish(),new en({vertexColors:!0,roughness:.55,metalness:.09}));return u.receiveShadow=!0,h.add(u,new $t(r.finish(),Uv)),h}function kv(){let n=[];function t(e,i,s,r,o,a,l,c=1){let h=new Pe(e,i);h.rotateY(a),h.translate(s,r,o);let u=h.attributes.uv;for(let f=0;f<u.count;f++)u.setXY(f,.001+u.getX(f)*(c-.002),1-(l+1)/4+.004+u.getY(f)*.242);n.push(h)}for(let e of[-1,1]){let i=e>0?0:Math.PI;t(.99,.32,0,2.68,e*4.39,i,1,.25),t(.85,.13,0,4.775,e*3.953,i,2,.25),t(5,.43,e*1.019,2.7,0,e*Math.PI/2,0)}return Bf(n)}function Hv(n,t){let[e,i,s,,r]=fh[n],[o,a]=Of[t],l=c=>"#"+c.toString(16).padStart(6,"0");return dh((c,h)=>{c.fillStyle=l(s),c.fillRect(0,0,h,128),c.fillStyle=l(i),c.fillRect(0,9,h,4),c.fillRect(0,115,h,4),c.textAlign="center",c.font="bold 53px serif",c.fillText(r,h/2,83,h-68),c.fillStyle="#1a2521",c.fillRect(0,128,256,128),c.fillStyle="#f8e6b4",c.font="bold 46px sans-serif",c.fillText(o,128,185,241),c.font="bold 24px sans-serif",c.fillText(a,128,226,244),c.fillStyle="#ede3c5",c.fillRect(0,256,256,128),c.fillStyle="#3f4e43",c.font="bold 87px sans-serif",c.fillText(String(e),128,351)},1024,512)}function Vv(){let t=new Uint8Array(4096);for(let s=0;s<32;s++){let r=(s-15.5)/16;for(let o=0;o<32;o++){let a=(o-15.5)/16;t[(s*32+o)*4+3]=Math.round(84*Math.exp(-((a*1.9)**4+(r*1.15)**10)))}}let e=new Wi(t,32,32);e.magFilter=e.minFilter=Ke,e.needsUpdate=!0;let i=new $t(new Pe(3.4,10.2),new ye({map:e,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.021,i}var Aa=7.2,Gv=1.25;function Wv(n){let t=[],e=n.length-(n.closed?0:4.6),i=n.stops.sort((o,a)=>o-a).filter(o=>o>12&&o<e-12),s=n.closed?0:4.6,r=0;for(let o of[...i,e]){let a=(o-s)/Aa,l=Math.min(Gv,a),c=!n.closed||s>0?l:0,h=!n.closed||o<e?l:0,u=a+(c+h)/2,f=o===e?0:6.4;t.push({from:s,to:o,start:r,duration:u,dwell:f,acceleration:c,braking:h}),s=o,r+=u+f}return{trips:t,cycle:r+(n.closed?0:3)}}function Ff(n,t){let e=0,i=n.trips.length-1;for(;e<i;){let o=e+i+1>>1;n.trips[o].start<=t?e=o:i=o-1}let s=n.trips[e],r=t-s.start;return r<s.acceleration?s.from+Aa*r*r/(2*s.acceleration):r<=s.duration-s.braking?s.from+Aa*(r-s.acceleration/2):r<=s.duration?s.to-Aa*(s.duration-r)**2/(2*s.braking):r<s.duration+s.dwell?s.to:null}function kf(n,t,e){if(!t.tracks?.length)return()=>{};let i=Nv(t.tracks),s=Ov(n,i,t.tramStops||[],e),r=[];for(let d of i.trails){if(d.length<58)continue;let p=Wv(d),x=d.spans.reduce((_,w)=>w.a.x<_.a.x?w:_),m=(d.spans.reduce((_,w)=>w.a.x>_.a.x?w:_).start-x.start+d.length)%d.length,v=d.spans.reduce((_,w)=>w.a.z>_.a.z?w:_).start,y=Math.max(1,Math.round(d.length/205));for(let _=0;_<y;_++){let w=(r.length+Math.round(d.length))%fh.length;r.push({trail:d,service:p,offset:(_+.34)*p.cycle/y,variant:w,west:x.start,eastboundLength:m,turnaround:v,model:null,labels:null})}}let o=new Map,a=new Map,l=kv(),c=Vv(),h={},u={},f={};return(d,p,x)=>{s(d,p);for(let g of r){let m=(x+g.offset)%g.service.cycle,v=Ff(g.service,m);if(v!==null){let T=Ir(g.trail,v,h);if(Math.abs(h.z-3307)<8&&Math.abs(h.x-1510)<44&&(x%32<16||x%32>30)){let A=T.dx>0?1494-h.x:h.x-1527;if(A>=-2&&A<10){let M=x-(g.lastTime??x),b=Math.min(M,Math.max(0,M*(1-A/10)));g.offset=(g.offset-b+g.service.cycle)%g.service.cycle,m=(x+g.offset)%g.service.cycle,v=Ff(g.service,m),v!==null&&Ir(g.trail,v,h)}}}g.lastTime=x;let y=v!==null&&(h.x-d)**2+(h.z-p)**2<255**2;if(g.model&&(g.model.visible=y),!y)continue;let _=(v-g.west+g.trail.length)%g.trail.length,w=0;g.trail.closed?w=+(_<g.eastboundLength):v<g.turnaround&&(w=2);let S=g.variant*Of.length+w;a.has(S)||a.set(S,Hv(g.variant,w)),g.model||(o.has(g.variant)||o.set(g.variant,Bv(g.variant)),g.model=o.get(g.variant).clone(),g.model.add(c.clone()),g.labels=new $t(l,a.get(S)),g.labels.material&&g.model.add(g.labels),n.add(g.model)),g.labels.material=a.get(S),Ir(g.trail,v+1.52,u),Ir(g.trail,v-1.52,f),g.model.position.set((u.x+f.x)/2,0,(u.z+f.z)/2),g.model.rotation.y=Math.atan2(u.x-f.x,u.z-f.z)}}}var Te=.135,ii=128,Ji=32,Ca=9148054,Gs=4279888,Xv=11119008,Yv=4683879,qv='Arial, "Noto Sans CJK TC", "PingFang TC", sans-serif',Zv=/^(primary|secondary|trunk)(?:_link)?$/,$v=[["Sham Shui Po","\u6DF1\u6C34\u57D7",-785,-2292],["Prince Edward","\u592A\u5B50",-175,-1601],["Mong Kok","\u65FA\u89D2",-69,-1057],["Mong Kok East","\u65FA\u89D2\u6771",272,-1330],["Olympic","\u5967\u904B",-1005,-867],["Yau Ma Tei","\u6CB9\u9EBB\u5730",57,-334],["Jordan","\u4F50\u6566",172,558],["Tsim Sha Tsui","\u5C16\u6C99\u5480",240,1373],["East Tsim Sha Tsui","\u5C16\u6771",449,1535],["Kowloon","\u4E5D\u9F8D",-865,562],["Austin","\u67EF\u58EB\u7538",-350,638],["Hung Hom","\u7D05\u78E1",1262,786],["Ho Man Tin","\u4F55\u6587\u7530",1303,69],["To Kwa Wan","\u571F\u74DC\u7063",1818,-772],["Whampoa","\u9EC3\u57D4",2013,561],["Nam Cheong","\u5357\u660C",-1699,-1801],["Shek Kip Mei","\u77F3\u7864\u5C3E",-115,-2425],["Sung Wong Toi","\u5B8B\u7687\u81FA",2171,-1751],["Kennedy Town","\u5805\u5C3C\u5730\u57CE",-4288,3187],["HKU","\u9999\u6E2F\u5927\u5B78",-3554,2882],["Sai Ying Pun","\u897F\u71DF\u76E4",-2819,2720],["Sheung Wan","\u4E0A\u74B0",-1788,2570],["Hong Kong","\u9999\u6E2F",-1289,2911],["Central","\u4E2D\u74B0",-1142,3134],["Admiralty","\u91D1\u9418",-506,3432],["Wan Chai","\u7063\u4ED4",295,3590],["Exhibition Centre","\u6703\u5C55",586,3144],["Causeway Bay","\u9285\u947C\u7063",1374,3319],["Tin Hau","\u5929\u540E",2258,3070],["Fortress Hill","\u70AE\u53F0\u5C71",2402,2485],["North Point","\u5317\u89D2",3169,2114],["Quarry Bay","\u9C02\u9B5A\u6D8C",4018,2418],["Tai Koo","\u592A\u53E4",4773,2809],["Sai Wan Ho","\u897F\u7063\u6CB3",5388,3142],["Shau Kei Wan","\u7B72\u7B95\u7063",6068,3426],["Heng Fa Chuen","\u674F\u82B1\u90A8",7183,3691],["Chai Wan","\u67F4\u7063",6917,5027],["Ocean Park","\u6D77\u6D0B\u516C\u5712",445,6805],["Wong Chuk Hang","\u9EC3\u7AF9\u5751",-256,6881],["Lei Tung","\u5229\u6771",-1450,7541],["South Horizons","\u6D77\u6021\u534A\u5CF6",-2194,7426]];function Pr(n,t,e=Ji){return`${Math.floor(n/e)},${Math.floor(t/e)}`}function ji(n,t,e,i,s,r){for(let o=Math.floor(e/Ji);o<=Math.floor(s/Ji);o++)for(let a=Math.floor(i/Ji);a<=Math.floor(r/Ji);a++){let l=`${o},${a}`;n.has(l)||n.set(l,[]),n.get(l).push(t)}}function Kv(n,t){let e=new Map,i=new Map;for(let l of n)if(!(!(l.w>2)||l.tunnel))for(let c=1;c<l.p.length;c++){let[h,u]=l.p[c-1],[f,d]=l.p[c],p=Math.hypot(f-h,d-u);if(p<.06)continue;let x={x:h,z:u,length:p,dx:(f-h)/p,dz:(d-u)/p,half:l.w/2,kind:l.kind,name:l.en||l.name,zh:l.zh},g=x.half+20;ji(e,x,Math.min(h,f)-g,Math.min(u,d)-g,Math.max(h,f)+g,Math.max(u,d)+g)}for(let l of t){let c=l.p.map(u=>u[0]),h=l.p.map(u=>u[1]);ji(i,l.p,Math.min(...c),Math.min(...h),Math.max(...c),Math.max(...h))}function s(l,c){for(let h of i.get(Pr(l,c))||[]){let u=!1;for(let f=0,d=h.length-1;f<h.length;d=f++){let[p,x]=h[f],[g,m]=h[d];x>c!=m>c&&l<(g-p)*(c-x)/(m-x)+p&&(u=!u)}if(u)return!0}return!1}function r(l,c){let h=1/0;for(let u of e.get(Pr(l,c))||[]){let f=Math.max(0,Math.min(u.length,(l-u.x)*u.dx+(c-u.z)*u.dz));h=Math.min(h,Math.hypot(l-u.x-f*u.dx,c-u.z-f*u.dz)-u.half)}return h}function o(l,c,h){let u=[];for(let f of e.get(Pr(l,c))||[]){let d=Math.max(0,Math.min(f.length,(l-f.x)*f.dx+(c-f.z)*f.dz)),p=f.x+d*f.dx,x=f.z+d*f.dz,g=Math.sign((c-x)*f.dx-(l-p)*f.dz)||1,m=-f.dz*g,v=f.dx*g,y=Math.hypot(l-p,c-x)-f.half;if(y>h||y<-5)continue;let _={x:p+m*(f.half+.6),z:x+v*(f.half+.6),dx:f.dx*g,dz:f.dz*g},w=Math.hypot(l-_.x,c-_.z)+(Zv.test(f.kind)?0:1.4);u.push({..._,edge:f,score:w})}return u.sort((f,d)=>f.score-d.score),u.find(f=>r(f.x,f.z)>.19&&!s(f.x,f.z))}function a(l,c=0,h=0){for(let u of[-c/2,0,c/2])for(let f of[-h/2,h/2]){let d=Et(l,u,f);if(r(d.x,d.z)<.16||s(d.x,d.z))return!1}return!0}return{curb:o,roadClearance:r,insideBuilding:s,free:a}}function Et(n,t,e){return{...n,x:n.x+n.dx*t-n.dz*e,z:n.z+n.dz*t+n.dx*e}}function Lr(n,t){let e=Math.hypot(t[0]-n[0],t[1]-n[1]);return{x:n[0],z:n[1],dx:(t[0]-n[0])/e,dz:(t[1]-n[1])/e,length:e}}function Jv(){let n=[],t=new Map,e=1024;function i(s,r,o,a){if(t.has(s))return t.get(s);let l=n.at(-1);if(l&&l.x+r+2>e&&(l.x=2,l.y+=l.row,l.row=0),!l||l.y+o+2>e){let d=document.createElement("canvas");d.width=d.height=e;let p=new De(d);p.colorSpace=fe,p.anisotropy=4,l={c:d.getContext("2d"),x:2,y:2,row:0,material:new ye({map:p,alphaTest:.42,toneMapped:!1})},n.push(l)}let{x:c,y:h,c:u}=l;u.save(),u.translate(c,h),u.beginPath(),u.rect(0,0,r,o),u.clip(),a(u,r,o),u.restore();let f={material:l.material,u:(c+.5)/e,v:1-(h+o-.5)/e,U:(c+r-.5)/e,V:1-(h+.5)/e};return t.set(s,f),l.x+=r+4,l.row=Math.max(l.row,o+4),f}return i}function Gf(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#ba172b",n.beginPath(),n.arc(0,0,1,0,Math.PI*2),n.fill(),n.lineWidth=.13,n.lineCap="round",n.strokeStyle="white",n.beginPath(),n.moveTo(0,-.68),n.lineTo(0,.68),n.moveTo(-.51,-.53),n.bezierCurveTo(-.53,-.19,-.21,-.12,0,-.12),n.bezierCurveTo(.21,-.12,.53,-.19,.51,-.53),n.moveTo(-.51,.53),n.bezierCurveTo(-.53,.19,-.21,.12,0,.12),n.bezierCurveTo(.21,.12,.53,.19,.51,.53),n.stroke(),n.restore()}function nn(n,t,e,i,s,r,o=600){n.font=`${o} ${r}px ${qv}`,n.fillText(t,e,i,s)}function Hf(n,t,e,i){return n(`mtr:${t}:${i}`,256,64,s=>{s.fillStyle="#30363c",s.fillRect(0,0,256,64),s.fillStyle="#51595e",s.fillRect(0,59,256,5),Gf(s,31,32,21),s.fillStyle="#f3f5f7",nn(s,e,61,29,i?123:179,22),nn(s,t,61,48,i?123:179,16),i&&(s.fillStyle="#178653",s.fillRect(188,9,23,46),s.fillStyle="#f7fcf6",nn(s,"\u51FA\u53E3",189,28,20,12),nn(s,"EXIT",191,44,17,8),s.fillStyle="#267293",s.fillRect(214,9,38,46),s.fillStyle="#f7fbff",nn(s,i,218,44,30,29,700))})}function jv(n,t,e){let i=t.name||"Bus Stop",s=t.zh||t["name:zh"]||"\u5DF4\u58EB\u7AD9",r=`bus:${e}:${i}:${s}`;return n(r,96,128,o=>{o.fillStyle=e?"#ffd439":"#b51728",o.fillRect(0,0,96,128),o.fillStyle=e?"#173c75":"#f9f7ec",nn(o,e?"\u57CE\u5DF4 CITYBUS":"\u4E5D\u5DF4 KMB",7,19,83,17,750),o.fillStyle="#f5f2e9",o.fillRect(5,27,86,95),o.fillStyle="#16202b",nn(o,s,10,43,76,13),nn(o,i,10,54,76,9);for(let a=62;a<115;a+=11)o.fillStyle=a===62?e?"#244b76":"#a32230":"#575e62",o.fillRect(10,a,16,6),o.fillStyle="#959da0",o.fillRect(31,a,49,2),o.fillRect(31,a+4,34,1)})}function Qv(n){return n("kmb-middle-road",128,160,t=>{t.fillStyle="#ad1c36",t.beginPath(),t.arc(64,62,59,0,Math.PI*2),t.fill(),t.fillRect(9,127,110,31),t.fillStyle="#f7f3ee",nn(t,"\u4E5D\u5DF4 KMB",30,27,67,17,750),nn(t,"BUS STOP",29,105,70,17,750),nn(t,"\u5C16\u6C99\u5480\u4E2D\u9593\u9053",23,139,84,11),nn(t,"MIDDLE ROAD TSIM SHA TSUI",17,153,95,8,750),t.fillRect(20,37,88,50),t.strokeStyle="#a7a2a0",t.beginPath();for(let e=1;e<4;e++)t.moveTo(20+22*e,37),t.lineTo(20+22*e,87),t.moveTo(20,37+12.5*e),t.lineTo(108,37+12.5*e);t.stroke(),t.fillStyle="#313032",nn(t,"\u8DEF\u7DDA\u865F  ROUTE NOS.",26,47,75,9,750);for(let e=54;e<81;e+=12)for(let i=26;i<100;i+=22)t.fillRect(i,e,10,5)})}function ty(n){let t=new Map,e=new Be,i=new Be({transparent:!0,opacity:.39,depthWrite:!1}),s=new Ie(1,1,1),r=new pe,o=new Nt;function a(f){let d=Pr(f.x,f.z,ii);return t.has(d)||t.set(d,{x:(Math.floor(f.x/ii)+.5)*ii,z:(Math.floor(f.z/ii)+.5)*ii,boxes:new Map,faces:new Map}),t.get(d)}function l(f,d,p,x,g,m,v=!1,y=0,_=0){let w=a(f),S=v?i:e;w.boxes.has(S)||w.boxes.set(S,[]),w.boxes.get(S).push({p:f,y:d,length:p,height:x,width:g,hex:m,roll:y,pitch:_})}function c(f,d,p,x,g,m,v=g){let y=Lr([f.x,f.z],[p.x,p.z]);y.length<.025||l(Et(y,y.length/2,0),(d+x)/2,Math.hypot(y.length,x-d),g,v,m,!1,0,Math.atan2(x-d,y.length))}function h(f,d,p,x,g,m=!1){let v=a(f);v.faces.has(g.material)||v.faces.set(g.material,{pos:[],uv:[]});let{pos:y,uv:_}=v.faces.get(g.material),w=Et(f,(m?1:-1)*p/2,0),S=Et(f,(m?-1:1)*p/2,0),T=[w.x,d-x/2,w.z],A=[S.x,d-x/2,S.z],M=[w.x,d+x/2,w.z],b=[S.x,d+x/2,S.z];y.push(...T,...A,...b,...T,...b,...M);let{u:E,v:C,U:L,V:z}=g;_.push(E,C,L,C,L,z,E,C,L,z,E,z)}function u(){for(let p of t.values()){let x=new he;for(let[g,m]of p.boxes){let v=new tn(s,g,m.length);for(let y=0;y<m.length;y++){let{p:_,y:w,length:S,height:T,width:A,hex:M,roll:b,pitch:E}=m[y];r.position.set(_.x,w,_.z),r.rotation.set(b,-Math.atan2(_.dz,_.dx),E,"YZX"),r.scale.set(S,T,A),r.updateMatrix(),v.setMatrixAt(y,r.matrix),v.setColorAt(y,o.setHex(M))}v.receiveShadow=g===e,x.add(v)}for(let[g,{pos:m,uv:v}]of p.faces){let y=new ee;y.setAttribute("position",new Wt(m,3)),y.setAttribute("uv",new Wt(v,2)),x.add(new $t(y,g))}p.boxes.clear(),p.faces.clear(),p.chunk=x,x.visible=!1,n.add(x)}let f=1/0,d=1/0;return(p,x)=>{if(!(Math.abs(f-p)<12&&Math.abs(d-x)<12)){f=p,d=x;for(let g of t.values())g.chunk.visible=Math.abs(p-g.x)<415&&Math.abs(x-g.z)<415}}}return{box:l,beam:c,sign:h,flush:u}}function ey(n,t){if(n.z>1200&&n.z<1850&&n.x>90&&n.x<700)return/^[J-NP-R]/.test(n.ref)?["East Tsim Sha Tsui","\u5C16\u6771"]:["Tsim Sha Tsui","\u5C16\u6C99\u5480"];if(n.x>-1390&&n.x<-935&&n.z>3e3&&n.z<3270)return["Central","\u4E2D\u74B0"];let e=["MTR","\u6E2F\u9435"],i=390;for(let[s,r,o,a]of t){let l=Math.hypot(o-n.x,a-n.z);if(l<310&&[n.station,n.name].some(c=>c===s||c===r))return[s,r];l<i&&(i=l,e=[s,r])}return e}function ph(n,t,e,i,s,r,o,a=!1,l=5){let c=s/l,h=u=>e+r*(1-(2*u/s)**2);for(let u=0;u<l;u++){let f=u*c-s/2,d=f+c,p=h(f),x=h(d),g=-Math.atan2(x-p,c);n.box(Et(t,0,(f+d)/2),(p+x)/2,i,.09,Math.hypot(c,x-p)+.025,o,a,g)}}function ny(n,t,e){n.box(t,3.39,7.2,.52,8.25,11579306),n.box(Et(t,7.2/2,0),1.69,.28,3.38,8.25,2764848),n.box(t,Te+.11,7.2,.22,8.25,7304561);for(let l of[-1,1]){let c=Et(t,0,l*3.895);n.box(c,1.68,7.2,3.36,.46,11579306),n.box(Et(c,0,-l*.27),.96,7.2-.66,.047,.05,Ca)}for(let l=0;l<3;l++){let c=.084*(l+1);n.box(Et(t,-7.2/2-.9+l*.32,0),Te+c/2,.33,c,8.25-.48,11579306)}n.box(Et(t,-7.2/2-1.13,0),Te+.01,.33,.02,8.25-.48,13675863),n.box(Et(t,-7.2/2-2.58,.7),Te+.01,2.6,.02,.31,13675863);let a={...Et(t,-7.2/2-.045,0),dx:-t.dz,dz:t.dx};n.box(a,3.15,8.25-.85,.41,.14,Gs),n.sign(Et(a,0,.078),3.15,2.6,.4,e),n.box(Et(t,0,-8.25/2),2.5,1.75,.44,.12,Gs),n.sign(Et(t,0,-8.25/2-.065),2.5,1.75,.438,e,!0)}function iy(n,t,e,i,s,r){let[o,a]=ey(i,s),l=String(i.ref||"").trim().slice(0,4),c=e.curb(i.x,i.z,21);if(o==="Central"&&l==="K"){let B={x:i.x,z:i.z,dx:.294,dz:-.956},N=Et(B,-4,0);e.free(N,7.2,8.25)&&ny(n,N,Hf(t,o,a,l));return}if(!c)return;let h=`${o}:${l}`;if(r.some(B=>B.unique===h&&Math.hypot(B.x-i.x,B.z-i.z)<6))return;r.push({x:i.x,z:i.z,unique:h});let u=Hf(t,o,a,l),f=t("mtr-roundel",64,64,B=>Gf(B,32,32,29)),d=/SOGO|Landmark|iSQUARE|World-Wide House|Alexandra House|Hysan Place|Chater House|Times Square|K11/i.test(i.destination||i.name),p=e.insideBuilding(i.x,i.z),x=[Et(c,0,.25),Et(c,1.4,.4),Et(c,-1.4,.4),c].find(B=>e.free(B,.45,.23)),g={x:i.x,z:i.z,dx:c.dx,dz:c.dz},m;for(let[B,N]of[[5.6,2.7],[4.5,2.15],[3.4,1.55]]){if(d||p||m)break;let X=[g,Et(c,0,N/2+.15),Et(c,1.8,N/2+.15),Et(c,-1.8,N/2+.15)].find(U=>Math.hypot(i.x-U.x,i.z-U.z)<6.8&&e.free(U,B,N));X&&(m={p:X,length:B,width:N})}if(x){let B=x;n.box(B,Te+1.39,.115,2.78,.105,Ca),n.box(B,Te+.065,.24,.13,.23,Gs),n.sign(Et(B,0,.065),2.84,.63,.63,f),n.sign(Et(B,0,-.065),2.84,.63,.63,f,!0),m||(n.box(B,2.31,1.16,.29,.095,Gs),n.sign(Et(B,0,.052),2.31,1.15,.2875,u),n.sign(Et(B,0,-.052),2.31,1.15,.2875,u,!0))}if(!m)return;let{p:v,length:y,width:_}=m,w=2.6,S=o==="Mong Kok"&&l==="D2",T=o==="Mong Kok"||o==="Tsim Sha Tsui",A=T?11186605:7568757,M=T?7837582:4024153,b=T?9870747:10921112;n.box(v,Te+.016,y,.032,_,3423293);for(let B=0;B<7;B++){let N=Et(v,-y*.27+B*y*.075,0);n.box(N,Te+.025,y*.072,.033,_-.27,B===0?13742156:B%2?5594716:6383973),n.box(Et(N,-y*.034,0),Te+.047,.026,.008,_-.28,B===0?15844428:10462106)}n.box(Et(v,y/2-.11,0),1.13,.16,2,_-.14,2502192),n.box(Et(v,-y/2-.23,0),Te+.009,.34,.018,_*.81,11900228);for(let B of[-1,1]){let N=Et(v,0,B*(_/2-.08));n.box(N,Te+.53,y,1.06,.15,b),n.box(N,1.26,y+.05,.1,.2,A),n.box(N,1.92,y-.22,1.19,.035,Yv,!0),n.box(N,w-.1,y+.1,.18,.12,A),n.box(Et(N,.34,-B*.16),.98,y*.68,.037,.046,11909032);for(let Y of[-.48,-.17,.17,.48])n.box(Et(N,Y*y,0),1.95,.075,1.26,.095,A)}if(ph(n,v,w,y+.58,_+.47,.16,M,T),S){let B=Et(v,-y/2-.45,0);n.box(B,w+.105,1.18,.22,_+.74,12106418);for(let N of[-1,1]){let Y=Et(v,-y/2+.07,N*(_/2-.07));n.box(Y,Te+1.18,.29,2.32,.28,11449003),n.box(Et(Y,-.155,0),Te+1.24,.025,1.58,.045,10102577)}}let E=Et(v,-y/2-.06,0),C={x:E.x,z:E.z,dx:-v.dz,dz:v.dx};n.box(C,w-.15,_,_/4,.11,Gs),n.sign(Et(C,0,.062),w-.15,_,_/4,u);let L=Et(v,0,-_/2),z=Math.min(y*.63,2.75);n.box(L,w-.35,z,z/4,.12,Gs),n.sign(Et(L,0,-.067),w-.35,z,z/4,u,!0)}function Ra(n,t,e){let i=Math.floor(t.x/Ji),s=Math.floor(t.z/Ji);for(let r=i-1;r<=i+1;r++)for(let o=s-1;o<=s+1;o++)if((n.get(`${r},${o}`)||[]).some(a=>Math.hypot(t.x-a.x,t.z-a.z)<e))return!0;return!1}function sy(n,t,e,i,s,r,o){let a=e.curb(i.x,i.z,9);if(!a||Ra(r,a,4.8))return;let l=Et(a,0,.17);if(!e.free(l,.65,.2))return;ji(r,l,l.x,l.z,l.x,l.z);let c=/ctb|citybus|城巴|nwfb|新巴/i.test(i.operator||"")||!i.operator&&i.z>2160,h=c?15778865:12000561,u=!c&&i.name==="Middle Road Tsim Sha Tsui",f=i.zh||(a.edge.name&&i.name?.includes(a.edge.name)?a.edge.zh:void 0),d=u?Qv(t):jv(t,{...i,zh:f},c),p=u?.76:.62,x=u?.95:.827;n.box(l,Te+1.03,.088,2.06,.088,c?2377067:Ca),n.box(l,Te+.075,.2,.15,.18,Ca),u||n.box(l,2.17,p,x,.085,h),n.sign(Et(l,0,.049),2.17,p,x,d),n.sign(Et(l,0,-.049),2.17,p,x,d,!0);let g=i.shelter==="yes"||i.shelter===!0||Ra(s,l,12),m=/Nathan Road|Salisbury Road|Hennessy Road|Des Voeux Road Central|Queensway|Gloucester Road/.test(a.edge.name||"");if(!g&&(i.shelter==="no"||!m||!i.name)||Ra(o,l,22))return;let v=[4.4,-4.4,5.8,-5.8].map(S=>Et(l,S,1.08)).find(S=>e.free(S,6.4,1.73));if(!v)return;ji(o,v,v.x,v.z,v.x,v.z);let y=c?6783624:7439226,_=7897727;for(let S of[-2.66,0,2.66]){let T=Et(v,S,.65);n.box(T,Te+1.19,.13,2.38,.14,_),n.box(Et(T,0,-.4),2.52,.097,.12,1.2,_)}ph(n,v,2.62,6.05,1.94,.19,y),n.box(Et(v,0,-.94),2.6,6.11,.16,.095,_),n.box(Et(v,0,-.996),2.61,6.12,.046,.018,h),n.box(Et(v,0,.67),1.44,5.35,1.38,.033,7442313,!0),n.box(Et(v,0,.65),.76,5.4,.079,.1,_),n.box(Et(v,-1.58,.3),Te+.48,1.58,.115,.35,10199448),n.box(Et(v,-1.58,.31),Te+.22,.11,.44,.28,_);let w=t("bus-shelter",192,40,S=>{S.fillStyle="#ebc741",S.fillRect(0,0,192,40),S.fillStyle="#20282b",nn(S,"\u5DF4\u58EB\u7AD9  BUS STOP",12,29,165,23,750)});n.sign(Et(v,1.92,-.999),2.602,1.18,.245,w,!0)}function Vf(n,t){let e=n.z>1320&&n.z<1870&&n.x>340&&n.x<1080,i=n.z>-1400&&n.z<-1120&&n.x>-155&&n.x<160,s=n.z>3070&&n.z<3730&&n.x>-550&&n.x<1100,r=n.z>2710&&n.z<3280&&n.x>-1750&&n.x<-570,o=e;return{roofed:t.covered==="yes"||t.covered===!0||t.covered!=="no"&&(e||s),roof:e?5536360:i?4153688:r?12173242:11120808,deck:r?9608602:Xv,trim:o?14146004:i?11770766:s?12107181:10397604,handrail:r?9676200:7437944,truss:o,glazed:e||r}}function ry(n){let t=[];for(let e=0;e<n.length;e++){let i=n[e],s=t.at(-1),r=n[e+1];if(s){let o=Lr(s,i);if(o.length<.18)continue;if(r){let a=Lr(i,r);if(a.length>.2&&o.dx*a.dx+o.dz*a.dz>.9986)continue}}t.push(i)}return t}function oy(n,t,e,i,s,r,o){t.roadClearance(i.x,i.z)<.85||t.insideBuilding(i.x,i.z)||Ra(e,i,8.6)||(ji(e,i,i.x,i.z,i.x,i.z),n.box(i,Te+.12,1.02,.24,1.27,10001813),n.box(i,(s+Te-.51)/2,.71,s-Te-.51,o>4?.95:.78,r.deck),n.box(i,s-.66,1.22,.31,Math.min(2.6,o-.45),r.deck))}function ay(n,t,e,i,s,r,o){let a=Math.max(1,Math.ceil(i.length/5.7)),l=i.length/a;for(let c=0;c<a;c++){let h=Et(i,l*(c+.5),0),u=l+.04;n.box(h,r-.28,u,.55,s,o.deck),n.box(h,r+.023,u,.052,s,8752514),o.roofed&&(ph(n,h,r+2.82,u,s+.43,o.truss?.17:.3,o.roof,!1,3),n.box(Et(h,-.5*l+.1,0),r+2.77,.13,.11,s+.24,o.trim));for(let f of[-1,1]){let d=Et(h,0,f*(s/2-.075));if(n.box(d,r-.03,u,.2,.12,o.trim),n.box(d,r+1.06,u,.055,.066,o.handrail),n.box(d,r+.26,u,.045,.046,o.handrail),o.glazed?n.box(d,r+.62,u-.04,.81,.042,7312784,!0):(n.sign(Et(d,0,.012),r+.65,l,.8,o.rails),n.sign(Et(d,0,-.012),r+.65,l,.8,o.rails,!0)),o.roofed){let p=Et(d,-.5*l+.055,0);n.box(p,r+1.4,.14,2.83,.14,o.trim),n.box(Et(d,0,f*.17),r+2.79,u,.12,.095,o.trim),o.truss&&l>2.3&&(n.beam(p,r+.04,Et(d,0,0),r+2.7,.14,o.trim,.13),n.beam(Et(d,0,0),r+2.7,Et(d,.49*l,0),r+.04,.14,o.trim,.13))}}}if(i.length>4.5){let c=Math.max(2,Math.ceil(i.length/5));for(let h=0;h<=c;h++){let u=Et(i,i.length*h/c,0);(h===0||h===c||h%4===0||t.roadClearance(u.x,u.z)<2.2)&&oy(n,t,e,u,r,o,s)}}}function ly(n,t,e,i,s,r,o){let a=o?e.slice().reverse():e,l=[],c=0;for(let u=1;u<a.length;u++){let f=Lr(a[u-1],a[u]);f.length<.18||(l.push({...f,offset:c}),c+=f.length)}if(c<4)return;let h=(s-Te)/c;h=Math.min(h,.71);for(let u of l){let f=Math.ceil(u.length/.34),d=u.length/f,p=Et(u,u.length/2,0);if(s-(u.offset+u.length/2)*h<4.6&&t.roadClearance(p.x,p.z)<.15)return;for(let v=0;v<f;v++){let y=Et(u,d*(v+.5),0),_=s-(u.offset+d*v)*h;n.box(y,_-.18,d+.018,.36,i,r.deck),n.box(Et(y,d*.41,0),_+.012,.048,.025,i-.08,11183765)}let g=s-u.offset*h,m=g-u.length*h;for(let v of[-1,1]){let y=Et(u,0,v*i/2),_=Et(u,u.length,v*i/2);n.beam(y,g+.98,_,m+.98,.075,r.trim),n.beam(y,g+.25,_,m+.25,.05,r.handrail);for(let w=0;w<f;w+=3){let S=Et(y,w*d,0);n.box(S,g-w*d*h+.54,.035,.91,.035,r.handrail)}}r.roofed&&n.beam(u,g+2.62,Et(u,u.length,0),m+2.62,.11,r.roof,i+.28)}}function cy(n,t,e,i){let s=new Map,r=new Map,o=[],a=t("bridge-railings",256,32,l=>{l.fillStyle="#788680";for(let c=7;c<256;c+=16)l.fillRect(c,0,3,32)});for(let l of i){if(l.p.length<2||l.name==="Avenue of Stars")continue;let c=ry(l.p);if(c.length<2)continue;if(l.kind==="steps"||l.highway==="steps"){o.push({...l,p:c});continue}let h=[],u=!1;for(let x=1;x<c.length;x++){let g=Lr(c[x-1],c[x]),m=Math.max(2,Math.ceil(g.length/10));for(let v=0;v<=m;v++){let y=Et(g,g.length*v/m,0);e.roadClearance(y.x,y.z)<(l.covered==="yes"?8:3.5)&&(u=!0)}h.push(g)}if(!u)continue;let f=Vf(h[0],l);f.rails=a;let d=Math.max(1.55,Math.min(7,Number(l.width)||3.65)),p=5.62+Math.max(0,Math.min(2,(Number(l.layer)||1)-1))*2.54;for(let x of h)ay(n,e,s,x,d,p,f);for(let[x,g]of c)ji(r,{x,z:g,deckY:p},x-4,g-4,x+4,g+4)}for(let l of o){let c=l.p,h=c[0],u=c.at(-1),f=([g,m])=>(r.get(Pr(g,m))||[]).filter(v=>Math.hypot(g-v.x,m-v.z)<3.5).sort((v,y)=>Math.hypot(g-v.x,m-v.z)-Math.hypot(g-y.x,m-y.z))[0],d=f(h),p=f(u);if(!!d==!!p)continue;let x=d||p;ly(n,e,c,Math.max(1.45,Math.min(3,Number(l.width)||2.2)),x.deckY,Vf(x,l),!!p)}}function Wf(n,t){let e=new he;e.name="Mapped transit entrances, bus stops and footbridges";let i=ty(e),s=Jv(),r=Kv(t.roads||[],t.buildings||[]),o=new Map,a=new Map,l=new Map,c=$v.slice(),h=t.stations||[];for(let d of h)/MTR|香港鐵路/i.test(d.operator||"")&&!c.some(p=>p[0]===d.name)&&c.push([d.name,d.zh||"\u6E2F\u9435",d.x,d.z]);let u=[];for(let d of t.exits||[])iy(i,s,r,d,c,u);for(let d of t.busShelters||[]){let p=d.x??d[0],x=d.z??d[1];Number.isFinite(p)&&Number.isFinite(x)&&ji(o,{x:p,z:x},p,x,p,x)}let f=(t.busStops||[]).slice().sort((d,p)=>Math.floor(d.x/ii)-Math.floor(p.x/ii)||Math.floor(d.z/ii)-Math.floor(p.z/ii)||+(p.shelter==="yes")-+(d.shelter==="yes"));for(let d of f)sy(i,s,r,d,o,l,a);return cy(i,s,r,t.bridges||[]),n.add(e),i.flush()}var Ws=.135,hy=new Ie(1,1,1),uy=new F(0,1,0);function zr(n){return n.reduce(([t,e],i)=>[t+i[0]/n.length,e+i[1]/n.length],[0,0])}function _n(n){let t=n.reduce((e,[i,s],r)=>{let[o,a]=n[(r+1)%n.length];return e+i*a-s*o},0);return n.map(([e,i],s)=>{let[r,o]=n[(s+1)%n.length],a=Math.hypot(r-e,o-i),l=Math.sign(t)*(o-i)/a,c=Math.sign(t)*(e-r)/a;return{x:(e+r)/2,z:(i+o)/2,nx:l,nz:c,length:a,angle:Math.atan2(l,c)}}).filter(e=>e.length>.01)}function Si(n,t,e){return _n(n).reduce((i,s)=>s.length*(s.nx*t+s.nz*e)>i.length*(i.nx*t+i.nz*e)?s:i)}function ke(n,t,e=0){return[n.x+n.nz*t+n.nx*e,n.z-n.nx*t+n.nz*e]}function yn(n,t){let[e,i]=zr(n);return n.map(([s,r])=>[e+(s-e)*t,i+(r-i)*t])}function wi(n,t){let e=new he;e.name=t;let i=new Map,s=new Map,r=new Map,o=new pe,a=new F;function l(v){return s.has(v)||s.set(v,new Be({color:v,side:ge})),s.get(v)}function c(v){o.updateMatrix(),i.has(v)||i.set(v,[]),i.get(v).push(o.matrix.clone())}function h(v,y,_,w,S,T,A,M=0){o.position.set(v,y,_),o.rotation.set(0,M,0),o.scale.set(w,S,T),c(A)}function u(v,y,_,w,S,T,A,M=0){let[b,E]=ke(v,y,M+T/2);h(b,_,E,w,S,T,A,v.angle)}function f(v,y,_,w){a.set(y[0]-v[0],y[1]-v[1],y[2]-v[2]),o.position.set((v[0]+y[0])/2,(v[1]+y[1])/2,(v[2]+y[2])/2),o.scale.set(_,a.length(),_),o.quaternion.setFromUnitVectors(uy,a.normalize()),c(w)}function d(v,y,_=0,w=0,S=0){let T=new $t(v,l(y));return T.position.set(_,w,S),r.has(y)||r.set(y,[]),r.get(y).push(T),T}function p(v,y,_,w){let S=new Cn(v.map(([A,M])=>new xt(A,-M))),T=new Ns(S,{depth:_-y,bevelEnabled:!1});T.rotateX(-Math.PI/2),d(T,w,0,y,0)}function x(v,y){let _=new ee;_.setAttribute("position",new Wt(v.flat(),3)),_.computeVertexNormals(),d(_,y)}function g(v,y,_,w,S,T,A,M,b=.16){if(typeof document>"u")return;let E=document.createElement("canvas");E.width=1024,E.height=Math.max(128,Math.round(E.width*S/w));let C=E.getContext("2d");C.fillStyle=T,C.fillRect(0,0,E.width,E.height),C.fillStyle=A,C.textAlign="center",C.textBaseline="middle";let L=E.height/M.length;if(M.forEach((X,U)=>{C.font=`700 ${Math.floor(L*.69)}px Arial, sans-serif`,C.fillText(X,E.width/2,L*(U+.5),E.width*.92)}),M[1]==="CAUSEWAY BAY"){let et=function(Q,vt){C.fillStyle=vt,C.beginPath(),C.arc(0,0,Q,0,Math.PI*2),C.fill()},X=E.height,U=C.createRadialGradient(445,414,20,455,370,870);U.addColorStop(0,"#538987"),U.addColorStop(.48,"#174b51"),U.addColorStop(1,"#04151d"),C.fillStyle=U,C.fillRect(0,0,1024,X),C.save(),C.translate(512,408),C.rotate(-.31);let tt=C.createLinearGradient(-258,0,258,0);["#8d572c","#ffd8a9","#ab6946","#ffefce","#cc9664","#91522a","#ffe4ba"].forEach((Q,vt)=>tt.addColorStop(vt/6,Q)),C.fillStyle=tt,C.fillRect(-107,-500,214,920);for(let Q=-500;Q<405;Q+=27)C.fillStyle="#19090299",C.fillRect(-107,Q,214,3),C.fillStyle="#ffffff55",C.fillRect(-107,Q+4,214,3);et(267,tt),et(248,"#775336"),et(241,tt),et(228,U),et(223,"#0b2630");for(let Q=0;Q<60;Q++)C.fillStyle=tt,C.fillRect(Q%5?-1:-5,-214,Q%5?2:10,Q%5?10:32),C.rotate(Math.PI/30);C.fillStyle="#fbe8cc",C.font="22px Georgia",C.fillText("H O N G   K O N G",0,-95);for(let[Q,vt]of[[-.94,135],[1.04,192],[2.9,197]])C.save(),C.rotate(Q),C.fillStyle=tt,C.fillRect(-4,-vt,Q===2.9?3:9,vt+20),C.restore();et(14,tt),C.restore(),C.fillStyle="#031c24",C.fillRect(0,802,1024,X-802),C.fillStyle="#faeacd",C.font="102px Georgia",C.fillText("S O G O",512,901),C.font="32px Arial",C.fillText("C A U S E W A Y    B A Y     /     \u9285  \u947C  \u7063",512,999)}let z=new De(E);z.colorSpace=fe,z.anisotropy=8;let B=new $t(new Pe(w,S),new ye({map:z})),[N,Y]=ke(v,y,b);B.position.set(N,_,Y),B.rotation.y=v.angle,e.add(B)}function m(){for(let[v,y]of r){let _=y.map(S=>{S.updateMatrix();let T=S.geometry.index?S.geometry.toNonIndexed():S.geometry;return T.deleteAttribute("uv"),T.applyMatrix4(S.matrix),T}),w=Vs(_);w.computeBoundingSphere(),e.add(new $t(w,l(v))),_.forEach(S=>S.dispose())}for(let[v,y]of i){let _=new tn(hy,l(v),y.length);y.forEach((w,S)=>_.setMatrixAt(S,w)),_.computeBoundingSphere(),e.add(_)}n.add(e)}return{block:h,panel:u,beam:f,mesh:d,mass:p,surface:x,sign:g,finish:m}}function Ur(n,t,e,i,s,r,o,a,l=.75,c=.69){let h=Math.max(1,Math.round(t.length/r)),u=t.length/h;for(let f=e+s*.5,d=0;f<i;f+=s,d++)for(let p=0;p<h;p++){let x=(p+.5)*u-t.length/2;n.panel(t,x,f,u*l+.13,s*c+.13,.04,o),n.panel(t,x,f,u*l,s*c,.05,a[(d+p*2)%a.length],.04)}}function Dr(n,t,e,i,s,r,o,a,l){let c=[[-s/2,0],[s/2,0],[s/2,r]];for(let p=1;p<=10;p++){let x=Math.PI*p/10;c.push([Math.cos(x)*s/2,r+Math.sin(x)*o])}let[h,u]=ke(t,e,.04),f=new Cn(c.map(([p,x])=>new xt(p,x))),d=n.mesh(new Fs(f),l,h,i,u);d.rotation.y=t.angle;for(let p=3;p<c.length;p++){let[x,g]=c[p-1],[m,v]=c[p],y=ke(t,e+x,.15),_=ke(t,e+m,.15);n.beam([y[0],i+g,y[1]],[_[0],i+v,_[1]],.15,a)}}function fy(n,t){let e=wi(n,"Tsim Sha Tsui Clock Tower"),[i,s]=zr(t.p),r=10047292,o=13548971,a=5653562,l=5134415;e.mass(yn(t.p,1.1),Ws,1.4,o),e.mass(t.p,1.4,32.9,r),e.mass(yn(t.p,1.08),30.8,31.8,o);let c=yn(t.p,.87);e.mass(c,32.9,39.8,r);for(let h of _n(t.p)){for(let u of[2.5,28.9,30.6,32.3])e.panel(h,0,u,h.length,.36,.12,o);for(let u of[-h.length*.4,h.length*.4])e.panel(h,u,16,.46,28,.08,o);Dr(e,h,0,21.1,1.45,5,.73,o,a),Dr(e,h,0,.9,1.9,3.7,.95,o,a)}for(let h of _n(c)){let[u,f]=ke(h,0,.14),d=e.mesh(new zs(1.44,32),15918278,u,36.55,f);d.rotation.y=h.angle;for(let p=0;p<12;p++){let x=p*Math.PI/6;e.panel(h,Math.sin(x)*1.16,36.55+Math.cos(x)*1.16,.11,.12,.03,a,.16)}e.panel(h,0,37.04,.085,.94,.03,a,.17),e.panel(h,.38,36.51,.76,.11,.03,a,.17)}e.mass(yn(t.p,1.12),39.65,40.35,l),e.mesh(new Ye(.8,3.9,2.45,8),l,i,41.54,s),e.mesh(new Ye(.21,.61,2.1,8),l,i,43.55,s),e.mesh(new Ye(.045,.055,5.7,8),o,i,46.2,s),e.finish()}function dy(n,t){let e=wi(n,"Chungking Mansions, Nathan Road"),i=Si(t.p,-1,0),s=3946549,r=12558685,o={...i,length:10.7};e.panel(o,0,3.16,10.7,6.05,.68,s),e.panel(o,0,2.1,8.5,3.85,.08,1383457,.68),e.panel(o,0,4.8,11.2,.38,.75,s,.3);for(let a of[-5.27,5.27])e.panel(o,a,3.22,.13,5.95,.09,r,.68);e.panel(o,0,6,10.7,.09,.08,r,.68),e.panel(o,0,4.79,10.7,.11,.08,r,.7),e.sign(o,0,5.39,10.36,1.18,"#403833","#efca72",["\u91CD \u6176 \u5927 \u5EC8","CHUNGKING MANSIONS"],.7),e.sign(o,0,3.47,6.4,.65,"#102126","#81ead4",["\u91CD\u6176\u5927\u5EC8 Chungking Mansions"],.78),e.finish()}function py(n,t,e){let i=wi(n,"The Peninsula Hong Kong, Salisbury Road"),s=14208445,r=15195341,o=13089189,a=[5259063,6910319,4540739,10521202];i.mass(t.p,Ws,38.8,s);let l=yn(t.p,1.005);for(let h of _n(l)){Ur(i,h,8.8,37,4.23,2.6,o,a,.56,.63);for(let f of[1.2,8.4,9.05,13.12,21.65,30.1,34.25,38.1,39])i.panel(h,0,f,h.length+.2,f>38?.53:.25,f>38?.67:.18,r);let u=Math.max(2,Math.floor(h.length/6));for(let f=0;f<u;f++){let d=((f+.5)/u-.5)*h.length;Dr(i,h,d,.38,Math.min(3.6,h.length/u*.65),4.4,1.42,o,4408643)}}let c=_n(t.p).find(h=>h.length>40&&h.length<55&&h.nz>.8);if(c){i.panel(c,0,5.48,25,.8,5.1,2702920),i.sign(c,0,5.5,23,.71,"#293e48","#f1e3bc",["T H E   P E N I N S U L A"],5.12),i.panel(c,0,8.85,c.length,.9,.52,4027018);let h=Math.floor(c.length/.66);for(let u=0;u<h;u+=2)i.panel(c,(u+.5)*.66-c.length/2,8.85,.31,.87,.025,r,.53);for(let u of[-11.1,11.1])i.panel(c,u,2.65,.59,5.1,.59,o,4.3)}if(e){i.mass(e.p,38.8,112,s);for(let h of _n(e.p))if(!(h.length<4.5)){if(Ur(i,h,40,108,4.05,3.17,o,a,.61),h.length>16){i.panel(h,0,75.5,h.length*.25,70.2,.09,4478047,.08);for(let u of[-.12,-.06,0,.06,.12])i.panel(h,u*h.length,75.5,.105,70.2,.024,s,.18)}for(let u of[108.8,110.2,112.6])i.panel(h,0,u,h.length+.32,.58,.82,r)}i.mass(yn(e.p,.92),112,115,o)}i.finish()}function my(n,t){let e=wi(n,"Bank of China Tower, Garden Road"),i=t.p,s=12965850,r=11975609,o=[5404557,4284790,6917790,3495789];e.mass(i,Ws,19,r);for(let x of _n(i))Ur(e,x,2,17,6.2,4.85,s,[2240569,3160901],.75,.83),e.panel(x,0,18.5,x.length,1.6,.42,s);let[a,l]=zr(i),c=19,h=yn(i,.985);function u(x,g,m,v,y){e.beam([x[0],m,x[1]],[g[0],v,g[1]],y,s)}function f(x,g,m,v,y){let _=[x[0],c,x[1]],w=[g[0],c,g[1]],S=[x[0],m,x[1]],T=[g[0],v,g[1]];e.surface([_,w,S,w,T,S],y),u(x,x,c,m,1.2),u(g,g,c,v,1.2),u(x,g,m,v,1.05);let A=Math.hypot(g[0]-x[0],g[1]-x[1]);for(let M=1;M<A/1.9;M++){let b=M/Math.round(A/1.9);if(b>=1)break;let E=[x[0]+(g[0]-x[0])*b,x[1]+(g[1]-x[1])*b];e.beam([E[0],c,E[1]],[E[0],m+(v-m)*b,E[1]],.078,10466748)}for(let M=c+3.7;M<Math.max(m,v);M+=3.7){let b=Math.max(0,Math.min(1,(M-m)/(v-m))),E=[x[0]+(g[0]-x[0])*b,x[1]+(g[1]-x[1])*b],C=M<=Math.min(m,v),L=C||m>v?x:E,z=C||m<v?g:E;e.beam([L[0],M,L[1]],[z[0],M,z[1]],.09,10466748)}}let d=[[165,119,183],[211,169,231],[270,227,267],[315,283,315]],p=[a,l];for(let x=0;x<4;x++){let g=h[x],m=h[(x+1)%4],[v,y,_]=d[x];f(g,m,v,y,o[x]),f(m,p,y,_,o[(x+1)%4]),f(p,g,_,v,o[(x+2)%4]),e.surface([[g[0],v,g[1]],[m[0],y,m[1]],[a,_,l]],9412515);let w=Math.min(v,y);for(let S=c;S+35<w;S+=61){let T=Math.min(S+61,w);u(g,m,S,T,.94),u(m,g,S,T,.94)}}for(let x of[h[3],p])e.mesh(new Ye(.15,.32,47,8),s,x[0],338.5,x[1]),e.mesh(new Ye(.12,.13,5,8),s,x[0],364.5,x[1]);for(let[x,g,m,v]of[[h[3],p,240,298],[h[0],p,242,305],[h[2],p,190,246]])u(x,g,m,v,.9),u(g,x,m,v,.9);e.finish()}function gy(n,t){let e=wi(n,"HSBC Main Building, Queen\u2019s Road Central"),i=[[-1102.08,3254.91],[-1039.13,3271.34],[-1053.5,3326.16],[-1116.48,3310.02]].map(([d,p])=>t.p.reduce((x,g)=>Math.hypot(g[0]-d,g[1]-p)<Math.hypot(x[0]-d,x[1]-p)?g:x)),s=Si(i,0,-1),r=Si(i,0,1),o=12830920,a=14080729,l=3423810,c=5141117,h=yn(i,.83),u=Si(h,0,-1),f=Si(h,0,1);e.mass(yn(i,.92),.02,.65,10789792),e.mass(h,13.2,151,c),e.mass(yn(i,.63),151,166,c),e.mass(yn(i,.53),166,176.4,c);for(let d of[u,f]){for(let p=15;p<151;p+=3.65)e.panel(d,0,p,d.length,.48,.2,10792369),Math.round(p/3.65)%4===0&&e.panel(d,0,p-.87,d.length,.43,.14,l);for(let p=-15;p<=15;p++)e.panel(d,p*d.length/32,82.1,.12,137.5,.16,o)}for(let d of[s,r]){let p=d.length/2,x=p*.62;for(let g of[-x,x]){e.panel(d,g,80.5,4.4,160,5.2,o,-2.6),e.panel(d,g-2.05,81,.44,160,.38,a,2.63),e.panel(d,g+2.05,81,.44,160,.38,a,2.63);for(let m=10;m<158;m+=4.9)e.panel(d,g,m,3.03,2.81,.12,l,2.63),e.panel(d,g,m+1.47,3.32,.33,.56,a,2.67);for(let m=36;m<156;m+=30)e.panel(d,g,m,5.15,1.62,6.95,a,-3)}for(let g of[34,63,93,122,151]){let[m,v]=ke(d,0,2.85),y=ke(d,-x,2.85),_=ke(d,x,2.85);e.beam([y[0],g+7,y[1]],[m,g,v],1.15,a),e.beam([_[0],g+7,_[1]],[m,g,v],1.15,a),e.beam([y[0],g-.6,y[1]],[_[0],g-.6,_[1]],.6,o)}for(let g of[-p*.8,p*.8]){e.panel(d,g,58.1,p*.27,112,3.2,o,-3.4);for(let m=15;m<114;m+=4.1)e.panel(d,g,m,p*.25,.1,.06,l,-.17)}}for(let d of _n(h).filter(p=>p.length<50))for(let p=16;p<146;p+=3.65)e.panel(d,0,p,d.length,.46,.27,o);e.sign(u,0,14.65,10.5,2.08,"#426471","#ffffff",["\u25C6 HSBC"],.28);for(let d of[-8.5,8.5]){let p=ke(s,d,-3),x=ke(s,d,-25);e.beam([p[0],.8,p[1]],[x[0],13,x[1]],2.5,o)}e.finish()}function xy(n,t){let e=wi(n,"Court of Final Appeal, Jackson Road"),i=t.p,[s,r]=zr(i),o=12891811,a=14997438,l=3420976,c=4866364;e.mass(i,Ws,12.4,o),e.mass(yn(i,1.018),12.2,13.34,a);let h=Si(i,-1,0),u=69.5,f=38,d=(b,E,C)=>{let[L,z]=ke({...h,x:s,z:r},b,E);return[L,C,z]},p=d(-u/2,-f/2,13.55),x=d(u/2,-f/2,13.55),g=d(u/2,f/2,13.55),m=d(-u/2,f/2,13.55),v=d(-22,0,18.3),y=d(22,0,18.3);e.surface([p,x,v,x,y,v,x,g,y,g,m,y,m,v,y,m,p,v],c);for(let b of _n(i)){let E=Math.max(2,Math.round(b.length/4.8)),C=b.length/E;for(let L=0;L<E;L++){let z=(L+.5-E/2)*C;Dr(e,b,z,.53,C*.64,3.75,C*.3,a,l),Dr(e,b,z,7,C*.62,2.64,C*.26,a,l);let[B,N]=ke(b,z-C/2,.43);e.mesh(new Ye(.34,.42,5.02,12),a,B,9.73,N),e.panel(b,z-C/2,7.23,.91,.23,.88,a),e.panel(b,z-C/2,12.25,.99,.28,.9,a);for(let Y=0;Y<7;Y++)e.panel(b,z+(Y-3)*C/8,7.52,.12,.76,.22,a,.14)}for(let L of[.53,6.72,7.12,8,12.42,13.13])e.panel(b,0,L,b.length+.25,.23,.38,a)}let _={...h,x:s+h.nx*(f/2+.51),z:r+h.nz*(f/2+.51)},[w,S]=ke(_,-11),[T,A]=ke(_,11);e.surface([[w,13.1,S],[T,13.1,A],[_.x,16.9,_.z]],o),e.beam([w,13.1,S],[_.x,16.9,_.z],.44,a),e.beam([T,13.1,A],[_.x,16.9,_.z],.44,a),e.mesh(new Ye(5.25,5.55,3.5,24),o,s,18.8,r);for(let b=0;b<16;b++){let E=Math.PI*b/8;e.mesh(new Ye(.18,.22,2.51,8),a,s+Math.cos(E)*5.36,19,r+Math.sin(E)*5.36)}let M=e.mesh(new ni(5.35,24,12,0,Math.PI*2,0,Math.PI/2),11114882,s,20.5,r);M.scale.y=1.19,e.mesh(new Ye(.6,.84,2.1,12),a,s,27.4,r),e.mesh(new ni(.58,12,8),c,s,28.67,r),e.finish()}function vy(n,t){let e=wi(n,"SOGO East Point Centre, Causeway Bay"),i=Si(t.p,0,1),s=Si(t.p,1,0),r=15131869,o=12567748,a=[],l=[];e.mass(t.p,Ws,77,r);for(let h of _n(t.p)){if(h.length<2)continue;Ur(e,h,34,74.5,3.64,2.6,9343638,[9283252,5469326,5599882,7244190],.91,.75);let u=Math.max(1,Math.round(h.length/2.45));for(let f=8;f<33;f+=2.26)for(let d=0;d<u;d++){let p=((d+.5)/u-.5)*h.length,[x,g]=ke(h,p,.044),[m,v]=ke(h,p-.93,.014),[y,_]=ke(h,p+.93,.014);a.push([m,f,v],[x,f+.83,g],[y,f,_]),l.push([m,f,v],[y,f,_],[x,f-.83,g])}for(let f=0;f<u;f++){let d=((f+.5)/u-.5)*h.length;e.panel(h,d,2.8,Math.max(.2,h.length/u-.16),5.25,.07,f%3===1?6576976:2700088),h.length>10&&(e.panel(h,d,4.81,h.length/u-.24,.11,.12,16773071,.1),e.panel(h,d,3.41,h.length/u-.24,.095,.12,o,.09),e.panel(h,d,2.37,.053,2.04,.13,o,.1),e.panel(h,d-.13,1.65,.07,.84,.2,15386519,.12)),e.panel(h,d,1,Math.max(.2,h.length/u-.3),.67,.09,f%3===1?9604721:6581351,.08)}e.panel(h,0,5.65,h.length+.25,.6,1.6,r),e.panel(h,0,74.7,h.length,1.4,.28,o)}for(let[h,u,f]of[[i,i.length/2-7.2,12.4],[s,-s.length/2+6.3,10.5]])e.panel(h,u,7.85,f+1,4.35,.8,r),e.sign(h,u,7.92,f,3.68,"#e1e0db","#087caf",["SOGO","\u5D07 \u5149"],.84);e.surface(a,15724777),e.surface(l,13750729);let c=25.8;e.panel(i,c,17.4,16.5,17.3,.53,2369844),e.sign(i,c,17.4,16.05,16.8,"#1d4449","#f3d5b4",["SOGO","CAUSEWAY BAY"],.56),e.finish()}function yy(n,t,e,i){let s=wi(n,"Argyle Centre, Nathan Road and Argyle Street"),r=3954269,o=11049870,a=13221294;for(let l of[t,e].filter(Boolean)){s.mass(l.p,13.1,l.h,r);for(let c of _n(l.p))if(!(c.length<1.7)){Ur(s,c,13.4,l.h-1.45,3.36,2.06,2370866,[7639706,5601666,5599351,7178897],.91,.9);for(let h of[14,20.8,l.h-.68])s.panel(c,0,h,c.length,.38,.18,7042423)}}for(let l of i){s.mass(l.p,Ws,13.2,o);for(let c of _n(l.p)){let h=Math.max(2,Math.round(c.length/3.45));for(let u=0;u<h;u++){let f=((u+.5)/h-.5)*c.length,d=c.length/h*.91;s.panel(c,f,2.1,d,3.77,.06,[6707012,6380099,2506310,3286560][u%4]),s.panel(c,f,3.67,d,.65,.25,[8679486,6908497,4868442,6042679][u%4])}s.panel(c,0,4.32,c.length+.15,.54,1.2,a),(c.nx<-.6||c.nz>.7)&&(s.panel(c,0,8.79,c.length*.84,7.12,.22,4407360),s.sign(c,0,8.83,c.length*.8,6.86,"#cec1ac","#3d3230",["\u65FA \u89D2 \u4E2D \u5FC3","ARGYLE CENTRE"],.25),s.sign(c,0,4.32,c.length*.65,.41,"#654b3c","#ede2cf",["\u65FA\u89D2\u4E2D\u5FC3   ARGYLE CENTRE"],1.22))}}s.finish()}function Xf(n,t){let e=new Set;function i(h){return t.buildings.find(u=>u.name===h)}function s(h,u,f){return t.buildings.find(d=>{if(!f(d))return!1;let[p,x]=zr(d.p);return Math.hypot(h-p,u-x)<2.3})}for(let[h,u,f]of[["Tsim Sha Tsui Clock Tower",fy,!0],["Chungking Mansions",dy,!1],["Bank of China Tower",my,!0],["HSBC Main Building",gy,!0],["The Court of Final Appeal",xy,!0],["East Point Centre",vy,!0]]){let d=i(h);d&&(u(n,d),f&&e.add(d))}let r=s(184,1649,h=>h.type==="hotel"&&h.h===40),o=s(181,1618,h=>h.type==="hotel"&&h.h===115);r&&(py(n,r,o),e.add(r),o&&e.add(o));let a=s(-48,-1067,h=>h.h===71.5),l=s(-54,-1093,h=>h.h===65),c=[s(-47,-1067,h=>h.h===13),s(-52,-1092,h=>h.h===13)].filter(Boolean);if(a&&c.length){yy(n,a,l,c);for(let h of[a,l,...c].filter(Boolean))e.add(h)}return e}function Yf(n,t){let e=new he,i=new he;n.add(e,i);let s=new Ie,r=new re,o=new Fn,a=new F(0,1,0),l=new Map;function c(f,d,p,x,g,m,v,y,_){o.setFromAxisAngle(a,-y),r.compose(new F(d,p,x),o,new F(g,m,v));let w=f.id+":"+Math.floor(x/135);l.has(w)||l.set(w,{root:f,items:[]}),l.get(w).items.push([r.clone(),_])}function h(f,d,p,x){let g=document.createElement("canvas");g.width=1024,g.height=192;let m=g.getContext("2d");m.fillStyle="#d6d1bd",m.fillRect(0,0,1024,192),m.fillStyle="#252924",m.font="bold 60px Arial",m.textAlign="center",m.fillText("CROSS-HARBOUR TUNNEL",512,75,980),m.font="bold 56px sans-serif",m.fillText("\u6D77 \u5E95 \u96A7 \u9053",512,153);let v=new De(g);v.colorSpace=fe;let y=new $t(new Pe(9.4,1.76),new ye({map:v}));y.position.set(f,6.5,d),y.rotation.y=-p,i.add(y);for(let _ of[-1,1]){let w=f+_*1.8*Math.cos(p),S=d+_*1.8*Math.sin(p);c(i,w,5.15,S,.92,.74,.13,p,398606);let T=new Cn;T.moveTo(-.075,.28),T.lineTo(.075,.28),T.lineTo(.075,.01),T.lineTo(.27,.01),T.lineTo(0,-.28),T.lineTo(-.27,.01),T.lineTo(-.075,.01);let A=new $t(new Fs(T),new ye({color:4915077,side:ge}));A.rotation.y=-p,A.position.set(w-.095*Math.sin(p),5.15,S+.095*Math.cos(p)),i.add(A)}}for(let f of t.roads.filter(d=>d.tunnel))for(let d=1;d<f.p.length;d++){let[p,x]=f.p[d-1],[g,m]=f.p[d],v=Math.hypot(g-p,m-x),y=(g-p)/v,_=(m-x)/v,w=Math.atan2(y,-_),S=f.w/2+.43,T=(M,b,E,C,L,z,B,N=e)=>c(N,p+y*E-_*M,b,x+_*E+y*M,C,L,z,w,B),A=Math.max(1,Math.ceil(v/12));for(let M=0;M<A;M++){let b=v/A,E=(M+.5)*b;T(0,.14,E,S*2,.12,b+.12,6314321),T(0,5.76,E,S*2+.6,.36,b+.55,2500391);for(let L of[-1,1]){T(S*L,2.9,E,.27,5.73,b+.6,13219992),T((S-.14)*L,.78,E,.16,1.16,b+.1,7564638),T((S-.25)*L,.42,E,.23,.38,b+.1,3618871),T((S-.29)*L,1.33,E,.08,.12,b+.15,14139261),T((S-.16)*L,3.6,E,.05,4,.045,9142382);for(let z=1.9;z<5.4;z+=.58)T((S-.141)*L,z,E,.02,.015,b+.06,10852480);T((S-.18)*L,5.15,E,.1,.22,b+.15,8616293),T((S-.24)*L,5.27,E,.16,.045,b+.1,16770744),T((S-.24)*L,.93,E,.06,.042,b+.13,4802881),T((S-.55)*L,.21,E,.12,.012,b+.08,16377021),T(L*2.35,5.52,E,.22,.09,b*.46,16772542),T(L*.09,.213,E,.103,.017,b+.08,16773836),M%4===0&&(T((S-.23)*L,2.52,E,.09,1.16,.73,L<0?10961965:1468498),T((S-.29)*L,2.85,E,.04,.28,.47,16774879),T((S-.29)*L,2.39,E,.05,.08,.33,3618355))}T(0,5.49,E,.23,.12,b*.96,15989759)}if(x<1100&&_>0||x>2900&&_<0){h(p-y*20.54,x-_*20.54,w),T(0,6.52,-20,S*2+1.8,1.87,.95,13092022,i);for(let M of[-1,1]){for(let b=0;b>=-20;b-=5)T(M*(S+.43),3.6,b,.9,b===0||b===-20?7.3:5.1,.86,12367782,i);for(let b=0;b<6;b++)T(M*S,1.1,-b*2.5,.4,2.1,2.56,10065290,i)}T(0,6.52,.41,S*2+1.8,1.87,1.28,13092022,i);for(let M=1;M<5;M++)T(0,5.95,-M*5,S*2+1.6,.44,.8,10330009,i)}}let u=new ye;for(let{root:f,items:d}of l.values()){let p=new tn(s,u,d.length);d.forEach(([x,g],m)=>{p.setMatrixAt(m,x),p.setColorAt(m,new Nt(g))}),f.add(p)}return(f,d,p,x)=>{let g=!!d?.e.r.tunnel,m=g&&f.z>1119&&f.z<2891;p.visible=!m,e.visible=g||d?.e.r.en==="Cross-Harbour Tunnel"||Math.abs(f.x-1090)<13&&Math.abs(f.z-1092)<50||Math.abs(f.x-1330)<16&&Math.abs(f.z-2917)<50;for(let v of x.cars)v.model.visible=v.e.r.tunnel?e.visible:!m,v.model.position.y=v.e.r.tunnel?.217:.016+(v.lift||0);return g}}var mh=40,gh=22,kn=30,Nr=105,_y=21,qf=.135,My=[3230819,7702414,12692120,9596264,6583124,13090734,4082501,9721407,12304321],by=[3158073,5198683,4538955,3688540,7695191,3358014],Sy=[13209710,14724750,10974038,15844514,9132612,13804930],wy=[2695976,3485740,4470325,1974307,5456182],Ty=[4932932,7233869,5330784,4802638];function xh(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[l,c]=n[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(i=!i)}return i}function Zf(n,t){let e=new Map;for(let i of n){let[s,r,o,a]=t(i);for(let l=Math.floor(r/kn);l<=Math.floor(a/kn);l++)for(let c=Math.floor(s/kn);c<=Math.floor(o/kn);c++){let h=c+":"+l;e.has(h)||e.set(h,[]),e.get(h).push(i)}}return e}function $f(n){let t=1/0,e=-1/0,i=1/0,s=-1/0;for(let[r,o]of n)t=Math.min(t,r),e=Math.max(e,r),i=Math.min(i,o),s=Math.max(s,o);return[t,i,e,s]}function Kf(n,t){let e=Zf(t.buildings.filter(A=>A.p?.length>2),A=>$f(A.p)),i=new Map((t.chunks??[]).map(([A,M,b])=>[A+":"+M,b.filter(E=>E.length>0).map(E=>({rings:E,box:$f(E[0])}))]));function s(A,M){return i.size&&!(i.get(Math.floor(A/200)*200+":"+Math.floor(M/200)*200)??[]).some(({rings:C,box:[L,z,B,N]})=>A>=L&&A<=B&&M>=z&&M<=N&&xh(C[0],A,M)&&!C.slice(1).some(Y=>xh(Y,A,M)))?!1:!e.get(Math.floor(A/kn)+":"+Math.floor(M/kn))?.some(b=>xh(b.p,A,M))}let r=201347,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,a=A=>A[Math.floor(o()*A.length)],l=[];for(let A of t.roads)if(/^(primary|secondary|tertiary|residential|unclassified|living_street)$/.test(A.kind))for(let M=1;M<A.p.length;M++){let[b,E]=A.p[M-1],[C,L]=A.p[M],z=Math.hypot(C-b,L-E);if(z<9)continue;let B=(C-b)/z,N=(L-E)/z,Y=Math.ceil(z/26);for(let X=0;X<Y;X++){let U=(X+.5)*z/Y;for(let tt of[-1,1]){if(o()>(A.name?.83:.62))continue;let et=tt*(A.w/2+.8+o()*.17);l.push({x:b+B*U-N*et,z:E+N*U+B*et,dx:B,dz:N,reach:Math.min(8,z/Y*.36),pace:.88+o()*.47,phase:o()*40,size:.88+o()*.18,build:.88+o()*.24,shirt:a(My),pants:a(by),skin:a(Sy),hair:a(wy),shoes:o()<.23?10921120:3026224,bag:o()<.36?a(Ty):0,sleeves:o()<.49})}}}let c=Zf(l,A=>[A.x,A.z,A.x,A.z]),h=Array.from({length:gh},(A,M)=>{let b=M%11*1.09+o()*.24,E=1513.5+b,C=3294.45+b*.15,L=1498.4+b,z=3316.96+b*.08,B=Math.hypot(L-E,z-C);return{...l[M*17],x:(L+E)/2,z:(z+C)/2,dx:(L-E)/B,dz:(z-C)/B,reach:B/2,delay:.55+o()*.95,span:13.3+o()*1.2,south:M<11}}),u=new tn(new ni(1,8,6),new Be,(mh+gh)*_y),f=new tn(new zs(1,12),new ye({color:2366488,transparent:!0,opacity:.18,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),mh+gh);u.count=f.count=0,u.frustumCulled=f.frustumCulled=!1,u.instanceMatrix.setUsage(sh),f.instanceMatrix.setUsage(sh),n.add(u,f);let d=new pe,p=new pe,x=new re,g=new Nt,m=[],v=1/0,y=1/0,_=0;function w(A,M,b,E,C,L,z,B=0){p.position.set(A,M,b),p.scale.set(E,C,L),p.rotation.set(B,0,0),p.updateMatrix(),u.setMatrixAt(_,x.multiplyMatrices(d.matrix,p.matrix)),u.setColorAt(_++,g.setHex(z))}function S(A,M,b,E,C,L,z){let B=M-Math.cos(z)*E,N=b-Math.sin(z)*E;return w(A,(M+B)/2,(b+N)/2,C,E*.61,C*.91,L,z),[B,N]}function T(A,M){let b=[];for(let E=Math.floor((A-Nr)/kn);E<=Math.floor((A+Nr)/kn);E++)for(let C=Math.floor((M-Nr)/kn);C<=Math.floor((M+Nr)/kn);C++)for(let L of c.get(E+":"+C)??[]){let z=(L.x-A)**2+(L.z-M)**2;z<Nr**2&&b.push({route:L,d:z})}b.sort((E,C)=>E.d-C.d),m=[];for(let{route:E}of b){if(m.length===mh)break;if(E.valid===void 0){E.valid=!0;for(let C of[-1,-.5,0,.5,1]){let L=E.x+E.dx*E.reach*C,z=E.z+E.dz*E.reach*C;if(!s(L,z)||!s(L-E.dz*.22,z+E.dx*.22)||!s(L+E.dz*.22,z-E.dx*.22)){E.valid=!1;break}}}E.valid&&!m.some(C=>(C.x-E.x)**2+(C.z-E.z)**2<22)&&m.push(E)}Math.hypot(A-1508,M-3307)<125&&m.push(...h)}return(A,M,b)=>{(A-v)**2+(M-y)**2>13**2&&(T(A,M),v=A,y=M),_=0;for(let E=0;E<m.length;E++){let C=m[E],L=(b*C.pace+C.phase)%(C.reach*4),z=C.span?Math.min(1,Math.max(0,(b%32-C.delay)/C.span)):null,B=C.span?Math.floor(b/32)%2===0===C.south:L<C.reach*2,N=C.span?(2*z-1)*C.reach*(B?1:-1):B?L-C.reach:C.reach*3-L,Y=C.span?z*Math.PI*38:(b*C.pace+C.phase)*5.1,X=Math.sin(Y),U=-.008+Math.abs(X)*.026,tt=C.x+C.dx*N,et=C.z+C.dz*N,Q=C.span?qf*Math.max(0,1-Math.min(z,1-z)*17):qf;d.position.set(tt,Q+U,et),d.rotation.y=Math.atan2(C.dx,C.dz)+(B?0:Math.PI),d.scale.set(C.size*C.build,C.size,C.size),d.updateMatrix(),w(0,1.28,0,.205,.294,.108,C.shirt,.024),w(0,.991,0,.161,.133,.092,C.pants),w(0,1.51,.005,.058,.083,.052,C.skin),w(0,1.66,.014,.093,.128,.084,C.skin),w(0,1.705,-.011,.095,.101,.091,C.hair),w(0,1.65,.085,.023,.026,.02,C.skin);for(let vt of[-1,1]){let q=X*vt,[Z,ht]=S(vt*.085,.965,0,.415,.074,C.pants,q*.52),at=Math.max(0,q),[Rt,Ct]=S(vt*.085,Z,ht,.442,.054,C.pants,q*.37+at*.47);w(vt*.085,Math.max(.047,Rt-.053),Ct+.052,.056,.048,.117,C.shoes,q*.15);let[Dt,Yt]=S(vt*.205,1.417,0,.251,.057,C.shirt,-q*.47),[K,ct]=S(vt*.22,Dt,Yt,.249,.041,C.sleeves?C.shirt:C.skin,-q*.41-.17);w(vt*.221,K-.024,ct,.038,.052,.034,C.skin,-q*.34)}if(C.bag){w(0,1.253,-.132,.142,.208,.095,C.bag,.048);for(let vt of[-1,1])w(vt*.128,1.347,.088,.022,.136,.019,C.bag,.18)}p.position.set(tt,Q+.009,et),p.scale.set(.35,.26,1),p.rotation.set(-Math.PI/2,0,0),p.updateMatrix(),f.setMatrixAt(E,p.matrix)}u.count=_,f.count=m.length,u.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}}var ln=Uint8Array,Xs=Uint16Array,Ey=Int32Array,Jf=new ln([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jf=new ln([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ay=new ln([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Qf=function(n,t){for(var e=new Xs(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Ey(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},td=Qf(Jf,2),ed=td.b,Ry=td.r;ed[28]=258,Ry[258]=28;var nd=Qf(jf,0),Cy=nd.b,_M=nd.r,_h=new Xs(32768);for(ae=0;ae<32768;++ae)si=(ae&43690)>>1|(ae&21845)<<1,si=(si&52428)>>2|(si&13107)<<2,si=(si&61680)>>4|(si&3855)<<4,_h[ae]=((si&65280)>>8|(si&255)<<8)>>1;var si,ae,Fr=(function(n,t,e){for(var i=n.length,s=0,r=new Xs(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new Xs(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Xs(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[_h[u]>>l]=c}else for(a=new Xs(i),s=0;s<i;++s)n[s]&&(a[s]=_h[o[n[s]-1]++]>>15-n[s]);return a}),Or=new ln(288);for(ae=0;ae<144;++ae)Or[ae]=8;var ae;for(ae=144;ae<256;++ae)Or[ae]=9;var ae;for(ae=256;ae<280;++ae)Or[ae]=7;var ae;for(ae=280;ae<288;++ae)Or[ae]=8;var ae,id=new ln(32);for(ae=0;ae<32;++ae)id[ae]=5;var ae;var Iy=Fr(Or,9,1);var Py=Fr(id,5,1),vh=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Pn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},yh=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Ly=function(n){return(n+7)/8|0},sd=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new ln(n.subarray(t,e))};var Uy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Mn=function(n,t,e){var i=new Error(t||Uy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Mn),!e)throw i;return i},Dy=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,p=t.d,x=t.m,g=t.n;if(!s||h&&!d)return a?new ln(0):e.subarray(0,t.b||0);a&&(e=new ln(s*3));var m=function(Yt){var K=e.length;if(Yt>K){var ct=new ln(Math.max(K*2,Yt));ct.set(e),e=ct}};do{if(!d){h=Pn(n,u,1);var v=Pn(n,u+1,3);if(u+=3,v)if(v==1)d=Iy,p=Py,x=9,g=5;else if(v==2){var S=Pn(n,u,31)+257,T=Pn(n,u+10,15)+4,A=S+Pn(n,u+5,31)+1;u+=14;for(var M=new ln(A),b=new ln(19),E=0;E<T;++E)b[Ay[E]]=Pn(n,u+E*3,7);u+=T*3;for(var C=vh(b),L=(1<<C)-1,z=Fr(b,C,1),E=0;E<A;){var B=z[Pn(n,u,L)];u+=B&15;var y=B>>4;if(y<16)M[E++]=y;else{var N=0,Y=0;for(y==16?(Y=3+Pn(n,u,3),u+=2,N=M[E-1]):y==17?(Y=3+Pn(n,u,7),u+=3):y==18&&(Y=11+Pn(n,u,127),u+=7);Y--;)M[E++]=N}}var X=M.subarray(0,S),U=M.subarray(S);x=vh(X),g=vh(U),d=Fr(X,x,1),p=Fr(U,g,1)}else Mn(1);else{var y=Ly(u)+4,_=n[y-4]|n[y-3]<<8,w=y+_;if(w>s){l&&Mn(0);break}c&&m(f+_),e.set(n.subarray(y,Math.min(w,y+e.length-f)),f),t.b=f+=_,t.p=u=w*8,t.f=h;continue}if(u>o){l&&Mn(0);break}}c&&m(f+131072);for(var tt=(1<<x)-1,et=(1<<g)-1,Q=u;;Q=u){var N=d[yh(n,u)&tt],vt=N>>4;if(u+=N&15,u>o){l&&Mn(0);break}if(N||Mn(2),vt<256)e[f++]=vt;else if(vt==256){Q=u,d=null;break}else{var q=vt-254;if(vt>264){var E=vt-257,Z=Jf[E];q=Pn(n,u,(1<<Z)-1)+ed[E],u+=Z}var ht=p[yh(n,u)&et],at=ht>>4;ht||Mn(3),u+=ht&15;var U=Cy[at];if(at>3){var Z=jf[at];U+=yh(n,u)&(1<<Z)-1,u+=Z}if(u>o){l&&Mn(0);break}c&&m(f+131072);var Rt=f+q;if(f<U){var Ct=r-U,Dt=Math.min(U,Rt);for(Ct+f<0&&Mn(3);f<Dt;++f)e[f]=i[Ct+f]}for(;f<Rt;++f)e[f]=e[f-U]}}t.l=d,t.p=Q,t.b=f,t.f=h,d&&(h=1,t.m=x,t.d=p,t.n=g)}while(!h&&(c||f<e.length));return f!=e.length&&a?sd(e,0,f):e.subarray(0,f)};var zy=new ln(0);var Ny=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Mn(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},Fy=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function rd(n,t){var e=Ny(n),i=n.length-e-8,s=Fy(n);return(i<0||s>i*1032)&&Mn(6,"invalid gzip data"),Dy(n.subarray(e,-8),{i:2},t&&t.out||new ln(s),t&&t.dictionary)}var Mh=typeof TextDecoder<"u"&&new TextDecoder,Oy=0;try{Mh.decode(zy,{stream:!0}),Oy=1}catch{}var By=function(n){for(var t="",e=0;;){var i=n[e++],s=(i>127)+(i>223)+(i>239);if(e+s>n.length)return{s:t,r:sd(n,e-1)};s?s==3?(i=((i&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?t+=String.fromCharCode((i&31)<<6|n[e++]&63):t+=String.fromCharCode((i&15)<<12|(n[e++]&63)<<6|n[e++]&63):t+=String.fromCharCode(i)}};function od(n,t){if(t){for(var e="",i=0;i<n.length;i+=16384)e+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return e}else{if(Mh)return Mh.decode(n);var s=By(n),r=s.s,e=s.r;return e.length&&Mn(8),r}}var Gt=256,cn=5,ri=8;var ky=[{tiles:[1,2,3],floor:3.08,bay:2.55,tones:[15126698,14602924,14797497,13947314,14141867],relief:"air"},{tiles:[4,5,6],floor:3.28,bay:2.38,tones:[15722190,13885396,14343377,15193540,13162191],relief:"air"},{tiles:[7,8,9],floor:3.16,bay:3.13,tones:[15063225,13950154,15124145,15065035],relief:"balcony"},{tiles:[10,11],floor:3.5,bay:3.35,tones:[14405312,13816782,14009774,14933199],relief:"sill"},{tiles:[12,13,14],floor:3.82,bay:2.15,tones:[11721959,10007494,11978695,12638944,11847352],relief:"glass"},{tiles:[15,16,17],floor:3.58,bay:3.68,tones:[14929077,13419192,14081227,14931647],relief:"sill"}],wh=[["\u8336\u9910\u5EF3","CHA CHAAN TENG","#b92b23","#ffe6a4"],["\u7965\u8A18\u8ECA\u4ED4\u9EB5","CHEUNG KEE NOODLES","#e8ba52","#362e28"],["\u6C38\u767C\u51B0\u5BA4","WING FAT CAFE","#155c58","#fff3c9"],["\u9F8D\u57CE\u85E5\u623F","LUNG SHING DISPENSARY","#f1e6cf","#b31320"],["\u91D1\u8A18\u71D2\u5473","KAM KEE ROAST MEAT","#ae2821","#ffe292"],["\u7F8E\u9E97\u90FD\u9418\u9336","MIRADOR WATCH CO.","#184c56","#f3d998"],["\u9999\u6E2F\u8336\u838A","HONG KONG TEA CO.","#733f31","#f0d99f"],["\u661F\u5149\u773C\u93E1","STAR OPTICAL","#284d77","#f5ead2"],["\u767E\u6A02\u9905\u5BB6","PARK BAKERY","#b88d3c","#333320"],["\u73CD\u73E0\u5976\u8336","PEARL MILK TEA","#7f4466","#ffe5de"],["\u5FB7\u660C\u767E\u8CA8","TAK CHEONG STORE","#ede5d0","#8a362b"],["\u5229\u5B89\u627E\u63DB","LI ON EXCHANGE","#15745e","#fff0a0"],["\u9806\u8208\u91D1\u884C","SHUN HING JEWELLERY","#7f2028","#ffdf83"],["\u5EE3\u6771\u9053","CANTON ROAD","#1e514e","#e6ede0"],["\u5C16\u6C99\u5480","TSIM SHA TSUI","#702530","#f6d886"],["\u88D5\u83EF\u570B\u8CA8","YUE HWA EMPORIUM","#ce9a40","#713020"]];function Ys(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function St(n,t,e,i,s,r){n.fillStyle=t,n.fillRect(e,i,s,r)}function bh(n,t,e,i,s,r,o,a,l){for(let c=0;c<e;c++)St(n,i[c%i.length],s+t()*o,r+t()*a,t()*l+1,t()*l+1)}function Hy(n,t,e,i,s,r,o,a){let l=n.createLinearGradient(e,i,e+s*.35,i+r);if(o?(l.addColorStop(0,"#caac72"),l.addColorStop(.56,"#e4d4a6"),l.addColorStop(1,"#8c8066")):a?(l.addColorStop(0,"#80a4ae"),l.addColorStop(.26,"#608596"),l.addColorStop(.61,"#55768a"),l.addColorStop(1,"#294553")):(l.addColorStop(0,"#719095"),l.addColorStop(.4,"#4a6367"),l.addColorStop(1,"#283d40")),St(n,l,e,i,s,r),n.save(),n.beginPath(),n.rect(e,i,s,r),n.clip(),n.fillStyle="rgba(199,226,226,0.14)",n.beginPath(),n.moveTo(e,i+r*.13),n.lineTo(e+s,i-r*.08),n.lineTo(e+s,i+r*.32),n.lineTo(e,i+r*.47),n.fill(),!a&&t()>.38){St(n,"rgba(223,217,190,.33)",e+s*.65,i,s*.35,r);for(let c=e+s*.66;c<e+s;c+=6)St(n,"#ddd6bc42",c,i,1,r)}if(a&&t()>.35)for(let c=i+r*.5;c<i+r*.87;c+=5)St(n,"#d7d9c339",e,c,s,1);n.restore()}function ad(n,t,e,i,s){St(n,"#242c2a65",t+5,e+6,i,s),St(n,"#a9ac9e",t,e,i,s),St(n,"#d7d5c5",t,e,i,s*.19),St(n,"#76796e",t+i*.08,e+s*.21,i*.59,s*.7),n.beginPath(),n.arc(t+i*.38,e+s*.56,s*.29,0,Math.PI*2),n.fillStyle="#424947",n.fill();for(let r=e+s*.21;r<e+s*.9;r+=Math.max(2,s/10))St(n,"#adb1a2",t+i*.07,r,i*.61,1);St(n,"#8e3e28",t+i*.79,e+s*.31,i*.11,s*.08),St(n,"#cbcbbd",t+i*.78,e+s*.43,i*.13,s*.31)}function Vy(n,t,e){let i=t>=12&&t<=14,s=t>=4&&t<=6,r=t>=7&&t<=9,o=t>=15,a=t>=10;if(St(n,i?"#829aa3":"#e8e3d8",0,0,Gt,Gt),!i){let d=n.createLinearGradient(0,0,70,255);if(d.addColorStop(0,"#605d531e"),d.addColorStop(.21,"#f6f0d41e"),d.addColorStop(1,"#87817329"),St(n,d,0,0,Gt,Gt),s||o){let p=o?42:14;for(let x=0;x<Gt;x+=p){St(n,"#665f543d",0,x,Gt,1.1);for(let g=o&&Math.round(x/p)%2?p:0;g<Gt;g+=o?p*2:p)St(n,"#6f675836",g,x,1.1,p)}}for(let p=0;p<22;p++)St(n,p%3===0?"#594f432c":"#594f4315",e()*252,e()*65,.8+e()*4,18+e()*143);bh(n,e,350,["#1d23140f","#fff9e527","#382d2616"],0,0,256,256,3)}let l=i?8:r?26:a?21:44,c=i?7:41,h=i?240:r?205:a?215:166,u=i?215:r?178:a?171:132;St(n,"#28313391",l-6,c-6,h+12,u+13),St(n,"#3c4141",l-2,c-2,h+4,u+4),St(n,i?"#a6bcc2":"#b0ad9e",l,c,h,u);let f=r||i?2:3;for(let d=0;d<f;d++){let p=h/f,x=l+d*p+3;Hy(n,e,x,c+4,p-6,u-8,e()<(t%3===1?.19:.07),i),!i&&!r&&(St(n,"#a4a69e",x,c+u*.34,p-6,3),St(n,"#444c4a",x+p*.68,c+u*.58,2,7))}if(St(n,i?"#8098a1":"#f0ede2",l-8,c+u+1,h+18,i?2:6),St(n,"#3b403f85",l-4,c+u+7,h+13,4),i)St(n,"#3a4850",0,224,Gt,25),St(n,"#778a91",0,228,Gt,3),St(n,"#a8b7bc",0,250,Gt,3),St(n,"#ced9d9",2,0,3,Gt),t===14&&St(n,"#bac7bf",126,0,5,Gt);else if(r){St(n,"#3d454648",17,160,225,65);for(let d=18;d<=243;d+=13)St(n,"#484f4a",d,166,2.5,60);St(n,"#363d3a",16,159,226,5),St(n,"#e1ddd2",15,224,229,9),t===8&&St(n,"#a3ac9eb3",132,173,49,49)}else if((!a||t===17)&&(t%3!==1&&ad(n,140,190,72,44),St(n,"#5f605970",t%2?19:230,0,3,Gt),St(n,"#8b8d84",t%2?17:228,0,2,Gt),t===3||t===5)){St(n,"#4f5251",l+5,c+u*.55,h-9,3);for(let d=l+9;d<l+h;d+=15)St(n,"#555952",d,c+10,2,u-12)}i||(St(n,"#6f6d6152",0,7,Gt,4),St(n,"#f9f4e8b0",0,10,Gt,3),o&&St(n,"#9c9588",0,15,Gt,11))}function Gy(n,t,e){let i=["#5e422e","#555d4f","#6c312e","#395258","#777468","#624a36"][t%6];if(St(n,i,0,0,256,256),St(n,"#b8a38b",4,3,248,250),St(n,"#382d25",11,19,235,230),t===23){St(n,"#8d8f87",22,36,211,199);for(let s=40;s<235;s+=6)St(n,"#555950",22,s,211,1),St(n,"#a5a69b",22,s+1,211,1);St(n,"#4d4b41",22,227,211,8)}else{St(n,"#58422e",23,36,211,187);let s=n.createLinearGradient(0,35,0,232);s.addColorStop(0,"#d0b887"),s.addColorStop(.14,"#9c8051"),s.addColorStop(.5,"#4a452e"),s.addColorStop(1,"#39382e"),St(n,s,25,38,207,179);for(let r=30;r<218;r+=37)St(n,"#ffdb99",r,46,22,4),St(n,"#eecb8e76",r-3,44,29,8);for(let r=105;r<215;r+=32){St(n,"#443729",30,r,198,8);for(let o=34;o<224;o+=9+e()*12){let a=9+e()*16;St(n,["#b85f37","#bfaa71","#adb08d","#8a9c6e","#d1c3a1"][Math.floor(e()*5)],o,r-a,5+e()*7,a)}}St(n,"#295c5e37",25,36,207,188),St(n,"#d2ded523",30,43,193,14);for(let r=23;r<240;r+=69)St(n,"#352f28",r,38,5,187),St(n,"#ad9f80",r+4,38,2,187);St(n,"#b4aca0",20,223,219,4),St(n,"#6f6860",13,233,232,7)}St(n,i,10,16,235,15)}function Wy(n,t,e){let[i,s,r,o]=wh[t];St(n,r,0,0,256,256);let a=n.createLinearGradient(0,0,0,256);a.addColorStop(0,"#fff1d236"),a.addColorStop(.53,"#fff1d207"),a.addColorStop(1,"#231c1b49"),St(n,a,0,0,256,256),n.strokeStyle=o,n.lineWidth=2.2,n.strokeRect(5,7,246,242),n.globalAlpha=.43,n.strokeRect(10,14,236,228),n.globalAlpha=1,n.textAlign="center",n.textBaseline="middle",n.fillStyle=o;let l='"Noto Sans CJK HK", "Noto Sans CJK TC", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';if(n.shadowColor="#24161680",n.shadowOffsetY=3,e){n.font="bold 88px "+l;let c=[...i];for(let h=0;h<c.length;h++){let u=22+(h+.5)*182/c.length;n.save(),n.translate(128,u),n.scale(1.5,Math.min(.57,2.05/c.length)),n.fillText(c[h],0,0),n.restore()}n.font="bold 18px Arial, sans-serif",n.fillText(s,128,227,209)}else n.save(),n.translate(128,100),n.scale(1,2.55),n.font="bold "+Math.floor(220/i.length)+"px "+l,n.fillText(i,0,0,224),n.restore(),n.save(),n.translate(128,198),n.scale(1,1.72),n.font="bold 20px Arial, sans-serif",n.fillText(s,0,0,222),n.restore()}function Xy(){let n=document.createElement("canvas");n.width=n.height=Gt*ri;let t=n.getContext("2d"),e=document.createElement("canvas");e.width=e.height=Gt;let i=e.getContext("2d"),s=Ys(95817);for(let o=0;o<ri*ri;o++){if(i.clearRect(0,0,Gt,Gt),o===0)St(i,"#fff",0,0,Gt,Gt);else if(o<=17)Vy(i,o,s);else if(o<=23)Gy(i,o,s);else if(o===24)St(i,"#9f9b8e",0,0,Gt,Gt),bh(i,s,1500,["#716f6540","#c7c0ad55","#514c3c32"],0,0,256,256,5),St(i,"#66655a5f",1,0,2,Gt),St(i,"#66655a5f",0,1,Gt,2);else if(o===25)St(i,"#c7c6b7",0,0,Gt,Gt),ad(i,3,1,249,246);else if(o===26||o===27){St(i,o===26?"#c8c3ae":"#758981",0,0,Gt,Gt),bh(i,s,500,["#6e665234","#c6c1a54b","#6f6c4d3d"],0,0,256,256,4);for(let h=0;h<Gt;h+=42)St(i,"#6c64564e",0,h,Gt,1.5)}else if(o===28||o===29){for(let h=0;h<Gt;h+=32)St(i,h%64?"#e8dbc0":o===28?"#a92f28":"#2d786f",h,0,32,Gt);St(i,"#39332552",0,215,Gt,41)}else if(o===30||o===31){St(i,o===30?"#426466":"#b7b4aa",0,0,Gt,Gt);for(let h=4;h<Gt;h+=13)St(i,"#1c232642",h,0,2,Gt),St(i,"#e4e6d730",h+2,0,2,Gt)}else Wy(i,(o-32)%wh.length,o>=48);let a=o%ri*Gt,l=Math.floor(o/ri)*Gt,c=Gt-2*cn;t.drawImage(e,a+cn,l+cn,c,c),t.drawImage(e,0,0,1,Gt,a,l+cn,cn,c),t.drawImage(e,Gt-1,0,1,Gt,a+Gt-cn,l+cn,cn,c),t.drawImage(e,0,0,Gt,1,a,l,Gt,cn),t.drawImage(e,0,Gt-1,Gt,1,a,l+Gt-cn,Gt,cn)}let r=new De(n);return r.flipY=!1,r.colorSpace=fe,r.anisotropy=4,r}function Yy(){let n=new Be({map:Xy(),vertexColors:!0}),t=Gt*ri;return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      vec2 tileOrigin = vec2(mod(cell, ${ri}.0), floor(cell / ${ri}.0)) / ${ri}.0;
      vec2 localUv = vec2(vMapUv.x, -vMapUv.y);
      vec2 derivativesX = dFdx(localUv);
      vec2 derivativesY = dFdy(localUv);
      float tileScale = ${Gt-cn*2}.0 / ${t}.0;
      vec2 atlasUv = tileOrigin + ${cn}.0 / ${t}.0 + fract(localUv + vec2(0.0, 0.00001)) * tileScale;
      vec4 facadeSample = textureGrad(map, atlasUv, derivativesX * tileScale, derivativesY * tileScale);
      if (cell >= 1.0 && cell <= 17.0) {
        facadeSample.rgb *= 0.84 + variation * 0.24;
        float reflection = smoothstep(0.07, 0.42, normalize(vViewPosition).y * -1.0);
        if(cell>=12.0&&cell<=14.0)facadeSample.rgb=mix(facadeSample.rgb,vec3(.66,.82,.96),.34*reflection);
      }
      diffuseColor *= facadeSample;
    `).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if (cell >= 32.0) totalEmissiveRadiance += 0.155 * facadeSample.rgb;
      if (cell >= 18.0 && cell <= 22.0) totalEmissiveRadiance += 0.125 * facadeSample.rgb;`)},n}var Sh=class{constructor(t,e){this.x=t,this.z=e,this.positions=[],this.normals=[],this.uv=[],this.colors=[],this.tiles=[],this.indices=[],this.color=new Nt,this.colorCache=new Map}face(t,e,i,s,r,o=!1){let[a,l,c]=t,h=l[0]-a[0],u=l[1]-a[1],f=l[2]-a[2],d=c[0]-a[0],p=c[1]-a[1],x=c[2]-a[2],g=u*x-f*p,m=f*d-h*x,v=h*p-u*d,y=Math.hypot(g,m,v);if(y<1e-4)return;let _=this.colorCache.get(i);_||(this.color.setHex(i),_=[Math.round(this.color.r*255),Math.round(this.color.g*255),Math.round(this.color.b*255)],this.colorCache.set(i,_));let w=this.tiles.length;for(let S=0;S<t.length;S++){let[T,A,M]=t[S];this.positions.push(T-this.x,A,M-this.z),this.normals.push(Math.round(g/y*127),Math.round(m/y*127),Math.round(v/y*127)),o?this.uv.push(T/4,M/4):this.uv.push(S===1||S===2?s:0,S>=2?r:0),this.colors.push(_[0],_[1],_[2]),this.tiles.push(e)}this.indices.push(w,w+1,w+2),t.length===4&&this.indices.push(w,w+2,w+3)}mesh(t){let e=new ee;e.setAttribute("position",new Wt(this.positions,3)),e.setAttribute("normal",new Us(this.normals,3,!0)),e.setAttribute("uv",new Wt(this.uv,2)),e.setAttribute("color",new Gi(this.colors,3,!0)),e.setAttribute("tileId",new Gi(this.tiles,1)),e.setIndex(this.indices),e.computeBoundingSphere();let i=new $t(e,t);return i.position.set(this.x,0,this.z),i.castShadow=!0,i.receiveShadow=!0,i}};function ld(n,t){let e=Math.hypot(t[0]-n[0],t[1]-n[1]),i=(t[0]-n[0])/e,s=(t[1]-n[1])/e;return{length:e,point:(r,o,a=0)=>[n[0]+i*r-s*a,o,n[1]+s*r+i*a],nx:-s,nz:i}}function Qi(n,t,e,i,s,r,o,a,l=16777215,c=1,h=1){n.face([t.point(e,s,o),t.point(i,s,o),t.point(i,r,o),t.point(e,r,o)],a,l,c,h)}function hn(n,t,e,i,s,r,o,a,l,c,h=0,u=1,f=!1){let d=t.point(e,s,o),p=t.point(i,s,o),x=t.point(i,s,a),g=t.point(e,s,a),m=t.point(e,r,o),v=t.point(i,r,o),y=t.point(i,r,a),_=t.point(e,r,a);n.face([g,x,y,_],l,c,u,1),n.face([m,_,y,v],h,c,u,1),n.face([g,d,m,_],h,c,1,1),n.face([p,x,y,v],h,c,1,1),n.face([d,p,x,g],h,c,1,1),f&&n.face([p,d,m,v],l,c,u,1)}function qy(n){let e=new Map;for(let i of n){let s=i.p||[],r=Math.max(2,Number(i.w)||6);for(let o=1;o<s.length;o++){let[a,l]=s[o-1],[c,h]=s[o],u=c-a,f=h-l,d=u*u+f*f;if(d<.04)continue;let p={ax:a,az:l,dx:u,dz:f,lengthSq:d,width:r},x=27+r/2;for(let g=Math.floor((Math.min(a,c)-x)/55);g<=Math.floor((Math.max(a,c)+x)/55);g++)for(let m=Math.floor((Math.min(l,h)-x)/55);m<=Math.floor((Math.max(l,h)+x)/55);m++){let v=`${g},${m}`;e.has(v)||e.set(v,[]),e.get(v).push(p)}}}return i=>{let[s,,r]=i.point(i.length/2,0),o,a=30,l=e.get(`${Math.floor(s/55)},${Math.floor(r/55)}`)||[];for(let c of l){let h=Math.max(0,Math.min(1,((s-c.ax)*c.dx+(r-c.az)*c.dz)/c.lengthSq)),u=c.ax+c.dx*h-s,f=c.az+c.dz*h-r,d=Math.hypot(u,f),p=(u*i.nx+f*i.nz)/Math.max(.01,d);if(p<.35||d<c.width*.24)continue;let x=d-c.width*.5,g=x+5*(1-p);g<a&&(a=g,o={clearance:x,width:c.width})}return o}}function Zy(n,t,e,i,s,r,o){let a=Math.max(1,Math.min(12,Math.round(t.length/(r?5.8:4.6)))),l=t.length/a;for(let c=0;c<a;c++){let h=c*l,u=h+l,f=Math.min(.38,l*.08),d=Math.floor(i()*wh.length),p=18+Math.floor(i()*6),x=Ys(Math.floor(i()*4294967296));if(!o){Qi(n,t,h,u,.05,e,0,p),Qi(n,t,h+f,u-f,e*.69,e*.94,.105,32+d);continue}if(s>1.6&&x()<.42){let g=x()<.5?28:29;n.face([t.point(h+f,e*.65,.03),t.point(h+f,e*.57,1.18),t.point(u-f,e*.57,1.18),t.point(u-f,e*.65,.03)],g,16777215,1,1),Qi(n,t,h+f,u-f,e*.53,e*.57,1.18,g)}if(x()>.52&&hn(n,t,h+.04,h+f,.03,e*.7,0,.12,0,12626573),x()<.32&&s>1.6&&l>3.3){let g=Math.max(4.15,e*.89),m=2.7+x()*1.5,v=h+l*.72,y=Math.min(s+1.2,2.2+x()*1.4);hn(n,t,v-.06,v+.06,g+m-.32,g+m-.19,0,y,0,5855055),hn(n,t,v-.04,v+.04,g+.24,g+.31,0,y,0,7433314),hn(n,{point:(w,S,T=0)=>t.point(v-T,S,w)},.58,y,g,g+m,-.085,.085,48+d,16246737,0,1,!0)}}}function $y(n,t,e,i,s,r,o,a,l){if(o==="glass"||t.length<3.2)return;let c=t.length/r;for(let h=0;h<Math.min(i,3);h++){let u=e+h*s;for(let f=0;f<Math.min(r,14);f++){let d=(f+.5)*c;if(o==="balcony"){if(h>1||l()<.24)continue;hn(n,t,d-c*.43,d+c*.43,u+s*.087,u+s*.14,0,.53,0,a),hn(n,t,d-c*.43,d+c*.43,u+s*.36,u+s*.383,.49,.54,0,5725012);for(let p=0;p<3;p++){let x=d+(p-1)*c*.4;Qi(n,t,x-.016,x+.016,u+s*.14,u+s*.36,.535,0,5462355)}}else{if(o==="air"&&l()<.46){let p=d+c*.19;hn(n,t,p-c*.14,p+c*.14,u+s*.087,u+s*.252,.035,.25,25,15196882)}if(h<3&&l()<.37){let p=o==="sill"?.17:.3;hn(n,t,d-c*.36,d+c*.36,u+s*p,u+s*(p+.023),0,.13,0,a)}}}}}function cd(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=n[i][0]*n[e][1]-n[e][0]*n[i][1];return t/2}function Ky(n,t,e,i,s,r,o,a,l){let c=[13155250,11709855,12499370,11975344][Math.floor(o()*4)];if(!l){let y=Nn.triangulateShape(t.map(_=>new xt(_[0],_[1])),[]);for(let _ of y){let w=_.map(S=>t[S]);cd(w)>0&&w.reverse(),n.face(w.map(([S,T])=>[S,i,T]),24,c,1,1,!0)}return}if(i<5||s<27)return;let h=a.relief==="glass"?.46:.54;for(let y of r)y.length<.6||hn(n,y,0,y.length,i-.13,i+h,-.19,.095,0,c);let[u,f]=e,d=!1,p=1/0;for(let y=0,_=t.length-1;y<t.length;_=y++){let[w,S]=t[_],[T,A]=t[y];S>f!=A>f&&u<w+(T-w)*(f-S)/(A-S)&&(d=!d);let M=T-w,b=A-S,E=Math.max(0,Math.min(1,((u-w)*M+(f-S)*b)/(M*M+b*b)));p=Math.min(p,Math.hypot(w+E*M-u,S+E*b-f))}if(!d||p<2.6)return;let x=Math.min(5.7,p*.8),g=Math.min(4.25,p*.65),m=ld([u-x/2,f-g/2],[u+x/2,f-g/2]),v=1.8+o()*1.4;hn(n,m,0,x,i,i+v,0,g,o()>.72?27:26,12040364,26,1,!0),hn(n,m,-.08,x+.08,i+v-.02,i+v+.13,-.09,g+.09,0,12632760,24,1,!0),p>5&&(hn(n,m,.23,x*.58,i,i+1.08,-1.7,-.42,31,12961470,31,1,!0),hn(n,m,x*.66,x*.94,i,i+.86,-1.55,-.44,31,11843502,31,1,!0))}function Jy(n,t){let e=[];for(let _ of n.p||[])_.every(Number.isFinite)&&(!e.length||Math.hypot(_[0]-e.at(-1)[0],_[1]-e.at(-1)[1])>.03)&&e.push(_);if(e.length>2&&Math.hypot(e[0][0]-e.at(-1)[0],e[0][1]-e.at(-1)[1])<.03&&e.pop(),e.length<3)return;let i=cd(e);if(Math.abs(i)<.5)return;i>0&&e.reverse();let s=[0,0];for(let[_,w]of e)s[0]+=_/e.length,s[1]+=w/e.length;let[r,o]=s,a=Math.max(1.65,Math.min(410,Number(n.h)||12)),l=(Math.imul(Math.round(r*10),19349663)^Math.imul(Math.round(o*10),83492791))>>>0,c=Ys(l),h=`${n.type||""} ${n.name||""}`.toLowerCase(),u=/retail|commercial|shop|shopping|mall|market|arcade|plaza|centre|center|商場|中心/.test(h),f=/temple|museum|theatre|theater|cathedral|church|mosque|school|mtr|文化|博物館|清真寺|學校/.test(h),d=/apartment|residential|dwellings|house|mansion|court|garden|花園|大廈/.test(h)&&!u,p=!f&&(a>120||!d&&(a>88||/office|tower|hotel|酒店|寫字樓/.test(h)||a>49&&u&&c()<.76)),x=ky[p?4:f?5:u&&Math.abs(i)>270?3:Math.floor(c()*3)],g=x.tones[Math.floor(c()*x.tones.length)],m=Math.min(a*.71,a<8?3.3:p||u?5.3:4),v=Math.max(1,Math.round((a-m)/x.floor)),y=e.map((_,w)=>{let S=ld(_,e[(w+1)%e.length]),T=S.length>=3?t(S):void 0,A=T&&T.clearance<11.5&&T.clearance>-.7&&m>2.6&&!f;return Object.assign(S,{road:T,columns:Math.max(1,Math.round(S.length/x.bay)),tile:x.tiles[Math.floor(c()*x.tiles.length)],storefront:A&&(a>6||u)&&c()<(u?.94:.76),seed:Math.floor(c()*4294967296)})});return{points:e,center:s,height:a,area:Math.abs(i),seed:l,commercial:u,office:p,style:x,tint:g,ground:m,floorCount:v,edges:y}}function jy(n,t,e){let{points:i,center:s,height:r,area:o,seed:a,commercial:l,office:c,style:h,tint:u,ground:f,floorCount:d,edges:p}=t,x=(r-f)/d;for(let g of p){if(g.length<.09)continue;let{road:m,columns:v,tile:y,storefront:_}=g;e||(Qi(n,g,0,g.length,f,r,0,r<3.6||g.length<1.1?26:y,u,v,d),_||Qi(n,g,0,g.length,.01,f,0,c&&m?13:26,u,v,1),r>=6&&g.length>2.2&&h.relief!=="glass"&&Qi(n,g,0,g.length,r-.37,r-.03,.018,26,u,v,1)),_&&Zy(n,g,f,Ys(g.seed),m.clearance,l,e),e&&m&&m.clearance<8.5&&r>8&&o>=35&&$y(n,g,f,d,x,v,h.relief,u,Ys(g.seed))}Ky(n,i,s,r,o,p,Ys(a),h,e)}function hd(n,t,e=[],i={}){let s=Yy(),r=qy(e),o=new Map,a=new Map,l=new he,c=150;for(let d of t){let p=0,x=0;for(let m of d.p)p+=m[0],x+=m[1];p=Math.floor(p/d.p.length/c),x=Math.floor(x/d.p.length/c);let g=p+1e3*x;o.has(g)||o.set(g,{x:p*c,z:x*c,blocks:[]}),o.get(g).blocks.push(d)}let h=1e8,u=1e8,f=[];return l.update=(d,p,x=2)=>{if(Math.hypot(d-h,p-u)>14){h=d,u=p,f=[];for(let[g,m]of a)if(!(Math.hypot(d-m.x-c/2,p-m.z-c/2)<735)){for(let y of[m.base,m.detail])y&&(l.remove(y),y.geometry.dispose());a.delete(g)}for(let g=Math.floor(d/c)-5;g<=Math.floor(d/c)+5;g++)for(let m=Math.floor(p/c)-5;m<=Math.floor(p/c)+5;m++){let v=g+1e3*m,y=o.get(v);if(!y)continue;let _=Math.hypot(d-y.x-c/2,p-y.z-c/2);_>620||(!a.has(v)||!a.get(v).detailed&&_<245)&&f.push({t:y,d:_,key:v})}f.sort((g,m)=>g.d-m.d)}for(;f.length&&(x-- >0||f[0].d<240);){let{t:g,d:m,key:v}=f.shift(),y=a.get(v)||{x:g.x,z:g.z},_=g.blocks.map(w=>Jy(w,r)).filter(Boolean);for(let w of[!1,!0]){if(w?m>245:a.has(v))continue;let S=new Sh(g.x,g.z);for(let T of _)jy(S,T,w);if(S.tiles.length){let T=S.mesh(s);l.add(T),y[w?"detail":"base"]=T}w&&(y.detailed=!0)}a.set(v,y)}},n.add(l),l.update(i.x||0,i.z||0,22),l}function Br(n,t){let e=(t+(n?0:16))%32;return e<12.5?2:e<15?1:0}var qs=16,Hr=112,Hn=.135,La=15065559,Vr=15248676,Th=5332823,kr=7501936,Ia=2369315;var Qy=/^(trunk|primary|secondary|tertiary)(?:_link)?$/,t_=/^(residential|unclassified|living_street)$/,e_=/^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|road)(?:_link)?$/,n_=/^(motorway|trunk)(?:_link)?$/,i_=10;function Pa(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function s_(n,t,e=0){return Pa(Math.imul(Math.round(n*2),73856093)^Math.imul(Math.round(t*2),19349663)^e)}function Ti(n,t){let e=Math.hypot(n,t)||1;return{x:n/e,z:t/e}}function _e(n,t,e=.024){return[n,e,t]}function oe(n,t,e,i=n){return{x:n.x+i.dx*t-i.dz*e,z:n.z+i.dz*t+i.dx*e}}function Eh(n,t,e){let i=n.get(t);i||n.set(t,i=[]),i.push(e)}function r_(n){let t=[],e=new Map,i=new Map;for(let o of n){if(!e_.test(o.kind)||!(o.w>2))continue;let a=[];for(let[c,h]of o.p){if(!Number.isFinite(c)||!Number.isFinite(h))continue;let u=a.at(-1),f=u?Math.hypot(c-u.x,h-u.z):0;u&&f<.035||a.push({x:c,z:h,s:u?u.s+f:0})}if(a.length<2)continue;let l={...o,pts:a,length:a.at(-1).s,gaps:[],dataId:o.id,id:t.length,half:o.w*.5,main:Qy.test(o.kind),auto:n_.test(o.kind),local:t_.test(o.kind)};t.push(l);for(let c=0;c<a.length;c++){let h=a[c],u=a[c+1],f=a[c-1],d=f?Ti(h.x-f.x,h.z-f.z):null,p=u?Ti(u.x-h.x,u.z-h.z):null,x=d&&p?Ti(d.x+p.x,d.z+p.z):d||p,g=p?p.x*x.x+p.z*x.z:1;if(h.nx=-x.z/Math.max(.64,g),h.nz=x.x/Math.max(.64,g),p&&(h.dx=p.x,h.dz=p.z),Eh(i,`${Math.round(h.x*10)},${Math.round(h.z*10)}`,{road:l,i:c,p:h}),!u)continue;let m={a:h,b:u,road:l,len:u.s-h.s},v=l.half+4;for(let y=Math.floor((Math.min(h.x,u.x)-v)/qs);y<=Math.floor((Math.max(h.x,u.x)+v)/qs);y++)for(let _=Math.floor((Math.min(h.z,u.z)-v)/qs);_<=Math.floor((Math.max(h.z,u.z)+v)/qs);_++)Eh(e,`${y},${_}`,m)}}function s(o,a=0){let l=e.get(`${Math.floor(o.x/qs)},${Math.floor(o.z/qs)}`),c=1/0;if(l)for(let{a:h,road:u,len:f}of l){let d=o.x-h.x,p=o.z-h.z,x=Math.min(f,Math.max(0,d*h.dx+p*h.dz));if(c=Math.min(c,Math.hypot(d-x*h.dx,p-x*h.dz)-u.half),c<a-.5)return c}return c}let r=[];for(let o of i.values()){let a=[];for(let h of o){let{road:u,i:f,p:d}=h;for(let p of[-1,1]){let x=u.pts[f+p];if(!x)continue;let g=Ti(x.x-d.x,x.z-d.z),m=a.findIndex(y=>y.dx*g.x+y.dz*g.z>.953),v={...h,dx:g.x,dz:g.z,dir:p,entry:!u.one||p===-1,exit:!u.one||p===1,reach:p===1?u.length-d.s:d.s};m===-1?a.push(v):a[m].road.w<u.w&&(a[m]=v)}}if(a.length<3)continue;let l=o[0].p,c=a.filter(h=>h.road.main||h.road.local||h.road.w>6.5);for(let{road:h,p:u}of o){let f=a.filter(x=>x.road!==h),d=Math.max(3,...f.map(x=>x.road.half)),p=Math.min(17,d+(c.length>=3?5.3:2));h.gaps.push([u.s-p,u.s+p])}r.push({x:l.x,z:l.z,arms:a,relevant:c})}for(let o of t){o.gaps.sort((c,h)=>c[0]-h[0]);let a=[],l=0;for(let[c,h]of o.gaps)c>l&&a.push([l,c]),l=Math.max(l,h);l<o.length&&a.push([l,o.length]),o.spans=a}return{roads:t,junctions:r,nearest:s}}function Ei(n,t,e=0){let i=n.pts,s=0,r=i.length-1;for(;r-s>1;){let c=r+s>>1;i[c].s<=t?s=c:r=c}let o=i[s],a=i[r],l=He.clamp((t-o.s)/(a.s-o.s),0,1);return{x:o.x+(a.x-o.x)*l+(o.nx+(a.nx-o.nx)*l)*e,z:o.z+(a.z-o.z)*l+(o.nz+(a.nz-o.nz)*l)*e,dx:o.dx,dz:o.dz,end:a.s}}function o_(n,t){let e=new Map,i=new Map,s=new Be({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),r=new Be({vertexColors:!0}),o=new ye({vertexColors:!0,side:ge,toneMapped:!1}),a=h=>(i.has(h)||i.set(h,new Nt(h)),i.get(h));function l(h,u,f=16777215,d,p,x){let g=u.reduce((A,M)=>A+M[0],0)/u.length,m=u.reduce((A,M)=>A+M[2],0)/u.length;if(t&&!t(g,m))return;let v=Math.floor(g/Hr)*Hr,y=Math.floor(m/Hr)*Hr,_=`${v}:${y}:${h.id}`,w=e.get(_);if(w||(w={material:h,tileX:v,tileZ:y,pos:[],col:[],idx:[],uv:[],norm:[]},e.set(_,w)),!p){let[A,M,b]=u,E=[M[0]-A[0],M[1]-A[1],M[2]-A[2]],C=[b[0]-A[0],b[1]-A[1],b[2]-A[2]],L=[E[1]*C[2]-E[2]*C[1],E[2]*C[0]-E[0]*C[2],E[0]*C[1]-E[1]*C[0]],z=Math.hypot(...L)||1;p=L.map(B=>B/z)}let S=w.pos.length/3,T=h.vertexColors?a(f):null;for(let[A,M]of u.entries()){w.pos.push(M[0]-v,M[1],M[2]-y);let b=Array.isArray(p[0])?p[A]:p;w.norm.push(Math.round(b[0]*127),Math.round(b[1]*127),Math.round(b[2]*127)),T&&w.col.push(Math.round(T.r*255),Math.round(T.g*255),Math.round(T.b*255)),d&&w.uv.push(...d[A]),!x&&A>=2&&w.idx.push(S,S+A-1,S+A)}if(x)for(let A of x)w.idx.push(S+A)}function c(){for(let h of e.values()){let{material:u,tileX:f,tileZ:d,pos:p,idx:x,norm:g,col:m,uv:v}=h,y=new ee;y.setAttribute("position",new Wt(p,3)),y.setAttribute("normal",new Us(g,3,!0)),m.length&&y.setAttribute("color",new Gi(m,3,!0)),v.length&&y.setAttribute("uv",new Wt(v,2)),y.setIndex(x),y.computeBoundingSphere();let _=new $t(y,u);_.position.set(f,0,d),_.receiveShadow=u!==o,_.castShadow=u===r,(u===s||u.userData.groundPaint)&&(_.renderOrder=1),n.add(_)}e.clear()}return{face:l,paint:s,fixture:r,glows:o,flush:c}}function a_(n){let{face:t,paint:e,fixture:i,glows:s}=n;function r(u,f,d=.024){let p=u.map(v=>_e(v.x,v.z,d)),[x,g,m]=p;(g[2]-x[2])*(m[0]-x[0])-(g[0]-x[0])*(m[2]-x[2])<0&&(p=p.reverse()),t(e,p,f,void 0,[0,1,0])}function o(u,f,d,p,x){let g=Ti(f.x-u.x,f.z-u.z),m=g.z*d*.5,v=-g.x*d*.5;r([{x:u.x+m,z:u.z+v},{x:f.x+m,z:f.z+v},{x:f.x-m,z:f.z-v},{x:u.x-m,z:u.z-v}],p,x)}function a(u,f,d,p,x,g){let m=f;for(;m+.006<d;){let v=Ei(u,m,p-x/2),y=Math.min(d,v.end);if(y<=m)break;r([v,Ei(u,y,p-x/2),Ei(u,y,p+x/2),Ei(u,m,p+x/2)],g),m=y}}function l(u,f,d,p,x,g,m=i){let v=[oe(u,-d/2,-p/2),oe(u,-d/2,p/2),oe(u,d/2,p/2),oe(u,d/2,-p/2)],y=v.map(w=>_e(w.x,w.z,f)),_=v.map(w=>_e(w.x,w.z,f+x));t(m,_,g),t(m,y.slice().reverse(),g);for(let w=0;w<4;w++){let S=(w+1)%4;t(m,[y[w],y[S],_[S],_[w]],g)}}function c(u,f,d,p,x,g=7){let m=new F(f[0]-u[0],f[1]-u[1],f[2]-u[2]).normalize(),v=new F().crossVectors(m,Math.abs(m.y)>.9?new F(1,0,0):new F(0,1,0)).normalize(),y=new F().crossVectors(m,v),_=[[],[]],w=[];for(let T=0;T<g;T++){let A=T*Math.PI*2/g,M=Math.cos(A),b=Math.sin(A),E=[v.x*M+y.x*b,v.y*M+y.y*b,v.z*M+y.z*b];w.push(E),_[0].push(u.map((C,L)=>C+E[L]*d)),_[1].push(f.map((C,L)=>C+E[L]*p))}let S=[];for(let T=0;T<g;T++){let A=(T+1)%g;S.push(T,A,A+g,T,A+g,T+g)}t(i,_.flat(),x,void 0,[...w,...w],S),t(i,_[1],x,void 0,[m.x,m.y,m.z])}function h(u,f,d,p){let x=[];for(let g=0;g<10;++g){let m=g*Math.PI/5,v=oe(u,0,Math.cos(m)*d);x.push(_e(v.x,v.z,f+Math.sin(m)*d))}t(s,x,p)}return{flat:r,stripe:o,roadStripe:a,box:l,rod:c,lens:h}}function l_(n,t){for(let e of n.roads){let{half:i,kind:s,spans:r,length:o}=e;if(s==="service"&&i<3.8||o<5)continue;let a=Math.min(Math.max(e.lanes||(e.one?1:2),1),Math.max(1,Math.round(e.w/2.35))),l=!e.one&&a>=2&&i>=2.35,c=!e.auto&&i>=2.45&&(e.main||e.local&&Pa(e.id+532)>.18),h=Pa(e.id+315)>.78,u=h?13158073:La,f=h?13737767:Vr,d=e.main?.57:.45;for(let[p,x]of r){if(x-p<2)continue;if(c)for(let _ of[-1,1])t.roadStripe(e,p+.15,x-.15,_*(i-d),.105,f),t.roadStripe(e,p+.15,x-.15,_*(i-d-.235),.105,f);if(e.auto&&i>=3)for(let _ of[-1,1])t.roadStripe(e,p,x,_*(i-.43),.13,u);if(a<2)continue;let g=i-(c?.65:.28),m=[];if(l){m.push(0);let _=Math.ceil(a/2),w=a-_;for(let S=1;S<_;S++)m.push(-S*g/_);for(let S=1;S<w;S++)m.push(S*g/w)}else for(let _=1;_<a;_++)m.push(-g+_*(g*2/a));let v=e.main||e.auto?i_:6,y=e.main||e.auto?4.1:2.5;for(let _ of m)for(let w=Math.floor(p/v)*v;w<x;w+=v){let S=Math.max(w,p),T=Math.min(x,w+y);T-S>.5&&t.roadStripe(e,S,T,_,_===0?.14:.115,u)}}}}function c_(n,t,e=0){let i=La;if(n.stripe(oe(t,-1.55,0),oe(t,e?-.3:.77,0),.24,i,.028),!e){n.flat([oe(t,.55,-.42),oe(t,1.57,0),oe(t,.55,.42)],i,.028);return}let s=oe(t,.12,e*.34);n.stripe(oe(t,-.39,0),s,.24,i,.028),n.stripe(s,oe(t,.12,e*.75),.24,i,.028),n.flat([oe(t,.12-.34,e*.61),oe(t,.12,e*1.27),oe(t,.12+.34,e*.61)],i,.028)}function h_(n,t,e,i){let s=Math.abs(e.dx*i.dz-e.dz*i.dx),r=Math.max(2.1,i.road.half-.55)/s,o=Math.max(2.1,e.road.half-.55)/s,a=(l,c)=>({x:t.x+e.dx*r*l+i.dx*o*c,z:t.z+e.dz*r*l+i.dz*o*c});for(let l of[-1,1]){n.stripe(a(-1,l),a(1,l),.155,Vr,.03),n.stripe(a(l,-1),a(l,1),.155,Vr,.03);let c=1.05/Math.max(r,o);for(let h=-2+c;h<2-.05;h+=c){let u=Math.max(-1,-1-h),f=Math.min(1,1-h);n.stripe(a(u,l*(u+h)),a(f,l*(f+h)),.11,Vr,.03)}}}function u_(n,t,e,i,s){let{road:r,dir:o,p:a,dx:l,dz:c}=e,h=i.relevant.reduce((p,x)=>{if(x===e)return p;let g=Math.abs(l*x.dz-c*x.dx);return g>.52?Math.max(p,x.road.half/g):p},3),u=Math.max(5,Math.min(12.6,h+1.55)),f=(p,x)=>Ei(r,a.s+p*o,x*o);if(e.reach<u+3||r.half<2.15)return null;if(s&&!n.markings.some(([,p])=>Math.hypot(p[0][0]-i.x,p[0][1]-i.z)<21)){let p=Math.max(.75,r.half-.55),x=Math.max(3,Math.floor(p*2/.78)),g=2*p/x;for(let m=0;m<x;m++){let v=-p+g*(m+.5);t.stripe(f(u-1.35,v),f(u+1.35,v),g*.62,Vr,.032)}}if(e.entry){let p=u+(s?2.16:.05),x=r.one?-r.half+.38:.1;if(t.stripe(f(p,x),f(p,r.half-.34),.33,La,.035),e.reach>p+5&&r.w>5.3){let g=r.one&&r.lanes>1&&r.w>5.9,m=g?Math.min(4,r.lanes):1,v=i.arms.some(_=>_!==e&&_.exit&&l*_.dz-c*_.dx>.65),y=i.arms.some(_=>_!==e&&_.exit&&l*_.dz-c*_.dx<-.65);for(let _=0;_<m;_++){let w=r.one?(r.w-.65)*(.5-(_+.5)/m):r.half*.54,S=f(p+5.6,w);S.dx*=-o,S.dz*=-o;let T=g&&_===0&&v?-1:g&&_===m-1&&y?1:0;c_(t,S,T)}}}let d=f(u-1.6,r.half+.52);return n.nearest(d,.27)<.27?null:{signalPos:{...d,dx:l,dz:c},setback:u,pointAt:f}}function f_(n){if(typeof document>"u")return()=>{};let t=document.createElement("canvas");t.width=192,t.height=384;let e=t.getContext("2d");e.fillStyle="#e5e1d8",e.textAlign="center",e.textBaseline="middle",e.font='bold 88px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif',e.fillText("\u6162\u99DB",96,100,176),e.font='900 102px "Arial Narrow", Arial, sans-serif',e.fillText("SLOW",96,281,172);let i=new De(t);i.colorSpace=fe,i.anisotropy=4;let s=new en({map:i,roughness:.88,alphaTest:.38,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return s.userData.groundPaint=!0,r=>{let o=[oe(r,-2.15,-1.15),oe(r,-2.15,1.15),oe(r,2.15,1.15),oe(r,2.15,-1.15)];n.face(s,o.map(a=>_e(a.x,a.z,.03)),void 0,[[0,0],[1,0],[1,1],[0,1]],[0,1,0])}}function d_(n,t){if(typeof document>"u")return()=>{};let e=new Map,i=256,s=92,r=4,o=6,a,l=0;function c(h){let u=`${h.en||""}
${h.zh||""}`;if(e.has(u))return e.get(u);if(l%(r*o)===0){let A=document.createElement("canvas");A.width=r*i,A.height=o*s;let M=A.getContext("2d",{alpha:!1}),b=new De(A);b.colorSpace=fe,b.anisotropy=4,a={canvas:A,ctx:M,tex:b,material:new en({map:b,roughness:.72,metalness:.06})}}let f=l++%(r*o),d=f%r*i,p=Math.floor(f/r)*s,{ctx:x,tex:g,canvas:m,material:v}=a;x.fillStyle="#28343a",x.fillRect(d,p,i,s),x.fillStyle="#eeefdf",x.fillRect(d+5,p+5,i-10,s-10),x.fillStyle="#e5e7d9",x.fillRect(d+5,p+82,i-10,5),x.fillStyle="#202827",x.textAlign="center",x.textBaseline="middle",h.en&&(x.font="bold 28px Arial, sans-serif",x.fillText(h.en,d+i/2,p+(h.zh?29:47),i-26)),h.zh&&(x.font='bold 31px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif',x.fillText(h.zh,d+i/2,p+(h.en?61:47),i-28)),g.needsUpdate=!0;let y=(d+1)/m.width,_=(d+i-1)/m.width,w=1-(p+1)/m.height,S=1-(p+s-1)/m.height,T={material:v,uv:[[y,S],[_,S],[_,w],[y,w]]};return e.set(u,T),T}return(h,u)=>{let f=He.clamp((u.en?.length||11)*.072+.32,1.02,2.02),d=.43,p=2.25,{material:x,uv:g}=c(u);t.rod(_e(h.x,h.z,Hn),_e(h.x,h.z,p+.16),.042,.041,Th),t.box(h,p,.043,f,d,Ia);for(let m of[1,-1]){let v=oe(h,m*.0234,m*f/2),y=oe(h,m*.0234,-m*f/2);n.face(x,[_e(v.x,v.z,p),_e(y.x,y.z,p),_e(y.x,y.z,p+d),_e(v.x,v.z,p+d)],void 0,g)}}}function p_(n,t){let e=new Map;function i(l,c,h){if(n.nearest(l,c)<c)return!1;let u=Math.floor(l.x/4),f=Math.floor(l.z/4);for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++)if(e.get(`${u+d},${f+p}`)?.some(g=>Math.hypot(g.x-l.x,g.z-l.z)<h))return!1;return Eh(e,`${u},${f}`,l),!0}function s(l,c,h){t.rod(_e(l.x,l.z,Hn),_e(l.x,l.z,3.71),.069,.064,Th),t.rod(_e(l.x,l.z,Hn),_e(l.x,l.z,Hn+.19),.115,.088,kr);let f=oe(l,.08,0);Object.assign(f,{dx:l.dx,dz:l.dz}),t.box(f,2.43-.08,.075,.42,1.1,2369568),t.box(f,2.43,.24,.292,.94,Ia);let d=c?[16711680,65280,255]:[16711935,65535,16776960];for(let v=0;v<d.length;v++){let y=2.43+(2-v)*.284+.17,_=oe(f,.127,0);Object.assign(_,{dx:l.dx,dz:l.dz}),t.lens(_,y,.096,d[v]);let w=oe(_,.055,0);Object.assign(w,{dx:l.dx,dz:l.dz}),t.box(w,y+.071,.2,.244,.056,Ia)}if(!h)return;let p={x:l.x,z:l.z,dx:l.dz,dz:-l.dx},x={...oe(p,.13,0),dx:p.dx,dz:p.dz};t.box(x,1.92,.2,.206,.47,Ia);let g={...oe(x,.102,0),dx:x.dx,dz:x.dz};t.lens(g,2.26,.061,c?255:16776960),t.lens(g,2.04,.061,c?16711680:16711935);let m={...oe(p,.085,0),dx:p.dx,dz:p.dz};t.box(m,1.07,.1,.14,.2,12097329)}function r(l,c){let{road:h}=l,u=h.half+.23,f=c.setback+2.25;for(let d of[-1,1]){let p=[c.pointAt(f,u*d),c.pointAt(f+3.2,u*d)];if(l.reach<f+3.2||!p.every(_=>n.nearest(_,.12)>=.12))continue;let x={x:(p[0].x+p[1].x)/2,z:(p[0].z+p[1].z)/2};if(!i(x,.1,2.35))continue;let g=Ti(p[1].x-p[0].x,p[1].z-p[0].z),m=Math.hypot(p[1].x-p[0].x,p[1].z-p[0].z),v={...x,dx:g.x,dz:g.z},y=h.main?5402727:kr;t.box(v,1.13,m,.045,.042,y),t.box(v,.46,m,.035,.034,y);for(let _=0;_<=12;++_){let w={...oe(v,m*(_/12-.5),0),dx:g.x,dz:g.z};_%6===0?t.box(w,Hn,.056,.057,1.065,y):t.rod(_e(w.x,w.z,.48),_e(w.x,w.z,1.135),.015,.015,y,4)}}}function o(l,c,h){let u=h?9.15:7.2,f=h?2.24:1.38,d=oe(l,0,-c*f),p=oe(l,0,-c*.55);t.rod(_e(l.x,l.z,Hn),_e(l.x,l.z,u-.82),h?.105:.083,.054,kr),t.rod(_e(l.x,l.z,Hn),_e(l.x,l.z,Hn+.2),.142,.12,Th),t.rod(_e(l.x,l.z,u-.82),_e(p.x,p.z,u-.2),.055,.047,kr),t.rod(_e(p.x,p.z,u-.2),_e(d.x,d.z,u),.047,.038,kr);let x={...d,dx:l.dz*c,dz:-l.dx*c};t.box(x,u-.08,.65,.28,.13,5265490),t.box(x,u-.104,.49,.185,.025,13947564)}function a(l){let c=Hn+.055;t.box(l,Hn,.49,.87,.072,8882048),t.box(l,c,.46,.79,.94,6911340),t.box(l,c+.94,.5,.83,.049,5924446);let h={...oe(l,.235,0),dx:l.dx,dz:l.dz};t.box(h,c+.62,.013,.18,.19,4672839),t.box(h,c+.67,.015,.105,.08,13810789)}return{reserve:i,signal:s,railing:r,lamp:o,utility:a}}function m_(n,t,e,i,s){let r=n.junctions.sort((h,u)=>u.relevant.length-h.relevant.length),o=new Map,a=new Map,l=new Map;function c(h,u,f){let d=Math.floor(u.x/f),p=Math.floor(u.z/f);for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++){let m=h.get(`${d+x},${p+g}`);if(m&&Math.hypot(u.x-m.x,u.z-m.z)<f)return!1}return h.set(`${d},${p}`,u),!0}for(let h of r){let{relevant:u}=h;if(u.length<3||u.every(y=>y.road.auto))continue;let f=u.slice().sort((y,_)=>Number(_.road.main)-Number(y.road.main)||_.road.w-y.road.w),d=f[0],p=f.filter(y=>y.road.main).length,x=s_(h.x,h.z),g=(p>=2||u.length>=4&&x<.38)&&c(l,h,23),m=g&&c(a,h,29),v=f.find(y=>Math.abs(d.dx*y.dz-d.dz*y.dx)>.75);g&&v&&u.length>=4&&x<.54&&Math.hypot(h.x-1506,h.z-3309)>45&&!n.markings.some(([,y])=>Math.hypot(y[0][0]-h.x,y[0][1]-h.z)<8)&&h_(t,h,d,v);for(let y of f){if(y.road.auto)continue;let _=g||y.road.main||u.length>=4?u_(n,t,y,h,g):null;if(m&&_){let{signalPos:T}=_;x<.75&&e.railing(y,_)}if(g&&_&&x>.73&&y.entry&&!y.road.one&&y.reach>_.setback+15){let T=_.pointAt(_.setback+14,y.road.half*.53),A=_.pointAt(_.setback+12,y.road.half*.53),M=Ti(A.x-T.x,A.z-T.z);i({...T,dx:M.x,dz:M.z})}if(!y.road.en&&!y.road.zh||y.reach<6)continue;let w=Math.min(y.reach-.5,(_?.setback||5.45)+1.8),S=Ei(y.road,y.p.s+y.dir*w,-y.dir*(y.road.half+.75));if(!(n.nearest(S,.32)<.32||!c(o,S,19))&&(e.reserve(S,.28,1.25)&&s(S,y.road),m&&x<.19)){let T=Ei(y.road,y.p.s+y.dir*(w+2.1),-y.dir*(y.road.half+1.03));e.reserve(T,.62,1.6)&&e.utility(T)}}}}function g_(n,t){for(let e of n.roads){if(e.length<15||!(e.main||e.local||e.auto))continue;let i=e.main||e.auto,s=Pa(e.dataId+214),r=(i?35:55)+s*10;for(let[o,a]of e.spans){if(a-o<12)continue;let l=0;for(let c=o+Math.min((a-o)*.5,8+s*r*.44);c<a-5;c+=r){let h=(e.id+l++)%2?-1:1;for(let u of[h,-h]){let f=Ei(e,c,u*(e.half+.59));if(t.reserve(f,.34,3.8)){t.lamp(f,u,i);break}}}}}}function x_(n,t,e=[],i,s=[]){let r=new he;r.name="Kowloon road markings and street furniture";let o=r_(t),a=o_(r,i),l=a_(a),c=p_(o,l);o.markings=s;for(let[d,p]of s)l.flat(p.map(([x,g])=>({x,z:g})),d?La:16762167,.04);l_(o,l),m_(o,l,c,f_(a),d_(a,l));let h=new Set(e.map(d=>d.join(",")));for(let d of o.roads)for(let p=0;p<d.pts.length;p++){let x=d.pts[p];if(h.has(x.x+","+x.z))for(let g of d.one?[1]:[1,-1]){let m=d.pts[p-g];if(!m)continue;let v=Ti(x.x-m.x,x.z-m.z);for(let y of[0,1.7,3.4]){let _={x:x.x+v.z*(d.half+.54)-v.x*y,z:x.z-v.x*(d.half+.54)-v.z*y,dx:-v.x,dz:-v.z};if(c.reserve(_,.18,1.65)){c.signal(_,Math.abs(v.z)>=Math.abs(v.x),!0);break}}}}g_(o,c),a.flush();let u=r.children.filter(d=>d.material===a.glows).map(d=>{let p=d.geometry.attributes.color,x=[];for(let g=0;g<p.array.length;g+=3){let m=(p.array[g]>100?4:0)+(p.array[g+1]>100?2:0)+(p.array[g+2]>100?1:0);x.push([0,2,1,4,0,3,5][m])}return[p,x]}),f=-1;return r.tick=d=>{let p=Br(!0,d),x=Br(!1,d),g=p+3*x;if(g===f)return;f=g;let m=[[255,9,3],[255,114,0],[14,255,69]],v=[[21,2,2],[17,7,1],[1,14,4]];for(let[y,_]of u){for(let w=0;w<_.length;w++){let S=_[w],T=S%3;y.array.set((T===(S<3?p:x)?m:v)[T],w*3)}y.needsUpdate=!0}},r.tick(0),n.add(r),r}function ud(n,t){let e=Hr*3,i=new Map,s=new Map;function r(c,h,u,f){let d=1e6,p=-1e6,x=1e6,g=-1e6;for(let[m,v]of c)d=Math.min(d,m),p=Math.max(p,m),x=Math.min(x,v),g=Math.max(g,v);for(let m=Math.floor((d-f)/e);m<=Math.floor((p+f)/e);m++)for(let v=Math.floor((x-f)/e);v<=Math.floor((g+f)/e);v++){let y=m+v*1e3;i.has(y)||i.set(y,{x:m*e,z:v*e,roads:[],signals:[],paint:[]}),i.get(y)[h].push(u)}}for(let c of t.roads)c.tunnel||r(c.p,"roads",c,32);for(let c of t.signals)r([c],"signals",c,10);for(let c of t.paint)r(c[1],"paint",c,28);let o=1e6,a=1e6,l=[];return(c,h,u)=>{if(Math.hypot(o-c,a-h)>18){o=c,a=h,l=[];for(let[d,p]of i){let x=Math.hypot(Math.max(Math.abs(c-p.x-e/2)-e/2,0),Math.max(Math.abs(h-p.z-e/2)-e/2,0));if(x<270&&!s.has(d)&&p.roads.length&&l.push({tile:p,d:x,id:d}),x>400&&s.has(d)){let g=s.get(d);n.remove(g);let m=new Set;for(let v of g.children)v.geometry.dispose(),m.add(v.material);for(let v of m)v.map?.dispose(),v.dispose();s.delete(d)}}l.sort((d,p)=>d.d-p.d)}let f=1;for(;l.length&&(f-- >0||l[0].d<100);){let{tile:d,id:p}=l.shift(),x=(g,m)=>g>=d.x&&g<d.x+e&&m>=d.z&&m<d.z+e;s.set(p,x_(n,d.roads,d.signals,x,d.paint))}for(let d of s.values()){d.tick(u);for(let p of d.children)p.visible=Math.hypot(p.position.x+56-c,p.position.z+56-h)<278}}}var Gr=new F;function bn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Gr.copy(t),Gr[i]=0,Gr.normalize();let c=.5*o/(o+a),h=1-Gr.angleTo(n)/l;return Math.sign(Gr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ua=class extends Ie{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new F,l=new F,c=new F(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new F,x=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:p.set(1,0,0),f[m+0]=bn(p,l,"z","y",r,i),f[m+1]=1-bn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),f[m+0]=1-bn(p,l,"z","y",r,i),f[m+1]=1-bn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),f[m+0]=1-bn(p,l,"x","z",r,t),f[m+1]=bn(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),f[m+0]=1-bn(p,l,"x","z",r,t),f[m+1]=1-bn(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),f[m+0]=1-bn(p,l,"x","y",r,t),f[m+1]=1-bn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),f[m+0]=bn(p,l,"x","y",r,t),f[m+1]=1-bn(p,l,"y","x",r,e);break}}};var ze=(n,t=.45,e=0,i={})=>new en({color:n,roughness:t,metalness:e,...i}),Fa=ze(2105636,.91),fd=ze(1381655,.95),Ve=ze(1119257,.62,.12),Sn=ze(2698289,.45,.48),es=ze(4278093,.32,.67),Ai=ze(13159632,.23,.75),dd=ze(10133927,.33,.72),v_=ze(6842730,.54,.67),oi=new Os({color:1582638,roughness:.17,metalness:.43,clearcoat:.85,clearcoatRoughness:.12,side:ge}),Yr=ze(527634,.29,.31),Oa=ze(15694870,.29,.23,{emissive:11219456,emissiveIntensity:.24}),qr=ze(14478825,.18,.32,{emissive:10337230,emissiveIntensity:.38}),Da=ze(5310739,.24,.36,{emissive:5244427,emissiveIntensity:.28}),y_=ze(16777215,.44,.26,{vertexColors:!0}),__=new Os({color:16777215,vertexColors:!0,roughness:.27,metalness:.29,clearcoat:.7,clearcoatRoughness:.19,side:ge}),Ah=new Map;function $s(n){return new Os({color:n,roughness:.22,metalness:.36,clearcoat:.94,clearcoatRoughness:.13,side:ge})}function ai(n,t,e,i=0,s=0,r=0){let o=new $t(t,e);return o.position.set(i,s,r),o.castShadow=!1,o.receiveShadow=!0,n.add(o),o}function Mt(n,t,e,i,s,r,o,a,l=0){let c=Math.min(e,i,s)<.18?1:2,h=l?new Ua(e,i,s,c,l):new Ie(e,i,s);return ai(n,h,t,r,o,a)}function Ln(n,t,e,i,s,r,o,a=32){let l=ai(n,new Ye(e,e,i,a,1),t,s,r,o);return l.rotation.z=Math.PI*.5,l}function Zs(n,t,e,i,s,r,o,a=40){let l=ai(n,new da(e,i,a>24?8:5,a),t,s,r,o);return l.rotation.y=Math.PI*.5,l}function md(n,t){let e=new ee;return e.setAttribute("position",new Wt(n.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}function Wr(n,t,e,i,s,r=!1){let o=[],a=[];for(let l=0;l<=i;l++)for(let c=0;c<=e;c++)if(o.push(s(c/e,l/i)),c&&l){let h=l*(e+1)+c,u=h-e-2,f=h-e-1,d=h-1;a.push(...r?[u,f,d,d,f,h]:[u,d,f,d,h,f])}return ai(n,md(o,a),t)}function ts(n,t,e,i,s=16){let r=new Tr(e.map(o=>new F(...o)));return ai(n,new pa(r,s,i,6,!1),t)}function Ba(n,t){let e=n.length-1;if(t<=n[0][0])return n[0].slice(1);if(t>=n[e][0])return n[e].slice(1);let i=0;for(;n[i+1][0]<t;)i++;let s=n[i],r=n[i+1],o=n[Math.max(0,i-1)],a=n[Math.min(e,i+2)],l=r[0]-s[0],c=(t-s[0])/l,h=c*c,u=h*c;return s.slice(1).map((f,d)=>{let p=d+1,x=r[p]-f,g=(r[p]-o[p])/(r[0]-o[0]),m=(a[p]-f)/(a[0]-s[0]),v=y=>!x||Math.sign(x)!==Math.sign(y)?0:Math.sign(x)*Math.min(Math.abs(y*l),2*Math.abs(x));return(2*u-3*h+1)*f+(-2*u+3*h)*r[p]+(u-2*h+c)*v(g)+(u-h)*v(m)})}function M_(n,t,e,i){if(Ah.has(n))return Ah.get(n);let s;if(typeof document<"u"?s=document.createElement("canvas"):typeof OffscreenCanvas<"u"&&(s=new OffscreenCanvas(t,e)),!s)return null;s.width=t,s.height=e;let r=s.getContext("2d");i(r,t,e);let o=new De(s);return o.colorSpace=fe,o.anisotropy=4,Ah.set(n,o),o}var Rh=new Map;function ns(n,t,e,i,s,r,o,a=0){if(!Rh.has(t)){let c=M_(t,e,i,s);Rh.set(t,new en({map:c,color:c?16777215:12303018,roughness:.6,transparent:!0,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}))}let l=ai(n,new Pe(...r),Rh.get(t),...o);return l.rotation.y=a,l.castShadow=!1,l}var Xr;function pd(n,t,e,i){let s=`${t}-${e}-${i.join(",")}`;if(Xr||(Xr=new Map),!Xr.has(s)){let c=new Uint8Array(36864),h=e*1.82,u=t+1.5;for(let p=0;p<96;p++)for(let x=0;x<96;x++){let g=(x/95-.5)*h,m=(p/95-.5)*u,v=Math.exp(-Math.pow(g/(e*.59),6)-Math.pow(m/(t*.51),8)),y=0;for(let w of i)y=Math.max(y,Math.exp(-Math.pow((Math.abs(g)-e*.43)/.19,2)-Math.pow((m-w)/.37,2)));let _=(p*96+x)*4;c.set([9,9,12,Math.round((v*.71+y*.28)*255)],_)}let f=new Wi(c,96,96);f.magFilter=Ke,f.minFilter=Ke,f.needsUpdate=!0;let d=new ye({map:f,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});Xr.set(s,[new Pe(h,u),d])}let[r,o]=Xr.get(s),a=new $t(r,o);a.rotation.x=-Math.PI/2,a.position.y=.014,a.renderOrder=1,n.add(a)}var gd=[[-2.33,.73,.65,.72,.32],[-2.25,.86,.69,.77,.25],[-2.06,.937,.75,.8,.24],[-1.64,.973,.8,.84,.245],[-1.37,.975,.83,.87,.245],[-1,.945,.86,.9,.235],[-.46,.925,.87,.92,.225],[.25,.932,.885,.93,.225],[.83,.966,.902,.95,.23],[1.38,.99,.93,.978,.235],[1.72,.975,.93,.96,.235],[2.07,.93,.88,.925,.24],[2.25,.87,.845,.902,.27],[2.33,.76,.795,.857,.31]],b_=[[-2.31,.77,.72,.78,.34],[-2.19,.89,.77,.83,.26],[-1.61,.94,.83,.88,.23],[-1.2,.925,.86,.92,.23],[-.59,.92,.89,.96,.23],[.45,.923,.92,.98,.23],[1.28,.948,.938,.99,.23],[1.87,.927,.91,.96,.23],[2.19,.87,.86,.91,.24],[2.31,.78,.79,.87,.34]];function S_(n,t,e,i,s,r){let o=e[0][0],a=e.at(-1)[0],l=new Set(e.map(p=>p[0]));for(let p=0;p<=r;p++)l.add(He.lerp(o,a,p/r));for(let p of i)for(let x=0;x<=14;x++)l.add(p+Math.cos(x*Math.PI/14)*(s+.049));let h=[...l].sort((p,x)=>p-x).filter((p,x,g)=>x===0||p-g[x-1]>1e-5).map(p=>{let[x,g,m,v]=Ba(e,p),y=Math.min(...i.map(M=>Math.abs(M-p))),_=s+.049,w=y<_?s+Math.sqrt(_**2-y**2):v,S=Math.max(v,w),T=He.lerp(S,g,.59),A=[[x-.095,S-.002,p],[x-.034,S,p],[x,T,p],[x-.018,g-.018,p],[x-.072,g+.019,p],[x*.69,m-.029,p],[x*.36,m-.007,p]];return[...A.map(([M,b,E])=>[-M,b,E]),[0,m,p],...A.reverse()]}),u=h.flat(),f=[],d=h[0].length;for(let p=1;p<h.length;p++)for(let x=1;x<d;x++){let g=p*d+x,m=g-d-1;f.push(m,g-1,g-d,g-1,g,g-d)}for(let p of[0,1]){let x=p?u.length-d:0,g=u.length,m=p?h.at(-1):h[0];u.push([0,m[0][1]+.13,p?a:o]);for(let v=1;v<d;v++)p?f.push(g,x+v,x+v-1):f.push(g,x+v-1,x+v);p?f.push(g,x,x+d-1):f.push(g,x+d-1,x)}ai(n,md(u,f),t)}var w_=[[-1.16,.765,.715,.884,.903],[-.96,.762,.681,.907,1.06],[-.69,.753,.635,.92,1.302],[-.44,.736,.625,.927,1.456],[-.17,.729,.618,.936,1.503],[.28,.738,.615,.948,1.476],[.57,.757,.602,.963,1.402],[.9,.78,.593,.972,1.255],[1.22,.793,.598,.98,1.1],[1.59,.782,.72,.97,.984]],T_=[[-1.12,.795,.704,.909,.938],[-.98,.79,.696,.929,1.116],[-.67,.793,.696,.951,1.446],[-.43,.795,.708,.96,1.559],[.12,.797,.705,.972,1.576],[.65,.793,.702,.975,1.562],[.93,.78,.687,.981,1.49],[1.15,.78,.686,.982,1.302],[1.49,.765,.68,.977,.986]],E_=[[-1.13,.76,.71,.91,.93],[-.9,.76,.66,.934,1.118],[-.57,.76,.644,.95,1.43],[-.3,.758,.643,.958,1.51],[.28,.775,.644,.961,1.525],[.68,.788,.65,.976,1.445],[.93,.789,.654,.98,1.302],[1.43,.763,.684,.98,.996]];function A_(n,t,e,i){let s=e[0][0],r=e.at(-1)[0],o=i==="player"?[.53,1.45]:i==="taxi"?[.949,1.42]:[.76,1.36],a=i==="player"?[-1.076,-.462]:[-1.025,-.493];function l(h,u,f=0){let[,d,p,x]=Ba(e,u),g=Math.min(.077,(x-p)*.21);return[h*d,x-g*Math.pow(Math.abs(h),2.25)+f,u]}function c(h,u,f,d=0){let[p,x,g,m]=Ba(e,f),v=Math.min(.077,(m-g)*.21);return[h*(He.lerp(p,x,u)+Math.sin(u*Math.PI)*.019+d),He.lerp(g,m-v,u),f]}Wr(n,t,12,27,(h,u)=>l(2*h-1,He.lerp(s,r,u)));for(let h of[-1,1]){Wr(n,t,6,27,(f,d)=>c(h,f,He.lerp(s,r,d)),h===1);let u=i==="player"?[[[-.96,.12],[-.48,.076]],[[.18,1.28],[.14,.91]]]:[[[-.95,.09],[-.53,.069]],[[.15,1.24],[.12,.89]]];for(let[f,d]of u)for(let[p,x,g]of[[Yr,.007,0],[oi,.012,.02]])Wr(n,p,10,5,(m,v)=>{let y=He.lerp(f[0]+g,d[0]+g,v),_=He.lerp(f[1]-g,d[1]-g,v);return c(h,He.lerp(.11+g*3,.956-g*2,v),He.lerp(y,_,m),x)},h===-1)}for(let[h,u]of[a,o])Wr(n,Yr,14,14,(f,d)=>l((f*2-1)*.954,He.lerp(h,u,d),.009)),Wr(n,oi,14,14,(f,d)=>l((f*2-1)*.919,He.lerp(h+.018,u-.018,d),.013))}function Ch(n,t,e,i,s,r=!1,o=!1){let a=new he,l=Math.sign(t);a.position.set(t,i,e),n.add(a);let c=r?48:24;Ln(a,Fa,i-.021,s,0,0,0,c);for(let p of[-1,1])Zs(a,Fa,i-.026,.027,p*(s*.5-.017),0,0,c);let h=i*(r?.745:o?.62:.65),u=l*(s*.5+.002);if(Ln(a,Ve,h,.014,u-l*.022,0,0,c),Zs(a,Ai,h-.009,r?.01:.012,u,0,0,c),!r){Ln(a,o?es:dd,h*.86,.021,u-l*.005,0,0,c);let p=o?6:5;for(let x=0;x<p;x++){let g=x/p*Math.PI*2;Ln(a,Ve,h*.119,.01,u+l*.009,Math.cos(g)*h*.66,Math.sin(g)*h*.66,8)}return Ln(a,Ai,h*.32,.024,u+l*.008,0,0,16),a}for(let p of[-.065,0,.065])Zs(a,fd,i-.001,.0028,p,0,0,c);Zs(a,fd,i-.047,.004,u-l*.001,0,0,c),Zs(a,Fa,i-.068,.004,u+l*.0015,0,0,c),Ln(a,v_,h*.8,.012,u-l*.019,0,0,36),Zs(a,es,h*.688,.003,u-l*.011,0,0,36);for(let p=0;p<16;p++){let x=p/16*Math.PI*2;Ln(a,es,.0062,.0035,u-l*.011,Math.cos(x)*h*.73,Math.sin(x)*h*.73,6)}let f=new Cn;f.moveTo(-.017,.045),f.lineTo(-.027,.112),f.lineTo(-.053,h-.009),f.lineTo(-.027,h-.007),f.lineTo(-.004,.13),f.lineTo(.014,h-.007),f.lineTo(.034,h-.009),f.lineTo(.02,.104),f.lineTo(.017,.045),f.closePath();let d=new Ns(f,{depth:.01,bevelEnabled:!0,bevelThickness:.003,bevelSize:.0025,bevelSegments:1,steps:1,curveSegments:1});d.rotateY(l*Math.PI/2);for(let p=0;p<5;p++){let x=ai(a,d,dd,u-l*.006,0,0);x.rotation.x=p/5*Math.PI*2;let g=x.rotation.x;Ln(a,es,.011,.006,u+l*.007,Math.cos(g)*.054,Math.sin(g)*.054,8)}return Ln(a,es,.048,.015,u+l*.003,0,0,24),Ln(a,Ai,.022,.016,u+l*.006,0,0,18),a}function Ks(n,t,e,i,s,r,o){Mt(n,Ve,r+.018,r*.228,.014,e,i,s,.005);let l=[e,i,s+(t?.009:-.009)];ns(n,`plate-${t}-${o}`,256,59,(c,h,u)=>{c.fillStyle=t?"#f6c62c":"#eeeeda",c.fillRect(0,0,h,u),c.strokeStyle="#423d24",c.lineWidth=2,c.strokeRect(3,3,h-6,u-6),c.fillStyle="#181716",c.font="bold 47px Arial, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(o,h/2,u/2+2),c.fillRect(9,u/2,4,3),c.fillRect(h-13,u/2,4,3)},[r,r*.226],l,t?0:Math.PI)}function R_(n,t,e){Mt(n,Ve,1.63,.12,4.16,0,.25,0,.045),Mt(n,t,1.73,.29,.19,0,.457,2.231,.072),Mt(n,Ve,1.68,.174,.175,0,.303,2.245,.039),Mt(n,Sn,1.23,.072,.12,0,.234,2.269,.022),Mt(n,Ve,.64,.248,.072,0,.467,2.316,.042),Mt(n,Yr,1.59,.143,.094,0,.762,2.263,.055),Mt(n,Da,1.49,.024,.028,0,.779,2.317,.011);let i=ze(16723997,.22,.2,{emissive:16716810,emissiveIntensity:.61}),s=ze(9114395,.19,.31,{emissive:7866123,emissiveIntensity:.24});for(let r of[-1,1]){let o=h=>h.map(([u,f,d])=>[r*u,f,d]);ts(n,s,o([[.258,.755,2.325],[.448,.748,2.33],[.68,.764,2.309],[.82,.79,2.253],[.911,.827,2.158],[.943,.83,2.073]]),.04,22),ts(n,i,o([[.261,.764,2.366],[.44,.762,2.372],[.66,.778,2.348],[.814,.808,2.284],[.903,.842,2.192],[.942,.848,2.111]]),.013,22),Mt(n,Da,.13,.018,.029,r*.8,.407,2.313,.007),Mt(n,Ai,.207,.078,.106,r*.663,.277,2.324,.028),Mt(n,Ve,.168,.047,.069,r*.663,.277,2.358,.017);for(let h of[.27,.39,.51])Mt(n,Ve,.028,.084,.179,r*h,.228,2.222,.006);let a=Mt(n,t,.11,.135,2.13,r*.866,.288,-.01,.038);a.rotation.y=r*.011,Mt(n,Sn,.11,.047,2,r*.877,.235,-.007,.016),ts(n,Da,o([[.926,.865,-.815],[.932,.757,-.745],[.938,.605,-.732],[.917,.403,-.699],[.904,.313,-.65],[.919,.31,.605],[.954,.438,.727],[.966,.626,.72],[.95,.875,.67]]),.0045,32),Mt(n,Yr,.022,.034,.174,r*.936,.821,.45,.01),Mt(n,t,.026,.018,.125,r*.947,.824,.454,.007);let l=Mt(n,Sn,.151,.042,.061,r*.838,1.025,-.753,.015);l.rotation.z=r*.2;let c=Mt(n,t,.209,.115,.217,r*.965,1.06,-.76,.047);c.rotation.y=r*.18,Mt(n,es,.168,.071,.012,r*.959,1.062,-.659,.026),Mt(n,qr,.12,.009,.01,r*.977,1.065,-.869,.004);for(let h of e){let u=[];for(let d=0;d<=16;d++){let p=d/16*Math.PI,x=h+Math.cos(p)*.397,g=.347+Math.sin(p)*.397,[m,v]=Ba(gd,x),y=He.lerp(m-.046,m-.006,.63+.18*(v-g));u.push([r*y,g,x])}ts(n,t,u,.019,20);let f=Mt(n,i,.037,.117,.083,r*.925,.393,h+.153,.013);f.rotation.x=-.33}ts(n,Da,o([[.45,.906,-1.11],[.528,.867,-1.6],[.587,.828,-1.99],[.613,.77,-2.215]]),.004,16),ts(n,Yr,o([[.425,.69,-2.307],[.592,.715,-2.301],[.756,.741,-2.231],[.863,.776,-2.082]]),.049,16),ts(n,qr,o([[.444,.704,-2.348],[.6,.732,-2.339],[.757,.754,-2.265],[.851,.784,-2.111]]),.014,16),Mt(n,Ve,.3,.155,.11,r*.67,.435,-2.223,.04),Mt(n,Oa,.101,.013,.024,r*.683,.364,-2.29,.005)}Mt(n,Ai,.104,.027,.012,0,.806,2.321,.006),ns(n,"coupe-emblem",256,48,(r,o,a)=>{r.fillStyle="#d5ccd0",r.textAlign="center",r.textBaseline="middle",r.font="bold 32px Arial",r.fillText("A R D E N",o/2,a/2)},[.49,.067],[0,.672,2.338]),Ks(n,!0,0,.49,2.358,.429,"KU 8142"),Mt(n,Ve,1.53,.18,.148,0,.42,-2.24,.048),Mt(n,Sn,1.68,.047,.143,0,.272,-2.235,.02);for(let r of[.364,.4,.438,.475])Mt(n,Sn,.862,.013,.025,0,r,-2.32,.004);return Ks(n,!1,0,.483,-2.34,.36,"KU 8142"),i}function C_(n,t,e){Mt(n,Ve,1.52,.162,4.14,0,.29,0,.04),Mt(n,t,1.72,.3,.16,0,.451,2.196,.062),Mt(n,t,1.73,.261,.19,0,.452,-2.215,.065),Mt(n,Ve,1.51,.088,.073,0,.343,2.286,.027),Mt(n,Ve,1.43,.157,.097,0,.469,-2.282,.029),Mt(n,Ai,.88,.024,.024,0,.55,-2.341,.006),Mt(n,Ve,.49,.112,.045,0,.578,2.316,.021);let i=ze(15411485,.32,.12,{emissive:11012869,emissiveIntensity:.35});for(let s of[-1,1]){let r=Mt(n,i,.311,.097,.115,s*.668,.75,2.256,.024);r.rotation.y=s*.32,Mt(n,qr,.265,.026,.042,s*.66,.748,2.319,.009).rotation.y=s*.3,Mt(n,qr,.325,.083,.088,s*.669,.746,-2.239,.027).rotation.y=-s*.33,Mt(n,Oa,.065,.031,.031,s*.77,.719,-2.284,.013).rotation.y=-s*.28,Mt(n,t,.18,.091,.16,s*.954,1.027,-.727,.032),Mt(n,es,.123,.057,.01,s*.954,1.028,-.647,.018);for(let o of[-.256,.618])Mt(n,Ai,.02,.025,.127,s*.928,.808,o,.006)}Ks(n,!0,0,.574,2.348,.396,e?"UC 7261":"MD 3619"),Ks(n,!1,0,.476,-2.352,.345,e?"UC 7261":"MD 3619")}function I_(n){let t=ze(15984084,.37,.16);Mt(n,Sn,.43,.037,.184,0,1.587,-.2,.013),Mt(n,t,.4,.115,.155,0,1.656,-.2,.028);for(let e of[-1,1])ns(n,"taxi-roof",192,55,(i,s,r)=>{i.fillStyle="#b01d20",i.textAlign="center",i.textBaseline="middle",i.font="900 46px Arial, sans-serif",i.fillText("TAXI",s/2,r/2+1)},[.327,.093],[0,1.656,-.2+e*.08],e>0?0:Math.PI),ns(n,"taxi-door",168,96,(i,s,r)=>{i.fillStyle="#fff4e7",i.textAlign="center",i.textBaseline="middle",i.font="bold 45px Arial, sans-serif",i.fillText("\u7684\u58EB",s/2,27),i.font="bold 38px Arial, sans-serif",i.fillText("TAXI",s/2,71)},[.3,.17],[e*.933,.652,-.284],e*Math.PI/2)}function P_(n){let t=$s(11303229),e=$s(13017448),i=$s(6770745),s=$s(11478818),r=ze(2434600,.37,.24),o=ze(14954532,.37,.12,{emissive:11736336,emissiveIntensity:.4});Mt(n,t,2.47,3.685,10.76,0,2.31,0,.18),Mt(n,e,2.4,.31,10.55,0,4.095,.02,.122),Mt(n,i,2.455,.33,10.53,0,.58,.01,.123),Mt(n,Ve,2.25,.211,10.44,0,.365,.026,.081),Mt(n,Sn,2.35,.221,.225,0,.516,-5.29,.082),Mt(n,Sn,2.35,.224,.215,0,.523,5.294,.077),Mt(n,r,2.31,.89,.137,0,3.531,-5.336,.058),Mt(n,oi,2.18,.761,.06,0,3.53,-5.409,.047),Mt(n,r,2.24,1.02,.127,0,1.803,-5.34,.058),Mt(n,oi,2.12,.9,.068,0,1.81,-5.41,.048),Mt(n,r,2.18,.721,.11,0,3.538,5.342,.056),Mt(n,oi,2.052,.6,.052,0,3.555,5.405,.048),Mt(n,r,1.79,.68,.109,0,1.795,5.338,.054),Mt(n,oi,1.671,.556,.052,0,1.805,5.401,.044),Mt(n,Sn,.024,.76,.023,0,3.53,-5.44,.007),Mt(n,Sn,.025,.84,.021,0,1.807,-5.436,.006),Mt(n,r,1.92,.55,.12,0,2.63,-5.35,.037),Mt(n,r,.61,.32,.08,0,2.63,5.38,.025),Ks(n,!1,0,.59,-5.43,.49,"VD 6508"),Ks(n,!0,0,.68,5.425,.49,"VD 6508");let l=[-3.13,2.31,3.68];for(let c of[-1,1]){Mt(n,s,.047,.124,10.505,c*1.219,2.564,0,.022),Mt(n,r,.072,.868,10.43,c*1.215,3.521,0,.028),Mt(n,r,.078,.908,10.42,c*1.212,1.832,0,.026);for(let h=0;h<8;h++){let u=-4.537+h*1.295;Mt(n,oi,.025,.753,1.222,c*1.26,3.514,u,.011),Mt(n,Sn,.026,.034,1.215,c*1.268,3.69,u,.008);let f=c===-1&&(h===0||h===3);Mt(n,oi,.028,f?1.543:.775,1.19,c*1.263,f?1.452:1.83,u,.011),f&&(Mt(n,r,.047,1.604,.063,c*1.27,1.443,u,.012),Mt(n,Sn,.051,.045,1.196,c*1.276,.668,u,.009))}for(let h of l)Ln(n,Ve,.568,.058,c*1.227,.464,h,24),Ch(n,c*1.146,h,.465,.287,!1,!0);Mt(n,Ve,.21,.213,.119,c*1.287,1.994,-4.998,.029),Mt(n,Ai,.151,.146,.015,c*1.302,1.994,-4.931,.019),Mt(n,qr,.381,.124,.094,c*.849,.846,-5.362,.04),Mt(n,Oa,.19,.052,.086,c*.907,.749,-5.36,.02),Mt(n,o,.15,.272,.075,c*.987,1.031,5.375,.029),Mt(n,Oa,.138,.057,.075,c*.987,1.203,5.375,.019),ns(n,"bus-livery",480,95,(h,u,f)=>{h.fillStyle="#efe6d1",h.textBaseline="middle",h.textAlign="center",h.font="bold 42px Arial, sans-serif",h.fillText("K O W L O O N   B U S",u/2,f/2)},[2.49,.48],[c*1.247,2.834,.72],c*Math.PI/2)}for(let c of[5.39,-5.39])Mt(n,s,2.2,.092,.042,0,2.518,c,.017);return ns(n,"bus-route-front",448,112,(c,h,u)=>{c.fillStyle="#1c2119",c.fillRect(0,0,h,u),c.fillStyle="#f6b842",c.textBaseline="middle",c.font="bold 73px monospace",c.fillText("1A",18,u*.51),c.font="bold 36px Arial, sans-serif",c.fillText("\u5C16\u6C99\u5480\u78BC\u982D",138,34),c.font="bold 30px Arial, sans-serif",c.fillText("STAR FERRY",138,79)},[1.89,.475],[0,2.634,-5.416],Math.PI),ns(n,"bus-route-rear",160,66,(c,h,u)=>{c.fillStyle="#1c2119",c.fillRect(0,0,h,u),c.fillStyle="#f6b842",c.font="bold 56px monospace",c.textAlign="center",c.textBaseline="middle",c.fillText("1A",h/2,u/2+2)},[.57,.238],[0,2.628,5.43]),l}function za(n,t){let e=new Map,i=new Set;n.updateMatrixWorld(!0),n.traverse(s=>{if(!s.isMesh)return;let r=s.material,o=r;t&&r!==oi&&r!==Fa&&!r.map&&!r.transparent&&(o=r.isMeshPhysicalMaterial?__:y_);let a=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();i.add(s.geometry),a.applyMatrix4(s.matrixWorld);for(let l of Object.keys(a.attributes))!["position","normal"].includes(l)&&!(l==="uv"&&o.map)&&a.deleteAttribute(l);if(o.vertexColors){let l=a.getAttribute("position").count,c=new Float32Array(3*l),h=r.color;for(let u=0;u<l;u++)c.set([h.r,h.g,h.b],u*3);a.setAttribute("color",new Re(c,3))}e.has(o)||e.set(o,[]),e.get(o).push(a)}),n.clear();for(let[s,r]of e){let o=r.length===1?r[0]:Vs(r);if(r.length>1)for(let l of r)l.dispose();let a=ai(n,o,s);s.transparent&&(a.castShadow=!1)}for(let s of i)s.dispose()}var Na=new Map;function ka(n,t){let e=n==="player",i=n==="taxi",s=i||n==="bus"?n:`car:${t??"default"}`;if(!e&&Na.has(s))return Na.get(s).clone();let r=new he;r.name=n;let o=new he;if(r.add(o),n==="bus"){let f=P_(o);return za(o,!0),pd(r,10.8,2.5,f),Na.set(s,r),r.clone()}let a=e?.351:.336,l=e?[-1.46,1.43]:[-1.49,1.46],c=$s(e?t??13770772:i?11936801:t??3559266);S_(o,c,e?gd:b_,l,a,e?49:25);let h=i?$s(12764355):c;A_(o,h,e?w_:i?T_:E_,n);let u=[];if(e){let f=R_(o,c,l);za(o,!1);for(let d of l)for(let p of[-1,1]){let x=Ch(r,p*.863,d,a,.242,!0),g=x.position.clone();x.position.set(0,0,0),x.removeFromParent(),za(x,!1),r.add(x),x.position.copy(g),u.push(x)}r.userData.wheels=u,r.userData.brake=f}else{C_(o,c,i),i&&I_(o);for(let f of l)for(let d of[-1,1])Ch(o,d*.839,f,a,.202);za(o,!0)}return pd(r,4.63,1.94,l),e?r:(Na.set(s,r),r.clone())}var Vn=(n,t,e,i)=>n*e+t*i,Zr=(n,t,e,i)=>n*i-t*e,_d=(n,t,e)=>Math.max(t,Math.min(e,n));function xd(n){let t=Math.sin(n.ang),e=Math.cos(n.ang);return[{x:t,z:-e,half:n.len/2},{x:e,z:t,half:n.width/2}]}function Ha(n,t,e){return n.reduce((i,s)=>i+s.half*Math.abs(Vn(s.x,s.z,t,e)),0)}function vd(n,t,e,i,s,r){let o=Vn(n.x,n.z,s,r),a=0;for(let l of t){let c=Vn(l.x,l.z,e,i),h=Vn(l.x,l.z,s,r)*l.half;Math.abs(c)<1e-8?a+=Math.abs(h):o+=Math.sign(c)*h}return[o-a,o+a]}function yd(n,t,e,i,s,r,o){n.vx+=t*r,n.vz+=e*r,n.spin=_d(n.spin+Zr(i,s,t,e)*o,-3,3)}function Md(n,t){let e=xd(n),i=xd(t),s=1/0,r,o;for(let Q of[...e,...i]){let vt=Vn(t.x-n.x,t.z-n.z,Q.x,Q.z),q=Ha(e,Q.x,Q.z)+Ha(i,Q.x,Q.z)-Math.abs(vt);if(q<0)return 0;if(q<s){s=q;let Z=Math.sign(vt||Vn(n.vx-t.vx,n.vz-t.vz,Q.x,Q.z))||1;r=Q.x*Z,o=Q.z*Z}}let a=-o,l=r,[c,h]=vd(n,e,r,o,a,l),[u,f]=vd(t,i,-r,-o,a,l),d=(Math.max(c,u)+Math.min(h,f))/2,p=(Vn(n.x,n.z,r,o)+Ha(e,r,o)+Vn(t.x,t.z,r,o)-Ha(i,r,o))/2,x=r*p+a*d-n.x,g=o*p+l*d-n.z,m=r*p+a*d-t.x,v=o*p+l*d-t.z,y=1/n.mass,_=1/t.mass,w=y+_,S=12*y/(n.len**2+n.width**2),T=12*_/(t.len**2+t.width**2),A=t.vx-t.spin*v-n.vx+n.spin*g,M=t.vz+t.spin*m-n.vz-n.spin*x,b=-Vn(A,M,r,o);if(s>0){let Q=(s+.001)/w;n.x-=r*Q*y,n.z-=o*Q*y,t.x+=r*Q*_,t.z+=o*Q*_}if(b<=0)return 0;let E=Zr(x,g,r,o),C=Zr(m,v,r,o),L=Zr(x,g,a,l),z=Zr(m,v,a,l),B=b*1.2/(w+E**2*S+C**2*T),N=E*L*S+C*z*T,Y=Vn(A,M,a,l)+B*N,X=B*.4,U=_d(-Y/(w+L**2*S+z**2*T),-X,X),tt=r*B+a*U,et=o*B+l*U;return yd(n,-tt,-et,x,g,y,S),yd(t,tt,et,m,v,_,T),b}function bd(n,t,e,i){let s=[],r=[15000286,1585216,4473926,9675180,15657441],o=729,a=0;function l(){return o=o*16807%2147483647,o/2147483647}function c(m,v,y,_){let w=t.pose(m,v,t.lane(m,_));if(w.x>1498&&w.x<1526&&w.z>3293&&w.z<3317||s.some(A=>Math.hypot(A.x-w.x,A.z-w.z)<8))return;let S=ka(y,y==="car"?r[Math.floor(l()*r.length)]:void 0);n.add(S),S.position.set(w.x,.015,w.z),S.rotation.y=-w.ang;let T=y==="bus"?8:7.5+l()*5.2;s.push({...w,e:m,t:v,kind:y,lane:_,model:S,v:T,vx:T*m.dx,vz:T*m.dz,cruise:T,len:y==="bus"?10.8:4.7,width:y==="bus"?2.5:1.88,mass:y==="bus"?12900:y==="taxi"?1540:1410,spin:0,free:0,stuck:0})}function h(){for(let v=s.length-1;v>=0;v--){let y=s[v];(y.kill||Math.hypot(y.x-e.x,y.z-e.z)>245)&&(n.remove(y.model),s.splice(v,1))}let m=t.around(e.x,e.z,5);for(let v=0;v<130&&s.length<34;v++){let y=m[Math.floor(l()*m.length)];if(!y||y.len<8||!y.r.one&&y.r.w<5.7)continue;y.rev&&l()<.5&&(y=y.rev);let _=y.len*l(),w=t.pose(y,_),S=Math.hypot(w.x-e.x,w.z-e.z);if(S<(a<.1?32:94)||S>200)continue;let T=l();c(y,_,T<.12&&y.r.w>7&&y.r.kind==="primary"?"bus":T<.5?"taxi":"car",Math.floor(l()*y.r.lanes))}}function u(m){for(let y of s)n.remove(y.model);s.length=0,a=0;let v=m.e;for(let[y,_,w]of[[19,"taxi",0],[37,"bus",0],[54,"car",1],[86,"taxi",1]]){let S=t.nearest(m.x+y*v.dx,m.z+y*v.dz,v.ang,T=>T.r.name===v.r.name&&Math.cos(v.ang-T.ang)>.7);S&&S.d<5&&(_!=="bus"||S.e.r.w>6.6)&&c(S.e,S.t,_,w)}h()}function f(m,v){return m.r.tunnel!==v.r.tunnel&&(m.r.en!=="Cross-Harbour Tunnel"||v.r.en!=="Cross-Harbour Tunnel")}function d(m,v,y){let _=a;a+=m,Math.floor(a)!==Math.floor(_)&&h();for(let w of s){if(w.free>0){p(w,m);continue}let S=w.cruise,T=Math.sin(w.ang),A=-Math.cos(w.ang);for(let L of[...s,e]){if(L===w||f(w.e,L.e||y))continue;let z=L.x-w.x,B=L.z-w.z,N=z*T+B*A,Y=z*A-B*T;if(N>0&&N<24&&Math.abs(Y)<1.94){let X=N-(w.len+(L.len||4.8))*.5;S=Math.min(S,Math.max(0,(X-1.65)*1.4))}}let M=w.e,b=M.len-w.t;for(let L=0;L<6&&b<22;L++){if(M.b.signal){let B=Br(Math.abs(M.dz)>=Math.abs(M.dx),v),N=b-w.len/2-.9;B!==2&&N>-.6&&(B===0||N>w.v*.8)&&(S=Math.min(S,Math.sqrt(Math.max(0,11*N)),Math.max(0,N*1.8)));break}let z=t.options(M);if(z.length!==1)break;M=z[0],b+=M.len}w.e.r.kind==="residential"&&(S=Math.min(7,S)),w.v=Ne(S,w.v-m*9,w.v+m*2.6),w.stuck=w.v<.1?w.stuck+m:0,w.stuck>27&&Math.hypot(w.x-e.x,w.z-e.z)>32&&(w.kill=!0),w.t+=m*w.v;for(let L=0;L<8&&w.t>w.e.len;L++){w.t-=w.e.len;let z=t.options(w.e).filter(N=>Math.abs(pn(N.ang-w.e.ang))<2.69);if(!z.length){w.kill=!0,w.t=w.e.len;break}let B=N=>Math.abs(pn(N.ang-w.e.ang))+(N.r.name===w.e.r.name?0:.7);z.sort((N,Y)=>B(N)-B(Y)),w.e=l()<.87?z[0]:z[Math.floor(l()*z.length)],w.lane=Math.min(w.e.r.lanes-1,w.lane)}let E=t.pose(w.e,w.t,t.lane(w.e,w.lane)),C=1-Math.exp(-m*7);if(w.rejoin){let L=Math.hypot(E.x-w.x,E.z-w.z);C=Math.min(C,(w.v+1.9)*m/Math.max(.01,L)),L<.53&&Math.abs(pn(E.ang-w.ang))<.15&&(w.rejoin=!1)}w.x=hi(w.x,E.x,C),w.z=hi(w.z,E.z,C),w.ang+=Ne(pn(E.ang-w.ang)*(1-Math.exp(-m*7)),-m*1.85,m*1.85),w.vx=w.v*Math.sin(w.ang),w.vz=-w.v*Math.cos(w.ang)}}function p(m,v){let y=m.x+v*m.vx,_=m.z+v*m.vz;m.ang+=v*m.spin,m.spin*=Math.exp(-2.35*v);let w=t.driveable(y,_,m.e),S=t.nearest(y,_,null,null,w,!0);if(S){let M=S.d-S.e.r.w/2+m.width*.42;if(M>0&&!i(y,_,S,w)){let b=(y-S.x)/S.d,E=(_-S.z)/S.d,C=Math.max(0,m.vx*b+m.vz*E);m.vx-=1.2*C*b,m.vz-=1.2*C*E,m.x=y-Math.min(.45,M)*b,m.z=_-Math.min(.45,M)*E}else m.x=y,m.z=_}let T=Math.hypot(m.vx,m.vz),A=Math.max(0,1-v*(.36+2.25/Math.max(.01,T)));if(m.vx*=A,m.vz*=A,m.v=T*A,m.free=Math.max(.001,m.free-v),m.free<=.001&&m.v<2.5){let M=t.nearest(m.x,m.z,m.ang,null,w);if(!M)return;m.e=M.e,m.t=M.t,m.stuck=0,m.free=0,m.spin=0,m.rejoin=!0;let b=1/0;for(let E=0;E<(m.e.r.one?m.e.r.lanes:1);E++){let C=t.pose(m.e,m.t,t.lane(m.e,E)),L=Math.hypot(m.x-C.x,m.z-C.z);L<b&&(m.lane=E,b=L)}}}function x(m,v){let y=(m.len+v.len)*.5+.65;if(Math.abs(m.x-v.x)>y||Math.abs(m.z-v.z)>y||f(m.e,v.e))return 0;let _=m.x,w=m.z,S=Md(m,v);if(S>0||_!==m.x||w!==m.z)for(let T of[m,v])T!==e&&(T.free=Math.max(T.free,Math.min(2.4,.65+S*.08)),T.stuck=0,T.kill=!1,T.v=Math.hypot(T.vx,T.vz));return S}function g(m){let v=e;v.e=m;let y=Math.sin(v.ang+v.slip),_=Math.cos(v.ang+v.slip);v.vx=v.v*y+v.side*_,v.vz=-v.v*_+v.side*y;let w=0;for(let S of s)w=Math.max(w,x(v,S));for(let S=0;S<s.length;S++){let T=s[S];if(!(T.free<=0))for(let A=0;A<s.length;A++){let M=s[A];A===S||A<S&&M.free>0||x(T,M)}}v.v=v.vx*y-v.vz*_,v.side=v.vx*_+v.vz*y;for(let S of s)S.lift=(S.free||S.rejoin)&&i.heightAt(S.x,S.z)||0,S.model.position.set(S.x,.015+S.lift,S.z),S.model.rotation.y=-S.ang;return w}return{update:d,init:u,collide:g,cars:s}}var Jr=new Set,Ih=[],Ph=!1,Ad=0,Fh=0;function Oh(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length;Jr.size&&Jr.clear(),Ad=Fh=0;let r=Rd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,l=0,c=0;if(i&&(r=F_(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}for(Sd(r,o,a,l,c);Ih.length;)Sd(Ih.pop(),o,a,l,c);return o}function Rd(n,t,e,i,s){let r=null,o=K_(n,t,e,i);if(Ad+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=i)r=Ed(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Ed(a/i|0,n[a],n[a+1],r);return r&&jr(r,r.next)&&(to(r),r=r.next),r}function ss(n,t=n){let e=t===n,i=n,s;do s=!1,i!==i.next&&(Jr.size===0||!Jr.has(i))&&(jr(i,i.next)||Se(i.prev,i,i.next)===0)?((e||i===t)&&(t=i.prev),Ph=!0,to(i),i=i.prev,s=!0):(e||i!==t)&&(i=i.next,s=!e);while(s||i!==t);return t}function Sd(n,t,e,i,s){s&&W_(n,e,i,s);let r=n,o=!1,a=s?L_(n):!1,l=0;for(;n.prev!==n.next;){let c=n.prev,h=n.next,u=Se(c,n,h);if(u<0&&(a||(s?D_(n,e,i,s):U_(n)))){t.push(c.i,n.i,h.i),l-=u,to(n),n=h,r=h;continue}if(a=!1,n=h,n===r){if(Ph=!1,n=ss(n),Ph){r=n;continue}if(!o){n=z_(n,t),r=n,o=!0;continue}N_(n);break}}Fh+=l}function L_(n){let t=n;do{if(Se(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==n);return!0}function U_(n){let t=n.prev,e=n,i=n.next,s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&!(s===p.x&&a===p.y)&&Xa(s,a,r,l,o,c,p.x,p.y)&&Se(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function D_(n,t,e,i){let s=n.prev,r=n,o=n.next,a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=zh(d,p,t,e,i),v=zh(x,g,t,e,i),y=n.prevZ;for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==o&&!(a===y.x&&h===y.y)&&Xa(a,h,l,u,c,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let _=n.nextZ;for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==o&&!(a===_.x&&h===_.y)&&Xa(a,h,l,u,c,f,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function z_(n,t){let e=n,i=!1;do{let s=e.prev,r=e.next.next;Pd(s,e,e.next,r,!1)&&Qr(s,r)&&Qr(r,s)&&(t.push(s.i,e.i,r.i),Fh+=Math.abs(Se(s,e,r)),to(e),to(e.next),e=n=r,i=!0),e=e.next}while(e!==n);return i?ss(e):e}function N_(n){let t=n;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&q_(t,e)){let i=Ld(t,e);t=ss(t,t.next),i=ss(i,i.next),Ih.push(i,t);return}e=e.next}t=t.next}while(t!==n)}var Lh=!1;function F_(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Rd(n,a,l,i,!1);c===c.next&&Jr.add(c),s.push(Y_(c))}s.sort(O_),k_(n.length/i,t.length),Id(e,e),Lh=!0;for(let r=0;r<s.length;r++)e=B_(s[r],e);return Lh=!1,ss(e)}function O_(n,t){return n.x-t.x||n.y-t.y||(n.next.y-n.y)/(n.next.x-n.x)-(t.next.y-t.y)/(t.next.x-t.x)}function B_(n,t){let e=V_(n,t);if(!e)return t;let i=Ld(e,n),s=i.next;Id(e,s.next),ss(i.prev,i);let r=e.prev;return Se(r,e,n)===0&&(r.x-e.x)*(n.x-e.x)+(r.y-e.y)*(n.y-e.y)<0?e:ss(e,e.next)}var Cd=16,Ee=new Float64Array(0),Wa=0,Uh=[],Dh=[];function k_(n,t){let e=Math.ceil((n+2*t)/Cd)+t+2;Ee.length<e*4&&(Ee=new Float64Array(e*4)),Wa=0}function Id(n,t){let e=n;do{let i=Wa++;Uh[i]=e;let s=e.x,r=e.y,o=e.x,a=e.y,l=0;do{let h=e.next;e.z=i,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++l<Cd&&e!==t);Dh[i]=e;let c=i*4;Ee[c]=s,Ee[c+1]=r,Ee[c+2]=o,Ee[c+3]=a}while(e!==t)}function H_(n,t){let e=n.z*4;t.x<Ee[e]&&(Ee[e]=t.x),t.y<Ee[e+1]&&(Ee[e+1]=t.y),t.x>Ee[e+2]&&(Ee[e+2]=t.x),t.y>Ee[e+3]&&(Ee[e+3]=t.y)}function wd(n){let t=Dh[n];for(;t.prev.next!==t;)t=t.next;return Dh[n]=t,t}function Td(n){let t=Uh[n];for(;t.prev.next!==t;)t=t.next;return Uh[n]=t,t}function V_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(jr(n,e))return e;for(let f=0,d=0;f<Wa;f++,d+=4){if(s<Ee[d+1]||s>Ee[d+3]||Ee[d]>i||Ee[d+2]<=r)continue;let p=wd(f);e=Td(f);do{if(jr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let x=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=i&&x>r&&(r=x,o=e.x<e.next.x?e:e.next,x===i))return o}e=e.next}while(e!==p)}if(!o)return null;let a=o.x,l=o.y,c=Math.min(s,l),h=Math.max(s,l),u=1/0;for(let f=0,d=0;f<Wa;f++,d+=4){if(Ee[d+2]<a||Ee[d]>i||Ee[d+3]<c||Ee[d+1]>h)continue;let p=wd(f);e=Td(f);do{if(i>=e.x&&e.x>=a&&i!==e.x&&Xa(s<l?i:r,s,a,l,s<l?r:i,s,e.x,e.y)){let x=Math.abs(s-e.y)/(i-e.x);(Qr(e,n)||e.y===s&&e.next.y===s&&e.next.x>i)&&(x<u||x===u&&(e.x>o.x||e.x===o.x&&G_(o,e)))&&(o=e,u=x)}e=e.next}while(e!==p)}return o}function G_(n,t){return Se(n.prev,n,t.prev)<0&&Se(t.next,n,n.next)<0}var un=[],Js=[],is=new Uint32Array(0),$r=new Uint32Array(0),Kr=new Uint32Array(256);function W_(n,t,e,i){let s=n,r=0;do s.z=zh(s.x,s.y,t,e,i),un[r++]=s,s=s.next;while(s!==n);X_(r);let o=null;for(let a=0;a<r;a++){let l=un[a];l.prevZ=o,o&&(o.nextZ=l),o=l}o.nextZ=null,un.fill(null,0,r),Js.fill(null,0,r)}function X_(n){if(n<=32){for(let t=1;t<n;t++){let e=un[t],i=e.z,s=t-1;for(;s>=0&&un[s].z>i;)un[s+1]=un[s],s--;un[s+1]=e}return}is.length<n&&(is=new Uint32Array(n),$r=new Uint32Array(n),Js=new Array(n));for(let t=0;t<n;t++)is[t]=un[t].z;Va(n,un,is,Js,$r,0),Va(n,Js,$r,un,is,8),Va(n,un,is,Js,$r,16),Va(n,Js,$r,un,is,24)}function Va(n,t,e,i,s,r){Kr.fill(0);for(let a=0;a<n;a++)Kr[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let l=Kr[a];Kr[a]=o,o+=l}for(let a=0;a<n;a++){let l=e[a],c=Kr[l>>>r&255]++;i[c]=t[a],s[c]=l}}function zh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Y_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Xa(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function q_(n,t){let e=jr(n,t)&&Se(n.prev,n,n.next)>0&&Se(t.prev,t,t.next)>0;return n.next.i!==t.i&&(e||Qr(n,t)&&Qr(t,n)&&(Se(n.prev,n,t.prev)!==0||Se(n,t.prev,t)!==0))&&!Z_(n,t)&&(e||$_(n,t))}function Se(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jr(n,t){return n.x===t.x&&n.y===t.y}function Pd(n,t,e,i,s=!0){let r=Se(n,t,e),o=Se(n,t,i),a=Se(e,i,n),l=Se(e,i,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&l<0||a<0&&l>0)?!0:s?!!(r===0&&Ga(n,e,t)||o===0&&Ga(n,i,t)||a===0&&Ga(e,n,i)||l===0&&Ga(e,t,i)):!1}function Ga(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Z_(n,t){let e=Math.min(n.x,t.x),i=Math.max(n.x,t.x),s=Math.min(n.y,t.y),r=Math.max(n.y,t.y),o=n;do{let a=o.next;if(o.x>i&&a.x>i||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==n.i&&a.i!==n.i&&o.i!==t.i&&a.i!==t.i&&Pd(o,a,n,t))return!0;o=a}while(o!==n);return!1}function Qr(n,t){return Se(n.prev,n,n.next)<0?Se(n,t,n.next)>=0&&Se(n,n.prev,t)>=0:Se(n,t,n.prev)<0||Se(n,n.next,t)<0}function $_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(i=!i),e=o}while(e!==n);return i}function Ld(n,t){let e=Nh(n.i,n.x,n.y),i=Nh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ed(n,t,e,i){let s=Nh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function to(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),Lh&&H_(n.prev,n.next)}function Nh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function K_(n,t,e,i){let s=n[t+1],r=0;for(let o=t,a=e-i;o<e;o+=i)r+=(n[a]-n[o])*(n[o+1]-s+(n[a+1]-s)),a=o;return r}var Bh=401;function te(){return Bh=Bh*16807%2147483647,Bh/2147483647}function kh(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new De(i);return s.colorSpace=fe,s.wrapS=s.wrapT=vr,s.anisotropy=4,s}function Ud(n){let t=kh(1024,512,(c,h,u)=>{let f=c.createLinearGradient(0,0,0,u);f.addColorStop(0,"#5997c7"),f.addColorStop(.44,"#fcf9f4"),f.addColorStop(.52,"#aaa69b"),f.addColorStop(1,"#48454a"),c.fillStyle=f,c.fillRect(0,0,h,u);for(let d=0;d<h;){let p=18+te()*44,x=50+te()*130;c.fillStyle=["#687787","#a7b1be","#353e46","#777477","#495256"][Math.floor(te()*5)],c.fillRect(d,x,p,281-x);for(let g=x+3;g<280;g+=7)c.fillStyle=te()<.8?"#213041":"#c2d2de",c.fillRect(d+1,g,p-2,3);d+=p+te()*10}c.fillStyle="#fff",c.fillRect(100,55,145,78)});t.mapping=xr,n.environment=t,n.environmentIntensity=1.12,n.background=new Nt(13361902),n.fog=new ea(12045270,.00415);let e=new $t(new ni(1350,48,32),new xn({side:Xe,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
 }`}));e.renderOrder=900,n.add(e);let i=new ya(16771792,2.48);i.castShadow=!0,i.shadow.mapSize.set(1536,1536),Object.assign(i.shadow.camera,{left:-62,right:62,bottom:-62,top:62,near:1,far:350}),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-15e-5,i.shadow.normalBias=.045,i.shadow.radius=2,n.add(i,i.target,new va(15201023,12104105,1.68));let s=new he;n.add(s);for(let c=0;c<2;c++){let h=[],u=[],f=240;for(let p=0;p<=f;p++){let x=p/f*Math.PI*2,g=1080-c*110,m=100+38*Math.sin(x*5+c*1.2)+36*Math.cos(x*11)+12*te()+9*Math.sin(x*35)+45*Math.cos(2*x);h.push(Math.sin(x)*g,-25,Math.cos(x)*g,Math.sin(x)*g,m*(1-c*.23),Math.cos(x)*g);let v=2*p;p&&u.push(v-2,v-1,v,v,v-1,v+1)}let d=new ee;d.setAttribute("position",new Wt(h,3)),d.setIndex(u),s.add(new $t(d,new ye({color:c?10533060:11914198,side:ge,fog:!1})))}let r=new tn(new Ie(1,1,1),new ye({fog:!1}),360),o=new pe;for(let c=0;c<360;c++){let h=te()*Math.PI*2,u=730+te()*138,f=14+te()**2*84;o.position.set(Math.sin(h)*u,f/2-4,Math.cos(h)*u),o.scale.set(13+te()*24,f,14+te()*14),o.rotation.y=te()*1.4,o.updateMatrix(),r.setMatrixAt(c,o.matrix),r.setColorAt(c,new Nt().setHSL(.56,.17,.465+te()*.08))}s.add(r);let a=new $t(new Pe(32e3,32e3),new ma({color:3770519,shininess:36,specular:11462125}));a.rotation.x=-Math.PI/2,a.position.y=-1.2,n.add(a);let l=new F(9999,9999,9999);return(c,h,u)=>{e.position.copy(c.position),s.position.set(h.x,0,h.z);let f=h.x+Math.sin(h.ang)*18,d=h.z-Math.cos(h.ang)*18;(l.x-f)**2+(l.z-d)**2>16&&(l.set(f,0,d),i.position.set(f+72,161,d+54),i.target.position.copy(l),u.shadowMap.needsUpdate=!0)}}function J_(n){return kh(512,512,(t,e,i)=>{if(t.fillStyle=["#56565a","#b7afa7","#6b8c51"][n],t.fillRect(0,0,e,i),n===1)for(let r=-1;r<17;r++)for(let o=-1;o<9;o++){t.fillStyle="rgba(90,65,55,"+te()*.19+")";let a=(o+r%2*.5)*64;t.fillRect(a,r*32,64,32),t.strokeStyle="#867e76",t.strokeRect(a,r*32,64,32)}if(n===0)for(let r=0;r<320;r++){let o=te()*512,a=te()*512,l=4+te()*100,c=t.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,te()<.5?"#10101619":"#c7c2ac11"),c.addColorStop(1,"#77777700"),t.fillStyle=c,t.fillRect(o-l,a-l,2*l,2*l)}let s=t.getImageData(0,0,e,i);for(let r=0;r<s.data.length;r+=4){let o=(te()+te()-1)*(n===1?13:34);for(let a=0;a<3;a++)s.data[r+a]+=o}t.putImageData(s,0,0)})}function Dd(n,t){let e=[0,1,2].map(l=>new Be({map:J_(l),side:ge})),i=new Be({color:9538949,side:ge}),s=new Map,r=1e8,o=1e8;function a(l){let[c,h,u,f,d]=l,p=new he;for(let[x,g]of[f,u,d].entries()){if(!g.length)continue;let m=[],v=[],y=[],_=[],w=[0,.135,.145][x],S=[7,5,6][x];for(let M of g){let b=[],E=[],C=m.length/3;for(let L of M){E.length&&b.push(E.length/2);let z=L.at(-1);for(let[B,N]of L){if(m.push(B,w,N),v.push(B/S,N/S),E.push(B,N),x===1&&(B!==z[0]||B%200)&&(N!==z[1]||N%200)){let[Y,X]=z;_.push(Y,-.14,X,B,w,N,Y,w,X,Y,-.14,X,B,-.14,N,B,w,N)}z=[B,N]}}for(let L of Oh(E,b))y.push(C+L)}let T=new ee;T.setAttribute("position",new Wt(m,3)),T.setAttribute("uv",new Wt(v,2)),T.setIndex(y),T.computeVertexNormals();let A=new $t(T,e[x]);if(A.receiveShadow=!0,p.add(A),_.length){let M=new ee;M.setAttribute("position",new Wt(_,3)),M.computeVertexNormals(),p.add(new $t(M,i))}}return n.add(p),s.set(l,p),p}return(l,c)=>{if(!(Math.hypot(l-r,c-o)<12)){r=l,o=c;for(let h of t.chunks){let u=Math.max(Math.abs(h[0]+100-l),Math.abs(h[1]+100-c)),f=s.get(h);!f&&u<535&&(f=a(h)),f&&(f.visible=u<535,u>850&&(n.remove(f),f.children.forEach(d=>d.geometry.dispose()),s.delete(h)))}}}}function zd(n,t){let e=kh(384,384,l=>{function c(h,u,f,d,p){let x=h+d*Math.cos(f),g=u+d*Math.sin(f);if(l.strokeStyle="#4d4536",l.lineWidth=p*p*.44,l.beginPath(),l.moveTo(h,u),l.lineTo(x,g),l.stroke(),p>1)for(let m=-1;m<=1;m++)c(x,g,f+m*(.43+te()*.33)+te()*.45-.225,d*(.56+te()*.16),p-1);if(p<=3)for(let m=0;m<95;m++){let v=x+(te()+te()-1)*42,y=g+(te()+te()-1)*34;l.fillStyle="hsl("+(75+te()*33)+"deg "+(23+te()*21)+"% "+(21+te()*19+(180-y)*.082)+"%)",l.beginPath(),l.ellipse(v,y,2+te()*4,1+te()*2,te()*3,0,6.29),l.fill()}}c(192,384,-Math.PI/2,116,6)}),i=new Be({map:e,side:ge,alphaTest:.37}),s=new Pe(1,1),r=new Map;for(let[l,c]of t){let h=Math.floor(l/96)+Math.floor(c/96)*1e3;r.has(h)||r.set(h,[]),r.get(h).push([l,c])}let o=[],a=new pe;for(let l of r.values()){let c=new tn(s,i,l.length*3),h=0;for(let[u,f]of l){let d=6.4+te()*5.5,p=d*(.96+te()*.27),x=te()*3;for(let g=0;g<3;g++)a.position.set(u,d*.5,f),a.rotation.y=x+g*1.047,a.scale.set(p,d,1),a.updateMatrix(),c.setMatrixAt(h++,a.matrix)}c.castShadow=c.receiveShadow=!0,n.add(c),o.push([c,...l[0]])}return(l,c)=>{for(let[h,u,f]of o)h.visible=Math.abs(u-l)<200&&Math.abs(f-c)<200}}var It=n=>document.getElementById(n),Ya=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',Nd={cam:"M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",map:"M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15M15 6v15",pause:"M6 5h3v14H6zM15 5h3v14h-3z",center:"M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0"};for(let n in Nd)It(n).innerHTML=Ya(Nd[n]);for(let n of document.querySelectorAll(".close"))n.innerHTML=Ya("M6 6l12 12M6 18L18 6");document.querySelectorAll(".touch button").forEach((n,t)=>n.innerHTML=Ya(["M15 5l-7 7 7 7","M9 5l7 7-7 7","M5 11l7 7 7-7M5 5h14","M5 16l7-7 7 7M5 10l7-7 7 7"][t]));var Vh=n=>It("audio").innerHTML=Ya("M3 9h4l5-4v14l-5-4H3z "+(n?"M16 9q3 3 0 6M19 5q6 7 0 14":"M16 10l5 5m-5 0 5-5")),Fd;function qa(n){It("message").textContent=n,It("message").hidden=!1,clearTimeout(Fd),Fd=setTimeout(()=>It("message").hidden=!0,1900)}var Hh=n=>n>=1e3?(n/1e3).toFixed(2)+" km":Math.round(n)+" m",eo=Math.PI,no="#ffcd38";function j_(n){let t=It("dial").getContext("2d");t.clearRect(0,0,500,500),t.save(),t.translate(250,250);let e=t.createRadialGradient(0,0,15,0,0,242);e.addColorStop(0,"#0b151ea6"),e.addColorStop(.75,"#0b151ec9"),e.addColorStop(1,"#0b151e00"),t.fillStyle=e,t.fillRect(-250,-250,500,500);let i=eo*.78,s=eo*1.44,r=Math.min(1,n/150);function o(a,l,c,h,u){t.strokeStyle=u,t.lineWidth=h,t.beginPath(),t.arc(0,0,a,i+s*l,i+s*c),t.stroke()}o(228,0,1,7,"#ffffff59"),o(228,0,Math.max(.014,r),10,no),o(228,.885,1,7,"#ff634f");for(let a=0;a<=60;a++){let l=i+s*a/60;t.save(),t.rotate(l),t.fillStyle=a<r*60?no:a>52?"#ff6156":a%4?"#ffffff99":"white",t.fillRect(a%4?200:185,-2,a%4?11:26,a%4?3:5),t.restore()}t.restore()}function Od(n,t){n.beginPath();for(let[e,i]of t)n.lineTo(e,i)}function Q_(n){let t=new Map,e=new Map,i={land:[],roads:[],buildings:[]};function s(a,l,c,h,u,f){a!=="buildings"&&i[a].push(l);for(let d=Math.floor((c-14)/512);d<=Math.floor((u+14)/512);d++)for(let p=Math.floor((h-14)/512);p<=Math.floor((f+14)/512);p++){let x=d+p*1e3;t.has(x)||t.set(x,{land:[],roads:[],buildings:[]}),t.get(x)[a].push(l)}}for(let a of n.chunks)s("land",a,a[0],a[1],a[0]+200,a[1]+200);for(let[a,l]of[["roads",n.roads],["buildings",n.buildings]])for(let c of l){let h=1/0,u=-1/0,f=1/0,d=-1/0;for(let[p,x]of c.p)h=Math.min(h,p),u=Math.max(u,p),f=Math.min(f,x),d=Math.max(d,x);s(a,c,h,f,u,d)}function r(a,l,c,h,u,f){let d=document.createElement("canvas");d.width=h*f,d.height=u*f;let p=d.getContext("2d");p.scale(f,f),p.translate(-l,-c),p.fillStyle="#1b475b",p.fillRect(l,c,h,u);for(let[x,g,m,v,y]of a.land)for(let[_,w]of[[m,"#26343d"],[v,"#26343d"],[y,"#275149"]]){p.fillStyle=w;for(let S of _){p.beginPath();for(let T of S)if(T.length){p.moveTo(...T[0]);for(let A of T)p.lineTo(...A);p.closePath()}p.fill("evenodd")}}p.fillStyle="#3d4d57";for(let x of a.buildings)Od(p,x.p),p.fill();p.lineJoin=p.lineCap="round";for(let x of[1,0])for(let g of a.roads){let m=/^(primary|trunk)$/.test(g.kind);f<1&&!m&&x||(p.lineWidth=Math.max(5,g.w)+(f<1&&m?4:0)+x*3,p.strokeStyle=x?"#16242d":g.tunnel?"#65d5e0":m?"#e4eaef":f<1?"#728996":"#a1b1ba",Od(p,g.p),p.stroke())}return d}let o;return(a,l,c,h,u,f,d)=>{if(d&&f<.47){o??(o=r(i,-5600,-2800,14800,13600,.2)),a.drawImage(o,-5600,-2800,14800,13600);return}let p=(d?l:Math.hypot(l,c))/f/2,x=(d?c:Math.hypot(l,c))/f/2;for(let g=Math.floor((h-p)/512);g<=Math.floor((h+p)/512);g++)for(let m=Math.floor((u-x)/512);m<=Math.floor((u+x)/512);m++){let v=g+m*1e3;t.has(v)&&(e.has(v)||(e.size>=28&&e.delete(e.keys().next().value),e.set(v,r(t.get(v),g*512-1,m*512-1,514,514,1))),a.drawImage(e.get(v),g*512-1,m*512-1))}}}function Bd(n,t,e,i,s){let r=Q_(n),o=It("radar").getContext("2d"),a=It("big").getContext("2d"),l=It("atlas"),c=null,h=null,u=null,f=null,d=null,p=.56,x=0,g=0,m=0,v=-1,y="",_=0;function w(U){return!U||!d?null:t.route(d,U)}function S(U,tt,et,Q){U.fillStyle="#14202c",U.beginPath(),U.arc(tt,et,Q*1.35,0,2*eo),U.fill(),U.fillStyle=no,U.beginPath(),U.arc(tt,et,Q,0,2*eo),U.fill()}function T(U,tt,et,Q,vt,q,Z,ht){if(U.save(),U.fillStyle="#204658",U.fillRect(0,0,tt,et),U.translate(tt/2,et/2),U.rotate(-q),U.scale(Z,Z),U.translate(-Q,-vt),r(U,tt,et,Q,vt,Z,ht),ht){let Dt=new Set,Yt=[];if(U.lineJoin="round",U.textAlign="center",Z<.47)for(let[K,,ct,D,_t]of Ci){[e,c].some(ut=>ut&&Math.abs(ut.x-D)*Z<55&&Math.abs(ut.z-_t)*Z<25)&&(_t-=30/Z);let lt=(D-Q)*Z,yt=(_t-vt)*Z;Dt.has(K)||Math.abs(lt)>tt/2-40||Math.abs(yt)>et/2-14||Yt.some(([ut,Ht])=>Math.abs(lt-ut)<106&&Math.abs(yt-Ht)<31)||(Yt.push([lt,yt]),Dt.add(K),U.font="bold "+13/Z+"px Arial",U.lineWidth=4/Z,U.strokeStyle="#142633",U.strokeText(K,D,_t),U.fillStyle="#fff",U.fillText(K,D,_t))}if(Z>=.47)for(let K of n.roads){if(!K.en||Dt.has(K.en)||Z<.65&&K.kind!=="primary"||Z<1.4&&!/primary|secondary/.test(K.kind))continue;let[ct,D]=K.p[0],[_t,lt]=K.p.at(-1);if(Math.hypot(_t-ct,lt-D)<28)continue;let yt=(ct+_t)/2,ut=(D+lt)/2,Ht=(yt-Q)*Z,wt=(ut-vt)*Z;Math.abs(Ht)>tt/2-73||Math.abs(wt)>et/2-25||Yt.some(([P,R])=>Math.abs(Ht-P)<150&&Math.abs(wt-R)<39)||(Yt.push([Ht,wt]),Dt.add(K.en),U.font="bold "+13/Z+"px Arial",U.lineWidth=3.5/Z,U.strokeStyle="#16252e",U.strokeText(K.en,yt,ut),U.fillStyle="#fff",U.fillText(K.en,yt,ut))}if(Z>1.3){U.fillStyle="#26343e";for(let K of t.around(Q,vt,Math.min(14,Math.ceil(Math.max(tt,et)/Z/80))))!K.r.one||K.len<19||(U.save(),U.translate((K.a.x+K.b.x)/2,(K.a.z+K.b.z)/2),U.rotate(K.ang),U.beginPath(),U.moveTo(0,-3),U.lineTo(1.8,2),U.lineTo(-1.8,2),U.fill(),U.restore())}}let at=ht?h:f,Rt=ht?c:u;if(at){U.beginPath();for(let Dt of at.points)U.lineTo(Dt.x,Dt.z);U.lineJoin=U.lineCap="round",U.lineWidth=(ht?10:18)/Z,U.strokeStyle="#5b4619",U.stroke(),U.lineWidth=(ht?6:12)/Z,U.strokeStyle=no,U.stroke()}Rt&&S(U,Rt.x,Rt.z,(ht?8:13)/Z),U.translate(e.x,e.z),U.rotate(e.ang);let Ct=(ht?16:31)/Z;U.scale(Ct,Ct),U.fillStyle=no,U.strokeStyle="#15202b",U.lineWidth=.19,U.lineJoin="round",U.beginPath(),U.moveTo(0,-1.3),U.lineTo(.78,.92),U.lineTo(0,.56),U.lineTo(-.78,.92),U.closePath(),U.stroke(),U.fill(),U.restore(),ht||(U.save(),U.translate(tt/2,et/2),U.rotate(-q),U.translate(0,-217),U.rotate(q),U.fillStyle="#12202b",U.beginPath(),U.arc(0,0,29,0,2*eo),U.fill(),U.fillStyle="#fff",U.textAlign="center",U.font="bold 33px Arial",U.fillText("N",0,11),U.restore())}function A(){let U=a.canvas.clientWidth,tt=a.canvas.clientHeight;if(!U||!tt)return;let et=Math.min(2,devicePixelRatio);a.canvas.width=U*et,a.canvas.height=tt*et,a.setTransform(et,0,0,et,0,0),T(a,U,tt,x,g,0,p,!0)}function M(U,tt=!1){if(c=U,h=w(U),It("target").textContent=U?U.e.r.en||U.e.r.zh||"Side street":"Free drive",It("info").textContent=U?U.e.r.zh+" \xB7 "+(h?Hh(h.len)+" via mapped streets":"No through route found"):"Tap a road to plan a route or move your car. Drag to pan.",It("jump").disabled=!U,It("nav").disabled=!h,It("clear").hidden=!u,tt&&U&&(x=U.x,g=U.z,p=.94,h)){let et=h.points.map(at=>at.x),Q=h.points.map(at=>at.z),vt=Math.min(...et),q=Math.max(...et),Z=Math.min(...Q),ht=Math.max(...Q);x=(vt+q)/2,g=(Z+ht)/2,p=Ne(Math.min((a.canvas.clientWidth-82)/(q-vt+20),(a.canvas.clientHeight-92)/(ht-Z+20)),.027,1.12)}A()}let b=new Map;for(let U of t.links)U.r.en&&(b.has(U.r.en)||b.set(U.r.en,[]),b.get(U.r.en).push(U));let E=Ci.map(U=>[U,nr(t,U)]).filter(([U,tt])=>tt),C=0;function L(){let U=It("search").value.trim().toLowerCase(),tt=It("results");tt.replaceChildren();function et(Q,vt,q){let Z=document.createElement("button"),ht=document.createElement("small");Z.textContent=Q,ht.textContent=vt,Z.append(ht),Z.onclick=()=>{M(q,!0),It("target").textContent=Q},tt.append(Z)}for(let[Q,vt]of E)(U?!Q.join(" ").toLowerCase().includes(U):Q[0]!=="Victoria Harbour"&&+(Q[4]<1930)!==C)||et(Q[0]+"  "+Q[1],Q[2]+(Q[6]?" \xB7 "+Q[6]:""),vt);if(U)for(let[Q,vt]of[...b].sort(([q],[Z])=>q.localeCompare(Z))){if(!(Q+" "+vt[0].r.zh).toLowerCase().includes(U))continue;let q=vt.reduce((ht,at)=>ht.len>at.len?ht:at),Z=t.nearest((q.a.x+q.b.x)/2,(q.a.z+q.b.z)/2,null,null,vt);if(et(Q,q.r.zh+" \xB7 "+ja(Z,q.r).split(" \xB7")[0],Z),tt.childElementCount>48)break}tt.childElementCount||(tt.textContent="No matching streets or districts"),tt.scrollTop=0,It("hkTab").classList.toggle("active",C===0&&!U),It("klTab").classList.toggle("active",C===1&&!U)}function z(U){C=U,It("search").value="",L(),x=U?250:1380,g=U?-230:5440,p=Math.min(a.canvas.clientWidth/(U?3700:14900),a.canvas.clientHeight/(U?5e3:9700)),A()}It("hkTab").onclick=()=>z(0),It("klTab").onclick=()=>z(1),It("search").oninput=L;function B(){s("atlas"),C=+(e.z<1930&&e.x<2e3&&e.x>-1200),It("search").value="",L(),x=e.x,g=e.z,p=.6,M(u,!0)}It("map").onclick=It("mini").onclick=B,It("jump").onclick=()=>{c&&(u=f=null,i(c),s(""))},It("nav").onclick=()=>{h&&(u=c,f=h,s(""))},It("clear").onclick=()=>{u=f=null,M(null)},It("center").onclick=()=>{x=e.x,g=e.z,p=.77,A()};function N(U){p=Ne(p*U,.021,4),A()}It("plus").onclick=()=>N(1.5),It("minus").onclick=()=>N(1/1.5),a.canvas.onwheel=U=>{U.preventDefault(),N(Math.exp(-U.deltaY*.002))};let Y;a.canvas.onpointerdown=U=>{a.canvas.setPointerCapture(U.pointerId),Y=[U.clientX,U.clientY,x,g]},a.canvas.onpointermove=U=>{Y&&(x=Ne(Y[2]-(U.clientX-Y[0])/p,-5600,8680),g=Ne(Y[3]-(U.clientY-Y[1])/p,-2540,10600),A())},a.canvas.onpointerup=U=>{if(Y&&Math.hypot(Y[0]-U.clientX,Y[1]-U.clientY)<6){let tt=a.canvas.getBoundingClientRect(),et=x+(U.clientX-tt.x-tt.width/2)/p,Q=g+(U.clientY-tt.y-tt.height/2)/p,vt=t.nearest(et,Q,null,null,t.around(et,Q,3));vt&&vt.d<75&&M(vt)}Y=null},a.canvas.onpointercancel=()=>Y=null,window.addEventListener("resize",A);function X(U,tt){d=U;let et=Math.round(Math.abs(e.v)*3.6);v!==et&&(v=et,It("speed").textContent=et,j_(et)),It("gear").textContent=e.v<-.2?"R":et?"D"+Math.min(6,Math.floor(et/28)+1):"N",It("trip").textContent=(e.trip/1e3).toFixed(2)+" KM";let Q=U?.e.r;if(Q?.en&&y!==Q.en){y=Q.en;let Z=document.createElement("small");Z.textContent=Q.zh,It("street").replaceChildren(y,Z)}let vt=Q?.one&&e.v>2&&Math.cos(e.ang-U.e.ang)<-.68,q=vt?"Wrong way \xB7 \u9006\u7DDA\u884C\u8ECA":ja(e,Q);if(It("area").textContent!==q&&(It("area").textContent=q,It("area").style.color=vt?"#ff735a":""),u&&tt-_>.5&&(_=tt,Math.hypot(e.x-u.x,e.z-u.z)<15?(u=f=null,qa("Destination reached")):f=w(u)),It("guide").hidden=!u,u){let Z=f?.path,ht="Continue",at=0;if(Z){for(let Ct=0;Ct<Z.length;Ct++)if(at+=Math.hypot(f.points[Ct].x-f.points[Ct+1].x,f.points[Ct].z-f.points[Ct+1].z),Z[Ct+1]&&Math.abs(pn(Z[Ct+1].ang-Z[Ct].ang))>.56){ht=pn(Z[Ct+1].ang-Z[Ct].ang)<0?"Turn left":"Turn right";break}}let Rt=document.createElement("b");Rt.textContent=f?ht+" \xB7 "+Hh(at):"Recalculating",It("guide").replaceChildren(Rt,f?Hh(f.len)+" left":u.e.r.en)}(tt-m>.065||tt===0)&&(m=tt,T(o,512,512,e.x,e.z,e.ang,1.9-.012*Math.min(65,et),!1))}return{open:B,update:X,navigate(U){u=U,f=w(U),X(d,0)}}}var js=async n=>{It("load").textContent=n,await new Promise(t=>setTimeout(t,20))};async function tM(){let n=matchMedia("(pointer:coarse)").matches,t=new ta({canvas:It("view"),antialias:!n,powerPreference:"high-performance",alpha:!1}),e=new na,i=new $e(60,1,.12,1600),s=!n,r=0,o=1;t.shadowMap.enabled=!0,t.shadowMap.type=_a,t.shadowMap.autoUpdate=!1;let a={x:0,z:0,ang:0,v:0,steer:0,trip:0,slip:0},l=new Set,c="",h=0,u=0,f=0,d=0,p=0,x=0,g,m,v=0,y=null,_=0,w=!1,S=-10,T=0,A=-1,M=null,b,E,C,L=!1;function z(){let H=innerWidth,O=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((s?21e5:93e4)/H/O),s?1.65:1.2)*o),t.setSize(H,O,!1),i.aspect=H/O,i.updateProjectionMatrix(),It("quality").textContent=s?"Graphics \xB7 High":"Graphics \xB7 Eco",t.shadowMap.needsUpdate=!0}addEventListener("resize",z),z();let B=await fetch("kowloon.bin");if(!B.ok)throw Error("Map download failed. Reload to try again.");let N=JSON.parse(od(rd(new Uint8Array(await B.arrayBuffer())))),Y=$h(N),X=Kh(Y,N),U=new URLSearchParams(location.search),tt=H=>Ci.find(O=>O[0].toLowerCase()===U.get(H)?.toLowerCase()||O[1]===U.get(H)),et=nr(Y,tt("start")||Ci[0]),Q=new he;e.add(Q);let vt=Yf(e,N);await js("Mapping Hong Kong\u2026");let q=Ud(e),Z=Dd(Q,N),ht=zd(Q,N.trees.filter(([H,O])=>!(Math.abs(H-1500)<147&&Math.abs(O-3310)<52||H>1020&&H<1420&&O>1e3&&O<3020&&Y.nearest(H,O,null,ot=>ot.r.en==="Cross-Harbour Tunnel")?.d<12)));Z(et.x,et.z),ht(et.x,et.z),await js("Painting lanes and crossings\u2026");let at=ud(Q,N);at(et.x,et.z,0),await js("Laying tramlines\u2026");let Rt=kf(Q,N,Y),Ct=Wf(Q,N);await js("Building the skyline\u2026");let Dt=Xf(Q,N),Yt=hd(Q,N.buildings.filter(H=>!Dt.has(H)),N.roads.filter(H=>!H.tunnel),{x:et.x,z:et.z,radius:175}),K=ka("player",14691353);e.add(K),await js("Starting traffic\u2026");let ct=bd(e,Y,a,X),D=Kf(Q,N);function _t(H){c=H,l.clear(),y=null,document.querySelectorAll(".down").forEach(O=>O.classList.remove("down")),It("atlas").hidden=H!=="atlas",It("pauseScreen").hidden=H!=="pauseScreen",It("hud").hidden=!!H,b&&b.gain.setTargetAtTime(H||!L?0:.052,M.currentTime,.05),p=performance.now()}function lt(H){if(!H)return;let O=Y.pose(H.e,H.t,Y.lane(H.e,Math.floor((H.e.r.lanes-1)/2)));Object.assign(a,O,{v:0,side:0,spin:0,mass:1690,len:4.63,width:1.94,steer:0,slip:0,lift:0,roll:0,pitch:0,onMedian:!1}),u=O.ang,f=d=0,g=H,_=0,T=0,ct.init(H),Z(O.x,O.z),ht(O.x,O.z),Yt.update(O.x,O.z,5),t.shadowMap.needsUpdate=!0,m?.update(H,0)}function yt(H=!0){if(!M){let O=window.AudioContext||window.webkitAudioContext;if(!O)return;M=new O,b=M.createGain(),b.gain.value=0,b.connect(M.destination),C=M.createBiquadFilter(),C.type="lowpass",C.frequency.value=300,C.connect(b),E=[1,1.014,2.01,.5].map((Lt,ot)=>{let dt=M.createOscillator(),zt=M.createGain();return dt.type=ot===3?"triangle":"sawtooth",dt.frequency.value=Lt*48,zt.gain.value=[.46,.3,.18,.5][ot],dt.connect(zt).connect(C),dt.start(),[dt,Lt]})}M.resume(),H&&(L=!L),Vh(L),b.gain.setTargetAtTime(L?.052:0,M.currentTime,.04)}function ut(){if(L||yt(),!!M)for(let H of[370,466]){let O=M.createOscillator(),Lt=M.createGain();Lt.gain.value=.035,O.frequency.value=H,O.type="sawtooth",O.connect(Lt).connect(M.destination),O.start(),Lt.gain.setTargetAtTime(0,M.currentTime+.24,.02),O.stop(M.currentTime+.37)}}function Ht(H){if(H<2||x-A<.16||(A=x,T=Math.max(T,Math.min(.19,H*.008)),!M||!L))return;let O=Math.floor(M.sampleRate*.32),Lt=M.createBuffer(1,O,M.sampleRate),ot=Lt.getChannelData(0),dt=0;for(let Ut=0;Ut<O;Ut++){let pt=Ut/M.sampleRate,Xt=Math.random()*2-1;dt=.91*dt+.09*Xt,ot[Ut]=(dt*5*Math.exp(-pt*14)+Xt*.74*Math.exp(-pt*30)+.72*Math.sin(pt*(610-pt*750))*Math.exp(-pt*17))*Math.min(1,H/16)}let zt=M.createBufferSource();zt.buffer=Lt,zt.connect(b),zt.start()}function wt(){h=(h+1)%3,d=f=0,u=a.ang,qa(["Chase camera","Bonnet camera","High chase camera"][h])}function P(){lt(Y.nearest(a.x,a.z,a.ang)||et),_t(""),qa("Back on the road")}m=Bd(N,Y,a,lt,_t),lt(et),Vh(!1),tt("to")&&m.navigate(nr(Y,tt("to"))),It("audio").onclick=()=>yt(),It("cam").onclick=wt,It("pause").onclick=()=>_t("pauseScreen"),It("resume").onclick=()=>_t(""),It("reset").onclick=P,It("quality").onclick=()=>{s=!s,o=1,r=-500,z()},document.querySelectorAll(".close").forEach(H=>H.onclick=()=>_t(""));let R={ArrowUp:"KeyW",ArrowDown:"KeyS",ArrowLeft:"KeyA",ArrowRight:"KeyD"};addEventListener("keydown",H=>{if(H.code==="Escape"||H.code==="KeyP"&&H.target!==It("search")){H.repeat||_t(c?"":"pauseScreen");return}if(H.target===It("search")&&!It("atlas").hidden)return;if(H.code==="KeyM"){H.repeat||(c==="atlas"?_t(""):m.open());return}if(c)return;let O=R[H.code]||H.code;["KeyW","KeyA","KeyS","KeyD","Space"].includes(O)&&(H.preventDefault(),l.add(O)),H.repeat||{KeyC:wt,KeyR:P,KeyF:()=>yt(),KeyH:ut}[O]?.()}),addEventListener("keyup",H=>l.delete(R[H.code]||H.code)),addEventListener("blur",()=>{l.clear(),!c&&Math.abs(a.v)>1&&_t("pauseScreen")}),document.addEventListener("visibilitychange",()=>{document.hidden&&!c&&_t("pauseScreen")});for(let H of document.querySelectorAll("[data-key]"))H.onpointerdown=O=>{O.preventDefault(),H.setPointerCapture(O.pointerId),H.classList.add("down"),l.add(H.dataset.key)},H.onlostpointercapture=H.onpointercancel=H.onpointerup=()=>{H.classList.remove("down"),l.delete(H.dataset.key)};It("view").onpointerdown=H=>{y=[H.clientX,H.clientY,f,d],It("view").setPointerCapture(H.pointerId)},It("view").onpointermove=H=>{y&&(f=y[2]-(H.clientX-y[0])*.006,d=Ne(y[3]+(H.clientY-y[1])*.006,-.25,.61))},It("view").onpointerup=It("view").onpointercancel=()=>y=null;let W=H=>+l.has(H);function nt(H){let O=a,Lt=W("KeyW"),ot=W("KeyS"),dt=W("Space"),zt=W("KeyD")-W("KeyA"),Ut=Math.abs(O.v);!w&&(Lt||ot)&&(w=!0,It("hint").style.opacity="0"),dt?O.v=Math.sign(O.v)*Math.max(0,Ut-14.2*H):Lt&&O.v<0||ot&&O.v>0?(O.v=Math.sign(O.v)*Math.max(0,Ut-12.4*H),_=.27):Lt?(O.v+=H*(7.7-Ut*.129),_=0):ot?_<=0?O.v=Math.max(-10,O.v-H*5):_-=H:(_=0,O.v=Math.sign(O.v)*Math.max(0,Ut-H*(.63+.032*Ut))),O.v-=O.v*Ut*.0024*H;let pt=1-Math.exp(-H*(zt?6.7:10.5));O.steer=hi(O.steer,zt,pt);let Xt=O.steer*(.635/(1+Ut*.046)),kt=Ne(O.v*Math.tan(Xt)/2.77,-1.33,1.33);O.slip=hi(O.slip,dt?Ne(-kt*.45,-.64,.64):0,1-Math.exp(-H*(dt?5:3.9))),O.side*=Math.exp(-H*3.6),O.spin*=Math.exp(-H*3.8);let Qt=O.x,k=O.z;O.ang+=H*(kt*(dt?1.45:1)+O.spin),O.x+=H*(Math.sin(O.ang+O.slip)*O.v+Math.cos(O.ang+O.slip)*O.side),O.z+=H*(-Math.cos(O.ang+O.slip)*O.v+Math.sin(O.ang+O.slip)*O.side),ct.update(H,x,g.e),Ht(ct.collide(g.e));let{ang:mt,x:j,z:st}=O,Tt=Y.driveable(j,st,g.e),ft=Y.nearest(j,st,null,null,Tt,!0),qt=ft?.e.r,ue=(qt?.w||0)/2-.73,Ae=ft&&ft.d>ue&&X(j,st,ft,Tt);if(ft&&ft.d>ue&&!Ae&&O.onMedian&&ft.d>ue+.75)j=Qt,st=k,O.v*=-.12,O.side=0;else if(ft&&ft.d>ue&&!Ae){let ie=ft.d-ue,Je=(j-ft.x)/ft.d,fn=(st-ft.z)/ft.d,Qs=Math.sign(O.v)*(Math.sin(mt)*Je-Math.cos(mt)*fn);if(j-=Je*ie,st-=fn*ie,O.side*=Math.exp(-10*H),Qs>.2){let io=Math.cos(mt-ft.e.ang)>0?ft.e.ang:ft.e.ang+Math.PI;Ut>2&&(mt+=pn(io-mt)*Math.min(1,H*5)),O.v*=Math.exp(-H*(Qs*9))}}(j!==Qt||st!==k)&&(O.onMedian=!!Ae),Ae?.height&&(O.v*=Math.exp(-H*.26)),O.x=j,O.z=st,O.ang=mt,Jh(X,O,H,qt?.one&&!qt.tunnel&&ft.d>ue-1.15),v+=O.v*H,O.trip+=Math.abs(O.v)*H,g=Y.nearest(j,st,mt,null,Tt)||g}let rt=new F;function it(H){let O=a,Lt=Math.abs(O.v);u+=pn(O.ang-u)*(1-Math.exp(-H*8.7)),y||(f*=Math.exp(-H*6),d*=Math.exp(-H*6));let ot=vt(O,g,Q,ct);K.position.set(O.x,ot?.217:.017+O.lift,O.z),K.rotation.order="YXZ",K.rotation.y=-O.ang,K.rotation.x=O.pitch,K.rotation.z=O.roll+O.steer*Math.min(Lt/340,.04),K.userData.wheels.forEach((pt,Xt)=>{pt.rotation.order="YXZ",pt.rotation.x=-v/.351,Xt<2&&(pt.rotation.y=-O.steer*.34)}),K.userData.brake.emissiveIntensity=W("KeyS")||W("Space")?2.7:.66;let dt=(h===1?O.ang:u)+f,zt=i.aspect<1,Ut=(zt?73:59)+Lt*.24;if(i.fov!==Ut&&(i.fov=Ut,i.updateProjectionMatrix()),h===1)i.position.set(O.x+Math.sin(O.ang)*1.09,1.36,O.z-Math.cos(O.ang)*1.09),rt.set(i.position.x+Math.sin(dt)*12,1.03+d*9,i.position.z-Math.cos(dt)*12);else{let pt=(h===2?10.6:7.75)+(zt?1.3:0)+Lt*.025,Xt=(h===2?5.45:3.16)+d*5;for(let kt=2.8;kt<=pt;kt+=.6){let Qt=O.x-Math.sin(dt)*kt,k=O.z+Math.cos(dt)*kt,mt=Y.nearest(Qt,k,null,null,Y.around(Qt,k),!0);if(mt&&mt.d>mt.e.r.w/2+1.5&&!X(Qt,k,mt)){pt=kt-.45;break}}i.position.set(O.x-Math.sin(dt)*pt,Math.max(1.85,Xt),O.z+Math.cos(dt)*pt),rt.set(O.x+Math.sin(dt)*5.5,1.12+d*2,O.z-Math.cos(dt)*5.5)}if(ot&&(i.position.y=Math.min(4.12,i.position.y+.2),rt.y+=.2),i.position.y+=O.lift*(h===1?1:.55),rt.y+=O.lift*.5,T>1e-4&&(i.position.y+=T*Math.sin((x-A)*82),i.position.x+=T*.6*Math.cos((x-A)*69),T*=Math.exp(-H*10)),i.lookAt(rt),M&&L){let pt=Math.floor(Lt*3.6/28),Xt=47+Lt*4+Lt%7.78*4.9-pt*6+W("KeyW")*12;for(let[kt,Qt]of E)kt.frequency.setTargetAtTime(Xt*Qt,M.currentTime,.085);C.frequency.setTargetAtTime(220+Lt*18+W("KeyW")*280,M.currentTime,.06)}D(O.x,O.z,x),at(O.x,O.z,x),Rt(O.x,O.z,x),Ct(O.x,O.z,x),q(i,O,t),Z(O.x,O.z),ht(O.x,O.z),Yt.update(O.x,O.z,1);for(let pt of[Yt])for(let Xt of pt.children){let kt=Xt.geometry;if(!kt)continue;kt.boundingSphere||kt.computeBoundingSphere();let Qt=kt.boundingSphere.center;Xt.visible=Math.hypot(Qt.x+Xt.position.x-O.x,Qt.z+Xt.position.z-O.z)<kt.boundingSphere.radius+(pt===Yt?s?465:340:s?198:140)}(x-S>1/30||x===0)&&(m.update(g,x),S=x),t.render(e,i)}function Pt(H){let O=Ne((H-p)*.001,0,.22);if(p=H,!c){O>.052&&r>=0&&o>.6?++r>7&&(o=Math.max(.58,o*.79),r=0,z()):r>0&&r--,x+=O;let Lt=Math.ceil(O*75);for(let ot=0;ot<Lt;ot++)nt(O/Lt);it(O)}requestAnimationFrame(Pt)}await js("Starting engine\u2026"),it(0),It("cover").hidden=!0,p=performance.now(),requestAnimationFrame(Pt)}tM().catch(n=>{console.error(n),It("load").textContent=n.message.includes("WebGL")?"This game requires WebGL 2. Enable hardware acceleration to drive.":n.message});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
