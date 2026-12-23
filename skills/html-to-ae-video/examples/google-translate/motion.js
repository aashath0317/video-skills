// Google Translate spec film. One slab changes role: sign, text box, answer card, microphone, speech bubble, phone. Voice times are in CUE.
const CUE={city:.45,type:3.5,read:5.35,theirs:6.3,say:7.3,hear:9.35,answer:10.05,cant:11.35,point:12.8,understand:15.3,your:16.05,world:16.4}
await Promise.all([document.fonts.load('700 40px JP','駅'),document.fonts.load('40px Dela','出')])
const logo=await new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=LOGO})
cam.near=150;cam.updateProjectionMatrix();scene3=new T.Scene()
const G4=['#4285f4','#ea4335','#fbbc04','#34a853']
const K=(t,v,...st)=>{for(const [a,b,w,f=E] of st)v=mix(v,w,f(t,a,b));return v}      // a value that goes through several moves
const rnd=i=>{const x=sin(i*127.1+3.7)*43758.545;return x-floor(x)}
// ---- a slab whose size can change on every frame ----
const SEG=12,BEV=5,RN=(SEG+1)*4,DIR=[];for(let q=0;q<4;q++)for(let i=0;i<=SEG;i++){const a=(q+i/SEG)*PI/2;DIR.push([cos(a),sin(a),[1,-1,-1,1][q],[1,1,-1,-1][q]])}
const RING=[];for(let k=0;k<=BEV;k++){const a=k/BEV*PI/2;RING.push([1-sin(a),1,1-cos(a),cos(a),sin(a)])}for(let k=BEV;k>=0;k--){const a=k/BEV*PI/2;RING.push([1-sin(a),-1,1-cos(a),-cos(a),sin(a)])}
MODELS.slab={colours:{}};{const k=cvs(2,2),x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,2,2);shades.slab=new T.CanvasTexture(k)}
function slab(colour){const m=model('slab',colour),n=RING.length*RN+2,g=new T.BufferGeometry(),pa=new T.Float32BufferAttribute(new Float32Array(n*3),3),pos=pa.array,nor=new Float32Array(n*3),idx=[]
 RING.forEach(([,,,nz,nr],r)=>DIR.forEach(([x,y],i)=>nor.set([x*nr,y*nr,nz],(r*RN+i)*3)));const A=n-2,Z=n-1;nor.set([0,0,1],A*3);nor.set([0,0,-1],Z*3);const last=(RING.length-1)*RN
 for(let i=0;i<RN;i++){const j=(i+1)%RN;idx.push(A,i,j,Z,last+j,last+i);for(let r=0;r<RING.length-1;r++){const a=r*RN+i,b=r*RN+j;idx.push(a,a+RN,b,b,a+RN,b+RN)}}
 g.setAttribute('position',pa);g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(n*2).fill(.5),2));g.setIndex(idx);m.geometry=g;m.frustumCulled=false
 m.size=(w,h,d,r,e=min(d/2,9))=>{r=max(r,e+.1);RING.forEach(([ins,s,dz],k)=>DIR.forEach(([x,y,sx,sy],i)=>pos.set([sx*(w/2-r)+x*(r-ins*e),sy*(h/2-r)+y*(r-ins*e),s*(d/2-dz*e)],(k*RN+i)*3)));pos.set([0,0,d/2],A*3);pos.set([0,0,-d/2],Z*3);g.attributes.position.needsUpdate=true;return m}
 m.paint=(a,b=a,k=0)=>{const p=rgb(a),q=rgb(b);m.material.uniforms.paint.value.set(...p.map((v,i)=>mix(v,q[i],k)));return m};return m}
