// Nilo: "The inbox that empties itself." 12.5 s, 1920x1080 design grid.
// Helpers at the top are adapted from the Atlas Stripe Motion project; the scenes are new.
const par=new URLSearchParams(location.search),W=Number(par.get('w'))||1280,H=W*9/16,N=Number(par.get('multi'))||1
const {sin,cos,PI:P,abs,min,max,floor,exp,sqrt,log}=Math,TAU=P*2
const cl=x=>min(1,max(x,0)),u=(x,a,b)=>cl((x-a)/(b-a)),s=(x,a,b)=>{const v=u(x,a,b);return v*v*(3-2*v)}
const o=(x,a,b)=>1-(1-u(x,a,b))**4,mix=(a,b,t)=>a+(b-a)*t
const spring=(x,a,b)=>{const t=u(x,a,b);return 1-(1-t)**4*cos(6.7*t)}
const pulse=(t,a,k=10)=>t<a?0:exp(-k*(t-a))
const ease=(t,a,b)=>{const x=u(t,a,b);return x**2.65/(x**2.65+(1-x)**2.65)}
const v=(...a)=>new T.Vector3(...a)
const {cream,ink,tomato,butter,green,mint,pink}=brief
let seed=7331;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const cvs=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a}
const frame=cvs(W,H),c=frame.getContext('2d',{alpha:false}),out=cvs(W,H),f=out.getContext('2d',{alpha:false})
await Promise.all([document.fonts.load('500 34px I'),document.fonts.load('675 46px I')])

const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))
const blend=(a,b,t)=>{const A=rgb(a),B=rgb(b);return 'rgb('+A.map((x,i)=>Math.round(mix(x,B[i],t))).join(',')+')'}
const back=col=>{c.fillStyle=col;c.fillRect(0,0,1920,1080)}
function circ(k,x,y,r,col){if(r<=0)return;k.fillStyle=col;k.beginPath();k.arc(x,y,r,0,TAU);k.fill()}
function box(k,x,y,w,h,r,col){k.fillStyle=col;k.beginPath();k.roundRect(x,y,w,h,r);k.fill()}
function type(str,x,y,size,wt=600,col=ink,align='left',ls=-.045){
 c.save();c.font=wt+' '+size+'px I';c.letterSpacing=ls*size+'px';c.fillStyle=col;c.textAlign=align
 c.fillText(str,x,y);const w=c.measureText(str).width;c.restore();return w
}
function measure(str,size,wt,ls){c.save();c.font=wt+' '+size+'px I';c.letterSpacing=ls*size+'px';const w=c.measureText(str).width;c.restore();return w}
function words(str,x,y,sz,t,t0,step,col,ls=-.065,wt=670){
 c.save();c.font=wt+' '+sz+'px I';c.letterSpacing=ls*sz+'px';c.fillStyle=col
 for(let j=0;j<str.length;j++){
  const h=t0+step*j,m=1-spring(t,h,h+.7);if(t<=h)continue
  c.save();c.globalAlpha*=cl((t-h)*12);c.translate(x+c.measureText(str.slice(0,j)).width+sz*.15*m,y+sz*.7*m);c.rotate(m*.22)
  c.fillText(str[j],0,0);c.restore()
 }
 c.restore()
}
function glow(x,y,w,h,col,a){
 const [r,g,b]=rgb(col);c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=a
 const q=c.createRadialGradient(0,0,0,0,0,1);[[0,1],[.45,.5],[1,0]].forEach(([p,z])=>q.addColorStop(p,`rgba(${r},${g},${b},${z})`))
 c.fillStyle=q;c.fillRect(-1,-1,2,2);c.restore()
}
function shadowBox(x,y,w,h,r,col,off,blur,a){
 c.save();c.shadowColor=`rgba(60,28,10,${a})`;c.shadowBlur=blur*W/1920;c.shadowOffsetY=off*W/1920;box(c,x,y,w,h,r,col);c.restore()
}
function check(x,y,r,a,col,w=.2){
 if(a<=0)return
 c.save();c.translate(x,y);c.scale(r,r);c.beginPath();c.lineWidth=w;c.lineCap=c.lineJoin='round';c.strokeStyle=col
 const h=cl(a*2.7),b=cl((a-.37)/.63);c.moveTo(-.43,.02);c.lineTo(-.43+.294*h,.02+.304*h);if(b>0)c.lineTo(-.136+b*.61,.324-.65*b);c.stroke();c.restore()
}
function pointer(x,y,z,a){
 c.save();c.translate(x,y);c.rotate(a);c.scale(z,z)
 const p=new Path2D('M0 0 L7 98 Q8 103 13 99 L35 77 L57 119 L78 108 L54 66 L84 63 Q89 62 85 57 Z')
 c.shadowBlur=21*W/1920;c.shadowColor='#1c171446';c.shadowOffsetY=9*W/1920;c.strokeStyle='white';c.lineWidth=9;c.lineJoin='round';c.stroke(p)
 c.shadowColor='transparent';c.fillStyle=ink;c.fill(p);c.restore()
}
function ring(t,x,y,start,rad,col){
 const a=o(t,start,start+.5);if(a===0||a===1)return
 c.save();c.globalAlpha*=1-a;c.strokeStyle=col;c.lineWidth=7;c.lineCap='round'
 for(let i=0;i<12;i++){const q=i*TAU/12,rr=rad*(1+.75*a);c.beginPath();c.moveTo(x+rr*cos(q),y+rr*sin(q));c.lineTo(x+(rr+rad*.3)*cos(q),y+(rr+rad*.3)*sin(q));c.stroke()}
 c.restore()
}
const grain=cvs(512,512),gc=grain.getContext('2d'),pix=gc.getImageData(0,0,512,512)
for(let j=0;j<pix.data.length;j+=4){const q=rand()*255;pix.data.set([q,q,q,8],j)}
gc.putImageData(pix,0,0)
let FT=0 // digits use the frame time, so motion blur never mixes two numbers
const fast=[[2.15,2.95],[4.4,5.0],[5.95,6.75],[8.58,9.1],[10.16,10.9]]
window.draw=(t,encode=true)=>{
 FT=t;const ns=N===1?1:t>11.95?2:fast.some(([a,b])=>t>a&&t<b)?N*3:N
 for(let i=0;i<ns;i++){render(max(0,t+.76*((i+.5)/ns-.5)/60));f.globalAlpha=1/(1+i);f.drawImage(frame,0,0)}
 f.globalAlpha=.45;f.fillStyle=f.createPattern(grain,'repeat');f.fillRect(0,0,W,H)
 return encode?out.toDataURL('image/jpeg',.977).split(',')[1]:out
}

