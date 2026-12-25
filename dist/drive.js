(()=>{var _s;function fu(n){if(n.length!==1521*1401)throw new Error("Invalid Hong Kong elevation grid");_s=n}function Ot(n,t){if(!_s)return 0;let e=(n+5800)*.1,i=(t+3e3)*.1,s=Math.floor(e),r=Math.floor(i);if(s<0||s>=1520||r<0||r>=1400)return 0;let o=r*1521+s,a=e-s,l=i-r,c=_s[o],h=_s[o+1521+1];if(a>=l){let f=_s[o+1];return(c+(f-c)*a+(h-f)*l)*.02}let u=_s[o+1521];return(c+(u-c)*l+(h-u)*a)*.02}var wo=26,Cp=650,du=-24,pu=n=>n*n*(3-2*n);function Bi(n,t){let e=t<2007,i=e?1095.89:2915.56,s=e?1:-1,r=(t-i)*s;if(r<=wo)return Ot(n,t);let o=r-wo,a=Math.min(1,o/Cp);if(a===1)return du;let l=Math.min(12,o),c=wo+l*(1-l/24),h=pu(Math.min(1,o/55)),f=Ot(e?1092:1344,i+s*(wo+6)),d=e?.17:.5,m=h===1?f:Ot(n-(r-c)*d,i+s*c)*(1-h)+f*h;return m+(du-m)*pu(a)}function To(n,t=Ot,e=3){let i=Math.sin(n.ang)*e,s=-Math.cos(n.ang)*e;return(t(n.x+i,n.z+s)-t(n.x-i,n.z-s))/(2*e)}function ul(n,t,e){let i=e?Bi:Ot,s=Math.cos(t.ang)*.86,r=Math.sin(t.ang)*.86,o=(i(t.x+s,t.z+r)-i(t.x-s,t.z-r))/1.72,a=To(t,i,t.kind==="bus"?3.2:1.45),l=i(t.x,t.z)+(e?.2:0);return n.position.set(t.x,l+.017+(t.lift||0),t.z),n.rotation.set(Math.atan(a)+(t.pitch||0),-t.ang,Math.atan(o)+(t.roll||0),"YXZ"),l}function mu(n,t,e){if(!n)return 0;let i=n-9.81*t/Math.hypot(1,t)*e;return n*i>0?i:0}var ce=(n,t,e)=>Math.max(t,Math.min(n,e)),wn=n=>Math.atan2(Math.sin(n),Math.cos(n)),Dn=(n,t,e)=>n+(t-n)*e;function gu(n){let t=new Map,e=new Map,i=[],s=new Map;function r([g,x]){let p=g+","+x;return t.has(p)||t.set(p,{x:g,z:x,out:[]}),t.get(p)}for(let[g,x,p]of n.bans)s.has(g)||s.set(g,{no:new Set,only:new Set}),s.get(g)[p.startsWith("only")?"only":"no"].add(x);function o(g,x,p){let _=x.x-g.x,v=x.z-g.z,y=Math.hypot(_,v),S={a:g,b:x,r:p,len:y,dx:_/y,dz:v/y,ang:Math.atan2(_,-v),id:i.length};return g.out.push(S),i.push(S),S}let a=(g,x)=>Math.floor(g/40)+Math.floor(x/40)*1e3;for(let g of n.roads){let x=r(g.p[0]);for(let p of g.p.slice(1)){let _=r(p);if(x===_)continue;let v=o(x,_,g);g.one||(v.rev=o(_,x,g));for(let y=0;y<=Math.ceil(v.len/15);y++){let S=a(Dn(x.x,_.x,y/Math.ceil(v.len/15)),Dn(x.z,_.z,y/Math.ceil(v.len/15)));e.has(S)||e.set(S,[]);let M=e.get(S);M.at(-1)!==v&&M.push(v)}x=_}}for(let g of n.signals||[]){let x=t.get(g.join(","));x&&(x.signal=!0)}function l(g,x,p=1){let _=a(g,x),v=new Set;for(let y=-p;y<=p;y++)for(let S=-p;S<=p;S++){let M=e.get(_+y*1e3+S);if(M)for(let T of M)v.add(T)}return[...v]}function c(g,x,p,_,v=l(g,x),y=!1){let S=1/0,M;for(let T of v){if(_&&!_(T))continue;p!=null&&T.rev&&Math.cos(p-T.ang)<0&&(T=T.rev);let E=ce((g-T.a.x)*T.dx+(x-T.a.z)*T.dz,0,T.len),w=T.a.x+E*T.dx,b=T.a.z+E*T.dz,A=Math.hypot(w-g,b-x),C=A-(y?T.r.w*.5:0)+(p==null?0:1.5*(1-Math.cos(p-T.ang)));C<S&&(S=C,M={e:T,t:E,x:w,z:b,d:A})}return M}function h(g,x,p){return l(g,x).filter(_=>!p.r.tunnel&&!_.r.tunnel?!0:_.dz*p.dz<=0?!1:_.r.en==="Cross-Harbour Tunnel"&&p.r.en===_.r.en)}function u(g){if(g.options)return g.options;let x=s.get(g.r.id),p=g.b.out.filter(_=>_.b!==g.a&&!x?.no.has(_.r.id));return x?.only.size&&p.some(_=>x.only.has(_.r.id))&&(p=p.filter(_=>x.only.has(_.r.id))),g.options=p}function f(g,x){if(!g||!x)return null;let p=[],_=new Map,v=new Map;function y(M,T,E){if(_.has(M)&&_.get(M)<=T)return;_.set(M,T),v.set(M,E);let w=p.length,b={e:M,d:T,f:T+Math.hypot(x.x-M.b.x,x.z-M.b.z)};for(;w>0&&p[w-1>>1].f>b.f;)p[w]=p[w-1>>1],w=w-1>>1;p[w]=b}let S=g.e===x.e&&x.t<g.t?{...g.e}:g.e;if(y(S,g.e.len-g.t,null),!g.e.r.one){let M=g.e.b.out.find(T=>T.b===g.e.a);M&&y(M,g.t,null)}for(;p.length;){let{e:M,d:T}=p[0],E=p.pop();if(p.length){let w=0;for(;2*w+1<p.length;){let b=2*w+1;if(b+1<p.length&&p[b+1].f<p[b].f&&b++,p[b].f>=E.f)break;p[w]=p[b],w=b}p[w]=E}if(!(T>_.get(M))){if((M===x.e||!M.r.one&&M.b===x.e.a&&M.a===x.e.b)&&(v.get(M)||(M===g.e?x.t>=g.t:x.t<=g.t))){let w=[];for(let A=M;A;A=v.get(A))w.push(A);w.reverse();let b=[g,...w.slice(1).map(A=>A.a),x];return{path:w,points:b,len:b.slice(1).reduce((A,C,I)=>A+Math.hypot(C.x-b[I].x,C.z-b[I].z),0)}}for(let w of u(M))y(w,T+w.len+Math.abs(wn(M.ang-w.ang))*4,M)}}return null}function d(g,x=0){let p=g.r.lanes;return g.r.one?((p-1)/2-ce(x,0,p-1))*g.r.w/p:p>1?g.r.w/Math.max(p,2)*.5:0}function m(g,x,p=d(g)){return{x:g.a.x+x*g.dx+g.dz*p,z:g.a.z+x*g.dz-g.dx*p,ang:g.ang}}return{nodes:t,links:i,around:l,driveable:h,nearest:c,options:u,route:f,pose:m,lane:d}}function ki(n,t){let e=(t+(n?0:16))%32;return e<12.5?2:e<15?1:0}var Rp=n=>{let t=ce(n,0,1);return t*t*(3-2*t)};function Ip(n){let t=n.createBuffer(1,Math.floor(n.sampleRate*.78),n.sampleRate),e=t.getChannelData(0),i=[[748,.19,7.2],[1332,.31,12],[1915,.21,17],[2590,.12,27],[3416,.07,42]],s=[0,.142];for(let r=0;r<e.length;r++){let o=0;for(let a of s){let l=r/n.sampleRate-a;if(l<0)continue;let c=Math.min(1,l*900);for(let[h,u,f]of i)o+=c*u*Math.sin(2*Math.PI*h*l)*Math.exp(-l*f)}e[r]=o*.68}return t}function xu(n,t,e){let i=p=>n.createPeriodicWave(new Float32Array(p.length),new Float32Array(p)),s=i([0,.64,.88,.45,.37,.15,.16,.09]),r=i([0,.84,.35,.6,.18,.35,.18,.11,.07,.08]),o=i([0,.17,.39,.06,.14,.04,.11]);function a(p,_){let v=n.createStereoPanner(),y=n.createGain();y.gain.value=0,y.connect(v).connect(t);let S=n.createBiquadFilter();S.type="lowpass",S.Q.value=.25,S.connect(y);let M=n.createOscillator();M.setPeriodicWave(p?o:s);let T=n.createGain();T.gain.value=0,M.connect(T).connect(S),M.start();let E=n.createBufferSource();E.buffer=e,E.loop=!0;let w=n.createBiquadFilter();w.type="bandpass",w.Q.value=p?.92:.66;let b=n.createGain();return b.gain.value=0,E.connect(w).connect(b).connect(S),E.start(0,e.duration*(_+.5)/8),{pan:v,reach:y,air:S,motor:M,tone:T,rolling:E,road:w,texture:b,key:null,bus:!1,bell:null}}let l=Array.from({length:5},(p,_)=>a(!1,_)),c=Array.from({length:2},(p,_)=>a(!0,_+5)),h=0,u=0,f,d=4,m;function g(p,_){m??(m=Ip(n));let v=n.createBufferSource();v.buffer=m;let y=n.createGain();y.gain.value=.58,v.connect(y).connect(p.reach),v.onended=()=>{v.disconnect(),y.disconnect(),p.bell===v&&(p.bell=null)},v.start(_),p.bell=v}function x(p,_,v,y,S,M){let T=[];for(let b of _){let A=b.kind==="bus";if(!y&&(!b.model?.visible||!!b.e?.r.tunnel!==S))continue;let C=y||A?75:62,I=b.x-v.x,D=b.z-v.z,H=I*I+D*D;if(H>=C*C)continue;let U=y?b.id:b,B=p.find(z=>z.key===U),k=Math.sqrt(H);T.push({item:b,key:U,distance:k,dx:I,dz:D,range:C,bus:A,voice:B,rank:k/C-(B?.065:0)})}let E=T.sort((b,A)=>b.rank-A.rank).slice(0,p.length),w=new Set(E.map(b=>b.voice));for(let b of p)w.has(b)||(b.key=null,b.reach.gain.setTargetAtTime(0,M,.055),b.bell&&(b.bell.stop(M),b.bell=null));for(let b of E){let{item:A,key:C,distance:I,dx:D,dz:H,range:U,bus:B}=b,k=b.voice||p.find(N=>N.key===null),z=y?A.speed:Math.abs(A.v),$=Math.max(1.5,I),Q=A.x-k.x,tt=A.z-k.z,ht=Math.hypot(Q,tt),G=y&&b.voice&&ht>.002&&ht<4,K=y?G?z*Q/ht:0:A.vx,pt=y?G?z*tt/ht:0:A.vz,at=(D*(v.vx-K)+H*(v.vz-pt))/$,It=343/(343-ce(at,-55,55)),rt=ce((D*v.rightX+H*v.rightZ)/Math.max(3,I),-.88,.88),ot=Rp(1-I/U)/(1+I/(y||B?13:9)),lt=ce(z/(y?10:15),0,1.2),W=y?40+z*7:B?28+z*1.35:36+z*2.15;!y&&k.bus!==B&&(k.motor.setPeriodicWave(B?r:s),k.bus=B),k.key=C,k.x=A.x,k.z=A.z,k.pan.pan.setTargetAtTime(rt,M,.06);let nt=y?.15:B?.2:.16;k.reach.gain.setTargetAtTime(ot*nt,M,.065),k.air.frequency.setTargetAtTime(660+3300*ot,M,.09),k.motor.frequency.setTargetAtTime(W*It,M,.11),k.tone.gain.setTargetAtTime(y?.14*lt:.23+.17*lt,M,.09),k.rolling.playbackRate.setTargetAtTime(It*(.84+.27*lt),M,.09),k.road.frequency.setTargetAtTime(y?580+510*lt:(B?260:450)+500*lt,M,.12),k.texture.gain.setTargetAtTime(y?.57*lt:.04+.44*lt,M,.09),y&&z>3&&I<19&&at>.3&&h>=d&&(g(k,M),d=h+17+h*3.71%11)}}return(p,_,v,y,S,M)=>{if(h+=M,u+=M,u<1/30&&S===f)return;u=0,f=S;let T={x:p.x,z:p.z,vx:p.v*Math.sin(p.ang),vz:-p.v*Math.cos(p.ang),rightX:Math.cos(y),rightZ:Math.sin(y)},E=n.currentTime;x(l,_,T,!1,S,E),x(c,S?[]:v,T,!0,S,E)}}var Nn=n=>ce(n,0,1),Ms=n=>Nn(n)**2*(3-2*Nn(n)),vu=[112,75,54,42,34,27];function fl(){return{gear:1,rpm:910,load:0,shift:0,lock:0,throttle:!1,coast:0}}function yu(n,t,e,i,s,r){let o=Math.abs(t.v)*3.6,a=t.v<-.15,l=!!(!s&&(a?i:e));n.lock=Math.max(0,n.lock-r),n.shift=Math.max(0,n.shift-r),n.coast=l?0:n.coast+r;let c=n.gear;if(a||o<10)n.gear=1;else if(!n.lock){let x=o*vu[c-1];c<6&&x>(n.coast>.52?3100:5460)?n.gear++:c>1&&x<(l?2040:1380)&&n.gear--}let h=n.gear!==c&&o>10&&!a;h&&(n.shift=.18,n.lock=.5);let u=l?Nn(1-.18*Nn(o/160)+(t.grade||0)*(a?-1:1)*1.4):0;n.load=Dn(n.load,u,1-Math.exp(-r*(l?10:6)));let f=a?99:vu[n.gear-1],d=Ms(o/22),m=910+1450*n.load,g=ce(Math.max(910,m*(1-d)+d*o*f),900,6650);return n.rpm=Dn(n.rpm,g,1-Math.exp(-r*(n.shift?17:10))),n.throttle=l,t.gear=n.gear,h}var _u=["idle","cruise","power","city","rubber","horn","hit"];function Mu(){return Object.fromEntries(_u.map(n=>[n,fetch("sfx/"+n+".wav").then(t=>{if(!t.ok)throw Error("Sound "+n+" unavailable");return t.arrayBuffer()}).catch(()=>null)]))}function bu(n,t){let e=n.createGain(),i=n.createGain(),s=n.createGain(),r=n.createDynamicsCompressor();r.threshold.value=-12,r.ratio.value=5,r.knee.value=8,r.attack.value=.003,r.release.value=.16,s.gain.value=0;let o=n.createWaveShaper();o.curve=Float32Array.from({length:2049},(rt,ot)=>{let lt=ot/1024-1,W=Math.abs(lt);return W<=.72?lt:Math.sign(lt)*(.72+.25*Math.tanh((W-.72)/.25))}),e.connect(r).connect(o).connect(s).connect(n.destination);let a=(rt,ot,lt=.7)=>{let W=n.createBiquadFilter();return W.type=rt,W.frequency.value=ot,W.Q.value=lt,W},l=a("lowpass",15200);i.connect(l).connect(e);function c(rt,ot=0){let lt=n.createGain();return lt.gain.value=ot,lt.connect(rt),lt}let h=(rt,ot,lt=.045)=>rt.setTargetAtTime(ot,n.currentTime,lt);function u(rt){let ot=n.createBuffer(1,Math.round(n.sampleRate*rt),n.sampleRate),lt=ot.getChannelData(0);for(let W=0;W<lt.length;W++)lt[W]=Math.random()*2-1;return ot}let f=u(2.9);function d(rt,ot,lt=0){let W=n.createBufferSource(),nt=c(ot);return W.buffer=rt,W.loop=!0,W.connect(nt),W.start(n.currentTime,lt),(N,_t=1,ut=.052)=>{h(nt.gain,N,ut),h(W.playbackRate,_t,.035)}}let m={},g={},x=a("lowpass",2800);x.connect(e);let p=Promise.all(_u.map(async rt=>{let ot=await t[rt];if(!ot)return!1;try{let lt=await n.decodeAudioData(ot.slice(0));return m[rt]=lt,rt==="city"||rt==="rubber"?g[rt]=d(lt,i):["idle","cruise","power"].includes(rt)&&(g[rt]=d(lt,x)),!0}catch{return!1}})),_=n.createConvolver(),v=n.createBuffer(2,Math.floor(n.sampleRate*1.25),n.sampleRate);for(let rt=0;rt<2;rt++){let ot=v.getChannelData(rt);for(let lt=0;lt<ot.length;lt++){let W=lt/n.sampleRate;W>.023&&(ot[lt]=(Math.random()*2-1)*.035*Math.exp(-5.7*W))}for(let[lt,W]of[[.013,.49],[.032,.28],[.056,.21],[.097,.14]])ot[Math.floor((lt+rt*.004)*n.sampleRate)]+=W}_.normalize=!1,_.buffer=v;let y=c(r),S=a("lowpass",3850);e.connect(S).connect(_).connect(y);let M=xu(n,i,f);function T(rt,ot,lt){let W=a("bandpass",rt,ot);return W.connect(i),d(f,W,lt)}let E=T(680,.69,.23),w=T(146,1.2,.96),b=T(350,.5,1.72),A=a("bandpass",500,.9);A.connect(x);let C=d(f,A,.74),I=n.createOscillator(),D=c(e);I.connect(D),I.start();function H(rt,ot,lt=.14){let W=n.currentTime,nt=n.createOscillator(),N=c(e),_t=n.createBufferSource(),ut=a("lowpass",ot*5);nt.frequency.setValueAtTime(ot,W),nt.frequency.exponentialRampToValueAtTime(ot*.45,W+lt),N.gain.setValueAtTime(0,W),N.gain.linearRampToValueAtTime(rt,W+.003),N.gain.exponentialRampToValueAtTime(1e-4,W+lt),_t.buffer=f,_t.connect(ut).connect(N),nt.connect(N),nt.start(W),_t.start(W,Math.random()),nt.stop(W+lt),_t.stop(W+lt)}function U(rt){let ot=Nn(rt/21);if(H(.09+.23*ot,100+Math.random()*30,.12+.19*ot),!m.hit||rt<3.5)return;let lt=n.createBufferSource();lt.buffer=m.hit,lt.playbackRate.value=1.08-.18*ot+Math.random()*.09;let W=c(i,.12+.65*ot);lt.connect(W),lt.start(n.currentTime)}let B=null,k=!1,z=!1,$=0;function Q(rt){k=rt;let ot=n.currentTime;if(!rt){if(B){let nt=Math.max(ot,$+.145);B.g.gain.setTargetAtTime(0,nt,.024),B.src.stop(nt+.15),B=null}return}if(!m.horn){z=!0;return}if(B)return;let lt=n.createBufferSource(),W=c(i);lt.buffer=m.horn,lt.loop=!0,lt.connect(W),$=ot,W.gain.setTargetAtTime(.51,ot,.011),lt.start(ot),B={src:lt,g:W}}p.then(()=>{if(z&&m.horn){let rt=!k;Q(!0),rt&&Q(!1)}z=!1});let tt=0,ht=-1,G=n.createStereoPanner();G.connect(i);function K(rt){let ot=n.createBuffer(1,Math.round(n.sampleRate/rt),n.sampleRate),lt=ot.getChannelData(0);for(let W=0;W<lt.length&&W<n.sampleRate*.044;W++){let nt=W/n.sampleRate;lt[W]=Math.min(1,nt*1900)*Math.exp(-157*nt)*(.53*Math.sin(6283*nt)+.27*Math.sin(12930*nt)+.32*(Math.random()*2-1))}return d(ot,G)}let pt=K(8),at=K(1.2);function It(rt,ot,lt,W,nt,N,_t,ut,Tt,mt,Ft=[],wt=0){let L=Math.abs(rt.v),R=ot.rpm,Z=ot.load,it=n.currentTime,ft=Ms((R-1040)/650),st=Ms((R-2050)/1260),Ut=1-.64*Ms(ot.shift/.12),Mt=(.29+.42*Z)*Ut*(_t===1?.83:1);g.idle?.(Math.sqrt(1-ft)*(.28+.13*Z),ce(R/1020,.75,1.66)),g.cruise?.(Math.sqrt(ft*(1-st))*Mt,ce(R/1490,.66,2.23)),g.power?.(Math.sqrt(st)*Mt*.88,ce(R/4695,.43,1.5)),h(x.frequency,(_t===1?.66:1)*(920+R*.38+Z*3600),.07),h(A.frequency,260+R*.17),C(.22*Z*Ut);let gt=Nn(L/39);E(.33*Math.pow(gt,.75),.77+gt*.72),w(.38*Math.sqrt(gt),.8+gt*.48),b(.58*gt*gt,.8+gt*.5),h(I.frequency,175+L*43),h(D.gain,rt.v<-.2?.019*Nn(L/5):0);let ee=Math.abs(rt.steer)*L*L/(1+.046*L),dt=Math.max(Tt?1:0,ut?.38:0,Nn((ee-53)/95),Nn(Math.abs(rt.side)/5),Nn(Math.abs(rt.slip)*2));g.rubber?.(.46*dt*Ms((L-1)/6),.84+.27*gt+.07*dt,.045),Math.abs(rt.lift-tt)>.012&&it-ht>.1&&L>1.8&&(ht=it,H(.04+.1*Nn(L/20),94,.12)),tt=rt.lift,g.city?.(N?0:.132-.075*gt,1,.36),h(y.gain,N?.63:.043,.14),h(l.frequency,_t===1?3900:14700,.12);let Bt=24,q=0,F=!1;if(!N)for(let Nt of Ft){let Kt=Nt.x-rt.x,V=Nt.z-rt.z;if(Math.abs(Kt)>Bt||Math.abs(V)>Bt)continue;let xt=Math.hypot(Kt,V);xt>=Bt||(Bt=xt,q=ce((Kt*Math.cos(nt)+V*Math.sin(nt))/Math.max(3,Bt),-.9,.9),F=ki(!Nt.north,wt)===2)}let Yt=.135*Ms(1-Bt/24);h(G.pan,q,.08),pt(F?Yt:0),at(F?0:Yt*1.15),M(rt,lt,W,nt,N,mt)}return{ready:p,update:It,impact:U,honk:Q,shift:()=>H(.057,138,.097),volume(rt){h(s.gain,rt,.032),rt||(z=!1,Q(!1))}}}function ml(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[l,c]=n[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(i=!i)}return i}var dl=(n,t,e)=>ml(n[0],t,e)&&!n.slice(1).some(i=>ml(i,t,e)),pl=(n,t)=>Math.floor(n/200)+1e3*Math.floor(t/200);function Su(n,t){let e=new Map(t.chunks.map(([r,o,a,l,c])=>[pl(r,o),{walk:a,road:l,grass:c,blocks:[]}]));for(let{p:r}of t.buildings){let o=1/0,a=1/0,l=-1/0,c=-1/0;for(let[h,u]of r)o=Math.min(o,h),l=Math.max(l,h),a=Math.min(a,u),c=Math.max(c,u);for(let h=Math.floor((o-1)/200);h<=Math.floor((l+1)/200);h++)for(let u=Math.floor((a-1)/200);u<=Math.floor((c+1)/200);u++)e.get(h+u*1e3)?.blocks.push({p:r,x0:o-1,z0:a-1,x1:l+1,z1:c+1})}function i(r,o){let a=e.get(pl(r,o));return a?a.road.some(l=>dl(l,r,o))?0:a.grass.some(l=>dl(l,r,o))?.145:a.walk.some(l=>dl(l,r,o))?.135:null:null}function s(r,o,a,l){if(!a||!a.e.r.one||a.e.r.tunnel||a.e.r.en==="Cross-Harbour Tunnel")return null;let{e:c}=a,h=r-a.x,u=o-a.z,f=a.d-c.r.w/2;if(f<-.8||f>8)return null;let d=c.dx*u-c.dz*h;if(Math.abs(d)<.78*a.d)return null;for(let m of l||n.around(r,o)){if(m===c||!m.r.one||m.r.tunnel||m.r.en==="Cross-Harbour Tunnel")continue;let g=c.dx*m.dx+c.dz*m.dz,x=c.r.name&&m.r.name===c.r.name;if(Math.abs(g)<.78||g>0&&!x||g<0&&d<0)continue;let p=ce((r-m.a.x)*m.dx+(o-m.a.z)*m.dz,0,m.len),_=r-m.a.x-m.dx*p,v=o-m.a.z-m.dz*p,y=Math.hypot(_,v);if(h*_+u*v>-.66*a.d*y||Math.abs(m.dx*v-m.dz*_)<.77*y||f+y-m.r.w/2>(x?15:4.5))continue;let S=e.get(pl(r,o));if(!S)return null;for(let T of S.blocks){if(r<T.x0||r>T.x1||o<T.z0||o>T.z1)continue;if(ml(T.p,r,o))return null;let E=T.p.at(-1);for(let w of T.p){let b=w[0]-E[0],A=w[1]-E[1],C=ce(((r-E[0])*b+(o-E[1])*A)/(b*b+A*A||1),0,1);if(Math.hypot(r-E[0]-C*b,o-E[1]-C*A)<.93)return null;E=w}}let M=i(r,o);if(M!=null)return{height:M}}return null}return s.heightAt=i,s}function wu(n,t,e,i){let s=Math.sin(t.ang),r=Math.cos(t.ang),o=(f,d)=>i?n.heightAt(t.x+s*f+r*d,t.z-r*f+s*d)??0:0,a=o(1.46,-.863),l=o(1.46,.863),c=o(-1.43,-.863),h=o(-1.43,.863),u=1-Math.exp(-e*22);t.lift+=((a+l+c+h)/4-t.lift)*u,t.pitch+=((a+l-c-h)/5.78-t.pitch)*u,t.roll+=((l+h-a-c)/3.452-t.roll)*u}var Hi=[["Causeway Bay","\u9285\u947C\u7063","Hennessy Road",1478,3302,90,"SOGO crossing"],["Central","\u4E2D\u74B0","Chater Road",-1114,3138,107,"Statue Square & Court of Final Appeal"],["Admiralty","\u91D1\u9418","Queensway",-660,3460,285,"Bank of China Tower"],["Wan Chai","\u7063\u4ED4","Johnston Road",320,3670,80,"Tram corridor"],["Sheung Wan","\u4E0A\u74B0","Des Voeux Road Central",-1890,2610,110,"Western Market district"],["Sai Ying Pun","\u897F\u71DF\u76E4","Des Voeux Road West",-3030,2455,265],["Kennedy Town","\u5805\u5C3C\u5730\u57CE","Belcher's Street",-4296,2978,260],["Happy Valley","\u8DD1\u99AC\u5730","Wong Nai Chung Road",1470,4350,180,"Racecourse"],["Tin Hau","\u5929\u540E","King's Road",2220,3010,0],["Fortress Hill","\u70AE\u53F0\u5C71","King's Road",2440,2440,55],["North Point","\u5317\u89D2","King's Road",3150,2090,85],["Quarry Bay","\u9C02\u9B5A\u6D8C","King's Road",4210,2410,150],["Taikoo","\u592A\u53E4","King's Road",4720,2780,100],["Sai Wan Ho","\u897F\u7063\u6CB3","Shau Kei Wan Road",5440,3130,100],["Shau Kei Wan","\u7B72\u7B95\u7063","Shau Kei Wan Road",6e3,3320,100],["Chai Wan","\u67F4\u7063","Chai Wan Road",7200,4800,90],["Aberdeen","\u9999\u6E2F\u4ED4","Aberdeen Main Road",-1500,6840,80],["Wong Chuk Hang","\u9EC3\u7AF9\u5751","Wong Chuk Hang Road",-95,6600,85],["Ap Lei Chau","\u9D28\u8137\u6D32","Main Street, Ap Lei Chau",-1360,7410,90],["Repulse Bay","\u6DFA\u6C34\u7063","Repulse Bay Road",3100,7980,150],["Stanley","\u8D64\u67F1","Stanley Main Street",4290,10140,140],["Pok Fu Lam","\u8584\u6276\u6797","Pok Fu Lam Road",-3440,5130,155],["Mid-Levels","\u534A\u5C71\u5340","Robinson Road",-1880,3340,80],["The Peak","\u5C71\u9802","Peak Road",-2050,4478,117],["Tai Hang","\u5927\u5751","Tai Hang Road",2230,4e3,180],["Cyberport","\u6578\u78BC\u6E2F","Cyberport Road",-3870,5720,160],["Chung Hom Kok","\u8202\u574E\u89D2","Chung Hom Kok Road",3390,9770,90],["Tai Tam","\u5927\u6F6D","Tai Tam Road",5300,6910,185],["Mong Kok","\u65FA\u89D2","Nathan Road",-54,-927,350,"Argyle Centre"],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Salisbury Road",200,1693,270,"The Peninsula"],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Nathan Road",231,1594,357,"Chungking Mansions"],["Jordan","\u4F50\u6566","Temple Street",-18,464,0,"Night market district"],["Yau Ma Tei","\u6CB9\u9EBB\u5730","Nathan Road",72,-285,350],["Prince Edward","\u592A\u5B50","Prince Edward Road West",-157,-1530,90],["Tsim Sha Tsui East","\u5C16\u6771","Mody Road",683,1450,90],["Hung Hom","\u7D05\u78E1","Cross-Harbour Tunnel",1082,1030,170,"Kowloon portal"],["Victoria Harbour","\u7DAD\u591A\u5229\u4E9E\u6E2F","Cross-Harbour Tunnel",1218,1900,170,"Southbound bore"],["West Kowloon","\u897F\u4E5D\u9F8D","Austin Road West",-646,721,270],["Tai Kok Tsui","\u5927\u89D2\u5480","Tai Kok Tsui Road",-890,-1040,340],["Ho Man Tin","\u4F55\u6587\u7530","Waterloo Road",238,-560,20],["Tsim Sha Tsui","\u5C16\u6C99\u5480","Canton Road",-137,1375,175,"Harbour City"]];function Mr(n,t){let[e,i,s,r,o,a]=t,l=n.links.filter(f=>f.r.en===s),c=a*Math.PI/180;if(!l.length)return;let h=n.nearest(r,o,null,f=>Math.cos(f.ang-c)>.45,l),u=n.nearest(r,o,null,null,l);return h&&h.d<u.d+22?h:u}function gl({x:n,z:t},e){if(e?.tunnel)return"Victoria Harbour \xB7 \u7DAD\u591A\u5229\u4E9E\u6E2F";let i=t>1930||n>2e3||n<-1200,s=1/0,r;for(let o of Hi){if(o[0]==="Victoria Harbour"||o[4]>1930!==i)continue;let a=(o[3]-n)**2+(o[4]-t)**2;a<s&&(s=a,r=o)}return r[0]+" \xB7 "+r[1]}var Vi=10,Qe=1e-8,Eu=n=>n[0],Au=n=>n[2],xl=n=>n[0]-n[2];function Cu(n,t,e){return n.map((i,s)=>i+(t[s]-i)*e)}function Ru(n,t,e){let i=[],s=[],r=n.at(-1),o=t(r)-e;for(let a of n){let l=t(a)-e;if(o<-Qe&&l>Qe||o>Qe&&l<-Qe){let c=Cu(r,a,o/(o-l));i.push(c),s.push(c)}l<=Qe&&i.push(a),l>=-Qe&&s.push(a),r=a,o=l}return[i,s]}function Tu(n,t,e){let i=1/0,s=-1/0;for(let o of n){let a=t(o);i=Math.min(i,a),s=Math.max(s,a)}let r=Math.floor((i+Qe)/Vi)*Vi;for(let o=r+Vi;o<s-Qe;o+=Vi){let[a,l]=Ru(n,t,o);a.length>=3&&e(a,r),n=l,r=o}n.length>=3&&e(n,r)}function br(n,t){function e(i){let s=0;for(let r=2;r<i.length;r++){let[o,,a]=i[0],[l,,c]=i[r-1],[h,,u]=i[r];s+=(l-o)*(u-a)-(c-a)*(h-o)}Math.abs(s)<=Qe||t(i.map(([r,o,a,...l])=>[r,o+Ot(r,a),a,...l]))}Tu(n,Eu,(i,s)=>{Tu(i,Au,(r,o)=>{let a=!1,l=!1,c=s-o;for(let h of r){let u=xl(h)-c;a||(a=u<-Qe),l||(l=u>Qe)}if(a&&l)for(let h of Ru(r,xl,c))e(h);else e(r)})})}function vl(n,t,e){let i=[0,1];for(let r of[Eu,Au,xl]){let o=r(n),a=r(t),l=Math.min(o,a),c=Math.max(o,a);for(let h=Math.floor(l/Vi+1)*Vi;h<c-Qe;h+=Vi){let u=(h-o)/(a-o);u>Qe&&u<1-Qe&&i.push(u)}}i.sort((r,o)=>r-o);let s=-1;for(let r of i){if(r-s<=Qe)continue;let o=Cu(n,t,r);o[1]+=Ot(o[0],o[2]),e(o),s=r}}function Iu(n,t){let e=[],i=[];for(let s=0;s<n.length;s+=9){let r=[];for(let o=s;o<s+9;o+=3){let a=Array.from(n.slice(o,o+3));t&&a.push(...t.slice(o,o+3)),r.push(a)}br(r,o=>{for(let a=2;a<o.length;a++)for(let l of[o[0],o[a-1],o[a]])e.push(l[0],l[1],l[2]),t&&i.push(l[3],l[4],l[5])})}return{positions:e,colors:i}}function Pu(n){let t=[];for(let e=0;e<n.length;e+=6){let i;vl(Array.from(n.slice(e,e+3)),Array.from(n.slice(e+3,e+6)),s=>{i&&t.push(...i,...s),i=s})}return t}var Pp=0,Lu=1,Lp=2;var Ba=1,zp=2,ri=3,Ii=0,Je=1,_e=2,Ci=0,ks=1,zu=2,Uu=3,Du=4,Up=5,Ki=100,Dp=101,Np=102,Fp=103,Op=104,Bp=200,kp=201,Hp=202,Vp=203,jl=204,Ql=205,Gp=206,Wp=207,Xp=208,Yp=209,qp=210,Zp=211,$p=212,Kp=213,Jp=214,tc=0,ec=1,nc=2,Ws=3,ic=4,sc=5,rc=6,oc=7,ka=0,jp=1,Qp=2,Ri=0,t0=1,e0=2,n0=3,i0=4,s0=5,r0=6,o0=7;var Yf=300,Xs=301,Ys=302,Fr=303,ac=304,Ha=306,Or=1e3,Qi=1001,lc=1002,pn=1003,a0=1004;var Eo=1005;var Ye=1006,yl=1007;var ts=1008;var ci=1009,qf=1010,Zf=1011,Br=1012,xh=1013,es=1014,qn=1015,$r=1016,vh=1017,yh=1018,qs=1020,$f=35902,Kf=1021,Jf=1022,kn=1023,jf=1024,Qf=1025,Hs=1026,Zs=1027,Kr=1028,_h=1029,td=1030,Mh=1031;var bh=1033,ta=33776,ea=33777,na=33778,ia=33779,cc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,xc=37809,vc=37810,yc=37811,_c=37812,Mc=37813,bc=37814,Sc=37815,wc=37816,Tc=37817,Ec=37818,Ac=37819,Cc=37820,Rc=37821,sa=36492,Ic=36494,Pc=36495,ed=36283,Lc=36284,zc=36285,Uc=36286;var ra=2300,Dc=2301,_l=2302,Nu=2400,Fu=2401,Ou=2402;var l0=3200,c0=3201;var Va=0,h0=1,Ai="",de="srgb",nr="srgb-linear",Ga="linear",xe="srgb";var bs=7680;var Bu=519,u0=512,f0=513,d0=514,nd=515,p0=516,m0=517,g0=518,x0=519,ku=35044,Sh=35048;var Hu="300 es",ai=2e3,oa=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,Lr=Math.PI/180,kr=180/Math.PI;function os(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function Xe(n,t,e){return Math.max(t,Math.min(e,n))}function wh(n,t){return(n%t+t)%t}function v0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function y0(n,t,e){return n!==t?(e-n)/(t-n):0}function zr(n,t,e){return(1-e)*n+e*t}function _0(n,t,e,i){return zr(n,t,1-Math.exp(-e*i))}function M0(n,t=1){return t-Math.abs(wh(n,t*2)-t)}function b0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function S0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function w0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function T0(n,t){return n+Math.random()*(t-n)}function E0(n){return n*(.5-Math.random())}function A0(n){n!==void 0&&(Vu=n);let t=Vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function C0(n){return n*Lr}function R0(n){return n*kr}function I0(n){return(n&n-1)===0&&n!==0}function P0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function L0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function z0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qe={DEG2RAD:Lr,RAD2DEG:kr,generateUUID:os,clamp:Xe,euclideanModulo:wh,mapLinear:v0,inverseLerp:y0,lerp:zr,damp:_0,pingpong:M0,smoothstep:b0,smootherstep:S0,randInt:w0,randFloat:T0,randFloatSpread:E0,seededRandom:A0,degToRad:C0,radToDeg:R0,isPowerOfTwo:I0,ceilPowerOfTwo:P0,floorPowerOfTwo:L0,setQuaternionFromProperEuler:z0,normalize:tn,denormalize:Fs},yt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],g=s[0],x=s[3],p=s[6],_=s[1],v=s[4],y=s[7],S=s[2],M=s[5],T=s[8];return r[0]=o*g+a*_+l*S,r[3]=o*x+a*v+l*M,r[6]=o*p+a*y+l*T,r[1]=c*g+h*_+u*S,r[4]=c*x+h*v+u*M,r[7]=c*p+h*y+u*T,r[2]=f*g+d*_+m*S,r[5]=f*x+d*v+m*M,r[8]=f*p+d*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new te;function id(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function U0(){let n=aa("canvas");return n.style.display="block",n}var Gu={};function Ir(n){n in Gu||(Gu[n]=!0,console.warn(n))}function D0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function N0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function F0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(n.r=li(n.r),n.g=li(n.g),n.b=li(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(n.r=Vs(n.r),n.g=Vs(n.g),n.b=Vs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ai?Ga:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wu=[.64,.33,.3,.6,.15,.06],Xu=[.2126,.7152,.0722],Yu=[.3127,.329],qu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[nr]:{primaries:Wu,whitePoint:Yu,transfer:Ga,toXYZ:qu,fromXYZ:Zu,luminanceCoefficients:Xu,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:Wu,whitePoint:Yu,transfer:xe,toXYZ:qu,fromXYZ:Zu,luminanceCoefficients:Xu,outputColorSpaceConfig:{drawingBufferColorSpace:de}}});var Ss,Nc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ss===void 0&&(Ss=aa("canvas")),Ss.width=t.width,Ss.height=t.height;let i=Ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},O0=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bl(s[o].image)):r.push(bl(s[o]))}else r=bl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var B0=0,on=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=Ye,o=ts,a=kn,l=ci,c=n.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=os(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Or:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Or:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Yf;on.DEFAULT_ANISOTROPY=1;var Pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,S=(p+1)/2,M=(h+f)/4,T=(u+g)/4,E=(m+x)/4;return v>y&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=T/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=E/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=E/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fc=class extends Pi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new on(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==m){let x=1-a,p=l*f+c*d+h*m+u*g,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let S=Math.sqrt(v),M=Math.atan2(S,p*_);x=Math.sin(x*M)/S,a=Math.sin(a*M)/S}let y=a*_;if(l=l*x+f*y,c=c*x+d*y,h=h*x+m*y,u=u*x+g*y,x===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new O,$u=new $n,ui=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ao.copy(i.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Co.subVectors(this.max,Sr),ws.subVectors(t.a,Sr),Ts.subVectors(t.b,Sr),Es.subVectors(t.c,Sr),Mi.subVectors(Ts,ws),bi.subVectors(Es,Ts),Gi.subVectors(ws,Es);let e=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-Gi.z,Gi.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,Gi.z,0,-Gi.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-Gi.y,Gi.x,0];return!wl(e,ws,Ts,Es,Co)||(e=[1,0,0,0,1,0,0,0,1],!wl(e,ws,Ts,Es,Co))?!1:(Ro.crossVectors(Mi,bi),e=[Ro.x,Ro.y,Ro.z],wl(e,ws,Ts,Es,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ti=[new O,new O,new O,new O,new O,new O,new O,new O],Fn=new O,Ao=new ui,ws=new O,Ts=new O,Es=new O,Mi=new O,bi=new O,Gi=new O,Sr=new O,Co=new O,Ro=new O,Wi=new O;function wl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Wi.fromArray(n,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),h=i.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var k0=new ui,wr=new O,Tl=new O,Li=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):k0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(Tl)),this.expandByPoint(wr.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new O,El=new O,Io=new O,Si=new O,Al=new O,Po=new O,Cl=new O,ha=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){El.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(El);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Si.dot(this.direction),l=-Si.dot(Io),c=Si.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(El).addScaledVector(Io,f),d}intersectSphere(t,e){ei.subVectors(t.center,this.origin);let i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,i,s,r){Al.subVectors(e,t),Po.subVectors(i,t),Cl.crossVectors(Al,Po);let o=this.direction.dot(Cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);let l=a*this.direction.dot(Po.crossVectors(Si,Po));if(l<0)return null;let c=a*this.direction.dot(Al.cross(Si));if(c<0||l+c>o)return null;let h=-a*Si.dot(Cl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,g,x)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f+g*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(H0,t,V0)}lookAt(t,e,i){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),wi.crossVectors(i,fn),wi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),wi.crossVectors(i,fn)),wi.normalize(),Lo.crossVectors(fn,wi),s[0]=wi.x,s[4]=Lo.x,s[8]=fn.x,s[1]=wi.y,s[5]=Lo.y,s[9]=fn.y,s[2]=wi.z,s[6]=Lo.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],g=i[6],x=i[10],p=i[14],_=i[3],v=i[7],y=i[11],S=i[15],M=s[0],T=s[4],E=s[8],w=s[12],b=s[1],A=s[5],C=s[9],I=s[13],D=s[2],H=s[6],U=s[10],B=s[14],k=s[3],z=s[7],$=s[11],Q=s[15];return r[0]=o*M+a*b+l*D+c*k,r[4]=o*T+a*A+l*H+c*z,r[8]=o*E+a*C+l*U+c*$,r[12]=o*w+a*I+l*B+c*Q,r[1]=h*M+u*b+f*D+d*k,r[5]=h*T+u*A+f*H+d*z,r[9]=h*E+u*C+f*U+d*$,r[13]=h*w+u*I+f*B+d*Q,r[2]=m*M+g*b+x*D+p*k,r[6]=m*T+g*A+x*H+p*z,r[10]=m*E+g*C+x*U+p*$,r[14]=m*w+g*I+x*B+p*Q,r[3]=_*M+v*b+y*D+S*k,r[7]=_*T+v*A+y*H+S*z,r[11]=_*E+v*C+y*U+S*$,r[15]=_*w+v*I+y*B+S*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+g*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+x*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],_=u*x*c-g*f*c+g*l*d-a*x*d-u*l*p+a*f*p,v=m*f*c-h*x*c-m*l*d+o*x*d+h*l*p-o*f*p,y=h*g*c-m*u*c+m*a*d-o*g*d-h*a*p+o*u*p,S=m*u*l-h*g*l-m*a*f+o*g*f+h*a*x-o*u*x,M=e*_+i*v+s*y+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=_*T,t[1]=(g*f*r-u*x*r-g*s*d+i*x*d+u*s*p-i*f*p)*T,t[2]=(a*x*r-g*l*r+g*s*c-i*x*c-a*s*p+i*l*p)*T,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*T,t[4]=v*T,t[5]=(h*x*r-m*f*r+m*s*d-e*x*d-h*s*p+e*f*p)*T,t[6]=(m*l*r-o*x*r-m*s*c+e*x*c+o*s*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=y*T,t[9]=(m*u*r-h*g*r-m*i*d+e*g*d+h*i*p-e*u*p)*T,t[10]=(o*g*r-m*a*r+m*i*c-e*g*c-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*T,t[12]=S*T,t[13]=(h*g*s-m*u*s+m*i*f-e*g*f-h*i*x+e*u*x)*T,t[14]=(m*a*s-o*g*s-m*i*l+e*g*l+o*i*x-e*a*x)*T,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,g=o*h,x=o*u,p=a*u,_=l*c,v=l*h,y=l*u,S=i.x,M=i.y,T=i.z;return s[0]=(1-(g+p))*S,s[1]=(d+y)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+p))*M,s[6]=(x+_)*M,s[7]=0,s[8]=(m+v)*T,s[9]=(x-_)*T,s[10]=(1-(f+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let c=1/r,h=1/o,u=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ai){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,m;if(a===ai)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===oa)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ai){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h,m,g;if(a===ai)m=(o+r)*u,g=-2*u;else if(a===oa)m=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},As=new O,On=new ae,H0=new O(0,0,0),V0=new O(1,1,1),wi=new O,Lo=new O,fn=new O,Ku=new ae,Ju=new $n,En=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},G0=0,ju=new O,Cs=new $n,ni=new ae,zo=new O,Tr=new O,W0=new O,X0=new $n,Qu=new O(1,0,0),tf=new O(0,1,0),ef=new O(0,0,1),nf={type:"added"},Y0={type:"removed"},Rs={type:"childadded",child:null},Rl={type:"childremoved",child:null},me=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new En,i=new $n,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new te}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(Qu,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qu,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zo.copy(t):zo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Tr,zo,this.up):ni.lookAt(zo,Tr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(ni),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Y0),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,W0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,X0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};me.DEFAULT_UP=new O(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new O,ii=new O,Il=new O,si=new O,Is=new O,Ps=new O,sf=new O,Pl=new O,Ll=new O,zl=new O,Ul=new Pe,Dl=new Pe,Nl=new Pe,Ji=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),ii.subVectors(i,e),Il.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(ii),l=Bn.dot(Il),c=ii.dot(ii),h=ii.dot(Il),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ul.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ul.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,i),Nl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ul,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),ii.subVectors(t,e),Bn.cross(ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Bn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,i),Ps.subVectors(r,i),Pl.subVectors(t,i);let l=Is.dot(Pl),c=Ps.dot(Pl);if(l<=0&&c<=0)return e.copy(i);Ll.subVectors(t,s);let h=Is.dot(Ll),u=Ps.dot(Ll);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Is,o);zl.subVectors(t,r);let d=Is.dot(zl),m=Ps.dot(zl);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Ps,a);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return sf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(sf,a);let p=1/(x+g+f);return o=g*p,a=f*p,e.copy(i).addScaledVector(Is,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Fl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Dt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=wh(t,1),e=Xe(e,0,1),i=Xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Fl(o,r,t+1/3),this.g=Fl(o,r,t),this.b=Fl(o,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let i=sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return re.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Xe(Ke.r*255,0,255))*65536+Math.round(Xe(Ke.g*255,0,255))*256+Math.round(Xe(Ke.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ke.copy(this),e);let i=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=de){re.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,s=Ke.b;return t!==de?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Uo);let i=zr(Ti.h,Uo.h,e),s=zr(Ti.s,Uo.s,e),r=zr(Ti.l,Uo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Dt;Dt.NAMES=sd;var q0=0,Kn=class extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=os(),this.name="",this.blending=ks,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Ql,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ql&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Le=class extends Kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new O,Do=new yt,De=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ku,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Fs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=tn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ku&&(t.usage=this.usage),t}},$s=class extends De{constructor(t,e,i){super(new Int8Array(t),e,i)}},ns=class extends De{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var fa=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var da=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},Z0=0,Tn=new ae,Ol=new me,Ls=new O,dn=new ui,Er=new ui,We=new O,ie=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(id(t)?da:fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(dn.min,Er.min),dn.expandByPoint(We),We.addVectors(dn.max,Er.max),dn.expandByPoint(We)):(dn.expandByPoint(Er.min),dn.expandByPoint(Er.max))}dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),We.add(Ls)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new O,l[E]=new O;let c=new O,h=new O,u=new O,f=new yt,d=new yt,m=new yt,g=new O,x=new O;function p(E,w,b){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(A),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[E].add(g),a[w].add(g),a[b].add(g),l[E].add(x),l[w].add(x),l[b].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,w=_.length;E<w;++E){let b=_[E],A=b.start,C=b.count;for(let I=A,D=A+C;I<D;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new O,y=new O,S=new O,M=new O;function T(E){S.fromBufferAttribute(s,E),M.copy(S);let w=a[E];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),y.crossVectors(M,w);let A=y.dot(l[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,A)}for(let E=0,w=_.length;E<w;++E){let b=_[E],A=b.start,C=b.count;for(let I=A,D=A+C;I<D;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new De(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rf=new ae,Xi=new ha,No=new Li,of=new O,Fo=new O,Oo=new O,Bo=new O,Bl=new O,ko=new O,af=new O,Ho=new O,$t=class extends me{constructor(t=new ie,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Bl.fromBufferAttribute(u,t),o?ko.addScaledVector(Bl,h):ko.addScaledVector(Bl.sub(e),h))}e.add(ko)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(No.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(No,of)===null||Xi.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(rf.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(rf),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],_=Math.max(x.start,d.start),v=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,S=v;y<S;y+=3){let M=a.getX(y),T=a.getX(y+1),E=a.getX(y+2);s=Vo(this,p,t,i,c,h,u,M,T,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let _=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);s=Vo(this,o,t,i,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],_=Math.max(x.start,d.start),v=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,S=v;y<S;y+=3){let M=y,T=y+1,E=y+2;s=Vo(this,p,t,i,c,h,u,M,T,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let _=x,v=x+1,y=x+2;s=Vo(this,o,t,i,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function $0(n,t,e,i,s,r,o,a){let l;if(t.side===Je?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;Ho.copy(a),Ho.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ho);return c<e.near||c>e.far?null:{distance:c,point:Ho.clone(),object:n}}function Vo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Fo),n.getVertexPosition(l,Oo),n.getVertexPosition(c,Bo);let h=$0(n,t,e,i,Fo,Oo,Bo,af);if(h){let u=new O;Ji.getBarycoord(af,Fo,Oo,Bo,u),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,l,c,u,new yt)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,l,c,u,new yt)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Ji.getNormal(Fo,Oo,Bo,f.normal),h.face=f,h.barycoord=u}return h}var Fe=class n extends ie{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function m(g,x,p,_,v,y,S,M,T,E,w){let b=y/T,A=S/E,C=y/2,I=S/2,D=M/2,H=T+1,U=E+1,B=0,k=0,z=new O;for(let $=0;$<U;$++){let Q=$*A-I;for(let tt=0;tt<H;tt++){let ht=tt*b-C;z[g]=ht*_,z[x]=Q*v,z[p]=D,c.push(z.x,z.y,z.z),z[g]=0,z[x]=0,z[p]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push(tt/T),u.push(1-$/E),B+=1}}for(let $=0;$<E;$++)for(let Q=0;Q<T;Q++){let tt=f+Q+H*$,ht=f+Q+H*($+1),G=f+(Q+1)+H*($+1),K=f+(Q+1)+H*$;l.push(tt,ht,K),l.push(ht,G,K),k+=6}a.addGroup(d,k,w),d+=k,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function en(n){let t={};for(let e=0;e<n.length;e++){let i=Ks(n[e]);for(let s in i)t[s]=i[s]}return t}function K0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var J0={clone:Ks,merge:en},j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=K0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},pa=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new O,lf=new yt,cf=new yt,nn=class extends pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,lf,cf),e.subVectors(cf,lf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Us=1,Bc=class extends me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(zs,Us,t,e);s.layers=this.layers,this.add(s);let r=new nn(zs,Us,t,e);r.layers=this.layers,this.add(r);let o=new nn(zs,Us,t,e);o.layers=this.layers,this.add(o);let a=new nn(zs,Us,t,e);a.layers=this.layers,this.add(a);let l=new nn(zs,Us,t,e);l.layers=this.layers,this.add(l);let c=new nn(zs,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ma=class extends on{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Xs,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kc=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Ci});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=Ye),new Bc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},kl=new O,tm=new O,em=new te,oi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kl.subVectors(i,e).cross(tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(kl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||em.getNormalMatrix(t),s=this.coplanarPoint(kl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Li,Go=new O,Hr=class{constructor(t=new oi,e=new oi,i=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],g=s[10],x=s[11],p=s[12],_=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,f-c,x-d,y-p).normalize(),i[1].setComponents(l+r,f+c,x+d,y+p).normalize(),i[2].setComponents(l+o,f+h,x+m,y+_).normalize(),i[3].setComponents(l-o,f-h,x-m,y-_).normalize(),i[4].setComponents(l-a,f-u,x-g,y-v).normalize(),e===ai)i[5].setComponents(l+a,f+u,x+g,y+v).normalize();else if(e===oa)i[5].setComponents(a,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function od(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function nm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Oe=class n extends ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let _=p*f-o;for(let v=0;v<c;v++){let y=v*u-r;m.push(y,-_,0),g.push(0,0,1),x.push(v/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+c*p,y=_+c*(p+1),S=_+1+c*(p+1),M=_+1+c*p;d.push(v,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Em=`#define PI 3.141592653589793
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,eg=`struct PhysicalMaterial {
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
}`,ng=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Cx=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,zx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:om,alphatest_fragment:am,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:fm,begin_vertex:dm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:xm,clipping_planes_fragment:vm,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:_m,clipping_planes_vertex:Mm,color_fragment:bm,color_pars_fragment:Sm,color_pars_vertex:wm,color_vertex:Tm,common:Em,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Rm,displacementmap_vertex:Im,emissivemap_fragment:Pm,emissivemap_pars_fragment:Lm,colorspace_fragment:zm,colorspace_pars_fragment:Um,envmap_fragment:Dm,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:$m,envmap_vertex:Bm,fog_vertex:km,fog_pars_vertex:Hm,fog_fragment:Vm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:qm,lights_pars_begin:Zm,lights_toon_fragment:Km,lights_toon_pars_fragment:Jm,lights_phong_fragment:jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:tg,lights_physical_pars_fragment:eg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:fg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:xg,morphtarget_pars_vertex:vg,morphtarget_vertex:yg,normal_fragment_begin:_g,normal_fragment_maps:Mg,normal_pars_fragment:bg,normal_pars_vertex:Sg,normal_vertex:wg,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Cg,iridescence_pars_fragment:Rg,opaque_fragment:Ig,packing:Pg,premultiplied_alpha_fragment:Lg,project_vertex:zg,dithering_fragment:Ug,dithering_pars_fragment:Dg,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:Bg,shadowmap_vertex:kg,shadowmask_pars_fragment:Hg,skinbase_vertex:Vg,skinning_pars_vertex:Gg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:Yg,specularmap_pars_fragment:qg,tonemapping_fragment:Zg,tonemapping_pars_fragment:$g,transmission_fragment:Kg,transmission_pars_fragment:Jg,uv_pars_fragment:jg,uv_pars_vertex:Qg,uv_vertex:tx,worldpos_vertex:ex,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:lx,depth_frag:cx,distanceRGBA_vert:hx,distanceRGBA_frag:ux,equirect_vert:fx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:vx,meshlambert_frag:yx,meshmatcap_vert:_x,meshmatcap_frag:Mx,meshnormal_vert:bx,meshnormal_frag:Sx,meshphong_vert:wx,meshphong_frag:Tx,meshphysical_vert:Ex,meshphysical_frag:Ax,meshtoon_vert:Cx,meshtoon_frag:Rx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:zx,sprite_vert:Ux,sprite_frag:Dx},Ct={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Yn={basic:{uniforms:en([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:en([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:en([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:en([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:en([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:en([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:en([Ct.points,Ct.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:en([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:en([Ct.common,Ct.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:en([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:en([Ct.sprite,Ct.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:en([Ct.common,Ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:en([Ct.lights,Ct.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Yn.physical={uniforms:en([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Wo={r:0,b:0,g:0},qi=new En,Nx=new ae;function Fx(n,t,e,i,s,r,o){let a=new Dt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function g(_){let v=!1,y=m(_);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===Ha)?(h===void 0&&(h=new $t(new Fe(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Ks(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(v.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(qi)),h.material.toneMapped=re.getTransfer(y.colorSpace)!==xe,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $t(new Oe(2,2),new An({name:"BackgroundMaterial",uniforms:Ks(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=re.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Wo,rd(n)),i.buffers.color.setClear(Wo.r,Wo.g,Wo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:g,addToRenderList:x}}function Ox(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,A,C,I,D){let H=!1,U=u(I,C,A);r!==U&&(r=U,c(r.object)),H=d(b,I,C,D),H&&m(b,I,C,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(b,A,C,I),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,A,C){let I=C.wireframe===!0,D=i[b.id];D===void 0&&(D={},i[b.id]=D);let H=D[A.id];H===void 0&&(H={},D[A.id]=H);let U=H[I];return U===void 0&&(U=f(l()),H[I]=U),U}function f(b){let A=[],C=[],I=[];for(let D=0;D<e;D++)A[D]=0,C[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:I,object:b,attributes:{},index:null}}function d(b,A,C,I){let D=r.attributes,H=A.attributes,U=0,B=C.getAttributes();for(let k in B)if(B[k].location>=0){let $=D[k],Q=H[k];if(Q===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),$===void 0||$.attribute!==Q||Q&&$.data!==Q.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function m(b,A,C,I){let D={},H=A.attributes,U=0,B=C.getAttributes();for(let k in B)if(B[k].location>=0){let $=H[k];$===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&($=b.instanceColor));let Q={};Q.attribute=$,$&&$.data&&(Q.data=$.data),D[k]=Q,U++}r.attributes=D,r.attributesNum=U,r.index=I}function g(){let b=r.newAttributes;for(let A=0,C=b.length;A<C;A++)b[A]=0}function x(b){p(b,0)}function p(b,A){let C=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;C[b]=1,I[b]===0&&(n.enableVertexAttribArray(b),I[b]=1),D[b]!==A&&(n.vertexAttribDivisor(b,A),D[b]=A)}function _(){let b=r.newAttributes,A=r.enabledAttributes;for(let C=0,I=A.length;C<I;C++)A[C]!==b[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function v(b,A,C,I,D,H,U){U===!0?n.vertexAttribIPointer(b,A,C,D,H):n.vertexAttribPointer(b,A,C,I,D,H)}function y(b,A,C,I){g();let D=I.attributes,H=C.getAttributes(),U=A.defaultAttributeValues;for(let B in H){let k=H[B];if(k.location>=0){let z=D[B];if(z===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),z!==void 0){let $=z.normalized,Q=z.itemSize,tt=t.get(z);if(tt===void 0)continue;let ht=tt.buffer,G=tt.type,K=tt.bytesPerElement,pt=G===n.INT||G===n.UNSIGNED_INT||z.gpuType===xh;if(z.isInterleavedBufferAttribute){let at=z.data,It=at.stride,rt=z.offset;if(at.isInstancedInterleavedBuffer){for(let ot=0;ot<k.locationSize;ot++)p(k.location+ot,at.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ot=0;ot<k.locationSize;ot++)x(k.location+ot);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let ot=0;ot<k.locationSize;ot++)v(k.location+ot,Q/k.locationSize,G,$,It*K,(rt+Q/k.locationSize*ot)*K,pt)}else{if(z.isInstancedBufferAttribute){for(let at=0;at<k.locationSize;at++)p(k.location+at,z.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let at=0;at<k.locationSize;at++)x(k.location+at);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let at=0;at<k.locationSize;at++)v(k.location+at,Q/k.locationSize,G,$,Q*K,Q/k.locationSize*at*K,pt)}}else if(U!==void 0){let $=U[B];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(k.location,$);break;case 3:n.vertexAttrib3fv(k.location,$);break;case 4:n.vertexAttrib4fv(k.location,$);break;default:n.vertexAttrib1fv(k.location,$)}}}}_()}function S(){E();for(let b in i){let A=i[b];for(let C in A){let I=A[C];for(let D in I)h(I[D].object),delete I[D];delete A[C]}delete i[b]}}function M(b){if(i[b.id]===void 0)return;let A=i[b.id];for(let C in A){let I=A[C];for(let D in I)h(I[D].object),delete I[D];delete A[C]}delete i[b.id]}function T(b){for(let A in i){let C=i[A];if(C[b.id]===void 0)continue;let I=C[b.id];for(let D in I)h(I[D].object),delete I[D];delete C[b.id]}}function E(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function Bx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*f[g];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==kn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ci&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==qn&&!E)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:M}}function Hx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new oi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let _=r?0:i,v=_*4,y=p.clippingState||null;l.value=y,y=h(m,f,v,d);for(let S=0;S!==v;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,y=d;v!==g;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function Vx(n){let t=new WeakMap;function e(o,a){return a===Fr?o.mapping=Xs:a===ac&&(o.mapping=Ys),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fr||a===ac)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new kc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ga=class extends pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=4,hf=[.125,.215,.35,.446,.526,.582],ji=20,Hl=new ga,uf=new Dt,Vl=null,Gl=0,Wl=0,Xl=!1,$i=(1+Math.sqrt(5))/2,Ds=1/$i,ff=[new O(-$i,Ds,0),new O($i,Ds,0),new O(-Ds,0,$i),new O(Ds,0,$i),new O(0,$i,-Ds),new O(0,$i,Ds),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vl,Gl,Wl),this._renderer.xr.enabled=Xl,t.scissorTest=!1,Xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:$r,format:kn,colorSpace:nr,depthBuffer:!1},s=df(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gx(r)),this._blurMaterial=Wx(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Hl)}_sceneToCubeUV(t,e,i,s){let a=new nn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(uf),h.toneMapping=Ri,h.autoClear=!1;let d=new Le({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),m=new $t(new Fe,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(uf),g=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Xo(s,_*v,p>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Xs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Xo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Hl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ff[(s-r-1)%ff.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ji-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):ji;x>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ji}`);let p=[],_=0;for(let T=0;T<ji;++T){let E=T/g,w=Math.exp(-E*E/2);p.push(w),T===0?_+=w:T<x&&(_+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let y=this._sizeLods[s],S=3*y*(s>v-Os?s-v+Os:0),M=4*(this._cubeSize-y);Xo(e,S,M,3*y,2*y),l.setRenderTarget(e),l.render(u,Hl)}};function Gx(n){let t=[],e=[],i=[],s=n,r=n-Os+1+hf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Os?l=hf[o-n+Os-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,g=3,x=2,p=1,_=new Float32Array(g*m*d),v=new Float32Array(x*m*d),y=new Float32Array(p*m*d);for(let M=0;M<d;M++){let T=M%3*2/3-1,E=M>2?0:-1,w=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];_.set(w,g*m*M),v.set(f,x*m*M);let b=[M,M,M,M,M,M];y.set(b,p*m*M)}let S=new ie;S.setAttribute("position",new De(_,g)),S.setAttribute("uv",new De(v,x)),S.setAttribute("faceIndex",new De(y,p)),t.push(S),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function df(n,t,e){let i=new hi(n,t,e);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Wx(n,t,e){let i=new Float32Array(ji),s=new O(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function pf(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function mf(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function Xx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fr||l===ac,h=l===Xs||l===Ys;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new xa(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new xa(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Yx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ir("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qx(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let g=f.morphAttributes[m];for(let x=0,p=g.length;x<p;x++)t.remove(g[x])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let g=d[m];for(let x=0,p=g.length;x<p;x++)t.update(g[x],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let v=0,y=_.length;v<y;v+=3){let S=_[v+0],M=_[v+1],T=_[v+2];f.push(S,M,M,T,T,S)}}else if(m!==void 0){let _=m.array;g=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let S=v+0,M=v+1,T=v+2;f.push(S,M,M,T,T,S)}}else return;let x=new(id(f)?da:fa)(f,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Zx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,i,1)}function u(f,d,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*g[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $x(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Kx(n,t,e){let i=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*S*4*u),T=new ca(M,y,S,u);T.type=qn,T.needsUpdate=!0;let E=v*4;for(let b=0;b<u;b++){let A=x[b],C=p[b],I=_[b],D=y*S*4*b;for(let H=0;H<A.count;H++){let U=H*E;d===!0&&(s.fromBufferAttribute(A,H),M[D+U+0]=s.x,M[D+U+1]=s.y,M[D+U+2]=s.z,M[D+U+3]=0),m===!0&&(s.fromBufferAttribute(C,H),M[D+U+4]=s.x,M[D+U+5]=s.y,M[D+U+6]=s.z,M[D+U+7]=0),g===!0&&(s.fromBufferAttribute(I,H),M[D+U+8]=s.x,M[D+U+9]=s.y,M[D+U+10]=s.z,M[D+U+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new yt(y,S)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Jx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var va=class extends on{constructor(t,e,i,s,r,o,a,l,c,h=Hs){if(h!==Hs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Hs&&(i=es),i===void 0&&h===Zs&&(i=qs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ad=new on,gf=new va(1,1),ld=new ca,cd=new Oc,hd=new ma,xf=[],vf=[],yf=new Float32Array(16),_f=new Float32Array(9),Mf=new Float32Array(4);function ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wa(n,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function t1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function e1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function n1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Mf.set(i),n.uniformMatrix2fv(this.addr,!1,Mf),ke(e,i)}}function i1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;_f.set(i),n.uniformMatrix3fv(this.addr,!1,_f),ke(e,i)}}function s1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;yf.set(i),n.uniformMatrix4fv(this.addr,!1,yf),ke(e,i)}}function r1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function o1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function a1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function c1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function h1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function u1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function f1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function d1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gf.compareFunction=nd,r=gf):r=ad,e.setTexture2D(t||r,s)}function p1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||cd,s)}function m1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||hd,s)}function g1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ld,s)}function x1(n){switch(n){case 5126:return jx;case 35664:return Qx;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function v1(n,t){n.uniform1fv(this.addr,t)}function y1(n,t){let e=ir(t,this.size,2);n.uniform2fv(this.addr,e)}function _1(n,t){let e=ir(t,this.size,3);n.uniform3fv(this.addr,e)}function M1(n,t){let e=ir(t,this.size,4);n.uniform4fv(this.addr,e)}function b1(n,t){let e=ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function S1(n,t){let e=ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function w1(n,t){let e=ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function T1(n,t){n.uniform1iv(this.addr,t)}function E1(n,t){n.uniform2iv(this.addr,t)}function A1(n,t){n.uniform3iv(this.addr,t)}function C1(n,t){n.uniform4iv(this.addr,t)}function R1(n,t){n.uniform1uiv(this.addr,t)}function I1(n,t){n.uniform2uiv(this.addr,t)}function P1(n,t){n.uniform3uiv(this.addr,t)}function L1(n,t){n.uniform4uiv(this.addr,t)}function z1(n,t,e){let i=this.cache,s=t.length,r=Wa(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ad,r[o])}function U1(n,t,e){let i=this.cache,s=t.length,r=Wa(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cd,r[o])}function D1(n,t,e){let i=this.cache,s=t.length,r=Wa(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hd,r[o])}function N1(n,t,e){let i=this.cache,s=t.length,r=Wa(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ld,r[o])}function F1(n){switch(n){case 5126:return v1;case 35664:return y1;case 35665:return _1;case 35666:return M1;case 35674:return b1;case 35675:return S1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return A1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return I1;case 36295:return P1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return N1}}var Hc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=x1(e.type)}},Vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F1(e.type)}},Gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Yl=/(\w+)(\])?(\[|\.)?/g;function bf(n,t){n.seq.push(t),n.map[t.id]=t}function O1(n,t,e){let i=n.name,s=i.length;for(Yl.lastIndex=0;;){let r=Yl.exec(i),o=Yl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bf(e,c===void 0?new Hc(a,n,t):new Vc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Gc(a),bf(e,u)),e=u}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);O1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Sf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var B1=37297,k1=0;function H1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var wf=new te;function V1(n){re._getMatrix(wf,re.workingColorSpace,n);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case Ga:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+H1(n.getShaderSource(t),o)}else return s}function G1(n,t){let e=V1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function W1(n,t){let e;switch(t){case t0:e="Linear";break;case e0:e="Reinhard";break;case n0:e="Cineon";break;case i0:e="ACESFilmic";break;case r0:e="AgX";break;case o0:e="Neutral";break;case s0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yo=new O;function X1(){re.getLuminanceCoefficients(Yo);let n=Yo.x.toFixed(4),t=Yo.y.toFixed(4),e=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function q1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Z1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Pr(n){return n!==""}function Ef(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Af(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace($1,J1)}var K1=new Map;function J1(n,t){let e=ne[t];if(e===void 0){let i=K1.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}var j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(n){return n.replace(j1,Q1)}function Q1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function tv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ba?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===zp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function ev(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xs:case Ys:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ys&&(t="ENVMAP_MODE_REFRACTION"),t}function iv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ka:t="ENVMAP_BLENDING_MULTIPLY";break;case jp:t="ENVMAP_BLENDING_MIX";break;case Qp:t="ENVMAP_BLENDING_ADD";break}return t}function sv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function rv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=tv(e),c=ev(e),h=nv(e),u=iv(e),f=sv(e),d=Y1(e),m=q1(r),g=s.createProgram(),x,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Pr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(x=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ri?W1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,G1("linearToOutputTexel",e.outputColorSpace),X1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),o=Wc(o),o=Ef(o,e),o=Af(o,e),a=Wc(a),a=Ef(a,e),a=Af(a,e),o=Cf(o),a=Cf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+x+o,y=_+p+a,S=Sf(s,s.VERTEX_SHADER,v),M=Sf(s,s.FRAGMENT_SHADER,y);s.attachShader(g,S),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g).trim(),I=s.getShaderInfoLog(S).trim(),D=s.getShaderInfoLog(M).trim(),H=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,M);else{let B=Tf(s,S,"vertex"),k=Tf(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+B+`
`+k)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(I===""||D==="")&&(U=!1);U&&(A.diagnostics={runnable:H,programLog:C,vertexShader:{log:I,prefix:x},fragmentShader:{log:D,prefix:p}})}s.deleteShader(S),s.deleteShader(M),E=new Gs(s,g),w=Z1(s,g)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,B1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=M,this}var ov=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yc(t),e.set(t,i)),i}},Yc=class{constructor(t){this.id=ov++,this.code=t,this.usedTimes=0}};function av(n,t,e,i,s,r,o){let a=new ua,l=new Xc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function x(w,b,A,C,I){let D=C.fog,H=I.geometry,U=w.isMeshStandardMaterial?C.environment:null,B=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),k=B&&B.mapping===Ha?B.image.height:null,z=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let $=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Q=$!==void 0?$.length:0,tt=0;H.morphAttributes.position!==void 0&&(tt=1),H.morphAttributes.normal!==void 0&&(tt=2),H.morphAttributes.color!==void 0&&(tt=3);let ht,G,K,pt;if(z){let Jt=Yn[z];ht=Jt.vertexShader,G=Jt.fragmentShader}else ht=w.vertexShader,G=w.fragmentShader,l.update(w),K=l.getVertexShaderID(w),pt=l.getFragmentShaderID(w);let at=n.getRenderTarget(),It=n.state.buffers.depth.getReversed(),rt=I.isInstancedMesh===!0,ot=I.isBatchedMesh===!0,lt=!!w.map,W=!!w.matcap,nt=!!B,N=!!w.aoMap,_t=!!w.lightMap,ut=!!w.bumpMap,Tt=!!w.normalMap,mt=!!w.displacementMap,Ft=!!w.emissiveMap,wt=!!w.metalnessMap,L=!!w.roughnessMap,R=w.anisotropy>0,Z=w.clearcoat>0,it=w.dispersion>0,ft=w.iridescence>0,st=w.sheen>0,Ut=w.transmission>0,Mt=R&&!!w.anisotropyMap,gt=Z&&!!w.clearcoatMap,ee=Z&&!!w.clearcoatNormalMap,dt=Z&&!!w.clearcoatRoughnessMap,zt=ft&&!!w.iridescenceMap,Bt=ft&&!!w.iridescenceThicknessMap,q=st&&!!w.sheenColorMap,F=st&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Nt=!!w.specularColorMap,Kt=!!w.specularIntensityMap,V=Ut&&!!w.transmissionMap,xt=Ut&&!!w.thicknessMap,et=!!w.gradientMap,ct=!!w.alphaMap,At=w.alphaTest>0,bt=!!w.alphaHash,qt=!!w.extensions,ge=Ri;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ge=n.toneMapping);let ye={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:ht,fragmentShader:G,defines:w.defines,customVertexShaderID:K,customFragmentShaderID:pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ot,batchingColor:ot&&I._colorsTexture!==null,instancing:rt,instancingColor:rt&&I.instanceColor!==null,instancingMorph:rt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:nr,alphaToCoverage:!!w.alphaToCoverage,map:lt,matcap:W,envMap:nt,envMapMode:nt&&B.mapping,envMapCubeUVHeight:k,aoMap:N,lightMap:_t,bumpMap:ut,normalMap:Tt,displacementMap:f&&mt,emissiveMap:Ft,normalMapObjectSpace:Tt&&w.normalMapType===h0,normalMapTangentSpace:Tt&&w.normalMapType===Va,metalnessMap:wt,roughnessMap:L,anisotropy:R,anisotropyMap:Mt,clearcoat:Z,clearcoatMap:gt,clearcoatNormalMap:ee,clearcoatRoughnessMap:dt,dispersion:it,iridescence:ft,iridescenceMap:zt,iridescenceThicknessMap:Bt,sheen:st,sheenColorMap:q,sheenRoughnessMap:F,specularMap:Yt,specularColorMap:Nt,specularIntensityMap:Kt,transmission:Ut,transmissionMap:V,thicknessMap:xt,gradientMap:et,opaque:w.transparent===!1&&w.blending===ks&&w.alphaToCoverage===!1,alphaMap:ct,alphaTest:At,alphaHash:bt,combine:w.combine,mapUv:lt&&g(w.map.channel),aoMapUv:N&&g(w.aoMap.channel),lightMapUv:_t&&g(w.lightMap.channel),bumpMapUv:ut&&g(w.bumpMap.channel),normalMapUv:Tt&&g(w.normalMap.channel),displacementMapUv:mt&&g(w.displacementMap.channel),emissiveMapUv:Ft&&g(w.emissiveMap.channel),metalnessMapUv:wt&&g(w.metalnessMap.channel),roughnessMapUv:L&&g(w.roughnessMap.channel),anisotropyMapUv:Mt&&g(w.anisotropyMap.channel),clearcoatMapUv:gt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:q&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:F&&g(w.sheenRoughnessMap.channel),specularMapUv:Yt&&g(w.specularMap.channel),specularColorMapUv:Nt&&g(w.specularColorMap.channel),specularIntensityMapUv:Kt&&g(w.specularIntensityMap.channel),transmissionMapUv:V&&g(w.transmissionMap.channel),thicknessMapUv:xt&&g(w.thicknessMap.channel),alphaMapUv:ct&&g(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Tt||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(lt||ct),fog:!!D,useFog:w.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:tt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:lt&&w.map.isVideoTexture===!0&&re.getTransfer(w.map.colorSpace)===xe,decodeVideoTextureEmissive:Ft&&w.emissiveMap.isVideoTexture===!0&&re.getTransfer(w.emissiveMap.colorSpace)===xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_e,flipSided:w.side===Je,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&w.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)b.push(A),b.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(_(b,w),v(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let b=m[w.type],A;if(b){let C=Yn[b];A=J0.clone(C.uniforms)}else A=w.uniforms;return A}function S(w,b){let A;for(let C=0,I=h.length;C<I;C++){let D=h[C];if(D.cacheKey===b){A=D,++A.usedTimes;break}}return A===void 0&&(A=new rv(n,b,w,r),h.push(A)),A}function M(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function E(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:E}}function lv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function cv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function If(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,m,g,x){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function a(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||cv),i.length>1&&i.sort(f||If),s.length>1&&s.sort(f||If)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function hv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Pf,n.set(i,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function uv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Dt};break;case"SpotLight":e={position:new O,direction:new O,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function fv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var dv=0;function pv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function mv(n){let t=new uv,e=fv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new ae,o=new ae;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,_=0,v=0,y=0,S=0,M=0,T=0;c.sort(pv);for(let w=0,b=c.length;w<b;w++){let A=c[w],C=A.color,I=A.intensity,D=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*I,u+=C.g*I,f+=C.b*I;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],I);T++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,k=e.get(A);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=A.shadow.matrix,_++}i.directional[d]=U,d++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(C).multiplyScalar(I),U.distance=D,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[g]=U;let B=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,B.updateMatrices(A),A.castShadow&&M++),i.spotLightMatrix[g]=B.matrix,A.castShadow){let k=e.get(A);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=H,y++}g++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(C).multiplyScalar(I),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[x]=U,x++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let B=A.shadow,k=e.get(A);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=A.shadow.matrix,v++}i.point[m]=U,m++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(I),U.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[p]=U,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==x||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==v||E.numSpotShadows!==y||E.numSpotMaps!==S||E.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,E.directionalLength=d,E.pointLength=m,E.spotLength=g,E.rectAreaLength=x,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=v,E.numSpotShadows=y,E.numSpotMaps=S,E.numLightProbes=T,i.version=dv++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),f++}else if(v.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function Lf(n){let t=new mv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function gv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lf(n),t.set(s,[a])):r>=o.length?(a=new Lf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var qc=class extends Kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zc=class extends Kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`;function yv(n,t,e){let i=new Hr,s=new yt,r=new yt,o=new Pe,a=new qc({depthPacking:c0}),l=new Zc,c={},h=e.maxTextureSize,u={[Ii]:Je,[Je]:Ii,[_e]:_e},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:xv,fragmentShader:vv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ie;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new $t(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let p=this.type;this.render=function(M,T,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ci),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=p!==ri&&this.type===ri,D=p===ri&&this.type!==ri;for(let H=0,U=M.length;H<U;H++){let B=M[H],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let z=k.getFrameExtents();if(s.multiply(z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,k.mapSize.y=r.y)),k.map===null||I===!0||D===!0){let Q=this.type!==ri?{minFilter:pn,magFilter:pn}:{};k.map!==null&&k.map.dispose(),k.map=new hi(s.x,s.y,Q),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let $=k.getViewportCount();for(let Q=0;Q<$;Q++){let tt=k.getViewport(Q);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),C.viewport(o),k.updateMatrices(B,Q),i=k.getFrustum(),y(T,E,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===ri&&_(k,E),k.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(w,b,A)};function _(M,T){let E=t.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,E,f,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,E,d,g,null)}function v(M,T,E,w){let b=null,A=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)b=A;else if(b=E.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let C=b.uuid,I=T.uuid,D=c[C];D===void 0&&(D={},c[C]=D);let H=D[I];H===void 0&&(H=b.clone(),D[I]=H,T.addEventListener("dispose",S)),b=H}if(b.visible=T.visible,b.wireframe=T.wireframe,w===ri?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=n.properties.get(b);C.light=E}return b}function y(M,T,E,w,b){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===ri)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let I=t.update(M),D=M.material;if(Array.isArray(D)){let H=I.groups;for(let U=0,B=H.length;U<B;U++){let k=H[U],z=D[k.materialIndex];if(z&&z.visible){let $=v(M,z,w,b);M.onBeforeShadow(n,M,T,E,I,$,k),n.renderBufferDirect(E,null,I,$,M,k),M.onAfterShadow(n,M,T,E,I,$,k)}}}else if(D.visible){let H=v(M,D,w,b);M.onBeforeShadow(n,M,T,E,I,H,null),n.renderBufferDirect(E,null,I,H,M,null),M.onAfterShadow(n,M,T,E,I,H,null)}}let C=M.children;for(let I=0,D=C.length;I<D;I++)y(C[I],T,E,w,b)}function S(M){M.target.removeEventListener("dispose",S);for(let E in c){let w=c[E],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var _v={[tc]:ec,[nc]:rc,[ic]:oc,[Ws]:sc,[ec]:tc,[rc]:nc,[oc]:ic,[sc]:Ws};function Mv(n,t){function e(){let V=!1,xt=new Pe,et=null,ct=new Pe(0,0,0,0);return{setMask:function(At){et!==At&&!V&&(n.colorMask(At,At,At,At),et=At)},setLocked:function(At){V=At},setClear:function(At,bt,qt,ge,ye){ye===!0&&(At*=ge,bt*=ge,qt*=ge),xt.set(At,bt,qt,ge),ct.equals(xt)===!1&&(n.clearColor(At,bt,qt,ge),ct.copy(xt))},reset:function(){V=!1,et=null,ct.set(-1,0,0,0)}}}function i(){let V=!1,xt=!1,et=null,ct=null,At=null;return{setReversed:function(bt){if(xt!==bt){let qt=t.get("EXT_clip_control");xt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let ge=At;At=null,this.setClear(ge)}xt=bt},getReversed:function(){return xt},setTest:function(bt){bt?at(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(bt){et!==bt&&!V&&(n.depthMask(bt),et=bt)},setFunc:function(bt){if(xt&&(bt=_v[bt]),ct!==bt){switch(bt){case tc:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case nc:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case ic:n.depthFunc(n.EQUAL);break;case sc:n.depthFunc(n.GEQUAL);break;case rc:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=bt}},setLocked:function(bt){V=bt},setClear:function(bt){At!==bt&&(xt&&(bt=1-bt),n.clearDepth(bt),At=bt)},reset:function(){V=!1,et=null,ct=null,At=null,xt=!1}}}function s(){let V=!1,xt=null,et=null,ct=null,At=null,bt=null,qt=null,ge=null,ye=null;return{setTest:function(Jt){V||(Jt?at(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(Jt){xt!==Jt&&!V&&(n.stencilMask(Jt),xt=Jt)},setFunc:function(Jt,jt,Ie){(et!==Jt||ct!==jt||At!==Ie)&&(n.stencilFunc(Jt,jt,Ie),et=Jt,ct=jt,At=Ie)},setOp:function(Jt,jt,Ie){(bt!==Jt||qt!==jt||ge!==Ie)&&(n.stencilOp(Jt,jt,Ie),bt=Jt,qt=jt,ge=Ie)},setLocked:function(Jt){V=Jt},setClear:function(Jt){ye!==Jt&&(n.clearStencil(Jt),ye=Jt)},reset:function(){V=!1,xt=null,et=null,ct=null,At=null,bt=null,qt=null,ge=null,ye=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,S=null,M=null,T=new Dt(0,0,0),E=0,w=!1,b=null,A=null,C=null,I=null,D=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,B=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=B>=2);let z=null,$={},Q=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),ht=new Pe().fromArray(Q),G=new Pe().fromArray(tt);function K(V,xt,et,ct){let At=new Uint8Array(4),bt=n.createTexture();n.bindTexture(V,bt),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<et;qt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(xt+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return bt}let pt={};pt[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),pt[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pt[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(Ws),ut(!1),Tt(Lu),at(n.CULL_FACE),N(Ci);function at(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function It(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function rt(V,xt){return u[V]!==xt?(n.bindFramebuffer(V,xt),u[V]=xt,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=xt),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=xt),!0):!1}function ot(V,xt){let et=d,ct=!1;if(V){et=f.get(xt),et===void 0&&(et=[],f.set(xt,et));let At=V.textures;if(et.length!==At.length||et[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,qt=At.length;bt<qt;bt++)et[bt]=n.COLOR_ATTACHMENT0+bt;et.length=At.length,ct=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,ct=!0);ct&&n.drawBuffers(et)}function lt(V){return m!==V?(n.useProgram(V),m=V,!0):!1}let W={[Ki]:n.FUNC_ADD,[Dp]:n.FUNC_SUBTRACT,[Np]:n.FUNC_REVERSE_SUBTRACT};W[Fp]=n.MIN,W[Op]=n.MAX;let nt={[Bp]:n.ZERO,[kp]:n.ONE,[Hp]:n.SRC_COLOR,[jl]:n.SRC_ALPHA,[qp]:n.SRC_ALPHA_SATURATE,[Xp]:n.DST_COLOR,[Gp]:n.DST_ALPHA,[Vp]:n.ONE_MINUS_SRC_COLOR,[Ql]:n.ONE_MINUS_SRC_ALPHA,[Yp]:n.ONE_MINUS_DST_COLOR,[Wp]:n.ONE_MINUS_DST_ALPHA,[Zp]:n.CONSTANT_COLOR,[$p]:n.ONE_MINUS_CONSTANT_COLOR,[Kp]:n.CONSTANT_ALPHA,[Jp]:n.ONE_MINUS_CONSTANT_ALPHA};function N(V,xt,et,ct,At,bt,qt,ge,ye,Jt){if(V===Ci){g===!0&&(It(n.BLEND),g=!1);return}if(g===!1&&(at(n.BLEND),g=!0),V!==Up){if(V!==x||Jt!==w){if((p!==Ki||y!==Ki)&&(n.blendEquation(n.FUNC_ADD),p=Ki,y=Ki),Jt)switch(V){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zu:n.blendFunc(n.ONE,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Du:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}_=null,v=null,S=null,M=null,T.set(0,0,0),E=0,x=V,w=Jt}return}At=At||xt,bt=bt||et,qt=qt||ct,(xt!==p||At!==y)&&(n.blendEquationSeparate(W[xt],W[At]),p=xt,y=At),(et!==_||ct!==v||bt!==S||qt!==M)&&(n.blendFuncSeparate(nt[et],nt[ct],nt[bt],nt[qt]),_=et,v=ct,S=bt,M=qt),(ge.equals(T)===!1||ye!==E)&&(n.blendColor(ge.r,ge.g,ge.b,ye),T.copy(ge),E=ye),x=V,w=!1}function _t(V,xt){V.side===_e?It(n.CULL_FACE):at(n.CULL_FACE);let et=V.side===Je;xt&&(et=!et),ut(et),V.blending===ks&&V.transparent===!1?N(Ci):N(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let ct=V.stencilWrite;a.setTest(ct),ct&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ft(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(V){b!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),b=V)}function Tt(V){V!==Pp?(at(n.CULL_FACE),V!==A&&(V===Lu?n.cullFace(n.BACK):V===Lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),A=V}function mt(V){V!==C&&(U&&n.lineWidth(V),C=V)}function Ft(V,xt,et){V?(at(n.POLYGON_OFFSET_FILL),(I!==xt||D!==et)&&(n.polygonOffset(xt,et),I=xt,D=et)):It(n.POLYGON_OFFSET_FILL)}function wt(V){V?at(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function L(V){V===void 0&&(V=n.TEXTURE0+H-1),z!==V&&(n.activeTexture(V),z=V)}function R(V,xt,et){et===void 0&&(z===null?et=n.TEXTURE0+H-1:et=z);let ct=$[et];ct===void 0&&(ct={type:void 0,texture:void 0},$[et]=ct),(ct.type!==V||ct.texture!==xt)&&(z!==et&&(n.activeTexture(et),z=et),n.bindTexture(V,xt||pt[V]),ct.type=V,ct.texture=xt)}function Z(){let V=$[z];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function gt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(V){ht.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ht.copy(V))}function F(V){G.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),G.copy(V))}function Yt(V,xt){let et=c.get(xt);et===void 0&&(et=new WeakMap,c.set(xt,et));let ct=et.get(V);ct===void 0&&(ct=n.getUniformBlockIndex(xt,V.name),et.set(V,ct))}function Nt(V,xt){let ct=c.get(xt).get(V);l.get(xt)!==ct&&(n.uniformBlockBinding(xt,ct,V.__bindingPointIndex),l.set(xt,ct))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,$={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,S=null,M=null,T=new Dt(0,0,0),E=0,w=!1,b=null,A=null,C=null,I=null,D=null,ht.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:It,bindFramebuffer:rt,drawBuffers:ot,useProgram:lt,setBlending:N,setMaterial:_t,setFlipSided:ut,setCullFace:Tt,setLineWidth:mt,setPolygonOffset:Ft,setScissorTest:wt,activeTexture:L,bindTexture:R,unbindTexture:Z,compressedTexImage2D:it,compressedTexImage3D:ft,texImage2D:zt,texImage3D:Bt,updateUBOMapping:Yt,uniformBlockBinding:Nt,texStorage2D:ee,texStorage3D:dt,texSubImage2D:st,texSubImage3D:Ut,compressedTexSubImage2D:Mt,compressedTexSubImage3D:gt,scissor:q,viewport:F,reset:Kt}}function zf(n,t,e,i){let s=bv(i);switch(e){case Kf:return n*t;case jf:return n*t;case Qf:return n*t*2;case Kr:return n*t/s.components*s.byteLength;case _h:return n*t/s.components*s.byteLength;case td:return n*t*2/s.components*s.byteLength;case Mh:return n*t*2/s.components*s.byteLength;case Jf:return n*t*3/s.components*s.byteLength;case kn:return n*t*4/s.components*s.byteLength;case bh:return n*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(n,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(n,8)*Math.max(t,8)/2;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sa:case Ic:case Pc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ed:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bv(n){switch(n){case ci:case qf:return{byteLength:1,components:1};case Br:case Zf:case $r:return{byteLength:2,components:1};case vh:case yh:return{byteLength:2,components:4};case es:case xh:case qn:return{byteLength:4,components:1};case $f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Sv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,R){return d?new OffscreenCanvas(L,R):aa("canvas")}function g(L,R,Z){let it=1,ft=wt(L);if((ft.width>Z||ft.height>Z)&&(it=Z/Math.max(ft.width,ft.height)),it<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let st=Math.floor(it*ft.width),Ut=Math.floor(it*ft.height);u===void 0&&(u=m(st,Ut));let Mt=R?m(st,Ut):u;return Mt.width=st,Mt.height=Ut,Mt.getContext("2d").drawImage(L,0,0,st,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+st+"x"+Ut+")."),Mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),L;return L}function x(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,R,Z,it,ft=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let st=R;if(R===n.RED&&(Z===n.FLOAT&&(st=n.R32F),Z===n.HALF_FLOAT&&(st=n.R16F),Z===n.UNSIGNED_BYTE&&(st=n.R8)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(st=n.R8UI),Z===n.UNSIGNED_SHORT&&(st=n.R16UI),Z===n.UNSIGNED_INT&&(st=n.R32UI),Z===n.BYTE&&(st=n.R8I),Z===n.SHORT&&(st=n.R16I),Z===n.INT&&(st=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(st=n.RG32F),Z===n.HALF_FLOAT&&(st=n.RG16F),Z===n.UNSIGNED_BYTE&&(st=n.RG8)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(st=n.RG8UI),Z===n.UNSIGNED_SHORT&&(st=n.RG16UI),Z===n.UNSIGNED_INT&&(st=n.RG32UI),Z===n.BYTE&&(st=n.RG8I),Z===n.SHORT&&(st=n.RG16I),Z===n.INT&&(st=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(st=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(st=n.RGB16UI),Z===n.UNSIGNED_INT&&(st=n.RGB32UI),Z===n.BYTE&&(st=n.RGB8I),Z===n.SHORT&&(st=n.RGB16I),Z===n.INT&&(st=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),Z===n.UNSIGNED_INT&&(st=n.RGBA32UI),Z===n.BYTE&&(st=n.RGBA8I),Z===n.SHORT&&(st=n.RGBA16I),Z===n.INT&&(st=n.RGBA32I)),R===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),R===n.RGBA){let Ut=ft?Ga:re.getTransfer(it);Z===n.FLOAT&&(st=n.RGBA32F),Z===n.HALF_FLOAT&&(st=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(st=Ut===xe?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(L,R){let Z;return L?R===null||R===es||R===qs?Z=n.DEPTH24_STENCIL8:R===qn?Z=n.DEPTH32F_STENCIL8:R===Br&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===es||R===qs?Z=n.DEPTH_COMPONENT24:R===qn?Z=n.DEPTH_COMPONENT32F:R===Br&&(Z=n.DEPTH_COMPONENT16),Z}function S(L,R){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==Ye?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function M(L){let R=L.target;R.removeEventListener("dispose",M),E(R),R.isVideoTexture&&h.delete(R)}function T(L){let R=L.target;R.removeEventListener("dispose",T),b(R)}function E(L){let R=i.get(L);if(R.__webglInit===void 0)return;let Z=L.source,it=f.get(Z);if(it){let ft=it[R.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&w(L),Object.keys(it).length===0&&f.delete(Z)}i.remove(L)}function w(L){let R=i.get(L);n.deleteTexture(R.__webglTexture);let Z=L.source,it=f.get(Z);delete it[R.__cacheKey],o.memory.textures--}function b(L){let R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(R.__webglFramebuffer[it]))for(let ft=0;ft<R.__webglFramebuffer[it].length;ft++)n.deleteFramebuffer(R.__webglFramebuffer[it][ft]);else n.deleteFramebuffer(R.__webglFramebuffer[it]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[it])}else{if(Array.isArray(R.__webglFramebuffer))for(let it=0;it<R.__webglFramebuffer.length;it++)n.deleteFramebuffer(R.__webglFramebuffer[it]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let it=0;it<R.__webglColorRenderbuffer.length;it++)R.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[it]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=L.textures;for(let it=0,ft=Z.length;it<ft;it++){let st=i.get(Z[it]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(Z[it])}i.remove(L)}let A=0;function C(){A=0}function I(){let L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function D(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function H(L,R){let Z=i.get(L);if(L.isVideoTexture&&mt(L),L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){let it=L.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(Z,L,R);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function U(L,R){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){G(Z,L,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function B(L,R){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){G(Z,L,R);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function k(L,R){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){K(Z,L,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}let z={[Or]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[lc]:n.MIRRORED_REPEAT},$={[pn]:n.NEAREST,[a0]:n.NEAREST_MIPMAP_NEAREST,[Eo]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[yl]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},Q={[u0]:n.NEVER,[x0]:n.ALWAYS,[f0]:n.LESS,[nd]:n.LEQUAL,[d0]:n.EQUAL,[g0]:n.GEQUAL,[p0]:n.GREATER,[m0]:n.NOTEQUAL};function tt(L,R){if(R.type===qn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ye||R.magFilter===yl||R.magFilter===Eo||R.magFilter===ts||R.minFilter===Ye||R.minFilter===yl||R.minFilter===Eo||R.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,z[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,z[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,z[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,$[R.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,$[R.minFilter]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Q[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===pn||R.minFilter!==Eo&&R.minFilter!==ts||R.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ht(L,R){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",M));let it=R.source,ft=f.get(it);ft===void 0&&(ft={},f.set(it,ft));let st=D(R);if(st!==L.__cacheKey){ft[st]===void 0&&(ft[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ft[st].usedTimes++;let Ut=ft[L.__cacheKey];Ut!==void 0&&(ft[L.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(R)),L.__cacheKey=st,L.__webglTexture=ft[st].texture}return Z}function G(L,R,Z){let it=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(it=n.TEXTURE_3D);let ft=ht(L,R),st=R.source;e.bindTexture(it,L.__webglTexture,n.TEXTURE0+Z);let Ut=i.get(st);if(st.version!==Ut.__version||ft===!0){e.activeTexture(n.TEXTURE0+Z);let Mt=re.getPrimaries(re.workingColorSpace),gt=R.colorSpace===Ai?null:re.getPrimaries(R.colorSpace),ee=R.colorSpace===Ai||Mt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let dt=g(R.image,!1,s.maxTextureSize);dt=Ft(R,dt);let zt=r.convert(R.format,R.colorSpace),Bt=r.convert(R.type),q=v(R.internalFormat,zt,Bt,R.colorSpace,R.isVideoTexture);tt(it,R);let F,Yt=R.mipmaps,Nt=R.isVideoTexture!==!0,Kt=Ut.__version===void 0||ft===!0,V=st.dataReady,xt=S(R,dt);if(R.isDepthTexture)q=y(R.format===Zs,R.type),Kt&&(Nt?e.texStorage2D(n.TEXTURE_2D,1,q,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,q,dt.width,dt.height,0,zt,Bt,null));else if(R.isDataTexture)if(Yt.length>0){Nt&&Kt&&e.texStorage2D(n.TEXTURE_2D,xt,q,Yt[0].width,Yt[0].height);for(let et=0,ct=Yt.length;et<ct;et++)F=Yt[et],Nt?V&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,F.width,F.height,zt,Bt,F.data):e.texImage2D(n.TEXTURE_2D,et,q,F.width,F.height,0,zt,Bt,F.data);R.generateMipmaps=!1}else Nt?(Kt&&e.texStorage2D(n.TEXTURE_2D,xt,q,dt.width,dt.height),V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt.width,dt.height,zt,Bt,dt.data)):e.texImage2D(n.TEXTURE_2D,0,q,dt.width,dt.height,0,zt,Bt,dt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Nt&&Kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,q,Yt[0].width,Yt[0].height,dt.depth);for(let et=0,ct=Yt.length;et<ct;et++)if(F=Yt[et],R.format!==kn)if(zt!==null)if(Nt){if(V)if(R.layerUpdates.size>0){let At=zf(F.width,F.height,R.format,R.type);for(let bt of R.layerUpdates){let qt=F.data.subarray(bt*At/F.data.BYTES_PER_ELEMENT,(bt+1)*At/F.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,bt,F.width,F.height,1,zt,qt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,F.width,F.height,dt.depth,zt,F.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,q,F.width,F.height,dt.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?V&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,F.width,F.height,dt.depth,zt,Bt,F.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,q,F.width,F.height,dt.depth,0,zt,Bt,F.data)}else{Nt&&Kt&&e.texStorage2D(n.TEXTURE_2D,xt,q,Yt[0].width,Yt[0].height);for(let et=0,ct=Yt.length;et<ct;et++)F=Yt[et],R.format!==kn?zt!==null?Nt?V&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,F.width,F.height,zt,F.data):e.compressedTexImage2D(n.TEXTURE_2D,et,q,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?V&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,F.width,F.height,zt,Bt,F.data):e.texImage2D(n.TEXTURE_2D,et,q,F.width,F.height,0,zt,Bt,F.data)}else if(R.isDataArrayTexture)if(Nt){if(Kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,q,dt.width,dt.height,dt.depth),V)if(R.layerUpdates.size>0){let et=zf(dt.width,dt.height,R.format,R.type);for(let ct of R.layerUpdates){let At=dt.data.subarray(ct*et/dt.data.BYTES_PER_ELEMENT,(ct+1)*et/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,dt.width,dt.height,1,zt,Bt,At)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,zt,Bt,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,q,dt.width,dt.height,dt.depth,0,zt,Bt,dt.data);else if(R.isData3DTexture)Nt?(Kt&&e.texStorage3D(n.TEXTURE_3D,xt,q,dt.width,dt.height,dt.depth),V&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,zt,Bt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,q,dt.width,dt.height,dt.depth,0,zt,Bt,dt.data);else if(R.isFramebufferTexture){if(Kt)if(Nt)e.texStorage2D(n.TEXTURE_2D,xt,q,dt.width,dt.height);else{let et=dt.width,ct=dt.height;for(let At=0;At<xt;At++)e.texImage2D(n.TEXTURE_2D,At,q,et,ct,0,zt,Bt,null),et>>=1,ct>>=1}}else if(Yt.length>0){if(Nt&&Kt){let et=wt(Yt[0]);e.texStorage2D(n.TEXTURE_2D,xt,q,et.width,et.height)}for(let et=0,ct=Yt.length;et<ct;et++)F=Yt[et],Nt?V&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,zt,Bt,F):e.texImage2D(n.TEXTURE_2D,et,q,zt,Bt,F);R.generateMipmaps=!1}else if(Nt){if(Kt){let et=wt(dt);e.texStorage2D(n.TEXTURE_2D,xt,q,et.width,et.height)}V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,zt,Bt,dt)}else e.texImage2D(n.TEXTURE_2D,0,q,zt,Bt,dt);x(R)&&p(it),Ut.__version=st.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function K(L,R,Z){if(R.image.length!==6)return;let it=ht(L,R),ft=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);let st=i.get(ft);if(ft.version!==st.__version||it===!0){e.activeTexture(n.TEXTURE0+Z);let Ut=re.getPrimaries(re.workingColorSpace),Mt=R.colorSpace===Ai?null:re.getPrimaries(R.colorSpace),gt=R.colorSpace===Ai||Ut===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let ee=R.isCompressedTexture||R.image[0].isCompressedTexture,dt=R.image[0]&&R.image[0].isDataTexture,zt=[];for(let ct=0;ct<6;ct++)!ee&&!dt?zt[ct]=g(R.image[ct],!0,s.maxCubemapSize):zt[ct]=dt?R.image[ct].image:R.image[ct],zt[ct]=Ft(R,zt[ct]);let Bt=zt[0],q=r.convert(R.format,R.colorSpace),F=r.convert(R.type),Yt=v(R.internalFormat,q,F,R.colorSpace),Nt=R.isVideoTexture!==!0,Kt=st.__version===void 0||it===!0,V=ft.dataReady,xt=S(R,Bt);tt(n.TEXTURE_CUBE_MAP,R);let et;if(ee){Nt&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Yt,Bt.width,Bt.height);for(let ct=0;ct<6;ct++){et=zt[ct].mipmaps;for(let At=0;At<et.length;At++){let bt=et[At];R.format!==kn?q!==null?Nt?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,0,0,bt.width,bt.height,q,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,Yt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,0,0,bt.width,bt.height,q,F,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,Yt,bt.width,bt.height,0,q,F,bt.data)}}}else{if(et=R.mipmaps,Nt&&Kt){et.length>0&&xt++;let ct=wt(zt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Yt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(dt){Nt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,zt[ct].width,zt[ct].height,q,F,zt[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Yt,zt[ct].width,zt[ct].height,0,q,F,zt[ct].data);for(let At=0;At<et.length;At++){let qt=et[At].image[ct].image;Nt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,0,0,qt.width,qt.height,q,F,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,Yt,qt.width,qt.height,0,q,F,qt.data)}}else{Nt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,q,F,zt[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Yt,q,F,zt[ct]);for(let At=0;At<et.length;At++){let bt=et[At];Nt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,0,0,q,F,bt.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,Yt,q,F,bt.image[ct])}}}x(R)&&p(n.TEXTURE_CUBE_MAP),st.__version=ft.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function pt(L,R,Z,it,ft,st){let Ut=r.convert(Z.format,Z.colorSpace),Mt=r.convert(Z.type),gt=v(Z.internalFormat,Ut,Mt,Z.colorSpace),ee=i.get(R),dt=i.get(Z);if(dt.__renderTarget=R,!ee.__hasExternalTextures){let zt=Math.max(1,R.width>>st),Bt=Math.max(1,R.height>>st);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,st,gt,zt,Bt,R.depth,0,Ut,Mt,null):e.texImage2D(ft,st,gt,zt,Bt,0,Ut,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Tt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,ft,dt.__webglTexture,0,ut(R)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,ft,dt.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(L,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){let it=R.depthTexture,ft=it&&it.isDepthTexture?it.type:null,st=y(R.stencilBuffer,ft),Ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=ut(R);Tt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,st,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,st,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,st,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,L)}else{let it=R.textures;for(let ft=0;ft<it.length;ft++){let st=it[ft],Ut=r.convert(st.format,st.colorSpace),Mt=r.convert(st.type),gt=v(st.internalFormat,Ut,Mt,st.colorSpace),ee=ut(R);Z&&Tt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,gt,R.width,R.height):Tt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,gt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,gt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=i.get(R.depthTexture);it.__renderTarget=R,(!it.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);let ft=it.__webglTexture,st=ut(R);if(R.depthTexture.format===Hs)Tt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(R.depthTexture.format===Zs)Tt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function rt(L){let R=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let it=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),it){let ft=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,it.removeEventListener("dispose",ft)};it.addEventListener("dispose",ft),R.__depthDisposeCallback=ft}R.__boundDepthTexture=it}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");It(R.__webglFramebuffer,L)}else if(Z){R.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[it]),R.__webglDepthbuffer[it]===void 0)R.__webglDepthbuffer[it]=n.createRenderbuffer(),at(R.__webglDepthbuffer[it],L,!1);else{let ft=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=R.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,st)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),at(R.__webglDepthbuffer,L,!1);else{let it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(L,R,Z){let it=i.get(L);R!==void 0&&pt(it.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&rt(L)}function lt(L){let R=L.texture,Z=i.get(L),it=i.get(R);L.addEventListener("dispose",T);let ft=L.textures,st=L.isWebGLCubeRenderTarget===!0,Ut=ft.length>1;if(Ut||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=R.version,o.memory.textures++),st){Z.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[Mt]=[];for(let gt=0;gt<R.mipmaps.length;gt++)Z.__webglFramebuffer[Mt][gt]=n.createFramebuffer()}else Z.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Mt=0;Mt<R.mipmaps.length;Mt++)Z.__webglFramebuffer[Mt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let Mt=0,gt=ft.length;Mt<gt;Mt++){let ee=i.get(ft[Mt]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Tt(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ft.length;Mt++){let gt=ft[Mt];Z.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt]);let ee=r.convert(gt.format,gt.colorSpace),dt=r.convert(gt.type),zt=v(gt.internalFormat,ee,dt,gt.colorSpace,L.isXRRenderTarget===!0),Bt=ut(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,zt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),at(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),tt(n.TEXTURE_CUBE_MAP,R);for(let Mt=0;Mt<6;Mt++)if(R.mipmaps&&R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)pt(Z.__webglFramebuffer[Mt][gt],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,gt);else pt(Z.__webglFramebuffer[Mt],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);x(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Mt=0,gt=ft.length;Mt<gt;Mt++){let ee=ft[Mt],dt=i.get(ee);e.bindTexture(n.TEXTURE_2D,dt.__webglTexture),tt(n.TEXTURE_2D,ee),pt(Z.__webglFramebuffer,L,ee,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,0),x(ee)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Mt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,it.__webglTexture),tt(Mt,R),R.mipmaps&&R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)pt(Z.__webglFramebuffer[gt],L,R,n.COLOR_ATTACHMENT0,Mt,gt);else pt(Z.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,Mt,0);x(R)&&p(Mt),e.unbindTexture()}L.depthBuffer&&rt(L)}function W(L){let R=L.textures;for(let Z=0,it=R.length;Z<it;Z++){let ft=R[Z];if(x(ft)){let st=_(L),Ut=i.get(ft).__webglTexture;e.bindTexture(st,Ut),p(st),e.unbindTexture()}}}let nt=[],N=[];function _t(L){if(L.samples>0){if(Tt(L)===!1){let R=L.textures,Z=L.width,it=L.height,ft=n.COLOR_BUFFER_BIT,st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(L),Mt=R.length>1;if(Mt)for(let gt=0;gt<R.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let gt=0;gt<R.length;gt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[gt]);let ee=i.get(R[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,Z,it,0,0,Z,it,ft,n.NEAREST),l===!0&&(nt.length=0,N.length=0,nt.push(n.COLOR_ATTACHMENT0+gt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(nt.push(st),N.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let gt=0;gt<R.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[gt]);let ee=i.get(R[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ut(L){return Math.min(s.maxSamples,L.samples)}function Tt(L){let R=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function mt(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function Ft(L,R){let Z=L.colorSpace,it=L.format,ft=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==nr&&Z!==Ai&&(re.getTransfer(Z)===xe?(it!==kn||ft!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=H,this.setTexture2DArray=U,this.setTexture3D=B,this.setTextureCube=k,this.rebindTextures=ot,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Tt}function wv(n,t){function e(i,s=Ai){let r,o=re.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===vh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$f)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qf)return n.BYTE;if(i===Zf)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===xh)return n.INT;if(i===es)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===$r)return n.HALF_FLOAT;if(i===Kf)return n.ALPHA;if(i===Jf)return n.RGB;if(i===kn)return n.RGBA;if(i===jf)return n.LUMINANCE;if(i===Qf)return n.LUMINANCE_ALPHA;if(i===Hs)return n.DEPTH_COMPONENT;if(i===Zs)return n.DEPTH_STENCIL;if(i===Kr)return n.RED;if(i===_h)return n.RED_INTEGER;if(i===td)return n.RG;if(i===Mh)return n.RG_INTEGER;if(i===bh)return n.RGBA_INTEGER;if(i===ta||i===ea||i===na||i===ia)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cc||i===hc||i===uc||i===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dc||i===pc)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gc||i===xc||i===vc||i===yc||i===_c||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sa||i===Ic||i===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sa)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ed||i===Lc||i===zc||i===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $c=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tv={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new on,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new An({vertexShader:Ev,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Oe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=new Kc,x=e.getContextAttributes(),p=null,_=null,v=[],y=[],S=new yt,M=null,T=new nn;T.viewport=new Pe;let E=new nn;E.viewport=new Pe;let w=[T,E],b=new $c,A=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=v[G];return K===void 0&&(K=new Ur,v[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=v[G];return K===void 0&&(K=new Ur,v[G]=K),K.getGripSpace()},this.getHand=function(G){let K=v[G];return K===void 0&&(K=new Ur,v[G]=K),K.getHandSpace()};function I(G){let K=y.indexOf(G.inputSource);if(K===-1)return;let pt=v[K];pt!==void 0&&(pt.update(G.inputSource,G.frame,c||o),pt.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",H);for(let G=0;G<v.length;G++){let K=y[G];K!==null&&(y[G]=null,v[G].disconnect(K))}A=null,C=null,g.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,_=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",D),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let K={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new hi(d.framebufferWidth,d.framebufferHeight,{format:kn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,pt=null,at=null;x.depth&&(at=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=x.stencil?Zs:Hs,pt=x.stencil?qs:es);let It={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new hi(f.textureWidth,f.textureHeight,{format:kn,type:ci,depthTexture:new va(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(G){for(let K=0;K<G.removed.length;K++){let pt=G.removed[K],at=y.indexOf(pt);at>=0&&(y[at]=null,v[at].disconnect(pt))}for(let K=0;K<G.added.length;K++){let pt=G.added[K],at=y.indexOf(pt);if(at===-1){for(let rt=0;rt<v.length;rt++)if(rt>=y.length){y.push(pt),at=rt;break}else if(y[rt]===null){y[rt]=pt,at=rt;break}if(at===-1)break}let It=v[at];It&&It.connect(pt)}}let U=new O,B=new O;function k(G,K,pt){U.setFromMatrixPosition(K.matrixWorld),B.setFromMatrixPosition(pt.matrixWorld);let at=U.distanceTo(B),It=K.projectionMatrix.elements,rt=pt.projectionMatrix.elements,ot=It[14]/(It[10]-1),lt=It[14]/(It[10]+1),W=(It[9]+1)/It[5],nt=(It[9]-1)/It[5],N=(It[8]-1)/It[0],_t=(rt[8]+1)/rt[0],ut=ot*N,Tt=ot*_t,mt=at/(-N+_t),Ft=mt*-N;if(K.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ft),G.translateZ(mt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),It[10]===-1)G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let wt=ot+mt,L=lt+mt,R=ut-Ft,Z=Tt+(at-Ft),it=W*lt/L*wt,ft=nt*lt/L*wt;G.projectionMatrix.makePerspective(R,Z,it,ft,wt,L),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function z(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let K=G.near,pt=G.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),b.near=E.near=T.near=K,b.far=E.far=T.far=pt,(A!==b.near||C!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,C=b.far),T.layers.mask=G.layers.mask|2,E.layers.mask=G.layers.mask|4,b.layers.mask=T.layers.mask|E.layers.mask;let at=G.parent,It=b.cameras;z(b,at);for(let rt=0;rt<It.length;rt++)z(It[rt],at);It.length===2?k(b,T,E):b.projectionMatrix.copy(T.projectionMatrix),$(G,b,at)};function $(G,K,pt){pt===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(pt.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=kr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let Q=null;function tt(G,K){if(h=K.getViewerPose(c||o),m=K,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let at=!1;pt.length!==b.cameras.length&&(b.cameras.length=0,at=!0);for(let rt=0;rt<pt.length;rt++){let ot=pt[rt],lt=null;if(d!==null)lt=d.getViewport(ot);else{let nt=u.getViewSubImage(f,ot);lt=nt.viewport,rt===0&&(t.setRenderTargetTextures(_,nt.colorTexture,f.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(_))}let W=w[rt];W===void 0&&(W=new nn,W.layers.enable(rt),W.viewport=new Pe,w[rt]=W),W.matrix.fromArray(ot.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(ot.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(lt.x,lt.y,lt.width,lt.height),rt===0&&(b.matrix.copy(W.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),at===!0&&b.cameras.push(W)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let rt=u.getDepthInformation(pt[0]);rt&&rt.isValid&&rt.texture&&g.init(t,rt,s.renderState)}}for(let pt=0;pt<v.length;pt++){let at=y[pt],It=v[pt];at!==null&&It!==void 0&&It.update(at,K,c||o)}Q&&Q(G,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let ht=new od;ht.setAnimationLoop(tt),this.setAnimationLoop=function(G){Q=G},this.dispose=function(){}}},Zi=new En,Cv=new ae;function Rv(n,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,rd(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,_,v):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Je&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Je&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(x.envMap.value=v,Zi.copy(y),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),x.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(Zi)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,_,v){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=v*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let _=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",x));let S=v.program;i.updateUBOMapping(_,S);let M=t.render.frame;r[_.id]!==M&&(f(_),r[_.id]=M)}function h(_){let v=u();_.__bindingPointIndex=v;let y=n.createBuffer(),S=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,T=y.length;M<T;M++){let E=Array.isArray(y[M])?y[M]:[y[M]];for(let w=0,b=E.length;w<b;w++){let A=E[w];if(d(A,M,w,S)===!0){let C=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],D=0;for(let H=0;H<I.length;H++){let U=I[H],B=g(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,C+D,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,D),D+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,S){let M=_.value,T=v+"_"+y;if(S[T]===void 0)return typeof M=="number"||typeof M=="boolean"?S[T]=M:S[T]=M.clone(),!0;{let E=S[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function m(_){let v=_.uniforms,y=0,S=16;for(let T=0,E=v.length;T<E;T++){let w=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,A=w.length;b<A;b++){let C=w[b],I=Array.isArray(C.value)?C.value:[C.value];for(let D=0,H=I.length;D<H;D++){let U=I[D],B=g(U),k=y%S,z=k%B.boundary,$=k+z;y+=z,$!==0&&S-$<B.storage&&(y+=S-$),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=B.storage}}}let M=y%S;return M>0&&(y+=S-M),_.__size=y,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){let v=_.target;v.removeEventListener("dispose",x);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ya=class{constructor(t={}){let{canvas:e=U0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this.toneMapping=Ri,this.toneMappingExposure=1;let y=this,S=!1,M=0,T=0,E=null,w=-1,b=null,A=new Pe,C=new Pe,I=null,D=new Dt(0),H=0,U=e.width,B=e.height,k=1,z=null,$=null,Q=new Pe(0,0,U,B),tt=new Pe(0,0,U,B),ht=!1,G=new Hr,K=!1,pt=!1,at=new ae,It=new ae,rt=new O,ot=new Pe,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function nt(){return E===null?k:1}let N=i;function _t(P,X){return e.getContext(P,X)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",bt,!1),N===null){let X="webgl2";if(N=_t(X,P),N===null)throw _t(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ut,Tt,mt,Ft,wt,L,R,Z,it,ft,st,Ut,Mt,gt,ee,dt,zt,Bt,q,F,Yt,Nt,Kt,V;function xt(){ut=new Yx(N),ut.init(),Nt=new wv(N,ut),Tt=new kx(N,ut,t,Nt),mt=new Mv(N,ut),Tt.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),Ft=new $x(N),wt=new lv,L=new Sv(N,ut,mt,wt,Tt,Nt,Ft),R=new Vx(y),Z=new Xx(y),it=new nm(N),Kt=new Ox(N,it),ft=new qx(N,it,Ft,Kt),st=new Jx(N,ft,it,Ft),q=new Kx(N,Tt,L),dt=new Hx(wt),Ut=new av(y,R,Z,ut,Tt,Kt,dt),Mt=new Rv(y,wt),gt=new hv,ee=new gv(ut),Bt=new Fx(y,R,Z,mt,st,d,l),zt=new yv(y,st,Tt),V=new Iv(N,Ft,Tt,mt),F=new Bx(N,ut,Ft),Yt=new Zx(N,ut,Ft),Ft.programs=Ut.programs,y.capabilities=Tt,y.extensions=ut,y.properties=wt,y.renderLists=gt,y.shadowMap=zt,y.state=mt,y.info=Ft}xt();let et=new Jc(y,N);this.xr=et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=ut.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ut.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(U,B,!1))},this.getSize=function(P){return P.set(U,B)},this.setSize=function(P,X,J=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,B=X,e.width=Math.floor(P*k),e.height=Math.floor(X*k),J===!0&&(e.style.width=P+"px",e.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(U*k,B*k).floor()},this.setDrawingBufferSize=function(P,X,J){U=P,B=X,k=J,e.width=Math.floor(P*J),e.height=Math.floor(X*J),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(Q)},this.setViewport=function(P,X,J,j){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,X,J,j),mt.viewport(A.copy(Q).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(tt)},this.setScissor=function(P,X,J,j){P.isVector4?tt.set(P.x,P.y,P.z,P.w):tt.set(P,X,J,j),mt.scissor(C.copy(tt).multiplyScalar(k).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(P){mt.setScissorTest(ht=P)},this.setOpaqueSort=function(P){z=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(P=!0,X=!0,J=!0){let j=0;if(P){let Y=!1;if(E!==null){let vt=E.texture.format;Y=vt===bh||vt===Mh||vt===_h}if(Y){let vt=E.texture.type,Lt=vt===ci||vt===es||vt===Br||vt===qs||vt===vh||vt===yh,kt=Bt.getClearColor(),Ht=Bt.getClearAlpha(),Zt=kt.r,Qt=kt.g,Vt=kt.b;Lt?(m[0]=Zt,m[1]=Qt,m[2]=Vt,m[3]=Ht,N.clearBufferuiv(N.COLOR,0,m)):(g[0]=Zt,g[1]=Qt,g[2]=Vt,g[3]=Ht,N.clearBufferiv(N.COLOR,0,g))}else j|=N.COLOR_BUFFER_BIT}X&&(j|=N.DEPTH_BUFFER_BIT),J&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),gt.dispose(),ee.dispose(),wt.dispose(),R.dispose(),Z.dispose(),st.dispose(),Kt.dispose(),V.dispose(),Ut.dispose(),et.dispose(),et.removeEventListener("sessionstart",se),et.removeEventListener("sessionend",cn),Ge.stop()};function ct(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let P=Ft.autoReset,X=zt.enabled,J=zt.autoUpdate,j=zt.needsUpdate,Y=zt.type;xt(),Ft.autoReset=P,zt.enabled=X,zt.autoUpdate=J,zt.needsUpdate=j,zt.type=Y}function bt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function qt(P){let X=P.target;X.removeEventListener("dispose",qt),ge(X)}function ge(P){ye(P),wt.remove(P)}function ye(P){let X=wt.get(P).programs;X!==void 0&&(X.forEach(function(J){Ut.releaseProgram(J)}),P.isShaderMaterial&&Ut.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,J,j,Y,vt){X===null&&(X=lt);let Lt=Y.isMesh&&Y.matrixWorld.determinant()<0,kt=Tp(P,X,J,j,Y);mt.setMaterial(j,Lt);let Ht=J.index,Zt=1;if(j.wireframe===!0){if(Ht=ft.getWireframeAttribute(J),Ht===void 0)return;Zt=2}let Qt=J.drawRange,Vt=J.attributes.position,oe=Qt.start*Zt,Me=(Qt.start+Qt.count)*Zt;vt!==null&&(oe=Math.max(oe,vt.start*Zt),Me=Math.min(Me,(vt.start+vt.count)*Zt)),Ht!==null?(oe=Math.max(oe,0),Me=Math.min(Me,Ht.count)):Vt!=null&&(oe=Math.max(oe,0),Me=Math.min(Me,Vt.count));let be=Me-oe;if(be<0||be===1/0)return;Kt.setup(Y,j,kt,J,Ht);let rn,ue=F;if(Ht!==null&&(rn=it.get(Ht),ue=Yt,ue.setIndex(rn)),Y.isMesh)j.wireframe===!0?(mt.setLineWidth(j.wireframeLinewidth*nt()),ue.setMode(N.LINES)):ue.setMode(N.TRIANGLES);else if(Y.isLine){let Gt=j.linewidth;Gt===void 0&&(Gt=1),mt.setLineWidth(Gt*nt()),Y.isLineSegments?ue.setMode(N.LINES):Y.isLineLoop?ue.setMode(N.LINE_LOOP):ue.setMode(N.LINE_STRIP)}else Y.isPoints?ue.setMode(N.POINTS):Y.isSprite&&ue.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ue.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Gt=Y._multiDrawStarts,Qn=Y._multiDrawCounts,fe=Y._multiDrawCount,Un=Ht?it.get(Ht).bytesPerElement:1,ys=wt.get(j).currentProgram.getUniforms();for(let un=0;un<fe;un++)ys.setValue(N,"_gl_DrawID",un),ue.render(Gt[un]/Un,Qn[un])}else if(Y.isInstancedMesh)ue.renderInstances(oe,be,Y.count);else if(J.isInstancedBufferGeometry){let Gt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Qn=Math.min(J.instanceCount,Gt);ue.renderInstances(oe,be,Qn)}else ue.render(oe,be)};function Jt(P,X,J){P.transparent===!0&&P.side===_e&&P.forceSinglePass===!1?(P.side=Je,P.needsUpdate=!0,vs(P,X,J),P.side=Ii,P.needsUpdate=!0,vs(P,X,J),P.side=_e):vs(P,X,J)}this.compile=function(P,X,J=null){J===null&&(J=P),p=ee.get(J),p.init(X),v.push(p),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),P!==J&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let j=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let vt=Y.material;if(vt)if(Array.isArray(vt))for(let Lt=0;Lt<vt.length;Lt++){let kt=vt[Lt];Jt(kt,J,Y),j.add(kt)}else Jt(vt,J,Y),j.add(vt)}),v.pop(),p=null,j},this.compileAsync=function(P,X,J=null){let j=this.compile(P,X,J);return new Promise(Y=>{function vt(){if(j.forEach(function(Lt){wt.get(Lt).currentProgram.isReady()&&j.delete(Lt)}),j.size===0){Y(P);return}setTimeout(vt,10)}ut.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let jt=null;function Ie(P){jt&&jt(P)}function se(){Ge.stop()}function cn(){Ge.start()}let Ge=new od;Ge.setAnimationLoop(Ie),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(P){jt=P,et.setAnimationLoop(P),P===null?Ge.stop():Ge.start()},et.addEventListener("sessionstart",se),et.addEventListener("sessionend",cn),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(X),X=et.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,X,E),p=ee.get(P,v.length),p.init(X),v.push(p),It.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G.setFromProjectionMatrix(It),pt=this.localClippingEnabled,K=dt.init(this.clippingPlanes,pt),x=gt.get(P,_.length),x.init(),_.push(x),et.enabled===!0&&et.isPresenting===!0){let vt=y.xr.getDepthSensingMesh();vt!==null&&hn(vt,X,-1/0,y.sortObjects)}hn(P,X,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(z,$),W=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,W&&Bt.addToRenderList(x,P),this.info.render.frame++,K===!0&&dt.beginShadows();let J=p.state.shadowsArray;zt.render(J,P,X),K===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=x.opaque,Y=x.transmissive;if(p.setupLights(),X.isArrayCamera){let vt=X.cameras;if(Y.length>0)for(let Lt=0,kt=vt.length;Lt<kt;Lt++){let Ht=vt[Lt];xr(j,Y,P,Ht)}W&&Bt.render(P);for(let Lt=0,kt=vt.length;Lt<kt;Lt++){let Ht=vt[Lt];gr(x,P,Ht,Ht.viewport)}}else Y.length>0&&xr(j,Y,P,X),W&&Bt.render(P),gr(x,P,X);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(y,P,X),Kt.resetDefaultState(),w=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],K===!0&&dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function hn(P,X,J,j){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||G.intersectsSprite(P)){j&&ot.setFromMatrixPosition(P.matrixWorld).applyMatrix4(It);let Lt=st.update(P),kt=P.material;kt.visible&&x.push(P,Lt,kt,J,ot.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||G.intersectsObject(P))){let Lt=st.update(P),kt=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ot.copy(P.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),ot.copy(Lt.boundingSphere.center)),ot.applyMatrix4(P.matrixWorld).applyMatrix4(It)),Array.isArray(kt)){let Ht=Lt.groups;for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++){let Vt=Ht[Zt],oe=kt[Vt.materialIndex];oe&&oe.visible&&x.push(P,Lt,oe,J,ot.z,Vt)}}else kt.visible&&x.push(P,Lt,kt,J,ot.z,null)}}let vt=P.children;for(let Lt=0,kt=vt.length;Lt<kt;Lt++)hn(vt[Lt],X,J,j)}function gr(P,X,J,j){let Y=P.opaque,vt=P.transmissive,Lt=P.transparent;p.setupLightsView(J),K===!0&&dt.setGlobalState(y.clippingPlanes,J),j&&mt.viewport(A.copy(j)),Y.length>0&&Oi(Y,X,J),vt.length>0&&Oi(vt,X,J),Lt.length>0&&Oi(Lt,X,J),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function xr(P,X,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new hi(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?$r:ci,minFilter:ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let vt=p.state.transmissionRenderTarget[j.id],Lt=j.viewport||A;vt.setSize(Lt.z,Lt.w);let kt=y.getRenderTarget();y.setRenderTarget(vt),y.getClearColor(D),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),W&&Bt.render(J);let Ht=y.toneMapping;y.toneMapping=Ri;let Zt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),K===!0&&dt.setGlobalState(y.clippingPlanes,j),Oi(P,J,j),L.updateMultisampleRenderTarget(vt),L.updateRenderTargetMipmap(vt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Vt=0,oe=X.length;Vt<oe;Vt++){let Me=X[Vt],be=Me.object,rn=Me.geometry,ue=Me.material,Gt=Me.group;if(ue.side===_e&&be.layers.test(j.layers)){let Qn=ue.side;ue.side=Je,ue.needsUpdate=!0,vr(be,J,j,rn,ue,Gt),ue.side=Qn,ue.needsUpdate=!0,Qt=!0}}Qt===!0&&(L.updateMultisampleRenderTarget(vt),L.updateRenderTargetMipmap(vt))}y.setRenderTarget(kt),y.setClearColor(D,H),Zt!==void 0&&(j.viewport=Zt),y.toneMapping=Ht}function Oi(P,X,J){let j=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,vt=P.length;Y<vt;Y++){let Lt=P[Y],kt=Lt.object,Ht=Lt.geometry,Zt=j===null?Lt.material:j,Qt=Lt.group;kt.layers.test(J.layers)&&vr(kt,X,J,Ht,Zt,Qt)}}function vr(P,X,J,j,Y,vt){P.onBeforeRender(y,X,J,j,Y,vt),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(y,X,J,j,P,vt),Y.transparent===!0&&Y.side===_e&&Y.forceSinglePass===!1?(Y.side=Je,Y.needsUpdate=!0,y.renderBufferDirect(J,X,j,Y,P,vt),Y.side=Ii,Y.needsUpdate=!0,y.renderBufferDirect(J,X,j,Y,P,vt),Y.side=_e):y.renderBufferDirect(J,X,j,Y,P,vt),P.onAfterRender(y,X,J,j,Y,vt)}function vs(P,X,J){X.isScene!==!0&&(X=lt);let j=wt.get(P),Y=p.state.lights,vt=p.state.shadowsArray,Lt=Y.state.version,kt=Ut.getParameters(P,Y.state,vt,X,J),Ht=Ut.getProgramCacheKey(kt),Zt=j.programs;j.environment=P.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(P.isMeshStandardMaterial?Z:R).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,Zt===void 0&&(P.addEventListener("dispose",qt),Zt=new Map,j.programs=Zt);let Qt=Zt.get(Ht);if(Qt!==void 0){if(j.currentProgram===Qt&&j.lightsStateVersion===Lt)return hu(P,kt),Qt}else kt.uniforms=Ut.getUniforms(P),P.onBeforeCompile(kt,y),Qt=Ut.acquireProgram(kt,Ht),Zt.set(Ht,Qt),j.uniforms=kt.uniforms;let Vt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Vt.clippingPlanes=dt.uniform),hu(P,kt),j.needsLights=Ap(P),j.lightsStateVersion=Lt,j.needsLights&&(Vt.ambientLightColor.value=Y.state.ambient,Vt.lightProbe.value=Y.state.probe,Vt.directionalLights.value=Y.state.directional,Vt.directionalLightShadows.value=Y.state.directionalShadow,Vt.spotLights.value=Y.state.spot,Vt.spotLightShadows.value=Y.state.spotShadow,Vt.rectAreaLights.value=Y.state.rectArea,Vt.ltc_1.value=Y.state.rectAreaLTC1,Vt.ltc_2.value=Y.state.rectAreaLTC2,Vt.pointLights.value=Y.state.point,Vt.pointLightShadows.value=Y.state.pointShadow,Vt.hemisphereLights.value=Y.state.hemi,Vt.directionalShadowMap.value=Y.state.directionalShadowMap,Vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Vt.spotShadowMap.value=Y.state.spotShadowMap,Vt.spotLightMatrix.value=Y.state.spotLightMatrix,Vt.spotLightMap.value=Y.state.spotLightMap,Vt.pointShadowMap.value=Y.state.pointShadowMap,Vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.currentProgram=Qt,j.uniformsList=null,Qt}function cu(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=Gs.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function hu(P,X){let J=wt.get(P);J.outputColorSpace=X.outputColorSpace,J.batching=X.batching,J.batchingColor=X.batchingColor,J.instancing=X.instancing,J.instancingColor=X.instancingColor,J.instancingMorph=X.instancingMorph,J.skinning=X.skinning,J.morphTargets=X.morphTargets,J.morphNormals=X.morphNormals,J.morphColors=X.morphColors,J.morphTargetsCount=X.morphTargetsCount,J.numClippingPlanes=X.numClippingPlanes,J.numIntersection=X.numClipIntersection,J.vertexAlphas=X.vertexAlphas,J.vertexTangents=X.vertexTangents,J.toneMapping=X.toneMapping}function Tp(P,X,J,j,Y){X.isScene!==!0&&(X=lt),L.resetTextureUnits();let vt=X.fog,Lt=j.isMeshStandardMaterial?X.environment:null,kt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:nr,Ht=(j.isMeshStandardMaterial?Z:R).get(j.envMap||Lt),Zt=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qt=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Vt=!!J.morphAttributes.position,oe=!!J.morphAttributes.normal,Me=!!J.morphAttributes.color,be=Ri;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(be=y.toneMapping);let rn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ue=rn!==void 0?rn.length:0,Gt=wt.get(j),Qn=p.state.lights;if(K===!0&&(pt===!0||P!==b)){let Sn=P===b&&j.id===w;dt.setState(j,P,Sn)}let fe=!1;j.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Qn.state.version||Gt.outputColorSpace!==kt||Y.isBatchedMesh&&Gt.batching===!1||!Y.isBatchedMesh&&Gt.batching===!0||Y.isBatchedMesh&&Gt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Gt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Gt.instancing===!1||!Y.isInstancedMesh&&Gt.instancing===!0||Y.isSkinnedMesh&&Gt.skinning===!1||!Y.isSkinnedMesh&&Gt.skinning===!0||Y.isInstancedMesh&&Gt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Gt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Gt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Gt.instancingMorph===!1&&Y.morphTexture!==null||Gt.envMap!==Ht||j.fog===!0&&Gt.fog!==vt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==dt.numPlanes||Gt.numIntersection!==dt.numIntersection)||Gt.vertexAlphas!==Zt||Gt.vertexTangents!==Qt||Gt.morphTargets!==Vt||Gt.morphNormals!==oe||Gt.morphColors!==Me||Gt.toneMapping!==be||Gt.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Gt.__version=j.version);let Un=Gt.currentProgram;fe===!0&&(Un=vs(j,X,Y));let ys=!1,un=!1,yr=!1,Se=Un.getUniforms(),Xn=Gt.uniforms;if(mt.useProgram(Un.program)&&(ys=!0,un=!0,yr=!0),j.id!==w&&(w=j.id,un=!0),ys||b!==P){mt.buffers.depth.getReversed()?(at.copy(P.projectionMatrix),N0(at),F0(at),Se.setValue(N,"projectionMatrix",at)):Se.setValue(N,"projectionMatrix",P.projectionMatrix),Se.setValue(N,"viewMatrix",P.matrixWorldInverse);let yi=Se.map.cameraPosition;yi!==void 0&&yi.setValue(N,rt.setFromMatrixPosition(P.matrixWorld)),Tt.logarithmicDepthBuffer&&Se.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Se.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,un=!0,yr=!0)}if(Y.isSkinnedMesh){Se.setOptional(N,Y,"bindMatrix"),Se.setOptional(N,Y,"bindMatrixInverse");let Sn=Y.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Se.setValue(N,"boneTexture",Sn.boneTexture,L))}Y.isBatchedMesh&&(Se.setOptional(N,Y,"batchingTexture"),Se.setValue(N,"batchingTexture",Y._matricesTexture,L),Se.setOptional(N,Y,"batchingIdTexture"),Se.setValue(N,"batchingIdTexture",Y._indirectTexture,L),Se.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Se.setValue(N,"batchingColorTexture",Y._colorsTexture,L));let _r=J.morphAttributes;if((_r.position!==void 0||_r.normal!==void 0||_r.color!==void 0)&&q.update(Y,J,Un),(un||Gt.receiveShadow!==Y.receiveShadow)&&(Gt.receiveShadow=Y.receiveShadow,Se.setValue(N,"receiveShadow",Y.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Xn.envMap.value=Ht,Xn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&X.environment!==null&&(Xn.envMapIntensity.value=X.environmentIntensity),un&&(Se.setValue(N,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&Ep(Xn,yr),vt&&j.fog===!0&&Mt.refreshFogUniforms(Xn,vt),Mt.refreshMaterialUniforms(Xn,j,k,B,p.state.transmissionRenderTarget[P.id]),Gs.upload(N,cu(Gt),Xn,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Gs.upload(N,cu(Gt),Xn,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Se.setValue(N,"center",Y.center),Se.setValue(N,"modelViewMatrix",Y.modelViewMatrix),Se.setValue(N,"normalMatrix",Y.normalMatrix),Se.setValue(N,"modelMatrix",Y.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Sn=j.uniformsGroups;for(let yi=0,_i=Sn.length;yi<_i;yi++){let uu=Sn[yi];V.update(uu,Un),V.bind(uu,Un)}}return Un}function Ep(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Ap(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,X,J){wt.get(P.texture).__webglTexture=X,wt.get(P.depthTexture).__webglTexture=J;let j=wt.get(P);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,X){let J=wt.get(P);J.__webglFramebuffer=X,J.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,J=0){E=P,M=X,T=J;let j=!0,Y=null,vt=!1,Lt=!1;if(P){let Ht=wt.get(P);if(Ht.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Ht.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(Ht.__hasExternalTextures)L.rebindTextures(P,wt.get(P.texture).__webglTexture,wt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Vt=P.depthTexture;if(Ht.__boundDepthTexture!==Vt){if(Vt!==null&&wt.has(Vt)&&(P.width!==Vt.image.width||P.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}let Zt=P.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Lt=!0);let Qt=wt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?Y=Qt[X][J]:Y=Qt[X],vt=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?Y=wt.get(P).__webglMultisampledFramebuffer:Array.isArray(Qt)?Y=Qt[J]:Y=Qt,A.copy(P.viewport),C.copy(P.scissor),I=P.scissorTest}else A.copy(Q).multiplyScalar(k).floor(),C.copy(tt).multiplyScalar(k).floor(),I=ht;if(mt.bindFramebuffer(N.FRAMEBUFFER,Y)&&j&&mt.drawBuffers(P,Y),mt.viewport(A),mt.scissor(C),mt.setScissorTest(I),vt){let Ht=wt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ht.__webglTexture,J)}else if(Lt){let Ht=wt.get(P.texture),Zt=X||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.__webglTexture,J||0,Zt)}w=-1},this.readRenderTargetPixels=function(P,X,J,j,Y,vt,Lt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(kt=kt[Lt]),kt){mt.bindFramebuffer(N.FRAMEBUFFER,kt);try{let Ht=P.texture,Zt=Ht.format,Qt=Ht.type;if(!Tt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-j&&J>=0&&J<=P.height-Y&&N.readPixels(X,J,j,Y,Nt.convert(Zt),Nt.convert(Qt),vt)}finally{let Ht=E!==null?wt.get(E).__webglFramebuffer:null;mt.bindFramebuffer(N.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(P,X,J,j,Y,vt,Lt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(kt=kt[Lt]),kt){let Ht=P.texture,Zt=Ht.format,Qt=Ht.type;if(!Tt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=P.width-j&&J>=0&&J<=P.height-Y){mt.bindFramebuffer(N.FRAMEBUFFER,kt);let Vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Vt),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),N.readPixels(X,J,j,Y,Nt.convert(Zt),Nt.convert(Qt),0);let oe=E!==null?wt.get(E).__webglFramebuffer:null;mt.bindFramebuffer(N.FRAMEBUFFER,oe);let Me=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await D0(N,Me,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.deleteBuffer(Vt),N.deleteSync(Me),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,X=null,J=0){P.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,P=arguments[1]);let j=Math.pow(2,-J),Y=Math.floor(P.image.width*j),vt=Math.floor(P.image.height*j),Lt=X!==null?X.x:0,kt=X!==null?X.y:0;L.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Lt,kt,Y,vt),mt.unbindTexture()},this.copyTextureToTexture=function(P,X,J=null,j=null,Y=0){P.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1],X=arguments[2],Y=arguments[3]||0,J=null);let vt,Lt,kt,Ht,Zt,Qt,Vt,oe,Me,be=P.isCompressedTexture?P.mipmaps[Y]:P.image;J!==null?(vt=J.max.x-J.min.x,Lt=J.max.y-J.min.y,kt=J.isBox3?J.max.z-J.min.z:1,Ht=J.min.x,Zt=J.min.y,Qt=J.isBox3?J.min.z:0):(vt=be.width,Lt=be.height,kt=be.depth||1,Ht=0,Zt=0,Qt=0),j!==null?(Vt=j.x,oe=j.y,Me=j.z):(Vt=0,oe=0,Me=0);let rn=Nt.convert(X.format),ue=Nt.convert(X.type),Gt;X.isData3DTexture?(L.setTexture3D(X,0),Gt=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(L.setTexture2DArray(X,0),Gt=N.TEXTURE_2D_ARRAY):(L.setTexture2D(X,0),Gt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);let Qn=N.getParameter(N.UNPACK_ROW_LENGTH),fe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Un=N.getParameter(N.UNPACK_SKIP_PIXELS),ys=N.getParameter(N.UNPACK_SKIP_ROWS),un=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ht),N.pixelStorei(N.UNPACK_SKIP_ROWS,Zt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Qt);let yr=P.isDataArrayTexture||P.isData3DTexture,Se=X.isDataArrayTexture||X.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Xn=wt.get(P),_r=wt.get(X),Sn=wt.get(Xn.__renderTarget),yi=wt.get(_r.__renderTarget);mt.bindFramebuffer(N.READ_FRAMEBUFFER,Sn.__webglFramebuffer),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let _i=0;_i<kt;_i++)yr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(P).__webglTexture,Y,Qt+_i),P.isDepthTexture?(Se&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(X).__webglTexture,Y,Me+_i),N.blitFramebuffer(Ht,Zt,vt,Lt,Vt,oe,vt,Lt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Se?N.copyTexSubImage3D(Gt,Y,Vt,oe,Me+_i,Ht,Zt,vt,Lt):N.copyTexSubImage2D(Gt,Y,Vt,oe,Me+_i,Ht,Zt,vt,Lt);mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Se?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Gt,Y,Vt,oe,Me,vt,Lt,kt,rn,ue,be.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(Gt,Y,Vt,oe,Me,vt,Lt,kt,rn,be.data):N.texSubImage3D(Gt,Y,Vt,oe,Me,vt,Lt,kt,rn,ue,be):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Y,Vt,oe,vt,Lt,rn,ue,be.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Y,Vt,oe,be.width,be.height,rn,be.data):N.texSubImage2D(N.TEXTURE_2D,Y,Vt,oe,vt,Lt,rn,ue,be);N.pixelStorei(N.UNPACK_ROW_LENGTH,Qn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Un),N.pixelStorei(N.UNPACK_SKIP_ROWS,ys),N.pixelStorei(N.UNPACK_SKIP_IMAGES,un),Y===0&&X.generateMipmaps&&N.generateMipmap(Gt),mt.unbindTexture()},this.copyTextureToTexture3D=function(P,X,J=null,j=null,Y=0){return P.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,P=arguments[2],X=arguments[3],Y=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,X,J,j,Y)},this.initRenderTarget=function(P){wt.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),mt.unbindTexture()},this.resetState=function(){M=0,T=0,E=null,mt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}},_a=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ma=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fi=class extends on{constructor(t=null,e=1,i=1,s,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new ae,Uf=new ae,qo=[],Df=new ui,Pv=new ae,Ar=new $t,Cr=new Li,sn=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Pv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),Df.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),Cr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(i),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Uf.multiplyMatrices(i,Ns),Ar.matrixWorld=Uf,Ar.raycast(t,qo);for(let o=0,a=qo.length;o<a;o++){let l=qo[o];l.instanceId=r,l.object=this,e.push(l)}qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fi(new Float32Array(s*this.count),s,this.count,Kr,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Gr=class extends Kn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ba=new O,Sa=new O,Nf=new ae,Rr=new ha,Zo=new Li,ql=new O,Ff=new O,jc=class extends me{constructor(t=new ie,e=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ba.fromBufferAttribute(e,s-1),Sa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ba.distanceTo(Sa);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,t.ray.intersectsSphere(Zo)===!1)return;Nf.copy(s).invert(),Rr.copy(t.ray).applyMatrix4(Nf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=h.getX(g),_=h.getX(g+1),v=$o(this,t,Rr,l,p,_);v&&e.push(v)}if(this.isLineLoop){let g=h.getX(m-1),x=h.getX(d),p=$o(this,t,Rr,l,g,x);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=$o(this,t,Rr,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=$o(this,t,Rr,l,m-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $o(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ba.fromBufferAttribute(o,s),Sa.fromBufferAttribute(o,r),e.distanceSqToSegment(ba,Sa,ql,Ff)>i)return;ql.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ql);if(!(l<t.near||l>t.far))return{distance:l,point:Ff.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Of=new O,Bf=new O,wa=class extends jc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Of.fromBufferAttribute(e,s),Bf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Of.distanceTo(Bf);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var He=class extends on{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new O,s=[],r=[],o=[],a=new O,l=new ae;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wr=class extends Cn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qc=class extends Wr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ko=new O,Zl=new Eh,$l=new Eh,Kl=new Eh,Xr=class extends Cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ko.subVectors(s[0],s[1]).add(s[0]),c=Ko);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ko),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Zl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,g,x),$l.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,g,x),Kl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$l.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Kl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Zl.calc(l),$l.calc(l),Kl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Lv(n,t){let e=1-n;return e*e*t}function zv(n,t){return 2*(1-n)*n*t}function Uv(n,t){return n*n*t}function Dr(n,t,e,i){return Lv(n,t)+zv(n,e)+Uv(n,i)}function Dv(n,t){let e=1-n;return e*e*e*t}function Nv(n,t){let e=1-n;return 3*e*e*n*t}function Fv(n,t){return 3*(1-n)*n*n*t}function Ov(n,t){return n*n*n*t}function Nr(n,t,e,i,s){return Dv(n,t)+Nv(n,e)+Fv(n,i)+Ov(n,s)}var Ta=class extends Cn{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},th=class extends Cn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y),Nr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends Cn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eh=class extends Cn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Cn{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Cn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y),Dr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(kf(a,l.x,c.x,h.x,u.x),kf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Ia=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:Xr,CubicBezierCurve:Ta,CubicBezierCurve3:th,EllipseCurve:Wr,LineCurve:Ea,LineCurve3:eh,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Ca,SplineCurve:Ra}),nh=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ia[s.type]().fromJSON(s))}return this}},Pa=class extends nh{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ea(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Aa(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ta(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ra(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Wr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Js=class n extends ie{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},je=class n extends ie{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,g=[],x=i/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function _(){let y=new O,S=new O,M=0,T=(e-t)/i;for(let E=0;E<=r;E++){let w=[],b=E/r,A=b*(e-t)+t;for(let C=0;C<=s;C++){let I=C/s,D=I*l+a,H=Math.sin(D),U=Math.cos(D);S.x=A*H,S.y=-b*i+x,S.z=A*U,u.push(S.x,S.y,S.z),y.set(H,T,U).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-b),w.push(m++)}g.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){let b=g[w][E],A=g[w+1][E],C=g[w+1][E+1],I=g[w][E+1];(t>0||w!==0)&&(h.push(b,A,I),M+=3),(e>0||w!==r-1)&&(h.push(A,C,I),M+=3)}c.addGroup(p,M,0),p+=M}function v(y){let S=m,M=new yt,T=new O,E=0,w=y===!0?t:e,b=y===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,x*b,0),f.push(0,b,0),d.push(.5,.5),m++;let A=m;for(let C=0;C<=s;C++){let D=C/s*l+a,H=Math.cos(D),U=Math.sin(D);T.x=w*U,T.y=x*b,T.z=w*H,u.push(T.x,T.y,T.z),f.push(0,b,0),M.x=H*.5+.5,M.y=U*.5*b+.5,d.push(M.x,M.y),m++}for(let C=0;C<s;C++){let I=S+C,D=A+C;y===!0?h.push(D,D+1,I):h.push(D+1,D,I),E+=3}c.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hn=class extends Pa{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Pa().fromJSON(s))}return this}},Bv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ud(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=Wv(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let m=e;m<s;m+=e)u=n[m],f=n[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Yr(r,o,e,a,l,d,0),o}};function ud(n,t,e,i,s){let r,o;if(s===ey(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Hf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Hf(r,n[r],n[r+1],o);return o&&Xa(o,o.next)&&(Zr(o),o=o.next),o}function is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Xa(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Zr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Yr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&$v(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Hv(n,i,s,r):kv(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Zr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Vv(is(n),t,e),Yr(n,t,e,i,s,r,2)):o===2&&Gv(n,t,e,i,s,r):Yr(is(n),t,e,i,s,r,1);break}}}function kv(n){let t=n.prev,e=n,i=n.next;if(Ce(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Bs(s,a,r,l,o,c,m.x,m.y)&&Ce(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ce(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,g=a>l?a>c?a:c:l>c?l:c,x=h>u?h>f?h:f:u>f?u:f,p=ih(d,m,t,e,i),_=ih(g,x,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=x&&v!==s&&v!==o&&Bs(a,h,l,u,c,f,v.x,v.y)&&Ce(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Bs(a,h,l,u,c,f,y.x,y.y)&&Ce(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=x&&v!==s&&v!==o&&Bs(a,h,l,u,c,f,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Bs(a,h,l,u,c,f,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Xa(s,r)&&fd(s,i,i.next,r)&&qr(s,r)&&qr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Zr(i),Zr(i.next),i=n=r),i=i.next}while(i!==n);return is(i)}function Gv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jv(o,a)){let l=dd(o,a);o=is(o,o.next),l=is(l,l.next),Yr(o,t,e,i,s,r,0),Yr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Wv(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=ud(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Jv(c));for(s.sort(Xv),r=0;r<s.length;r++)e=Yv(s[r],e);return e}function Xv(n,t){return n.x-t.x}function Yv(n,t){let e=qv(n,t);if(!e)return t;let i=dd(e,n);return is(i,i.next),is(e,e.next)}function qv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Bs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Zv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Zv(n,t){return Ce(n.prev,n,t.prev)<0&&Ce(t.next,n,n.next)<0}function $v(n,t,e,i){let s=n;do s.z===0&&(s.z=ih(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Kv(s)}function Kv(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function ih(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Jv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function jv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Qv(n,t)&&(qr(n,t)&&qr(t,n)&&ty(n,t)&&(Ce(n.prev,n,t.prev)||Ce(n,t.prev,t))||Xa(n,t)&&Ce(n.prev,n,n.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Xa(n,t){return n.x===t.x&&n.y===t.y}function fd(n,t,e,i){let s=jo(Ce(n,t,e)),r=jo(Ce(n,t,i)),o=jo(Ce(e,i,n)),a=jo(Ce(e,i,t));return!!(s!==r&&o!==a||s===0&&Jo(n,e,t)||r===0&&Jo(n,i,t)||o===0&&Jo(e,n,i)||a===0&&Jo(e,t,i))}function Jo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jo(n){return n>0?1:n<0?-1:0}function Qv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function qr(n,t){return Ce(n.prev,n,n.next)<0?Ce(n,t,n.next)>=0&&Ce(n,n.prev,t)>=0:Ce(n,t,n.prev)<0||Ce(n,n.next,t)<0}function ty(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function dd(n,t){let e=new sh(n.i,n.x,n.y),i=new sh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hf(n,t,e,i){let s=new sh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Zr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function sh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ey(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Zn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Vf(t),Gf(i,t);let o=t.length;e.forEach(Vf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Gf(i,e[l]);let a=Bv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Gf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var js=class n extends ie{constructor(t=new Hn([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ny,v,y=!1,S,M,T,E;p&&(v=p.getSpacedPoints(h),y=!0,f=!1,S=p.computeFrenetFrames(h,!1),M=new O,T=new O,E=new O),f||(x=0,d=0,m=0,g=0);let w=a.extractPoints(c),b=w.shape,A=w.holes;if(!Zn.isClockWise(b)){b=b.reverse();for(let W=0,nt=A.length;W<nt;W++){let N=A[W];Zn.isClockWise(N)&&(A[W]=N.reverse())}}let I=Zn.triangulateShape(b,A),D=b;for(let W=0,nt=A.length;W<nt;W++){let N=A[W];b=b.concat(N)}function H(W,nt,N){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(nt,N)}let U=b.length,B=I.length;function k(W,nt,N){let _t,ut,Tt,mt=W.x-nt.x,Ft=W.y-nt.y,wt=N.x-W.x,L=N.y-W.y,R=mt*mt+Ft*Ft,Z=mt*L-Ft*wt;if(Math.abs(Z)>Number.EPSILON){let it=Math.sqrt(R),ft=Math.sqrt(wt*wt+L*L),st=nt.x-Ft/it,Ut=nt.y+mt/it,Mt=N.x-L/ft,gt=N.y+wt/ft,ee=((Mt-st)*L-(gt-Ut)*wt)/(mt*L-Ft*wt);_t=st+mt*ee-W.x,ut=Ut+Ft*ee-W.y;let dt=_t*_t+ut*ut;if(dt<=2)return new yt(_t,ut);Tt=Math.sqrt(dt/2)}else{let it=!1;mt>Number.EPSILON?wt>Number.EPSILON&&(it=!0):mt<-Number.EPSILON?wt<-Number.EPSILON&&(it=!0):Math.sign(Ft)===Math.sign(L)&&(it=!0),it?(_t=-Ft,ut=mt,Tt=Math.sqrt(R)):(_t=mt,ut=Ft,Tt=Math.sqrt(R/2))}return new yt(_t/Tt,ut/Tt)}let z=[];for(let W=0,nt=D.length,N=nt-1,_t=W+1;W<nt;W++,N++,_t++)N===nt&&(N=0),_t===nt&&(_t=0),z[W]=k(D[W],D[N],D[_t]);let $=[],Q,tt=z.concat();for(let W=0,nt=A.length;W<nt;W++){let N=A[W];Q=[];for(let _t=0,ut=N.length,Tt=ut-1,mt=_t+1;_t<ut;_t++,Tt++,mt++)Tt===ut&&(Tt=0),mt===ut&&(mt=0),Q[_t]=k(N[_t],N[Tt],N[mt]);$.push(Q),tt=tt.concat(Q)}for(let W=0;W<x;W++){let nt=W/x,N=d*Math.cos(nt*Math.PI/2),_t=m*Math.sin(nt*Math.PI/2)+g;for(let ut=0,Tt=D.length;ut<Tt;ut++){let mt=H(D[ut],z[ut],_t);at(mt.x,mt.y,-N)}for(let ut=0,Tt=A.length;ut<Tt;ut++){let mt=A[ut];Q=$[ut];for(let Ft=0,wt=mt.length;Ft<wt;Ft++){let L=H(mt[Ft],Q[Ft],_t);at(L.x,L.y,-N)}}}let ht=m+g;for(let W=0;W<U;W++){let nt=f?H(b[W],tt[W],ht):b[W];y?(T.copy(S.normals[0]).multiplyScalar(nt.x),M.copy(S.binormals[0]).multiplyScalar(nt.y),E.copy(v[0]).add(T).add(M),at(E.x,E.y,E.z)):at(nt.x,nt.y,0)}for(let W=1;W<=h;W++)for(let nt=0;nt<U;nt++){let N=f?H(b[nt],tt[nt],ht):b[nt];y?(T.copy(S.normals[W]).multiplyScalar(N.x),M.copy(S.binormals[W]).multiplyScalar(N.y),E.copy(v[W]).add(T).add(M),at(E.x,E.y,E.z)):at(N.x,N.y,u/h*W)}for(let W=x-1;W>=0;W--){let nt=W/x,N=d*Math.cos(nt*Math.PI/2),_t=m*Math.sin(nt*Math.PI/2)+g;for(let ut=0,Tt=D.length;ut<Tt;ut++){let mt=H(D[ut],z[ut],_t);at(mt.x,mt.y,u+N)}for(let ut=0,Tt=A.length;ut<Tt;ut++){let mt=A[ut];Q=$[ut];for(let Ft=0,wt=mt.length;Ft<wt;Ft++){let L=H(mt[Ft],Q[Ft],_t);y?at(L.x,L.y+v[h-1].y,v[h-1].x+N):at(L.x,L.y,u+N)}}}G(),K();function G(){let W=s.length/3;if(f){let nt=0,N=U*nt;for(let _t=0;_t<B;_t++){let ut=I[_t];It(ut[2]+N,ut[1]+N,ut[0]+N)}nt=h+x*2,N=U*nt;for(let _t=0;_t<B;_t++){let ut=I[_t];It(ut[0]+N,ut[1]+N,ut[2]+N)}}else{for(let nt=0;nt<B;nt++){let N=I[nt];It(N[2],N[1],N[0])}for(let nt=0;nt<B;nt++){let N=I[nt];It(N[0]+U*h,N[1]+U*h,N[2]+U*h)}}i.addGroup(W,s.length/3-W,0)}function K(){let W=s.length/3,nt=0;pt(D,nt),nt+=D.length;for(let N=0,_t=A.length;N<_t;N++){let ut=A[N];pt(ut,nt),nt+=ut.length}i.addGroup(W,s.length/3-W,1)}function pt(W,nt){let N=W.length;for(;--N>=0;){let _t=N,ut=N-1;ut<0&&(ut=W.length-1);for(let Tt=0,mt=h+x*2;Tt<mt;Tt++){let Ft=U*Tt,wt=U*(Tt+1),L=nt+_t+Ft,R=nt+ut+Ft,Z=nt+ut+wt,it=nt+_t+wt;rt(L,R,Z,it)}}}function at(W,nt,N){l.push(W),l.push(nt),l.push(N)}function It(W,nt,N){ot(W),ot(nt),ot(N);let _t=s.length/3,ut=_.generateTopUV(i,s,_t-3,_t-2,_t-1);lt(ut[0]),lt(ut[1]),lt(ut[2])}function rt(W,nt,N,_t){ot(W),ot(nt),ot(_t),ot(nt),ot(N),ot(_t);let ut=s.length/3,Tt=_.generateSideWallUV(i,s,ut-6,ut-3,ut-2,ut-1);lt(Tt[0]),lt(Tt[1]),lt(Tt[3]),lt(Tt[1]),lt(Tt[2]),lt(Tt[3])}function ot(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function lt(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return iy(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ia[s.type]().fromJSON(s)),new n(i,t.options)}},ny={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,o),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],g=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-u),new yt(f,1-m),new yt(g,1-p)]:[new yt(a,1-l),new yt(h,1-u),new yt(d,1-m),new yt(x,1-p)]}};function iy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qs=class n extends ie{constructor(t=new Hn([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Zn.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,p=m.length;x<p;x++){let _=m[x];Zn.isClockWise(_)===!0&&(m[x]=_.reverse())}let g=Zn.triangulateShape(d,m);for(let x=0,p=m.length;x<p;x++){let _=m[x];d=d.concat(_)}for(let x=0,p=d.length;x<p;x++){let _=d[x];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let x=0,p=g.length;x<p;x++){let _=g[x],v=_[0]+u,y=_[1]+u,S=_[2]+u;i.push(v,y,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return sy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function sy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var di=class n extends ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],m=[],g=[],x=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let M=S/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(M+y,1-v),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],S=h[p+1][_],M=h[p+1][_+1];(p!==0||o>0)&&d.push(v,y,M),(p!==i-1||l<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var La=class n extends ie{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,f=new O;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let g=m/s*r,x=d/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,_=(s+1)*d+m;o.push(g,x,_),o.push(x,p,_)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var za=class n extends ie{constructor(t=new Ca(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new yt,h=new O,u=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function g(){for(let v=0;v<e;v++)x(v);x(r===!1?e:0),_(),p()}function x(v){h=t.getPointAt(v/e,h);let y=o.normals[v],S=o.binormals[v];for(let M=0;M<=s;M++){let T=M/s*Math.PI*2,E=Math.sin(T),w=-Math.cos(T);l.x=w*y.x+E*S.x,l.y=w*y.y+E*S.y,l.z=w*y.z+E*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let S=(s+1)*(v-1)+(y-1),M=(s+1)*v+(y-1),T=(s+1)*v+y,E=(s+1)*(v-1)+y;m.push(S,M,E),m.push(M,T,E)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ia[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var an=class extends Kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tr=class extends an{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ua=class extends Kn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Dt(16777215),this.specular=new Dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ze=class extends Kn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Qo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ry(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var er=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rh=class extends er{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-i;break;case Ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,l=2*i-e;break;case Ou:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,_=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,v=(-1-d)*x+(1.5+d)*g+.5*m,y=d*x-d*g;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+_*o[c+S]+v*o[l+S]+y*o[u+S];return r}},oh=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ah=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qo(e,this.TimeBufferType),this.values=Qo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qo(t.times,Array),values:Qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case Dc:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ry(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let g=e[u+m];if(g!==e[f+m]||g!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Dc;var ss=class extends Vn{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ra;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends Vn{};lh.prototype.ValueTypeName="color";var ch=class extends Vn{};ch.prototype.ValueTypeName="number";var hh=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)$n.slerpFlat(r,0,o,c-a,o,c,l);return r}},Da=class extends Vn{InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Vn{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ra;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends Vn{};uh.prototype.ValueTypeName="vector";var fh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},oy=new fh,dh=class{constructor(t){this.manager=t!==void 0?t:oy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Na=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fa=class extends Na{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Jl=new ae,Wf=new O,Xf=new O,ph=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),Xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xf),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mh=class extends ph{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends Na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ah="\\[\\]\\.:\\/",ay=new RegExp("["+Ah+"]","g"),Ch="[^"+Ah+"]",ly="[^"+Ah.replace("\\.","")+"]",cy=/((?:WC+[\/:])*)/.source.replace("WC",Ch),hy=/(WCOD+)?/.source.replace("WCOD",ly),uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),dy=new RegExp("^"+cy+hy+uy+fy+"$"),py=["material","materials","bones","map"],gh=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ay,"")}static parseTrackName(t){let e=dy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);py.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=gh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function sr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ie,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);let m=pd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function pd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new De(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let g=h.getComponent(f,m);a.setComponent(f+u,m,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Rh=1.067,ls=5.65,as=128,my=new Fe(1,1,1),gy=new je(1,1,1,8),xy=new O(0,1,0),vd=[["\u5805\u5C3C\u5730\u57CE","KENNEDY TOWN"],["\u7B72\u7B95\u7063","SHAU KEI WAN"],["\u8DD1\u99AC\u5730","HAPPY VALLEY"]],Ph=[[120,2380864,15194275,15842914,"HONG KONG TRAMWAYS"],[94,2514038,14999240,11000026,"\u9999\u6E2F\u96FB\u8ECA  HONG KONG TRAMWAYS"],[58,8727341,15326660,15772518,"\u6E2F\u5CF6\u96FB\u8ECA  ISLAND TRAM"],[173,4286558,15460042,16238986,"DING DING  \u53EE\u53EE"]],vy=new an({vertexColors:!0,roughness:.48,metalness:.28}),yy=new an({vertexColors:!0,roughness:.77}),_y=new Gr({color:4210233}),My=new an({color:11323852,metalness:.08,roughness:.24,transparent:!0,opacity:.3,depthWrite:!1,side:_e,forceSinglePass:!0});function yd(n){if(!n.length)return null;let t=sr(n);for(let e of n)e.dispose();return t}function Ih(){let n=[],t=new Dt,e=new ae,i=new me,s=new O;function r(a,l,c=!0){let h=a.clone().applyMatrix4(e);if(c){t.setHex(l);let u=h.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<f.length;d+=3)f[d]=t.r,f[d+1]=t.g,f[d+2]=t.b;h.setAttribute("color",new De(f,3))}n.push(h)}let o=new Oe(1,1);return{box(a,l,c,h,u,f,d,m=0){i.position.set(a,l,c),i.rotation.set(0,m,0),i.scale.set(h,u,f),i.updateMatrix(),e.copy(i.matrix),r(my,d)},rod(a,l,c,h){s.set(l[0]-a[0],l[1]-a[1],l[2]-a[2]);let u=s.length();u<1e-4||(i.position.set((a[0]+l[0])/2,(a[1]+l[1])/2,(a[2]+l[2])/2),i.quaternion.setFromUnitVectors(xy,s.multiplyScalar(1/u)),i.scale.set(c,u,c),i.updateMatrix(),e.copy(i.matrix),r(gy,h))},pane(a,l,c,h,u,f){i.position.set(a,l,c),i.rotation.set(0,f,0),i.scale.set(h,u,1),i.updateMatrix(),e.copy(i.matrix),r(o,16777215,!1)},finish(){return o.dispose(),yd(n)}}}var by=(n,t,e)=>`${Math.floor(n/e)},${Math.floor(t/e)}`,Sy=(n,t)=>Math.hypot(t.x-n.x,t.z-n.z);function wy(n){let t=new Map,e=new Set,i=[],s=new Map,r=32;function o([u,f]){let d=`${Math.round(u*10)},${Math.round(f*10)}`;return t.has(d)||t.set(d,{id:t.size,x:u,z:f,edges:[]}),t.get(d)}for(let{p:u,reverse:f=!1}of n)for(let d=1;d<u.length;d++){let m=o(u[d-1]),g=o(u[d]),x=Sy(m,g),p=m.id<g.id?`${m.id},${g.id}`:`${g.id},${m.id}`;if(x<.08||e.has(p))continue;e.add(p);let _={a:m,b:g,length:x,reverse:f,dx:(g.x-m.x)/x,dz:(g.z-m.z)/x};m.edges.push(_),g.edges.push(_),i.push(_);for(let v=Math.floor(Math.min(m.x,g.x)/r);v<=Math.floor(Math.max(m.x,g.x)/r);v++)for(let y=Math.floor(Math.min(m.z,g.z)/r);y<=Math.floor(Math.max(m.z,g.z)/r);y++){let S=`${v},${y}`;s.has(S)||s.set(S,[]),s.get(S).push(_)}}function a(u,f){let d=new Set;for(let m=Math.floor((u-10)/r);m<=Math.floor((u+10)/r);m++)for(let g=Math.floor((f-10)/r);g<=Math.floor((f+10)/r);g++)for(let x of s.get(`${m},${g}`)||[])d.add(x);return d}function l(u,f,d,m,g){let x=7,p=0;for(let _ of a(u,f)){if(_===g||Math.abs(_.dx*d+_.dz*m)<.89)continue;let v=(u-_.a.x)*_.dx+(f-_.a.z)*_.dz;if(v<0||v>_.length)continue;let y=_.a.x+_.dx*v-u,S=_.a.z+_.dz*v-f,M=Math.hypot(y,S);M<2.05||M>=x||(x=M,p=d*S-m*y)}return p}for(let u of t.values()){let f=u.edges.slice();for(u.continuation=new Map;f.length>1;){let d=.02,m;for(let p=0;p<f.length;p++){let _=f[p],v=_.b===u?1:-1;for(let y=p+1;y<f.length;y++){let S=f[y],M=S.a===u?1:-1,T=(_.dx*S.dx+_.dz*S.dz)*v*M;T>d&&(d=T,m=[p,y])}}if(!m)break;let g=f.splice(m[1],1)[0],x=f.splice(m[0],1)[0];u.continuation.set(x,g),u.continuation.set(g,x)}}let c=[];function h(u,f){if(f.traced)return;let d=u,m=f,g=[d],x=[],p=0,_=0;for(;m&&!m.traced;){m.traced=!0,x.push(m);let M=m.a===d?m.b:m.a,T=m.a===d?1:-1,E=m.dx*T,w=m.dz*T,b=Math.min(m.length,32),A=l((d.x+M.x)/2,(d.z+M.z)/2,E,w,m);p+=Math.sign(A)*b,_+=T*b*(m.reverse?-1:1),d=M,g.push(d),m=d.continuation.get(m)}(p<-10||Math.abs(p)<=10&&_<0)&&(g.reverse(),x.reverse());let v=0,y=x.map((M,T)=>{let E=g[T],w=M.a===E?1:-1,b={track:M,a:E,start:v,dx:M.dx*w,dz:M.dz*w};return v+=M.length,M.span=b,b}),S={spans:y,length:v,closed:g.at(-1)===g[0],stops:[]};for(let M of y)M.trail=S;c.push(S)}for(let u of t.values())for(let f of u.edges)u.continuation.has(f)||h(u,f);for(let u of i)h(u.a,u);return{trails:c,edges:i,near:a,parallel:l}}function Jr(n,t,e){let{spans:i,length:s}=n,r=0,o=i.length-1,a=n.closed?(t%s+s)%s:Math.max(0,Math.min(s,t));for(;r<o;){let c=r+o+1>>1;i[c].start<=a?r=c:o=c-1}let l=i[r];return e.x=l.a.x+l.dx*(a-l.start),e.z=l.a.z+l.dz*(a-l.start),l}function md(n,t){let e=n.continuation.get(t);if(!e)return[-t.dz,t.dx];let i=e.a===n==(t.a===n)?-1:1,s=t.dx+e.dx*i,r=t.dz+e.dz*i,o=s*t.dx+r*t.dz;return[-r/o,s/o]}function gd(n,t,e,i,s,r,o,a,l){let c=new Dt(l),h=r-o/2,u=r+o/2,f=[[e.a.x+i[0]*h,e.a.z+i[1]*h],[e.a.x+i[0]*u,e.a.z+i[1]*u],[e.b.x+s[0]*u,e.b.z+s[1]*u],[e.b.x+s[0]*h,e.b.z+s[1]*h]];for(let d of[0,1,2,0,2,3])n.push(f[d][0],a,f[d][1]),t.push(c.r,c.g,c.b)}function Lh(n,t,e){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new He(i);return s.colorSpace=de,s.anisotropy=4,new Le({map:s})}function Ty(n,t,e,i,s,r,o,a){let l=n.props,c=Math.atan2(i,s),h=(x,p,_)=>[t+i*p-s*x,_,e+s*p+i*x],u=(x,p,_,v,y,S,M)=>l.box(...h(x,p,_),v,y,S,M,c),f=Array.isArray(r)?r[2]:r.en,d=Array.isArray(r)?r[3]:r.zh;if(o%4!==1&&a.length>120){u(-1.71,-1.25,.078,1.14,.156,11.6,11183773),u(-1.19,-1.25,.161,.08,.009,11.55,15255401),u(-1.71,-1,2.57,1.23,.15,9.5,14803676),u(-1.13,-1,2.52,.038,.055,9.43,4746077),u(-2.23,-2.48,1.11,.05,.065,6.35,10528935),u(-2.23,-2.48,.43,.05,.065,6.35,10528935);for(let x of[-6,-3,0,3])l.rod(h(-2.19,x,.16),h(-2.19,x,2.52),.044,11515570);for(let x=-5.5;x<=.7;x+=.47)l.rod(h(-2.23,x,.41),h(-2.23,x,1.12),.016,10265761);u(-1.91,-2.25,.61,.42,.12,2.9,7042929),u(-2.11,-2.25,.37,.07,.47,2.7,8227459)}l.rod(h(-1.75,4.4,.12),h(-1.75,4.4,2.63),.048,5993832);let g=f||d?Lh((x,p,_)=>{x.fillStyle="#f3f0e2",x.fillRect(0,0,p,_),x.fillStyle="#285b48",x.fillRect(0,0,p,31),x.textAlign="center",x.fillStyle="#fff",x.font="bold 20px sans-serif",x.fillText("\u96FB\u8ECA\u7AD9  TRAM STOP",p/2,23,p-12),x.fillStyle="#203731",x.font="bold 26px sans-serif",x.fillText(d||"",p/2,63,p-12),x.font="bold 18px sans-serif",x.fillText(f||"",p/2,92,p-10)},256,104):null;n.signs.push({x:t+i*4.4+s*1.75,z:e+s*4.4-i*1.75,yaw:c,signMaterial:g})}function Ey(n,t,e,i){let s=new Map;function r(h,u){let f=by(h,u,as);return s.has(f)||s.set(f,{x:Math.floor(h/as)*as+as/2,z:Math.floor(u/as)*as+as/2,rails:[],colors:[],wires:[],props:Ih(),signs:[]}),s.get(f)}for(let h of t.edges){let{a:u,b:f}=h,d=r((u.x+f.x)/2,(u.z+f.z)/2),m=md(u,h),g=md(f,h);for(let x of[-1,1]){let p=x*Rh/2;gd(d.rails,d.colors,h,m,g,p,.145,.032,3618354),gd(d.rails,d.colors,h,m,g,p+x*.019,.063,.036,10527391)}d.wires.push(u.x,ls,u.z,f.x,ls,f.z)}for(let h of t.trails){let u={};for(let f=14;f<h.length-3;f+=34){let{dx:d,dz:m,track:g}=Jr(h,f,u),{x,z:p}=u,_=t.parallel(x,p,d,m,g);if(_<0)continue;let v=r(x,p),y,S=i.around(x,p);for(let E=4.95;E<16;E+=.5){let w=x+E*m,b=p-E*d,A=i.nearest(w,b,null,null,S,!0);if(!(A&&A.d<A.e.r.w/2+.55)){y=[w,0,b];break}}if(!y)continue;let M=[y[0],6.32,y[2]],T=[x-m*(_+.25),5.93,p+d*(_+.25)];v.props.rod(y,M,.085,6517611),v.props.rod(y,[y[0],.62,y[2]],.12,5595739),v.wires.push(...M,...T,x,ls+.42,p,x,ls,p),_&&v.wires.push(...T,T[0],ls,T[2])}}let o=[];for(let[h,u]of e.entries()){let[f,d]=Array.isArray(u)?u:u.p||[u.x,u.z],m=9,g;for(let w of t.near(f,d)){let b=Math.max(0,Math.min(w.length,(f-w.a.x)*w.dx+(d-w.a.z)*w.dz)),A=w.a.x+w.dx*b,C=w.a.z+w.dz*b,I=Math.hypot(f-A,d-C);I>=m||(m=I,g={x:A,z:C,t:b,edge:w})}if(!g)continue;let{edge:x,t:p}=g,{trail:_,start:v,dx:y,dz:S}=x.span,M=v+(x.a===x.span.a?p:x.length-p);if(_.stops.some(w=>Math.abs(w-M)<16))continue;_.stops.push(M);let T=g.x,E=g.z;o.some(w=>(w.x-T)**2+(w.z-E)**2<3.4**2&&w.dx*y+w.dz*S>.6)||(o.push({x:T,z:E,dx:y,dz:S}),Ty(r(T,E),T,E,y,S,u,h,_))}let a=Lh((h,u,f)=>{h.fillStyle="#f5f3e7",h.fillRect(0,0,u,f),h.fillStyle="#2d5e4d",h.fillRect(10,10,u-20,88),h.textAlign="center",h.fillStyle="white",h.font="bold 65px sans-serif",h.fillText("\u96FB",u/2,77),h.fillStyle="#2d5e4d",h.font="bold 29px sans-serif",h.fillText("\u96FB\u8ECA\u7AD9",u/2,142),h.font="bold 17px sans-serif",h.fillText("TRAM STOP",u/2,177)},128,192)||new Le({color:16118759}),l=new Oe(.37,.54),c=[];for(let h of s.values()){let u=new pe;if(u.visible=!1,c.push({x:h.x,z:h.z,group:u}),h.rails.length){let d=new ie,m=Iu(h.rails,h.colors);d.setAttribute("position",new Wt(m.positions,3)),d.setAttribute("color",new Wt(m.colors,3)),d.computeVertexNormals();let g=new $t(d,vy);g.receiveShadow=!0,u.add(g)}let f=h.props.finish();if(f){let d=f.attributes.position;for(let g=0;g<d.count;g++)d.setY(g,d.getY(g)+Ot(d.getX(g),d.getZ(g)));let m=new $t(f,yy);m.receiveShadow=!0,u.add(m)}if(h.wires.length){let d=new ie;d.setAttribute("position",new Wt(Pu(h.wires),3)),u.add(new wa(d,_y))}for(let{x:d,z:m,yaw:g,signMaterial:x}of h.signs){let p=new $t(l,x||a);p.scale.x=x?2.6:1,p.rotation.y=g+Math.PI/2,p.position.set(d+.055*Math.cos(g),Ot(d,m)+2.37,m-.055*Math.sin(g));let _=p.clone();_.rotation.y+=Math.PI,_.position.set(d-.055*Math.cos(g),Ot(d,m)+2.37,m+.055*Math.sin(g)),u.add(p,_)}n.add(u)}return(h,u)=>{for(let f of c)f.group.visible=Math.abs(f.x-h)<348&&Math.abs(f.z-u)<348}}function Ay(n){let[,t,e,i]=Ph[n],s=Ih(),r=Ih(),o=2632747,a=8748137,l=n===0?6503723:t,c=s.box;c(0,.4,0,1.72,.33,8.18,o),c(0,.79,0,1.99,.51,8.44,t),c(0,2.64,0,2.01,.81,8.47,t),c(0,4.37,0,1.97,.23,8.48,t);for(let[f,d,m,g]of[[4.49,2.04,8.57,12104872],[4.56,1.96,8.51,14276297],[4.61,1.75,8.38,14144196],[4.65,1.48,8.22,13091252]])c(0,f,0,d,.085,m,g);for(let f of[-1,1]){c(f*1.004,2.7,0,.023,.47,7.98,e),c(f*1.022,2.425,0,.017,.044,8.33,i),c(f*1.004,.835,0,.024,.26,7.96,e),c(f*1.024,1.012,0,.025,.043,8.37,i);for(let[d,m]of[[1.65,1.22],[3.68,1.29]]){c(f,d+m/2-.024,0,.084,.064,8.42,t),c(f,d-m/2+.024,0,.084,.064,8.42,t);for(let g=0;g<=9;g++){let x=(g-4.5)*.928;if(c(f,d,x,.092,m,g===0||g===9?.14:.08,t),g===9)continue;let p=f===-1&&d<2&&(g===0||g===8),_=x+.464;if(r.pane(f*.989,d,_,.84,m-.12,f*Math.PI/2),p)c(f*1.027,d,_,.045,m,.037,l),c(f*1.036,d-.16,_-.1,.052,.28,.026,14990955),c(f*1.036,d-.16,_+.1,.052,.28,.026,14990955),c(f*1.005,.54,_,.08,.12,.88,o);else if(c(f*1.006,d-.12,_,.035,.035,.85,l),c(f*.73,d-.38,_,.46,.09,.42,5651761),c(f*.72,d-.17,_-.22,.44,.46,.08,7754308),(g+n+ +(f>0))%3===0){let v=[7110800,7816017,10128229,4941408][(g+n)%4];c(f*.67,d-.12,_,.27,.44,.24,v);let y=g%2?13012584:11893854;s.rod([f*.67,d+.11,_],[f*.67,d+.34,_],.101,y),c(f*.67,d+.315,_-.046,.19,.105,.13,2565923)}}}}for(let f of[-1,1]){c(0,.78,f*4.28,1.78,.68,.2,t),c(0,.81,f*4.387,1.54,.49,.018,e),c(0,2.64,f*4.25,1.83,.82,.24,t),c(0,2.68,f*4.377,1.64,.54,.018,e),c(0,4.38,f*4.28,1.78,.26,.15,t),c(0,.36,f*4.34,1.78,.13,.14,o);for(let[d,m]of[[1.65,1.22],[3.68,1.29]]){r.pane(0,d,f*4.355,1.78,m-.09,f<0?Math.PI:0);for(let g of[-.886,-.298,.298,.886])c(g,d,f*4.37,.084,m,.1,t);c(0,d+m/2-.027,f*4.37,1.86,.058,.1,t),c(0,d-m/2+.027,f*4.37,1.86,.058,.1,t)}c(0,4.77,f*3.82,.89,.18,.26,e),s.rod([0,.729,f*4.4],[0,.729,f*4.45],.15,a),s.rod([0,.729,f*4.45],[0,.729,f*4.47],.115,f>0?16772523:15575649);for(let d of[-1,1])s.rod([d*.67,.56,f*4.4],[d*.67,.56,f*4.435],.054,10237738)}for(let f of[-1.52,1.52]){s.rod([-.69,.29,f],[.69,.29,f],.1,o);for(let d of[-Rh/2,Rh/2])s.rod([d-.09,.31,f],[d+.09,.31,f],.3,o),s.rod([d+.095,.31,f],[d+.11,.31,f],.178,5000521)}c(.43,1.47,3.58,.38,.64,.28,5076105),s.rod([.43,1.83,3.6],[.43,2.06,3.6],.12,12421988),c(.43,2.045,3.58,.24,.08,.24,2435883),c(0,4.76,.63,.46,.16,.51,o),s.rod([0,4.81,.64],[0,ls-.04,-2.68],.047,o),s.rod([0,4.75,.17],[0,5.21,-.91],.024,a),c(0,ls-.035,-2.69,.13,.064,.27,4275764);let h=new pe,u=new $t(s.finish(),new an({vertexColors:!0,roughness:.55,metalness:.09}));return u.receiveShadow=!0,h.add(u,new $t(r.finish(),My)),h}function Cy(){let n=[];function t(e,i,s,r,o,a,l,c=1){let h=new Oe(e,i);h.rotateY(a),h.translate(s,r,o);let u=h.attributes.uv;for(let f=0;f<u.count;f++)u.setXY(f,.001+u.getX(f)*(c-.002),1-(l+1)/4+.004+u.getY(f)*.242);n.push(h)}for(let e of[-1,1]){let i=e>0?0:Math.PI;t(.99,.32,0,2.68,e*4.39,i,1,.25),t(.85,.13,0,4.775,e*3.953,i,2,.25),t(5,.43,e*1.019,2.7,0,e*Math.PI/2,0)}return yd(n)}function Ry(n,t){let[e,i,s,,r]=Ph[n],[o,a]=vd[t],l=c=>"#"+c.toString(16).padStart(6,"0");return Lh((c,h)=>{c.fillStyle=l(s),c.fillRect(0,0,h,128),c.fillStyle=l(i),c.fillRect(0,9,h,4),c.fillRect(0,115,h,4),c.textAlign="center",c.font="bold 53px serif",c.fillText(r,h/2,83,h-68),c.fillStyle="#1a2521",c.fillRect(0,128,256,128),c.fillStyle="#f8e6b4",c.font="bold 46px sans-serif",c.fillText(o,128,185,241),c.font="bold 24px sans-serif",c.fillText(a,128,226,244),c.fillStyle="#ede3c5",c.fillRect(0,256,256,128),c.fillStyle="#3f4e43",c.font="bold 87px sans-serif",c.fillText(String(e),128,351)},1024,512)}function Iy(){let t=new Uint8Array(4096);for(let s=0;s<32;s++){let r=(s-15.5)/16;for(let o=0;o<32;o++){let a=(o-15.5)/16;t[(s*32+o)*4+3]=Math.round(84*Math.exp(-((a*1.9)**4+(r*1.15)**10)))}}let e=new fi(t,32,32);e.magFilter=e.minFilter=Ye,e.needsUpdate=!0;let i=new $t(new Oe(3.4,10.2),new Le({map:e,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.021,i}var jr=7.2,Py=1.25;function Ly(n){let t=[],e=n.length-(n.closed?0:4.6),i=n.stops.sort((o,a)=>o-a).filter(o=>o>12&&o<e-12),s=n.closed?0:4.6,r=0;for(let o of[...i,e]){let a=(o-s)/jr,l=Math.min(Py,a),c=!n.closed||s>0?l:0,h=!n.closed||o<e?l:0,u=a+(c+h)/2,f=o===e?0:6.4;t.push({from:s,to:o,start:r,duration:u,dwell:f,acceleration:c,braking:h}),s=o,r+=u+f}return{trips:t,cycle:r+(n.closed?0:3)}}function xd(n,t){let e=0,i=n.trips.length-1;for(;e<i;){let o=e+i+1>>1;n.trips[o].start<=t?e=o:i=o-1}let s=n.trips[e],r=t-s.start;return r<s.acceleration?s.from+jr*r*r/(2*s.acceleration):r<=s.duration-s.braking?s.from+jr*(r-s.acceleration/2):r<=s.duration?s.to-jr*(s.duration-r)**2/(2*s.braking):r<s.duration+s.dwell?s.to:null}function _d(n,t,e){if(!t.tracks?.length)return()=>[];let i=wy(t.tracks),s=Ey(n,i,t.tramStops||[],e),r=[];for(let d of i.trails){if(d.length<58)continue;let m=Ly(d),g=d.spans.reduce((y,S)=>S.a.x<y.a.x?S:y),p=(d.spans.reduce((y,S)=>S.a.x>y.a.x?S:y).start-g.start+d.length)%d.length,_=d.spans.reduce((y,S)=>S.a.z>y.a.z?S:y).start,v=Math.max(1,Math.round(d.length/205));for(let y=0;y<v;y++){let S=(r.length+Math.round(d.length))%Ph.length;r.push({trail:d,service:m,offset:(y+.34)*m.cycle/v,variant:S,west:g.start,eastboundLength:p,turnaround:_,model:null,labels:null})}}let o=new Map,a=new Map,l=Cy(),c=Iy(),h={},u={},f={};return(d,m,g)=>{s(d,m);let x=[];for(let p of r){let _=(g+p.offset)%p.service.cycle,v=xd(p.service,_);if(v!==null){let C=Jr(p.trail,v,h);if(Math.abs(h.z-3307)<8&&Math.abs(h.x-1510)<44&&(g%32<16||g%32>30)){let I=C.dx>0?1494-h.x:h.x-1527;if(I>=-2&&I<10){let D=g-(p.lastTime??g),H=Math.min(D,Math.max(0,D*(1-I/10)));p.offset=(p.offset-H+p.service.cycle)%p.service.cycle,_=(g+p.offset)%p.service.cycle,v=xd(p.service,_),v!==null&&Jr(p.trail,v,h)}}}let y=g-p.lastTime,S=y>0&&v!==null&&p.previous!=null?Math.min(jr,Math.abs(v-p.previous)/y):0;p.previous=v,p.lastTime=g;let M=v!==null&&(h.x-d)**2+(h.z-m)**2<255**2;if(p.model&&(p.model.visible=M),!M)continue;Math.hypot(h.x-d,h.z-m)<76&&x.push({id:p,x:h.x,z:h.z,speed:S});let T=(v-p.west+p.trail.length)%p.trail.length,E=0;p.trail.closed?E=+(T<p.eastboundLength):v<p.turnaround&&(E=2);let w=p.variant*vd.length+E;a.has(w)||a.set(w,Ry(p.variant,E)),p.model||(o.has(p.variant)||o.set(p.variant,Ay(p.variant)),p.model=o.get(p.variant).clone(),p.model.add(c.clone()),p.labels=new $t(l,a.get(w)),p.labels.material&&p.model.add(p.labels),n.add(p.model)),p.labels.material=a.get(w),Jr(p.trail,v+1.52,u),Jr(p.trail,v-1.52,f);let b=Ot(u.x,u.z),A=Ot(f.x,f.z);p.model.rotation.order="YXZ",p.model.rotation.x=-Math.atan2(b-A,3.04),p.model.position.set((u.x+f.x)/2,(b+A)/2,(u.z+f.z)/2),p.model.rotation.y=Math.atan2(u.x-f.x,u.z-f.z)}return x}}var Ae=.135,pi=128,cs=32,qa=9148054,rr=4279888,zy=11119008,Uy=4683879,Dy='Arial, "Noto Sans CJK TC", "PingFang TC", sans-serif',Ny=/^(primary|secondary|trunk)(?:_link)?$/,Fy=[["Sham Shui Po","\u6DF1\u6C34\u57D7",-785,-2292],["Prince Edward","\u592A\u5B50",-175,-1601],["Mong Kok","\u65FA\u89D2",-69,-1057],["Mong Kok East","\u65FA\u89D2\u6771",272,-1330],["Olympic","\u5967\u904B",-1005,-867],["Yau Ma Tei","\u6CB9\u9EBB\u5730",57,-334],["Jordan","\u4F50\u6566",172,558],["Tsim Sha Tsui","\u5C16\u6C99\u5480",240,1373],["East Tsim Sha Tsui","\u5C16\u6771",449,1535],["Kowloon","\u4E5D\u9F8D",-865,562],["Austin","\u67EF\u58EB\u7538",-350,638],["Hung Hom","\u7D05\u78E1",1262,786],["Ho Man Tin","\u4F55\u6587\u7530",1303,69],["To Kwa Wan","\u571F\u74DC\u7063",1818,-772],["Whampoa","\u9EC3\u57D4",2013,561],["Nam Cheong","\u5357\u660C",-1699,-1801],["Shek Kip Mei","\u77F3\u7864\u5C3E",-115,-2425],["Sung Wong Toi","\u5B8B\u7687\u81FA",2171,-1751],["Kennedy Town","\u5805\u5C3C\u5730\u57CE",-4288,3187],["HKU","\u9999\u6E2F\u5927\u5B78",-3554,2882],["Sai Ying Pun","\u897F\u71DF\u76E4",-2819,2720],["Sheung Wan","\u4E0A\u74B0",-1788,2570],["Hong Kong","\u9999\u6E2F",-1289,2911],["Central","\u4E2D\u74B0",-1142,3134],["Admiralty","\u91D1\u9418",-506,3432],["Wan Chai","\u7063\u4ED4",295,3590],["Exhibition Centre","\u6703\u5C55",586,3144],["Causeway Bay","\u9285\u947C\u7063",1374,3319],["Tin Hau","\u5929\u540E",2258,3070],["Fortress Hill","\u70AE\u53F0\u5C71",2402,2485],["North Point","\u5317\u89D2",3169,2114],["Quarry Bay","\u9C02\u9B5A\u6D8C",4018,2418],["Tai Koo","\u592A\u53E4",4773,2809],["Sai Wan Ho","\u897F\u7063\u6CB3",5388,3142],["Shau Kei Wan","\u7B72\u7B95\u7063",6068,3426],["Heng Fa Chuen","\u674F\u82B1\u90A8",7183,3691],["Chai Wan","\u67F4\u7063",6917,5027],["Ocean Park","\u6D77\u6D0B\u516C\u5712",445,6805],["Wong Chuk Hang","\u9EC3\u7AF9\u5751",-256,6881],["Lei Tung","\u5229\u6771",-1450,7541],["South Horizons","\u6D77\u6021\u534A\u5CF6",-2194,7426]];function Qr(n,t,e=cs){return`${Math.floor(n/e)},${Math.floor(t/e)}`}function hs(n,t,e,i,s,r){for(let o=Math.floor(e/cs);o<=Math.floor(s/cs);o++)for(let a=Math.floor(i/cs);a<=Math.floor(r/cs);a++){let l=`${o},${a}`;n.has(l)||n.set(l,[]),n.get(l).push(t)}}function Oy(n,t){let e=new Map,i=new Map;for(let l of n)if(!(!(l.w>2)||l.tunnel))for(let c=1;c<l.p.length;c++){let[h,u]=l.p[c-1],[f,d]=l.p[c],m=Math.hypot(f-h,d-u);if(m<.06)continue;let g={x:h,z:u,length:m,dx:(f-h)/m,dz:(d-u)/m,half:l.w/2,kind:l.kind,name:l.en||l.name,zh:l.zh},x=g.half+20;hs(e,g,Math.min(h,f)-x,Math.min(u,d)-x,Math.max(h,f)+x,Math.max(u,d)+x)}for(let l of t){let c=l.p.map(u=>u[0]),h=l.p.map(u=>u[1]);hs(i,l.p,Math.min(...c),Math.min(...h),Math.max(...c),Math.max(...h))}function s(l,c){for(let h of i.get(Qr(l,c))||[]){let u=!1;for(let f=0,d=h.length-1;f<h.length;d=f++){let[m,g]=h[f],[x,p]=h[d];g>c!=p>c&&l<(x-m)*(c-g)/(p-g)+m&&(u=!u)}if(u)return!0}return!1}function r(l,c){let h=1/0;for(let u of e.get(Qr(l,c))||[]){let f=Math.max(0,Math.min(u.length,(l-u.x)*u.dx+(c-u.z)*u.dz));h=Math.min(h,Math.hypot(l-u.x-f*u.dx,c-u.z-f*u.dz)-u.half)}return h}function o(l,c,h){let u=[];for(let f of e.get(Qr(l,c))||[]){let d=Math.max(0,Math.min(f.length,(l-f.x)*f.dx+(c-f.z)*f.dz)),m=f.x+d*f.dx,g=f.z+d*f.dz,x=Math.sign((c-g)*f.dx-(l-m)*f.dz)||1,p=-f.dz*x,_=f.dx*x,v=Math.hypot(l-m,c-g)-f.half;if(v>h||v<-5)continue;let y={x:m+p*(f.half+.6),z:g+_*(f.half+.6),dx:f.dx*x,dz:f.dz*x},S=Math.hypot(l-y.x,c-y.z)+(Ny.test(f.kind)?0:1.4);u.push({...y,edge:f,score:S})}return u.sort((f,d)=>f.score-d.score),u.find(f=>r(f.x,f.z)>.19&&!s(f.x,f.z))}function a(l,c=0,h=0){for(let u of[-c/2,0,c/2])for(let f of[-h/2,h/2]){let d=St(l,u,f);if(r(d.x,d.z)<.16||s(d.x,d.z))return!1}return!0}return{curb:o,roadClearance:r,insideBuilding:s,free:a}}function St(n,t,e){return{...n,x:n.x+n.dx*t-n.dz*e,z:n.z+n.dz*t+n.dx*e}}function gn(n){return Ot(n.x,n.z)}function to(n,t){return{box:(e,i,...s)=>n.box(e,t+i,...s),sign:(e,i,...s)=>n.sign(e,t+i,...s)}}function Sd(n,t,e,i,s,r){let o=Math.min(s,...[-1,0,1].flatMap(a=>[-1,0,1].map(l=>gn(St(t,a*e/2,l*i/2))-.35)));n.box(t,(o+s)/2,e,s-o,i,r)}function or(n,t){let e=Math.hypot(t[0]-n[0],t[1]-n[1]);return{x:n[0],z:n[1],dx:(t[0]-n[0])/e,dz:(t[1]-n[1])/e,length:e}}function By(){let n=[],t=new Map,e=1024;function i(s,r,o,a){if(t.has(s))return t.get(s);let l=n.at(-1);if(l&&l.x+r+2>e&&(l.x=2,l.y+=l.row,l.row=0),!l||l.y+o+2>e){let d=document.createElement("canvas");d.width=d.height=e;let m=new He(d);m.colorSpace=de,m.anisotropy=4,l={c:d.getContext("2d"),x:2,y:2,row:0,material:new Le({map:m,alphaTest:.42,toneMapped:!1})},n.push(l)}let{x:c,y:h,c:u}=l;u.save(),u.translate(c,h),u.beginPath(),u.rect(0,0,r,o),u.clip(),a(u,r,o),u.restore();let f={material:l.material,u:(c+.5)/e,v:1-(h+o-.5)/e,U:(c+r-.5)/e,V:1-(h+.5)/e};return t.set(s,f),l.x+=r+4,l.row=Math.max(l.row,o+4),f}return i}function wd(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#ba172b",n.beginPath(),n.arc(0,0,1,0,Math.PI*2),n.fill(),n.lineWidth=.13,n.lineCap="round",n.strokeStyle="white",n.beginPath(),n.moveTo(0,-.68),n.lineTo(0,.68),n.moveTo(-.51,-.53),n.bezierCurveTo(-.53,-.19,-.21,-.12,0,-.12),n.bezierCurveTo(.21,-.12,.53,-.19,.51,-.53),n.moveTo(-.51,.53),n.bezierCurveTo(-.53,.19,-.21,.12,0,.12),n.bezierCurveTo(.21,.12,.53,.19,.51,.53),n.stroke(),n.restore()}function ln(n,t,e,i,s,r,o=600){n.font=`${o} ${r}px ${Dy}`,n.fillText(t,e,i,s)}function Md(n,t,e,i){return n(`mtr:${t}:${i}`,256,64,s=>{s.fillStyle="#30363c",s.fillRect(0,0,256,64),s.fillStyle="#51595e",s.fillRect(0,59,256,5),wd(s,31,32,21),s.fillStyle="#f3f5f7",ln(s,e,61,29,i?123:179,22),ln(s,t,61,48,i?123:179,16),i&&(s.fillStyle="#178653",s.fillRect(188,9,23,46),s.fillStyle="#f7fcf6",ln(s,"\u51FA\u53E3",189,28,20,12),ln(s,"EXIT",191,44,17,8),s.fillStyle="#267293",s.fillRect(214,9,38,46),s.fillStyle="#f7fbff",ln(s,i,218,44,30,29,700))})}function ky(n,t,e){let i=t.name||"Bus Stop",s=t.zh||t["name:zh"]||"\u5DF4\u58EB\u7AD9",r=`bus:${e}:${i}:${s}`;return n(r,96,128,o=>{o.fillStyle=e?"#ffd439":"#b51728",o.fillRect(0,0,96,128),o.fillStyle=e?"#173c75":"#f9f7ec",ln(o,e?"\u57CE\u5DF4 CITYBUS":"\u4E5D\u5DF4 KMB",7,19,83,17,750),o.fillStyle="#f5f2e9",o.fillRect(5,27,86,95),o.fillStyle="#16202b",ln(o,s,10,43,76,13),ln(o,i,10,54,76,9);for(let a=62;a<115;a+=11)o.fillStyle=a===62?e?"#244b76":"#a32230":"#575e62",o.fillRect(10,a,16,6),o.fillStyle="#959da0",o.fillRect(31,a,49,2),o.fillRect(31,a+4,34,1)})}function Hy(n){return n("kmb-middle-road",128,160,t=>{t.fillStyle="#ad1c36",t.beginPath(),t.arc(64,62,59,0,Math.PI*2),t.fill(),t.fillRect(9,127,110,31),t.fillStyle="#f7f3ee",ln(t,"\u4E5D\u5DF4 KMB",30,27,67,17,750),ln(t,"BUS STOP",29,105,70,17,750),ln(t,"\u5C16\u6C99\u5480\u4E2D\u9593\u9053",23,139,84,11),ln(t,"MIDDLE ROAD TSIM SHA TSUI",17,153,95,8,750),t.fillRect(20,37,88,50),t.strokeStyle="#a7a2a0",t.beginPath();for(let e=1;e<4;e++)t.moveTo(20+22*e,37),t.lineTo(20+22*e,87),t.moveTo(20,37+12.5*e),t.lineTo(108,37+12.5*e);t.stroke(),t.fillStyle="#313032",ln(t,"\u8DEF\u7DDA\u865F  ROUTE NOS.",26,47,75,9,750);for(let e=54;e<81;e+=12)for(let i=26;i<100;i+=22)t.fillRect(i,e,10,5)})}function Vy(n){let t=new Map,e=new ze,i=new ze({transparent:!0,opacity:.39,depthWrite:!1}),s=new Fe(1,1,1),r=new me,o=new Dt;function a(f){let d=Qr(f.x,f.z,pi);return t.has(d)||t.set(d,{x:(Math.floor(f.x/pi)+.5)*pi,z:(Math.floor(f.z/pi)+.5)*pi,boxes:new Map,faces:new Map}),t.get(d)}function l(f,d,m,g,x,p,_=!1,v=0,y=0){let S=a(f),M=_?i:e;S.boxes.has(M)||S.boxes.set(M,[]),S.boxes.get(M).push({p:f,y:d,length:m,height:g,width:x,hex:p,roll:v,pitch:y})}function c(f,d,m,g,x,p,_=x){let v=or([f.x,f.z],[m.x,m.z]);v.length<.025||l(St(v,v.length/2,0),(d+g)/2,Math.hypot(v.length,g-d),x,_,p,!1,0,Math.atan2(g-d,v.length))}function h(f,d,m,g,x,p=!1,_=0){let v=a(f);v.faces.has(x.material)||v.faces.set(x.material,{pos:[],uv:[]});let{pos:y,uv:S}=v.faces.get(x.material),M=St(f,(p?1:-1)*m/2,0),T=St(f,(p?-1:1)*m/2,0),E=(p?-1:1)*m/2*Math.tan(_),w=[M.x,d-g/2-E,M.z],b=[T.x,d-g/2+E,T.z],A=[M.x,d+g/2-E,M.z],C=[T.x,d+g/2+E,T.z];y.push(...w,...b,...C,...w,...C,...A);let{u:I,v:D,U:H,V:U}=x;S.push(I,D,H,D,H,U,I,D,H,U,I,U)}function u(){for(let m of t.values()){let g=new pe;for(let[x,p]of m.boxes){let _=new sn(s,x,p.length);for(let v=0;v<p.length;v++){let{p:y,y:S,length:M,height:T,width:E,hex:w,roll:b,pitch:A}=p[v];r.position.set(y.x,S,y.z),r.rotation.set(b,-Math.atan2(y.dz,y.dx),A,"YZX"),r.scale.set(M,T,E),r.updateMatrix(),_.setMatrixAt(v,r.matrix),_.setColorAt(v,o.setHex(w))}_.receiveShadow=x===e,g.add(_)}for(let[x,{pos:p,uv:_}]of m.faces){let v=new ie;v.setAttribute("position",new Wt(p,3)),v.setAttribute("uv",new Wt(_,2)),g.add(new $t(v,x))}m.boxes.clear(),m.faces.clear(),m.chunk=g,g.visible=!1,n.add(g)}let f=1/0,d=1/0;return(m,g)=>{if(Math.abs(f-m)<12&&Math.abs(d-g)<12)return;f=m,d=g;let x=415+Math.min(115,Math.max(0,gn({x:m,z:g})-20));for(let p of t.values())p.chunk.visible=Math.abs(m-p.x)<x&&Math.abs(g-p.z)<x}}return{box:l,beam:c,sign:h,flush:u}}function Gy(n,t){if(n.z>1200&&n.z<1850&&n.x>90&&n.x<700)return/^[J-NP-R]/.test(n.ref)?["East Tsim Sha Tsui","\u5C16\u6771"]:["Tsim Sha Tsui","\u5C16\u6C99\u5480"];if(n.x>-1390&&n.x<-935&&n.z>3e3&&n.z<3270)return["Central","\u4E2D\u74B0"];let e=["MTR","\u6E2F\u9435"],i=390;for(let[s,r,o,a]of t){let l=Math.hypot(o-n.x,a-n.z);if(l<310&&[n.station,n.name].some(c=>c===s||c===r))return[s,r];l<i&&(i=l,e=[s,r])}return e}function zh(n,t,e,i,s,r,o,a=!1,l=5){let c=s/l,h=u=>e+r*(1-(2*u/s)**2);for(let u=0;u<l;u++){let f=u*c-s/2,d=f+c,m=h(f),g=h(d),x=-Math.atan2(g-m,c);n.box(St(t,0,(f+d)/2),(m+g)/2,i,.09,Math.hypot(c,g-m)+.025,o,a,x)}}function Wy(n,t,e){let o=gn(St(t,-3.6,0));Sd(n,t,7.2,8.25,o+Ae,11579306),n=to(n,o),n.box(t,3.39,7.2,.52,8.25,11579306),n.box(St(t,7.2/2,0),1.69,.28,3.38,8.25,2764848),n.box(t,Ae+.11,7.2,.22,8.25,7304561);for(let c of[-1,1]){let h=St(t,0,c*3.895);n.box(h,1.68,7.2,3.36,.46,11579306),n.box(St(h,0,-c*.27),.96,7.2-.66,.047,.05,qa)}for(let c=0;c<3;c++){let h=.084*(c+1);n.box(St(t,-7.2/2-.9+c*.32,0),Ae+h/2,.33,h,8.25-.48,11579306)}n.box(St(t,-7.2/2-1.13,0),Ae+.01,.33,.02,8.25-.48,13675863),n.box(St(t,-7.2/2-2.58,.7),Ae+.01,2.6,.02,.31,13675863);let l={...St(t,-7.2/2-.045,0),dx:-t.dz,dz:t.dx};n.box(l,3.15,8.25-.85,.41,.14,rr),n.sign(St(l,0,.078),3.15,2.6,.4,e),n.box(St(t,0,-8.25/2),2.5,1.75,.44,.12,rr),n.sign(St(t,0,-8.25/2-.065),2.5,1.75,.438,e,!0)}function Xy(n,t,e,i,s,r){let[o,a]=Gy(i,s),l=String(i.ref||"").trim().slice(0,4),c=e.curb(i.x,i.z,21);if(o==="Central"&&l==="K"){let U={x:i.x,z:i.z,dx:.294,dz:-.956},B=St(U,-4,0);e.free(B,7.2,8.25)&&Wy(n,B,Md(t,o,a,l));return}if(!c)return;let h=`${o}:${l}`;if(r.some(U=>U.unique===h&&Math.hypot(U.x-i.x,U.z-i.z)<6))return;r.push({x:i.x,z:i.z,unique:h});let u=Md(t,o,a,l),f=t("mtr-roundel",64,64,U=>wd(U,32,32,29)),d=/SOGO|Landmark|iSQUARE|World-Wide House|Alexandra House|Hysan Place|Chater House|Times Square|K11/i.test(i.destination||i.name),m=e.insideBuilding(i.x,i.z),g=[St(c,0,.25),St(c,1.4,.4),St(c,-1.4,.4),c].find(U=>e.free(U,.45,.23)),x={x:i.x,z:i.z,dx:c.dx,dz:c.dz},p;for(let[U,B]of[[5.6,2.7],[4.5,2.15],[3.4,1.55]]){if(d||m||p)break;let z=[x,St(c,0,B/2+.15),St(c,1.8,B/2+.15),St(c,-1.8,B/2+.15)].find($=>Math.hypot(i.x-$.x,i.z-$.z)<6.8&&e.free($,U,B));z&&(p={p:z,length:U,width:B})}if(g){let U=g,B=to(n,gn(U));B.box(U,Ae+1.39,.115,2.78,.105,qa),B.box(U,Ae+.065,.24,.13,.23,rr),B.sign(St(U,0,.065),2.84,.63,.63,f),B.sign(St(U,0,-.065),2.84,.63,.63,f,!0),p||(B.box(U,2.31,1.16,.29,.095,rr),B.sign(St(U,0,.052),2.31,1.15,.2875,u),B.sign(St(U,0,-.052),2.31,1.15,.2875,u,!0))}if(!p)return;let{p:_,length:v,width:y}=p,S=2.6,M=o==="Mong Kok"&&l==="D2",T=o==="Mong Kok"||o==="Tsim Sha Tsui",E=T?11186605:7568757,w=T?7837582:4024153,b=T?9870747:10921112,A=gn(St(_,-v/2,0));Sd(n,_,v,y,A+Ae,b),n=to(n,A),n.box(_,Ae+.016,v,.032,y,3423293);for(let U=0;U<7;U++){let B=St(_,-v*.27+U*v*.075,0);n.box(B,Ae+.025,v*.072,.033,y-.27,U===0?13742156:U%2?5594716:6383973),n.box(St(B,-v*.034,0),Ae+.047,.026,.008,y-.28,U===0?15844428:10462106)}n.box(St(_,v/2-.11,0),1.13,.16,2,y-.14,2502192),n.box(St(_,-v/2-.23,0),Ae+.009,.34,.018,y*.81,11900228);for(let U of[-1,1]){let B=St(_,0,U*(y/2-.08));n.box(B,Ae+.53,v,1.06,.15,b),n.box(B,1.26,v+.05,.1,.2,E),n.box(B,1.92,v-.22,1.19,.035,Uy,!0),n.box(B,S-.1,v+.1,.18,.12,E),n.box(St(B,.34,-U*.16),.98,v*.68,.037,.046,11909032);for(let k of[-.48,-.17,.17,.48])n.box(St(B,k*v,0),1.95,.075,1.26,.095,E)}if(zh(n,_,S,v+.58,y+.47,.16,w,T),M){let U=St(_,-v/2-.45,0);n.box(U,S+.105,1.18,.22,y+.74,12106418);for(let B of[-1,1]){let k=St(_,-v/2+.07,B*(y/2-.07));n.box(k,Ae+1.18,.29,2.32,.28,11449003),n.box(St(k,-.155,0),Ae+1.24,.025,1.58,.045,10102577)}}let C=St(_,-v/2-.06,0),I={x:C.x,z:C.z,dx:-_.dz,dz:_.dx};n.box(I,S-.15,y,y/4,.11,rr),n.sign(St(I,0,.062),S-.15,y,y/4,u);let D=St(_,0,-y/2),H=Math.min(v*.63,2.75);n.box(D,S-.35,H,H/4,.12,rr),n.sign(St(D,0,-.067),S-.35,H,H/4,u,!0)}function Ya(n,t,e){let i=Math.floor(t.x/cs),s=Math.floor(t.z/cs);for(let r=i-1;r<=i+1;r++)for(let o=s-1;o<=s+1;o++)if((n.get(`${r},${o}`)||[]).some(a=>Math.hypot(t.x-a.x,t.z-a.z)<e))return!0;return!1}function Yy(n,t,e,i,s,r,o){let a=e.curb(i.x,i.z,9);if(!a||Ya(r,a,4.8))return;let l=St(a,0,.17);if(!e.free(l,.65,.2))return;hs(r,l,l.x,l.z,l.x,l.z);let c=/ctb|citybus|城巴|nwfb|新巴/i.test(i.operator||"")||!i.operator&&i.z>2160,h=c?15778865:12000561,u=!c&&i.name==="Middle Road Tsim Sha Tsui",f=i.zh||(a.edge.name&&i.name?.includes(a.edge.name)?a.edge.zh:void 0),d=u?Hy(t):ky(t,{...i,zh:f},c),m=to(n,gn(l)),g=u?.76:.62,x=u?.95:.827;m.box(l,Ae+1.03,.088,2.06,.088,c?2377067:qa),m.box(l,Ae+.075,.2,.15,.18,qa),u||m.box(l,2.17,g,x,.085,h),m.sign(St(l,0,.049),2.17,g,x,d),m.sign(St(l,0,-.049),2.17,g,x,d,!0);let p=i.shelter==="yes"||i.shelter===!0||Ya(s,l,12),_=/Nathan Road|Salisbury Road|Hennessy Road|Des Voeux Road Central|Queensway|Gloucester Road/.test(a.edge.name||"");if(!p&&(i.shelter==="no"||!_||!i.name)||Ya(o,l,22))return;let v=[4.4,-4.4,5.8,-5.8].map(C=>St(l,C,1.08)).find(C=>e.free(C,6.4,1.73));if(!v)return;hs(o,v,v.x,v.z,v.x,v.z);let y=c?6783624:7439226,S=Math.max(...[-2.66,0,2.66].map(C=>gn(St(v,C,.65)))),M=to(n,S),T=7897727;for(let C of[-2.66,0,2.66]){let I=St(v,C,.65),D=gn(I)+Ae,H=S+Ae+2.38;n.box(I,(D+H)/2,.13,H-D,.14,T),M.box(St(I,0,-.4),2.52,.097,.12,1.2,T)}zh(M,v,2.62,6.05,1.94,.19,y),M.box(St(v,0,-.94),2.6,6.11,.16,.095,T),M.box(St(v,0,-.996),2.61,6.12,.046,.018,h),M.box(St(v,0,.67),1.44,5.35,1.38,.033,7442313,!0),M.box(St(v,0,.65),.76,5.4,.079,.1,T),M.box(St(v,-1.58,.3),Ae+.48,1.58,.115,.35,10199448);let E=St(v,-1.58,.31),w=gn(E)+Ae,b=S+Ae+.44;n.box(E,(w+b)/2,.11,Math.max(.04,b-w),.28,T);let A=t("bus-shelter",192,40,C=>{C.fillStyle="#ebc741",C.fillRect(0,0,192,40),C.fillStyle="#20282b",ln(C,"\u5DF4\u58EB\u7AD9  BUS STOP",12,29,165,23,750)});M.sign(St(v,1.92,-.999),2.602,1.18,.245,A,!0)}function bd(n,t){let e=n.z>1320&&n.z<1870&&n.x>340&&n.x<1080,i=n.z>-1400&&n.z<-1120&&n.x>-155&&n.x<160,s=n.z>3070&&n.z<3730&&n.x>-550&&n.x<1100,r=n.z>2710&&n.z<3280&&n.x>-1750&&n.x<-570,o=e;return{roofed:t.covered==="yes"||t.covered===!0||t.covered!=="no"&&(e||s),roof:e?5536360:i?4153688:r?12173242:11120808,deck:r?9608602:zy,trim:o?14146004:i?11770766:s?12107181:10397604,handrail:r?9676200:7437944,truss:o,glazed:e||r}}function qy(n){let t=[];for(let e=0;e<n.length;e++){let i=n[e],s=t.at(-1),r=n[e+1];if(s){let o=or(s,i);if(o.length<.18)continue;if(r){let a=or(i,r);if(a.length>.2&&o.dx*a.dx+o.dz*a.dz>.9986)continue}}t.push(i)}return t}function Zy(n,t,e,i,s,r,o){let a=gn(i)+Ae;s-a<=.75||t.roadClearance(i.x,i.z)<.85||t.insideBuilding(i.x,i.z)||Ya(e,i,8.6)||(hs(e,i,i.x,i.z,i.x,i.z),n.box(i,a+.06,1.02,.36,1.27,10001813),n.box(i,(s+a-.51)/2,.71,s-a-.51,o>4?.95:.78,r.deck),n.box(i,s-.66,1.22,.31,Math.min(2.6,o-.45),r.deck))}function $y(n,t,e,i,s,r,o){let a=gn(i),c=(gn(St(i,i.length,0))-a)/i.length,h=Math.atan(c),u=x=>a+((x.x-i.x)*i.dx+(x.z-i.z)*i.dz)*c,f={box(x,p,_,v,y,S,M,T){let E=_>.25;n.box(x,p+u(x),E?_/Math.cos(h):_,v,y,S,M,T,E?h:0)},beam:(x,p,_,v,...y)=>n.beam(x,p+u(x),_,v+u(_),...y),sign:(x,p,_,v,y,S)=>n.sign(x,p+u(x),_,v,y,S,h)},d=r,m=Math.max(1,Math.ceil(i.length/5.7)),g=i.length/m;for(let x=0;x<m;x++){let p=St(i,g*(x+.5),0),_=g+.04;f.box(p,d-.28,_,.55,s,o.deck),f.box(p,d+.023,_,.052,s,8752514),o.roofed&&(zh(f,p,d+2.82,_,s+.43,o.truss?.17:.3,o.roof,!1,3),f.box(St(p,-.5*g+.1,0),d+2.77,.13,.11,s+.24,o.trim));for(let v of[-1,1]){let y=St(p,0,v*(s/2-.075));if(f.box(y,d-.03,_,.2,.12,o.trim),f.box(y,d+1.06,_,.055,.066,o.handrail),f.box(y,d+.26,_,.045,.046,o.handrail),o.glazed?f.box(y,d+.62,_-.04,.81,.042,7312784,!0):(f.sign(St(y,0,.012),d+.65,g,.8,o.rails),f.sign(St(y,0,-.012),d+.65,g,.8,o.rails,!0)),o.roofed){let S=St(y,-.5*g+.055,0);f.box(S,d+1.4,.14,2.83,.14,o.trim),f.box(St(y,0,v*.17),d+2.79,_,.12,.095,o.trim),o.truss&&g>2.3&&(f.beam(S,d+.04,St(y,0,0),d+2.7,.14,o.trim,.13),f.beam(St(y,0,0),d+2.7,St(y,.49*g,0),d+.04,.14,o.trim,.13))}}}if(i.length>4.5){let x=Math.max(2,Math.ceil(i.length/5));for(let p=0;p<=x;p++){let _=St(i,i.length*p/x,0);(p===0||p===x||p%4===0||t.roadClearance(_.x,_.z)<2.2)&&Zy(n,t,e,_,d+u(_),o,s)}}}function Ky(n,t,e,i,s,r,o){let a=o?e.slice().reverse():e,l=[],c=0;for(let f=1;f<a.length;f++){let d=or(a[f-1],a[f]);d.length<.18||(l.push({...d,offset:c}),c+=d.length)}if(c<4)return;let h=Ot(...a.at(-1))+Ae,u=(s-h)/c;for(let f of l){let d=Math.ceil(f.length/.34),m=f.length/d,g=St(f,f.length/2,0);if(s-(f.offset+f.length/2)*u-gn(g)<4.6&&t.roadClearance(g.x,g.z)<.15)return;for(let v=0;v<d;v++){let y=St(f,m*(v+.5),0),S=s-(f.offset+m*v)*u,M=Math.max(.36,Math.abs(m*u)+.04);n.box(y,S-M/2,m+.018,M,i,r.deck),n.box(St(y,m*.41,0),S+.012,.048,.025,i-.08,11183765)}let p=s-f.offset*u,_=p-f.length*u;for(let v of[-1,1]){let y=St(f,0,v*i/2),S=St(f,f.length,v*i/2);n.beam(y,p+.98,S,_+.98,.075,r.trim),n.beam(y,p+.25,S,_+.25,.05,r.handrail);for(let M=0;M<d;M+=3){let T=St(y,M*m,0);n.box(T,p-M*m*u+.54,.035,.91,.035,r.handrail)}}r.roofed&&n.beam(f,p+2.62,St(f,f.length,0),_+2.62,.11,r.roof,i+.28)}}function Jy(n,t,e,i){let s=new Map,r=new Map,o=[],a=t("bridge-railings",256,32,l=>{l.fillStyle="#788680";for(let c=7;c<256;c+=16)l.fillRect(c,0,3,32)});for(let l of i){if(l.p.length<2||l.name==="Avenue of Stars")continue;let c=qy(l.p);if(c.length<2)continue;if(l.kind==="steps"||l.highway==="steps"){o.push({...l,p:c});continue}let h=[],u=!1;for(let g=1;g<c.length;g++){let x=or(c[g-1],c[g]),p=Math.max(2,Math.ceil(x.length/10));for(let _=0;_<=p;_++){let v=St(x,x.length*_/p,0);e.roadClearance(v.x,v.z)<(l.covered==="yes"?8:3.5)&&(u=!0)}h.push(x)}if(!u)continue;let f=bd(h[0],l);f.rails=a;let d=Math.max(1.55,Math.min(7,Number(l.width)||3.65)),m=5.62+Math.max(0,Math.min(2,(Number(l.layer)||1)-1))*2.54;for(let g of h){let x=Math.max(1,Math.ceil(g.length/12));for(let p=0;p<x;p++){let _=St(g,g.length*p/x,0),v=St(g,g.length*(p+1)/x,0);$y(n,e,s,or([_.x,_.z],[v.x,v.z]),d,m,f)}}for(let[g,x]of c)hs(r,{x:g,z:x,deckY:Ot(g,x)+m},g-4,x-4,g+4,x+4)}for(let l of o){let c=l.p,h=c[0],u=c.at(-1),f=([x,p])=>(r.get(Qr(x,p))||[]).filter(_=>Math.hypot(x-_.x,p-_.z)<3.5).sort((_,v)=>Math.hypot(x-_.x,p-_.z)-Math.hypot(x-v.x,p-v.z))[0],d=f(h),m=f(u);if(!!d==!!m)continue;let g=d||m;Ky(n,e,c,Math.max(1.45,Math.min(3,Number(l.width)||2.2)),g.deckY,bd(g,l),!!m)}}function Td(n,t){let e=new pe;e.name="Mapped transit entrances, bus stops and footbridges";let i=Vy(e),s=By(),r=Oy(t.roads||[],t.buildings||[]),o=new Map,a=new Map,l=new Map,c=Fy.slice(),h=t.stations||[];for(let d of h)/MTR|香港鐵路/i.test(d.operator||"")&&!c.some(m=>m[0]===d.name)&&c.push([d.name,d.zh||"\u6E2F\u9435",d.x,d.z]);let u=[];for(let d of t.exits||[])Xy(i,s,r,d,c,u);for(let d of t.busShelters||[]){let m=d.x??d[0],g=d.z??d[1];Number.isFinite(m)&&Number.isFinite(g)&&hs(o,{x:m,z:g},m,g,m,g)}let f=(t.busStops||[]).slice().sort((d,m)=>Math.floor(d.x/pi)-Math.floor(m.x/pi)||Math.floor(d.z/pi)-Math.floor(m.z/pi)||+(m.shelter==="yes")-+(d.shelter==="yes"));for(let d of f)Yy(i,s,r,d,o,l,a);return Jy(i,s,r,t.bridges||[]),n.add(e),i.flush()}var fs=.135,jy=new Fe(1,1,1),Qy=new O(0,1,0);function us(n){return n.reduce(([t,e],i)=>[t+i[0]/n.length,e+i[1]/n.length],[0,0])}function vn(n){let t=n.reduce((e,[i,s],r)=>{let[o,a]=n[(r+1)%n.length];return e+i*a-s*o},0);return n.map(([e,i],s)=>{let[r,o]=n[(s+1)%n.length],a=Math.hypot(r-e,o-i),l=Math.sign(t)*(o-i)/a,c=Math.sign(t)*(e-r)/a;return{x:(e+r)/2,z:(i+o)/2,nx:l,nz:c,length:a,angle:Math.atan2(l,c)}}).filter(e=>e.length>.01)}function xn(n,t,e){return vn(n).reduce((i,s)=>s.length*(s.nx*t+s.nz*e)>i.length*(i.nx*t+i.nz*e)?s:i)}function we(n,t,e=0){return[n.x+n.nz*t+n.nx*e,n.z-n.nx*t+n.nz*e]}function Rn(n,t){let[e,i]=us(n);return n.map(([s,r])=>[e+(s-e)*t,i+(r-i)*t])}function zi(n,t,e){let i=new pe;i.name=t,i.position.y=e;let s=new Map,r=new Map,o=new Map,a=new me,l=new O;function c(v){return r.has(v)||r.set(v,new ze({color:v,side:_e})),r.get(v)}function h(v){a.updateMatrix(),s.has(v)||s.set(v,[]),s.get(v).push(a.matrix.clone())}function u(v,y,S,M,T,E,w,b=0){a.position.set(v,y,S),a.rotation.set(0,b,0),a.scale.set(M,T,E),h(w)}function f(v,y,S,M,T,E,w,b=0,A=!1){let[C,I]=we(v,y,b+E/2);u(C,A?S+Ot(C,I)-e:S,I,M,T,E,w,v.angle)}function d(v,y,S,M){l.set(y[0]-v[0],y[1]-v[1],y[2]-v[2]),a.position.set((v[0]+y[0])/2,(v[1]+y[1])/2,(v[2]+y[2])/2),a.scale.set(S,l.length(),S),a.quaternion.setFromUnitVectors(Qy,l.normalize()),h(M)}function m(v,y,S=0,M=0,T=0){let E=new $t(v,c(y));return E.position.set(S,M,T),o.has(y)||o.set(y,[]),o.get(y).push(E),E}function g(v,y,S,M){if(y<=fs)for(let w of vn(v)){let b=Math.max(1,Math.ceil(w.length/5));for(let A=0;A<=b;A++){let[C,I]=we(w,w.length*(A/b-.5));y=Math.min(y,Ot(C,I)-e-.4)}}let T=new Hn(v.map(([w,b])=>new yt(w,-b))),E=new js(T,{depth:S-y,bevelEnabled:!1});E.rotateX(-Math.PI/2),m(E,M,0,y,0)}function x(v,y){let S=new ie;S.setAttribute("position",new Wt(v.flat(),3)),S.computeVertexNormals(),m(S,y)}function p(v,y,S,M,T,E,w,b,A=.16){if(typeof document>"u")return;let C=document.createElement("canvas");C.width=1024,C.height=Math.max(128,Math.round(C.width*T/M));let I=C.getContext("2d");I.fillStyle=E,I.fillRect(0,0,C.width,C.height),I.fillStyle=w,I.textAlign="center",I.textBaseline="middle";let D=C.height/b.length;if(b.forEach((z,$)=>{I.font=`700 ${Math.floor(D*.69)}px Arial, sans-serif`,I.fillText(z,C.width/2,D*($+.5),C.width*.92)}),b[1]==="CAUSEWAY BAY"){let tt=function(ht,G){I.fillStyle=G,I.beginPath(),I.arc(0,0,ht,0,Math.PI*2),I.fill()},z=C.height,$=I.createRadialGradient(445,414,20,455,370,870);$.addColorStop(0,"#538987"),$.addColorStop(.48,"#174b51"),$.addColorStop(1,"#04151d"),I.fillStyle=$,I.fillRect(0,0,1024,z),I.save(),I.translate(512,408),I.rotate(-.31);let Q=I.createLinearGradient(-258,0,258,0);["#8d572c","#ffd8a9","#ab6946","#ffefce","#cc9664","#91522a","#ffe4ba"].forEach((ht,G)=>Q.addColorStop(G/6,ht)),I.fillStyle=Q,I.fillRect(-107,-500,214,920);for(let ht=-500;ht<405;ht+=27)I.fillStyle="#19090299",I.fillRect(-107,ht,214,3),I.fillStyle="#ffffff55",I.fillRect(-107,ht+4,214,3);tt(267,Q),tt(248,"#775336"),tt(241,Q),tt(228,$),tt(223,"#0b2630");for(let ht=0;ht<60;ht++)I.fillStyle=Q,I.fillRect(ht%5?-1:-5,-214,ht%5?2:10,ht%5?10:32),I.rotate(Math.PI/30);I.fillStyle="#fbe8cc",I.font="22px Georgia",I.fillText("H O N G   K O N G",0,-95);for(let[ht,G]of[[-.94,135],[1.04,192],[2.9,197]])I.save(),I.rotate(ht),I.fillStyle=Q,I.fillRect(-4,-G,ht===2.9?3:9,G+20),I.restore();tt(14,Q),I.restore(),I.fillStyle="#031c24",I.fillRect(0,802,1024,z-802),I.fillStyle="#faeacd",I.font="102px Georgia",I.fillText("S O G O",512,901),I.font="32px Arial",I.fillText("C A U S E W A Y    B A Y     /     \u9285  \u947C  \u7063",512,999)}let H=new He(C);H.colorSpace=de,H.anisotropy=8;let U=new $t(new Oe(M,T),new Le({map:H})),[B,k]=we(v,y,A);U.position.set(B,S,k),U.rotation.y=v.angle,i.add(U)}function _(){for(let[v,y]of o){let S=y.map(T=>{T.updateMatrix();let E=T.geometry.index?T.geometry.toNonIndexed():T.geometry;return E.deleteAttribute("uv"),E.applyMatrix4(T.matrix),E}),M=sr(S);M.computeBoundingSphere(),i.add(new $t(M,c(v))),S.forEach(T=>T.dispose())}for(let[v,y]of s){let S=new sn(jy,c(v),y.length);y.forEach((M,T)=>S.setMatrixAt(T,M)),S.computeBoundingSphere(),i.add(S)}n.add(i)}return{block:u,panel:f,beam:d,mesh:m,mass:g,surface:x,sign:p,finish:_}}function eo(n,t,e,i,s,r,o,a,l=.75,c=.69){let h=Math.max(1,Math.round(t.length/r)),u=t.length/h;for(let f=e+s*.5,d=0;f<i;f+=s,d++)for(let m=0;m<h;m++){let g=(m+.5)*u-t.length/2;n.panel(t,g,f,u*l+.13,s*c+.13,.04,o),n.panel(t,g,f,u*l,s*c,.05,a[(d+m*2)%a.length],.04)}}function no(n,t,e,i,s,r,o,a,l){let c=[[-s/2,0],[s/2,0],[s/2,r]];for(let m=1;m<=10;m++){let g=Math.PI*m/10;c.push([Math.cos(g)*s/2,r+Math.sin(g)*o])}let[h,u]=we(t,e,.04),f=new Hn(c.map(([m,g])=>new yt(m,g))),d=n.mesh(new Qs(f),l,h,i,u);d.rotation.y=t.angle;for(let m=3;m<c.length;m++){let[g,x]=c[m-1],[p,_]=c[m],v=we(t,e+g,.15),y=we(t,e+p,.15);n.beam([v[0],i+x,v[1]],[y[0],i+_,y[1]],.15,a)}}function t_(n,t){let e=zi(n,"Tsim Sha Tsui Clock Tower",Ot(...us(t.p))),[i,s]=us(t.p),r=10047292,o=13548971,a=5653562,l=5134415;e.mass(Rn(t.p,1.1),fs,1.4,o),e.mass(t.p,1.4,32.9,r),e.mass(Rn(t.p,1.08),30.8,31.8,o);let c=Rn(t.p,.87);e.mass(c,32.9,39.8,r);for(let h of vn(t.p)){for(let u of[2.5,28.9,30.6,32.3])e.panel(h,0,u,h.length,.36,.12,o);for(let u of[-h.length*.4,h.length*.4])e.panel(h,u,16,.46,28,.08,o);no(e,h,0,21.1,1.45,5,.73,o,a),no(e,h,0,.9,1.9,3.7,.95,o,a)}for(let h of vn(c)){let[u,f]=we(h,0,.14),d=e.mesh(new Js(1.44,32),15918278,u,36.55,f);d.rotation.y=h.angle;for(let m=0;m<12;m++){let g=m*Math.PI/6;e.panel(h,Math.sin(g)*1.16,36.55+Math.cos(g)*1.16,.11,.12,.03,a,.16)}e.panel(h,0,37.04,.085,.94,.03,a,.17),e.panel(h,.38,36.51,.76,.11,.03,a,.17)}e.mass(Rn(t.p,1.12),39.65,40.35,l),e.mesh(new je(.8,3.9,2.45,8),l,i,41.54,s),e.mesh(new je(.21,.61,2.1,8),l,i,43.55,s),e.mesh(new je(.045,.055,5.7,8),o,i,46.2,s),e.finish()}function e_(n,t){let e=xn(t.p,-1,0),i=zi(n,"Chungking Mansions, Nathan Road",Ot(...we(e,0,.5))),s=3946549,r=12558685,o={...e,length:10.7};i.panel(o,0,3.16,10.7,6.05,.68,s),i.panel(o,0,2.1,8.5,3.85,.08,1383457,.68),i.panel(o,0,4.8,11.2,.38,.75,s,.3);for(let a of[-5.27,5.27])i.panel(o,a,3.22,.13,5.95,.09,r,.68);i.panel(o,0,6,10.7,.09,.08,r,.68),i.panel(o,0,4.79,10.7,.11,.08,r,.7),i.sign(o,0,5.39,10.36,1.18,"#403833","#efca72",["\u91CD \u6176 \u5927 \u5EC8","CHUNGKING MANSIONS"],.7),i.sign(o,0,3.47,6.4,.65,"#102126","#81ead4",["\u91CD\u6176\u5927\u5EC8 Chungking Mansions"],.78),i.finish()}function n_(n,t,e){let i=zi(n,"The Peninsula Hong Kong, Salisbury Road",Ot(...we(xn(t.p,0,1),0))),s=14208445,r=15195341,o=13089189,a=[5259063,6910319,4540739,10521202];i.mass(t.p,fs,38.8,s);let l=Rn(t.p,1.005);for(let h of vn(l)){eo(i,h,8.8,37,4.23,2.6,o,a,.56,.63);for(let f of[1.2,8.4,9.05,13.12,21.65,30.1,34.25,38.1,39])i.panel(h,0,f,h.length+.2,f>38?.53:.25,f>38?.67:.18,r);let u=Math.max(2,Math.floor(h.length/6));for(let f=0;f<u;f++){let d=((f+.5)/u-.5)*h.length;no(i,h,d,.38,Math.min(3.6,h.length/u*.65),4.4,1.42,o,4408643)}}let c=vn(t.p).find(h=>h.length>40&&h.length<55&&h.nz>.8);if(c){i.panel(c,0,5.48,25,.8,5.1,2702920),i.sign(c,0,5.5,23,.71,"#293e48","#f1e3bc",["T H E   P E N I N S U L A"],5.12),i.panel(c,0,8.85,c.length,.9,.52,4027018);let h=Math.floor(c.length/.66);for(let u=0;u<h;u+=2)i.panel(c,(u+.5)*.66-c.length/2,8.85,.31,.87,.025,r,.53);for(let u of[-11.1,11.1])i.panel(c,u,2.65,.59,5.1,.59,o,4.3)}if(e){i.mass(e.p,38.8,112,s);for(let h of vn(e.p))if(!(h.length<4.5)){if(eo(i,h,40,108,4.05,3.17,o,a,.61),h.length>16){i.panel(h,0,75.5,h.length*.25,70.2,.09,4478047,.08);for(let u of[-.12,-.06,0,.06,.12])i.panel(h,u*h.length,75.5,.105,70.2,.024,s,.18)}for(let u of[108.8,110.2,112.6])i.panel(h,0,u,h.length+.32,.58,.82,r)}i.mass(Rn(e.p,.92),112,115,o)}i.finish()}function i_(n,t){let e=zi(n,"Bank of China Tower, Garden Road",Ot(...us(t.p))),i=t.p,s=12965850,r=11975609,o=[5404557,4284790,6917790,3495789];e.mass(i,fs,19,r);for(let g of vn(i))eo(e,g,2,17,6.2,4.85,s,[2240569,3160901],.75,.83),e.panel(g,0,18.5,g.length,1.6,.42,s);let[a,l]=us(i),c=19,h=Rn(i,.985);function u(g,x,p,_,v){e.beam([g[0],p,g[1]],[x[0],_,x[1]],v,s)}function f(g,x,p,_,v){let y=[g[0],c,g[1]],S=[x[0],c,x[1]],M=[g[0],p,g[1]],T=[x[0],_,x[1]];e.surface([y,S,M,S,T,M],v),u(g,g,c,p,1.2),u(x,x,c,_,1.2),u(g,x,p,_,1.05);let E=Math.hypot(x[0]-g[0],x[1]-g[1]);for(let w=1;w<E/1.9;w++){let b=w/Math.round(E/1.9);if(b>=1)break;let A=[g[0]+(x[0]-g[0])*b,g[1]+(x[1]-g[1])*b];e.beam([A[0],c,A[1]],[A[0],p+(_-p)*b,A[1]],.078,10466748)}for(let w=c+3.7;w<Math.max(p,_);w+=3.7){let b=Math.max(0,Math.min(1,(w-p)/(_-p))),A=[g[0]+(x[0]-g[0])*b,g[1]+(x[1]-g[1])*b],C=w<=Math.min(p,_),I=C||p>_?g:A,D=C||p<_?x:A;e.beam([I[0],w,I[1]],[D[0],w,D[1]],.09,10466748)}}let d=[[165,119,183],[211,169,231],[270,227,267],[315,283,315]],m=[a,l];for(let g=0;g<4;g++){let x=h[g],p=h[(g+1)%4],[_,v,y]=d[g];f(x,p,_,v,o[g]),f(p,m,v,y,o[(g+1)%4]),f(m,x,y,_,o[(g+2)%4]),e.surface([[x[0],_,x[1]],[p[0],v,p[1]],[a,y,l]],9412515);let S=Math.min(_,v);for(let M=c;M+35<S;M+=61){let T=Math.min(M+61,S);u(x,p,M,T,.94),u(p,x,M,T,.94)}}for(let g of[h[3],m])e.mesh(new je(.15,.32,47,8),s,g[0],338.5,g[1]),e.mesh(new je(.12,.13,5,8),s,g[0],364.5,g[1]);for(let[g,x,p,_]of[[h[3],m,240,298],[h[0],m,242,305],[h[2],m,190,246]])u(g,x,p,_,.9),u(x,g,p,_,.9);e.finish()}function s_(n,t){let e=zi(n,"HSBC Main Building, Queen\u2019s Road Central",Ot(...we(xn(t.p,0,-1),0))),i=[[-1102.08,3254.91],[-1039.13,3271.34],[-1053.5,3326.16],[-1116.48,3310.02]].map(([d,m])=>t.p.reduce((g,x)=>Math.hypot(x[0]-d,x[1]-m)<Math.hypot(g[0]-d,g[1]-m)?x:g)),s=xn(i,0,-1),r=xn(i,0,1),o=12830920,a=14080729,l=3423810,c=5141117,h=Rn(i,.83),u=xn(h,0,-1),f=xn(h,0,1);e.mass(Rn(i,.92),.02,.65,10789792),e.mass(h,13.2,151,c),e.mass(Rn(i,.63),151,166,c),e.mass(Rn(i,.53),166,176.4,c);for(let d of[u,f]){for(let m=15;m<151;m+=3.65)e.panel(d,0,m,d.length,.48,.2,10792369),Math.round(m/3.65)%4===0&&e.panel(d,0,m-.87,d.length,.43,.14,l);for(let m=-15;m<=15;m++)e.panel(d,m*d.length/32,82.1,.12,137.5,.16,o)}for(let d of[s,r]){let m=d.length/2,g=m*.62;for(let x of[-g,g]){e.panel(d,x,80.5,4.4,160,5.2,o,-2.6),e.panel(d,x-2.05,81,.44,160,.38,a,2.63),e.panel(d,x+2.05,81,.44,160,.38,a,2.63);for(let p=10;p<158;p+=4.9)e.panel(d,x,p,3.03,2.81,.12,l,2.63),e.panel(d,x,p+1.47,3.32,.33,.56,a,2.67);for(let p=36;p<156;p+=30)e.panel(d,x,p,5.15,1.62,6.95,a,-3)}for(let x of[34,63,93,122,151]){let[p,_]=we(d,0,2.85),v=we(d,-g,2.85),y=we(d,g,2.85);e.beam([v[0],x+7,v[1]],[p,x,_],1.15,a),e.beam([y[0],x+7,y[1]],[p,x,_],1.15,a),e.beam([v[0],x-.6,v[1]],[y[0],x-.6,y[1]],.6,o)}for(let x of[-m*.8,m*.8]){e.panel(d,x,58.1,m*.27,112,3.2,o,-3.4);for(let p=15;p<114;p+=4.1)e.panel(d,x,p,m*.25,.1,.06,l,-.17)}}for(let d of vn(h).filter(m=>m.length<50))for(let m=16;m<146;m+=3.65)e.panel(d,0,m,d.length,.46,.27,o);e.sign(u,0,14.65,10.5,2.08,"#426471","#ffffff",["\u25C6 HSBC"],.28);for(let d of[-8.5,8.5]){let m=we(s,d,-3),g=we(s,d,-25);e.beam([m[0],.8,m[1]],[g[0],13,g[1]],2.5,o)}e.finish()}function r_(n,t){let e=zi(n,"Court of Final Appeal, Jackson Road",Ot(...we(xn(t.p,-1,0),0))),i=t.p,[s,r]=us(i),o=12891811,a=14997438,l=3420976,c=4866364;e.mass(i,fs,12.4,o),e.mass(Rn(i,1.018),12.2,13.34,a);let h=xn(i,-1,0),u=69.5,f=38,d=(b,A,C)=>{let[I,D]=we({...h,x:s,z:r},b,A);return[I,C,D]},m=d(-u/2,-f/2,13.55),g=d(u/2,-f/2,13.55),x=d(u/2,f/2,13.55),p=d(-u/2,f/2,13.55),_=d(-22,0,18.3),v=d(22,0,18.3);e.surface([m,g,_,g,v,_,g,x,v,x,p,v,p,_,v,p,m,_],c);for(let b of vn(i)){let A=Math.max(2,Math.round(b.length/4.8)),C=b.length/A;for(let I=0;I<A;I++){let D=(I+.5-A/2)*C;no(e,b,D,.53,C*.64,3.75,C*.3,a,l),no(e,b,D,7,C*.62,2.64,C*.26,a,l);let[H,U]=we(b,D-C/2,.43);e.mesh(new je(.34,.42,5.02,12),a,H,9.73,U),e.panel(b,D-C/2,7.23,.91,.23,.88,a),e.panel(b,D-C/2,12.25,.99,.28,.9,a);for(let B=0;B<7;B++)e.panel(b,D+(B-3)*C/8,7.52,.12,.76,.22,a,.14)}for(let I of[.53,6.72,7.12,8,12.42,13.13])e.panel(b,0,I,b.length+.25,.23,.38,a)}let y={...h,x:s+h.nx*(f/2+.51),z:r+h.nz*(f/2+.51)},[S,M]=we(y,-11),[T,E]=we(y,11);e.surface([[S,13.1,M],[T,13.1,E],[y.x,16.9,y.z]],o),e.beam([S,13.1,M],[y.x,16.9,y.z],.44,a),e.beam([T,13.1,E],[y.x,16.9,y.z],.44,a),e.mesh(new je(5.25,5.55,3.5,24),o,s,18.8,r);for(let b=0;b<16;b++){let A=Math.PI*b/8;e.mesh(new je(.18,.22,2.51,8),a,s+Math.cos(A)*5.36,19,r+Math.sin(A)*5.36)}let w=e.mesh(new di(5.35,24,12,0,Math.PI*2,0,Math.PI/2),11114882,s,20.5,r);w.scale.y=1.19,e.mesh(new je(.6,.84,2.1,12),a,s,27.4,r),e.mesh(new di(.58,12,8),c,s,28.67,r),e.finish()}function o_(n,t){let e=zi(n,"SOGO East Point Centre, Causeway Bay",Ot(...we(xn(t.p,0,1),0))),i=xn(t.p,0,1),s=xn(t.p,1,0),r=15131869,o=12567748,a=[],l=[];e.mass(t.p,fs,77,r);for(let h of vn(t.p)){if(h.length<2)continue;eo(e,h,34,74.5,3.64,2.6,9343638,[9283252,5469326,5599882,7244190],.91,.75);let u=Math.max(1,Math.round(h.length/2.45));for(let f=8;f<33;f+=2.26)for(let d=0;d<u;d++){let m=((d+.5)/u-.5)*h.length,[g,x]=we(h,m,.044),[p,_]=we(h,m-.93,.014),[v,y]=we(h,m+.93,.014);a.push([p,f,_],[g,f+.83,x],[v,f,y]),l.push([p,f,_],[v,f,y],[g,f-.83,x])}for(let f=0;f<u;f++){let d=((f+.5)/u-.5)*h.length;e.panel(h,d,2.8,Math.max(.2,h.length/u-.16),5.25,.07,f%3===1?6576976:2700088,0,!0),h.length>10&&(e.panel(h,d,4.81,h.length/u-.24,.11,.12,16773071,.1,!0),e.panel(h,d,3.41,h.length/u-.24,.095,.12,o,.09,!0),e.panel(h,d,2.37,.053,2.04,.13,o,.1,!0),e.panel(h,d-.13,1.65,.07,.84,.2,15386519,.12,!0)),e.panel(h,d,1,Math.max(.2,h.length/u-.3),.67,.09,f%3===1?9604721:6581351,.08,!0)}e.panel(h,0,5.65,h.length+.25,.6,1.6,r),e.panel(h,0,74.7,h.length,1.4,.28,o)}for(let[h,u,f]of[[i,i.length/2-7.2,12.4],[s,-s.length/2+6.3,10.5]])e.panel(h,u,7.85,f+1,4.35,.8,r),e.sign(h,u,7.92,f,3.68,"#e1e0db","#087caf",["SOGO","\u5D07 \u5149"],.84);e.surface(a,15724777),e.surface(l,13750729);let c=25.8;e.panel(i,c,17.4,16.5,17.3,.53,2369844),e.sign(i,c,17.4,16.05,16.8,"#1d4449","#f3d5b4",["SOGO","CAUSEWAY BAY"],.56),e.finish()}function a_(n,t,e,i){let s=zi(n,"Argyle Centre, Nathan Road and Argyle Street",Ot(...we(xn(t.p,-1,0),0))),r=3954269,o=11049870,a=13221294;for(let l of[t,e].filter(Boolean)){s.mass(l.p,13.1,l.h,r);for(let c of vn(l.p))if(!(c.length<1.7)){eo(s,c,13.4,l.h-1.45,3.36,2.06,2370866,[7639706,5601666,5599351,7178897],.91,.9);for(let h of[14,20.8,l.h-.68])s.panel(c,0,h,c.length,.38,.18,7042423)}}for(let l of i){s.mass(l.p,fs,13.2,o);for(let c of vn(l.p)){let h=Math.max(2,Math.round(c.length/3.45));for(let u=0;u<h;u++){let f=((u+.5)/h-.5)*c.length,d=c.length/h*.91;s.panel(c,f,2.1,d,3.77,.06,[6707012,6380099,2506310,3286560][u%4],0,!0),s.panel(c,f,3.67,d,.65,.25,[8679486,6908497,4868442,6042679][u%4],0,!0)}s.panel(c,0,4.32,c.length+.15,.54,1.2,a),(c.nx<-.6||c.nz>.7)&&(s.panel(c,0,8.79,c.length*.84,7.12,.22,4407360),s.sign(c,0,8.83,c.length*.8,6.86,"#cec1ac","#3d3230",["\u65FA \u89D2 \u4E2D \u5FC3","ARGYLE CENTRE"],.25),s.sign(c,0,4.32,c.length*.65,.41,"#654b3c","#ede2cf",["\u65FA\u89D2\u4E2D\u5FC3   ARGYLE CENTRE"],1.22))}}s.finish()}function Ed(n,t){let e=new Set;function i(h){return t.buildings.find(u=>u.name===h)}function s(h,u,f){return t.buildings.find(d=>{if(!f(d))return!1;let[m,g]=us(d.p);return Math.hypot(h-m,u-g)<2.3})}for(let[h,u,f]of[["Tsim Sha Tsui Clock Tower",t_,!0],["Chungking Mansions",e_,!1],["Bank of China Tower",i_,!0],["HSBC Main Building",s_,!0],["The Court of Final Appeal",r_,!0],["East Point Centre",o_,!0]]){let d=i(h);d&&(u(n,d),f&&e.add(d))}let r=s(184,1649,h=>h.type==="hotel"&&h.h===40),o=s(181,1618,h=>h.type==="hotel"&&h.h===115);r&&(n_(n,r,o),e.add(r),o&&e.add(o));let a=s(-48,-1067,h=>h.h===71.5),l=s(-54,-1093,h=>h.h===65),c=[s(-47,-1067,h=>h.h===13),s(-52,-1092,h=>h.h===13)].filter(Boolean);if(a&&c.length){a_(n,a,l,c);for(let h of[a,l,...c].filter(Boolean))e.add(h)}return e}function Ad(n,t){let e=new pe,i=new pe;n.add(e,i);let s=new Fe,r=new ae,o=new $n,a=new O(0,1,0),l=new Map;function c(f,d,m,g,x,p,_,v,y,S=0){o.setFromAxisAngle(a,-v),r.compose(new O(d,m,g),o,new O(x,p,_)),r.elements[9]=S;let M=f.id+":"+Math.floor(g/135);l.has(M)||l.set(M,{root:f,items:[]}),l.get(M).items.push([r.clone(),y])}function h(f,d,m,g){let x=document.createElement("canvas");x.width=1024,x.height=192;let p=x.getContext("2d");p.fillStyle="#d6d1bd",p.fillRect(0,0,1024,192),p.fillStyle="#252924",p.font="bold 60px Arial",p.textAlign="center",p.fillText("CROSS-HARBOUR TUNNEL",512,75,980),p.font="bold 56px sans-serif",p.fillText("\u6D77 \u5E95 \u96A7 \u9053",512,153);let _=new He(x);_.colorSpace=de;let v=new $t(new Oe(9.4,1.76),new Le({map:_}));v.position.set(f,g+6.5,d),v.rotation.y=-m,i.add(v);for(let y of[-1,1]){let S=f+y*1.8*Math.cos(m),M=d+y*1.8*Math.sin(m);c(i,S,g+5.15,M,.92,.74,.13,m,398606);let T=new Hn;T.moveTo(-.075,.28),T.lineTo(.075,.28),T.lineTo(.075,.01),T.lineTo(.27,.01),T.lineTo(0,-.28),T.lineTo(-.27,.01),T.lineTo(-.075,.01);let E=new $t(new Qs(T),new Le({color:4915077,side:_e}));E.rotation.y=-m,E.position.set(S-.095*Math.sin(m),g+5.15,M+.095*Math.cos(m)),i.add(E)}}for(let f of t.roads.filter(d=>d.tunnel))for(let d=1;d<f.p.length;d++){let w=function(C){return E.has(C)||E.set(C,T(C)),E.get(C)},b=function(C,I,D,H,U,B,k,z=e){let $=w(D-B/2),Q=w(D+B/2);c(z,m+v*D-y*C,I+($+Q)/2,g+y*D+v*C,H,U,B,S,k,$-Q)},[m,g]=f.p[d-1],[x,p]=f.p[d],_=Math.hypot(x-m,p-g),v=(x-m)/_,y=(p-g)/_,S=Math.atan2(v,-y),M=f.w/2+.43,T=C=>Bi(m+v*C,g+y*C),E=new Map,A=Math.max(1,Math.ceil(_/12));for(let C=0;C<A;C++){let I=_/A,D=(C+.5)*I;b(0,.14,D,M*2,.12,I+.12,6314321),b(0,5.76,D,M*2+.6,.36,I+.55,2500391);for(let U of[-1,1]){b(M*U,2.9,D,.27,5.73,I+.6,13219992),b((M-.14)*U,.78,D,.16,1.16,I+.1,7564638),b((M-.25)*U,.42,D,.23,.38,I+.1,3618871),b((M-.29)*U,1.33,D,.08,.12,I+.15,14139261),b((M-.16)*U,3.6,D,.05,4,.045,9142382);for(let B=1.9;B<5.4;B+=.58)b((M-.141)*U,B,D,.02,.015,I+.06,10852480);b((M-.18)*U,5.15,D,.1,.22,I+.15,8616293),b((M-.24)*U,5.27,D,.16,.045,I+.1,16770744),b((M-.24)*U,.93,D,.06,.042,I+.13,4802881),b((M-.55)*U,.21,D,.12,.012,I+.08,16377021),b(U*2.35,5.52,D,.22,.09,I*.46,16772542),b(U*.09,.213,D,.103,.017,I+.08,16773836),C%4===0&&(b((M-.23)*U,2.52,D,.09,1.16,.73,U<0?10961965:1468498),b((M-.29)*U,2.85,D,.04,.28,.47,16774879),b((M-.29)*U,2.39,D,.05,.08,.33,3618355))}b(0,5.49,D,.23,.12,I*.96,15989759)}if(g<1100&&y>0||g>2900&&y<0){h(m-v*20.54,g-y*20.54,S,T(-20.54)),b(0,6.52,-20,M*2+1.8,1.87,.95,13092022,i);for(let C of[-1,1]){for(let I=0;I>=-20;I-=5)b(C*(M+.43),3.6,I,.9,I===0||I===-20?7.3:5.1,.86,12367782,i);for(let I=0;I<6;I++)b(C*M,1.1,-I*2.5,.4,2.1,2.56,10065290,i)}b(0,6.52,.41,M*2+1.8,1.87,1.28,13092022,i);for(let C=1;C<5;C++)b(0,5.95,-C*5,M*2+1.6,.44,.8,10330009,i)}}let u=new Le;for(let{root:f,items:d}of l.values()){let m=new sn(s,u,d.length);d.forEach(([g,x],p)=>{m.setMatrixAt(p,g),m.setColorAt(p,new Dt(x))}),f.add(m)}return(f,d,m,g)=>{let x=!!d?.e.r.tunnel,p=x&&f.z>1119&&f.z<2891;m.visible=!p,e.visible=x||d?.e.r.en==="Cross-Harbour Tunnel"||Math.abs(f.x-1090)<13&&Math.abs(f.z-1092)<50||Math.abs(f.x-1330)<16&&Math.abs(f.z-2917)<50;for(let _ of g.cars)_.model.visible=_.e.r.tunnel?e.visible:!p;return x}}var Uh=40,Dh=22,Jn=30,io=105,l_=21,Cd=.135,c_=[3230819,7702414,12692120,9596264,6583124,13090734,4082501,9721407,12304321],h_=[3158073,5198683,4538955,3688540,7695191,3358014],u_=[13209710,14724750,10974038,15844514,9132612,13804930],f_=[2695976,3485740,4470325,1974307,5456182],d_=[4932932,7233869,5330784,4802638];function Nh(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[l,c]=n[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(i=!i)}return i}function Rd(n,t){let e=new Map;for(let i of n){let[s,r,o,a]=t(i);for(let l=Math.floor(r/Jn);l<=Math.floor(a/Jn);l++)for(let c=Math.floor(s/Jn);c<=Math.floor(o/Jn);c++){let h=c+":"+l;e.has(h)||e.set(h,[]),e.get(h).push(i)}}return e}function Id(n){let t=1/0,e=-1/0,i=1/0,s=-1/0;for(let[r,o]of n)t=Math.min(t,r),e=Math.max(e,r),i=Math.min(i,o),s=Math.max(s,o);return[t,i,e,s]}function Pd(n,t){let e=Rd(t.buildings.filter(E=>E.p?.length>2),E=>Id(E.p)),i=new Map((t.chunks??[]).map(([E,w,b])=>[E+":"+w,b.filter(A=>A.length>0).map(A=>({rings:A,box:Id(A[0])}))]));function s(E,w){return i.size&&!(i.get(Math.floor(E/200)*200+":"+Math.floor(w/200)*200)??[]).some(({rings:C,box:[I,D,H,U]})=>E>=I&&E<=H&&w>=D&&w<=U&&Nh(C[0],E,w)&&!C.slice(1).some(B=>Nh(B,E,w)))?!1:!e.get(Math.floor(E/Jn)+":"+Math.floor(w/Jn))?.some(b=>Nh(b.p,E,w))}let r=201347,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,a=E=>E[Math.floor(o()*E.length)],l=[];for(let E of t.roads)if(/^(primary|secondary|tertiary|residential|unclassified|living_street)$/.test(E.kind))for(let w=1;w<E.p.length;w++){let[b,A]=E.p[w-1],[C,I]=E.p[w],D=Math.hypot(C-b,I-A);if(D<9)continue;let H=(C-b)/D,U=(I-A)/D,B=Math.ceil(D/26);for(let k=0;k<B;k++){let z=(k+.5)*D/B;for(let $ of[-1,1]){if(o()>(E.name?.83:.62))continue;let Q=$*(E.w/2+.8+o()*.17);l.push({x:b+H*z-U*Q,z:A+U*z+H*Q,dx:H,dz:U,reach:Math.min(8,D/B*.36),pace:.88+o()*.47,phase:o()*40,size:.88+o()*.18,build:.88+o()*.24,shirt:a(c_),pants:a(h_),skin:a(u_),hair:a(f_),shoes:o()<.23?10921120:3026224,bag:o()<.36?a(d_):0,sleeves:o()<.49})}}}let c=Rd(l,E=>[E.x,E.z,E.x,E.z]),h=Array.from({length:Dh},(E,w)=>{let b=w%11*1.09+o()*.24,A=1513.5+b,C=3294.45+b*.15,I=1498.4+b,D=3316.96+b*.08,H=Math.hypot(I-A,D-C);return{...l[w*17],x:(I+A)/2,z:(D+C)/2,dx:(I-A)/H,dz:(D-C)/H,reach:H/2,delay:.55+o()*.95,span:13.3+o()*1.2,south:w<11}}),u=new sn(new di(1,8,6),new ze,(Uh+Dh)*l_),f=new sn(new Js(1,12),new Le({color:2366488,transparent:!0,opacity:.18,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Uh+Dh);u.count=f.count=0,u.frustumCulled=f.frustumCulled=!1,u.instanceMatrix.setUsage(Sh),f.instanceMatrix.setUsage(Sh),n.add(u,f);let d=new me,m=new me,g=new ae,x=new Dt,p=[],_=1/0,v=1/0,y=0;function S(E,w,b,A,C,I,D,H=0){m.position.set(E,w,b),m.scale.set(A,C,I),m.rotation.set(H,0,0),m.updateMatrix(),u.setMatrixAt(y,g.multiplyMatrices(d.matrix,m.matrix)),u.setColorAt(y++,x.setHex(D))}function M(E,w,b,A,C,I,D){let H=w-Math.cos(D)*A,U=b-Math.sin(D)*A;return S(E,(w+H)/2,(b+U)/2,C,A*.61,C*.91,I,D),[H,U]}function T(E,w){let b=[];for(let A=Math.floor((E-io)/Jn);A<=Math.floor((E+io)/Jn);A++)for(let C=Math.floor((w-io)/Jn);C<=Math.floor((w+io)/Jn);C++)for(let I of c.get(A+":"+C)??[]){let D=(I.x-E)**2+(I.z-w)**2;D<io**2&&b.push({route:I,d:D})}b.sort((A,C)=>A.d-C.d),p=[];for(let{route:A}of b){if(p.length===Uh)break;if(A.valid===void 0){A.valid=!0;for(let C of[-1,-.5,0,.5,1]){let I=A.x+A.dx*A.reach*C,D=A.z+A.dz*A.reach*C;if(!s(I,D)||!s(I-A.dz*.22,D+A.dx*.22)||!s(I+A.dz*.22,D-A.dx*.22)){A.valid=!1;break}}}A.valid&&!p.some(C=>(C.x-A.x)**2+(C.z-A.z)**2<22)&&p.push(A)}Math.hypot(E-1508,w-3307)<125&&p.push(...h)}return(E,w,b)=>{(E-_)**2+(w-v)**2>13**2&&(T(E,w),_=E,v=w),y=0;for(let A=0;A<p.length;A++){let C=p[A],I=(b*C.pace+C.phase)%(C.reach*4),D=C.span?Math.min(1,Math.max(0,(b%32-C.delay)/C.span)):null,H=C.span?Math.floor(b/32)%2===0===C.south:I<C.reach*2,U=C.span?(2*D-1)*C.reach*(H?1:-1):H?I-C.reach:C.reach*3-I,B=C.span?D*Math.PI*38:(b*C.pace+C.phase)*5.1,k=Math.sin(B),z=-.008+Math.abs(k)*.026,$=C.x+C.dx*U,Q=C.z+C.dz*U,tt=Ot($,Q)+(C.span?Cd*Math.max(0,1-Math.min(D,1-D)*17):Cd);d.position.set($,tt+z,Q),d.rotation.y=Math.atan2(C.dx,C.dz)+(H?0:Math.PI),d.scale.set(C.size*C.build,C.size,C.size),d.updateMatrix(),S(0,1.28,0,.205,.294,.108,C.shirt,.024),S(0,.991,0,.161,.133,.092,C.pants),S(0,1.51,.005,.058,.083,.052,C.skin),S(0,1.66,.014,.093,.128,.084,C.skin),S(0,1.705,-.011,.095,.101,.091,C.hair),S(0,1.65,.085,.023,.026,.02,C.skin);for(let ht of[-1,1]){let G=k*ht,[K,pt]=M(ht*.085,.965,0,.415,.074,C.pants,G*.52),at=Math.max(0,G),[It,rt]=M(ht*.085,K,pt,.442,.054,C.pants,G*.37+at*.47);S(ht*.085,Math.max(.047,It-.053),rt+.052,.056,.048,.117,C.shoes,G*.15);let[ot,lt]=M(ht*.205,1.417,0,.251,.057,C.shirt,-G*.47),[W,nt]=M(ht*.22,ot,lt,.249,.041,C.sleeves?C.shirt:C.skin,-G*.41-.17);S(ht*.221,W-.024,nt,.038,.052,.034,C.skin,-G*.34)}if(C.bag){S(0,1.253,-.132,.142,.208,.095,C.bag,.048);for(let ht of[-1,1])S(ht*.128,1.347,.088,.022,.136,.019,C.bag,.18)}m.position.set($,tt+.009,Q),m.scale.set(.35,.26,1),m.rotation.set(-Math.PI/2,0,0),m.updateMatrix(),f.setMatrixAt(A,m.matrix)}u.count=y,f.count=p.length,u.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}}var yn=Uint8Array,ar=Uint16Array,p_=Int32Array,Ld=new yn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),zd=new yn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),m_=new yn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ud=function(n,t){for(var e=new ar(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new p_(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},Dd=Ud(Ld,2),Nd=Dd.b,g_=Dd.r;Nd[28]=258,g_[258]=28;var Fd=Ud(zd,0),x_=Fd.b,R2=Fd.r,Bh=new ar(32768);for(he=0;he<32768;++he)mi=(he&43690)>>1|(he&21845)<<1,mi=(mi&52428)>>2|(mi&13107)<<2,mi=(mi&61680)>>4|(mi&3855)<<4,Bh[he]=((mi&65280)>>8|(mi&255)<<8)>>1;var mi,he,so=(function(n,t,e){for(var i=n.length,s=0,r=new ar(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new ar(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new ar(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Bh[u]>>l]=c}else for(a=new ar(i),s=0;s<i;++s)n[s]&&(a[s]=Bh[o[n[s]-1]++]>>15-n[s]);return a}),ro=new yn(288);for(he=0;he<144;++he)ro[he]=8;var he;for(he=144;he<256;++he)ro[he]=9;var he;for(he=256;he<280;++he)ro[he]=7;var he;for(he=280;he<288;++he)ro[he]=8;var he,Od=new yn(32);for(he=0;he<32;++he)Od[he]=5;var he;var v_=so(ro,9,1);var y_=so(Od,5,1),Fh=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Gn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Oh=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},__=function(n){return(n+7)/8|0},Bd=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new yn(n.subarray(t,e))};var M_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],In=function(n,t,e){var i=new Error(t||M_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,In),!e)throw i;return i},b_=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,m=t.d,g=t.m,x=t.n;if(!s||h&&!d)return a?new yn(0):e.subarray(0,t.b||0);a&&(e=new yn(s*3));var p=function(lt){var W=e.length;if(lt>W){var nt=new yn(Math.max(W*2,lt));nt.set(e),e=nt}};do{if(!d){h=Gn(n,u,1);var _=Gn(n,u+1,3);if(u+=3,_)if(_==1)d=v_,m=y_,g=9,x=5;else if(_==2){var M=Gn(n,u,31)+257,T=Gn(n,u+10,15)+4,E=M+Gn(n,u+5,31)+1;u+=14;for(var w=new yn(E),b=new yn(19),A=0;A<T;++A)b[m_[A]]=Gn(n,u+A*3,7);u+=T*3;for(var C=Fh(b),I=(1<<C)-1,D=so(b,C,1),A=0;A<E;){var H=D[Gn(n,u,I)];u+=H&15;var v=H>>4;if(v<16)w[A++]=v;else{var U=0,B=0;for(v==16?(B=3+Gn(n,u,3),u+=2,U=w[A-1]):v==17?(B=3+Gn(n,u,7),u+=3):v==18&&(B=11+Gn(n,u,127),u+=7);B--;)w[A++]=U}}var k=w.subarray(0,M),z=w.subarray(M);g=Fh(k),x=Fh(z),d=so(k,g,1),m=so(z,x,1)}else In(1);else{var v=__(u)+4,y=n[v-4]|n[v-3]<<8,S=v+y;if(S>s){l&&In(0);break}c&&p(f+y),e.set(n.subarray(v,Math.min(S,v+e.length-f)),f),t.b=f+=y,t.p=u=S*8,t.f=h;continue}if(u>o){l&&In(0);break}}c&&p(f+131072);for(var $=(1<<g)-1,Q=(1<<x)-1,tt=u;;tt=u){var U=d[Oh(n,u)&$],ht=U>>4;if(u+=U&15,u>o){l&&In(0);break}if(U||In(2),ht<256)e[f++]=ht;else if(ht==256){tt=u,d=null;break}else{var G=ht-254;if(ht>264){var A=ht-257,K=Ld[A];G=Gn(n,u,(1<<K)-1)+Nd[A],u+=K}var pt=m[Oh(n,u)&Q],at=pt>>4;pt||In(3),u+=pt&15;var z=x_[at];if(at>3){var K=zd[at];z+=Oh(n,u)&(1<<K)-1,u+=K}if(u>o){l&&In(0);break}c&&p(f+131072);var It=f+G;if(f<z){var rt=r-z,ot=Math.min(z,It);for(rt+f<0&&In(3);f<ot;++f)e[f]=i[rt+f]}for(;f<It;++f)e[f]=e[f-z]}}t.l=d,t.p=tt,t.b=f,t.f=h,d&&(h=1,t.m=g,t.d=m,t.n=x)}while(!h&&(c||f<e.length));return f!=e.length&&a?Bd(e,0,f):e.subarray(0,f)};var S_=new yn(0);var w_=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&In(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},T_=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function Hh(n,t){var e=w_(n),i=n.length-e-8,s=T_(n);return(i<0||s>i*1032)&&In(6,"invalid gzip data"),b_(n.subarray(e,-8),{i:2},t&&t.out||new yn(s),t&&t.dictionary)}var kh=typeof TextDecoder<"u"&&new TextDecoder,E_=0;try{kh.decode(S_,{stream:!0}),E_=1}catch{}var A_=function(n){for(var t="",e=0;;){var i=n[e++],s=(i>127)+(i>223)+(i>239);if(e+s>n.length)return{s:t,r:Bd(n,e-1)};s?s==3?(i=((i&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?t+=String.fromCharCode((i&31)<<6|n[e++]&63):t+=String.fromCharCode((i&15)<<12|(n[e++]&63)<<6|n[e++]&63):t+=String.fromCharCode(i)}};function kd(n,t){if(t){for(var e="",i=0;i<n.length;i+=16384)e+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return e}else{if(kh)return kh.decode(n);var s=A_(n),r=s.s,e=s.r;return e.length&&In(8),r}}var Xt=256,_n=5,gi=8;var C_=[{tiles:[1,2,3],floor:3.08,bay:2.55,tones:[15126698,14602924,14797497,13947314,14141867],relief:"air"},{tiles:[4,5,6],floor:3.28,bay:2.38,tones:[15722190,13885396,14343377,15193540,13162191],relief:"air"},{tiles:[7,8,9],floor:3.16,bay:3.13,tones:[15063225,13950154,15124145,15065035],relief:"balcony"},{tiles:[10,11],floor:3.5,bay:3.35,tones:[14405312,13816782,14009774,14933199],relief:"sill"},{tiles:[12,13,14],floor:3.82,bay:2.15,tones:[11721959,10007494,11978695,12638944,11847352],relief:"glass"},{tiles:[15,16,17],floor:3.58,bay:3.68,tones:[14929077,13419192,14081227,14931647],relief:"sill"}],Wh=[["\u8336\u9910\u5EF3","CHA CHAAN TENG","#b92b23","#ffe6a4"],["\u7965\u8A18\u8ECA\u4ED4\u9EB5","CHEUNG KEE NOODLES","#e8ba52","#362e28"],["\u6C38\u767C\u51B0\u5BA4","WING FAT CAFE","#155c58","#fff3c9"],["\u9F8D\u57CE\u85E5\u623F","LUNG SHING DISPENSARY","#f1e6cf","#b31320"],["\u91D1\u8A18\u71D2\u5473","KAM KEE ROAST MEAT","#ae2821","#ffe292"],["\u7F8E\u9E97\u90FD\u9418\u9336","MIRADOR WATCH CO.","#184c56","#f3d998"],["\u9999\u6E2F\u8336\u838A","HONG KONG TEA CO.","#733f31","#f0d99f"],["\u661F\u5149\u773C\u93E1","STAR OPTICAL","#284d77","#f5ead2"],["\u767E\u6A02\u9905\u5BB6","PARK BAKERY","#b88d3c","#333320"],["\u73CD\u73E0\u5976\u8336","PEARL MILK TEA","#7f4466","#ffe5de"],["\u5FB7\u660C\u767E\u8CA8","TAK CHEONG STORE","#ede5d0","#8a362b"],["\u5229\u5B89\u627E\u63DB","LI ON EXCHANGE","#15745e","#fff0a0"],["\u9806\u8208\u91D1\u884C","SHUN HING JEWELLERY","#7f2028","#ffdf83"],["\u5EE3\u6771\u9053","CANTON ROAD","#1e514e","#e6ede0"],["\u5C16\u6C99\u5480","TSIM SHA TSUI","#702530","#f6d886"],["\u88D5\u83EF\u570B\u8CA8","YUE HWA EMPORIUM","#ce9a40","#713020"]];function lr(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Rt(n,t,e,i,s,r){n.fillStyle=t,n.fillRect(e,i,s,r)}function Vh(n,t,e,i,s,r,o,a,l){for(let c=0;c<e;c++)Rt(n,i[c%i.length],s+t()*o,r+t()*a,t()*l+1,t()*l+1)}function R_(n,t,e,i,s,r,o,a){let l=n.createLinearGradient(e,i,e+s*.35,i+r);if(o?(l.addColorStop(0,"#caac72"),l.addColorStop(.56,"#e4d4a6"),l.addColorStop(1,"#8c8066")):a?(l.addColorStop(0,"#80a4ae"),l.addColorStop(.26,"#608596"),l.addColorStop(.61,"#55768a"),l.addColorStop(1,"#294553")):(l.addColorStop(0,"#719095"),l.addColorStop(.4,"#4a6367"),l.addColorStop(1,"#283d40")),Rt(n,l,e,i,s,r),n.save(),n.beginPath(),n.rect(e,i,s,r),n.clip(),n.fillStyle="rgba(199,226,226,0.14)",n.beginPath(),n.moveTo(e,i+r*.13),n.lineTo(e+s,i-r*.08),n.lineTo(e+s,i+r*.32),n.lineTo(e,i+r*.47),n.fill(),!a&&t()>.38){Rt(n,"rgba(223,217,190,.33)",e+s*.65,i,s*.35,r);for(let c=e+s*.66;c<e+s;c+=6)Rt(n,"#ddd6bc42",c,i,1,r)}if(a&&t()>.35)for(let c=i+r*.5;c<i+r*.87;c+=5)Rt(n,"#d7d9c339",e,c,s,1);n.restore()}function Hd(n,t,e,i,s){Rt(n,"#242c2a65",t+5,e+6,i,s),Rt(n,"#a9ac9e",t,e,i,s),Rt(n,"#d7d5c5",t,e,i,s*.19),Rt(n,"#76796e",t+i*.08,e+s*.21,i*.59,s*.7),n.beginPath(),n.arc(t+i*.38,e+s*.56,s*.29,0,Math.PI*2),n.fillStyle="#424947",n.fill();for(let r=e+s*.21;r<e+s*.9;r+=Math.max(2,s/10))Rt(n,"#adb1a2",t+i*.07,r,i*.61,1);Rt(n,"#8e3e28",t+i*.79,e+s*.31,i*.11,s*.08),Rt(n,"#cbcbbd",t+i*.78,e+s*.43,i*.13,s*.31)}function I_(n,t,e){let i=t>=12&&t<=14,s=t>=4&&t<=6,r=t>=7&&t<=9,o=t>=15,a=t>=10;if(Rt(n,i?"#829aa3":"#e8e3d8",0,0,Xt,Xt),!i){let d=n.createLinearGradient(0,0,70,255);if(d.addColorStop(0,"#605d531e"),d.addColorStop(.21,"#f6f0d41e"),d.addColorStop(1,"#87817329"),Rt(n,d,0,0,Xt,Xt),s||o){let m=o?42:14;for(let g=0;g<Xt;g+=m){Rt(n,"#665f543d",0,g,Xt,1.1);for(let x=o&&Math.round(g/m)%2?m:0;x<Xt;x+=o?m*2:m)Rt(n,"#6f675836",x,g,1.1,m)}}for(let m=0;m<22;m++)Rt(n,m%3===0?"#594f432c":"#594f4315",e()*252,e()*65,.8+e()*4,18+e()*143);Vh(n,e,350,["#1d23140f","#fff9e527","#382d2616"],0,0,256,256,3)}let l=i?8:r?26:a?21:44,c=i?7:41,h=i?240:r?205:a?215:166,u=i?215:r?178:a?171:132;Rt(n,"#28313391",l-6,c-6,h+12,u+13),Rt(n,"#3c4141",l-2,c-2,h+4,u+4),Rt(n,i?"#a6bcc2":"#b0ad9e",l,c,h,u);let f=r||i?2:3;for(let d=0;d<f;d++){let m=h/f,g=l+d*m+3;R_(n,e,g,c+4,m-6,u-8,e()<(t%3===1?.19:.07),i),!i&&!r&&(Rt(n,"#a4a69e",g,c+u*.34,m-6,3),Rt(n,"#444c4a",g+m*.68,c+u*.58,2,7))}if(Rt(n,i?"#8098a1":"#f0ede2",l-8,c+u+1,h+18,i?2:6),Rt(n,"#3b403f85",l-4,c+u+7,h+13,4),i)Rt(n,"#3a4850",0,224,Xt,25),Rt(n,"#778a91",0,228,Xt,3),Rt(n,"#a8b7bc",0,250,Xt,3),Rt(n,"#ced9d9",2,0,3,Xt),t===14&&Rt(n,"#bac7bf",126,0,5,Xt);else if(r){Rt(n,"#3d454648",17,160,225,65);for(let d=18;d<=243;d+=13)Rt(n,"#484f4a",d,166,2.5,60);Rt(n,"#363d3a",16,159,226,5),Rt(n,"#e1ddd2",15,224,229,9),t===8&&Rt(n,"#a3ac9eb3",132,173,49,49)}else if((!a||t===17)&&(t%3!==1&&Hd(n,140,190,72,44),Rt(n,"#5f605970",t%2?19:230,0,3,Xt),Rt(n,"#8b8d84",t%2?17:228,0,2,Xt),t===3||t===5)){Rt(n,"#4f5251",l+5,c+u*.55,h-9,3);for(let d=l+9;d<l+h;d+=15)Rt(n,"#555952",d,c+10,2,u-12)}i||(Rt(n,"#6f6d6152",0,7,Xt,4),Rt(n,"#f9f4e8b0",0,10,Xt,3),o&&Rt(n,"#9c9588",0,15,Xt,11))}function P_(n,t,e){let i=["#5e422e","#555d4f","#6c312e","#395258","#777468","#624a36"][t%6];if(Rt(n,i,0,0,256,256),Rt(n,"#b8a38b",4,3,248,250),Rt(n,"#382d25",11,19,235,230),t===23){Rt(n,"#8d8f87",22,36,211,199);for(let s=40;s<235;s+=6)Rt(n,"#555950",22,s,211,1),Rt(n,"#a5a69b",22,s+1,211,1);Rt(n,"#4d4b41",22,227,211,8)}else{Rt(n,"#58422e",23,36,211,187);let s=n.createLinearGradient(0,35,0,232);s.addColorStop(0,"#d0b887"),s.addColorStop(.14,"#9c8051"),s.addColorStop(.5,"#4a452e"),s.addColorStop(1,"#39382e"),Rt(n,s,25,38,207,179);for(let r=30;r<218;r+=37)Rt(n,"#ffdb99",r,46,22,4),Rt(n,"#eecb8e76",r-3,44,29,8);for(let r=105;r<215;r+=32){Rt(n,"#443729",30,r,198,8);for(let o=34;o<224;o+=9+e()*12){let a=9+e()*16;Rt(n,["#b85f37","#bfaa71","#adb08d","#8a9c6e","#d1c3a1"][Math.floor(e()*5)],o,r-a,5+e()*7,a)}}Rt(n,"#295c5e37",25,36,207,188),Rt(n,"#d2ded523",30,43,193,14);for(let r=23;r<240;r+=69)Rt(n,"#352f28",r,38,5,187),Rt(n,"#ad9f80",r+4,38,2,187);Rt(n,"#b4aca0",20,223,219,4),Rt(n,"#6f6860",13,233,232,7)}Rt(n,i,10,16,235,15)}function L_(n,t,e){let[i,s,r,o]=Wh[t];Rt(n,r,0,0,256,256);let a=n.createLinearGradient(0,0,0,256);a.addColorStop(0,"#fff1d236"),a.addColorStop(.53,"#fff1d207"),a.addColorStop(1,"#231c1b49"),Rt(n,a,0,0,256,256),n.strokeStyle=o,n.lineWidth=2.2,n.strokeRect(5,7,246,242),n.globalAlpha=.43,n.strokeRect(10,14,236,228),n.globalAlpha=1,n.textAlign="center",n.textBaseline="middle",n.fillStyle=o;let l='"Noto Sans CJK HK", "Noto Sans CJK TC", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';if(n.shadowColor="#24161680",n.shadowOffsetY=3,e){n.font="bold 88px "+l;let c=[...i];for(let h=0;h<c.length;h++){let u=22+(h+.5)*182/c.length;n.save(),n.translate(128,u),n.scale(1.5,Math.min(.57,2.05/c.length)),n.fillText(c[h],0,0),n.restore()}n.font="bold 18px Arial, sans-serif",n.fillText(s,128,227,209)}else n.save(),n.translate(128,100),n.scale(1,2.55),n.font="bold "+Math.floor(220/i.length)+"px "+l,n.fillText(i,0,0,224),n.restore(),n.save(),n.translate(128,198),n.scale(1,1.72),n.font="bold 20px Arial, sans-serif",n.fillText(s,0,0,222),n.restore()}function z_(){let n=document.createElement("canvas");n.width=n.height=Xt*gi;let t=n.getContext("2d"),e=document.createElement("canvas");e.width=e.height=Xt;let i=e.getContext("2d"),s=lr(95817);for(let o=0;o<gi*gi;o++){if(i.clearRect(0,0,Xt,Xt),o===0)Rt(i,"#fff",0,0,Xt,Xt);else if(o<=17)I_(i,o,s);else if(o<=23)P_(i,o,s);else if(o===24)Rt(i,"#9f9b8e",0,0,Xt,Xt),Vh(i,s,1500,["#716f6540","#c7c0ad55","#514c3c32"],0,0,256,256,5),Rt(i,"#66655a5f",1,0,2,Xt),Rt(i,"#66655a5f",0,1,Xt,2);else if(o===25)Rt(i,"#c7c6b7",0,0,Xt,Xt),Hd(i,3,1,249,246);else if(o===26||o===27){Rt(i,o===26?"#c8c3ae":"#758981",0,0,Xt,Xt),Vh(i,s,500,["#6e665234","#c6c1a54b","#6f6c4d3d"],0,0,256,256,4);for(let h=0;h<Xt;h+=42)Rt(i,"#6c64564e",0,h,Xt,1.5)}else if(o===28||o===29){for(let h=0;h<Xt;h+=32)Rt(i,h%64?"#e8dbc0":o===28?"#a92f28":"#2d786f",h,0,32,Xt);Rt(i,"#39332552",0,215,Xt,41)}else if(o===30||o===31){Rt(i,o===30?"#426466":"#b7b4aa",0,0,Xt,Xt);for(let h=4;h<Xt;h+=13)Rt(i,"#1c232642",h,0,2,Xt),Rt(i,"#e4e6d730",h+2,0,2,Xt)}else L_(i,(o-32)%Wh.length,o>=48);let a=o%gi*Xt,l=Math.floor(o/gi)*Xt,c=Xt-2*_n;t.drawImage(e,a+_n,l+_n,c,c),t.drawImage(e,0,0,1,Xt,a,l+_n,_n,c),t.drawImage(e,Xt-1,0,1,Xt,a+Xt-_n,l+_n,_n,c),t.drawImage(e,0,0,Xt,1,a,l,Xt,_n),t.drawImage(e,0,Xt-1,Xt,1,a,l+Xt-_n,Xt,_n)}let r=new He(n);return r.flipY=!1,r.colorSpace=de,r.anisotropy=4,r}function U_(){let n=new ze({map:z_(),vertexColors:!0}),t=Xt*gi;return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      vec2 tileOrigin = vec2(mod(cell, ${gi}.0), floor(cell / ${gi}.0)) / ${gi}.0;
      vec2 localUv = vec2(vMapUv.x, -vMapUv.y);
      vec2 derivativesX = dFdx(localUv);
      vec2 derivativesY = dFdy(localUv);
      float tileScale = ${Xt-_n*2}.0 / ${t}.0;
      vec2 atlasUv = tileOrigin + ${_n}.0 / ${t}.0 + fract(localUv + vec2(0.0, 0.00001)) * tileScale;
      vec4 facadeSample = textureGrad(map, atlasUv, derivativesX * tileScale, derivativesY * tileScale);
      if (cell >= 1.0 && cell <= 17.0) {
        facadeSample.rgb *= 0.84 + variation * 0.24;
        float reflection = smoothstep(0.07, 0.42, normalize(vViewPosition).y * -1.0);
        if(cell>=12.0&&cell<=14.0)facadeSample.rgb=mix(facadeSample.rgb,vec3(.66,.82,.96),.34*reflection);
      }
      diffuseColor *= facadeSample;
    `).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if (cell >= 32.0) totalEmissiveRadiance += 0.155 * facadeSample.rgb;
      if (cell >= 18.0 && cell <= 22.0) totalEmissiveRadiance += 0.125 * facadeSample.rgb;`)},n}var Gh=class{constructor(t,e){this.x=t,this.z=e,this.positions=[],this.normals=[],this.uv=[],this.colors=[],this.tiles=[],this.indices=[],this.color=new Dt,this.colorCache=new Map}face(t,e,i,s,r,o=!1){let[a,l,c]=t,h=l[0]-a[0],u=l[1]-a[1],f=l[2]-a[2],d=c[0]-a[0],m=c[1]-a[1],g=c[2]-a[2],x=u*g-f*m,p=f*d-h*g,_=h*m-u*d,v=Math.hypot(x,p,_);if(v<1e-4)return;let y=this.colorCache.get(i);y||(this.color.setHex(i),y=[Math.round(this.color.r*255),Math.round(this.color.g*255),Math.round(this.color.b*255)],this.colorCache.set(i,y));let S=this.tiles.length;for(let M=0;M<t.length;M++){let[T,E,w]=t[M];this.positions.push(T-this.x,E,w-this.z),this.normals.push(Math.round(x/v*127),Math.round(p/v*127),Math.round(_/v*127)),o?this.uv.push(T/4,w/4):this.uv.push(M===1||M===2?s:0,M>=2?r:0),this.colors.push(y[0],y[1],y[2]),this.tiles.push(e)}this.indices.push(S,S+1,S+2),t.length===4&&this.indices.push(S,S+2,S+3)}mesh(t){let e=new ie;e.setAttribute("position",new Wt(this.positions,3)),e.setAttribute("normal",new $s(this.normals,3,!0)),e.setAttribute("uv",new Wt(this.uv,2)),e.setAttribute("color",new ns(this.colors,3,!0)),e.setAttribute("tileId",new ns(this.tiles,1)),e.setIndex(this.indices),e.computeBoundingSphere();let i=new $t(e,t);return i.position.set(this.x,0,this.z),i.castShadow=!0,i.receiveShadow=!0,i}};function Vd(n,t){let e=Math.hypot(t[0]-n[0],t[1]-n[1]),i=(t[0]-n[0])/e,s=(t[1]-n[1])/e;return{length:e,point:(r,o,a=0)=>[n[0]+i*r-s*a,o,n[1]+s*r+i*a],nx:-s,nz:i}}function Ui(n,t,e,i,s,r,o,a,l=16777215,c=1,h=1){n.face([t.point(e,s,o),t.point(i,s,o),t.point(i,r,o),t.point(e,r,o)],a,l,c,h)}function Mn(n,t,e,i,s,r,o,a,l,c,h=0,u=1,f=!1){let d=t.point(e,s,o),m=t.point(i,s,o),g=t.point(i,s,a),x=t.point(e,s,a),p=t.point(e,r,o),_=t.point(i,r,o),v=t.point(i,r,a),y=t.point(e,r,a);n.face([x,g,v,y],l,c,u,1),n.face([p,y,v,_],h,c,u,1),n.face([x,d,p,y],h,c,1,1),n.face([m,g,v,_],h,c,1,1),n.face([d,m,g,x],h,c,1,1),f&&n.face([m,d,p,_],l,c,u,1)}function D_(n){let e=new Map;for(let i of n){let s=i.p||[],r=Math.max(2,Number(i.w)||6);for(let o=1;o<s.length;o++){let[a,l]=s[o-1],[c,h]=s[o],u=c-a,f=h-l,d=u*u+f*f;if(d<.04)continue;let m={ax:a,az:l,dx:u,dz:f,lengthSq:d,width:r},g=27+r/2;for(let x=Math.floor((Math.min(a,c)-g)/55);x<=Math.floor((Math.max(a,c)+g)/55);x++)for(let p=Math.floor((Math.min(l,h)-g)/55);p<=Math.floor((Math.max(l,h)+g)/55);p++){let _=`${x},${p}`;e.has(_)||e.set(_,[]),e.get(_).push(m)}}}return i=>{let[s,,r]=i.point(i.length/2,0),o,a=30,l=e.get(`${Math.floor(s/55)},${Math.floor(r/55)}`)||[];for(let c of l){let h=Math.max(0,Math.min(1,((s-c.ax)*c.dx+(r-c.az)*c.dz)/c.lengthSq)),u=c.ax+c.dx*h-s,f=c.az+c.dz*h-r,d=Math.hypot(u,f),m=(u*i.nx+f*i.nz)/Math.max(.01,d);if(m<.35||d<c.width*.24)continue;let g=d-c.width*.5,x=g+5*(1-m);x<a&&(a=x,o={clearance:g,width:c.width})}return o}}function N_(n,t,e,i,s,r,o){let a=Math.max(1,Math.min(12,Math.round(t.length/(r?5.8:4.6)))),l=t.length/a;for(let c=0;c<a;c++){let h=c*l,u=h+l,[f,,d]=t.point((h+u)/2,0),m=Ot(f,d),g={point:(y,S,M=0)=>t.point(y,S+m,M)},x=Math.min(.38,l*.08),p=Math.floor(i()*Wh.length),_=18+Math.floor(i()*6),v=lr(Math.floor(i()*4294967296));if(!o){Ui(n,g,h,u,.05,e,.014,_),Ui(n,g,h+x,u-x,e*.69,e*.94,.105,32+p);continue}if(s>1.6&&v()<.42){let y=v()<.5?28:29;n.face([g.point(h+x,e*.65,.03),g.point(h+x,e*.57,1.18),g.point(u-x,e*.57,1.18),g.point(u-x,e*.65,.03)],y,16777215,1,1),Ui(n,g,h+x,u-x,e*.53,e*.57,1.18,y)}if(v()>.52&&Mn(n,g,h+.04,h+x,.03,e*.7,0,.12,0,12626573),v()<.32&&s>1.6&&l>3.3){let y=Math.max(4.15,e*.89),S=2.7+v()*1.5,M=h+l*.72,T=Math.min(s+1.2,2.2+v()*1.4);Mn(n,g,M-.06,M+.06,y+S-.32,y+S-.19,0,T,0,5855055),Mn(n,g,M-.04,M+.04,y+.24,y+.31,0,T,0,7433314),Mn(n,{point:(w,b,A=0)=>g.point(M-A,b,w)},.58,T,y,y+S,-.085,.085,48+p,16246737,0,1,!0)}}}function F_(n,t,e,i,s,r,o,a,l){if(o==="glass"||t.length<3.2)return;let c=t.length/r;for(let h=0;h<Math.min(i,3);h++){let u=e+h*s;for(let f=0;f<Math.min(r,14);f++){let d=(f+.5)*c;if(o==="balcony"){if(h>1||l()<.24)continue;Mn(n,t,d-c*.43,d+c*.43,u+s*.087,u+s*.14,0,.53,0,a),Mn(n,t,d-c*.43,d+c*.43,u+s*.36,u+s*.383,.49,.54,0,5725012);for(let m=0;m<3;m++){let g=d+(m-1)*c*.4;Ui(n,t,g-.016,g+.016,u+s*.14,u+s*.36,.535,0,5462355)}}else{if(o==="air"&&l()<.46){let m=d+c*.19;Mn(n,t,m-c*.14,m+c*.14,u+s*.087,u+s*.252,.035,.25,25,15196882)}if(h<3&&l()<.37){let m=o==="sill"?.17:.3;Mn(n,t,d-c*.36,d+c*.36,u+s*m,u+s*(m+.023),0,.13,0,a)}}}}}function Gd(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=n[i][0]*n[e][1]-n[e][0]*n[i][1];return t/2}function O_(n,t,e,i,s,r,o,a,l,c){let h=[13155250,11709855,12499370,11975344][Math.floor(o()*4)];if(!l){let y=Zn.triangulateShape(t.map(S=>new yt(S[0],S[1])),[]);for(let S of y){let M=S.map(T=>t[T]);Gd(M)>0&&M.reverse(),n.face(M.map(([T,E])=>[T,i,E]),24,h,1,1,!0)}return}if(c<5||s<27)return;let u=a.relief==="glass"?.46:.54;for(let y of r)y.length<.6||Mn(n,y,0,y.length,i-.13,i+u,-.19,.095,0,h);let[f,d]=e,m=!1,g=1/0;for(let y=0,S=t.length-1;y<t.length;S=y++){let[M,T]=t[S],[E,w]=t[y];T>d!=w>d&&f<M+(E-M)*(d-T)/(w-T)&&(m=!m);let b=E-M,A=w-T,C=Math.max(0,Math.min(1,((f-M)*b+(d-T)*A)/(b*b+A*A)));g=Math.min(g,Math.hypot(M+C*b-f,T+C*A-d))}if(!m||g<2.6)return;let x=Math.min(5.7,g*.8),p=Math.min(4.25,g*.65),_=Vd([f-x/2,d-p/2],[f+x/2,d-p/2]),v=1.8+o()*1.4;Mn(n,_,0,x,i,i+v,0,p,o()>.72?27:26,12040364,26,1,!0),Mn(n,_,-.08,x+.08,i+v-.02,i+v+.13,-.09,p+.09,0,12632760,24,1,!0),g>5&&(Mn(n,_,.23,x*.58,i,i+1.08,-1.7,-.42,31,12961470,31,1,!0),Mn(n,_,x*.66,x*.94,i,i+.86,-1.55,-.44,31,11843502,31,1,!0))}function B_(n,t){let e=[];for(let S of n.p||[])S.every(Number.isFinite)&&(!e.length||Math.hypot(S[0]-e.at(-1)[0],S[1]-e.at(-1)[1])>.03)&&e.push(S);if(e.length>2&&Math.hypot(e[0][0]-e.at(-1)[0],e[0][1]-e.at(-1)[1])<.03&&e.pop(),e.length<3)return;let i=Gd(e);if(Math.abs(i)<.5)return;i>0&&e.reverse();let s=[0,0];for(let[S,M]of e)s[0]+=S/e.length,s[1]+=M/e.length;let[r,o]=s,a=Math.max(1.65,Math.min(410,Number(n.h)||12)),l=(Math.imul(Math.round(r*10),19349663)^Math.imul(Math.round(o*10),83492791))>>>0,c=lr(l),h=`${n.type||""} ${n.name||""}`.toLowerCase(),u=/retail|commercial|shop|shopping|mall|market|arcade|plaza|centre|center|商場|中心/.test(h),f=/temple|museum|theatre|theater|cathedral|church|mosque|school|mtr|文化|博物館|清真寺|學校/.test(h),d=/apartment|residential|dwellings|house|mansion|court|garden|花園|大廈/.test(h)&&!u,m=!f&&(a>120||!d&&(a>88||/office|tower|hotel|酒店|寫字樓/.test(h)||a>49&&u&&c()<.76)),g=C_[m?4:f?5:u&&Math.abs(i)>270?3:Math.floor(c()*3)],x=g.tones[Math.floor(c()*g.tones.length)],p=Math.min(a*.71,a<8?3.3:m||u?5.3:4),_=Math.max(1,Math.round((a-p)/g.floor)),v=-1/0,y=e.map((S,M)=>{let T=Vd(S,e[(M+1)%e.length]),E=1/0,w=Math.max(1,Math.ceil(T.length/8));for(let C=0;C<=w;C++){let[I,,D]=T.point(T.length*C/w,0),H=Ot(I,D);v=Math.max(v,H),E=Math.min(E,H)}let b=T.length>=3?t(T):void 0,A=b&&b.clearance<11.5&&b.clearance>-.7&&p>2.6&&!f;return Object.assign(T,{minGrade:E,road:b,columns:Math.max(1,Math.round(T.length/g.bay)),tile:g.tiles[Math.floor(c()*g.tiles.length)],storefront:A&&(a>6||u)&&c()<(u?.94:.76),seed:Math.floor(c()*4294967296)})});return{points:e,center:s,base:v,height:a,area:Math.abs(i),seed:l,commercial:u,office:m,style:g,tint:x,ground:p,floorCount:_,edges:y}}function k_(n,t,e){let{points:i,center:s,base:r,height:o,area:a,seed:l,commercial:c,office:h,style:u,tint:f,ground:d,floorCount:m,edges:g}=t,x=(o-d)/m;for(let p of g){if(p.length<.09)continue;let{road:_,columns:v,tile:y,storefront:S}=p;if(!e){Ui(n,p,0,p.length,r+d,r+o,0,o<3.6||p.length<1.1?26:y,f,v,m);let M=!S&&h&&_?13:26;Ui(n,p,0,p.length,r+.01,r+d,0,M,f,v,1),Ui(n,p,0,p.length,p.minGrade-.4,r+.01,0,26,f,v,1),o>=6&&p.length>2.2&&u.relief!=="glass"&&Ui(n,p,0,p.length,r+o-.37,r+o-.03,.018,26,f,v,1)}S&&N_(n,p,d,lr(p.seed),_.clearance,c,e),e&&_&&_.clearance<8.5&&o>8&&a>=35&&F_(n,p,r+d,m,x,v,u.relief,f,lr(p.seed))}O_(n,i,s,r+o,a,g,lr(l),u,e,o)}function Wd(n,t,e=[],i={}){let s=U_(),r=D_(e),o=new Map,a=new Map,l=new pe,c=150;for(let d of t){let m=0,g=0;for(let p of d.p)m+=p[0],g+=p[1];m=Math.floor(m/d.p.length/c),g=Math.floor(g/d.p.length/c);let x=m+1e3*g;o.has(x)||o.set(x,{x:m*c,z:g*c,blocks:[]}),o.get(x).blocks.push(d)}let h=1e8,u=1e8,f=[];return l.update=(d,m,g=2)=>{if(Math.hypot(d-h,m-u)>14){h=d,u=m,f=[];let x=620+Math.min(500,Math.max(0,(Ot(d,m)-20)*3)),p=Math.ceil(x/c);for(let[_,v]of a)if(!(Math.hypot(d-v.x-c/2,m-v.z-c/2)<x+115)){for(let S of[v.base,v.detail])S&&(l.remove(S),S.geometry.dispose());a.delete(_)}for(let _=Math.floor(d/c)-p;_<=Math.floor(d/c)+p;_++)for(let v=Math.floor(m/c)-p;v<=Math.floor(m/c)+p;v++){let y=_+1e3*v,S=o.get(y);if(!S)continue;let M=Math.hypot(d-S.x-c/2,m-S.z-c/2);M>x||(!a.has(y)||!a.get(y).detailed&&M<245)&&f.push({t:S,d:M,key:y})}f.sort((_,v)=>_.d-v.d)}for(;f.length&&(g-- >0||f[0].d<240);){let{t:x,d:p,key:_}=f.shift(),v=a.get(_)||{x:x.x,z:x.z},y=x.blocks.map(S=>B_(S,r)).filter(Boolean);for(let S of[!1,!0]){if(S?p>245:a.has(_))continue;let M=new Gh(x.x,x.z);for(let T of y)k_(M,T,S);if(M.tiles.length){let T=M.mesh(s);l.add(T),v[S?"detail":"base"]=T}S&&(v.detailed=!0)}a.set(_,v)}},n.add(l),l.update(i.x||0,i.z||0,22),l}var cr=16,ao=112,Pn=.135,Ka=15065559,lo=15248676,Xh=5332823,oo=7501936,Za=2369315;var H_=/^(trunk|primary|secondary|tertiary)(?:_link)?$/,V_=/^(residential|unclassified|living_street)$/,G_=/^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|road)(?:_link)?$/,W_=/^(motorway|trunk)(?:_link)?$/,X_=10;function $a(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function Y_(n,t,e=0){return $a(Math.imul(Math.round(n*2),73856093)^Math.imul(Math.round(t*2),19349663)^e)}function Di(n,t){let e=Math.hypot(n,t)||1;return{x:n/e,z:t/e}}function Te(n,t,e=.024){return[n,e,t]}function le(n,t,e,i=n){return{x:n.x+i.dx*t-i.dz*e,z:n.z+i.dz*t+i.dx*e}}function Yh(n,t,e){let i=n.get(t);i||n.set(t,i=[]),i.push(e)}function q_(n){let t=[],e=new Map,i=new Map;for(let o of n){if(!G_.test(o.kind)||!(o.w>2))continue;let a=[];for(let[c,h]of o.p){if(!Number.isFinite(c)||!Number.isFinite(h))continue;let u=a.at(-1),f=u?Math.hypot(c-u.x,h-u.z):0;u&&f<.035||a.push({x:c,z:h,s:u?u.s+f:0})}if(a.length<2)continue;let l={...o,pts:a,length:a.at(-1).s,gaps:[],dataId:o.id,id:t.length,half:o.w*.5,main:H_.test(o.kind),auto:W_.test(o.kind),local:V_.test(o.kind)};t.push(l);for(let c=0;c<a.length;c++){let h=a[c],u=a[c+1],f=a[c-1],d=f?Di(h.x-f.x,h.z-f.z):null,m=u?Di(u.x-h.x,u.z-h.z):null,g=d&&m?Di(d.x+m.x,d.z+m.z):d||m,x=m?m.x*g.x+m.z*g.z:1;if(h.nx=-g.z/Math.max(.64,x),h.nz=g.x/Math.max(.64,x),m&&(h.dx=m.x,h.dz=m.z),Yh(i,`${Math.round(h.x*10)},${Math.round(h.z*10)}`,{road:l,i:c,p:h}),!u)continue;let p={a:h,b:u,road:l,len:u.s-h.s},_=l.half+4;for(let v=Math.floor((Math.min(h.x,u.x)-_)/cr);v<=Math.floor((Math.max(h.x,u.x)+_)/cr);v++)for(let y=Math.floor((Math.min(h.z,u.z)-_)/cr);y<=Math.floor((Math.max(h.z,u.z)+_)/cr);y++)Yh(e,`${v},${y}`,p)}}function s(o,a=0){let l=e.get(`${Math.floor(o.x/cr)},${Math.floor(o.z/cr)}`),c=1/0;if(l)for(let{a:h,road:u,len:f}of l){let d=o.x-h.x,m=o.z-h.z,g=Math.min(f,Math.max(0,d*h.dx+m*h.dz));if(c=Math.min(c,Math.hypot(d-g*h.dx,m-g*h.dz)-u.half),c<a-.5)return c}return c}let r=[];for(let o of i.values()){let a=[];for(let h of o){let{road:u,i:f,p:d}=h;for(let m of[-1,1]){let g=u.pts[f+m];if(!g)continue;let x=Di(g.x-d.x,g.z-d.z),p=a.findIndex(v=>v.dx*x.x+v.dz*x.z>.953),_={...h,dx:x.x,dz:x.z,dir:m,entry:!u.one||m===-1,exit:!u.one||m===1,reach:m===1?u.length-d.s:d.s};p===-1?a.push(_):a[p].road.w<u.w&&(a[p]=_)}}if(a.length<3)continue;let l=o[0].p,c=a.filter(h=>h.road.main||h.road.local||h.road.w>6.5);for(let{road:h,p:u}of o){let f=a.filter(g=>g.road!==h),d=Math.max(3,...f.map(g=>g.road.half)),m=Math.min(17,d+(c.length>=3?5.3:2));h.gaps.push([u.s-m,u.s+m])}r.push({x:l.x,z:l.z,arms:a,relevant:c})}for(let o of t){o.gaps.sort((c,h)=>c[0]-h[0]);let a=[],l=0;for(let[c,h]of o.gaps)c>l&&a.push([l,c]),l=Math.max(l,h);l<o.length&&a.push([l,o.length]),o.spans=a}return{roads:t,junctions:r,nearest:s}}function Ni(n,t,e=0){let i=n.pts,s=0,r=i.length-1;for(;r-s>1;){let c=r+s>>1;i[c].s<=t?s=c:r=c}let o=i[s],a=i[r],l=qe.clamp((t-o.s)/(a.s-o.s),0,1);return{x:o.x+(a.x-o.x)*l+(o.nx+(a.nx-o.nx)*l)*e,z:o.z+(a.z-o.z)*l+(o.nz+(a.nz-o.nz)*l)*e,dx:o.dx,dz:o.dz,end:a.s}}function Z_(n,t){let e=new Map,i=new Map,s=new ze({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),r=new ze({vertexColors:!0}),o=new Le({vertexColors:!0,side:_e,toneMapped:!1}),a=u=>(i.has(u)||i.set(u,new Dt(u)),i.get(u));function l(u,f,d=16777215,m,g,x){let p=f.reduce((E,w)=>E+w[0],0)/f.length,_=f.reduce((E,w)=>E+w[2],0)/f.length;if(t&&!t(p,_))return;let v=Math.floor(p/ao)*ao,y=Math.floor(_/ao)*ao,S=`${v}:${y}:${u.id}`,M=e.get(S);M||(M={material:u,tileX:v,tileZ:y,pos:[],col:[],idx:[],uv:[],norm:[]},e.set(S,M));let T=u.vertexColors?a(d):null;if(u===s||u.userData.groundPaint){for(let E=2;E<f.length;E++){let w=[0,E-1,E].map(b=>m?[...f[b],...m[b]]:f[b]);br(w,b=>{c(M,b,T,m?b.map(A=>A.slice(3)):void 0)})}return}c(M,f,T,m,g,x)}function c(u,f,d,m,g,x){let{tileX:p,tileZ:_}=u;if(!g){let y=f[0];g=[0,0,0];for(let S=2;S<f.length;S++){let M=f[S-1],T=f[S],E=[M[0]-y[0],M[1]-y[1],M[2]-y[2]],w=[T[0]-y[0],T[1]-y[1],T[2]-y[2]],b=[E[1]*w[2]-E[2]*w[1],E[2]*w[0]-E[0]*w[2],E[0]*w[1]-E[1]*w[0]],A=Math.hypot(...b);if(A>1e-8){g=b.map(C=>C/A);break}}}let v=u.pos.length/3;for(let[y,S]of f.entries()){u.pos.push(S[0]-p,S[1],S[2]-_);let M=Array.isArray(g[0])?g[y]:g;u.norm.push(Math.round(M[0]*127),Math.round(M[1]*127),Math.round(M[2]*127)),d&&u.col.push(Math.round(d.r*255),Math.round(d.g*255),Math.round(d.b*255)),m&&u.uv.push(...m[y]),!x&&y>=2&&u.idx.push(v,v+y-1,v+y)}if(x)for(let y of x)u.idx.push(v+y)}function h(){for(let u of e.values()){let{material:f,tileX:d,tileZ:m,pos:g,idx:x,norm:p,col:_,uv:v}=u,y=new ie;y.setAttribute("position",new Wt(g,3)),y.setAttribute("normal",new $s(p,3,!0)),_.length&&y.setAttribute("color",new ns(_,3,!0)),v.length&&y.setAttribute("uv",new Wt(v,2)),y.setIndex(x),y.computeBoundingSphere();let S=new $t(y,f);S.position.set(d,0,m),S.receiveShadow=f!==o,S.castShadow=f===r,(f===s||f.userData.groundPaint)&&(S.renderOrder=1),n.add(S)}e.clear()}return{face:l,paint:s,fixture:r,glows:o,flush:h}}function $_(n){let{face:t,paint:e,fixture:i,glows:s}=n;function r(u,f,d=.024){let m=u.map(_=>Te(_.x,_.z,d)),[g,x,p]=m;(x[2]-g[2])*(p[0]-g[0])-(x[0]-g[0])*(p[2]-g[2])<0&&(m=m.reverse()),t(e,m,f)}function o(u,f,d,m,g){let x=Di(f.x-u.x,f.z-u.z),p=x.z*d*.5,_=-x.x*d*.5;r([{x:u.x+p,z:u.z+_},{x:f.x+p,z:f.z+_},{x:f.x-p,z:f.z-_},{x:u.x-p,z:u.z-_}],m,g)}function a(u,f,d,m,g,x){let p=f;for(;p+.006<d;){let _=Ni(u,p,m-g/2),v=Math.min(d,_.end);if(v<=p)break;r([_,Ni(u,v,m-g/2),Ni(u,v,m+g/2),Ni(u,p,m+g/2)],x),p=v}}function l(u,f,d,m,g,x,p){let _=[le(u,-d/2,-m/2),le(u,-d/2,m/2),le(u,d/2,m/2),le(u,d/2,-m/2)],v=i,y=_.map(M=>Te(M.x,M.z,f+(p?p(M):0))),S=y.map(([M,T,E])=>Te(M,E,T+g));t(v,S,x),t(v,y.slice().reverse(),x);for(let M=0;M<4;M++){let T=(M+1)%4;t(v,[y[M],y[T],S[T],S[M]],x)}}function c(u,f,d,m,g,x=7){let p=new O(f[0]-u[0],f[1]-u[1],f[2]-u[2]).normalize(),_=new O().crossVectors(p,Math.abs(p.y)>.9?new O(1,0,0):new O(0,1,0)).normalize(),v=new O().crossVectors(p,_),y=[[],[]],S=[];for(let T=0;T<x;T++){let E=T*Math.PI*2/x,w=Math.cos(E),b=Math.sin(E),A=[_.x*w+v.x*b,_.y*w+v.y*b,_.z*w+v.z*b];S.push(A),y[0].push(u.map((C,I)=>C+A[I]*d)),y[1].push(f.map((C,I)=>C+A[I]*m))}let M=[];for(let T=0;T<x;T++){let E=(T+1)%x;M.push(T,E,E+x,T,E+x,T+x)}t(i,y.flat(),g,void 0,[...S,...S],M),t(i,y[1],g,void 0,[p.x,p.y,p.z])}function h(u,f,d,m){let g=[];for(let x=0;x<10;++x){let p=x*Math.PI/5,_=le(u,0,Math.cos(p)*d);g.push(Te(_.x,_.z,f+Math.sin(p)*d))}t(s,g,m)}return{flat:r,stripe:o,roadStripe:a,box:l,rod:c,lens:h}}function K_(n,t){for(let e of n.roads){let{half:i,kind:s,spans:r,length:o}=e;if(s==="service"&&i<3.8||o<5)continue;let a=Math.min(Math.max(e.lanes||(e.one?1:2),1),Math.max(1,Math.round(e.w/2.35))),l=!e.one&&a>=2&&i>=2.35,c=!e.auto&&i>=2.45&&(e.main||e.local&&$a(e.id+532)>.18),h=$a(e.id+315)>.78,u=h?13158073:Ka,f=h?13737767:lo,d=e.main?.57:.45;for(let[m,g]of r){if(g-m<2)continue;if(c)for(let y of[-1,1])t.roadStripe(e,m+.15,g-.15,y*(i-d),.105,f),t.roadStripe(e,m+.15,g-.15,y*(i-d-.235),.105,f);if(e.auto&&i>=3)for(let y of[-1,1])t.roadStripe(e,m,g,y*(i-.43),.13,u);if(a<2)continue;let x=i-(c?.65:.28),p=[];if(l){p.push(0);let y=Math.ceil(a/2),S=a-y;for(let M=1;M<y;M++)p.push(-M*x/y);for(let M=1;M<S;M++)p.push(M*x/S)}else for(let y=1;y<a;y++)p.push(-x+y*(x*2/a));let _=e.main||e.auto?X_:6,v=e.main||e.auto?4.1:2.5;for(let y of p)for(let S=Math.floor(m/_)*_;S<g;S+=_){let M=Math.max(S,m),T=Math.min(g,S+v);T-M>.5&&t.roadStripe(e,M,T,y,y===0?.14:.115,u)}}}}function J_(n,t,e=0){let i=Ka;if(n.stripe(le(t,-1.55,0),le(t,e?-.3:.77,0),.24,i,.028),!e){n.flat([le(t,.55,-.42),le(t,1.57,0),le(t,.55,.42)],i,.028);return}let s=le(t,.12,e*.34);n.stripe(le(t,-.39,0),s,.24,i,.028),n.stripe(s,le(t,.12,e*.75),.24,i,.028),n.flat([le(t,.12-.34,e*.61),le(t,.12,e*1.27),le(t,.12+.34,e*.61)],i,.028)}function j_(n,t,e,i){let s=Math.abs(e.dx*i.dz-e.dz*i.dx),r=Math.max(2.1,i.road.half-.55)/s,o=Math.max(2.1,e.road.half-.55)/s,a=(l,c)=>({x:t.x+e.dx*r*l+i.dx*o*c,z:t.z+e.dz*r*l+i.dz*o*c});for(let l of[-1,1]){n.stripe(a(-1,l),a(1,l),.155,lo,.03),n.stripe(a(l,-1),a(l,1),.155,lo,.03);let c=1.05/Math.max(r,o);for(let h=-2+c;h<2-.05;h+=c){let u=Math.max(-1,-1-h),f=Math.min(1,1-h);n.stripe(a(u,l*(u+h)),a(f,l*(f+h)),.11,lo,.03)}}}function Q_(n,t,e,i,s){let{road:r,dir:o,p:a,dx:l,dz:c}=e,h=i.relevant.reduce((m,g)=>{if(g===e)return m;let x=Math.abs(l*g.dz-c*g.dx);return x>.52?Math.max(m,g.road.half/x):m},3),u=Math.max(5,Math.min(12.6,h+1.55)),f=(m,g)=>Ni(r,a.s+m*o,g*o);if(e.reach<u+3||r.half<2.15)return null;if(s&&!n.markings.some(([,m])=>Math.hypot(m[0][0]-i.x,m[0][1]-i.z)<21)){let m=Math.max(.75,r.half-.55),g=Math.max(3,Math.floor(m*2/.78)),x=2*m/g;for(let p=0;p<g;p++){let _=-m+x*(p+.5);t.stripe(f(u-1.35,_),f(u+1.35,_),x*.62,lo,.032)}}if(e.entry){let m=u+(s?2.16:.05),g=r.one?-r.half+.38:.1;if(t.stripe(f(m,g),f(m,r.half-.34),.33,Ka,.035),e.reach>m+5&&r.w>5.3){let x=r.one&&r.lanes>1&&r.w>5.9,p=x?Math.min(4,r.lanes):1,_=i.arms.some(y=>y!==e&&y.exit&&l*y.dz-c*y.dx>.65),v=i.arms.some(y=>y!==e&&y.exit&&l*y.dz-c*y.dx<-.65);for(let y=0;y<p;y++){let S=r.one?(r.w-.65)*(.5-(y+.5)/p):r.half*.54,M=f(m+5.6,S);M.dx*=-o,M.dz*=-o;let T=x&&y===0&&_?-1:x&&y===p-1&&v?1:0;J_(t,M,T)}}}let d=f(u-1.6,r.half+.52);return n.nearest(d,.27)<.27?null:{signalPos:{...d,dx:l,dz:c},setback:u,pointAt:f}}function tM(n){if(typeof document>"u")return()=>{};let t=document.createElement("canvas");t.width=192,t.height=384;let e=t.getContext("2d");e.fillStyle="#e5e1d8",e.textAlign="center",e.textBaseline="middle",e.font='bold 88px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif',e.fillText("\u6162\u99DB",96,100,176),e.font='900 102px "Arial Narrow", Arial, sans-serif',e.fillText("SLOW",96,281,172);let i=new He(t);i.colorSpace=de,i.anisotropy=4;let s=new an({map:i,roughness:.88,alphaTest:.38,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return s.userData.groundPaint=!0,r=>{let o=[le(r,-2.15,-1.15),le(r,-2.15,1.15),le(r,2.15,1.15),le(r,2.15,-1.15)];n.face(s,o.map(a=>Te(a.x,a.z,.03)),void 0,[[0,0],[1,0],[1,1],[0,1]])}}function eM(n,t){if(typeof document>"u")return()=>{};let e=new Map,i=256,s=92,r=4,o=6,a,l=0;function c(h){let u=`${h.en||""}
${h.zh||""}`;if(e.has(u))return e.get(u);if(l%(r*o)===0){let E=document.createElement("canvas");E.width=r*i,E.height=o*s;let w=E.getContext("2d",{alpha:!1}),b=new He(E);b.colorSpace=de,b.anisotropy=4,a={canvas:E,ctx:w,tex:b,material:new an({map:b,roughness:.72,metalness:.06})}}let f=l++%(r*o),d=f%r*i,m=Math.floor(f/r)*s,{ctx:g,tex:x,canvas:p,material:_}=a;g.fillStyle="#28343a",g.fillRect(d,m,i,s),g.fillStyle="#eeefdf",g.fillRect(d+5,m+5,i-10,s-10),g.fillStyle="#e5e7d9",g.fillRect(d+5,m+82,i-10,5),g.fillStyle="#202827",g.textAlign="center",g.textBaseline="middle",h.en&&(g.font="bold 28px Arial, sans-serif",g.fillText(h.en,d+i/2,m+(h.zh?29:47),i-26)),h.zh&&(g.font='bold 31px "Noto Sans CJK HK", "Microsoft JhengHei", sans-serif',g.fillText(h.zh,d+i/2,m+(h.en?61:47),i-28)),x.needsUpdate=!0;let v=(d+1)/p.width,y=(d+i-1)/p.width,S=1-(m+1)/p.height,M=1-(m+s-1)/p.height,T={material:_,uv:[[v,M],[y,M],[y,S],[v,S]]};return e.set(u,T),T}return(h,u)=>{let f=qe.clamp((u.en?.length||11)*.072+.32,1.02,2.02),d=.43,m=Ot(h.x,h.z),g=m+2.25,{material:x,uv:p}=c(u);t.rod(Te(h.x,h.z,m+Pn),Te(h.x,h.z,g+.16),.042,.041,Xh),t.box(h,g,.043,f,d,Za);for(let _ of[1,-1]){let v=le(h,_*.0234,_*f/2),y=le(h,_*.0234,-_*f/2);n.face(x,[Te(v.x,v.z,g),Te(y.x,y.z,g),Te(y.x,y.z,g+d),Te(v.x,v.z,g+d)],void 0,p)}}}function nM(n,t){let e=new Map;function i(l,c,h){if(n.nearest(l,c)<c)return!1;let u=Math.floor(l.x/4),f=Math.floor(l.z/4);for(let d=-1;d<=1;d++)for(let m=-1;m<=1;m++)if(e.get(`${u+d},${f+m}`)?.some(x=>Math.hypot(x.x-l.x,x.z-l.z)<h))return!1;return Yh(e,`${u},${f}`,l),!0}function s(l,c,h){let u=Ot(l.x,l.z),f=u+2.43;t.rod(Te(l.x,l.z,u+Pn),Te(l.x,l.z,u+3.71),.069,.064,Xh),t.rod(Te(l.x,l.z,u+Pn),Te(l.x,l.z,u+Pn+.19),.115,.088,oo);let d=le(l,.08,0);Object.assign(d,{dx:l.dx,dz:l.dz}),t.box(d,f-.08,.075,.42,1.1,2369568),t.box(d,f,.24,.292,.94,Za);let m=c?[16711680,65280,255]:[16711935,65535,16776960];for(let v=0;v<m.length;v++){let y=f+(2-v)*.284+.17,S=le(d,.127,0);Object.assign(S,{dx:l.dx,dz:l.dz}),t.lens(S,y,.096,m[v]);let M=le(S,.055,0);Object.assign(M,{dx:l.dx,dz:l.dz}),t.box(M,y+.071,.2,.244,.056,Za)}if(!h)return;let g={x:l.x,z:l.z,dx:l.dz,dz:-l.dx},x={...le(g,.13,0),dx:g.dx,dz:g.dz};t.box(x,u+1.92,.2,.206,.47,Za);let p={...le(x,.102,0),dx:x.dx,dz:x.dz};t.lens(p,u+2.26,.061,c?255:16776960),t.lens(p,u+2.04,.061,c?16711680:16711935);let _={...le(g,.085,0),dx:g.dx,dz:g.dz};t.box(_,u+1.07,.1,.14,.2,12097329)}function r(l,c){let{road:h}=l,u=h.half+.23,f=c.setback+2.25;for(let d of[-1,1]){let m=[c.pointAt(f,u*d),c.pointAt(f+3.2,u*d)];if(l.reach<f+3.2||!m.every(T=>n.nearest(T,.12)>=.12))continue;let g={x:(m[0].x+m[1].x)/2,z:(m[0].z+m[1].z)/2};if(!i(g,.1,2.35))continue;let x=Di(m[1].x-m[0].x,m[1].z-m[0].z),p=Math.hypot(m[1].x-m[0].x,m[1].z-m[0].z),_={...g,dx:x.x,dz:x.z},v=h.main?5402727:oo,y=Ot(m[0].x,m[0].z),S=Ot(m[1].x,m[1].z),M=T=>y+(S-y)*((T.x-m[0].x)*x.x+(T.z-m[0].z)*x.z)/p;t.box(_,1.13,p,.045,.042,v,M),t.box(_,.46,p,.035,.034,v,M);for(let T=0;T<=12;++T){let E={...le(_,p*(T/12-.5),0),dx:x.x,dz:x.z},w=T%6===0,b=M(E);if(w){let A=Math.min(b+Pn,Ot(E.x,E.z)+Pn);t.box(E,A,.056,.057,b+Pn+1.065-A,v)}else t.rod(Te(E.x,E.z,b+.48),Te(E.x,E.z,b+1.135),.015,.015,v,4)}}}function o(l,c,h){let u=Ot(l.x,l.z),f=u+(h?9.15:7.2),d=h?2.24:1.38,m=le(l,0,-c*d),g=le(l,0,-c*.55);t.rod(Te(l.x,l.z,u+Pn),Te(l.x,l.z,f-.82),h?.105:.083,.054,oo),t.rod(Te(l.x,l.z,u+Pn),Te(l.x,l.z,u+Pn+.2),.142,.12,Xh),t.rod(Te(l.x,l.z,f-.82),Te(g.x,g.z,f-.2),.055,.047,oo),t.rod(Te(g.x,g.z,f-.2),Te(m.x,m.z,f),.047,.038,oo);let x={...m,dx:l.dz*c,dz:-l.dx*c};t.box(x,f-.08,.65,.28,.13,5265490),t.box(x,f-.104,.49,.185,.025,13947564)}function a(l){let c=Ot(l.x,l.z),h=c+Pn+.055;t.box(l,c+Pn,.49,.87,.072,8882048),t.box(l,h,.46,.79,.94,6911340),t.box(l,h+.94,.5,.83,.049,5924446);let u={...le(l,.235,0),dx:l.dx,dz:l.dz};t.box(u,h+.62,.013,.18,.19,4672839),t.box(u,h+.67,.015,.105,.08,13810789)}return{reserve:i,signal:s,railing:r,lamp:o,utility:a}}function iM(n,t,e,i,s){let r=n.junctions.sort((h,u)=>u.relevant.length-h.relevant.length),o=new Map,a=new Map,l=new Map;function c(h,u,f){let d=Math.floor(u.x/f),m=Math.floor(u.z/f);for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++){let p=h.get(`${d+g},${m+x}`);if(p&&Math.hypot(u.x-p.x,u.z-p.z)<f)return!1}return h.set(`${d},${m}`,u),!0}for(let h of r){let{relevant:u}=h;if(u.length<3||u.every(v=>v.road.auto))continue;let f=u.slice().sort((v,y)=>Number(y.road.main)-Number(v.road.main)||y.road.w-v.road.w),d=f[0],m=f.filter(v=>v.road.main).length,g=Y_(h.x,h.z),x=(m>=2||u.length>=4&&g<.38)&&c(l,h,23),p=x&&c(a,h,29),_=f.find(v=>Math.abs(d.dx*v.dz-d.dz*v.dx)>.75);x&&_&&u.length>=4&&g<.54&&Math.hypot(h.x-1506,h.z-3309)>45&&!n.markings.some(([,v])=>Math.hypot(v[0][0]-h.x,v[0][1]-h.z)<8)&&j_(t,h,d,_);for(let v of f){if(v.road.auto)continue;let y=x||v.road.main||u.length>=4?Q_(n,t,v,h,x):null;if(p&&y){let{signalPos:T}=y;g<.75&&e.railing(v,y)}if(x&&y&&g>.73&&v.entry&&!v.road.one&&v.reach>y.setback+15){let T=y.pointAt(y.setback+14,v.road.half*.53),E=y.pointAt(y.setback+12,v.road.half*.53),w=Di(E.x-T.x,E.z-T.z);i({...T,dx:w.x,dz:w.z})}if(!v.road.en&&!v.road.zh||v.reach<6)continue;let S=Math.min(v.reach-.5,(y?.setback||5.45)+1.8),M=Ni(v.road,v.p.s+v.dir*S,-v.dir*(v.road.half+.75));if(!(n.nearest(M,.32)<.32||!c(o,M,19))&&(e.reserve(M,.28,1.25)&&s(M,v.road),p&&g<.19)){let T=Ni(v.road,v.p.s+v.dir*(S+2.1),-v.dir*(v.road.half+1.03));e.reserve(T,.62,1.6)&&e.utility(T)}}}}function sM(n,t){for(let e of n.roads){if(e.length<15||!(e.main||e.local||e.auto))continue;let i=e.main||e.auto,s=$a(e.dataId+214),r=(i?35:55)+s*10;for(let[o,a]of e.spans){if(a-o<12)continue;let l=0;for(let c=o+Math.min((a-o)*.5,8+s*r*.44);c<a-5;c+=r){let h=(e.id+l++)%2?-1:1;for(let u of[h,-h]){let f=Ni(e,c,u*(e.half+.59));if(t.reserve(f,.34,3.8)){t.lamp(f,u,i);break}}}}}}function rM(n,t,e=[],i,s=[]){let r=new pe;r.name="Kowloon road markings and street furniture";let o=q_(t),a=Z_(r,i),l=$_(a),c=nM(o,l);o.markings=s;for(let[d,m]of s)l.flat(m.map(([g,x])=>({x:g,z:x})),d?Ka:16762167,.04);K_(o,l),iM(o,l,c,tM(a),eM(a,l));let h=new Set(e.map(d=>d.join(",")));for(let d of o.roads)for(let m=0;m<d.pts.length;m++){let g=d.pts[m];if(h.has(g.x+","+g.z))for(let x of d.one?[1]:[1,-1]){let p=d.pts[m-x];if(!p)continue;let _=Di(g.x-p.x,g.z-p.z);for(let v of[0,1.7,3.4]){let y={x:g.x+_.z*(d.half+.54)-_.x*v,z:g.z-_.x*(d.half+.54)-_.z*v,dx:-_.x,dz:-_.z};if(c.reserve(y,.18,1.65)){c.signal(y,Math.abs(_.z)>=Math.abs(_.x),!0);break}}}}sM(o,c),a.flush();let u=r.children.filter(d=>d.material===a.glows).map(d=>{let m=d.geometry.attributes.color,g=[];for(let x=0;x<m.array.length;x+=3){let p=(m.array[x]>100?4:0)+(m.array[x+1]>100?2:0)+(m.array[x+2]>100?1:0);g.push([0,2,1,4,0,3,5][p])}return[m,g]}),f=-1;return r.tick=d=>{let m=ki(!0,d),g=ki(!1,d),x=m+3*g;if(x===f)return;f=x;let p=[[255,9,3],[255,114,0],[14,255,69]],_=[[21,2,2],[17,7,1],[1,14,4]];for(let[v,y]of u){for(let S=0;S<y.length;S++){let M=y[S],T=M%3;v.array.set((T===(M<3?m:g)?p:_)[T],S*3)}v.needsUpdate=!0}},r.tick(0),n.add(r),r}function Xd(n,t){let e=ao*3,i=new Map,s=new Map;function r(c,h,u,f){let d=1e6,m=-1e6,g=1e6,x=-1e6;for(let[p,_]of c)d=Math.min(d,p),m=Math.max(m,p),g=Math.min(g,_),x=Math.max(x,_);for(let p=Math.floor((d-f)/e);p<=Math.floor((m+f)/e);p++)for(let _=Math.floor((g-f)/e);_<=Math.floor((x+f)/e);_++){let v=p+_*1e3;i.has(v)||i.set(v,{x:p*e,z:_*e,roads:[],signals:[],paint:[]}),i.get(v)[h].push(u)}}for(let c of t.roads)c.tunnel||r(c.p,"roads",c,32);for(let c of t.signals)r([c],"signals",c,10);for(let c of t.paint)r(c[1],"paint",c,28);let o=1e6,a=1e6,l=[];return(c,h,u)=>{if(Math.hypot(o-c,a-h)>18){o=c,a=h,l=[];for(let[d,m]of i){let g=Math.hypot(Math.max(Math.abs(c-m.x-e/2)-e/2,0),Math.max(Math.abs(h-m.z-e/2)-e/2,0));if(g<270&&!s.has(d)&&m.roads.length&&l.push({tile:m,d:g,id:d}),g>400&&s.has(d)){let x=s.get(d);n.remove(x);let p=new Set;for(let _ of x.children)_.geometry.dispose(),p.add(_.material);for(let _ of p)_.map?.dispose(),_.dispose();s.delete(d)}}l.sort((d,m)=>d.d-m.d)}let f=1;for(;l.length&&(f-- >0||l[0].d<100);){let{tile:d,id:m}=l.shift(),g=(x,p)=>x>=d.x&&x<d.x+e&&p>=d.z&&p<d.z+e;s.set(m,rM(n,d.roads,d.signals,g,d.paint))}for(let d of s.values()){d.tick(u);for(let m of d.children)m.visible=Math.hypot(m.position.x+56-c,m.position.z+56-h)<278}}}var co=new O;function Ln(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;co.copy(t),co[i]=0,co.normalize();let c=.5*o/(o+a),h=1-co.angleTo(n)/l;return Math.sign(co[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ja=class extends Fe{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new O,l=new O,c=new O(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new O,g=.5/s;for(let x=0,p=0;x<h.length;x+=3,p+=2)switch(a.fromArray(h,x),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[x+0]=c.x*Math.sign(a.x)+l.x*r,h[x+1]=c.y*Math.sign(a.y)+l.y*r,h[x+2]=c.z*Math.sign(a.z)+l.z*r,u[x+0]=l.x,u[x+1]=l.y,u[x+2]=l.z,Math.floor(x/d)){case 0:m.set(1,0,0),f[p+0]=Ln(m,l,"z","y",r,i),f[p+1]=1-Ln(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-Ln(m,l,"z","y",r,i),f[p+1]=1-Ln(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-Ln(m,l,"x","z",r,t),f[p+1]=Ln(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),f[p+0]=1-Ln(m,l,"x","z",r,t),f[p+1]=1-Ln(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),f[p+0]=1-Ln(m,l,"x","y",r,t),f[p+1]=1-Ln(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=Ln(m,l,"x","y",r,t),f[p+1]=1-Ln(m,l,"y","x",r,e);break}}};var Ve=(n,t=.45,e=0,i={})=>new an({color:n,roughness:t,metalness:e,...i}),el=Ve(2105636,.91),Yd=Ve(1381655,.95),Ze=Ve(1119257,.62,.12),zn=Ve(2698289,.45,.48),ps=Ve(4278093,.32,.67),Fi=Ve(13159632,.23,.75),qd=Ve(10133927,.33,.72),oM=Ve(6842730,.54,.67),xi=new tr({color:1582638,roughness:.17,metalness:.43,clearcoat:.85,clearcoatRoughness:.12,side:_e}),fo=Ve(527634,.29,.31),nl=Ve(15694870,.29,.23,{emissive:11219456,emissiveIntensity:.24}),po=Ve(14478825,.18,.32,{emissive:10337230,emissiveIntensity:.38}),ja=Ve(5310739,.24,.36,{emissive:5244427,emissiveIntensity:.28}),aM=Ve(16777215,.44,.26,{vertexColors:!0}),lM=new tr({color:16777215,vertexColors:!0,roughness:.27,metalness:.29,clearcoat:.7,clearcoatRoughness:.19,side:_e}),qh=new Map;function ur(n){return new tr({color:n,roughness:.22,metalness:.36,clearcoat:.94,clearcoatRoughness:.13,side:_e})}function vi(n,t,e,i=0,s=0,r=0){let o=new $t(t,e);return o.position.set(i,s,r),o.castShadow=!1,o.receiveShadow=!0,n.add(o),o}function Et(n,t,e,i,s,r,o,a,l=0){let c=Math.min(e,i,s)<.18?1:2,h=l?new Ja(e,i,s,c,l):new Fe(e,i,s);return vi(n,h,t,r,o,a)}function Wn(n,t,e,i,s,r,o,a=32){let l=vi(n,new je(e,e,i,a,1),t,s,r,o);return l.rotation.z=Math.PI*.5,l}function hr(n,t,e,i,s,r,o,a=40){let l=vi(n,new La(e,i,a>24?8:5,a),t,s,r,o);return l.rotation.y=Math.PI*.5,l}function $d(n,t){let e=new ie;return e.setAttribute("position",new Wt(n.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}function ho(n,t,e,i,s,r=!1){let o=[],a=[];for(let l=0;l<=i;l++)for(let c=0;c<=e;c++)if(o.push(s(c/e,l/i)),c&&l){let h=l*(e+1)+c,u=h-e-2,f=h-e-1,d=h-1;a.push(...r?[u,f,d,d,f,h]:[u,d,f,d,h,f])}return vi(n,$d(o,a),t)}function ds(n,t,e,i,s=16){let r=new Xr(e.map(o=>new O(...o)));return vi(n,new za(r,s,i,6,!1),t)}function il(n,t){let e=n.length-1;if(t<=n[0][0])return n[0].slice(1);if(t>=n[e][0])return n[e].slice(1);let i=0;for(;n[i+1][0]<t;)i++;let s=n[i],r=n[i+1],o=n[Math.max(0,i-1)],a=n[Math.min(e,i+2)],l=r[0]-s[0],c=(t-s[0])/l,h=c*c,u=h*c;return s.slice(1).map((f,d)=>{let m=d+1,g=r[m]-f,x=(r[m]-o[m])/(r[0]-o[0]),p=(a[m]-f)/(a[0]-s[0]),_=v=>!g||Math.sign(g)!==Math.sign(v)?0:Math.sign(g)*Math.min(Math.abs(v*l),2*Math.abs(g));return(2*u-3*h+1)*f+(-2*u+3*h)*r[m]+(u-2*h+c)*_(x)+(u-h)*_(p)})}function cM(n,t,e,i){if(qh.has(n))return qh.get(n);let s;if(typeof document<"u"?s=document.createElement("canvas"):typeof OffscreenCanvas<"u"&&(s=new OffscreenCanvas(t,e)),!s)return null;s.width=t,s.height=e;let r=s.getContext("2d");i(r,t,e);let o=new He(s);return o.colorSpace=de,o.anisotropy=4,qh.set(n,o),o}var Zh=new Map;function ms(n,t,e,i,s,r,o,a=0){if(!Zh.has(t)){let c=cM(t,e,i,s);Zh.set(t,new an({map:c,color:c?16777215:12303018,roughness:.6,transparent:!0,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}))}let l=vi(n,new Oe(...r),Zh.get(t),...o);return l.rotation.y=a,l.castShadow=!1,l}var uo;function Zd(n,t,e,i){let s=`${t}-${e}-${i.join(",")}`;if(uo||(uo=new Map),!uo.has(s)){let c=new Uint8Array(36864),h=e*1.82,u=t+1.5;for(let m=0;m<96;m++)for(let g=0;g<96;g++){let x=(g/95-.5)*h,p=(m/95-.5)*u,_=Math.exp(-Math.pow(x/(e*.59),6)-Math.pow(p/(t*.51),8)),v=0;for(let S of i)v=Math.max(v,Math.exp(-Math.pow((Math.abs(x)-e*.43)/.19,2)-Math.pow((p-S)/.37,2)));let y=(m*96+g)*4;c.set([9,9,12,Math.round((_*.71+v*.28)*255)],y)}let f=new fi(c,96,96);f.magFilter=Ye,f.minFilter=Ye,f.needsUpdate=!0;let d=new Le({map:f,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});uo.set(s,[new Oe(h,u),d])}let[r,o]=uo.get(s),a=new $t(r,o);a.rotation.x=-Math.PI/2,a.position.y=.014,a.renderOrder=1,n.add(a)}var Kd=[[-2.33,.73,.65,.72,.32],[-2.25,.86,.69,.77,.25],[-2.06,.937,.75,.8,.24],[-1.64,.973,.8,.84,.245],[-1.37,.975,.83,.87,.245],[-1,.945,.86,.9,.235],[-.46,.925,.87,.92,.225],[.25,.932,.885,.93,.225],[.83,.966,.902,.95,.23],[1.38,.99,.93,.978,.235],[1.72,.975,.93,.96,.235],[2.07,.93,.88,.925,.24],[2.25,.87,.845,.902,.27],[2.33,.76,.795,.857,.31]],hM=[[-2.31,.77,.72,.78,.34],[-2.19,.89,.77,.83,.26],[-1.61,.94,.83,.88,.23],[-1.2,.925,.86,.92,.23],[-.59,.92,.89,.96,.23],[.45,.923,.92,.98,.23],[1.28,.948,.938,.99,.23],[1.87,.927,.91,.96,.23],[2.19,.87,.86,.91,.24],[2.31,.78,.79,.87,.34]];function uM(n,t,e,i,s,r){let o=e[0][0],a=e.at(-1)[0],l=new Set(e.map(m=>m[0]));for(let m=0;m<=r;m++)l.add(qe.lerp(o,a,m/r));for(let m of i)for(let g=0;g<=14;g++)l.add(m+Math.cos(g*Math.PI/14)*(s+.049));let h=[...l].sort((m,g)=>m-g).filter((m,g,x)=>g===0||m-x[g-1]>1e-5).map(m=>{let[g,x,p,_]=il(e,m),v=Math.min(...i.map(w=>Math.abs(w-m))),y=s+.049,S=v<y?s+Math.sqrt(y**2-v**2):_,M=Math.max(_,S),T=qe.lerp(M,x,.59),E=[[g-.095,M-.002,m],[g-.034,M,m],[g,T,m],[g-.018,x-.018,m],[g-.072,x+.019,m],[g*.69,p-.029,m],[g*.36,p-.007,m]];return[...E.map(([w,b,A])=>[-w,b,A]),[0,p,m],...E.reverse()]}),u=h.flat(),f=[],d=h[0].length;for(let m=1;m<h.length;m++)for(let g=1;g<d;g++){let x=m*d+g,p=x-d-1;f.push(p,x-1,x-d,x-1,x,x-d)}for(let m of[0,1]){let g=m?u.length-d:0,x=u.length,p=m?h.at(-1):h[0];u.push([0,p[0][1]+.13,m?a:o]);for(let _=1;_<d;_++)m?f.push(x,g+_,g+_-1):f.push(x,g+_-1,g+_);m?f.push(x,g,g+d-1):f.push(x,g+d-1,g)}vi(n,$d(u,f),t)}var fM=[[-1.16,.765,.715,.884,.903],[-.96,.762,.681,.907,1.06],[-.69,.753,.635,.92,1.302],[-.44,.736,.625,.927,1.456],[-.17,.729,.618,.936,1.503],[.28,.738,.615,.948,1.476],[.57,.757,.602,.963,1.402],[.9,.78,.593,.972,1.255],[1.22,.793,.598,.98,1.1],[1.59,.782,.72,.97,.984]],dM=[[-1.12,.795,.704,.909,.938],[-.98,.79,.696,.929,1.116],[-.67,.793,.696,.951,1.446],[-.43,.795,.708,.96,1.559],[.12,.797,.705,.972,1.576],[.65,.793,.702,.975,1.562],[.93,.78,.687,.981,1.49],[1.15,.78,.686,.982,1.302],[1.49,.765,.68,.977,.986]],pM=[[-1.13,.76,.71,.91,.93],[-.9,.76,.66,.934,1.118],[-.57,.76,.644,.95,1.43],[-.3,.758,.643,.958,1.51],[.28,.775,.644,.961,1.525],[.68,.788,.65,.976,1.445],[.93,.789,.654,.98,1.302],[1.43,.763,.684,.98,.996]];function mM(n,t,e,i){let s=e[0][0],r=e.at(-1)[0],o=i==="player"?[.53,1.45]:i==="taxi"?[.949,1.42]:[.76,1.36],a=i==="player"?[-1.076,-.462]:[-1.025,-.493];function l(h,u,f=0){let[,d,m,g]=il(e,u),x=Math.min(.077,(g-m)*.21);return[h*d,g-x*Math.pow(Math.abs(h),2.25)+f,u]}function c(h,u,f,d=0){let[m,g,x,p]=il(e,f),_=Math.min(.077,(p-x)*.21);return[h*(qe.lerp(m,g,u)+Math.sin(u*Math.PI)*.019+d),qe.lerp(x,p-_,u),f]}ho(n,t,12,27,(h,u)=>l(2*h-1,qe.lerp(s,r,u)));for(let h of[-1,1]){ho(n,t,6,27,(f,d)=>c(h,f,qe.lerp(s,r,d)),h===1);let u=i==="player"?[[[-.96,.12],[-.48,.076]],[[.18,1.28],[.14,.91]]]:[[[-.95,.09],[-.53,.069]],[[.15,1.24],[.12,.89]]];for(let[f,d]of u)for(let[m,g,x]of[[fo,.007,0],[xi,.012,.02]])ho(n,m,10,5,(p,_)=>{let v=qe.lerp(f[0]+x,d[0]+x,_),y=qe.lerp(f[1]-x,d[1]-x,_);return c(h,qe.lerp(.11+x*3,.956-x*2,_),qe.lerp(v,y,p),g)},h===-1)}for(let[h,u]of[a,o])ho(n,fo,14,14,(f,d)=>l((f*2-1)*.954,qe.lerp(h,u,d),.009)),ho(n,xi,14,14,(f,d)=>l((f*2-1)*.919,qe.lerp(h+.018,u-.018,d),.013))}function $h(n,t,e,i,s,r=!1,o=!1){let a=new pe,l=Math.sign(t);a.position.set(t,i,e),n.add(a);let c=r?48:24;Wn(a,el,i-.021,s,0,0,0,c);for(let m of[-1,1])hr(a,el,i-.026,.027,m*(s*.5-.017),0,0,c);let h=i*(r?.745:o?.62:.65),u=l*(s*.5+.002);if(Wn(a,Ze,h,.014,u-l*.022,0,0,c),hr(a,Fi,h-.009,r?.01:.012,u,0,0,c),!r){Wn(a,o?ps:qd,h*.86,.021,u-l*.005,0,0,c);let m=o?6:5;for(let g=0;g<m;g++){let x=g/m*Math.PI*2;Wn(a,Ze,h*.119,.01,u+l*.009,Math.cos(x)*h*.66,Math.sin(x)*h*.66,8)}return Wn(a,Fi,h*.32,.024,u+l*.008,0,0,16),a}for(let m of[-.065,0,.065])hr(a,Yd,i-.001,.0028,m,0,0,c);hr(a,Yd,i-.047,.004,u-l*.001,0,0,c),hr(a,el,i-.068,.004,u+l*.0015,0,0,c),Wn(a,oM,h*.8,.012,u-l*.019,0,0,36),hr(a,ps,h*.688,.003,u-l*.011,0,0,36);for(let m=0;m<16;m++){let g=m/16*Math.PI*2;Wn(a,ps,.0062,.0035,u-l*.011,Math.cos(g)*h*.73,Math.sin(g)*h*.73,6)}let f=new Hn;f.moveTo(-.017,.045),f.lineTo(-.027,.112),f.lineTo(-.053,h-.009),f.lineTo(-.027,h-.007),f.lineTo(-.004,.13),f.lineTo(.014,h-.007),f.lineTo(.034,h-.009),f.lineTo(.02,.104),f.lineTo(.017,.045),f.closePath();let d=new js(f,{depth:.01,bevelEnabled:!0,bevelThickness:.003,bevelSize:.0025,bevelSegments:1,steps:1,curveSegments:1});d.rotateY(l*Math.PI/2);for(let m=0;m<5;m++){let g=vi(a,d,qd,u-l*.006,0,0);g.rotation.x=m/5*Math.PI*2;let x=g.rotation.x;Wn(a,ps,.011,.006,u+l*.007,Math.cos(x)*.054,Math.sin(x)*.054,8)}return Wn(a,ps,.048,.015,u+l*.003,0,0,24),Wn(a,Fi,.022,.016,u+l*.006,0,0,18),a}function fr(n,t,e,i,s,r,o){Et(n,Ze,r+.018,r*.228,.014,e,i,s,.005);let l=[e,i,s+(t?.009:-.009)];ms(n,`plate-${t}-${o}`,256,59,(c,h,u)=>{c.fillStyle=t?"#f6c62c":"#eeeeda",c.fillRect(0,0,h,u),c.strokeStyle="#423d24",c.lineWidth=2,c.strokeRect(3,3,h-6,u-6),c.fillStyle="#181716",c.font="bold 47px Arial, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(o,h/2,u/2+2),c.fillRect(9,u/2,4,3),c.fillRect(h-13,u/2,4,3)},[r,r*.226],l,t?0:Math.PI)}function gM(n,t,e){Et(n,Ze,1.63,.12,4.16,0,.25,0,.045),Et(n,t,1.73,.29,.19,0,.457,2.231,.072),Et(n,Ze,1.68,.174,.175,0,.303,2.245,.039),Et(n,zn,1.23,.072,.12,0,.234,2.269,.022),Et(n,Ze,.64,.248,.072,0,.467,2.316,.042),Et(n,fo,1.59,.143,.094,0,.762,2.263,.055),Et(n,ja,1.49,.024,.028,0,.779,2.317,.011);let i=Ve(16723997,.22,.2,{emissive:16716810,emissiveIntensity:.61}),s=Ve(9114395,.19,.31,{emissive:7866123,emissiveIntensity:.24});for(let r of[-1,1]){let o=h=>h.map(([u,f,d])=>[r*u,f,d]);ds(n,s,o([[.258,.755,2.325],[.448,.748,2.33],[.68,.764,2.309],[.82,.79,2.253],[.911,.827,2.158],[.943,.83,2.073]]),.04,22),ds(n,i,o([[.261,.764,2.366],[.44,.762,2.372],[.66,.778,2.348],[.814,.808,2.284],[.903,.842,2.192],[.942,.848,2.111]]),.013,22),Et(n,ja,.13,.018,.029,r*.8,.407,2.313,.007),Et(n,Fi,.207,.078,.106,r*.663,.277,2.324,.028),Et(n,Ze,.168,.047,.069,r*.663,.277,2.358,.017);for(let h of[.27,.39,.51])Et(n,Ze,.028,.084,.179,r*h,.228,2.222,.006);let a=Et(n,t,.11,.135,2.13,r*.866,.288,-.01,.038);a.rotation.y=r*.011,Et(n,zn,.11,.047,2,r*.877,.235,-.007,.016),ds(n,ja,o([[.926,.865,-.815],[.932,.757,-.745],[.938,.605,-.732],[.917,.403,-.699],[.904,.313,-.65],[.919,.31,.605],[.954,.438,.727],[.966,.626,.72],[.95,.875,.67]]),.0045,32),Et(n,fo,.022,.034,.174,r*.936,.821,.45,.01),Et(n,t,.026,.018,.125,r*.947,.824,.454,.007);let l=Et(n,zn,.151,.042,.061,r*.838,1.025,-.753,.015);l.rotation.z=r*.2;let c=Et(n,t,.209,.115,.217,r*.965,1.06,-.76,.047);c.rotation.y=r*.18,Et(n,ps,.168,.071,.012,r*.959,1.062,-.659,.026),Et(n,po,.12,.009,.01,r*.977,1.065,-.869,.004);for(let h of e){let u=[];for(let d=0;d<=16;d++){let m=d/16*Math.PI,g=h+Math.cos(m)*.397,x=.347+Math.sin(m)*.397,[p,_]=il(Kd,g),v=qe.lerp(p-.046,p-.006,.63+.18*(_-x));u.push([r*v,x,g])}ds(n,t,u,.019,20);let f=Et(n,i,.037,.117,.083,r*.925,.393,h+.153,.013);f.rotation.x=-.33}ds(n,ja,o([[.45,.906,-1.11],[.528,.867,-1.6],[.587,.828,-1.99],[.613,.77,-2.215]]),.004,16),ds(n,fo,o([[.425,.69,-2.307],[.592,.715,-2.301],[.756,.741,-2.231],[.863,.776,-2.082]]),.049,16),ds(n,po,o([[.444,.704,-2.348],[.6,.732,-2.339],[.757,.754,-2.265],[.851,.784,-2.111]]),.014,16),Et(n,Ze,.3,.155,.11,r*.67,.435,-2.223,.04),Et(n,nl,.101,.013,.024,r*.683,.364,-2.29,.005)}Et(n,Fi,.104,.027,.012,0,.806,2.321,.006),ms(n,"coupe-emblem",256,48,(r,o,a)=>{r.fillStyle="#d5ccd0",r.textAlign="center",r.textBaseline="middle",r.font="bold 32px Arial",r.fillText("A R D E N",o/2,a/2)},[.49,.067],[0,.672,2.338]),fr(n,!0,0,.49,2.358,.429,"KU 8142"),Et(n,Ze,1.53,.18,.148,0,.42,-2.24,.048),Et(n,zn,1.68,.047,.143,0,.272,-2.235,.02);for(let r of[.364,.4,.438,.475])Et(n,zn,.862,.013,.025,0,r,-2.32,.004);return fr(n,!1,0,.483,-2.34,.36,"KU 8142"),i}function xM(n,t,e){Et(n,Ze,1.52,.162,4.14,0,.29,0,.04),Et(n,t,1.72,.3,.16,0,.451,2.196,.062),Et(n,t,1.73,.261,.19,0,.452,-2.215,.065),Et(n,Ze,1.51,.088,.073,0,.343,2.286,.027),Et(n,Ze,1.43,.157,.097,0,.469,-2.282,.029),Et(n,Fi,.88,.024,.024,0,.55,-2.341,.006),Et(n,Ze,.49,.112,.045,0,.578,2.316,.021);let i=Ve(15411485,.32,.12,{emissive:11012869,emissiveIntensity:.35});for(let s of[-1,1]){let r=Et(n,i,.311,.097,.115,s*.668,.75,2.256,.024);r.rotation.y=s*.32,Et(n,po,.265,.026,.042,s*.66,.748,2.319,.009).rotation.y=s*.3,Et(n,po,.325,.083,.088,s*.669,.746,-2.239,.027).rotation.y=-s*.33,Et(n,nl,.065,.031,.031,s*.77,.719,-2.284,.013).rotation.y=-s*.28,Et(n,t,.18,.091,.16,s*.954,1.027,-.727,.032),Et(n,ps,.123,.057,.01,s*.954,1.028,-.647,.018);for(let o of[-.256,.618])Et(n,Fi,.02,.025,.127,s*.928,.808,o,.006)}fr(n,!0,0,.574,2.348,.396,e?"UC 7261":"MD 3619"),fr(n,!1,0,.476,-2.352,.345,e?"UC 7261":"MD 3619")}function vM(n){let t=Ve(15984084,.37,.16);Et(n,zn,.43,.037,.184,0,1.587,-.2,.013),Et(n,t,.4,.115,.155,0,1.656,-.2,.028);for(let e of[-1,1])ms(n,"taxi-roof",192,55,(i,s,r)=>{i.fillStyle="#b01d20",i.textAlign="center",i.textBaseline="middle",i.font="900 46px Arial, sans-serif",i.fillText("TAXI",s/2,r/2+1)},[.327,.093],[0,1.656,-.2+e*.08],e>0?0:Math.PI),ms(n,"taxi-door",168,96,(i,s,r)=>{i.fillStyle="#fff4e7",i.textAlign="center",i.textBaseline="middle",i.font="bold 45px Arial, sans-serif",i.fillText("\u7684\u58EB",s/2,27),i.font="bold 38px Arial, sans-serif",i.fillText("TAXI",s/2,71)},[.3,.17],[e*.933,.652,-.284],e*Math.PI/2)}function yM(n){let t=ur(11303229),e=ur(13017448),i=ur(6770745),s=ur(11478818),r=Ve(2434600,.37,.24),o=Ve(14954532,.37,.12,{emissive:11736336,emissiveIntensity:.4});Et(n,t,2.47,3.685,10.76,0,2.31,0,.18),Et(n,e,2.4,.31,10.55,0,4.095,.02,.122),Et(n,i,2.455,.33,10.53,0,.58,.01,.123),Et(n,Ze,2.25,.211,10.44,0,.365,.026,.081),Et(n,zn,2.35,.221,.225,0,.516,-5.29,.082),Et(n,zn,2.35,.224,.215,0,.523,5.294,.077),Et(n,r,2.31,.89,.137,0,3.531,-5.336,.058),Et(n,xi,2.18,.761,.06,0,3.53,-5.409,.047),Et(n,r,2.24,1.02,.127,0,1.803,-5.34,.058),Et(n,xi,2.12,.9,.068,0,1.81,-5.41,.048),Et(n,r,2.18,.721,.11,0,3.538,5.342,.056),Et(n,xi,2.052,.6,.052,0,3.555,5.405,.048),Et(n,r,1.79,.68,.109,0,1.795,5.338,.054),Et(n,xi,1.671,.556,.052,0,1.805,5.401,.044),Et(n,zn,.024,.76,.023,0,3.53,-5.44,.007),Et(n,zn,.025,.84,.021,0,1.807,-5.436,.006),Et(n,r,1.92,.55,.12,0,2.63,-5.35,.037),Et(n,r,.61,.32,.08,0,2.63,5.38,.025),fr(n,!1,0,.59,-5.43,.49,"VD 6508"),fr(n,!0,0,.68,5.425,.49,"VD 6508");let l=[-3.13,2.31,3.68];for(let c of[-1,1]){Et(n,s,.047,.124,10.505,c*1.219,2.564,0,.022),Et(n,r,.072,.868,10.43,c*1.215,3.521,0,.028),Et(n,r,.078,.908,10.42,c*1.212,1.832,0,.026);for(let h=0;h<8;h++){let u=-4.537+h*1.295;Et(n,xi,.025,.753,1.222,c*1.26,3.514,u,.011),Et(n,zn,.026,.034,1.215,c*1.268,3.69,u,.008);let f=c===-1&&(h===0||h===3);Et(n,xi,.028,f?1.543:.775,1.19,c*1.263,f?1.452:1.83,u,.011),f&&(Et(n,r,.047,1.604,.063,c*1.27,1.443,u,.012),Et(n,zn,.051,.045,1.196,c*1.276,.668,u,.009))}for(let h of l)Wn(n,Ze,.568,.058,c*1.227,.464,h,24),$h(n,c*1.146,h,.465,.287,!1,!0);Et(n,Ze,.21,.213,.119,c*1.287,1.994,-4.998,.029),Et(n,Fi,.151,.146,.015,c*1.302,1.994,-4.931,.019),Et(n,po,.381,.124,.094,c*.849,.846,-5.362,.04),Et(n,nl,.19,.052,.086,c*.907,.749,-5.36,.02),Et(n,o,.15,.272,.075,c*.987,1.031,5.375,.029),Et(n,nl,.138,.057,.075,c*.987,1.203,5.375,.019),ms(n,"bus-livery",480,95,(h,u,f)=>{h.fillStyle="#efe6d1",h.textBaseline="middle",h.textAlign="center",h.font="bold 42px Arial, sans-serif",h.fillText("K O W L O O N   B U S",u/2,f/2)},[2.49,.48],[c*1.247,2.834,.72],c*Math.PI/2)}for(let c of[5.39,-5.39])Et(n,s,2.2,.092,.042,0,2.518,c,.017);return ms(n,"bus-route-front",448,112,(c,h,u)=>{c.fillStyle="#1c2119",c.fillRect(0,0,h,u),c.fillStyle="#f6b842",c.textBaseline="middle",c.font="bold 73px monospace",c.fillText("1A",18,u*.51),c.font="bold 36px Arial, sans-serif",c.fillText("\u5C16\u6C99\u5480\u78BC\u982D",138,34),c.font="bold 30px Arial, sans-serif",c.fillText("STAR FERRY",138,79)},[1.89,.475],[0,2.634,-5.416],Math.PI),ms(n,"bus-route-rear",160,66,(c,h,u)=>{c.fillStyle="#1c2119",c.fillRect(0,0,h,u),c.fillStyle="#f6b842",c.font="bold 56px monospace",c.textAlign="center",c.textBaseline="middle",c.fillText("1A",h/2,u/2+2)},[.57,.238],[0,2.628,5.43]),l}function Qa(n,t){let e=new Map,i=new Set;n.updateMatrixWorld(!0),n.traverse(s=>{if(!s.isMesh)return;let r=s.material,o=r;t&&r!==xi&&r!==el&&!r.map&&!r.transparent&&(o=r.isMeshPhysicalMaterial?lM:aM);let a=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();i.add(s.geometry),a.applyMatrix4(s.matrixWorld);for(let l of Object.keys(a.attributes))!["position","normal"].includes(l)&&!(l==="uv"&&o.map)&&a.deleteAttribute(l);if(o.vertexColors){let l=a.getAttribute("position").count,c=new Float32Array(3*l),h=r.color;for(let u=0;u<l;u++)c.set([h.r,h.g,h.b],u*3);a.setAttribute("color",new De(c,3))}e.has(o)||e.set(o,[]),e.get(o).push(a)}),n.clear();for(let[s,r]of e){let o=r.length===1?r[0]:sr(r);if(r.length>1)for(let l of r)l.dispose();let a=vi(n,o,s);s.transparent&&(a.castShadow=!1)}for(let s of i)s.dispose()}var tl=new Map;function sl(n,t){let e=n==="player",i=n==="taxi",s=i||n==="bus"?n:`car:${t??"default"}`;if(!e&&tl.has(s))return tl.get(s).clone();let r=new pe;r.name=n;let o=new pe;if(r.add(o),n==="bus"){let f=yM(o);return Qa(o,!0),Zd(r,10.8,2.5,f),tl.set(s,r),r.clone()}let a=e?.351:.336,l=e?[-1.46,1.43]:[-1.49,1.46],c=ur(e?t??13770772:i?11936801:t??3559266);uM(o,c,e?Kd:hM,l,a,e?49:25);let h=i?ur(12764355):c;mM(o,h,e?fM:i?dM:pM,n);let u=[];if(e){let f=gM(o,c,l);Qa(o,!1);for(let d of l)for(let m of[-1,1]){let g=$h(r,m*.863,d,a,.242,!0),x=g.position.clone();g.position.set(0,0,0),g.removeFromParent(),Qa(g,!1),r.add(g),g.position.copy(x),u.push(g)}r.userData.wheels=u,r.userData.brake=f}else{xM(o,c,i),i&&vM(o);for(let f of l)for(let d of[-1,1])$h(o,d*.839,f,a,.202);Qa(o,!0)}return Zd(r,4.63,1.94,l),e?r:(tl.set(s,r),r.clone())}var jn=(n,t,e,i)=>n*e+t*i,mo=(n,t,e,i)=>n*i-t*e,tp=(n,t,e)=>Math.max(t,Math.min(e,n));function Jd(n){let t=Math.sin(n.ang),e=Math.cos(n.ang);return[{x:t,z:-e,half:n.len/2},{x:e,z:t,half:n.width/2}]}function rl(n,t,e){return n.reduce((i,s)=>i+s.half*Math.abs(jn(s.x,s.z,t,e)),0)}function jd(n,t,e,i,s,r){let o=jn(n.x,n.z,s,r),a=0;for(let l of t){let c=jn(l.x,l.z,e,i),h=jn(l.x,l.z,s,r)*l.half;Math.abs(c)<1e-8?a+=Math.abs(h):o+=Math.sign(c)*h}return[o-a,o+a]}function Qd(n,t,e,i,s,r,o){n.vx+=t*r,n.vz+=e*r,n.spin=tp(n.spin+mo(i,s,t,e)*o,-3,3)}function ep(n,t){let e=Jd(n),i=Jd(t),s=1/0,r,o;for(let tt of[...e,...i]){let ht=jn(t.x-n.x,t.z-n.z,tt.x,tt.z),G=rl(e,tt.x,tt.z)+rl(i,tt.x,tt.z)-Math.abs(ht);if(G<0)return 0;if(G<s){s=G;let K=Math.sign(ht||jn(n.vx-t.vx,n.vz-t.vz,tt.x,tt.z))||1;r=tt.x*K,o=tt.z*K}}let a=-o,l=r,[c,h]=jd(n,e,r,o,a,l),[u,f]=jd(t,i,-r,-o,a,l),d=(Math.max(c,u)+Math.min(h,f))/2,m=(jn(n.x,n.z,r,o)+rl(e,r,o)+jn(t.x,t.z,r,o)-rl(i,r,o))/2,g=r*m+a*d-n.x,x=o*m+l*d-n.z,p=r*m+a*d-t.x,_=o*m+l*d-t.z,v=1/n.mass,y=1/t.mass,S=v+y,M=12*v/(n.len**2+n.width**2),T=12*y/(t.len**2+t.width**2),E=t.vx-t.spin*_-n.vx+n.spin*x,w=t.vz+t.spin*p-n.vz-n.spin*g,b=-jn(E,w,r,o);if(s>0){let tt=(s+.001)/S;n.x-=r*tt*v,n.z-=o*tt*v,t.x+=r*tt*y,t.z+=o*tt*y}if(b<=0)return 0;let A=mo(g,x,r,o),C=mo(p,_,r,o),I=mo(g,x,a,l),D=mo(p,_,a,l),H=b*1.2/(S+A**2*M+C**2*T),U=A*I*M+C*D*T,B=jn(E,w,a,l)+H*U,k=H*.4,z=tp(-B/(S+I**2*M+D**2*T),-k,k),$=r*H+a*z,Q=o*H+l*z;return Qd(n,-$,-Q,g,x,v,M),Qd(t,$,Q,p,_,y,T),b}function np(n,t,e,i){let s=[],r=[15000286,1585216,4473926,9675180,15657441],o=729,a=0;function l(){return o=o*16807%2147483647,o/2147483647}function c(p,_,v,y){let S=t.pose(p,_,t.lane(p,y));if(S.x>1498&&S.x<1526&&S.z>3293&&S.z<3317||s.some(E=>Math.hypot(E.x-S.x,E.z-S.z)<8))return;let M=sl(v,v==="car"?r[Math.floor(l()*r.length)]:void 0);n.add(M),M.position.set(S.x,.015,S.z),M.rotation.y=-S.ang;let T=v==="bus"?8:7.5+l()*5.2;s.push({...S,e:p,t:_,kind:v,lane:y,model:M,v:T,vx:T*p.dx,vz:T*p.dz,cruise:T,len:v==="bus"?10.8:4.7,width:v==="bus"?2.5:1.88,mass:v==="bus"?12900:v==="taxi"?1540:1410,spin:0,free:0,stuck:0})}function h(){for(let _=s.length-1;_>=0;_--){let v=s[_];(v.kill||Math.hypot(v.x-e.x,v.z-e.z)>245)&&(n.remove(v.model),s.splice(_,1))}let p=t.around(e.x,e.z,5);for(let _=0;_<130&&s.length<34;_++){let v=p[Math.floor(l()*p.length)];if(!v||v.len<8||!v.r.one&&v.r.w<5.7)continue;v.rev&&l()<.5&&(v=v.rev);let y=v.len*l(),S=t.pose(v,y),M=Math.hypot(S.x-e.x,S.z-e.z);if(M<(a<.1?32:94)||M>200)continue;let T=l();c(v,y,T<.12&&v.r.w>7&&v.r.kind==="primary"?"bus":T<.5?"taxi":"car",Math.floor(l()*v.r.lanes))}}function u(p){for(let v of s)n.remove(v.model);s.length=0,a=0;let _=p.e;for(let[v,y,S]of[[19,"taxi",0],[37,"bus",0],[54,"car",1],[86,"taxi",1]]){let M=t.nearest(p.x+v*_.dx,p.z+v*_.dz,_.ang,T=>T.r.name===_.r.name&&Math.cos(_.ang-T.ang)>.7);M&&M.d<5&&(y!=="bus"||M.e.r.w>6.6)&&c(M.e,M.t,y,S)}h()}function f(p,_){return p.r.tunnel!==_.r.tunnel&&(p.r.en!=="Cross-Harbour Tunnel"||_.r.en!=="Cross-Harbour Tunnel")}function d(p,_,v){let y=a;a+=p,Math.floor(a)!==Math.floor(y)&&h();for(let S of s){if(S.free>0){m(S,p);continue}let M=S.cruise,T=Math.sin(S.ang),E=-Math.cos(S.ang);for(let I of[...s,e]){if(I===S||f(S.e,I.e||v))continue;let D=I.x-S.x,H=I.z-S.z,U=D*T+H*E,B=D*E-H*T;if(U>0&&U<24&&Math.abs(B)<1.94){let k=U-(S.len+(I.len||4.8))*.5;M=Math.min(M,Math.max(0,(k-1.65)*1.4))}}let w=S.e,b=w.len-S.t;for(let I=0;I<6&&b<22;I++){if(w.b.signal){let H=ki(Math.abs(w.dz)>=Math.abs(w.dx),_),U=b-S.len/2-.9;H!==2&&U>-.6&&(H===0||U>S.v*.8)&&(M=Math.min(M,Math.sqrt(Math.max(0,11*U)),Math.max(0,U*1.8)));break}let D=t.options(w);if(D.length!==1)break;w=D[0],b+=w.len}S.e.r.kind==="residential"&&(M=Math.min(7,M)),S.v=ce(M,S.v-p*9,S.v+p*2.6),S.stuck=S.v<.1?S.stuck+p:0,S.stuck>27&&Math.hypot(S.x-e.x,S.z-e.z)>32&&(S.kill=!0),S.t+=p*S.v;for(let I=0;I<8&&S.t>S.e.len;I++){S.t-=S.e.len;let D=t.options(S.e).filter(U=>Math.abs(wn(U.ang-S.e.ang))<2.69);if(!D.length){S.kill=!0,S.t=S.e.len;break}let H=U=>Math.abs(wn(U.ang-S.e.ang))+(U.r.name===S.e.r.name?0:.7);D.sort((U,B)=>H(U)-H(B)),S.e=l()<.87?D[0]:D[Math.floor(l()*D.length)],S.lane=Math.min(S.e.r.lanes-1,S.lane)}let A=t.pose(S.e,S.t,t.lane(S.e,S.lane)),C=1-Math.exp(-p*7);if(S.rejoin){let I=Math.hypot(A.x-S.x,A.z-S.z);C=Math.min(C,(S.v+1.9)*p/Math.max(.01,I)),I<.53&&Math.abs(wn(A.ang-S.ang))<.15&&(S.rejoin=!1)}S.x=Dn(S.x,A.x,C),S.z=Dn(S.z,A.z,C),S.ang+=ce(wn(A.ang-S.ang)*(1-Math.exp(-p*7)),-p*1.85,p*1.85),S.vx=S.v*Math.sin(S.ang),S.vz=-S.v*Math.cos(S.ang)}}function m(p,_){let v=p.x+_*p.vx,y=p.z+_*p.vz;p.ang+=_*p.spin,p.spin*=Math.exp(-2.35*_);let S=t.driveable(v,y,p.e),M=t.nearest(v,y,null,null,S,!0);if(M){let w=M.d-M.e.r.w/2+p.width*.42;if(w>0&&!i(v,y,M,S)){let b=(v-M.x)/M.d,A=(y-M.z)/M.d,C=Math.max(0,p.vx*b+p.vz*A);p.vx-=1.2*C*b,p.vz-=1.2*C*A,p.x=v-Math.min(.45,w)*b,p.z=y-Math.min(.45,w)*A}else p.x=v,p.z=y}let T=Math.hypot(p.vx,p.vz),E=Math.max(0,1-_*(.36+2.25/Math.max(.01,T)));if(p.vx*=E,p.vz*=E,p.v=T*E,p.free=Math.max(.001,p.free-_),p.free<=.001&&p.v<2.5){let w=t.nearest(p.x,p.z,p.ang,null,S);if(!w)return;p.e=w.e,p.t=w.t,p.stuck=0,p.free=0,p.spin=0,p.rejoin=!0;let b=1/0;for(let A=0;A<(p.e.r.one?p.e.r.lanes:1);A++){let C=t.pose(p.e,p.t,t.lane(p.e,A)),I=Math.hypot(p.x-C.x,p.z-C.z);I<b&&(p.lane=A,b=I)}}}function g(p,_){let v=(p.len+_.len)*.5+.65;if(Math.abs(p.x-_.x)>v||Math.abs(p.z-_.z)>v||f(p.e,_.e))return 0;let y=p.x,S=p.z,M=ep(p,_);if(M>0||y!==p.x||S!==p.z)for(let T of[p,_])T!==e&&(T.free=Math.max(T.free,Math.min(2.4,.65+M*.08)),T.stuck=0,T.kill=!1,T.v=Math.hypot(T.vx,T.vz));return M}function x(p){let _=e;_.e=p;let v=Math.sin(_.ang+_.slip),y=Math.cos(_.ang+_.slip);_.vx=_.v*v+_.side*y,_.vz=-_.v*y+_.side*v;let S=0;for(let M of s)S=Math.max(S,g(_,M));for(let M=0;M<s.length;M++){let T=s[M];if(!(T.free<=0))for(let E=0;E<s.length;E++){let w=s[E];E===M||E<M&&w.free>0||g(T,w)}}_.v=_.vx*v-_.vz*y,_.side=_.vx*y+_.vz*v;for(let M of s)M.lift=(M.free||M.rejoin)&&i.heightAt(M.x,M.z)||0,M.model.position.set(M.x,.015+M.lift,M.z),M.model.rotation.y=-M.ang;return S}return{update:d,init:u,collide:x,cars:s}}function ip(n,t){let e=[],i=new me;function s(o,a,l,c,h,u,f,d,m=0){i.position.set(o,a,l),i.scale.set(c,h,u),i.rotation.y=f,i.updateMatrix(),i.matrix.elements[9]=m,e.push([i.matrix.clone(),d])}for(let o of t){if(o.en!=="Ap Lei Chau Bridge")continue;let a=o.p[0],l=0;for(let c of o.p.slice(1)){let[h,u]=a,[f,d]=c;a=c;let m=Math.hypot(f-h,d-u);if(!m||h<-1210||h>-923||u<6994||u>7240)continue;let g=Math.ceil(m/3),x=m/g,p=(f-h)/m,_=(d-u)/m,v=Math.atan2(p,_);for(let y=0;y<g;y++){let S=h+p*(y+.5)*x,M=u+_*(y+.5)*x,T=Ot(S,M),E=Ot(S+p*x/2,M+_*x/2)-Ot(S-p*x/2,M-_*x/2);s(S,T-1,M,o.w+.35,1.62,x+.1,v,8882048,E),l++%14===7&&s(S,(T-2.4)/2,M,4.7,T-.4,2.4,v,10263958);for(let w of[-1,1]){let b=w*(o.w/2+.04),A=S+_*b,C=M-p*b,I=Ot(A,C);s(A,I-.13,C,.35,.82,x+.12,v,12238008,E),s(A,I+.59,C,.095,.83,.095,v,6714229);for(let D of[.54,.96])s(A,I+D,C,.105,.085,x+.1,v,8557462,E)}}}}let r=new sn(new Fe,new ze,e.length);return e.forEach(([o,a],l)=>{r.setMatrixAt(l,o),r.setColorAt(l,new Dt(a))}),r.receiveShadow=!0,n.add(r),r}function sp(n,t,e){let r=new Uint8Array(2130921),o=[],a=372;function l(){return a=a*16807%2147483647,a/2147483647}for(let h=0;h<1401;h++)for(let u=0;u<1521;u++){let f=Ot(u*10-5800,h*10-3e3);r[h*1521+u]=Math.max(0,Math.min(255,(f-12)*8))}for(let{p:h}of n.buildings){let u=1521,f=0,d=1401,m=0;for(let[g,x]of h){let p=(g+5800)/10,_=(x+3e3)/10;u=Math.min(u,p),f=Math.max(f,p),d=Math.min(d,_),m=Math.max(m,_)}for(let g=Math.floor(d);g<=Math.ceil(m);g++)r.fill(0,g*1521+Math.floor(u),g*1521+Math.ceil(f)+1)}for(let h of n.roads){if(h.tunnel)continue;let[u,f]=h.p[0];for(let[d,m]of h.p.slice(1)){let g=Math.max(1,Math.ceil(Math.hypot(d-u,m-f)/5));for(let x=0;x<=g;x++){let p=(u+(d-u)*x/g+5800)/10,_=(f+(m-f)*x/g+3e3)/10;for(let v=Math.floor(_)-2;v<=_+3;v++)for(let y=Math.floor(p)-2;y<=p+3;y++){let S=Math.hypot(y-p,v-_)*10-h.w/2;r[v*1521+y]=Math.min(r[v*1521+y],Math.max(0,(S-5)*34))}}u=d,f=m}}for(let h=1;h<1400;h++)for(let u=1;u<1520;u++){if(r[h*1521+u]<210||l()>.35)continue;let f=u*10-5800,d=h*10-3e3;d<1700&&(f<-1600||f>2400)||o.push([f+l()*7-3.5,d+l()*7-3.5])}let c=new fi(r,1521,1401,Kr);return c.magFilter=c.minFilter=Ye,c.needsUpdate=!0,t.onBeforeCompile=h=>{h.uniforms.bankCover={value:c},h.uniforms.grass={value:e},h.fragmentShader=`uniform sampler2D grass; uniform sampler2D bankCover;
`+h.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   vec2 grid=(vMapUv*.5+vec2(580.5,300.5))/vec2(1521.,1401.);
   float amount=smoothstep(.14,.85,texture2D(bankCover,grid).r);
   vec3 turf=texture2D(grass,vMapUv*.77).rgb;
   float patches=sin(vMapUv.x*.87+sin(vMapUv.y*.83))*sin(vMapUv.y*1.41);
   diffuseColor.rgb=mix(diffuseColor.rgb,turf*(.53+.19*patches),amount);
  `)},o}function rp(n){let t=new ze({vertexColors:!0,side:_e});return t.onBeforeCompile=e=>{e.vertexShader=`varying vec3 horizonPoint;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
horizonPoint=position;`),e.fragmentShader=`varying vec3 horizonPoint;
`+e.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(length(cameraPosition.xz-horizonPoint.xz)<`+n+".0)discard;")},t.customProgramCacheKey=()=>String(n),t}function op(n,t,e,i,s){if(!s.length)return;let r=new ie;r.setAttribute("position",new Wt(e,3)),r.setAttribute("color",new Wt(i,3)),r.setIndex(s),r.computeVertexNormals(),n.add(new $t(r,t))}function ap(n,t){let e=rp(395),i=rp(460),s=new Dt(4548678),r=new Dt(9672074),o=new Dt,a=30,l=30,c=a*l,h=new Map;for(let u of t.buildings){if(u.h<13)continue;let[f,d]=u.p[0],m=Math.floor((f+5800)/c)+100*Math.floor((d+3e3)/c);h.has(m)||h.set(m,[]),h.get(m).push(u)}for(let u=0;u<16;u++)for(let f=0;f<17;f++){let d=-5800+f*c,m=-3e3+u*c,g=[],x=[],p=[];for(let v=0;v<=l;v++)for(let y=0;y<=l;y++){let S=d+y*a,M=m+v*a,T=Ot(S,M);if(g.push(S,T-2.6,M),o.copy(r).lerp(s,Math.min(1,T/68)).multiplyScalar(.9+.1*Math.sin(.042*S+.071*M)),x.push(o.r,o.g,o.b),y&&v){let E=v*(l+1)+y,w=E-l-2,b=w+1,A=E-1;[w,b,E,A].some(C=>g[3*C+1]>-1)&&p.push(w,A,E,w,E,b)}}op(n,e,g,x,p);let _=h.get(f+100*u);if(_){g.length=x.length=p.length=0;for(let{p:v,h:y}of _){let S=1,M=0,T=0,E=v.at(-1),w=0;for(let[U,B]of v){let k=Math.hypot(U-E[0],B-E[1]);k>T&&(T=k,S=(U-E[0])/k,M=(B-E[1])/k),E=[U,B],w=Math.max(w,Ot(U,B))}let b=1/0,A=-1/0,C=1/0,I=-1/0;for(let[U,B]of v){let k=U*S+B*M,z=-U*M+B*S;b=Math.min(b,k),A=Math.max(A,k),C=Math.min(C,z),I=Math.max(I,z)}let D=Math.min(3,(A-b)*.075,(I-C)*.075);b+=D,A-=D,C+=D,I-=D,o.setHex(y>100?7902111:11644583).multiplyScalar(.74+.23*Math.sin(b));let H=g.length/3;for(let U of[w-24,w+y-.8])for(let[B,k]of[[b,C],[A,C],[A,I],[b,I]])g.push(B*S-k*M,U,k*S+B*M),x.push(o.r,o.g,o.b);for(let U=0;U<4;U++){let B=(U+1)%4;p.push(H+U,H+U+4,H+B+4,H+U,H+B+4,H+B)}p.push(H+4,H+7,H+6,H+4,H+6,H+5)}op(n,i,g,x,p)}}}var vo=new Set,Kh=[],Jh=!1,fp=0,iu=0;function su(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length;vo.size&&vo.clear(),fp=iu=0;let r=dp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,l=0,c=0;if(i&&(r=TM(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}for(lp(r,o,a,l,c);Kh.length;)lp(Kh.pop(),o,a,l,c);return o}function dp(n,t,e,i,s){let r=null,o=OM(n,t,e,i);if(fp+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=i)r=up(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=up(a/i|0,n[a],n[a+1],r);return r&&yo(r,r.next)&&(Mo(r),r=r.next),r}function xs(n,t=n){let e=t===n,i=n,s;do s=!1,i!==i.next&&(vo.size===0||!vo.has(i))&&(yo(i,i.next)||Re(i.prev,i,i.next)===0)?((e||i===t)&&(t=i.prev),Jh=!0,Mo(i),i=i.prev,s=!0):(e||i!==t)&&(i=i.next,s=!e);while(s||i!==t);return t}function lp(n,t,e,i,s){s&&LM(n,e,i,s);let r=n,o=!1,a=s?_M(n):!1,l=0;for(;n.prev!==n.next;){let c=n.prev,h=n.next,u=Re(c,n,h);if(u<0&&(a||(s?bM(n,e,i,s):MM(n)))){t.push(c.i,n.i,h.i),l-=u,Mo(n),n=h,r=h;continue}if(a=!1,n=h,n===r){if(Jh=!1,n=xs(n),Jh){r=n;continue}if(!o){n=SM(n,t),r=n,o=!0;continue}wM(n);break}}iu+=l}function _M(n){let t=n;do{if(Re(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==n);return!0}function MM(n){let t=n.prev,e=n,i=n.next,s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&!(s===m.x&&a===m.y)&&cl(s,a,r,l,o,c,m.x,m.y)&&Re(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bM(n,t,e,i){let s=n.prev,r=n,o=n.next,a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),g=Math.max(a,l,c),x=Math.max(h,u,f),p=eu(d,m,t,e,i),_=eu(g,x,t,e,i),v=n.prevZ;for(;v&&v.z>=p;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=x&&v!==o&&!(a===v.x&&h===v.y)&&cl(a,h,l,u,c,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.prevZ}let y=n.nextZ;for(;y&&y.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==o&&!(a===y.x&&h===y.y)&&cl(a,h,l,u,c,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function SM(n,t){let e=n,i=!1;do{let s=e.prev,r=e.next.next;gp(s,e,e.next,r,!1)&&_o(s,r)&&_o(r,s)&&(t.push(s.i,e.i,r.i),iu+=Math.abs(Re(s,e,r)),Mo(e),Mo(e.next),e=n=r,i=!0),e=e.next}while(e!==n);return i?xs(e):e}function wM(n){let t=n;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&DM(t,e)){let i=xp(t,e);t=xs(t,t.next),i=xs(i,i.next),Kh.push(i,t);return}e=e.next}t=t.next}while(t!==n)}var jh=!1;function TM(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=dp(n,a,l,i,!1);c===c.next&&vo.add(c),s.push(UM(c))}s.sort(EM),CM(n.length/i,t.length),mp(e,e),jh=!0;for(let r=0;r<s.length;r++)e=AM(s[r],e);return jh=!1,xs(e)}function EM(n,t){return n.x-t.x||n.y-t.y||(n.next.y-n.y)/(n.next.x-n.x)-(t.next.y-t.y)/(t.next.x-t.x)}function AM(n,t){let e=IM(n,t);if(!e)return t;let i=xp(e,n),s=i.next;mp(e,s.next),xs(i.prev,i);let r=e.prev;return Re(r,e,n)===0&&(r.x-e.x)*(n.x-e.x)+(r.y-e.y)*(n.y-e.y)<0?e:xs(e,e.next)}var pp=16,Ue=new Float64Array(0),ll=0,Qh=[],tu=[];function CM(n,t){let e=Math.ceil((n+2*t)/pp)+t+2;Ue.length<e*4&&(Ue=new Float64Array(e*4)),ll=0}function mp(n,t){let e=n;do{let i=ll++;Qh[i]=e;let s=e.x,r=e.y,o=e.x,a=e.y,l=0;do{let h=e.next;e.z=i,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++l<pp&&e!==t);tu[i]=e;let c=i*4;Ue[c]=s,Ue[c+1]=r,Ue[c+2]=o,Ue[c+3]=a}while(e!==t)}function RM(n,t){let e=n.z*4;t.x<Ue[e]&&(Ue[e]=t.x),t.y<Ue[e+1]&&(Ue[e+1]=t.y),t.x>Ue[e+2]&&(Ue[e+2]=t.x),t.y>Ue[e+3]&&(Ue[e+3]=t.y)}function cp(n){let t=tu[n];for(;t.prev.next!==t;)t=t.next;return tu[n]=t,t}function hp(n){let t=Qh[n];for(;t.prev.next!==t;)t=t.next;return Qh[n]=t,t}function IM(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(yo(n,e))return e;for(let f=0,d=0;f<ll;f++,d+=4){if(s<Ue[d+1]||s>Ue[d+3]||Ue[d]>i||Ue[d+2]<=r)continue;let m=cp(f);e=hp(f);do{if(yo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>r&&(r=g,o=e.x<e.next.x?e:e.next,g===i))return o}e=e.next}while(e!==m)}if(!o)return null;let a=o.x,l=o.y,c=Math.min(s,l),h=Math.max(s,l),u=1/0;for(let f=0,d=0;f<ll;f++,d+=4){if(Ue[d+2]<a||Ue[d]>i||Ue[d+3]<c||Ue[d+1]>h)continue;let m=cp(f);e=hp(f);do{if(i>=e.x&&e.x>=a&&i!==e.x&&cl(s<l?i:r,s,a,l,s<l?r:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);(_o(e,n)||e.y===s&&e.next.y===s&&e.next.x>i)&&(g<u||g===u&&(e.x>o.x||e.x===o.x&&PM(o,e)))&&(o=e,u=g)}e=e.next}while(e!==m)}return o}function PM(n,t){return Re(n.prev,n,t.prev)<0&&Re(t.next,n,n.next)<0}var bn=[],dr=[],gs=new Uint32Array(0),go=new Uint32Array(0),xo=new Uint32Array(256);function LM(n,t,e,i){let s=n,r=0;do s.z=eu(s.x,s.y,t,e,i),bn[r++]=s,s=s.next;while(s!==n);zM(r);let o=null;for(let a=0;a<r;a++){let l=bn[a];l.prevZ=o,o&&(o.nextZ=l),o=l}o.nextZ=null,bn.fill(null,0,r),dr.fill(null,0,r)}function zM(n){if(n<=32){for(let t=1;t<n;t++){let e=bn[t],i=e.z,s=t-1;for(;s>=0&&bn[s].z>i;)bn[s+1]=bn[s],s--;bn[s+1]=e}return}gs.length<n&&(gs=new Uint32Array(n),go=new Uint32Array(n),dr=new Array(n));for(let t=0;t<n;t++)gs[t]=bn[t].z;ol(n,bn,gs,dr,go,0),ol(n,dr,go,bn,gs,8),ol(n,bn,gs,dr,go,16),ol(n,dr,go,bn,gs,24)}function ol(n,t,e,i,s,r){xo.fill(0);for(let a=0;a<n;a++)xo[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let l=xo[a];xo[a]=o,o+=l}for(let a=0;a<n;a++){let l=e[a],c=xo[l>>>r&255]++;i[c]=t[a],s[c]=l}}function eu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function UM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function cl(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function DM(n,t){let e=yo(n,t)&&Re(n.prev,n,n.next)>0&&Re(t.prev,t,t.next)>0;return n.next.i!==t.i&&(e||_o(n,t)&&_o(t,n)&&(Re(n.prev,n,t.prev)!==0||Re(n,t.prev,t)!==0))&&!NM(n,t)&&(e||FM(n,t))}function Re(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function yo(n,t){return n.x===t.x&&n.y===t.y}function gp(n,t,e,i,s=!0){let r=Re(n,t,e),o=Re(n,t,i),a=Re(e,i,n),l=Re(e,i,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&l<0||a<0&&l>0)?!0:s?!!(r===0&&al(n,e,t)||o===0&&al(n,i,t)||a===0&&al(e,n,i)||l===0&&al(e,t,i)):!1}function al(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function NM(n,t){let e=Math.min(n.x,t.x),i=Math.max(n.x,t.x),s=Math.min(n.y,t.y),r=Math.max(n.y,t.y),o=n;do{let a=o.next;if(o.x>i&&a.x>i||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==n.i&&a.i!==n.i&&o.i!==t.i&&a.i!==t.i&&gp(o,a,n,t))return!0;o=a}while(o!==n);return!1}function _o(n,t){return Re(n.prev,n,n.next)<0?Re(n,t,n.next)>=0&&Re(n,n.prev,t)>=0:Re(n,t,n.prev)<0||Re(n,n.next,t)<0}function FM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(i=!i),e=o}while(e!==n);return i}function xp(n,t){let e=nu(n.i,n.x,n.y),i=nu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function up(n,t,e,i){let s=nu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Mo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),jh&&RM(n.prev,n.next)}function nu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function OM(n,t,e,i){let s=n[t+1],r=0;for(let o=t,a=e-i;o<e;o+=i)r+=(n[a]-n[o])*(n[o+1]-s+(n[a+1]-s)),a=o;return r}var ru=401;function ve(){return ru=ru*16807%2147483647,ru/2147483647}function ou(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new He(i);return s.colorSpace=de,s.wrapS=s.wrapT=Or,s.anisotropy=4,s}function vp(n,t,e){let i=ou(1024,512,(l,c,h)=>{let u=l.createLinearGradient(0,0,0,h);u.addColorStop(0,"#5997c7"),u.addColorStop(.44,"#fcf9f4"),u.addColorStop(.52,"#aaa69b"),u.addColorStop(1,"#48454a"),l.fillStyle=u,l.fillRect(0,0,c,h);for(let f=0;f<c;){let d=18+ve()*44,m=50+ve()*130;l.fillStyle=["#687787","#a7b1be","#353e46","#777477","#495256"][Math.floor(ve()*5)],l.fillRect(f,m,d,281-m);for(let g=m+3;g<280;g+=7)l.fillStyle=ve()<.8?"#213041":"#c2d2de",l.fillRect(f+1,g,d-2,3);f+=d+ve()*10}l.fillStyle="#fff",l.fillRect(100,55,145,78)});i.mapping=Fr,n.environment=i,n.environmentIntensity=1.12,n.background=new Dt(13361902),n.fog=new _a(12045270,48e-5);let s=new $t(new di(5900,48,32),new An({side:Je,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
 }`}));s.renderOrder=900,n.add(s);let r=new Oa(16771792,2.48);r.castShadow=!0,r.shadow.mapSize.set(1536,1536),Object.assign(r.shadow.camera,{left:-62,right:62,bottom:-62,top:62,near:1,far:350}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-15e-5,r.shadow.normalBias=.045,r.shadow.radius=2,n.add(r,r.target,new Fa(15201023,12104105,1.68)),ap(t,e),ip(t,e.roads);let o=new $t(new Oe(32e3,32e3),new Ua({color:3770519,shininess:36,specular:11462125}));o.rotation.x=-Math.PI/2,o.position.y=-.1,t.add(o);let a=new O(9999,9999,9999);return(l,c,h)=>{s.position.copy(l.position);let u=c.x+Math.sin(c.ang)*18,f=c.z-Math.cos(c.ang)*18;(a.x-u)**2+(a.z-f)**2>16&&(a.set(u,Ot(u,f),f),r.position.set(u+72,a.y+161,f+54),r.target.position.copy(a),h.shadowMap.needsUpdate=!0)}}function BM(n){return ou(512,512,(t,e,i)=>{if(t.fillStyle=["#56565a","#b7afa7","#6b8c51"][n],t.fillRect(0,0,e,i),n===1)for(let r=-1;r<17;r++)for(let o=-1;o<9;o++){t.fillStyle="rgba(90,65,55,"+ve()*.19+")";let a=(o+r%2*.5)*64;t.fillRect(a,r*32,64,32),t.strokeStyle="#867e76",t.strokeRect(a,r*32,64,32)}if(n===0)for(let r=0;r<320;r++){let o=ve()*512,a=ve()*512,l=4+ve()*100,c=t.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,ve()<.5?"#10101619":"#c7c2ac11"),c.addColorStop(1,"#77777700"),t.fillStyle=c,t.fillRect(o-l,a-l,2*l,2*l)}let s=t.getImageData(0,0,e,i);for(let r=0;r<s.data.length;r+=4){let o=(ve()+ve()-1)*(n===1?13:34);for(let a=0;a<3;a++)s.data[r+a]+=o}t.putImageData(s,0,0)})}function yp(n,t){let e=[0,1,2].map(h=>new ze({map:BM(h),side:_e})),i=new ze({color:9538949,side:_e}),s=sp(t,e[1],e[2].map),r=new Map,o=1e8,a=1e8;function l(h){let[u,f,d,m,g]=h,x=new pe;for(let[p,_]of[m,d,g].entries()){let w=function(C,I,D,H){let U;vl([C,0,I],[D,0,H],([B,k,z])=>{if(U){let[$,Q,tt]=U,ht=Q<25?-2:Q-.14,G=k<25?-2:k-.14;M.push($,ht,tt,B,k+T,z,$,Q+T,tt,$,ht,tt,B,G,z,B,k+T,z)}U=[B,k,z]})};if(!_.length)continue;let v=[],y=[],S=[],M=[],T=[0,.135,.145][p],E=[7,5,6][p];for(let C of _){let I=[],D=[];for(let U of C){D.length&&I.push(D.length/2);let[B,k]=U.at(-1);for(let[z,$]of U)D.push(z,$),p===1&&(z!==B||z%200)&&($!==k||$%200)&&w(B,k,z,$),B=z,k=$}let H=su(D,I);for(let U=0;U<H.length;U+=3){let B=H.slice(U,U+3).map(k=>[D[k*2],T,D[k*2+1]]);br(B,k=>{let z=v.length/3;for(let[$,Q,tt]of k)v.push($,Q,tt),y.push($/E,tt/E);for(let $=2;$<k.length;$++)S.push(z,z+$-1,z+$)})}}let b=new ie;b.setAttribute("position",new Wt(v,3)),b.setAttribute("uv",new Wt(y,2)),b.setIndex(S),b.computeVertexNormals();let A=new $t(b,e[p]);if(A.receiveShadow=!0,x.add(A),M.length){let C=new ie;C.setAttribute("position",new Wt(M,3)),C.computeVertexNormals(),x.add(new $t(C,i))}}return n.add(x),r.set(h,x),x}function c(h,u){if(!(Math.hypot(h-o,u-a)<12)){o=h,a=u;for(let f of t.chunks){let d=Math.max(Math.abs(f[0]+100-h),Math.abs(f[1]+100-u)),m=r.get(f);!m&&d<535&&(m=l(f)),m&&(m.visible=d<535,d>850&&(n.remove(m),m.children.forEach(g=>g.geometry.dispose()),r.delete(f)))}}}return c.woods=s,c}function _p(n,t){let e=ou(384,384,l=>{function c(h,u,f,d,m){let g=h+d*Math.cos(f),x=u+d*Math.sin(f);if(l.strokeStyle="#4d4536",l.lineWidth=m*m*.44,l.beginPath(),l.moveTo(h,u),l.lineTo(g,x),l.stroke(),m>1)for(let p=-1;p<=1;p++)c(g,x,f+p*(.43+ve()*.33)+ve()*.45-.225,d*(.56+ve()*.16),m-1);if(m<=3)for(let p=0;p<95;p++){let _=g+(ve()+ve()-1)*42,v=x+(ve()+ve()-1)*34;l.fillStyle="hsl("+(75+ve()*33)+"deg "+(23+ve()*21)+"% "+(21+ve()*19+(180-v)*.082)+"%)",l.beginPath(),l.ellipse(_,v,2+ve()*4,1+ve()*2,ve()*3,0,6.29),l.fill()}}c(192,384,-Math.PI/2,116,6)}),i=new ze({map:e,side:_e,alphaTest:.37}),s=new Oe(1,1),r=new Map;for(let[l,c]of t){let h=Math.floor(l/96)+Math.floor(c/96)*1e3;r.has(h)||r.set(h,[]),r.get(h).push([l,c])}let o=[],a=new me;for(let l of r.values()){let c=new sn(s,i,l.length*3),h=0;for(let[u,f]of l){let d=6.4+ve()*5.5,m=d*(.96+ve()*.27),g=ve()*3;for(let x=0;x<3;x++)a.position.set(u,d*.5+Ot(u,f),f),a.rotation.y=g+x*1.047,a.scale.set(m,d,1),a.updateMatrix(),c.setMatrixAt(h++,a.matrix)}c.castShadow=c.receiveShadow=!0,n.add(c),o.push([c,...l[0]])}return(l,c)=>{for(let[h,u,f]of o)h.visible=Math.abs(u-l)<200&&Math.abs(f-c)<200}}var Pt=n=>document.getElementById(n),hl=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',Mp={cam:"M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",map:"M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15M15 6v15",pause:"M6 5h3v14H6zM15 5h3v14h-3z",center:"M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0"};for(let n in Mp)Pt(n).innerHTML=hl(Mp[n]);for(let n of document.querySelectorAll(".close"))n.innerHTML=hl("M6 6l12 12M6 18L18 6");document.querySelectorAll(".touch button").forEach((n,t)=>n.innerHTML=hl(["M15 5l-7 7 7 7","M9 5l7 7-7 7","M5 11l7 7 7-7M5 5h14","M5 16l7-7 7 7M5 10l7-7 7 7"][t]));var lu=n=>Pt("audio").innerHTML=hl("M3 9h4l5-4v14l-5-4H3z "+(n?"M16 9q3 3 0 6M19 5q6 7 0 14":"M16 10l5 5m-5 0 5-5")),bp;function pr(n){Pt("message").textContent=n,Pt("message").hidden=!1,clearTimeout(bp),bp=setTimeout(()=>Pt("message").hidden=!0,1900)}var au=n=>n>=1e3?(n/1e3).toFixed(2)+" km":Math.round(n)+" m",bo=Math.PI,So="#ffcd38";function kM(n){let t=Pt("dial").getContext("2d");t.clearRect(0,0,500,500),t.save(),t.translate(250,250);let e=t.createRadialGradient(0,0,15,0,0,242);e.addColorStop(0,"#0b151ea6"),e.addColorStop(.75,"#0b151ec9"),e.addColorStop(1,"#0b151e00"),t.fillStyle=e,t.fillRect(-250,-250,500,500);let i=bo*.78,s=bo*1.44,r=Math.min(1,n/150);function o(a,l,c,h,u){t.strokeStyle=u,t.lineWidth=h,t.beginPath(),t.arc(0,0,a,i+s*l,i+s*c),t.stroke()}o(228,0,1,7,"#ffffff59"),o(228,0,Math.max(.014,r),10,So),o(228,.885,1,7,"#ff634f");for(let a=0;a<=60;a++){let l=i+s*a/60;t.save(),t.rotate(l),t.fillStyle=a<r*60?So:a>52?"#ff6156":a%4?"#ffffff99":"white",t.fillRect(a%4?200:185,-2,a%4?11:26,a%4?3:5),t.restore()}t.restore()}function Sp(n,t){n.beginPath();for(let[e,i]of t)n.lineTo(e,i)}function HM(n){let t=new Map,e=new Map,i={land:[],roads:[],buildings:[]};function s(a,l,c,h,u,f){a!=="buildings"&&i[a].push(l);for(let d=Math.floor((c-14)/512);d<=Math.floor((u+14)/512);d++)for(let m=Math.floor((h-14)/512);m<=Math.floor((f+14)/512);m++){let g=d+m*1e3;t.has(g)||t.set(g,{land:[],roads:[],buildings:[]}),t.get(g)[a].push(l)}}for(let a of n.chunks)s("land",a,a[0],a[1],a[0]+200,a[1]+200);for(let[a,l]of[["roads",n.roads],["buildings",n.buildings]])for(let c of l){let h=1/0,u=-1/0,f=1/0,d=-1/0;for(let[m,g]of c.p)h=Math.min(h,m),u=Math.max(u,m),f=Math.min(f,g),d=Math.max(d,g);s(a,c,h,f,u,d)}function r(a,l,c,h,u,f){let d=document.createElement("canvas");d.width=h*f,d.height=u*f;let m=d.getContext("2d");m.scale(f,f),m.translate(-l,-c),m.fillStyle="#1b475b",m.fillRect(l,c,h,u);for(let[g,x,p,_,v]of a.land)for(let[y,S]of[[p,"#26343d"],[_,"#26343d"],[v,"#275149"]]){m.fillStyle=S;for(let M of y){m.beginPath();for(let T of M)if(T.length){m.moveTo(...T[0]);for(let E of T)m.lineTo(...E);m.closePath()}m.fill("evenodd")}}m.fillStyle="#3d4d57";for(let g of a.buildings)Sp(m,g.p),m.fill();m.lineJoin=m.lineCap="round";for(let g of[1,0])for(let x of a.roads){let p=/^(primary|trunk)$/.test(x.kind);f<1&&!p&&g||(m.lineWidth=Math.max(5,x.w)+(f<1&&p?4:0)+g*3,m.strokeStyle=g?"#16242d":x.tunnel?"#65d5e0":p?"#e4eaef":f<1?"#728996":"#a1b1ba",Sp(m,x.p),m.stroke())}return d}let o;return(a,l,c,h,u,f,d)=>{if(d&&f<.47){o??(o=r(i,-5600,-2800,14800,13600,.2)),a.drawImage(o,-5600,-2800,14800,13600);return}let m=(d?l:Math.hypot(l,c))/f/2,g=(d?c:Math.hypot(l,c))/f/2;for(let x=Math.floor((h-m)/512);x<=Math.floor((h+m)/512);x++)for(let p=Math.floor((u-g)/512);p<=Math.floor((u+g)/512);p++){let _=x+p*1e3;t.has(_)&&(e.has(_)||(e.size>=28&&e.delete(e.keys().next().value),e.set(_,r(t.get(_),x*512-1,p*512-1,514,514,1))),a.drawImage(e.get(_),x*512-1,p*512-1))}}}function wp(n,t,e,i,s){let r=HM(n),o=Pt("radar").getContext("2d"),a=Pt("big").getContext("2d"),l=Pt("atlas"),c=null,h=null,u=null,f=null,d=null,m=.56,g=0,x=0,p=0,_=-1,v="",y=0;function S(z){return!z||!d?null:t.route(d,z)}function M(z,$,Q,tt){z.fillStyle="#14202c",z.beginPath(),z.arc($,Q,tt*1.35,0,2*bo),z.fill(),z.fillStyle=So,z.beginPath(),z.arc($,Q,tt,0,2*bo),z.fill()}function T(z,$,Q,tt,ht,G,K,pt){if(z.save(),z.fillStyle="#204658",z.fillRect(0,0,$,Q),z.translate($/2,Q/2),z.rotate(-G),z.scale(K,K),z.translate(-tt,-ht),r(z,$,Q,tt,ht,K,pt),pt){let ot=new Set,lt=[];if(z.lineJoin="round",z.textAlign="center",K<.47)for(let[W,,nt,N,_t]of Hi){[e,c].some(mt=>mt&&Math.abs(mt.x-N)*K<55&&Math.abs(mt.z-_t)*K<25)&&(_t-=30/K);let ut=(N-tt)*K,Tt=(_t-ht)*K;ot.has(W)||Math.abs(ut)>$/2-40||Math.abs(Tt)>Q/2-14||lt.some(([mt,Ft])=>Math.abs(ut-mt)<106&&Math.abs(Tt-Ft)<31)||(lt.push([ut,Tt]),ot.add(W),z.font="bold "+13/K+"px Arial",z.lineWidth=4/K,z.strokeStyle="#142633",z.strokeText(W,N,_t),z.fillStyle="#fff",z.fillText(W,N,_t))}if(K>=.47)for(let W of n.roads){if(!W.en||ot.has(W.en)||K<.65&&W.kind!=="primary"||K<1.4&&!/primary|secondary/.test(W.kind))continue;let[nt,N]=W.p[0],[_t,ut]=W.p.at(-1);if(Math.hypot(_t-nt,ut-N)<28)continue;let Tt=(nt+_t)/2,mt=(N+ut)/2,Ft=(Tt-tt)*K,wt=(mt-ht)*K;Math.abs(Ft)>$/2-73||Math.abs(wt)>Q/2-25||lt.some(([L,R])=>Math.abs(Ft-L)<150&&Math.abs(wt-R)<39)||(lt.push([Ft,wt]),ot.add(W.en),z.font="bold "+13/K+"px Arial",z.lineWidth=3.5/K,z.strokeStyle="#16252e",z.strokeText(W.en,Tt,mt),z.fillStyle="#fff",z.fillText(W.en,Tt,mt))}if(K>1.3){z.fillStyle="#26343e";for(let W of t.around(tt,ht,Math.min(14,Math.ceil(Math.max($,Q)/K/80))))!W.r.one||W.len<19||(z.save(),z.translate((W.a.x+W.b.x)/2,(W.a.z+W.b.z)/2),z.rotate(W.ang),z.beginPath(),z.moveTo(0,-3),z.lineTo(1.8,2),z.lineTo(-1.8,2),z.fill(),z.restore())}}let at=pt?h:f,It=pt?c:u;if(at){z.beginPath();for(let ot of at.points)z.lineTo(ot.x,ot.z);z.lineJoin=z.lineCap="round",z.lineWidth=(pt?10:18)/K,z.strokeStyle="#5b4619",z.stroke(),z.lineWidth=(pt?6:12)/K,z.strokeStyle=So,z.stroke()}It&&M(z,It.x,It.z,(pt?8:13)/K),z.translate(e.x,e.z),z.rotate(e.ang);let rt=(pt?16:31)/K;z.scale(rt,rt),z.fillStyle=So,z.strokeStyle="#15202b",z.lineWidth=.19,z.lineJoin="round",z.beginPath(),z.moveTo(0,-1.3),z.lineTo(.78,.92),z.lineTo(0,.56),z.lineTo(-.78,.92),z.closePath(),z.stroke(),z.fill(),z.restore(),pt||(z.save(),z.translate($/2,Q/2),z.rotate(-G),z.translate(0,-217),z.rotate(G),z.fillStyle="#12202b",z.beginPath(),z.arc(0,0,29,0,2*bo),z.fill(),z.fillStyle="#fff",z.textAlign="center",z.font="bold 33px Arial",z.fillText("N",0,11),z.restore())}function E(){let z=a.canvas.clientWidth,$=a.canvas.clientHeight;if(!z||!$)return;let Q=Math.min(2,devicePixelRatio);a.canvas.width=z*Q,a.canvas.height=$*Q,a.setTransform(Q,0,0,Q,0,0),T(a,z,$,g,x,0,m,!0)}function w(z,$=!1){if(c=z,h=S(z),Pt("target").textContent=z?z.e.r.en||z.e.r.zh||"Side street":"Free drive",Pt("info").textContent=z?z.e.r.zh+" \xB7 "+(h?au(h.len)+" via mapped streets":"No through route found"):"Tap a road to plan a route or move your car. Drag to pan.",Pt("jump").disabled=!z,Pt("nav").disabled=!h,Pt("clear").hidden=!u,$&&z&&(g=z.x,x=z.z,m=.94,h)){let Q=h.points.map(at=>at.x),tt=h.points.map(at=>at.z),ht=Math.min(...Q),G=Math.max(...Q),K=Math.min(...tt),pt=Math.max(...tt);g=(ht+G)/2,x=(K+pt)/2,m=ce(Math.min((a.canvas.clientWidth-82)/(G-ht+20),(a.canvas.clientHeight-92)/(pt-K+20)),.027,1.12)}E()}let b=new Map;for(let z of t.links)z.r.en&&(b.has(z.r.en)||b.set(z.r.en,[]),b.get(z.r.en).push(z));let A=Hi.map(z=>[z,Mr(t,z)]).filter(([z,$])=>$),C=0;function I(){let z=Pt("search").value.trim().toLowerCase(),$=Pt("results");$.replaceChildren();function Q(tt,ht,G){let K=document.createElement("button"),pt=document.createElement("small");K.textContent=tt,pt.textContent=ht,K.append(pt),K.onclick=()=>{w(G,!0),Pt("target").textContent=tt},$.append(K)}for(let[tt,ht]of A)(z?!tt.join(" ").toLowerCase().includes(z):tt[0]!=="Victoria Harbour"&&+(tt[4]<1930)!==C)||Q(tt[0]+"  "+tt[1],tt[2]+(tt[6]?" \xB7 "+tt[6]:""),ht);if(z)for(let[tt,ht]of[...b].sort(([G],[K])=>G.localeCompare(K))){if(!(tt+" "+ht[0].r.zh).toLowerCase().includes(z))continue;let G=ht.reduce((pt,at)=>pt.len>at.len?pt:at),K=t.nearest((G.a.x+G.b.x)/2,(G.a.z+G.b.z)/2,null,null,ht);if(Q(tt,G.r.zh+" \xB7 "+gl(K,G.r).split(" \xB7")[0],K),$.childElementCount>48)break}$.childElementCount||($.textContent="No matching streets or districts"),$.scrollTop=0,Pt("hkTab").classList.toggle("active",C===0&&!z),Pt("klTab").classList.toggle("active",C===1&&!z)}function D(z){C=z,Pt("search").value="",I(),g=z?250:1380,x=z?-230:5440,m=Math.min(a.canvas.clientWidth/(z?3700:14900),a.canvas.clientHeight/(z?5e3:9700)),E()}Pt("hkTab").onclick=()=>D(0),Pt("klTab").onclick=()=>D(1),Pt("search").oninput=I;function H(){s("atlas"),C=+(e.z<1930&&e.x<2e3&&e.x>-1200),Pt("search").value="",I(),g=e.x,x=e.z,m=.6,w(u,!0)}Pt("map").onclick=Pt("mini").onclick=H,Pt("jump").onclick=()=>{c&&(u=f=null,i(c),s(""))},Pt("nav").onclick=()=>{h&&(u=c,f=h,s(""))},Pt("clear").onclick=()=>{u=f=null,w(null)},Pt("center").onclick=()=>{g=e.x,x=e.z,m=.77,E()};function U(z){m=ce(m*z,.021,4),E()}Pt("plus").onclick=()=>U(1.5),Pt("minus").onclick=()=>U(1/1.5),a.canvas.onwheel=z=>{z.preventDefault(),U(Math.exp(-z.deltaY*.002))};let B;a.canvas.onpointerdown=z=>{a.canvas.setPointerCapture(z.pointerId),B=[z.clientX,z.clientY,g,x]},a.canvas.onpointermove=z=>{B&&(g=ce(B[2]-(z.clientX-B[0])/m,-5600,8680),x=ce(B[3]-(z.clientY-B[1])/m,-2540,10600),E())},a.canvas.onpointerup=z=>{if(B&&Math.hypot(B[0]-z.clientX,B[1]-z.clientY)<6){let $=a.canvas.getBoundingClientRect(),Q=g+(z.clientX-$.x-$.width/2)/m,tt=x+(z.clientY-$.y-$.height/2)/m,ht=t.nearest(Q,tt,null,null,t.around(Q,tt,3));ht&&ht.d<75&&w(ht)}B=null},a.canvas.onpointercancel=()=>B=null,window.addEventListener("resize",E);function k(z,$){d=z;let Q=Math.round(Math.abs(e.v)*3.6);_!==Q&&(_=Q,Pt("speed").textContent=Q,kM(Q)),Pt("gear").textContent=e.v<-.2?"R":Q?"D"+(e.gear||1):"N",Pt("trip").textContent=(e.trip/1e3).toFixed(2)+" KM";let tt=Math.round((e.grade||0)*100),ht=Math.round(e.altitude||0)+" m  \xB7  "+(tt>0?"\u2197 +":tt<0?"\u2198 ":"")+tt+"%";Pt("grade").textContent!==ht&&(Pt("grade").textContent=ht);let G=z?.e.r;if(G?.en&&v!==G.en){v=G.en;let at=document.createElement("small");at.textContent=G.zh,Pt("street").replaceChildren(v,at)}let K=G?.one&&e.v>2&&Math.cos(e.ang-z.e.ang)<-.68,pt=K?"Wrong way \xB7 \u9006\u7DDA\u884C\u8ECA":gl(e,G);if(Pt("area").textContent!==pt&&(Pt("area").textContent=pt,Pt("area").style.color=K?"#ff735a":""),u&&$-y>.5&&(y=$,Math.hypot(e.x-u.x,e.z-u.z)<15?(u=f=null,pr("Destination reached")):f=S(u)),Pt("guide").hidden=!u,u){let at=f?.path,It="Continue",rt=0;if(at){for(let lt=0;lt<at.length;lt++)if(rt+=Math.hypot(f.points[lt].x-f.points[lt+1].x,f.points[lt].z-f.points[lt+1].z),at[lt+1]&&Math.abs(wn(at[lt+1].ang-at[lt].ang))>.56){It=wn(at[lt+1].ang-at[lt].ang)<0?"Turn left":"Turn right";break}}let ot=document.createElement("b");ot.textContent=f?It+" \xB7 "+au(rt):"Recalculating",Pt("guide").replaceChildren(ot,f?au(f.len)+" left":u.e.r.en)}($-p>.065||$===0)&&(p=$,T(o,512,512,e.x,e.z,e.ang,1.9-.012*Math.min(65,Q),!1))}return{open:H,update:k,navigate(z){u=z,f=S(z),k(d,0)}}}var mr=async n=>{Pt("load").textContent=n,await new Promise(t=>setTimeout(t,20))};async function VM(){let n=matchMedia("(pointer:coarse)").matches,t=new ya({canvas:Pt("view"),antialias:!n,powerPreference:"high-performance",alpha:!1}),e=new Ma,i=new nn(60,1,.16,6300),s=!n,r=0,o=1;t.shadowMap.enabled=!0,t.shadowMap.type=Ba,t.shadowMap.autoUpdate=!1;let a={x:0,z:0,ang:0,v:0,steer:0,trip:0,slip:0},l=new Set,c="",h=0,u=0,f=0,d=0,m=0,g=0,x,p,_=0,v=null,y=0,S=!1,M=-10,T=0,E=-1,w=Mu(),b=null,A=null,C=!1,I=!1,D=.8,H=fl();try{I=localStorage.getItem("hk-muted")==="1";let q=localStorage.getItem("hk-level");q!==null&&Number.isFinite(+q)&&(D=ce(+q,.01,1))}catch{}function U(){let q=C&&!c&&!document.hidden;A?.volume(q?D:0),lu(C),Pt("audio").setAttribute("aria-pressed",String(C))}function B(){if(!I)try{if(!b){let q=window.AudioContext||window.webkitAudioContext;if(!q){pr("Audio unavailable");return}b=new q({latencyHint:"interactive"}),A=bu(b,w),A.ready.then(F=>{F.includes(!1)&&pr("Some sounds could not load")})}b.state!=="running"&&b.resume().catch(()=>{C=!1,U()}),C=!0,U()}catch(q){console.warn("Audio unavailable",q),C=!1,U()}}function k(){I=C,!I&&D===0&&(D=.8,Pt("volume").value=80),I?(C=!1,U()):B();try{localStorage.setItem("hk-muted",I?"1":"0")}catch{}}Pt("volume").value=Math.round(D*100),Pt("volume").oninput=q=>{D=+q.target.value/100,D>0?(I=!1,B()):(I=!0,C=!1,U());try{localStorage.setItem("hk-level",String(D||.8)),localStorage.setItem("hk-muted",I?"1":"0")}catch{}};function z(){let q=innerWidth,F=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((s?21e5:93e4)/q/F),s?1.65:1.2)*o),t.setSize(q,F,!1),i.aspect=q/F,i.updateProjectionMatrix(),Pt("quality").textContent=s?"Graphics \xB7 High":"Graphics \xB7 Eco",t.shadowMap.needsUpdate=!0}addEventListener("resize",z),z();let[$,Q]=await Promise.all(["kowloon.bin","terrain.bin"].map(q=>fetch(q)));if(!$.ok||!Q.ok)throw Error("Map download failed. Reload to try again.");let tt=JSON.parse(kd(Hh(new Uint8Array(await $.arrayBuffer())))),ht=Hh(new Uint8Array(await Q.arrayBuffer()));fu(new Int16Array(ht.buffer,ht.byteOffset,ht.length/2));let G=gu(tt),K=Su(G,tt),pt=[];for(let q of G.nodes.values()){let F=q.out.find(Nt=>!Nt.r.tunnel);if(!q.signal||!F)continue;let Yt=F.r.w/2+.54;pt.push({x:q.x+F.dz*Yt,z:q.z-F.dx*Yt,north:Math.abs(F.dz)>=Math.abs(F.dx)})}let at=new URLSearchParams(location.search),It=q=>Hi.find(F=>F[0].toLowerCase()===at.get(q)?.toLowerCase()||F[1]===at.get(q)),rt=Mr(G,It("start")||Hi[0]),ot=new pe;e.add(ot);let lt=Ad(e,tt);await mr("Mapping Hong Kong\u2026");let W=vp(e,ot,tt),nt=yp(ot,tt),N=_p(ot,tt.trees.filter(([q,F])=>!(Math.abs(q-1500)<147&&Math.abs(F-3310)<52||q>1020&&q<1420&&F>1e3&&F<3020&&G.nearest(q,F,null,Nt=>Nt.r.en==="Cross-Harbour Tunnel")?.d<12)).concat(nt.woods));nt(rt.x,rt.z),N(rt.x,rt.z),await mr("Painting lanes and crossings\u2026");let _t=Xd(ot,tt);_t(rt.x,rt.z,0),await mr("Laying tramlines\u2026");let ut=_d(ot,tt,G),Tt=Td(ot,tt);await mr("Building the skyline\u2026");let mt=Ed(ot,tt),Ft=Wd(ot,tt.buildings.filter(q=>!mt.has(q)),tt.roads.filter(q=>!q.tunnel),{x:rt.x,z:rt.z,radius:175}),wt=sl("player",14691353);e.add(wt),await mr("Starting traffic\u2026");let L=np(e,G,a,K),R=Pd(ot,tt);function Z(q){c=q,l.clear(),v=null,document.querySelectorAll(".down").forEach(F=>F.classList.remove("down")),Pt("atlas").hidden=q!=="atlas",Pt("pauseScreen").hidden=q!=="pauseScreen",Pt("hud").hidden=!!q,U(),m=performance.now()}function it(q){if(!q)return;let F=G.pose(q.e,q.t,G.lane(q.e,Math.floor((q.e.r.lanes-1)/2)));Object.assign(a,F,{v:0,side:0,spin:0,mass:1690,len:4.63,width:1.94,steer:0,slip:0,lift:0,roll:0,pitch:0,onMedian:!1}),u=F.ang,f=d=0,x=q,y=0,H=fl(),a.gear=1,T=0,L.init(q),nt(F.x,F.z),N(F.x,F.z),Ft.update(F.x,F.z,5),t.shadowMap.needsUpdate=!0,p?.update(q,0)}function ft(q){q<2||g-E<.16||(E=g,T=Math.max(T,Math.min(.19,q*.008)),C&&A?.impact(q))}function st(){h=(h+1)%3,d=f=0,u=a.ang,pr(["Chase camera","Bonnet camera","High chase camera"][h])}function Ut(){it(G.nearest(a.x,a.z,a.ang)||rt),Z(""),pr("Back on the road")}p=wp(tt,G,a,it,Z),it(rt),lu(!1),It("to")&&p.navigate(Mr(G,It("to"))),Pt("audio").onclick=()=>k(),Pt("cam").onclick=st,Pt("pause").onclick=()=>Z("pauseScreen"),Pt("resume").onclick=()=>Z(""),Pt("reset").onclick=Ut,Pt("quality").onclick=()=>{s=!s,o=1,r=-500,z()},document.querySelectorAll(".close").forEach(q=>q.onclick=()=>Z(""));let Mt={ArrowUp:"KeyW",ArrowDown:"KeyS",ArrowLeft:"KeyA",ArrowRight:"KeyD"};addEventListener("keydown",q=>{if(q.code==="Escape"||q.code==="KeyP"&&q.target!==Pt("search")){q.repeat||Z(c?"":"pauseScreen");return}if(q.target===Pt("search")&&!Pt("atlas").hidden)return;if(q.code==="KeyM"){q.repeat||(c==="atlas"?Z(""):p.open());return}if(c)return;let F=Mt[q.code]||q.code;["KeyW","KeyA","KeyS","KeyD","Space"].includes(F)&&(q.preventDefault(),!q.repeat&&!I&&(!C||b?.state!=="running")&&B(),l.add(F)),q.repeat||{KeyC:st,KeyR:Ut,KeyF:()=>k(),KeyH:()=>{B(),C&&A?.honk(!0)}}[F]?.()}),addEventListener("keyup",q=>{l.delete(Mt[q.code]||q.code),q.code==="KeyH"&&A?.honk(!1)}),addEventListener("blur",()=>{A?.honk(!1),l.clear(),!c&&Math.abs(a.v)>1&&Z("pauseScreen")}),document.addEventListener("visibilitychange",()=>{document.hidden&&!c&&Z("pauseScreen")});for(let q of document.querySelectorAll("[data-key]"))q.onpointerdown=F=>{F.preventDefault(),(!C||b?.state!=="running")&&B(),q.setPointerCapture(F.pointerId),q.classList.add("down"),l.add(q.dataset.key)},q.onlostpointercapture=q.onpointercancel=q.onpointerup=F=>{q.classList.remove("down"),l.delete(q.dataset.key),F.type==="pointerup"&&!I&&b?.state!=="running"&&B()};Pt("view").onpointerdown=q=>{v=[q.clientX,q.clientY,f,d],Pt("view").setPointerCapture(q.pointerId)},Pt("view").onpointermove=q=>{v&&(f=v[2]-(q.clientX-v[0])*.006,d=ce(v[3]+(q.clientY-v[1])*.006,-.25,.61))},Pt("view").onpointerup=Pt("view").onpointercancel=()=>v=null;let gt=q=>+l.has(q);function ee(q){let F=a,Yt=gt("KeyW"),Nt=gt("KeyS"),Kt=gt("Space"),V=gt("KeyD")-gt("KeyA"),xt=Math.abs(F.v);!S&&(Yt||Nt)&&(S=!0,Pt("hint").style.opacity="0"),Kt?F.v=Math.sign(F.v)*Math.max(0,xt-14.2*q):Yt&&F.v<0||Nt&&F.v>0?(F.v=Math.sign(F.v)*Math.max(0,xt-12.4*q),y=.27):Yt?(F.v+=q*(7.7-xt*.129),y=0):Nt?y<=0?F.v=Math.max(-10,F.v-q*5):y-=q:(y=0,F.v=Math.sign(F.v)*Math.max(0,xt-q*(.63+.032*xt)));let et=To(F,x.e.r.tunnel?Bi:Ot);F.v=mu(F.v,et,q),F.v-=F.v*xt*.0024*q;let ct=1-Math.exp(-q*(V?6.7:10.5));F.steer=Dn(F.steer,V,ct);let At=F.steer*(.635/(1+xt*.046)),bt=ce(F.v*Math.tan(At)/2.77,-1.33,1.33);F.slip=Dn(F.slip,Kt?ce(-bt*.45,-.64,.64):0,1-Math.exp(-q*(Kt?5:3.9))),F.side*=Math.exp(-q*3.6),F.spin*=Math.exp(-q*3.8);let qt=F.x,ge=F.z;F.ang+=q*(bt*(Kt?1.45:1)+F.spin),F.x+=q*(Math.sin(F.ang+F.slip)*F.v+Math.cos(F.ang+F.slip)*F.side),F.z+=q*(-Math.cos(F.ang+F.slip)*F.v+Math.sin(F.ang+F.slip)*F.side),L.update(q,g,x.e),ft(L.collide(x.e));let{ang:ye,x:Jt,z:jt}=F,Ie=G.driveable(Jt,jt,x.e),se=G.nearest(Jt,jt,null,null,Ie,!0),cn=se?.e.r,Ge=(cn?.w||0)/2-.73,hn=se&&se.d>Ge&&K(Jt,jt,se,Ie);if(se&&se.d>Ge&&!hn&&F.onMedian&&se.d>Ge+.75)Jt=qt,jt=ge,F.v*=-.12,F.side=0;else if(se&&se.d>Ge&&!hn){let gr=se.d-Ge,xr=(Jt-se.x)/se.d,Oi=(jt-se.z)/se.d,vr=Math.sign(F.v)*(Math.sin(ye)*xr-Math.cos(ye)*Oi);if(Jt-=xr*gr,jt-=Oi*gr,F.side*=Math.exp(-10*q),vr>.2){let vs=Math.cos(ye-se.e.ang)>0?se.e.ang:se.e.ang+Math.PI;xt>2&&(ye+=wn(vs-ye)*Math.min(1,q*5)),F.v*=Math.exp(-q*(vr*9))}}(Jt!==qt||jt!==ge)&&(F.onMedian=!!hn),hn?.height&&(F.v*=Math.exp(-q*.26)),F.x=Jt,F.z=jt,F.ang=ye,wu(K,F,q,cn?.one&&!cn.tunnel&&se.d>Ge-1.15),yu(H,F,Yt,Nt,Kt,q)&&C&&A?.shift(),_+=F.v*q,F.trip+=Math.abs(F.v)*q,x=G.nearest(Jt,jt,ye,null,Ie)||x}let dt=new O;function zt(q){let F=a,Yt=Math.abs(F.v);u+=wn(F.ang-u)*(1-Math.exp(-q*8.7)),v||(f*=Math.exp(-q*6),d*=Math.exp(-q*6));let Nt=lt(F,x,ot,L),Kt=Nt?Bi:Ot;F.altitude=ul(wt,F,Nt),F.grade=To(F,Kt,6),wt.rotation.z+=F.steer*Math.min(Yt/340,.04);for(let jt of L.cars)jt.model.visible&&ul(jt.model,jt,jt.e.r.tunnel);wt.userData.wheels.forEach((jt,Ie)=>{jt.rotation.order="YXZ",jt.rotation.x=-_/.351,Ie<2&&(jt.rotation.y=-F.steer*.34)}),wt.userData.brake.emissiveIntensity=gt("KeyS")||gt("Space")?2.7:.66;let V=(h===1?F.ang:u)+f,xt=i.aspect<1,et=(xt?73:59)+Yt*.24;if(i.fov!==et&&(i.fov=et,i.updateProjectionMatrix()),h===1)i.position.set(F.x+Math.sin(F.ang)*1.09,1.36,F.z-Math.cos(F.ang)*1.09),dt.set(i.position.x+Math.sin(V)*12,1.03+d*9,i.position.z-Math.cos(V)*12);else{let jt=(h===2?10.6:7.75)+(xt?1.3:0)+Yt*.025,Ie=(h===2?5.45:3.16)+d*5;for(let se=2.8;se<=jt;se+=.6){let cn=F.x-Math.sin(V)*se,Ge=F.z+Math.cos(V)*se,hn=G.nearest(cn,Ge,null,null,G.around(cn,Ge),!0);if(hn&&hn.d>hn.e.r.w/2+1.5&&!K(cn,Ge,hn)){jt=se-.45;break}}i.position.set(F.x-Math.sin(V)*jt,Math.max(1.85,Ie),F.z+Math.cos(V)*jt),dt.set(F.x+Math.sin(V)*5.5,1.12+d*2,F.z-Math.cos(V)*5.5)}let ct=Math.sin(V),At=-Math.cos(V),bt=h===1?5:8,qt=(Kt(F.x+ct*bt,F.z+At*bt)-Kt(F.x-ct*bt,F.z-At*bt))/(2*bt),ge=jt=>qt*((jt.x-F.x)*ct+(jt.z-F.z)*At),ye=Kt(i.position.x,i.position.z)+(Nt?.2:0);i.position.y+=F.altitude+ge(i.position),i.position.y=Math.max(ye+.9,i.position.y),Nt&&(i.position.y=Math.min(ye+4.12,i.position.y)),dt.y+=F.altitude+ge(dt),i.position.y+=F.lift*(h===1?1:.55),dt.y+=F.lift*.5,T>1e-4&&(i.position.y+=T*Math.sin((g-E)*82),i.position.x+=T*.6*Math.cos((g-E)*69),T*=Math.exp(-q*10)),i.lookAt(dt),R(F.x,F.z,g),_t(F.x,F.z,g);let Jt=ut(F.x,F.z,g);Tt(F.x,F.z,g),W(i,F,t),nt(F.x,F.z),N(F.x,F.z),Ft.update(F.x,F.z,1),C&&A?.update(F,H,L.cars,Jt,V,Nt,h,F.v>0?gt("KeyS"):gt("KeyW"),gt("Space"),q,pt,g);for(let jt of[Ft])for(let Ie of jt.children){let se=Ie.geometry;if(!se)continue;se.boundingSphere||se.computeBoundingSphere();let cn=se.boundingSphere.center;Ie.visible=Math.hypot(cn.x+Ie.position.x-F.x,cn.z+Ie.position.z-F.z)<se.boundingSphere.radius+(jt===Ft?(s?465:340)+Math.min(500,Math.max(0,(F.altitude-20)*3)):s?198:140)}(g-M>1/30||g===0)&&(p.update(x,g),M=g),t.render(e,i)}function Bt(q){let F=ce((q-m)*.001,0,.22);if(m=q,!c){F>.052&&r>=0&&o>.6?++r>7&&(o=Math.max(.58,o*.79),r=0,z()):r>0&&r--,g+=F;let Yt=Math.ceil(F*75);for(let Nt=0;Nt<Yt;Nt++)ee(F/Yt);zt(F)}requestAnimationFrame(Bt)}await mr("Starting engine\u2026"),zt(0),Pt("cover").hidden=!0,m=performance.now(),requestAnimationFrame(Bt)}VM().catch(n=>{console.error(n),Pt("load").textContent=n.message.includes("WebGL")?"This game requires WebGL 2. Enable hardware acceleration to drive.":n.message});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
