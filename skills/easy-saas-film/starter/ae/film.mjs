// reads scenes.js the way the browser does
import fs from"node:fs";import vm from"node:vm";
const c={};vm.createContext(c);vm.runInContext(fs.readFileSync("scenes.js","utf8"),c);const get=x=>vm.runInContext(x,c);
export const FILM=get("FILM"),LEN=get("CUT[CUT.length-1]"),AEP=`ae/${FILM.name}.aep`,MP4=`ae/${FILM.name}.mp4`,MASTER=FILM.name.toUpperCase()+" - MASTER";
// cyber transitions, only in 3D films made with --style=blender (they bring ae/transitions.jsx): "to" is the number of the scene that comes in (2 = the cut between scene 1 and 2), or "f" the frame of the cut
const cut=get("CUT");export const TR=fs.existsSync("ae/transitions.jsx")&&fs.existsSync("ae/transitions.json")?JSON.parse(fs.readFileSync("ae/transitions.json","utf8")).map(q=>check({...q,f:q.f??cut[q.to-1]})):[];
function check(q){const dirs=q.kind==="strips"?["left","right","up","down"]:["in","out"];if(!["spin","lens","strips"].includes(q.kind)||!dirs.includes(q.dir)||!(q.f>11&&q.f<LEN-32))throw Error("ae/transitions.json: "+JSON.stringify(q)+" needs kind spin, lens or strips, dir "+dirs.join(" / ")+", and a cut that exists");return q}
export const J=x=>JSON.stringify(get(x)).replace(/[^\x20-\x7e]/g,q=>"\\u"+q.charCodeAt(0).toString(16).padStart(4,"0"));
