// After Effects helpers, ExtendScript (ES3). ae-build.mjs puts ROOT, D (data.json), BRIEF and OPT above this and your scenes below it.
// ExtendScript reads nested a?b:c?d:e wrongly: always write a?b:(c?d:e).
var LOG=[],P,MINE=false,FO={},CACHE={},FPS=BRIEF.fps,DUR=BRIEF.duration,W=BRIEF.width,H=BRIEF.height;
function col(h){var name=h;h=BRIEF.colours[h]||h;if(h=="white")h="#ffffff";if(h=="black")h="#000000";if(!/^#[0-9a-f]{6}$/i.test(h))throw Error("brief.json has no colour \""+name+"\"");h=h.replace("#","");return [parseInt(h.substr(0,2),16)/255,parseInt(h.substr(2,2),16)/255,parseInt(h.substr(4,2),16)/255];}
function sn(t){return Math.round(t*FPS)/FPS;}
function log(s){LOG.push(s);}
// ---------- keys ----------
// segment letters: E ease in-out, S soft in-out, O fast then settle, I slow then fast, L linear, H hold, C counter
function side(type,start,avg){
 var a=Math.abs(avg);
 if(type=="E")return [0,62.3];if(type=="S")return [0,33.3333];
 if(type=="O")return start?[5.09*avg,16.5]:[0,56];
 if(type=="I")return start?[0,50]:[1.9*avg,16.7];
 if(type=="C")return [.45*avg,33.3333];
 return [avg,16.6667];
}
function K(p,keys){
 var ts=[],vs=[],i,d;for(i=0;i<keys.length;i++){ts.push(sn(keys[i][0]));vs.push(keys[i][1]);}
 p.setValuesAtTimes(ts,vs);if(keys.length<2)return p;
 var T=PropertyValueType,sp=(p.propertyValueType==T.TwoD_SPATIAL||p.propertyValueType==T.ThreeD_SPATIAL);
 for(i=1;i<=p.numKeys;i++){
  var inT=i>1?(keys[i-1][2]||"S"):null,outT=i<keys.length?(keys[i][2]||"S"):null,n=p.keyInTemporalEase(i).length,ie=[],oe=[];
  for(d=0;d<n;d++){
   var f=function(a,b){var dt=p.keyTime(b)-p.keyTime(a),x=p.keyValue(a),y=p.keyValue(b);if(p.propertyValueType==T.COLOR)return 0;
    if(sp){var q=0;for(var j=0;j<x.length;j++)q+=(y[j]-x[j])*(y[j]-x[j]);return Math.sqrt(q)/dt;}
    if(x instanceof Array)return ((y[d]===undefined?x[d]:y[d])-x[d])/dt;return (y-x)/dt;};
   var a=inT?side(inT,false,f(i-1,i)):[0,33.33],b=outT?side(outT,true,f(i,i+1)):[0,33.33];
   ie.push(new KeyframeEase(a[0],a[1]));oe.push(new KeyframeEase(b[0],b[1]));
  }
  if(sp){var z=[];for(d=0;d<p.keyValue(i).length;d++)z.push(0);p.setSpatialTangentsAtKey(i,z,z);}
  p.setTemporalEaseAtKey(i,ie,oe);
  var B=KeyframeInterpolationType,it=function(x){return x=="L"?B.LINEAR:(x=="H"?B.HOLD:B.BEZIER);};
  p.setInterpolationTypeAtKey(i,it(inT),it(outT));
 }
 return p;
}
// springy overshoot between the first two keys: move either key and the bounce follows
var SPRING="var a=key(1),b=key(2),u=clamp((time-a.time)/(b.time-a.time),0,1);if(time<b.time){var e=1-Math.pow(1-u,4)*Math.cos(6.7*u);if(value instanceof Array){var r=[];for(var i=0;i<value.length;i++)r.push(a.value[i]+(b.value[i]-a.value[i])*e);r}else a.value+(b.value-a.value)*e}else value";
function SPR(p,keys){for(var i=1;i<2;i++)keys[i][2]="L";K(p,keys);p.expression=SPRING;return p;}
// lifts the path between the last two keys into an arc
function ARC(p,h){p.expression="var a=key(numKeys-1),b=key(numKeys);if(time<a.time)value;else{var d=length(a.value,b.value),e=d?length(value,a.value)/d:0;[value[0],value[1]-"+h+"*Math.sin(Math.PI*clamp(e,0,1))]}";}
// ---------- layers ----------
function TR(l){return l.property("ADBE Transform Group");}
function pos(l){return TR(l).property("ADBE Position");}
function anc(l){return TR(l).property("ADBE Anchor Point");}
function scl(l){return TR(l).property("ADBE Scale");}
function rot(l){return TR(l).property("ADBE Rotate Z");}
function opa(l){return TR(l).property("ADBE Opacity");}
function comp(name,folder,w,h){var c=P.items.addComp(name,w||W,h||H,1,DUR,FPS);c.motionBlur=true;c.shutterAngle=274;c.shutterPhase=-137;c.motionBlurSamplesPerFrame=16;c.parentFolder=folder;c.bgColor=[0,0,0];return c;}
function par(l,p,x,y){l.setParentWithJump(p);if(x!==undefined)pos(l).setValue([x,y]);return l;}
function span(l,a,b){l.inPoint=sn(a);if(b)l.outPoint=sn(b);return l;}
function nul(c,name,x,y,ax,ay){var l=c.layers.addNull(DUR);l.name=name;l.source.name=name;l.source.parentFolder=FO.parts;anc(l).setValue([ax||0,ay||0]);pos(l).setValue([x,y]);l.label=11;return l;}
function shp(c,name,x,y){var l=c.layers.addShape();l.name=name;anc(l).setValue([0,0]);pos(l).setValue([x,y]);l.motionBlur=true;return l;}
function root(l){return l.property("ADBE Root Vectors Group");}
function grp(l,name){var g=root(l).addProperty("ADBE Vector Group");g.name=name;return name;}
function vec(l,g){return root(l).property(g).property("ADBE Vectors Group");}
function paint(l,g,o){
 if(o.stroke){vec(l,g).addProperty("ADBE Vector Graphic - Stroke");var s=vec(l,g).property("ADBE Vector Graphic - Stroke");s.property("ADBE Vector Stroke Color").setValue(col(o.stroke));s.property("ADBE Vector Stroke Width").setValue(o.w);s.property("ADBE Vector Stroke Line Cap").setValue(2);s.property("ADBE Vector Stroke Line Join").setValue(2);if(o.so)s.property("ADBE Vector Stroke Opacity").setValue(o.so);}
 if(o.fill){vec(l,g).addProperty("ADBE Vector Graphic - Fill");vec(l,g).property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(col(o.fill));}
}
function rect(l,g,w,h,r,o){grp(l,g);vec(l,g).addProperty("ADBE Vector Shape - Rect");var q=vec(l,g).property("ADBE Vector Shape - Rect");q.property("ADBE Vector Rect Size").setValue([w,h]);q.property("ADBE Vector Rect Roundness").setValue(r);paint(l,g,o);}
function ell(l,g,w,h,o){grp(l,g);vec(l,g).addProperty("ADBE Vector Shape - Ellipse");vec(l,g).property("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([w,h]);paint(l,g,o);}
function pth(l,g,v,i,o2,closed,o){grp(l,g);vec(l,g).addProperty("ADBE Vector Shape - Group");var s=new Shape(),z=[],k;for(k=0;k<v.length;k++)z.push([0,0]);s.vertices=v;s.inTangents=i||z;s.outTangents=o2||z;s.closed=!!closed;vec(l,g).property("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(s);paint(l,g,o);}
function rSize(l,g){return vec(l,g).property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Size");}
function eSize(l,g){return vec(l,g).property("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size");}
function fillC(l,g){return vec(l,g).property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color");}
function gpos(l,g){return root(l).property(g).property("ADBE Vector Transform Group").property("ADBE Vector Position");}
function slider(l,name,v){var e=l.property("ADBE Effect Parade").addProperty("ADBE Slider Control");e.name=name;l.property("ADBE Effect Parade").property(name).property(1).setValue(v);return name;}
function sl(l,name){return l.property("ADBE Effect Parade").property(name).property(1);}
function shadow(l,c,op,dist,soft){var e=l.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");e.property(1).setValue(col(c));e.property(2).setValue(op*255);e.property(3).setValue(180);e.property(4).setValue(dist);e.property(5).setValue(soft);}
function tint(l,c){var e=l.property("ADBE Effect Parade").addProperty("ADBE Fill");e.property("ADBE Fill-0002").setValue(col(c));return e;}
function solid(c,name,h){var l=c.layers.addSolid(col(h),name,W,H,1,DUR);l.source.parentFolder=FO.parts;return l;}
function words(l,t0,step,size){
 slider(l,"Reveal start (s)",t0);slider(l,"Stagger (s)",step);
 var head="var h=effect('Reveal start (s)')(1)+effect('Stagger (s)')(1)*(textIndex-1);";
 var an=l.property("ADBE Text Properties").property("ADBE Text Animators"),mk=function(name,ex,set){
  var a=an.addProperty("ADBE Text Animator");a.name=name;var pr=an.property(name).property("ADBE Text Animator Properties");set(pr);
  an.property(name).property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector");
  an.property(name).property("ADBE Text Selectors").property(1).property("ADBE Text Expressible Amount").expression=head+ex;};
 mk("Rise","var u=clamp((time-h)/.7,0,1);Math.pow(1-u,4)*Math.cos(6.7*u)*100",function(pr){pr.addProperty("ADBE Text Position 3D").setValue([size*.15,size*.7,0]);pr.addProperty("ADBE Text Rotation").setValue(12.6);});
 mk("Fade","100*(1-clamp((time-h)*12,0,1))",function(pr){pr.addProperty("ADBE Text Opacity").setValue(0);});
}

var FONTS={400:"-Regular",500:"-Medium",600:"-SemiBold",700:"-Bold"};
// text by its id in the film: same words, size, colour and place. dx, dy move it (for example into a parent's space)
function T(c,id,name,dx,dy){
 var o=D.texts[id];if(!o)throw Error("No text id "+id+" in data.json. Run export.mjs again.");
 var l=c.layers.addText(o.str);l.name=name||o.str;l.motionBlur=true;var p=l.property("ADBE Text Properties").property("ADBE Text Document"),d=p.value,fn=(BRIEF.aeFont||"Inter18pt")+FONTS[o.wt];
 d.resetCharStyle();d.font=fn;d.fontSize=o.size;d.applyFill=true;d.applyStroke=false;d.fillColor=col(o.col);d.tracking=o.ls*1000;
 d.justification=o.al=="center"?ParagraphJustification.CENTER_JUSTIFY:(o.al=="right"?ParagraphJustification.RIGHT_JUSTIFY:ParagraphJustification.LEFT_JUSTIFY);p.setValue(d);
 if(p.value.font!=fn)log("FONT MISSING "+fn+", got "+p.value.font);
 anc(l).setValue([0,0]);var q=o.ink,r=l.sourceRectAtTime(0,false),want=q.r-q.l;
 if(o.str.length>1){d=p.value;d.tracking=Math.round(o.ls*1000+(want-r.width)/(o.str.length-1)/o.size*1000);p.setValue(d);r=l.sourceRectAtTime(0,false);}
 if(Math.abs(r.width-want)>4)log("WIDTH "+id+" "+Math.round(r.width)+" vs "+Math.round(want));
 var X=(o.al=="center"?o.x-q.w/2:(o.al=="right"?o.x-q.w:o.x))+q.l-r.left;pos(l).setValue([X+(dx||0),o.y+(dy||0)]);return l;
}
// turns a text layer into a counter driven by an "Amount" slider; key that slider with K(sl(l,"Amount"),...)
function counter(l,expr){slider(l,"Amount",0);l.property("ADBE Text Properties").property("ADBE Text Document").expression="var v=effect('Amount')(1).valueAtTime(Math.round(time*"+FPS+")/"+FPS+");"+(expr||"String(Math.round(v))");return l;}
function item(path,seq){var key=path+(seq?"#":"");if(CACHE[key])return CACHE[key];var fl=new File(ROOT+path);if(!fl.exists)throw Error("Missing file "+path);var io=new ImportOptions(fl);if(seq){io.sequence=true;io.forceAlphabetical=false;}var f=P.importFile(io);if(seq)f.mainSource.conformFrameRate=FPS;if(/png$/.test(path)&&f.mainSource.hasAlpha)f.mainSource.alphaMode=AlphaMode.STRAIGHT;f.parentFolder=/wav$/.test(path)?FO.audio:(/glb$|hdr$/.test(path)?FO.models:FO.foot);CACHE[key]=f;return f;}
function pic(c,f,name,x,y,sx,sy){var l=c.layers.add(f);l.name=name;l.motionBlur=true;pos(l).setValue([x,y]);scl(l).setValue([sx,sy===undefined?sx:sy]);return l;}
function glow(c,name,x,y,rx,ry,colour,alpha){var l=pic(c,item("ae/footage/glow.png"),name,x,y,rx/5.12,ry/5.12);tint(l,colour);opa(l).setValue(alpha*100);return l;}
function footage(c,n,name){var q=D.footage[n],l=c.layers.add(item("ae/"+q.file,true));l.name=name||n+" (footage)";l.startTime=q.first/FPS;pos(l).setValue([W/2,H/2]);return l;} // motion blur is already in the images
function use(c,cc,name){var l=c.layers.add(cc);l.name=name||cc.name;l.motionBlur=true;l.collapseTransformation=true;return l;}
// ---------- real 3D ----------
// a comp for GLB models with the film's lens and studio light. Put it in a scene with place3d().
function comp3d(name){
 var c=comp(name,FO.parts);c.renderer="ADBE Calder";if(c.renderer!="ADBE Calder")throw Error("Advanced 3D renderer is not available on this computer");
 var r=c.layers.add(item("models/light.hdr"));r.name="Studio light image (hidden)";
 var cam=c.layers.addCamera("Camera",[W/2,H/2]);cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(D.lens);anc(cam).setValue([W/2,H/2,0]);pos(cam).setValue([W/2,H/2,-D.lens]);
 var e=c.layers.addLight("Environment light - studio",[W/2,H/2]);e.lightType=LightType.ENVIRONMENT;e.lightSource=r;r.enabled=false;
 var g=e.property("ADBE Light Options Group");g.property("ADBE Light Intensity").setValue(OPT.light||100);g.property("ADBE Casts Shadows").setValue(OPT.shadow?1:0);if(OPT.shadow)g.property("ADBE Light Shadow Darkness").setValue(OPT.shadow);
 return c;
}
function glb(c,model,colour,name){var l=c.layers.add(item("models/"+model+"_"+colour+".glb"));l.name=name||model+" - "+colour;l.threeDLayer=true;l.motionBlur=true;l.moveAfter(c.layer("Camera"));return l;}
function rx(l){return TR(l).property("ADBE Rotate X");}
function ry(l){return TR(l).property("ADBE Rotate Y");}
function setPose(l,p){pos(l).setValue([p.x,p.y,p.z||0]);scl(l).setValue([p.s,p.s,p.s]);rx(l).setValue(p.rx||0);ry(l).setValue(p.ry||0);rot(l).setValue(p.rz||0);return l;}
// a moving part of a Blender model: parented at its pivot, so its own rotation turns it there. kid and parent are the model names
function attach3d(l,m,kid,parent){var a=D.pivots[kid]||[0,0,0],b=D.pivots[parent]||[0,0,0];l.setParentWithJump(m);return setPose(l,{x:a[0]-b[0],y:b[1]-a[1],z:b[2]-a[2],s:100});}
// copies film.poses[name], one key per frame: exact, but the user should move its parent rather than the keys
function bake(l,name,a,b){var A=D.poses[name],t=[],v=[[],[],[],[],[]],i,j,q;if(!A)throw Error("No pose "+name);for(i=Math.round(a*FPS);i<=Math.min(A.length-1,Math.round(b*FPS));i++){q=A[i];t.push(i/FPS);v[0].push([q[0],q[1],q[2]]);v[1].push([q[3],q[3],q[3]]);v[2].push(q[4]);v[3].push(q[5]);v[4].push(q[6]);}
 var r=[pos(l),scl(l),rx(l),ry(l),rot(l)];for(j=0;j<5;j++){r[j].setValuesAtTimes(t,v[j]);for(i=1;i<=t.length;i++){if(!j)r[j].setSpatialTangentsAtKey(i,[0,0,0],[0,0,0]);r[j].setInterpolationTypeAtKey(i,KeyframeInterpolationType.LINEAR);}}return l;}
// live words or shapes on the front of a GLB: they turn with it and stay editable. w,h,z are the numbers given to faceOn() in the film
function stick3d(l,m,w,h,z){var p=pos(l).value;l.threeDLayer=true;l.setParentWithJump(m);pos(l).setValue([p[0]-w/2,p[1]-h/2,-z]);l.motionBlur=true;var g=l.property("ADBE Material Options Group");g.property("ADBE Accepts Lights").setValue(0);g.property("ADBE Casts Shadows").setValue(0);return l;}
// 3D models have no motion blur of their own, so it is added on the comp that holds them
function place3d(c,cc,name){var l=c.layers.add(cc);l.name=name||cc.name;l.motionBlur=false;var m=l.property("ADBE Effect Parade").addProperty("CC Force Motion Blur");m.property(1).setValue(12);
 // no blur on the first and last frame: there is no frame before or after them, and the object would turn half transparent
 m=l.property("ADBE Effect Parade").property(1);K(m.property(3),[[0,0],[2/FPS,274,"H"],[DUR-2/FPS,0,"H"]]);K(m.property(4),[[0,0],[2/FPS,-137,"H"],[DUR-2/FPS,0,"H"]]);return l;}
function errors(c){var bad=0,walk=function(g,l){for(var i=1;i<=g.numProperties;i++){var p=g.property(i);if(p.propertyType==PropertyType.PROPERTY){try{if(p.canSetExpression&&p.expression&&p.expressionError){bad++;log("EXPRESSION "+c.name+" / "+l.name+" / "+p.name+": "+p.expressionError);}}catch(e){}}else walk(p,l);}};for(var i=1;i<=c.numLayers;i++)walk(c.layer(i),c.layer(i));return bad;}
// every voice line, the music and every effect as a layer of its own, in one comp so that MAIN stays readable
function soundLayers(M){var c=comp("SOUND (every effect is a layer)",P.rootFolder),i,o,l;for(i=0;i<D.audio.length;i++){o=D.audio[i];l=c.layers.add(item(o.file));l.source.parentFolder=FO.audio;l.name=o.name;l.startTime=o.at;l.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([o.gain,o.gain]);l.label=/^Voice/.test(o.name)?10:(/^Music/.test(o.name)?13:8);}l=M.layers.add(c);l.name="SOUND (open it: voice, music, effects)";l.moveToEnd();}
app.beginSuppressDialogs();
try{
 if(app.project&&(app.project.numItems>0||app.project.file))throw Error("A project is already open. Nothing was changed.");
 MINE=true;app.newProject();P=app.project;P.bitsPerChannel=16;P.expressionEngine="javascript-1.0";
 FO.scenes=P.items.addFolder("Scenes");FO.parts=P.items.addFolder("Parts");FO.models=P.items.addFolder("3D models and light");FO.foot=P.items.addFolder("Footage");FO.audio=P.items.addFolder("Audio");
 var MAIN=comp("MAIN",P.rootFolder);BUILD(MAIN);
 if(D.audio&&D.audio.length)soundLayers(MAIN);
 if(OPT.audio){var au=MAIN.layers.add(item("mix.wav"));au.name="Sound - full mix";au.moveToEnd();
  // the parts, switched off: to change one, switch the full mix off and these on
  var PT=[["voice.wav","voice"],["music.wav","music"],["fx.wav","effects"]],pi,pl;for(pi=0;pi<3;pi++)if(new File(ROOT+PT[pi][0]).exists){pl=MAIN.layers.add(item(PT[pi][0]));pl.name="Sound - "+PT[pi][1]+" only (off)";pl.audioEnabled=false;pl.moveToEnd();}}
 var bad=0;for(var ii=1;ii<=P.numItems;ii++)if(P.item(ii) instanceof CompItem)bad+=errors(P.item(ii));if(bad)log(bad+" expression errors");log("BUILD-OK");
}catch(e){log("BUILD-FAILED line "+e.line+": "+e.toString());}
try{if(MINE){var cl=LOG.length==1&&LOG[0]=="BUILD-OK",ok=false,f,li;for(li=0;li<LOG.length;li++)if(LOG[li]=="BUILD-OK")ok=true;if(!cl){f=P.items.addFolder("build log");f.comment="FILMLOG["+LOG.join(" | ")+"]";}P.save(new File(ok||!OPT.failed?OPT.save:OPT.failed));}}catch(e2){}
// the window stays open for the user: close and open the saved project again, because showing a comp while the script still runs makes After Effects report an internal error
if(MINE&&OPT.quit&&!OPT.stay)app.quit();else if(MINE&&OPT.stay&&app.project.file){var DONE=app.project.file;app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);app.open(DONE);}else app.endSuppressDialogs(false);