// ---------- 3D: clay envelopes and paper planes ----------
const gl=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:true});gl.setSize(W,H)
const cam=new T.PerspectiveCamera(24,16/9,1,8000);cam.position.z=540/Math.tan(P/15);cam.updateMatrixWorld() // one unit is one design pixel at z=0
const mails=new T.Scene(),sky=new T.Scene()
const EW=420,EH=290
function roundedBox(w,h,d,r){
 const axis=L=>{const a=[],q=L/2;for(let i=0;i<=8;i++)a.push(-q+r*i/8);for(let i=1;i<4;i++)a.push(mix(-q+r,q-r,i/4));for(let i=0;i<=8;i++)a.push(q-r+r*i/8);return a}
 const pos=[],nor=[],idx=[],half=[w/2,h/2,d/2]
 for(const [A,B,C] of [[0,1,2],[1,2,0],[2,0,1]])for(const sg of [1,-1]){
  const ga=axis(half[A]*2),gb=axis(half[B]*2),base=pos.length/3
  for(const a of ga)for(const b of gb){
   const q=[0,0,0];q[A]=a;q[B]=b;q[C]=sg*half[C]
   const inn=q.map((x,i)=>max(-half[i]+r,min(half[i]-r,x))),dd=q.map((x,i)=>x-inn[i]),l=Math.hypot(...dd)
   dd.forEach((x,i)=>{pos.push(inn[i]+x/l*r);nor.push(x/l)})
  }
  const m=gb.length
  for(let i=0;i<ga.length-1;i++)for(let j=0;j<m-1;j++){
   const k=base+i*m+j;sg>0?idx.push(k,k+m,k+1,k+1,k+m,k+m+1):idx.push(k,k+1,k+m,k+1,k+m+1,k+m)
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);return g
}
const envGeo=roundedBox(EW,EH,50,23)
const lin=h=>v(...rgb(h).map(x=>x/255))
const clay=col=>new T.ShaderMaterial({uniforms:{col:{value:lin(col)}},vertexShader:`
varying vec3 p,on,ax,ay,az,eye;void main(){p=position;on=normal;ax=normalize(normalMatrix*vec3(1,0,0));ay=normalize(normalMatrix*vec3(0,1,0));az=normalize(normalMatrix*vec3(0,0,1));
vec4 a=modelViewMatrix*vec4(position,1.);eye=-a.xyz;gl_Position=projectionMatrix*a;}`,fragmentShader:`
varying vec3 p,on,ax,ay,az,eye;uniform vec3 col;
void main(){
 vec3 n=normalize(on);float ao=1.;
 if(n.z>.35){
  float m=.80,x=sqrt(p.x*p.x+700.);float d=(p.y-(-46.+x*m))/sqrt(1.+m*m);
  vec2 dir=normalize(vec2(-p.x/x*m,1.));
  float edge=exp(-d*d/42.);n.xy-=dir*edge*.85;
  if(d<-2.)ao-=.30*exp((d+2.)/15.);
  float fx=abs(p.x),fd=(p.y-(-150.+(210.-fx)*.66))/1.2;
  if(d<-3.&&fx>40.){n.xy+=vec2(sign(p.x)*.55,.83)*exp(-fd*fd/16.)*.26;}
 }
 vec3 Nn=normalize(ax*n.x+ay*n.y+az*n.z),V=normalize(eye),L=normalize(vec3(-.42,.78,.62)),R=reflect(-V,Nn);
 float dif=smoothstep(-.75,.72,dot(Nn,L));
 vec3 dark=col*vec3(.70,.60,.64);
 vec3 q=mix(dark,col*1.04,dif)*ao;
 q+=vec3(1.,.97,.9)*.42*pow(max(dot(R,L),0.),42.);
 q+=vec3(1.,.93,.85)*.17*smoothstep(.2,.85,R.x)*smoothstep(-.4,.5,R.y);
 q+=col*.24*pow(1.-max(dot(Nn,V),0.),2.6);
 gl_FragColor=vec4(q,1.);
}`})
const mesh=(sc,g,m)=>{const a=new T.Mesh(g,m);sc.add(a);return a}
const hero=mesh(mails,envGeo,clay('#fffaf0'))
// resting x, y, z, scale, tilt, colour, row it lands in
const swarm=[
 [1105,205,-260,.62,.42,pink,0],[1745,820,-120,.86,-.35,butter,1],[1130,905,-60,.7,.3,mint,2],[1800,175,-420,.8,.5,mint,0],
 [1500,960,-330,.72,-.6,pink,1],[1460,95,-500,.66,-.28,butter,2],[1890,520,-380,.74,.2,tomato,0],[985,1010,-420,.5,-.4,tomato,1],[1010,95,-560,.46,.7,butter,2]
].map(([x,y,z,k,a,col,row],i)=>({x,y,z,k,a,row,i,m:mesh(mails,envGeo,clay(col))}))
const planeGeo=(()=>{
 const g=new T.BufferGeometry(),n=[120,0,0],L=[-95,14,88],R=[-95,14,-88],l=[-82,6,14],r=[-82,6,-14],k=[-78,-42,0]
 g.setAttribute('position',new T.Float32BufferAttribute([n,L,l,n,r,R,n,l,k,n,k,r].flat(),3));g.computeVertexNormals();return g
})()
const flat=col=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{col:{value:lin(col)}},vertexShader:`varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec3 n;uniform vec3 col;void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;float d=dot(N,normalize(vec3(-.35,.8,.55)));gl_FragColor=vec4(col*mix(vec3(.66,.58,.62),vec3(1.05),smoothstep(-.7,.9,d)),1.);}`})
// start x, start y, end x, end y, arc, scale, start, duration, colour
const planes=[
 [1340,1230,1790,170,-40,1.25,8.76,1.75,'#fffaf0'],[-160,700,760,120,-120,.95,8.84,1.8,tomato],[1000,1220,1990,690,120,1.15,8.92,1.75,pink],
 [-180,1010,640,900,150,1.05,9.0,1.8,'#fffaf0'],[-150,330,1270,95,-110,.72,9.08,1.8,mint],[1450,1210,1330,860,-60,.8,9.02,1.8,mint],
 [180,1190,260,240,-160,.82,9.14,1.7,pink]
].map(a=>({a,m:mesh(sky,planeGeo,flat(a[8]))}))
const stamp3d=sc=>{gl.render(sc,cam);c.drawImage(gl.domElement,0,0,1920,1080)}

