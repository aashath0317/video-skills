// node render.mjs <project> --sheet=0.5,1,2            contact sheet -> build/sheet.jpg
// node render.mjs <project> [--width=1920] [--samples=5] [--parts=4]   film.mp4 with sound (parts render at the same time)
import {existsSync,mkdirSync,writeFileSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {project,brief,flag,chrome,retry,run,frames,FF,slash} from './common.mjs'
import {progress} from './progress.mjs'
const p=project(),b=brief(p),html=join(p,'film.html'),B=join(p,'build');mkdirSync(B,{recursive:true})
let live,seen=[]
const part=(...a)=>retry(()=>part1(...a))
async function part1(times,out,w,ns,args){const pg=await chrome(html,`?w=${w}&multi=${ns}`);try{const ff=spawn(FF,['-v','error','-y','-f','image2pipe',...args[0],'-c:v','mjpeg','-i','pipe:0',...args[1],out],{stdio:['pipe','inherit','inherit']}),done=new Promise(r=>ff.on('close',r));ff.stdin.on('error',()=>{})
 try{let n=0;seen[out]=0;for(const t of times){seen[out]=n++;const d=await pg.ev(`window.draw(${t})`);if(ff.exitCode!==null)break;if(!ff.stdin.write(Buffer.from(d,'base64')))await Promise.race([once(ff.stdin,'drain'),done])}}catch(e){ff.kill();await done;throw e}ff.stdin.end();if(await done)throw Error('FFmpeg failed')}finally{await pg.close()}}
const sheet=flag('sheet')
if(sheet){const t=sheet.split(',').map(Number),cols=Math.min(4,t.length);await part(t,join(B,'sheet.jpg'),b.width>=b.height?640:360,1,[[],['-vf',`tile=${cols}x${Math.ceil(t.length/cols)}:padding=6`,'-frames:v','1','-q:v','3']]);console.log(slash(join(B,'sheet.jpg')))}
else{
 const n=Math.round(b.duration*b.fps),k=Number(flag('parts',4)),w=Number(flag('width',b.width)),ns=Number(flag('samples',5)),V=['-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','15','-preset','fast','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709']
 live=progress({film:b.name||'Film',job:'The film is being drawn',total:n,count:()=>Object.values(seen).reduce((x,y)=>x+y,0)}) // the live page, full films only
 await Promise.all(Array.from({length:k},(_,i)=>{const a=Math.round(n*i/k),z=Math.round(n*(i+1)/k);return part(Array.from({length:z-a},(_,j)=>(a+j)/b.fps),join(B,`p${i}.mp4`),w,ns,[['-framerate',String(b.fps)],V])}))
 writeFileSync(join(B,'p.txt'),Array.from({length:k},(_,i)=>`file 'p${i}.mp4'`).join('\n'));const wav=join(p,'mix.wav'),au=existsSync(wav)
 await run(FF,['-v','error','-y','-f','concat','-safe','0','-i',join(B,'p.txt'),...(au?['-i',wav,'-map','0:v','-map','1:a','-c:a','aac','-b:a','256k']:[]),'-c:v','copy','-t',String(b.duration),'-movflags','+faststart',join(p,'film.mp4')]);for(let i=0;i<k;i++)rmSync(join(B,`p${i}.mp4`));const got=await frames(join(p,'film.mp4'));if(got!==n)throw Error(`film.mp4 has ${got} of ${n} frames`);live.end();console.log(slash(join(p,'film.mp4')),got,'frames')
}
