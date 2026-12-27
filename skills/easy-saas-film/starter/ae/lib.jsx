// lib.jsx: builds the film's look in After Effects with editable layers. Coordinates are the same 1280x720 space as the HTML film; times are frames.
// Rule: never nest ?: without brackets (ExtendScript reads it wrongly).
var BS=.3638;function TRK(s){return 0} // text baseline and extra tracking: a film can set its own (DM Sans: BS .341)
var FPS=25,LOG=[],FOLD=null,GB=3,FE=1.1;
var CV={land:[.18,.76,.23,.93],launch:[.74,.05,.85,.21],travel:[.75,.08,.1,1],steep:[.86,-.05,0,.98],lin:[1/3,1/3,2/3,2/3]};
function hex(c){if(typeof c!="string")return c;if(c.length==4)c="#"+c.charAt(1)+c.charAt(1)+c.charAt(2)+c.charAt(2)+c.charAt(3)+c.charAt(3);return[parseInt(c.substr(1,2),16)/255,parseInt(c.substr(3,2),16)/255,parseInt(c.substr(5,2),16)/255]}
function mx(a,b,t){return a+(b-a)*t}
function mc(a,b,t){a=hex(a);b=hex(b);return[mx(a[0],b[0],t),mx(a[1],b[1],t),mx(a[2],b[2],t)]}
function cl(x){return Math.max(0,Math.min(1,x))}
function bz(c,t){t=cl(t);if(t==0||t==1)return t;c=CV[c];var lo=0,hi=1,u=t;for(var i=0;i<26;i++){u=(lo+hi)/2;if(3*(1-u)*(1-u)*u*c[0]+3*(1-u)*u*u*c[2]+u*u*u<t)lo=u;else hi=u}return 3*(1-u)*(1-u)*u*c[1]+3*(1-u)*u*u*c[3]+u*u*u}
var TN={p:"ADBE Position",a:"ADBE Anchor Point",s:"ADBE Scale",r:"ADBE Rotate Z",o:"ADBE Opacity"};
function tr(l,k){return l.property("ADBE Transform Group").property(TN[k])}
// keys: [[frame,value,curve to the next key],...]; curve = name, "hold", or {h:[slope out, slope in]} in units per frame
function kf(pr,K){var i,j,n=K.length;if(n==1){pr.setValue(K[0][1]);return pr}
 for(i=0;i<n;i++)pr.setValueAtTime(K[i][0]/FPS,K[i][1]);
 var t=pr.propertyValueType,col=t==PropertyValueType.COLOR,sp=pr.isSpatial&&!col,nd=1;if(t==PropertyValueType.TwoD)nd=2;if(t==PropertyValueType.ThreeD)nd=3;
 if(sp)for(i=1;i<=n;i++){var z=[];for(j=0;j<pr.keyValue(i).length;j++)z.push(0);pr.setSpatialTangentsAtKey(i,z,z)}
 if(!col){var I=[],O=[];for(i=0;i<n;i++){I.push(null);O.push(null)}
  for(i=0;i<n-1;i++){var c=K[i][2]||"lin",dt=(K[i+1][0]-K[i][0])/FPS,a=K[i][1],b=K[i+1][1],D=[];
   if(sp){var q=0;for(j=0;j<a.length;j++)q+=(b[j]-a[j])*(b[j]-a[j]);D=[Math.sqrt(q)]}else if(nd==1)D=[(a.length?b[0]-a[0]:b-a)];else for(j=0;j<nd;j++)D.push((b[j]==null?0:b[j]-a[j]));
   O[i]=[];I[i+1]=[];for(j=0;j<D.length;j++){if(typeof c=="object"){O[i].push(new KeyframeEase(c.h[0]*FPS,33.333));I[i+1].push(new KeyframeEase(c.h[1]*FPS,33.333))}else{var B=CV[c=="hold"?"lin":c],so=D[j]*B[1]/B[0]/dt,si=D[j]*(1-B[3])/(1-B[2])/dt;if(sp){so=Math.max(0,so);si=Math.max(0,si)}O[i].push(new KeyframeEase(so,Math.max(.1,Math.min(100,B[0]*100))));I[i+1].push(new KeyframeEase(si,Math.max(.1,Math.min(100,(1-B[2])*100))))}}}
  var m=(I[1]||O[0]).length,flat=[];for(j=0;j<m;j++)flat.push(new KeyframeEase(0,33.333));
  for(i=0;i<n;i++)pr.setTemporalEaseAtKey(i+1,I[i]||flat,O[i]||flat)}
 for(i=0;i<n-1;i++)if(K[i][2]=="hold")pr.setInterpolationTypeAtKey(i+1,(i&&K[i-1][2]!="hold")?pr.keyInInterpolationType(i+1):KeyframeInterpolationType.HOLD,KeyframeInterpolationType.HOLD);
 return pr}