// ---------- the helper: badge, knob, character, zero and logo "o" all share one circle ----------
function orb(x,y,r,{face=0,lx=0,ly=0,blink=0,smile=0,sq=0,flatness=0}={}){
 if(r<=0)return
 c.save();c.translate(x,y);c.scale(1+sq,1-sq)
 circ(c,0,0,r,butter)
 if(flatness<1){
  c.save();c.globalAlpha*=1-flatness
  let g=c.createRadialGradient(-r*.34,-r*.42,r*.05,0,0,r);g.addColorStop(0,'#fff3bd');g.addColorStop(.42,'#ffd95b00');g.addColorStop(.72,'#f3a62600');g.addColorStop(1,'#ee961ea8')
  circ(c,0,0,r,g);c.restore()
 }
 if(face>0){
  c.save();c.globalAlpha*=cl(face*3);c.fillStyle=ink
  const h=max(.05,(1-blink)*face)*r*.40,w=r*.155,ex=r*.255
  for(const sg of [-1,1]){
   const X=sg*ex+lx*r*.24,Y=-r*.06+ly*r*.2
   if(smile>.5){c.beginPath();c.arc(X,Y+r*.08,r*.125,P*1.08,P*1.92);c.lineWidth=r*.085;c.lineCap='round';c.strokeStyle=ink;c.stroke()}
   else{c.beginPath();c.roundRect(X-w/2,Y-h/2,w,h,w/2);c.fill()}
  }
  c.restore()
 }
 c.restore()
}
const count1=t=>Math.round(247*o(t,.02,.86))

