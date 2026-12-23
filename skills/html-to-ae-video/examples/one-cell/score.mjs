// Music in code, 120 beats a minute, D major. Voice clips from audio/vo when brief.json has "voice": {"L1": 0.35}. Effects only with "sfx": true and the files in audio/sfx.
import {writeFileSync,readFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
const B=JSON.parse(readFileSync('brief.json','utf8')),D=B.duration,fs=48000,n=Math.round(fs*D),{sin,exp,tanh,PI,min,max,sqrt,abs,round,floor}=Math,TAU=2*PI,bus=()=>[new Float32Array(n),new Float32Array(n)],mus=bus(),drm=bus(),fx=bus(),vo=new Float32Array(n)
let sd=41;const R=()=>(sd=sd*16807%2147483647)/2147483647*2-1,hz=m=>440*2**((m-69)/12),bt=.5,T0=.1
function put(b,t,d,g,p,f,echo=0,gap=.375){const L=round(d*fs),v=new Float32Array(L);for(let i=0;i<L;i++)v[i]=f(i/fs,i/L)*min(1,(L-i)/(fs*.012));for(let k=0;k<=(echo?3:0);k++){const o=round((t+k*gap)*fs),q=(k?echo**k:1)*g,pp=k%2?-p:p,l=q*sqrt((1-pp)/2),r=q*sqrt((1+pp)/2);for(let i=0;i<L;i++){const j=o+i;if(j>=0&&j<n){b[0][j]+=v[i]*l;b[1][j]+=v[i]*r}}}}
const bp=(f,q=.8)=>{let l=0,b=0;return x=>{const F=2*sin(PI*min(.16,f(x)/fs)),h=R()-l-q*b;b+=F*h;l+=F*b;return b}}
const load=f=>{const r=spawnSync(process.env.FFMPEG_PATH||'ffmpeg',['-v','error','-i',f,'-ac','1','-ar',String(fs),'-f','f32le','-'],{maxBuffer:1<<28}).stdout;if(!r?.length)throw Error('missing '+f);return new Float32Array(r.buffer.slice(r.byteOffset,r.byteOffset+r.length))}
// ---- voice ----
for(const [k,t] of Object.entries(B.voice||{})){const a=load(`audio/vo/${k}.mp3`),o=round(t*fs);let s=0,m=0;for(const v of a)if(abs(v)>.01){s+=v*v;m++}const g=.19/sqrt(s/m);for(let i=0;i<a.length;i++)if(o+i<n)vo[o+i]+=tanh(a[i]*g*1.1)}
const duck=new Float32Array(n);{let e=0;for(let i=0;i<n;i++){const v=abs(vo[i]);e=v>e?e+(v-e)*.004:e*.99994;duck[i]=1-.5*min(1,e*8)}}
// ---- drums: in with the prompt (3.1), full from the formula (7.1), quiet in the sky (14.1), back for the logo (16.6) ----
const kick=(t,g=1)=>put(drm,t,.3,.85*g,0,x=>tanh(1.6*sin(TAU*(48*x+2.2*(1-exp(-x*48)))))*exp(-10*x)),snap=(t,g=1)=>{const z=bp(()=>2100,.5);put(drm,t,.16,.42*g,.08,x=>z(x)*(exp(-x*30)+.6*exp(-abs(x-.014)*260)))},shake=(t,g=1)=>{const z=bp(()=>7200,.5);put(drm,t,.07,.13*g,-.25,x=>z(x)*min(1,x/.012)*exp(-45*x))}
for(let i=0;i<40;i++){const t=T0+i*bt;if(t>19.4)break;const sky=t>13.9&&t<16.4,on=t>2.9&&!sky,full=t>6.9&&!sky;if(on)kick(t);if(full&&i%2)snap(t,.9);if(on&&full&&i%4===3)kick(t+.375,.55);if(t>1)for(let k=0;k<4;k++)shake(t+k*bt/4,(k===2?1:.45)*(sky?.55:1))}
// ---- harmony: D, B minor, G, A ----
const CH=[[38,[62,66,69,73]],[35,[62,66,69,71]],[31,[62,67,71,74]],[33,[61,64,69,74]]]
const pad=(t,d,ms,g)=>ms.forEach((m,i)=>put(mus,t,d,g,(i-1.5)*.5,(x,y)=>{const a=TAU*hz(m)*x;return (sin(a+.5*sin(a*1.002+i))+.22*sin(2*a))*min(1,x/.1)*min(1,(1-y)/.1)}))
const bar=(t,m,g,p,e=.3)=>put(mus,t,.5,g,p,x=>{const a=TAU*hz(m)*x;return (sin(a)*exp(-7*x)+.45*sin(3.93*a)*exp(-26*x)+.12*sin(9.2*a)*exp(-60*x))*min(1,x/.0015)},e)
for(let k=0;k<10;k++){const t=T0+k*2;if(t>19.5)break;const [b,ms]=CH[k%4],sky=t>13.9&&t<16,q=t>2;pad(t,min(2.05,D-t),ms,sky?.062:.043)
 const low=[[0,0,.3],[.75,0,.16],[1,12,.16],[1.25,7,.16],[1.75,7,.16]];if(q)for(const [o,e,d] of low)if(!(t+o>13.95&&t+o<16.5)&&t+o<19.5)put(mus,t+o,d+.12,.3,0,x=>{const a=TAU*hz(b+e)*x;return tanh(1.4*(sin(a)+.35*sin(2*a)))*min(1,x/.004)*exp(-3.6*x)});if(!q||sky)put(mus,t,2,.14,0,(x,y)=>sin(TAU*hz(b)*x)*min(1,x/.2)*min(1,(1-y)/.1))
 const A=[0,2,3,1,2,0,3,2];for(let i=0;i<(q?16:8);i++){const s=q?bt/4:bt/2;if(t+i*s<19.6)bar(t+i*s,ms[A[i%8]]+12,(q?.05:.065)*(i%4?.72:1),.7*sin(i*1.9))}}
;[[.1,81],[.6,78],[1.1,81],[1.6,85],[3.1,86],[3.6,85],[4.1,81],[5.1,83],[5.35,86],[5.6,90],[6.1,86],[7.1,81],[7.35,83],[7.6,86],[8.6,90],[8.85,88],[9.6,86],[9.85,88],[10.1,90],[10.35,93],[11.6,90],[12.1,86],[12.6,88],[12.85,90],[13.1,93],[14.1,86],[14.6,90],[15.1,93],[15.6,90],[16.6,86],[16.85,90],[17.1,93],[17.6,90],[18.1,88],[18.35,90],[18.6,93],[19.1,98]].forEach(([t,m],i)=>bar(t,m,.12,.35*sin(i*2),.36))
;[[38,0],[50,.1],[62,-.5],[66,.5],[69,-.2],[74,.3]].forEach(([m,p])=>put(mus,19.6,1.2,m<52?.2:.075,p,x=>{const a=TAU*hz(m)*x;return (sin(a)+.2*sin(2*a))*exp(-1.6*x)*min(1,x/.006)}))
// ---- effects (ElevenLabs files): sfx(kind, time, loudness, speed, pan). The hit of the sound falls on the time. ----
const SF={},peak={};if(B.sfx)for(const k of ['whoosh','pop','click','impact','tick']){const a=load(`audio/sfx/${k}.wav`);let m=0,j=0;a.forEach((v,i)=>{if(abs(v)>m){m=abs(v);j=i}});SF[k]=a.map(v=>v/m);peak[k]=j}
const CUES=[],sfx=(k,t,g=1,sp=1,p=0)=>{if(!B.sfx)return;CUES.push([t,k,g]);const a=SF[k],L=floor(a.length/sp),o=round(t*fs-peak[k]/sp),l=sqrt((1-p)/2),r=sqrt((1+p)/2);for(let i=0;i<L-1;i++){const j=o+i;if(j<0||j>=n)continue;const x=i*sp,q=floor(x),v=(a[q]*(1-x+q)+(a[q+1]||0)*(x-q))*g;fx[0][j]+=v*l;fx[1][j]+=v*r}}
sfx('whoosh',.38,.42,.9);sfx('pop',.6,.3,.85);sfx('whoosh',1.55,.34,1.25)
for(const [t,g,s] of [[2.83,.6,1],[5.09,.55,1.05],[7.02,.6,.95],[8.57,.5,1.15],[9.6,.6,1],[11.68,.5,1.2],[14.0,.62,.85],[16.6,.62,.95]])sfx('whoosh',t,g,s)
sfx('pop',3.4,.3,1.25,-.5);for(let i=0;i<12;i++)sfx('tick',3.22+i*.117,.15,.95+.07*(i%3),-.3+i*.05)
for(let i=0;i<8;i++)sfx('pop',5.36+i*.092,.2,.85+i*.06,i%2?.5:-.5)
for(let i=0;i<6;i++)sfx('tick',7.14+i*.09,.16,1.05);for(let i=0;i<6;i++)sfx('pop',8.08+i*.055,.22,.9+i*.08,[-.6,0,.6,.6,0,-.6][i]);sfx('impact',8.7,.4,1.1)
for(let i=0;i<6;i++)sfx('pop',10.08+i*.075,.27,.8+i*.09,-.5+i*.2);sfx('impact',10.3,.18,1.6)
for(let i=0;i<6;i++)sfx('tick',11.74+i*.055,.15,.9+i*.05,.3);[[12.3,-.1],[12.6,.6],[12.95,.3]].forEach(([t,p],i)=>sfx('click',t,.44,1+i*.06,p));sfx('tick',13.3,.26,1.2,.6)
sfx('pop',14.5,.26,.9,.5);sfx('impact',15.02,.34,1.5,.4);sfx('pop',15.5,.34,1.1,.1);sfx('click',15.86,.26,1.1)
sfx('impact',17.02,.55,.95);sfx('pop',17.24,.24,1.2);sfx('pop',17.98,.36,.95);for(let i=0;i<10;i++)sfx('tick',18.08+i*.12,.15,1+.05*(i%3));sfx('click',19.36,.34)
if(B.sfx)writeFileSync('audio/cues.json',JSON.stringify(CUES.sort((a,b)=>a[0]-b[0])))
// ---- mix ----
const end=i=>min(1,(D-i/fs)/.5)
const save=(f,...b)=>{const o=Buffer.alloc(44+n*4);o.write('RIFF',0);o.writeUInt32LE(36+n*4,4);o.write('WAVEfmt ',8);o.writeUInt32LE(16,16);o.writeUInt16LE(1,20);o.writeUInt16LE(2,22);o.writeUInt32LE(fs,24);o.writeUInt32LE(fs*4,28);o.writeUInt16LE(4,32);o.writeUInt16LE(16,34);o.write('data',36);o.writeUInt32LE(n*4,40);for(let i=0;i<n;i++)for(let k=0;k<2;k++){let v=0;for(const [x,g,d] of b)v+=(x.length===2?x[k][i]:x[i])*g*(d?duck[i]:1);o.writeInt16LE(round(23000*tanh(v)*end(i)),44+(i*2+k)*2)}writeFileSync(f,o)}
save('mix.wav',[mus,.85,1],[drm,.4,1],[fx,.56],[vo,1.04]);save('music.wav',[mus,.85],[drm,.4]);save('fx.wav',[fx,.56]);save('voice.wav',[vo,1.04])
