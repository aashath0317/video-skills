// node ae-edit.mjs <project> --list[=comp]       what is in the After Effects project: comps, or the layers of one comp
// node ae-edit.mjs <project> <change.jsx>        makes one change inside the existing project; everything else stays as the user left it
// change.jsx is plain ExtendScript. It has the helpers of ae-lib.jsx and ae-flat.jsx, and:
//   C("MAIN") a comp, L("MAIN","Title - your") a layer, say("EDIT Text box","Words","New text") new words in the same style, log("...") prints
import {existsSync,writeFileSync,readFileSync,statSync,mkdtempSync,mkdirSync,copyFileSync,renameSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {SKILL,project,text,brief,args,flag,runAE,slash,run} from './common.mjs'
const p=project(),b=brief(p),name=b.name||'film',aep=join(p,'ae',name+'.aep'),list=flag('list'),src=args[1]
if(!existsSync(aep))throw Error('No After Effects project yet: '+aep)
if(!list&&!(src&&existsSync(src)))throw Error('Give a change.jsx, or --list')
// never change a file the user has open: their window would not see it, and their next save would undo it
if(!list&&process.platform==='win32'){const t=await run('powershell',['-NoProfile','-Command','Get-Process AfterFX -ErrorAction SilentlyContinue | ForEach-Object { $_.MainWindowTitle }'],{quiet:true,ok:true});if(t.toLowerCase().includes(`\\${name}.aep`.toLowerCase())&&slash(t).toLowerCase().includes(slash(aep).toLowerCase()))throw Error(`${name}.aep is open in After Effects. Ask the user to save and close it, then run this again.`)}
const dir=mkdtempSync(join(/\s/.test(tmpdir())&&process.platform==='win32'?'C:/Users/Public':tmpdir(),'aeedit-')),jsx=join(dir,'edit.jsx'),out=join(dir,'log.txt'),tmp=join(p,'ae','.edit.aep');if(/\s/.test(jsx))throw Error('Temp folder has a space in its path; After Effects needs one without')
rmSync(tmp,{force:true})
const code=list?`LISTING=true;var want=${JSON.stringify(list===true?'':String(list))};for(var i=1;i<=P.numItems;i++){var c=P.item(i);if(!(c instanceof CompItem))continue;if(!want)log(c.name+"  ("+c.numLayers+" layers)");else if(c.name==want)for(var j=1;j<=c.numLayers;j++){var l=c.layer(j),tx=l.property("ADBE Text Properties");log(j+". "+l.name+"  ["+l.inPoint.toFixed(2)+" to "+l.outPoint.toFixed(2)+" s]"+(tx?"  text: "+tx.property("ADBE Text Document").value.text:""));}}`:text(src)
const lib=text(join(SKILL,'assets/ae-lib.jsx')),cut=lib.indexOf('app.beginSuppressDialogs();');if(cut<0)throw Error('ae-lib.jsx has changed: its start-up part was not found')
const js=`(function(){
var ROOT=${JSON.stringify(slash(p)+'/')},BRIEF=${JSON.stringify(b)},OPT={},D=${existsSync(join(p,'ae/data.json'))?text(join(p,'ae/data.json')):'{}'},LISTING=false,OK=false;
${text(join(SKILL,'assets/ae-flat.jsx'))}
${lib.slice(0,cut)}
function C(n){for(var i=1;i<=P.numItems;i++)if(P.item(i) instanceof CompItem&&P.item(i).name==n)return P.item(i);throw Error("No comp named "+n);}
function L(c,n){var l=(typeof c=="string"?C(c):c).layer(n);if(!l)throw Error("No layer named "+n);return l;}
function say(c,n,words){var q=L(c,n).property("ADBE Text Properties").property("ADBE Text Document"),d=q.value,was=d.text;if(q.numKeys)throw Error(n+" has keys on its text");d.text=words;q.setValue(d);log(n+": "+was+" -> "+q.value.text);}
app.beginSuppressDialogs();
try{
 if(app.project&&(app.project.numItems>0||app.project.file))throw Error("A project is already open. Nothing was changed.");
 MINE=true;P=app.open(new File(${JSON.stringify(slash(aep))}));P=app.project;
 var names={scenes:"Scenes",parts:"Parts",models:"3D models and light",foot:"Footage",audio:"Audio"},k,i0,it;
 for(k in names){for(i0=1;i0<=P.numItems;i0++)if(P.item(i0) instanceof FolderItem&&P.item(i0).name==names[k]){FO[k]=P.item(i0);break;}if(!FO[k])FO[k]=P.rootFolder;}
 for(i0=1;i0<=P.numItems;i0++){it=P.item(i0);if(it instanceof FootageItem&&it.file){var f0=it.file.fsName.replace(/\\\\/g,"/");if(f0.toLowerCase().indexOf(ROOT.toLowerCase())==0)CACHE[f0.substr(ROOT.length)]=it;}}
 app.beginUndoGroup("Change");
 (function(){
${code}
 })();
 app.endUndoGroup();
 if(!LISTING){var bad=0;for(i0=1;i0<=P.numItems;i0++)if(P.item(i0) instanceof CompItem)bad+=errors(P.item(i0));if(bad)throw Error(bad+" expression errors after the change");P.save(new File(${JSON.stringify(slash(tmp))}));}
 OK=true;
}catch(e){log("CHANGE-FAILED line "+e.line+": "+e.toString());}
try{var o=new File(${JSON.stringify(slash(out))});o.encoding="UTF-8";o.open("w");o.write((OK?"OK":"FAILED")+"\\n"+LOG.join("\\n"));o.close();}catch(e3){}
app.endSuppressDialogs(false);
if(MINE){try{app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);}catch(e4){}app.quit();}
})();`
writeFileSync(jsx,'\uFEFF'+js);writeFileSync(join(dir,'check.js'),js);await run(process.execPath,['--check',join(dir,'check.js')],{quiet:true})
runAE(jsx)
for(let i=0;!(existsSync(out)&&statSync(out).size);i++){await new Promise(r=>setTimeout(r,500));if(i>240)throw Error('After Effects gave no answer in 2 minutes. Look for a dialog on screen, and check that "Allow Scripts to Write Files" is on in its Scripting & Expressions settings. The project was not changed.')}
await new Promise(r=>setTimeout(r,800));const [state,...lines]=readFileSync(out,'utf8').replace(/^\uFEFF/,'').split('\n');console.log(lines.join('\n'))
if(state.trim()!=='OK'){rmSync(tmp,{force:true});throw Error('The change was not made; the project is as it was.')}
if(!list){
 const at=new Date().toISOString().slice(0,19).replace(/[T:]/g,'-'),bak=join(p,'ae/backups',`${name} ${at}.aep`);mkdirSync(join(p,'ae/backups'),{recursive:true});copyFileSync(aep,bak);renameSync(tmp,aep)
 console.log(`changed ${slash(aep)}\nbefore the change: ${slash(bak)}`)}
