// node plan.mjs words.json [lead=4]   words.json = [["word",start,end],...] in seconds. Prints phrases and suggested cut frames (25 fps).
import fs from"node:fs";const W=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),lead=+(process.argv[3]||4);let P=[],c=[];
W.forEach((w,i)=>{c.push(w);const n=W[i+1];if(!n||n[1]-w[2]>.22||/[.,?!;:]$/.test(w[0].trim())){P.push(c);c=[]}});
const f=s=>Math.round(s*25);console.log("cut at | voice frames | words");for(const p of P){const a=f(p[0][1]),b=f(p.at(-1)[2]);console.log(String(Math.max(0,a-lead)).padStart(6),"|",String(a).padStart(5)+"-"+String(b).padEnd(5),"|",p.map(x=>x[0].trim()).join(" "))}
const t=W.at(-1)[2]-W[0][1];console.log(`${W.length} words, ${t.toFixed(1)} s, ${Math.round(W.length/t*60)} words per minute (aim 130-155)`);
