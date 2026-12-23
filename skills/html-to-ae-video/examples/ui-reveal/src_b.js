// ====================================================================== WORLD 3: orbit, order, unified account
const RY=.82,R1=290,R2=520,R3=900,APEX=-R3*RY
val('cy',0,[18.45,19.4,178,SOFT],[21.15,22.2,-560,IO],[24.15,24.95,-470,SOFT],[28.45,29.3,-446,SOFT],[36.5,37.4,-400,SOFT]);val('cz',1,[18.45,19.4,.84,SOFT],[21.15,22.2,1,IO],[24.15,25.0,1.10,SOFT],[25.0,28.4,1.13,x=>x],[28.45,29.3,1.2,SOFT],[33.0,36.4,1.26,x=>x],[36.5,37.4,1.05,IO],[40.0,41.2,2.5,bez(.6,0,.5,1)])
val('arch',-1.7,[21.85,22.75,0,SPR2],[22.85,23.25,1,SPR2],[23.25,23.65,2,SPR2],[23.68,24.12,0,SPR2])
const cam3=t=>({x:0,y:st.cy,z:st.cz,r:0})
const dotted=(rx,a,off,w=2.6)=>{if(a<=.004)return;c.save();c.globalAlpha*=a;c.strokeStyle='#fff';c.lineWidth=w;c.lineCap='round';c.setLineDash([.1,12]);c.lineDashOffset=off;c.beginPath();c.ellipse(0,0,rx,rx*RY,0,0,TAU);c.stroke();c.restore()}
// ---------- the clicked row lifts off and becomes the TradFi pill ----------
const PILL=[0,0,356,118];function pillRect(t){const q=cam2(CLICK1+.1),[X,Y]=scr(q,AST[0],AST[1]+ROW0+PICK*ROWH),e=SPR2(at(t,15.66,16.55)),l=-30*S(t,15.4,15.62)*(1-S(t,15.7,16.2));return {x:mix(X-CX,PILL[0],e),y:mix(Y-CY,PILL[1],e)+l,w:mix(1500*q.z,PILL[2],e),h:mix((ROWH-8)*q.z,PILL[3],e),r:mix(18,59,e),e,k:q.z}}
const NODES=[['Gold','gold',1,205],['Silver','silver',1,325],['Oil','oil',1,85],['Forex','forex',2,155],['Indices','index',2,28],['Stocks','stock',2,270]]
function orbital(t){
 const out=IO(at(t,21.15,21.85)),g=APPLE(at(t,15.9,17.0));mist(0,0,620,'orange',.13*g*(1-out));dotted(R1*g,.6*(1-out),-t*16);dotted(R2*g,.42*(1-out),t*13)
 if(out<1&&t>15.8)NODES.forEach(([w,ic,k,d],i)=>{const a=d*PI/180+(k===1?.15:-.105)*(t-16),r=k===1?R1:R2,p=pop(t,16.2+i*.085,.9)*(1-out),x=cos(a)*r*g,y=sin(a)*r*RY*g,W1=tw(w,30,560)+100;if(p<=0)return;c.save();c.translate(x,y);c.scale(p,p);c.fillStyle='rgba(29,30,37,.96)';rr(0,0,W1,70,35);c.fill();const e=c.createLinearGradient(0,-35,0,35);e.addColorStop(0,'rgba(255,255,255,.42)');e.addColorStop(1,'rgba(255,255,255,.10)');c.strokeStyle=e;c.lineWidth=1.2;rr(0,0,W1-1,69,34.5);c.stroke();icon(ic,-W1/2+40,0,32,'white',.85,1.9);tx(w,-W1/2+68,10.5,30,560);c.restore()})
 if(t>CLICK1+.1&&t<21.9){const r=pillRect(t),k=1-out;if(k>.01){c.save();c.scale(k,k);glass(r.x,r.y,r.w,r.h,r.r,{hi:.2,lo:.07,edge:.8,solid:.5,blur:t<16.5?24:0});const a=1-S(t,15.52,15.74);if(a>0){c.save();rr(r.x,r.y,r.w,r.h,r.r);c.clip();c.globalAlpha*=a;c.translate(r.x,r.y);c.scale(r.k,r.k);rowBody(PICK);c.restore()}const b=S(t,16.0,16.3);if(b>0)tx('TradFi',r.x-86,r.y+20,56,650,'white','left',-.04,b);c.restore()}}
}
// ---------- the outer orbit is the arch ----------
const STEPS3=[['trade','Trade'],['copy','Copy'],['earn','Earn']],apos=th=>{const a=(-90+th)*PI/180;return [cos(a)*R3,sin(a)*R3*RY]}
function arch(t){
 dotted(R3,(S(t,16.8,18.5)*.24+.42*S(t,21.4,22.2))*(1-.8*S(t,24.15,24.6))*(1-S(t,28.3,29)),-t*22,3);if(t<21.7||t>24.8)return;const s0=st.arch
 STEPS3.forEach(([ic,w],i)=>{const th=(i-s0)*25,[x,y]=apos(th),near=clamp(1-abs(i-s0)),k=mix(.72,1.18,near)*S(t,21.75,22.15),gone=S(t,24.12,24.3);if(abs(th)>62||k<=0||(i===0&&t>24.16))return
  c.save();c.globalAlpha*=(1-gone)*clamp((62-abs(th))/14);c.translate(x,y);c.scale(k,k);mist(0,0,190,'orange',.16*near);glass(0,0,132,132,42,{blur:0,solid:.7,hi:mix(.12,.26,near),lo:mix(.05,.12,near),edge:.85,sh:.4});icon(ic,0,0,62,'white',1,1.75);c.restore();if(near>.02){c.save();c.globalAlpha*=near**1.6*(1-gone);tx(w,x,y+190,98,630,'white','center',-.045);c.restore()}})
}
// ---------- one glass object: icon, order panel, card, unified card, overview ----------
const CY4=[-572,-432,-292,-152],TC=[32.56,32.76,32.96],UNIF=33.0,PW=1540,PH2=850
val('hx1',0,[24.16,25.05,1,SPR2]);val('hx2',0,[28.45,29.2,1,SPR2]);val('hx3',0,[32.98,33.75,1,SPR1]);val('hx4',0,[36.5,37.4,1,bez(.7,0,.16,1)])
function hero(t){let r={x:0,y:APEX,w:156,h:156,r:50};const to=(q,e)=>{for(const k in q)r[k]=mix(r[k],q[k],e)};to({y:-470,w:PW,h:PH2,r:32},st.hx1);to({y:CY4[0],w:880,h:124,r:28},st.hx2);const kick=TC.reduce((a,b)=>a+(t>b?exp(-15*(t-b))*sin((t-b)*42)*-13:0),0);r.y=mix(r.y,-410,SOFT(at(t,32.5,33.1)))+kick;to({w:1020,h:214,r:40},st.hx3);to({y:-400,w:1640,h:900,r:32},st.hx4);return r}
// order panel. Slider 1x to 10x; the orange bar is its handle.
const SX0=310,SX1=730,SY=92,sx=v=>SX0+(SX1-SX0)*(v-1)/9,GRAB=25.42,DROP=26.78,CLICK2=27.35
const hM=t=>hand(t,420,470,[[25.3,SX0+5,SY+8,.72,.16],[26.7,sx(5.06)+5,SY+15,1.24,.03],[27.18,598,352,.42,.14],[28.7,700,560,.8,.12]])
const knob=t=>t<GRAB?SX0:(t<DROP?max(SX0,hM(t)[0]-5):mix(hM(DROP)[0]-5,sx(5),SPR2(at(t,DROP,DROP+.3)))),lev=t=>round((1+9*(knob(t)-SX0)/(SX1-SX0))*100)/100
const PC=(()=>{const a=[];let p=94650;for(let i=0;i<36;i++){const o2=p,last=i===35,cl=last?PX:p+(PX-94650)/36+240*sin(i*1.3)+190*sin(i*.55+1)*.6-(i>30?60:0);a.push({o:o2,c:cl,h:max(o2,cl)+60+90*rnd(),l:min(o2,cl)-60-90*rnd()});p=cl}return a})(),py=v=>mix(330,-250,(v-93900)/(96900-93900))
function order(t){
 const a=S(t,24.36,24.66)*(1-S(t,28.35,28.6));if(a<=0)return;const r=hero(t),I=(i,d=.65)=>APPLE(clamp((t-24.34-i*.05)/d)),row=(i,fn)=>{const g=I(i);c.save();c.globalAlpha*=g;c.translate(0,22*(1-g));fn();c.restore()},L=lev(FT)
 c.save();rr(r.x,r.y,r.w,r.h,r.r);c.clip();c.globalAlpha*=a;c.translate(0,r.y)
 row(0,()=>{token(-706,-362,24,'B');tx('BTCUSDT',-668,-352,33,650,'white','left',-.03);card(-428,-362,132,40,20,1,1.6);tx('Perpetual',-428,-355,18,540,'white','center');num(usd(PX),-330,-351,31,620,'up');tx('Mark price',-162,-354,18,450,'mute')})
 row(1,()=>{for(let i=0;i<7;i++){const v=94000+i*450,y=py(v);c.fillStyle='rgba(255,255,255,.05)';c.fillRect(-738,y,884,1);tx(usd(v,0),160,y+6,16,450,'mute')}
  PC.forEach((k,i)=>{const g=APPLE(clamp((t-24.5-i*.014)/.5)),x=-722+i*24.4,n=k.c>=k.o?'up':'down';if(g<=0)return;c.fillStyle=col(n);const m=py((k.o+k.c)/2);c.fillRect(x-1,mix(m,py(k.h),g),2,(py(k.l)-py(k.h))*g);rr(x,m,14,max(2.5,abs(py(k.o)-py(k.c))*g),2.5);c.fill()})
  const e=bez(.5,0,.15,1)(at(t,CLICK2+.12,CLICK2+.78));if(e>0){const y=py(PX);c.save();c.strokeStyle='#fff';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(-738,y);c.lineTo(mix(-738,146,e),y);c.shadowColor='rgba(255,210,140,.8)';c.shadowBlur=16*W/BW;c.stroke();c.restore();bloom(mix(-738,146,e),y,60,'#ffe2b0',.8*(1-S(e,.9,1)));const p=SPR2(at(t,CLICK2+.45,CLICK2+.95));if(p>0){c.save();c.translate(-560,y-34);c.scale(p,p);c.fillStyle='#fff';rr(0,0,318,46,23);c.fill();tx('Entry '+usd(PX)+' · 5x Long',0,7,19,620,'ink','center');c.restore()}}})
 c.fillStyle='rgba(255,255,255,.06)';c.fillRect(262,-425,1,850)
 row(2,()=>{card(520,-362,420,54,16,1,1.3);c.fillStyle='rgba(255,255,255,.14)';rr(415,-362,204,46,13);c.fill();tx('Long',415,-354,21,620,'white','center');tx('Short',625,-354,21,500,'mute','center')})
 row(3,()=>{card(520,-248,420,116,18,1,1.7);tx('Margin',332,-272,18.5,450,'mute');num(usd(MARGIN),330,-219,41,620);tx('USDT',708,-221,20,560,'mute','right')})
 row(4,()=>{card(520,-116,420,116,18,1,1.7);tx('Position size',332,-140,18.5,450,'mute');num(usd(MARGIN*L),330,-87,41,620);tx('USDT',708,-89,20,560,'mute','right')})
 row(5,()=>{tx('Leverage',310,8,21,500,'mute');num(L.toFixed(2)+'x',730,12,35,650,'white','right');c.fillStyle='rgba(255,255,255,.12)';rr(520,SY,SX1-SX0,8,4);c.fill();const w=max(0,knob(t)-SX0);if(w>1){c.fillStyle='rgba(255,255,255,.75)';rr(SX0+w/2,SY,w,8,4);c.fill()}[1,3,5,7,10].forEach(v=>{circle(sx(v),SY,2.6,'rgba(255,255,255,.5)');tx(v+'x',sx(v),SY+54,17,450,abs(v-L)<.1?'white':'mute','center')})})
 row(6,()=>{[['Entry price',usd(PX)],['Order size','≈ '+(MARGIN*L/PX).toFixed(4)+' BTC'],['Est. liq. price',L<1.5?'—':usd(PX*(1-1/L+.005),0)]].forEach(([k,v],i)=>{tx(k,310,208+i*39,19,450,'mute');tx(v,730,208+i*39,19,560,'white','right')})})
 const dn=S(t,CLICK2+.1,CLICK2+.26),hv=S(t,27.04,27.2);row(7,()=>{button(520,356,420,78,'Confirm',{press:press(t,CLICK2),hover:hv,size:28,a:1-dn});if(dn>0)button(520,356,420,78,'Position opened',{hover:1,size:27,ic:'check',a:dn})});c.restore()
}
// ---------- four accounts, then one ----------
function step(i,y,w,h,a){const [ic,l,v]=PRODUCTS[i];c.save();c.globalAlpha*=a;c.translate(0,y);card(-w/2+84,0,70,70,22,1,2.4);icon(ic,-w/2+84,0,38,'white',1,1.9);tx(l,-w/2+144,12,36,630,'white','left',-.03);num('$'+usd(v),w/2-42,10,27,560,'white','right');c.restore()}
function four(t){if(t<28.5||t>33.4)return;const h0=hero(t);for(let i=3;i>0;i--){const a=SPR2(at(t,29.0+i*.12,29.8+i*.12)),tease=9*i*S(t,32.05,32.35)*(1-S(t,TC[i-1]-.16,TC[i-1])),pull=GLUE(at(t,TC[i-1]-.24,TC[i-1])),y=mix(mix(h0.y,CY4[i],a)+tease+3.5*sin(t*1.6+i),h0.y,pull),al=S(t,29.0+i*.12,29.25+i*.12)*(1-S(t,TC[i-1]-.01,TC[i-1]+.03));if(al<=0)continue;c.save();c.translate(0,y);c.scale(1-.02*pull,1+.10*sin(PI*pull));c.translate(0,-y);glass(0,y,880,124,28,{a:al,hi:.13,lo:.04});step(i,y,880,124,al);c.restore()}}
const HL=-745;function impact(t){const r=hero(t);TC.forEach((q,i)=>{if(t>q)mist(0,r.y,540+i*120,'orange',.32*exp(-8*(t-q)))});if(t>UNIF&&t<37.2)mist(0,r.y,1100,'orange',.42*exp(-1.6*(t-UNIF))+.10*(1-S(t,36.4,36.9)))}
function perim(r){const x=r.x-r.w/2,y=r.y-r.h/2,w=r.w,h=r.h,q=r.r;c.beginPath();c.moveTo(x,r.y);c.lineTo(x,y+q);c.arcTo(x,y,x+q,y,q);c.lineTo(x+w-q,y);c.arcTo(x+w,y,x+w,y+q,q);c.lineTo(x+w,y+h-q);c.arcTo(x+w,y+h,x+w-q,y+h,q);c.lineTo(x+q,y+h);c.arcTo(x,y+h,x,y+h-q,q);c.closePath();return 2*(w+h)-8*q+TAU*q}
const RUN=[33.02,34.12];function pulseRun(t){if(t<RUN[0]||t>RUN[1])return;const r=hero(t),u=bez(.45,.05,.3,1)(at(t,...RUN)),seg=mix(90,460,sin(PI*min(1,u*1.02))**.7);c.save();const L=perim(r);c.strokeStyle='#F7A600';c.lineCap='round';c.shadowColor='#F7A600';c.setLineDash([seg,L]);c.lineDashOffset=-(L*u-seg/2);for(const [w,b] of [[9,46],[7,16]]){c.lineWidth=w;c.shadowBlur=b*W/BW;c.stroke()}c.restore()}
function unified(t){
 const a=S(t,33.02,33.28)*(1-S(t,36.42,36.65)),r=hero(t);if(t>28.6&&t<33.05)step(0,r.y,r.w,r.h,S(t,28.65,28.98)*(1-S(t,32.98,33.05)))
 if(a>0){c.save();c.globalAlpha*=a;c.translate(0,r.y);tx('Unified Trading Account',-440,2,54,650,'white','left',-.045);tx('Spot, perpetuals, futures and options',-437,50,24,450,'mute','left',-.01);tx('Total equity',462,-28,21,450,'mute','right');num('$'+usd(EQUITY),464,24,42,630,'white','right');c.restore()}
}
// ---------- overview ----------
function overview(t){
 const a=S(t,36.7,37.0);if(a<=0)return;const I=i=>APPLE(clamp((t-36.68-i*.04)/.7));const hr=hero(t);c.save();rr(hr.x,hr.y,hr.w,hr.h,hr.r);c.clip();c.globalAlpha*=a;c.translate(0,-400);tx('Assets',-780,-376,30,640,'white','left',-.035);side(['Overview','Spot','Perpetuals','Futures','Options'],0,i=>I(i),-292);c.fillStyle='rgba(255,255,255,.06)';c.fillRect(-588,-450,1,900);tx('Unified Trading Account',-550,-372,36,640,'white','left',-.035)
 ;[['Total equity',EQUITY],['Available balance',EQUITY-MARGIN],['Margin in use',MARGIN],['Open position',MARGIN*LEVMAX]].forEach(([k,v],i)=>{const g=I(1+i),x=-421+i*333;c.save();c.globalAlpha*=g;card(x,-266,317,116,18,1,1.3);tx(k,x-134,-286,18,450,'mute');num('$'+usd(v),x-135,-238,33,620);c.restore()})
 card(-226,118,706,592,22);tx('Allocation',-550,-126,22,560);const g0=APPLE(at(t,37.0,38.1));let an=-PI/2;HOLD.forEach(([k,,q,p],i)=>{const sh=q*p/EQUITY,a1=an+TAU*sh*g0;c.beginPath();c.arc(-226,146,176,an+.03,max(an+.03,a1-.03));c.strokeStyle=['#ffffff','#8d8f9a','#4b4d58'][i];c.lineWidth=40;c.lineCap='butt';c.stroke();an=a1});tx('Total',-226,132,20,450,'mute','center');num('$'+usd(EQUITY),-226,172,34,640,'white','center')
 HOLD.forEach(([k,n,q,p],i)=>{const y=-94+i*140;c.save();c.globalAlpha*=I(5+i);card(446,y,598,126,20,1,1.3);token(196,y,26,k[0]);tx(k,240,y-3,25,620);tx(n,240,y+24,18,450,'mute');num('$'+usd(q*p),722,y-1,27,620,'white','right');tx((100*q*p/EQUITY).toFixed(1)+'%',722,y+26,18,450,'mute','right');c.restore()});c.save();c.globalAlpha*=I(9);card(446,346,598,136,20,1,1.3);token(196,346,26,'B');tx('BTCUSDT Perpetual',240,342,24,620);tx('Long 5x · margin $'+usd(MARGIN),240,369,18,450,'mute');num('$'+usd(MARGIN*LEVMAX),722,345,27,620,'white','right');tx('Sample data',722,371,16,450,'mute','right');c.restore();c.restore()
}
const PC4=[['spot','Spot','Buy and sell'],['perp','Perpetuals','Long or short'],['copy','Copy Trading','Follow a trader'],['earn','Earn','Flexible products']],PILLS=['Crypto','Stocks','Gold','Forex'],SEEW=()=>tw('See it all',190,630,-.034)
function seeAll(t){
 const dm=S(t,37.75,38.25)*(1-S(t,40.85,41.15));if(dm>0){c.save();snap(20);c.globalAlpha=dm*.93;c.setTransform(1,0,0,1,0,0);c.drawImage(BL,0,0,W,H);base();c.globalAlpha=dm*.5;c.fillStyle='#0B0B0F';c.fillRect(0,0,BW,BH);c.restore();mist(CX,CY,760,'orange',.12*dm)}
 if(t<37.7||t>41.3)return;const fly=bez(.55,0,.8,.4)(at(t,39.95,40.98)),sp=.30*(t-38.2)-1.9*(1-APPLE(at(t,37.7,39.4)));for(const [k,o2] of [[1,.4],[1.32,.2]]){c.save();c.globalAlpha*=o2*S(t,37.8,38.5)*(1-S(fly,.1,.7));c.strokeStyle='#fff';c.lineWidth=2.6;c.lineCap='round';c.setLineDash([.1,13]);c.lineDashOffset=-t*30;c.beginPath();c.ellipse(CX,CY,710*k*(1+fly*2),328*k*(1+fly*2),-.05,0,TAU);c.stroke();c.restore()}
 const items=[...PC4.map((v,i)=>({v,a:45+i*90})),...PILLS.map((p,i)=>({p,a:i*90}))].map((q,i)=>{const a=q.a*PI/180+sp;return {...q,i,x:cos(a),d:sin(a)}}).sort((a,b)=>a.d-b.d),dr=q=>{const k=(.74+.30*(q.d+1)/2)*pop(t,37.8+q.i*.06,.9)*(1+1.5*fly),R=1+2.1*fly,x=CX+q.x*710*R,y=CY+q.d*328*R-q.x*34,al=(.4+.6*(q.d+1)/2)*(1-S(fly,.45,.95));if(k<=0||al<=0)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.scale(k,k)
  if(q.v){glass(0,0,330,132,26,{blur:0,solid:.85,hi:.15,lo:.05,edge:.7});card(-108,0,68,68,20,1,2.2);icon(q.v[0],-108,0,37,'white',1,1.9);tx(q.v[1],-58,-3,26,620,'white','left',-.025);tx(q.v[2],-58,26,18,450,'mute')}else{const w=tw(q.p,30,580)+60;glass(0,0,w,64,32,{blur:0,solid:.75,hi:.24,lo:.1,edge:.8,sh:.35});tx(q.p,0,10.5,30,580,'white','center')}c.restore()}
 items.filter(q=>q.d<=0).forEach(dr);head(t,'See it all',CX+34,CY+58,190,37.95,39.98,{wt:630,glow:.6});items.filter(q=>q.d>0).forEach(dr)
}
// ---------- create your account ----------
const CLICK3=42.2,hS=t=>hand(t,1520,1010,[[41.3,1300,760,.75,.14],[41.98,CX+118,CY+232,.64,.12]]),MK=1.2,BT=[CX,CY+176*MK,488*MK,88*MK]
function signup(t){
 if(t<40.4||t>43.2)return;const e=APPLE(at(t,40.45,41.35)),k=mix(.42,MK,e),a=S(t,40.45,40.8)*(1-S(t,42.5,42.95)),I=i=>APPLE(clamp((t-40.72-i*.06)/.7));mist(CX,CY,820,'orange',.12*a);c.save();c.translate(CX,CY+30*S(t,42.5,43));c.scale(k,k);glass(0,0,580,640,38,{a,hi:.13,lo:.045,edge:.7,solid:.5});c.globalAlpha*=a;const row=(i,fn)=>{const g=I(i);c.save();c.globalAlpha*=g;c.translate(0,24*(1-g));fn();c.restore()}
 row(0,()=>{tx('Create your account',0,-208,50,650,'white','center',-.045);tx('One account for every market',0,-164,22,450,'mute','center')});[['Email','you@email.com'],['Password','••••••••••']].forEach(([l,v],i)=>row(1+i,()=>{const y=-76+i*112;card(0,y,488,92,20,1,1.8);tx(l,-220,y-13,17.5,450,'mute');tx(v,-220,y+22,25,540,'white','left',i?.05:-.01)}));row(4,()=>tx('Trading involves risk',0,276,17.5,450,'mute','center'));c.restore()
}
// ====================================================================== the official logo, exact paths from Bybit_Logo.svg (viewBox 13547 x 4513)
const LS=900/13547,LX=CX-450,LY=CY-4513*LS/2-14,LOGOP=[P('M1500 4514l-1500 0 0 -3481 1440 0c700,0 1107,381 1107,978 0,386 -262,636 -443,719 216,98 493,318 493,782 0,650 -458,1002 -1097,1002zm-116 -2875l0 0 -685 0 0 802 685 0c297,0 463,-161 463,-401 0,-239 -166,-401 -463,-401zm45 1413l0 0 -730 0 0 856 730 0c317,0 468,-195 468,-430 0,-235 -151,-425 -468,-425z'),P('M4732 3086L4732 4514 4037 4514 4037 3086 2960 1033 3720 1033 4389 2436 5049 1033 5809 1033z'),P('M7793 4514l-1500 0 0 -3481 1440 0c700,0 1107,381 1107,978 0,386 -262,636 -443,719 216,98 493,318 493,782 0,650 -458,1002 -1097,1002zm-116 -2875l0 0 -685 0 0 802 685 0c297,0 463,-161 463,-401 0,-239 -166,-401 -463,-401zm45 1413l0 0 -730 0 0 856 730 0c317,0 468,-195 468,-430 0,-235 -151,-425 -468,-425z'),P('M12610 1639L12610 4514 11911 4514 11911 1639 10974 1639 10974 1033 13547 1033 13547 1639z')]
const LI={x:LX+10005*LS,y:LY+1739.5*LS,w:700*LS,h:3481*LS,r:0},LOGO0=45.52
function logo(t){[3,1,2,0].forEach((k,i)=>{const cx=[1498,4384,7791,12260][k],t0=LOGO0+[.02,.10,.02,.18][[3,1,2,0].indexOf(k)],e=APPLE(at(t,t0,t0+.62));if(t<t0)return;c.save();c.globalAlpha*=clamp((t-t0)*9);c.translate(LX+(1-e)*(10005-cx)*LS,LY);c.scale(LS,LS);c.fillStyle='#fff';c.fill(LOGOP[k],'evenodd');c.restore()});tx('Trading involves risk',CX,1022,25,450,'mute','center',0,S(t,45.8,46.15))}
// ====================================================================== THE BAR. One rectangle, one path through the whole film (screen space).
const local=(q,x,y,w,h,r=2)=>{const [X,Y]=scr(q,x,y);return {x:X,y:Y,w:w*q.z,h:h*q.z,r:r*q.z}},DOOR=[7.05,8.15],MYM=tw('Make Your Move.',150,640,-.034),MX=(BW-(64+64+MYM))/2
const PH=[
 {fn:t=>{const g=bez(.7,0,.3,1)(at(t,4.6,5.0)),h=BARW.h*g;return local(cam1(t),BARW.x,BARW.y0-h/2,BARW.h/4.97,h,4)}},
 {t0:6.5,d:.58,e:IO,fn:t=>({x:CX,y:CY,w:112,h:557,r:4})},
 {t0:7.5,d:.8,e:IO,fn:t=>local(cam2(t),-828,NAVY0,7,36,3.5)},                                                 // marks the open page
 {t0:10.62,d:.6,e:SOFT,arc:-60,fn:t=>{const a=orbA(t)*1.12+2.2,q=cam2(t);return {...local(q,UNI[0]+cos(a)*760,UNI[1]+sin(a)*330-cos(a)*38,18,89,3),k:sin(a)}}}, // rides the orbit
 {t0:11.86,d:.25,e:x=>x**2.2,fn:t=>local(cam2(t),UNI[0]+ONE.x,UNI[1]+ONE.base-ONE.h/2,ONE.w,ONE.h,2)},                    // the 1 of 100+
 {t0:12.9,d:.34,e:SOFT,fn:t=>({x:470,y:CY-30,w:24,h:119,r:3})},                                                  // holds its place while the world whips past
 {t0:13.2,d:.5,e:SOFT,fn:t=>local(cam2(t),AST[0]-744,AST[1]+ROW0+st.row*ROWH,8,44,4)},                          // follows the hovered row
 {t0:15.42,d:.12,e:x=>x,fn:t=>{const r=pillRect(t);return local(cam3(t),r.x+mix(-r.w/2+7*r.k,-124,r.e),r.y,mix(8*r.k,11,r.e),mix(44*r.k,54,r.e),3)}},
 {t0:21.1,d:1.0,e:IO,arc:-40,fn:t=>local(cam3(t),0,APEX-142,13,64,3)},                                         // points at the active tool
 {t0:24.2,d:.72,e:SOFT,arc:-30,fn:t=>local(cam3(t),knob(t),hero(t).y+SY,12,60,3)},                            // leverage handle
 {t0:28.42,d:.7,e:SOFT,fn:t=>{const r=hero(t);return local(cam3(t),r.x-r.w/2+20,r.y,9,mix(56,92,st.hx3),4.5)}}, // spine of the card
 {t0:36.72,d:.6,e:SOFT,fn:t=>local(cam3(t),-808,-692,7,36,3.5)},
 {t0:37.85,d:.62,e:SOFT,arc:-50,fn:t=>({x:CX+34-SEEW()/2-54,y:CY-8,w:30,h:149,r:3})},
 {t0:40.55,d:.72,e:IO,fn:t=>({x:BT[0],y:BT[1],w:BT[2]*(1-.03*press(t,CLICK3)),h:BT[3]*(1-.03*press(t,CLICK3)),r:26})},          // opens into the Sign Up button
 {t0:42.42,d:.5,e:IO,fn:t=>({x:CX,y:CY,w:64,h:318,r:3})},                                                        // and closes again
 {t0:42.95,d:.62,e:SOFT,fn:t=>({x:MX+32,y:CY,w:64,h:318,r:3})},
 {t0:45.1,d:.62,e:IO,fn:t=>LI}]
