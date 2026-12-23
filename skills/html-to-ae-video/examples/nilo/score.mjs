// Original score and effects for the Nilo film. Node only: node scripts/score.mjs  -> assets/mix.wav
// 125 BPM (one beat = 0.48 s), D major. Cue times match assets/motion.js.
import {writeFileSync} from 'node:fs'
const fs=48000,D=12.5,B=.48,{sin,cos,exp,tanh,PI,min,max,sqrt,abs}=Math,TAU=2*PI,n=fs*D
const music=[new Float64Array(n),new Float64Array(n)],fx=[new Float64Array(n),new Float64Array(n)]
let sd=90210;const R=()=>((sd=sd*16807%2147483647)/2147483647),hz=m=>440*2**((m-69)/12)
function put(bus,t,d,g,p,fn,echo=0){
 const L=Math.round(d*fs),i0=Math.round(t*fs),l=g*sqrt((1-p)/2),r=g*sqrt((1+p)/2),b=new Float64Array(L)
 for(let i=0;i<L;i++)b[i]=fn(i/fs,i/L)*min(1,(L-i)/(fs*.012))
 for(let k=0;k<=(echo?3:0);k++){const o=i0+Math.round(k*.36*fs),q=k?echo**k:1,[a,c]=k%2?[r,l]:[l,r];for(let i=0;i<L;i++){const j=o+i;if(j>=0&&j<n){bus[0][j]+=b[i]*a*q;bus[1][j]+=b[i]*c*q}}}
}
// state-variable bandpass on noise, centre may move
function noise(f,q=.8){let lo=0,ba=0;return x=>{const F=2*sin(PI*min(.16,f(x)/fs)),hi=(R()*2-1)-lo-q*ba;ba+=F*hi;lo+=F*ba;return ba}}
const kick=(t,g=1)=>put(music,t,.42,.95*g,0,x=>tanh(1.5*sin(TAU*(47*x+2.3*(1-exp(-x*55)))))*exp(-8.5*x)+.25*exp(-900*x))
const clap=(t,g=1)=>{const z=noise(()=>1900,.7);put(music,t,.2,.34*g,.1,x=>z(x)*(exp(-x*26)+.8*exp(-abs(x-.012)*300)))}
const hat=(t,g,p)=>{const z=noise(()=>7600,.5);put(music,t,.07,.13*g,p,x=>z(x)*exp(-70*x))}
const bass=(t,m,d,g=1)=>put(music,t,d,.40*g,0,x=>{const a=TAU*hz(m)*x;return tanh(1.3*(sin(a+.7*sin(2*a)*exp(-14*x))+.3*sin(2*a)))*min(1,x/.005)*exp(-2.2*x)})
const marimba=(t,m,g=1,p=0,e=.25)=>put(music,t,.7,.21*g,p,x=>{const a=TAU*hz(m)*x;return (sin(a)*exp(-6*x)+.35*sin(4*a)*exp(-24*x)+.12*sin(9.2*a)*exp(-60*x))*min(1,x/.0015)},e)
const stab=(t,ms,g=1,d=.3)=>ms.forEach((m,i)=>put(music,t+i*.004,d+.15,.075*g,(i/(ms.length-1)-.5)*1.1,x=>{const a=TAU*hz(m)*x;return (sin(a+1.4*exp(-9*x)*sin(a))+.25*sin(2*a))*min(1,x/.004)*exp(-x*3/d)}))
const pad=(t,ms,d,g=1)=>ms.forEach((m,i)=>[-1,1].forEach(sg=>put(music,t,d,.036*g,sg*.7,(x,y)=>{const f=hz(m+sg*.06);return (sin(TAU*f*x)+.3*sin(TAU*2*f*x+i)+.12*sin(TAU*3*f*x))*min(1,x/.25)*min(1,(1-y)/.25)*(1-.45*exp(-((x+t)%B)*9))})))
const whoosh=(t,d,g,lo,hi,p0=-.6,p1=.6)=>{for(const side of [0,1]){const z=noise(x=>lo+(hi-lo)*sin(PI*min(1,x/d))**2,.55);const L=[fx[0],fx[1]];const bus=side?[new Float64Array(0),L[1]]:[L[0],new Float64Array(0)];
 put({0:bus[0],1:bus[1]},t,d,.62*g,0,(x,y)=>z(x)*sin(PI*y**1.3)**2*(side?.5+.5*(p0+(p1-p0)*y):.5-.5*(p0+(p1-p0)*y)))}}
const tick=(t,g,f=1300,p=0)=>put(fx,t,.05,.24*g,p,x=>(sin(TAU*f*x)*exp(-120*x)+.4*sin(TAU*f*2.7*x)*exp(-260*x)))
const click=(t,g=1)=>{const z=noise(()=>2600,.8);put(fx,t,.06,.55*g,.05,x=>z(x)*exp(-190*x)+.5*sin(TAU*620*x)*exp(-110*x));put(fx,t+.055,.05,.3*g,.05,x=>sin(TAU*930*x)*exp(-130*x))}
const pop=(t,f,g=1,p=0)=>put(fx,t,.16,.34*g,p,x=>sin(TAU*(f*x+f*.035*(1-exp(-40*x))*3))*exp(-24*x)*min(1,x/.002))
const bell=(t,m,g=1,p=0)=>put(fx,t,1.5,.15*g,p,x=>{const a=TAU*hz(m)*x;return (sin(a+.8*exp(-8*x)*sin(3.5*a))+.2*sin(2*a))*exp(-3.6*x)*min(1,x/.002)},.25)
const boom=(t,g=1)=>put(fx,t,1.1,.62*g,0,x=>tanh(1.4*sin(TAU*(38*x+3*(1-exp(-x*26)))))*exp(-4*x))

