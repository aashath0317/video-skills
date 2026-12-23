// ====================================================================== the numbers. One source, so everything on screen adds up.
const PX=96000,HOLD=[['BTC','Bitcoin',.325,PX],['ETH','Ethereum',4,3125],['USDT','Tether',28420.10,1]],EQUITY=HOLD.reduce((a,h)=>a+h[2]*h[3],0) // 31,200 + 12,500 + 28,420.10 = 72,120.10
const MARGIN=1000,LEVMAX=5,PRODUCTS=[['spot','Spot',31204.55],['perp','Perpetuals',22680.10],['futures','Futures',11235.45],['options','Options',7000]] // also 72,120.10
const usd=(v,d=2)=>v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})
if(abs(EQUITY-72120.10)>.001||abs(PRODUCTS.reduce((a,p)=>a+p[2],0)-EQUITY)>.001)throw Error('Totals do not match')
// ====================================================================== timing
val('flash',0,[4.999,5.0,1,x=>x],[5.034,5.7,0,x=>1-(1-x)**4])
film.fast=[[4.3,5.3],[6.6,8.4],[10.5,11.4],[11.9,12.3],[12.9,13.7],[15.4,16.6],[21.2,22.3],[22.3,24.9],[28.4,29.6],[32.3,34.4],[36.5,37.6],[40.0,41.5],[42.4,43.4],[45.2,46.3]]
// ====================================================================== 1. the chart
const NC=30,SPC=44,CND=(()=>{let p=0;const a=[];for(let i=0;i<NC;i++){const u=i/(NC-1),tgt=30+470*(.18*u+.82*u**2.5),up=!(i%4===2||i%7===5),o2=p,cl=up?mix(p,tgt,.75)+10+16*rnd():p-(12+22*rnd());a.push({o:o2,c:cl,h:max(o2,cl)+8+20*rnd(),l:min(o2,cl)-8-18*rnd(),up:cl>=o2});p=cl}return a})(),PB=CND[NC-1].c
const born1=i=>2.45+2.1*(i/NC)**(1/1.9),BARW={x:NC*SPC+10,y0:-(PB-46),h:430},BW2=78,BH2=388 // the bar keeps the logo's 1 : 4.97
function cam1(t){const u=at(t,2.45,4.6),L=NC*u**1.9,fi=min(NC-1,floor(L)),pr=mix(CND[max(0,fi-1)].c,CND[fi].c,L-fi>0?L-fi:0),sm=30+470*(.18*(L/NC)+.82*(L/NC)**2.5);const e=SOFT(at(t,4.05,5.0)),z0=mix(1.75,1.12,SOFT(at(t,2.5,4.6))),z1=BH2/BARW.h,by=BARW.y0-BARW.h/2
 let q={x:mix(L*SPC+60,BARW.x-(1345-CX)/z1,e),y:mix(-sm-20,by,e),z:mix(z0,z1,e),r:0};q.x+=(1-u)*(t<2.45?-(2.45-t)*14:0);const k=1+.035*exp(-6*max(0,t-5))*(t>=5?1:0)+.012*max(0,t-5);q.z*=k
 const d=bez(.6,0,.4,1)(at(t,6.55,8.1));q.z*=exp(1.5*d);return q}
