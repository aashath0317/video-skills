// node check.mjs film.html FRAMES_DIR [--info info.json]   automatic checks on a rendered film (needs ffmpeg and Chrome)
import{spawnSync,execFileSync}from"node:child_process";import fs from"node:fs";import path from"node:path";import{fileURLToPath}from"node:url";
const[film,dir]=process.argv.slice(2),here=path.dirname(fileURLToPath(import.meta.url)),i=process.argv.indexOf("--info"),infoF=i>0?process.argv[i+1]:path.join(dir,"..","film-info.json");
execFileSync("node",[path.join(here,"render.mjs"),film,dir,"--probe",infoF],{stdio:"inherit"});const info=JSON.parse(fs.readFileSync(infoF,"utf8")),S=info.scenes,out=[];
const W=160,H=90,b=spawnSync("ffmpeg",["-v","error","-framerate","25","-i",path.join(dir,"%05d.jpg"),"-vf",`scale=${W}:${H}:flags=area`,"-f","rawvideo","-pix_fmt","gray","-"],{maxBuffer:1<<30}).stdout,N=b.length/(W*H),D=[0],D2=[0,0];const df=(a,c)=>{let s=0,m=0;for(let k=0;k<W*H;k++){const d=Math.abs(b[a*W*H+k]-b[c*W*H+k]);s+=d;if(d>m)m=d}return[s/(W*H),m]};
for(let n=1;n<N;n++)D.push(df(n,n-1));console.log(`${N} frames, ${(N/25).toFixed(1)} s, ${S.length} scenes, average ${(N/25/S.length).toFixed(1)} s`);
for(const s of S){const L=s.to-s.from;if(L<22)out.push(`scene ${s.id}: only ${L} frames long`);if(L>250)out.push(`scene ${s.id}: ${(L/25).toFixed(1)} s, long; is something always happening?`)}
let r=0;const last=S.at(-1);for(let n=1;n<=N;n++){if(n<N&&D[n][1]<=2)r++;else{if(r>=12){const a=n-r-1,sc=S.find(s=>a>=s.from&&a<s.to);if(sc!==last||r>75)out.push(`still for ${r} frames from f${a} (scene ${sc?.id})`)}r=0}}
for(let n=2;n<N-1;n++){const cut=S.some(s=>Math.abs(s.from-n)<=1);if(!cut&&D[n][0]>9&&D[n+1][0]>9&&df(n+1,n-1)[0]<3)out.push(`one-frame flash at f${n}`);if(!cut&&D[n][0]>22)out.push(`very fast move or jump inside a scene at f${n}: is it meant?`)}
for(const s of S.slice(1)){const c=s.from,a=(D[c-1]?.[0]||0)+(D[c-2]?.[0]||0),z=(D[c+1]?.[0]||0)+(D[c+2]?.[0]||0);if(a<.12)out.push(`cut at f${c} into ${s.id}: the scene before is standing still`);if(z<.12)out.push(`cut at f${c} into ${s.id}: it starts standing still`)}
for(const t of info.text||[])out.push(t);console.log(out.length?out.map(x=>"- "+x).join("\n"):"no problems found");