function isK(v){return v&&v.length&&v[0]&&v[0].length>=2&&typeof v[0][0]=="number"&&v[0][1]!==undefined&&(typeof v[0]!="number")}
function pos(l,v){return isK(v)?kf(tr(l,"p"),v):tr(l,"p").setValue(v)}
function op(l,v){if(!(v instanceof Array)){tr(l,"o").setValue(v*100);return}var K=[];for(var i=0;i<v.length;i++)K.push([v[i][0],v[i][1]*100,v[i][2]]);kf(tr(l,"o"),K)}
function rot(l,v){return v instanceof Array?kf(tr(l,"r"),v):tr(l,"r").setValue(v)}
function sc(l,b,v){if(!(v instanceof Array)){tr(l,"s").setValue([v*b,v*b]);return}var K=[];for(var i=0;i<v.length;i++)K.push([v[i][0],[v[i][1]*b,v[i][1]*b,100],v[i][2]]);kf(tr(l,"s"),K)}
// smooth path without overshoot, same as F.path
function path(l,K,ox,oy){var p=tr(l,"p");p.dimensionsSeparated=true;for(var j=1;j<=2;j++){var A=[],m=K.length;for(var i=0;i<m;i++)A.push([K[i][0],K[i][j]+(j==1?(ox||0):(oy||0))]);
  function s(k){if(k==0||k==m-1)return 0;var a=(A[k][1]-A[k-1][1])/(A[k][0]-A[k-1][0]),b=(A[k+1][1]-A[k][1])/(A[k+1][0]-A[k][0]);return a*b<=0?0:2*a*b/(a+b)}
  for(i=0;i<m-1;i++)A[i].push({h:[s(i),s(i+1)]});kf(l.property("ADBE Transform Group").property("ADBE Position_"+(j-1)),A)}}
