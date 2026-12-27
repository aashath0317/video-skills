// Voice, music and every single effect with its place (seconds) and level (dB) in After Effects, from the last mix made with the sound kit of easy-saas-film (mix.json, stems/cues.json in the project).
// ae-build.mjs gives each one its own layer. Without such a mix it returns nothing and the build uses mix.wav as before.
import {existsSync,readFileSync} from 'node:fs'
import {join,basename} from 'node:path'
import {spawnSync} from 'node:child_process'
import {FF} from './common.mjs'
export function sounds(p){const at=f=>join(p,f),J=f=>JSON.parse(readFileSync(at(f),'utf8'));if(!existsSync(at('stems/cues.json'))||!existsSync(at('mix.json')))return []
 const ear=(f,a)=>spawnSync(FF,['-hide_banner','-nostats','-i',at(f),'-vn','-af',a,'-f','null','-'],{encoding:'utf8'}).stderr,lufs=f=>+ear(f,'ebur128').match(/I:\s+(-?[\d.]+) LUFS/g).at(-1).match(/-?[\d.]+/)[0],peak=f=>+ear(f,'ebur128=peak=true').match(/Peak:\s+(-?[\d.]+|-inf) dBFS/)[1].replace('-inf','-90')
 const chan={},mono=f=>chan[f]??=+spawnSync(process.env.FFPROBE_PATH||'ffprobe',['-v','error','-show_entries','stream=channels','-of','csv=p=0',at(f)],{encoding:'utf8'}).stdout.trim().split(/\s/)[0]===1?3:0 // the mixer lowers a one-channel file by 3 dB when it makes it stereo, After Effects does not
 const m=J('mix.json'),q=J('stems/cues.json'),raw=m.out.replace(/\.\w+$/,'')+'_mix.wav';let up=0;if(existsSync(at(m.out))&&existsSync(at(raw)))up=Math.min(lufs(m.out)-lufs(raw),-1.5-peak(raw)) // After Effects has no limiter: stay under the limit, or an export crackles
 const said=existsSync(at('script.md'))?readFileSync(at('script.md'),'utf8').split(/\r?\n/).filter(l=>/^\s*\|\s*L\d+[a-z]?\s*\|/.test(l)).map(l=>l.trim().replace(/\|$/,'').split('|').at(-1).trim()):[],r=v=>Math.round(v*100)/100,mu=q.music===null?null:'stems/'+(typeof q.music==='string'?q.music:'music_ducked.wav')
 return [...(q.voice||[]).map((v,i)=>({file:v.file,at:r(v.at/25),gain:r((v.gain||0)+up-mono(v.file)),name:`Voice ${i+1}${said.length===q.voice.length?': '+said[i]:''}`})),...(mu&&existsSync(at(mu))?[{file:mu,at:0,gain:r(up),name:'Music (already lowered under the voice)'}]:[]),...(q.fx||[]).map(x=>({file:x.file,at:r(x.at/25),gain:r((x.gain??-14)+up-mono(x.file)),name:'Effect: '+(x.name||basename(x.file,'.wav'))}))]}
