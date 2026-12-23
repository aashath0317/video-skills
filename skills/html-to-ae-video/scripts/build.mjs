// node build.mjs <project>   one offline film.html with font, music and code inside
import {existsSync,writeFileSync,readFileSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {SKILL,project,text,brief,run} from './common.mjs'
const p=project(),b=brief(p),b64=f=>readFileSync(f).toString('base64'),J=o=>JSON.stringify(o).replace(/</g,'\\u003c')
if(existsSync(join(p,'blender')))await run(process.execPath,[join(SKILL,'scripts/blender.mjs'),p])
if(existsSync(join(p,'models.mjs')))await run(process.execPath,[join(SKILL,'scripts/make3d.mjs'),p])
if(existsSync(join(p,'score.mjs')))await run(process.execPath,[join(p,'score.mjs')],{cwd:p})
const wav=join(p,'mix.wav'),font=existsSync(join(p,'font.woff2'))?join(p,'font.woff2'):join(SKILL,'assets/inter.woff2'),D3=existsSync(join(p,'build/models.js'))&&existsSync(join(p,'models.mjs'))
writeFileSync(join(p,'film.html'),`<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width"><title>${b.title||'Film'}</title>
<style>@font-face{font-family:Film;src:url(data:font/woff2;base64,${b64(font)});font-weight:100 900}body{background:#111;color:#fff;margin:0;min-height:100svh;display:grid;place-content:center;font:16px Film}main{width:min(100vw,${(86*b.width/b.height).toFixed(1)}svh)}canvas{display:block;width:100%;cursor:pointer}footer{display:flex;gap:14px;padding:12px;align-items:center}input{flex:1}button{font:inherit;padding:8px 18px;border:0;border-radius:99px}</style>
<main><section></section><footer><button disabled>Loading</button><input type=range min=0 max=${b.duration-.02} step=.01 value=0 aria-label=Position><output>0.0s</output></footer></main>
${existsSync(wav)?`<audio preload=auto src="data:audio/wav;base64,${b64(wav)}"></audio>`:''}
<script>${D3?text(join(SKILL,'assets/three.js')):''}</script><script>${D3?text(join(p,'build/models.js')):''}</script>${existsSync(join(p,'lib'))?readdirSync(join(p,'lib')).filter(f=>f.endsWith('.js')).sort().map(f=>'<script>'+text(join(p,'lib',f)).replace(/<\/script/g,'<\\/script')+'</script>').join('\n'):''}
<script type=module>
const brief=${J(b)},light=${existsSync(join(p,'light.json'))?text(join(p,'light.json')):'{}'};
async function boot(){
${text(join(SKILL,'assets/engine.js'))}
${text(join(p,'motion.js'))}
const btn=document.querySelector('button'),seek=document.querySelector('input'),lab=document.querySelector('output'),a=document.querySelector('audio');document.querySelector('section').append(out)
let on=false,t=0,last=0;const show=()=>{window.draw(t,false);seek.value=t;lab.textContent=t.toFixed(1)+'s'},tick=n=>{if(!on)return;t=a?a.currentTime:t+(n-last)/1000;last=n;if(t>=brief.duration-.02||a?.ended)return stop();show();requestAnimationFrame(tick)},stop=()=>{on=false;a?.pause();btn.textContent='Play'}
const go=()=>{if(on)return stop();if(t>=brief.duration-.1)t=0;on=true;last=performance.now();if(a){a.currentTime=t;a.play()}btn.textContent='Pause';requestAnimationFrame(tick)}
btn.onclick=out.onclick=go;seek.oninput=()=>{stop();t=Number(seek.value);show()};btn.disabled=false;btn.textContent='Play';show();window.ready=true
}
boot().catch(e=>{window.filmError=e.stack||String(e);document.querySelector('section').textContent=e.message})
</script></html>`)
console.log('film.html written')
