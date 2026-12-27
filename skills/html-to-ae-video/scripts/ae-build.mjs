// node ae-build.mjs <project> [--light=100] [--shadow=0] [--replace] [--here]   ae/scenes.jsx -> ae/<name>.aep, in its own After Effects window
// A build that fails is saved as "<name> - failed build.aep"; the project of an earlier build stays as it was. It waits when memory is short; --here does not wait.
import {existsSync,writeFileSync,readFileSync,statSync,mkdtempSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {SKILL,project,text,brief,flag,buildAE,claim,failedName,MAC,slash,run} from './common.mjs'
import {room} from './windows.mjs'
import {sounds} from './sounds.mjs'
const p=project(),b=brief(p),aep=join(p,'ae',(b.name||'film')+'.aep'),mark=join(p,'ae/.built')
// the user may have edited the project since it was built: never overwrite that work silently
if(existsSync(aep)&&!flag('replace')&&!(existsSync(mark)&&Number(text(mark))===Math.round(statSync(aep).mtimeMs)))throw Error(`${aep} has changed since it was built, so it may hold the user's edits. Ask them, then use --replace, or change "name" in brief.json.`)
const look=b.look||(existsSync(join(p,'models.mjs'))?'3d':'2d'),scenes=text(join(p,'ae/scenes.jsx'))
// the user's rule: no picture sequences. 3D objects are GLB models with the environment light, 2D objects are vector layers
{const code=scenes.replace(/\/\/.*$/gm,''),bad=look==='2d'?/\b(glb|comp3d|place3d|stick3d|footage|bake)\s*\(/:/\bfootage\s*\(/,m=code.match(bad);if(m&&!flag('allow-footage'))throw Error(look==='2d'?`This film is 2D (brief.json "look"), but scenes.jsx uses ${m[1]}(). Draw it with shape and text layers.`:'This film is 3D, but scenes.jsx uses picture sequences (footage). Use a GLB model with the environment light.')}
{const d=JSON.parse(text(join(p,'ae/data.json'))),miss=new Set();(function w(o){if(Array.isArray(o))o.forEach(w);else if(o&&typeof o==='object')for(const k in o){if((k==='col'||k==='colour')&&typeof o[k]==='string'&&!o.m&&!/^#/.test(o[k])&&!['white','black'].includes(o[k])&&!b.colours[o[k]])miss.add(o[k]);w(o[k])}})(d);if(miss.size)throw Error('brief.json "colours" has no '+[...miss].join(', '))} // better now than after a minute in After Effects
const audio=sounds(p),opt={light:Number(flag('light',existsSync(join(p,'light.json'))?JSON.parse(text(join(p,'light.json'))).power||100:100)),shadow:Number(flag('shadow',0)),audio:!audio.length&&existsSync(join(p,'mix.wav')),quit:true,stay:!MAC,save:slash(aep),failed:slash(failedName(aep))}
scenes.split('\n').forEach((l,i)=>{const s=l.replace(/"[^"]*"|'[^']*'/g,'""');if(/\?[^?:()]*:[^?:(),;[\]]*\?/.test(s))console.log(`warning: scenes.jsx:${i+1} has a nested ? : that ExtendScript reads wrongly, add brackets`)})
const dir=mkdtempSync(join(/\s/.test(tmpdir())&&process.platform==='win32'?'C:/Users/Public':tmpdir(),'aebuild-')),jsx=join(dir,'build.jsx'),answer=slash(join(dir,'answer'))
const make=o=>`(function(){\n${MAC?"":claim(slash(aep),answer)}\nvar ROOT=${JSON.stringify(slash(p)+'/')},BRIEF=${JSON.stringify(b)},OPT=${JSON.stringify(o)},D=${text(join(p,'ae/data.json'))};D.audio=${JSON.stringify(audio).replace(/[\u007f-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'))};\n${text(join(SKILL,'assets/ae-flat.jsx'))}\n${scenes}\n${text(join(SKILL,'assets/ae-lib.jsx'))}\n})();`
if(/\s/.test(jsx))throw Error('Temp folder has a space in its path; After Effects needs one without')
writeFileSync(jsx,make(opt));writeFileSync(join(dir,'check.js'),make(opt));await run(process.execPath,['--check',join(dir,'check.js')],{quiet:true})
const bad=failedName(aep);await room({here:flag('here')});rmSync(bad,{force:true});const t0=Date.now(),when=f=>existsSync(f)&&statSync(f).size?statSync(f).mtimeMs:0,before=when(aep);await buildAE(jsx,answer,slash(aep))
let f=aep;for(let i=0;;i++){await new Promise(r=>setTimeout(r,500));if(when(aep)&&when(aep)!==before)break;if(when(bad)){f=bad;break}if(i>600)throw Error('After Effects did not save a project in 5 minutes. Look for a dialog on screen.')}
// saved is saved only when the file has rested: a big project is written in several steps
for(let last=0;last!==when(f);){last=when(f);await new Promise(r=>setTimeout(r,1500))}
const log=readFileSync(f).toString('latin1').match(/FILMLOG\[[^\]]*/);if(log)console.log(log[0])
if(f===bad){console.error(`The build failed. ${before?'The project of the last build was not touched: '+slash(aep):'There is no project yet.'} Repair ae/scenes.jsx (or motion.js) and build again; the window with "failed build" is used or closed by itself.`);process.exit(1)}
writeFileSync(mark,String(Math.round(statSync(aep).mtimeMs)));console.log('built',slash(aep),audio.length?`with ${audio.length} sound layers`:'',`in ${Math.round((Date.now()-t0)/1000)} s`)
