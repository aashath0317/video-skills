// node music.mjs music.json OUT.mp3 [--dry]     one music track with ElevenLabs. COSTS CREDITS (estimate: 750 per minute on a Starter plan): get the user's OK first.
// music.json = {"model":"music_v2_5","chunks":[{"text":"[Intro]","duration_ms":12560,"positive_styles":["..."],"negative_styles":["vocals"]}, ...]}  each part 3-120 s; the parts follow the film's sections.
// Never overwrites a take. The key is read from ELEVENLABS_API_KEY and never printed.
import fs from"node:fs";import path from"node:path";import{execFileSync}from"node:child_process";
const a=process.argv.slice(2),[f,out]=a,K=process.env.ELEVENLABS_API_KEY||process.env.ELEVEN_API_KEY||process.env.XI_API_KEY,m=JSON.parse(fs.readFileSync(f,"utf8")),ms=m.chunks.reduce((s,c)=>s+c.duration_ms,0);
for(const c of m.chunks)if(c.duration_ms<3000||c.duration_ms>120000)throw new Error("Each part must be 3 to 120 seconds: "+c.text);
console.log(`${m.chunks.length} parts, ${(ms/1000).toFixed(2)} s, about ${Math.round(ms/60000*750)} credits (estimate)`);if(a.includes("--dry"))process.exit(0);
if(!K)throw"No ElevenLabs key found (ELEVENLABS_API_KEY).";if(fs.existsSync(out))throw new Error(out+" already exists: use a new name to make another take.");
const r=await fetch("https://api.elevenlabs.io/v1/music",{method:"POST",headers:{"xi-api-key":K,"content-type":"application/json"},body:JSON.stringify({model_id:m.model||"music_v2_5",composition_plan:{chunks:m.chunks}})});
if(!r.ok)throw new Error(r.status+" "+(await r.text()).slice(0,500));fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});fs.writeFileSync(out,Buffer.from(await r.arrayBuffer()));
console.log("made",out,execFileSync("ffprobe",["-v","error","-show_entries","format=duration,bit_rate","-of","csv=p=0",out],{encoding:"utf8"}).trim(),"| credits",r.headers.get("character-cost")??"not reported","| id",r.headers.get("song-id")??"-");
