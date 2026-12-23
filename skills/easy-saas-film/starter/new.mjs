// node new.mjs <project folder> [--style=ui | --style=art]   starts a 2D film from a finished, approved sample film whose scenes you replace
//   ui  (starter/):     light, product screens, tables, cards, people; scenes are data in scenes.js
//   art (starter-art/): dark, illustrated story with drawn objects, characters and tools; scenes are code in ae/scenes.jsx
import fs from"node:fs";import path from"node:path";import{fileURLToPath}from"node:url";
const here=path.dirname(fileURLToPath(import.meta.url)),a=process.argv.slice(2),to=a.find(x=>!x.startsWith("--")),art=a.includes("--style=art"),from=art?path.join(here,"../starter-art"):here;if(!to)throw Error("Give a project folder");if(fs.existsSync(path.join(to,"film.html")))throw Error("There is already a film in "+to);
fs.mkdirSync(to,{recursive:true});for(const f of art?["film.html","shim.js","fonts","ae"]:["film.html","draw.js","scenes.js","fonts","ae"])fs.cpSync(path.join(from,f),path.join(to,f),{recursive:true});fs.cpSync(path.join(here,"../kit"),path.join(to,"kit"),{recursive:true,filter:s=>path.basename(s)!=="ae"});
console.log(`started ${path.resolve(to)}\nNow: replace the scenes in ${art?"ae/scenes.jsx (keep the helpers at the top)":"scenes.js (keep the part above \"scenes\")"}, then node kit/render.mjs film.html frames --scale 1.5`);
