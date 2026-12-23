// Finds After Effects and runs scripts in it, on Windows and on a Mac. AE_PATH (the After Effects folder) wins over the search.
import fs from"node:fs";import{spawn,spawnSync}from"node:child_process";
export const MAC=process.platform==="darwin",RAW=MAC?".mov":".avi",slash=p=>p.replace(/\\/g,"/");
export function ae(){const root=MAC?"/Applications":"C:/Program Files/Adobe",tail=MAC?"":"/Support Files",r=MAC?"aerender":"aerender.exe";
 const d=process.env.AE_PATH?slash(process.env.AE_PATH):(fs.existsSync(root)?fs.readdirSync(root):[]).filter(x=>/^Adobe After Effects/.test(x)&&fs.existsSync(`${root}/${x}${tail}/${r}`)).sort().map(x=>`${root}/${x}${tail}`).pop();
 if(!d||!fs.existsSync(`${d}/${r}`))throw Error("After Effects was not found. Set AE_PATH to its folder.");return{dir:d,render:`${d}/${r}`,app:MAC?d+"/"+fs.readdirSync(d).find(x=>/^Adobe After Effects.*\.app$/.test(x)):`${d}/AfterFX.exe`}}
// Windows: a second window (-m), the user's open project is never touched. Mac: After Effects has one window only, so it must be closed first.
export function runScript(jsx){const a=ae();if(!MAC){if(/\s/.test(jsx))throw Error("The temp folder has a space in its path; After Effects needs one without.");spawn(a.app,["-m","-r",jsx],{detached:true,stdio:"ignore"}).unref();return}
 if(spawnSync("pgrep",["-f",a.app+"/Contents/MacOS/"]).status===0)throw Error("After Effects is open. Ask the user to save their work and quit After Effects, then run this again.");
 const c=spawn("osascript",["-e","with timeout of 900 seconds","-e",`tell application "${a.app}" to DoScriptFile "${jsx}"`,"-e","end timeout"],{stdio:["ignore","ignore","pipe"]});let e="";c.stderr.on("data",d=>e+=d);
 c.on("close",()=>{if(/-1743|not auth/i.test(e))console.error("macOS blocked it: allow this app to control After Effects in System Settings > Privacy & Security > Automation, then run this again.");else if(e&&!/-609|-128|connection is invalid/i.test(e))console.error(e.trim())});c.unref();c.stderr.unref?.()}
export const run=(cmd,args)=>new Promise(r=>{const c=spawn(cmd,args,{stdio:["ignore","pipe","pipe"]});let o="";c.stdout.on("data",d=>o+=d);c.stderr.on("data",d=>o+=d);c.on("error",e=>r({code:1,out:String(e)}));c.on("close",code=>r({code,out:o}))});
export const frames=async f=>fs.existsSync(f)?+((await run("ffprobe",["-v","error","-count_packets","-select_streams","v","-show_entries","stream=nb_read_packets","-of","csv=p=0",f])).out.match(/^\s*(\d+)/m)?.[1]||0):0;
// renders frames a..b (every step-th) of a comp to a lossless file, tries again when After Effects drops one
export async function part(aep,comp,a,b,step,out){const want=Math.floor((b-a)/step)+1;let log="",n=0;for(let t=0;t<3;t++){fs.rmSync(out,{force:true});log=(await run(ae().render,["-project",aep,"-comp",comp,"-s",a,"-e",b,"-i",step,"-RStemplate","Best Settings","-OMtemplate",MAC&&t?"High Quality":"Lossless","-output",out].map(String))).out;n=await frames(out);if(n===want)return}
 throw Error(`After Effects rendered ${n} of ${want} frames (${a} to ${b}):\n${log.slice(-900)}`)}
