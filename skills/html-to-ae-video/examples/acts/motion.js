// A 3D film as a row of ACTS that lie on top of each other. Each act has its grounds, its words and its own 3D things; the way its first ground opens is the scene change.
// Everything above "THE FILM" is machinery and stays. Everything 3D is a "rig" (a control) with "kids" (models or card faces); film.values hands the same numbers to ae/scenes.jsx.
const K=(t,v,...st)=>{for(const [a,b,w,f=E] of st)v=mix(v,w,f(t,a,b));return v} // K(t, start, [from,to,value,curve], ...)
const I=(t,a,b)=>at(t,a,b)**2,rnd=i=>{const x=sin(i*91.7+5.3)*24634.631;return x-floor(x)},END=brief.duration,DG=PI/180 // I: slow, then fast
const pop=(t,a,d=.55)=>max(.001,SPR(t,a,a+d)),gone=(t,a,d=.3)=>max(.001,1-E(t,a,a+d))
cam.near=60;cam.updateProjectionMatrix();scene3=new T.Scene();const RIGS={},FACES={},ACTS=[];let ACT=null
const Euler=new T.Group().rotation.constructor,Quat=new T.Group().quaternion.constructor
// ---- rigs. x right, y down, z away; s in %, sx sy sz stretch; rx shows the top ----
const full=p=>({x:p.x??CX,y:p.y??CY,z:p.z||0,s:p.s??100,sx:p.sx??1,sy:p.sy??1,sz:p.sz??1,rx:p.rx||0,ry:p.ry||0,rz:p.rz||0}),tiny=v=>max(.0005,abs(v))
function setLocal(m,p){m.position.set(p.x||0,-(p.y||0),-(p.z||0));const s=(p.s??100)/100;m.scale.set(tiny(s*(p.sx??1)),tiny(s*(p.sy??1)),tiny(s*(p.sz??1)));m.rotation.set((p.rx||0)*DG,-(p.ry||0)*DG,-(p.rz||0)*DG)}
const setRig=(g,p)=>setLocal(g,{...p,x:p.x-CX,y:p.y-CY})
// rig('Name', from, to, t=>pose).add('Part','model','colour', pose or t=>pose, from, to)   a card face: .add('Words',null,'Face name',{z:-31})
function rig(name,a,b,at0){const at=typeof at0==='function'?at0:()=>at0,g=new T.Group();scene3.add(g);if(RIGS[name])throw Error('two rigs are called '+name)
 const r=RIGS[name]={name,a,b,at:t=>full(at(t)),g,kids:[],add(label,m,colour,p={},ka=a,kb=b){if(m&&!MODELS[m])throw Error('no model '+m);if(m&&!MODELS[m].colours[colour])throw Error(`model ${m} has no colour ${colour}`);const n=m?model(m,colour):sheet(FACES[colour]);n.frustumCulled=false;g.add(n);this.kids.push({label,m,colour:m?colour:undefined,face:m?undefined:colour,n,a:ka,b:kb,p:typeof p==='function'?p:()=>p});return this}}
 if(ACT)ACT.rigs.push(name);return r}
