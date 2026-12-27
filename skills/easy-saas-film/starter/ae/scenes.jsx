// Makes After Effects layers from ../scenes.js. The same for every film: change scenes.js, not this file. Real text, vector shapes, normal keys.
function font(size,w){return FILM.font.ae[w||600]}
BS=FILM.font.base;FPS=25;
var ICON=null,NOBLUR=[];
function nn(v,z){return v==null?z:v}
function isTr(v){return v instanceof Array&&v[0] instanceof Array}
// a layer that jumps (a text cursor from letter to letter) gets no motion blur: After Effects would show it at both places at once
function hops(v){if(!isTr(v))return false;for(var i=0;i<v.length-1;i++)if(v[i][2]=="hold"&&String(v[i][1])!=String(v[i+1][1]))return true;return false}
function mapT(v,f){if(!isTr(v))return f(v);var r=[],i;for(i=0;i<v.length;i++)r.push([v[i][0],f(v[i][1]),v[i][2]]);return r}
function span(l,A,Z,len){if(A>0)l.inPoint=A/FPS;if(Z<len)l.outPoint=Z/FPS}
function move(l,q,base){if(q.path)path(l,q.path);else if(isTr(q.p))kf(tr(l,"p"),q.p);if(isTr(q.s))sc(l,base,q.s);else tr(l,"s").setValue([base*nn(q.s,1),base*nn(q.s,1)]);if(q.r!=null)rot(l,q.r);if(q.o!=null&&q.t!="g")op(l,q.o)}
function at0(q){return q.path||isTr(q.p)?[0,0]:(q.p||[0,0])}
function icon(){var X=pc("Logo",LOGO.w,LOGO.h,30,4,LEN);layers(X,X.r,LOGO.k,0,LEN);return X}
function layers(X,par,L,A,Z){for(var i=0;i<L.length;i++)try{one(X,par,L[i],A,Z)}catch(e){LOG.push(X.c.name+" / "+L[i].n+": "+e.toString()+" @"+e.line)}}
function one(X,par,q,A,Z){var p=at0(q),l,k,j,len=X.len,name=q.n;
 if(q.a!=null)A=Math.max(A,q.a);if(q.t=="x"||q.t=="T"){if(q.z2!=null)Z=Math.min(Z,q.z2)}else if(q.z!=null&&q.t!="logo")Z=Math.min(Z,q.z);
 if(q.t=="g"){l=nul(X,par,p[0],p[1],name);move(l,q,100);layers(X,l,q.k,A,Z);return}
 if(q.t=="c"){var Q=pc(name,q.w,q.h,nn(q.pad,60),nn(q.S,2),len);layers(Q,Q.r,q.k,0,len);l=add(X,par,Q,p[0],p[1],name);move(l,q,100/Q.S);span(l,A,Z,len);l.motionBlur=true;return}
 if(q.t=="v"){var V=view3d(q,len);l=add(X,par,V,p[0],p[1],name+" (3D)");move(l,q,100/V.S);span(l,A,Z,len);finish3d(l,q,V.S,Math.max(0,A),Math.min(len,Z));return}
 if(q.t=="logo"){if(!ICON)ICON=icon();l=add(X,par,ICON,p[0],p[1],name);if(isTr(q.p))kf(tr(l,"p"),q.p);sc(l,100/4/LOGO.w,q.z);if(q.o!=null)op(l,q.o);span(l,A,Z,len);l.motionBlur=true;return}
 if(q.t=="T"){l=type(X,par,q.str,{y:q.y,size:q.z,first:q.first,t0:q.t0,rate:q.rate,hot:q.hot||FILM.brand,w:q.w||700,c:q.c||FILM.ink});span(l,A,Z,len);return}
 if(q.t=="x"){var ls=nn(q.ls,-.015)*q.z,st={w:q.w,c:isTr(q.c)?q.c[0][1]:q.c,al:q.al,ls:ls,n:name};l=txt(X,par,q.str,p[0],p[1],q.z,st);if(isTr(q.p))kf(tr(l,"p"),mapT(q.p,function(v){return[v[0],v[1]+q.z*BS]}));if(q.o!=null)op(l,q.o);
  if(isTr(q.c))fillC(l,mapT(q.c,hex));
  if(q.vals){var D=l.property("ADBE Text Properties").property("ADBE Text Document");for(j=0;j<q.vals.length;j++)D.setValueAtTime(q.vals[j][0]/FPS,doc(l,q.vals[j][1],q.z,st));for(j=1;j<=D.numKeys;j++)D.setInterpolationTypeAtKey(j,KeyframeInterpolationType.HOLD,KeyframeInterpolationType.HOLD)}
  if(q.ty){var a=anim(l,"ADBE Text Opacity",0);adv(a,"ADBE Text Selector Smoothness",0);kf(sel(a).property("ADBE Text Percent Start"),[[q.ty[0]+.5/q.ty[1],0,"lin"],[q.ty[0]+(q.str.length+.5)/q.ty[1],100]])}
  span(l,A,Z,len);if(!q.vals&&!q.ty)l.motionBlur=true;return}
 var it={n:"Shape",f:q.f||null,fo:q.fo,s:q.st||null,sw:q.sw},s0=null;
 if(q.t=="r"){it.r=[-q.w/2,-q.h/2,q.w,q.h,Math.min(q.q||0,q.w/2,q.h/2)];if(q.sh){k=q.sh;s0=shadow(X,par,0,0,q.w,q.h,Math.min(q.q||0,q.w/2,q.h/2),k[0],k[1],k[2],k[3],k[4])}}
 else if(q.t=="e")it.e=[0,0,q.rx,q.ry];else{it.d=q.d;if(q.tr!=null&&q.tr!==1)it.trim=1}
 l=sh(X,par,name,p[0],p[1],[it]);move(l,q,100);if(q.t=="p"&&it.trim){kf(gp(l,"Shape","ADBE Vector Filter - Trim","ADBE Vector Trim End"),mapT(q.tr,function(v){return v*100}))}
 if(q.butt)gp(l,"Shape","ADBE Vector Graphic - Stroke","ADBE Vector Stroke Line Cap").setValue(1);
 if(s0){s0.name=name+" shadow";put(s0,l,-q.w/2,-q.h/2);if(q.o!=null)op(s0,mapT(q.o,function(v){return v*q.sh[4]}));s0.motionBlur=true;span(s0,A,Z,len)}
 span(l,A,Z,len);l.motionBlur=!hops(q.p)}
