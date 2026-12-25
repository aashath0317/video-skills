// node ae/cuts.mjs [2,5 | all] [folder]   the frames around the transitions of ae/transitions.json, from After Effects: one strip per cut, every 2nd frame. One after the other: they need much memory
import fs from"node:fs";import path from"node:path";import os from"node:os";import{part,run,RAW}from"./ae.mjs";import{AEP,MASTER,TR}from"./film.mjs";
const w=process.argv[2]||"all",out=process.argv[3]||"ae/cuts",L=w==="all"?TR:TR.filter(q=>w.split(",").map(Number).some(n=>n===q.to||n===q.f));if(!L.length)throw Error("no such transition in ae/transitions.json");
const T=fs.mkdtempSync(path.join(os.tmpdir(),"aecuts-")),src=path.join(T,"c.aep");fs.copyFileSync(AEP,src);fs.mkdirSync(out,{recursive:true});
for(const q of L){const t=Date.now(),o=path.join(T,q.f+RAW),jpg=`${out}/${q.to?"to-"+q.to:"cut-"+q.f}.jpg`;await part(src,MASTER,q.f-9,q.f+17,1,o);const r=await run("ffmpeg",["-v","error","-y","-i",o,"-vf","select='not(mod(n+1,2))',scale=460:-1,tile=6x2:padding=3","-frames:v","1","-q:v","3",jpg]);if(r.code)throw Error(r.out);fs.rmSync(o);console.log(jpg,((Date.now()-t)/1000).toFixed(0)+" s")}
fs.rmSync(T,{recursive:true,force:true});