// ---------- scene 1 and 2: the pile, then the app ----------
const WX=390,WY=130,WW=1140,WH=820,TX=1338,TY=794,TW=212,TH=116,KR=45
const zoomK=t=>1+.035*s(t,2.6,3.5)+.42*ease(t,3.46,4.26)
function lens(t){const k=zoomK(t),e=ease(t,3.46,4.26);return {k,ox:mix(960,TX,1),oy:mix(540,TY,1),dx:mix(0,158,e),dy:mix(0,-150,e)}}
const toScreen=(t,x,y)=>{const z=lens(t);return [z.ox+(x-z.ox)*z.k+z.dx,z.oy+(y-z.oy)*z.k+z.dy]}
const rowsData=[['S','Sam Ortiz','Can we move Thursday?','8:41',pink],['B','Billing','Invoice 2048 is ready','8:44',mint],['P','Priya N.','Quick question (again)','8:52',butter]]
function pileAndApp(t){
 back(cream)
 const go=ease(t,2.22,2.92),S=exp(log(20)*(1-ease(t,.12,1.2)))
 c.save();const z=lens(t);c.translate(z.ox+z.dx,z.oy+z.dy);c.scale(z.k,z.k);c.translate(-z.ox,-z.oy)
 if(t<2.95){
  c.save();c.translate(-1150*ease(t,2.16,2.86),0)
  c.globalAlpha=s(t,.84,1.0);type(brief.start,150,318,46,600,tomato,'left',-.02);c.globalAlpha=1
  words('Monday',138,530,212,t,.84,.032,ink);words('again.',138,735,212,t,1.02,.032,ink)
  c.restore()
 }
 if(t>2.24){
  const q=spring(t,2.3,3.15),a=1
  c.save();c.globalAlpha=a;c.translate(960,540+(1-q)*1060);c.scale(.9+.1*q,.9+.1*q);c.translate(-960,-540)
  shadowBox(WX,WY,WW,WH,54,'#ffffff',46,120,.17);shadowBox(WX,WY,WW,WH,54,'#ffffff',4,14,.08)
  type('Inbox',WX+178,WY+116,70,680)
  rowsData.forEach(([l,name,sub,time,col],i)=>{
   const h=2.66+i*.11,m=1-spring(t,h,h+.6);if(t<h)return
   const y=WY+182+i*112+m*70;c.save();c.globalAlpha*=cl((t-h)*9)
   circ(c,WX+88,y+48,36,col);type(l,WX+88,y+61,36,680,ink,'center',0)
   type(name,WX+150,y+42,36,660);type(sub,WX+150,y+83,32,470,'#7a6d64','left',-.025);type(time,WX+WW-56,y+42,29,500,'#7a6d64','right',-.02)
   circ(c,WX+WW-68,y+74,8,tomato)
   c.fillStyle='#f3ebe0';c.fillRect(WX+150,y+107,WW-206,2);c.restore()
  })
  const pm=1-spring(t,2.98,3.55);c.save();c.globalAlpha*=s(t,2.98,3.1);c.translate(0,pm*80)
  const on=s(t,4.32,4.44)
  box(c,WX+32,WY+544,WW-64,244,40,cream)
  type('Let Nilo handle it',WX+78,WY+628,54,670)
  const chips=[['Brief',WX+78,136],['Friendly',WX+228,182],['Formal',WX+424,164]],pick=s(t,3.36,3.45)
  chips.forEach(([txt,x,w],i)=>{
   const sel=i===0?1-pick:i===1?pick:0,push=i===1?.07*(s(t,3.29,3.36)-s(t,3.37,3.5)):0
   c.save();c.translate(x+w/2,WY+706);c.scale(1-push,1-push);box(c,-w/2,-34,w,68,34,blend('#efe3d2',ink,sel))
   type(txt,0,12,34,570,blend(ink,'#ffffff',sel),'center',-.03);c.restore()
  })
  const kx=mix(-TW/2+TH/2,TW/2-TH/2,spring(t,4.32,4.74))
  const tp=.05*(s(t,4.25,4.32)-s(t,4.33,4.46))
  c.save();c.translate(TX,TY);c.scale(1-tp,1-tp);box(c,-TW/2,-TH/2,TW,TH,TH/2,blend('#d9ccba','#1fb87a',on));circ(c,kx,6,KR,'#3c1c0a30');circ(c,kx,0,KR,blend('#ffffff',butter,on));c.restore()
  c.restore();c.restore()
 }
 // 3D mail: a true pull back from the badge, then everything drops into the app
 if(t<4.6){
  const sc=min(S,4.2)*mix(1.2,.235,go)
  hero.material.uniforms.col.value.lerpVectors(lin('#fffaf0'),lin(butter),go)
  hero.rotation.set(mix(.16+.07*sin(t*2.6),.05,go),mix(-.34+.16*sin(t*2.2+.4),-.12,go),mix(-.13+.04*sin(t*2.9),-.05,go))
  const corner=v(EW/2-14,EH/2-10,25).applyEuler(hero.rotation).multiplyScalar(sc),e=ease(t,.12,1.2)
  const X=mix(960,1610,e)-960,Y=540-mix(540,400,e)
  const win=0
  hero.scale.setScalar(sc);hero.position.set(mix(X-corner.x,WX+100-960,go),mix(Y-corner.y,540-(WY+92)-win,go),mix(-corner.z,0,go))
  for(const {x,y,z,k,a,row,i,m} of swarm){
   const t0=.56+i*.055,inn=o(t,t0,t0+.85),off=ease(t,2.18+i*.028,2.82+i*.03)
   m.visible=t>t0&&off<.985
   const ang=Math.atan2(y-500,x-1400),fx=x+cos(ang)*900*(1-inn),fy=y+sin(ang)*900*(1-inn)+16*sin(t*2.3+i*1.7)
   m.position.set(mix(fx,WX+90,off)-960,540-mix(fy,WY+230+row*112,off),mix(z,40,off))
   m.scale.setScalar(k*mix(1,.12,off));m.rotation.set(.3*sin(t*1.9+i)+(1-inn)*2,.55*sin(t*1.6+i*2.1)+(1-inn)*2.6,a+.12*sin(t*2+i)+off*1.3)
  }
  if(t>.3){
   if(t<2.5)glow(1405,815,420,90,'#7a3a18',.26*s(t,.8,1.25)*(1-s(t,2.15,2.45)))
   stamp3d(mails)
  }
  // badge
  const at=v(EW/2-14,EH/2-10,25).applyEuler(hero.rotation).multiplyScalar(sc).add(hero.position).project(cam)
  const bx=mix((at.x+1)*960,WX+438,go),by=mix((1-at.y)*540,WY+93,go),bump=.09*pulse(t,.96,9)*sin((t-.96)*30)
  const br=mix(78*S,40,go)*(1+bump)
  if(br<900){c.save();c.shadowColor='#7a1c0a59';c.shadowBlur=24*W/1920;c.shadowOffsetY=10*W/1920;circ(c,bx,by,br,tomato);c.restore()}else circ(c,bx,by,br,tomato)
  c.save();c.translate(bx,by);const ts=br*.82;type(String(count1(floor(FT*30)/30)),-ts*.02,ts*.36,ts,700,'#fff','center',-.05);c.restore()
 }
 const i1=ease(t,2.72,3.27),i2=ease(t,3.5,4.2)
 if(t>2.72){
  const x=mix(mix(1500,WX+330,i1),TX+26,i2),y=mix(mix(1240,WY+712,i1),TY+18,i2)-40*sin(P*i2)
  const press=(s(t,3.29,3.36)-s(t,3.37,3.47))+(s(t,4.25,4.32)-s(t,4.33,4.44))
  c.save();c.globalAlpha=1-s(t,4.4,4.52);pointer(x,y,(.72-.09*press),-.05-.1*i2);c.restore()
 }
 c.restore()
}

