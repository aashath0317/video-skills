/* film.js: frame-exact film toolkit. Every picture is a pure function of the frame number, so preview = render.
   Times are in frames at FPS 25 (fractions allowed). Coordinates are in a 1280x720 space, whatever the output size. */
(()=>{
const F={fps:25,W:1280,H:720};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
const bez=(p,t)=>{t=cl(t);if(t==0||t==1)return t;let lo=0,hi=1,u=t;const[a,b,c,d]=p;for(let i=0;i<26;i++){u=(lo+hi)/2;3*(1-u)**2*u*a+3*(1-u)*u*u*c+u**3<t?lo=u:hi=u}return 3*(1-u)**2*u*b+3*(1-u)*u*u*d+u**3};
/* the measured curves: LAND after a cut, LAUNCH into a cut, TRAVEL inside a scene, STEEP for a big fast move inside a scene */
const LAND=[.18,.76,.23,.93],LAUNCH=[.74,.05,.85,.21],TRAVEL=[.75,.08,.1,1],STEEP=[.86,-.05,0,.98];
const ease=(c,n,t0,len,a=0,b=1)=>mix(a,b,bez(c,(n-t0)/len));
F.land=(n,t0,len,a,b)=>ease(LAND,n,t0,len,a,b);F.launch=(n,t0,len,a,b)=>ease(LAUNCH,n,t0,len,a,b);F.travel=(n,t0,len,a,b)=>ease(TRAVEL,n,t0,len,a,b);F.steep=(n,t0,len,a,b)=>ease(STEEP,n,t0,len,a,b);F.lin=(n,t0,len,a=0,b=1)=>mix(a,b,cl((n-t0)/len));
/* smooth path through keys [[frame,v1,v2..],..], no overshoot */
F.path=(n,K)=>{const m=K.length,V=k=>K[k].slice(1);if(n<=K[0][0])return V(0);if(n>=K[m-1][0])return V(m-1);let i=0;while(n>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],t=(n-K[i][0])/h;return V(0).map((_,j)=>{j++;const d=k=>(K[k+1][j]-K[k][j])/(K[k+1][0]-K[k][0]),s=k=>{if(k==0||k==m-1)return 0;const a=d(k-1),b=d(k);return a*b<=0?0:2*a*b/(a+b)};return(2*t**3-3*t*t+1)*K[i][j]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*K[i+1][j]+(t**3-t*t)*h*s(i+1)})};
/* colour */
const rgb=c=>{if(c[0]=="#"){if(c.length==4)c="#"+[...c.slice(1)].map(x=>x+x).join("");return[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))}return c.match(/[\d.]+/g).slice(0,3).map(Number)};
F.mixc=(a,b,t)=>{a=rgb(a);b=rgb(b);t=cl(t);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],t))).join()})`};F.alpha=(c,a)=>`rgba(${rgb(c).join()},${a})`;
/* readable text colour on a background */
F.ink=c=>{const[r,g,b]=rgb(c);return(.299*r+.587*g+.114*b)>150?"#17130a":"#ffffff"};
/* seeded random: same picture every time */
F.rnd=s=>{s=Math.sin(s*127.1+311.7)*43758.5453;return s-Math.floor(s)};
F.px=v=>(+v).toFixed(3)+"px";
F.box=(x,y,w,h,style="",inner="")=>`<div style="position:absolute;left:${F.px(x)};top:${F.px(y)};width:${F.px(w)};height:${F.px(h)};${style}">${inner}</div>`;
/* put things at a point: ax,ay = anchor 0..1 */
F.at=(x,y,inner,{s=1,o=1,blur=0,rot=0,ax=.5,ay=.5,z=""}={})=>o<=.002?"":`<div style="position:absolute;left:0;top:0;transform:translate(${F.px(x)},${F.px(y)}) translate(${-ax*100}%,${-ay*100}%) scale(${s}) rotate(${rot}deg);transform-origin:${ax*100}% ${ay*100}%;opacity:${cl(o)};${blur>.05?`filter:blur(${blur.toFixed(2)}px);`:""}${z}">${inner}</div>`;
/* camera over a whole layer */
F.cam=(inner,{s=1,x=640,y=360,dx=0,dy=0,rot=0,blur=0,o=1}={})=>`<div style="position:absolute;inset:0;transform:translate(${F.px(dx)},${F.px(dy)}) scale(${s}) rotate(${rot}deg);transform-origin:${x}px ${y}px;opacity:${cl(o)};${blur>.05?`filter:blur(${blur}px)`:""}">${inner}</div>`;
/* SHOT: the standard camera of a scene. Lands from `from`, drifts, launches to `to` into the cut. dx/dy slide the same way: [startOffset,endOffset] */
F.shot=(n,dur,inner,{from=.92,to=1.14,land=28,launch=16,drift=.018,dx=[0,0],dy=[0,0],x=640,y=360,rot=0}={})=>{const L=F.land(n,0,land,0,1),U=launch?F.launch(n,dur-launch,launch,0,1):0;return F.cam(inner,{s:mix(from,1,L)*(1+drift*n/dur)*mix(1,to,U),x,y,dx:dx[0]*(1-L)+dx[1]*U,dy:dy[0]*(1-L)+dy[1]*U,rot:rot*U})};
/* flat panel tilted in space, camera distance 1778 as measured */
F.tilt=(inner,{x=640,y=360,rx=0,ry=0,rz=0,s=1,o=1,dist=1778}={})=>`<div style="position:absolute;inset:0;perspective:${dist}px;perspective-origin:50% 50%;opacity:${cl(o)}"><div style="position:absolute;left:${F.px(x)};top:${F.px(y)};width:0;height:0;transform-style:preserve-3d;transform:rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})">${inner}</div></div>`;
/* soft glow background on a small canvas, dithered so there is no banding */
F.glow=(base,G=[])=>{const c=F._bg,x=c.getContext("2d"),w=c.width,h=c.height,im=F._im||(F._im=x.createImageData(w,h)),B=rgb(base),L=G.map(g=>({...g,c:rgb(g.c)}));let i=0;for(let r=0;r<h;r++)for(let q=0;q<w;q++){let a=B[0],b=B[1],d=B[2];for(const g of L){const e=(g.a??1)*Math.exp(-(((q/w-g.x)/g.rx)**2+((r/h-g.y)/g.ry)**2)/2);a+=(g.c[0]-a)*e;b+=(g.c[1]-b)*e;d+=(g.c[2]-d)*e}const n=((q*7+r*13)%8)/8;im.data[i++]=a+n;im.data[i++]=b+n;im.data[i++]=d+n;im.data[i++]=255}x.putImageData(im,0,0)};
F.dots=(o=.35,gap=14,c="#fff",r=.8)=>`<div style="position:absolute;inset:0;opacity:${o};background-image:radial-gradient(circle,${c} 0 ${r}px,transparent ${r+.5}px);background-size:${gap}px ${gap}px"></div>`;
/* text measuring */
const mc=document.createElement("canvas").getContext("2d");F.textW=(t,size,weight=700,ls=0,font=F.font)=>{mc.font=`${weight} ${size}px ${font}`;return mc.measureText(t).width+ls*t.length};
F.fit=(t,size,maxW,weight=700,ls=0)=>Math.min(size,size*maxW/F.textW(t,size,weight,ls));
/* stage, preview, render */
F.font="Inter,sans-serif";
F.film=({scenes,len,font,audio,after})=>{if(font)F.font=font;const S=document.createElement("style");S.textContent=`*{box-sizing:border-box;margin:0;padding:0}html,body{background:#000;overflow:hidden;height:100%}#film{position:absolute;left:0;top:0;width:1280px;height:720px;overflow:hidden;transform-origin:0 0;font-family:${F.font};-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}#film canvas.bg{position:absolute;inset:0;width:1280px;height:720px}#lay{position:absolute;inset:0}#bar{position:fixed;left:12px;right:12px;bottom:10px;display:flex;gap:10px;align-items:center;font:12px sans-serif;color:#fff;z-index:9}#bar input{flex:1}#bar button{padding:6px 12px}`;document.head.append(S);
const st=document.createElement("div");st.id="film";st.innerHTML='<canvas class="bg" width="320" height="180"></canvas><div id="lay"></div>';document.body.append(st);if(F.theme)st.style.color=F.theme.text;F._bg=st.firstChild;const lay=st.lastChild;scenes.forEach((s,i)=>{s.to??=scenes[i+1]?.from??len});F.scenes=scenes;F.len=len??scenes.at(-1).to;
F.draw=n=>{const s=scenes.find(s=>n>=s.from&&n<s.to)||scenes.at(-1);F.cur=s;F._filter="";let h=s.draw(n-s.from,s.to-s.from,n);if(after)h=after(h,n,s);lay.innerHTML=h;st.style.filter=F._filter;return s.id};
const imgs=[...new Set(scenes.flatMap(s=>s.images||[]))];const ready=Promise.all([document.fonts.ready,...imgs.map(u=>new Promise(r=>{const i=new Image();i.onload=()=>i.decode().then(r,r);i.onerror=()=>{console.error("missing image "+u);r()};i.src=u;(F._keep??=[]).push(i)}))]);
/* only for rendering: Chrome puts letters that stand exactly level on whole pixels, so words in a slow camera move tremble by half a pixel. A turn of 0.04 degrees, far too small to see, stops that (0.1 px left) */
F.steady=()=>{const done=new Set;for(const e of lay.querySelectorAll("*")){if(e.localName=="text"){e.setAttribute("transform",(e.getAttribute("transform")||"")+`rotate(.04 ${e.getAttribute("x")||0} ${e.getAttribute("y")||0})`);continue}if(e instanceof SVGElement||![...e.childNodes].some(c=>c.nodeType==3&&c.data.trim()))continue;
 let b=e,c=getComputedStyle(b);while(b!==lay&&c.display=="inline"){b=b.parentElement;c=getComputedStyle(b)}if(b===lay||done.has(b))continue;done.add(b);const box=!/^(transparent|rgba\(.*, 0\))$/.test(c.backgroundColor)||c.backgroundImage!="none"||c.boxShadow!="none"||parseFloat(c.borderTopWidth)>0;if(!box||b.offsetWidth<360)b.style.rotate=".04deg"}};
window.render=async n=>{await ready;const id=F.draw(n);F.steady();await Promise.all([...lay.querySelectorAll("img")].map(i=>i.decode().catch(()=>0)));return id};window.filmInfo=()=>({len:F.len,fps:F.fps,scenes:scenes.map(s=>({id:s.id,from:s.from,to:s.to}))});
if(location.hash!="#render"){const b=document.createElement("div");b.id="bar";b.innerHTML=`<button>Play</button><input type="range" min="0" max="${F.len-1}" step="1" value="0"><span></span>`;document.body.append(b);const[bt,rg,sp]=b.children,A=audio?new Audio(audio):null;let on=0,t0=0,f0=0;const fitS=()=>{const k=Math.min(innerWidth/1280,innerHeight/720);st.style.transform=`translate(${(innerWidth-1280*k)/2}px,${(innerHeight-720*k)/2}px) scale(${k})`};addEventListener("resize",fitS);fitS();const show=n=>{F.draw(n);rg.value=n;sp.textContent=`${F.cur.id}  f${Math.floor(n)}  ${(n/F.fps).toFixed(2)}s`};const tick=()=>{if(!on)return;const n=A?A.currentTime*F.fps:f0+(performance.now()-t0)/1000*F.fps;if(n>=F.len-1){on=0;bt.textContent="Play"}show(Math.min(n,F.len-1));requestAnimationFrame(tick)};bt.onclick=()=>{on=!on;bt.textContent=on?"Pause":"Play";f0=+rg.value>=F.len-1?0:+rg.value;t0=performance.now();if(A){A.currentTime=f0/F.fps;on?A.play():A.pause()}tick()};rg.oninput=()=>{on=0;A?.pause();bt.textContent="Play";show(+rg.value)};addEventListener("keydown",e=>{if(e.key==" "){e.preventDefault();bt.click()}if(e.key=="ArrowRight"||e.key=="ArrowLeft"){rg.value=+rg.value+(e.key=="ArrowRight"?1:-1);rg.oninput()}});ready.then(()=>show(0))}};
F.cl=cl;F.mix=mix;F.bez=bez;F.CURVES={LAND,LAUNCH,TRAVEL,STEEP};window.F=F})();