function put(l,par,x,y,name){if(par)l.parent=par;tr(l,"a").setValue([0,0]);tr(l,"p").setValue([x,y]);tr(l,"s").setValue([100,100]);tr(l,"r").setValue(0);if(name)l.name=name;return l}
function nul(X,par,x,y,name){var l=X.c.layers.addNull(X.c.duration);put(l,par,x,y,name);return l}
function comp(name,w,h,frames,S,ox,oy){var c=app.project.items.addComp(name,Math.round(w),Math.round(h),1,frames/FPS,FPS);c.parentFolder=FOLD;c.motionBlur=true;c.shutterAngle=90;c.shutterPhase=-45;c.motionBlurSamplesPerFrame=32;var X={c:c,S:S,len:frames,pad:0};X.r=nul(X,null,(ox||0)*S,(oy||0)*S,"ROOT scale");tr(X.r,"s").setValue([S*100,S*100]);return X}
function pc(name,w,h,pad,S,frames){var X=comp(name,(w+2*pad)*S,(h+2*pad)*S,frames,S,pad,pad);X.w=w;X.h=h;X.pad=pad;return X}
// place a precomp by its centre (or ax, ay)
function add(X,par,Q,x,y,name,ax,ay){var l=X.c.layers.add(Q.c);if(ax==null)ax=.5;if(ay==null)ay=.5;l.parent=par;tr(l,"a").setValue([(Q.pad+ax*Q.w)*Q.S,(Q.pad+ay*Q.h)*Q.S]);tr(l,"p").setValue([x,y]);tr(l,"s").setValue([100/Q.S,100/Q.S]);tr(l,"r").setValue(0);if(name)l.name=name;return l}
function svg(d){var P=[],c=null,x=0,y=0,sx=0,sy=0,t=d.match(/[MLHVCQZ]|-?[\d.]+/g),i=0,cmd="";function N(){return parseFloat(t[i++])}function pt(a,b){c.v.push([a,b]);c.i.push([0,0]);c.o.push([0,0]);x=a;y=b}
 while(i<t.length){if(/[A-Z]/.test(t[i]))cmd=t[i++];if(cmd=="M"){c={v:[],i:[],o:[],z:false};P.push(c);var a=N(),b=N();pt(a,b);sx=a;sy=b;cmd="L"}else if(cmd=="L"){var a1=N(),b1=N();pt(a1,b1)}else if(cmd=="H")pt(N(),y);else if(cmd=="V")pt(x,N());else if(cmd=="C"){var x1=N(),y1=N(),x2=N(),y2=N(),x3=N(),y3=N();c.o[c.o.length-1]=[x1-x,y1-y];pt(x3,y3);c.i[c.i.length-1]=[x2-x3,y2-y3]}else if(cmd=="Q"){var qx=N(),qy=N(),ex=N(),ey=N();c.o[c.o.length-1]=[(qx-x)*2/3,(qy-y)*2/3];pt(ex,ey);c.i[c.i.length-1]=[(qx-ex)*2/3,(qy-ey)*2/3]}else if(cmd=="Z"){c.z=true;cmd="L"}}return P}
// one shape layer from a list, first item at the back. item: r:[x,y,w,h,radius] | e:[cx,cy,rx,ry] | d:"svg path"; f fill, fo, s stroke, sw, so, dash, rot, trim, n name
function sh(X,par,name,x,y,items){var l=X.c.layers.addShape();put(l,par,x,y,name);var R=l.property("ADBE Root Vectors Group");
 for(var k=items.length-1;k>=0;k--){var q=items[k],g=R.addProperty("ADBE Vector Group"),nm=q.n||("Shape "+(k+1));g.name=nm;var V=g.property("ADBE Vectors Group"),e,gx=0,gy=0;
  if(q.r){e=V.addProperty("ADBE Vector Shape - Rect");e.property("ADBE Vector Rect Size").setValue([q.r[2],q.r[3]]);e.property("ADBE Vector Rect Roundness").setValue(q.r[4]||0);gx=q.r[0]+q.r[2]/2;gy=q.r[1]+q.r[3]/2}
  else if(q.e){e=V.addProperty("ADBE Vector Shape - Ellipse");e.property("ADBE Vector Ellipse Size").setValue([2*q.e[2],2*(q.e[3]||q.e[2])]);gx=q.e[0];gy=q.e[1]}
  else{var P=svg(q.d);for(var i=0;i<P.length;i++){e=V.addProperty("ADBE Vector Shape - Group");var s=new Shape();s.vertices=P[i].v;s.inTangents=P[i].i;s.outTangents=P[i].o;s.closed=P[i].z;e.property("ADBE Vector Shape").setValue(s)}}
  if(q.trim!=null){e=V.addProperty("ADBE Vector Filter - Trim");e.name="Trim";e.property("ADBE Vector Trim End").setValue(0)}
  if(q.s){e=V.addProperty("ADBE Vector Graphic - Stroke");e.property("ADBE Vector Stroke Color").setValue(hex(q.s));e.property("ADBE Vector Stroke Width").setValue(q.sw||1);if(q.so!=null)e.property("ADBE Vector Stroke Opacity").setValue(q.so*100);e.property("ADBE Vector Stroke Line Cap").setValue(2);e.property("ADBE Vector Stroke Line Join").setValue(2);if(q.dash){var D=e.property("ADBE Vector Stroke Dashes");D.addProperty("ADBE Vector Stroke Dash 1").setValue(q.dash);D.addProperty("ADBE Vector Stroke Gap 1").setValue(q.dash)}}
  if(q.f){e=V.addProperty("ADBE Vector Graphic - Fill");e.property("ADBE Vector Fill Color").setValue(hex(q.f));if(q.fo!=null)e.property("ADBE Vector Fill Opacity").setValue(q.fo*100)}
  var G=g.property("ADBE Vector Transform Group");G.property("ADBE Vector Position").setValue([gx,gy]);if(q.rot)G.property("ADBE Vector Rotation").setValue(q.rot)}
 return l}