// a thing that stands on or hangs on another one: rig('Cup',0,3,upon(TABLE,t=>({x:200,y:0,z:-50}))). TABLE is a rig or a function t=>pose
const TMP=new T.Group(),KID=new T.Group();TMP.add(KID)
function place(R,t,p){setRig(TMP,typeof R==='function'?full(R(t)):R.at(t));setLocal(KID,p);TMP.updateMatrixWorld(true);const v=new T.Vector3(),q=new Quat(),s=new T.Vector3();KID.matrixWorld.decompose(v,q,s);const e=new Euler().setFromQuaternion(q,'XYZ');return {x:CX+v.x,y:CY-v.y,z:-v.z,s:100,sx:s.x,sy:s.y,sz:s.z,rx:e.x/DG,ry:-e.y/DG,rz:-e.z/DG}}
const upon=(R,f)=>t=>place(R,t,typeof f==='function'?f(t):f),blend=(p,q,e)=>{p=full(p);q=full(q);const r={};for(const k in p)r[k]=mix(p[k],q[k],e);return r}
const seen=p=>{const k=LENS/(LENS+p.z);return {x:CX+(p.x-CX)*k,y:CY+(p.y-CY)*k,k}} // where a pose is in the picture, and how much bigger or smaller it looks there
// ---- how solid things move: they fall, give a little, hop ----
const jelly=(q,g=.12)=>q<0?1:1-1.45*g*exp(-8*q)*sin(24*q),sq=v=>({sy:v,sx:1/sqrt(v),sz:1/sqrt(v)}) // sq keeps the volume
const fall=(t,a,h=1300,d=.42)=>{const u=at(t,a-d,a);return {y:-h*(1-u*u),...sq(jelly(t-a))}} // lands at a
const hops=(t,L,g=.075)=>{let y=0,v=1;for(const [a,b,h] of L){const u=at(t,a,b);if(u>0&&u<1){y-=h*4*u*(1-u);v*=1+.07*sin(PI*u)}v*=1-.12*exp(-(((t-a+.05)/.05)**2));if(t>=b)v*=jelly(t-b,g)}return {y,...sq(v)}} // [[from,to,height],...]
// ---- card faces: words and boxes on a model. They stay live words in After Effects ----
function face(name,w,h,items){FACES[name]={name,w,h,items}}
const TXT=(id,str,x,y,size,o={})=>({k:'t',id,str,x,y,size,wt:600,col:'ink',al:'left',ls:-.03,...o}),BOX=(x,y,w,h,r,colour,o={})=>({k:'b',x,y,w,h,r,col:colour,...o}) // pop: comes in at that second; live: t=>words that change
function sheet(F,res=1.5){const k=cvs(round(F.w*res),round(F.h*res)),x=k.getContext('2d'),tex=new T.CanvasTexture(k);tex.anisotropy=8;tex.premultiplyAlpha=true
 const m=new T.Mesh(new T.PlaneGeometry(F.w,F.h),new T.ShaderMaterial({transparent:true,depthWrite:false,premultipliedAlpha:true,uniforms:{im:{value:tex}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform sampler2D im;void main(){gl_FragColor=texture2D(im,q);}'}));let was
 m.draw=t=>{const sc=F.items.map(i=>i.pop===undefined?1:t>i.pop?SPR(t,i.pop,i.pop+.55):0),lv=F.items.map(i=>i.live?i.live(FT):''),key=JSON.stringify([lv,sc.map(v=>round(v*500))]);if(key===was)return;was=key;x.setTransform(res,0,0,res,0,0);x.clearRect(0,0,F.w,F.h)
  F.items.forEach((i,n)=>{if(i.k==='t')film.texts[i.id]??={str:i.str,x:i.x,y:i.y,size:i.size,wt:i.wt,col:i.col,al:i.al,ls:i.ls};const s=sc[n];if(s<=0)return;x.save();if(i.k==='b'){x.translate(i.x,i.y);x.scale(s,s);x.beginPath();x.roundRect(-i.w/2,-i.h/2,i.w,i.h,i.r);x.fillStyle=col(i.col);x.fill()}
   else{x.translate(i.x,i.y-i.size*.35);x.scale(s,s);x.font=`${i.wt} ${i.size}px Film`;x.letterSpacing=i.ls*i.size+'px';x.textAlign=i.al;x.fillStyle=col(i.col);x.fillText(i.live?lv[n]:i.str,0,i.size*.35)}x.restore()});tex.needsUpdate=true};return m}
// ---- grounds: a colour with a moving pattern. The pattern has the colour's name with P behind it ("sand" and "sandP") ----
const PAT={rip:{x:CX,y:CY,gap:210,v:110,w:46,n:8},dots:{px:150,py:150,vx:-34,vy:26,r:26},rays:{x:CX,y:CY,n:14,v:7},strips:{px:760,py:270,vx:-900,vy:0,s:[[210,68,420,34],[560,203,300,34]]}} // rings that spread, dots, turning rays, passing strips
const GP=(k,o={})=>({k,...PAT[k],...o})
function paintPattern(g,P,t){if(!COL[g+'P'])throw Error(`brief.json needs the colour ${g}P for the pattern on ${g}`);c.fillStyle=c.strokeStyle=col(g+'P')
 if(P.k==='rip'){c.lineWidth=P.w;const L=P.gap*P.n;for(let i=0;i<P.n;i++){c.beginPath();c.arc(P.x,P.y,((t*P.v+i*P.gap)%L+L)%L,0,TAU);c.stroke()}}
 else if(P.k==='rays'){c.save();c.translate(P.x,P.y);c.rotate(t*P.v*DG);c.beginPath();for(let i=0;i<P.n;i++){const a=i/P.n*TAU,b=a+PI/P.n;c.moveTo(0,0);c.lineTo(2300*cos(a),2300*sin(a));c.lineTo(2300*cos(b),2300*sin(b));c.closePath()}c.fill();c.restore()}
 else{const ox=((P.vx*t)%P.px+P.px)%P.px,oy=((P.vy*t)%P.py+P.py)%P.py;c.beginPath();for(let i=-1;i<=Math.ceil(BW/P.px);i++)for(let j=-1;j<=Math.ceil(BH/P.py);j++){const x=ox+i*P.px,y=oy+j*P.py;if(P.k==='dots')c.roundRect(x+P.px/2-P.r,y+P.py/2-P.r,P.r*2,P.r*2,P.r);else for(const [a,b,w,h] of P.s)c.roundRect(x+a-w/2,y+b-h/2,w,h,h/2)}c.fill()}}
// openings, the scene changes. hole: a circle that you move (the hole of a ring, a sun) ; edge: everything left of a moving edge (under something that wipes) ; wave: fills from below (up) or falls from above ; drips ; lids: closes from above and below
const hole=f=>({k:'o',f}),edge=f=>({k:'x',f}),wave=(up=1,d=.7)=>({k:'w',up,d}),drips=()=>({k:'i'}),lids=(d=.6)=>({k:'e',d}),spread=(x,y,a,d=.6,R=2200)=>hole(t=>[x,y,R*E(t,a,a+d)])
const DRIP=Array.from({length:10},(_,i)=>({x:(i+.5)/10,a:[.10,.02,.16,.05,.20,.0,.13,.04,.18,.08][i],l:[.62,.5,.7,.55,.6,.52,.66,.5,.64,.56][i]}))
function clipTo(o,a,t){c.beginPath();if(o.k==='o'){const [x,y,r]=o.f(t);if(r<=0)return false;c.arc(x,y,r,0,TAU);c.clip();return true}
 if(o.k==='x'){c.rect(-20,-20,o.f(t)+20,BH+40);c.clip();return true}
 if(o.k==='i'){const w=BW/DRIP.length;for(const d of DRIP){const h=BH*1.39*E(t,a+d.a,a+d.a+d.l);if(h>0)c.roundRect(d.x*BW-w*.525,h-BH*1.6,w*1.05,BH*1.6,w*.52)}c.clip();return true}
 const e=E(t,a,a+o.d);if(e<=0)return false
 if(o.k==='w'){const s=o.up?1:-1,y=o.up?mix(BH,-420,e):mix(0,BH+420,e);c.moveTo(-20,s*BH*4+y);c.lineTo(-20,y+s*220);c.bezierCurveTo(BW*.3-20,y-s*300,BW*.7+20,y+s*300,BW+20,y-s*160);c.lineTo(BW+20,s*BH*4+y);c.clip();return true}
 const y=BH*.65*e;c.moveTo(-20,-BH);c.lineTo(-20,y-160);c.quadraticCurveTo(CX,y+110,BW+20,y-160);c.lineTo(BW+20,-BH);c.closePath();c.moveTo(BW+20,BH*2);c.lineTo(BW+20,BH+160-y);c.quadraticCurveTo(CX,BH-110-y,-20,BH+160-y);c.lineTo(-20,BH*2);c.closePath();c.clip();return true}
function drawGround(G,t){if(t<G.a||t>=G.b)return;c.save();if(!G.o||clipTo(G.o,G.a,t)){fill(G.col);for(const P of G.pat)paintPattern(G.col,P,t)}c.restore()}
// ---- words: lay('id', y, size, x, 'l'|'c'|'r', [['words ','colour',in,out], ...]) -> act.over.push(...) in front of the 3D things, act.under.push(...) behind them ----
const lay=(id,y,size,x,al,segs)=>{const o={size,wt:600,ls:-.045,al:'left'},w=segs.map(s=>width(s[0],o)),sum=w.reduce((a,b)=>a+b,0);let q=al==='c'?x-sum/2:(al==='r'?x-sum:x);return segs.map(([s,cl,t0,out=END,st=.03],i)=>{const r={id:id+i,str:s.trim(),x:q,y,size,col:cl,a:t0,out,step:st,w:width(s.trim(),o)};q+=w[i];return r})}
function speak(L,t){for(const w of L){const e=w.out>=END?0:E(t,w.out,w.out+.3);if(t<w.a||e>=.8)continue;const cx=w.x+w.w/2,cy=w.y-w.size*.35;at2(cx,cy,()=>{c.translate(-cx,-cy);words(w.id,w.str,w.x,w.y,{size:w.size,wt:600,col:w.col,ls:-.045},t,w.a,w.step)},{s:1-e+1e-4})}}
// act('Name', from, to, [shadow strength, distance, softness]).ground('colour',[patterns],from,to,opening). The next act starts before this one ends: its opening covers it
function act(name,a,b,sh=[.2,34,70]){ACT={name,a,b,sh,grounds:[],under:[],over:[],rigs:[],ground(cl,pat=[],a=this.a,b=this.b,o){this.grounds.push({col:cl,pat,a,b,o});return this}};ACTS.push(ACT);return ACT}
function comp3(A,t){for(const g of scene3.children)g.visible=false;let any=0;for(const n of A.rigs){const r=RIGS[n];if(t<r.a||t>=r.b)continue;any=1;r.g.visible=true;setRig(r.g,r.at(t));for(const k of r.kids){k.n.visible=t>=k.a&&t<k.b;if(!k.n.visible)continue;setLocal(k.n,k.p(t));if(k.face)k.n.draw(t)}}
 if(!any)return;gl.render(scene3,cam);c.save();const h=(A.sh[3]||'#101010').slice(1);c.shadowColor=`rgba(${[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))},${A.sh[0]})`;c.shadowOffsetY=A.sh[1]*W/BW;c.shadowBlur=A.sh[2]*W/BW;c.drawImage(gl.domElement,0,0,BW,BH);c.restore()}
function render(t){for(const A of ACTS){if(t<A.a||t>=A.b)continue;for(const G of A.grounds)drawGround(G,t);speak(A.under,t);comp3(A,t);speak(A.over,t)}}
// ---- the same numbers for After Effects: one value per frame where something moves, one value where it does not ----
Object.defineProperty(film,'values',{get(){const F=brief.fps,N=round(END*F),q=v=>round(v*100)/100,q3=v=>round(v*1000)/1000,f0=a=>max(0,Math.ceil(a*F-1e-6)),f1=b=>min(N,Math.ceil(b*F-1e-6)),keep=FT
 // the same turn can be written in two ways: take the one closest to the frame before, or After Effects blurs through a half turn
 const steady=(L,i)=>{for(let n=1;n<L.length;n++){const p=L[n-1],a=L[n].slice(i,i+3);let best=null;for(const alt of [a,[a[0]+180,180-a[1],a[2]+180]]){const w=alt.map((v,j)=>v-360*round((v-p[i+j])/360)),e=w.reduce((s,v,j)=>s+abs(v-p[i+j]),0);if(!best||e<best[0]-1e-6)best=[e,w]}best[1].forEach((v,j)=>L[n][i+j]=q(v))}return L}
 const live=i=>{const A=Array.from({length:N},(_,f)=>i.live(f/F));let a=0,b=N-1;while(a<b&&A[a+1]===A[a])a++;while(b>a&&A[b-1]===A[b])b--;return {from:a,list:A.slice(a,b+1)}}
 const acts=ACTS.map(A=>({name:A.name,a:A.a,b:A.b,sh:A.sh,under:A.under,over:A.over,rigs:A.rigs.map(n=>{const r=RIGS[n],a=f0(r.a),b=f1(r.b),L=[];for(let f=a;f<b;f++){const p=r.at(f/F);L.push([q(p.x),q(p.y),q(p.z),...[p.sx,p.sy,p.sz].map(v=>q3(max(.02,abs(p.s*v)))),q(p.rx),q(p.ry),q(p.rz)])}
   return {name:n,a,b,v:steady(L,6),kids:r.kids.map(k=>{const ka=max(a,f0(k.a)),kb=min(b,f1(k.b)),V=[];for(let f=ka;f<kb;f++){FT=f/F;const p=k.p(f/F),s=p.s??100;V.push([p.x||0,p.y||0,p.z||0,...[s*(p.sx??1),s*(p.sy??1),s*(p.sz??1)].map(v=>max(.02,abs(v))),p.rx||0,p.ry||0,p.rz||0].map(q))}
    return {label:k.label,m:k.m,colour:k.colour,face:k.face,a:ka,b:kb,ch:[[0,3],[3,6],[6,7],[7,8],[8,9]].map(([i,j])=>{const v=V.map(v=>v.slice(i,j));return v.length&&v.every(x=>x.every((y,n)=>y===v[0][n]))?[v[0]]:v})}}).filter(k=>k.b>k.a)}}),
  grounds:A.grounds.map(G=>{const o=G.o,a=f0(G.a),b=f1(G.b);let v;if(o&&(o.k==='o'||o.k==='x')){v=[];for(let f=a;f<b;f++)v.push([].concat(o.f(f/F)).map(q));let e=v.length;while(e>1&&JSON.stringify(v[e-1])===JSON.stringify(v[e-2]))e--;v=v.slice(0,e)}return {col:G.col,pat:G.pat,a:G.a,b:G.b,o:o&&{k:o.k,up:o.up,d:o.d,v}}})}))
 FT=keep;return {ACTS:acts,DRIP,FACES:Object.values(FACES).map(f=>({...f,items:f.items.map(i=>({...i,live:i.live?live(i):undefined}))}))}}})
// ==================== THE FILM: replace everything below. These are plain shapes that show each kind of scene change once; they are not an idea for a film ====================
const A1=act('1 Things stand on something',0,2.4).ground('sand',[GP('rip',{y:760})])
const FLOOR=t=>({x:960,y:800,s:100,rx:16,ry:-10+6*t})
rig('Stand',0,2.4,upon(FLOOR,t=>({...sq(jelly(t-.75))}))).add('Shade','shade','sand',{x:14,y:2,s:255}).add('Stand','stand','paper')
rig('Ball',0,2.4,upon(FLOOR,t=>{const f=fall(t,.75),h=hops(t,[[1.35,1.7,120]]);return {y:-90+f.y+h.y,...sq(f.sy*h.sy),s:130}})).add('Ball','ball','red')
A1.over.push(...lay('a',240,120,960,'c',[['It ','ink',.4,2.0],['lands','ink',.7,2.0]]))
const A2=act('2 A wave from below',1.95,4.3).ground('moss',[GP('dots')],1.95,4.3,wave(1,.7))
const DISH=t=>({x:960,y:690+700*(1-O(t,2.15,2.8)),s:200,rx:24,ry:30*t});rig('Dish',2.1,4.3,DISH).add('Dish','dish','paper').add('Shade','shade','moss',{x:10,y:2,s:105})
for(let i=0;i<3;i++)rig('Small ball '+(i+1),2.6+i*.18,4.3,upon(DISH,t=>{const f=fall(t,3.05+i*.18,700);return {x:-62+62*i,z:i%2?-40:20,y:-60+f.y,s:42,...sq(f.sy)}})).add('Ball','ball',['red','blue','ink'][i])
const RING=t=>{const e=I(t,3.75,4.3);return {x:mix(1500,960,E(t,3.3,3.95)),y:mix(420,540,E(t,3.3,3.95)),z:-1900*e,s:K(t,.1,[3.05,3.5,120,SPR]),ry:360*O(t,3.1,4.0)}};rig('Ring',3.05,3.75,RING).add('Ring','ring','blue')
const A3=act('3 Through the hole of a ring',3.75,6.1).ground('clay',[GP('rays')],3.75,6.1,hole(t=>{const p=full(RING(min(t,4.29))),q=seen(p);return [q.x,q.y,t>4.25?2400:p.s*1.2*q.k*E(t,3.75,3.95)]}))
rig('Ring, passing',3.75,4.3,RING).add('Ring','ring','blue')
face('Card',760,300,[BOX(380,82,560,10,5,'red',{pop:4.75}),TXT('n','100 %',380,222,150,{al:'center',live:t=>round(K(t,80,[4.6,5.3,100]))+' %'})])
rig('Card',4.2,6.1,t=>({x:960,y:560+800*(1-SPR(t,4.25,4.95)),s:120,rx:8*sin(t*1.5),ry:-16+14*sin(t*1.2)})).add('Card','card','paper').add('Words',null,'Card',{z:-31.5})
const BARX=t=>K(t,-260,[5.35,6.05,2260]),A4=act('4 Something wipes the picture',5.35,8.1).ground('slate',[GP('strips')],5.35,8.1,edge(BARX))
rig('Bar',5.35,6.08,t=>({x:BARX(t),y:540,z:-300,s:95,rz:5*sin(t*9),ry:-12})).add('Bar','bar','ink')
rig('Runner',5.95,8.1,t=>{const h=hops(t,Array.from({length:6},(_,i)=>[6.0+i*.34,6.28+i*.34,130]));return {x:K(t,-200,[5.95,7.2,1150,O],[7.6,8.1,2300,I]),y:840+h.y,s:150,sx:h.sx,sy:h.sy,sz:h.sz,rz:t*260}}).add('Ball','ball','paper')
A4.over.push(...lay('d',300,130,960,'c',[['It ','sand',6.15,7.5],['runs','sand',6.3,7.5]]))
const A5=act('5 Drips',7.65,9.7).ground('mist',[GP('rip',{v:-90})],7.65,9.7,drips())
for(let i=0;i<5;i++)rig('Dish '+(i+1),8.0+i*.07,9.7,t=>{const f=fall(t,8.45+i*.09,1200);return {x:320+i*320,y:700+f.y,s:92,...sq(f.sy),rx:22,ry:40*t+i*50}}).add('Dish','dish',i%2?'red':'paper').add('Shade','shade','mist',{x:10,y:2,s:105},8.4+i*.09)
const A6=act('6 Two lids',9.2,END).ground('sand',[GP('rip')],9.2,END,lids(.6))
rig('Last ring',9.5,END,t=>({x:960,y:470,s:190*pop(t,9.6,.8),ry:20*sin(t*2),rx:10*sin(t*1.6)})).add('Ring','ring','red')
A6.over.push(...lay('f',930,96,960,'c',[['Your ','ink',9.95],['film','ink',10.1]]))
film.fast=[[0,.8],[1.95,2.8],[3.7,4.4],[5.35,6.1],[7.6,8.3],[9.2,9.9]] // fast seconds get three times the blur samples