function chart1(t,z){
 const gr=S(t,2.2,3.1)*.7;c.save();c.globalAlpha*=gr;for(let i=-2;i<9;i++){c.fillStyle='rgba(255,255,255,.055)';c.fillRect(-900,-i*110,3600,1.2/z)}c.restore()
 const dim=1-.55*S(t,5.0,5.5);c.save();c.globalAlpha*=dim;CND.forEach((k,i)=>{const b=born1(i);if(t<b)return;const g=SPR2(at(t,b,b+.42)),y0=-k.o,y1=mix(-k.o,-k.c,g),x=i*SPC,n=k.up?'up':'down';c.fillStyle=col(n);c.globalAlpha=dim*.8;c.fillRect(x-1.3,mix(-k.o,-k.h,g),2.6,mix(0,k.h-k.l,g));c.globalAlpha=dim;rr(x,(y0+y1)/2,25,max(3,abs(y1-y0)),4);c.fill();if(t-b<.5)mist(x,y1,60,n,.35*(1-(t-b)/.5))});c.restore()
}
// ====================================================================== 2. the account. Seen through the open bar first.
const UNI=[0,-1290],AST=[2190,-1290],ROW0=-190,ROWH=86,PICK=3
function cam2(t){
 let q={x:0,y:0,z:mix(.62,1.05,bez(.5,0,.2,1)(at(t,7.0,8.25)))+.014*max(0,t-8.2),r:0}
 const up=IO(at(t,10.5,11.3));if(up>0)q={x:0,y:mix(0,UNI[1],up),z:mix(q.z,1,up)-.22*sin(PI*up)+.03*at(t,11.3,13),r:.012*sin(PI*up)}
 const wh=IO(at(t,12.95,13.58));if(wh>0)q={x:mix(0,AST[0],wh),y:UNI[1],z:mix(q.z,1.08,wh)-.12*sin(PI*wh),r:-.022*sin(PI*wh)}
 const l=SOFT(at(t,13.7,15.4));if(l>0&&wh>=1)q={x:q.x-20*l,y:q.y+10*l,z:1.08+.05*l,r:0};const b=SOFT(at(t,15.45,16.5));q.z*=1-.10*b;return q
}
const scr=(q,x,y)=>{const dx=(x-q.x)*q.z,dy=(y-q.y)*q.z;return [CX+dx*cos(q.r)-dy*sin(q.r),CY+dx*sin(q.r)+dy*cos(q.r)]}
const eqC=u=>[mix(-560,262,u),188-300*(.16*u+.84*u**2.1+(1-u*.7)*(.026*sin(u*15+.4)+.014*sin(u*38)+.007*sin(u*77))*min(1,u*9))]
const G=(t,i,d=.85)=>APPLE(clamp((t-7.15-i*.05)/d)),NAVY0=-306,NAVH=62
function side(items,on,g,y0=NAVY0){items.forEach((w,i)=>{const a=g(i);if(a<=0)return;c.save();c.globalAlpha*=a;if(i===on){c.fillStyle='rgba(255,255,255,.07)';rr(-722,y0+i*NAVH,196,50,14);c.fill()}tx(w,-782,y0+7+i*NAVH,21,i===on?620:450,i===on?'white':'mute');c.restore()})}
function dash(t,z){
 glass(0,0,1680,920,30,{solid:.55});c.fillStyle='rgba(255,255,255,.06)';c.fillRect(-606,-460,1,920)
 c.save();c.globalAlpha*=G(t,1);tx('Portfolio',-800,-394,30,640,'white','left',-.035);c.restore();side(['Overview','Markets','Trade','Earn','Assets'],0,i=>G(t,2+i))
 c.save();c.globalAlpha*=G(t,3);card(-150,-64,868,656,22);tx('Total equity',-560,-338,22,500,'mute');num('$'+usd(mix(68000,EQUITY,APPLE(at(FT,7.3,8.7)))),-562,-266,68,620);tx('≈ '+(EQUITY/PX).toFixed(5)+' BTC',-558,-226,20,450,'mute');['1D','1W','1M','1Y'].forEach((w,i)=>{if(i===2)card(56+i*58,-342,54,38,12,1,2.6);tx(w,56+i*58,-335,18,i===2?600:450,i===2?'white':'mute','center')})
 for(let i=0;i<5;i++){c.fillStyle='rgba(255,255,255,.055)';c.fillRect(-560,-132+i*82,822,1)}c.restore()
 const p=bez(.4,0,.2,1)(at(t,7.45,8.75));if(p>0){const n=200,m=max(2,Math.ceil(n*p)),path=()=>{c.beginPath();for(let i=0;i<=m;i++){const [x,y]=eqC(min(p,i/n));i?c.lineTo(x,y):c.moveTo(x,y)}},h=eqC(p);c.save();path();c.lineTo(h[0],240);c.lineTo(-560,240);c.closePath();const g=c.createLinearGradient(0,-130,0,240);g.addColorStop(0,'rgba(255,255,255,.15)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fill();path();c.strokeStyle='#fff';c.lineWidth=3.4/min(z,1.2);c.lineJoin=c.lineCap='round';c.shadowColor='rgba(255,230,190,.55)';c.shadowBlur=22*W/BW;c.stroke();c.restore();bloom(h[0],h[1],56,'#fff1dc',.8);circle(h[0],h[1],6,'white')}
 HOLD.forEach(([k,n,q,pr],i)=>{const g=G(t,9+i*1.6),x=-444+i*294;c.save();c.globalAlpha*=g;c.translate(0,34*(1-g));card(x,354,280,140,20);token(x-104,328,21,k[0]);tx(k,x-72,325,21,600);tx(k==='USDT'?n:q+' '+k,x-72,349,16.5,450,'mute');num('$'+usd(q*pr),x-125,401,26,610);c.restore()})
 const g=G(t,7,1);c.save();c.globalAlpha*=g;c.translate(150*(1-g),0);card(568,16,496,816,22,1,1.15);tx('Spot',346,-330,27,630);tx('Perpetual',428,-330,27,450,'mute')
 card(568,-218,452,150,18,1,1.7);tx('You pay',368,-254,18,450,'mute');num('1,200.00',366,-196,45,610);card(720,-212,126,52,26,1,2.4);token(682,-212,16,'T');tx('USDT',706,-205,20,600)
 card(568,-50,452,150,18,1,1.7);tx('You get',368,-86,18,450,'mute');num((1200/PX*APPLE(at(FT,8.0,9.0))).toFixed(4),366,-28,45,610);card(726,-44,114,52,26,1,2.4);token(694,-44,16,'B');tx('BTC',718,-37,20,600)
 circle(568,-134,29,'#26272f');c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=1;c.beginPath();c.arc(568,-134,28.5,0,TAU);c.stroke();icon('swap',568,-134,27,'white',1,2.1)
 ;[['Price','1 BTC = '+usd(PX)+' USDT'],['Available',usd(HOLD[2][2])+' USDT'],['Route','Spot market']].forEach(([a,b],i)=>{tx(a,346,82+i*46,19,450,'mute');tx(b,790,82+i*46,19,540,'white','right')});button(568,286,452,80,'Buy BTC',{size:27});tx('Sample data',568,372,16,450,'mute','center',0,.75);c.restore()
}
// ====================================================================== 3. markets
const ORB=[['Bitcoin',0],['Ethereum',52],['Gold',103],['Forex',154],['Indices',205],['Apple',257],['Tesla',308]],orbA=t=>-5.4*(1-APPLE(at(t,10.8,12.6)))+.34*(t-11)
function universe(t){
 if(t<10.5||t>13.8)return;const [ux,uy]=UNI,spin=orbA(t),g=APPLE(at(t,10.7,11.5));mist(ux,uy-20,680,'orange',.13*g)
 const ring=(rx,ry,a)=>{c.save();c.globalAlpha*=a*g;c.strokeStyle='#fff';c.lineWidth=2.6;c.lineCap='round';c.setLineDash([.1,13]);c.lineDashOffset=-t*40;c.beginPath();c.ellipse(ux,uy,rx*g,ry*g,-.05,0,TAU);c.stroke();c.restore()};ring(760,330,.42);ring(960,440,.18)
 const wd=front=>ORB.forEach(([w,d],i)=>{const a=d*PI/180+spin,dep=sin(a);if((dep>0)!==front)return;const k=.70+.34*(dep+1)/2,x=ux+cos(a)*760*g-dep*12,y=uy+dep*330*g-cos(a)*38,al=(.28+.72*(dep+1)/2)*S(t,10.75+i*.05,11.1+i*.05);c.save();c.globalAlpha*=al;c.translate(x,y);c.scale(k,k);if(dep<-.3)c.filter=`blur(${2.2*W/BW}px)`;tx(w,0,20,60,560,'white','center',-.035);c.restore()})
 wd(false);const n=floor(99*bez(.3,0,.1,1)(at(FT,10.8,12.06))),dn=t>=12.1,b=1+.06*exp(-7*max(0,t-12.1))*sin(max(0,t-12.1)*26)*(dn?1:0);c.save();c.globalAlpha*=S(t,10.75,11.0);c.translate(ux,uy);c.scale(b,b);c.shadowColor='rgba(255,190,90,.35)';c.shadowBlur=80*W/BW
 if(dn)tx('00+',ONE.x+ONE.w/2+30,ONE.base,300,650,'white','left',-.06);else num(String(n),0,ONE.base,300,650,'white','center',-.055);c.restore();head(t,'markets, one platform',ux,uy+150,62,10.95,13.55,{wt:480,n:'#c9cad2',gap:.05});wd(true)
}
const ONE=(()=>{const base=52,h=218,w=h/4.97,z=tw('00+',300,650,-.06),tot=w+30+z;return {base,h,w,x:-tot/2+w/2}})() // the bar is the 1 of 100+
const ROWS=[['ETHUSDT','Ethereum','Crypto','3,125.00','+1.12%'],['XAUUSD','Gold','Commodities','3,942.10','+0.61%'],['AAPL','Apple','Stocks','241.18','-0.38%'],['BTCUSDT','Bitcoin','Crypto',usd(PX),'+0.84%'],['EURUSD','Euro / US Dollar','Forex','1.0842','-0.12%'],['TSLA','Tesla','Stocks','402.30','+1.94%'],['US500','US 500','Indices','6,214.50','+0.27%']]
const hA=t=>hand(t,520,-430,[[14.12,150,ROW0+14,.72,.15],[14.62,60,ROW0+2*ROWH+4,.44,.05],[15.12,-250,ROW0+3*ROWH+9,.5,.12]]),CLICK1=15.3,rowOf=t=>max(0,min(6,floor((hA(t)[1]-(ROW0-ROWH/2))/ROWH)))
val('row',0,[14.36,14.62,1,SPR2],[14.46,14.80,2,SPR2],[14.86,15.14,3,SPR2])
function assets(t){
 if(t<12.8||t>16.3)return;const [ax,ay]=AST,g=i=>APPLE(clamp((t-13.08-i*.05)/.7)),fall=SOFT(at(t,15.5,16.2));c.save();c.globalAlpha*=1-fall;c.translate(ax,ay+60*fall);glass(0,0,1560,900,30,{solid:.55})
 tx('Markets',-728,-352,50,630,'white','left',-.04);tx('Crypto, stocks, commodities and forex',-520,-354,22,450,'mute');card(560,-368,330,54,27,1,1.4);icon('search',426,-368,23,'mute');tx('Search markets',450,-361,19,450,'mute')
 ;['All','Crypto','Stocks','Commodities','Forex','Indices'].reduce((x,w,i)=>{const W1=tw(w,19,550)+42;if(!i){c.fillStyle='#fff';rr(x+W1/2,-296,W1,44,22);c.fill()}else card(x+W1/2,-296,W1,44,22,1,1.3);tx(w,x+W1/2,-289,19,550,i?'white':'ink','center');return x+W1+12},-728);[['Market',-700],['Price',10],['24h',270],['Type',470]].forEach(([w,x])=>tx(w,x,-246,17,450,'mute'))
 const [mx,my]=hA(t),ck=press(t,CLICK1),on=S(t,13.55,13.8);if(on>0&&t<CLICK1+.12){c.save();c.globalAlpha*=on;c.fillStyle=`rgba(255,255,255,${.065+.05*ck})`;rr(0,ROW0+st.row*ROWH,1500,ROWH-8,18);c.fill();c.restore()}
 ROWS.forEach((r,i)=>{if(i===PICK&&t>CLICK1+.12)return;const y=ROW0+i*ROWH,a=g(i);c.save();c.globalAlpha*=a;c.translate(0,26*(1-a)+y+(i<PICK?-1:1)*abs(i-PICK)*26*fall);if(i){c.fillStyle='rgba(255,255,255,.045)';c.fillRect(-728,-ROWH/2,1456,1)}rowBody(i);c.restore()});c.restore()
}
function rowBody(i){const r=ROWS[i],n=r[4][0]==='+'?'up':'down';token(-676,0,24,r[0][0]);tx(r[0],-636,-2,23,620);tx(r[1],-636,23,17,450,'mute');num(r[3],10,8,23,560);tx(r[4],270,8,21,550,n);card(520,0,tw(r[2],17,520)+34,36,18,1,1.3);tx(r[2],520,6,17,520,'white','center');c.strokeStyle=col(n);c.lineWidth=2.2;c.lineJoin='round';c.beginPath();for(let k=0;k<=22;k++){const X=640+k*3.7,Y=(n==='up'?9-k*.8:-9+k*.7)-5*sin(k*.9+i*2)-3*sin(k*2.1+i);k?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()}
