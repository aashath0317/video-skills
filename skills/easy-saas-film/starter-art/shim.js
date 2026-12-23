/* shim.js: draws ae/scenes.jsx in the browser, so the HTML film and the After Effects project come from ONE file.
   Loaded after ae/lib.jsx; replaces the functions that touch After Effects with ones that build a layer tree and draw it as SVG. */
(function(){
const G=window,num=v=>+(+v).toFixed(3),lerp=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>v+((b[i]??v)-v)*t):a+(b-a)*t;
class Prop{constructor(v){this.v=v;this.K=null}setValue(v){this.v=v;this.K=null}
 at(n){const K=this.K;if(!K)return this.v;if(n<=K[0][0])return K[0][1];const m=K.length;if(n>=K[m-1][0])return K[m-1][1];let i=0;while(n>=K[i+1][0])i++;const c=K[i][2]||"lin",h=K[i+1][0]-K[i][0],t=(n-K[i][0])/h;if(c=="hold")return K[i][1];
  if(typeof c=="object"){const a=K[i][1],b=K[i+1][1];return(2*t**3-3*t*t+1)*a+(t**3-2*t*t+t)*h*c.h[0]+(3*t*t-2*t**3)*b+(t**3-t*t)*h*c.h[1]}
  if(typeof K[i][1]=="string")return morphD(K[i][1],K[i+1][1],bz(c,t));return lerp(K[i][1],K[i+1][1],c=="lin"?t:bz(c,t))}}
const morphD=(a,b,t)=>{const A=a.match(/[A-Z]|-?[\d.]+/g),B=b.match(/[A-Z]|-?[\d.]+/g);return A.map((v,i)=>/[A-Z]/.test(v)?v:num(+v+(+B[i]-+v)*t)).join(" ")};
const col=c=>typeof c=="string"?c:`rgb(${c.slice(0,3).map(v=>Math.round(Math.max(0,Math.min(1,v))*255)).join()})`;
class Layer{constructor(X,kind,name){this.X=X;this.kind=kind;this.name=name||kind;this.P={p:new Prop([0,0]),a:new Prop([0,0]),s:new Prop([100,100]),r:new Prop(0),o:new Prop(100)};this.osc=[];X.L.push(this)}}
G.tr=(l,k)=>l.P[k];
G.kf=(pr,K)=>{if(K.length==1)pr.setValue(K[0][1]);else pr.K=K;return pr};
G.path=(l,K,ox,oy)=>{const s=(k,j)=>{const m=K.length;if(k==0||k==m-1)return 0;const a=(K[k][j]-K[k-1][j])/(K[k][0]-K[k-1][0]),b=(K[k+1][j]-K[k][j])/(K[k+1][0]-K[k][0]);return a*b<=0?0:2*a*b/(a+b)};
 const A=[1,2].map(j=>{const p=new Prop(0);p.K=K.map((k,i)=>[k[0],k[j]+((j==1?ox:oy)||0),{h:[s(i,j),i<K.length-1?s(i+1,j):0]}]);return p});l.P.p={at:n=>A.map(p=>p.at(n)),setValue(){}}};
G.comp=(name,w,h,frames,S,ox,oy)=>{const X={name,S,len:frames,pad:0,L:[],W:w/S,H:h/S,ox:ox||0,oy:oy||0,glows:[],c:{name}};X.r=nul(X,null,ox||0,oy||0,"ROOT scale");return X};
G.nul=(X,par,x,y,name)=>put(new Layer(X,"null",name),par,x,y,name);
G.add=(X,par,Q,x,y,name,ax,ay)=>{const l=new Layer(X,"pre",name||Q.name);l.Q=Q;l.parent=par;l.P.a.setValue([(ax??.5)*Q.w,(ay??.5)*Q.h]);l.P.p.setValue([x,y]);return l};
G.sh=(X,par,name,x,y,items)=>{const l=new Layer(X,"shape",name);l.items=items.map((q,i)=>({...q,n:q.n||"Shape "+(i+1),P:{trim:new Prop(q.trim!=null?0:100),fill:new Prop(q.f),stroke:new Prop(q.s),size:new Prop(q.r?[q.r[2],q.r[3]]:0),path:new Prop(q.d)}}));return put(l,par,x,y,name)};
G.ip=(l,n,k)=>l.items.find(q=>q.n==n).P[k];
G.txt=(X,par,str,x,y,size,o)=>{o=o||{};const l=new Layer(X,"text",o.n||str);l.str=new Prop(str);l.size=size;l.o=o;return put(l,par,x,y+size*BS,o.n||str)};
G.tkeys=(l,K)=>{l.str.K=K.map(k=>[k[0],k[1],"hold"])};
G.tw=(str,size,w,ls)=>F.textW(str,size,w||400,ls||0);
G.wid=l=>tw(l.str.v,l.size,l.o.w,l.o.ls);
G.blur=(l,K)=>{l.blur=new Prop(K instanceof Array?0:K);if(K instanceof Array)kf(l.blur,K)};
G.fillC=(l,K)=>{l.fc=new Prop();kf(l.fc,K)};
G.solid=(X,c,name)=>{X.base=c;return{}};
G.glow=(X,g,name)=>{const l=new Layer(X,"glow",name);l.g=g;l.P.o.setValue((g.a??1)*100);X.glows.push(l);return l};
G.osc=(l,k,ax,amp,per,t0,ph)=>{l.osc.push({k,ax,amp,per,t0,ph:ph||0})};
G.chars=(l,o)=>{l.ch={...o,fn:new Function("f","i","return "+o.ex)}};
G.matte=(l,m)=>{l.matte=m;m.isMatte=true};
G.ride=(l,w,n)=>{l.ride=[w,n]};
G.finish=()=>{};
const val=(l,k,n)=>{let v=l.P[k].at(n);for(const q of l.osc)if(q.k==k&&n>q.t0){const d=q.amp*Math.min(1,(n-q.t0)/20)*Math.sin((n-q.t0)/q.per*2*Math.PI+q.ph);if(Array.isArray(v)){v=[...v];v[q.ax]+=d}else v+=d}
 if(k=="p"&&l.ride){const it=l.ride[0].items.find(q=>q.n==l.ride[1]);const e=(G._pe??=document.createElementNS("http://www.w3.org/2000/svg","path"));e.setAttribute("d",it.d);const p=e.getPointAtLength(e.getTotalLength()*it.P.trim.at(n)/100);v=[p.x,p.y]}return v};
const chain=(l,n)=>{let s="";for(let q=l;q;q=q.parent){const p=val(q,"p",n),a=val(q,"a",n),c=val(q,"s",n),r=val(q,"r",n);s=`translate(${num(p[0])} ${num(p[1])})rotate(${num(r)})scale(${(c[0]/100).toFixed(5)} ${((c[1]??c[0])/100).toFixed(5)})translate(${num(-a[0])} ${num(-a[1])})`+s}return s};
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");let uid=0,defs="";
const shp=(q,n,clip)=>{let g,tf="";if(q.r){const z=q.P.size.at(n),cx=q.r[0]+q.r[2]/2,cy=q.r[1]+q.r[3]/2,w=Math.max(0,z[0]),h=Math.max(0,z[1]);g=`<rect x="${num(cx-w/2)}" y="${num(cy-h/2)}" width="${num(w)}" height="${num(h)}" rx="${Math.min(q.r[4]||0,w/2,h/2)}"`;if(q.rot)tf=` transform="rotate(${q.rot} ${cx} ${cy})"`}else if(q.e)g=`<ellipse cx="${q.e[0]}" cy="${q.e[1]}" rx="${q.e[2]}" ry="${q.e[3]||q.e[2]}"`;else g=`<path d="${q.P.path.at(n)}"`;
 if(clip)return g+tf+"/>";const f=q.P.fill.at(n),s=q.P.stroke.at(n),t=q.P.trim.at(n);if(q.trim!=null&&t<=0&&!f)return"";
 return g+tf+` fill="${f?col(f):"none"}"${q.fo!=null?` fill-opacity="${q.fo}"`:""}`+(s?` stroke="${col(s)}" stroke-width="${q.sw||1}" stroke-linecap="round" stroke-linejoin="round"${q.so!=null?` stroke-opacity="${q.so}"`:""}${q.dash?` stroke-dasharray="${q.dash} ${q.dash}"`:""}${q.trim!=null&&t<100?` pathLength="100" stroke-dasharray="${num(t)} 200"`:""}`:"")+"/>"};
const body=(l,n)=>{if(l.kind=="shape")return l.items.map(q=>shp(q,n)).join("");
 if(l.kind=="pre"){const Q=l.Q,id="c"+(++uid);defs+=`<clipPath id="${id}"><rect x="${-Q.pad}" y="${-Q.pad}" width="${Q.w+2*Q.pad}" height="${Q.h+2*Q.pad}"/></clipPath>`;return`<g clip-path="url(#${id})">${drawC(Q,n-(l.t0||0),true)}</g>`}
 if(l.kind=="text"){const o=l.o,ls=o.ls||0,A={c:"middle",r:"end"}[o.al]||"start",str=l.str.at(n),c=col(o.c||"#ffffff"),st=`font-size="${l.size}" font-weight="${o.w||400}" letter-spacing="${ls}" fill="${c}"`;
  if(!l.ch)return`<text text-anchor="${A}" ${st} xml:space="preserve">${esc(str)}</text>`;
  const W=tw(str,l.size,o.w,ls),x0=o.al=="c"?-W/2:(o.al=="r"?-W:0);return[...str].map((ch,i)=>{const a=l.ch.fn(n,i),op=l.ch.fade?1-Math.max(0,Math.min(1,a)):1;return op<=.003||ch==" "?"":`<text x="${num(x0+tw(str.slice(0,i),l.size,o.w,ls))}" y="${num(l.ch.dy*a)}" opacity="${num(op)}" ${st}>${esc(ch)}</text>`}).join("")}return""};
function drawC(X,n,inner){let h="";for(const l of X.L){if(l.kind=="null"||l.isMatte||l.kind=="glow")continue;const o=val(l,"o",n)/100;if(o<=.002)continue;let b=body(l,n);if(!b)continue;
 let st=o<.999?` opacity="${num(o)}"`:"",bl=l.blur?l.blur.at(n):0;const fil=bl>.06?` style="filter:blur(${num(bl)}px)"`:"";
 b=`<g transform="${chain(l,n)}"><g${fil}>${b}</g></g>`;if(l.matte){const id="m"+(++uid);defs+=`<clipPath id="${id}"><g/>${l.matte.items.map(q=>shp(q,n,true).replace("/>",` transform="${chain(l.matte,n)}"/>`)).join("")}</clipPath>`.replace("<g/>","");b=`<g clip-path="url(#${id})">${b}</g>`}
 h+=st?`<g${st}>${b}</g>`:b}return h}
G.drawScene=(X,n)=>{uid=0;defs="";F.glow(X.base||"#080519",X.glows.map(l=>{const p=val(l,"p",n);return{...l.g,x:l.g.x+p[0],y:l.g.y+p[1],a:val(l,"o",n)/100}}));const h=drawC(X,n);return`<svg style="position:absolute;inset:0;width:1280px;height:720px;overflow:hidden" viewBox="0 0 1280 720"><defs>${defs}</defs>${h}</svg>`};
})();
window.PS=1; // precomps are drawn at film size in the browser; in After Effects extra.jsx sets how much bigger the poster comp is
window.matteRound=function(X,R,l){const m=sh(X,R,"Screen shape",0,0,[{r:[-138,-306,276,612,32],f:"#fff"}]);matte(l,m)};
window.wire=function(X,par,name,d,o){const l=sh(X,par,name,0,0,[{d,s:o.c,sw:o.w||3,trim:1,n:"Line"}]);kf(ip(l,"Line","trim"),[[o.t0,0,o.ease||"land"],[o.t0+o.len,100]]);op(l,[[o.t0-1,0,"hold"],[o.t0,1,"hold"],[o.t0+1,1]]);return l};
{const lib=window.shadow;window.shadow=function(X,par,x,y,w,h,r,dy,b,sp,c,o){return lib(X,par,x,y,w,h,r,dy,b,sp,c,o,1)}} // blur is in film units here
window.follow=function(l,SG){const S=SG.map(s=>[s[2],s[3]]),e=document.createElementNS("http://www.w3.org/2000/svg","path");
 const run=new Function("f","S","P",'var i,m=S.length,p,q,u;if(f<S[0][0])p=P(0,0);else if(f>=S[m-1][1]){p=P(m-1,1);u=(f-S[m-1][1])/10;p=[p[0]+50*u*u,p[1]-30*u*u]}else for(i=0;i<m;i++){if(f>=S[i][0]&&f<S[i][1]){p=P(i,-1);break}if(i<m-1&&f>=S[i][1]&&f<S[i+1][0]){p=P(i,1);q=P(i+1,0);u=(f-S[i][1])/(S[i+1][0]-S[i][1]);u=u*u*(3-2*u);p=[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u-9*Math.sin(Math.PI*u)];break}}'+";return p");
 l.P.p={at:n=>run(n,S,(i,u)=>{const it=SG[i][0].items.find(q=>q.n==SG[i][1]),o=SG[i][0].P.p.at(n);e.setAttribute("d",it.d);const t=u<0?it.P.trim.at(n)/100:u,q=e.getPointAtLength(e.getTotalLength()*t);return[o[0]+q.x,o[1]+q.y]}),setValue(){}}};
