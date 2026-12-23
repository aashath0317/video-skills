// extra.jsx: the After Effects side of the helpers that shim.js draws in the browser. Loaded after lib.jsx, before scenes.jsx.
var PS=2.6,OS=[],MEAS=null,TWC={};
function vg(l,n){return l.property("ADBE Root Vectors Group").property(n).property("ADBE Vectors Group")}
function ip(l,n,k){var V=vg(l,n);
 if(k=="trim")return V.property("ADBE Vector Filter - Trim").property("ADBE Vector Trim End");
 if(k=="fill")return V.property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color");
 if(k=="stroke")return V.property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Color");
 if(k=="size")return V.property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Size");
 return V.property("ADBE Vector Shape - Group").property("ADBE Vector Shape")}
function mkShape(d){var p=svg(d)[0],s=new Shape();s.vertices=p.v;s.inTangents=p.i;s.outTangents=p.o;s.closed=p.z;return s}
function lerpD(a,b,t){var R=/[A-Z]|-?[\d.]+/g,A=a.match(R),B=b.match(R),o="",i;for(i=0;i<A.length;i++)o+=(/[A-Z]/.test(A[i])?A[i]:String(Math.round((parseFloat(A[i])+(parseFloat(B[i])-parseFloat(A[i]))*t)*1000)/1000))+" ";return o}
var kfNum=kf;
// path keys given as svg text: one key per frame, so the bend follows the same curve as everything else
kf=function(pr,K){if(typeof K[0][1]!="string"){kfNum(pr,K);if(pr.propertyValueType==PropertyValueType.COLOR&&K.length>1){for(var j=0;j<K.length;j++){var a=j?CV[K[j-1][2]||"lin"]:CV.lin,b=CV[K[j][2]||"lin"]||CV.lin;if((K[j][2]||"lin")!="lin"||(j&&(K[j-1][2]||"lin")!="lin"))pr.setTemporalEaseAtKey(j+1,[new KeyframeEase(0,Math.max(.1,(1-a[2])*100))],[new KeyframeEase(0,Math.max(.1,b[0]*100))])}}return pr}var i,f;for(i=0;i<K.length-1;i++)for(f=K[i][0];f<=K[i+1][0];f++)pr.setValueAtTime(f/FPS,mkShape(lerpD(K[i][1],K[i+1][1],bz(K[i][2]||"lin",(f-K[i][0])/(K[i+1][0]-K[i][0])))));return pr};
function tw(str,size,w,ls){var k=str+"|"+size+"|"+w;if(TWC[k]==null){if(!MEAS){MEAS=app.project.items.addComp("Measure",1920,1080,1,1,FPS);MEAS.parentFolder=FOLD}var l=MEAS.layers.addText("H"+str+"H");function m(t){l.property("ADBE Text Properties").property("ADBE Text Document").setValue(doc(l,t,size,{w:w||400}));return l.sourceRectAtTime(0,false).width}TWC[k]=m("H"+str+"H")-m("HH");l.remove()}return TWC[k]+(ls||0)*str.length}
function chars(l,o){function T(){return l.property("ADBE Text Properties").property("ADBE Text Animators")}T().addProperty("ADBE Text Animator");var n=T().numProperties;T().property(n).name="Letters";T().property(n).property("ADBE Text Animator Properties").addProperty("ADBE Text Position 3D").setValue([0,o.dy,0]);if(o.fade)T().property(n).property("ADBE Text Animator Properties").addProperty("ADBE Text Opacity").setValue(0);T().property(n).property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector");T().property(n).property("ADBE Text Selectors").property(1).property("ADBE Text Expressible Amount").expression="var f=time*25,i=textIndex-1;var v=100*("+o.ex+");[v,v,v]"}
function matte(l,m){l.setTrackMatte(m,TrackMatteType.ALPHA);m.enabled=false}
function matteRound(X,R,l){var m=sh(X,R,"Screen shape",0,0,[{r:[-138,-306,276,612,32],f:"#ffffff"}]);matte(l,m)}
function ride(l,w,n){tr(l,"p").expression='var g=thisComp.layer("'+w.name+'").content("'+n+'");g.content("Path 1").path.pointOnPath(g.content("Trim").end/100)'}
function osc(l,k,ax,amp,per,t0,ph){OS.push([l,k,ax,amp,per,t0,ph||0])}
// steady swinging, added on top of whatever keys the layer has
function flushOsc(){var i,D={},q,l,k,p,one;for(i=0;i<OS.length;i++){q=OS[i];l=q[0];k=q[1];p=tr(l,k);one=(k=="r");if(k=="p"&&p.dimensionsSeparated){p=l.property("ADBE Transform Group").property("ADBE Position_"+q[2]);one=true}
  var t='var f=time*25,d=f>('+q[5]+')?'+q[3]+'*Math.min(1,(f-('+q[5]+'))/20)*Math.sin((f-('+q[5]+'))/'+q[4]+'*2*Math.PI+'+q[6]+'):0;';
  if(one)p.expression=t+"value+d";else if(p.expression&&p.expression.length){p.expression=p.expression.replace(/;v$/,";"+t.replace("var f=time*25,d=","d=")+"v["+q[2]+"]+=d;v")}else p.expression="var v=[value[0],value[1]];"+t+"v["+q[2]+"]+=d;v"}OS=[]}
var txtBase=txt;
// text is white unless a scene says otherwise, as in the browser
txt=function(X,par,str,x,y,size,o){o=o||{};if(!o.c)o.c="#ffffff";return txtBase(X,par,str,x,y,size,o)};
// a pencil whose tip reads the end of the line it is drawing, so the two can never drift apart; between lines it lifts and hops. S=[[layer,"line",from,to],..]
function follow(l,S){var a=[],i;for(i=0;i<S.length;i++)a.push('['+S[i][2]+','+S[i][3]+',"'+S[i][0].name+'","'+S[i][1]+'"]');tr(l,"p").expression='var f=time*25,S=['+a.join(",")+'];function P(i,u){var L=thisComp.layer(S[i][2]),c=L.content(S[i][3]),t=u<0?c.content("Trim").end/100:u,q=c.content("Path 1").path.pointOnPath(t),o=L.position;return[o[0]+q[0],o[1]+q[1]]}var i,m=S.length,p,q,u;if(f<S[0][0])p=P(0,0);else if(f>=S[m-1][1]){p=P(m-1,1);u=(f-S[m-1][1])/10;p=[p[0]+50*u*u,p[1]-30*u*u]}else for(i=0;i<m;i++){if(f>=S[i][0]&&f<S[i][1]){p=P(i,-1);break}if(i<m-1&&f>=S[i][1]&&f<S[i+1][0]){p=P(i,1);q=P(i+1,0);u=(f-S[i][1])/(S[i+1][0]-S[i][1]);u=u*u*(3-2*u);p=[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u-9*Math.sin(Math.PI*u)];break}};p'}
