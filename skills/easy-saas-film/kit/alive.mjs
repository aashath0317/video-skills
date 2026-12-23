// node alive.mjs film.mp4 [film-info.json]   how much of the picture moves, whole film and per scene (the first thing that makes a film look cheap or rich)
import{spawnSync}from"node:child_process";import fs from"node:fs";
const[v,inf]=process.argv.slice(2),W=240,H=135,Z=W*H*3,b=spawnSync("ffmpeg",["-v","error","-i",v,"-vf",`fps=25,scale=${W}:${H},format=rgb24`,"-f","rawvideo","-"],{maxBuffer:2**31-1}).stdout,N=Math.floor(b.length/Z),A=[];
for(let n=1;n<N;n++){let c=0;for(let k=0,p=n*Z,q=p-Z;k<Z;k+=3)if(Math.abs(b[p+k]-b[q+k])>12||Math.abs(b[p+k+1]-b[q+k+1])>12||Math.abs(b[p+k+2]-b[q+k+2])>12)c++;A.push(c/(W*H)*100)}
const med=x=>{x=[...x].sort((a,b)=>a-b);return x.length?x[x.length>>1]:0},m=med(A),still=A.filter(x=>x<.1).length/A.length*100;let bad=0;const say=(ok,t)=>{bad+=!ok;console.log((ok?"ok    ":"LOOK  ")+t)};
say(m>=1,`picture moving in a typical frame: ${m.toFixed(1)} % (1 or more; the approved sample has 1.2, reference videos about 3.7)`);say(still<20,`frames where almost nothing moves: ${still.toFixed(0)} % (under 20; the sample has 19)`);
if(inf){const S=JSON.parse(fs.readFileSync(inf,"utf8")).scenes;for(const s of S){const x=A.slice(s.from,Math.max(s.from+1,s.to-1)),y=med(x),end=s===S.at(-1);say(end||y>=.3,`  ${s.id}: ${y.toFixed(1)} %${end?" (end card, may rest)":""}`)}}
console.log(bad?`${bad} to look at: make the main object larger, let it do real work, or shorten the scene. Do not add decoration.`:"alive");
