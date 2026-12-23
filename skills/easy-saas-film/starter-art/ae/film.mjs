// what the other scripts need to know, read from ae/scenes.jsx
import fs from"node:fs";const t=fs.readFileSync("ae/scenes.jsx","utf8"),v=n=>Function("return "+t.match(new RegExp("var "+n+"=(\\{.*?\\});"))[1])();
export const FILM=v("FILM"),LEN=v("TIMES").len,AEP=`ae/${FILM.name}.aep`,MP4=`ae/${FILM.name}.mp4`,MASTER=FILM.name.toUpperCase()+" - MASTER";
