import {spawn,spawnSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,rmSync,existsSync,readFileSync,readdirSync,writeFileSync,statfsSync} from 'node:fs'
import {tmpdir,homedir} from 'node:os'
import {createHash} from 'node:crypto'
import {join,resolve,dirname,basename} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {once} from 'node:events'
import {windows,holds,empty,letGo} from './windows.mjs'
export const SKILL=resolve(dirname(fileURLToPath(import.meta.url)),'..')
export const args=process.argv.slice(2).filter(a=>!a.startsWith('--')),flag=(n,d)=>{const a=process.argv.find(x=>x===`--${n}`||x.startsWith(`--${n}=`));return a?(a.includes('=')?a.slice(n.length+3):true):d}
export const project=()=>{const p=resolve(args[0]||'.');if(!existsSync(join(p,'brief.json')))throw Error('Give a project folder that has brief.json: '+p);return p}
export const text=f=>readFileSync(f,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n')
export const brief=p=>({width:1920,height:1080,fps:60,duration:12.5,...JSON.parse(text(join(p,'brief.json')))})
export const slash=p=>p.replace(/\\/g,'/')
// The big lossless files of a render (about 6 MB a picture) go to the folder that <home>/.claude/film-temp.txt names in one line, for a computer whose projects lie on a slow or full drive. Without that file, or without room there, they stay in the project. The folder of the project is removed after the render
export const bigTemp=(home,project,pictures,px)=>{let b=process.env.FILM_TEMP||'';if(!b)try{b=readFileSync(join(homedir(),'.claude/film-temp.txt'),'utf8').trim()}catch{}
 if(b)try{mkdirSync(b,{recursive:true});const s=statfsSync(b),free=s.bavail*s.bsize,need=pictures*px*3*1.1+2e9;if(free>need){const w=resolve(project),d=join(b,basename(w).replace(/[^\w-]+/g,'-')+'-'+createHash('md5').update(w.toLowerCase()).digest('hex').slice(0,6));mkdirSync(d,{recursive:true});return slash(d)+'/'}console.log(`${b} has ${(free/1e9).toFixed(0)} GB free, this film needs ${(need/1e9).toFixed(0)}: the big files stay in the project`)}catch(e){console.log(`${b} cannot be used (${e.code||e.message}): the big files stay in the project`)}
 mkdirSync(home,{recursive:true});return slash(resolve(home))+'/'};
export function run(cmd,a,opt={}){return new Promise((ok,no)=>{const c=spawn(cmd,a,{stdio:opt.quiet?['ignore','pipe','pipe']:'inherit',...opt});let o='';c.stdout?.on('data',d=>{o+=d;opt.hear?.(o)});c.stderr?.on('data',d=>o+=d);c.on('error',no);c.on('close',code=>code&&!opt.ok?no(Error(`${cmd} failed (${code})\n${o.slice(-1500)}`)):ok(o))})}
// real number of frames in a video: a render can stop early and still leave a playable file
export async function frames(f){return existsSync(f)?Number((await run(process.env.FFPROBE_PATH||'ffprobe',['-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],{quiet:true,ok:true})).match(/^\s*(\d+)\s*$/m)?.[1]||0):0}
export const FF=process.env.FFMPEG_PATH||'ffmpeg'
export const MAC=process.platform==='darwin',RAW=MAC?'.mov':'.avi'
// the After Effects folder: AE_PATH, or the newest one installed (Windows and Mac)
export function adobe(){const r=MAC?'/Applications':'C:/Program Files/Adobe',tail=MAC?'':'/Support Files',exe=MAC?'aerender':'AfterFX.exe',v=process.env.AE_PATH||(existsSync(r)?readdirSync(r):[]).filter(x=>/^Adobe After Effects/.test(x)&&existsSync(`${r}/${x}${tail}/${exe}`)).sort().map(x=>`${r}/${x}${tail}`).pop();if(!v)throw Error('After Effects not found. Set AE_PATH to its folder.');return v}
export const aerender=()=>join(adobe(),MAC?'aerender':'aerender.exe')
// Runs a script in After Effects. Windows: when one window is open and it holds nothing or this same project without unsaved changes, the build uses it. Several windows, or another project: a new window (-m); nothing is sent to the others.
// Mac: there is one window only, so it must be closed first. claim() is the first part of such a script: it answers "mine", "busy" or "edited". The copy for a new window (NEW_) asks nothing and only works when it is empty, so the same build can never run twice.
const go=x=>{const c=spawn(join(adobe(),'AfterFX.exe'),x,{detached:true,stdio:'ignore'});c.unref();return c.pid},isOpen=()=>windows().length>0
export const failedName=aep=>aep.replace(/\.aep$/,' - failed build.aep')
export const claim=(aep,answer)=>`app.exitAfterLaunchAndEval=false;var NEW_=false,A_=${JSON.stringify(answer)},say_=function(w){var f=new File(A_);f.open("w");f.write(w);f.close()},P_=app.project,F_=P_&&P_.file,same_=F_&&(F_.fsName==File(${JSON.stringify(aep)}).fsName||F_.fsName==File(${JSON.stringify(failedName(aep))}).fsName),full_=P_&&(P_.numItems>0||F_);if(NEW_){if(full_)return}else{if(File(A_+".off").exists)return;if(full_&&!same_){say_("busy");return}if(P_&&P_.dirty&&full_){say_("edited");return}say_("mine")}if(full_)P_.close(CloseOptions.DO_NOT_SAVE_CHANGES);`
const mineIn=(W,aep)=>W.find(w=>holds(w,aep)||holds(w,failedName(aep)))
async function ask(jsx,answer){go(['-r',jsx]);let w='';for(let i=0;i<30&&!w;i++){await new Promise(r=>setTimeout(r,500));if(existsSync(answer))w=readFileSync(answer,'utf8').trim()}if(w==='edited')throw Error('This project is open in After Effects with unsaved changes. Ask the user to save or close it first.');if(!w)writeFileSync(answer+'.off','1');return w}
export async function buildAE(jsx,answer,aep){if(MAC)return runAE(jsx);const W=windows(),mine=mineIn(W,aep);if(mine?.changed)letGo(mine)
 if(W.length===1&&(mine||empty(W[0]))&&await ask(jsx,answer)==='mine')return W[0].id
 const now=windows(),still=mineIn(now,aep);if(still)letGo(still);const j=jsx.replace(/\.jsx$/,'-new.jsx');writeFileSync(j,readFileSync(jsx,'utf8').replace('var NEW_=false','var NEW_=true'));return go(windows().length?['-m','-r',j]:['-r',j])} // the first window opens the normal way: only then can a later build find it
// before a change made in a hidden window: takes the project out of the window that shows it (never with unsaved changes); show() puts it back
export async function release(aep,dir){if(MAC)return 'none';const W=windows(),mine=mineIn(W,aep);if(!mine)return 'none';if(mine.changed)return 'edited';if(W.length===1){const a=slash(join(dir,'free')),j=join(dir,'free.jsx');writeFileSync(j,`(function(){${claim(aep,a)}})();`);if(await ask(j,a)==='mine')return 'mine'}letGo(mineIn(windows(),aep)||mine);return 'closed'}
export function show(aep,state,dir){if(MAC)return;if(state==='mine'){const j=join(dir,'show.jsx');writeFileSync(j,`app.open(new File(${JSON.stringify(aep)}));`);return go(['-r',j])}go(isOpen()?['-m',aep]:[aep])}
export function runAE(jsx){const d=adobe();if(!MAC){spawn(join(d,'AfterFX.exe'),['-m','-r',jsx],{detached:true,stdio:'ignore'}).unref();return}
 const app=d+'/'+readdirSync(d).find(x=>/^Adobe After Effects.*\.app$/.test(x));if(spawnSync('pgrep',['-f',app+'/Contents/MacOS/']).status===0)throw Error('After Effects is open. Ask the user to save their work and quit After Effects, then run this again.')
 const c=spawn('osascript',['-e','with timeout of 900 seconds','-e',`tell application "${app}" to DoScriptFile "${jsx}"`,'-e','end timeout'],{stdio:['ignore','ignore','pipe']});let e='';c.stderr.on('data',x=>e+=x);c.on('close',()=>{if(/-1743|not auth/i.test(e))console.error('macOS blocked it: allow this app to control After Effects in System Settings > Privacy & Security > Automation, then run this again.');else if(e&&!/-609|-128|connection is invalid/i.test(e))console.error(e.trim())});c.unref();c.stderr.unref?.()}
// Blender: BLENDER_PATH, or the newest one in C:/Blender, D:/Blender ... or Program Files
export function blender(){if(process.env.BLENDER_PATH)return process.env.BLENDER_PATH;const ver=x=>(x.match(/\d+/g)||[]).map(Number),dirs=[...'CDEFG'].map(d=>d+':/Blender').concat('C:/Program Files/Blender Foundation').filter(existsSync).flatMap(r=>readdirSync(r).map(x=>[x,`${r}/${x}/blender.exe`])).concat([['0','/Applications/Blender.app/Contents/MacOS/Blender'],['0','/usr/bin/blender']]).filter(x=>existsSync(x[1])).sort((a,b)=>{const [p,q]=[ver(a[0]),ver(b[0])];return p[0]-q[0]||p[1]-q[1]||(p[2]||0)-(q[2]||0)});if(!dirs.length)throw Error('Blender not found. Set BLENDER_PATH to blender.exe.');return dirs.pop()[1]}
// Chrome sometimes drops when several run at once: try a job again before giving up
export async function retry(job,times=3){for(let i=1;;i++)try{return await job()}catch(e){if(i>=times||!/Chrome/.test(e.message))throw e;console.log('Chrome dropped, trying again');await new Promise(r=>setTimeout(r,800*i))}}
// opens a page in headless Chrome and gives back an evaluate function
export async function chrome(html,query=''){
 const exe=[process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome'].find(p=>p&&existsSync(p));if(!exe)throw Error('Chrome not found. Set CHROME_PATH.')
 const dir=mkdtempSync(join(tmpdir(),'film-')),br=spawn(exe,['--headless=new','--remote-debugging-port=0','--user-data-dir='+dir,'--no-first-run','--enable-unsafe-swiftshader','about:blank'],{stdio:['ignore','ignore','pipe']})
 const ws=await new Promise((ok,no)=>{let b='';br.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/\S+/);if(m)ok(m[0])});br.on('exit',()=>no(Error('Chrome exited\n'+b)))})
 const s=new WebSocket(ws);await once(s,'open');let id=0;const w=new Map();s.onmessage=e=>{const m=JSON.parse(e.data);w.get(m.id)?.(m);w.delete(m.id)}
 let gone=false;s.onclose=()=>{gone=true;for(const f of w.values())f({error:{message:'Chrome closed unexpectedly'}});w.clear()}
 const send=(method,params={},sessionId)=>new Promise((ok,no)=>{if(gone)return no(Error('Chrome closed unexpectedly'));const n=++id;w.set(n,m=>m.error?no(Error(m.error.message)):ok(m.result));s.send(JSON.stringify({id:n,method,params,sessionId}))})
 const close=async()=>{try{await send('Browser.close')}catch{}await new Promise(r=>setTimeout(r,500));try{rmSync(dir,{recursive:true,force:true,maxRetries:5})}catch{}}
 try{
  const {targetId}=await send('Target.createTarget',{url:pathToFileURL(html).href+query}),{sessionId}=await send('Target.attachToTarget',{targetId,flatten:true})
  const ev=async x=>{const r=await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true},sessionId);if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
  for(let i=0;;i++){if(await ev('window.ready===true'))break;const e=await ev('window.filmError||""');if(e)throw Error('Film error: '+e);if(i>150)throw Error('Film did not become ready');await new Promise(r=>setTimeout(r,150))}
  return {ev,close}
 }catch(e){await close();throw e}
}