// one line per finished scene, ae/make.mjs shows it
function AE_TELL(t,first){var f=new File(ROOT+"ae/.progress.txt");f.open(first?"w":"a");f.writeln(t);f.close()}
// scene number i as its own comp. ae/patch.mjs uses it too, to build single scenes again
function buildScene(i){var s=S[i],j,X=comp((i<9?"0":"")+(i+1)+" "+(s.name||s.id),1920,1080,s.len,1.5);solid(X,s.bg.base,"Background");for(j=0;j<s.bg.g.length;j++)glow(X,s.bg.g[j],"Soft light "+(j+1));layers(X,shot(X,s.len,s.shot),s.k,0,s.len);return X}
function main(){var P=app.project,i,j,X,l,s;FOLD=P.items.addFolder("Parts");var SC=P.items.addFolder("Scenes");
 var M=P.items.addComp(MASTER,1920,1080,1,LEN/FPS,FPS);M.motionBlur=true;
 for(i=0;i<S.length;i++){var T9=new Date().getTime();s=S[i];X=buildScene(i);X.c.parentFolder=SC;l=M.layers.add(X.c);l.startTime=s.from/FPS;l.name=X.c.name;l.moveToEnd();M.markerProperty.setValueAtTime(s.from/FPS,new MarkerValue((s.name||s.id)));AE_TELL("scene "+(i+1)+" of "+S.length+": "+s.id+", "+X.c.numLayers+" layers, "+Math.round((new Date().getTime()-T9)/1000)+" s",!i)}
 var A=P.items.addFolder("Sound"),C={},a;for(i=0;i<AUDIO.length;i++){a=AUDIO[i];if(!C[a.file]){C[a.file]=P.importFile(new ImportOptions(File(ROOT+a.file)));C[a.file].parentFolder=A}l=M.layers.add(C[a.file]);l.startTime=a.at/FPS;l.name=a.name;l.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([a.gain,a.gain]);l.moveToEnd()}
 var bad=0;for(i=1;i<=P.numItems;i++)if(P.item(i) instanceof CompItem)for(j=1;j<=P.item(i).numLayers;j++)bad++;LOG.push("layers "+bad+", items "+P.numItems);return M}
