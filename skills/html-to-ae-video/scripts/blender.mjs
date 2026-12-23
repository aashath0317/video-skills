// node blender.mjs <project> [name] [--force]   blender/<name>.py -> blender/out (mesh and baked picture) and blender/<name>.blend. Only scripts that changed run again.
import {existsSync,readdirSync,statSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {SKILL,project,args,flag,blender,run} from './common.mjs'
const p=project(),dir=join(p,'blender'),time=f=>existsSync(f)?statSync(f).mtimeMs:0,kit=join(SKILL,'scripts/bl_kit.py')
if(!existsSync(dir)){console.log('no blender folder');process.exit(0)}
// a model the user supplied (P/blender/*.glb and so on) also counts as a change
const given=Math.max(0,...readdirSync(dir).filter(f=>/\.(glb|gltf|obj|fbx|stl)$/i.test(f)).map(f=>time(join(dir,f))))
const names=readdirSync(dir).filter(f=>f.endsWith('.py')).map(f=>f.slice(0,-3)).filter(n=>!args[1]||n===args[1])
const todo=names.filter(n=>flag('force')||time(join(dir,'out',n+'.done'))<Math.max(time(join(dir,n+'.py')),time(kit),given))
const one=async n=>{const t=Date.now();rmSync(join(dir,'out',n+'.done'),{force:true})
 const log=await run(blender(),['--background','--factory-startup','--python-exit-code','1','--python',join(SKILL,'scripts/bl_run.py'),'--',p,n],{quiet:true,ok:true})
 if(!existsSync(join(dir,'out',n+'.done')))throw Error(`Blender could not make ${n}.py\n`+log.split('\n').filter(l=>!/^\d\d:\d\d|HIPEW|^Fra:|^Baking/.test(l)).join('\n').slice(-1800))
 for(const l of log.split('\n'))if(/^(MODEL|WARNING)/.test(l))console.log(l.trim());console.log(`${n}.py done in ${((Date.now()-t)/1000).toFixed(1)} s`)}
let i=0;await Promise.all([0,1].map(async()=>{while(i<todo.length)await one(todo[i++])})) // two at a time: they share the graphics card
if(!todo.length)console.log('Blender models are up to date')