// ---------- scene 3: the toggle floods the frame and its knob wakes up ----------
const sprites=['#fffaf0',pink,mint,butter,tomato].map(col=>{
 const a=cvs(224,160),k=a.getContext('2d');k.scale(2,2)
 box(k,2,3,108,74,13,'#00000026');box(k,2,1,108,74,13,col)
 k.beginPath();k.moveTo(7,7);k.lineTo(50,41);k.quadraticCurveTo(56,45,62,41);k.lineTo(105,7);k.lineWidth=4.5;k.lineJoin=k.lineCap='round';k.strokeStyle='#2a14104d';k.stroke();return a
})
const mail=(i,x,y,w,rot)=>{c.save();c.translate(x,y);c.rotate(rot);c.drawImage(sprites[i],-w/2,-w*.357,w,w*.714);c.restore()}
const jobs=[
 {t:5.04,x:432,y:330,fx:-260,fy:60,txt:'Thursday booked',i:1},
 {t:5.28,x:1500,y:430,fx:2180,fy:180,txt:'Invoice filed',i:2},
 {t:5.52,x:520,y:800,fx:-240,fy:1180,txt:'Priya answered',i:3}
]
function flood(t){
 const [X,Y]=toScreen(4.34,TX,TY),k=zoomK(4.34)
 for(let i=0;i<3;i++){
  const e=ease(t,4.40+i*.05,4.97+i*.035);if(e<=0)continue
  const w=mix(TW*k,2900,e),h=mix(TH*k,2900,e);if(i&&e<.002)continue
  const x=mix(X,960,e),y=mix(Y,540,e);box(c,x-w/2,y-h/2,w,h,min(w,h)/2,['#1fb87a','#12704f',green][i])
 }
}
function helper(t){
 const k=zoomK(4.34),e=ease(t,4.42,5.0),[X,Y]=toScreen(4.34,TX+(TW/2-TH/2)*spring(t,4.32,4.74),TY)
 if(t>5.05){back(green);glow(960,540,980,720,'#1c7a58',.75*s(t,4.95,5.4))}
 // jobs
 for(const q of jobs){
  const a=o(t,q.t-(q.i===1?.24:.42),q.t+.02),flip=s(t,q.t-.03,q.t+.13),eat=ease(t,5.94,6.36)
  if(a<=0||eat>=1)continue
  const x=mix(mix(q.fx,q.x,a),960,eat),y=mix(mix(q.fy,q.y,a),540,eat)-110*sin(P*a)*(1-a),z=1-.92*eat
  c.save();c.translate(x,y);c.scale(z,z);c.rotate(eat*.9)
  if(flip<.5){c.scale(1,cos(flip*P));mail(q.i,0,0,230,.5*(1-a))}
  else{
   const w=measure(q.txt,46,620,-.035)+150,pop=spring(t,q.t+.03,q.t+.5);c.scale(.8+.2*pop,-cos(flip*P)*(.8+.2*pop))
   shadowBox(-w/2,-56,w,112,56,'#fffaf0',18,40,.3);circ(c,-w/2+56,0,33,'#1fb87a');check(-w/2+56,1,37,s(t,q.t+.1,q.t+.34),'#fff',.21)
   type(q.txt,-w/2+106,16,46,620,ink,'left',-.035)
  }
  c.restore()
 }
 // character
 const grow=spring(t,4.8,5.35),r=mix(KR*k,158,e)*(1+.06*grow*pulse(t,4.8,6))+34*ease(t,6.0,6.5)
 let lx=0,ly=0
 jobs.forEach((q,i)=>{const a=s(t,q.t-.3,q.t-.12)*(1-s(t,(jobs[i+1]?.t??5.98)-.3,(jobs[i+1]?.t??5.98)-.12));lx+=a*Math.sign(q.x-960);ly+=a*(q.y-540)/300})
 const hop=jobs.reduce((a,q)=>a+.055*pulse(t,q.t,11)*sin((t-q.t)*32),0),face=o(t,4.8,5.0)*(1-s(t,6.12,6.26))
 if(e>.5)glow(mix(X,960,e),mix(Y,540,e)+18,r*1.9,r*1.9,butter,.2*s(t,4.8,5.2))
 ring(t,960,540,4.8,205,butter)
 orb(mix(X,960,e),mix(Y,540,e),r,{face,lx,ly,blink:s(t,4.98,5.02)*(1-s(t,5.03,5.08)),smile:s(t,5.74,5.8),sq:hop,flatness:1-e})
}

