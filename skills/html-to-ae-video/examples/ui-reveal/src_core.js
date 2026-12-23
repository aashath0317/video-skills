// Bybit product reveal, 48 s. One camera, one orange bar. The bar is the I of the logo and never leaves the film.
// ---------- motion: GSAP timeline, scrubbed frame by frame ----------
const bez=(a,b,d,e)=>x=>{if(x<=0)return 0;if(x>=1)return 1;let u=x;for(let i=0;i<9;i++){const k=1-u,X=3*k*k*u*a+3*k*u*u*d+u*u*u-x,dX=3*k*k*a+6*k*u*(d-a)+3*u*u*(1-d);u-=X/(dX||1e-6)}const k=1-u;return 3*k*k*u*b+3*k*u*u*e+u*u*u}
const APPLE=bez(.22,1,.36,1),IO=bez(.76,0,.24,1),SOFT=bez(.6,0,.3,1)
const spring=(zeta=.42,w=17)=>x=>{if(x<=0)return 0;if(x>=1)return 1;const wd=w*sqrt(1-zeta*zeta);return 1-exp(-zeta*w*x)*(cos(wd*x)+zeta*w/wd*sin(wd*x))*(1-x**6)}
const SPR1=spring(),SPR2=spring(.6,15),GLUE=x=>x**3.4
const tl=gsap.timeline({paused:true}),st={}
const val=(name,start,...keys)=>{st[name]=start;let from=start;for(const [t0,t1,to,ease=APPLE] of keys){tl.fromTo(st,{[name]:from},{[name]:to,duration:t1-t0,ease,immediateRender:false},t0);from=to}} // val('x',0,[from,to,value,ease],...)
const rise=(t,a,d=.9)=>APPLE(clamp((t-a)/d)),pop=(t,a,d=.8)=>t<=a?0:SPR1(clamp((t-a)/d)),fade=(t,a,b)=>S(t,a,b)
const mj=u=>u*u*u*(10-15*u+6*u*u) // how a hand really speeds up and slows down
// ---------- light ----------
const orbSprite=(()=>{const a=cvs(256,256),k=a.getContext('2d'),g=k.createRadialGradient(128,128,0,128,128,128);[[0,1],[.12,.62],[.3,.24],[.6,.06],[1,0]].forEach(([p,z])=>g.addColorStop(p,`rgba(255,255,255,${z})`));k.fillStyle=g;k.fillRect(0,0,256,256);return a})()
const softSprite=(()=>{const a=cvs(256,256),k=a.getContext('2d'),g=k.createRadialGradient(128,128,0,128,128,128);for(let i=0;i<=16;i++){const q=i/16;g.addColorStop(q,`rgba(255,255,255,${(cos(q*PI)*.5+.5)**1.5})`)}k.fillStyle=g;k.fillRect(0,0,256,256);return a})()
const haze={};function mist(x,y,r,n,a=1){if(a<=.003)return;const s=haze[n]??=(()=>{const q=cvs(256,256),k=q.getContext('2d');k.drawImage(softSprite,0,0);k.globalCompositeOperation='source-in';k.fillStyle=col(n);k.fillRect(0,0,256,256);return q})();c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=a;c.drawImage(s,x-r,y-r,r*2,r*2);c.restore()}
const tinted={};function sprite(n){return tinted[n]??=(()=>{const a=cvs(256,256),k=a.getContext('2d');k.drawImage(orbSprite,0,0);k.globalCompositeOperation='source-in';k.fillStyle=col(n);k.fillRect(0,0,256,256);return a})()}
function bloom(x,y,r,n='orange',a=1){if(a<=.003||r<=0)return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=a;c.drawImage(sprite(n),x-r,y-r,r*2,r*2);c.restore()}
let sd=90211;const rnd=()=>(sd=sd*16807%2147483647)/2147483647
const dust=Array.from({length:230},()=>({x:rnd(),y:rnd(),z:.12+rnd()**2*.9,r:.6+rnd()*1.7,p:rnd()*9,w:.4+rnd()}))
// the room: near-black, warm light and dust that slides past at different depths
function room(t,{x=0,y=0,z=1},heat=0,px=.5,py=.5){
 c.fillStyle='#0B0B0F';c.fillRect(-9,-9,BW+18,BH+18);mist(BW*px,BH*py,mix(900,1200,heat),'#3a3b44',mix(.20,.30,heat));mist(BW*(px+.22*sin(t*.21)),BH*(py+.5),900,'#f7a600',.035+.07*heat);mist(BW*(px-.34),BH*(py-.40+.05*sin(t*.3)),800,'#4a4b55',.13)
 c.save();c.globalCompositeOperation='lighter';const lz=Math.log(max(z,.05))
 for(const d of dust){const k=d.z*.55,sx=(((d.x*2400-x*k-t*7*d.w)%2400)+2400)%2400-240,sy=(((d.y*1500-y*k-t*5*d.w)%1500)+1500)%1500-210,s=1+lz*d.z*.5,X=CX+(sx-CX)*s,Y=CY+(sy-CY)*s;if(X<-30||X>BW+30||Y<-30||Y>BH+30)continue
  c.globalAlpha=(.12+.42*d.z)*(.6+.4*sin(t*1.3*d.w+d.p));const r=d.r*(4+7*d.z);c.drawImage(sprite(d.p>5.6?'orange':'#fff1dc'),X-r,Y-r,r*2,r*2)}c.restore()
}
// ---------- camera ----------
function view({x,y,z,r=0},draw){c.save();c.translate(CX,CY);c.rotate(r);c.scale(z,z);c.translate(-x,-y);draw();c.restore()}
// zoom so that point p stays the target all the way (constant perceived speed)
const dive=(p,from,z1,e)=>{const z=from.z*exp(Math.log(z1/from.z)*e),q=(1/z-1/z1)/(1/from.z-1/z1);return {x:p[0]+(from.x-p[0])*q,y:p[1]+(from.y-p[1])*q,z}}
// ---------- glass ----------
const BL=cvs(round(W/4),round(H/4)),bk=BL.getContext('2d')
function snap(px=24){bk.globalAlpha=1;bk.filter=`blur(${px*W/BW/4}px) saturate(1.15)`;bk.drawImage(frame,0,0,BL.width,BL.height);bk.filter='none'}
const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,min(r,w/2,h/2))}
function glass(x,y,w,h,r,{a=1,blur=24,hi=.105,lo=.028,edge=.50,sh=.6,tone='255,255,255',solid=.42}={}){
 if(a<=.004||w<2||h<2)return;const sc=c.getTransform().a/(W/BW)||1;if(blur)snap(blur);c.save();c.globalAlpha*=a // the backdrop is read before the panel's own shadow goes down
 if(sh){c.save();c.shadowColor=`rgba(0,0,0,${sh})`;c.shadowBlur=70*W/BW*sc;c.shadowOffsetY=34*W/BW*sc;c.fillStyle='rgba(16,17,22,.6)';rr(x,y,w,h,r);c.fill();c.restore()}
 if(blur){c.save();rr(x,y,w,h,r);c.clip();c.setTransform(1,0,0,1,0,0);c.drawImage(BL,0,0,W,H);c.restore()}
 if(solid){c.fillStyle=`rgba(23,24,30,${solid})`;rr(x,y,w,h,r);c.fill()}
 const g=c.createLinearGradient(x-w*.35,y-h/2,x+w*.25,y+h/2);g.addColorStop(0,`rgba(${tone},${hi})`);g.addColorStop(.55,`rgba(${tone},${lo})`);g.addColorStop(1,`rgba(${tone},${lo*1.5})`);c.fillStyle=g;rr(x,y,w,h,r);c.fill()
 const e=c.createLinearGradient(x-w*.3,y-h/2,x+w*.3,y+h/2);e.addColorStop(0,`rgba(255,255,255,${edge})`);e.addColorStop(.32,`rgba(255,255,255,${edge*.20})`);e.addColorStop(.7,`rgba(255,255,255,${edge*.10})`);e.addColorStop(1,`rgba(255,255,255,${edge*.30})`);c.strokeStyle=e;c.lineWidth=1/min(sc,1.4);rr(x,y,w-1,h-1,r);c.stroke();c.restore()
}
const card=(x,y,w,h,r=18,a=1,k=1)=>{c.save();c.globalAlpha*=a;c.fillStyle=`rgba(255,255,255,${.042*k})`;rr(x,y,w,h,r);c.fill();c.strokeStyle=`rgba(255,255,255,${.085*k})`;c.lineWidth=1;rr(x,y,w-1,h-1,r);c.stroke();c.restore()}
// ---------- type ----------
const face=(size,wt,ls=-.03)=>{c.font=`${wt} ${size}px Film`;c.letterSpacing=ls*size+'px'}
function tx(str,x,y,size,wt=500,n='white',al='left',ls=-.02,a=1){if(a<=.004)return;c.save();c.globalAlpha*=a;face(size,wt,ls);c.textAlign=al;c.fillStyle=col(n);c.fillText(str,x+(al==='center'?ls*size/2:0),y);c.restore()}
const tw=(str,size,wt=500,ls=-.02)=>{c.save();face(size,wt,ls);const w=c.measureText(str).width;c.restore();return w}
// digits in equal cells, so running numbers do not wobble
function num(str,x,y,size,wt=600,n='white',al='left',ls=-.035){c.save();face(size,wt,0);const cw=c.measureText('0').width+ls*size,ws=[...str].map(k=>/\d/.test(k)?cw:c.measureText(k).width+ls*size*.6),W0=ws.reduce((a,b)=>a+b,0);let X=al==='center'?x-W0/2:(al==='right'?x-W0:x);c.fillStyle=col(n);c.textAlign='center';[...str].forEach((k,i)=>{c.fillText(k,X+ws[i]/2,y);X+=ws[i]});c.restore();return W0}
// headline: words rise out of focus into place while the tracking opens by a hair
function head(t,str,x,y,size,t0,t1,{wt=600,al='center',n='white',from=-.062,to=-.034,gap=.075,glow=0,dur=.95}={}){
 if(t<t0||t>t1+.6)return;const ls=mix(from,to,APPLE(clamp((t-t0)/2.4))),parts=str.split(' ');c.save();face(size,wt,ls);const sp=c.measureText(' ').width,ws=parts.map(w=>c.measureText(w).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(parts.length-1);let X=al==='center'?x-tot/2:x;c.textAlign='left'
 parts.forEach((w,i)=>{const a=rise(t,t0+i*gap,dur),o=IO(clamp((t-t1-i*.022)/.5)),k=a*(1-o);if(k>.003){const b=(1-a)*16+o*14;c.save();c.globalAlpha*=k;if(b>.35)c.filter=`blur(${b*W/BW}px)`;if(glow){c.shadowColor=`rgba(255,196,96,${.34*glow})`;c.shadowBlur=60*W/BW}c.fillStyle=col(n);c.fillText(w,X,y+(1-a)*size*.42-o*size*.3);c.restore()}X+=ws[i]+sp});c.restore()
}
// ---------- icons, drawn as SVG paths on a 24 grid ----------
const P=d=>new Path2D(d),ICON={trade:P('M7 3.6v3M7 16.4v4M4.4 6.6h5.2v9.8H4.4zM17 3.6v4M17 14.4v6M14.4 7.6h5.2v6.8h-5.2z'),copy:P('M9 9h11.4v11.4H9zM5.2 15H3.6V3.6H15v1.6'),earn:P('M12 21v-8M12 13c0-4.2 2.8-6.8 7.6-7 .2 4.8-2.6 7.4-7.6 7M12 16c0-3.2-2.2-5.3-6.8-5.5-.1 3.8 2.2 5.7 6.8 5.5'),
 swap:P('M7.4 4v15.2M3.6 15.6l3.8 3.8 3.8-3.8M16.6 20V4.8M12.8 8.4l3.8-3.8 3.8 3.8'),check:P('M4.6 12.6l5 5L19.6 7'),search:P('M10.6 17.4a6.8 6.8 0 1 0 0-13.6 6.8 6.8 0 0 0 0 13.6zM15.8 15.8l4.8 4.8'),
 gold:P('M8.6 5h6.8l1.8 6H6.8zM3.8 13h6.6l1.6 6H2.2zM13.6 13h6.6l1.6 6h-9.8z'),silver:P('M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 0 0 0-17.2zM12 7.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8z'),oil:P('M12 3.2c3.6 4.4 6.4 7.4 6.4 11a6.4 6.4 0 0 1-12.8 0c0-3.6 2.8-6.6 6.4-11z'),forex:P('M4 9.2h14.2M14.4 5.2l4 4-4 4M20 14.8H5.8M9.6 10.8l-4 4 4 4'),index:P('M4.4 20V12M9.6 20V6M14.8 20v-9.6M20 20V4'),stock:P('M3.4 17.6 9 11l4 3.8L20.6 6.4M15.4 6.2h5.4v5.4'),
 spot:P('M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 0 0 0-17.2zM12 8v8M8 12h8'),perp:P('M12 12c-2-2.7-3.6-4.2-5.8-4.2a4.2 4.2 0 0 0 0 8.4c2.2 0 3.8-1.5 5.8-4.2zm0 0c2-2.7 3.6-4.2 5.8-4.2a4.2 4.2 0 0 1 0 8.4c-2.2 0-3.8-1.5-5.8-4.2z'),futures:P('M4 6h16v14H4zM4 10.4h16M8.4 3.6V8M15.6 3.6V8'),options:P('M5 20V4M5 12h5.4c4 0 4.6-6 8.6-6M10.4 12c4 0 4.6 6 8.6 6')}
const SOLID=new Set()
function icon(n,x,y,size,colr='white',a=1,w=1.8){c.save();c.globalAlpha*=a;c.translate(x-size/2,y-size/2);c.scale(size/24,size/24);if(SOLID.has(n)){c.fillStyle=col(colr);c.fill(ICON[n])}else{c.strokeStyle=col(colr);c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(ICON[n])}c.restore()}
function token(x,y,r,label){const g=c.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,'#4a4c57');g.addColorStop(1,'#24262e');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=1;c.beginPath();c.arc(x,y,r-.5,0,TAU);c.stroke();if(label)tx(label,x,y+r*.31,r*.86,700,'white','center',-.03)}
function button(x,y,w,h,label,{press=0,hover=0,a=1,size=26,ic}={}){c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(1-.035*press,1-.035*press);mist(0,h*.3,w*.62,'orange',.10+.16*hover);c.fillStyle=hover>.01?`rgb(${mix(247,255,hover)},${mix(166,184,hover)},${mix(0,38,hover)})`:'#F7A600';rr(0,0,w,h,h*.26);c.fill();const lw=tw(label,size,650,-.015),ox=ic?size*.8:0;if(ic)icon(ic,-lw/2-6,0,size*1.12,'ink',1,2.6);tx(label,ox-lw/2,size*.35,size,650,'ink','left',-.015);c.restore()}
// ---------- the hand ----------
// stops: [arrive time, x, y, travel time]. Bowed path, minimum-jerk speed, a tiny overshoot that is corrected, and a living tremor.
function hand(t,x0,y0,stops){let x=x0,y=y0;stops.forEach(([t1,X,Y,d,bow=.13],i)=>{const u=clamp((t-(t1-d))/d);if(u<=0)return;const dx=X-x,dy=Y-y,m=mj(u),L=Math.hypot(dx,dy)||1,b=sin(PI*m**.9)*bow*(i%2?-1:1),ov=.022*sin(PI*clamp((u-.74)/.26))*(L>120?1:0);x=x+dx*(m+ov)-dy*b;y=y+dy*(m+ov)+dx*b});const q=.55;return [x+q*sin(t*7.3)+q*.6*sin(t*12.7+1),y+q*cos(t*6.1)+q*.5*sin(t*14.9)]}
function cursor(x,y,press=0,a=1,s=1){if(a<=.004)return;c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(1.22*s*(1-.13*press),1.22*s*(1-.13*press));c.rotate(-.06);const p=P('M0 0 0 33.5 8.4 26 13.6 38.6 20.2 35.8 15 23.4 26.4 22.6Z');c.shadowColor='rgba(0,0,0,.65)';c.shadowBlur=22*W/BW;c.shadowOffsetY=9*W/BW;c.fillStyle='#fff';c.fill(p);c.shadowColor='transparent';c.lineJoin='round';c.lineWidth=2.2;c.strokeStyle='#0b0b0f';c.stroke(p);c.restore()}
function ripple(t,t0,x,y,r=90){const a=APPLE(clamp((t-t0)/.7));if(t<t0||a>=1)return;c.save();c.globalAlpha*=.75*(1-a);c.strokeStyle='#fff';c.lineWidth=3*(1-a)+.5;c.beginPath();c.arc(x,y,8+r*a,0,TAU);c.stroke();c.restore()}
const press=(t,a)=>S(t,a-.09,a)*(1-S(t,a+.05,a+.22))
