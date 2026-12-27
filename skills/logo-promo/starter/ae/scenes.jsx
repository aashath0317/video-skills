// Makes After Effects layers from ../scenes.js. The same for every logo promo: change scenes.js, not this file. Vector shapes, real text, normal keys, one composition.
BS=FILM.font.base;FPS=25;
CV.flow=[.7,0,.3,1];CV.fall=[1/3,0,2/3,1/3];CV.rise=[1/3,2/3,2/3,1];CV.sinIn=[.47,0,.745,.715];CV.sinOut=[.39,.575,.565,1];
function font(size,w){return FILM.font.ae[w||600]}
function isTr(v){return v instanceof Array&&v[0] instanceof Array}
function mapT(v,f){if(!isTr(v))return f(v);var r=[],i;for(i=0;i<v.length;i++)r.push([v[i][0],f(v[i][1]),v[i][2]]);return r}
function put1(pr,v){if(isTr(v)){if(v.length==1)pr.setValue(v[0][1]);else kf(pr,v)}else pr.setValue(v)}
function two(v){return v instanceof Array?[v[0]*100,v[1]*100,100]:[v*100,v*100,100]}
function span(l,A,Z,len){if(A>0)l.inPoint=A/FPS;if(Z<len)l.outPoint=Z/FPS}
function move(l,q,b){b=b||1;var ox=0,oy=q.t=="x"?q.size*BS:0;put1(tr(l,"p"),mapT(q.p||[0,0],function(v){return[v[0]+ox,v[1]+oy]}));if(q.s!=null||b!=1)put1(tr(l,"s"),mapT(q.s==null?1:q.s,function(v){var a=two(v);return[a[0]*b,a[1]*b,100]}));if(q.r!=null)put1(tr(l,"r"),q.r);if(q.o!=null)put1(tr(l,"o"),mapT(q.o,function(v){return v*100}))}
// outlines that change: one curve only (slow, fast, slow), the same as CURVES.flow
function morph(pr,D){var al=D.length>2,T9=[],V9=[],k9;for(k9=0;k9<D.length-1;k9++)if(D[k9][2]!="lin")al=false;
 if(al){for(k9=0;k9<D.length;k9++){var P9=svg(D[k9][1])[0],s9=new Shape();s9.vertices=P9.v;s9.inTangents=P9.i;s9.outTangents=P9.o;s9.closed=P9.z;T9.push(D[k9][0]/FPS);V9.push(s9)}pr.setValuesAtTimes(T9,V9);return}   // a jointed model (examples/jointed-book.js): many even keys, set in one go
 for(var i=0;i<D.length;i++){var P=svg(D[i][1])[0],s=new Shape();s.vertices=P.v;s.inTangents=P.i;s.outTangents=P.o;s.closed=P.z;pr.setValueAtTime(D[i][0]/FPS,s)}var e=new KeyframeEase(0,70);for(i=1;i<=pr.numKeys;i++)pr.setTemporalEaseAtKey(i,[e],[e]);for(i=0;i<D.length-1;i++)if(D[i][2]=="lin")pr.setInterpolationTypeAtKey(i+1,KeyframeInterpolationType.LINEAR,KeyframeInterpolationType.LINEAR);else if(D[i][2]=="hold")pr.setInterpolationTypeAtKey(i+1,KeyframeInterpolationType.BEZIER,KeyframeInterpolationType.HOLD)}
