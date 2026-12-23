// node probe.mjs <project> <seconds> x,y [x,y ...]   colour of the same spots in After Effects and in film.mp4, plus build/probe.png (left After Effects, right film)
import {copyFileSync,existsSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {project,brief,args,adobe,run,FF,slash} from './common.mjs'
const p=project(),b=brief(p),B=join(p,'build'),f=Math.round(Number(args[1])*b.fps),src=join(B,'probe.aep'),avi=join(B,'probe.avi'),A=join(B,'probe_ae.png'),F=join(B,'probe_film.png');copyFileSync(join(p,'ae',(b.name||'film')+'.aep'),src);rmSync(avi,{force:true})
const log=await run(join(adobe(),'aerender.exe'),['-project',src,'-comp','MAIN','-s',String(f),'-e',String(f),'-RStemplate','Best Settings','-OMtemplate','Lossless','-output',avi],{quiet:true,ok:true});if(!existsSync(avi))throw Error(log.slice(-600))
await run(FF,['-v','error','-y','-i',avi,'-frames:v','1',A]);await run(FF,['-v','error','-y','-i',join(p,'film.mp4'),'-vf',`select=eq(n\\,${f}),scale=in_color_matrix=bt709`,'-frames:v','1','-pix_fmt','rgb24',F])
const at=(img,x,y)=>[...spawnSync(FF,['-v','error','-i',img,'-vf',`crop=12:12:${x-6}:${y-6},scale=1:1:flags=area,format=rgb24`,'-f','rawvideo','-']).stdout]
for(const q of args.slice(2)){const [x,y]=q.split(',').map(Number),a=at(A,x,y),g=at(F,x,y);console.log(q.padEnd(10),'AE',a.join(' ').padEnd(12),'film',g.join(' ').padEnd(12),'brightness wanted x'+(((g[0]+g[1]+g[2])/(a[0]+a[1]+a[2]+.01))**2.2).toFixed(2))}
await run(FF,['-v','error','-y','-i',A,'-i',F,'-filter_complex','hstack',join(B,'probe.png')]);rmSync(avi,{force:true});console.log(slash(join(B,'probe.png')))