// ---- a flat drawing that lies on a slab and turns with it ----
function face(w,h,res=1.5){const k=cvs(round(w*res),round(h*res)),x=k.getContext('2d'),tex=new T.CanvasTexture(k);tex.anisotropy=8;tex.premultiplyAlpha=true
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({transparent:true,depthWrite:false,premultipliedAlpha:true,uniforms:{im:{value:tex},a:{value:1}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform sampler2D im;uniform float a;void main(){gl_FragColor=texture2D(im,q)*a;}'}))
 m.frustumCulled=false;m.w=w;m.h=h;m.key=null;m.draw=(key,fn)=>{if(key!==m.key){m.key=key;x.setTransform(res,0,0,res,0,0);x.clearRect(0,0,w,h);fn(x);tex.needsUpdate=true}return m};return m}
const put=(x,s,px,py,size,{wt=600,fill='#1b1c21',f='Film',al='left',ls=-.03}={})=>{x.font=`${wt} ${size}px ${f}`;x.letterSpacing=ls*size+'px';x.textAlign=al;x.fillStyle=fill;x.fillText(s,px,py);return x.measureText(s).width}
const join=(m,parent,z,x=0,y=0)=>{parent.add(m);m.position.set(x,y,z);return m}
// ---- the cast ----
const hero=slab('yellow'),jpH=join(model('jp','ink'),hero,0),micH=join(model('mic','white'),hero,0)
const uiF=join(face(1240,520),hero,0),ansF=join(face(1240,470),hero,0),repF=join(face(1080,340),hero,0),tailH=join(slab('white').size(120,120,40,26),hero,0)
const bolts=p=>[-1,1].map(s=>join(slab('#c9ccd4').size(62,62,26,31),p,0,s*340,238))
const rods=new T.Group();for(const s of [-1,1])join(slab('#dfe3ec').size(22,1500,22,11),rods,-14,s*340,238+750);bolts(rods)
const sign2=new T.Group(),plate2=slab('yellow').size(980,440,84,40),jp2=model('jp','ink'),en2=model('en','ink'),rods2=new T.Group();join(plate2,sign2,0);join(jp2,sign2,40);join(en2,sign2,40);sign2.add(rods2);for(const s of [-1,1])join(slab('#dfe3ec').size(22,1500,22,11),rods2,-14,s*340,238+750);bolts(rods2)
const TILES=[['駅','Station',300,260,'white','#ea4335',330,232,-9],['北口','North Exit',440,230,'#ff6a55','#ffffff',1590,250,8],['切符売り場','Ticket Counter',620,210,'#22a565','#ffffff',400,858,6],['メニュー','Menu',500,220,'#0f2a78','#ffffff',1545,846,-7]].map(([jp,en,w,h,c1,c2,x,y,r],i)=>{
 const m=slab(c1).size(w,h,46,34),a=join(face(w,h),m,24.5),b=join(face(w,h),m,24.5),fit=(k,s,f,wt,top)=>{let z=top;k.font=`${wt} ${z}px ${f}`;while(k.measureText(s).width>w*.8)k.font=`${wt} ${--z}px ${f}`;put(k,s,w/2,h/2+z*.36,z,{wt,f,al:'center',fill:c2,ls:f==='Film'?-.03:0})}
 a.draw('jp',k=>fit(k,jp,'Dela',400,150));b.draw('en',k=>fit(k,en,'Film',700,118));return {m,a,b,x,y,r,i}})
const bars=Array.from({length:44},(_,i)=>slab(G4[i%4])),barG=new T.Group();bars.forEach((b,i)=>{barG.add(b);b.rotation.z=i/44*TAU})
const askG=slab('gblue').size(900,250,50,84),askF=join(face(900,250),askG,26),askT=join(slab('gblue').size(110,110,38,24),askG,-4,-330,-104);askT.rotation.z=PI/4+.12
askF.draw('q',k=>put(k,'Where is the train station?',450,146,60,{fill:'#fff',al:'center',wt:600}))
const phUI=face(480,980);phUI.draw('ui',k=>{k.strokeStyle='#fff';k.lineWidth=9;k.lineCap='round';k.lineJoin='round';for(const [x,y,a,b] of [[56,250,1,1],[424,250,-1,1],[56,650,1,-1],[424,650,-1,-1]]){k.beginPath();k.moveTo(x,y+b*62);k.lineTo(x,y);k.lineTo(x+a*62,y);k.stroke()}
 k.fillStyle='#fff';k.beginPath();k.roundRect(82,96,316,68,34);k.fill();put(k,'Japanese  →  English',240,141,28,{al:'center',wt:600,ls:-.02});k.fillStyle='#fff';k.beginPath();k.arc(240,836,52,0,TAU);k.fill();k.strokeStyle='#17181c';k.lineWidth=5;k.beginPath();k.arc(240,836,42,0,TAU);k.stroke()})
const blend=(a,b,k)=>'#'+rgb(a).map((v,i)=>round(mix(v,rgb(b)[i],k)*255).toString(16).padStart(2,'0')).join('')
// letter tiles that circle the card while it is read
const SAT=[['A','#4285f4'],['文','#ea4335'],['あ','#fbbc04'],['Я','#34a853'],['é','#1a62ee'],['駅','#ff6a55'],['ñ','#22a565']].map(([g,n],i)=>{const z=150+40*rnd(i+5),m=slab(n).size(z,z,40,34),q=join(face(z,z),m,20.8);q.draw('g',k=>put(k,g,z/2,z/2+z*.21,z*.6,{f:'JP',wt:700,al:'center',fill:n==='#fbbc04'?'#1b1c21':'#fff',ls:0}));return {m,q,z}})
function satellites(t,items,front){const run=t<8?[3.02,6.70,7.16]:[9.02,10.84,11.3];if(t<run[0]||t>run[2])return;const e=SPR(t,run[0],run[0]+.95),o=E(t,run[1],run[2]),grow=t<8?1-o:1+o*1.3
 SAT.forEach((q,i)=>{const a=i/SAT.length*TAU+t*.62,dep=sin(a),near=false;if(near!==front)return;const R=e*grow,z=230-dep*150
  const p={x:960+880*cos(a)*R,y:540+(410*dep+70*cos(a*2+i))*R,z,s:(t<8?1-o:1)*92*min(1.1,e),rx:16*sin(t*1.7+i*2),ry:34*sin(t*1.25+i*1.6),rz:16*sin(t*1.1+i*2.3)+(i%2?8:-8)};if(p.s<.5)return;under(p,q.z,q.z,34,.2);items.push([q.m,p])})}
// ---- the slab's moves ----
const T1=[2.70,3.40],T2=[4.90,5.58],T3=[6.72,7.36],T4=[8.76,9.42],T5=[10.84,11.56],TT=[T1,T2,T3,T4,T5],COLS=['yellow','white','blue2','gblue','white','ink']
const mid=([a,b])=>(a+b)/2,flip=(t,a)=>{const e=E(t,...a);return e<.5?e*180:e*180-180},phase=t=>TT.filter(a=>t>=mid(a)).length
const swing=(t,t0=0,k=1)=>k*(6.5*exp(-.55*(t-t0))+1.6)*sin((t-t0)*3.1+.6),hang=(a,y0,L=760)=>({dx:L*sin(a*PI/180),y:y0-L+L*cos(a*PI/180),rz:-a})
film.values={T1,T2,T3,T4,T5,CUE}
film.poses.rods=t=>{const a=swing(t),h=hang(a,530),z=E(t,-.28,1.22);return {x:960+h.dx+mix(-1010,0,z),y:h.y+mix(330,0,z)-1500*E(t,2.52,3.15),s:mix(455,104,z),rx:5*sin(t*1.9)*z,ry:mix(-24,0,z)+13*sin(t*1.7+.4)*z,rz:h.rz+mix(17,0,z)}}
film.poses.hero=t=>{
 const f=(a,b)=>flip(t,a)*b,w={rx:5.5*sin(t*1.55+1),ry:12*sin(t*1.25+.3),rz:2.4*sin(t*1.05)},q=E(t,2.4,3.0),A=film.poses.rods(min(t,2.52)),up=TT.reduce((s,a)=>s+arc(E(t,...a),74),0)
 const x=K(t,0,[...T4,150],[...T5,560],[12.42,13.18,0]),y=K(t,0,[...T4,196],[...T5,24],[12.42,13.18,-46])
 return {x:mix(A.x,960+x+12*sin(t*.9),q),y:mix(A.y,540+y+up+9*sin(t*1.3),q),z:0,s:mix(A.s,K(t,100,[3.3,4.9,109,S],[...T2,101],[5.6,6.7,109,S],[...T3,100],[...T4,92],[...T5,88],[12.42,13.18,102],[13.86,14.56,560]),q),
  rx:mix(A.rx,w.rx,q)+f(T2,1)+f(T4,-1)+K(t,0,[...T3,-16],[...T4,0]),ry:mix(A.ry,w.ry*K(t,1,[13.7,14.2,0]),q)+f(T1,1)+f(T3,1)+f(T5,-1),rz:mix(A.rz,w.rz*K(t,1,[13.7,14.2,0]),q)+K(t,0,[...T5,-9],[12.42,13.18,0])}}
const size=t=>[K(t,980,[...T1,1240],[...T2,1240],[...T3,372],[...T4,1080],[...T5,530]),K(t,440,[...T1,520],[...T2,470],[...T3,372],[...T4,340],[...T5,980]),K(t,84,[...T1,52],[...T3,92],[...T4,52]),K(t,40,[...T1,48],[...T3,186],[...T4,96],[...T5,78])]
film.poses.sign2=t=>{const dr=SPR(t,11.12,12.0),a=swing(t,11.2,1.25)*(1-E(t,13.8,14.5)),h=hang(a,K(t,470,[13.9,14.56,520],[14.78,15.42,236])),out=E(t,16.86,17.26)
 return {x:mix(960+h.dx*(1-out)+K(t,-250,[12.42,13.18,0]),960,out),y:mix(-520,h.y,dr)*(1-out)+500*out,s:K(t,88,[12.42,13.18,80],[13.86,14.56,126],[14.78,15.42,60])*(1-out),rx:5*sin(t*1.9),ry:12*sin(t*1.45)+360*out,rz:h.rz+K(t,0,[14.78,15.42,-2])}}
const tilePose=(t,q)=>{const i=q.i,a=t<8,b0=a?1.02+i*.13:14.72+i*.09,e=SPR(t,b0,b0+.85),go=a?E(t,2.66,3.2):0,back=a?0:E(t,16.80+i*.03,17.24),r=1+go*1.5,bx=960+(q.x-960)*r,by=540+(q.y-540)*r,f=a?0:E(t,15.42+i*.17,15.98+i*.17)
 return {f,p:{x:mix(mix(960,bx,e),960,back)+14*sin(t*1.5+i*2),y:mix(mix(a?530:330,by,e),500,back)+16*sin(t*1.9+i*1.7),z:a?260*(1-e)+30:20,s:(a?92:88)*min(1.2,e)*(1-back)*(1-go*.2),rx:8*sin(t*1.7+i),ry:16*sin(t*1.4+i*2.2)+(f<.5?f*180:f*180-180)+(1-e)*160+back*300,rz:q.r+4*sin(t*1.3+i)+go*60*(i%2?1:-1)}}}
// ---- grounds: a slow pattern of letters from many languages ----
const GL='A文あé駅ñ口ßЯ的üΩ';
function ground(n,g,t,alpha=.5,dir=1){fill(n);c.save();c.globalAlpha*=alpha;c.fillStyle=col(g);c.textAlign='center';c.textBaseline='middle';c.font='700 250px JP'
 const yo=t*34,r0=-floor(yo/330)-1;for(let r=r0;r<r0+5;r++)for(let k=0;k<7;k++){const x=((k*360+abs(r%2)*180+t*78*dir)%2520+2520)%2520-300,y=r*330+120+yo;c.save();c.translate(x,y);c.rotate(.28*sin(t*.9+k+r*2)-.12);c.fillText(GL[((k*5+r*7)%12+12)%12],0,0);c.restore()}c.restore()}
const iris=(e,x,y,draw)=>{if(e<=0)return;c.save();if(e<1){c.beginPath();c.arc(x,y,1330*e,0,TAU);c.clip()}draw();c.restore()}
const wave=(e,dir,draw)=>{if(e<=0)return;c.save();if(e<1){const y=dir>0?mix(1080,-420,e):mix(0,1500,e);c.beginPath();if(dir>0){c.moveTo(-20,1100);c.lineTo(-20,y+260);c.quadraticCurveTo(960,y-260,1940,y+260);c.lineTo(1940,1100)}else{c.moveTo(-20,-20);c.lineTo(-20,y-260);c.quadraticCurveTo(960,y+260,1940,y-260);c.lineTo(1940,-20)}c.clip()}draw();c.restore()}
function glow(x,y,r,h,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,h);g.addColorStop(1,h+'00');c.save();c.globalAlpha*=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function under(p,w,h,r,a=.3){const k=p.s/100,cx=max(.12,abs(cos((p.ry||0)*PI/180))),cy=max(.12,abs(cos((p.rx||0)*PI/180)));c.save();c.shadowColor=`rgba(8,18,60,${a})`;c.shadowBlur=90*W/BW;c.shadowOffsetX=5000*W/BW;c.shadowOffsetY=62*W/BW;c.fillStyle='#000';c.translate(p.x-5000,p.y);c.rotate((p.rz||0)*PI/180);c.beginPath();c.roundRect(-w*k*cx/2,-h*k*cy/2,w*k*cx,h*k*cy,min(r*k,w*k*cx/2,h*k*cy/2));c.fill();c.restore()}
function grounds(t){
 if(t<3.6)ground('blue','#2a72f8',t,.62)
 if(t>2.9&&t<7.6)iris(E(t,2.92,3.56),960,540,()=>ground('mist','#d3e2fb',t,.8,-1))
 if(t>6.8&&t<9.6)iris(E(t,6.86,7.44),960,540,()=>{ground('navy','#12286a',t,.75);glow(960,540,900,'#2f6bff',.5)})
 if(t>8.8&&t<11.7)wave(E(t,8.82,9.5),1,()=>ground('sky','#b6d4ff',t,.75,-1))
 if(t>10.9)wave(E(t,10.94,11.62),-1,()=>ground('blue','#2a72f8',t,.62))
}
// ---- what is written on the slab ----
const ASK='Where is the train station?',AN='駅はどこですか？'
function writeUI(t){const n=clamp((FT-CUE.type)/1.32)*ASK.length,m=floor(n),blink=FT%.9<.55||FT<4.9&&FT>3.4
 uiF.draw('u'+round(n*8)+blink,x=>{let px=70;for(const s of ['Detect language','English','Spanish','French']){const h=s==='English',w=put(x,s,px,88,34,{wt:h?600:500,fill:h?'#0b57d0':'#5f6368',ls:-.02});if(h){x.fillStyle='#0b57d0';x.beginPath();x.roundRect(px-10,112,w+20,6,3);x.fill()}px+=w+52}
  x.fillStyle='#dfe4ec';x.fillRect(48,118,1144,2);x.font='500 88px Film';x.letterSpacing='-3.2px';let q=68;for(let i=0;i<=m&&i<ASK.length;i++){const k=min(1,(n-i)*.8+.2),w=x.measureText(ASK[i]).width;x.save();x.globalAlpha=k;x.translate(q,268-46*(1-k)**2);x.fillStyle='#1b1c21';x.textAlign='left';x.fillText(ASK[i],0,0);x.restore();q+=w}
  if(blink){x.fillStyle='#0b57d0';x.fillRect(q+8,192,6,96)}x.fillStyle='#5f6368';x.beginPath();x.roundRect(74,398,24,44,12);x.fill();x.strokeStyle='#5f6368';x.lineWidth=5;x.lineCap='round';x.beginPath();x.arc(86,428,22,0,PI);x.moveTo(86,450);x.lineTo(86,464);x.stroke();put(x,String(min(ASK.length,m)),1170,452,32,{wt:500,fill:'#5f6368',al:'right'})})}
function writeAnswer(t){const n=clamp((FT-5.62)/.62)*AN.length,r=clamp((FT-6.05)/.4),p=clamp((FT-6.35)/.35)
 ansF.draw('a'+round(n*10)+'_'+round(r*20)+'_'+round(p*20),x=>{put(x,'Japanese',70,84,34,{fill:'#fff'});x.fillStyle='#fff';x.beginPath();x.roundRect(60,106,172,6,3);x.fill();x.font='700 136px JP';x.letterSpacing='0px';for(let i=0;i<AN.length;i++){const k=clamp(n-i);if(!k)continue;const e=1-(1-k)**3;x.save();x.globalAlpha=e;x.translate(66+i*137,276+70*(1-e));x.fillStyle='#fff';x.textAlign='left';x.fillText(AN[i],0,0);x.restore()}
  x.globalAlpha=r;put(x,'Eki wa dokodesu ka?',72,374,50,{fill:'#dbe8ff',wt:500});x.globalAlpha=1;x.save();x.translate(1140,382);x.scale(p,p);x.fillStyle='#fff';x.beginPath();x.arc(0,0,48,0,TAU);x.fill();x.fillStyle='#1a62ee';x.beginPath();x.moveTo(-22,-9);x.lineTo(-11,-9);x.lineTo(4,-22);x.lineTo(4,22);x.lineTo(-11,9);x.lineTo(-22,9);x.fill();x.strokeStyle='#1a62ee';x.lineWidth=5;x.lineCap='round';x.beginPath();x.arc(6,0,15,-.8,.8);x.stroke();x.restore()})}
function writeReply(t){const got=FT>CUE.answer-.12,k=clamp((FT-CUE.answer+.12)/.34),e=clamp((FT-CUE.answer-.22)/.5),dot=floor(FT*9)
 repF.draw(got?'r'+round(k*14)+'_'+round(e*26):'d'+dot,x=>{if(!got){for(let i=0;i<3;i++){x.fillStyle=G4[i];x.beginPath();x.arc(450+i*90,170-16*max(0,sin(dot/9*7-i*.9)),22,0,TAU);x.fill()}return}
  const u=1-(1-k)**3;x.save();x.globalAlpha=u;put(x,'駅はあちらです。',540,172+36*(1-u),112,{f:'JP',wt:700,al:'center',ls:0});x.restore();const s='The station is over there.';put(x,s.slice(0,round(e*s.length)),540-320,258,54,{fill:'#0b57d0',wt:600})})}
// ---- scenes ----
function drawHero(t){const p=film.poses.hero(t),n=phase(t),[w,h,d,r]=size(t);if(t>14.58)return;let k=0,a=n;TT.forEach((x,i)=>{const m=mid(x);if(abs(t-m)<.045){k=(t-m+.045)/.09;a=i}});const z=d/2
 hero.size(w,h,d,r).paint(COLS[a],COLS[min(5,a+(k?1:0))],k);jpH.visible=n===0;micH.visible=n===3;uiF.visible=n===1;ansF.visible=n===2;repF.visible=tailH.visible=n===4
 jpH.position.z=z-2;micH.position.set(0,6,z+26);micH.scale.setScalar(1.28+.05*venv(t));uiF.position.z=ansF.position.z=repF.position.z=z+1;tailH.position.set(330,-h/2+12,-4);tailH.rotation.z=PI/4-.12
 if(n===1)writeUI(t);if(n===2)writeAnswer(t);if(n===4)writeReply(t)
 under(p,w,h,r,t<2.9?.34:.26);return [hero,p]}
const venv=t=>{const x=t*100,i=floor(x);return mix(VENV[i]||0,VENV[i+1]||0,x-i)}
function sound(t,items){const g=SPR(t,7.12,7.8)*(1-E(t,8.62,9.1));if(g<=.001)return;const p=film.poses.hero(t);bars.forEach((b,i)=>{const q=min(i,44-i),v=venv(t-q*.013),h=(34+30*(.5+.5*sin(t*7+i*1.9))+250*v*(.45+.55*rnd(i*3+floor(t*0)))*(.6+.4*sin(t*11+i*2.6)**2))*g*.86,a=i/44*TAU+t*.42,R=246+h/2;b.size(24,max(24,h),24,12);b.rotation.z=-a;b.position.set(R*sin(a),R*cos(a),0)})
 for(let k=0;k<3;k++){const e=((t*.8+k/3)%1);c.save();c.globalAlpha=.30*(1-e)*g;c.strokeStyle='#8fb6ff';c.lineWidth=5;c.beginPath();c.ellipse(p.x,p.y,220+640*e,(220+640*e)*.94,0,0,TAU);c.stroke();c.restore()}
 items.push([barG,{x:p.x,y:p.y,s:100,rx:-16+5.5*sin(t*1.55+1),ry:12*sin(t*1.25+.3),rz:0}])}
function tiles(t,items){if(!(t>1&&t<3.3||t>14.7&&t<17.3))return;for(const q of TILES){const {f,p}=tilePose(t,q);if(p.s<=.5)continue;q.a.visible=f<.5;q.b.visible=f>=.5;q.m.children.forEach(()=>0);const back=abs(((p.ry%360)+360)%360-180)<90;if(back){q.a.visible=q.b.visible=false}under(p,460,220,34,.2);items.push([q.m,p])}}
function signTwo(t,en){const p=film.poses.sign2(t);jp2.visible=!en;en2.visible=en;rods2.position.y=1700*E(t,14.5,15.1);rods2.visible=t<15.1;if(p.s<=.5)return null;return p}
function lens(t){ // through the phone's screen the same sign is seen in English
 const p=film.poses.hero(t);pose(hero,p);hero.updateMatrixWorld(true);const w=490,h=930,r=56,z=27,pts=[];for(const [sx,sy,a0] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=8;i++){const a=(a0+i/8)*PI/2,v=v3([sx*(w/2-r)+r*cos(a),sy*(h/2-r)+r*sin(a),z]).applyMatrix4(hero.matrixWorld).project(cam);pts.push([(v.x+1)*CX,(1-v.y)*CY])}
 c.save();c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();const dk=S(t,14.08,14.52);ground(blend('#4c8dff','#1a62ee',dk),blend('#6ba2ff','#2a72f8',dk),t,mix(.7,.62,dk));const s=signTwo(t,true);if(s){under(s,980,440,40,.3);draw3d([[sign2,s]])}c.restore()
 phUI.material.uniforms.a.value=1-S(t,13.9,14.25);draw3d([[phUI,{...p,z:-29*p.s/100}]])}
function title(t){if(t<15.1||t>17.4)return;const o={size:158,wt:700,col:'white'},a='Understand',b='your',d='world.',sp=46,wa=width(a,{...o,ls:-.06}),wb=width(b,{...o,ls:-.06}),wd=width(d,{...o,ls:-.06}),x=960-(wa+wb+wd+2*sp)/2,z=E(t,16.84,17.2);at2(960,600,()=>{c.translate(-960,-600);words('t1',a,x,610,o,t,CUE.understand,.03);words('t2',b,x+wa+sp,610,o,t,CUE.your,.03);words('t3',d,x+wa+wb+2*sp,610,o,t,CUE.world,.03)},{s:1-z+1e-4,r:-.5*z})}
function ending(t){if(t<16.86)return
 iris(E(t,16.93,17.42),960,520,()=>{ground('white','#e9f0fd',t,.9)})
 const d=t-17.06;if(d>0)for(let i=0;i<54;i++){const a=i*2.399,o=O(d,0,1.0+rnd(i)*.5),R=(430+720*rnd(i+9))*o*(1+.05*d),x=960+R*cos(a)*1.15,y=500+R*sin(a)*.78+22*d*d*(rnd(i+2)+.4);if(abs(x-960)<640&&abs(y-540)<340&&d>.4)continue;c.save();c.translate(x,y);c.rotate((rnd(i+4)-.5)*5*d+i);c.globalAlpha=clamp(d*6);c.font=`700 ${46+70*rnd(i+1)}px JP`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=G4[i%4];c.fillText(GL[i%12],0,0);c.restore()}
 const e=SPR(t,17.12,17.9);if(t>17.12){at2(960,392+8*sin(t*2.2),()=>{shadow(.16,26,60,()=>c.drawImage(logo,-190,-190,380,380))},{s:max(.001,e)*(1+.012*sin(t*2.6)),r:(1-e)*-.7})}
 const o={size:128,wt:700,col:'ink'},w=width('Google Translate',{...o,ls:-.06});words('name','Google Translate',960-w/2,690,o,t,17.5,.026)
 const u=SPR(t,18.05,18.7);if(t>18.05)at2(960,796,()=>{box(0,0,560,92,46,'#0b57d0');text('url','translate.google.com',0,15,{size:42,wt:600,col:'white',al:'center',ls:-.02})},{s:max(.001,u)})}
film.fast=[[0,.95],[2.75,3.35],[4.95,5.5],[6.8,7.3],[8.8,9.35],[10.9,11.9],[12.5,13.1],[13.9,14.5],[14.8,15.3],[16.85,17.5]]
function render(t){grounds(t);const it=[]
 if(t<17.02||t<17.5){
  if(t<3.2){under(film.poses.rods(t),60,60,20,0);const a=[];tiles(t,a);if(a.length)draw3d(a);const h=drawHero(t);draw3d([[rods,film.poses.rods(t)],h])}
  else if(t<10.95){const back=[],near=[];satellites(t,back,false);if(back.length)draw3d(back);sound(t,it);if(t>8.9&&t<11.3){asking(t,it)}const h=drawHero(t);draw3d([...it,h]);satellites(t,near,true);if(near.length)draw3d(near)}
  else{const g=[];if(t>14.7){tiles(t,g);if(g.length)draw3d(g)}
   if(t<11.45){satellites(t,it,true);satellites(t,it,false);asking(t,it);if(it.length)draw3d(it)}
   if(t<14.56){const s=signTwo(t,false);if(s){under(s,980,440,40,.3);draw3d([[sign2,s]])}const h=drawHero(t);if(h)draw3d([h]);if(t>mid(T5)&&h)lens(t)}
   else{const s=signTwo(t,true);if(s){under(s,980,440,40,.3);draw3d([[sign2,s]])}title(t)}}
 }
 ending(t)}
function asking(t,it){const e=SPR(t,9.12,9.85),o=E(t,10.86,11.4);if(e<=.001||o>=1)return;const p={x:mix(960,650,e)-900*o+10*sin(t*1.2),y:mix(620,300,e)-220*o+10*sin(t*1.7),z:60,s:98*min(1.05,e),rx:6*sin(t*1.4),ry:-13+9*sin(t*1.1+2),rz:-3+2*sin(t)-20*o};under(p,900,250,84,.22);it.push([askG,p])}
