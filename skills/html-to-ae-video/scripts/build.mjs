// node build.mjs <project>   one offline film.html with font, music and code inside
import {existsSync,writeFileSync,readFileSync,readdirSync,mkdirSync,rmSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {join} from 'node:path'
import {SKILL,project,text,brief,run} from './common.mjs'
const p=project(),b=brief(p),b64=f=>readFileSync(f).toString('base64'),J=o=>JSON.stringify(o).replace(/</g,'\\u003c')
if(existsSync(join(p,'blender')))await run(process.execPath,[join(SKILL,'scripts/blender.mjs'),p])
if(existsSync(join(p,'models.mjs')))await run(process.execPath,[join(SKILL,'scripts/make3d.mjs'),p])
if(existsSync(join(p,'score.mjs')))await run(process.execPath,[join(p,'score.mjs')],{cwd:p})
const wav=join(p,'mix.wav'),font=existsSync(join(p,'font.woff2'))?join(p,'font.woff2'):join(SKILL,'assets/inter.woff2'),D3=existsSync(join(p,'build/models.js'))&&existsSync(join(p,'models.mjs'))
const engine=text(join(SKILL,'assets/engine.js')),motion=text(join(p,'motion.js')),page=`const brief=${J(b)},light=${existsSync(join(p,'light.json'))?text(join(p,'light.json')):'{}'};
async function boot(){
${engine}
${motion}
const btn=document.querySelector('button'),seek=document.querySelector('input'),lab=document.querySelector('output'),a=document.querySelector('audio');document.querySelector('section').append(out)
let on=false,t=0,last=0;const show=()=>{window.draw(t,false);seek.value=t;lab.textContent=t.toFixed(1)+'s'},tick=n=>{if(!on)return;t=a?a.currentTime:t+(n-last)/1000;last=n;if(t>=brief.duration-.02||a?.ended)return stop();show();requestAnimationFrame(tick)},stop=()=>{on=false;a?.pause();btn.textContent='Play'}
const go=()=>{if(on)return stop();if(t>=brief.duration-.1)t=0;on=true;last=performance.now();if(a){a.currentTime=t;a.play()}btn.textContent='Pause';requestAnimationFrame(tick)}
btn.onclick=out.onclick=go;seek.oninput=()=>{stop();t=Number(seek.value);show()};btn.disabled=false;btn.textContent='Play';show();window.ready=true
}
boot().catch(e=>{window.filmError=e.stack||String(e);document.querySelector('section').textContent=e.message})`
// a name used twice, or a missing bracket: say where, before the browser only says that the film did not become ready
{const f=join(p,'build/check.mjs'),at=page.slice(0,page.indexOf(motion)).split('\n').length;mkdirSync(join(p,'build'),{recursive:true});writeFileSync(f,page);const r=spawnSync(process.execPath,['--check',f],{encoding:'utf8'});rmSync(f,{force:true});if(r.status){const n=+(r.stderr.match(/check\.mjs:(\d+)/)||[])[1],w=(r.stderr.match(/^\w*Error: .*$/m)||[r.stderr.slice(0,300)])[0],l=n-at+1,m=motion.split('\n').length;throw Error(l>0&&l<=m?`motion.js line ${l}: ${w}${/already been declared/.test(w)?' (the engine or the page uses this name: take another one, the list is in references/html-film.md)':''}`:`${w} (a name in motion.js is also used by the engine or the page: see references/html-film.md; or a bracket is open in motion.js)${w.match(/'(\w+)'/)?': look for '+w.match(/'(\w+)'/)[1]:''}`)}}
writeFileSync(join(p,'film.html'),`<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width"><title>${b.title||'Film'}</title>
<style>@font-face{font-family:Film;src:url(data:font/woff2;base64,${b64(font)});font-weight:100 900}body{background:#111;color:#fff;margin:0;min-height:100svh;display:grid;place-content:center;font:16px Film}main{width:min(100vw,${(86*b.width/b.height).toFixed(1)}svh)}canvas{display:block;width:100%;cursor:pointer}footer{display:flex;gap:14px;padding:12px;align-items:center}input{flex:1}button{font:inherit;padding:8px 18px;border:0;border-radius:99px}</style>
<main><section></section><footer><button disabled>Loading</button><input type=range min=0 max=${b.duration-.02} step=.01 value=0 aria-label=Position><output>0.0s</output></footer></main>
${existsSync(wav)?`<audio preload=auto src="data:audio/wav;base64,${b64(wav)}"></audio>`:''}
<script>${D3?text(join(SKILL,'assets/three.js')):''}</script><script>${D3?text(join(p,'build/models.js')):''}</script>${existsSync(join(p,'lib'))?readdirSync(join(p,'lib')).filter(f=>f.endsWith('.js')).sort().map(f=>'<script>'+text(join(p,'lib',f)).replace(/<\/script/g,'<\\/script')+'</script>').join('\n'):''}
<script type=module>
${page}
</script></html>`)
console.log('film.html written')