function barAt(t){let r=PH[0].fn(t);for(const p of PH.slice(1)){const u=at(t,p.t0,p.t0+p.d);if(u<=0)break;const e=p.e(u),q=p.fn(t),b={};for(const k of ['x','y','w','h','r'])b[k]=mix(r[k],q[k],e);b.y+=(p.arc||0)*sin(PI*clamp(e));r=b}return r}
function drawBar(t){
 if(t<4.6||(t>=RUN[0]&&t<RUN[1]))return;const b=barAt(t),A=clamp(b.h/320),still=1-S(t,45.8,46.2);
 if(t>=DOOR[0]&&t<8.3){ // the bar opens like a doorway
  const o2=doorGap(t),w=b.w;const hx=CX-o2.g/2-o2.hw/2,m=SOFT(at(t,7.22,8.12)),q=PH[2].fn(t),L={x:mix(hx,q.x,m),y:mix(CY,q.y,m),w:mix(o2.hw,q.w,m),h:mix(o2.h,q.h,m),r:3};const rx=CX+o2.g/2+o2.hw/2;mist(hx,CY,420,'orange',.35*(1-m));mist(rx,CY,420,'orange',.35*(1-m));mist(q.x,q.y,120,'orange',.34*m);c.fillStyle='#F7A600';rr(L.x,L.y,L.w,L.h,L.r);c.fill();if(rx-o2.hw/2<BW){rr(rx,CY,o2.hw,o2.h,3);c.fill()}return}
 const fl=exp(-3*max(0,t-5))*(t>=5&&t<8?1:0),btn=S(t,41.12,41.4)*(1-S(t,42.42,42.6));mist(b.x,b.y,mix(110,640,A)*(1+.5*fl)+b.w*.5*btn,'orange',(mix(.34,.30,A)+.5*fl)*still);if(b.h>30)mist(b.x,b.y,b.h*.62+b.w*.5,'orange',.22*still)
 c.save();c.fillStyle='#F7A600';if(b.r<.3){c.fillRect(b.x-b.w/2,b.y-b.h/2,b.w,b.h)}else{rr(b.x,b.y,b.w,b.h,b.r);c.fill()}c.restore();if(btn>0){tx('Sign Up',b.x,b.y+12*MK,33*MK,660,'ink','center',-.02,btn)}
}
const doorGap=t=>{const e=bez(.62,0,.25,1)(at(t,...DOOR));return {g:2500*e,h:mix(557,2500,bez(.7,0,.4,1)(at(t,DOOR[0]+.05,DOOR[1]))),hw:mix(56,150,e)}}
// ====================================================================== the film
tl.progress(1).progress(0)
// self-test used before rendering: the bar must be on screen in every frame, and end as the logo's exact I
window.testBar=()=>{const bad=[];for(let f=Math.ceil(4.72*60);f<48*60;f++){const t=f/60;tl.time(t);if(t>=RUN[0]&&t<RUN[1])continue;let b=barAt(t);if(t>=DOOR[0]&&t<8.3){const o=doorGap(t),m=SOFT(at(t,7.22,8.12)),q=PH[2].fn(t);b={x:mix(CX-o.g/2-o.hw/2,q.x,m),y:mix(CY,q.y,m),w:mix(o.hw,q.w,m),h:mix(o.h,q.h,m)}}const ix=min(BW,b.x+b.w/2)-max(0,b.x-b.w/2),iy=min(BH,b.y+b.h/2)-max(0,b.y-b.h/2);if(ix<min(b.w,8)*.6||iy<min(b.h,40)*.6)bad.push(t.toFixed(2))}tl.time(47);const e=barAt(47);return {bad,end:[e.x-LI.x,e.y-LI.y,e.w-LI.w,e.h-LI.h].map(v=>+v.toFixed(4)),I:[LI.x-LI.w/2,LI.y-LI.h/2,LI.w,LI.h].map(v=>+v.toFixed(2))}}
function scene2(t){const q=cam2(t);room(t,q,.25,.5,.5);view(q,()=>{if(t<11.5)dash(t,q.z);universe(t);assets(t)});const dm=S(t,9.0,9.45)*(1-S(t,10.35,10.7));if(dm>0){c.save();snap(26);c.globalAlpha=dm*.88;c.setTransform(1,0,0,1,0,0);c.drawImage(BL,0,0,W,H);base();c.globalAlpha=dm*.5;c.fillStyle='#0B0B0F';c.fillRect(0,0,BW,BH);c.restore();mist(CX,CY,820,'orange',.09*dm)}head(t,'Trade, earn and grow.',CX,CY+46,144,9.08,10.42,{glow:.7,gap:.11})}
function render(t){
 tl.time(t)
 if(t<8.3){const q=cam1(t);room(t,q,.3*S(t,4.5,5.1),.5,.5);view(q,()=>chart1(t,q.z));head(t,'Every market is moving',CX,CY+38,122,.55,2.62,{from:-.072,to:-.030,glow:.5});head(t,'Your turn.',676,CY+62,186,5.06,6.42,{glow:.9,wt:640,dur:.7})
  if(t>DOOR[0]){const d=doorGap(t);const m=SOFT(at(t,7.22,8.12)),q=PH[2].fn(t),lx0=min(CX-d.g/2,mix(CX-d.g/2-d.hw/2,q.x,m)+mix(d.hw,q.w,m)/2);c.save();c.beginPath();c.rect(lx0,CY-d.h/2,CX+d.g/2-lx0,d.h);c.clip();scene2(t);const g=c.createLinearGradient(CX-d.g/2,0,CX+d.g/2,0),a=.55*(1-S(t,7.4,8.05));g.addColorStop(0,`rgba(255,190,80,${a})`);g.addColorStop(.35,'rgba(255,190,80,0)');g.addColorStop(.65,'rgba(255,190,80,0)');g.addColorStop(1,`rgba(255,190,80,${a})`);c.fillStyle=g;c.fillRect(0,0,BW,BH);c.restore()}}
 else if(t<CLICK1+.1)scene2(t)
 else if(t<43.4){const q=cam3(t);if(t<16.35)scene2(t);else room(t,q,.35,.5,.5)
  view(q,()=>{orbital(t);arch(t);if(t>24.14&&t<41.4){const fd=1-S(t,40.45,41.0),r=hero(t);impact(t);if(t>CLICK2&&t<29)mist(520,r.y+356,640,'orange',.5*exp(-2.4*(t-CLICK2)));four(t);if(fd>0){c.save();c.globalAlpha*=fd;glass(r.x,r.y,r.w,r.h,r.r,{hi:.13,lo:.04,solid:.5,edge:.6});if(t<24.7)icon('trade',0,r.y,74,'white',1-S(t,24.26,24.5),1.75);order(t);unified(t);overview(t);c.restore()}pulseRun(t);head(t,'What used to take four accounts',0,HL,92,29.05,32.6,{gap:.06});head(t,'Now takes one.',0,HL+46,118,33.02,36.3,{wt:640,glow:.7})}})
  head(t,'Crypto meets Wall Street.',CX,BH-104,112,18.85,21.05,{glow:.5});if(t>37.6)seeAll(t);signup(t)}
 else room(t,{x:0,y:0,z:1},.15*(1-S(t,44.8,45.4)),.5,.5)
 head(t,'Make Your Move.',MX+128,CY+52,150,43.42,44.86,{al:'left',wt:640,glow:.5});const bk=S(t,44.95,45.5);if(bk>0){c.save();c.globalAlpha=bk;c.fillStyle='#000';c.fillRect(-9,-9,BW+18,BH+18);c.restore()}
 if(t>45.4)logo(t);drawBar(t)
 // the hand, always on top
 if(t>13.6&&t<15.9){const q=cam2(t),[mx,my]=hA(t),[X,Y]=scr(q,AST[0]+mx,AST[1]+my);ripple(t,CLICK1,X,Y,120);cursor(X,Y,press(t,CLICK1),S(t,13.6,13.8)*(1-S(t,15.5,15.75)))}
 if(t>24.6&&t<28.7){const q=cam3(t),m=hM(t),[X,Y]=scr(q,m[0],hero(t).y+m[1]);ripple(t,CLICK2,X,Y,200);cursor(X,Y,max(press(t,CLICK2),.8*S(t,GRAB-.08,GRAB)*(1-S(t,DROP,DROP+.12))),S(t,24.7,24.95)*(1-S(t,28.2,28.45)))}
 if(t>40.7&&t<42.8){const m=hS(t);ripple(t,CLICK3,m[0],m[1],190);cursor(m[0],m[1],press(t,CLICK3),S(t,40.75,41.0)*(1-S(t,42.4,42.6)))}
 const fi=1-S(t,0,.9);if(fi>0){c.save();c.globalAlpha=fi;c.fillStyle='#000';c.fillRect(-9,-9,BW+18,BH+18);c.restore()}
 const fl=FT>=4.999&&FT<5.0334?.96:st.flash*.7*(t>=5?1:0);if(fl>.004){c.save();c.globalAlpha=fl;c.fillStyle='#FFF3DF';c.fillRect(-9,-9,BW+18,BH+18);c.restore()}
}
