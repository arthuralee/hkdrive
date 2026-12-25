(()=>{var le=(n,t,e)=>Math.max(t,Math.min(n,e)),pn=n=>Math.atan2(Math.sin(n),Math.cos(n)),Tn=(n,t,e)=>n+(t-n)*e;function jh(n){let t=new Map,e=new Map,i=[],s=new Map;function r([x,g]){let p=x+","+g;return t.has(p)||t.set(p,{x,z:g,out:[]}),t.get(p)}for(let[x,g,p]of n.bans)s.has(x)||s.set(x,{no:new Set,only:new Set}),s.get(x)[p.startsWith("only")?"only":"no"].add(g);function o(x,g,p){let y=g.x-x.x,v=g.z-x.z,_=Math.hypot(y,v),S={a:x,b:g,r:p,len:_,dx:y/_,dz:v/_,ang:Math.atan2(y,-v),id:i.length};return x.out.push(S),i.push(S),S}let a=(x,g)=>Math.floor(x/40)+Math.floor(g/40)*1e3;for(let x of n.roads){let g=r(x.p[0]);for(let p of x.p.slice(1)){let y=r(p);if(g===y)continue;let v=o(g,y,x);x.one||(v.rev=o(y,g,x));for(let _=0;_<=Math.ceil(v.len/15);_++){let S=a(Tn(g.x,y.x,_/Math.ceil(v.len/15)),Tn(g.z,y.z,_/Math.ceil(v.len/15)));e.has(S)||e.set(S,[]);let b=e.get(S);b.at(-1)!==v&&b.push(v)}g=y}}for(let x of n.signals||[]){let g=t.get(x.join(","));g&&(g.signal=!0)}function l(x,g,p=1){let y=a(x,g),v=new Set;for(let _=-p;_<=p;_++)for(let S=-p;S<=p;S++){let b=e.get(y+_*1e3+S);if(b)for(let T of b)v.add(T)}return[...v]}function c(x,g,p,y,v=l(x,g),_=!1){let S=1/0,b;for(let T of v){if(y&&!y(T))continue;p!=null&&T.rev&&Math.cos(p-T.ang)<0&&(T=T.rev);let A=le((x-T.a.x)*T.dx+(g-T.a.z)*T.dz,0,T.len),w=T.a.x+A*T.dx,M=T.a.z+A*T.dz,E=Math.hypot(w-x,M-g),C=E-(_?T.r.w*.5:0)+(p==null?0:1.5*(1-Math.cos(p-T.ang)));C<S&&(S=C,b={e:T,t:A,x:w,z:M,d:E})}return b}function h(x,g,p){return l(x,g).filter(y=>!p.r.tunnel&&!y.r.tunnel?!0:y.dz*p.dz<=0?!1:y.r.en==="Cross-Harbour Tunnel"&&p.r.en===y.r.en)}function u(x){if(x.options)return x.options;let g=s.get(x.r.id),p=x.b.out.filter(y=>y.b!==x.a&&!g?.no.has(y.r.id));return g?.only.size&&p.some(y=>g.only.has(y.r.id))&&(p=p.filter(y=>g.only.has(y.r.id))),x.options=p}function f(x,g){if(!x||!g)return null;let p=[],y=new Map,v=new Map;function _(b,T,A){if(y.has(b)&&y.get(b)<=T)return;y.set(b,T),v.set(b,A);let w=p.length,M={e:b,d:T,f:T+Math.hypot(g.x-b.b.x,g.z-b.b.z)};for(;w>0&&p[w-1>>1].f>M.f;)p[w]=p[w-1>>1],w=w-1>>1;p[w]=M}let S=x.e===g.e&&g.t<x.t?{...x.e}:x.e;if(_(S,x.e.len-x.t,null),!x.e.r.one){let b=x.e.b.out.find(T=>T.b===x.e.a);b&&_(b,x.t,null)}for(;p.length;){let{e:b,d:T}=p[0],A=p.pop();if(p.length){let w=0;for(;2*w+1<p.length;){let M=2*w+1;if(M+1<p.length&&p[M+1].f<p[M].f&&M++,p[M].f>=A.f)break;p[w]=p[M],w=M}p[w]=A}if(!(T>y.get(b))){if((b===g.e||!b.r.one&&b.b===g.e.a&&b.a===g.e.b)&&(v.get(b)||(b===x.e?g.t>=x.t:g.t<=x.t))){let w=[];for(let E=b;E;E=v.get(E))w.push(E);w.reverse();let M=[x,...w.slice(1).map(E=>E.a),g];return{path:w,points:M,len:M.slice(1).reduce((E,C,L)=>E+Math.hypot(C.x-M[L].x,C.z-M[L].z),0)}}for(let w of u(b))_(w,T+w.len+Math.abs(pn(b.ang-w.ang))*4,b)}}return null}function d(x,g=0){let p=x.r.lanes;return x.r.one?((p-1)/2-le(g,0,p-1))*x.r.w/p:p>1?x.r.w/Math.max(p,2)*.5:0}function m(x,g,p=d(x)){return{x:x.a.x+g*x.dx+x.dz*p,z:x.a.z+g*x.dz-x.dx*p,ang:x.ang}}return{nodes:t,links:i,around:l,driveable:h,nearest:c,options:u,route:f,pose:m,lane:d}}function Pi(n,t){let e=(t+(n?0:16))%32;return e<12.5?2:e<15?1:0}var jd=n=>{let t=le(n,0,1);return t*t*(3-2*t)};function Qd(n){let t=n.createBuffer(1,Math.floor(n.sampleRate*.78),n.sampleRate),e=t.getChannelData(0),i=[[748,.19,7.2],[1332,.31,12],[1915,.21,17],[2590,.12,27],[3416,.07,42]],s=[0,.142];for(let r=0;r<e.length;r++){let o=0;for(let a of s){let l=r/n.sampleRate-a;if(l<0)continue;let c=Math.min(1,l*900);for(let[h,u,f]of i)o+=c*u*Math.sin(2*Math.PI*h*l)*Math.exp(-l*f)}e[r]=o*.68}return t}function Qh(n,t,e){let i=p=>n.createPeriodicWave(new Float32Array(p.length),new Float32Array(p)),s=i([0,.64,.88,.45,.37,.15,.16,.09]),r=i([0,.84,.35,.6,.18,.35,.18,.11,.07,.08]),o=i([0,.17,.39,.06,.14,.04,.11]);function a(p,y){let v=n.createStereoPanner(),_=n.createGain();_.gain.value=0,_.connect(v).connect(t);let S=n.createBiquadFilter();S.type="lowpass",S.Q.value=.25,S.connect(_);let b=n.createOscillator();b.setPeriodicWave(p?o:s);let T=n.createGain();T.gain.value=0,b.connect(T).connect(S),b.start();let A=n.createBufferSource();A.buffer=e,A.loop=!0;let w=n.createBiquadFilter();w.type="bandpass",w.Q.value=p?.92:.66;let M=n.createGain();return M.gain.value=0,A.connect(w).connect(M).connect(S),A.start(0,e.duration*(y+.5)/8),{pan:v,reach:_,air:S,motor:b,tone:T,rolling:A,road:w,texture:M,key:null,bus:!1,bell:null}}let l=Array.from({length:5},(p,y)=>a(!1,y)),c=Array.from({length:2},(p,y)=>a(!0,y+5)),h=0,u=0,f,d=4,m;function x(p,y){m??(m=Qd(n));let v=n.createBufferSource();v.buffer=m;let _=n.createGain();_.gain.value=.58,v.connect(_).connect(p.reach),v.onended=()=>{v.disconnect(),_.disconnect(),p.bell===v&&(p.bell=null)},v.start(y),p.bell=v}function g(p,y,v,_,S,b){let T=[];for(let M of y){let E=M.kind==="bus";if(!_&&(!M.model?.visible||!!M.e?.r.tunnel!==S))continue;let C=_||E?75:62,L=M.x-v.x,z=M.z-v.z,O=L*L+z*z;if(O>=C*C)continue;let N=_?M.id:M,Y=p.find(U=>U.key===N),G=Math.sqrt(O);T.push({item:M,key:N,distance:G,dx:L,dz:z,range:C,bus:E,voice:Y,rank:G/C-(Y?.065:0)})}let A=T.sort((M,E)=>M.rank-E.rank).slice(0,p.length),w=new Set(A.map(M=>M.voice));for(let M of p)w.has(M)||(M.key=null,M.reach.gain.setTargetAtTime(0,b,.055),M.bell&&(M.bell.stop(b),M.bell=null));for(let M of A){let{item:E,key:C,distance:L,dx:z,dz:O,range:N,bus:Y}=M,G=M.voice||p.find(D=>D.key===null),U=_?E.speed:Math.abs(E.v),et=Math.max(1.5,L),tt=E.x-G.x,K=E.z-G.z,mt=Math.hypot(tt,K),Z=_&&M.voice&&mt>.002&&mt<4,$=_?Z?U*tt/mt:0:E.vx,dt=_?Z?U*K/mt:0:E.vz,at=(z*(v.vx-$)+O*(v.vz-dt))/et,bt=343/(343-le(at,-55,55)),ot=le((z*v.rightX+O*v.rightZ)/Math.max(3,L),-.88,.88),lt=jd(1-L/N)/(1+L/(_||Y?13:9)),ut=le(U/(_?10:15),0,1.2),H=_?40+U*7:Y?28+U*1.35:36+U*2.15;!_&&G.bus!==Y&&(G.motor.setPeriodicWave(Y?r:s),G.bus=Y),G.key=C,G.x=E.x,G.z=E.z,G.pan.pan.setTargetAtTime(ot,b,.06);let it=_?.15:Y?.2:.16;G.reach.gain.setTargetAtTime(lt*it,b,.065),G.air.frequency.setTargetAtTime(660+3300*lt,b,.09),G.motor.frequency.setTargetAtTime(H*bt,b,.11),G.tone.gain.setTargetAtTime(_?.14*ut:.23+.17*ut,b,.09),G.rolling.playbackRate.setTargetAtTime(bt*(.84+.27*ut),b,.09),G.road.frequency.setTargetAtTime(_?580+510*ut:(Y?260:450)+500*ut,b,.12),G.texture.gain.setTargetAtTime(_?.57*ut:.04+.44*ut,b,.09),_&&U>3&&L<19&&at>.3&&h>=d&&(x(G,b),d=h+17+h*3.71%11)}}return(p,y,v,_,S,b)=>{if(h+=b,u+=b,u<1/30&&S===f)return;u=0,f=S;let T={x:p.x,z:p.z,vx:p.v*Math.sin(p.ang),vz:-p.v*Math.cos(p.ang),rightX:Math.cos(_),rightZ:Math.sin(_)},A=n.currentTime;g(l,y,T,!1,S,A),g(c,S?[]:v,T,!0,S,A)}}var Nn=n=>le(n,0,1),hs=n=>Nn(n)**2*(3-2*Nn(n)),tu=[112,75,54,42,34,27];function Qa(){return{gear:1,rpm:910,load:0,shift:0,lock:0,throttle:!1,coast:0}}function eu(n,t,e,i,s,r){let o=Math.abs(t.v)*3.6,a=t.v<-.15,l=!!(!s&&(a?i:e));n.lock=Math.max(0,n.lock-r),n.shift=Math.max(0,n.shift-r),n.coast=l?0:n.coast+r;let c=n.gear;if(a||o<10)n.gear=1;else if(!n.lock){let g=o*tu[c-1];c<6&&g>(n.coast>.52?3100:5460)?n.gear++:c>1&&g<(l?2040:1380)&&n.gear--}let h=n.gear!==c&&o>10&&!a;h&&(n.shift=.18,n.lock=.5);let u=l?1-.18*Nn(o/160):0;n.load=Tn(n.load,u,1-Math.exp(-r*(l?10:6)));let f=a?99:tu[n.gear-1],d=hs(o/22),m=910+1450*n.load,x=le(Math.max(910,m*(1-d)+d*o*f),900,6650);return n.rpm=Tn(n.rpm,x,1-Math.exp(-r*(n.shift?17:10))),n.throttle=l,t.gear=n.gear,h}var nu=["idle","cruise","power","city","rubber","horn","hit"];function iu(){return Object.fromEntries(nu.map(n=>[n,fetch("sfx/"+n+".wav").then(t=>{if(!t.ok)throw Error("Sound "+n+" unavailable");return t.arrayBuffer()}).catch(()=>null)]))}function su(n,t){let e=n.createGain(),i=n.createGain(),s=n.createGain(),r=n.createDynamicsCompressor();r.threshold.value=-12,r.ratio.value=5,r.knee.value=8,r.attack.value=.003,r.release.value=.16,s.gain.value=0;let o=n.createWaveShaper();o.curve=Float32Array.from({length:2049},(ot,lt)=>{let ut=lt/1024-1,H=Math.abs(ut);return H<=.72?ut:Math.sign(ut)*(.72+.25*Math.tanh((H-.72)/.25))}),e.connect(r).connect(o).connect(s).connect(n.destination);let a=(ot,lt,ut=.7)=>{let H=n.createBiquadFilter();return H.type=ot,H.frequency.value=lt,H.Q.value=ut,H},l=a("lowpass",15200);i.connect(l).connect(e);function c(ot,lt=0){let ut=n.createGain();return ut.gain.value=lt,ut.connect(ot),ut}let h=(ot,lt,ut=.045)=>ot.setTargetAtTime(lt,n.currentTime,ut);function u(ot){let lt=n.createBuffer(1,Math.round(n.sampleRate*ot),n.sampleRate),ut=lt.getChannelData(0);for(let H=0;H<ut.length;H++)ut[H]=Math.random()*2-1;return lt}let f=u(2.9);function d(ot,lt,ut=0){let H=n.createBufferSource(),it=c(lt);return H.buffer=ot,H.loop=!0,H.connect(it),H.start(n.currentTime,ut),(D,wt=1,ct=.052)=>{h(it.gain,D,ct),h(H.playbackRate,wt,.035)}}let m={},x={},g=a("lowpass",2800);g.connect(e);let p=Promise.all(nu.map(async ot=>{let lt=await t[ot];if(!lt)return!1;try{let ut=await n.decodeAudioData(lt.slice(0));return m[ot]=ut,ot==="city"||ot==="rubber"?x[ot]=d(ut,i):["idle","cruise","power"].includes(ot)&&(x[ot]=d(ut,g)),!0}catch{return!1}})),y=n.createConvolver(),v=n.createBuffer(2,Math.floor(n.sampleRate*1.25),n.sampleRate);for(let ot=0;ot<2;ot++){let lt=v.getChannelData(ot);for(let ut=0;ut<lt.length;ut++){let H=ut/n.sampleRate;H>.023&&(lt[ut]=(Math.random()*2-1)*.035*Math.exp(-5.7*H))}for(let[ut,H]of[[.013,.49],[.032,.28],[.056,.21],[.097,.14]])lt[Math.floor((ut+ot*.004)*n.sampleRate)]+=H}y.normalize=!1,y.buffer=v;let _=c(r),S=a("lowpass",3850);e.connect(S).connect(y).connect(_);let b=Qh(n,i,f);function T(ot,lt,ut){let H=a("bandpass",ot,lt);return H.connect(i),d(f,H,ut)}let A=T(680,.69,.23),w=T(146,1.2,.96),M=T(350,.5,1.72),E=a("bandpass",500,.9);E.connect(g);let C=d(f,E,.74),L=n.createOscillator(),z=c(e);L.connect(z),L.start();function O(ot,lt,ut=.14){let H=n.currentTime,it=n.createOscillator(),D=c(e),wt=n.createBufferSource(),ct=a("lowpass",lt*5);it.frequency.setValueAtTime(lt,H),it.frequency.exponentialRampToValueAtTime(lt*.45,H+ut),D.gain.setValueAtTime(0,H),D.gain.linearRampToValueAtTime(ot,H+.003),D.gain.exponentialRampToValueAtTime(1e-4,H+ut),wt.buffer=f,wt.connect(ct).connect(D),it.connect(D),it.start(H),wt.start(H,Math.random()),it.stop(H+ut),wt.stop(H+ut)}function N(ot){let lt=Nn(ot/21);if(O(.09+.23*lt,100+Math.random()*30,.12+.19*lt),!m.hit||ot<3.5)return;let ut=n.createBufferSource();ut.buffer=m.hit,ut.playbackRate.value=1.08-.18*lt+Math.random()*.09;let H=c(i,.12+.65*lt);ut.connect(H),ut.start(n.currentTime)}let Y=null,G=!1,U=!1,et=0;function tt(ot){G=ot;let lt=n.currentTime;if(!ot){if(Y){let it=Math.max(lt,et+.145);Y.g.gain.setTargetAtTime(0,it,.024),Y.src.stop(it+.15),Y=null}return}if(!m.horn){U=!0;return}if(Y)return;let ut=n.createBufferSource(),H=c(i);ut.buffer=m.horn,ut.loop=!0,ut.connect(H),et=lt,H.gain.setTargetAtTime(.51,lt,.011),ut.start(lt),Y={src:ut,g:H}}p.then(()=>{if(U&&m.horn){let ot=!G;tt(!0),ot&&tt(!1)}U=!1});let K=0,mt=-1,Z=n.createStereoPanner();Z.connect(i);function $(ot){let lt=n.createBuffer(1,Math.round(n.sampleRate/ot),n.sampleRate),ut=lt.getChannelData(0);for(let H=0;H<ut.length&&H<n.sampleRate*.044;H++){let it=H/n.sampleRate;ut[H]=Math.min(1,it*1900)*Math.exp(-157*it)*(.53*Math.sin(6283*it)+.27*Math.sin(12930*it)+.32*(Math.random()*2-1))}return d(lt,Z)}let dt=$(8),at=$(1.2);function bt(ot,lt,ut,H,it,D,wt,ct,St,ft,Nt=[],It=0){let P=Math.abs(ot.v),R=lt.rpm,q=lt.load,nt=n.currentTime,ht=hs((R-1040)/650),st=hs((R-2050)/1260),Pt=1-.64*hs(lt.shift/.12),Et=(.29+.42*q)*Pt*(wt===1?.83:1);x.idle?.(Math.sqrt(1-ht)*(.28+.13*q),le(R/1020,.75,1.66)),x.cruise?.(Math.sqrt(ht*(1-st))*Et,le(R/1490,.66,2.23)),x.power?.(Math.sqrt(st)*Et*.88,le(R/4695,.43,1.5)),h(g.frequency,(wt===1?.66:1)*(920+R*.38+q*3600),.07),h(E.frequency,260+R*.17),C(.22*q*Pt);let _t=Nn(P/39);A(.33*Math.pow(_t,.75),.77+_t*.72),w(.38*Math.sqrt(_t),.8+_t*.48),M(.58*_t*_t,.8+_t*.5),h(L.frequency,175+P*43),h(z.gain,ot.v<-.2?.019*Nn(P/5):0);let Jt=Math.abs(ot.steer)*P*P/(1+.046*P),pt=Math.max(St?1:0,ct?.38:0,Nn((Jt-53)/95),Nn(Math.abs(ot.side)/5),Nn(Math.abs(ot.slip)*2));x.rubber?.(.46*pt*hs((P-1)/6),.84+.27*_t+.07*pt,.045),Math.abs(ot.lift-K)>.012&&nt-mt>.1&&P>1.8&&(mt=nt,O(.04+.1*Nn(P/20),94,.12)),K=ot.lift,x.city?.(D?0:.132-.075*_t,1,.36),h(_.gain,D?.63:.043,.14),h(l.frequency,wt===1?3900:14700,.12);let B=24,zt=0,yt=!1;if(!D)for(let Yt of Nt){let Kt=Yt.x-ot.x,k=Yt.z-ot.z;if(Math.abs(Kt)>B||Math.abs(k)>B)continue;let gt=Math.hypot(Kt,k);gt>=B||(B=gt,zt=le((Kt*Math.cos(it)+k*Math.sin(it))/Math.max(3,B),-.9,.9),yt=Pi(!Yt.north,It)===2)}let Xt=.135*hs(1-B/24);h(Z.pan,zt,.08),dt(yt?Xt:0),at(yt?0:Xt*1.15),b(ot,ut,H,it,D,ft)}return{ready:p,update:bt,impact:N,honk:tt,shift:()=>O(.057,138,.097),volume(ot){h(s.gain,ot,.032),ot||(U=!1,tt(!1))}}}function nl(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[l,c]=n[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(i=!i)}return i}var tl=(n,t,e)=>nl(n[0],t,e)&&!n.slice(1).some(i=>nl(i,t,e)),el=(n,t)=>Math.floor(n/200)+1e3*Math.floor(t/200);function ru(n,t){let e=new Map(t.chunks.map(([r,o,a,l,c])=>[el(r,o),{walk:a,road:l,grass:c,blocks:[]}]));for(let{p:r}of t.buildings){let o=1/0,a=1/0,l=-1/0,c=-1/0;for(let[h,u]of r)o=Math.min(o,h),l=Math.max(l,h),a=Math.min(a,u),c=Math.max(c,u);for(let h=Math.floor((o-1)/200);h<=Math.floor((l+1)/200);h++)for(let u=Math.floor((a-1)/200);u<=Math.floor((c+1)/200);u++)e.get(h+u*1e3)?.blocks.push({p:r,x0:o-1,z0:a-1,x1:l+1,z1:c+1})}function i(r,o){let a=e.get(el(r,o));return a?a.road.some(l=>tl(l,r,o))?0:a.grass.some(l=>tl(l,r,o))?.145:a.walk.some(l=>tl(l,r,o))?.135:null:null}function s(r,o,a,l){if(!a||!a.e.r.one||a.e.r.tunnel||a.e.r.en==="Cross-Harbour Tunnel")return null;let{e:c}=a,h=r-a.x,u=o-a.z,f=a.d-c.r.w/2;if(f<-.8||f>8)return null;let d=c.dx*u-c.dz*h;if(Math.abs(d)<.78*a.d)return null;for(let m of l||n.around(r,o)){if(m===c||!m.r.one||m.r.tunnel||m.r.en==="Cross-Harbour Tunnel")continue;let x=c.dx*m.dx+c.dz*m.dz,g=c.r.name&&m.r.name===c.r.name;if(Math.abs(x)<.78||x>0&&!g||x<0&&d<0)continue;let p=le((r-m.a.x)*m.dx+(o-m.a.z)*m.dz,0,m.len),y=r-m.a.x-m.dx*p,v=o-m.a.z-m.dz*p,_=Math.hypot(y,v);if(h*y+u*v>-.66*a.d*_||Math.abs(m.dx*v-m.dz*y)<.77*_||f+_-m.r.w/2>(g?15:4.5))continue;let S=e.get(el(r,o));if(!S)return null;for(let T of S.blocks){if(r<T.x0||r>T.x1||o<T.z0||o>T.z1)continue;if(nl(T.p,r,o))return null;let A=T.p.at(-1);for(let w of T.p){let M=w[0]-A[0],E=w[1]-A[1],C=le(((r-A[0])*M+(o-A[1])*E)/(M*M+E*E||1),0,1);if(Math.hypot(r-A[0]-C*M,o-A[1]-C*E)<.93)return null;A=w}}let b=i(r,o);if(b!=null)return{height:b}}return null}return s.heightAt=i,s}function ou(n,t,e,i){let s=Math.sin(t.ang),r=Math.cos(t.ang),o=(f,d)=>i?n.heightAt(t.x+s*f+r*d,t.z-r*f+s*d)??0:0,a=o(1.46,-.863),l=o(1.46,.863),c=o(-1.43,-.863),h=o(-1.43,.863),u=1-Math.exp(-e*22);t.lift+=((a+l+c+h)/4-t.lift)*u,t.pitch+=((a+l-c-h)/5.78-t.pitch)*u,t.roll+=((l+h-a-c)/3.452-t.roll)*u}var Li=[["Causeway Bay","\u9285\u947C\u7063","Hennessy Road",1478,3302,90,"SOGO crossing"],["Central","\u4E2D\u74B0","Chater Road",-1114,3138,107,"Statue Square & Court of Final Appeal"],["Admiralty","\u91D1\u9418","Queensway",-660,3460,285,"Bank of China Tower"],["Wan Chai","\u7063\u4ED4","Johnston Road",320,3670,80,"Tram corridor"],["Sheung Wan","\u4E0A\u74B0","Des Voeux Road Central",-1890,2610,110,"Western Market district"],["Sai Ying Pun","\u897F\u71DF\u76E4","Des Voeux Road West",-3030,2455,265],["Kennedy Town","\u5805\u5C3C\u5730\u57CE","Belcher's Street",-4296,2978,260],["Happy Valley","\u8DD1\u99AC\u5730","Wong Nai Chung Road",1470,4350,180,"Racecourse"],["Tin Hau","\u5929\u540E","King's Road",2220,3010,0],["Fortress Hill","\u70AE\u53F0\u5C71","King's Road",2440,2440,55],["North Point","\u5317\u89D2","King's Road",3150,2090,85],["Quarry Bay","\u9C02\u9B5A\u6D8C","King's Road",4210,2410,150],["Taikoo","\u592A\u53E4","King's Road",4720,2780,100],["Sai Wan Ho","\u897F\u7063\u6CB3","Shau Kei Wan Road",5440,3130,100],["Shau Kei Wan","\u7B72\u7B95\u7063","Shau Kei Wan Road",6e3,3320,100],["Chai Wan","\u67F4\u7063","Chai Wan Road",7200,4800,90],["Aberdeen","\u9999\u6E2F\u4ED4","Aberdeen Main Road",-1500,6840,80],["Wong Chuk Hang","\u9EC3\u7AF9\u5751","Wong Chuk Hang Road",-95,6600,85],["Ap Lei Chau","\u9D28\u8137\u6D32","Main Street, Ap Lei Chau",-1360,7410,90],["Repulse Bay","\u6DFA\u6C34\u7063","Repulse Bay Road",3100,7980,150],["Stanley","\u8D64\u67F1","Stanley Main Street",4290,10140,140],["Pok Fu Lam","\u8584\u6276\u6797","Pok Fu Lam Road",-3440,5130,155],["Mid-Levels","\u534A\u5C71\u5340","Robinson Road",-1880,3340,80],["The Peak","\u5C71\u9802","Peak Road",-2080,4370,280],["Tai Hang","\u5927\u5751","Tai Hang Road",2230,4e3,180],["Cyberport","\u6578\u78BC\u6E2F","Cyberport Road",-3870,5720,160],["Chung Hom Kok","\u8202\u574E\u89D2","Chung Hom Kok Road",3390,9770,90],["Tai Tam","\u5927\u6F6D","Tai Tam Road",5300,6910,185],["Mong Kok","\u65FA\u89D2","Nathan Road",-54,-927,350,"Argyle Centre"],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Salisbury Road",200,1693,270,"The Peninsula"],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Nathan Road",231,1594,357,"Chungking Mansions"],["Jordan","\u4F50\u6566","Temple Street",-18,464,0,"Night market district"],["Yau Ma Tei","\u6CB9\u9EBB\u5730","Nathan Road",72,-285,350],["Prince Edward","\u592A\u5B50","Prince Edward Road West",-157,-1530,90],["Tsim Sha Tsui East","\u5C16\u6771","Mody Road",683,1450,90],["Hung Hom","\u7D05\u78E1","Cross-Harbour Tunnel",1082,1030,170,"Kowloon portal"],["Victoria Harbour","\u7DAD\u591A\u5229\u4E9E\u6E2F","Cross-Harbour Tunnel",1218,1900,170,"Southbound bore"],["West Kowloon","\u897F\u4E5D\u9F8D","Austin Road West",-646,721,270],["Tai Kok Tsui","\u5927\u89D2\u5480","Tai Kok Tsui Road",-890,-1040,340],["Ho Man Tin","\u4F55\u6587\u7530","Waterloo Road",238,-560,20],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Canton Road",-137,1375,175,"Harbour City"]];function cr(n,t){let[e,i,s,r,o,a]=t,l=n.links.filter(f=>f.r.en===s),c=a*Math.PI/180;if(!l.length)return;let h=n.nearest(r,o,null,f=>Math.cos(f.ang-c)>.45,l),u=n.nearest(r,o,null,null,l);return h&&h.d<u.d+22?h:u}function il({x:n,z:t},e){if(e?.tunnel)return"Victoria Harbour \xB7 \u7DAD\u591A\u5229\u4E9E\u6E2F";let i=t>1930||n>2e3||n<-1200,s=1/0,r;for(let o of Li){if(o[0]==="Victoria Harbour"||o[4]>1930!==i)continue;let a=(o[3]-n)**2+(o[4]-t)**2;a<s&&(s=a,r=o)}return r[0]+" \xB7 "+r[1]}var tp=0,au=1,ep=2;var Aa=1,np=2,jn=3,bi=0,Ye=1,xe=2,_i=0,Cs=1,lu=2,cu=3,hu=4,ip=5,ki=100,sp=101,rp=102,op=103,ap=104,lp=200,cp=201,hp=202,up=203,Fl=204,Ol=205,fp=206,dp=207,pp=208,mp=209,gp=210,xp=211,vp=212,yp=213,_p=214,Bl=0,kl=1,Hl=2,Us=3,Vl=4,Gl=5,Wl=6,Xl=7,Ra=0,Mp=1,bp=2,Mi=0,Sp=1,wp=2,Tp=3,Ep=4,Ap=5,Rp=6,Cp=7;var Mf=300,Ds=301,zs=302,wr=303,Yl=304,Ca=306,Tr=1e3,Gi=1001,ql=1002,ln=1003,Ip=1004;var po=1005;var je=1006,sl=1007;var Wi=1008;var ni=1009,bf=1010,Sf=1011,Er=1012,nh=1013,Xi=1014,On=1015,Nr=1016,ih=1017,sh=1018,Ns=1020,wf=35902,Tf=1021,Ef=1022,Cn=1023,Af=1024,Rf=1025,Is=1026,Fs=1027,rh=1028,oh=1029,Cf=1030,ah=1031;var lh=1033,Vo=33776,Go=33777,Wo=33778,Xo=33779,Zl=35840,$l=35841,Kl=35842,Jl=35843,jl=36196,Ql=37492,tc=37496,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,Yo=36492,mc=36494,gc=36495,If=36283,xc=36284,vc=36285,yc=36286;var qo=2300,_c=2301,rl=2302,uu=2400,fu=2401,du=2402;var Pp=3200,Lp=3201;var Ia=0,Up=1,yi="",de="srgb",Xs="srgb-linear",Pa="linear",pe="srgb";var us=7680;var pu=519,Dp=512,zp=513,Np=514,Pf=515,Fp=516,Op=517,Bp=518,kp=519,mu=35044,ch=35048;var gu="300 es",ti=2e3,Zo=2001,Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,yr=Math.PI/180,Ar=180/Math.PI;function Ji(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function Oe(n,t,e){return Math.max(t,Math.min(e,n))}function hh(n,t){return(n%t+t)%t}function Hp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Vp(n,t,e){return n!==t?(e-n)/(t-n):0}function _r(n,t,e){return(1-e)*n+e*t}function Gp(n,t,e,i){return _r(n,t,1-Math.exp(-e*i))}function Wp(n,t=1){return t-Math.abs(hh(n,t*2)-t)}function Xp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Yp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function qp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Zp(n,t){return n+Math.random()*(t-n)}function $p(n){return n*(.5-Math.random())}function Kp(n){n!==void 0&&(xu=n);let t=xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jp(n){return n*yr}function jp(n){return n*Ar}function Qp(n){return(n&n-1)===0&&n!==0}function t0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function e0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function n0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Es(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var He={DEG2RAD:yr,RAD2DEG:Ar,generateUUID:Ji,clamp:Oe,euclideanModulo:hh,mapLinear:Hp,inverseLerp:Vp,lerp:_r,damp:Gp,pingpong:Wp,smoothstep:Xp,smootherstep:Yp,randInt:qp,randFloat:Zp,randFloatSpread:$p,seededRandom:Kp,degToRad:Jp,radToDeg:jp,isPowerOfTwo:Qp,ceilPowerOfTwo:t0,floorPowerOfTwo:e0,setQuaternionFromProperEuler:n0,normalize:$e,denormalize:Es},vt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],S=s[2],b=s[5],T=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*g+a*v+l*b,r[6]=o*p+a*_+l*T,r[1]=c*x+h*y+u*S,r[4]=c*g+h*v+u*b,r[7]=c*p+h*_+u*T,r[2]=f*x+d*y+m*S,r[5]=f*g+d*v+m*b,r[8]=f*p+d*_+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ol.makeScale(t,e)),this}rotate(t){return this.premultiply(ol.makeRotation(-t)),this}translate(t,e){return this.premultiply(ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ol=new Qt;function Lf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function $o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function i0(){let n=$o("canvas");return n.style.display="block",n}var vu={};function xr(n){n in vu||(vu[n]=!0,console.warn(n))}function s0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function r0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function o0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=ei(n.r),n.g=ei(n.g),n.b=ei(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=Ps(n.r),n.g=Ps(n.g),n.b=Ps(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===yi?Pa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var yu=[.64,.33,.3,.6,.15,.06],_u=[.2126,.7152,.0722],Mu=[.3127,.329],bu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Xs]:{primaries:yu,whitePoint:Mu,transfer:Pa,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:_u,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:yu,whitePoint:Mu,transfer:pe,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:_u,outputColorSpaceConfig:{drawingBufferColorSpace:de}}});var fs,Mc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=$o("canvas")),fs.width=t.width,fs.height=t.height;let i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ei(e[i]/255)*255):e[i]=ei(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},a0=0,Ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(al(s[o].image)):r.push(al(s[o]))}else r=al(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var l0=0,tn=class n extends Si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=je,o=Wi,a=Cn,l=ni,c=n.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Ji(),this.name="",this.source=new Ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Mf;tn.DEFAULT_ANISOTROPY=1;var Te=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,S=(p+1)/2,b=(h+f)/4,T=(u+x)/4,A=(m+g)/4;return v>_&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=T/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=A/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bc=class extends Si{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends bc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Jo=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let S=Math.sqrt(v),b=Math.atan2(S,p*y);g=Math.sin(g*b)/S,a=Math.sin(a*b)/S}let _=a*y;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new F,wu=new kn,si=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mo.copy(i.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),go.subVectors(this.max,hr),ds.subVectors(t.a,hr),ps.subVectors(t.b,hr),ms.subVectors(t.c,hr),di.subVectors(ps,ds),pi.subVectors(ms,ps),Ui.subVectors(ds,ms);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ui.z,Ui.y,di.z,0,-di.x,pi.z,0,-pi.x,Ui.z,0,-Ui.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ui.y,Ui.x,0];return!cl(e,ds,ps,ms,go)||(e=[1,0,0,0,1,0,0,0,1],!cl(e,ds,ps,ms,go))?!1:(xo.crossVectors(di,pi),e=[xo.x,xo.y,xo.z],cl(e,ds,ps,ms,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new F,new F,new F,new F,new F,new F,new F,new F],En=new F,mo=new si,ds=new F,ps=new F,ms=new F,di=new F,pi=new F,Ui=new F,hr=new F,go=new F,xo=new F,Di=new F;function cl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Di.fromArray(n,r);let a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=i.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var c0=new si,ur=new F,hl=new F,wi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):c0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(hl)),this.expandByPoint(ur.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new F,ul=new F,vo=new F,mi=new F,fl=new F,yo=new F,dl=new F,jo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ul.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(ul);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=mi.dot(this.direction),l=-mi.dot(vo),c=mi.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ul).addScaledVector(vo,f),d}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let i=Zn.dot(this.direction),s=Zn.dot(Zn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,i,s,r){fl.subVectors(e,t),yo.subVectors(i,t),dl.crossVectors(fl,yo);let o=this.direction.dot(dl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);let l=a*this.direction.dot(yo.crossVectors(mi,yo));if(l<0)return null;let c=a*this.direction.dot(fl.cross(mi));if(c<0||l+c>o)return null;let h=-a*mi.dot(dl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h0,t,u0)}lookAt(t,e,i){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),gi.crossVectors(i,on),gi.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),gi.crossVectors(i,on)),gi.normalize(),_o.crossVectors(on,gi),s[0]=gi.x,s[4]=_o.x,s[8]=on.x,s[1]=gi.y,s[5]=_o.y,s[9]=on.y,s[2]=gi.z,s[6]=_o.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],v=i[7],_=i[11],S=i[15],b=s[0],T=s[4],A=s[8],w=s[12],M=s[1],E=s[5],C=s[9],L=s[13],z=s[2],O=s[6],N=s[10],Y=s[14],G=s[3],U=s[7],et=s[11],tt=s[15];return r[0]=o*b+a*M+l*z+c*G,r[4]=o*T+a*E+l*O+c*U,r[8]=o*A+a*C+l*N+c*et,r[12]=o*w+a*L+l*Y+c*tt,r[1]=h*b+u*M+f*z+d*G,r[5]=h*T+u*E+f*O+d*U,r[9]=h*A+u*C+f*N+d*et,r[13]=h*w+u*L+f*Y+d*tt,r[2]=m*b+x*M+g*z+p*G,r[6]=m*T+x*E+g*O+p*U,r[10]=m*A+x*C+g*N+p*et,r[14]=m*w+x*L+g*Y+p*tt,r[3]=y*b+v*M+_*z+S*G,r[7]=y*T+v*E+_*O+S*U,r[11]=y*A+v*C+_*N+S*et,r[15]=y*w+v*L+_*Y+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,v=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,S=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,b=e*y+i*v+s*_+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=y*T,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*p-i*f*p)*T,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*T,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*T,t[4]=v*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=_*T,t[9]=(m*u*r-h*x*r-m*i*d+e*x*d+h*i*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*T,t[12]=S*T,t[13]=(h*x*s-m*u*s+m*i*f-e*x*f-h*i*g+e*u*g)*T,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=l*c,v=l*h,_=l*u,S=i.x,b=i.y,T=i.z;return s[0]=(1-(x+p))*S,s[1]=(d+_)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(f+p))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(m+v)*T,s[9]=(g-y)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);let c=1/r,h=1/o,u=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ti){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,m;if(a===ti)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Zo)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ti){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h,m,x;if(a===ti)m=(o+r)*u,x=-2*u;else if(a===Zo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gs=new F,An=new oe,h0=new F(0,0,0),u0=new F(1,1,1),gi=new F,_o=new F,on=new F,Tu=new oe,Eu=new kn,gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},f0=0,Au=new F,xs=new kn,$n=new oe,Mo=new F,fr=new F,d0=new F,p0=new kn,Ru=new F(1,0,0),Cu=new F(0,1,0),Iu=new F(0,0,1),Pu={type:"added"},m0={type:"removed"},vs={type:"childadded",child:null},pl={type:"childremoved",child:null},me=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new gn,i=new kn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Qt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Cu,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Cu,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Mo.copy(t):Mo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(fr,Mo,this.up):$n.lookAt(Mo,fr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),xs.setFromRotationMatrix($n),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(m0),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,p0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};me.DEFAULT_UP=new F(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new F,Kn=new F,ml=new F,Jn=new F,ys=new F,_s=new F,Lu=new F,gl=new F,xl=new F,vl=new F,yl=new Te,_l=new Te,Ml=new Te,Hi=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),Kn.subVectors(i,e),ml.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(Kn),l=Rn.dot(ml),c=Kn.dot(Kn),h=Kn.dot(ml),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return yl.setScalar(0),_l.setScalar(0),Ml.setScalar(0),yl.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,i),Ml.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yl,r.x),o.addScaledVector(_l,r.y),o.addScaledVector(Ml,r.z),o}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),Kn.subVectors(t,e),Rn.cross(Kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Rn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ys.subVectors(s,i),_s.subVectors(r,i),gl.subVectors(t,i);let l=ys.dot(gl),c=_s.dot(gl);if(l<=0&&c<=0)return e.copy(i);xl.subVectors(t,s);let h=ys.dot(xl),u=_s.dot(xl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ys,o);vl.subVectors(t,r);let d=ys.dot(vl),m=_s.dot(vl);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(_s,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Lu.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Lu,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(ys,o).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},bo={h:0,s:0,l:0};function bl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=hh(t,1),e=Oe(e,0,1),i=Oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=bl(o,r,t+1/3),this.g=bl(o,r,t),this.b=bl(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let i=Uf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return ie.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Oe(Xe.r*255,0,255))*65536+Math.round(Oe(Xe.g*255,0,255))*256+Math.round(Oe(Xe.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=de){ie.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==de?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(bo);let i=_r(xi.h,bo.h,e),s=_r(xi.s,bo.s,e),r=_r(xi.l,bo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Ft;Ft.NAMES=Uf;var g0=0,Hn=class extends Si{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Ji(),this.name="",this.blending=Cs,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Ol,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ol&&(i.blendDst=this.blendDst),this.blendEquation!==ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_e=class extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new F,So=new vt,Re=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Es(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Es(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Es(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mu&&(t.usage=this.usage),t}},Os=class extends Re{constructor(t,e,i){super(new Int8Array(t),e,i)}},Yi=class extends Re{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var ta=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ea=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}},x0=0,mn=new oe,Sl=new me,Ms=new F,an=new si,dr=new si,Fe=new F,ne=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lf(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,i){return mn.makeTranslation(t,e,i),this.applyMatrix4(mn),this}scale(t,e,i){return mn.makeScale(t,e,i),this.applyMatrix4(mn),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(an.min,dr.min),an.expandByPoint(Fe),Fe.addVectors(an.max,dr.max),an.expandByPoint(Fe)):(an.expandByPoint(dr.min),an.expandByPoint(dr.max))}an.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fe.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(t,c),Fe.add(Ms)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new F,l[A]=new F;let c=new F,h=new F,u=new F,f=new vt,d=new vt,m=new vt,x=new F,g=new F;function p(A,w,M){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let E=1/(d.x*m.y-m.x*d.y);isFinite(E)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(E),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(E),a[A].add(x),a[w].add(x),a[M].add(x),l[A].add(g),l[w].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,w=y.length;A<w;++A){let M=y[A],E=M.start,C=M.count;for(let L=E,z=E+C;L<z;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new F,_=new F,S=new F,b=new F;function T(A){S.fromBufferAttribute(s,A),b.copy(S);let w=a[A];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),_.crossVectors(b,w);let E=_.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,E)}for(let A=0,w=y.length;A<w;++A){let M=y[A],E=M.start,C=M.count;for(let L=E,z=E+C;L<z;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Re(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new oe,zi=new jo,wo=new wi,Du=new F,To=new F,Eo=new F,Ao=new F,wl=new F,Ro=new F,zu=new F,Co=new F,$t=class extends me{constructor(t=new ne,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(wl.fromBufferAttribute(u,t),o?Ro.addScaledVector(wl,h):Ro.addScaledVector(wl.sub(e),h))}e.add(Ro)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(wo.containsPoint(zi.origin)===!1&&(zi.intersectSphere(wo,Du)===null||zi.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Uu.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=v;_<S;_+=3){let b=a.getX(_),T=a.getX(_+1),A=a.getX(_+2);s=Io(this,p,t,i,c,h,u,b,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=Io(this,o,t,i,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=v;_<S;_+=3){let b=_,T=_+1,A=_+2;s=Io(this,p,t,i,c,h,u,b,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=Io(this,o,t,i,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function v0(n,t,e,i,s,r,o,a){let l;if(t.side===Ye?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;Co.copy(a),Co.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Co);return c<e.near||c>e.far?null:{distance:c,point:Co.clone(),object:n}}function Io(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,To),n.getVertexPosition(l,Eo),n.getVertexPosition(c,Ao);let h=v0(n,t,e,i,To,Eo,Ao,zu);if(h){let u=new F;Hi.getBarycoord(zu,To,Eo,Ao,u),s&&(h.uv=Hi.getInterpolatedAttribute(s,a,l,c,u,new vt)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,a,l,c,u,new vt)),o&&(h.normal=Hi.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Hi.getNormal(To,Eo,Ao,f.normal),h.face=f,h.barycoord=u}return h}var Pe=class n extends ne{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function m(x,g,p,y,v,_,S,b,T,A,w){let M=_/T,E=S/A,C=_/2,L=S/2,z=b/2,O=T+1,N=A+1,Y=0,G=0,U=new F;for(let et=0;et<N;et++){let tt=et*E-L;for(let K=0;K<O;K++){let mt=K*M-C;U[x]=mt*y,U[g]=tt*v,U[p]=z,c.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[p]=b>0?1:-1,h.push(U.x,U.y,U.z),u.push(K/T),u.push(1-et/A),Y+=1}}for(let et=0;et<A;et++)for(let tt=0;tt<T;tt++){let K=f+tt+O*et,mt=f+tt+O*(et+1),Z=f+(tt+1)+O*(et+1),$=f+(tt+1)+O*et;l.push(K,mt,$),l.push(mt,Z,$),G+=6}a.addGroup(d,G,w),d+=G,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function y0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Df(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var _0={clone:Bs,merge:Ke},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},na=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new F,Nu=new vt,Fu=new vt,Je=class extends na{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Fu),e.subVectors(Fu,Nu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bs=-90,Ss=1,wc=class extends me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(bs,Ss,t,e);s.layers=this.layers,this.add(s);let r=new Je(bs,Ss,t,e);r.layers=this.layers,this.add(r);let o=new Je(bs,Ss,t,e);o.layers=this.layers,this.add(o);let a=new Je(bs,Ss,t,e);a.layers=this.layers,this.add(a);let l=new Je(bs,Ss,t,e);l.layers=this.layers,this.add(l);let c=new Je(bs,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ia=class extends tn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tc=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ia(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:_i});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=je),new wc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Tl=new F,S0=new F,w0=new Qt,Qn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tl.subVectors(i,e).cross(S0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Tl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||w0.getNormalMatrix(t),s=this.coplanarPoint(Tl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new wi,Po=new F,Rr=class{constructor(t=new Qn,e=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,g-d,_-p).normalize(),i[1].setComponents(l+r,f+c,g+d,_+p).normalize(),i[2].setComponents(l+o,f+h,g+m,_+y).normalize(),i[3].setComponents(l-o,f-h,g-m,_-y).normalize(),i[4].setComponents(l-a,f-u,g-x,_-v).normalize(),e===ti)i[5].setComponents(l+a,f+u,g+x,_+v).normalize();else if(e===Zo)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function T0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Le=class n extends ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<c;v++){let _=v*u-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),S=y+1+c*(p+1),b=y+1+c*p;d.push(v,_,b),d.push(_,S,b)}this.setIndex(d),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,K0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,wm=`struct PhysicalMaterial {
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
}`,Tm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,jg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:E0,alphahash_pars_fragment:A0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:I0,alphatest_pars_fragment:P0,aomap_fragment:L0,aomap_pars_fragment:U0,batching_pars_vertex:D0,batching_vertex:z0,begin_vertex:N0,beginnormal_vertex:F0,bsdfs:O0,iridescence_fragment:B0,bumpmap_pars_fragment:k0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:Y0,color_pars_vertex:q0,color_vertex:Z0,common:$0,cube_uv_reflection_fragment:K0,defaultnormal_vertex:J0,displacementmap_pars_vertex:j0,displacementmap_vertex:Q0,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:am,envmap_physical_pars_fragment:vm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:fm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:ym,lights_toon_pars_fragment:_m,lights_phong_fragment:Mm,lights_phong_pars_fragment:bm,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:Tm,lights_fragment_maps:Em,lights_fragment_end:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Pm,map_fragment:Lm,map_pars_fragment:Um,map_particle_fragment:Dm,map_particle_pars_fragment:zm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Om,morphcolor_vertex:Bm,morphnormal_vertex:km,morphtarget_pars_vertex:Hm,morphtarget_vertex:Vm,normal_fragment_begin:Gm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:Ym,normal_vertex:qm,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:jm,opaque_fragment:Qm,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:fg,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:vg,transmission_fragment:yg,transmission_pars_fragment:_g,uv_pars_fragment:Mg,uv_pars_vertex:bg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:Tg,background_frag:Eg,backgroundCube_vert:Ag,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Ig,depth_vert:Pg,depth_frag:Lg,distanceRGBA_vert:Ug,distanceRGBA_frag:Dg,equirect_vert:zg,equirect_frag:Ng,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:kg,meshlambert_vert:Hg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:Yg,meshphong_vert:qg,meshphong_frag:Zg,meshphysical_vert:$g,meshphysical_frag:Kg,meshtoon_vert:Jg,meshtoon_frag:jg,points_vert:Qg,points_frag:tx,shadow_vert:ex,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Rt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ke([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ke([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ke([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ke([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ke([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ke([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ke([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ke([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ke([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ke([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ke([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ke([Rt.common,Rt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ke([Rt.lights,Rt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Fn.physical={uniforms:Ke([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Lo={r:0,b:0,g:0},Fi=new gn,rx=new oe;function ox(n,t,e,i,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=m(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===Ca)?(h===void 0&&(h=new $t(new Pe(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Bs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(v.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(Fi)),h.material.toneMapped=ie.getTransfer(_.colorSpace)!==pe,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new $t(new Le(2,2),new xn({name:"BackgroundMaterial",uniforms:Bs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ie.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Lo,Df(n)),i.buffers.color.setClear(Lo.r,Lo.g,Lo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g}}function ax(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,E,C,L,z){let O=!1,N=u(L,C,E);r!==N&&(r=N,c(r.object)),O=d(M,L,C,z),O&&m(M,L,C,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(M,E,C,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,E,C){let L=C.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let O=z[E.id];O===void 0&&(O={},z[E.id]=O);let N=O[L];return N===void 0&&(N=f(l()),O[L]=N),N}function f(M){let E=[],C=[],L=[];for(let z=0;z<e;z++)E[z]=0,C[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:L,object:M,attributes:{},index:null}}function d(M,E,C,L){let z=r.attributes,O=E.attributes,N=0,Y=C.getAttributes();for(let G in Y)if(Y[G].location>=0){let et=z[G],tt=O[G];if(tt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),et===void 0||et.attribute!==tt||tt&&et.data!==tt.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function m(M,E,C,L){let z={},O=E.attributes,N=0,Y=C.getAttributes();for(let G in Y)if(Y[G].location>=0){let et=O[G];et===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(et=M.instanceColor));let tt={};tt.attribute=et,et&&et.data&&(tt.data=et.data),z[G]=tt,N++}r.attributes=z,r.attributesNum=N,r.index=L}function x(){let M=r.newAttributes;for(let E=0,C=M.length;E<C;E++)M[E]=0}function g(M){p(M,0)}function p(M,E){let C=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;C[M]=1,L[M]===0&&(n.enableVertexAttribArray(M),L[M]=1),z[M]!==E&&(n.vertexAttribDivisor(M,E),z[M]=E)}function y(){let M=r.newAttributes,E=r.enabledAttributes;for(let C=0,L=E.length;C<L;C++)E[C]!==M[C]&&(n.disableVertexAttribArray(C),E[C]=0)}function v(M,E,C,L,z,O,N){N===!0?n.vertexAttribIPointer(M,E,C,z,O):n.vertexAttribPointer(M,E,C,L,z,O)}function _(M,E,C,L){x();let z=L.attributes,O=C.getAttributes(),N=E.defaultAttributeValues;for(let Y in O){let G=O[Y];if(G.location>=0){let U=z[Y];if(U===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(U=M.instanceColor)),U!==void 0){let et=U.normalized,tt=U.itemSize,K=t.get(U);if(K===void 0)continue;let mt=K.buffer,Z=K.type,$=K.bytesPerElement,dt=Z===n.INT||Z===n.UNSIGNED_INT||U.gpuType===nh;if(U.isInterleavedBufferAttribute){let at=U.data,bt=at.stride,ot=U.offset;if(at.isInstancedInterleavedBuffer){for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt,at.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let lt=0;lt<G.locationSize;lt++)v(G.location+lt,tt/G.locationSize,Z,et,bt*$,(ot+tt/G.locationSize*lt)*$,dt)}else{if(U.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)p(G.location+at,U.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let at=0;at<G.locationSize;at++)g(G.location+at);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let at=0;at<G.locationSize;at++)v(G.location+at,tt/G.locationSize,Z,et,tt*$,tt/G.locationSize*at*$,dt)}}else if(N!==void 0){let et=N[Y];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(G.location,et);break;case 3:n.vertexAttrib3fv(G.location,et);break;case 4:n.vertexAttrib4fv(G.location,et);break;default:n.vertexAttrib1fv(G.location,et)}}}}y()}function S(){A();for(let M in i){let E=i[M];for(let C in E){let L=E[C];for(let z in L)h(L[z].object),delete L[z];delete E[C]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;let E=i[M.id];for(let C in E){let L=E[C];for(let z in L)h(L[z].object),delete L[z];delete E[C]}delete i[M.id]}function T(M){for(let E in i){let C=i[E];if(C[M.id]===void 0)continue;let L=C[M.id];for(let z in L)h(L[z].object),delete L[z];delete C[M.id]}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function lx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function cx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Cn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ni&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==On&&!A)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:S,maxSamples:b}}function hx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Qn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,v=y*4,_=p.clippingState||null;l.value=_,_=h(m,f,v,d);for(let S=0;S!==v;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function ux(n){let t=new WeakMap;function e(o,a){return a===wr?o.mapping=Ds:a===Yl&&(o.mapping=zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===wr||a===Yl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Tc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var sa=class extends na{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},As=4,Ou=[.125,.215,.35,.446,.526,.582],Vi=20,El=new sa,Bu=new Ft,Al=null,Rl=0,Cl=0,Il=!1,Bi=(1+Math.sqrt(5))/2,ws=1/Bi,ku=[new F(-Bi,ws,0),new F(Bi,ws,0),new F(-ws,0,Bi),new F(ws,0,Bi),new F(0,Bi,-ws),new F(0,Bi,ws),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],ra=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Al,Rl,Cl),this._renderer.xr.enabled=Il,t.scissorTest=!1,Uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:je,minFilter:je,generateMipmaps:!1,type:Nr,format:Cn,colorSpace:Xs,depthBuffer:!1},s=Hu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fx(r)),this._blurMaterial=dx(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,El)}_sceneToCubeUV(t,e,i,s){let a=new Je(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Bu),h.toneMapping=Mi,h.autoClear=!1;let d=new _e({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new $t(new Pe,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Bu),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Uo(s,y*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Uo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,El)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ku[(s-r-1)%ku.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Vi;g>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vi}`);let p=[],y=0;for(let T=0;T<Vi;++T){let A=T/x,w=Math.exp(-A*A/2);p.push(w),T===0?y+=w:T<g&&(y+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let _=this._sizeLods[s],S=3*_*(s>v-As?s-v+As:0),b=4*(this._cubeSize-_);Uo(e,S,b,3*_,2*_),l.setRenderTarget(e),l.render(u,El)}};function fx(n){let t=[],e=[],i=[],s=n,r=n-As+1+Ou.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-As?l=Ou[o-n+As-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),v=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let b=0;b<d;b++){let T=b%3*2/3-1,A=b>2?0:-1,w=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(w,x*m*b),v.set(f,g*m*b);let M=[b,b,b,b,b,b];_.set(M,p*m*b)}let S=new ne;S.setAttribute("position",new Re(y,x)),S.setAttribute("uv",new Re(v,g)),S.setAttribute("faceIndex",new Re(_,p)),t.push(S),s>As&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Hu(n,t,e){let i=new ii(n,t,e);return i.texture.mapping=Ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function dx(n,t,e){let i=new Float32Array(Vi),s=new F(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Vu(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Gu(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function px(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===wr||l===Yl,h=l===Ds||l===zs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ra(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ra(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function mx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gx(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let S=y[v+0],b=y[v+1],T=y[v+2];f.push(S,b,b,T,T,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let S=v+0,b=v+1,T=v+2;f.push(S,b,b,T,T,S)}}else return;let g=new(Lf(f)?ea:ta)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function yx(n,t,e){let i=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*u),T=new Jo(b,_,S,u);T.type=On,T.needsUpdate=!0;let A=v*4;for(let M=0;M<u;M++){let E=g[M],C=p[M],L=y[M],z=_*S*4*M;for(let O=0;O<E.count;O++){let N=O*A;d===!0&&(s.fromBufferAttribute(E,O),b[z+N+0]=s.x,b[z+N+1]=s.y,b[z+N+2]=s.z,b[z+N+3]=0),m===!0&&(s.fromBufferAttribute(C,O),b[z+N+4]=s.x,b[z+N+5]=s.y,b[z+N+6]=s.z,b[z+N+7]=0),x===!0&&(s.fromBufferAttribute(L,O),b[z+N+8]=s.x,b[z+N+9]=s.y,b[z+N+10]=s.z,b[z+N+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new vt(_,S)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function _x(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var oa=class extends tn{constructor(t,e,i,s,r,o,a,l,c,h=Is){if(h!==Is&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Is&&(i=Xi),i===void 0&&h===Fs&&(i=Ns),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nf=new tn,Wu=new oa(1,1),Ff=new Jo,Of=new Sc,Bf=new ia,Xu=[],Yu=[],qu=new Float32Array(16),Zu=new Float32Array(9),$u=new Float32Array(4);function Ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function La(n,t){let e=Yu[t];e===void 0&&(e=new Int32Array(t),Yu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Mx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function Tx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ue(e,i))return;$u.set(i),n.uniformMatrix2fv(this.addr,!1,$u),De(e,i)}}function Ex(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ue(e,i))return;Zu.set(i),n.uniformMatrix3fv(this.addr,!1,Zu),De(e,i)}}function Ax(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ue(e,i))return;qu.set(i),n.uniformMatrix4fv(this.addr,!1,qu),De(e,i)}}function Rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function Lx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wu.compareFunction=Pf,r=Wu):r=Nf,e.setTexture2D(t||r,s)}function Fx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Of,s)}function Ox(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bf,s)}function Bx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ff,s)}function kx(n){switch(n){case 5126:return Mx;case 35664:return bx;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Ux;case 36295:return Dx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}function Hx(n,t){n.uniform1fv(this.addr,t)}function Vx(n,t){let e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function Gx(n,t){let e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function Wx(n,t){let e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function Xx(n,t){let e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Yx(n,t){let e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function qx(n,t){let e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Zx(n,t){n.uniform1iv(this.addr,t)}function $x(n,t){n.uniform2iv(this.addr,t)}function Kx(n,t){n.uniform3iv(this.addr,t)}function Jx(n,t){n.uniform4iv(this.addr,t)}function jx(n,t){n.uniform1uiv(this.addr,t)}function Qx(n,t){n.uniform2uiv(this.addr,t)}function t1(n,t){n.uniform3uiv(this.addr,t)}function e1(n,t){n.uniform4uiv(this.addr,t)}function n1(n,t,e){let i=this.cache,s=t.length,r=La(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nf,r[o])}function i1(n,t,e){let i=this.cache,s=t.length,r=La(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Of,r[o])}function s1(n,t,e){let i=this.cache,s=t.length,r=La(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bf,r[o])}function r1(n,t,e){let i=this.cache,s=t.length,r=La(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ff,r[o])}function o1(n){switch(n){case 5126:return Hx;case 35664:return Vx;case 35665:return Gx;case 35666:return Wx;case 35674:return Xx;case 35675:return Yx;case 35676:return qx;case 5124:case 35670:return Zx;case 35667:case 35671:return $x;case 35668:case 35672:return Kx;case 35669:case 35673:return Jx;case 5125:return jx;case 36294:return Qx;case 36295:return t1;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}var Ec=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=kx(e.type)}},Ac=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o1(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Ku(n,t){n.seq.push(t),n.map[t.id]=t}function a1(n,t,e){let i=n.name,s=i.length;for(Pl.lastIndex=0;;){let r=Pl.exec(i),o=Pl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ku(e,c===void 0?new Ec(a,n,t):new Ac(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Rc(a),Ku(e,u)),e=u}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);a1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ju(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var l1=37297,c1=0;function h1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ju=new Qt;function u1(n){ie._getMatrix(ju,ie.workingColorSpace,n);let t=`mat3( ${ju.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Pa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+h1(n.getShaderSource(t),o)}else return s}function f1(n,t){let e=u1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function d1(n,t){let e;switch(t){case Sp:e="Linear";break;case wp:e="Reinhard";break;case Tp:e="Cineon";break;case Ep:e="ACESFilmic";break;case Rp:e="AgX";break;case Cp:e="Neutral";break;case Ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Do=new F;function p1(){ie.getLuminanceCoefficients(Do);let n=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function g1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function x1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function vr(n){return n!==""}function tf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ef(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(n){return n.replace(v1,_1)}var y1=new Map;function _1(n,t){let e=te[t];if(e===void 0){let i=y1.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Cc(e)}var M1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(n){return n.replace(M1,b1)}function b1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function S1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Aa?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===np?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function w1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case zs:t="ENVMAP_TYPE_CUBE";break;case Ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function T1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===zs&&(t="ENVMAP_MODE_REFRACTION"),t}function E1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ra:t="ENVMAP_BLENDING_MULTIPLY";break;case Mp:t="ENVMAP_BLENDING_MIX";break;case bp:t="ENVMAP_BLENDING_ADD";break}return t}function A1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function R1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=S1(e),c=w1(e),h=T1(e),u=E1(e),f=A1(e),d=m1(e),m=g1(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vr).join(`
`),p.length>0&&(p+=`
`)):(g=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),p=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?te.tonemapping_pars_fragment:"",e.toneMapping!==Mi?d1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,f1("linearToOutputTexel",e.outputColorSpace),p1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),o=Cc(o),o=tf(o,e),o=ef(o,e),a=Cc(a),a=tf(a,e),a=ef(a,e),o=nf(o),a=nf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,S=Ju(s,s.VERTEX_SHADER,v),b=Ju(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(E){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(S).trim(),z=s.getShaderInfoLog(b).trim(),O=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,b);else{let Y=Qu(s,S,"vertex"),G=Qu(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+Y+`
`+G)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(L===""||z==="")&&(N=!1);N&&(E.diagnostics={runnable:O,programLog:C,vertexShader:{log:L,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(S),s.deleteShader(b),A=new Ls(s,x),w=x1(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,l1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var C1=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pc(t),e.set(t,i)),i}},Pc=class{constructor(t){this.id=C1++,this.code=t,this.usedTimes=0}};function I1(n,t,e,i,s,r,o){let a=new Qo,l=new Ic,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,E,C,L){let z=C.fog,O=L.geometry,N=w.isMeshStandardMaterial?C.environment:null,Y=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),G=Y&&Y.mapping===Ca?Y.image.height:null,U=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let et=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,tt=et!==void 0?et.length:0,K=0;O.morphAttributes.position!==void 0&&(K=1),O.morphAttributes.normal!==void 0&&(K=2),O.morphAttributes.color!==void 0&&(K=3);let mt,Z,$,dt;if(U){let qt=Fn[U];mt=qt.vertexShader,Z=qt.fragmentShader}else mt=w.vertexShader,Z=w.fragmentShader,l.update(w),$=l.getVertexShaderID(w),dt=l.getFragmentShaderID(w);let at=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),ot=L.isInstancedMesh===!0,lt=L.isBatchedMesh===!0,ut=!!w.map,H=!!w.matcap,it=!!Y,D=!!w.aoMap,wt=!!w.lightMap,ct=!!w.bumpMap,St=!!w.normalMap,ft=!!w.displacementMap,Nt=!!w.emissiveMap,It=!!w.metalnessMap,P=!!w.roughnessMap,R=w.anisotropy>0,q=w.clearcoat>0,nt=w.dispersion>0,ht=w.iridescence>0,st=w.sheen>0,Pt=w.transmission>0,Et=R&&!!w.anisotropyMap,_t=q&&!!w.clearcoatMap,Jt=q&&!!w.clearcoatNormalMap,pt=q&&!!w.clearcoatRoughnessMap,V=ht&&!!w.iridescenceMap,B=ht&&!!w.iridescenceThicknessMap,zt=st&&!!w.sheenColorMap,yt=st&&!!w.sheenRoughnessMap,Xt=!!w.specularMap,Yt=!!w.specularColorMap,Kt=!!w.specularIntensityMap,k=Pt&&!!w.transmissionMap,gt=Pt&&!!w.thicknessMap,Q=!!w.gradientMap,rt=!!w.alphaMap,Tt=w.alphaTest>0,Mt=!!w.alphaHash,Ht=!!w.extensions,se=Mi;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(se=n.toneMapping);let Ce={shaderID:U,shaderType:w.type,shaderName:w.name,vertexShader:mt,fragmentShader:Z,defines:w.defines,customVertexShaderID:$,customFragmentShaderID:dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:lt,batchingColor:lt&&L._colorsTexture!==null,instancing:ot,instancingColor:ot&&L.instanceColor!==null,instancingMorph:ot&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Xs,alphaToCoverage:!!w.alphaToCoverage,map:ut,matcap:H,envMap:it,envMapMode:it&&Y.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:wt,bumpMap:ct,normalMap:St,displacementMap:f&&ft,emissiveMap:Nt,normalMapObjectSpace:St&&w.normalMapType===Up,normalMapTangentSpace:St&&w.normalMapType===Ia,metalnessMap:It,roughnessMap:P,anisotropy:R,anisotropyMap:Et,clearcoat:q,clearcoatMap:_t,clearcoatNormalMap:Jt,clearcoatRoughnessMap:pt,dispersion:nt,iridescence:ht,iridescenceMap:V,iridescenceThicknessMap:B,sheen:st,sheenColorMap:zt,sheenRoughnessMap:yt,specularMap:Xt,specularColorMap:Yt,specularIntensityMap:Kt,transmission:Pt,transmissionMap:k,thicknessMap:gt,gradientMap:Q,opaque:w.transparent===!1&&w.blending===Cs&&w.alphaToCoverage===!1,alphaMap:rt,alphaTest:Tt,alphaHash:Mt,combine:w.combine,mapUv:ut&&x(w.map.channel),aoMapUv:D&&x(w.aoMap.channel),lightMapUv:wt&&x(w.lightMap.channel),bumpMapUv:ct&&x(w.bumpMap.channel),normalMapUv:St&&x(w.normalMap.channel),displacementMapUv:ft&&x(w.displacementMap.channel),emissiveMapUv:Nt&&x(w.emissiveMap.channel),metalnessMapUv:It&&x(w.metalnessMap.channel),roughnessMapUv:P&&x(w.roughnessMap.channel),anisotropyMapUv:Et&&x(w.anisotropyMap.channel),clearcoatMapUv:_t&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:B&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(w.sheenRoughnessMap.channel),specularMapUv:Xt&&x(w.specularMap.channel),specularColorMapUv:Yt&&x(w.specularColorMap.channel),specularIntensityMapUv:Kt&&x(w.specularIntensityMap.channel),transmissionMapUv:k&&x(w.transmissionMap.channel),thicknessMapUv:gt&&x(w.thicknessMap.channel),alphaMapUv:rt&&x(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(St||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(ut||rt),fog:!!z,useFog:w.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:ut&&w.map.isVideoTexture===!0&&ie.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:Nt&&w.emissiveMap.isVideoTexture===!0&&ie.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===xe,flipSided:w.side===Ye,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let E in w.defines)M.push(E),M.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(y(M,w),v(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=m[w.type],E;if(M){let C=Fn[M];E=_0.clone(C.uniforms)}else E=w.uniforms;return E}function S(w,M){let E;for(let C=0,L=h.length;C<L;C++){let z=h[C];if(z.cacheKey===M){E=z,++E.usedTimes;break}}return E===void 0&&(E=new R1(n,M,w,r),h.push(E)),E}function b(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:A}}function P1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function L1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function rf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function of(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,m,x,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||L1),i.length>1&&i.sort(f||rf),s.length>1&&s.sort(f||rf)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function U1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new of,n.set(i,[o])):s>=r.length?(o=new of,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function D1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ft};break;case"SpotLight":e={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function z1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var N1=0;function F1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function O1(n){let t=new D1,e=z1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new oe,o=new oe;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,S=0,b=0,T=0;c.sort(F1);for(let w=0,M=c.length;w<M;w++){let E=c[w],C=E.color,L=E.intensity,z=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=C.r*L,u+=C.g*L,f+=C.b*L;else if(E.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(E.sh.coefficients[N],L);T++}else if(E.isDirectionalLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Y=E.shadow,G=e.get(E);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=E.shadow.matrix,y++}i.directional[d]=N,d++}else if(E.isSpotLight){let N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(C).multiplyScalar(L),N.distance=z,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,i.spot[x]=N;let Y=E.shadow;if(E.map&&(i.spotLightMap[S]=E.map,S++,Y.updateMatrices(E),E.castShadow&&b++),i.spotLightMatrix[x]=Y.matrix,E.castShadow){let G=e.get(E);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=O,_++}x++}else if(E.isRectAreaLight){let N=t.get(E);N.color.copy(C).multiplyScalar(L),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=N,g++}else if(E.isPointLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let Y=E.shadow,G=e.get(E);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=E.shadow.matrix,v++}i.point[m]=N,m++}else if(E.isHemisphereLight){let N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(L),N.groundColor.copy(E.groundColor).multiplyScalar(L),i.hemi[p]=N,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==S||A.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+S-b,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,A.directionalLength=d,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=S,A.numLightProbes=T,i.version=N1++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function af(n){let t=new O1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function B1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new af(n),t.set(s,[a])):r>=o.length?(a=new af(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lc=class extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H1=`uniform sampler2D shadow_pass;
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
}`;function V1(n,t,e){let i=new Rr,s=new vt,r=new vt,o=new Te,a=new Lc({depthPacking:Lp}),l=new Uc,c={},h=e.maxTextureSize,u={[bi]:Ye,[Ye]:bi,[xe]:xe},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:k1,fragmentShader:H1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ne;m.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let p=this.type;this.render=function(b,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(_i),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=p!==jn&&this.type===jn,z=p===jn&&this.type!==jn;for(let O=0,N=b.length;O<N;O++){let Y=b[O],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let U=G.getFrameExtents();if(s.multiply(U),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,G.mapSize.y=r.y)),G.map===null||L===!0||z===!0){let tt=this.type!==jn?{minFilter:ln,magFilter:ln}:{};G.map!==null&&G.map.dispose(),G.map=new ii(s.x,s.y,tt),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let et=G.getViewportCount();for(let tt=0;tt<et;tt++){let K=G.getViewport(tt);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),C.viewport(o),G.updateMatrices(Y,tt),i=G.getFrustum(),_(T,A,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===jn&&y(G,A),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,E)};function y(b,T){let A=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ii(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(T,null,A,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(T,null,A,d,x,null)}function v(b,T,A,w){let M=null,E=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)M=E;else if(M=A.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let C=M.uuid,L=T.uuid,z=c[C];z===void 0&&(z={},c[C]=z);let O=z[L];O===void 0&&(O=M.clone(),z[L]=O,T.addEventListener("dispose",S)),M=O}if(M.visible=T.visible,M.wireframe=T.wireframe,w===jn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=n.properties.get(M);C.light=A}return M}function _(b,T,A,w,M){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===jn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let L=t.update(b),z=b.material;if(Array.isArray(z)){let O=L.groups;for(let N=0,Y=O.length;N<Y;N++){let G=O[N],U=z[G.materialIndex];if(U&&U.visible){let et=v(b,U,w,M);b.onBeforeShadow(n,b,T,A,L,et,G),n.renderBufferDirect(A,null,L,et,b,G),b.onAfterShadow(n,b,T,A,L,et,G)}}}else if(z.visible){let O=v(b,z,w,M);b.onBeforeShadow(n,b,T,A,L,O,null),n.renderBufferDirect(A,null,L,O,b,null),b.onAfterShadow(n,b,T,A,L,O,null)}}let C=b.children;for(let L=0,z=C.length;L<z;L++)_(C[L],T,A,w,M)}function S(b){b.target.removeEventListener("dispose",S);for(let A in c){let w=c[A],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var G1={[Bl]:kl,[Hl]:Wl,[Vl]:Xl,[Us]:Gl,[kl]:Bl,[Wl]:Hl,[Xl]:Vl,[Gl]:Us};function W1(n,t){function e(){let k=!1,gt=new Te,Q=null,rt=new Te(0,0,0,0);return{setMask:function(Tt){Q!==Tt&&!k&&(n.colorMask(Tt,Tt,Tt,Tt),Q=Tt)},setLocked:function(Tt){k=Tt},setClear:function(Tt,Mt,Ht,se,Ce){Ce===!0&&(Tt*=se,Mt*=se,Ht*=se),gt.set(Tt,Mt,Ht,se),rt.equals(gt)===!1&&(n.clearColor(Tt,Mt,Ht,se),rt.copy(gt))},reset:function(){k=!1,Q=null,rt.set(-1,0,0,0)}}}function i(){let k=!1,gt=!1,Q=null,rt=null,Tt=null;return{setReversed:function(Mt){if(gt!==Mt){let Ht=t.get("EXT_clip_control");gt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let se=Tt;Tt=null,this.setClear(se)}gt=Mt},getReversed:function(){return gt},setTest:function(Mt){Mt?at(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(Mt){Q!==Mt&&!k&&(n.depthMask(Mt),Q=Mt)},setFunc:function(Mt){if(gt&&(Mt=G1[Mt]),rt!==Mt){switch(Mt){case Bl:n.depthFunc(n.NEVER);break;case kl:n.depthFunc(n.ALWAYS);break;case Hl:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case Vl:n.depthFunc(n.EQUAL);break;case Gl:n.depthFunc(n.GEQUAL);break;case Wl:n.depthFunc(n.GREATER);break;case Xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=Mt}},setLocked:function(Mt){k=Mt},setClear:function(Mt){Tt!==Mt&&(gt&&(Mt=1-Mt),n.clearDepth(Mt),Tt=Mt)},reset:function(){k=!1,Q=null,rt=null,Tt=null,gt=!1}}}function s(){let k=!1,gt=null,Q=null,rt=null,Tt=null,Mt=null,Ht=null,se=null,Ce=null;return{setTest:function(qt){k||(qt?at(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(qt){gt!==qt&&!k&&(n.stencilMask(qt),gt=qt)},setFunc:function(qt,Ze,Ge){(Q!==qt||rt!==Ze||Tt!==Ge)&&(n.stencilFunc(qt,Ze,Ge),Q=qt,rt=Ze,Tt=Ge)},setOp:function(qt,Ze,Ge){(Mt!==qt||Ht!==Ze||se!==Ge)&&(n.stencilOp(qt,Ze,Ge),Mt=qt,Ht=Ze,se=Ge)},setLocked:function(qt){k=qt},setClear:function(qt){Ce!==qt&&(n.clearStencil(qt),Ce=qt)},reset:function(){k=!1,gt=null,Q=null,rt=null,Tt=null,Mt=null,Ht=null,se=null,Ce=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,S=null,b=null,T=new Ft(0,0,0),A=0,w=!1,M=null,E=null,C=null,L=null,z=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Y=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=Y>=2);let U=null,et={},tt=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),mt=new Te().fromArray(tt),Z=new Te().fromArray(K);function $(k,gt,Q,rt){let Tt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(k,Mt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<Q;Ht++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(gt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Mt}let dt={};dt[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(Us),ct(!1),St(au),at(n.CULL_FACE),D(_i);function at(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function bt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ot(k,gt){return u[k]!==gt?(n.bindFramebuffer(k,gt),u[k]=gt,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=gt),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function lt(k,gt){let Q=d,rt=!1;if(k){Q=f.get(gt),Q===void 0&&(Q=[],f.set(gt,Q));let Tt=k.textures;if(Q.length!==Tt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Ht=Tt.length;Mt<Ht;Mt++)Q[Mt]=n.COLOR_ATTACHMENT0+Mt;Q.length=Tt.length,rt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,rt=!0);rt&&n.drawBuffers(Q)}function ut(k){return m!==k?(n.useProgram(k),m=k,!0):!1}let H={[ki]:n.FUNC_ADD,[sp]:n.FUNC_SUBTRACT,[rp]:n.FUNC_REVERSE_SUBTRACT};H[op]=n.MIN,H[ap]=n.MAX;let it={[lp]:n.ZERO,[cp]:n.ONE,[hp]:n.SRC_COLOR,[Fl]:n.SRC_ALPHA,[gp]:n.SRC_ALPHA_SATURATE,[pp]:n.DST_COLOR,[fp]:n.DST_ALPHA,[up]:n.ONE_MINUS_SRC_COLOR,[Ol]:n.ONE_MINUS_SRC_ALPHA,[mp]:n.ONE_MINUS_DST_COLOR,[dp]:n.ONE_MINUS_DST_ALPHA,[xp]:n.CONSTANT_COLOR,[vp]:n.ONE_MINUS_CONSTANT_COLOR,[yp]:n.CONSTANT_ALPHA,[_p]:n.ONE_MINUS_CONSTANT_ALPHA};function D(k,gt,Q,rt,Tt,Mt,Ht,se,Ce,qt){if(k===_i){x===!0&&(bt(n.BLEND),x=!1);return}if(x===!1&&(at(n.BLEND),x=!0),k!==ip){if(k!==g||qt!==w){if((p!==ki||_!==ki)&&(n.blendEquation(n.FUNC_ADD),p=ki,_=ki),qt)switch(k){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lu:n.blendFunc(n.ONE,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,v=null,S=null,b=null,T.set(0,0,0),A=0,g=k,w=qt}return}Tt=Tt||gt,Mt=Mt||Q,Ht=Ht||rt,(gt!==p||Tt!==_)&&(n.blendEquationSeparate(H[gt],H[Tt]),p=gt,_=Tt),(Q!==y||rt!==v||Mt!==S||Ht!==b)&&(n.blendFuncSeparate(it[Q],it[rt],it[Mt],it[Ht]),y=Q,v=rt,S=Mt,b=Ht),(se.equals(T)===!1||Ce!==A)&&(n.blendColor(se.r,se.g,se.b,Ce),T.copy(se),A=Ce),g=k,w=!1}function wt(k,gt){k.side===xe?bt(n.CULL_FACE):at(n.CULL_FACE);let Q=k.side===Ye;gt&&(Q=!Q),ct(Q),k.blending===Cs&&k.transparent===!1?D(_i):D(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let rt=k.stencilWrite;a.setTest(rt),rt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Nt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function St(k){k!==tp?(at(n.CULL_FACE),k!==E&&(k===au?n.cullFace(n.BACK):k===ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),E=k}function ft(k){k!==C&&(N&&n.lineWidth(k),C=k)}function Nt(k,gt,Q){k?(at(n.POLYGON_OFFSET_FILL),(L!==gt||z!==Q)&&(n.polygonOffset(gt,Q),L=gt,z=Q)):bt(n.POLYGON_OFFSET_FILL)}function It(k){k?at(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function P(k){k===void 0&&(k=n.TEXTURE0+O-1),U!==k&&(n.activeTexture(k),U=k)}function R(k,gt,Q){Q===void 0&&(U===null?Q=n.TEXTURE0+O-1:Q=U);let rt=et[Q];rt===void 0&&(rt={type:void 0,texture:void 0},et[Q]=rt),(rt.type!==k||rt.texture!==gt)&&(U!==Q&&(n.activeTexture(Q),U=Q),n.bindTexture(k,gt||dt[k]),rt.type=k,rt.texture=gt)}function q(){let k=et[U];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function B(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(k){mt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),mt.copy(k))}function yt(k){Z.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function Xt(k,gt){let Q=c.get(gt);Q===void 0&&(Q=new WeakMap,c.set(gt,Q));let rt=Q.get(k);rt===void 0&&(rt=n.getUniformBlockIndex(gt,k.name),Q.set(k,rt))}function Yt(k,gt){let rt=c.get(gt).get(k);l.get(gt)!==rt&&(n.uniformBlockBinding(gt,rt,k.__bindingPointIndex),l.set(gt,rt))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},U=null,et={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,S=null,b=null,T=new Ft(0,0,0),A=0,w=!1,M=null,E=null,C=null,L=null,z=null,mt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:bt,bindFramebuffer:ot,drawBuffers:lt,useProgram:ut,setBlending:D,setMaterial:wt,setFlipSided:ct,setCullFace:St,setLineWidth:ft,setPolygonOffset:Nt,setScissorTest:It,activeTexture:P,bindTexture:R,unbindTexture:q,compressedTexImage2D:nt,compressedTexImage3D:ht,texImage2D:V,texImage3D:B,updateUBOMapping:Xt,uniformBlockBinding:Yt,texStorage2D:Jt,texStorage3D:pt,texSubImage2D:st,texSubImage3D:Pt,compressedTexSubImage2D:Et,compressedTexSubImage3D:_t,scissor:zt,viewport:yt,reset:Kt}}function lf(n,t,e,i){let s=X1(i);switch(e){case Tf:return n*t;case Af:return n*t;case Rf:return n*t*2;case rh:return n*t/s.components*s.byteLength;case oh:return n*t/s.components*s.byteLength;case Cf:return n*t*2/s.components*s.byteLength;case ah:return n*t*2/s.components*s.byteLength;case Ef:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case lh:return n*t*4/s.components*s.byteLength;case Vo:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case Jl:return Math.max(n,16)*Math.max(t,8)/4;case Zl:case Kl:return Math.max(n,8)*Math.max(t,8)/2;case jl:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yo:case mc:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case If:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X1(n){switch(n){case ni:case bf:return{byteLength:1,components:1};case Er:case Sf:case Nr:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case Xi:case nh:case On:return{byteLength:4,components:1};case wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Y1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,R){return d?new OffscreenCanvas(P,R):$o("canvas")}function x(P,R,q){let nt=1,ht=It(P);if((ht.width>q||ht.height>q)&&(nt=q/Math.max(ht.width,ht.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let st=Math.floor(nt*ht.width),Pt=Math.floor(nt*ht.height);u===void 0&&(u=m(st,Pt));let Et=R?m(st,Pt):u;return Et.width=st,Et.height=Pt,Et.getContext("2d").drawImage(P,0,0,st,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+st+"x"+Pt+")."),Et}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,R,q,nt,ht=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let st=R;if(R===n.RED&&(q===n.FLOAT&&(st=n.R32F),q===n.HALF_FLOAT&&(st=n.R16F),q===n.UNSIGNED_BYTE&&(st=n.R8)),R===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.R8UI),q===n.UNSIGNED_SHORT&&(st=n.R16UI),q===n.UNSIGNED_INT&&(st=n.R32UI),q===n.BYTE&&(st=n.R8I),q===n.SHORT&&(st=n.R16I),q===n.INT&&(st=n.R32I)),R===n.RG&&(q===n.FLOAT&&(st=n.RG32F),q===n.HALF_FLOAT&&(st=n.RG16F),q===n.UNSIGNED_BYTE&&(st=n.RG8)),R===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RG8UI),q===n.UNSIGNED_SHORT&&(st=n.RG16UI),q===n.UNSIGNED_INT&&(st=n.RG32UI),q===n.BYTE&&(st=n.RG8I),q===n.SHORT&&(st=n.RG16I),q===n.INT&&(st=n.RG32I)),R===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RGB8UI),q===n.UNSIGNED_SHORT&&(st=n.RGB16UI),q===n.UNSIGNED_INT&&(st=n.RGB32UI),q===n.BYTE&&(st=n.RGB8I),q===n.SHORT&&(st=n.RGB16I),q===n.INT&&(st=n.RGB32I)),R===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),q===n.UNSIGNED_INT&&(st=n.RGBA32UI),q===n.BYTE&&(st=n.RGBA8I),q===n.SHORT&&(st=n.RGBA16I),q===n.INT&&(st=n.RGBA32I)),R===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),R===n.RGBA){let Pt=ht?Pa:ie.getTransfer(nt);q===n.FLOAT&&(st=n.RGBA32F),q===n.HALF_FLOAT&&(st=n.RGBA16F),q===n.UNSIGNED_BYTE&&(st=Pt===pe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(P,R){let q;return P?R===null||R===Xi||R===Ns?q=n.DEPTH24_STENCIL8:R===On?q=n.DEPTH32F_STENCIL8:R===Er&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Xi||R===Ns?q=n.DEPTH_COMPONENT24:R===On?q=n.DEPTH_COMPONENT32F:R===Er&&(q=n.DEPTH_COMPONENT16),q}function S(P,R){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==je?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function b(P){let R=P.target;R.removeEventListener("dispose",b),A(R),R.isVideoTexture&&h.delete(R)}function T(P){let R=P.target;R.removeEventListener("dispose",T),M(R)}function A(P){let R=i.get(P);if(R.__webglInit===void 0)return;let q=P.source,nt=f.get(q);if(nt){let ht=nt[R.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&w(P),Object.keys(nt).length===0&&f.delete(q)}i.remove(P)}function w(P){let R=i.get(P);n.deleteTexture(R.__webglTexture);let q=P.source,nt=f.get(q);delete nt[R.__cacheKey],o.memory.textures--}function M(P){let R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let ht=0;ht<R.__webglFramebuffer[nt].length;ht++)n.deleteFramebuffer(R.__webglFramebuffer[nt][ht]);else n.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)n.deleteFramebuffer(R.__webglFramebuffer[nt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let q=P.textures;for(let nt=0,ht=q.length;nt<ht;nt++){let st=i.get(q[nt]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(q[nt])}i.remove(P)}let E=0;function C(){E=0}function L(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function z(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function O(P,R){let q=i.get(P);if(P.isVideoTexture&&ft(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){let nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(q,P,R);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+R)}function N(P,R){let q=i.get(P);if(P.version>0&&q.__version!==P.version){Z(q,P,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+R)}function Y(P,R){let q=i.get(P);if(P.version>0&&q.__version!==P.version){Z(q,P,R);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+R)}function G(P,R){let q=i.get(P);if(P.version>0&&q.__version!==P.version){$(q,P,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+R)}let U={[Tr]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[ql]:n.MIRRORED_REPEAT},et={[ln]:n.NEAREST,[Ip]:n.NEAREST_MIPMAP_NEAREST,[po]:n.NEAREST_MIPMAP_LINEAR,[je]:n.LINEAR,[sl]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},tt={[Dp]:n.NEVER,[kp]:n.ALWAYS,[zp]:n.LESS,[Pf]:n.LEQUAL,[Np]:n.EQUAL,[Bp]:n.GEQUAL,[Fp]:n.GREATER,[Op]:n.NOTEQUAL};function K(P,R){if(R.type===On&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===je||R.magFilter===sl||R.magFilter===po||R.magFilter===Wi||R.minFilter===je||R.minFilter===sl||R.minFilter===po||R.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,U[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,U[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,U[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,et[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,et[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,tt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ln||R.minFilter!==po&&R.minFilter!==Wi||R.type===On&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function mt(P,R){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",b));let nt=R.source,ht=f.get(nt);ht===void 0&&(ht={},f.set(nt,ht));let st=z(R);if(st!==P.__cacheKey){ht[st]===void 0&&(ht[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ht[st].usedTimes++;let Pt=ht[P.__cacheKey];Pt!==void 0&&(ht[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&w(R)),P.__cacheKey=st,P.__webglTexture=ht[st].texture}return q}function Z(P,R,q){let nt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(nt=n.TEXTURE_3D);let ht=mt(P,R),st=R.source;e.bindTexture(nt,P.__webglTexture,n.TEXTURE0+q);let Pt=i.get(st);if(st.version!==Pt.__version||ht===!0){e.activeTexture(n.TEXTURE0+q);let Et=ie.getPrimaries(ie.workingColorSpace),_t=R.colorSpace===yi?null:ie.getPrimaries(R.colorSpace),Jt=R.colorSpace===yi||Et===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let pt=x(R.image,!1,s.maxTextureSize);pt=Nt(R,pt);let V=r.convert(R.format,R.colorSpace),B=r.convert(R.type),zt=v(R.internalFormat,V,B,R.colorSpace,R.isVideoTexture);K(nt,R);let yt,Xt=R.mipmaps,Yt=R.isVideoTexture!==!0,Kt=Pt.__version===void 0||ht===!0,k=st.dataReady,gt=S(R,pt);if(R.isDepthTexture)zt=_(R.format===Fs,R.type),Kt&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,zt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,zt,pt.width,pt.height,0,V,B,null));else if(R.isDataTexture)if(Xt.length>0){Yt&&Kt&&e.texStorage2D(n.TEXTURE_2D,gt,zt,Xt[0].width,Xt[0].height);for(let Q=0,rt=Xt.length;Q<rt;Q++)yt=Xt[Q],Yt?k&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,yt.width,yt.height,V,B,yt.data):e.texImage2D(n.TEXTURE_2D,Q,zt,yt.width,yt.height,0,V,B,yt.data);R.generateMipmaps=!1}else Yt?(Kt&&e.texStorage2D(n.TEXTURE_2D,gt,zt,pt.width,pt.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt.width,pt.height,V,B,pt.data)):e.texImage2D(n.TEXTURE_2D,0,zt,pt.width,pt.height,0,V,B,pt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Yt&&Kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,zt,Xt[0].width,Xt[0].height,pt.depth);for(let Q=0,rt=Xt.length;Q<rt;Q++)if(yt=Xt[Q],R.format!==Cn)if(V!==null)if(Yt){if(k)if(R.layerUpdates.size>0){let Tt=lf(yt.width,yt.height,R.format,R.type);for(let Mt of R.layerUpdates){let Ht=yt.data.subarray(Mt*Tt/yt.data.BYTES_PER_ELEMENT,(Mt+1)*Tt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Mt,yt.width,yt.height,1,V,Ht)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,yt.width,yt.height,pt.depth,V,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,zt,yt.width,yt.height,pt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,yt.width,yt.height,pt.depth,V,B,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,zt,yt.width,yt.height,pt.depth,0,V,B,yt.data)}else{Yt&&Kt&&e.texStorage2D(n.TEXTURE_2D,gt,zt,Xt[0].width,Xt[0].height);for(let Q=0,rt=Xt.length;Q<rt;Q++)yt=Xt[Q],R.format!==Cn?V!==null?Yt?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,yt.width,yt.height,V,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,zt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?k&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,yt.width,yt.height,V,B,yt.data):e.texImage2D(n.TEXTURE_2D,Q,zt,yt.width,yt.height,0,V,B,yt.data)}else if(R.isDataArrayTexture)if(Yt){if(Kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,zt,pt.width,pt.height,pt.depth),k)if(R.layerUpdates.size>0){let Q=lf(pt.width,pt.height,R.format,R.type);for(let rt of R.layerUpdates){let Tt=pt.data.subarray(rt*Q/pt.data.BYTES_PER_ELEMENT,(rt+1)*Q/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,pt.width,pt.height,1,V,B,Tt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,V,B,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,pt.width,pt.height,pt.depth,0,V,B,pt.data);else if(R.isData3DTexture)Yt?(Kt&&e.texStorage3D(n.TEXTURE_3D,gt,zt,pt.width,pt.height,pt.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,V,B,pt.data)):e.texImage3D(n.TEXTURE_3D,0,zt,pt.width,pt.height,pt.depth,0,V,B,pt.data);else if(R.isFramebufferTexture){if(Kt)if(Yt)e.texStorage2D(n.TEXTURE_2D,gt,zt,pt.width,pt.height);else{let Q=pt.width,rt=pt.height;for(let Tt=0;Tt<gt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,zt,Q,rt,0,V,B,null),Q>>=1,rt>>=1}}else if(Xt.length>0){if(Yt&&Kt){let Q=It(Xt[0]);e.texStorage2D(n.TEXTURE_2D,gt,zt,Q.width,Q.height)}for(let Q=0,rt=Xt.length;Q<rt;Q++)yt=Xt[Q],Yt?k&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,V,B,yt):e.texImage2D(n.TEXTURE_2D,Q,zt,V,B,yt);R.generateMipmaps=!1}else if(Yt){if(Kt){let Q=It(pt);e.texStorage2D(n.TEXTURE_2D,gt,zt,Q.width,Q.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,V,B,pt)}else e.texImage2D(n.TEXTURE_2D,0,zt,V,B,pt);g(R)&&p(nt),Pt.__version=st.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function $(P,R,q){if(R.image.length!==6)return;let nt=mt(P,R),ht=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let st=i.get(ht);if(ht.version!==st.__version||nt===!0){e.activeTexture(n.TEXTURE0+q);let Pt=ie.getPrimaries(ie.workingColorSpace),Et=R.colorSpace===yi?null:ie.getPrimaries(R.colorSpace),_t=R.colorSpace===yi||Pt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Jt=R.isCompressedTexture||R.image[0].isCompressedTexture,pt=R.image[0]&&R.image[0].isDataTexture,V=[];for(let rt=0;rt<6;rt++)!Jt&&!pt?V[rt]=x(R.image[rt],!0,s.maxCubemapSize):V[rt]=pt?R.image[rt].image:R.image[rt],V[rt]=Nt(R,V[rt]);let B=V[0],zt=r.convert(R.format,R.colorSpace),yt=r.convert(R.type),Xt=v(R.internalFormat,zt,yt,R.colorSpace),Yt=R.isVideoTexture!==!0,Kt=st.__version===void 0||nt===!0,k=ht.dataReady,gt=S(R,B);K(n.TEXTURE_CUBE_MAP,R);let Q;if(Jt){Yt&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,Xt,B.width,B.height);for(let rt=0;rt<6;rt++){Q=V[rt].mipmaps;for(let Tt=0;Tt<Q.length;Tt++){let Mt=Q[Tt];R.format!==Cn?zt!==null?Yt?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,0,0,Mt.width,Mt.height,zt,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,Xt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,0,0,Mt.width,Mt.height,zt,yt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,Xt,Mt.width,Mt.height,0,zt,yt,Mt.data)}}}else{if(Q=R.mipmaps,Yt&&Kt){Q.length>0&&gt++;let rt=It(V[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,Xt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(pt){Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,V[rt].width,V[rt].height,zt,yt,V[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Xt,V[rt].width,V[rt].height,0,zt,yt,V[rt].data);for(let Tt=0;Tt<Q.length;Tt++){let Ht=Q[Tt].image[rt].image;Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,0,0,Ht.width,Ht.height,zt,yt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,Xt,Ht.width,Ht.height,0,zt,yt,Ht.data)}}else{Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,zt,yt,V[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Xt,zt,yt,V[rt]);for(let Tt=0;Tt<Q.length;Tt++){let Mt=Q[Tt];Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,0,0,zt,yt,Mt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,Xt,zt,yt,Mt.image[rt])}}}g(R)&&p(n.TEXTURE_CUBE_MAP),st.__version=ht.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function dt(P,R,q,nt,ht,st){let Pt=r.convert(q.format,q.colorSpace),Et=r.convert(q.type),_t=v(q.internalFormat,Pt,Et,q.colorSpace),Jt=i.get(R),pt=i.get(q);if(pt.__renderTarget=R,!Jt.__hasExternalTextures){let V=Math.max(1,R.width>>st),B=Math.max(1,R.height>>st);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,st,_t,V,B,R.depth,0,Pt,Et,null):e.texImage2D(ht,st,_t,V,B,0,Pt,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),St(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ht,pt.__webglTexture,0,ct(R)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ht,pt.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(P,R,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){let nt=R.depthTexture,ht=nt&&nt.isDepthTexture?nt.type:null,st=_(R.stencilBuffer,ht),Pt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=ct(R);St(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,st,R.width,R.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,st,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,st,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,P)}else{let nt=R.textures;for(let ht=0;ht<nt.length;ht++){let st=nt[ht],Pt=r.convert(st.format,st.colorSpace),Et=r.convert(st.type),_t=v(st.internalFormat,Pt,Et,st.colorSpace),Jt=ct(R);q&&St(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,_t,R.width,R.height):St(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,_t,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,_t,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(R.depthTexture);nt.__renderTarget=R,(!nt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);let ht=nt.__webglTexture,st=ct(R);if(R.depthTexture.format===Is)St(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(R.depthTexture.format===Fs)St(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function ot(P){let R=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let nt=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),nt){let ht=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,nt.removeEventListener("dispose",ht)};nt.addEventListener("dispose",ht),R.__depthDisposeCallback=ht}R.__boundDepthTexture=nt}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");bt(R.__webglFramebuffer,P)}else if(q){R.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[nt]),R.__webglDepthbuffer[nt]===void 0)R.__webglDepthbuffer[nt]=n.createRenderbuffer(),at(R.__webglDepthbuffer[nt],P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=R.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,st)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),at(R.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(P,R,q){let nt=i.get(P);R!==void 0&&dt(nt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ot(P)}function ut(P){let R=P.texture,q=i.get(P),nt=i.get(R);P.addEventListener("dispose",T);let ht=P.textures,st=P.isWebGLCubeRenderTarget===!0,Pt=ht.length>1;if(Pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=R.version,o.memory.textures++),st){q.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer[Et]=[];for(let _t=0;_t<R.mipmaps.length;_t++)q.__webglFramebuffer[Et][_t]=n.createFramebuffer()}else q.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer=[];for(let Et=0;Et<R.mipmaps.length;Et++)q.__webglFramebuffer[Et]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let Et=0,_t=ht.length;Et<_t;Et++){let Jt=i.get(ht[Et]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&St(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Et=0;Et<ht.length;Et++){let _t=ht[Et];q.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Et]);let Jt=r.convert(_t.format,_t.colorSpace),pt=r.convert(_t.type),V=v(_t.internalFormat,Jt,pt,_t.colorSpace,P.isXRRenderTarget===!0),B=ct(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,B,V,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,q.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),at(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),K(n.TEXTURE_CUBE_MAP,R);for(let Et=0;Et<6;Et++)if(R.mipmaps&&R.mipmaps.length>0)for(let _t=0;_t<R.mipmaps.length;_t++)dt(q.__webglFramebuffer[Et][_t],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,_t);else dt(q.__webglFramebuffer[Et],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let Et=0,_t=ht.length;Et<_t;Et++){let Jt=ht[Et],pt=i.get(Jt);e.bindTexture(n.TEXTURE_2D,pt.__webglTexture),K(n.TEXTURE_2D,Jt),dt(q.__webglFramebuffer,P,Jt,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,0),g(Jt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Et=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,nt.__webglTexture),K(Et,R),R.mipmaps&&R.mipmaps.length>0)for(let _t=0;_t<R.mipmaps.length;_t++)dt(q.__webglFramebuffer[_t],P,R,n.COLOR_ATTACHMENT0,Et,_t);else dt(q.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,Et,0);g(R)&&p(Et),e.unbindTexture()}P.depthBuffer&&ot(P)}function H(P){let R=P.textures;for(let q=0,nt=R.length;q<nt;q++){let ht=R[q];if(g(ht)){let st=y(P),Pt=i.get(ht).__webglTexture;e.bindTexture(st,Pt),p(st),e.unbindTexture()}}}let it=[],D=[];function wt(P){if(P.samples>0){if(St(P)===!1){let R=P.textures,q=P.width,nt=P.height,ht=n.COLOR_BUFFER_BIT,st=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(P),Et=R.length>1;if(Et)for(let _t=0;_t<R.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let _t=0;_t<R.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[_t]);let Jt=i.get(R[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,q,nt,0,0,q,nt,ht,n.NEAREST),l===!0&&(it.length=0,D.length=0,it.push(n.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.resolveDepthBuffer===!1&&(it.push(st),D.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let _t=0;_t<R.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[_t]);let Jt=i.get(R[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ct(P){return Math.min(s.maxSamples,P.samples)}function St(P){let R=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ft(P){let R=o.render.frame;h.get(P)!==R&&(h.set(P,R),P.update())}function Nt(P,R){let q=P.colorSpace,nt=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Xs&&q!==yi&&(ie.getTransfer(q)===pe?(nt!==Cn||ht!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),R}function It(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=lt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=St}function q1(n,t){function e(i,s=yi){let r,o=ie.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bf)return n.BYTE;if(i===Sf)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===nh)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Nr)return n.HALF_FLOAT;if(i===Tf)return n.ALPHA;if(i===Ef)return n.RGB;if(i===Cn)return n.RGBA;if(i===Af)return n.LUMINANCE;if(i===Rf)return n.LUMINANCE_ALPHA;if(i===Is)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===rh)return n.RED;if(i===oh)return n.RED_INTEGER;if(i===Cf)return n.RG;if(i===ah)return n.RG_INTEGER;if(i===lh)return n.RGBA_INTEGER;if(i===Vo||i===Go||i===Wo||i===Xo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===$l||i===Kl||i===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Ql||i===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===Ql)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ec)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===mc||i===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yo)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===If||i===xc||i===vc||i===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Dc=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fe=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z1={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K1=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xn({vertexShader:$1,fragmentShader:K1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Le(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends Si{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=new zc,g=e.getContextAttributes(),p=null,y=null,v=[],_=[],S=new vt,b=null,T=new Je;T.viewport=new Te;let A=new Je;A.viewport=new Te;let w=[T,A],M=new Dc,E=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=v[Z];return $===void 0&&($=new Mr,v[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=v[Z];return $===void 0&&($=new Mr,v[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=v[Z];return $===void 0&&($=new Mr,v[Z]=$),$.getHandSpace()};function L(Z){let $=_.indexOf(Z.inputSource);if($===-1)return;let dt=v[$];dt!==void 0&&(dt.update(Z.inputSource,Z.frame,c||o),dt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",O);for(let Z=0;Z<v.length;Z++){let $=_[Z];$!==null&&(_[Z]=null,v[Z].disconnect($))}E=null,C=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,mt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",z),s.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let $={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ii(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let $=null,dt=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=g.stencil?Fs:Is,dt=g.stencil?Ns:Xi);let bt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ii(f.textureWidth,f.textureHeight,{format:Cn,type:ni,depthTexture:new oa(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(Z){for(let $=0;$<Z.removed.length;$++){let dt=Z.removed[$],at=_.indexOf(dt);at>=0&&(_[at]=null,v[at].disconnect(dt))}for(let $=0;$<Z.added.length;$++){let dt=Z.added[$],at=_.indexOf(dt);if(at===-1){for(let ot=0;ot<v.length;ot++)if(ot>=_.length){_.push(dt),at=ot;break}else if(_[ot]===null){_[ot]=dt,at=ot;break}if(at===-1)break}let bt=v[at];bt&&bt.connect(dt)}}let N=new F,Y=new F;function G(Z,$,dt){N.setFromMatrixPosition($.matrixWorld),Y.setFromMatrixPosition(dt.matrixWorld);let at=N.distanceTo(Y),bt=$.projectionMatrix.elements,ot=dt.projectionMatrix.elements,lt=bt[14]/(bt[10]-1),ut=bt[14]/(bt[10]+1),H=(bt[9]+1)/bt[5],it=(bt[9]-1)/bt[5],D=(bt[8]-1)/bt[0],wt=(ot[8]+1)/ot[0],ct=lt*D,St=lt*wt,ft=at/(-D+wt),Nt=ft*-D;if($.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Nt),Z.translateZ(ft),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),bt[10]===-1)Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let It=lt+ft,P=ut+ft,R=ct-Nt,q=St+(at-Nt),nt=H*ut/P*It,ht=it*ut/P*It;Z.projectionMatrix.makePerspective(R,q,nt,ht,It,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function U(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let $=Z.near,dt=Z.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),M.near=A.near=T.near=$,M.far=A.far=T.far=dt,(E!==M.near||C!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,C=M.far),T.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,M.layers.mask=T.layers.mask|A.layers.mask;let at=Z.parent,bt=M.cameras;U(M,at);for(let ot=0;ot<bt.length;ot++)U(bt[ot],at);bt.length===2?G(M,T,A):M.projectionMatrix.copy(T.projectionMatrix),et(Z,M,at)};function et(Z,$,dt){dt===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(dt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ar*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let tt=null;function K(Z,$){if(h=$.getViewerPose(c||o),m=$,h!==null){let dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let at=!1;dt.length!==M.cameras.length&&(M.cameras.length=0,at=!0);for(let ot=0;ot<dt.length;ot++){let lt=dt[ot],ut=null;if(d!==null)ut=d.getViewport(lt);else{let it=u.getViewSubImage(f,lt);ut=it.viewport,ot===0&&(t.setRenderTargetTextures(y,it.colorTexture,f.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(y))}let H=w[ot];H===void 0&&(H=new Je,H.layers.enable(ot),H.viewport=new Te,w[ot]=H),H.matrix.fromArray(lt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(lt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(ut.x,ut.y,ut.width,ut.height),ot===0&&(M.matrix.copy(H.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),at===!0&&M.cameras.push(H)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let ot=u.getDepthInformation(dt[0]);ot&&ot.isValid&&ot.texture&&x.init(t,ot,s.renderState)}}for(let dt=0;dt<v.length;dt++){let at=_[dt],bt=v[dt];at!==null&&bt!==void 0&&bt.update(at,$,c||o)}tt&&tt(Z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),m=null}let mt=new zf;mt.setAnimationLoop(K),this.setAnimationLoop=function(Z){tt=Z},this.dispose=function(){}}},Oi=new gn,J1=new oe;function j1(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Df(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ye&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ye&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,Oi.copy(_),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),g.envMapRotation.value.setFromMatrix4(J1.makeRotationFromEuler(Oi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Q1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(f(y),r[y.id]=b)}function h(y){let v=u();y.__bindingPointIndex=v;let _=n.createBuffer(),S=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,T=_.length;b<T;b++){let A=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,M=A.length;w<M;w++){let E=A[w];if(d(E,b,w,S)===!0){let C=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],z=0;for(let O=0;O<L.length;O++){let N=L[O],Y=x(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,C+z,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,_,S){let b=y.value,T=v+"_"+_;if(S[T]===void 0)return typeof b=="number"||typeof b=="boolean"?S[T]=b:S[T]=b.clone(),!0;{let A=S[T];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[T]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function m(y){let v=y.uniforms,_=0,S=16;for(let T=0,A=v.length;T<A;T++){let w=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,E=w.length;M<E;M++){let C=w[M],L=Array.isArray(C.value)?C.value:[C.value];for(let z=0,O=L.length;z<O;z++){let N=L[z],Y=x(N),G=_%S,U=G%Y.boundary,et=G+U;_+=U,et!==0&&S-et<Y.storage&&(_+=S-et),C.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=Y.storage}}}let b=_%S;return b>0&&(_+=S-b),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var aa=class{constructor(t={}){let{canvas:e=i0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this.toneMapping=Mi,this.toneMappingExposure=1;let _=this,S=!1,b=0,T=0,A=null,w=-1,M=null,E=new Te,C=new Te,L=null,z=new Ft(0),O=0,N=e.width,Y=e.height,G=1,U=null,et=null,tt=new Te(0,0,N,Y),K=new Te(0,0,N,Y),mt=!1,Z=new Rr,$=!1,dt=!1,at=new oe,bt=new oe,ot=new F,lt=new Te,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function it(){return A===null?G:1}let D=i;function wt(I,W){return e.getContext(I,W)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),D===null){let W="webgl2";if(D=wt(W,I),D===null)throw wt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ct,St,ft,Nt,It,P,R,q,nt,ht,st,Pt,Et,_t,Jt,pt,V,B,zt,yt,Xt,Yt,Kt,k;function gt(){ct=new mx(D),ct.init(),Yt=new q1(D,ct),St=new cx(D,ct,t,Yt),ft=new W1(D,ct),St.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),Nt=new vx(D),It=new P1,P=new Y1(D,ct,ft,It,St,Yt,Nt),R=new ux(_),q=new px(_),nt=new T0(D),Kt=new ax(D,nt),ht=new gx(D,nt,Nt,Kt),st=new _x(D,ht,nt,Nt),zt=new yx(D,St,P),pt=new hx(It),Pt=new I1(_,R,q,ct,St,Kt,pt),Et=new j1(_,It),_t=new U1,Jt=new B1(ct),B=new ox(_,R,q,ft,st,d,l),V=new V1(_,st,St),k=new Q1(D,Nt,St,ft),yt=new lx(D,ct,Nt),Xt=new xx(D,ct,Nt),Nt.programs=Pt.programs,_.capabilities=St,_.extensions=ct,_.properties=It,_.renderLists=_t,_.shadowMap=V,_.state=ft,_.info=Nt}gt();let Q=new Nc(_,D);this.xr=Q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=ct.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ct.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(I){I!==void 0&&(G=I,this.setSize(N,Y,!1))},this.getSize=function(I){return I.set(N,Y)},this.setSize=function(I,W,J=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,Y=W,e.width=Math.floor(I*G),e.height=Math.floor(W*G),J===!0&&(e.style.width=I+"px",e.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(N*G,Y*G).floor()},this.setDrawingBufferSize=function(I,W,J){N=I,Y=W,G=J,e.width=Math.floor(I*J),e.height=Math.floor(W*J),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(tt)},this.setViewport=function(I,W,J,j){I.isVector4?tt.set(I.x,I.y,I.z,I.w):tt.set(I,W,J,j),ft.viewport(E.copy(tt).multiplyScalar(G).round())},this.getScissor=function(I){return I.copy(K)},this.setScissor=function(I,W,J,j){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,W,J,j),ft.scissor(C.copy(K).multiplyScalar(G).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(I){ft.setScissorTest(mt=I)},this.setOpaqueSort=function(I){U=I},this.setTransparentSort=function(I){et=I},this.getClearColor=function(I){return I.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor.apply(B,arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha.apply(B,arguments)},this.clear=function(I=!0,W=!0,J=!0){let j=0;if(I){let X=!1;if(A!==null){let xt=A.texture.format;X=xt===lh||xt===ah||xt===oh}if(X){let xt=A.texture.type,Ut=xt===ni||xt===Xi||xt===Er||xt===Ns||xt===ih||xt===sh,Ot=B.getClearColor(),Bt=B.getClearAlpha(),Zt=Ot.r,jt=Ot.g,kt=Ot.b;Ut?(m[0]=Zt,m[1]=jt,m[2]=kt,m[3]=Bt,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Zt,x[1]=jt,x[2]=kt,x[3]=Bt,D.clearBufferiv(D.COLOR,0,x))}else j|=D.COLOR_BUFFER_BIT}W&&(j|=D.DEPTH_BUFFER_BIT),J&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),_t.dispose(),Jt.dispose(),It.dispose(),R.dispose(),q.dispose(),st.dispose(),Kt.dispose(),k.dispose(),Pt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ii),Q.removeEventListener("sessionend",rr),Dn.stop()};function rt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let I=Nt.autoReset,W=V.enabled,J=V.autoUpdate,j=V.needsUpdate,X=V.type;gt(),Nt.autoReset=I,V.enabled=W,V.autoUpdate=J,V.needsUpdate=j,V.type=X}function Mt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ht(I){let W=I.target;W.removeEventListener("dispose",Ht),se(W)}function se(I){Ce(I),It.remove(I)}function Ce(I){let W=It.get(I).programs;W!==void 0&&(W.forEach(function(J){Pt.releaseProgram(J)}),I.isShaderMaterial&&Pt.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,J,j,X,xt){W===null&&(W=ut);let Ut=X.isMesh&&X.matrixWorld.determinant()<0,Ot=$d(I,W,J,j,X);ft.setMaterial(j,Ut);let Bt=J.index,Zt=1;if(j.wireframe===!0){if(Bt=ht.getWireframeAttribute(J),Bt===void 0)return;Zt=2}let jt=J.drawRange,kt=J.attributes.position,re=jt.start*Zt,ge=(jt.start+jt.count)*Zt;xt!==null&&(re=Math.max(re,xt.start*Zt),ge=Math.min(ge,(xt.start+xt.count)*Zt)),Bt!==null?(re=Math.max(re,0),ge=Math.min(ge,Bt.count)):kt!=null&&(re=Math.max(re,0),ge=Math.min(ge,kt.count));let ve=ge-re;if(ve<0||ve===1/0)return;Kt.setup(X,j,Ot,J,Bt);let Qe,he=yt;if(Bt!==null&&(Qe=nt.get(Bt),he=Xt,he.setIndex(Qe)),X.isMesh)j.wireframe===!0?(ft.setLineWidth(j.wireframeLinewidth*it()),he.setMode(D.LINES)):he.setMode(D.TRIANGLES);else if(X.isLine){let Vt=j.linewidth;Vt===void 0&&(Vt=1),ft.setLineWidth(Vt*it()),X.isLineSegments?he.setMode(D.LINES):X.isLineLoop?he.setMode(D.LINE_LOOP):he.setMode(D.LINE_STRIP)}else X.isPoints?he.setMode(D.POINTS):X.isSprite&&he.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)he.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))he.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Vt=X._multiDrawStarts,Yn=X._multiDrawCounts,ue=X._multiDrawCount,wn=Bt?nt.get(Bt).bytesPerElement:1,cs=It.get(j).currentProgram.getUniforms();for(let rn=0;rn<ue;rn++)cs.setValue(D,"_gl_DrawID",rn),he.render(Vt[rn]/wn,Yn[rn])}else if(X.isInstancedMesh)he.renderInstances(re,ve,X.count);else if(J.isInstancedBufferGeometry){let Vt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Yn=Math.min(J.instanceCount,Vt);he.renderInstances(re,ve,Yn)}else he.render(re,ve)};function qt(I,W,J){I.transparent===!0&&I.side===xe&&I.forceSinglePass===!1?(I.side=Ye,I.needsUpdate=!0,fo(I,W,J),I.side=bi,I.needsUpdate=!0,fo(I,W,J),I.side=xe):fo(I,W,J)}this.compile=function(I,W,J=null){J===null&&(J=I),p=Jt.get(J),p.init(W),v.push(p),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),I!==J&&I.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Ut=0;Ut<xt.length;Ut++){let Ot=xt[Ut];qt(Ot,J,X),j.add(Ot)}else qt(xt,J,X),j.add(xt)}),v.pop(),p=null,j},this.compileAsync=function(I,W,J=null){let j=this.compile(I,W,J);return new Promise(X=>{function xt(){if(j.forEach(function(Ut){It.get(Ut).currentProgram.isReady()&&j.delete(Ut)}),j.size===0){X(I);return}setTimeout(xt,10)}ct.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Ze=null;function Ge(I){Ze&&Ze(I)}function Ii(){Dn.stop()}function rr(){Dn.start()}let Dn=new zf;Dn.setAnimationLoop(Ge),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(I){Ze=I,Q.setAnimationLoop(I),I===null?Dn.stop():Dn.start()},Q.addEventListener("sessionstart",Ii),Q.addEventListener("sessionend",rr),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(W),W=Q.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,W,A),p=Jt.get(I,v.length),p.init(W),v.push(p),bt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z.setFromProjectionMatrix(bt),dt=this.localClippingEnabled,$=pt.init(this.clippingPlanes,dt),g=_t.get(I,y.length),g.init(),y.push(g),Q.enabled===!0&&Q.isPresenting===!0){let xt=_.xr.getDepthSensingMesh();xt!==null&&ls(xt,W,-1/0,_.sortObjects)}ls(I,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(U,et),H=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,H&&B.addToRenderList(g,I),this.info.render.frame++,$===!0&&pt.beginShadows();let J=p.state.shadowsArray;V.render(J,I,W),$===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,X=g.transmissive;if(p.setupLights(),W.isArrayCamera){let xt=W.cameras;if(X.length>0)for(let Ut=0,Ot=xt.length;Ut<Ot;Ut++){let Bt=xt[Ut];ho(j,X,I,Bt)}H&&B.render(I);for(let Ut=0,Ot=xt.length;Ut<Ot;Ut++){let Bt=xt[Ut];or(g,I,Bt,Bt.viewport)}}else X.length>0&&ho(j,X,I,W),H&&B.render(I),or(g,I,W);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(_,I,W),Kt.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],$===!0&&pt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ls(I,W,J,j){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Z.intersectsSprite(I)){j&&lt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(bt);let Ut=st.update(I),Ot=I.material;Ot.visible&&g.push(I,Ut,Ot,J,lt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Z.intersectsObject(I))){let Ut=st.update(I),Ot=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),lt.copy(I.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),lt.copy(Ut.boundingSphere.center)),lt.applyMatrix4(I.matrixWorld).applyMatrix4(bt)),Array.isArray(Ot)){let Bt=Ut.groups;for(let Zt=0,jt=Bt.length;Zt<jt;Zt++){let kt=Bt[Zt],re=Ot[kt.materialIndex];re&&re.visible&&g.push(I,Ut,re,J,lt.z,kt)}}else Ot.visible&&g.push(I,Ut,Ot,J,lt.z,null)}}let xt=I.children;for(let Ut=0,Ot=xt.length;Ut<Ot;Ut++)ls(xt[Ut],W,J,j)}function or(I,W,J,j){let X=I.opaque,xt=I.transmissive,Ut=I.transparent;p.setupLightsView(J),$===!0&&pt.setGlobalState(_.clippingPlanes,J),j&&ft.viewport(E.copy(j)),X.length>0&&uo(X,W,J),xt.length>0&&uo(xt,W,J),Ut.length>0&&uo(Ut,W,J),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ho(I,W,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new ii(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Nr:ni,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let xt=p.state.transmissionRenderTarget[j.id],Ut=j.viewport||E;xt.setSize(Ut.z,Ut.w);let Ot=_.getRenderTarget();_.setRenderTarget(xt),_.getClearColor(z),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),H&&B.render(J);let Bt=_.toneMapping;_.toneMapping=Mi;let Zt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),$===!0&&pt.setGlobalState(_.clippingPlanes,j),uo(I,J,j),P.updateMultisampleRenderTarget(xt),P.updateRenderTargetMipmap(xt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let kt=0,re=W.length;kt<re;kt++){let ge=W[kt],ve=ge.object,Qe=ge.geometry,he=ge.material,Vt=ge.group;if(he.side===xe&&ve.layers.test(j.layers)){let Yn=he.side;he.side=Ye,he.needsUpdate=!0,Zh(ve,J,j,Qe,he,Vt),he.side=Yn,he.needsUpdate=!0,jt=!0}}jt===!0&&(P.updateMultisampleRenderTarget(xt),P.updateRenderTargetMipmap(xt))}_.setRenderTarget(Ot),_.setClearColor(z,O),Zt!==void 0&&(j.viewport=Zt),_.toneMapping=Bt}function uo(I,W,J){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,xt=I.length;X<xt;X++){let Ut=I[X],Ot=Ut.object,Bt=Ut.geometry,Zt=j===null?Ut.material:j,jt=Ut.group;Ot.layers.test(J.layers)&&Zh(Ot,W,J,Bt,Zt,jt)}}function Zh(I,W,J,j,X,xt){I.onBeforeRender(_,W,J,j,X,xt),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(_,W,J,j,I,xt),X.transparent===!0&&X.side===xe&&X.forceSinglePass===!1?(X.side=Ye,X.needsUpdate=!0,_.renderBufferDirect(J,W,j,X,I,xt),X.side=bi,X.needsUpdate=!0,_.renderBufferDirect(J,W,j,X,I,xt),X.side=xe):_.renderBufferDirect(J,W,j,X,I,xt),I.onAfterRender(_,W,J,j,X,xt)}function fo(I,W,J){W.isScene!==!0&&(W=ut);let j=It.get(I),X=p.state.lights,xt=p.state.shadowsArray,Ut=X.state.version,Ot=Pt.getParameters(I,X.state,xt,W,J),Bt=Pt.getProgramCacheKey(Ot),Zt=j.programs;j.environment=I.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(I.isMeshStandardMaterial?q:R).get(I.envMap||j.environment),j.envMapRotation=j.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,Zt===void 0&&(I.addEventListener("dispose",Ht),Zt=new Map,j.programs=Zt);let jt=Zt.get(Bt);if(jt!==void 0){if(j.currentProgram===jt&&j.lightsStateVersion===Ut)return Kh(I,Ot),jt}else Ot.uniforms=Pt.getUniforms(I),I.onBeforeCompile(Ot,_),jt=Pt.acquireProgram(Ot,Bt),Zt.set(Bt,jt),j.uniforms=Ot.uniforms;let kt=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(kt.clippingPlanes=pt.uniform),Kh(I,Ot),j.needsLights=Jd(I),j.lightsStateVersion=Ut,j.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=jt,j.uniformsList=null,jt}function $h(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=Ls.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Kh(I,W){let J=It.get(I);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function $d(I,W,J,j,X){W.isScene!==!0&&(W=ut),P.resetTextureUnits();let xt=W.fog,Ut=j.isMeshStandardMaterial?W.environment:null,Ot=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Xs,Bt=(j.isMeshStandardMaterial?q:R).get(j.envMap||Ut),Zt=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,jt=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),kt=!!J.morphAttributes.position,re=!!J.morphAttributes.normal,ge=!!J.morphAttributes.color,ve=Mi;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ve=_.toneMapping);let Qe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,he=Qe!==void 0?Qe.length:0,Vt=It.get(j),Yn=p.state.lights;if($===!0&&(dt===!0||I!==M)){let dn=I===M&&j.id===w;pt.setState(j,I,dn)}let ue=!1;j.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Yn.state.version||Vt.outputColorSpace!==Ot||X.isBatchedMesh&&Vt.batching===!1||!X.isBatchedMesh&&Vt.batching===!0||X.isBatchedMesh&&Vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Vt.instancing===!1||!X.isInstancedMesh&&Vt.instancing===!0||X.isSkinnedMesh&&Vt.skinning===!1||!X.isSkinnedMesh&&Vt.skinning===!0||X.isInstancedMesh&&Vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Vt.instancingMorph===!1&&X.morphTexture!==null||Vt.envMap!==Bt||j.fog===!0&&Vt.fog!==xt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==pt.numPlanes||Vt.numIntersection!==pt.numIntersection)||Vt.vertexAlphas!==Zt||Vt.vertexTangents!==jt||Vt.morphTargets!==kt||Vt.morphNormals!==re||Vt.morphColors!==ge||Vt.toneMapping!==ve||Vt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Vt.__version=j.version);let wn=Vt.currentProgram;ue===!0&&(wn=fo(j,W,X));let cs=!1,rn=!1,ar=!1,ye=wn.getUniforms(),zn=Vt.uniforms;if(ft.useProgram(wn.program)&&(cs=!0,rn=!0,ar=!0),j.id!==w&&(w=j.id,rn=!0),cs||M!==I){ft.buffers.depth.getReversed()?(at.copy(I.projectionMatrix),r0(at),o0(at),ye.setValue(D,"projectionMatrix",at)):ye.setValue(D,"projectionMatrix",I.projectionMatrix),ye.setValue(D,"viewMatrix",I.matrixWorldInverse);let ui=ye.map.cameraPosition;ui!==void 0&&ui.setValue(D,ot.setFromMatrixPosition(I.matrixWorld)),St.logarithmicDepthBuffer&&ye.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ye.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,rn=!0,ar=!0)}if(X.isSkinnedMesh){ye.setOptional(D,X,"bindMatrix"),ye.setOptional(D,X,"bindMatrixInverse");let dn=X.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ye.setValue(D,"boneTexture",dn.boneTexture,P))}X.isBatchedMesh&&(ye.setOptional(D,X,"batchingTexture"),ye.setValue(D,"batchingTexture",X._matricesTexture,P),ye.setOptional(D,X,"batchingIdTexture"),ye.setValue(D,"batchingIdTexture",X._indirectTexture,P),ye.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&ye.setValue(D,"batchingColorTexture",X._colorsTexture,P));let lr=J.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&zt.update(X,J,wn),(rn||Vt.receiveShadow!==X.receiveShadow)&&(Vt.receiveShadow=X.receiveShadow,ye.setValue(D,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(zn.envMap.value=Bt,zn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(zn.envMapIntensity.value=W.environmentIntensity),rn&&(ye.setValue(D,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Kd(zn,ar),xt&&j.fog===!0&&Et.refreshFogUniforms(zn,xt),Et.refreshMaterialUniforms(zn,j,G,Y,p.state.transmissionRenderTarget[I.id]),Ls.upload(D,$h(Vt),zn,P)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ls.upload(D,$h(Vt),zn,P),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ye.setValue(D,"center",X.center),ye.setValue(D,"modelViewMatrix",X.modelViewMatrix),ye.setValue(D,"normalMatrix",X.normalMatrix),ye.setValue(D,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let dn=j.uniformsGroups;for(let ui=0,fi=dn.length;ui<fi;ui++){let Jh=dn[ui];k.update(Jh,wn),k.bind(Jh,wn)}}return wn}function Kd(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function Jd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,W,J){It.get(I.texture).__webglTexture=W,It.get(I.depthTexture).__webglTexture=J;let j=It.get(I);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,W){let J=It.get(I);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,J=0){A=I,b=W,T=J;let j=!0,X=null,xt=!1,Ut=!1;if(I){let Bt=It.get(I);if(Bt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(Bt.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Bt.__hasExternalTextures)P.rebindTextures(I,It.get(I.texture).__webglTexture,It.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let kt=I.depthTexture;if(Bt.__boundDepthTexture!==kt){if(kt!==null&&It.has(kt)&&(I.width!==kt.image.width||I.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}let Zt=I.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ut=!0);let jt=It.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(jt[W])?X=jt[W][J]:X=jt[W],xt=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?X=It.get(I).__webglMultisampledFramebuffer:Array.isArray(jt)?X=jt[J]:X=jt,E.copy(I.viewport),C.copy(I.scissor),L=I.scissorTest}else E.copy(tt).multiplyScalar(G).floor(),C.copy(K).multiplyScalar(G).floor(),L=mt;if(ft.bindFramebuffer(D.FRAMEBUFFER,X)&&j&&ft.drawBuffers(I,X),ft.viewport(E),ft.scissor(C),ft.setScissorTest(L),xt){let Bt=It.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Bt.__webglTexture,J)}else if(Ut){let Bt=It.get(I.texture),Zt=W||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.__webglTexture,J||0,Zt)}w=-1},this.readRenderTargetPixels=function(I,W,J,j,X,xt,Ut){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){ft.bindFramebuffer(D.FRAMEBUFFER,Ot);try{let Bt=I.texture,Zt=Bt.format,jt=Bt.type;if(!St.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-j&&J>=0&&J<=I.height-X&&D.readPixels(W,J,j,X,Yt.convert(Zt),Yt.convert(jt),xt)}finally{let Bt=A!==null?It.get(A).__webglFramebuffer:null;ft.bindFramebuffer(D.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(I,W,J,j,X,xt,Ut){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){let Bt=I.texture,Zt=Bt.format,jt=Bt.type;if(!St.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=I.width-j&&J>=0&&J<=I.height-X){ft.bindFramebuffer(D.FRAMEBUFFER,Ot);let kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,kt),D.bufferData(D.PIXEL_PACK_BUFFER,xt.byteLength,D.STREAM_READ),D.readPixels(W,J,j,X,Yt.convert(Zt),Yt.convert(jt),0);let re=A!==null?It.get(A).__webglFramebuffer:null;ft.bindFramebuffer(D.FRAMEBUFFER,re);let ge=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await s0(D,ge,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xt),D.deleteBuffer(kt),D.deleteSync(ge),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,W=null,J=0){I.isTexture!==!0&&(xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,I=arguments[1]);let j=Math.pow(2,-J),X=Math.floor(I.image.width*j),xt=Math.floor(I.image.height*j),Ut=W!==null?W.x:0,Ot=W!==null?W.y:0;P.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Ut,Ot,X,xt),ft.unbindTexture()},this.copyTextureToTexture=function(I,W,J=null,j=null,X=0){I.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,I=arguments[1],W=arguments[2],X=arguments[3]||0,J=null);let xt,Ut,Ot,Bt,Zt,jt,kt,re,ge,ve=I.isCompressedTexture?I.mipmaps[X]:I.image;J!==null?(xt=J.max.x-J.min.x,Ut=J.max.y-J.min.y,Ot=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,Zt=J.min.y,jt=J.isBox3?J.min.z:0):(xt=ve.width,Ut=ve.height,Ot=ve.depth||1,Bt=0,Zt=0,jt=0),j!==null?(kt=j.x,re=j.y,ge=j.z):(kt=0,re=0,ge=0);let Qe=Yt.convert(W.format),he=Yt.convert(W.type),Vt;W.isData3DTexture?(P.setTexture3D(W,0),Vt=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),Vt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),Vt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let Yn=D.getParameter(D.UNPACK_ROW_LENGTH),ue=D.getParameter(D.UNPACK_IMAGE_HEIGHT),wn=D.getParameter(D.UNPACK_SKIP_PIXELS),cs=D.getParameter(D.UNPACK_SKIP_ROWS),rn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ve.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Bt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,jt);let ar=I.isDataArrayTexture||I.isData3DTexture,ye=W.isDataArrayTexture||W.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let zn=It.get(I),lr=It.get(W),dn=It.get(zn.__renderTarget),ui=It.get(lr.__renderTarget);ft.bindFramebuffer(D.READ_FRAMEBUFFER,dn.__webglFramebuffer),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let fi=0;fi<Ot;fi++)ar&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(I).__webglTexture,X,jt+fi),I.isDepthTexture?(ye&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(W).__webglTexture,X,ge+fi),D.blitFramebuffer(Bt,Zt,xt,Ut,kt,re,xt,Ut,D.DEPTH_BUFFER_BIT,D.NEAREST)):ye?D.copyTexSubImage3D(Vt,X,kt,re,ge+fi,Bt,Zt,xt,Ut):D.copyTexSubImage2D(Vt,X,kt,re,ge+fi,Bt,Zt,xt,Ut);ft.bindFramebuffer(D.READ_FRAMEBUFFER,null),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ye?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(Vt,X,kt,re,ge,xt,Ut,Ot,Qe,he,ve.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Vt,X,kt,re,ge,xt,Ut,Ot,Qe,ve.data):D.texSubImage3D(Vt,X,kt,re,ge,xt,Ut,Ot,Qe,he,ve):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,X,kt,re,xt,Ut,Qe,he,ve.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,X,kt,re,ve.width,ve.height,Qe,ve.data):D.texSubImage2D(D.TEXTURE_2D,X,kt,re,xt,Ut,Qe,he,ve);D.pixelStorei(D.UNPACK_ROW_LENGTH,Yn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue),D.pixelStorei(D.UNPACK_SKIP_PIXELS,wn),D.pixelStorei(D.UNPACK_SKIP_ROWS,cs),D.pixelStorei(D.UNPACK_SKIP_IMAGES,rn),X===0&&W.generateMipmaps&&D.generateMipmap(Vt),ft.unbindTexture()},this.copyTextureToTexture3D=function(I,W,J=null,j=null,X=0){return I.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,I=arguments[2],W=arguments[3],X=arguments[4]||0),xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,W,J,j,X)},this.initRenderTarget=function(I){It.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),ft.unbindTexture()},this.resetState=function(){b=0,T=0,A=null,ft.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}},la=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ca=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qi=class extends tn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=ln,h=ln,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Re{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new oe,cf=new oe,zo=[],hf=new si,tv=new oe,pr=new $t,mr=new wi,en=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,tv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),hf.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),mr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(i),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),cf.multiplyMatrices(i,Ts),pr.matrixWorld=cf,pr.raycast(t,zo);for(let o=0,a=zo.length;o<a;o++){let l=zo[o];l.instanceId=r,l.object=this,e.push(l)}zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qi(new Float32Array(s*this.count),s,this.count,rh,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ir=class extends Hn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ha=new F,ua=new F,uf=new oe,gr=new jo,No=new wi,Ll=new F,ff=new F,Fc=class extends me{constructor(t=new ne,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ha.fromBufferAttribute(e,s-1),ua.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ha.distanceTo(ua);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;uf.copy(s).invert(),gr.copy(t.ray).applyMatrix4(uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),y=h.getX(x+1),v=Fo(this,t,gr,l,p,y);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Fo(this,t,gr,l,x,g);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Fo(this,t,gr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Fo(this,t,gr,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fo(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ha.fromBufferAttribute(o,s),ua.fromBufferAttribute(o,r),e.distanceSqToSegment(ha,ua,Ll,ff)>i)return;Ll.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ll);if(!(l<t.near||l>t.far))return{distance:l,point:ff.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var df=new F,pf=new F,fa=class extends Fc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)df.fromBufferAttribute(e,s),pf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+df.distanceTo(pf);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ze=class extends tn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new F,s=[],r=[],o=[],a=new F,l=new oe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends vn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oc=class extends Pr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Oo=new F,Ul=new fh,Dl=new fh,zl=new fh,Lr=class extends vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Oo.subVectors(s[0],s[1]).add(s[0]),c=Oo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ul.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Dl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),zl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Dl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),zl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ul.calc(l),Dl.calc(l),zl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ev(n,t){let e=1-n;return e*e*t}function nv(n,t){return 2*(1-n)*n*t}function iv(n,t){return n*n*t}function br(n,t,e,i){return ev(n,t)+nv(n,e)+iv(n,i)}function sv(n,t){let e=1-n;return e*e*e*t}function rv(n,t){let e=1-n;return 3*e*e*n*t}function ov(n,t){return 3*(1-n)*n*n*t}function av(n,t){return n*n*n*t}function Sr(n,t,e,i,s){return sv(n,t)+rv(n,e)+ov(n,i)+av(n,s)}var da=class extends vn{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends vn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y),Sr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends vn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kc=class extends vn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends vn{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends vn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(mf(a,l.x,c.x,h.x,u.x),mf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},va=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:Lr,CubicBezierCurve:da,CubicBezierCurve3:Bc,EllipseCurve:Pr,LineCurve:pa,LineCurve3:kc,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:xa}),Hc=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new va[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new va[s.type]().fromJSON(s))}return this}},ya=class extends Hc{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new pa(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ma(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new da(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new xa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Pr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ks=class n extends ne{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qe=class n extends ne{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function y(){let _=new F,S=new F,b=0,T=(e-t)/i;for(let A=0;A<=r;A++){let w=[],M=A/r,E=M*(e-t)+t;for(let C=0;C<=s;C++){let L=C/s,z=L*l+a,O=Math.sin(z),N=Math.cos(z);S.x=E*O,S.y=-M*i+g,S.z=E*N,u.push(S.x,S.y,S.z),_.set(O,T,N).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-M),w.push(m++)}x.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let M=x[w][A],E=x[w+1][A],C=x[w+1][A+1],L=x[w][A+1];(t>0||w!==0)&&(h.push(M,E,L),b+=3),(e>0||w!==r-1)&&(h.push(E,C,L),b+=3)}c.addGroup(p,b,0),p+=b}function v(_){let S=m,b=new vt,T=new F,A=0,w=_===!0?t:e,M=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let E=m;for(let C=0;C<=s;C++){let z=C/s*l+a,O=Math.cos(z),N=Math.sin(z);T.x=w*N,T.y=g*M,T.z=w*O,u.push(T.x,T.y,T.z),f.push(0,M,0),b.x=O*.5+.5,b.y=N*.5*M+.5,d.push(b.x,b.y),m++}for(let C=0;C<s;C++){let L=S+C,z=E+C;_===!0?h.push(z,z+1,L):h.push(z+1,z,L),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var In=class extends ya{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ya().fromJSON(s))}return this}},lv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=kf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=dv(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let m=e;m<s;m+=e)u=n[m],f=n[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Ur(r,o,e,a,l,d,0),o}};function kf(n,t,e,i,s){let r,o;if(s===wv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=gf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=gf(r,n[r],n[r+1],o);return o&&Ua(o,o.next)&&(zr(o),o=o.next),o}function Zi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ua(e,e.next)||Se(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ur(n,t,e,i,s,r,o){if(!n)return;!o&&r&&vv(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?hv(n,i,s,r):cv(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),zr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=uv(Zi(n),t,e),Ur(n,t,e,i,s,r,2)):o===2&&fv(n,t,e,i,s,r):Ur(Zi(n),t,e,i,s,r,1);break}}}function cv(n){let t=n.prev,e=n,i=n.next;if(Se(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Rs(s,a,r,l,o,c,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Se(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=Vc(d,m,t,e,i),y=Vc(x,g,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Rs(a,h,l,u,c,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Rs(a,h,l,u,c,f,_.x,_.y)&&Se(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Rs(a,h,l,u,c,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Rs(a,h,l,u,c,f,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function uv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ua(s,r)&&Hf(s,i,i.next,r)&&Dr(s,r)&&Dr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),zr(i),zr(i.next),i=n=r),i=i.next}while(i!==n);return Zi(i)}function fv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mv(o,a)){let l=Vf(o,a);o=Zi(o,o.next),l=Zi(l,l.next),Ur(o,t,e,i,s,r,0),Ur(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function dv(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=kf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(_v(c));for(s.sort(pv),r=0;r<s.length;r++)e=mv(s[r],e);return e}function pv(n,t){return n.x-t.x}function mv(n,t){let e=gv(n,t);if(!e)return t;let i=Vf(e,n);return Zi(i,i.next),Zi(e,e.next)}function gv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Rs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Dr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&xv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function xv(n,t){return Se(n.prev,n,t.prev)<0&&Se(t.next,n,n.next)<0}function vv(n,t,e,i){let s=n;do s.z===0&&(s.z=Vc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yv(s)}function yv(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Vc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function _v(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Rs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Mv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!bv(n,t)&&(Dr(n,t)&&Dr(t,n)&&Sv(n,t)&&(Se(n.prev,n,t.prev)||Se(n,t.prev,t))||Ua(n,t)&&Se(n.prev,n,n.next)>0&&Se(t.prev,t,t.next)>0)}function Se(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ua(n,t){return n.x===t.x&&n.y===t.y}function Hf(n,t,e,i){let s=ko(Se(n,t,e)),r=ko(Se(n,t,i)),o=ko(Se(e,i,n)),a=ko(Se(e,i,t));return!!(s!==r&&o!==a||s===0&&Bo(n,e,t)||r===0&&Bo(n,i,t)||o===0&&Bo(e,n,i)||a===0&&Bo(e,t,i))}function Bo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ko(n){return n>0?1:n<0?-1:0}function bv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Hf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Dr(n,t){return Se(n.prev,n,n.next)<0?Se(n,t,n.next)>=0&&Se(n,n.prev,t)>=0:Se(n,t,n.prev)<0||Se(n,n.next,t)<0}function Sv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vf(n,t){let e=new Gc(n.i,n.x,n.y),i=new Gc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function gf(n,t,e,i){let s=new Gc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Bn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];xf(t),vf(i,t);let o=t.length;e.forEach(xf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,vf(i,e[l]);let a=lv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function vf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Hs=class n extends ne{constructor(t=new In([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Tv,v,_=!1,S,b,T,A;p&&(v=p.getSpacedPoints(h),_=!0,f=!1,S=p.computeFrenetFrames(h,!1),b=new F,T=new F,A=new F),f||(g=0,d=0,m=0,x=0);let w=a.extractPoints(c),M=w.shape,E=w.holes;if(!Bn.isClockWise(M)){M=M.reverse();for(let H=0,it=E.length;H<it;H++){let D=E[H];Bn.isClockWise(D)&&(E[H]=D.reverse())}}let L=Bn.triangulateShape(M,E),z=M;for(let H=0,it=E.length;H<it;H++){let D=E[H];M=M.concat(D)}function O(H,it,D){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(it,D)}let N=M.length,Y=L.length;function G(H,it,D){let wt,ct,St,ft=H.x-it.x,Nt=H.y-it.y,It=D.x-H.x,P=D.y-H.y,R=ft*ft+Nt*Nt,q=ft*P-Nt*It;if(Math.abs(q)>Number.EPSILON){let nt=Math.sqrt(R),ht=Math.sqrt(It*It+P*P),st=it.x-Nt/nt,Pt=it.y+ft/nt,Et=D.x-P/ht,_t=D.y+It/ht,Jt=((Et-st)*P-(_t-Pt)*It)/(ft*P-Nt*It);wt=st+ft*Jt-H.x,ct=Pt+Nt*Jt-H.y;let pt=wt*wt+ct*ct;if(pt<=2)return new vt(wt,ct);St=Math.sqrt(pt/2)}else{let nt=!1;ft>Number.EPSILON?It>Number.EPSILON&&(nt=!0):ft<-Number.EPSILON?It<-Number.EPSILON&&(nt=!0):Math.sign(Nt)===Math.sign(P)&&(nt=!0),nt?(wt=-Nt,ct=ft,St=Math.sqrt(R)):(wt=ft,ct=Nt,St=Math.sqrt(R/2))}return new vt(wt/St,ct/St)}let U=[];for(let H=0,it=z.length,D=it-1,wt=H+1;H<it;H++,D++,wt++)D===it&&(D=0),wt===it&&(wt=0),U[H]=G(z[H],z[D],z[wt]);let et=[],tt,K=U.concat();for(let H=0,it=E.length;H<it;H++){let D=E[H];tt=[];for(let wt=0,ct=D.length,St=ct-1,ft=wt+1;wt<ct;wt++,St++,ft++)St===ct&&(St=0),ft===ct&&(ft=0),tt[wt]=G(D[wt],D[St],D[ft]);et.push(tt),K=K.concat(tt)}for(let H=0;H<g;H++){let it=H/g,D=d*Math.cos(it*Math.PI/2),wt=m*Math.sin(it*Math.PI/2)+x;for(let ct=0,St=z.length;ct<St;ct++){let ft=O(z[ct],U[ct],wt);at(ft.x,ft.y,-D)}for(let ct=0,St=E.length;ct<St;ct++){let ft=E[ct];tt=et[ct];for(let Nt=0,It=ft.length;Nt<It;Nt++){let P=O(ft[Nt],tt[Nt],wt);at(P.x,P.y,-D)}}}let mt=m+x;for(let H=0;H<N;H++){let it=f?O(M[H],K[H],mt):M[H];_?(T.copy(S.normals[0]).multiplyScalar(it.x),b.copy(S.binormals[0]).multiplyScalar(it.y),A.copy(v[0]).add(T).add(b),at(A.x,A.y,A.z)):at(it.x,it.y,0)}for(let H=1;H<=h;H++)for(let it=0;it<N;it++){let D=f?O(M[it],K[it],mt):M[it];_?(T.copy(S.normals[H]).multiplyScalar(D.x),b.copy(S.binormals[H]).multiplyScalar(D.y),A.copy(v[H]).add(T).add(b),at(A.x,A.y,A.z)):at(D.x,D.y,u/h*H)}for(let H=g-1;H>=0;H--){let it=H/g,D=d*Math.cos(it*Math.PI/2),wt=m*Math.sin(it*Math.PI/2)+x;for(let ct=0,St=z.length;ct<St;ct++){let ft=O(z[ct],U[ct],wt);at(ft.x,ft.y,u+D)}for(let ct=0,St=E.length;ct<St;ct++){let ft=E[ct];tt=et[ct];for(let Nt=0,It=ft.length;Nt<It;Nt++){let P=O(ft[Nt],tt[Nt],wt);_?at(P.x,P.y+v[h-1].y,v[h-1].x+D):at(P.x,P.y,u+D)}}}Z(),$();function Z(){let H=s.length/3;if(f){let it=0,D=N*it;for(let wt=0;wt<Y;wt++){let ct=L[wt];bt(ct[2]+D,ct[1]+D,ct[0]+D)}it=h+g*2,D=N*it;for(let wt=0;wt<Y;wt++){let ct=L[wt];bt(ct[0]+D,ct[1]+D,ct[2]+D)}}else{for(let it=0;it<Y;it++){let D=L[it];bt(D[2],D[1],D[0])}for(let it=0;it<Y;it++){let D=L[it];bt(D[0]+N*h,D[1]+N*h,D[2]+N*h)}}i.addGroup(H,s.length/3-H,0)}function $(){let H=s.length/3,it=0;dt(z,it),it+=z.length;for(let D=0,wt=E.length;D<wt;D++){let ct=E[D];dt(ct,it),it+=ct.length}i.addGroup(H,s.length/3-H,1)}function dt(H,it){let D=H.length;for(;--D>=0;){let wt=D,ct=D-1;ct<0&&(ct=H.length-1);for(let St=0,ft=h+g*2;St<ft;St++){let Nt=N*St,It=N*(St+1),P=it+wt+Nt,R=it+ct+Nt,q=it+ct+It,nt=it+wt+It;ot(P,R,q,nt)}}}function at(H,it,D){l.push(H),l.push(it),l.push(D)}function bt(H,it,D){lt(H),lt(it),lt(D);let wt=s.length/3,ct=y.generateTopUV(i,s,wt-3,wt-2,wt-1);ut(ct[0]),ut(ct[1]),ut(ct[2])}function ot(H,it,D,wt){lt(H),lt(it),lt(wt),lt(it),lt(D),lt(wt);let ct=s.length/3,St=y.generateSideWallUV(i,s,ct-6,ct-3,ct-2,ct-1);ut(St[0]),ut(St[1]),ut(St[3]),ut(St[1]),ut(St[2]),ut(St[3])}function lt(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function ut(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ev(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new va[s.type]().fromJSON(s)),new n(i,t.options)}},Tv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-u),new vt(f,1-m),new vt(x,1-p)]:[new vt(a,1-l),new vt(h,1-u),new vt(d,1-m),new vt(g,1-p)]}};function Ev(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vs=class n extends ne{constructor(t=new In([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Bn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Bn.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=Bn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){let y=x[g],v=y[0]+u,_=y[1]+u,S=y[2]+u;i.push(v,_,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Av(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Av(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ri=class n extends ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let b=S/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(b+_,1-v),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let v=h[p][y+1],_=h[p][y],S=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,b),(p!==i-1||l<Math.PI)&&d.push(_,S,b)}this.setIndex(d),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _a=class n extends ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ma=class n extends ne{constructor(t=new ga(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new vt,h=new F,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),p()}function g(v){h=t.getPointAt(v/e,h);let _=o.normals[v],S=o.binormals[v];for(let b=0;b<=s;b++){let T=b/s*Math.PI*2,A=Math.sin(T),w=-Math.cos(T);l.x=w*_.x+A*S.x,l.y=w*_.y+A*S.y,l.z=w*_.z+A*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let S=(s+1)*(v-1)+(_-1),b=(s+1)*v+(_-1),T=(s+1)*v+_,A=(s+1)*(v-1)+_;m.push(S,b,A),m.push(b,T,A)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new va[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var nn=class extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gs=class extends nn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ba=class extends Hn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Be=class extends Hn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ho(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Rv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=t,a=2*e-i;break;case du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:o=t,l=2*i-e;break;case du:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+y*o[c+S]+v*o[l+S]+_*o[u+S];return r}},Xc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Yc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case _c:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Rv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=_c;var $i=class extends Pn{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=qo;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Pn{};qc.prototype.ValueTypeName="color";var Zc=class extends Pn{};Zc.prototype.ValueTypeName="number";var $c=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Sa=class extends Pn{InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Pn{constructor(t,e,i){super(t,e,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=qo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends Pn{};Kc.prototype.ValueTypeName="vector";var Jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Cv=new Jc,jc=class{constructor(t){this.manager=t!==void 0?t:Cv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ta=class extends wa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nl=new oe,yf=new F,_f=new F,Qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(yf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var th=class extends Qc{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new th}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var dh="\\[\\]\\.:\\/",Iv=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Pv="[^"+dh.replace("\\.","")+"]",Lv=/((?:WC+[\/:])*)/.source.replace("WC",ph),Uv=/(WCOD+)?/.source.replace("WCOD",Pv),Dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Nv=new RegExp("^"+Lv+Uv+Dv+zv+"$"),Fv=["material","materials","bones","map"],eh=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Iv,"")}static parseTrackName(t){let e=Nv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=eh;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function qs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ne,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Gf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=Gf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Gf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Re(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var mh=1.067,Qi=5.65,ji=128,Ov=new Pe(1,1,1),Bv=new qe(1,1,1,8),kv=new F(0,1,0),qf=[["\u5805\u5C3C\u5730\u57CE","KENNEDY TOWN"],["\u7B72\u7B95\u7063","SHAU KEI WAN"],["\u8DD1\u99AC\u5730","HAPPY VALLEY"]],xh=[[120,2380864,15194275,15842914,"HONG KONG TRAMWAYS"],[94,2514038,14999240,11000026,"\u9999\u6E2F\u96FB\u8ECA  HONG KONG TRAMWAYS"],[58,8727341,15326660,15772518,"\u6E2F\u5CF6\u96FB\u8ECA  ISLAND TRAM"],[173,4286558,15460042,16238986,"DING DING  \u53EE\u53EE"]],Hv=new nn({vertexColors:!0,roughness:.48,metalness:.28}),Vv=new nn({vertexColors:!0,roughness:.77}),Gv=new Ir({color:4210233}),Wv=new nn({color:11323852,metalness:.08,roughness:.24,transparent:!0,opacity:.3,depthWrite:!1,side:xe,forceSinglePass:!0});function Zf(n){if(!n.length)return null;let t=qs(n);for(let e of n)e.dispose();return t}function gh(){let n=[],t=new Ft,e=new oe,i=new me,s=new F;function r(a,l,c=!0){let h=a.clone().applyMatrix4(e);if(c){t.setHex(l);let u=h.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<f.length;d+=3)f[d]=t.r,f[d+1]=t.g,f[d+2]=t.b;h.setAttribute("color",new Re(f,3))}n.push(h)}let o=new Le(1,1);return{box(a,l,c,h,u,f,d,m=0){i.position.set(a,l,c),i.rotation.set(0,m,0),i.scale.set(h,u,f),i.updateMatrix(),e.copy(i.matrix),r(Ov,d)},rod(a,l,c,h){s.set(l[0]-a[0],l[1]-a[1],l[2]-a[2]);let u=s.length();u<1e-4||(i.position.set((a[0]+l[0])/2,(a[1]+l[1])/2,(a[2]+l[2])/2),i.quaternion.setFromUnitVectors(kv,s.multiplyScalar(1/u)),i.scale.set(c,u,c),i.updateMatrix(),e.copy(i.matrix),r(Bv,h))},pane(a,l,c,h,u,f){i.position.set(a,l,c),i.rotation.set(0,f,0),i.scale.set(h,u,1),i.updateMatrix(),e.copy(i.matrix),r(o,16777215,!1)},finish(){return o.dispose(),Zf(n)}}}var Xv=(n,t,e)=>`${Math.floor(n/e)},${Math.floor(t/e)}`,Yv=(n,t)=>Math.hypot(t.x-n.x,t.z-n.z);function qv(n){let t=new Map,e=new Set,i=[],s=new Map,r=32;function o([u,f]){let d=`${Math.round(u*10)},${Math.round(f*10)}`;return t.has(d)||t.set(d,{id:t.size,x:u,z:f,edges:[]}),t.get(d)}for(let{p:u,reverse:f=!1}of n)for(let d=1;d<u.length;d++){let m=o(u[d-1]),x=o(u[d]),g=Yv(m,x),p=m.id<x.id?`${m.id},${x.id}`:`${x.id},${m.id}`;if(g<.08||e.has(p))continue;e.add(p);let y={a:m,b:x,length:g,reverse:f,dx:(x.x-m.x)/g,dz:(x.z-m.z)/g};m.edges.push(y),x.edges.push(y),i.push(y);for(let v=Math.floor(Math.min(m.x,x.x)/r);v<=Math.floor(Math.max(m.x,x.x)/r);v++)for(let _=Math.floor(Math.min(m.z,x.z)/r);_<=Math.floor(Math.max(m.z,x.z)/r);_++){let S=`${v},${_}`;s.has(S)||s.set(S,[]),s.get(S).push(y)}}function a(u,f){let d=new Set;for(let m=Math.floor((u-10)/r);m<=Math.floor((u+10)/r);m++)for(let x=Math.floor((f-10)/r);x<=Math.floor((f+10)/r);x++)for(let g of s.get(`${m},${x}`)||[])d.add(g);return d}function l(u,f,d,m,x){let g=7,p=0;for(let y of a(u,f)){if(y===x||Math.abs(y.dx*d+y.dz*m)<.89)continue;let v=(u-y.a.x)*y.dx+(f-y.a.z)*y.dz;if(v<0||v>y.length)continue;let _=y.a.x+y.dx*v-u,S=y.a.z+y.dz*v-f,b=Math.hypot(_,S);b<2.05||b>=g||(g=b,p=d*S-m*_)}return p}for(let u of t.values()){let f=u.edges.slice();for(u.continuation=new Map;f.length>1;){let d=.02,m;for(let p=0;p<f.length;p++){let y=f[p],v=y.b===u?1:-1;for(let _=p+1;_<f.length;_++){let S=f[_],b=S.a===u?1:-1,T=(y.dx*S.dx+y.dz*S.dz)*v*b;T>d&&(d=T,m=[p,_])}}if(!m)break;let x=f.splice(m[1],1)[0],g=f.splice(m[0],1)[0];u.continuation.set(g,x),u.continuation.set(x,g)}}let c=[];function h(u,f){if(f.traced)return;let d=u,m=f,x=[d],g=[],p=0,y=0;for(;m&&!m.traced;){m.traced=!0,g.push(m);let b=m.a===d?m.b:m.a,T=m.a===d?1:-1,A=m.dx*T,w=m.dz*T,M=Math.min(m.length,32),E=l((d.x+b.x)/2,(d.z+b.z)/2,A,w,m);p+=Math.sign(E)*M,y+=T*M*(m.reverse?-1:1),d=b,x.push(d),m=d.continuation.get(m)}(p<-10||Math.abs(p)<=10&&y<0)&&(x.reverse(),g.reverse());let v=0,_=g.map((b,T)=>{let A=x[T],w=b.a===A?1:-1,M={track:b,a:A,start:v,dx:b.dx*w,dz:b.dz*w};return v+=b.length,b.span=M,M}),S={spans:_,length:v,closed:x.at(-1)===x[0],stops:[]};for(let b of _)b.trail=S;c.push(S)}for(let u of t.values())for(let f of u.edges)u.continuation.has(f)||h(u,f);for(let u of i)h(u.a,u);return{trails:c,edges:i,near:a,parallel:l}}function Fr(n,t,e){let{spans:i,length:s}=n,r=0,o=i.length-1,a=n.closed?(t%s+s)%s:Math.max(0,Math.min(s,t));for(;r<o;){let c=r+o+1>>1;i[c].start<=a?r=c:o=c-1}let l=i[r];return e.x=l.a.x+l.dx*(a-l.start),e.z=l.a.z+l.dz*(a-l.start),l}function Wf(n,t){let e=n.continuation.get(t);if(!e)return[-t.dz,t.dx];let i=e.a===n==(t.a===n)?-1:1,s=t.dx+e.dx*i,r=t.dz+e.dz*i,o=s*t.dx+r*t.dz;return[-r/o,s/o]}function Xf(n,t,e,i,s,r,o,a,l){let c=new Ft(l),h=r-o/2,u=r+o/2,f=[[e.a.x+i[0]*h,e.a.z+i[1]*h],[e.a.x+i[0]*u,e.a.z+i[1]*u],[e.b.x+s[0]*u,e.b.z+s[1]*u],[e.b.x+s[0]*h,e.b.z+s[1]*h]];for(let d of[0,1,2,0,2,3])n.push(f[d][0],a,f[d][1]),t.push(c.r,c.g,c.b)}function vh(n,t,e){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new ze(i);return s.colorSpace=de,s.anisotropy=4,new _e({map:s})}function Zv(n,t,e,i,s,r,o,a){let l=n.props,c=Math.atan2(i,s),h=(g,p,y)=>[t+i*p-s*g,y,e+s*p+i*g],u=(g,p,y,v,_,S,b)=>l.box(...h(g,p,y),v,_,S,b,c),f=Array.isArray(r)?r[2]:r.en,d=Array.isArray(r)?r[3]:r.zh;if(o%4!==1&&a.length>120){u(-1.71,-1.25,.078,1.14,.156,11.6,11183773),u(-1.19,-1.25,.161,.08,.009,11.55,15255401),u(-1.71,-1,2.57,1.23,.15,9.5,14803676),u(-1.13,-1,2.52,.038,.055,9.43,4746077),u(-2.23,-2.48,1.11,.05,.065,6.35,10528935),u(-2.23,-2.48,.43,.05,.065,6.35,10528935);for(let g of[-6,-3,0,3])l.rod(h(-2.19,g,.16),h(-2.19,g,2.52),.044,11515570);for(let g=-5.5;g<=.7;g+=.47)l.rod(h(-2.23,g,.41),h(-2.23,g,1.12),.016,10265761);u(-1.91,-2.25,.61,.42,.12,2.9,7042929),u(-2.11,-2.25,.37,.07,.47,2.7,8227459)}l.rod(h(-1.75,4.4,.12),h(-1.75,4.4,2.63),.048,5993832);let x=f||d?vh((g,p,y)=>{g.fillStyle="#f3f0e2",g.fillRect(0,0,p,y),g.fillStyle="#285b48",g.fillRect(0,0,p,31),g.textAlign="center",g.fillStyle="#fff",g.font="bold 20px sans-serif",g.fillText("\u96FB\u8ECA\u7AD9  TRAM STOP",p/2,23,p-12),g.fillStyle="#203731",g.font="bold 26px sans-serif",g.fillText(d||"",p/2,63,p-12),g.font="bold 18px sans-serif",g.fillText(f||"",p/2,92,p-10)},256,104):null;n.signs.push({x:t+i*4.4+s*1.75,z:e+s*4.4-i*1.75,yaw:c,signMaterial:x})}function $v(n,t,e,i){let s=new Map;function r(h,u){let f=Xv(h,u,ji);return s.has(f)||s.set(f,{x:Math.floor(h/ji)*ji+ji/2,z:Math.floor(u/ji)*ji+ji/2,rails:[],colors:[],wires:[],props:gh(),signs:[]}),s.get(f)}for(let h of t.edges){let{a:u,b:f}=h,d=r((u.x+f.x)/2,(u.z+f.z)/2),m=Wf(u,h),x=Wf(f,h);for(let g of[-1,1]){let p=g*mh/2;Xf(d.rails,d.colors,h,m,x,p,.145,.032,3618354),Xf(d.rails,d.colors,h,m,x,p+g*.019,.063,.036,10527391)}d.wires.push(u.x,Qi,u.z,f.x,Qi,f.z)}for(let h of t.trails){let u={};for(let f=14;f<h.length-3;f+=34){let{dx:d,dz:m,track:x}=Fr(h,f,u),{x:g,z:p}=u,y=t.parallel(g,p,d,m,x);if(y<0)continue;let v=r(g,p),_,S=i.around(g,p);for(let A=4.95;A<16;A+=.5){let w=g+A*m,M=p-A*d,E=i.nearest(w,M,null,null,S,!0);if(!(E&&E.d<E.e.r.w/2+.55)){_=[w,0,M];break}}if(!_)continue;let b=[_[0],6.32,_[2]],T=[g-m*(y+.25),5.93,p+d*(y+.25)];v.props.rod(_,b,.085,6517611),v.props.rod(_,[_[0],.62,_[2]],.12,5595739),v.wires.push(...b,...T,g,Qi+.42,p,g,Qi,p),y&&v.wires.push(...T,T[0],Qi,T[2])}}let o=[];for(let[h,u]of e.entries()){let[f,d]=Array.isArray(u)?u:u.p||[u.x,u.z],m=9,x;for(let w of t.near(f,d)){let M=Math.max(0,Math.min(w.length,(f-w.a.x)*w.dx+(d-w.a.z)*w.dz)),E=w.a.x+w.dx*M,C=w.a.z+w.dz*M,L=Math.hypot(f-E,d-C);L>=m||(m=L,x={x:E,z:C,t:M,edge:w})}if(!x)continue;let{edge:g,t:p}=x,{trail:y,start:v,dx:_,dz:S}=g.span,b=v+(g.a===g.span.a?p:g.length-p);if(y.stops.some(w=>Math.abs(w-b)<16))continue;y.stops.push(b);let T=x.x,A=x.z;o.some(w=>(w.x-T)**2+(w.z-A)**2<3.4**2&&w.dx*_+w.dz*S>.6)||(o.push({x:T,z:A,dx:_,dz:S}),Zv(r(T,A),T,A,_,S,u,h,y))}let a=vh((h,u,f)=>{h.fillStyle="#f5f3e7",h.fillRect(0,0,u,f),h.fillStyle="#2d5e4d",h.fillRect(10,10,u-20,88),h.textAlign="center",h.fillStyle="white",h.font="bold 65px sans-serif",h.fillText("\u96FB",u/2,77),h.fillStyle="#2d5e4d",h.font="bold 29px sans-serif",h.fillText("\u96FB\u8ECA\u7AD9",u/2,142),h.font="bold 17px sans-serif",h.fillText("TRAM STOP",u/2,177)},128,192)||new _e({color:16118759}),l=new Le(.37,.54),c=[];for(let h of s.values()){let u=new fe;if(u.visible=!1,c.push({x:h.x,z:h.z,group:u}),h.rails.length){let d=new ne;d.setAttribute("position",new Wt(h.rails,3)),d.setAttribute("color",new Wt(h.colors,3)),d.computeVertexNormals();let m=new $t(d,Hv);m.receiveShadow=!0,u.add(m)}let f=h.props.finish();if(f){let d=new $t(f,Vv);d.receiveShadow=!0,u.add(d)}if(h.wires.length){let d=new ne;d.setAttribute("position",new Wt(h.wires,3)),u.add(new fa(d,Gv))}for(let{x:d,z:m,yaw:x,signMaterial:g}of h.signs){let p=new $t(l,g||a);p.scale.x=g?2.6:1,p.rotation.y=x+Math.PI/2,p.position.set(d+.055*Math.cos(x),2.37,m-.055*Math.sin(x));let y=p.clone();y.rotation.y+=Math.PI,y.position.set(d-.055*Math.cos(x),2.37,m+.055*Math.sin(x)),u.add(p,y)}n.add(u)}return(h,u)=>{for(let f of c)f.group.visible=Math.abs(f.x-h)<348&&Math.abs(f.z-u)<348}}function Kv(n){let[,t,e,i]=xh[n],s=gh(),r=gh(),o=2632747,a=8748137,l=n===0?6503723:t,c=s.box;c(0,.4,0,1.72,.33,8.18,o),c(0,.79,0,1.99,.51,8.44,t),c(0,2.64,0,2.01,.81,8.47,t),c(0,4.37,0,1.97,.23,8.48,t);for(let[f,d,m,x]of[[4.49,2.04,8.57,12104872],[4.56,1.96,8.51,14276297],[4.61,1.75,8.38,14144196],[4.65,1.48,8.22,13091252]])c(0,f,0,d,.085,m,x);for(let f of[-1,1]){c(f*1.004,2.7,0,.023,.47,7.98,e),c(f*1.022,2.425,0,.017,.044,8.33,i),c(f*1.004,.835,0,.024,.26,7.96,e),c(f*1.024,1.012,0,.025,.043,8.37,i);for(let[d,m]of[[1.65,1.22],[3.68,1.29]]){c(f,d+m/2-.024,0,.084,.064,8.42,t),c(f,d-m/2+.024,0,.084,.064,8.42,t);for(let x=0;x<=9;x++){let g=(x-4.5)*.928;if(c(f,d,g,.092,m,x===0||x===9?.14:.08,t),x===9)continue;let p=f===-1&&d<2&&(x===0||x===8),y=g+.464;if(r.pane(f*.989,d,y,.84,m-.12,f*Math.PI/2),p)c(f*1.027,d,y,.045,m,.037,l),c(f*1.036,d-.16,y-.1,.052,.28,.026,14990955),c(f*1.036,d-.16,y+.1,.052,.28,.026,14990955),c(f*1.005,.54,y,.08,.12,.88,o);else if(c(f*1.006,d-.12,y,.035,.035,.85,l),c(f*.73,d-.38,y,.46,.09,.42,5651761),c(f*.72,d-.17,y-.22,.44,.46,.08,7754308),(x+n+ +(f>0))%3===0){let v=[7110800,7816017,10128229,4941408][(x+n)%4];c(f*.67,d-.12,y,.27,.44,.24,v);let _=x%2?13012584:11893854;s.rod([f*.67,d+.11,y],[f*.67,d+.34,y],.101,_),c(f*.67,d+.315,y-.046,.19,.105,.13,2565923)}}}}for(let f of[-1,1]){c(0,.78,f*4.28,1.78,.68,.2,t),c(0,.81,f*4.387,1.54,.49,.018,e),c(0,2.64,f*4.25,1.83,.82,.24,t),c(0,2.68,f*4.377,1.64,.54,.018,e),c(0,4.38,f*4.28,1.78,.26,.15,t),c(0,.36,f*4.34,1.78,.13,.14,o);for(let[d,m]of[[1.65,1.22],[3.68,1.29]]){r.pane(0,d,f*4.355,1.78,m-.09,f<0?Math.PI:0);for(let x of[-.886,-.298,.298,.886])c(x,d,f*4.37,.084,m,.1,t);c(0,d+m/2-.027,f*4.37,1.86,.058,.1,t),c(0,d-m/2+.027,f*4.37,1.86,.058,.1,t)}c(0,4.77,f*3.82,.89,.18,.26,e),s.rod([0,.729,f*4.4],[0,.729,f*4.45],.15,a),s.rod([0,.729,f*4.45],[0,.729,f*4.47],.115,f>0?16772523:15575649);for(let d of[-1,1])s.rod([d*.67,.56,f*4.4],[d*.67,.56,f*4.435],.054,10237738)}for(let f of[-1.52,1.52]){s.rod([-.69,.29,f],[.69,.29,f],.1,o);for(let d of[-mh/2,mh/2])s.rod([d-.09,.31,f],[d+.09,.31,f],.3,o),s.rod([d+.095,.31,f],[d+.11,.31,f],.178,5000521)}c(.43,1.47,3.58,.38,.64,.28,5076105),s.rod([.43,1.83,3.6],[.43,2.06,3.6],.12,12421988),c(.43,2.045,3.58,.24,.08,.24,2435883),c(0,4.76,.63,.46,.16,.51,o),s.rod([0,4.81,.64],[0,Qi-.04,-2.68],.047,o),s.rod([0,4.75,.17],[0,5.21,-.91],.024,a),c(0,Qi-.035,-2.69,.13,.064,.27,4275764);let h=new fe,u=new $t(s.finish(),new nn({vertexColors:!0,roughness:.55,metalness:.09}));return u.receiveShadow=!0,h.add(u,new $t(r.finish(),Wv)),h}function Jv(){let n=[];function t(e,i,s,r,o,a,l,c=1){let h=new Le(e,i);h.rotateY(a),h.translate(s,r,o);let u=h.attributes.uv;for(let f=0;f<u.count;f++)u.setXY(f,.001+u.getX(f)*(c-.002),1-(l+1)/4+.004+u.getY(f)*.242);n.push(h)}for(let e of[-1,1]){let i=e>0?0:Math.PI;t(.99,.32,0,2.68,e*4.39,i,1,.25),t(.85,.13,0,4.775,e*3.953,i,2,.25),t(5,.43,e*1.019,2.7,0,e*Math.PI/2,0)}return Zf(n)}function jv(n,t){let[e,i,s,,r]=xh[n],[o,a]=qf[t],l=c=>"#"+c.toString(16).padStart(6,"0");return vh((c,h)=>{c.fillStyle=l(s),c.fillRect(0,0,h,128),c.fillStyle=l(i),c.fillRect(0,9,h,4),c.fillRect(0,115,h,4),c.textAlign="center",c.font="bold 53px serif",c.fillText(r,h/2,83,h-68),c.fillStyle="#1a2521",c.fillRect(0,128,256,128),c.fillStyle="#f8e6b4",c.font="bold 46px sans-serif",c.fillText(o,128,185,241),c.font="bold 24px sans-serif",c.fillText(a,128,226,244),c.fillStyle="#ede3c5",c.fillRect(0,256,256,128),c.fillStyle="#3f4e43",c.font="bold 87px sans-serif",c.fillText(String(e),128,351)},1024,512)}function Qv(){let t=new Uint8Array(4096);for(let s=0;s<32;s++){let r=(s-15.5)/16;for(let o=0;o<32;o++){let a=(o-15.5)/16;t[(s*32+o)*4+3]=Math.round(84*Math.exp(-((a*1.9)**4+(r*1.15)**10)))}}let e=new qi(t,32,32);e.magFilter=e.minFilter=je,e.needsUpdate=!0;let i=new $t(new Le(3.4,10.2),new _e({map:e,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.021,i}var Or=7.2,ty=1.25;function ey(n){let t=[],e=n.length-(n.closed?0:4.6),i=n.stops.sort((o,a)=>o-a).filter(o=>o>12&&o<e-12),s=n.closed?0:4.6,r=0;for(let o of[...i,e]){let a=(o-s)/Or,l=Math.min(ty,a),c=!n.closed||s>0?l:0,h=!n.closed||o<e?l:0,u=a+(c+h)/2,f=o===e?0:6.4;t.push({from:s,to:o,start:r,duration:u,dwell:f,acceleration:c,braking:h}),s=o,r+=u+f}return{trips:t,cycle:r+(n.closed?0:3)}}function Yf(n,t){let e=0,i=n.trips.length-1;for(;e<i;){let o=e+i+1>>1;n.trips[o].start<=t?e=o:i=o-1}let s=n.trips[e],r=t-s.start;return r<s.acceleration?s.from+Or*r*r/(2*s.acceleration):r<=s.duration-s.braking?s.from+Or*(r-s.acceleration/2):r<=s.duration?s.to-Or*(s.duration-r)**2/(2*s.braking):r<s.duration+s.dwell?s.to:null}function $f(n,t,e){if(!t.tracks?.length)return()=>[];let i=qv(t.tracks),s=$v(n,i,t.tramStops||[],e),r=[];for(let d of i.trails){if(d.length<58)continue;let m=ey(d),x=d.spans.reduce((_,S)=>S.a.x<_.a.x?S:_),p=(d.spans.reduce((_,S)=>S.a.x>_.a.x?S:_).start-x.start+d.length)%d.length,y=d.spans.reduce((_,S)=>S.a.z>_.a.z?S:_).start,v=Math.max(1,Math.round(d.length/205));for(let _=0;_<v;_++){let S=(r.length+Math.round(d.length))%xh.length;r.push({trail:d,service:m,offset:(_+.34)*m.cycle/v,variant:S,west:x.start,eastboundLength:p,turnaround:y,model:null,labels:null})}}let o=new Map,a=new Map,l=Jv(),c=Qv(),h={},u={},f={};return(d,m,x)=>{s(d,m);let g=[];for(let p of r){let y=(x+p.offset)%p.service.cycle,v=Yf(p.service,y);if(v!==null){let M=Fr(p.trail,v,h);if(Math.abs(h.z-3307)<8&&Math.abs(h.x-1510)<44&&(x%32<16||x%32>30)){let E=M.dx>0?1494-h.x:h.x-1527;if(E>=-2&&E<10){let C=x-(p.lastTime??x),L=Math.min(C,Math.max(0,C*(1-E/10)));p.offset=(p.offset-L+p.service.cycle)%p.service.cycle,y=(x+p.offset)%p.service.cycle,v=Yf(p.service,y),v!==null&&Fr(p.trail,v,h)}}}let _=x-p.lastTime,S=_>0&&v!==null&&p.previous!=null?Math.min(Or,Math.abs(v-p.previous)/_):0;p.previous=v,p.lastTime=x;let b=v!==null&&(h.x-d)**2+(h.z-m)**2<255**2;if(p.model&&(p.model.visible=b),!b)continue;Math.hypot(h.x-d,h.z-m)<76&&g.push({id:p,x:h.x,z:h.z,speed:S});let T=(v-p.west+p.trail.length)%p.trail.length,A=0;p.trail.closed?A=+(T<p.eastboundLength):v<p.turnaround&&(A=2);let w=p.variant*qf.length+A;a.has(w)||a.set(w,jv(p.variant,A)),p.model||(o.has(p.variant)||o.set(p.variant,Kv(p.variant)),p.model=o.get(p.variant).clone(),p.model.add(c.clone()),p.labels=new $t(l,a.get(w)),p.labels.material&&p.model.add(p.labels),n.add(p.model)),p.labels.material=a.get(w),Fr(p.trail,v+1.52,u),Fr(p.trail,v-1.52,f),p.model.position.set((u.x+f.x)/2,0,(u.z+f.z)/2),p.model.rotation.y=Math.atan2(u.x-f.x,u.z-f.z)}return g}}var Ee=.135,oi=128,ts=32,za=9148054,Zs=4279888,ny=11119008,iy=4683879,sy='Arial, "Noto Sans CJK TC", "PingFang TC", sans-serif',ry=/^(primary|secondary|trunk)(?:_link)?$/,oy=[["Sham Shui Po","\u6DF1\u6C34\u57D7",-785,-2292],["Prince Edward","\u592A\u5B50",-175,-1601],["Mong Kok","\u65FA\u89D2",-69,-1057],["Mong Kok East","\u65FA\u89D2\u6771",272,-1330],["Olympic","\u5967\u904B",-1005,-867],["Yau Ma Tei","\u6CB9\u9EBB\u5730",57,-334],["Jordan","\u4F50\u6566",172,558],["Tsim Sha Tsui","\u5C16\u6C99\u5480",240,1373],["East Tsim Sha Tsui","\u5C16\u6771",449,1535],["Kowloon","\u4E5D\u9F8D",-865,562],["Austin","\u67EF\u58EB\u7538",-350,638],["Hung Hom","\u7D05\u78E1",1262,786],["Ho Man Tin","\u4F55\u6587\u7530",1303,69],["To Kwa Wan","\u571F\u74DC\u7063",1818,-772],["Whampoa","\u9EC3\u57D4",2013,561],["Nam Cheong","\u5357\u660C",-1699,-1801],["Shek Kip Mei","\u77F3\u7864\u5C3E",-115,-2425],["Sung Wong Toi","\u5B8B\u7687\u81FA",2171,-1751],["Kennedy Town","\u5805\u5C3C\u5730\u57CE",-4288,3187],["HKU","\u9999\u6E2F\u5927\u5B78",-3554,2882],["Sai Ying Pun","\u897F\u71DF\u76E4",-2819,2720],["Sheung Wan","\u4E0A\u74B0",-1788,2570],["Hong Kong","\u9999\u6E2F",-1289,2911],["Central","\u4E2D\u74B0",-1142,3134],["Admiralty","\u91D1\u9418",-506,3432],["Wan Chai","\u7063\u4ED4",295,3590],["Exhibition Centre","\u6703\u5C55",586,3144],["Causeway Bay","\u9285\u947C\u7063",1374,3319],["Tin Hau","\u5929\u540E",2258,3070],["Fortress Hill","\u70AE\u53F0\u5C71",2402,2485],["North Point","\u5317\u89D2",3169,2114],["Quarry Bay","\u9C02\u9B5A\u6D8C",4018,2418],["Tai Koo","\u592A\u53E4",4773,2809],["Sai Wan Ho","\u897F\u7063\u6CB3",5388,3142],["Shau Kei Wan","\u7B72\u7B95\u7063",6068,3426],["Heng Fa Chuen","\u674F\u82B1\u90A8",7183,3691],["Chai Wan","\u67F4\u7063",6917,5027],["Ocean Park","\u6D77\u6D0B\u516C\u5712",445,6805],["Wong Chuk Hang","\u9EC3\u7AF9\u5751",-256,6881],["Lei Tung","\u5229\u6771",-1450,7541],["South Horizons","\u6D77\u6021\u534A\u5CF6",-2194,7426]];function Br(n,t,e=ts){return`${Math.floor(n/e)},${Math.floor(t/e)}`}function es(n,t,e,i,s,r){for(let o=Math.floor(e/ts);o<=Math.floor(s/ts);o++)for(let a=Math.floor(i/ts);a<=Math.floor(r/ts);a++){let l=`${o},${a}`;n.has(l)||n.set(l,[]),n.get(l).push(t)}}function ay(n,t){let e=new Map,i=new Map;for(let l of n)if(!(!(l.w>2)||l.tunnel))for(let c=1;c<l.p.length;c++){let[h,u]=l.p[c-1],[f,d]=l.p[c],m=Math.hypot(f-h,d-u);if(m<.06)continue;let x={x:h,z:u,length:m,dx:(f-h)/m,dz:(d-u)/m,half:l.w/2,kind:l.kind,name:l.en||l.name,zh:l.zh},g=x.half+20;es(e,x,Math.min(h,f)-g,Math.min(u,d)-g,Math.max(h,f)+g,Math.max(u,d)+g)}for(let l of t){let c=l.p.map(u=>u[0]),h=l.p.map(u=>u[1]);es(i,l.p,Math.min(...c),Math.min(...h),Math.max(...c),Math.max(...h))}function s(l,c){for(let h of i.get(Br(l,c))||[]){let u=!1;for(let f=0,d=h.length-1;f<h.length;d=f++){let[m,x]=h[f],[g,p]=h[d];x>c!=p>c&&l<(g-m)*(c-x)/(p-x)+m&&(u=!u)}if(u)return!0}return!1}function r(l,c){let h=1/0;for(let u of e.get(Br(l,c))||[]){let f=Math.max(0,Math.min(u.length,(l-u.x)*u.dx+(c-u.z)*u.dz));h=Math.min(h,Math.hypot(l-u.x-f*u.dx,c-u.z-f*u.dz)-u.half)}return h}function o(l,c,h){let u=[];for(let f of e.get(Br(l,c))||[]){let d=Math.max(0,Math.min(f.length,(l-f.x)*f.dx+(c-f.z)*f.dz)),m=f.x+d*f.dx,x=f.z+d*f.dz,g=Math.sign((c-x)*f.dx-(l-m)*f.dz)||1,p=-f.dz*g,y=f.dx*g,v=Math.hypot(l-m,c-x)-f.half;if(v>h||v<-5)continue;let _={x:m+p*(f.half+.6),z:x+y*(f.half+.6),dx:f.dx*g,dz:f.dz*g},S=Math.hypot(l-_.x,c-_.z)+(ry.test(f.kind)?0:1.4);u.push({..._,edge:f,score:S})}return u.sort((f,d)=>f.score-d.score),u.find(f=>r(f.x,f.z)>.19&&!s(f.x,f.z))}function a(l,c=0,h=0){for(let u of[-c/2,0,c/2])for(let f of[-h/2,h/2]){let d=Lt(l,u,f);if(r(d.x,d.z)<.16||s(d.x,d.z))return!1}return!0}return{curb:o,roadClearance:r,insideBuilding:s,free:a}}function Lt(n,t,e){return{...n,x:n.x+n.dx*t-n.dz*e,z:n.z+n.dz*t+n.dx*e}}function kr(n,t){let e=Math.hypot(t[0]-n[0],t[1]-n[1]);return{x:n[0],z:n[1],dx:(t[0]-n[0])/e,dz:(t[1]-n[1])/e,length:e}}function ly(){let n=[],t=new Map,e=1024;function i(s,r,o,a){if(t.has(s))return t.get(s);let l=n.at(-1);if(l&&l.x+r+2>e&&(l.x=2,l.y+=l.row,l.row=0),!l||l.y+o+2>e){let d=document.createElement("canvas");d.width=d.height=e;let m=new ze(d);m.colorSpace=de,m.anisotropy=4,l={c:d.getContext("2d"),x:2,y:2,row:0,material:new _e({map:m,alphaTest:.42,toneMapped:!1})},n.push(l)}let{x:c,y:h,c:u}=l;u.save(),u.translate(c,h),u.beginPath(),u.rect(0,0,r,o),u.clip(),a(u,r,o),u.restore();let f={material:l.material,u:(c+.5)/e,v:1-(h+o-.5)/e,U:(c+r-.5)/e,V:1-(h+.5)/e};return t.set(s,f),l.x+=r+4,l.row=Math.max(l.row,o+4),f}return i}function jf(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#ba172b",n.beginPath(),n.arc(0,0,1,0,Math.PI*2),n.fill(),n.lineWidth=.13,n.lineCap="round",n.strokeStyle="white",n.beginPath(),n.moveTo(0,-.68),n.lineTo(0,.68),n.moveTo(-.51,-.53),n.bezierCurveTo(-.53,-.19,-.21,-.12,0,-.12),n.bezierCurveTo(.21,-.12,.53,-.19,.51,-.53),n.moveTo(-.51,.53),n.bezierCurveTo(-.53,.19,-.21,.12,0,.12),n.bezierCurveTo(.21,.12,.53,.19,.51,.53),n.stroke(),n.restore()}function sn(n,t,e,i,s,r,o=600){n.font=`${o} ${r}px ${sy}`,n.fillText(t,e,i,s)}function Kf(n,t,e,i){return n(`mtr:${t}:${i}`,256,64,s=>{s.fillStyle="#30363c",s.fillRect(0,0,256,64),s.fillStyle="#51595e",s.fillRect(0,59,256,5),jf(s,31,32,21),s.fillStyle="#f3f5f7",sn(s,e,61,29,i?123:179,22),sn(s,t,61,48,i?123:179,16),i&&(s.fillStyle="#178653",s.fillRect(188,9,23,46),s.fillStyle="#f7fcf6",sn(s,"\u51FA\u53E3",189,28,20,12),sn(s,"EXIT",191,44,17,8),s.fillStyle="#267293",s.fillRect(214,9,38,46),s.fillStyle="#f7fbff",sn(s,i,218,44,30,29,700))})}function cy(n,t,e){let i=t.name||"Bus Stop",s=t.zh||t["name:zh"]||"\u5DF4\u58EB\u7AD9",r=`bus:${e}:${i}:${s}`;return n(r,96,128,o=>{o.fillStyle=e?"#ffd439":"#b51728",o.fillRect(0,0,96,128),o.fillStyle=e?"#173c75":"#f9f7ec",sn(o,e?"\u57CE\u5DF4 CITYBUS":"\u4E5D\u5DF4 KMB",7,19,83,17,750),o.fillStyle="#f5f2e9",o.fillRect(5,27,86,95),o.fillStyle="#16202b",sn(o,s,10,43,76,13),sn(o,i,10,54,76,9);for(let a=62;a<115;a+=11)o.fillStyle=a===62?e?"#244b76":"#a32230":"#575e62",o.fillRect(10,a,16,6),o.fillStyle="#959da0",o.fillRect(31,a,49,2),o.fillRect(31,a+4,34,1)})}function hy(n){return n("kmb-middle-road",128,160,t=>{t.fillStyle="#ad1c36",t.beginPath(),t.arc(64,62,59,0,Math.PI*2),t.fill(),t.fillRect(9,127,110,31),t.fillStyle="#f7f3ee",sn(t,"\u4E5D\u5DF4 KMB",30,27,67,17,750),sn(t,"BUS STOP",29,105,70,17,750),sn(t,"\u5C16\u6C99\u5480\u4E2D\u9593\u9053",23,139,84,11),sn(t,"MIDDLE ROAD TSIM SHA TSUI",17,153,95,8,750),t.fillRect(20,37,88,50),t.strokeStyle="#a7a2a0",t.beginPath();for(let e=1;e<4;e++)t.moveTo(20+22*e,37),t.lineTo(20+22*e,87),t.moveTo(20,37+12.5*e),t.lineTo(108,37+12.5*e);t.stroke(),t.fillStyle="#313032",sn(t,"\u8DEF\u7DDA\u865F  ROUTE NOS.",26,47,75,9,750);for(let e=54;e<81;e+=12)for(let i=26;i<100;i+=22)t.fillRect(i,e,10,5)})}function uy(n){let t=new Map,e=new Be,i=new Be({transparent:!0,opacity:.39,depthWrite:!1}),s=new Pe(1,1,1),r=new me,o=new Ft;function a(f){let d=Br(f.x,f.z,oi);return t.has(d)||t.set(d,{x:(Math.floor(f.x/oi)+.5)*oi,z:(Math.floor(f.z/oi)+.5)*oi,boxes:new Map,faces:new Map}),t.get(d)}function l(f,d,m,x,g,p,y=!1,v=0,_=0){let S=a(f),b=y?i:e;S.boxes.has(b)||S.boxes.set(b,[]),S.boxes.get(b).push({p:f,y:d,length:m,height:x,width:g,hex:p,roll:v,pitch:_})}function c(f,d,m,x,g,p,y=g){let v=kr([f.x,f.z],[m.x,m.z]);v.length<.025||l(Lt(v,v.length/2,0),(d+x)/2,Math.hypot(v.length,x-d),g,y,p,!1,0,Math.atan2(x-d,v.length))}function h(f,d,m,x,g,p=!1){let y=a(f);y.faces.has(g.material)||y.faces.set(g.material,{pos:[],uv:[]});let{pos:v,uv:_}=y.faces.get(g.material),S=Lt(f,(p?1:-1)*m/2,0),b=Lt(f,(p?-1:1)*m/2,0),T=[S.x,d-x/2,S.z],A=[b.x,d-x/2,b.z],w=[S.x,d+x/2,S.z],M=[b.x,d+x/2,b.z];v.push(...T,...A,...M,...T,...M,...w);let{u:E,v:C,U:L,V:z}=g;_.push(E,C,L,C,L,z,E,C,L,z,E,z)}function u(){for(let m of t.values()){let x=new fe;for(let[g,p]of m.boxes){let y=new en(s,g,p.length);for(let v=0;v<p.length;v++){let{p:_,y:S,length:b,height:T,width:A,hex:w,roll:M,pitch:E}=p[v];r.position.set(_.x,S,_.z),r.rotation.set(M,-Math.atan2(_.dz,_.dx),E,"YZX"),r.scale.set(b,T,A),r.updateMatrix(),y.setMatrixAt(v,r.matrix),y.setColorAt(v,o.setHex(w))}y.receiveShadow=g===e,x.add(y)}for(let[g,{pos:p,uv:y}]of m.faces){let v=new ne;v.setAttribute("position",new Wt(p,3)),v.setAttribute("uv",new Wt(y,2)),x.add(new $t(v,g))}m.boxes.clear(),m.faces.clear(),m.chunk=x,x.visible=!1,n.add(x)}let f=1/0,d=1/0;return(m,x)=>{if(!(Math.abs(f-m)<12&&Math.abs(d-x)<12)){f=m,d=x;for(let g of t.values())g.chunk.visible=Math.abs(m-g.x)<415&&Math.abs(x-g.z)<415}}}return{box:l,beam:c,sign:h,flush:u}}function fy(n,t){if(n.z>1200&&n.z<1850&&n.x>90&&n.x<700)return/^[J-NP-R]/.test(n.ref)?["East Tsim Sha Tsui","\u5C16\u6771"]:["Tsim Sha Tsui","\u5C16\u6C99\u5480"];if(n.x>-1390&&n.x<-935&&n.z>3e3&&n.z<3270)return["Central","\u4E2D\u74B0"];let e=["MTR","\u6E2F\u9435"],i=390;for(let[s,r,o,a]of t){let l=Math.hypot(o-n.x,a-n.z);if(l<310&&[n.station,n.name].some(c=>c===s||c===r))return[s,r];l<i&&(i=l,e=[s,r])}return e}function yh(n,t,e,i,s,r,o,a=!1,l=5){let c=s/l,h=u=>e+r*(1-(2*u/s)**2);for(let u=0;u<l;u++){let f=u*c-s/2,d=f+c,m=h(f),x=h(d),g=-Math.atan2(x-m,c);n.box(Lt(t,0,(f+d)/2),(m+x)/2,i,.09,Math.hypot(c,x-m)+.025,o,a,g)}}function dy(n,t,e){n.box(t,3.39,7.2,.52,8.25,11579306),n.box(Lt(t,7.2/2,0),1.69,.28,3.38,8.25,2764848),n.box(t,Ee+.11,7.2,.22,8.25,7304561);for(let l of[-1,1]){let c=Lt(t,0,l*3.895);n.box(c,1.68,7.2,3.36,.46,11579306),n.box(Lt(c,0,-l*.27),.96,7.2-.66,.047,.05,za)}for(let l=0;l<3;l++){let c=.084*(l+1);n.box(Lt(t,-7.2/2-.9+l*.32,0),Ee+c/2,.33,c,8.25-.48,11579306)}n.box(Lt(t,-7.2/2-1.13,0),Ee+.01,.33,.02,8.25-.48,13675863),n.box(Lt(t,-7.2/2-2.58,.7),Ee+.01,2.6,.02,.31,13675863);let a={...Lt(t,-7.2/2-.045,0),dx:-t.dz,dz:t.dx};n.box(a,3.15,8.25-.85,.41,.14,Zs),n.sign(Lt(a,0,.078),3.15,2.6,.4,e),n.box(Lt(t,0,-8.25/2),2.5,1.75,.44,.12,Zs),n.sign(Lt(t,0,-8.25/2-.065),2.5,1.75,.438,e,!0)}function py(n,t,e,i,s,r){let[o,a]=fy(i,s),l=String(i.ref||"").trim().slice(0,4),c=e.curb(i.x,i.z,21);if(o==="Central"&&l==="K"){let O={x:i.x,z:i.z,dx:.294,dz:-.956},N=Lt(O,-4,0);e.free(N,7.2,8.25)&&dy(n,N,Kf(t,o,a,l));return}if(!c)return;let h=`${o}:${l}`;if(r.some(O=>O.unique===h&&Math.hypot(O.x-i.x,O.z-i.z)<6))return;r.push({x:i.x,z:i.z,unique:h});let u=Kf(t,o,a,l),f=t("mtr-roundel",64,64,O=>jf(O,32,32,29)),d=/SOGO|Landmark|iSQUARE|World-Wide House|Alexandra House|Hysan Place|Chater House|Times Square|K11/i.test(i.destination||i.name),m=e.insideBuilding(i.x,i.z),x=[Lt(c,0,.25),Lt(c,1.4,.4),Lt(c,-1.4,.4),c].find(O=>e.free(O,.45,.23)),g={x:i.x,z:i.z,dx:c.dx,dz:c.dz},p;for(let[O,N]of[[5.6,2.7],[4.5,2.15],[3.4,1.55]]){if(d||m||p)break;let G=[g,Lt(c,0,N/2+.15),Lt(c,1.8,N/2+.15),Lt(c,-1.8,N/2+.15)].find(U=>Math.hypot(i.x-U.x,i.z-U.z)<6.8&&e.free(U,O,N));G&&(p={p:G,length:O,width:N})}if(x){let O=x;n.box(O,Ee+1.39,.115,2.78,.105,za),n.box(O,Ee+.065,.24,.13,.23,Zs),n.sign(Lt(O,0,.065),2.84,.63,.63,f),n.sign(Lt(O,0,-.065),2.84,.63,.63,f,!0),p||(n.box(O,2.31,1.16,.29,.095,Zs),n.sign(Lt(O,0,.052),2.31,1.15,.2875,u),n.sign(Lt(O,0,-.052),2.31,1.15,.2875,u,!0))}if(!p)return;let{p:y,length:v,width:_}=p,S=2.6,b=o==="Mong Kok"&&l==="D2",T=o==="Mong Kok"||o==="Tsim Sha Tsui",A=T?11186605:7568757,w=T?7837582:4024153,M=T?9870747:10921112;n.box(y,Ee+.016,v,.032,_,3423293);for(let O=0;O<7;O++){let N=Lt(y,-v*.27+O*v*.075,0);n.box(N,Ee+.025,v*.072,.033,_-.27,O===0?13742156:O%2?5594716:6383973),n.box(Lt(N,-v*.034,0),Ee+.047,.026,.008,_-.28,O===0?15844428:10462106)}n.box(Lt(y,v/2-.11,0),1.13,.16,2,_-.14,2502192),n.box(Lt(y,-v/2-.23,0),Ee+.009,.34,.018,_*.81,11900228);for(let O of[-1,1]){let N=Lt(y,0,O*(_/2-.08));n.box(N,Ee+.53,v,1.06,.15,M),n.box(N,1.26,v+.05,.1,.2,A),n.box(N,1.92,v-.22,1.19,.035,iy,!0),n.box(N,S-.1,v+.1,.18,.12,A),n.box(Lt(N,.34,-O*.16),.98,v*.68,.037,.046,11909032);for(let Y of[-.48,-.17,.17,.48])n.box(Lt(N,Y*v,0),1.95,.075,1.26,.095,A)}if(yh(n,y,S,v+.58,_+.47,.16,w,T),b){let O=Lt(y,-v/2-.45,0);n.box(O,S+.105,1.18,.22,_+.74,12106418);for(let N of[-1,1]){let Y=Lt(y,-v/2+.07,N*(_/2-.07));n.box(Y,Ee+1.18,.29,2.32,.28,11449003),n.box(Lt(Y,-.155,0),Ee+1.24,.025,1.58,.045,10102577)}}let E=Lt(y,-v/2-.06,0),C={x:E.x,z:E.z,dx:-y.dz,dz:y.dx};n.box(C,S-.15,_,_/4,.11,Zs),n.sign(Lt(C,0,.062),S-.15,_,_/4,u);let L=Lt(y,0,-_/2),z=Math.min(v*.63,2.75);n.box(L,S-.35,z,z/4,.12,Zs),n.sign(Lt(L,0,-.067),S-.35,z,z/4,u,!0)}function Da(n,t,e){let i=Math.floor(t.x/ts),s=Math.floor(t.z/ts);for(let r=i-1;r<=i+1;r++)for(let o=s-1;o<=s+1;o++)if((n.get(`${r},${o}`)||[]).some(a=>Math.hypot(t.x-a.x,t.z-a.z)<e))return!0;return!1}function my(n,t,e,i,s,r,o){let a=e.curb(i.x,i.z,9);if(!a||Da(r,a,4.8))return;let l=Lt(a,0,.17);if(!e.free(l,.65,.2))return;es(r,l,l.x,l.z,l.x,l.z);let c=/ctb|citybus|城巴|nwfb|新巴/i.test(i.operator||"")||!i.operator&&i.z>2160,h=c?15778865:12000561,u=!c&&i.name==="Middle Road Tsim Sha Tsui",f=i.zh||(a.edge.name&&i.name?.includes(a.edge.name)?a.edge.zh:void 0),d=u?hy(t):cy(t,{...i,zh:f},c),m=u?.76:.62,x=u?.95:.827;n.box(l,Ee+1.03,.088,2.06,.088,c?2377067:za),n.box(l,Ee+.075,.2,.15,.18,za),u||n.box(l,2.17,m,x,.085,h),n.sign(Lt(l,0,.049),2.17,m,x,d),n.sign(Lt(l,0,-.049),2.17,m,x,d,!0);let g=i.shelter==="yes"||i.shelter===!0||Da(s,l,12),p=/Nathan Road|Salisbury Road|Hennessy Road|Des Voeux Road Central|Queensway|Gloucester Road/.test(a.edge.name||"");if(!g&&(i.shelter==="no"||!p||!i.name)||Da(o,l,22))return;let y=[4.4,-4.4,5.8,-5.8].map(b=>Lt(l,b,1.08)).find(b=>e.free(b,6.4,1.73));if(!y)return;es(o,y,y.x,y.z,y.x,y.z);let v=c?6783624:7439226,_=7897727;for(let b of[-2.66,0,2.66]){let T=Lt(y,b,.65);n.box(T,Ee+1.19,.13,2.38,.14,_),n.box(Lt(T,0,-.4),2.52,.097,.12,1.2,_)}yh(n,y,2.62,6.05,1.94,.19,v),n.box(Lt(y,0,-.94),2.6,6.11,.16,.095,_),n.box(Lt(y,0,-.996),2.61,6.12,.046,.018,h),n.box(Lt(y,0,.67),1.44,5.35,1.38,.033,7442313,!0),n.box(Lt(y,0,.65),.76,5.4,.079,.1,_),n.box(Lt(y,-1.58,.3),Ee+.48,1.58,.115,.35,10199448),n.box(Lt(y,-1.58,.31),Ee+.22,.11,.44,.28,_);let S=t("bus-shelter",192,40,b=>{b.fillStyle="#ebc741",b.fillRect(0,0,192,40),b.fillStyle="#20282b",sn(b,"\u5DF4\u58EB\u7AD9  BUS STOP",12,29,165,23,750)});n.sign(Lt(y,1.92,-.999),2.602,1.18,.245,S,!0)}function Jf(n,t){let e=n.z>1320&&n.z<1870&&n.x>340&&n.x<1080,i=n.z>-1400&&n.z<-1120&&n.x>-155&&n.x<160,s=n.z>3070&&n.z<3730&&n.x>-550&&n.x<1100,r=n.z>2710&&n.z<3280&&n.x>-1750&&n.x<-570,o=e;return{roofed:t.covered==="yes"||t.covered===!0||t.covered!=="no"&&(e||s),roof:e?5536360:i?4153688:r?12173242:11120808,deck:r?9608602:ny,trim:o?14146004:i?11770766:s?12107181:10397604,handrail:r?9676200:7437944,truss:o,glazed:e||r}}function gy(n){let t=[];for(let e=0;e<n.length;e++){let i=n[e],s=t.at(-1),r=n[e+1];if(s){let o=kr(s,i);if(o.length<.18)continue;if(r){let a=kr(i,r);if(a.length>.2&&o.dx*a.dx+o.dz*a.dz>.9986)continue}}t.push(i)}return t}function xy(n,t,e,i,s,r,o){t.roadClearance(i.x,i.z)<.85||t.insideBuilding(i.x,i.z)||Da(e,i,8.6)||(es(e,i,i.x,i.z,i.x,i.z),n.box(i,Ee+.12,1.02,.24,1.27,10001813),n.box(i,(s+Ee-.51)/2,.71,s-Ee-.51,o>4?.95:.78,r.deck),n.box(i,s-.66,1.22,.31,Math.min(2.6,o-.45),r.deck))}function vy(n,t,e,i,s,r,o){let a=Math.max(1,Math.ceil(i.length/5.7)),l=i.length/a;for(let c=0;c<a;c++){let h=Lt(i,l*(c+.5),0),u=l+.04;n.box(h,r-.28,u,.55,s,o.deck),n.box(h,r+.023,u,.052,s,8752514),o.roofed&&(yh(n,h,r+2.82,u,s+.43,o.truss?.17:.3,o.roof,!1,3),n.box(Lt(h,-.5*l+.1,0),r+2.77,.13,.11,s+.24,o.trim));for(let f of[-1,1]){let d=Lt(h,0,f*(s/2-.075));if(n.box(d,r-.03,u,.2,.12,o.trim),n.box(d,r+1.06,u,.055,.066,o.handrail),n.box(d,r+.26,u,.045,.046,o.handrail),o.glazed?n.box(d,r+.62,u-.04,.81,.042,7312784,!0):(n.sign(Lt(d,0,.012),r+.65,l,.8,o.rails),n.sign(Lt(d,0,-.012),r+.65,l,.8,o.rails,!0)),o.roofed){let m=Lt(d,-.5*l+.055,0);n.box(m,r+1.4,.14,2.83,.14,o.trim),n.box(Lt(d,0,f*.17),r+2.79,u,.12,.095,o.trim),o.truss&&l>2.3&&(n.beam(m,r+.04,Lt(d,0,0),r+2.7,.14,o.trim,.13),n.beam(Lt(d,0,0),r+2.7,Lt(d,.49*l,0),r+.04,.14,o.trim,.13))}}}if(i.length>4.5){let c=Math.max(2,Math.ceil(i.length/5));for(let h=0;h<=c;h++){let u=Lt(i,i.length*h/c,0);(h===0||h===c||h%4===0||t.roadClearance(u.x,u.z)<2.2)&&xy(n,t,e,u,r,o,s)}}}function yy(n,t,e,i,s,r,o){let a=o?e.slice().reverse():e,l=[],c=0;for(let u=1;u<a.length;u++){let f=kr(a[u-1],a[u]);f.length<.18||(l.push({...f,offset:c}),c+=f.length)}if(c<4)return;let h=(s-Ee)/c;h=Math.min(h,.71);for(let u of l){let f=Math.ceil(u.length/.34),d=u.length/f,m=Lt(u,u.length/2,0);if(s-(u.offset+u.length/2)*h<4.6&&t.roadClearance(m.x,m.z)<.15)return;for(let y=0;y<f;y++){let v=Lt(u,d*(y+.5),0),_=s-(u.offset+d*y)*h;n.box(v,_-.18,d+.018,.36,i,r.deck),n.box(Lt(v,d*.41,0),_+.012,.048,.025,i-.08,11183765)}let g=s-u.offset*h,p=g-u.length*h;for(let y of[-1,1]){let v=Lt(u,0,y*i/2),_=Lt(u,u.length,y*i/2);n.beam(v,g+.98,_,p+.98,.075,r.trim),n.beam(v,g+.25,_,p+.25,.05,r.handrail);for(let S=0;S<f;S+=3){let b=Lt(v,S*d,0);n.box(b,g-S*d*h+.54,.035,.91,.035,r.handrail)}}r.roofed&&n.beam(u,g+2.62,Lt(u,u.length,0),p+2.62,.11,r.roof,i+.28)}}function _y(n,t,e,i){let s=new Map,r=new Map,o=[],a=t("bridge-railings",256,32,l=>{l.fillStyle="#788680";for(let c=7;c<256;c+=16)l.fillRect(c,0,3,32)});for(let l of i){if(l.p.length<2||l.name==="Avenue of Stars")continue;let c=gy(l.p);if(c.length<2)continue;if(l.kind==="steps"||l.highway==="steps"){o.push({...l,p:c});continue}let h=[],u=!1;for(let x=1;x<c.length;x++){let g=kr(c[x-1],c[x]),p=Math.max(2,Math.ceil(g.length/10));for(let y=0;y<=p;y++){let v=Lt(g,g.length*y/p,0);e.roadClearance(v.x,v.z)<(l.covered==="yes"?8:3.5)&&(u=!0)}h.push(g)}if(!u)continue;let f=Jf(h[0],l);f.rails=a;let d=Math.max(1.55,Math.min(7,Number(l.width)||3.65)),m=5.62+Math.max(0,Math.min(2,(Number(l.layer)||1)-1))*2.54;for(let x of h)vy(n,e,s,x,d,m,f);for(let[x,g]of c)es(r,{x,z:g,deckY:m},x-4,g-4,x+4,g+4)}for(let l of o){let c=l.p,h=c[0],u=c.at(-1),f=([g,p])=>(r.get(Br(g,p))||[]).filter(y=>Math.hypot(g-y.x,p-y.z)<3.5).sort((y,v)=>Math.hypot(g-y.x,p-y.z)-Math.hypot(g-v.x,p-v.z))[0],d=f(h),m=f(u);if(!!d==!!m)continue;let x=d||m;yy(n,e,c,Math.max(1.45,Math.min(3,Number(l.width)||2.2)),x.deckY,Jf(x,l),!!m)}}function Qf(n,t){let e=new fe;e.name="Mapped transit entrances, bus stops and footbridges";let i=uy(e),s=ly(),r=ay(t.roads||[],t.buildings||[]),o=new Map,a=new Map,l=new Map,c=oy.slice(),h=t.stations||[];for(let d of h)/MTR|香港鐵路/i.test(d.operator||"")&&!c.some(m=>m[0]===d.name)&&c.push([d.name,d.zh||"\u6E2F\u9435",d.x,d.z]);let u=[];for(let d of t.exits||[])py(i,s,r,d,c,u);for(let d of t.busShelters||[]){let m=d.x??d[0],x=d.z??d[1];Number.isFinite(m)&&Number.isFinite(x)&&es(o,{x:m,z:x},m,x,m,x)}let f=(t.busStops||[]).slice().sort((d,m)=>Math.floor(d.x/oi)-Math.floor(m.x/oi)||Math.floor(d.z/oi)-Math.floor(m.z/oi)||+(m.shelter==="yes")-+(d.shelter==="yes"));for(let d of f)my(i,s,r,d,o,l,a);return _y(i,s,r,t.bridges||[]),n.add(e),i.flush()}var $s=.135,My=new Pe(1,1,1),by=new F(0,1,0);function Gr(n){return n.reduce(([t,e],i)=>[t+i[0]/n.length,e+i[1]/n.length],[0,0])}function _n(n){let t=n.reduce((e,[i,s],r)=>{let[o,a]=n[(r+1)%n.length];return e+i*a-s*o},0);return n.map(([e,i],s)=>{let[r,o]=n[(s+1)%n.length],a=Math.hypot(r-e,o-i),l=Math.sign(t)*(o-i)/a,c=Math.sign(t)*(e-r)/a;return{x:(e+r)/2,z:(i+o)/2,nx:l,nz:c,length:a,angle:Math.atan2(l,c)}}).filter(e=>e.length>.01)}function Ti(n,t,e){return _n(n).reduce((i,s)=>s.length*(s.nx*t+s.nz*e)>i.length*(i.nx*t+i.nz*e)?s:i)}function ke(n,t,e=0){return[n.x+n.nz*t+n.nx*e,n.z-n.nx*t+n.nz*e]}function yn(n,t){let[e,i]=Gr(n);return n.map(([s,r])=>[e+(s-e)*t,i+(r-i)*t])}function Ei(n,t){let e=new fe;e.name=t;let i=new Map,s=new Map,r=new Map,o=new me,a=new F;function l(y){return s.has(y)||s.set(y,new Be({color:y,side:xe})),s.get(y)}function c(y){o.updateMatrix(),i.has(y)||i.set(y,[]),i.get(y).push(o.matrix.clone())}function h(y,v,_,S,b,T,A,w=0){o.position.set(y,v,_),o.rotation.set(0,w,0),o.scale.set(S,b,T),c(A)}function u(y,v,_,S,b,T,A,w=0){let[M,E]=ke(y,v,w+T/2);h(M,_,E,S,b,T,A,y.angle)}function f(y,v,_,S){a.set(v[0]-y[0],v[1]-y[1],v[2]-y[2]),o.position.set((y[0]+v[0])/2,(y[1]+v[1])/2,(y[2]+v[2])/2),o.scale.set(_,a.length(),_),o.quaternion.setFromUnitVectors(by,a.normalize()),c(S)}function d(y,v,_=0,S=0,b=0){let T=new $t(y,l(v));return T.position.set(_,S,b),r.has(v)||r.set(v,[]),r.get(v).push(T),T}function m(y,v,_,S){let b=new In(y.map(([A,w])=>new vt(A,-w))),T=new Hs(b,{depth:_-v,bevelEnabled:!1});T.rotateX(-Math.PI/2),d(T,S,0,v,0)}function x(y,v){let _=new ne;_.setAttribute("position",new Wt(y.flat(),3)),_.computeVertexNormals(),d(_,v)}function g(y,v,_,S,b,T,A,w,M=.16){if(typeof document>"u")return;let E=document.createElement("canvas");E.width=1024,E.height=Math.max(128,Math.round(E.width*b/S));let C=E.getContext("2d");C.fillStyle=T,C.fillRect(0,0,E.width,E.height),C.fillStyle=A,C.textAlign="center",C.textBaseline="middle";let L=E.height/w.length;if(w.forEach((G,U)=>{C.font=`700 ${Math.floor(L*.69)}px Arial, sans-serif`,C.fillText(G,E.width/2,L*(U+.5),E.width*.92)}),w[1]==="CAUSEWAY BAY"){let tt=function(K,mt){C.fillStyle=mt,C.beginPath(),C.arc(0,0,K,0,Math.PI*2),C.fill()},G=E.height,U=C.createRadialGradient(445,414,20,455,370,870);U.addColorStop(0,"#538987"),U.addColorStop(.48,"#174b51"),U.addColorStop(1,"#04151d"),C.fillStyle=U,C.fillRect(0,0,1024,G),C.save(),C.translate(512,408),C.rotate(-.31);let et=C.createLinearGradient(-258,0,258,0);["#8d572c","#ffd8a9","#ab6946","#ffefce","#cc9664","#91522a","#ffe4ba"].forEach((K,mt)=>et.addColorStop(mt/6,K)),C.fillStyle=et,C.fillRect(-107,-500,214,920);for(let K=-500;K<405;K+=27)C.fillStyle="#19090299",C.fillRect(-107,K,214,3),C.fillStyle="#ffffff55",C.fillRect(-107,K+4,214,3);tt(267,et),tt(248,"#775336"),tt(241,et),tt(228,U),tt(223,"#0b2630");for(let K=0;K<60;K++)C.fillStyle=et,C.fillRect(K%5?-1:-5,-214,K%5?2:10,K%5?10:32),C.rotate(Math.PI/30);C.fillStyle="#fbe8cc",C.font="22px Georgia",C.fillText("H O N G   K O N G",0,-95);for(let[K,mt]of[[-.94,135],[1.04,192],[2.9,197]])C.save(),C.rotate(K),C.fillStyle=et,C.fillRect(-4,-mt,K===2.9?3:9,mt+20),C.restore();tt(14,et),C.restore(),C.fillStyle="#031c24",C.fillRect(0,802,1024,G-802),C.fillStyle="#faeacd",C.font="102px Georgia",C.fillText("S O G O",512,901),C.font="32px Arial",C.fillText("C A U S E W A Y    B A Y     /     \u9285  \u947C  \u7063",512,999)}let z=new ze(E);z.colorSpace=de,z.anisotropy=8;let O=new $t(new Le(S,b),new _e({map:z})),[N,Y]=ke(y,v,M);O.position.set(N,_,Y),O.rotation.y=y.angle,e.add(O)}function p(){for(let[y,v]of r){let _=v.map(b=>{b.updateMatrix();let T=b.geometry.index?b.geometry.toNonIndexed():b.geometry;return T.deleteAttribute("uv"),T.applyMatrix4(b.matrix),T}),S=qs(_);S.computeBoundingSphere(),e.add(new $t(S,l(y))),_.forEach(b=>b.dispose())}for(let[y,v]of i){let _=new en(My,l(y),v.length);v.forEach((S,b)=>_.setMatrixAt(b,S)),_.computeBoundingSphere(),e.add(_)}n.add(e)}return{block:h,panel:u,beam:f,mesh:d,mass:m,surface:x,sign:g,finish:p}}function Hr(n,t,e,i,s,r,o,a,l=.75,c=.69){let h=Math.max(1,Math.round(t.length/r)),u=t.length/h;for(let f=e+s*.5,d=0;f<i;f+=s,d++)for(let m=0;m<h;m++){let x=(m+.5)*u-t.length/2;n.panel(t,x,f,u*l+.13,s*c+.13,.04,o),n.panel(t,x,f,u*l,s*c,.05,a[(d+m*2)%a.length],.04)}}function Vr(n,t,e,i,s,r,o,a,l){let c=[[-s/2,0],[s/2,0],[s/2,r]];for(let m=1;m<=10;m++){let x=Math.PI*m/10;c.push([Math.cos(x)*s/2,r+Math.sin(x)*o])}let[h,u]=ke(t,e,.04),f=new In(c.map(([m,x])=>new vt(m,x))),d=n.mesh(new Vs(f),l,h,i,u);d.rotation.y=t.angle;for(let m=3;m<c.length;m++){let[x,g]=c[m-1],[p,y]=c[m],v=ke(t,e+x,.15),_=ke(t,e+p,.15);n.beam([v[0],i+g,v[1]],[_[0],i+y,_[1]],.15,a)}}function Sy(n,t){let e=Ei(n,"Tsim Sha Tsui Clock Tower"),[i,s]=Gr(t.p),r=10047292,o=13548971,a=5653562,l=5134415;e.mass(yn(t.p,1.1),$s,1.4,o),e.mass(t.p,1.4,32.9,r),e.mass(yn(t.p,1.08),30.8,31.8,o);let c=yn(t.p,.87);e.mass(c,32.9,39.8,r);for(let h of _n(t.p)){for(let u of[2.5,28.9,30.6,32.3])e.panel(h,0,u,h.length,.36,.12,o);for(let u of[-h.length*.4,h.length*.4])e.panel(h,u,16,.46,28,.08,o);Vr(e,h,0,21.1,1.45,5,.73,o,a),Vr(e,h,0,.9,1.9,3.7,.95,o,a)}for(let h of _n(c)){let[u,f]=ke(h,0,.14),d=e.mesh(new ks(1.44,32),15918278,u,36.55,f);d.rotation.y=h.angle;for(let m=0;m<12;m++){let x=m*Math.PI/6;e.panel(h,Math.sin(x)*1.16,36.55+Math.cos(x)*1.16,.11,.12,.03,a,.16)}e.panel(h,0,37.04,.085,.94,.03,a,.17),e.panel(h,.38,36.51,.76,.11,.03,a,.17)}e.mass(yn(t.p,1.12),39.65,40.35,l),e.mesh(new qe(.8,3.9,2.45,8),l,i,41.54,s),e.mesh(new qe(.21,.61,2.1,8),l,i,43.55,s),e.mesh(new qe(.045,.055,5.7,8),o,i,46.2,s),e.finish()}function wy(n,t){let e=Ei(n,"Chungking Mansions, Nathan Road"),i=Ti(t.p,-1,0),s=3946549,r=12558685,o={...i,length:10.7};e.panel(o,0,3.16,10.7,6.05,.68,s),e.panel(o,0,2.1,8.5,3.85,.08,1383457,.68),e.panel(o,0,4.8,11.2,.38,.75,s,.3);for(let a of[-5.27,5.27])e.panel(o,a,3.22,.13,5.95,.09,r,.68);e.panel(o,0,6,10.7,.09,.08,r,.68),e.panel(o,0,4.79,10.7,.11,.08,r,.7),e.sign(o,0,5.39,10.36,1.18,"#403833","#efca72",["\u91CD \u6176 \u5927 \u5EC8","CHUNGKING MANSIONS"],.7),e.sign(o,0,3.47,6.4,.65,"#102126","#81ead4",["\u91CD\u6176\u5927\u5EC8 Chungking Mansions"],.78),e.finish()}function Ty(n,t,e){let i=Ei(n,"The Peninsula Hong Kong, Salisbury Road"),s=14208445,r=15195341,o=13089189,a=[5259063,6910319,4540739,10521202];i.mass(t.p,$s,38.8,s);let l=yn(t.p,1.005);for(let h of _n(l)){Hr(i,h,8.8,37,4.23,2.6,o,a,.56,.63);for(let f of[1.2,8.4,9.05,13.12,21.65,30.1,34.25,38.1,39])i.panel(h,0,f,h.length+.2,f>38?.53:.25,f>38?.67:.18,r);let u=Math.max(2,Math.floor(h.length/6));for(let f=0;f<u;f++){let d=((f+.5)/u-.5)*h.length;Vr(i,h,d,.38,Math.min(3.6,h.length/u*.65),4.4,1.42,o,4408643)}}let c=_n(t.p).find(h=>h.length>40&&h.length<55&&h.nz>.8);if(c){i.panel(c,0,5.48,25,.8,5.1,2702920),i.sign(c,0,5.5,23,.71,"#293e48","#f1e3bc",["T H E   P E N I N S U L A"],5.12),i.panel(c,0,8.85,c.length,.9,.52,4027018);let h=Math.floor(c.length/.66);for(let u=0;u<h;u+=2)i.panel(c,(u+.5)*.66-c.length/2,8.85,.31,.87,.025,r,.53);for(let u of[-11.1,11.1])i.panel(c,u,2.65,.59,5.1,.59,o,4.3)}if(e){i.mass(e.p,38.8,112,s);for(let h of _n(e.p))if(!(h.length<4.5)){if(Hr(i,h,40,108,4.05,3.17,o,a,.61),h.length>16){i.panel(h,0,75.5,h.length*.25,70.2,.09,4478047,.08);for(let u of[-.12,-.06,0,.06,.12])i.panel(h,u*h.length,75.5,.105,70.2,.024,s,.18)}for(let u of[108.8,110.2,112.6])i.panel(h,0,u,h.length+.32,.58,.82,r)}i.mass(yn(e.p,.92),112,115,o)}i.finish()}function Ey(n,t){let e=Ei(n,"Bank of China Tower, Garden Road"),i=t.p,s=12965850,r=11975609,o=[5404557,4284790,6917790,3495789];e.mass(i,$s,19,r);for(let x of _n(i))Hr(e,x,2,17,6.2,4.85,s,[2240569,3160901],.75,.83),e.panel(x,0,18.5,x.length,1.6,.42,s);let[a,l]=Gr(i),c=19,h=yn(i,.985);function u(x,g,p,y,v){e.beam([x[0],p,x[1]],[g[0],y,g[1]],v,s)}function f(x,g,p,y,v){let _=[x[0],c,x[1]],S=[g[0],c,g[1]],b=[x[0],p,x[1]],T=[g[0],y,g[1]];e.surface([_,S,b,S,T,b],v),u(x,x,c,p,1.2),u(g,g,c,y,1.2),u(x,g,p,y,1.05);let A=Math.hypot(g[0]-x[0],g[1]-x[1]);for(let w=1;w<A/1.9;w++){let M=w/Math.round(A/1.9);if(M>=1)break;let E=[x[0]+(g[0]-x[0])*M,x[1]+(g[1]-x[1])*M];e.beam([E[0],c,E[1]],[E[0],p+(y-p)*M,E[1]],.078,10466748)}for(let w=c+3.7;w<Math.max(p,y);w+=3.7){let M=Math.max(0,Math.min(1,(w-p)/(y-p))),E=[x[0]+(g[0]-x[0])*M,x[1]+(g[1]-x[1])*M],C=w<=Math.min(p,y),L=C||p>y?x:E,z=C||p<y?g:E;e.beam([L[0],w,L[1]],[z[0],w,z[1]],.09,10466748)}}let d=[[165,119,183],[211,169,231],[270,227,267],[315,283,315]],m=[a,l];for(let x=0;x<4;x++){let g=h[x],p=h[(x+1)%4],[y,v,_]=d[x];f(g,p,y,v,o[x]),f(p,m,v,_,o[(x+1)%4]),f(m,g,_,y,o[(x+2)%4]),e.surface([[g[0],y,g[1]],[p[0],v,p[1]],[a,_,l]],9412515);let S=Math.min(y,v);for(let b=c;b+35<S;b+=61){let T=Math.min(b+61,S);u(g,p,b,T,.94),u(p,g,b,T,.94)}}for(let x of[h[3],m])e.mesh(new qe(.15,.32,47,8),s,x[0],338.5,x[1]),e.mesh(new qe(.12,.13,5,8),s,x[0],364.5,x[1]);for(let[x,g,p,y]of[[h[3],m,240,298],[h[0],m,242,305],[h[2],m,190,246]])u(x,g,p,y,.9),u(g,x,p,y,.9);e.finish()}function Ay(n,t){let e=Ei(n,"HSBC Main Building, Queen\u2019s Road Central"),i=[[-1102.08,3254.91],[-1039.13,3271.34],[-1053.5,3326.16],[-1116.48,3310.02]].map(([d,m])=>t.p.reduce((x,g)=>Math.hypot(g[0]-d,g[1]-m)<Math.hypot(x[0]-d,x[1]-m)?g:x)),s=Ti(i,0,-1),r=Ti(i,0,1),o=12830920,a=14080729,l=3423810,c=5141117,h=yn(i,.83),u=Ti(h,0,-1),f=Ti(h,0,1);e.mass(yn(i,.92),.02,.65,10789792),e.mass(h,13.2,151,c),e.mass(yn(i,.63),151,166,c),e.mass(yn(i,.53),166,176.4,c);for(let d of[u,f]){for(let m=15;m<151;m+=3.65)e.panel(d,0,m,d.length,.48,.2,10792369),Math.round(m/3.65)%4===0&&e.panel(d,0,m-.87,d.length,.43,.14,l);for(let m=-15;m<=15;m++)e.panel(d,m*d.length/32,82.1,.12,137.5,.16,o)}for(let d of[s,r]){let m=d.length/2,x=m*.62;for(let g of[-x,x]){e.panel(d,g,80.5,4.4,160,5.2,o,-2.6),e.panel(d,g-2.05,81,.44,160,.38,a,2.63),e.panel(d,g+2.05,81,.44,160,.38,a,2.63);for(let p=10;p<158;p+=4.9)e.panel(d,g,p,3.03,2.81,.12,l,2.63),e.panel(d,g,p+1.47,3.32,.33,.56,a,2.67);for(let p=36;p<156;p+=30)e.panel(d,g,p,5.15,1.62,6.95,a,-3)}for(let g of[34,63,93,122,151]){let[p,y]=ke(d,0,2.85),v=ke(d,-x,2.85),_=ke(d,x,2.85);e.beam([v[0],g+7,v[1]],[p,g,y],1.15,a),e.beam([_[0],g+7,_[1]],[p,g,y],1.15,a),e.beam([v[0],g-.6,v[1]],[_[0],g-.6,_[1]],.6,o)}for(let g of[-m*.8,m*.8]){e.panel(d,g,58.1,m*.27,112,3.2,o,-3.4);for(let p=15;p<114;p+=4.1)e.panel(d,g,p,m*.25,.1,.06,l,-.17)}}for(let d of _n(h).filter(m=>m.length<50))for(let m=16;m<146;m+=3.65)e.panel(d,0,m,d.length,.46,.27,o);e.sign(u,0,14.65,10.5,2.08,"#426471","#ffffff",["\u25C6 HSBC"],.28);for(let d of[-8.5,8.5]){let m=ke(s,d,-3),x=ke(s,d,-25);e.beam([m[0],.8,m[1]],[x[0],13,x[1]],2.5,o)}e.finish()}function Ry(n,t){let e=Ei(n,"Court of Final Appeal, Jackson Road"),i=t.p,[s,r]=Gr(i),o=12891811,a=14997438,l=3420976,c=4866364;e.mass(i,$s,12.4,o),e.mass(yn(i,1.018),12.2,13.34,a);let h=Ti(i,-1,0),u=69.5,f=38,d=(M,E,C)=>{let[L,z]=ke({...h,x:s,z:r},M,E);return[L,C,z]},m=d(-u/2,-f/2,13.55),x=d(u/2,-f/2,13.55),g=d(u/2,f/2,13.55),p=d(-u/2,f/2,13.55),y=d(-22,0,18.3),v=d(22,0,18.3);e.surface([m,x,y,x,v,y,x,g,v,g,p,v,p,y,v,p,m,y],c);for(let M of _n(i)){let E=Math.max(2,Math.round(M.length/4.8)),C=M.length/E;for(let L=0;L<E;L++){let z=(L+.5-E/2)*C;Vr(e,M,z,.53,C*.64,3.75,C*.3,a,l),Vr(e,M,z,7,C*.62,2.64,C*.26,a,l);let[O,N]=ke(M,z-C/2,.43);e.mesh(new qe(.34,.42,5.02,12),a,O,9.73,N),e.panel(M,z-C/2,7.23,.91,.23,.88,a),e.panel(M,z-C/2,12.25,.99,.28,.9,a);for(let Y=0;Y<7;Y++)e.panel(M,z+(Y-3)*C/8,7.52,.12,.76,.22,a,.14)}for(let L of[.53,6.72,7.12,8,12.42,13.13])e.panel(M,0,L,M.length+.25,.23,.38,a)}let _={...h,x:s+h.nx*(f/2+.51),z:r+h.nz*(f/2+.51)},[S,b]=ke(_,-11),[T,A]=ke(_,11);e.surface([[S,13.1,b],[T,13.1,A],[_.x,16.9,_.z]],o),e.beam([S,13.1,b],[_.x,16.9,_.z],.44,a),e.beam([T,13.1,A],[_.x,16.9,_.z],.44,a),e.mesh(new qe(5.25,5.55,3.5,24),o,s,18.8,r);for(let M=0;M<16;M++){let E=Math.PI*M/8;e.mesh(new qe(.18,.22,2.51,8),a,s+Math.cos(E)*5.36,19,r+Math.sin(E)*5.36)}let w=e.mesh(new ri(5.35,24,12,0,Math.PI*2,0,Math.PI/2),11114882,s,20.5,r);w.scale.y=1.19,e.mesh(new qe(.6,.84,2.1,12),a,s,27.4,r),e.mesh(new ri(.58,12,8),c,s,28.67,r),e.finish()}function Cy(n,t){let e=Ei(n,"SOGO East Point Centre, Causeway Bay"),i=Ti(t.p,0,1),s=Ti(t.p,1,0),r=15131869,o=12567748,a=[],l=[];e.mass(t.p,$s,77,r);for(let h of _n(t.p)){if(h.length<2)continue;Hr(e,h,34,74.5,3.64,2.6,9343638,[9283252,5469326,5599882,7244190],.91,.75);let u=Math.max(1,Math.round(h.length/2.45));for(let f=8;f<33;f+=2.26)for(let d=0;d<u;d++){let m=((d+.5)/u-.5)*h.length,[x,g]=ke(h,m,.044),[p,y]=ke(h,m-.93,.014),[v,_]=ke(h,m+.93,.014);a.push([p,f,y],[x,f+.83,g],[v,f,_]),l.push([p,f,y],[v,f,_],[x,f-.83,g])}for(let f=0;f<u;f++){let d=((f+.5)/u-.5)*h.length;e.panel(h,d,2.8,Math.max(.2,h.length/u-.16),5.25,.07,f%3===1?6576976:2700088),h.length>10&&(e.panel(h,d,4.81,h.length/u-.24,.11,.12,16773071,.1),e.panel(h,d,3.41,h.length/u-.24,.095,.12,o,.09),e.panel(h,d,2.37,.053,2.04,.13,o,.1),e.panel(h,d-.13,1.65,.07,.84,.2,15386519,.12)),e.panel(h,d,1,Math.max(.2,h.length/u-.3),.67,.09,f%3===1?9604721:6581351,.08)}e.panel(h,0,5.65,h.length+.25,.6,1.6,r),e.panel(h,0,74.7,h.length,1.4,.28,o)}for(let[h,u,f]of[[i,i.length/2-7.2,12.4],[s,-s.length/2+6.3,10.5]])e.panel(h,u,7.85,f+1,4.35,.8,r),e.sign(h,u,7.92,f,3.68,"#e1e0db","#087caf",["SOGO","\u5D07 \u5149"],.84);e.surface(a,15724777),e.surface(l,13750729);let c=25.8;e.panel(i,c,17.4,16.5,17.3,.53,2369844),e.sign(i,c,17.4,16.05,16.8,"#1d4449","#f3d5b4",["SOGO","CAUSEWAY BAY"],.56),e.finish()}function Iy(n,t,e,i){let s=Ei(n,"Argyle Centre, Nathan Road and Argyle Street"),r=3954269,o=11049870,a=13221294;for(let l of[t,e].filter(Boolean)){s.mass(l.p,13.1,l.h,r);for(let c of _n(l.p))if(!(c.length<1.7)){Hr(s,c,13.4,l.h-1.45,3.36,2.06,2370866,[7639706,5601666,5599351,7178897],.91,.9);for(let h of[14,20.8,l.h-.68])s.panel(c,0,h,c.length,.38,.18,7042423)}}for(let l of i){s.mass(l.p,$s,13.2,o);for(let c of _n(l.p)){let h=Math.max(2,Math.round(c.length/3.45));for(let u=0;u<h;u++){let f=((u+.5)/h-.5)*c.length,d=c.length/h*.91;s.panel(c,f,2.1,d,3.77,.06,[6707012,6380099,2506310,3286560][u%4]),s.panel(c,f,3.67,d,.65,.25,[8679486,6908497,4868442,6042679][u%4])}s.panel(c,0,4.32,c.length+.15,.54,1.2,a),(c.nx<-.6||c.nz>.7)&&(s.panel(c,0,8.79,c.length*.84,7.12,.22,4407360),s.sign(c,0,8.83,c.length*.8,6.86,"#cec1ac","#3d3230",["\u65FA \u89D2 \u4E2D \u5FC3","ARGYLE CENTRE"],.25),s.sign(c,0,4.32,c.length*.65,.41,"#654b3c","#ede2cf",["\u65FA\u89D2\u4E2D\u5FC3   ARGYLE CENTRE"],1.22))}}s.finish()}function td(n,t){let e=new Set;function i(h){return t.buildings.find(u=>u.name===h)}function s(h,u,f){return t.buildings.find(d=>{if(!f(d))return!1;let[m,x]=Gr(d.p);return Math.hypot(h-m,u-x)<2.3})}for(let[h,u,f]of[["Tsim Sha Tsui Clock Tower",Sy,!0],["Chungking Mansions",wy,!1],["Bank of China Tower",Ey,!0],["HSBC Main Building",Ay,!0],["The Court of Final Appeal",Ry,!0],["East Point Centre",Cy,!0]]){let d=i(h);d&&(u(n,d),f&&e.add(d))}let r=s(184,1649,h=>h.type==="hotel"&&h.h===40),o=s(181,1618,h=>h.type==="hotel"&&h.h===115);r&&(Ty(n,r,o),e.add(r),o&&e.add(o));let a=s(-48,-1067,h=>h.h===71.5),l=s(-54,-1093,h=>h.h===65),c=[s(-47,-1067,h=>h.h===13),s(-52,-1092,h=>h.h===13)].filter(Boolean);if(a&&c.length){Iy(n,a,l,c);for(let h of[a,l,...c].filter(Boolean))e.add(h)}return e}function ed(n,t){let e=new fe,i=new fe;n.add(e,i);let s=new Pe,r=new oe,o=new kn,a=new F(0,1,0),l=new Map;function c(f,d,m,x,g,p,y,v,_){o.setFromAxisAngle(a,-v),r.compose(new F(d,m,x),o,new F(g,p,y));let S=f.id+":"+Math.floor(x/135);l.has(S)||l.set(S,{root:f,items:[]}),l.get(S).items.push([r.clone(),_])}function h(f,d,m,x){let g=document.createElement("canvas");g.width=1024,g.height=192;let p=g.getContext("2d");p.fillStyle="#d6d1bd",p.fillRect(0,0,1024,192),p.fillStyle="#252924",p.font="bold 60px Arial",p.textAlign="center",p.fillText("CROSS-HARBOUR TUNNEL",512,75,980),p.font="bold 56px sans-serif",p.fillText("\u6D77 \u5E95 \u96A7 \u9053",512,153);let y=new ze(g);y.colorSpace=de;let v=new $t(new Le(9.4,1.76),new _e({map:y}));v.position.set(f,6.5,d),v.rotation.y=-m,i.add(v);for(let _ of[-1,1]){let S=f+_*1.8*Math.cos(m),b=d+_*1.8*Math.sin(m);c(i,S,5.15,b,.92,.74,.13,m,398606);let T=new In;T.moveTo(-.075,.28),T.lineTo(.075,.28),T.lineTo(.075,.01),T.lineTo(.27,.01),T.lineTo(0,-.28),T.lineTo(-.27,.01),T.lineTo(-.075,.01);let A=new $t(new Vs(T),new _e({color:4915077,side:xe}));A.rotation.y=-m,A.position.set(S-.095*Math.sin(m),5.15,b+.095*Math.cos(m)),i.add(A)}}for(let f of t.roads.filter(d=>d.tunnel))for(let d=1;d<f.p.length;d++){let[m,x]=f.p[d-1],[g,p]=f.p[d],y=Math.hypot(g-m,p-x),v=(g-m)/y,_=(p-x)/y,S=Math.atan2(v,-_),b=f.w/2+.43,T=(w,M,E,C,L,z,O,N=e)=>c(N,m+v*E-_*w,M,x+_*E+v*w,C,L,z,S,O),A=Math.max(1,Math.ceil(y/12));for(let w=0;w<A;w++){let M=y/A,E=(w+.5)*M;T(0,.14,E,b*2,.12,M+.12,6314321),T(0,5.76,E,b*2+.6,.36,M+.55,2500391);for(let L of[-1,1]){T(b*L,2.9,E,.27,5.73,M+.6,13219992),T((b-.14)*L,.78,E,.16,1.16,M+.1,7564638),T((b-.25)*L,.42,E,.23,.38,M+.1,3618871),T((b-.29)*L,1.33,E,.08,.12,M+.15,14139261),T((b-.16)*L,3.6,E,.05,4,.045,9142382);for(let z=1.9;z<5.4;z+=.58)T((b-.141)*L,z,E,.02,.015,M+.06,10852480);T((b-.18)*L,5.15,E,.1,.22,M+.15,8616293),T((b-.24)*L,5.27,E,.16,.045,M+.1,16770744),T((b-.24)*L,.93,E,.06,.042,M+.13,4802881),T((b-.55)*L,.21,E,.12,.012,M+.08,16377021),T(L*2.35,5.52,E,.22,.09,M*.46,16772542),T(L*.09,.213,E,.103,.017,M+.08,16773836),w%4===0&&(T((b-.23)*L,2.52,E,.09,1.16,.73,L<0?10961965:1468498),T((b-.29)*L,2.85,E,.04,.28,.47,16774879),T((b-.29)*L,2.39,E,.05,.08,.33,3618355))}T(0,5.49,E,.23,.12,M*.96,15989759)}if(x<1100&&_>0||x>2900&&_<0){h(m-v*20.54,x-_*20.54,S),T(0,6.52,-20,b*2+1.8,1.87,.95,13092022,i);for(let w of[-1,1]){for(let M=0;M>=-20;M-=5)T(w*(b+.43),3.6,M,.9,M===0||M===-20?7.3:5.1,.86,12367782,i);for(let M=0;M<6;M++)T(w*b,1.1,-M*2.5,.4,2.1,2.56,10065290,i)}T(0,6.52,.41,b*2+1.8,1.87,1.28,13092022,i);for(let w=1;w<5;w++)T(0,5.95,-w*5,b*2+1.6,.44,.8,10330009,i)}}let u=new _e;for(let{root:f,items:d}of l.values()){let m=new en(s,u,d.length);d.forEach(([x,g],p)=>{m.setMatrixAt(p,x),m.setColorAt(p,new Ft(g))}),f.add(m)}return(f,d,m,x)=>{let g=!!d?.e.r.tunnel,p=g&&f.z>1119&&f.z<2891;m.visible=!p,e.visible=g||d?.e.r.en==="Cross-Harbour Tunnel"||Math.abs(f.x-1090)<13&&Math.abs(f.z-1092)<50||Math.abs(f.x-1330)<16&&Math.abs(f.z-2917)<50;for(let y of x.cars)y.model.visible=y.e.r.tunnel?e.visible:!p,y.model.position.y=y.e.r.tunnel?.217:.016+(y.lift||0);return g}}var _h=40,Mh=22,Gn=30,Wr=105,Py=21,nd=.135,Ly=[3230819,7702414,12692120,9596264,6583124,13090734,4082501,9721407,12304321],Uy=[3158073,5198683,4538955,3688540,7695191,3358014],Dy=[13209710,14724750,10974038,15844514,9132612,13804930],zy=[2695976,3485740,4470325,1974307,5456182],Ny=[4932932,7233869,5330784,4802638];function bh(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[l,c]=n[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(i=!i)}return i}function id(n,t){let e=new Map;for(let i of n){let[s,r,o,a]=t(i);for(let l=Math.floor(r/Gn);l<=Math.floor(a/Gn);l++)for(let c=Math.floor(s/Gn);c<=Math.floor(o/Gn);c++){let h=c+":"+l;e.has(h)||e.set(h,[]),e.get(h).push(i)}}return e}function sd(n){let t=1/0,e=-1/0,i=1/0,s=-1/0;for(let[r,o]of n)t=Math.min(t,r),e=Math.max(e,r),i=Math.min(i,o),s=Math.max(s,o);return[t,i,e,s]}function rd(n,t){let e=id(t.buildings.filter(A=>A.p?.length>2),A=>sd(A.p)),i=new Map((t.chunks??[]).map(([A,w,M])=>[A+":"+w,M.filter(E=>E.length>0).map(E=>({rings:E,box:sd(E[0])}))]));function s(A,w){return i.size&&!(i.get(Math.floor(A/200)*200+":"+Math.floor(w/200)*200)??[]).some(({rings:C,box:[L,z,O,N]})=>A>=L&&A<=O&&w>=z&&w<=N&&bh(C[0],A,w)&&!C.slice(1).some(Y=>bh(Y,A,w)))?!1:!e.get(Math.floor(A/Gn)+":"+Math.floor(w/Gn))?.some(M=>bh(M.p,A,w))}let r=201347,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,a=A=>A[Math.floor(o()*A.length)],l=[];for(let A of t.roads)if(/^(primary|secondary|tertiary|residential|unclassified|living_street)$/.test(A.kind))for(let w=1;w<A.p.length;w++){let[M,E]=A.p[w-1],[C,L]=A.p[w],z=Math.hypot(C-M,L-E);if(z<9)continue;let O=(C-M)/z,N=(L-E)/z,Y=Math.ceil(z/26);for(let G=0;G<Y;G++){let U=(G+.5)*z/Y;for(let et of[-1,1]){if(o()>(A.name?.83:.62))continue;let tt=et*(A.w/2+.8+o()*.17);l.push({x:M+O*U-N*tt,z:E+N*U+O*tt,dx:O,dz:N,reach:Math.min(8,z/Y*.36),pace:.88+o()*.47,phase:o()*40,size:.88+o()*.18,build:.88+o()*.24,shirt:a(Ly),pants:a(Uy),skin:a(Dy),hair:a(zy),shoes:o()<.23?10921120:3026224,bag:o()<.36?a(Ny):0,sleeves:o()<.49})}}}let c=id(l,A=>[A.x,A.z,A.x,A.z]),h=Array.from({length:Mh},(A,w)=>{let M=w%11*1.09+o()*.24,E=1513.5+M,C=3294.45+M*.15,L=1498.4+M,z=3316.96+M*.08,O=Math.hypot(L-E,z-C);return{...l[w*17],x:(L+E)/2,z:(z+C)/2,dx:(L-E)/O,dz:(z-C)/O,reach:O/2,delay:.55+o()*.95,span:13.3+o()*1.2,south:w<11}}),u=new en(new ri(1,8,6),new Be,(_h+Mh)*Py),f=new en(new ks(1,12),new _e({color:2366488,transparent:!0,opacity:.18,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),_h+Mh);u.count=f.count=0,u.frustumCulled=f.frustumCulled=!1,u.instanceMatrix.setUsage(ch),f.instanceMatrix.setUsage(ch),n.add(u,f);let d=new me,m=new me,x=new oe,g=new Ft,p=[],y=1/0,v=1/0,_=0;function S(A,w,M,E,C,L,z,O=0){m.position.set(A,w,M),m.scale.set(E,C,L),m.rotation.set(O,0,0),m.updateMatrix(),u.setMatrixAt(_,x.multiplyMatrices(d.matrix,m.matrix)),u.setColorAt(_++,g.setHex(z))}function b(A,w,M,E,C,L,z){let O=w-Math.cos(z)*E,N=M-Math.sin(z)*E;return S(A,(w+O)/2,(M+N)/2,C,E*.61,C*.91,L,z),[O,N]}function T(A,w){let M=[];for(let E=Math.floor((A-Wr)/Gn);E<=Math.floor((A+Wr)/Gn);E++)for(let C=Math.floor((w-Wr)/Gn);C<=Math.floor((w+Wr)/Gn);C++)for(let L of c.get(E+":"+C)??[]){let z=(L.x-A)**2+(L.z-w)**2;z<Wr**2&&M.push({route:L,d:z})}M.sort((E,C)=>E.d-C.d),p=[];for(let{route:E}of M){if(p.length===_h)break;if(E.valid===void 0){E.valid=!0;for(let C of[-1,-.5,0,.5,1]){let L=E.x+E.dx*E.reach*C,z=E.z+E.dz*E.reach*C;if(!s(L,z)||!s(L-E.dz*.22,z+E.dx*.22)||!s(L+E.dz*.22,z-E.dx*.22)){E.valid=!1;break}}}E.valid&&!p.some(C=>(C.x-E.x)**2+(C.z-E.z)**2<22)&&p.push(E)}Math.hypot(A-1508,w-3307)<125&&p.push(...h)}return(A,w,M)=>{(A-y)**2+(w-v)**2>13**2&&(T(A,w),y=A,v=w),_=0;for(let E=0;E<p.length;E++){let C=p[E],L=(M*C.pace+C.phase)%(C.reach*4),z=C.span?Math.min(1,Math.max(0,(M%32-C.delay)/C.span)):null,O=C.span?Math.floor(M/32)%2===0===C.south:L<C.reach*2,N=C.span?(2*z-1)*C.reach*(O?1:-1):O?L-C.reach:C.reach*3-L,Y=C.span?z*Math.PI*38:(M*C.pace+C.phase)*5.1,G=Math.sin(Y),U=-.008+Math.abs(G)*.026,et=C.x+C.dx*N,tt=C.z+C.dz*N,K=C.span?nd*Math.max(0,1-Math.min(z,1-z)*17):nd;d.position.set(et,K+U,tt),d.rotation.y=Math.atan2(C.dx,C.dz)+(O?0:Math.PI),d.scale.set(C.size*C.build,C.size,C.size),d.updateMatrix(),S(0,1.28,0,.205,.294,.108,C.shirt,.024),S(0,.991,0,.161,.133,.092,C.pants),S(0,1.51,.005,.058,.083,.052,C.skin),S(0,1.66,.014,.093,.128,.084,C.skin),S(0,1.705,-.011,.095,.101,.091,C.hair),S(0,1.65,.085,.023,.026,.02,C.skin);for(let mt of[-1,1]){let Z=G*mt,[$,dt]=b(mt*.085,.965,0,.415,.074,C.pants,Z*.52),at=Math.max(0,Z),[bt,ot]=b(mt*.085,$,dt,.442,.054,C.pants,Z*.37+at*.47);S(mt*.085,Math.max(.047,bt-.053),ot+.052,.056,.048,.117,C.shoes,Z*.15);let[lt,ut]=b(mt*.205,1.417,0,.251,.057,C.shirt,-Z*.47),[H,it]=b(mt*.22,lt,ut,.249,.041,C.sleeves?C.shirt:C.skin,-Z*.41-.17);S(mt*.221,H-.024,it,.038,.052,.034,C.skin,-Z*.34)}if(C.bag){S(0,1.253,-.132,.142,.208,.095,C.bag,.048);for(let mt of[-1,1])S(mt*.128,1.347,.088,.022,.136,.019,C.bag,.18)}m.position.set(et,K+.009,tt),m.scale.set(.35,.26,1),m.rotation.set(-Math.PI/2,0,0),m.updateMatrix(),f.setMatrixAt(E,m.matrix)}u.count=_,f.count=p.length,u.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}}var cn=Uint8Array,Ks=Uint16Array,Fy=Int32Array,od=new cn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ad=new cn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Oy=new cn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ld=function(n,t){for(var e=new Ks(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Fy(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},cd=ld(od,2),hd=cd.b,By=cd.r;hd[28]=258,By[258]=28;var ud=ld(ad,0),ky=ud.b,OM=ud.r,Th=new Ks(32768);for(ce=0;ce<32768;++ce)ai=(ce&43690)>>1|(ce&21845)<<1,ai=(ai&52428)>>2|(ai&13107)<<2,ai=(ai&61680)>>4|(ai&3855)<<4,Th[ce]=((ai&65280)>>8|(ai&255)<<8)>>1;var ai,ce,Xr=(function(n,t,e){for(var i=n.length,s=0,r=new Ks(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new Ks(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Ks(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Th[u]>>l]=c}else for(a=new Ks(i),s=0;s<i;++s)n[s]&&(a[s]=Th[o[n[s]-1]++]>>15-n[s]);return a}),Yr=new cn(288);for(ce=0;ce<144;++ce)Yr[ce]=8;var ce;for(ce=144;ce<256;++ce)Yr[ce]=9;var ce;for(ce=256;ce<280;++ce)Yr[ce]=7;var ce;for(ce=280;ce<288;++ce)Yr[ce]=8;var ce,fd=new cn(32);for(ce=0;ce<32;++ce)fd[ce]=5;var ce;var Hy=Xr(Yr,9,1);var Vy=Xr(fd,5,1),Sh=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Ln=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},wh=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Gy=function(n){return(n+7)/8|0},dd=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new cn(n.subarray(t,e))};var Wy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Mn=function(n,t,e){var i=new Error(t||Wy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Mn),!e)throw i;return i},Xy=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,m=t.d,x=t.m,g=t.n;if(!s||h&&!d)return a?new cn(0):e.subarray(0,t.b||0);a&&(e=new cn(s*3));var p=function(ut){var H=e.length;if(ut>H){var it=new cn(Math.max(H*2,ut));it.set(e),e=it}};do{if(!d){h=Ln(n,u,1);var y=Ln(n,u+1,3);if(u+=3,y)if(y==1)d=Hy,m=Vy,x=9,g=5;else if(y==2){var b=Ln(n,u,31)+257,T=Ln(n,u+10,15)+4,A=b+Ln(n,u+5,31)+1;u+=14;for(var w=new cn(A),M=new cn(19),E=0;E<T;++E)M[Oy[E]]=Ln(n,u+E*3,7);u+=T*3;for(var C=Sh(M),L=(1<<C)-1,z=Xr(M,C,1),E=0;E<A;){var O=z[Ln(n,u,L)];u+=O&15;var v=O>>4;if(v<16)w[E++]=v;else{var N=0,Y=0;for(v==16?(Y=3+Ln(n,u,3),u+=2,N=w[E-1]):v==17?(Y=3+Ln(n,u,7),u+=3):v==18&&(Y=11+Ln(n,u,127),u+=7);Y--;)w[E++]=N}}var G=w.subarray(0,b),U=w.subarray(b);x=Sh(G),g=Sh(U),d=Xr(G,x,1),m=Xr(U,g,1)}else Mn(1);else{var v=Gy(u)+4,_=n[v-4]|n[v-3]<<8,S=v+_;if(S>s){l&&Mn(0);break}c&&p(f+_),e.set(n.subarray(v,Math.min(S,v+e.length-f)),f),t.b=f+=_,t.p=u=S*8,t.f=h;continue}if(u>o){l&&Mn(0);break}}c&&p(f+131072);for(var et=(1<<x)-1,tt=(1<<g)-1,K=u;;K=u){var N=d[wh(n,u)&et],mt=N>>4;if(u+=N&15,u>o){l&&Mn(0);break}if(N||Mn(2),mt<256)e[f++]=mt;else if(mt==256){K=u,d=null;break}else{var Z=mt-254;if(mt>264){var E=mt-257,$=od[E];Z=Ln(n,u,(1<<$)-1)+hd[E],u+=$}var dt=m[wh(n,u)&tt],at=dt>>4;dt||Mn(3),u+=dt&15;var U=ky[at];if(at>3){var $=ad[at];U+=wh(n,u)&(1<<$)-1,u+=$}if(u>o){l&&Mn(0);break}c&&p(f+131072);var bt=f+Z;if(f<U){var ot=r-U,lt=Math.min(U,bt);for(ot+f<0&&Mn(3);f<lt;++f)e[f]=i[ot+f]}for(;f<bt;++f)e[f]=e[f-U]}}t.l=d,t.p=K,t.b=f,t.f=h,d&&(h=1,t.m=x,t.d=m,t.n=g)}while(!h&&(c||f<e.length));return f!=e.length&&a?dd(e,0,f):e.subarray(0,f)};var Yy=new cn(0);var qy=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Mn(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},Zy=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function pd(n,t){var e=qy(n),i=n.length-e-8,s=Zy(n);return(i<0||s>i*1032)&&Mn(6,"invalid gzip data"),Xy(n.subarray(e,-8),{i:2},t&&t.out||new cn(s),t&&t.dictionary)}var Eh=typeof TextDecoder<"u"&&new TextDecoder,$y=0;try{Eh.decode(Yy,{stream:!0}),$y=1}catch{}var Ky=function(n){for(var t="",e=0;;){var i=n[e++],s=(i>127)+(i>223)+(i>239);if(e+s>n.length)return{s:t,r:dd(n,e-1)};s?s==3?(i=((i&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?t+=String.fromCharCode((i&31)<<6|n[e++]&63):t+=String.fromCharCode((i&15)<<12|(n[e++]&63)<<6|n[e++]&63):t+=String.fromCharCode(i)}};function md(n,t){if(t){for(var e="",i=0;i<n.length;i+=16384)e+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return e}else{if(Eh)return Eh.decode(n);var s=Ky(n),r=s.s,e=s.r;return e.length&&Mn(8),r}}var Gt=256,hn=5,li=8;var Jy=[{tiles:[1,2,3],floor:3.08,bay:2.55,tones:[15126698,14602924,14797497,13947314,14141867],relief:"air"},{tiles:[4,5,6],floor:3.28,bay:2.38,tones:[15722190,13885396,14343377,15193540,13162191],relief:"air"},{tiles:[7,8,9],floor:3.16,bay:3.13,tones:[15063225,13950154,15124145,15065035],relief:"balcony"},{tiles:[10,11],floor:3.5,bay:3.35,tones:[14405312,13816782,14009774,14933199],relief:"sill"},{tiles:[12,13,14],floor:3.82,bay:2.15,tones:[11721959,10007494,11978695,12638944,11847352],relief:"glass"},{tiles:[15,16,17],floor:3.58,bay:3.68,tones:[14929077,13419192,14081227,14931647],relief:"sill"}],Ch=[["\u8336\u9910\u5EF3","CHA CHAAN TENG","#b92b23","#ffe6a4"],["\u7965\u8A18\u8ECA\u4ED4\u9EB5","CHEUNG KEE NOODLES","#e8ba52","#362e28"],["\u6C38\u767C\u51B0\u5BA4","WING FAT CAFE","#155c58","#fff3c9"],["\u9F8D\u57CE\u85E5\u623F","LUNG SHING DISPENSARY","#f1e6cf","#b31320"],["\u91D1\u8A18\u71D2\u5473","KAM KEE ROAST MEAT","#ae2821","#ffe292"],["\u7F8E\u9E97\u90FD\u9418\u9336","MIRADOR WATCH CO.","#184c56","#f3d998"],["\u9999\u6E2F\u8336\u838A","HONG KONG TEA CO.","#733f31","#f0d99f"],["\u661F\u5149\u773C\u93E1","STAR OPTICAL","#284d77","#f5ead2"],["\u767E\u6A02\u9905\u5BB6","PARK BAKERY","#b88d3c","#333320"],["\u73CD\u73E0\u5976\u8336","PEARL MILK TEA","#7f4466","#ffe5de"],["\u5FB7\u660C\u767E\u8CA8","TAK CHEONG STORE","#ede5d0","#8a362b"],["\u5229\u5B89\u627E\u63DB","LI ON EXCHANGE","#15745e","#fff0a0"],["\u9806\u8208\u91D1\u884C","SHUN HING JEWELLERY","#7f2028","#ffdf83"],["\u5EE3\u6771\u9053","CANTON ROAD","#1e514e","#e6ede0"],["\u5C16\u6C99\u5480","TSIM SHA TSUI","#702530","#f6d886"],["\u88D5\u83EF\u570B\u8CA8","YUE HWA EMPORIUM","#ce9a40","#713020"]];function Js(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Ct(n,t,e,i,s,r){n.fillStyle=t,n.fillRect(e,i,s,r)}function Ah(n,t,e,i,s,r,o,a,l){for(let c=0;c<e;c++)Ct(n,i[c%i.length],s+t()*o,r+t()*a,t()*l+1,t()*l+1)}function jy(n,t,e,i,s,r,o,a){let l=n.createLinearGradient(e,i,e+s*.35,i+r);if(o?(l.addColorStop(0,"#caac72"),l.addColorStop(.56,"#e4d4a6"),l.addColorStop(1,"#8c8066")):a?(l.addColorStop(0,"#80a4ae"),l.addColorStop(.26,"#608596"),l.addColorStop(.61,"#55768a"),l.addColorStop(1,"#294553")):(l.addColorStop(0,"#719095"),l.addColorStop(.4,"#4a6367"),l.addColorStop(1,"#283d40")),Ct(n,l,e,i,s,r),n.save(),n.beginPath(),n.rect(e,i,s,r),n.clip(),n.fillStyle="rgba(199,226,226,0.14)",n.beginPath(),n.moveTo(e,i+r*.13),n.lineTo(e+s,i-r*.08),n.lineTo(e+s,i+r*.32),n.lineTo(e,i+r*.47),n.fill(),!a&&t()>.38){Ct(n,"rgba(223,217,190,.33)",e+s*.65,i,s*.35,r);for(let c=e+s*.66;c<e+s;c+=6)Ct(n,"#ddd6bc42",c,i,1,r)}if(a&&t()>.35)for(let c=i+r*.5;c<i+r*.87;c+=5)Ct(n,"#d7d9c339",e,c,s,1);n.restore()}function gd(n,t,e,i,s){Ct(n,"#242c2a65",t+5,e+6,i,s),Ct(n,"#a9ac9e",t,e,i,s),Ct(n,"#d7d5c5",t,e,i,s*.19),Ct(n,"#76796e",t+i*.08,e+s*.21,i*.59,s*.7),n.beginPath(),n.arc(t+i*.38,e+s*.56,s*.29,0,Math.PI*2),n.fillStyle="#424947",n.fill();for(let r=e+s*.21;r<e+s*.9;r+=Math.max(2,s/10))Ct(n,"#adb1a2",t+i*.07,r,i*.61,1);Ct(n,"#8e3e28",t+i*.79,e+s*.31,i*.11,s*.08),Ct(n,"#cbcbbd",t+i*.78,e+s*.43,i*.13,s*.31)}function Qy(n,t,e){let i=t>=12&&t<=14,s=t>=4&&t<=6,r=t>=7&&t<=9,o=t>=15,a=t>=10;if(Ct(n,i?"#829aa3":"#e8e3d8",0,0,Gt,Gt),!i){let d=n.createLinearGradient(0,0,70,255);if(d.addColorStop(0,"#605d531e"),d.addColorStop(.21,"#f6f0d41e"),d.addColorStop(1,"#87817329"),Ct(n,d,0,0,Gt,Gt),s||o){let m=o?42:14;for(let x=0;x<Gt;x+=m){Ct(n,"#665f543d",0,x,Gt,1.1);for(let g=o&&Math.round(x/m)%2?m:0;g<Gt;g+=o?m*2:m)Ct(n,"#6f675836",g,x,1.1,m)}}for(let m=0;m<22;m++)Ct(n,m%3===0?"#594f432c":"#594f4315",e()*252,e()*65,.8+e()*4,18+e()*143);Ah(n,e,350,["#1d23140f","#fff9e527","#382d2616"],0,0,256,256,3)}let l=i?8:r?26:a?21:44,c=i?7:41,h=i?240:r?205:a?215:166,u=i?215:r?178:a?171:132;Ct(n,"#28313391",l-6,c-6,h+12,u+13),Ct(n,"#3c4141",l-2,c-2,h+4,u+4),Ct(n,i?"#a6bcc2":"#b0ad9e",l,c,h,u);let f=r||i?2:3;for(let d=0;d<f;d++){let m=h/f,x=l+d*m+3;jy(n,e,x,c+4,m-6,u-8,e()<(t%3===1?.19:.07),i),!i&&!r&&(Ct(n,"#a4a69e",x,c+u*.34,m-6,3),Ct(n,"#444c4a",x+m*.68,c+u*.58,2,7))}if(Ct(n,i?"#8098a1":"#f0ede2",l-8,c+u+1,h+18,i?2:6),Ct(n,"#3b403f85",l-4,c+u+7,h+13,4),i)Ct(n,"#3a4850",0,224,Gt,25),Ct(n,"#778a91",0,228,Gt,3),Ct(n,"#a8b7bc",0,250,Gt,3),Ct(n,"#ced9d9",2,0,3,Gt),t===14&&Ct(n,"#bac7bf",126,0,5,Gt);else if(r){Ct(n,"#3d454648",17,160,225,65);for(let d=18;d<=243;d+=13)Ct(n,"#484f4a",d,166,2.5,60);Ct(n,"#363d3a",16,159,226,5),Ct(n,"#e1ddd2",15,224,229,9),t===8&&Ct(n,"#a3ac9eb3",132,173,49,49)}else if((!a||t===17)&&(t%3!==1&&gd(n,140,190,72,44),Ct(n,"#5f605970",t%2?19:230,0,3,Gt),Ct(n,"#8b8d84",t%2?17:228,0,2,Gt),t===3||t===5)){Ct(n,"#4f5251",l+5,c+u*.55,h-9,3);for(let d=l+9;d<l+h;d+=15)Ct(n,"#555952",d,c+10,2,u-12)}i||(Ct(n,"#6f6d6152",0,7,Gt,4),Ct(n,"#f9f4e8b0",0,10,Gt,3),o&&Ct(n,"#9c9588",0,15,Gt,11))}function t_(n,t,e){let i=["#5e422e","#555d4f","#6c312e","#395258","#777468","#624a36"][t%6];if(Ct(n,i,0,0,256,256),Ct(n,"#b8a38b",4,3,248,250),Ct(n,"#382d25",11,19,235,230),t===23){Ct(n,"#8d8f87",22,36,211,199);for(let s=40;s<235;s+=6)Ct(n,"#555950",22,s,211,1),Ct(n,"#a5a69b",22,s+1,211,1);Ct(n,"#4d4b41",22,227,211,8)}else{Ct(n,"#58422e",23,36,211,187);let s=n.createLinearGradient(0,35,0,232);s.addColorStop(0,"#d0b887"),s.addColorStop(.14,"#9c8051"),s.addColorStop(.5,"#4a452e"),s.addColorStop(1,"#39382e"),Ct(n,s,25,38,207,179);for(let r=30;r<218;r+=37)Ct(n,"#ffdb99",r,46,22,4),Ct(n,"#eecb8e76",r-3,44,29,8);for(let r=105;r<215;r+=32){Ct(n,"#443729",30,r,198,8);for(let o=34;o<224;o+=9+e()*12){let a=9+e()*16;Ct(n,["#b85f37","#bfaa71","#adb08d","#8a9c6e","#d1c3a1"][Math.floor(e()*5)],o,r-a,5+e()*7,a)}}Ct(n,"#295c5e37",25,36,207,188),Ct(n,"#d2ded523",30,43,193,14);for(let r=23;r<240;r+=69)Ct(n,"#352f28",r,38,5,187),Ct(n,"#ad9f80",r+4,38,2,187);Ct(n,"#b4aca0",20,223,219,4),Ct(n,"#6f6860",13,233,232,7)}Ct(n,i,10,16,235,15)}function e_(n,t,e){let[i,s,r,o]=Ch[t];Ct(n,r,0,0,256,256);let a=n.createLinearGradient(0,0,0,256);a.addColorStop(0,"#fff1d236"),a.addColorStop(.53,"#fff1d207"),a.addColorStop(1,"#231c1b49"),Ct(n,a,0,0,256,256),n.strokeStyle=o,n.lineWidth=2.2,n.strokeRect(5,7,246,242),n.globalAlpha=.43,n.strokeRect(10,14,236,228),n.globalAlpha=1,n.textAlign="center",n.textBaseline="middle",n.fillStyle=o;let l='"Noto Sans CJK HK", "Noto Sans CJK TC", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';if(n.shadowColor="#24161680",n.shadowOffsetY=3,e){n.font="bold 88px "+l;let c=[...i];for(let h=0;h<c.length;h++){let u=22+(h+.5)*182/c.length;n.save(),n.translate(128,u),n.scale(1.5,Math.min(.57,2.05/c.length)),n.fillText(c[h],0,0),n.restore()}n.font="bold 18px Arial, sans-serif",n.fillText(s,128,227,209)}else n.save(),n.translate(128,100),n.scale(1,2.55),n.font="bold "+Math.floor(220/i.length)+"px "+l,n.fillText(i,0,0,224),n.restore(),n.save(),n.translate(128,198),n.scale(1,1.72),n.font="bold 20px Arial, sans-serif",n.fillText(s,0,0,222),n.restore()}function n_(){let n=document.createElement("canvas");n.width=n.height=Gt*li;let t=n.getContext("2d"),e=document.createElement("canvas");e.width=e.height=Gt;let i=e.getContext("2d"),s=Js(95817);for(let o=0;o<li*li;o++){if(i.clearRect(0,0,Gt,Gt),o===0)Ct(i,"#fff",0,0,Gt,Gt);else if(o<=17)Qy(i,o,s);else if(o<=23)t_(i,o,s);else if(o===24)Ct(i,"#9f9b8e",0,0,Gt,Gt),Ah(i,s,1500,["#716f6540","#c7c0ad55","#514c3c32"],0,0,256,256,5),Ct(i,"#66655a5f",1,0,2,Gt),Ct(i,"#66655a5f",0,1,Gt,2);else if(o===25)Ct(i,"#c7c6b7",0,0,Gt,Gt),gd(i,3,1,249,246);else if(o===26||o===27){Ct(i,o===26?"#c8c3ae":"#758981",0,0,Gt,Gt),Ah(i,s,500,["#6e665234","#c6c1a54b","#6f6c4d3d"],0,0,256,256,4);for(let h=0;h<Gt;h+=42)Ct(i,"#6c64564e",0,h,Gt,1.5)}else if(o===28||o===29){for(let h=0;h<Gt;h+=32)Ct(i,h%64?"#e8dbc0":o===28?"#a92f28":"#2d786f",h,0,32,Gt);Ct(i,"#39332552",0,215,Gt,41)}else if(o===30||o===31){Ct(i,o===30?"#426466":"#b7b4aa",0,0,Gt,Gt);for(let h=4;h<Gt;h+=13)Ct(i,"#1c232642",h,0,2,Gt),Ct(i,"#e4e6d730",h+2,0,2,Gt)}else e_(i,(o-32)%Ch.length,o>=48);let a=o%li*Gt,l=Math.floor(o/li)*Gt,c=Gt-2*hn;t.drawImage(e,a+hn,l+hn,c,c),t.drawImage(e,0,0,1,Gt,a,l+hn,hn,c),t.drawImage(e,Gt-1,0,1,Gt,a+Gt-hn,l+hn,hn,c),t.drawImage(e,0,0,Gt,1,a,l,Gt,hn),t.drawImage(e,0,Gt-1,Gt,1,a,l+Gt-hn,Gt,hn)}let r=new ze(n);return r.flipY=!1,r.colorSpace=de,r.anisotropy=4,r}function i_(){let n=new Be({map:n_(),vertexColors:!0}),t=Gt*li;return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      vec2 tileOrigin = vec2(mod(cell, ${li}.0), floor(cell / ${li}.0)) / ${li}.0;
      vec2 localUv = vec2(vMapUv.x, -vMapUv.y);
      vec2 derivativesX = dFdx(localUv);
      vec2 derivativesY = dFdy(localUv);
      float tileScale = ${Gt-hn*2}.0 / ${t}.0;
      vec2 atlasUv = tileOrigin + ${hn}.0 / ${t}.0 + fract(localUv + vec2(0.0, 0.00001)) * tileScale;
      vec4 facadeSample = textureGrad(map, atlasUv, derivativesX * tileScale, derivativesY * tileScale);
      if (cell >= 1.0 && cell <= 17.0) {
        facadeSample.rgb *= 0.84 + variation * 0.24;
        float reflection = smoothstep(0.07, 0.42, normalize(vViewPosition).y * -1.0);
        if(cell>=12.0&&cell<=14.0)facadeSample.rgb=mix(facadeSample.rgb,vec3(.66,.82,.96),.34*reflection);
      }
      diffuseColor *= facadeSample;
    `).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if (cell >= 32.0) totalEmissiveRadiance += 0.155 * facadeSample.rgb;
      if (cell >= 18.0 && cell <= 22.0) totalEmissiveRadiance += 0.125 * facadeSample.rgb;`)},n}var Rh=class{constructor(t,e){this.x=t,this.z=e,this.positions=[],this.normals=[],this.uv=[],this.colors=[],this.tiles=[],this.indices=[],this.color=new Ft,this.colorCache=new Map}face(t,e,i,s,r,o=!1){let[a,l,c]=t,h=l[0]-a[0],u=l[1]-a[1],f=l[2]-a[2],d=c[0]-a[0],m=c[1]-a[1],x=c[2]-a[2],g=u*x-f*m,p=f*d-h*x,y=h*m-u*d,v=Math.hypot(g,p,y);if(v<1e-4)return;let _=this.colorCache.get(i);_||(this.color.setHex(i),_=[Math.round(this.color.r*255),Math.round(this.color.g*255),Math.round(this.color.b*255)],this.colorCache.set(i,_));let S=this.tiles.length;for(let b=0;b<t.length;b++){let[T,A,w]=t[b];this.positions.push(T-this.x,A,w-this.z),this.normals.push(Math.round(g/v*127),Math.round(p/v*127),Math.round(y/v*127)),o?this.uv.push(T/4,w/4):this.uv.push(b===1||b===2?s:0,b>=2?r:0),this.colors.push(_[0],_[1],_[2]),this.tiles.push(e)}this.indices.push(S,S+1,S+2),t.length===4&&this.indices.push(S,S+2,S+3)}mesh(t){let e=new ne;e.setAttribute("position",new Wt(this.positions,3)),e.setAttribute("normal",new Os(this.normals,3,!0)),e.setAttribute("uv",new Wt(this.uv,2)),e.setAttribute("color",new Yi(this.colors,3,!0)),e.setAttribute("tileId",new Yi(this.tiles,1)),e.setIndex(this.indices),e.computeBoundingSphere();let i=new $t(e,t);return i.position.set(this.x,0,this.z),i.castShadow=!0,i.receiveShadow=!0,i}};function xd(n,t){let e=Math.hypot(t[0]-n[0],t[1]-n[1]),i=(t[0]-n[0])/e,s=(t[1]-n[1])/e;return{length:e,point:(r,o,a=0)=>[n[0]+i*r-s*a,o,n[1]+s*r+i*a],nx:-s,nz:i}}function ns(n,t,e,i,s,r,o,a,l=16777215,c=1,h=1){n.face([t.point(e,s,o),t.point(i,s,o),t.point(i,r,o),t.point(e,r,o)],a,l,c,h)}function un(n,t,e,i,s,r,o,a,l,c,h=0,u=1,f=!1){let d=t.point(e,s,o),m=t.point(i,s,o),x=t.point(i,s,a),g=t.point(e,s,a),p=t.point(e,r,o),y=t.point(i,r,o),v=t.point(i,r,a),_=t.point(e,r,a);n.face([g,x,v,_],l,c,u,1),n.face([p,_,v,y],h,c,u,1),n.face([g,d,p,_],h,c,1,1),n.face([m,x,v,y],h,c,1,1),n.face([d,m,x,g],h,c,1,1),f&&n.face([m,d,p,y],l,c,u,1)}function s_(n){let e=new Map;for(let i of n){let s=i.p||[],r=Math.max(2,Number(i.w)||6);for(let o=1;o<s.length;o++){let[a,l]=s[o-1],[c,h]=s[o],u=c-a,f=h-l,d=u*u+f*f;if(d<.04)continue;let m={ax:a,az:l,dx:u,dz:f,lengthSq:d,width:r},x=27+r/2;for(let g=Math.floor((Math.min(a,c)-x)/55);g<=Math.floor((Math.max(a,c)+x)/55);g++)for(let p=Math.floor((Math.min(l,h)-x)/55);p<=Math.floor((Math.max(l,h)+x)/55);p++){let y=`${g},${p}`;e.has(y)||e.set(y,[]),e.get(y).push(m)}}}return i=>{let[s,,r]=i.point(i.length/2,0),o,a=30,l=e.get(`${Math.floor(s/55)},${Math.floor(r/55)}`)||[];for(let c of l){let h=Math.max(0,Math.min(1,((s-c.ax)*c.dx+(r-c.az)*c.dz)/c.lengthSq)),u=c.ax+c.dx*h-s,f=c.az+c.dz*h-r,d=Math.hypot(u,f),m=(u*i.nx+f*i.nz)/Math.max(.01,d);if(m<.35||d<c.width*.24)continue;let x=d-c.width*.5,g=x+5*(1-m);g<a&&(a=g,o={clearance:x,width:c.width})}return o}}function r_(n,t,e,i,s,r,o){let a=Math.max(1,Math.min(12,Math.round(t.length/(r?5.8:4.6)))),l=t.length/a;for(let c=0;c<a;c++){let h=c*l,u=h+l,f=Math.min(.38,l*.08),d=Math.floor(i()*Ch.length),m=18+Math.floor(i()*6),x=Js(Math.floor(i()*4294967296));if(!o){ns(n,t,h,u,.05,e,0,m),ns(n,t,h+f,u-f,e*.69,e*.94,.105,32+d);continue}if(s>1.6&&x()<.42){let g=x()<.5?28:29;n.face([t.point(h+f,e*.65,.03),t.point(h+f,e*.57,1.18),t.point(u-f,e*.57,1.18),t.point(u-f,e*.65,.03)],g,16777215,1,1),ns(n,t,h+f,u-f,e*.53,e*.57,1.18,g)}if(x()>.52&&un(n,t,h+.04,h+f,.03,e*.7,0,.12,0,12626573),x()<.32&&s>1.6&&l>3.3){let g=Math.max(4.15,e*.89),p=2.7+x()*1.5,y=h+l*.72,v=Math.min(s+1.2,2.2+x()*1.4);un(n,t,y-.06,y+.06,g+p-.32,g+p-.19,0,v,0,5855055),un(n,t,y-.04,y+.04,g+.24,g+.31,0,v,0,7433314),un(n,{point:(S,b,T=0)=>t.point(y-T,b,S)},.58,v,g,g+p,-.085,.085,48+d,16246737,0,1,!0)}}}function o_(n,t,e,i,s,r,o,a,l){if(o==="glass"||t.length<3.2)return;let c=t.length/r;for(let h=0;h<Math.min(i,3);h++){let u=e+h*s;for(let f=0;f<Math.min(r,14);f++){let d=(f+.5)*c;if(o==="balcony"){if(h>1||l()<.24)continue;un(n,t,d-c*.43,d+c*.43,u+s*.087,u+s*.14,0,.53,0,a),un(n,t,d-c*.43,d+c*.43,u+s*.36,u+s*.383,.49,.54,0,5725012);for(let m=0;m<3;m++){let x=d+(m-1)*c*.4;ns(n,t,x-.016,x+.016,u+s*.14,u+s*.36,.535,0,5462355)}}else{if(o==="air"&&l()<.46){let m=d+c*.19;un(n,t,m-c*.14,m+c*.14,u+s*.087,u+s*.252,.035,.25,25,15196882)}if(h<3&&l()<.37){let m=o==="sill"?.17:.3;un(n,t,d-c*.36,d+c*.36,u+s*m,u+s*(m+.023),0,.13,0,a)}}}}}function vd(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=n[i][0]*n[e][1]-n[e][0]*n[i][1];return t/2}function a_(n,t,e,i,s,r,o,a,l){let c=[13155250,11709855,12499370,11975344][Math.floor(o()*4)];if(!l){let v=Bn.triangulateShape(t.map(_=>new vt(_[0],_[1])),[]);for(let _ of v){let S=_.map(b=>t[b]);vd(S)>0&&S.reverse(),n.face(S.map(([b,T])=>[b,i,T]),24,c,1,1,!0)}return}if(i<5||s<27)return;let h=a.relief==="glass"?.46:.54;for(let v of r)v.length<.6||un(n,v,0,v.length,i-.13,i+h,-.19,.095,0,c);let[u,f]=e,d=!1,m=1/0;for(let v=0,_=t.length-1;v<t.length;_=v++){let[S,b]=t[_],[T,A]=t[v];b>f!=A>f&&u<S+(T-S)*(f-b)/(A-b)&&(d=!d);let w=T-S,M=A-b,E=Math.max(0,Math.min(1,((u-S)*w+(f-b)*M)/(w*w+M*M)));m=Math.min(m,Math.hypot(S+E*w-u,b+E*M-f))}if(!d||m<2.6)return;let x=Math.min(5.7,m*.8),g=Math.min(4.25,m*.65),p=xd([u-x/2,f-g/2],[u+x/2,f-g/2]),y=1.8+o()*1.4;un(n,p,0,x,i,i+y,0,g,o()>.72?27:26,12040364,26,1,!0),un(n,p,-.08,x+.08,i+y-.02,i+y+.13,-.09,g+.09,0,12632760,24,1,!0),m>5&&(un(n,p,.23,x*.58,i,i+1.08,-1.7,-.42,31,12961470,31,1,!0),un(n,p,x*.66,x*.94,i,i+.86,-1.55,-.44,31,11843502,31,1,!0))}function l_(n,t){let e=[];for(let _ of n.p||[])_.every(Number.isFinite)&&(!e.length||Math.hypot(_[0]-e.at(-1)[0],_[1]-e.at(-1)[1])>.03)&&e.push(_);if(e.length>2&&Math.hypot(e[0][0]-e.at(-1)[0],e[0][1]-e.at(-1)[1])<.03&&e.pop(),e.length<3)return;let i=vd(e);if(Math.abs(i)<.5)return;i>0&&e.reverse();let s=[0,0];for(let[_,S]of e)s[0]+=_/e.length,s[1]+=S/e.length;let[r,o]=s,a=Math.max(1.65,Math.min(410,Number(n.h)||12)),l=(Math.imul(Math.round(r*10),19349663)^Math.imul(Math.round(o*10),83492791))>>>0,c=Js(l),h=`${n.type||""} ${n.name||""}`.toLowerCase(),u=/retail|commercial|shop|shopping|mall|market|arcade|plaza|centre|center|商場|中心/.test(h),f=/temple|museum|theatre|theater|cathedral|church|mosque|school|mtr|文化|博物館|清真寺|學校/.test(h),d=/apartment|residential|dwellings|house|mansion|court|garden|花園|大廈/.test(h)&&!u,m=!f&&(a>120||!d&&(a>88||/office|tower|hotel|酒店|寫字樓/.test(h)||a>49&&u&&c()<.76)),x=Jy[m?4:f?5:u&&Math.abs(i)>270?3:Math.floor(c()*3)],g=x.tones[Math.floor(c()*x.tones.length)],p=Math.min(a*.71,a<8?3.3:m||u?5.3:4),y=Math.max(1,Math.round((a-p)/x.floor)),v=e.map((_,S)=>{let b=xd(_,e[(S+1)%e.length]),T=b.length>=3?t(b):void 0,A=T&&T.clearance<11.5&&T.clearance>-.7&&p>2.6&&!f;return Object.assign(b,{road:T,columns:Math.max(1,Math.round(b.length/x.bay)),tile:x.tiles[Math.floor(c()*x.tiles.length)],storefront:A&&(a>6||u)&&c()<(u?.94:.76),seed:Math.floor(c()*4294967296)})});return{points:e,center:s,height:a,area:Math.abs(i),seed:l,commercial:u,office:m,style:x,tint:g,ground:p,floorCount:y,edges:v}}function c_(n,t,e){let{points:i,center:s,height:r,area:o,seed:a,commercial:l,office:c,style:h,tint:u,ground:f,floorCount:d,edges:m}=t,x=(r-f)/d;for(let g of m){if(g.length<.09)continue;let{road:p,columns:y,tile:v,storefront:_}=g;e||(ns(n,g,0,g.length,f,r,0,r<3.6||g.length<1.1?26:v,u,y,d),_||ns(n,g,0,g.length,.01,f,0,c&&p?13:26,u,y,1),r>=6&&g.length>2.2&&h.relief!=="glass"&&ns(n,g,0,g.length,r-.37,r-.03,.018,26,u,y,1)),_&&r_(n,g,f,Js(g.seed),p.clearance,l,e),e&&p&&p.clearance<8.5&&r>8&&o>=35&&o_(n,g,f,d,x,y,h.relief,u,Js(g.seed))}a_(n,i,s,r,o,m,Js(a),h,e)}function yd(n,t,e=[],i={}){let s=i_(),r=s_(e),o=new Map,a=new Map,l=new fe,c=150;for(let d of t){let m=0,x=0;for(let p of d.p)m+=p[0],x+=p[1];m=Math.floor(m/d.p.length/c),x=Math.floor(x/d.p.length/c);let g=m+1e3*x;o.has(g)||o.set(g,{x:m*c,z:x*c,blocks:[]}),o.get(g).blocks.push(d)}let h=1e8,u=1e8,f=[];return l.update=(d,m,x=2)=>{if(Math.hypot(d-h,m-u)>14){h=d,u=m,f=[];for(let[g,p]of a)if(!(Math.hypot(d-p.x-c/2,m-p.z-c/2)<735)){for(let v of[p.base,p.detail])v&&(l.remove(v),v.geometry.dispose());a.delete(g)}for(let g=Math.floor(d/c)-5;g<=Math.floor(d/c)+5;g++)for(let p=Math.floor(m/c)-5;p<=Math.floor(m/c)+5;p++){let y=g+1e3*p,v=o.get(y);if(!v)continue;let _=Math.hypot(d-v.x-c/2,m-v.z-c/2);_>620||(!a.has(y)||!a.get(y).detailed&&_<245)&&f.push({t:v,d:_,key:y})}f.sort((g,p)=>g.d-p.d)}for(;f.length&&(x-- >0||f[0].d<240);){let{t:g,d:p,key:y}=f.shift(),v=a.get(y)||{x:g.x,z:g.z},_=g.blocks.map(S=>l_(S,r)).filter(Boolean);for(let S of[!1,!0]){if(S?p>245:a.has(y))continue;let b=new Rh(g.x,g.z);for(let T of _)c_(b,T,S);if(b.tiles.length){let T=b.mesh(s);l.add(T),v[S?"detail":"base"]=T}S&&(v.detailed=!0)}a.set(y,v)}},n.add(l),l.update(i.x||0,i.z||0,22),l}var js=16,Zr=112,Wn=.135,Oa=15065559,$r=15248676,Ih=5332823,qr=7501936,Na=2369315;var h_=/^(trunk|primary|secondary|tertiary)(?:_link)?$/,u_=/^(residential|unclassified|living_street)$/,f_=/^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|road)(?:_link)?$/,d_=/^(motorway|trunk)(?:_link)?$/,p_=10;function Fa(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function m_(n,t,e=0){return Fa(Math.imul(Math.round(n*2),73856093)^Math.imul(Math.round(t*2),19349663)^e)}function Ai(n,t){let e=Math.hypot(n,t)||1;return{x:n/e,z:t/e}}function Me(n,t,e=.024){return[n,e,t]}function ae(n,t,e,i=n){return{x:n.x+i.dx*t-i.dz*e,z:n.z+i.dz*t+i.dx*e}}function Ph(n,t,e){let i=n.get(t);i||n.set(t,i=[]),i.push(e)}function g_(n){let t=[],e=new Map,i=new Map;for(let o of n){if(!f_.test(o.kind)||!(o.w>2))continue;let a=[];for(let[c,h]of o.p){if(!Number.isFinite(c)||!Number.isFinite(h))continue;let u=a.at(-1),f=u?Math.hypot(c-u.x,h-u.z):0;u&&f<.035||a.push({x:c,z:h,s:u?u.s+f:0})}if(a.length<2)continue;let l={...o,pts:a,length:a.at(-1).s,gaps:[],dataId:o.id,id:t.length,half:o.w*.5,main:h_.test(o.kind),auto:d_.test(o.kind),local:u_.test(o.kind)};t.push(l);for(let c=0;c<a.length;c++){let h=a[c],u=a[c+1],f=a[c-1],d=f?Ai(h.x-f.x,h.z-f.z):null,m=u?Ai(u.x-h.x,u.z-h.z):null,x=d&&m?Ai(d.x+m.x,d.z+m.z):d||m,g=m?m.x*x.x+m.z*x.z:1;if(h.nx=-x.z/Math.max(.64,g),h.nz=x.x/Math.max(.64,g),m&&(h.dx=m.x,h.dz=m.z),Ph(i,`${Math.round(h.x*10)},${Math.round(h.z*10)}`,{road:l,i:c,p:h}),!u)continue;let p={a:h,b:u,road:l,len:u.s-h.s},y=l.half+4;for(let v=Math.floor((Math.min(h.x,u.x)-y)/js);v<=Math.floor((Math.max(h.x,u.x)+y)/js);v++)for(let _=Math.floor((Math.min(h.z,u.z)-y)/js);_<=Math.floor((Math.max(h.z,u.z)+y)/js);_++)Ph(e,`${v},${_}`,p)}}function s(o,a=0){let l=e.get(`${Math.floor(o.x/js)},${Math.floor(o.z/js)}`),c=1/0;if(l)for(let{a:h,road:u,len:f}of l){let d=o.x-h.x,m=o.z-h.z,x=Math.min(f,Math.max(0,d*h.dx+m*h.dz));if(c=Math.min(c,Math.hypot(d-x*h.dx,m-x*h.dz)-u.half),c<a-.5)return c}return c}let r=[];for(let o of i.values()){let a=[];for(let h of o){let{road:u,i:f,p:d}=h;for(let m of[-1,1]){let x=u.pts[f+m];if(!x)continue;let g=Ai(x.x-d.x,x.z-d.z),p=a.findIndex(v=>v.dx*g.x+v.dz*g.z>.953),y={...h,dx:g.x,dz:g.z,dir:m,entry:!u.one||m===-1,exit:!u.one||m===1,reach:m===1?u.length-d.s:d.s};p===-1?a.push(y):a[p].road.w<u.w&&(a[p]=y)}}if(a.length<3)continue;let l=o[0].p,c=a.filter(h=>h.road.main||h.road.local||h.road.w>6.5);for(let{road:h,p:u}of o){let f=a.filter(x=>x.road!==h),d=Math.max(3,...f.map(x=>x.road.half)),m=Math.min(17,d+(c.length>=3?5.3:2));h.gaps.push([u.s-m,u.s+m])}r.push({x:l.x,z:l.z,arms:a,relevant:c})}for(let o of t){o.gaps.sort((c,h)=>c[0]-h[0]);let a=[],l=0;for(let[c,h]of o.gaps)c>l&&a.push([l,c]),l=Math.max(l,h);l<o.length&&a.push([l,o.length]),o.spans=a}return{roads:t,junctions:r,nearest:s}}function Ri(n,t,e=0){let i=n.pts,s=0,r=i.length-1;for(;r-s>1;){let c=r+s>>1;i[c].s<=t?s=c:r=c}let o=i[s],a=i[r],l=He.clamp((t-o.s)/(a.s-o.s),0,1);return{x:o.x+(a.x-o.x)*l+(o.nx+(a.nx-o.nx)*l)*e,z:o.z+(a.z-o.z)*l+(o.nz+(a.nz-o.nz)*l)*e,dx:o.dx,dz:o.dz,end:a.s}}function x_(n,t){let e=new Map,i=new Map,s=new Be({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),r=new Be({vertexColors:!0}),o=new _e({vertexColors:!0,side:xe,toneMapped:!1}),a=h=>(i.has(h)||i.set(h,new Ft(h)),i.get(h));function l(h,u,f=16777215,d,m,x){let g=u.reduce((A,w)=>A+w[0],0)/u.length,p=u.reduce((A,w)=>A+w[2],0)/u.length;if(t&&!t(g,p))return;let y=Math.floor(g/Zr)*Zr,v=Math.floor(p/Zr)*Zr,_=`${y}:${v}:${h.id}`,S=e.get(_);if(S||(S={material:h,tileX:y,tileZ:v,pos:[],col:[],idx:[],uv:[],norm:[]},e.set(_,S)),!m){let[A,w,M]=u,E=[w[0]-A[0],w[1]-A[1],w[2]-A[2]],C=[M[0]-A[0],M[1]-A[1],M[2]-A[2]],L=[E[1]*C[2]-E[2]*C[1],E[2]*C[0]-E[0]*C[2],E[0]*C[1]-E[1]*C[0]],z=Math.hypot(...L)||1;m=L.map(O=>O/z)}let b=S.pos.length/3,T=h.vertexColors?a(f):null;for(let[A,w]of u.entries()){S.pos.push(w[0]-y,w[1],w[2]-v);let M=Array.isArray(m[0])?m[A]:m;S.norm.push(Math.round(M[0]*127),Math.round(M[1]*127),Math.round(M[2]*127)),T&&S.col.push(Math.round(T.r*255),Math.round(T.g*255),Math.round(T.b*255)),d&&S.uv.push(...d[A]),!x&&A>=2&&S.idx.push(b,b+A-1,b+A)}if(x)for(let A of x)S.idx.push(b+A)}function c(){for(let h of e.values()){let{material:u,tileX:f,tileZ:d,pos:m,idx:x,norm:g,col:p,uv:y}=h,v=new ne;v.setAttribute("position",new Wt(m,3)),v.setAttribute("normal",new Os(g,3,!0)),p.length&&v.setAttribute("color",new Yi(p,3,!0)),y.length&&v.setAttribute("uv",new Wt(y,2)),v.setIndex(x),v.computeBoundingSphere();let _=new $t(v,u);_.position.set(f,0,d),_.receiveShadow=u!==o,_.castShadow=u===r,(u===s||u.userData.groundPaint)&&(_.renderOrder=1),n.add(_)}e.clear()}return{face:l,paint:s,fixture:r,glows:o,flush:c}}function v_(n){let{face:t,paint:e,fixture:i,glows:s}=n;function r(u,f,d=.024){let m=u.map(y=>Me(y.x,y.z,d)),[x,g,p]=m;(g[2]-x[2])*(p[0]-x[0])-(g[0]-x[0])*(p[2]-x[2])<0&&(m=m.reverse()),t(e,m,f,void 0,[0,1,0])}function o(u,f,d,m,x){let g=Ai(f.x-u.x,f.z-u.z),p=g.z*d*.5,y=-g.x*d*.5;r([{x:u.x+p,z:u.z+y},{x:f.x+p,z:f.z+y},{x:f.x-p,z:f.z-y},{x:u.x-p,z:u.z-y}],m,x)}function a(u,f,d,m,x,g){let p=f;for(;p+.006<d;){let y=Ri(u,p,m-x/2),v=Math.min(d,y.end);if(v<=p)break;r([y,Ri(u,v,m-x/2),Ri(u,v,m+x/2),Ri(u,p,m+x/2)],g),p=v}}function l(u,f,d,m,x,g,p=i){let y=[ae(u,-d/2,-m/2),ae(u,-d/2,m/2),ae(u,d/2,m/2),ae(u,d/2,-m/2)],v=y.map(S=>Me(S.x,S.z,f)),_=y.map(S=>Me(S.x,S.z,f+x));t(p,_,g),t(p,v.slice().reverse(),g);for(let S=0;S<4;S++){let b=(S+1)%4;t(p,[v[S],v[b],_[b],_[S]],g)}}function c(u,f,d,m,x,g=7){let p=new F(f[0]-u[0],f[1]-u[1],f[2]-u[2]).normalize(),y=new F().crossVectors(p,Math.abs(p.y)>.9?new F(1,0,0):new F(0,1,0)).normalize(),v=new F().crossVectors(p,y),_=[[],[]],S=[];for(let T=0;T<g;T++){let A=T*Math.PI*2/g,w=Math.cos(A),M=Math.sin(A),E=[y.x*w+v.x*M,y.y*w+v.y*M,y.z*w+v.z*M];S.push(E),_[0].push(u.map((C,L)=>C+E[L]*d)),_[1].push(f.map((C,L)=>C+E[L]*m))}let b=[];for(let T=0;T<g;T++){let A=(T+1)%g;b.push(T,A,A+g,T,A+g,T+g)}t(i,_.flat(),x,void 0,[...S,...S],b),t(i,_[1],x,void 0,[p.x,p.y,p.z])}function h(u,f,d,m){let x=[];for(let g=0;g<10;++g){let p=g*Math.PI/5,y=ae(u,0,Math.cos(p)*d);x.push(Me(y.x,y.z,f+Math.sin(p)*d))}t(s,x,m)}return{flat:r,stripe:o,roadStripe:a,box:l,rod:c,lens:h}}function y_(n,t){for(let e of n.roads){let{half:i,kind:s,spans:r,length:o}=e;if(s==="service"&&i<3.8||o<5)continue;let a=Math.min(Math.max(e.lanes||(e.one?1:2),1),Math.max(1,Math.round(e.w/2.35))),l=!e.one&&a>=2&&i>=2.35,c=!e.auto&&i>=2.45&&(e.main||e.local&&Fa(e.id+532)>.18),h=Fa(e.id+315)>.78,u=h?13158073:Oa,f=h?13737767:$r,d=e.main?.57:.45;for(let[m,x]of r){if(x-m<2)continue;if(c)for(let _ of[-1,1])t.roadStripe(e,m+.15,x-.15,_*(i-d),.105,f),t.roadStripe(e,m+.15,x-.15,_*(i-d-.235),.105,f);if(e.auto&&i>=3)for(let _ of[-1,1])t.roadStripe(e,m,x,_*(i-.43),.13,u);if(a<2)continue;let g=i-(c?.65:.28),p=[];if(l){p.push(0);let _=Math.ceil(a/2),S=a-_;for(let b=1;b<_;b++)p.push(-b*g/_);for(let b=1;b<S;b++)p.push(b*g/S)}else for(let _=1;_<a;_++)p.push(-g+_*(g*2/a));let y=e.main||e.auto?p_:6,v=e.main||e.auto?4.1:2.5;for(let _ of p)for(let S=Math.floor(m/y)*y;S<x;S+=y){let b=Math.max(S,m),T=Math.min(x,S+v);T-b>.5&&t.roadStripe(e,b,T,_,_===0?.14:.115,u)}}}}function __(n,t,e=0){let i=Oa;if(n.stripe(ae(t,-1.55,0),ae(t,e?-.3:.77,0),.24,i,.028),!e){n.flat([ae(t,.55,-.42),ae(t,1.57,0),ae(t,.55,.42)],i,.028);return}let s=ae(t,.12,e*.34);n.stripe(ae(t,-.39,0),s,.24,i,.028),n.stripe(s,ae(t,.12,e*.75),.24,i,.028),n.flat([ae(t,.12-.34,e*.61),ae(t,.12,e*1.27),ae(t,.12+.34,e*.61)],i,.028)}function M_(n,t,e,i){let s=Math.abs(e.dx*i.dz-e.dz*i.dx),r=Math.max(2.1,i.road.half-.55)/s,o=Math.max(2.1,e.road.half-.55)/s,a=(l,c)=>({x:t.x+e.dx*r*l+i.dx*o*c,z:t.z+e.dz*r*l+i.dz*o*c});for(let l of[-1,1]){n.stripe(a(-1,l),a(1,l),.155,$r,.03),n.stripe(a(l,-1),a(l,1),.155,$r,.03);let c=1.05/Math.max(r,o);for(let h=-2+c;h<2-.05;h+=c){let u=Math.max(-1,-1-h),f=Math.min(1,1-h);n.stripe(a(u,l*(u+h)),a(f,l*(f+h)),.11,$r,.03)}}}function b_(n,t,e,i,s){let{road:r,dir:o,p:a,dx:l,dz:c}=e,h=i.relevant.reduce((m,x)=>{if(x===e)return m;let g=Math.abs(l*x.dz-c*x.dx);return g>.52?Math.max(m,x.road.half/g):m},3),u=Math.max(5,Math.min(12.6,h+1.55)),f=(m,x)=>Ri(r,a.s+m*o,x*o);if(e.reach<u+3||r.half<2.15)return null;if(s&&!n.markings.some(([,m])=>Math.hypot(m[0][0]-i.x,m[0][1]-i.z)<21)){let m=Math.max(.75,r.half-.55),x=Math.max(3,Math.floor(m*2/.78)),g=2*m/x;for(let p=0;p<x;p++){let y=-m+g*(p+.5);t.stripe(f(u-1.35,y),f(u+1.35,y),g*.62,$r,.032)}}if(e.entry){let m=u+(s?2.16:.05),x=r.one?-r.half+.38:.1;if(t.stripe(f(m,x),f(m,r.half-.34),.33,Oa,.035),e.reach>m+5&&r.w>5.3){let g=r.one&&r.lanes>1&&r.w>5.9,p=g?Math.min(4,r.lanes):1,y=i.arms.some(_=>_!==e&&_.exit&&l*_.dz-c*_.dx>.65),v=i.arms.some(_=>_!==e&&_.exit&&l*_.dz-c*_.dx<-.65);for(let _=0;_<p;_++){let S=r.one?(r.w-.65)*(.5-(_+.5)/p):r.half*.54,b=f(m+5.6,S);b.dx*=-o,b.dz*=-o;let T=g&&_===0&&y?-1:g&&_===p-1&&v?1:0;__(t,b,T)}}}let d=f(u-1.6,r.half+.52);return n.nearest(d,.27)<.27?null:{signalPos:{...d,dx:l,dz:c},setback:u,pointAt:f}}function S_(n){if(typeof document>"u")return()=>{};let t=document.createElement("canvas");t.width=192,t.height=384;let e=t.getContext("2d");e.fillStyle="#e5e1d8",e.textAlign="center",e.textBaseline="middle",e.font='bold 88px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif',e.fillText("\u6162\u99DB",96,100,176),e.font='900 102px "Arial Narrow", Arial, sans-serif',e.fillText("SLOW",96,281,172);let i=new ze(t);i.colorSpace=de,i.anisotropy=4;let s=new nn({map:i,roughness:.88,alphaTest:.38,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return s.userData.groundPaint=!0,r=>{let o=[ae(r,-2.15,-1.15),ae(r,-2.15,1.15),ae(r,2.15,1.15),ae(r,2.15,-1.15)];n.face(s,o.map(a=>Me(a.x,a.z,.03)),void 0,[[0,0],[1,0],[1,1],[0,1]],[0,1,0])}}function w_(n,t){if(typeof document>"u")return()=>{};let e=new Map,i=256,s=92,r=4,o=6,a,l=0;function c(h){let u=`${h.en||""}
${h.zh||""}`;if(e.has(u))return e.get(u);if(l%(r*o)===0){let A=document.createElement("canvas");A.width=r*i,A.height=o*s;let w=A.getContext("2d",{alpha:!1}),M=new ze(A);M.colorSpace=de,M.anisotropy=4,a={canvas:A,ctx:w,tex:M,material:new nn({map:M,roughness:.72,metalness:.06})}}let f=l++%(r*o),d=f%r*i,m=Math.floor(f/r)*s,{ctx:x,tex:g,canvas:p,material:y}=a;x.fillStyle="#28343a",x.fillRect(d,m,i,s),x.fillStyle="#eeefdf",x.fillRect(d+5,m+5,i-10,s-10),x.fillStyle="#e5e7d9",x.fillRect(d+5,m+82,i-10,5),x.fillStyle="#202827",x.textAlign="center",x.textBaseline="middle",h.en&&(x.font="bold 28px Arial, sans-serif",x.fillText(h.en,d+i/2,m+(h.zh?29:47),i-26)),h.zh&&(x.font='bold 31px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif',x.fillText(h.zh,d+i/2,m+(h.en?61:47),i-28)),g.needsUpdate=!0;let v=(d+1)/p.width,_=(d+i-1)/p.width,S=1-(m+1)/p.height,b=1-(m+s-1)/p.height,T={material:y,uv:[[v,b],[_,b],[_,S],[v,S]]};return e.set(u,T),T}return(h,u)=>{let f=He.clamp((u.en?.length||11)*.072+.32,1.02,2.02),d=.43,m=2.25,{material:x,uv:g}=c(u);t.rod(Me(h.x,h.z,Wn),Me(h.x,h.z,m+.16),.042,.041,Ih),t.box(h,m,.043,f,d,Na);for(let p of[1,-1]){let y=ae(h,p*.0234,p*f/2),v=ae(h,p*.0234,-p*f/2);n.face(x,[Me(y.x,y.z,m),Me(v.x,v.z,m),Me(v.x,v.z,m+d),Me(y.x,y.z,m+d)],void 0,g)}}}function T_(n,t){let e=new Map;function i(l,c,h){if(n.nearest(l,c)<c)return!1;let u=Math.floor(l.x/4),f=Math.floor(l.z/4);for(let d=-1;d<=1;d++)for(let m=-1;m<=1;m++)if(e.get(`${u+d},${f+m}`)?.some(g=>Math.hypot(g.x-l.x,g.z-l.z)<h))return!1;return Ph(e,`${u},${f}`,l),!0}function s(l,c,h){t.rod(Me(l.x,l.z,Wn),Me(l.x,l.z,3.71),.069,.064,Ih),t.rod(Me(l.x,l.z,Wn),Me(l.x,l.z,Wn+.19),.115,.088,qr);let f=ae(l,.08,0);Object.assign(f,{dx:l.dx,dz:l.dz}),t.box(f,2.43-.08,.075,.42,1.1,2369568),t.box(f,2.43,.24,.292,.94,Na);let d=c?[16711680,65280,255]:[16711935,65535,16776960];for(let y=0;y<d.length;y++){let v=2.43+(2-y)*.284+.17,_=ae(f,.127,0);Object.assign(_,{dx:l.dx,dz:l.dz}),t.lens(_,v,.096,d[y]);let S=ae(_,.055,0);Object.assign(S,{dx:l.dx,dz:l.dz}),t.box(S,v+.071,.2,.244,.056,Na)}if(!h)return;let m={x:l.x,z:l.z,dx:l.dz,dz:-l.dx},x={...ae(m,.13,0),dx:m.dx,dz:m.dz};t.box(x,1.92,.2,.206,.47,Na);let g={...ae(x,.102,0),dx:x.dx,dz:x.dz};t.lens(g,2.26,.061,c?255:16776960),t.lens(g,2.04,.061,c?16711680:16711935);let p={...ae(m,.085,0),dx:m.dx,dz:m.dz};t.box(p,1.07,.1,.14,.2,12097329)}function r(l,c){let{road:h}=l,u=h.half+.23,f=c.setback+2.25;for(let d of[-1,1]){let m=[c.pointAt(f,u*d),c.pointAt(f+3.2,u*d)];if(l.reach<f+3.2||!m.every(_=>n.nearest(_,.12)>=.12))continue;let x={x:(m[0].x+m[1].x)/2,z:(m[0].z+m[1].z)/2};if(!i(x,.1,2.35))continue;let g=Ai(m[1].x-m[0].x,m[1].z-m[0].z),p=Math.hypot(m[1].x-m[0].x,m[1].z-m[0].z),y={...x,dx:g.x,dz:g.z},v=h.main?5402727:qr;t.box(y,1.13,p,.045,.042,v),t.box(y,.46,p,.035,.034,v);for(let _=0;_<=12;++_){let S={...ae(y,p*(_/12-.5),0),dx:g.x,dz:g.z};_%6===0?t.box(S,Wn,.056,.057,1.065,v):t.rod(Me(S.x,S.z,.48),Me(S.x,S.z,1.135),.015,.015,v,4)}}}function o(l,c,h){let u=h?9.15:7.2,f=h?2.24:1.38,d=ae(l,0,-c*f),m=ae(l,0,-c*.55);t.rod(Me(l.x,l.z,Wn),Me(l.x,l.z,u-.82),h?.105:.083,.054,qr),t.rod(Me(l.x,l.z,Wn),Me(l.x,l.z,Wn+.2),.142,.12,Ih),t.rod(Me(l.x,l.z,u-.82),Me(m.x,m.z,u-.2),.055,.047,qr),t.rod(Me(m.x,m.z,u-.2),Me(d.x,d.z,u),.047,.038,qr);let x={...d,dx:l.dz*c,dz:-l.dx*c};t.box(x,u-.08,.65,.28,.13,5265490),t.box(x,u-.104,.49,.185,.025,13947564)}function a(l){let c=Wn+.055;t.box(l,Wn,.49,.87,.072,8882048),t.box(l,c,.46,.79,.94,6911340),t.box(l,c+.94,.5,.83,.049,5924446);let h={...ae(l,.235,0),dx:l.dx,dz:l.dz};t.box(h,c+.62,.013,.18,.19,4672839),t.box(h,c+.67,.015,.105,.08,13810789)}return{reserve:i,signal:s,railing:r,lamp:o,utility:a}}function E_(n,t,e,i,s){let r=n.junctions.sort((h,u)=>u.relevant.length-h.relevant.length),o=new Map,a=new Map,l=new Map;function c(h,u,f){let d=Math.floor(u.x/f),m=Math.floor(u.z/f);for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++){let p=h.get(`${d+x},${m+g}`);if(p&&Math.hypot(u.x-p.x,u.z-p.z)<f)return!1}return h.set(`${d},${m}`,u),!0}for(let h of r){let{relevant:u}=h;if(u.length<3||u.every(v=>v.road.auto))continue;let f=u.slice().sort((v,_)=>Number(_.road.main)-Number(v.road.main)||_.road.w-v.road.w),d=f[0],m=f.filter(v=>v.road.main).length,x=m_(h.x,h.z),g=(m>=2||u.length>=4&&x<.38)&&c(l,h,23),p=g&&c(a,h,29),y=f.find(v=>Math.abs(d.dx*v.dz-d.dz*v.dx)>.75);g&&y&&u.length>=4&&x<.54&&Math.hypot(h.x-1506,h.z-3309)>45&&!n.markings.some(([,v])=>Math.hypot(v[0][0]-h.x,v[0][1]-h.z)<8)&&M_(t,h,d,y);for(let v of f){if(v.road.auto)continue;let _=g||v.road.main||u.length>=4?b_(n,t,v,h,g):null;if(p&&_){let{signalPos:T}=_;x<.75&&e.railing(v,_)}if(g&&_&&x>.73&&v.entry&&!v.road.one&&v.reach>_.setback+15){let T=_.pointAt(_.setback+14,v.road.half*.53),A=_.pointAt(_.setback+12,v.road.half*.53),w=Ai(A.x-T.x,A.z-T.z);i({...T,dx:w.x,dz:w.z})}if(!v.road.en&&!v.road.zh||v.reach<6)continue;let S=Math.min(v.reach-.5,(_?.setback||5.45)+1.8),b=Ri(v.road,v.p.s+v.dir*S,-v.dir*(v.road.half+.75));if(!(n.nearest(b,.32)<.32||!c(o,b,19))&&(e.reserve(b,.28,1.25)&&s(b,v.road),p&&x<.19)){let T=Ri(v.road,v.p.s+v.dir*(S+2.1),-v.dir*(v.road.half+1.03));e.reserve(T,.62,1.6)&&e.utility(T)}}}}function A_(n,t){for(let e of n.roads){if(e.length<15||!(e.main||e.local||e.auto))continue;let i=e.main||e.auto,s=Fa(e.dataId+214),r=(i?35:55)+s*10;for(let[o,a]of e.spans){if(a-o<12)continue;let l=0;for(let c=o+Math.min((a-o)*.5,8+s*r*.44);c<a-5;c+=r){let h=(e.id+l++)%2?-1:1;for(let u of[h,-h]){let f=Ri(e,c,u*(e.half+.59));if(t.reserve(f,.34,3.8)){t.lamp(f,u,i);break}}}}}}function R_(n,t,e=[],i,s=[]){let r=new fe;r.name="Kowloon road markings and street furniture";let o=g_(t),a=x_(r,i),l=v_(a),c=T_(o,l);o.markings=s;for(let[d,m]of s)l.flat(m.map(([x,g])=>({x,z:g})),d?Oa:16762167,.04);y_(o,l),E_(o,l,c,S_(a),w_(a,l));let h=new Set(e.map(d=>d.join(",")));for(let d of o.roads)for(let m=0;m<d.pts.length;m++){let x=d.pts[m];if(h.has(x.x+","+x.z))for(let g of d.one?[1]:[1,-1]){let p=d.pts[m-g];if(!p)continue;let y=Ai(x.x-p.x,x.z-p.z);for(let v of[0,1.7,3.4]){let _={x:x.x+y.z*(d.half+.54)-y.x*v,z:x.z-y.x*(d.half+.54)-y.z*v,dx:-y.x,dz:-y.z};if(c.reserve(_,.18,1.65)){c.signal(_,Math.abs(y.z)>=Math.abs(y.x),!0);break}}}}A_(o,c),a.flush();let u=r.children.filter(d=>d.material===a.glows).map(d=>{let m=d.geometry.attributes.color,x=[];for(let g=0;g<m.array.length;g+=3){let p=(m.array[g]>100?4:0)+(m.array[g+1]>100?2:0)+(m.array[g+2]>100?1:0);x.push([0,2,1,4,0,3,5][p])}return[m,x]}),f=-1;return r.tick=d=>{let m=Pi(!0,d),x=Pi(!1,d),g=m+3*x;if(g===f)return;f=g;let p=[[255,9,3],[255,114,0],[14,255,69]],y=[[21,2,2],[17,7,1],[1,14,4]];for(let[v,_]of u){for(let S=0;S<_.length;S++){let b=_[S],T=b%3;v.array.set((T===(b<3?m:x)?p:y)[T],S*3)}v.needsUpdate=!0}},r.tick(0),n.add(r),r}function _d(n,t){let e=Zr*3,i=new Map,s=new Map;function r(c,h,u,f){let d=1e6,m=-1e6,x=1e6,g=-1e6;for(let[p,y]of c)d=Math.min(d,p),m=Math.max(m,p),x=Math.min(x,y),g=Math.max(g,y);for(let p=Math.floor((d-f)/e);p<=Math.floor((m+f)/e);p++)for(let y=Math.floor((x-f)/e);y<=Math.floor((g+f)/e);y++){let v=p+y*1e3;i.has(v)||i.set(v,{x:p*e,z:y*e,roads:[],signals:[],paint:[]}),i.get(v)[h].push(u)}}for(let c of t.roads)c.tunnel||r(c.p,"roads",c,32);for(let c of t.signals)r([c],"signals",c,10);for(let c of t.paint)r(c[1],"paint",c,28);let o=1e6,a=1e6,l=[];return(c,h,u)=>{if(Math.hypot(o-c,a-h)>18){o=c,a=h,l=[];for(let[d,m]of i){let x=Math.hypot(Math.max(Math.abs(c-m.x-e/2)-e/2,0),Math.max(Math.abs(h-m.z-e/2)-e/2,0));if(x<270&&!s.has(d)&&m.roads.length&&l.push({tile:m,d:x,id:d}),x>400&&s.has(d)){let g=s.get(d);n.remove(g);let p=new Set;for(let y of g.children)y.geometry.dispose(),p.add(y.material);for(let y of p)y.map?.dispose(),y.dispose();s.delete(d)}}l.sort((d,m)=>d.d-m.d)}let f=1;for(;l.length&&(f-- >0||l[0].d<100);){let{tile:d,id:m}=l.shift(),x=(g,p)=>g>=d.x&&g<d.x+e&&p>=d.z&&p<d.z+e;s.set(m,R_(n,d.roads,d.signals,x,d.paint))}for(let d of s.values()){d.tick(u);for(let m of d.children)m.visible=Math.hypot(m.position.x+56-c,m.position.z+56-h)<278}}}var Kr=new F;function bn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Kr.copy(t),Kr[i]=0,Kr.normalize();let c=.5*o/(o+a),h=1-Kr.angleTo(n)/l;return Math.sign(Kr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ba=class extends Pe{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new F,l=new F,c=new F(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new F,x=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=bn(m,l,"z","y",r,i),f[p+1]=1-bn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-bn(m,l,"z","y",r,i),f[p+1]=1-bn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-bn(m,l,"x","z",r,t),f[p+1]=bn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),f[p+0]=1-bn(m,l,"x","z",r,t),f[p+1]=1-bn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),f[p+0]=1-bn(m,l,"x","y",r,t),f[p+1]=1-bn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=bn(m,l,"x","y",r,t),f[p+1]=1-bn(m,l,"y","x",r,e);break}}};var Ne=(n,t=.45,e=0,i={})=>new nn({color:n,roughness:t,metalness:e,...i}),Ga=Ne(2105636,.91),Md=Ne(1381655,.95),Ve=Ne(1119257,.62,.12),Sn=Ne(2698289,.45,.48),ss=Ne(4278093,.32,.67),Ci=Ne(13159632,.23,.75),bd=Ne(10133927,.33,.72),C_=Ne(6842730,.54,.67),ci=new Gs({color:1582638,roughness:.17,metalness:.43,clearcoat:.85,clearcoatRoughness:.12,side:xe}),Qr=Ne(527634,.29,.31),Wa=Ne(15694870,.29,.23,{emissive:11219456,emissiveIntensity:.24}),to=Ne(14478825,.18,.32,{emissive:10337230,emissiveIntensity:.38}),ka=Ne(5310739,.24,.36,{emissive:5244427,emissiveIntensity:.28}),I_=Ne(16777215,.44,.26,{vertexColors:!0}),P_=new Gs({color:16777215,vertexColors:!0,roughness:.27,metalness:.29,clearcoat:.7,clearcoatRoughness:.19,side:xe}),Lh=new Map;function tr(n){return new Gs({color:n,roughness:.22,metalness:.36,clearcoat:.94,clearcoatRoughness:.13,side:xe})}function hi(n,t,e,i=0,s=0,r=0){let o=new $t(t,e);return o.position.set(i,s,r),o.castShadow=!1,o.receiveShadow=!0,n.add(o),o}function At(n,t,e,i,s,r,o,a,l=0){let c=Math.min(e,i,s)<.18?1:2,h=l?new Ba(e,i,s,c,l):new Pe(e,i,s);return hi(n,h,t,r,o,a)}function Un(n,t,e,i,s,r,o,a=32){let l=hi(n,new qe(e,e,i,a,1),t,s,r,o);return l.rotation.z=Math.PI*.5,l}function Qs(n,t,e,i,s,r,o,a=40){let l=hi(n,new _a(e,i,a>24?8:5,a),t,s,r,o);return l.rotation.y=Math.PI*.5,l}function wd(n,t){let e=new ne;return e.setAttribute("position",new Wt(n.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}function Jr(n,t,e,i,s,r=!1){let o=[],a=[];for(let l=0;l<=i;l++)for(let c=0;c<=e;c++)if(o.push(s(c/e,l/i)),c&&l){let h=l*(e+1)+c,u=h-e-2,f=h-e-1,d=h-1;a.push(...r?[u,f,d,d,f,h]:[u,d,f,d,h,f])}return hi(n,wd(o,a),t)}function is(n,t,e,i,s=16){let r=new Lr(e.map(o=>new F(...o)));return hi(n,new Ma(r,s,i,6,!1),t)}function Xa(n,t){let e=n.length-1;if(t<=n[0][0])return n[0].slice(1);if(t>=n[e][0])return n[e].slice(1);let i=0;for(;n[i+1][0]<t;)i++;let s=n[i],r=n[i+1],o=n[Math.max(0,i-1)],a=n[Math.min(e,i+2)],l=r[0]-s[0],c=(t-s[0])/l,h=c*c,u=h*c;return s.slice(1).map((f,d)=>{let m=d+1,x=r[m]-f,g=(r[m]-o[m])/(r[0]-o[0]),p=(a[m]-f)/(a[0]-s[0]),y=v=>!x||Math.sign(x)!==Math.sign(v)?0:Math.sign(x)*Math.min(Math.abs(v*l),2*Math.abs(x));return(2*u-3*h+1)*f+(-2*u+3*h)*r[m]+(u-2*h+c)*y(g)+(u-h)*y(p)})}function L_(n,t,e,i){if(Lh.has(n))return Lh.get(n);let s;if(typeof document<"u"?s=document.createElement("canvas"):typeof OffscreenCanvas<"u"&&(s=new OffscreenCanvas(t,e)),!s)return null;s.width=t,s.height=e;let r=s.getContext("2d");i(r,t,e);let o=new ze(s);return o.colorSpace=de,o.anisotropy=4,Lh.set(n,o),o}var Uh=new Map;function rs(n,t,e,i,s,r,o,a=0){if(!Uh.has(t)){let c=L_(t,e,i,s);Uh.set(t,new nn({map:c,color:c?16777215:12303018,roughness:.6,transparent:!0,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}))}let l=hi(n,new Le(...r),Uh.get(t),...o);return l.rotation.y=a,l.castShadow=!1,l}var jr;function Sd(n,t,e,i){let s=`${t}-${e}-${i.join(",")}`;if(jr||(jr=new Map),!jr.has(s)){let c=new Uint8Array(36864),h=e*1.82,u=t+1.5;for(let m=0;m<96;m++)for(let x=0;x<96;x++){let g=(x/95-.5)*h,p=(m/95-.5)*u,y=Math.exp(-Math.pow(g/(e*.59),6)-Math.pow(p/(t*.51),8)),v=0;for(let S of i)v=Math.max(v,Math.exp(-Math.pow((Math.abs(g)-e*.43)/.19,2)-Math.pow((p-S)/.37,2)));let _=(m*96+x)*4;c.set([9,9,12,Math.round((y*.71+v*.28)*255)],_)}let f=new qi(c,96,96);f.magFilter=je,f.minFilter=je,f.needsUpdate=!0;let d=new _e({map:f,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});jr.set(s,[new Le(h,u),d])}let[r,o]=jr.get(s),a=new $t(r,o);a.rotation.x=-Math.PI/2,a.position.y=.014,a.renderOrder=1,n.add(a)}var Td=[[-2.33,.73,.65,.72,.32],[-2.25,.86,.69,.77,.25],[-2.06,.937,.75,.8,.24],[-1.64,.973,.8,.84,.245],[-1.37,.975,.83,.87,.245],[-1,.945,.86,.9,.235],[-.46,.925,.87,.92,.225],[.25,.932,.885,.93,.225],[.83,.966,.902,.95,.23],[1.38,.99,.93,.978,.235],[1.72,.975,.93,.96,.235],[2.07,.93,.88,.925,.24],[2.25,.87,.845,.902,.27],[2.33,.76,.795,.857,.31]],U_=[[-2.31,.77,.72,.78,.34],[-2.19,.89,.77,.83,.26],[-1.61,.94,.83,.88,.23],[-1.2,.925,.86,.92,.23],[-.59,.92,.89,.96,.23],[.45,.923,.92,.98,.23],[1.28,.948,.938,.99,.23],[1.87,.927,.91,.96,.23],[2.19,.87,.86,.91,.24],[2.31,.78,.79,.87,.34]];function D_(n,t,e,i,s,r){let o=e[0][0],a=e.at(-1)[0],l=new Set(e.map(m=>m[0]));for(let m=0;m<=r;m++)l.add(He.lerp(o,a,m/r));for(let m of i)for(let x=0;x<=14;x++)l.add(m+Math.cos(x*Math.PI/14)*(s+.049));let h=[...l].sort((m,x)=>m-x).filter((m,x,g)=>x===0||m-g[x-1]>1e-5).map(m=>{let[x,g,p,y]=Xa(e,m),v=Math.min(...i.map(w=>Math.abs(w-m))),_=s+.049,S=v<_?s+Math.sqrt(_**2-v**2):y,b=Math.max(y,S),T=He.lerp(b,g,.59),A=[[x-.095,b-.002,m],[x-.034,b,m],[x,T,m],[x-.018,g-.018,m],[x-.072,g+.019,m],[x*.69,p-.029,m],[x*.36,p-.007,m]];return[...A.map(([w,M,E])=>[-w,M,E]),[0,p,m],...A.reverse()]}),u=h.flat(),f=[],d=h[0].length;for(let m=1;m<h.length;m++)for(let x=1;x<d;x++){let g=m*d+x,p=g-d-1;f.push(p,g-1,g-d,g-1,g,g-d)}for(let m of[0,1]){let x=m?u.length-d:0,g=u.length,p=m?h.at(-1):h[0];u.push([0,p[0][1]+.13,m?a:o]);for(let y=1;y<d;y++)m?f.push(g,x+y,x+y-1):f.push(g,x+y-1,x+y);m?f.push(g,x,x+d-1):f.push(g,x+d-1,x)}hi(n,wd(u,f),t)}var z_=[[-1.16,.765,.715,.884,.903],[-.96,.762,.681,.907,1.06],[-.69,.753,.635,.92,1.302],[-.44,.736,.625,.927,1.456],[-.17,.729,.618,.936,1.503],[.28,.738,.615,.948,1.476],[.57,.757,.602,.963,1.402],[.9,.78,.593,.972,1.255],[1.22,.793,.598,.98,1.1],[1.59,.782,.72,.97,.984]],N_=[[-1.12,.795,.704,.909,.938],[-.98,.79,.696,.929,1.116],[-.67,.793,.696,.951,1.446],[-.43,.795,.708,.96,1.559],[.12,.797,.705,.972,1.576],[.65,.793,.702,.975,1.562],[.93,.78,.687,.981,1.49],[1.15,.78,.686,.982,1.302],[1.49,.765,.68,.977,.986]],F_=[[-1.13,.76,.71,.91,.93],[-.9,.76,.66,.934,1.118],[-.57,.76,.644,.95,1.43],[-.3,.758,.643,.958,1.51],[.28,.775,.644,.961,1.525],[.68,.788,.65,.976,1.445],[.93,.789,.654,.98,1.302],[1.43,.763,.684,.98,.996]];function O_(n,t,e,i){let s=e[0][0],r=e.at(-1)[0],o=i==="player"?[.53,1.45]:i==="taxi"?[.949,1.42]:[.76,1.36],a=i==="player"?[-1.076,-.462]:[-1.025,-.493];function l(h,u,f=0){let[,d,m,x]=Xa(e,u),g=Math.min(.077,(x-m)*.21);return[h*d,x-g*Math.pow(Math.abs(h),2.25)+f,u]}function c(h,u,f,d=0){let[m,x,g,p]=Xa(e,f),y=Math.min(.077,(p-g)*.21);return[h*(He.lerp(m,x,u)+Math.sin(u*Math.PI)*.019+d),He.lerp(g,p-y,u),f]}Jr(n,t,12,27,(h,u)=>l(2*h-1,He.lerp(s,r,u)));for(let h of[-1,1]){Jr(n,t,6,27,(f,d)=>c(h,f,He.lerp(s,r,d)),h===1);let u=i==="player"?[[[-.96,.12],[-.48,.076]],[[.18,1.28],[.14,.91]]]:[[[-.95,.09],[-.53,.069]],[[.15,1.24],[.12,.89]]];for(let[f,d]of u)for(let[m,x,g]of[[Qr,.007,0],[ci,.012,.02]])Jr(n,m,10,5,(p,y)=>{let v=He.lerp(f[0]+g,d[0]+g,y),_=He.lerp(f[1]-g,d[1]-g,y);return c(h,He.lerp(.11+g*3,.956-g*2,y),He.lerp(v,_,p),x)},h===-1)}for(let[h,u]of[a,o])Jr(n,Qr,14,14,(f,d)=>l((f*2-1)*.954,He.lerp(h,u,d),.009)),Jr(n,ci,14,14,(f,d)=>l((f*2-1)*.919,He.lerp(h+.018,u-.018,d),.013))}function Dh(n,t,e,i,s,r=!1,o=!1){let a=new fe,l=Math.sign(t);a.position.set(t,i,e),n.add(a);let c=r?48:24;Un(a,Ga,i-.021,s,0,0,0,c);for(let m of[-1,1])Qs(a,Ga,i-.026,.027,m*(s*.5-.017),0,0,c);let h=i*(r?.745:o?.62:.65),u=l*(s*.5+.002);if(Un(a,Ve,h,.014,u-l*.022,0,0,c),Qs(a,Ci,h-.009,r?.01:.012,u,0,0,c),!r){Un(a,o?ss:bd,h*.86,.021,u-l*.005,0,0,c);let m=o?6:5;for(let x=0;x<m;x++){let g=x/m*Math.PI*2;Un(a,Ve,h*.119,.01,u+l*.009,Math.cos(g)*h*.66,Math.sin(g)*h*.66,8)}return Un(a,Ci,h*.32,.024,u+l*.008,0,0,16),a}for(let m of[-.065,0,.065])Qs(a,Md,i-.001,.0028,m,0,0,c);Qs(a,Md,i-.047,.004,u-l*.001,0,0,c),Qs(a,Ga,i-.068,.004,u+l*.0015,0,0,c),Un(a,C_,h*.8,.012,u-l*.019,0,0,36),Qs(a,ss,h*.688,.003,u-l*.011,0,0,36);for(let m=0;m<16;m++){let x=m/16*Math.PI*2;Un(a,ss,.0062,.0035,u-l*.011,Math.cos(x)*h*.73,Math.sin(x)*h*.73,6)}let f=new In;f.moveTo(-.017,.045),f.lineTo(-.027,.112),f.lineTo(-.053,h-.009),f.lineTo(-.027,h-.007),f.lineTo(-.004,.13),f.lineTo(.014,h-.007),f.lineTo(.034,h-.009),f.lineTo(.02,.104),f.lineTo(.017,.045),f.closePath();let d=new Hs(f,{depth:.01,bevelEnabled:!0,bevelThickness:.003,bevelSize:.0025,bevelSegments:1,steps:1,curveSegments:1});d.rotateY(l*Math.PI/2);for(let m=0;m<5;m++){let x=hi(a,d,bd,u-l*.006,0,0);x.rotation.x=m/5*Math.PI*2;let g=x.rotation.x;Un(a,ss,.011,.006,u+l*.007,Math.cos(g)*.054,Math.sin(g)*.054,8)}return Un(a,ss,.048,.015,u+l*.003,0,0,24),Un(a,Ci,.022,.016,u+l*.006,0,0,18),a}function er(n,t,e,i,s,r,o){At(n,Ve,r+.018,r*.228,.014,e,i,s,.005);let l=[e,i,s+(t?.009:-.009)];rs(n,`plate-${t}-${o}`,256,59,(c,h,u)=>{c.fillStyle=t?"#f6c62c":"#eeeeda",c.fillRect(0,0,h,u),c.strokeStyle="#423d24",c.lineWidth=2,c.strokeRect(3,3,h-6,u-6),c.fillStyle="#181716",c.font="bold 47px Arial, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(o,h/2,u/2+2),c.fillRect(9,u/2,4,3),c.fillRect(h-13,u/2,4,3)},[r,r*.226],l,t?0:Math.PI)}function B_(n,t,e){At(n,Ve,1.63,.12,4.16,0,.25,0,.045),At(n,t,1.73,.29,.19,0,.457,2.231,.072),At(n,Ve,1.68,.174,.175,0,.303,2.245,.039),At(n,Sn,1.23,.072,.12,0,.234,2.269,.022),At(n,Ve,.64,.248,.072,0,.467,2.316,.042),At(n,Qr,1.59,.143,.094,0,.762,2.263,.055),At(n,ka,1.49,.024,.028,0,.779,2.317,.011);let i=Ne(16723997,.22,.2,{emissive:16716810,emissiveIntensity:.61}),s=Ne(9114395,.19,.31,{emissive:7866123,emissiveIntensity:.24});for(let r of[-1,1]){let o=h=>h.map(([u,f,d])=>[r*u,f,d]);is(n,s,o([[.258,.755,2.325],[.448,.748,2.33],[.68,.764,2.309],[.82,.79,2.253],[.911,.827,2.158],[.943,.83,2.073]]),.04,22),is(n,i,o([[.261,.764,2.366],[.44,.762,2.372],[.66,.778,2.348],[.814,.808,2.284],[.903,.842,2.192],[.942,.848,2.111]]),.013,22),At(n,ka,.13,.018,.029,r*.8,.407,2.313,.007),At(n,Ci,.207,.078,.106,r*.663,.277,2.324,.028),At(n,Ve,.168,.047,.069,r*.663,.277,2.358,.017);for(let h of[.27,.39,.51])At(n,Ve,.028,.084,.179,r*h,.228,2.222,.006);let a=At(n,t,.11,.135,2.13,r*.866,.288,-.01,.038);a.rotation.y=r*.011,At(n,Sn,.11,.047,2,r*.877,.235,-.007,.016),is(n,ka,o([[.926,.865,-.815],[.932,.757,-.745],[.938,.605,-.732],[.917,.403,-.699],[.904,.313,-.65],[.919,.31,.605],[.954,.438,.727],[.966,.626,.72],[.95,.875,.67]]),.0045,32),At(n,Qr,.022,.034,.174,r*.936,.821,.45,.01),At(n,t,.026,.018,.125,r*.947,.824,.454,.007);let l=At(n,Sn,.151,.042,.061,r*.838,1.025,-.753,.015);l.rotation.z=r*.2;let c=At(n,t,.209,.115,.217,r*.965,1.06,-.76,.047);c.rotation.y=r*.18,At(n,ss,.168,.071,.012,r*.959,1.062,-.659,.026),At(n,to,.12,.009,.01,r*.977,1.065,-.869,.004);for(let h of e){let u=[];for(let d=0;d<=16;d++){let m=d/16*Math.PI,x=h+Math.cos(m)*.397,g=.347+Math.sin(m)*.397,[p,y]=Xa(Td,x),v=He.lerp(p-.046,p-.006,.63+.18*(y-g));u.push([r*v,g,x])}is(n,t,u,.019,20);let f=At(n,i,.037,.117,.083,r*.925,.393,h+.153,.013);f.rotation.x=-.33}is(n,ka,o([[.45,.906,-1.11],[.528,.867,-1.6],[.587,.828,-1.99],[.613,.77,-2.215]]),.004,16),is(n,Qr,o([[.425,.69,-2.307],[.592,.715,-2.301],[.756,.741,-2.231],[.863,.776,-2.082]]),.049,16),is(n,to,o([[.444,.704,-2.348],[.6,.732,-2.339],[.757,.754,-2.265],[.851,.784,-2.111]]),.014,16),At(n,Ve,.3,.155,.11,r*.67,.435,-2.223,.04),At(n,Wa,.101,.013,.024,r*.683,.364,-2.29,.005)}At(n,Ci,.104,.027,.012,0,.806,2.321,.006),rs(n,"coupe-emblem",256,48,(r,o,a)=>{r.fillStyle="#d5ccd0",r.textAlign="center",r.textBaseline="middle",r.font="bold 32px Arial",r.fillText("A R D E N",o/2,a/2)},[.49,.067],[0,.672,2.338]),er(n,!0,0,.49,2.358,.429,"KU 8142"),At(n,Ve,1.53,.18,.148,0,.42,-2.24,.048),At(n,Sn,1.68,.047,.143,0,.272,-2.235,.02);for(let r of[.364,.4,.438,.475])At(n,Sn,.862,.013,.025,0,r,-2.32,.004);return er(n,!1,0,.483,-2.34,.36,"KU 8142"),i}function k_(n,t,e){At(n,Ve,1.52,.162,4.14,0,.29,0,.04),At(n,t,1.72,.3,.16,0,.451,2.196,.062),At(n,t,1.73,.261,.19,0,.452,-2.215,.065),At(n,Ve,1.51,.088,.073,0,.343,2.286,.027),At(n,Ve,1.43,.157,.097,0,.469,-2.282,.029),At(n,Ci,.88,.024,.024,0,.55,-2.341,.006),At(n,Ve,.49,.112,.045,0,.578,2.316,.021);let i=Ne(15411485,.32,.12,{emissive:11012869,emissiveIntensity:.35});for(let s of[-1,1]){let r=At(n,i,.311,.097,.115,s*.668,.75,2.256,.024);r.rotation.y=s*.32,At(n,to,.265,.026,.042,s*.66,.748,2.319,.009).rotation.y=s*.3,At(n,to,.325,.083,.088,s*.669,.746,-2.239,.027).rotation.y=-s*.33,At(n,Wa,.065,.031,.031,s*.77,.719,-2.284,.013).rotation.y=-s*.28,At(n,t,.18,.091,.16,s*.954,1.027,-.727,.032),At(n,ss,.123,.057,.01,s*.954,1.028,-.647,.018);for(let o of[-.256,.618])At(n,Ci,.02,.025,.127,s*.928,.808,o,.006)}er(n,!0,0,.574,2.348,.396,e?"UC 7261":"MD 3619"),er(n,!1,0,.476,-2.352,.345,e?"UC 7261":"MD 3619")}function H_(n){let t=Ne(15984084,.37,.16);At(n,Sn,.43,.037,.184,0,1.587,-.2,.013),At(n,t,.4,.115,.155,0,1.656,-.2,.028);for(let e of[-1,1])rs(n,"taxi-roof",192,55,(i,s,r)=>{i.fillStyle="#b01d20",i.textAlign="center",i.textBaseline="middle",i.font="900 46px Arial, sans-serif",i.fillText("TAXI",s/2,r/2+1)},[.327,.093],[0,1.656,-.2+e*.08],e>0?0:Math.PI),rs(n,"taxi-door",168,96,(i,s,r)=>{i.fillStyle="#fff4e7",i.textAlign="center",i.textBaseline="middle",i.font="bold 45px Arial, sans-serif",i.fillText("\u7684\u58EB",s/2,27),i.font="bold 38px Arial, sans-serif",i.fillText("TAXI",s/2,71)},[.3,.17],[e*.933,.652,-.284],e*Math.PI/2)}function V_(n){let t=tr(11303229),e=tr(13017448),i=tr(6770745),s=tr(11478818),r=Ne(2434600,.37,.24),o=Ne(14954532,.37,.12,{emissive:11736336,emissiveIntensity:.4});At(n,t,2.47,3.685,10.76,0,2.31,0,.18),At(n,e,2.4,.31,10.55,0,4.095,.02,.122),At(n,i,2.455,.33,10.53,0,.58,.01,.123),At(n,Ve,2.25,.211,10.44,0,.365,.026,.081),At(n,Sn,2.35,.221,.225,0,.516,-5.29,.082),At(n,Sn,2.35,.224,.215,0,.523,5.294,.077),At(n,r,2.31,.89,.137,0,3.531,-5.336,.058),At(n,ci,2.18,.761,.06,0,3.53,-5.409,.047),At(n,r,2.24,1.02,.127,0,1.803,-5.34,.058),At(n,ci,2.12,.9,.068,0,1.81,-5.41,.048),At(n,r,2.18,.721,.11,0,3.538,5.342,.056),At(n,ci,2.052,.6,.052,0,3.555,5.405,.048),At(n,r,1.79,.68,.109,0,1.795,5.338,.054),At(n,ci,1.671,.556,.052,0,1.805,5.401,.044),At(n,Sn,.024,.76,.023,0,3.53,-5.44,.007),At(n,Sn,.025,.84,.021,0,1.807,-5.436,.006),At(n,r,1.92,.55,.12,0,2.63,-5.35,.037),At(n,r,.61,.32,.08,0,2.63,5.38,.025),er(n,!1,0,.59,-5.43,.49,"VD 6508"),er(n,!0,0,.68,5.425,.49,"VD 6508");let l=[-3.13,2.31,3.68];for(let c of[-1,1]){At(n,s,.047,.124,10.505,c*1.219,2.564,0,.022),At(n,r,.072,.868,10.43,c*1.215,3.521,0,.028),At(n,r,.078,.908,10.42,c*1.212,1.832,0,.026);for(let h=0;h<8;h++){let u=-4.537+h*1.295;At(n,ci,.025,.753,1.222,c*1.26,3.514,u,.011),At(n,Sn,.026,.034,1.215,c*1.268,3.69,u,.008);let f=c===-1&&(h===0||h===3);At(n,ci,.028,f?1.543:.775,1.19,c*1.263,f?1.452:1.83,u,.011),f&&(At(n,r,.047,1.604,.063,c*1.27,1.443,u,.012),At(n,Sn,.051,.045,1.196,c*1.276,.668,u,.009))}for(let h of l)Un(n,Ve,.568,.058,c*1.227,.464,h,24),Dh(n,c*1.146,h,.465,.287,!1,!0);At(n,Ve,.21,.213,.119,c*1.287,1.994,-4.998,.029),At(n,Ci,.151,.146,.015,c*1.302,1.994,-4.931,.019),At(n,to,.381,.124,.094,c*.849,.846,-5.362,.04),At(n,Wa,.19,.052,.086,c*.907,.749,-5.36,.02),At(n,o,.15,.272,.075,c*.987,1.031,5.375,.029),At(n,Wa,.138,.057,.075,c*.987,1.203,5.375,.019),rs(n,"bus-livery",480,95,(h,u,f)=>{h.fillStyle="#efe6d1",h.textBaseline="middle",h.textAlign="center",h.font="bold 42px Arial, sans-serif",h.fillText("K O W L O O N   B U S",u/2,f/2)},[2.49,.48],[c*1.247,2.834,.72],c*Math.PI/2)}for(let c of[5.39,-5.39])At(n,s,2.2,.092,.042,0,2.518,c,.017);return rs(n,"bus-route-front",448,112,(c,h,u)=>{c.fillStyle="#1c2119",c.fillRect(0,0,h,u),c.fillStyle="#f6b842",c.textBaseline="middle",c.font="bold 73px monospace",c.fillText("1A",18,u*.51),c.font="bold 36px Arial, sans-serif",c.fillText("\u5C16\u6C99\u5480\u78BC\u982D",138,34),c.font="bold 30px Arial, sans-serif",c.fillText("STAR FERRY",138,79)},[1.89,.475],[0,2.634,-5.416],Math.PI),rs(n,"bus-route-rear",160,66,(c,h,u)=>{c.fillStyle="#1c2119",c.fillRect(0,0,h,u),c.fillStyle="#f6b842",c.font="bold 56px monospace",c.textAlign="center",c.textBaseline="middle",c.fillText("1A",h/2,u/2+2)},[.57,.238],[0,2.628,5.43]),l}function Ha(n,t){let e=new Map,i=new Set;n.updateMatrixWorld(!0),n.traverse(s=>{if(!s.isMesh)return;let r=s.material,o=r;t&&r!==ci&&r!==Ga&&!r.map&&!r.transparent&&(o=r.isMeshPhysicalMaterial?P_:I_);let a=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();i.add(s.geometry),a.applyMatrix4(s.matrixWorld);for(let l of Object.keys(a.attributes))!["position","normal"].includes(l)&&!(l==="uv"&&o.map)&&a.deleteAttribute(l);if(o.vertexColors){let l=a.getAttribute("position").count,c=new Float32Array(3*l),h=r.color;for(let u=0;u<l;u++)c.set([h.r,h.g,h.b],u*3);a.setAttribute("color",new Re(c,3))}e.has(o)||e.set(o,[]),e.get(o).push(a)}),n.clear();for(let[s,r]of e){let o=r.length===1?r[0]:qs(r);if(r.length>1)for(let l of r)l.dispose();let a=hi(n,o,s);s.transparent&&(a.castShadow=!1)}for(let s of i)s.dispose()}var Va=new Map;function Ya(n,t){let e=n==="player",i=n==="taxi",s=i||n==="bus"?n:`car:${t??"default"}`;if(!e&&Va.has(s))return Va.get(s).clone();let r=new fe;r.name=n;let o=new fe;if(r.add(o),n==="bus"){let f=V_(o);return Ha(o,!0),Sd(r,10.8,2.5,f),Va.set(s,r),r.clone()}let a=e?.351:.336,l=e?[-1.46,1.43]:[-1.49,1.46],c=tr(e?t??13770772:i?11936801:t??3559266);D_(o,c,e?Td:U_,l,a,e?49:25);let h=i?tr(12764355):c;O_(o,h,e?z_:i?N_:F_,n);let u=[];if(e){let f=B_(o,c,l);Ha(o,!1);for(let d of l)for(let m of[-1,1]){let x=Dh(r,m*.863,d,a,.242,!0),g=x.position.clone();x.position.set(0,0,0),x.removeFromParent(),Ha(x,!1),r.add(x),x.position.copy(g),u.push(x)}r.userData.wheels=u,r.userData.brake=f}else{k_(o,c,i),i&&H_(o);for(let f of l)for(let d of[-1,1])Dh(o,d*.839,f,a,.202);Ha(o,!0)}return Sd(r,4.63,1.94,l),e?r:(Va.set(s,r),r.clone())}var Xn=(n,t,e,i)=>n*e+t*i,eo=(n,t,e,i)=>n*i-t*e,Cd=(n,t,e)=>Math.max(t,Math.min(e,n));function Ed(n){let t=Math.sin(n.ang),e=Math.cos(n.ang);return[{x:t,z:-e,half:n.len/2},{x:e,z:t,half:n.width/2}]}function qa(n,t,e){return n.reduce((i,s)=>i+s.half*Math.abs(Xn(s.x,s.z,t,e)),0)}function Ad(n,t,e,i,s,r){let o=Xn(n.x,n.z,s,r),a=0;for(let l of t){let c=Xn(l.x,l.z,e,i),h=Xn(l.x,l.z,s,r)*l.half;Math.abs(c)<1e-8?a+=Math.abs(h):o+=Math.sign(c)*h}return[o-a,o+a]}function Rd(n,t,e,i,s,r,o){n.vx+=t*r,n.vz+=e*r,n.spin=Cd(n.spin+eo(i,s,t,e)*o,-3,3)}function Id(n,t){let e=Ed(n),i=Ed(t),s=1/0,r,o;for(let K of[...e,...i]){let mt=Xn(t.x-n.x,t.z-n.z,K.x,K.z),Z=qa(e,K.x,K.z)+qa(i,K.x,K.z)-Math.abs(mt);if(Z<0)return 0;if(Z<s){s=Z;let $=Math.sign(mt||Xn(n.vx-t.vx,n.vz-t.vz,K.x,K.z))||1;r=K.x*$,o=K.z*$}}let a=-o,l=r,[c,h]=Ad(n,e,r,o,a,l),[u,f]=Ad(t,i,-r,-o,a,l),d=(Math.max(c,u)+Math.min(h,f))/2,m=(Xn(n.x,n.z,r,o)+qa(e,r,o)+Xn(t.x,t.z,r,o)-qa(i,r,o))/2,x=r*m+a*d-n.x,g=o*m+l*d-n.z,p=r*m+a*d-t.x,y=o*m+l*d-t.z,v=1/n.mass,_=1/t.mass,S=v+_,b=12*v/(n.len**2+n.width**2),T=12*_/(t.len**2+t.width**2),A=t.vx-t.spin*y-n.vx+n.spin*g,w=t.vz+t.spin*p-n.vz-n.spin*x,M=-Xn(A,w,r,o);if(s>0){let K=(s+.001)/S;n.x-=r*K*v,n.z-=o*K*v,t.x+=r*K*_,t.z+=o*K*_}if(M<=0)return 0;let E=eo(x,g,r,o),C=eo(p,y,r,o),L=eo(x,g,a,l),z=eo(p,y,a,l),O=M*1.2/(S+E**2*b+C**2*T),N=E*L*b+C*z*T,Y=Xn(A,w,a,l)+O*N,G=O*.4,U=Cd(-Y/(S+L**2*b+z**2*T),-G,G),et=r*O+a*U,tt=o*O+l*U;return Rd(n,-et,-tt,x,g,v,b),Rd(t,et,tt,p,y,_,T),M}function Pd(n,t,e,i){let s=[],r=[15000286,1585216,4473926,9675180,15657441],o=729,a=0;function l(){return o=o*16807%2147483647,o/2147483647}function c(p,y,v,_){let S=t.pose(p,y,t.lane(p,_));if(S.x>1498&&S.x<1526&&S.z>3293&&S.z<3317||s.some(A=>Math.hypot(A.x-S.x,A.z-S.z)<8))return;let b=Ya(v,v==="car"?r[Math.floor(l()*r.length)]:void 0);n.add(b),b.position.set(S.x,.015,S.z),b.rotation.y=-S.ang;let T=v==="bus"?8:7.5+l()*5.2;s.push({...S,e:p,t:y,kind:v,lane:_,model:b,v:T,vx:T*p.dx,vz:T*p.dz,cruise:T,len:v==="bus"?10.8:4.7,width:v==="bus"?2.5:1.88,mass:v==="bus"?12900:v==="taxi"?1540:1410,spin:0,free:0,stuck:0})}function h(){for(let y=s.length-1;y>=0;y--){let v=s[y];(v.kill||Math.hypot(v.x-e.x,v.z-e.z)>245)&&(n.remove(v.model),s.splice(y,1))}let p=t.around(e.x,e.z,5);for(let y=0;y<130&&s.length<34;y++){let v=p[Math.floor(l()*p.length)];if(!v||v.len<8||!v.r.one&&v.r.w<5.7)continue;v.rev&&l()<.5&&(v=v.rev);let _=v.len*l(),S=t.pose(v,_),b=Math.hypot(S.x-e.x,S.z-e.z);if(b<(a<.1?32:94)||b>200)continue;let T=l();c(v,_,T<.12&&v.r.w>7&&v.r.kind==="primary"?"bus":T<.5?"taxi":"car",Math.floor(l()*v.r.lanes))}}function u(p){for(let v of s)n.remove(v.model);s.length=0,a=0;let y=p.e;for(let[v,_,S]of[[19,"taxi",0],[37,"bus",0],[54,"car",1],[86,"taxi",1]]){let b=t.nearest(p.x+v*y.dx,p.z+v*y.dz,y.ang,T=>T.r.name===y.r.name&&Math.cos(y.ang-T.ang)>.7);b&&b.d<5&&(_!=="bus"||b.e.r.w>6.6)&&c(b.e,b.t,_,S)}h()}function f(p,y){return p.r.tunnel!==y.r.tunnel&&(p.r.en!=="Cross-Harbour Tunnel"||y.r.en!=="Cross-Harbour Tunnel")}function d(p,y,v){let _=a;a+=p,Math.floor(a)!==Math.floor(_)&&h();for(let S of s){if(S.free>0){m(S,p);continue}let b=S.cruise,T=Math.sin(S.ang),A=-Math.cos(S.ang);for(let L of[...s,e]){if(L===S||f(S.e,L.e||v))continue;let z=L.x-S.x,O=L.z-S.z,N=z*T+O*A,Y=z*A-O*T;if(N>0&&N<24&&Math.abs(Y)<1.94){let G=N-(S.len+(L.len||4.8))*.5;b=Math.min(b,Math.max(0,(G-1.65)*1.4))}}let w=S.e,M=w.len-S.t;for(let L=0;L<6&&M<22;L++){if(w.b.signal){let O=Pi(Math.abs(w.dz)>=Math.abs(w.dx),y),N=M-S.len/2-.9;O!==2&&N>-.6&&(O===0||N>S.v*.8)&&(b=Math.min(b,Math.sqrt(Math.max(0,11*N)),Math.max(0,N*1.8)));break}let z=t.options(w);if(z.length!==1)break;w=z[0],M+=w.len}S.e.r.kind==="residential"&&(b=Math.min(7,b)),S.v=le(b,S.v-p*9,S.v+p*2.6),S.stuck=S.v<.1?S.stuck+p:0,S.stuck>27&&Math.hypot(S.x-e.x,S.z-e.z)>32&&(S.kill=!0),S.t+=p*S.v;for(let L=0;L<8&&S.t>S.e.len;L++){S.t-=S.e.len;let z=t.options(S.e).filter(N=>Math.abs(pn(N.ang-S.e.ang))<2.69);if(!z.length){S.kill=!0,S.t=S.e.len;break}let O=N=>Math.abs(pn(N.ang-S.e.ang))+(N.r.name===S.e.r.name?0:.7);z.sort((N,Y)=>O(N)-O(Y)),S.e=l()<.87?z[0]:z[Math.floor(l()*z.length)],S.lane=Math.min(S.e.r.lanes-1,S.lane)}let E=t.pose(S.e,S.t,t.lane(S.e,S.lane)),C=1-Math.exp(-p*7);if(S.rejoin){let L=Math.hypot(E.x-S.x,E.z-S.z);C=Math.min(C,(S.v+1.9)*p/Math.max(.01,L)),L<.53&&Math.abs(pn(E.ang-S.ang))<.15&&(S.rejoin=!1)}S.x=Tn(S.x,E.x,C),S.z=Tn(S.z,E.z,C),S.ang+=le(pn(E.ang-S.ang)*(1-Math.exp(-p*7)),-p*1.85,p*1.85),S.vx=S.v*Math.sin(S.ang),S.vz=-S.v*Math.cos(S.ang)}}function m(p,y){let v=p.x+y*p.vx,_=p.z+y*p.vz;p.ang+=y*p.spin,p.spin*=Math.exp(-2.35*y);let S=t.driveable(v,_,p.e),b=t.nearest(v,_,null,null,S,!0);if(b){let w=b.d-b.e.r.w/2+p.width*.42;if(w>0&&!i(v,_,b,S)){let M=(v-b.x)/b.d,E=(_-b.z)/b.d,C=Math.max(0,p.vx*M+p.vz*E);p.vx-=1.2*C*M,p.vz-=1.2*C*E,p.x=v-Math.min(.45,w)*M,p.z=_-Math.min(.45,w)*E}else p.x=v,p.z=_}let T=Math.hypot(p.vx,p.vz),A=Math.max(0,1-y*(.36+2.25/Math.max(.01,T)));if(p.vx*=A,p.vz*=A,p.v=T*A,p.free=Math.max(.001,p.free-y),p.free<=.001&&p.v<2.5){let w=t.nearest(p.x,p.z,p.ang,null,S);if(!w)return;p.e=w.e,p.t=w.t,p.stuck=0,p.free=0,p.spin=0,p.rejoin=!0;let M=1/0;for(let E=0;E<(p.e.r.one?p.e.r.lanes:1);E++){let C=t.pose(p.e,p.t,t.lane(p.e,E)),L=Math.hypot(p.x-C.x,p.z-C.z);L<M&&(p.lane=E,M=L)}}}function x(p,y){let v=(p.len+y.len)*.5+.65;if(Math.abs(p.x-y.x)>v||Math.abs(p.z-y.z)>v||f(p.e,y.e))return 0;let _=p.x,S=p.z,b=Id(p,y);if(b>0||_!==p.x||S!==p.z)for(let T of[p,y])T!==e&&(T.free=Math.max(T.free,Math.min(2.4,.65+b*.08)),T.stuck=0,T.kill=!1,T.v=Math.hypot(T.vx,T.vz));return b}function g(p){let y=e;y.e=p;let v=Math.sin(y.ang+y.slip),_=Math.cos(y.ang+y.slip);y.vx=y.v*v+y.side*_,y.vz=-y.v*_+y.side*v;let S=0;for(let b of s)S=Math.max(S,x(y,b));for(let b=0;b<s.length;b++){let T=s[b];if(!(T.free<=0))for(let A=0;A<s.length;A++){let w=s[A];A===b||A<b&&w.free>0||x(T,w)}}y.v=y.vx*v-y.vz*_,y.side=y.vx*_+y.vz*v;for(let b of s)b.lift=(b.free||b.rejoin)&&i.heightAt(b.x,b.z)||0,b.model.position.set(b.x,.015+b.lift,b.z),b.model.rotation.y=-b.ang;return S}return{update:d,init:u,collide:g,cars:s}}var so=new Set,zh=[],Nh=!1,Nd=0,Vh=0;function Gh(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length;so.size&&so.clear(),Nd=Vh=0;let r=Fd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,l=0,c=0;if(i&&(r=Z_(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}for(Ld(r,o,a,l,c);zh.length;)Ld(zh.pop(),o,a,l,c);return o}function Fd(n,t,e,i,s){let r=null,o=aM(n,t,e,i);if(Nd+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=i)r=zd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=zd(a/i|0,n[a],n[a+1],r);return r&&ro(r,r.next)&&(ao(r),r=r.next),r}function as(n,t=n){let e=t===n,i=n,s;do s=!1,i!==i.next&&(so.size===0||!so.has(i))&&(ro(i,i.next)||we(i.prev,i,i.next)===0)?((e||i===t)&&(t=i.prev),Nh=!0,ao(i),i=i.prev,s=!0):(e||i!==t)&&(i=i.next,s=!e);while(s||i!==t);return t}function Ld(n,t,e,i,s){s&&eM(n,e,i,s);let r=n,o=!1,a=s?G_(n):!1,l=0;for(;n.prev!==n.next;){let c=n.prev,h=n.next,u=we(c,n,h);if(u<0&&(a||(s?X_(n,e,i,s):W_(n)))){t.push(c.i,n.i,h.i),l-=u,ao(n),n=h,r=h;continue}if(a=!1,n=h,n===r){if(Nh=!1,n=as(n),Nh){r=n;continue}if(!o){n=Y_(n,t),r=n,o=!0;continue}q_(n);break}}Vh+=l}function G_(n){let t=n;do{if(we(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==n);return!0}function W_(n){let t=n.prev,e=n,i=n.next,s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&!(s===m.x&&a===m.y)&&Ja(s,a,r,l,o,c,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function X_(n,t,e,i){let s=n.prev,r=n,o=n.next,a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=kh(d,m,t,e,i),y=kh(x,g,t,e,i),v=n.prevZ;for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==o&&!(a===v.x&&h===v.y)&&Ja(a,h,l,u,c,f,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.prevZ}let _=n.nextZ;for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==o&&!(a===_.x&&h===_.y)&&Ja(a,h,l,u,c,f,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Y_(n,t){let e=n,i=!1;do{let s=e.prev,r=e.next.next;kd(s,e,e.next,r,!1)&&oo(s,r)&&oo(r,s)&&(t.push(s.i,e.i,r.i),Vh+=Math.abs(we(s,e,r)),ao(e),ao(e.next),e=n=r,i=!0),e=e.next}while(e!==n);return i?as(e):e}function q_(n){let t=n;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&sM(t,e)){let i=Hd(t,e);t=as(t,t.next),i=as(i,i.next),zh.push(i,t);return}e=e.next}t=t.next}while(t!==n)}var Fh=!1;function Z_(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Fd(n,a,l,i,!1);c===c.next&&so.add(c),s.push(iM(c))}s.sort($_),J_(n.length/i,t.length),Bd(e,e),Fh=!0;for(let r=0;r<s.length;r++)e=K_(s[r],e);return Fh=!1,as(e)}function $_(n,t){return n.x-t.x||n.y-t.y||(n.next.y-n.y)/(n.next.x-n.x)-(t.next.y-t.y)/(t.next.x-t.x)}function K_(n,t){let e=Q_(n,t);if(!e)return t;let i=Hd(e,n),s=i.next;Bd(e,s.next),as(i.prev,i);let r=e.prev;return we(r,e,n)===0&&(r.x-e.x)*(n.x-e.x)+(r.y-e.y)*(n.y-e.y)<0?e:as(e,e.next)}var Od=16,Ae=new Float64Array(0),Ka=0,Oh=[],Bh=[];function J_(n,t){let e=Math.ceil((n+2*t)/Od)+t+2;Ae.length<e*4&&(Ae=new Float64Array(e*4)),Ka=0}function Bd(n,t){let e=n;do{let i=Ka++;Oh[i]=e;let s=e.x,r=e.y,o=e.x,a=e.y,l=0;do{let h=e.next;e.z=i,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++l<Od&&e!==t);Bh[i]=e;let c=i*4;Ae[c]=s,Ae[c+1]=r,Ae[c+2]=o,Ae[c+3]=a}while(e!==t)}function j_(n,t){let e=n.z*4;t.x<Ae[e]&&(Ae[e]=t.x),t.y<Ae[e+1]&&(Ae[e+1]=t.y),t.x>Ae[e+2]&&(Ae[e+2]=t.x),t.y>Ae[e+3]&&(Ae[e+3]=t.y)}function Ud(n){let t=Bh[n];for(;t.prev.next!==t;)t=t.next;return Bh[n]=t,t}function Dd(n){let t=Oh[n];for(;t.prev.next!==t;)t=t.next;return Oh[n]=t,t}function Q_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ro(n,e))return e;for(let f=0,d=0;f<Ka;f++,d+=4){if(s<Ae[d+1]||s>Ae[d+3]||Ae[d]>i||Ae[d+2]<=r)continue;let m=Ud(f);e=Dd(f);do{if(ro(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let x=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=i&&x>r&&(r=x,o=e.x<e.next.x?e:e.next,x===i))return o}e=e.next}while(e!==m)}if(!o)return null;let a=o.x,l=o.y,c=Math.min(s,l),h=Math.max(s,l),u=1/0;for(let f=0,d=0;f<Ka;f++,d+=4){if(Ae[d+2]<a||Ae[d]>i||Ae[d+3]<c||Ae[d+1]>h)continue;let m=Ud(f);e=Dd(f);do{if(i>=e.x&&e.x>=a&&i!==e.x&&Ja(s<l?i:r,s,a,l,s<l?r:i,s,e.x,e.y)){let x=Math.abs(s-e.y)/(i-e.x);(oo(e,n)||e.y===s&&e.next.y===s&&e.next.x>i)&&(x<u||x===u&&(e.x>o.x||e.x===o.x&&tM(o,e)))&&(o=e,u=x)}e=e.next}while(e!==m)}return o}function tM(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}var fn=[],nr=[],os=new Uint32Array(0),no=new Uint32Array(0),io=new Uint32Array(256);function eM(n,t,e,i){let s=n,r=0;do s.z=kh(s.x,s.y,t,e,i),fn[r++]=s,s=s.next;while(s!==n);nM(r);let o=null;for(let a=0;a<r;a++){let l=fn[a];l.prevZ=o,o&&(o.nextZ=l),o=l}o.nextZ=null,fn.fill(null,0,r),nr.fill(null,0,r)}function nM(n){if(n<=32){for(let t=1;t<n;t++){let e=fn[t],i=e.z,s=t-1;for(;s>=0&&fn[s].z>i;)fn[s+1]=fn[s],s--;fn[s+1]=e}return}os.length<n&&(os=new Uint32Array(n),no=new Uint32Array(n),nr=new Array(n));for(let t=0;t<n;t++)os[t]=fn[t].z;Za(n,fn,os,nr,no,0),Za(n,nr,no,fn,os,8),Za(n,fn,os,nr,no,16),Za(n,nr,no,fn,os,24)}function Za(n,t,e,i,s,r){io.fill(0);for(let a=0;a<n;a++)io[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let l=io[a];io[a]=o,o+=l}for(let a=0;a<n;a++){let l=e[a],c=io[l>>>r&255]++;i[c]=t[a],s[c]=l}}function kh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function iM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ja(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function sM(n,t){let e=ro(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0;return n.next.i!==t.i&&(e||oo(n,t)&&oo(t,n)&&(we(n.prev,n,t.prev)!==0||we(n,t.prev,t)!==0))&&!rM(n,t)&&(e||oM(n,t))}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ro(n,t){return n.x===t.x&&n.y===t.y}function kd(n,t,e,i,s=!0){let r=we(n,t,e),o=we(n,t,i),a=we(e,i,n),l=we(e,i,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&l<0||a<0&&l>0)?!0:s?!!(r===0&&$a(n,e,t)||o===0&&$a(n,i,t)||a===0&&$a(e,n,i)||l===0&&$a(e,t,i)):!1}function $a(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function rM(n,t){let e=Math.min(n.x,t.x),i=Math.max(n.x,t.x),s=Math.min(n.y,t.y),r=Math.max(n.y,t.y),o=n;do{let a=o.next;if(o.x>i&&a.x>i||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==n.i&&a.i!==n.i&&o.i!==t.i&&a.i!==t.i&&kd(o,a,n,t))return!0;o=a}while(o!==n);return!1}function oo(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function oM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(i=!i),e=o}while(e!==n);return i}function Hd(n,t){let e=Hh(n.i,n.x,n.y),i=Hh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zd(n,t,e,i){let s=Hh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ao(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),Fh&&j_(n.prev,n.next)}function Hh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function aM(n,t,e,i){let s=n[t+1],r=0;for(let o=t,a=e-i;o<e;o+=i)r+=(n[a]-n[o])*(n[o+1]-s+(n[a+1]-s)),a=o;return r}var Wh=401;function ee(){return Wh=Wh*16807%2147483647,Wh/2147483647}function Xh(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new ze(i);return s.colorSpace=de,s.wrapS=s.wrapT=Tr,s.anisotropy=4,s}function Vd(n){let t=Xh(1024,512,(c,h,u)=>{let f=c.createLinearGradient(0,0,0,u);f.addColorStop(0,"#5997c7"),f.addColorStop(.44,"#fcf9f4"),f.addColorStop(.52,"#aaa69b"),f.addColorStop(1,"#48454a"),c.fillStyle=f,c.fillRect(0,0,h,u);for(let d=0;d<h;){let m=18+ee()*44,x=50+ee()*130;c.fillStyle=["#687787","#a7b1be","#353e46","#777477","#495256"][Math.floor(ee()*5)],c.fillRect(d,x,m,281-x);for(let g=x+3;g<280;g+=7)c.fillStyle=ee()<.8?"#213041":"#c2d2de",c.fillRect(d+1,g,m-2,3);d+=m+ee()*10}c.fillStyle="#fff",c.fillRect(100,55,145,78)});t.mapping=wr,n.environment=t,n.environmentIntensity=1.12,n.background=new Ft(13361902),n.fog=new la(12045270,.00415);let e=new $t(new ri(1350,48,32),new xn({side:Ye,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
 }`}));e.renderOrder=900,n.add(e);let i=new Ea(16771792,2.48);i.castShadow=!0,i.shadow.mapSize.set(1536,1536),Object.assign(i.shadow.camera,{left:-62,right:62,bottom:-62,top:62,near:1,far:350}),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-15e-5,i.shadow.normalBias=.045,i.shadow.radius=2,n.add(i,i.target,new Ta(15201023,12104105,1.68));let s=new fe;n.add(s);for(let c=0;c<2;c++){let h=[],u=[],f=240;for(let m=0;m<=f;m++){let x=m/f*Math.PI*2,g=1080-c*110,p=100+38*Math.sin(x*5+c*1.2)+36*Math.cos(x*11)+12*ee()+9*Math.sin(x*35)+45*Math.cos(2*x);h.push(Math.sin(x)*g,-25,Math.cos(x)*g,Math.sin(x)*g,p*(1-c*.23),Math.cos(x)*g);let y=2*m;m&&u.push(y-2,y-1,y,y,y-1,y+1)}let d=new ne;d.setAttribute("position",new Wt(h,3)),d.setIndex(u),s.add(new $t(d,new _e({color:c?10533060:11914198,side:xe,fog:!1})))}let r=new en(new Pe(1,1,1),new _e({fog:!1}),360),o=new me;for(let c=0;c<360;c++){let h=ee()*Math.PI*2,u=730+ee()*138,f=14+ee()**2*84;o.position.set(Math.sin(h)*u,f/2-4,Math.cos(h)*u),o.scale.set(13+ee()*24,f,14+ee()*14),o.rotation.y=ee()*1.4,o.updateMatrix(),r.setMatrixAt(c,o.matrix),r.setColorAt(c,new Ft().setHSL(.56,.17,.465+ee()*.08))}s.add(r);let a=new $t(new Le(32e3,32e3),new ba({color:3770519,shininess:36,specular:11462125}));a.rotation.x=-Math.PI/2,a.position.y=-1.2,n.add(a);let l=new F(9999,9999,9999);return(c,h,u)=>{e.position.copy(c.position),s.position.set(h.x,0,h.z);let f=h.x+Math.sin(h.ang)*18,d=h.z-Math.cos(h.ang)*18;(l.x-f)**2+(l.z-d)**2>16&&(l.set(f,0,d),i.position.set(f+72,161,d+54),i.target.position.copy(l),u.shadowMap.needsUpdate=!0)}}function lM(n){return Xh(512,512,(t,e,i)=>{if(t.fillStyle=["#56565a","#b7afa7","#6b8c51"][n],t.fillRect(0,0,e,i),n===1)for(let r=-1;r<17;r++)for(let o=-1;o<9;o++){t.fillStyle="rgba(90,65,55,"+ee()*.19+")";let a=(o+r%2*.5)*64;t.fillRect(a,r*32,64,32),t.strokeStyle="#867e76",t.strokeRect(a,r*32,64,32)}if(n===0)for(let r=0;r<320;r++){let o=ee()*512,a=ee()*512,l=4+ee()*100,c=t.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,ee()<.5?"#10101619":"#c7c2ac11"),c.addColorStop(1,"#77777700"),t.fillStyle=c,t.fillRect(o-l,a-l,2*l,2*l)}let s=t.getImageData(0,0,e,i);for(let r=0;r<s.data.length;r+=4){let o=(ee()+ee()-1)*(n===1?13:34);for(let a=0;a<3;a++)s.data[r+a]+=o}t.putImageData(s,0,0)})}function Gd(n,t){let e=[0,1,2].map(l=>new Be({map:lM(l),side:xe})),i=new Be({color:9538949,side:xe}),s=new Map,r=1e8,o=1e8;function a(l){let[c,h,u,f,d]=l,m=new fe;for(let[x,g]of[f,u,d].entries()){if(!g.length)continue;let p=[],y=[],v=[],_=[],S=[0,.135,.145][x],b=[7,5,6][x];for(let w of g){let M=[],E=[],C=p.length/3;for(let L of w){E.length&&M.push(E.length/2);let z=L.at(-1);for(let[O,N]of L){if(p.push(O,S,N),y.push(O/b,N/b),E.push(O,N),x===1&&(O!==z[0]||O%200)&&(N!==z[1]||N%200)){let[Y,G]=z;_.push(Y,-.14,G,O,S,N,Y,S,G,Y,-.14,G,O,-.14,N,O,S,N)}z=[O,N]}}for(let L of Gh(E,M))v.push(C+L)}let T=new ne;T.setAttribute("position",new Wt(p,3)),T.setAttribute("uv",new Wt(y,2)),T.setIndex(v),T.computeVertexNormals();let A=new $t(T,e[x]);if(A.receiveShadow=!0,m.add(A),_.length){let w=new ne;w.setAttribute("position",new Wt(_,3)),w.computeVertexNormals(),m.add(new $t(w,i))}}return n.add(m),s.set(l,m),m}return(l,c)=>{if(!(Math.hypot(l-r,c-o)<12)){r=l,o=c;for(let h of t.chunks){let u=Math.max(Math.abs(h[0]+100-l),Math.abs(h[1]+100-c)),f=s.get(h);!f&&u<535&&(f=a(h)),f&&(f.visible=u<535,u>850&&(n.remove(f),f.children.forEach(d=>d.geometry.dispose()),s.delete(h)))}}}}function Wd(n,t){let e=Xh(384,384,l=>{function c(h,u,f,d,m){let x=h+d*Math.cos(f),g=u+d*Math.sin(f);if(l.strokeStyle="#4d4536",l.lineWidth=m*m*.44,l.beginPath(),l.moveTo(h,u),l.lineTo(x,g),l.stroke(),m>1)for(let p=-1;p<=1;p++)c(x,g,f+p*(.43+ee()*.33)+ee()*.45-.225,d*(.56+ee()*.16),m-1);if(m<=3)for(let p=0;p<95;p++){let y=x+(ee()+ee()-1)*42,v=g+(ee()+ee()-1)*34;l.fillStyle="hsl("+(75+ee()*33)+"deg "+(23+ee()*21)+"% "+(21+ee()*19+(180-v)*.082)+"%)",l.beginPath(),l.ellipse(y,v,2+ee()*4,1+ee()*2,ee()*3,0,6.29),l.fill()}}c(192,384,-Math.PI/2,116,6)}),i=new Be({map:e,side:xe,alphaTest:.37}),s=new Le(1,1),r=new Map;for(let[l,c]of t){let h=Math.floor(l/96)+Math.floor(c/96)*1e3;r.has(h)||r.set(h,[]),r.get(h).push([l,c])}let o=[],a=new me;for(let l of r.values()){let c=new en(s,i,l.length*3),h=0;for(let[u,f]of l){let d=6.4+ee()*5.5,m=d*(.96+ee()*.27),x=ee()*3;for(let g=0;g<3;g++)a.position.set(u,d*.5,f),a.rotation.y=x+g*1.047,a.scale.set(m,d,1),a.updateMatrix(),c.setMatrixAt(h++,a.matrix)}c.castShadow=c.receiveShadow=!0,n.add(c),o.push([c,...l[0]])}return(l,c)=>{for(let[h,u,f]of o)h.visible=Math.abs(u-l)<200&&Math.abs(f-c)<200}}var Dt=n=>document.getElementById(n),ja=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',Xd={cam:"M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",map:"M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15M15 6v15",pause:"M6 5h3v14H6zM15 5h3v14h-3z",center:"M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0"};for(let n in Xd)Dt(n).innerHTML=ja(Xd[n]);for(let n of document.querySelectorAll(".close"))n.innerHTML=ja("M6 6l12 12M6 18L18 6");document.querySelectorAll(".touch button").forEach((n,t)=>n.innerHTML=ja(["M15 5l-7 7 7 7","M9 5l7 7-7 7","M5 11l7 7 7-7M5 5h14","M5 16l7-7 7 7M5 10l7-7 7 7"][t]));var qh=n=>Dt("audio").innerHTML=ja("M3 9h4l5-4v14l-5-4H3z "+(n?"M16 9q3 3 0 6M19 5q6 7 0 14":"M16 10l5 5m-5 0 5-5")),Yd;function ir(n){Dt("message").textContent=n,Dt("message").hidden=!1,clearTimeout(Yd),Yd=setTimeout(()=>Dt("message").hidden=!0,1900)}var Yh=n=>n>=1e3?(n/1e3).toFixed(2)+" km":Math.round(n)+" m",lo=Math.PI,co="#ffcd38";function cM(n){let t=Dt("dial").getContext("2d");t.clearRect(0,0,500,500),t.save(),t.translate(250,250);let e=t.createRadialGradient(0,0,15,0,0,242);e.addColorStop(0,"#0b151ea6"),e.addColorStop(.75,"#0b151ec9"),e.addColorStop(1,"#0b151e00"),t.fillStyle=e,t.fillRect(-250,-250,500,500);let i=lo*.78,s=lo*1.44,r=Math.min(1,n/150);function o(a,l,c,h,u){t.strokeStyle=u,t.lineWidth=h,t.beginPath(),t.arc(0,0,a,i+s*l,i+s*c),t.stroke()}o(228,0,1,7,"#ffffff59"),o(228,0,Math.max(.014,r),10,co),o(228,.885,1,7,"#ff634f");for(let a=0;a<=60;a++){let l=i+s*a/60;t.save(),t.rotate(l),t.fillStyle=a<r*60?co:a>52?"#ff6156":a%4?"#ffffff99":"white",t.fillRect(a%4?200:185,-2,a%4?11:26,a%4?3:5),t.restore()}t.restore()}function qd(n,t){n.beginPath();for(let[e,i]of t)n.lineTo(e,i)}function hM(n){let t=new Map,e=new Map,i={land:[],roads:[],buildings:[]};function s(a,l,c,h,u,f){a!=="buildings"&&i[a].push(l);for(let d=Math.floor((c-14)/512);d<=Math.floor((u+14)/512);d++)for(let m=Math.floor((h-14)/512);m<=Math.floor((f+14)/512);m++){let x=d+m*1e3;t.has(x)||t.set(x,{land:[],roads:[],buildings:[]}),t.get(x)[a].push(l)}}for(let a of n.chunks)s("land",a,a[0],a[1],a[0]+200,a[1]+200);for(let[a,l]of[["roads",n.roads],["buildings",n.buildings]])for(let c of l){let h=1/0,u=-1/0,f=1/0,d=-1/0;for(let[m,x]of c.p)h=Math.min(h,m),u=Math.max(u,m),f=Math.min(f,x),d=Math.max(d,x);s(a,c,h,f,u,d)}function r(a,l,c,h,u,f){let d=document.createElement("canvas");d.width=h*f,d.height=u*f;let m=d.getContext("2d");m.scale(f,f),m.translate(-l,-c),m.fillStyle="#1b475b",m.fillRect(l,c,h,u);for(let[x,g,p,y,v]of a.land)for(let[_,S]of[[p,"#26343d"],[y,"#26343d"],[v,"#275149"]]){m.fillStyle=S;for(let b of _){m.beginPath();for(let T of b)if(T.length){m.moveTo(...T[0]);for(let A of T)m.lineTo(...A);m.closePath()}m.fill("evenodd")}}m.fillStyle="#3d4d57";for(let x of a.buildings)qd(m,x.p),m.fill();m.lineJoin=m.lineCap="round";for(let x of[1,0])for(let g of a.roads){let p=/^(primary|trunk)$/.test(g.kind);f<1&&!p&&x||(m.lineWidth=Math.max(5,g.w)+(f<1&&p?4:0)+x*3,m.strokeStyle=x?"#16242d":g.tunnel?"#65d5e0":p?"#e4eaef":f<1?"#728996":"#a1b1ba",qd(m,g.p),m.stroke())}return d}let o;return(a,l,c,h,u,f,d)=>{if(d&&f<.47){o??(o=r(i,-5600,-2800,14800,13600,.2)),a.drawImage(o,-5600,-2800,14800,13600);return}let m=(d?l:Math.hypot(l,c))/f/2,x=(d?c:Math.hypot(l,c))/f/2;for(let g=Math.floor((h-m)/512);g<=Math.floor((h+m)/512);g++)for(let p=Math.floor((u-x)/512);p<=Math.floor((u+x)/512);p++){let y=g+p*1e3;t.has(y)&&(e.has(y)||(e.size>=28&&e.delete(e.keys().next().value),e.set(y,r(t.get(y),g*512-1,p*512-1,514,514,1))),a.drawImage(e.get(y),g*512-1,p*512-1))}}}function Zd(n,t,e,i,s){let r=hM(n),o=Dt("radar").getContext("2d"),a=Dt("big").getContext("2d"),l=Dt("atlas"),c=null,h=null,u=null,f=null,d=null,m=.56,x=0,g=0,p=0,y=-1,v="",_=0;function S(U){return!U||!d?null:t.route(d,U)}function b(U,et,tt,K){U.fillStyle="#14202c",U.beginPath(),U.arc(et,tt,K*1.35,0,2*lo),U.fill(),U.fillStyle=co,U.beginPath(),U.arc(et,tt,K,0,2*lo),U.fill()}function T(U,et,tt,K,mt,Z,$,dt){if(U.save(),U.fillStyle="#204658",U.fillRect(0,0,et,tt),U.translate(et/2,tt/2),U.rotate(-Z),U.scale($,$),U.translate(-K,-mt),r(U,et,tt,K,mt,$,dt),dt){let lt=new Set,ut=[];if(U.lineJoin="round",U.textAlign="center",$<.47)for(let[H,,it,D,wt]of Li){[e,c].some(ft=>ft&&Math.abs(ft.x-D)*$<55&&Math.abs(ft.z-wt)*$<25)&&(wt-=30/$);let ct=(D-K)*$,St=(wt-mt)*$;lt.has(H)||Math.abs(ct)>et/2-40||Math.abs(St)>tt/2-14||ut.some(([ft,Nt])=>Math.abs(ct-ft)<106&&Math.abs(St-Nt)<31)||(ut.push([ct,St]),lt.add(H),U.font="bold "+13/$+"px Arial",U.lineWidth=4/$,U.strokeStyle="#142633",U.strokeText(H,D,wt),U.fillStyle="#fff",U.fillText(H,D,wt))}if($>=.47)for(let H of n.roads){if(!H.en||lt.has(H.en)||$<.65&&H.kind!=="primary"||$<1.4&&!/primary|secondary/.test(H.kind))continue;let[it,D]=H.p[0],[wt,ct]=H.p.at(-1);if(Math.hypot(wt-it,ct-D)<28)continue;let St=(it+wt)/2,ft=(D+ct)/2,Nt=(St-K)*$,It=(ft-mt)*$;Math.abs(Nt)>et/2-73||Math.abs(It)>tt/2-25||ut.some(([P,R])=>Math.abs(Nt-P)<150&&Math.abs(It-R)<39)||(ut.push([Nt,It]),lt.add(H.en),U.font="bold "+13/$+"px Arial",U.lineWidth=3.5/$,U.strokeStyle="#16252e",U.strokeText(H.en,St,ft),U.fillStyle="#fff",U.fillText(H.en,St,ft))}if($>1.3){U.fillStyle="#26343e";for(let H of t.around(K,mt,Math.min(14,Math.ceil(Math.max(et,tt)/$/80))))!H.r.one||H.len<19||(U.save(),U.translate((H.a.x+H.b.x)/2,(H.a.z+H.b.z)/2),U.rotate(H.ang),U.beginPath(),U.moveTo(0,-3),U.lineTo(1.8,2),U.lineTo(-1.8,2),U.fill(),U.restore())}}let at=dt?h:f,bt=dt?c:u;if(at){U.beginPath();for(let lt of at.points)U.lineTo(lt.x,lt.z);U.lineJoin=U.lineCap="round",U.lineWidth=(dt?10:18)/$,U.strokeStyle="#5b4619",U.stroke(),U.lineWidth=(dt?6:12)/$,U.strokeStyle=co,U.stroke()}bt&&b(U,bt.x,bt.z,(dt?8:13)/$),U.translate(e.x,e.z),U.rotate(e.ang);let ot=(dt?16:31)/$;U.scale(ot,ot),U.fillStyle=co,U.strokeStyle="#15202b",U.lineWidth=.19,U.lineJoin="round",U.beginPath(),U.moveTo(0,-1.3),U.lineTo(.78,.92),U.lineTo(0,.56),U.lineTo(-.78,.92),U.closePath(),U.stroke(),U.fill(),U.restore(),dt||(U.save(),U.translate(et/2,tt/2),U.rotate(-Z),U.translate(0,-217),U.rotate(Z),U.fillStyle="#12202b",U.beginPath(),U.arc(0,0,29,0,2*lo),U.fill(),U.fillStyle="#fff",U.textAlign="center",U.font="bold 33px Arial",U.fillText("N",0,11),U.restore())}function A(){let U=a.canvas.clientWidth,et=a.canvas.clientHeight;if(!U||!et)return;let tt=Math.min(2,devicePixelRatio);a.canvas.width=U*tt,a.canvas.height=et*tt,a.setTransform(tt,0,0,tt,0,0),T(a,U,et,x,g,0,m,!0)}function w(U,et=!1){if(c=U,h=S(U),Dt("target").textContent=U?U.e.r.en||U.e.r.zh||"Side street":"Free drive",Dt("info").textContent=U?U.e.r.zh+" \xB7 "+(h?Yh(h.len)+" via mapped streets":"No through route found"):"Tap a road to plan a route or move your car. Drag to pan.",Dt("jump").disabled=!U,Dt("nav").disabled=!h,Dt("clear").hidden=!u,et&&U&&(x=U.x,g=U.z,m=.94,h)){let tt=h.points.map(at=>at.x),K=h.points.map(at=>at.z),mt=Math.min(...tt),Z=Math.max(...tt),$=Math.min(...K),dt=Math.max(...K);x=(mt+Z)/2,g=($+dt)/2,m=le(Math.min((a.canvas.clientWidth-82)/(Z-mt+20),(a.canvas.clientHeight-92)/(dt-$+20)),.027,1.12)}A()}let M=new Map;for(let U of t.links)U.r.en&&(M.has(U.r.en)||M.set(U.r.en,[]),M.get(U.r.en).push(U));let E=Li.map(U=>[U,cr(t,U)]).filter(([U,et])=>et),C=0;function L(){let U=Dt("search").value.trim().toLowerCase(),et=Dt("results");et.replaceChildren();function tt(K,mt,Z){let $=document.createElement("button"),dt=document.createElement("small");$.textContent=K,dt.textContent=mt,$.append(dt),$.onclick=()=>{w(Z,!0),Dt("target").textContent=K},et.append($)}for(let[K,mt]of E)(U?!K.join(" ").toLowerCase().includes(U):K[0]!=="Victoria Harbour"&&+(K[4]<1930)!==C)||tt(K[0]+"  "+K[1],K[2]+(K[6]?" \xB7 "+K[6]:""),mt);if(U)for(let[K,mt]of[...M].sort(([Z],[$])=>Z.localeCompare($))){if(!(K+" "+mt[0].r.zh).toLowerCase().includes(U))continue;let Z=mt.reduce((dt,at)=>dt.len>at.len?dt:at),$=t.nearest((Z.a.x+Z.b.x)/2,(Z.a.z+Z.b.z)/2,null,null,mt);if(tt(K,Z.r.zh+" \xB7 "+il($,Z.r).split(" \xB7")[0],$),et.childElementCount>48)break}et.childElementCount||(et.textContent="No matching streets or districts"),et.scrollTop=0,Dt("hkTab").classList.toggle("active",C===0&&!U),Dt("klTab").classList.toggle("active",C===1&&!U)}function z(U){C=U,Dt("search").value="",L(),x=U?250:1380,g=U?-230:5440,m=Math.min(a.canvas.clientWidth/(U?3700:14900),a.canvas.clientHeight/(U?5e3:9700)),A()}Dt("hkTab").onclick=()=>z(0),Dt("klTab").onclick=()=>z(1),Dt("search").oninput=L;function O(){s("atlas"),C=+(e.z<1930&&e.x<2e3&&e.x>-1200),Dt("search").value="",L(),x=e.x,g=e.z,m=.6,w(u,!0)}Dt("map").onclick=Dt("mini").onclick=O,Dt("jump").onclick=()=>{c&&(u=f=null,i(c),s(""))},Dt("nav").onclick=()=>{h&&(u=c,f=h,s(""))},Dt("clear").onclick=()=>{u=f=null,w(null)},Dt("center").onclick=()=>{x=e.x,g=e.z,m=.77,A()};function N(U){m=le(m*U,.021,4),A()}Dt("plus").onclick=()=>N(1.5),Dt("minus").onclick=()=>N(1/1.5),a.canvas.onwheel=U=>{U.preventDefault(),N(Math.exp(-U.deltaY*.002))};let Y;a.canvas.onpointerdown=U=>{a.canvas.setPointerCapture(U.pointerId),Y=[U.clientX,U.clientY,x,g]},a.canvas.onpointermove=U=>{Y&&(x=le(Y[2]-(U.clientX-Y[0])/m,-5600,8680),g=le(Y[3]-(U.clientY-Y[1])/m,-2540,10600),A())},a.canvas.onpointerup=U=>{if(Y&&Math.hypot(Y[0]-U.clientX,Y[1]-U.clientY)<6){let et=a.canvas.getBoundingClientRect(),tt=x+(U.clientX-et.x-et.width/2)/m,K=g+(U.clientY-et.y-et.height/2)/m,mt=t.nearest(tt,K,null,null,t.around(tt,K,3));mt&&mt.d<75&&w(mt)}Y=null},a.canvas.onpointercancel=()=>Y=null,window.addEventListener("resize",A);function G(U,et){d=U;let tt=Math.round(Math.abs(e.v)*3.6);y!==tt&&(y=tt,Dt("speed").textContent=tt,cM(tt)),Dt("gear").textContent=e.v<-.2?"R":tt?"D"+(e.gear||1):"N",Dt("trip").textContent=(e.trip/1e3).toFixed(2)+" KM";let K=U?.e.r;if(K?.en&&v!==K.en){v=K.en;let $=document.createElement("small");$.textContent=K.zh,Dt("street").replaceChildren(v,$)}let mt=K?.one&&e.v>2&&Math.cos(e.ang-U.e.ang)<-.68,Z=mt?"Wrong way \xB7 \u9006\u7DDA\u884C\u8ECA":il(e,K);if(Dt("area").textContent!==Z&&(Dt("area").textContent=Z,Dt("area").style.color=mt?"#ff735a":""),u&&et-_>.5&&(_=et,Math.hypot(e.x-u.x,e.z-u.z)<15?(u=f=null,ir("Destination reached")):f=S(u)),Dt("guide").hidden=!u,u){let $=f?.path,dt="Continue",at=0;if($){for(let ot=0;ot<$.length;ot++)if(at+=Math.hypot(f.points[ot].x-f.points[ot+1].x,f.points[ot].z-f.points[ot+1].z),$[ot+1]&&Math.abs(pn($[ot+1].ang-$[ot].ang))>.56){dt=pn($[ot+1].ang-$[ot].ang)<0?"Turn left":"Turn right";break}}let bt=document.createElement("b");bt.textContent=f?dt+" \xB7 "+Yh(at):"Recalculating",Dt("guide").replaceChildren(bt,f?Yh(f.len)+" left":u.e.r.en)}(et-p>.065||et===0)&&(p=et,T(o,512,512,e.x,e.z,e.ang,1.9-.012*Math.min(65,tt),!1))}return{open:O,update:G,navigate(U){u=U,f=S(U),G(d,0)}}}var sr=async n=>{Dt("load").textContent=n,await new Promise(t=>setTimeout(t,20))};async function uM(){let n=matchMedia("(pointer:coarse)").matches,t=new aa({canvas:Dt("view"),antialias:!n,powerPreference:"high-performance",alpha:!1}),e=new ca,i=new Je(60,1,.12,1600),s=!n,r=0,o=1;t.shadowMap.enabled=!0,t.shadowMap.type=Aa,t.shadowMap.autoUpdate=!1;let a={x:0,z:0,ang:0,v:0,steer:0,trip:0,slip:0},l=new Set,c="",h=0,u=0,f=0,d=0,m=0,x=0,g,p,y=0,v=null,_=0,S=!1,b=-10,T=0,A=-1,w=iu(),M=null,E=null,C=!1,L=!1,z=.8,O=Qa();try{L=localStorage.getItem("hk-muted")==="1";let V=localStorage.getItem("hk-level");V!==null&&Number.isFinite(+V)&&(z=le(+V,.01,1))}catch{}function N(){let V=C&&!c&&!document.hidden;E?.volume(V?z:0),qh(C),Dt("audio").setAttribute("aria-pressed",String(C))}function Y(){if(!L)try{if(!M){let V=window.AudioContext||window.webkitAudioContext;if(!V){ir("Audio unavailable");return}M=new V({latencyHint:"interactive"}),E=su(M,w),E.ready.then(B=>{B.includes(!1)&&ir("Some sounds could not load")})}M.state!=="running"&&M.resume().catch(()=>{C=!1,N()}),C=!0,N()}catch(V){console.warn("Audio unavailable",V),C=!1,N()}}function G(){L=C,!L&&z===0&&(z=.8,Dt("volume").value=80),L?(C=!1,N()):Y();try{localStorage.setItem("hk-muted",L?"1":"0")}catch{}}Dt("volume").value=Math.round(z*100),Dt("volume").oninput=V=>{z=+V.target.value/100,z>0?(L=!1,Y()):(L=!0,C=!1,N());try{localStorage.setItem("hk-level",String(z||.8)),localStorage.setItem("hk-muted",L?"1":"0")}catch{}};function U(){let V=innerWidth,B=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((s?21e5:93e4)/V/B),s?1.65:1.2)*o),t.setSize(V,B,!1),i.aspect=V/B,i.updateProjectionMatrix(),Dt("quality").textContent=s?"Graphics \xB7 High":"Graphics \xB7 Eco",t.shadowMap.needsUpdate=!0}addEventListener("resize",U),U();let et=await fetch("kowloon.bin");if(!et.ok)throw Error("Map download failed. Reload to try again.");let tt=JSON.parse(md(pd(new Uint8Array(await et.arrayBuffer())))),K=jh(tt),mt=ru(K,tt),Z=[];for(let V of K.nodes.values()){let B=V.out.find(yt=>!yt.r.tunnel);if(!V.signal||!B)continue;let zt=B.r.w/2+.54;Z.push({x:V.x+B.dz*zt,z:V.z-B.dx*zt,north:Math.abs(B.dz)>=Math.abs(B.dx)})}let $=new URLSearchParams(location.search),dt=V=>Li.find(B=>B[0].toLowerCase()===$.get(V)?.toLowerCase()||B[1]===$.get(V)),at=cr(K,dt("start")||Li[0]),bt=new fe;e.add(bt);let ot=ed(e,tt);await sr("Mapping Hong Kong\u2026");let lt=Vd(e),ut=Gd(bt,tt),H=Wd(bt,tt.trees.filter(([V,B])=>!(Math.abs(V-1500)<147&&Math.abs(B-3310)<52||V>1020&&V<1420&&B>1e3&&B<3020&&K.nearest(V,B,null,yt=>yt.r.en==="Cross-Harbour Tunnel")?.d<12)));ut(at.x,at.z),H(at.x,at.z),await sr("Painting lanes and crossings\u2026");let it=_d(bt,tt);it(at.x,at.z,0),await sr("Laying tramlines\u2026");let D=$f(bt,tt,K),wt=Qf(bt,tt);await sr("Building the skyline\u2026");let ct=td(bt,tt),St=yd(bt,tt.buildings.filter(V=>!ct.has(V)),tt.roads.filter(V=>!V.tunnel),{x:at.x,z:at.z,radius:175}),ft=Ya("player",14691353);e.add(ft),await sr("Starting traffic\u2026");let Nt=Pd(e,K,a,mt),It=rd(bt,tt);function P(V){c=V,l.clear(),v=null,document.querySelectorAll(".down").forEach(B=>B.classList.remove("down")),Dt("atlas").hidden=V!=="atlas",Dt("pauseScreen").hidden=V!=="pauseScreen",Dt("hud").hidden=!!V,N(),m=performance.now()}function R(V){if(!V)return;let B=K.pose(V.e,V.t,K.lane(V.e,Math.floor((V.e.r.lanes-1)/2)));Object.assign(a,B,{v:0,side:0,spin:0,mass:1690,len:4.63,width:1.94,steer:0,slip:0,lift:0,roll:0,pitch:0,onMedian:!1}),u=B.ang,f=d=0,g=V,_=0,O=Qa(),a.gear=1,T=0,Nt.init(V),ut(B.x,B.z),H(B.x,B.z),St.update(B.x,B.z,5),t.shadowMap.needsUpdate=!0,p?.update(V,0)}function q(V){V<2||x-A<.16||(A=x,T=Math.max(T,Math.min(.19,V*.008)),C&&E?.impact(V))}function nt(){h=(h+1)%3,d=f=0,u=a.ang,ir(["Chase camera","Bonnet camera","High chase camera"][h])}function ht(){R(K.nearest(a.x,a.z,a.ang)||at),P(""),ir("Back on the road")}p=Zd(tt,K,a,R,P),R(at),qh(!1),dt("to")&&p.navigate(cr(K,dt("to"))),Dt("audio").onclick=()=>G(),Dt("cam").onclick=nt,Dt("pause").onclick=()=>P("pauseScreen"),Dt("resume").onclick=()=>P(""),Dt("reset").onclick=ht,Dt("quality").onclick=()=>{s=!s,o=1,r=-500,U()},document.querySelectorAll(".close").forEach(V=>V.onclick=()=>P(""));let st={ArrowUp:"KeyW",ArrowDown:"KeyS",ArrowLeft:"KeyA",ArrowRight:"KeyD"};addEventListener("keydown",V=>{if(V.code==="Escape"||V.code==="KeyP"&&V.target!==Dt("search")){V.repeat||P(c?"":"pauseScreen");return}if(V.target===Dt("search")&&!Dt("atlas").hidden)return;if(V.code==="KeyM"){V.repeat||(c==="atlas"?P(""):p.open());return}if(c)return;let B=st[V.code]||V.code;["KeyW","KeyA","KeyS","KeyD","Space"].includes(B)&&(V.preventDefault(),!V.repeat&&!L&&(!C||M?.state!=="running")&&Y(),l.add(B)),V.repeat||{KeyC:nt,KeyR:ht,KeyF:()=>G(),KeyH:()=>{Y(),C&&E?.honk(!0)}}[B]?.()}),addEventListener("keyup",V=>{l.delete(st[V.code]||V.code),V.code==="KeyH"&&E?.honk(!1)}),addEventListener("blur",()=>{E?.honk(!1),l.clear(),!c&&Math.abs(a.v)>1&&P("pauseScreen")}),document.addEventListener("visibilitychange",()=>{document.hidden&&!c&&P("pauseScreen")});for(let V of document.querySelectorAll("[data-key]"))V.onpointerdown=B=>{B.preventDefault(),(!C||M?.state!=="running")&&Y(),V.setPointerCapture(B.pointerId),V.classList.add("down"),l.add(V.dataset.key)},V.onlostpointercapture=V.onpointercancel=V.onpointerup=B=>{V.classList.remove("down"),l.delete(V.dataset.key),B.type==="pointerup"&&!L&&M?.state!=="running"&&Y()};Dt("view").onpointerdown=V=>{v=[V.clientX,V.clientY,f,d],Dt("view").setPointerCapture(V.pointerId)},Dt("view").onpointermove=V=>{v&&(f=v[2]-(V.clientX-v[0])*.006,d=le(v[3]+(V.clientY-v[1])*.006,-.25,.61))},Dt("view").onpointerup=Dt("view").onpointercancel=()=>v=null;let Pt=V=>+l.has(V);function Et(V){let B=a,zt=Pt("KeyW"),yt=Pt("KeyS"),Xt=Pt("Space"),Yt=Pt("KeyD")-Pt("KeyA"),Kt=Math.abs(B.v);!S&&(zt||yt)&&(S=!0,Dt("hint").style.opacity="0"),Xt?B.v=Math.sign(B.v)*Math.max(0,Kt-14.2*V):zt&&B.v<0||yt&&B.v>0?(B.v=Math.sign(B.v)*Math.max(0,Kt-12.4*V),_=.27):zt?(B.v+=V*(7.7-Kt*.129),_=0):yt?_<=0?B.v=Math.max(-10,B.v-V*5):_-=V:(_=0,B.v=Math.sign(B.v)*Math.max(0,Kt-V*(.63+.032*Kt))),B.v-=B.v*Kt*.0024*V;let k=1-Math.exp(-V*(Yt?6.7:10.5));B.steer=Tn(B.steer,Yt,k);let gt=B.steer*(.635/(1+Kt*.046)),Q=le(B.v*Math.tan(gt)/2.77,-1.33,1.33);B.slip=Tn(B.slip,Xt?le(-Q*.45,-.64,.64):0,1-Math.exp(-V*(Xt?5:3.9))),B.side*=Math.exp(-V*3.6),B.spin*=Math.exp(-V*3.8);let rt=B.x,Tt=B.z;B.ang+=V*(Q*(Xt?1.45:1)+B.spin),B.x+=V*(Math.sin(B.ang+B.slip)*B.v+Math.cos(B.ang+B.slip)*B.side),B.z+=V*(-Math.cos(B.ang+B.slip)*B.v+Math.sin(B.ang+B.slip)*B.side),Nt.update(V,x,g.e),q(Nt.collide(g.e));let{ang:Mt,x:Ht,z:se}=B,Ce=K.driveable(Ht,se,g.e),qt=K.nearest(Ht,se,null,null,Ce,!0),Ze=qt?.e.r,Ge=(Ze?.w||0)/2-.73,Ii=qt&&qt.d>Ge&&mt(Ht,se,qt,Ce);if(qt&&qt.d>Ge&&!Ii&&B.onMedian&&qt.d>Ge+.75)Ht=rt,se=Tt,B.v*=-.12,B.side=0;else if(qt&&qt.d>Ge&&!Ii){let rr=qt.d-Ge,Dn=(Ht-qt.x)/qt.d,ls=(se-qt.z)/qt.d,or=Math.sign(B.v)*(Math.sin(Mt)*Dn-Math.cos(Mt)*ls);if(Ht-=Dn*rr,se-=ls*rr,B.side*=Math.exp(-10*V),or>.2){let ho=Math.cos(Mt-qt.e.ang)>0?qt.e.ang:qt.e.ang+Math.PI;Kt>2&&(Mt+=pn(ho-Mt)*Math.min(1,V*5)),B.v*=Math.exp(-V*(or*9))}}(Ht!==rt||se!==Tt)&&(B.onMedian=!!Ii),Ii?.height&&(B.v*=Math.exp(-V*.26)),B.x=Ht,B.z=se,B.ang=Mt,ou(mt,B,V,Ze?.one&&!Ze.tunnel&&qt.d>Ge-1.15),eu(O,B,zt,yt,Xt,V)&&C&&E?.shift(),y+=B.v*V,B.trip+=Math.abs(B.v)*V,g=K.nearest(Ht,se,Mt,null,Ce)||g}let _t=new F;function Jt(V){let B=a,zt=Math.abs(B.v);u+=pn(B.ang-u)*(1-Math.exp(-V*8.7)),v||(f*=Math.exp(-V*6),d*=Math.exp(-V*6));let yt=ot(B,g,bt,Nt);ft.position.set(B.x,yt?.217:.017+B.lift,B.z),ft.rotation.order="YXZ",ft.rotation.y=-B.ang,ft.rotation.x=B.pitch,ft.rotation.z=B.roll+B.steer*Math.min(zt/340,.04),ft.userData.wheels.forEach((gt,Q)=>{gt.rotation.order="YXZ",gt.rotation.x=-y/.351,Q<2&&(gt.rotation.y=-B.steer*.34)}),ft.userData.brake.emissiveIntensity=Pt("KeyS")||Pt("Space")?2.7:.66;let Xt=(h===1?B.ang:u)+f,Yt=i.aspect<1,Kt=(Yt?73:59)+zt*.24;if(i.fov!==Kt&&(i.fov=Kt,i.updateProjectionMatrix()),h===1)i.position.set(B.x+Math.sin(B.ang)*1.09,1.36,B.z-Math.cos(B.ang)*1.09),_t.set(i.position.x+Math.sin(Xt)*12,1.03+d*9,i.position.z-Math.cos(Xt)*12);else{let gt=(h===2?10.6:7.75)+(Yt?1.3:0)+zt*.025,Q=(h===2?5.45:3.16)+d*5;for(let rt=2.8;rt<=gt;rt+=.6){let Tt=B.x-Math.sin(Xt)*rt,Mt=B.z+Math.cos(Xt)*rt,Ht=K.nearest(Tt,Mt,null,null,K.around(Tt,Mt),!0);if(Ht&&Ht.d>Ht.e.r.w/2+1.5&&!mt(Tt,Mt,Ht)){gt=rt-.45;break}}i.position.set(B.x-Math.sin(Xt)*gt,Math.max(1.85,Q),B.z+Math.cos(Xt)*gt),_t.set(B.x+Math.sin(Xt)*5.5,1.12+d*2,B.z-Math.cos(Xt)*5.5)}yt&&(i.position.y=Math.min(4.12,i.position.y+.2),_t.y+=.2),i.position.y+=B.lift*(h===1?1:.55),_t.y+=B.lift*.5,T>1e-4&&(i.position.y+=T*Math.sin((x-A)*82),i.position.x+=T*.6*Math.cos((x-A)*69),T*=Math.exp(-V*10)),i.lookAt(_t),It(B.x,B.z,x),it(B.x,B.z,x);let k=D(B.x,B.z,x);wt(B.x,B.z,x),lt(i,B,t),ut(B.x,B.z),H(B.x,B.z),St.update(B.x,B.z,1),C&&E?.update(B,O,Nt.cars,k,Xt,yt,h,B.v>0?Pt("KeyS"):Pt("KeyW"),Pt("Space"),V,Z,x);for(let gt of[St])for(let Q of gt.children){let rt=Q.geometry;if(!rt)continue;rt.boundingSphere||rt.computeBoundingSphere();let Tt=rt.boundingSphere.center;Q.visible=Math.hypot(Tt.x+Q.position.x-B.x,Tt.z+Q.position.z-B.z)<rt.boundingSphere.radius+(gt===St?s?465:340:s?198:140)}(x-b>1/30||x===0)&&(p.update(g,x),b=x),t.render(e,i)}function pt(V){let B=le((V-m)*.001,0,.22);if(m=V,!c){B>.052&&r>=0&&o>.6?++r>7&&(o=Math.max(.58,o*.79),r=0,U()):r>0&&r--,x+=B;let zt=Math.ceil(B*75);for(let yt=0;yt<zt;yt++)Et(B/zt);Jt(B)}requestAnimationFrame(pt)}await sr("Starting engine\u2026"),Jt(0),Dt("cover").hidden=!0,m=performance.now(),requestAnimationFrame(pt)}uM().catch(n=>{console.error(n),Dt("load").textContent=n.message.includes("WebGL")?"This game requires WebGL 2. Enable hardware acceleration to drive.":n.message});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
