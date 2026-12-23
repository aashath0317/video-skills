// node export.mjs <project> [--footage=name:from:to,...]   ae/data.json (texts, poses, values) plus transparent PNG footage for film.layers (times in seconds)
import {mkdirSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {project,brief,flag,chrome,retry} from './common.mjs'
const p=project(),b=brief(p),html=join(p,'film.html'),q=`?w=${b.width}`;mkdirSync(join(p,'ae/footage'),{recursive:true})
const pg=await chrome(html,q);let d;try{d=await pg.ev('film.data()');writeFileSync(join(p,'ae/footage/glow.png'),Buffer.from(await pg.ev(`(()=>{const a=document.createElement('canvas');a.width=a.height=1024;const k=a.getContext('2d'),g=k.createRadialGradient(512,512,0,512,512,512);[[0,1],[.45,.5],[1,0]].forEach(([p,z])=>g.addColorStop(p,'rgba(255,255,255,'+z+')'));k.fillStyle=g;k.fillRect(0,0,1024,1024);return a.toDataURL().split(',')[1]})()`),'base64'))}finally{await pg.close()}
d.footage={};const F=flag('footage');if(F)await Promise.all(F.split(',').flatMap(s=>{const [n,a,z]=s.split(':'),f0=Math.round(a*b.fps),f1=Math.round(z*b.fps),dir=join(p,'ae/footage',n);if(!d.layers.includes(n))throw Error('No film.layers.'+n);mkdirSync(dir,{recursive:true});d.footage[n]={first:f0,last:f1,file:`footage/${n}/${n}_${String(f0).padStart(4,'0')}.png`}
 return [0,1].map(k=>retry(async()=>{const g=await chrome(html,q);try{for(let f=f0+k;f<=f1;f+=2)writeFileSync(join(dir,`${n}_${String(f).padStart(4,'0')}.png`),Buffer.from(await g.ev(`film.capture('${n}',${f/b.fps})`),'base64'))}finally{await g.close()}}))}))
writeFileSync(join(p,'ae/data.json'),JSON.stringify(d));console.log('texts',Object.keys(d.texts).length,'poses',Object.keys(d.poses).join(' ')||'none','footage',Object.keys(d.footage).join(' ')||'none')
