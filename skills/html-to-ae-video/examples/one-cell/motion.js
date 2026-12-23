// Onetable (an invented product), one cell's story. The cell is asked for something, becomes a sheet, a formula, a chart, a shared table, a phone and the logo.
// Everything 3D is a "rig" (a control) with "kids" (models and card faces). film.values bakes the same numbers for After Effects.
const K=(t,v,...st)=>{for(const [a,b,w,f=E] of st)v=mix(v,w,f(t,a,b));return v}
const rnd=i=>{const x=sin(i*127.1+3.7)*43758.545;return x-floor(x)},END=brief.duration,DG=PI/180
const pop=(t,a,d=.55)=>max(.001,SPR(t,a,a+d)),gone=(t,a,d=.35)=>max(.001,1-E(t,a,a+d))
// ---- the clock: when the hero turns, and the moments the voice asks for ----
const T1=[2.52,3.14],T2=[4.78,5.4],T3=[6.74,7.3],T4=[8.3,8.84],T5=[9.32,9.88],T7=[13.62,14.4],T8=[16.22,16.98]
const T6=i=>[11.36+i*.055,12.0+i*.055],mid=([a,b])=>(a+b)/2
const MON=['Jan','Feb','Mar','Apr','May','Jun'],VAL=[120,180,240,210,330,420]
// ---- cast ----
cam.near=150;cam.updateProjectionMatrix();scene3=new T.Scene();const RIGS={},FACES={}
const Euler=new T.Group().rotation.constructor,Quat=new T.Group().quaternion.constructor // the small 3D library does not name these two
const RAD=(x,y,z)=>new Euler(x*DG,-y*DG,-z*DG,'XYZ')
// a pose with half turns (fx, fy in degrees) and a small tilt on top -> plain angles
const raw=p=>{const fx=p.fx||0,fy=p.fy||0,cx=cos(fx*DG),cy=cos(fy*DG);return {x:p.x??CX,y:p.y??CY,z:p.z||0,s:p.s??100,rx:fx+(p.rx||0),ry:fy+(p.ry||0)*cx,rz:(p.rz||0)*cx*cy}}
// what sits on the back after a half turn is mirrored here, so it reads the right way round when the turn is done
const back=(p,[fx,fy])=>{let {x=0,y=0,z=0,rx=0,ry=0,rz=0}=p;if(fx){y=-y;z=-z;rx+=180}if(fy){x=-x;z=-z;rx=-rx;ry+=180}return {...p,x,y,z,rx,ry,rz}}
function setLocal(m,p){m.position.set(p.x||0,-(p.y||0),-(p.z||0));const s=(p.s??100)/100,q=v=>max(.0005,abs(v));m.scale.set(q(s*(p.sx??1)),q(s*(p.sy??1)),q(s*(p.sz??1)));m.rotation.set((p.rx||0)*DG,-(p.ry||0)*DG,-(p.rz||0)*DG)}
function rig(name,a,b,at,o={}){const g=new T.Group();scene3.add(g);return RIGS[name]={name,a,b,at:t=>raw(at(t)),g,kids:[],...o,
 // fraction by which the things of phase i are stretched, so a turn starts and ends in the same size
 fit(t,i){if(!this.dims)return [1,1,1];const d=this.dims[i];return [0,1,2].map(k=>K(t,this.dims[0][k],...this.turns.map((T,j)=>[...T,this.dims[j+1][k]]))/d[k])},
 add(label,m,colour,p={},ka=a,kb=b,ph=0,flip=[0,0]){const n=m?model(m,colour):sheet(FACES[colour]);n.frustumCulled=false;g.add(n);const f=typeof p==='function'?p:()=>p
  this.kids.push({label,m,colour:m?colour:undefined,face:m?undefined:colour,n,a:ka,b:kb,p:t=>{const [x,y,z]=this.fit(t,ph),q=f(t);return back({...q,x:(q.x||0)*x,y:(q.y||0)*y,z:(q.z||0)*z,sx:(q.sx??1)*x,sy:(q.sy??1)*y,sz:(q.sz??1)*z},flip)}});return this}}}
