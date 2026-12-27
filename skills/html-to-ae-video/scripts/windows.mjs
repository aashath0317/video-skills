// The After Effects windows on this computer, and whether there is room for one more. Used by common.mjs, ae-build.mjs and ae-render.mjs.
// A script reaches only the window that was opened first, and a busy window shows an error when a script arrives. So with several windows open nothing is sent to any of them: the work happens in a new one.
import {spawnSync} from 'node:child_process'
import {existsSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import * as P from './progress.mjs'
const others=P.others||(()=>[]),paused=P.paused||(()=>false) // an older progress page does not know which other films are being drawn
const MAC=process.platform==='darwin',slash=p=>p.replace(/\\/g,'/'),sleep=t=>new Promise(r=>setTimeout(r,t))
const ps=s=>(spawnSync('powershell',['-NoProfile','-Command','[Console]::OutputEncoding=[Text.Encoding]::UTF8; '+s],{encoding:'utf8',windowsHide:true}).stdout||'')
// number, title without the star, and whether there are unsaved changes. A window that is still starting has no title yet
export const windows=()=>MAC?[]:ps("Get-Process AfterFX -ErrorAction SilentlyContinue | ForEach-Object { [string]$_.Id+'|'+$_.MainWindowTitle }").split(/\r?\n/).filter(x=>x.includes('|')).map(x=>{const t=slash(x.slice(x.indexOf('|')+1).trim());return {id:+x.split('|')[0],title:t.replace(/ \*$/,''),changed:/ \*$/.test(t)}})
export const holds=(w,file)=>w.title.toLowerCase().includes(slash(file).toLowerCase())
export const empty=w=>!!w.title&&!/[/]/.test(w.title)&&!w.changed
// this project sits in a window that no script can reach. Without unsaved changes that window is closed the normal way (never by force), and a new one opens with the new state
export function letGo(w){if(w.changed)throw Error('This project is open in After Effects with unsaved changes. Ask the user to save it first.');if(!/gone/.test(ps(`$p=Get-Process -Id ${w.id}; $p.CloseMainWindow() | Out-Null; if($p.WaitForExit(60000)){'gone'}`)))throw Error('This project is open in a second After Effects window. Ask the user to save and close it there, then run this again.')}
// GB free: memory chips, and what Windows can still promise to programs (with the room its page file may grow into). A Mac gives memory back by itself
export function memory(){if(MAC)return {ram:99,all:99};const [r,v,g]=ps("$o=Get-CimInstance Win32_OperatingSystem; $s=Get-CimInstance Win32_PageFileSetting -ErrorAction SilentlyContinue | Measure-Object MaximumSize -Sum; $u=Get-CimInstance Win32_PageFileUsage | Measure-Object AllocatedBaseSize -Sum; $m=if($s.Sum -gt 0){[math]::Max(0,$s.Sum-$u.Sum)}else{4096}; '{0} {1} {2}' -f $o.FreePhysicalMemory,$o.FreeVirtualMemory,$m").trim().split(/\s+/).map(Number);return r?{ram:r/1048576,all:v/1048576+g/1024}:{ram:99,all:99}}
const rendering=()=>MAC?[]:(spawnSync('tasklist',['/FI','IMAGENAME eq aerender.exe','/FO','CSV','/NH'],{encoding:'utf8',windowsHide:true}).stdout||'').split('\n').map(l=>+(l.split('","')[1]||0)).filter(p=>p&&!paused(p))
const drawing=()=>{const o=others();if(o.length)return o;try{const f=join(tmpdir(),'film-blender.lock');if(!existsSync(f))return [];const p=+readFileSync(f,'utf8');process.kill(p,0);return paused(p)?[]:['Blender']}catch{return []}}
// waits until After Effects has room. alone: also until no other After Effects render and no Blender film runs (together they nearly stand still, and After Effects writes black or torn pictures). --here starts anyway
export async function room({alone=false,here=false,ram=1.5,all=5,hours=6}={}){if(here)return;let said='';for(let i=0;i<hours*180;i++){const m=memory(),why=m.ram<ram||m.all<all?`only ${m.ram.toFixed(1)} GB of memory are free (${m.all.toFixed(1)} with the page file) and After Effects needs about ${all}`:alone&&rendering().length?'another After Effects render is running':alone&&drawing().length?`Blender is drawing (${drawing().join(', ')})`:'';if(!why)return;const kind=why.slice(0,12);if(kind!==said){console.log('WAITING: '+why+'. It starts by itself; --here starts it now');said=kind}await sleep(20000)}throw Error('No room for After Effects in '+hours+' hours')}