function layers(X,par,L,A,Z){for(var i=0;i<L.length;i++)try{one(X,par,L[i],A,Z)}catch(e){LOG.push(X.c.name+" / "+L[i].n+": "+e.toString()+" @"+e.line)}}
function box(name,b,S,len){var Q=comp(name,b[2]*S,b[3]*S,len,S,-b[0],-b[1]);return Q}
function addBox(X,par,Q,b,name){var l=X.c.layers.add(Q.c);l.parent=par;l.name=name;tr(l,"a").setValue([-b[0]*Q.S,-b[1]*Q.S]);tr(l,"p").setValue([0,0]);tr(l,"s").setValue([100/Q.S,100/Q.S]);tr(l,"r").setValue(0);return l}
function one(X,par,q,A,Z){var l,name=q.n||q.str||q.t,len=X.len;if(q.a!=null)A=Math.max(A,q.a);if(q.z!=null)Z=Math.min(Z,q.z);
 if(q.t=="g"){l=nul(X,par,0,0,name);move(l,q);layers(X,l,q.k,A,Z);return}
 if(q.t=="m"){var b=q.box||[0,0,1280,720],S=q.S||2,h=nul(X,par,0,0,name),C=box(name+" - drawing",b,S,len),B=box(name+" - what shows it",b,S,len),c,m;move(h,q);layers(C,C.r,q.k,A,Z);layers(B,B.r,q.by,A,Z);c=addBox(X,h,C,b,name+" - drawing");m=addBox(X,h,B,b,name+" - what shows it");c.setTrackMatte(m,TrackMatteType.ALPHA);span(c,A,Z,len);span(m,A,Z,len);c.motionBlur=m.motionBlur=true;return}
 if(q.t=="x"){l=txt(X,par,q.str,0,0,q.size,{w:q.w||600,c:q.c,al:q.al||"c",ls:(q.ls||0)*q.size,n:name});move(l,q);span(l,A,Z,len);l.motionBlur=true;return}
 var it={n:"Shape",f:isTr(q.f)?q.f[0][1]:(q.f||null),s:isTr(q.st)?q.st[0][1]:(q.st||null),sw:isTr(q.sw)?1:(q.sw||1)},w;
 if(q.t=="r"){w=isTr(q.wh)?q.wh[0][1]:q.wh;it.r=[-w[0]/2,-w[1]/2,w[0],w[1],isTr(q.q)?0:Math.min(q.q||0,w[0]/2,w[1]/2)]}
 else if(q.t=="e"){w=isTr(q.rr)?q.rr[0][1]:q.rr;it.e=[0,0,w[0],w[1]]}
 else{it.d=isTr(q.d)?q.d[0][1]:q.d;if(q.tr!=null||q.t0!=null)it.trim=1}
 l=sh(X,par,name,0,0,[it]);move(l,q);
 if(q.t=="r"){if(isTr(q.wh))put1(gp(l,"Shape","ADBE Vector Shape - Rect","ADBE Vector Rect Size"),q.wh);if(isTr(q.q))put1(gp(l,"Shape","ADBE Vector Shape - Rect","ADBE Vector Rect Roundness"),q.q)}
 if(q.t=="e"&&isTr(q.rr))put1(gp(l,"Shape","ADBE Vector Shape - Ellipse","ADBE Vector Ellipse Size"),mapT(q.rr,function(v){return[2*v[0],2*v[1]]}));
 if(q.t=="p"){if(isTr(q.d))morph(gp(l,"Shape","ADBE Vector Shape - Group","ADBE Vector Shape"),q.d);else if(it.f)l.property("ADBE Root Vectors Group").property("Shape").property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Rule").setValue(2);
  if(it.trim){var pc100=function(v){return v*100};put1(gp(l,"Shape","ADBE Vector Filter - Trim","ADBE Vector Trim End"),mapT(q.tr==null?1:q.tr,pc100));if(q.t0!=null)put1(gp(l,"Shape","ADBE Vector Filter - Trim","ADBE Vector Trim Start"),mapT(q.t0,pc100))}}
 if(isTr(q.f))put1(gp(l,"Shape","ADBE Vector Graphic - Fill","ADBE Vector Fill Color"),mapT(q.f,hex));
 if(isTr(q.st))put1(gp(l,"Shape","ADBE Vector Graphic - Stroke","ADBE Vector Stroke Color"),mapT(q.st,hex));
 if(isTr(q.sw))put1(gp(l,"Shape","ADBE Vector Graphic - Stroke","ADBE Vector Stroke Width"),q.sw);
 if(q.b){var be=blur(l,q.b*X.S);if(typeof grow=="function")grow(be,X.S)}
 if(q.butt)gp(l,"Shape","ADBE Vector Graphic - Stroke","ADBE Vector Stroke Line Cap").setValue(1);
 span(l,A,Z,len);l.motionBlur=true}
function main(){var P=app.project,i,j,g,l,a;FOLD=P.items.addFolder("Parts");
 var M=P.items.addComp(MASTER,1920,1080,1,LEN/FPS,FPS);M.motionBlur=true;M.shutterAngle=180;M.shutterPhase=-90;M.motionBlurSamplesPerFrame=32;
 var X={c:M,S:1.5,len:LEN,pad:0};g=solid(X,isTr(S.ground)?S.ground[0][1]:S.ground,"Background");if(isTr(S.ground))fillC(g,mapT(S.ground,hex));
 X.r=nul(X,null,0,0,"ROOT scale");tr(X.r,"s").setValue([150,150]);layers(X,X.r,S.k,0,LEN);
 var D=P.items.addFolder("Sound"),C={};for(i=0;i<AUDIO.length;i++){a=AUDIO[i];if(!C[a.file]){C[a.file]=P.importFile(new ImportOptions(File(ROOT+a.file)));C[a.file].parentFolder=D}l=M.layers.add(C[a.file]);l.startTime=a.at/FPS;l.name=a.name;l.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([a.gain,a.gain]);l.moveToEnd()}
 var bad=0;for(i=1;i<=P.numItems;i++)if(P.item(i) instanceof CompItem){P.item(i).motionBlur=true;P.item(i).shutterAngle=180;P.item(i).shutterPhase=-90;for(j=1;j<=P.item(i).numLayers;j++)bad++}LOG.push("layers "+bad+", items "+P.numItems);return M}
