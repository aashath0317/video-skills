// node ae-build.mjs <project> [--light=100] [--shadow=0] [--replace]   ae/scenes.jsx -> ae/<name>.aep, in its own After Effects window
import {existsSync,writeFileSync,readFileSync,statSync,mkdtempSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {spawn} from 'node:child_process'
import {SKILL,project,text,brief,flag,adobe,slash,run} from './common.mjs'
const p=project(),b=brief(p),aep=join(p,'ae',(b.name||'film')+'.aep'),mark=join(p,'ae/.built')
// the user may have edited the project since it was built: never overwrite that work silently
if(existsSync(aep)&&!flag('replace')&&!(existsSync(mark)&&Number(text(mark))===Math.round(statSync(aep).mtimeMs)))throw Error(`${aep} has changed since it was built, so it may hold the user's edits. Ask them, then use --replace, or change "name" in brief.json.`)
const look=b.look||(existsSync(join(p,'models.mjs'))?'3d':'2d'),scenes=text(join(p,'ae/scenes.jsx'))
// the user's rule: no picture sequences. 3D objects are GLB models with the environment light, 2D objects are vector layers
{const code=scenes.replace(/\/\/.*$/gm,''),bad=look==='2d'?/\b(glb|comp3d|place3d|stick3d|footage|bake)\s*\(/:/\bfootage\s*\(/,m=code.match(bad);if(m&&!flag('allow-footage'))throw Error(look==='2d'?`This film is 2D (brief.json "look"), but scenes.jsx uses ${m[1]}(). Draw it with shape and text layers.`:'This film is 3D, but scenes.jsx uses picture sequences (footage). Use a GLB model with the environment light.')}
const opt={light:Number(flag('light',existsSync(join(p,'light.json'))?JSON.parse(text(join(p,'light.json'))).power||100:100)),shadow:Number(flag('shadow',0)),audio:existsSync(join(p,'mix.wav')),quit:true,save:slash(aep)}
scenes.split('\n').forEach((l,i)=>{const s=l.replace(/"[^"]*"|'[^']*'/g,'""');if(/\?[^?:()]*:[^?:()]*\?/.test(s))console.log(`warning: scenes.jsx:${i+1} has a nested ? : that ExtendScript reads wrongly, add brackets`)})
const make=o=>`(function(){\nvar ROOT=${JSON.stringify(slash(p)+'/')},BRIEF=${JSON.stringify(b)},OPT=${JSON.stringify(o)},D=${text(join(p,'ae/data.json'))};\n${text(join(SKILL,'assets/ae-flat.jsx'))}\n${scenes}\n${text(join(SKILL,'assets/ae-lib.jsx'))}\n})();`
const dir=mkdtempSync(join(tmpdir(),'aebuild-')),jsx=join(dir,'build.jsx');if(/\s/.test(jsx))throw Error('Temp folder has a space in its path; After Effects needs one without')
writeFileSync(jsx,make(opt));writeFileSync(join(dir,'check.js'),make(opt));await run(process.execPath,['--check',join(dir,'check.js')],{quiet:true})
const before=existsSync(aep)?statSync(aep).mtimeMs:0;spawn(join(adobe(),'AfterFX.exe'),['-m','-r',jsx],{detached:true,stdio:'ignore'}).unref() // -m: a second window, the user's open project is not touched
for(let i=0;;i++){await new Promise(r=>setTimeout(r,500));if(existsSync(aep)&&statSync(aep).mtimeMs!==before&&statSync(aep).size)break;if(i>180)throw Error('After Effects did not save a project in 90 s. Look for a dialog on screen.')}
await new Promise(r=>setTimeout(r,1500));const log=readFileSync(aep).toString('latin1').match(/FILMLOG\[[^\]]*/);writeFileSync(mark,String(Math.round(statSync(aep).mtimeMs)))
if(log){console.log(log[0]);if(/FAILED/.test(log[0]))process.exit(1)}console.log('built',slash(aep))
