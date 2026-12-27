// Music and effects made in code: writes mix.wav, music.wav and fx.wav. Keep cue times equal to the times in motion.js.
import {writeFileSync,readFileSync} from 'node:fs'
const D=JSON.parse(readFileSync('brief.json','utf8')).duration,fs=48000,n=Math.round(fs*D),{sin,exp,tanh,PI,min,max,sqrt}=Math,TAU=2*PI,bus=()=>[new Float64Array(n),new Float64Array(n)],music=bus(),fx=bus()
let sd=9;const R=()=>((sd=sd*16807%2147483647)/2147483647),hz=m=>440*2**((m-69)/12)
function put(b,t,d,g,p,f,echo=0){const L=Math.round(d*fs),v=Float64Array.from({length:L},(_,i)=>f(i/fs,i/L)*min(1,(L-i)/(fs*.012)));for(let k=0;k<=(echo?3:0);k++){const o=Math.round((t+k*.36)*fs),q=k?echo**k:1;for(let i=0;i<L;i++){const j=o+i;if(j>=0&&j<n){b[0][j]+=v[i]*g*q*sqrt((1-p)/2);b[1][j]+=v[i]*g*q*sqrt((1+p)/2)}}}}
const noise=(f,q=.8)=>{let l=0,b=0;return x=>{const F=2*sin(PI*min(.16,f(x)/fs)),h=R()*2-1-l-q*b;b+=F*h;l+=F*b;return b}}
export const kick=(t,g=1)=>put(music,t,.4,.9*g,0,x=>tanh(1.5*sin(TAU*(47*x+2.3*(1-exp(-x*55)))))*exp(-8.5*x)),hat=(t,g=1)=>{const z=noise(()=>7600,.5);put(music,t,.07,.12*g,.3,x=>z(x)*exp(-70*x))}
const key=(t,m,g=1,p=0)=>put(music,t,.8,.2*g,p,x=>{const a=TAU*hz(m)*x;return (sin(a)*exp(-5*x)+.35*sin(4*a)*exp(-24*x))*min(1,x/.0015)},.25),bass=(t,m,d)=>put(music,t,d,.4,0,x=>{const a=TAU*hz(m)*x;return tanh(1.3*(sin(a)+.3*sin(2*a)))*min(1,x/.005)*exp(-2.4*x)})
const whoosh=(t,d,g,a,b)=>{const z=noise(x=>a+(b-a)*sin(PI*min(1,x/d))**2,.55);put(fx,t,d,.7*g,0,(x,y)=>z(x)*sin(PI*y**1.3)**2)},pop=(t,f,g=1)=>put(fx,t,.16,.34*g,0,x=>sin(TAU*(f*x+f*.1*(1-exp(-40*x))))*exp(-24*x)*min(1,x/.002)),boom=(t,g=1)=>put(fx,t,1,.6*g,0,x=>tanh(1.4*sin(TAU*(38*x+3*(1-exp(-x*26)))))*exp(-4*x))
// 120 BPM
for(let t=0;t<D-.9;t+=.5){kick(t);hat(t+.25)}
;[[0,38],[1,35],[2,31],[3,38]].forEach(([t,m])=>{bass(t,m,.45);bass(t+.75,m+7,.2)})
;[[0,66],[.25,69],[.5,74],[1,71],[1.25,74],[1.75,69],[2,67],[2.25,71],[2.5,74],[3,74],[3.12,78],[3.25,81]].forEach(([t,m],i)=>key(t,m,1,.4*sin(i*2)))
// effects, one per visible move
whoosh(.05,.8,.9,250,1500);pop(.36,320);pop(.62,380);whoosh(2.55,.75,1,180,2100);boom(3,.7);pop(3.05,420)
const save=(f,...b)=>{const o=Buffer.alloc(44+n*4);o.write('RIFF',0);o.writeUInt32LE(36+n*4,4);o.write('WAVEfmt ',8);o.writeUInt32LE(16,16);o.writeUInt16LE(1,20);o.writeUInt16LE(2,22);o.writeUInt32LE(fs,24);o.writeUInt32LE(fs*4,28);o.writeUInt16LE(4,32);o.writeUInt16LE(16,34);o.write('data',36);o.writeUInt32LE(n*4,40);for(let i=0;i<n;i++)for(let k=0;k<2;k++)o.writeInt16LE(Math.round(27000*tanh(b.reduce((s,x)=>s+x[k][i],0)*.9)*min(1,(D-i/fs)/.4)),44+(i*2+k)*2);writeFileSync(f,o)}
// a real track instead of the music above: "music":"audio/music.mp3" in brief.json, "musicStart": seconds into the track. Keep this block when you write your own music.
const BR=JSON.parse(readFileSync('brief.json','utf8'));if(BR.music){const {spawnSync}=await import('node:child_process'),r=spawnSync(process.env.FFMPEG_PATH||'ffmpeg',['-v','error','-ss',String(BR.musicStart||0),'-i',BR.music,'-t',String(D),'-ac','2','-ar',String(fs),'-f','f32le','-'],{maxBuffer:1<<28}).stdout;if(!r?.length)throw Error(`music ${BR.music} is missing or shorter than musicStart`)
 const a=new Float32Array(r.buffer.slice(r.byteOffset,r.byteOffset+r.length)),m=a.length>>1;let s=0;for(const x of a)s+=x*x;const g=.075/sqrt(s/a.length+1e-9);for(let k=0;k<2;k++){music[k].fill(0);for(let i=0;i<min(m,n);i++)music[k][i]=a[2*i+k]*g*min(1,(min(m,n)-i)/(fs*1.5))}}
if(!BR.sfx)for(const b of fx)b.fill(0);else for(const b of fx)for(let i=0;i<n;i++)b[i]*=.79/* effects a little lower */ // effects are the user's job: "sfx":true in brief.json switches them on
save('music.wav',music);save('fx.wav',fx)
// voice: start times in brief.json, "voice":{"L1":0.45}; clips are audio/vo/L1.mp3 ... Music gets quieter under it. Keep this block when you write your own music.
const VO=JSON.parse(readFileSync('brief.json','utf8')).voice||{},voice=bus()
if(Object.keys(VO).length){const {spawnSync}=await import('node:child_process');for(const [k,t] of Object.entries(VO)){const r=spawnSync(process.env.FFMPEG_PATH||'ffmpeg',['-v','error','-i',`audio/vo/${k}.mp3`,'-ac','1','-ar',String(fs),'-f','f32le','-'],{maxBuffer:1<<28}).stdout;if(!r?.length)throw Error(`voice clip audio/vo/${k}.mp3 is missing`);const a=new Float32Array(r.buffer.slice(r.byteOffset,r.byteOffset+r.length)),o=Math.round(t*fs);for(let i=0;i<a.length;i++)if(o+i<n)voice[0][o+i]+=a[i]}
 let s=0,m=0,e=0;for(const x of voice[0])if(Math.abs(x)>.01){s+=x*x;m++}const g=.245/sqrt(s/max(1,m))/* the voice a bit louder: the user, 2026-12-26 */;for(let i=0;i<n;i++){const x=tanh(voice[0][i]*g*1.15)/1.05,q=Math.abs(x);voice[0][i]=voice[1][i]=x;e=q>e?e+(q-e)*.004:e*.99994;const d=1-.52*min(1,e*9);music[0][i]*=d;music[1][i]*=d}save('voice.wav',voice)}
save('mix.wav',music,fx,voice)