// ---------- scene 4: 247 messages spiral into the helper ----------
const T0=6.46,T1=8.16,prog=t=>.55*s(t,T0,T1)+.45*u(t,T0,T1)
const when=n=>{let a=T0,b=T1;for(let i=0;i<24;i++){const m=(a+b)/2;prog(m)*247<n?a=m:b=m}return (a+b)/2}
const crowd=Array.from({length:247},(_,i)=>{const r=sqrt(330**2+(i+.5)*1776);return {r,a:i*2.39996,at:when(i+1),rot:(rand()-.5)*.7,ci:[0,1,2,0,3,1,4][floor(rand()*7)],d:rand()}})
const left=t=>max(0,247-floor(prog(t)*247+1e-6))
function emptying(t){
 back(green);glow(960,540,980,720,'#1c7a58',.75)
 const inn=ease(t,5.98,6.72),z=1+2.1*(1-inn)
 c.save();c.globalAlpha=s(t,6.0,6.3);c.translate(960,540);c.scale(z,z)
 for(let i=crowd.length-1;i>=0;i--){
  const m=crowd[i],e=u(t,m.at-.46,m.at)**2.1;if(e>=1)continue
  const a=m.a+.13*(t-6)+1.15*e-(1-inn)*.5,r=m.r*(1-e)
  const x=r*cos(a)*1.22,y=r*sin(a)*.72+4*sin(t*3+m.d*9),w=60*(1-.62*e)
  if(abs(x*z)>1040||abs(y*z)>620)continue
  mail(m.ci,x,y,w,m.rot+e*2.4*(m.d>.5?1:-1))
 }
 c.restore()
 const n=FT>=T1?0:max(1,left(floor(FT*30)/30)),busy=s(t,T0,T0+.2)*(1-s(t,T1-.05,T1+.05)),r=158+34*ease(t,6.0,6.5)+busy*5*sin(t*52)+16*pulse(t,T1,7)*cos((t-T1)*22)
 glow(960,558,r*1.9,r*1.9,butter,.2+.12*busy)
 if(t<6.4)overlap(t)
 const flatness=s(t,8.3,8.6);orb(960,540,r,{flatness,face:1-s(t,6.12,6.26),smile:1})
 const a=s(t,6.2,6.42)
 c.save();c.globalAlpha=a
 if(n>0)type(String(n),956,578,158,700,ink,'center',-.055)
 c.globalAlpha=a*(1-s(t,T1-.16,T1-.02));type('unread',960,636,38,560,'#5d3a10','center',-.02);c.restore()
 ring(t,960,540,T1,225,butter)
}

