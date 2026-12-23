// reads scenes.js the way the browser does
import fs from"node:fs";import vm from"node:vm";
const c={};vm.createContext(c);vm.runInContext(fs.readFileSync("scenes.js","utf8"),c);const get=x=>vm.runInContext(x,c);
export const FILM=get("FILM"),LEN=get("CUT[CUT.length-1]"),AEP=`ae/${FILM.name}.aep`,MP4=`ae/${FILM.name}.mp4`,MASTER=FILM.name.toUpperCase()+" - MASTER";
export const J=x=>JSON.stringify(get(x)).replace(/[^\x20-\x7e]/g,q=>"\\u"+q.charCodeAt(0).toString(16).padStart(4,"0"));
