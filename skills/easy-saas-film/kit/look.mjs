// node look.mjs FRAMES_DIR out.jpg 12 40 77 ...   chosen frames, two per row, large
import{execFileSync}from"node:child_process";import path from"node:path";
const[dir,out,...n]=process.argv.slice(2),h=540,w=960;
const inp=n.flatMap(f=>["-i",path.join(dir,String(f).padStart(5,"0")+".jpg")]);
const sc=n.map((_,i)=>`[${i}]scale=${w}:${h}[v${i}]`).join(";"),lay=n.map((_,i)=>`${(i%2)*w}_${Math.floor(i/2)*h}`).join("|");
execFileSync("ffmpeg",["-v","error","-y",...inp,"-filter_complex",`${sc};${n.map((_,i)=>`[v${i}]`).join("")}xstack=inputs=${n.length}:layout=${lay}:fill=black`,"-frames:v","1","-q:v","3",out]);