// ---------- scene 5: the zero becomes the "o" in Inbox zero ----------
const ZS=236,ZL=-.06,ZW=680,zr=ZS*.286,zPre=measure('Inbox zer',ZS,ZW,ZL)+ZS*.022,zTotal=zPre+zr*2+ZS*.03+measure('.',ZS,ZW,ZL)
const zx0=960-zTotal/2,zBase=600,zoX=zx0+zPre+zr,zoY=zBase-ZS*.272,zLine=ZS*.142
function zeroRing(t){
 const e=ease(t,8.6,9.08),pop=1+.34*spring(t,T1,T1+.42)*(1-e)
 return {x:mix(960,zoX,e),y:mix(mix(521,540,s(t,T1,T1+.3)),zoY,e)-120*sin(P*e),rx:mix(35*pop,zr-zLine/2,e),ry:mix(47*pop,zr-zLine/2,e),w:mix(22*pop,zLine,e)}
}
function drawRing(q,col){c.beginPath();c.ellipse(q.x,q.y,q.rx,q.ry,0,0,TAU);c.lineWidth=q.w;c.strokeStyle=col;c.stroke()}
function inboxZero(t){
 const dive=ease(t,10.16,10.84),z=exp(log(46)*dive),q=zeroRing(t),px=mix(q.x,960,s(t,10.2,10.62)),py=mix(q.y,540,s(t,10.2,10.62))
 if(t>9.06)back(butter);else{
  for(let i=0;i<3;i++){const e=ease(t,8.6+i*.035,9.02+i*.03);if(e>0)circ(c,960,540,mix(192,1240,e),[pink,cream,butter][i])}
  if(t<8.66)circ(c,960,540,192,butter)
 }
 c.save();c.translate(px,py);c.scale(z,z);c.translate(-q.x,-q.y)
 if(z<9){
  c.save();c.globalAlpha=(1-s(z,3,9))
  for(const {a:[x0,y0,x1,y1,arc,k,t0,d],m} of planes){
   const p=(t-t0)/d;m.visible=p>0;if(p<=0)continue
   const at=p=>{const e=1-(1-min(p,1))**2.6+.1*p;return [mix(x0,x1,e)+arc*.5*sin(P*e),mix(y0,y1,e)+arc*sin(P*e)]}
   const [x,y]=at(p),[X,Y]=at(p+.02),dir=Math.atan2(-(Y-y),X-x)
   m.position.set(x-960,540-y,-80);m.scale.setScalar(k);m.rotation.set(.62+.3*sin(t*3+x0),.42*sin(t*2.1+y0),dir)
   c.beginPath();for(let j=0;j<=14;j++){const g=at(max(0,p-.055-j*.017));j?c.lineTo(...g):c.moveTo(...g)}
   c.setLineDash([12,16]);c.lineWidth=4;c.lineCap='round';c.strokeStyle='#2a141038';c.stroke();c.setLineDash([])
  }
  if(t>8.76)stamp3d(sky);c.restore()
 }
 words('Inbox zer',zx0,zBase,ZS,t,8.72,.032,ink,ZL,ZW)
 const dot=spring(t,9.12,9.6);if(t>9.12)circ(c,zx0+zPre+zr*2+ZS*.11,zBase-ZS*.07-160*(1-dot),ZS*.075,tomato)
 if(t>9.24){const m=1-spring(t,9.24,9.8);c.save();c.globalAlpha=s(t,9.24,9.4);type(brief.end,960,zBase+124+m*50,58,570,'#5d3a10','center',-.035);c.restore()}
 if(dive>0){c.beginPath();c.ellipse(q.x,q.y,q.rx,q.ry,0,0,TAU);c.save();c.globalAlpha=s(t,10.12,10.3);c.fillStyle=tomato;c.fill();c.restore()}
 drawRing(q,ink);c.restore()
}