// reach into a shape group: gp(layer,"name","ADBE Vector Graphic - Fill","ADBE Vector Fill Color")
function gp(l,n,a,b){return l.property("ADBE Root Vectors Group").property(n).property("ADBE Vectors Group").property(a).property(b)}
function font(size,w){return"Inter-"+({400:"Regular",500:"Medium",600:"SemiBold",700:"Bold"})[w||400]}
function doc(l,str,size,o){var d=l.property("ADBE Text Properties").property("ADBE Text Document"),t=d.value;t.text=str;t.resetCharStyle();t.fontSize=size;t.font=font(size,o.w);t.applyFill=true;t.fillColor=hex(o.c||"#12261f");t.applyStroke=false;t.tracking=Math.round((o.ls||0)/size*1000+TRK(size));var j=ParagraphJustification.LEFT_JUSTIFY;if(o.al=="c")j=ParagraphJustification.CENTER_JUSTIFY;if(o.al=="r")j=ParagraphJustification.RIGHT_JUSTIFY;t.justification=j;return t}
// in a freshly opened After Effects the very first words get its standard typeface, and a typeface that is missing is replaced without a word: look at it, set it again, report it
var NOFONT={};
function setText(l,str,size,o){var p=l.property("ADBE Text Properties").property("ADBE Text Document"),bad=false,i,F=font(size,o.w);for(i=0;i<3;i++){p.setValue(doc(l,str,size,o));try{bad=p.value.fontObject.isSubstitute}catch(e){bad=i<1}if(!bad)return}if(!NOFONT[F]){NOFONT[F]=1;LOG.push("the typeface "+F+" is not installed, After Effects took another one @0")}}
function txt(X,par,str,x,y,size,o){o=o||{};var l=X.c.layers.addText(str);setText(l,str,size,o);put(l,par,x,y+size*BS,o.n||str);return l}
function wid(l){return l.sourceRectAtTime(0,false).width}
function fx(l,n){return l.property("ADBE Effect Parade").addProperty(n)}
function blur(l,K){var e=fx(l,"ADBE Gaussian Blur 2");e.property(3).setValue(0);if(K instanceof Array){var A=[];for(var i=0;i<K.length;i++)A.push([K[i][0],K[i][1]*GB,K[i][2]]);kf(e.property(1),A)}else e.property(1).setValue(K*GB);return e}
// After Effects blurs a shape AFTER it was enlarged: without this a blur or soft shadow gets too sharp when a camera zooms in. S = dots per unit of the comp
function grow(e,S){e.property(1).expression="value*length(toComp([100,0]),toComp([0,0]))/"+(100*S);return e}
function fillC(l,K){var e=fx(l,"ADBE Fill");kf(e.property(3),K);return e}
// soft shadow like CSS: 0 dy b spread colour. Sizes in film units; k = a fixed number of pixels per unit; leave it out and the blur grows with every camera and group
function shadow(X,par,x,y,w,h,r,dy,b,sp,c,o,k){var l=sh(X,par,"Shadow",0,0,[{r:[x-sp*-1*-1,y+dy-sp,w+2*sp,h+2*sp,Math.max(0,r+sp)],f:c}]);var e=blur(l,b/2*(k||X.S));if(!k)grow(e,X.S);op(l,o);return l}
function solid(X,c,name){var l=X.c.layers.addSolid(hex(c),name,X.c.width,X.c.height,1,X.c.duration);l.name=name;return l}
// soft light: colour cloud, x y rx ry as in F.glow (fractions of the frame)
function glow(X,g,name){var W=X.c.width,H=X.c.height,l=X.c.layers.addSolid([1,1,1],name||"Glow",W*3,H*3,1,X.c.duration);l.name=name||"Glow";tr(l,"p").setValue([g.x*W,g.y*H]);var m=l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"),s=new Shape(),a=1.2*g.rx*W,b=1.2*g.ry*H,k=.5523,cx=W*1.5,cy=H*1.5;s.vertices=[[cx,cy-b],[cx+a,cy],[cx,cy+b],[cx-a,cy]];s.outTangents=[[a*k,0],[0,b*k],[-a*k,0],[0,-b*k]];s.inTangents=[[-a*k,0],[0,-b*k],[a*k,0],[0,b*k]];s.closed=true;m.property("ADBE Mask Shape").setValue(s);m.property("ADBE Mask Feather").setValue([a*FE,b*FE]);fillC(l,[[0,hex(g.c)]]);op(l,g.a==null?1:g.a);return l}
function day(X,a,c){solid(X,"#f4f8f6","Background");return glow(X,{x:.5,y:0,rx:.42,ry:.52,c:c||"#bfe9da",a:a==null?1:a},"Soft light")}
// scene camera: lands, drifts, launches into the cut. Children parent to the returned null
function shot(X,d,o){o=o||{};function v(k,z){return o[k]==null?z:o[k]}var x=v("x",640),y=v("y",360),L=v("land",28),U=v("launch",16),dr=v("drift",.018),dx=v("dx",[0,0]),B=nul(X,X.r,x,y,"CAMERA out"),A;tr(B,"a").setValue([x,y]);if(U){sc(B,100,[[d-U,1,"launch"],[d,v("to",1.14)]]);if(dx[1])pos(B,[[d-U,[x,y],"launch"],[d,[x+dx[1],y]]])}
 A=nul(X,B,x,y,"CAMERA in + drift");tr(A,"a").setValue([x,y]);if(v("from",.92)!=1||dr)sc(A,100,[[0,v("from",.92),"land"],[L,1+dr*L/d,"lin"],[d,1+dr]]);if(dx[0])pos(A,[[0,[x+dx[0],y],"land"],[L,[x,y]]]);return A}
function anim(l,prop,val){var a=l.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");a.property("ADBE Text Animator Properties").addProperty(prop).setValue(val);a.property("ADBE Text Selectors").addProperty("ADBE Text Selector");return l.property("ADBE Text Properties").property("ADBE Text Animators").property(l.property("ADBE Text Properties").property("ADBE Text Animators").numProperties)}
function sel(a){return a.property("ADBE Text Selectors").property(1)}
function adv(a,n,v){sel(a).property("ADBE Text Range Advanced").property(n).setValue(v)}
// typed title: letters arrive in brand colour and turn dark, the line glides to stay centred
function type(X,par,str,o){var N=str.length,x=o.x==null?640:o.x,y=o.y==null?360:o.y,f=o.first||0,t0=o.t0,rt=o.rate,cool=14,st={w:o.w||700,ls:-.025*o.size,c:o.c||"#12261f",n:"Title: "+str},l=txt(X,par,str.substr(0,Math.max(1,f)),x,y,o.size,st),w1=wid(l);l.property("ADBE Text Properties").property("ADBE Text Document").setValue(doc(l,str,o.size,st));var W=wid(l),end=t0+(N-f)/rt,A=f?x-w1/2:x-W*.08,by=y+o.size*BS;pos(l,[[t0-10,[A,by],"travel"],[end+10,[x-W/2,by]]]);
 var h=anim(l,"ADBE Text Fill Color",hex(o.hot||"#0c8a66"));adv(h,"ADBE Text Range Shape",2);kf(sel(h).property("ADBE Text Percent Start"),[[f?0:t0,0,"lin"],[t0+cool*.5,Math.max(1,100*(f-cool*rt*.5)/N),"lin"],[end+cool,100]]);kf(sel(h).property("ADBE Text Percent End"),[[t0,100*Math.max(f,.5)/N,"lin"],[end,100]]);
 var a=anim(l,"ADBE Text Opacity",0);adv(a,"ADBE Text Selector Smoothness",0);kf(sel(a).property("ADBE Text Percent Start"),[[t0-.01,100*f/N,"lin"],[end,100]]);return l}
// growing line, optional dot riding its tip
function wire(X,par,name,d,o){var l=sh(X,par,name,0,0,[{d:d,s:o.c,sw:o.w||3,trim:1,n:"Line"}]);kf(gp(l,"Line","ADBE Vector Filter - Trim","ADBE Vector Trim End"),[[o.t0,0,o.ease||"land"],[o.t0+o.len,100]]);op(l,[[o.t0-1,0,"hold"],[o.t0,1,"hold"],[o.t0+1,1]]);if(o.dot){var q=sh(X,par,name+" dot",0,0,[{e:[0,0,o.dot],f:o.c}]);tr(q,"p").expression='var w=thisComp.layer("'+name+'").content("Line").content;var g=thisComp.layer("'+name+'").content("Line");g.content("Path 1").path.pointOnPath(g.content("Trim").end/100)';var K=[[o.t0-1,0,"hold"],[o.t0,1,"hold"]];K.push([o.off||o.t0+1,o.off?0:1]);op(q,K)}return l}
// round tick or cross that draws itself
function mark(X,par,x,y,r,t0,o){o=o||{};var ok=o.ok!==false,d=ok?"M-.4 .06L-.1 .36L.44 -.24":"M-.3 -.3L.3 .3";d=d.replace(/-?\.?\d*\.?\d+/g,function(v){return(parseFloat(v)*r).toFixed(3)});var it=[{e:[0,0,r],f:ok?"#a9f27a":"#df3b57",n:"Disc"},{d:d,s:"#14241e",sw:.22*r,trim:1,n:"Tick"}];if(!ok)it.push({d:"M"+(.3*r)+" "+(-.3*r)+"L"+(-.3*r)+" "+(.3*r),s:"#14241e",sw:.22*r,trim:1,n:"Tick 2"});var l=sh(X,par,ok?"Tick":"Cross",x,y,it),k=o.len||5,T0=t0+(o.wait==null?2:o.wait);if(t0<0){gp(l,"Tick","ADBE Vector Filter - Trim","ADBE Vector Trim End").setValue(100);return l}
 kf(gp(l,"Tick","ADBE Vector Filter - Trim","ADBE Vector Trim End"),[[T0,0,"lin"],[T0+k,100]]);if(!ok)kf(gp(l,"Tick 2","ADBE Vector Filter - Trim","ADBE Vector Trim End"),[[T0,0,"lin"],[T0+k,100]]);sc(l,100,[[t0,0,"land"],[t0+6,1]]);return l}
// a card as its own comp: white, hairline border, soft shadow. frames>0 with tint = arrives as a flat tint slab
function card(name,w,h,S,frames,o,build){o=o||{};var X=pc(name,w,h,o.pad==null?60:o.pad,S,frames),r=o.r==null?18:o.r;if(o.sh!==0){var q=o.sh||[22,48,-18,"#144634",.28];shadow(X,X.r,0,0,w,h,r,q[0],q[1],q[2],q[3],q[4])}
 sh(X,X.r,"Card",0,0,[{r:[-.5,-.5,w+1,h+1,r+.5],f:o.bg||"#ffffff",s:o.line||"#cfe6dc",sw:1}]);build(X,X.r);
 if(o.tint){var L=o.tint,t=sh(X,X.r,"Tint slab",0,0,[{r:[0,0,w,h,r],f:"#9fdcc6"}]),e=fx(t,"ADBE Linear Wipe");kf(e.property(1),[[0,20,"lin"],[L*.85,92]]);e.property(2).setValue(180);e.property(3).setValue(h*S*.6);op(t,[[0,1,"lin"],[L*.6,1,"lin"],[L*1.2,0]])}
 return X}
function finish(X){for(var i=1;i<=X.c.numLayers;i++){var l=X.c.layer(i);if(!l.nullLayer&&l.name!="Background"&&l.name.indexOf("light")<0&&!/^(Day counter|Clock|Amount|Title:|0 of 6)/.test(l.name))try{l.motionBlur=true}catch(e){}}}