// harmony: Dmaj9 | Bm7 | Gmaj7 | Em9 | Asus | Dmaj9 | Gmaj7 | D
const H=[[0,38,[62,66,69,73]],[1.92,35,[62,66,69,71]],[3.84,31,[59,62,66,69]],[4.8,40,[62,67,71,74]],[6.72,33,[62,64,69,74]],[8.64,38,[62,66,69,76]],[10.56,31,[59,66,69,74]]]
const at=t=>H.filter(h=>h[0]<=t+.001).pop()
for(const [t,b,ms] of H){const next=H[H.findIndex(h=>h[0]===t)+1]?.[0]??11.04;pad(t,ms,next-t+.12,t===3.84?.6:1)}
const rest=t=>t>4.0&&t<4.79||t>8.17&&t<8.63||t>10.09&&t<10.55
for(let i=0;i<23;i++){const t=i*B;if(rest(t))continue;kick(t,i%2?.82:1);if(i%2&&t>1.4)clap(t,.9);hat(t+B/2,.9,.3);hat(t+B*.75,.4,-.35);hat(t+B*.25,.3,-.2)}
for(let i=0;i<23*4;i++){const t=i*B/4,[,b,ms]=at(t),k=i%16;if(rest(t)||t>10.95)continue
 if([0,3,6,8,11,14].includes(k))bass(t,b+(k===6||k===14?12:k===11?7:0),k===0||k===8?.34:.2,k%8?.8:1)
 if([2,5,10,13].includes(k)&&t>.9)stab(t,ms,k===13?.7:1,.2)}
const mel=[[.96,78],[1.2,81],[1.56,85],[1.92,83],[2.28,81],[2.64,78],[2.88,74],[3.12,76],[3.36,78],[3.72,81],[4.8,79],[5.04,83],[5.28,86],[5.52,88],[5.88,86],[6.24,83],[6.72,81],[8.64,81],[8.88,85],[9.12,86],[9.48,90],[9.72,88],[9.96,85]]
mel.forEach(([t,m],i)=>marimba(t,m,1,.35*sin(i*2)))
for(let i=0;i<12;i++)marimba(6.72+i*.12,[69,74,76,81,74,76,81,86,76,81,86,88][i],.55+.03*i,.5*cos(i*2),0)
// ending
kick(11.04,1.05);bass(11.04,26,1.3,1.1);pad(11.0,[62,66,69,73,76],1.45,1.5);[62,69,74,78,81,86].forEach((m,i)=>marimba(11.04+i*.06,m,.95,-.5+i*.2,.35))

// effects
for(let i=0;i<20;i++)tick(.03+.8*(i/19)**1.9,.55,900+i*38,.3*sin(i))
whoosh(.12,.95,.8,250,1500,.5,-.2);[0,1,2,3,4,5,6,7,8].forEach(i=>pop(.8+i*.055,300+i*34,.33,.6*cos(i)));pop(.97,240,.6)
whoosh(2.16,.8,.95,300,2100,.5,-.6);[2.68,2.79,2.90].forEach((t,i)=>pop(t,360+i*70,.5,-.2));pop(3.0,280,.5)
click(3.36,.9);whoosh(3.46,.78,.42,300,1200,-.2,.4);click(4.32,1.35);pop(4.36,520,.8,.2);whoosh(4.34,.7,1.05,180,1700,.5,-.1)
boom(4.8,.7);[74,81,86].forEach((m,i)=>bell(4.8+i*.09,m,1,-.3+.3*i))
;[[5.04,-.6],[5.28,.6],[5.52,-.5]].forEach(([t,p],i)=>{whoosh(t-.34,.38,.5,700,2600,p*1.4,p);pop(t+.02,430+i*90,.85,p);bell(t+.1,83+[0,3,5][i],.45,p)})
whoosh(5.92,.85,1,1500,260,0,0)
for(let i=0;i<62;i++){const q=i/61,t=6.46+1.7*(.35*q+.65*q**.86);tick(min(t,8.15),.34+.2*q,760+1150*q,.75*sin(i*2.4));if(i%8===0)pop(t,330+q*420,.3,.5*cos(i))}
boom(8.16,.75);bell(8.16,86,1.1);bell(8.25,90,.8,.2);whoosh(8.44,.6,.95,200,1900,-.1,.1)
boom(8.64,.6);whoosh(8.8,1.0,.8,500,2600,-.8,.8);whoosh(9.0,.95,.5,800,3200,-.7,.5);pop(9.3,340,.7,.4)
whoosh(10.02,.86,1.2,160,2400,.2,-.2);boom(10.8,.55);whoosh(10.92,.44,.5,500,1500,-.1,.5);pop(11.3,300,.9,.3);bell(11.3,93,.4,.3);tick(12.0,.4,1500,.3);tick(12.09,.3,1250,.3)

const buf=Buffer.alloc(44+n*4);buf.write('RIFF',0);buf.writeUInt32LE(36+n*4,4);buf.write('WAVEfmt ',8);buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(2,22);buf.writeUInt32LE(fs,24);buf.writeUInt32LE(fs*4,28);buf.writeUInt16LE(4,32);buf.writeUInt16LE(16,34);buf.write('data',36);buf.writeUInt32LE(n*4,40)
const G=Number(process.argv[2]||1)
for(let i=0;i<n;i++)for(let k=0;k<2;k++){const x=i/fs,e=min(1,x/.003,(D-x)/.45);buf.writeInt16LE(Math.round(27000*tanh(G*(music[k][i]*.9+fx[k][i]*.95))*e),44+(i*2+k)*2)}
writeFileSync(new URL('../assets/mix.wav',import.meta.url),buf)
