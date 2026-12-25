// reads tools.js, logo.js and scenes.js the way the browser does
import fs from"node:fs";import vm from"node:vm";
const c={};vm.createContext(c);for(const f of["tools.js","logo.js","scenes.js"])vm.runInContext(fs.readFileSync(f,"utf8"),c);vm.runInContext("var CUT=[0,LEN],S={k:K,ground:GROUND};",c);const get=x=>vm.runInContext(x,c);
export const FILM=get("FILM"),LEN=get("LEN"),AEP=`ae/${FILM.name}.aep`,MP4=`ae/${FILM.name}.mp4`,MASTER=FILM.name.toUpperCase()+" - MASTER",TR=[];
export const J=x=>JSON.stringify(get(x)).replace(/[^\x20-\x7e]/g,q=>"\\u"+q.charCodeAt(0).toString(16).padStart(4,"0"));
