// Original music and effects made in code, with the voice clips on top. 120 BPM, C major. Writes mix.wav, music.wav, fx.wav, voice.wav
import {writeFileSync,readFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
const D=JSON.parse(readFileSync('brief.json','utf8')).duration,fs=48000,n=Math.round(fs*D),{sin,cos,exp,tanh,PI,min,max,sqrt,abs,round,floor}=Math,TAU=2*PI,bus=()=>[new Float32Array(n),new Float32Array(n)],mus=bus(),drm=bus(),fx=bus(),vo=new Float32Array(n)
let sd=41;const R=()=>(sd=sd*16807%2147483647)/2147483647*2-1,hz=m=>440*2**((m-69)/12)
function put(b,t,d,g,p,f,echo=0,gap=.375){const L=round(d*fs),v=new Float32Array(L);for(let i=0;i<L;i++)v[i]=f(i/fs,i/L)*min(1,(L-i)/(fs*.012));for(let k=0;k<=(echo?3:0);k++){const o=round((t+k*gap)*fs),q=(k?echo**k:1)*g,pp=k%2?-p:p,l=q*sqrt((1-pp)/2),r=q*sqrt((1+pp)/2);for(let i=0;i<L;i++){const j=o+i;if(j>=0&&j<n){b[0][j]+=v[i]*l;b[1][j]+=v[i]*r}}}}
const bp=(f,q=.8)=>{let l=0,b=0;return x=>{const F=2*sin(PI*min(.16,f(x)/fs)),h=R()-l-q*b;b+=F*h;l+=F*b;return b}}
// ---- voice ----
for(const [k,t] of Object.entries({L1:.45,L3:3.1,L4:5.35,L5:7.3,L6:9.35,L7:11.35,L11:15.3})){const r=spawnSync('ffmpeg',['-v','error','-i',`vo/${k}.mp3`,'-ac','1','-ar',String(fs),'-f','f32le','-'],{maxBuffer:1<<28}).stdout,a=new Float32Array(r.buffer.slice(r.byteOffset,r.byteOffset+r.length)),o=round(t*fs);for(let i=0;i<a.length;i++)if(o+i<n)vo[o+i]+=a[i]}
let s2=0,m2=0;for(const v of vo)if(abs(v)>.01){s2+=v*v;m2++}const vg=.17/sqrt(s2/m2);for(let i=0;i<n;i++)vo[i]=tanh(vo[i]*vg*1.15)/1.05
const duck=new Float32Array(n);{let e=0;for(let i=0;i<n;i++){const v=abs(vo[i]);e=v>e?e+(v-e)*.004:e*.99994;duck[i]=1-.52*min(1,e*9)}}
// ---- drums ----
const kick=(t,g=1)=>put(drm,t,.36,.85*g,0,x=>tanh(1.6*sin(TAU*(46*x+2.5*(1-exp(-x*50)))))*exp(-8.8*x)),clap=(t,g=1)=>{const z=bp(()=>1700,.6),w=bp(()=>3400,.7);put(drm,t,.24,.36*g,.06,x=>(z(x)+.6*w(x))*(exp(-x*20)+.8*exp(-abs(x-.012)*280)))},hat=(t,g=1,o=0)=>{const z=bp(()=>8600,.45);put(drm,t,o?.18:.06,.15*g,.25,x=>z(x)*exp(-(o?18:80)*x))}
for(let t=3;t<17;t+=.5){if(t>=10.5&&t<11||t>=14&&t<14.5)continue;kick(t);hat(t+.25,.9,1);hat(t+.125,.35);hat(t+.375,.45);if(round(t*2)%2)clap(t,.85)}
for(let t=1;t<3;t+=.5)hat(t+.25,.5);for(const a of [2.5,10.5,14])for(let i=0;i<4;i++)clap(a+i*.125,.18+.12*i)
// ---- harmony: C | G | Am | F, one bar each ----
const CH=[[36,[60,64,67,71]],[31,[59,62,67,69]],[33,[60,64,69,71]],[29,[60,65,69,72]]],ch=t=>CH[floor((t+.001)/2)%4]
for(let t=0;t<17;t+=2){const [b,ms]=ch(t);ms.forEach((m,i)=>put(mus,t,2.05,.052,(i-1.5)*.5,(x,y)=>{const a=TAU*hz(m)*x;return (sin(a+.5*sin(a*1.003+i))+.3*sin(2*a)+.14*sin(3*a))*min(1,x/.1)*min(1,(1-y)/.1)}))
 if(t>=2)for(const [o,k,d] of [[0,0,.3],[.375,0,.14],[.75,12,.16],[1,0,.26],[1.375,7,.16],[1.75,12,.16]])if(t+o>=3)put(mus,t+o,d+.1,.30,0,x=>{const a=TAU*hz(b+k)*x;return tanh(1.4*(sin(a)+.35*sin(2*a)))*min(1,x/.004)*exp(-3.2*x)})
 const arp=[0,2,1,3,2,0,3,1];for(let k=0;k<16;k++){const m=ms[arp[k%8]]+12;put(mus,t+k*.125,.3,.066*(k%4?.7:1)*(t<2?.55:1),.7*sin(k*1.7),x=>{const a=TAU*hz(m)*x;return (sin(a+1.2*exp(-18*x)*sin(2*a)))*exp(-11*x)*min(1,x/.002)},.32)}}
;[[3,76],[3.5,79],[4,83],[4.75,79],[7,72],[7.5,76],[8,81],[8.5,79],[11,77],[11.5,81],[12,84],[13,83],[14.5,79],[15,84],[15.5,88],[16,91],[16.5,88]].forEach(([t,m],i)=>put(mus,t,.7,.085,.3*sin(i*2),x=>{const a=TAU*hz(m)*x;return (sin(a+1.1*exp(-7*x)*sin(2*a))+.2*sin(2*a))*exp(-4.4*x)*min(1,x/.003)},.35))
;[[36,-.1],[48,.1],[60,-.5],[64,.5],[67,-.2],[72,.3],[76,0]].forEach(([m,p])=>put(mus,17.2,2.4,m<50?.2:.075,p,x=>{const a=TAU*hz(m)*x;return (sin(a)+.25*sin(2*a))*exp(-1.5*x)*min(1,x/.006)}))
// ---- effects: one for every move that can be seen ----
const whoosh=(t,d,g,a,b,p0=-.5,p1=.5)=>{for(const s of [0,1]){const z=bp(x=>a+(b-a)*sin(PI*min(1,x/d))**2,.5),L=round(d*fs);for(let i=0;i<L;i++){const y=i/L,j=round(t*fs)+i;if(j<0||j>=n)continue;const p=p0+(p1-p0)*y;fx[s][j]+=.55*g*z(i/fs)*sin(PI*y**1.3)**2*(s?.5+.5*p:.5-.5*p)}}},boom=(t,g=1)=>put(fx,t,1.1,.6*g,0,x=>tanh(1.4*sin(TAU*(36*x+3.2*(1-exp(-x*24)))))*exp(-3.8*x)),tick=(t,g=1,f=1500,p=0)=>put(fx,t,.045,.2*g,p,x=>sin(TAU*f*x)*exp(-130*x)),pop=(t,f,g=1,p=0)=>put(fx,t,.17,.32*g,p,x=>sin(TAU*(f*x+f*.09*(1-exp(-40*x))))*exp(-23*x)*min(1,x/.002)),bell=(t,m,g=1,p=0)=>put(fx,t,1.3,.13*g,p,x=>{const a=TAU*hz(m)*x;return (sin(a+.9*exp(-9*x)*sin(3.5*a))+.2*sin(2*a))*exp(-3.8*x)*min(1,x/.002)},.28)
const key=(t,i)=>{const z=bp(()=>2300+500*(i%3),.7);put(fx,t,.05,.34,.2*sin(i),x=>z(x)*exp(-190*x)+.35*sin(TAU*(520+40*(i%4))*x)*exp(-120*x))}
boom(0,.8);whoosh(.05,1.1,.8,260,1500);[1.02,1.15,1.28,1.41].forEach((t,i)=>pop(t+.05,330+i*50,.8,[-.6,.6,-.5,.5][i]))
for(const [a,p] of [[2.68,-.6],[4.88,.4],[6.70,-.4],[8.74,.5],[10.82,.6]]){whoosh(a,.74,.95,260,2300,p,-p);boom(a+.5,.42)}
for(let i=0;i<27;i++)key(3.5+i*1.32/27,i);[5.64,5.78,5.92,6.06,6.2].forEach((t,i)=>tick(t,.55,900+i*110));bell(6.36,84,.6)
bell(7.2,79,.7);pop(9.2,360,.8,-.5);pop(10.05,470,1,.4);bell(10.08,83,.6,.4);put(fx,11.6,.4,.4,-.3,x=>tanh(2*sin(TAU*(84*x+3*(1-exp(-x*30)))))*exp(-10*x));whoosh(12.36,.8,.55,300,1600,.8,0)
;[12.86,12.95,13.04].forEach((t,i)=>tick(t,.9,1300+i*300));bell(13.06,88,.8);whoosh(13.82,.95,1.15,240,2600,0,0);boom(14.5,.95)
;[14.74,14.83,14.92,15.01].forEach((t,i)=>pop(t+.05,360+i*60,.7,[-.6,.6,-.5,.5][i]));[15.7,15.87,16.04,16.21].forEach((t,i)=>{tick(t,.8,1100+i*160,[-.6,.6,-.5,.5][i]);bell(t,[79,83,84,88][i],.45,[-.6,.6,-.5,.5][i])})
whoosh(16.62,.62,1.25,300,3600,0,0);boom(17.14,1.1);[72,76,79,84,88].forEach((m,i)=>bell(17.2+i*.06,m,1,-.4+i*.2));for(let i=0;i<14;i++)tick(17.2+i*.05,.35,1500+130*(i*5%9),.8*sin(i*2));pop(18.1,420,.8)
// ---- mix ----
const end=i=>min(1,(D-i/fs)/.7),GAIN=Number(process.env.GAIN||1)
const save=(f,...b)=>{const o=Buffer.alloc(44+n*4);o.write('RIFF',0);o.writeUInt32LE(36+n*4,4);o.write('WAVEfmt ',8);o.writeUInt32LE(16,16);o.writeUInt16LE(1,20);o.writeUInt16LE(2,22);o.writeUInt32LE(fs,24);o.writeUInt32LE(fs*4,28);o.writeUInt16LE(4,32);o.writeUInt16LE(16,34);o.write('data',36);o.writeUInt32LE(n*4,40);for(let i=0;i<n;i++)for(let k=0;k<2;k++){let v=0;for(const [x,g,d] of b)v+=(x.length===2?x[k][i]:x[i])*g*(d?duck[i]:1);o.writeInt16LE(round(22500*tanh(v*GAIN)*end(i)),44+(i*2+k)*2)}writeFileSync(f,o)}
save('mix.wav',[mus,.95,1],[drm,.42,1],[fx,.6,1],[vo,1.25]);save('music.wav',[mus,.95],[drm,.42]);save('fx.wav',[fx,.6]);save('voice.wav',[vo,1.25])