// something lying on another thing: same angle, lifted by dz towards the viewer and moved by dx, dy on its surface
const onto=(pf,dz,dx=0,dy=0,k={})=>t=>{const p=typeof pf==='function'?pf(t):pf,s=(p.s??100)/100,v=new T.Vector3(dx*s*(p.sx??1),-dy*s*(p.sy??1),dz*s*(p.sz??1)).applyEuler(RAD(p.rx||0,p.ry||0,p.rz||0)),q=typeof k==='function'?k(t):k;return {...p,...q,s:(p.s??100)*(q.s??100)/100,sx:(p.sx??1)*(q.sx??1),sy:(p.sy??1)*(q.sy??1),x:(p.x||0)+v.x,y:(p.y||0)-v.y,z:(p.z||0)-v.z}}
// place and angle in the picture of a spot on a rig, for things that travel with it
const TMP=new T.Group(),KID=new T.Group();TMP.add(KID)
function attach(R,t,p,ph=0,flip=[0,0]){const h=R.at(t),[a,b,d]=R.fit(t,ph);pose(TMP,h);setLocal(KID,back({...p,x:p.x*a,y:p.y*b,z:(p.z||0)*d},flip));TMP.updateMatrixWorld(true);const v=new T.Vector3(),q=new Quat(),s=new T.Vector3();KID.matrixWorld.decompose(v,q,s);const e=new Euler().setFromQuaternion(q,'XYZ');return {x:CX+v.x,y:CY-v.y,z:-v.z,s:h.s*(p.s??100)/100,rx:e.x/DG,ry:-e.y/DG,rz:-e.z/DG}}
const blend=(p,q,e)=>{const r={};for(const k of ['x','y','z','s','rx','ry','rz'])r[k]=mix(p[k]||0,q[k]||0,e);return r}
// ---- card faces: lists of words and boxes with an entrance. The After Effects comps "EDIT ..." are made from the same lists ----
function face(name,w,h,items){return FACES[name]={name,w,h,items}}
const TXT=(id,str,x,y,size,o={})=>({k:'t',id,str,x,y,size,wt:600,col:'ink',al:'left',ls:-.03,...o}),BOX=(x,y,w,h,r,colour,o={})=>({k:'b',x,y,w,h,r,col:colour,...o})
function stateOf(i,t){let s=1,a=1;if(i.pop!==undefined){s=SPR(t,i.pop,i.pop+.55);a=t>i.pop?1:0}return {s,a}}
function sheet(F,res=1.5){const k=cvs(round(F.w*res),round(F.h*res)),x=k.getContext('2d'),tex=new T.CanvasTexture(k);tex.anisotropy=8;tex.premultiplyAlpha=true
 const m=new T.Mesh(new T.PlaneGeometry(F.w,F.h),new T.ShaderMaterial({transparent:true,depthWrite:false,premultipliedAlpha:true,uniforms:{im:{value:tex}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform sampler2D im;void main(){gl_FragColor=texture2D(im,q);}'}));m.frustumCulled=false;let was
 m.draw=t=>{const st=F.items.map(i=>stateOf(i,t)),lv=F.items.map(i=>i.live?i.live(FT):''),key=JSON.stringify([lv,st.map(o=>[o.s,o.a].map(v=>round(v*500)))]);if(key===was)return;was=key;x.setTransform(res,0,0,res,0,0);x.clearRect(0,0,F.w,F.h)
  F.items.forEach((i,n)=>{if(i.k==='t')film.texts[i.id]??={str:i.str,x:i.x,y:i.y,size:i.size,wt:i.wt,col:i.col,al:i.al,ls:i.ls};const {s,a}=st[n];if(a<=0||s<=0)return;x.save()
   if(i.k==='b'){x.translate(i.x,i.y);x.scale(s,s);x.beginPath();x.roundRect(-i.w/2,-i.h/2,i.w,i.h,i.r);x.fillStyle=col(i.col);x.fill()}
   else{x.translate(i.x,i.y-i.size*.35);x.scale(s,s);x.font=`${i.wt} ${i.size}px Film`;x.letterSpacing=i.ls*i.size+'px';x.textAlign=i.al;x.fillStyle=col(i.col);x.fillText(i.live?lv[n]:i.str,0,i.size*.35)}x.restore()});tex.needsUpdate=true};return m}
const typed=(s,a,b)=>t=>s.slice(0,round(s.length*at(t,a,b))),num=(v,...st)=>t=>round(K(t,v,...st)).toLocaleString('en-US')
const ASK='Build a sales tracker for my flower shop',FO='=SUM(B2:B7)',LAST='Start with one cell.'
const EDIT=[12.86,13.3],TOT=[15.42,15.86]
face('Prompt',1200,200,[TXT('ask',ASK,0,122,63,{wt:500,live:typed(ASK,3.2,4.6)})])
face('Sheet title',920,100,[TXT('st','Flower shop',14,74,66,{wt:700})])
face('Header',920,92,[TXT('h1','Month',44,64,50,{col:'white'}),TXT('h2','Bouquets sold',876,64,50,{col:'white',al:'right'})])
MON.forEach((m,i)=>face('Row '+m,900,96,[TXT('m'+i,m,36,69,60,{}),TXT('v'+i,String(VAL[i]),864,69,60,{wt:700,al:'right',live:i===5?num(420,[...EDIT,480]):undefined})]))
face('Row Total',900,96,[TXT('tt','Total',36,69,60,{wt:700,col:'deep'})])
face('Row Jul',900,96,[TXT('m6','Jul',36,69,60,{}),TXT('v6','90',864,69,60,{wt:700,al:'right'})])
{const o={wt:700,size:166,ls:-.03},w=s=>width(s,o),W=w(FO),x0=560-W/2,parts=[['=SUM(','ink'],['B2:B7','deep'],[')','ink']];let x=x0,n=0;face('Formula',1120,320,parts.map(([s,c],i)=>{const a=n/11,b=(n+s.length)/11,it=TXT('f'+i,s,x,218,166,{wt:700,col:c,live:typed(s,7.12+.52*a,7.12+.52*b)});x+=w(s);n+=s.length;return it}))}
face('Result',900,320,[TXT('res','1,500',450,246,250,{wt:700,al:'center',ls:-.045})])
VAL.forEach((v,i)=>face('Chip '+v,250,130,[TXT('c'+i,String(v),125,92,78,{wt:700,al:'center',col:i%2?'white':'ink'})]))
VAL.forEach((v,i)=>face('Column '+MON[i],164,120,[TXT('k'+i,String(v),82,86,68,{wt:700,al:'center',col:'white',pop:10.16+i*.075})]))
face('Months',1500,64,MON.map((m,i)=>TXT('x'+i,m,750+(i-2.5)*236,48,46,{al:'center',pop:9.98+i*.05})))
const WHO=[['Maya','red'],['Leo','azure'],['Sam','violet']];WHO.forEach(([n])=>face('Name '+n,230,92,[TXT('n'+n,n,115,64,52,{wt:700,al:'center',col:'white'})]))
face('Phone total',440,240,[TXT('p1','Flower shop',220,56,42,{al:'center',col:'mute'}),TXT('p2','1,650',220,186,142,{wt:700,al:'center',ls:-.045,live:num(1560,[...TOT,1650])})])
face('Last cell',1040,160,[TXT('last',LAST,56,108,82,{wt:600,live:typed(LAST,18.06,19.28)})])
// ==== 1 the field: an endless sheet of empty cells. One of them stands up ====
const FIELD=rig('Field',0,3.3,t=>{const o=E(t,2.5,3.25);return {x:960+30*sin(t*.8),y:700+900*o,z:500+300*o,s:125,rx:-62-14*o,ry:0,rz:-9+5*t*.6}})
for(let i=0;i<13;i++)FIELD.add('Row of cells '+(i+1),'fieldrow',i%2?'leaf':'moss',t=>{const L=13*214,y=((i*214+t*290)%L)-L/2-150;return {x:(i%2?162:0)+90*sin(t*.7+i*.8),y,z:-34*sin(t*2.4+i*.75)-30}})
// ==== the hero: cell, prompt, sheet ====
const HERO=rig('Hero cell',0,7.5,t=>{const up=SPR(t,.1,1.0),w=1-.7*E(t,...T1),end=E(t,6.68,7.4)
 return {x:960+w*14*sin(t*1.3),y:K(t,700,[.1,.9,655,O],[1.26,1.56,560,O],[1.56,1.98,655,S],[...T1,540],[...T2,548])+w*8*sin(t*2)+1250*end**1.4,z:K(t,120,[.1,.9,-160,O],[...T1,0],[...T2,60],[5.5,6.7,-30,S]),s:K(t,80,[.1,.8,122,O],[...T1,100],[3.3,4.7,104,S],[...T2,94]),
  rx:-62*(1-up)+7*sin(t*1.7)*w+K(t,0,[...T2,-9],[5.4,6.7,-15,S]),ry:w*13*sin(t*1.6-.6)+K(t,0,[...T1,-5],[3.2,4.7,6,S],[...T2,17],[5.4,6.7,5,S])+3*sin(t*2.1),rz:K(t,-7,[.1,.9,-2],[...T1,1],[...T2,0])-40*end,fy:360*E(t,1.26,1.98)+180*E(t,...T1),fx:180*E(t,...T2)}},
 {dims:[[600,340,110],[1480,230,100],[1000,960,46]],turns:[T1,T2]})
{const e=mid(T1),g=mid(T2),blink=t=>(t*1.9)%1<.56?1:.001,B=[0,1],C=[1,1]
 HERO.add('1 Cell','pad','white',{},0,e,0).add('1 Green frame','padframe','green',{},0,e,0).add('1 Corner handle','handle','green',{x:300,y:170,z:-30},0,e,0).add('1 Text cursor','caret','ink',t=>({x:-190,z:-54,s:100*blink(t)}),0,e,0)
 HERO.add('2 Prompt bar','bar','white',{},e,g,1,B).add('2 Star','spark','sky',t=>({x:-634,z:-62,s:92*pop(t,2.95)*(1+.12*sin(PI*at(t,3.36,3.7))),rz:90*O(t,3.36,4.2)}),e,g,1,B).add('2 Prompt words',null,'Prompt',{x:84,z:-51.5},e,g,1,B)
 .add('2 Typing cursor','caret2','ink',t=>({x:84-600+width(typed(ASK,3.2,4.6)(FT),{size:63,wt:500,ls:-.03})+9,y:-2,z:-54,s:100*(t<4.7&&t>3.1?1:blink(t))}),e,g,1,B)
 HERO.add('3 Sheet','sheet','tab',{},g,7.5,2,C).add('3 Title',null,'Sheet title',{x:0,y:-418,z:-24.5},g,7.5,2,C)
 const land=(i,y)=>{const a=5.02+i*.092,s=i%2?1:-1;return t=>{const e=O(t,a,a+.62);return {x:s*(1-e)*1500,y:y+(1-e)*(i-3)*150,z:-38-900*(1-e)*(.4+.6*rnd(i)),rx:(1-e)*-70,ry:(1-e)*s*110,rz:(1-e)*s*30}}}
 const h=land(0,-320);HERO.add('3 Header row','head','green',h,5.08,7.5,2,C).add('3 Header words',null,'Header',onto(h,14.5),5.08,7.5,2,C)
 MON.forEach((m,i)=>{const p=land(i+1,-214+i*104),a=5.08+i*.092;HERO.add('3 Row '+m,'row','white',p,a,7.5,2,C).add('3 Words '+m,null,'Row '+m,onto(p,18.5),a,7.5,2,C)})}
// ---- stars that circle the prompt and the sheet ----
const SPARK=[0,1,2,3,4,5].map(i=>rig('Star '+(i+1),3.3,7.2,t=>{const a0=3.32+i*.06,e=pop(t,a0,.8),o=E(t,6.5+i*.03,7.0+i*.03),a=i/6*TAU+t*.85+.5,R=e*(1+o*1.3);return {x:960+(850+40*sin(i*2.1)+20*E(t,...T2))*cos(a)*R,y:540+(490+130*E(t,...T2))*sin(a)*R,z:-200*sin(a)-60,s:(i%2?86:132)*min(1.1,e),rx:16*sin(t*1.8+i),ry:40*sin(t*1.6+i*1.3),rz:t*50+i*30}}).add('Star','spark','sky'))
// ==== the total cell: lifts off the sheet, a formula, the result ====
const TOTY=-214+6*104,ownB=t=>raw({x:960+10*sin(t*1.2),y:530+10*sin(t*1.6),z:-60,s:K(t,100,[6.55,7.2,112],[7.3,8.3,116,S],[...T4,118],[8.84,9.3,124,S])*(1+.05*VAL.reduce((q,_,i)=>q+sin(PI*at(t,8.0+i*.055,8.16+i*.055)),0)),rx:5*sin(t*1.5),ry:-9*cos((t-7.2)*1.5),rz:1.5*sin(t*1.1)})
const BL=rig('Total cell',5.66,mid(T5),t=>{const l=5.02+7*.092,e=O(t,l,l+.62),q=attach(HERO,min(t,6.72),{x:(1-e)*1500,y:TOTY+(1-e)*300,z:-44-700*(1-e),ry:(1-e)*110},2,[1,1]),k=E(t,6.5,7.12),p=blend(q,ownB(t),k);p.y-=90*sin(PI*k);p.z-=300*sin(PI*k);const fx=180*(E(t,...T3)+E(t,...T4)+E(t,...T5)),c=cos(fx*DG);return {...p,ry:p.ry,fx}},
 {dims:[[900,96,34],[1120,320,100],[900,320,100],[900,320,100]],turns:[T3,T4,T5]})
{const a=mid(T3),b=mid(T4),c=mid(T5),z=[0,0],f=[1,0];BL.add('3 Total row','row','white',{},5.66,a,0,z).add('3 Total frame','rowframe','green',{},5.66,a,0,z).add('3 Total words',null,'Row Total',{z:-18.5},5.66,a,0,z)
 BL.add('4 Formula block','block','white',{},a,b,1,f).add('4 Formula frame','blockframe','green',{},a,b,1,f).add('4 Formula words',null,'Formula',{z:-51.5},a,b,1,f)
 BL.add('4 Result block','result','white',{},b,c,2,z).add('4 Result frame','resultframe','green',{},b,c,2,z).add('4 Result words',null,'Result',{z:-51.5},b,c,2,z)}
// ---- the six numbers dive into the formula ----
const CHIP=VAL.map((v,i)=>rig('Number '+v,7.3+i*.03,8.36,t=>{const a0=7.32+i*.05,e=pop(t,a0,.6),d=E(t,7.68+i*.055,8.1+i*.055),q=[[-735,-310],[-20,-390],[735,-310],[735,310],[20,390],[-735,310]][i],R=1-d;return {x:960+q[0]*R*(.6+.4*e)+30*sin(t*3+i)*R,y:530+q[1]*R*(.6+.4*e)+14*sin(t*2.6+i*2)*R,z:-170*sin(PI*min(1,d*1.1))-90*R,s:100*min(1.1,e)*(1-.75*d),rx:18*sin(t*2.4+i),ry:22*sin(t*2+i*1.3)+200*d,rz:8*sin(t*2.2+i*2)}}).add('Tile',i%2?'chipdark':'chip',i%2?'forest':'white').add('Number',null,'Chip '+v,{z:-26.5}))
// ---- big signs drifting past ----
const SIGN=['sigma','plus','eq','pct'].map((n,i)=>rig('Sign '+(i+1),6.9,9.95,t=>{const e=O(t,6.9+i*.05,7.8+i*.05),o=E(t,9.25+i*.03,9.9),sx=[-1,1,1,-1,1,-1][i],x0=[250,1690,1610,330,960,120][i],y0=[210,250,860,880,60,560][i];return {x:x0+sx*(1-e)*900+sx*o*900+(t-8)*-sx*70,y:y0+40*sin(t*1.4+i*2),z:150+90*i%200,s:[120,130,110,95,80,90][i],rx:18*sin(t*1.3+i),ry:42*sin(t*1.5+i*1.7),rz:14*sin(t*1.1+i)}}).add('Sign',n,'deep'))
// ==== the chart: the block falls into six, each grows to its number, then turns into its row ====
const spin=t=>K(t,0,[9.8,10.2,-20,S],[10.2,11.7,17,S]),deck=(p,t)=>{const a=spin(t)*DG,x=p.x-960,z=p.z;return {...p,x:960+x*cos(a)+z*sin(a),z:-x*sin(a)*-1*-1+z*cos(a),ry:(p.ry||0)+spin(t)}} // the whole chart turns about its middle
const LIST=t=>({ry:K(t,-20,[11.6,13.6,8,S]),rx:5*sin(t*1.4),z:0})
const listAt=(i,t)=>{const L=LIST(t),a=L.ry*DG;return {x:1318,y:176+i*122+6*sin(t*2+i*.5),z:0,s:104,rx:L.rx,ry:L.ry+2*sin(t*1.8+i*.6),rz:0}}
const MOB=rig('Phone and logo',13.5,END,t=>{const e=O(t,13.62,14.6),w=1-.45*E(t,...T8);return {x:960+w*22*sin(t*1.25),y:mix(1750,548,e)+w*16*sin(t*1.7)-K(t,0,[...T8,218])+6*sin(t*1.5),z:K(t,0,[...T8,40]),s:K(t,90,[14.4,16.2,96,S],[...T8,76],[17.0,END,79,S]),rx:(1-e)*-50+8*sin(t*1.4)*w-4,ry:(1-e)*120+K(t,-26,[14.4,16.2,22,S],[...T8,-14],[16.98,END,16,S])+5*sin(t*1.9)*w,rz:(1-e)*20+w*3*sin(t*1.1),fy:180*E(t,...T8)}},
 {dims:[[560,1010,64],[512,512,84]],turns:[T8]})
const slot=i=>({x:0,y:-126+i*82,z:-46.5,s:54})
const BLK=VAL.map((v,i)=>{const H=v*1.5,g0=9.82+i*.075,grow=t=>SPR(t,g0,g0+.62)
 const chart=t=>{const x=mix(960+(i-2.5)*150*1.24,960+(i-2.5)*236,E(t,9.72,10.15)),h=mix(320*1.24,H*1.02,grow(t)),y=mix(530,884,E(t,9.72,10.15))-(h*.5)*E(t,9.72,10.15);return deck({x,y,z:0,s:102,rx:0},t)}
 return rig('Block '+MON[i],mid(T5),mid(T8),t=>{const a=T6(i),k=E(t,...a),sp=E(t,9.72,10.15);let p
  if(k<=0&&t<11.3){p=chart(t);const n=ownB(t);p.rx=mix(n.rx,3,sp);p.ry=mix(n.ry,p.ry,sp);p.rz=mix(n.rz,0,sp);p.x=mix(n.x+(i-2.5)*150*n.s/100,p.x,sp);p.z=mix(n.z+(i-2.5)*150*n.s/100*sin(n.ry*DG)*0,p.z,sp);p.s=mix(n.s,p.s,sp);return {...p,fx:180*E(t,...T5)+180,fy:0}}
  p=blend({...chart(t),rx:3},listAt(i,t),k);p.y-=60*sin(PI*k);p.z-=160*sin(PI*k)
  const q=E(t,13.62+(5-i)*.035,14.28+(5-i)*.035);if(q>0){const h=attach(MOB,t,slot(i),0);p=blend(p,h,q);p.z-=130*sin(PI*q)}
  return {...p,fx:360,fy:180*k*(i%2?-1:1)}})
  .add('Column','col'+i,'green',t=>{const a=T6(i),h=mix(320/H,1,grow(t));return {sx:mix(150/164,1,E(t,9.72,10.15)),sy:mix(h,96/H,E(t,a[0]-.12,mid(a)+.04)),sz:mix(1,.35,E(t,a[0],mid(a)+.04))}},mid(T5),mid(T6(i)))
  .add('Column number',null,'Column '+MON[i],{y:-H/2+66,z:-61.5},10.1,T6(i)[0]+.02)
  .add('Row','row','white',{},mid(T6(i)),mid(T8),0,[0,1]).add('Row words',null,'Row '+MON[i],{z:-18.5},mid(T6(i)),mid(T8),0,[0,1])})
const FLOOR=rig('Chart floor',9.7,11.95,t=>{const e=SPR(t,9.74,10.3),o=E(t,11.3,11.85);return deck({x:960,y:922+700*(1-e)+500*o,z:0,s:102,rx:3},t)}).add('Floor','floor','white').add('Months',null,'Months',{z:-116.5})
// ==== the team ====
const HITS=[[1,12.3],[5,12.6],[3,12.95]]
const TEAM=WHO.map(([n,c0],k)=>{const [r,h]=HITS[k],a=11.85+k*.16
 rig(n+' selection',h-.02,14.0,t=>{const p=raw({...listAt(r,t)}),e=pop(t,h,.4),o=gone(t,13.5+k*.04);return {...p,z:-6,s:p.s*(1.16-.16*min(1.2,e))*o}}).add('Frame','rowframe',c0)
 return rig(n+' pointer',a,14.05,t=>{const e=E(t,a,h),o=E(t,13.4+k*.05,13.95),l=listAt(r,t),x1=l.x+[-300,150,-60][k],y1=l.y+36,cl=sin(PI*at(t,h-.1,h+.14)),dr=E(t,h+.25,13.5);return {x:mix([700,2300,1500][k],x1,e)+dr*[40,-50,-30][k]+[-1100,900,900][k]*o,y:mix([1500,900,-300][k],y1,e)+arc(e,70)+dr*[26,16,-20][k]+500*o+8*sin(t*3+k*2),z:-230+100*cl,s:108*(1-.12*cl),rx:10,ry:-16+10*sin(t*2+k),rz:mix(26,-4,e)+4*sin(t*2.6+k)}}).add('Arrow','pointer',c0,{x:0,y:80}).add('Name tag','tag',c0,{x:178,y:172}).add('Name',null,'Name '+n,{x:178,y:172,z:-19.5})})
// ==== the phone in the sky, then the logo ====
{const e=mid(T8),B=[0,1];MOB.add('Phone','phone','ink',{},13.5,e,0).add('Screen','screen','tab',{z:-26},13.5,e,0).add('Phone words',null,'Phone total',{y:-330,z:-37},13.5,e,0)
 const j=t=>{const q=O(t,15.1,15.6);return {x:(1-q)*700,y:-126+6*82,z:-46.5-500*(1-q),s:54,ry:(1-q)*150,rx:(1-q)*-50}};MOB.add('July row','row','white',j,15.12,e,0).add('July words',null,'Row Jul',onto(j,18.5),15.12,e,0).add('July frame','rowframe','green',onto(j,2,0,0,t=>({s:100*max(.001,1-E(t,16.0,16.2))})),15.12,16.2,0)
 MOB.add('Logo tile','front','green',{},e,END,1,B)
 const logoIn=t=>{const k=SPR(t,16.92,17.5);return {x:0,y:0,z:-46-260*(1-min(1,k)),s:100*max(.001,min(1.08,k)),rz:-90*(1-O(t,16.92,17.5))}};MOB.add('Logo rows','logorows','white',logoIn,16.92,END,1,B).add('Logo dot','logodot','sky',logoIn,16.92,END,1,B)}
const WIFI=rig('No connection',14.3,16.7,t=>{const e=pop(t,14.34,.7),o=E(t,16.1,16.6),h=sin(PI*at(t,14.95,15.3));return {x:1476+900*o,y:250+14*sin(t*2)-200*o,z:-40-60*h,s:118*min(1.1,e)*(1+.12*h),rx:8*sin(t*1.7),ry:20*sin(t*1.5)+(1-O(t,14.34,15))*-150,rz:5*sin(t*1.3)+6*h}}).add('Signal','wifi','forest',{y:60}).add('Stroke','slash','red',t=>{const k=SPR(t,14.96,15.36);return {y:60,x:0,s:112*max(.001,k),z:-10-200*(1-min(1,k))}},14.96,16.7)
const CLOUD=Array.from({length:12},(_,i)=>rig('Cloud '+(i+1),13.6,17.05,t=>{const near=i%4===1,L=3400,v=near?980:330+240*rnd(i+4),x=((i*L/12*1.7-(t-13.6)*v)%L+L)%L-700,e=E(t,13.6,14.3),o=E(t,16.3,17.0),low=i%2;return {x,y:(near?(i===5?1060:(i===1?1050:-20)):(low?930+130*rnd(i+9):-10+150*rnd(i+3)))+(1-e)*(1100)+(low?1:-1)*900*o+10*sin(t+i),z:near?-420:260+420*rnd(i+21),s:near?120:125+60*rnd(i),rx:0,ry:10*sin(t*.8+i),rz:0}}).add('Cloud',i%3?'cloud1':'cloud2','white'))
// ==== the end: one new cell ====
const LAS=rig('Last cell',17.7,END,t=>{const e=SPR(t,17.72,18.4);return {x:960,y:856+500*(1-min(1.06,e))+4*sin(t*2),z:-30,s:100*(1+.05*at(t,18.4,END)),rx:-50*(1-O(t,17.72,18.4))+5*sin(t*1.6),ry:7*sin(t*1.3+1),rz:0}}).add('Cell','last','white').add('Green frame','lastframe','green').add('Words',null,'Last cell',{z:-36.5}).add('Text cursor','caret2','ink',t=>({x:-520+56+width(typed(LAST,18.06,19.28)(FT),{size:82,wt:600,ls:-.03})+10,z:-38,s:t<19.4&&t>18?100:((t*1.9)%1<.56?100:.1)}))
const MINI=Array.from({length:14},(_,i)=>rig('Small cell '+(i+1),16.6,END,t=>{const a=i/14*TAU+.2+(t-16.6)*.16,e=O(t,16.62+i*.012,17.7+i*.03),R=e*(1+.12*sin(t*.9+i));return {x:960+(930+60*rnd(i))*cos(a)*R,y:mix(360,520+(sin(a)>0?800:500+30*rnd(i+5))*sin(a)*R,e),z:-30+90*rnd(i+8)+520*sin(PI*e),s:(80+60*rnd(i+2))*min(1,e*1.5),rx:t*50+i*40,ry:t*70*(i%2?1:-1)+i*70,rz:20*sin(t+i)}}).add('Cell','mini',['green','white','deep'][i%3]))
const COMPS=[{name:'Everything in 3D',a:0,b:END,rigs:Object.keys(RIGS),sh:[.3,40,90]}]
function comp3(C,t){if(t<C.a||t>=C.b)return;for(const g of scene3.children)g.visible=false;let any=0;for(const n of C.rigs){const r=RIGS[n];if(t<r.a||t>=r.b)continue;any=1;r.g.visible=true;setLocal(r.g,{});pose(r.g,r.at(t));for(const k of r.kids){k.n.visible=t>=k.a&&t<k.b;if(!k.n.visible)continue;setLocal(k.n,k.p(t));if(k.face)k.n.draw(t)}}
 if(!any)return;gl.render(scene3,cam);c.save();c.shadowColor=`rgba(0,24,14,${C.sh[0]})`;c.shadowOffsetY=C.sh[1]*W/BW;c.shadowBlur=C.sh[2]*W/BW;c.drawImage(gl.domElement,0,0,BW,BH);c.restore()}
// ---- grounds: flat patterns that keep moving. Each is a list of layers: shapes that repeat every px, py and travel at vx, vy ----
const star=(x,y,r)=>['s',x,y,r]
const PAT={cells:[{px:640,py:440,vx:120,vy:0,s:[['r',150,110,270,180,30],['r',470,110,310,180,30]]},{px:640,py:440,vx:-120,vy:0,s:[['r',110,330,190,180,30],['r',430,330,390,180,30]]}],
 stars:[{px:760,py:760,vx:-70,vy:105,s:[star(190,190,170),star(570,570,170),star(570,190,70),star(190,570,70)]}],
 bars:[{px:960,py:1300,vx:-130,vy:0,s:[['r',100,980,140,700,34],['r',290,1040,140,500,34],['r',480,900,140,820,34],['r',670,1080,140,420,34],['r',860,960,140,660,34]]}],
 columns:[{px:480,py:560,vx:0,vy:130,s:[['r',120,150,210,260,34],['r',120,425,210,230,34]]},{px:480,py:560,vx:0,vy:-130,s:[['r',360,120,210,200,34],['r',360,390,210,300,34]]}],
 air:[{px:1500,py:620,vx:-200,vy:0,s:[['r',330,160,620,92,46],['r',560,236,420,92,46],['r',1080,460,560,92,46],['r',900,536,380,92,46]]}]}
const span2=(l,k,L)=>{const p=l['p'+k];return Math.ceil(L/p)+2}
for(const n in PAT)for(const l of PAT[n]){const p=l.path=new Path2D();for(let i=-1;i<span2(l,'x',BW)-1;i++)for(let j=-1;j<span2(l,'y',BH)-1;j++)for(const s of l.s){const x=s[1]+i*l.px,y=s[2]+j*l.py;if(s[0]==='r')p.roundRect(x-s[3]/2,y-s[4]/2,s[3],s[4],s[5]);else{const r=s[3],q=r*.16;p.moveTo(x,y-r);p.bezierCurveTo(x+q,y-r*.4,x+r*.4,y-q,x+r,y);p.bezierCurveTo(x+r*.4,y+q,x+q,y+r*.4,x,y+r);p.bezierCurveTo(x-q,y+r*.4,x-r*.4,y+q,x-r,y);p.bezierCurveTo(x-r*.4,y-q,x-q,y-r*.4,x,y-r)}}}
function ground(g,pat,t){fill(g);c.fillStyle=col(g+'P');for(const l of PAT[pat]){c.save();c.translate(((l.vx*t)%l.px+l.px)%l.px,((l.vy*t)%l.py+l.py)%l.py);c.fill(l.path);c.restore()}}
// [colour, pattern, from, to, opening, seconds it takes]   c circle x,y ; w wave up or down ; g a sheet of cells that fill up, starting at column, row
const GR=[['forest','cells',0,3.3],['blue','stars',2.5,7.6,['c',960,652],.7],['green','cells',6.66,10.1,['g',4,3],.42],['mint','bars',9.36,12.2,['w',1],.66],['sun','columns',11.34,14.5,['g',0,2],.42],['sky','air',13.6,17.1,['w',-1],.7],['snow','cells',16.28,END,['c',960,500],.74]]
const GX=8,GY=5,cellIn=(w,i,j)=>.055*sqrt((i-w[1])**2+(j-w[2])**2)
function grounds(t){GR.forEach(([n,pat,a,b,w,L])=>{if(t<a||t>=b)return;if(w){c.save();c.beginPath();const e=E(t,a,a+L);if(w[0]==='c'){if(e<=0)return c.restore();if(e<1){c.arc(w[1],w[2],1340*e,0,TAU);c.clip()}}
  else if(w[0]==='g'){if(t<a+L+.055*9){const cw=BW/GX,ch=BH/GY;for(let i=0;i<GX;i++)for(let j=0;j<GY;j++){const d=a+cellIn(w,i,j),k=E(t,d,d+L);if(k>0){const ww=cw*1.02*k,hh=ch*1.02*k;c.rect((i+.5)*cw-ww/2,(j+.5)*ch-hh/2,ww,hh)}}c.clip()}}
  else if(e<1){if(w[1]>0){const y=mix(1080,-420,e);c.moveTo(-20,3000);c.lineTo(-20,y+260);c.quadraticCurveTo(960,y-260,1940,y+260);c.lineTo(1940,3000)}else{const y=mix(0,1500,e);c.moveTo(-20,-3000);c.lineTo(-20,y-260);c.quadraticCurveTo(960,y+260,1940,y-260);c.lineTo(1940,-3000)}c.clip()}}
 ground(n,pat,t);if(w)c.restore()})}
// ---- words on the picture: [id, words, x (left), y, size, weight, colour, in, step, out] ----
const lay=(id,y,size,wt,x,al,segs)=>{const o={size,wt,ls:-.045,al:'left'},w=segs.map(s=>width(s[0],o)),sum=w.reduce((a,b)=>a+b,0);let q=al==='c'?x-sum/2:x;return segs.map(([s,cl,t0,st,out],i)=>{const r=[id+i,s.trim(),q,y,size,wt,cl,t0,st,out,width(s.trim(),o)];q+=w[i];return r})}
const WORDS=[...lay('wa',300,138,700,960,'c',[['How much can ','white',.3,.045,2.36],['one cell ','lime',1.28,.05,2.36],['do?','white',2.0,.05,2.36]]),
 ...lay('wb',196,104,700,960,'c',[['Bouquets sold','ink',10.0,.03,11.25]]),
 ...lay('wc',420,140,700,92,'l',[['Your team','ink',11.72,.03,13.5]]),...lay('wd',568,140,700,92,'l',[['edits','ink',12.3,.04,13.5]]),...lay('we',716,140,700,92,'l',[['together.','ink',12.66,.035,13.5]]),
 ...lay('wf',640,204,700,352,'c',[['Works','white',14.55,.045,16.1]]),...lay('wg',640,204,700,1546,'c',[['offline','white',14.9,.045,16.1]]),
 ...lay('wh',684,160,700,960,'c',[['Onetable','ink',16.8,.036,99]])]
const UNDER=WORDS.map((w,i)=>/^w[fg]/.test(w[0])?i:-1).filter(i=>i>=0),OVER=WORDS.map((w,i)=>i).filter(i=>!UNDER.includes(i))
function overlay(t,list){for(const i of list){const w=WORDS[i],out=w[9]>90?0:E(t,w[9],w[9]+.32);if(t<w[7]||out>=.94)continue;const cx=w[2]+w[10]/2,cy=w[3]-w[4]*.35;at2(cx,cy,()=>{c.translate(-cx,-cy);words(w[0],w[1],w[2],w[3],{size:w[4],wt:w[5],col:w[6],ls:w[4]<60?-.02:-.045},t,w[7],w[8])},{s:1-out+1e-4})}}
film.fast=[[0,.8],[1.26,1.98],T1,T2,[5.4,6.3],T3,[7.6,8.3],T4,T5,[9.88,10.4],[11.36,12.3],[13.5,14.5],[15.1,15.5],T8]
function render(t){grounds(t);overlay(t,UNDER);comp3(COMPS[0],t);overlay(t,OVER)}
// ---- the same numbers for After Effects: one value per frame where something moves, one value where it does not ----
Object.defineProperty(film,'values',{get(){const F=brief.fps,N=round(END*F),q=v=>round(v*100)/100,R=[],keep=FT
 for(const r of Object.values(RIGS)){const a=Math.ceil(r.a*F-1e-6),b=min(N,Math.ceil(r.b*F-1e-6)),L=[];for(let f=a;f<b;f++){const p=r.at(f/F);L.push([p.x,p.y,p.z,p.s,p.rx,p.ry,p.rz].map(q))}
  R.push({name:r.name,a,b,v:L,kids:r.kids.map(k=>{const ka=max(a,Math.ceil(k.a*F-1e-6)),kb=min(b,Math.ceil(k.b*F-1e-6)),V=[];for(let f=ka;f<kb;f++){FT=f/F;const p=k.p(f/F),s=p.s??100;V.push([...[p.x||0,p.y||0,p.z||0].map(q),...[s*(p.sx??1),s*(p.sy??1),s*(p.sz??1)].map(v=>q(max(.05,abs(v)))),...[p.rx||0,p.ry||0,p.rz||0].map(q)])}
   const ch=[[0,3],[3,6],[6,7],[7,8],[8,9]].map(([i,j])=>{const c0=V.map(v=>v.slice(i,j));return c0.every(v=>v.every((x,n)=>x===c0[0][n]))?[c0[0]]:c0});return {label:k.label,m:k.m,colour:k.colour,face:k.face,a:ka,b:kb,ch}})})}
 // changing words: the first frame that differs, then one entry per frame until they rest
 const live=i=>{const A=Array.from({length:N},(_,f)=>i.live(f/F));let a=0,b=N-1;while(a<b&&A[a+1]===A[a])a++;while(b>a&&A[b-1]===A[b])b--;return {from:a,list:A.slice(a,b+1)}}
 FT=keep;const GC=[];for(const g of GR)if(g[4]?.[0]==='g')GC.push(1)
 return {RIGS:R,FACES:Object.values(FACES).map(f=>({...f,items:f.items.map(i=>({...i,live:i.live?live(i):undefined}))})),COMPS,GR,GX,GY,PAT:Object.fromEntries(Object.entries(PAT).map(([k,v])=>[k,v.map(l=>({...l,path:undefined,nx:span2(l,'x',BW),ny:span2(l,'y',BH)}))])),WORDS,UNDER,OVER}}})