// ---------- scene 6: logo ----------
const NS=350,NL=-.055,NW=700,nr=NS*.292,nPre=measure('Nil',NS,NW,NL),nx0=960-(nPre+nr*2+NS*.06)/2,nBase=600,noX=nx0+nPre+nr+NS*.06,noY=nBase-NS*.274
function logo(t){
 if(t>10.86)back(tomato)
 glow(960,470,1100,760,'#ff8a5c',.5*s(t,10.86,11.4))
 words('Nil',nx0,nBase,NS,t,10.98,.05,'#fffaf0',NL,NW)
 const e=ease(t,10.9,11.36),r=mix(150,nr,e)*spring(t,10.46,11.0)
 const land=.09*pulse(t,11.3,9)*sin((t-11.3)*28)
 const look=s(t,11.38,11.5)*(1-s(t,11.72,11.84))
 if(t>10.46)orb(mix(mix(zoX,960,s(t,10.2,10.62)),noX,e),mix(mix(zoY,540,s(t,10.2,10.62)),noY,e)-150*sin(P*e),r,{face:o(t,10.66,10.82),lx:-look+.7*sin(P*e),blink:s(t,11.98,12.03)*(1-s(t,12.05,12.11)),sq:land,flatness:.25})
 const a=s(t,11.24,11.44),m=1-spring(t,11.24,11.8);if(a>0){c.save();c.globalAlpha=a;type(brief.tagline,960,772+m*44,60,570,'#fffaf0','center',-.035);c.restore()}
}
function render(t){
 c.setTransform(W/1920,0,0,W/1920,0,0);c.globalAlpha=1
 if(t<5.02)pileAndApp(t)
 if(t>4.4&&t<=5.05)flood(t)
 if(t>4.4&&t<=5.98)helper(t)
 if(t>5.98&&t<8.66)emptying(t),0
 if(t>=8.6)inboxZero(t);else if(FT>=T1)drawRing(zeroRing(t),ink)
 if(t>10.46)logo(t)
}
// jobs and face hand over to the counter without a cut
function overlap(t){
 for(const q of jobs){const eat=ease(t,5.94,6.36);if(eat>=1)continue;const w=measure(q.txt,46,620,-.035)+150
  c.save();c.translate(mix(q.x,960,eat),mix(q.y,540,eat));c.rotate(eat*.9);c.scale(1-.92*eat,1-.92*eat);c.globalAlpha=1-s(eat,.75,1)
  box(c,-w/2,-56,w,112,56,'#fffaf0');circ(c,-w/2+56,0,33,'#1fb87a');check(-w/2+56,1,37,1,'#fff',.21);type(q.txt,-w/2+106,16,46,620,ink,'left',-.035);c.restore()}
}
