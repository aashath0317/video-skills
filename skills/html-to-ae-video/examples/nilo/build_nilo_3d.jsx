// Builds Nilo 3D.aep from scratch in an EMPTY After Effects project. Refuses to run if a project is already open.
// Every comp uses the film's own time, so 5 s in any comp is 5 s in MAIN.
(function(){
var LOG=[],P,FPS=60,DUR=12.5,W=1920,H=1080;
var LIGHT={power:100,shadow:0}; // environment light strength and shadow darkness
var QUIT=false,MINE=false;
var KEEPLOG=false;
var REBUILD=false; // true replaces an unedited, open Nilo 3D.aep; keep false once you have edited it
var ROOT="C:/SET-YOUR-PROJECT-FOLDER/after-effects/",D={"ink":{"start":{"l":2,"r":181.26223754882812,"w":182.7709503173828},"monday":{"l":14,"r":765.231689453125,"w":754.1548461914062},"again":{"l":7,"r":551.0550537109375,"w":554.1481323242188},"inbox":{"l":4,"r":175.86073303222656,"w":173.1794891357422},"n0":{"l":1,"r":157.27435302734375,"w":157.16802978515625},"n1":{"l":2,"r":95.778076171875,"w":95.8162841796875},"n2":{"l":2,"r":124.35676574707031,"w":124.53169250488281},"s0":{"l":1,"r":358.89703369140625,"w":358.8157958984375},"s1":{"l":2,"r":312.4101867675781,"w":311.8914489746094},"s2":{"l":1,"r":324.23150634765625,"w":326.1971435546875},"t0":{"l":1,"r":53.592376708984375,"w":55.04852294921875},"t1":{"l":1,"r":62.337188720703125,"w":62.7884521484375},"t2":{"l":1,"r":59.793731689453125,"w":60.0838623046875},"let":{"l":3,"r":395.16180419921875,"w":393.2962646484375},"c0":{"l":2,"r":73.81356811523438,"w":72.9088134765625},"c1":{"l":2,"r":125.49040222167969,"w":124.34248352050781},"c2":{"l":2,"r":105.12448120117188,"w":105.9033203125},"j0":{"l":1,"r":364.65545654296875,"w":365.81793212890625},"j1":{"l":3,"r":248.69874572753906,"w":249.86122131347656},"j2":{"l":3,"r":320.206298828125,"w":321.3687744140625},"num":{"l":4,"r":142.62326049804688,"w":141.2097930908203},"num4":{"l":8,"r":273.5233459472656,"w":269.7171630859375},"unread":{"l":2,"r":123.05926513671875,"w":123.93794250488281},"inboxzer":{"l":15,"r":942.8233642578125,"w":932.3079223632812},"end":{"l":1,"r":458.1673278808594,"w":460.3472900390625},"nil":{"l":21.875,"r":399.68359375,"w":398.7197265625},"tag":{"l":2,"r":769.1266479492188,"w":770.8645629882812}},"geo":{"zx0":388.2295798950196,"zPre":937.4999223632813,"zr":67.496,"zoX":1393.2255022583008,"zoY":535.808,"zLine":33.512,"zTotal":1143.5408402099608,"zBase":600,"nx0":647.94013671875,"noX":1169.85986328125,"noY":504.1,"nr":102.19999999999999,"nBase":600,"flood":[1496,644],"knob":[1565.84,644],"kz":1.4549999999999998,"jw":[515.8179321289062,399.86122131347656,471.3687744140625]},"badge":[[960,540,1560],[960,540,1560],[960,540,1560],[960,540,1560],[960,540,1560],[960,540,1560],[960,540,1560],[960,540,1560],[960.01,540,1559.96],[960.05,539.99,1559.62],[960.18,539.96,1558.73],[960.41,539.91,1557.02],[960.8,539.83,1554.23],[961.39,539.7,1550.05],[962.21,539.52,1544.19],[963.32,539.28,1536.28],[964.79,538.97,1525.97],[966.66,538.57,1512.87],[969.01,538.06,1496.57],[971.91,537.43,1476.65],[975.46,536.67,1452.73],[979.73,535.75,1424.4],[984.83,534.65,1391.33],[990.85,533.36,1353.26],[997.9,531.84,1310],[1006.08,530.07,1261.5],[1015.51,528.04,1207.87],[1026.28,525.73,1149.39],[1038.48,523.1,1086.53],[1052.19,520.14,1019.98],[1067.48,516.85,950.59],[1084.37,513.21,879.39],[1102.87,509.23,807.51],[1122.95,504.9,736.16],[1144.52,500.26,666.5],[1167.46,495.32,599.62],[1191.61,490.11,536.45],[1216.77,484.7,477.73],[1242.68,479.12,423.96],[1269.06,473.43,375.41],[1295.63,467.71,332.15],[1322.08,462.01,294.04],[1348.1,456.41,260.8],[1373.43,450.95,232.07],[1397.8,445.7,207.41],[1421,440.71,186.38],[1442.86,436,168.52],[1463.24,431.61,153.41],[1482.05,427.56,140.67],[1499.27,423.85,129.94],[1514.88,420.49,120.92],[1528.9,417.47,113.35],[1541.4,414.78,107],[1552.45,412.4,101.69],[1562.14,410.31,97.25],[1570.56,408.49,93.55],[1577.83,406.93,90.47],[1584.05,405.59,87.91],[1589.32,404.45,87.25],[1593.75,403.5,88.02],[1597.43,402.71,87.49],[1600.46,402.06,85.87],[1602.91,401.53,83.62],[1604.88,401.1,81.23],[1606.41,400.77,79.14],[1607.59,400.52,77.63],[1608.47,400.33,76.8],[1609.1,400.19,76.6],[1609.52,400.1,76.87],[1609.79,400.05,77.38],[1609.93,400.02,77.93],[1609.99,400,78.38],[1610,400,78.64],[1610,400,78.69],[1610,400,78.56],[1610,400,78.34],[1610,400,78.1],[1610,400,77.9],[1610,400,77.77],[1610,400,77.73],[1610,400,77.76],[1610,400,77.84],[1610,400,77.94],[1610,400,78.02],[1610,400,78.08],[1610,400,78.1],[1610,400,78.1],[1610,400,78.07],[1610,400,78.04],[1610,400,78],[1610,400,77.97],[1610,400,77.96],[1610,400,77.96],[1610,400,77.97],[1610,400,77.98],[1610,400,78],[1610,400,78.01],[1610,400,78.01],[1610,400,78.02],[1610,400,78.01],[1610,400,78.01],[1610,400,78],[1610,400,78],[1610,400,77.99],[1610,400,77.99],[1610,400,77.99],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1610,400,78],[1609.95,399.99,78],[1609.56,399.87,77.99],[1608.49,399.56,77.97],[1606.37,398.95,77.92],[1602.79,397.92,77.83],[1597.26,396.32,77.71],[1589.24,394.02,77.52],[1578.07,390.82,77.26],[1563.08,386.54,76.91],[1543.5,381.01,76.44],[1518.6,374.03,75.84],[1487.67,365.47,75.09],[1450.17,355.27,74.16],[1405.8,343.44,73.03],[1354.7,330.17,71.68],[1297.51,315.78,70.12],[1235.54,300.77,68.33],[1170.72,285.76,66.33],[1105.55,271.45,64.16],[1042.83,258.49,61.86],[985.26,247.37,59.48],[935.1,238.39,57.09],[893.82,231.58,54.75],[861.92,226.77,52.52],[839,223.65,50.45],[823.96,221.82,48.57],[815.29,220.93,46.92],[811.37,220.65,45.48],[810.68,220.74,44.27],[811.98,221.01,43.26],[814.31,221.37,42.44],[817,221.73,41.78],[819.62,222.05,41.26],[821.93,222.32,40.87],[823.84,222.54,40.58],[825.32,222.71,40.36],[826.4,222.83,40.21],[827.14,222.91,40.11],[827.61,222.96,40.05],[827.86,222.99,40.02],[827.97,223,40],[828,223,40],[828,223,40],[828,223,40]]};
var C={cream:"fbf1e3",ink:"2a1410",tomato:"ff4f2e",butter:"ffcf45",green:"0b3d2e",mint:"8fe3bd",pink:"ffb3c7",paper:"fffaf0",brown:"5d3a10",go:"1fb87a"};
function col(h){h=C[h]||h;return [parseInt(h.substr(0,2),16)/255,parseInt(h.substr(2,2),16)/255,parseInt(h.substr(4,2),16)/255];}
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
var FONT={r:"Inter18pt-Regular",m:"Inter18pt-Medium",s:"Inter18pt-SemiBold",b:"Inter18pt-Bold"};
function txt(c,name,str,x,y,size,wt,co,al,ls,id){
 var l=c.layers.addText(str);l.name=name;l.motionBlur=true;var p=l.property("ADBE Text Properties").property("ADBE Text Document"),d=p.value;
 d.resetCharStyle();d.font=FONT[wt];d.fontSize=size;d.applyFill=true;d.applyStroke=false;d.fillColor=col(co);d.tracking=ls*1000;
 d.justification=al=="c"?ParagraphJustification.CENTER_JUSTIFY:(al=="r"?ParagraphJustification.RIGHT_JUSTIFY:ParagraphJustification.LEFT_JUSTIFY);p.setValue(d);
 if(p.value.font!=FONT[wt])log("FONT "+name+" got "+p.value.font);
 anc(l).setValue([0,0]);var q=D.ink[id],X=x;
 if(q){
  var r=l.sourceRectAtTime(0,false),want=q.r-q.l;if(str.length>1){d=p.value;d.tracking=Math.round(ls*1000+(want-r.width)/(str.length-1)/size*1000);p.setValue(d);r=l.sourceRectAtTime(0,false);}
  X=(al=="c"?x-q.w/2:(al=="r"?x-q.w:x))+q.l-r.left;if(Math.abs(r.width-want)>3)log("WIDTH "+name+" "+r.width+" vs "+want);
 }
 pos(l).setValue([X,y]);l._x=X;return l;
}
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
function foot(path,seq){var io=new ImportOptions(new File(ROOT+path));if(seq){io.sequence=true;io.forceAlphabetical=false;}var f=P.importFile(io);if(seq)f.mainSource.conformFrameRate=FPS;if(/png$/.test(path)&&f.mainSource.hasAlpha)f.mainSource.alphaMode=AlphaMode.STRAIGHT;f.parentFolder=/wav$/.test(path)?FO.audio:FO.foot;return f;}
function pic(c,f,name,x,y,sx,sy){var l=c.layers.add(f);l.name=name;l.motionBlur=true;pos(l).setValue([x,y]);scl(l).setValue([sx,sy]);return l;}
function use(c,cc,name){var l=c.layers.add(cc);l.name=name||cc.name;l.motionBlur=true;l.collapseTransformation=true;return l;}
// ---------- the character ----------
function nilo(c){
 var n=nul(c,"NILO controls",960,540),i,e="var c=thisComp.layer('NILO controls');";
 var S=[["Look X",0],["Look Y",0],["Face",0],["Blink",0],["Smile",0],["Pop in %",100],["Shake",0],["Bounce %",5.5]];for(i=0;i<S.length;i++)slider(n,S[i][0],S[i][1]);
 // scale % = radius in px. Markers named hop / pop / bump trigger the reactions.
 scl(n).expression="var s=value[0]*effect('Pop in %')(1)/100+effect('Shake')(1)*Math.sin(52*time),q=0,m=thisLayer.marker;for(var i=1;i<=m.numKeys;i++){var d=time-m.key(i).time,k=m.key(i).comment;if(d<0)continue;if(k=='hop')q+=effect('Bounce %')(1)/100*Math.exp(-10*d)*Math.sin(31*d);if(k=='pop')s+=16*Math.exp(-7*d)*Math.cos(22*d);if(k=='bump')s+=10*Math.exp(-6*d)*Math.min(1,d*12);}[s*(1+q),s*(1-q)]";
 var b=shp(c,"Nilo body",0,0);ell(b,"Body",200,200,{fill:"butter"});par(b,n,0,0);
 var g=pic(c,F.shade,"Nilo shading",0,0,25,25);par(g,n,0,0);scl(g).setValue([25,25]);
 var o=shp(c,"Nilo eyes",0,0);par(o,n,0,0);
 var q=shp(c,"Nilo smile eyes",0,0);par(q,n,0,0);
 var a0=1.08*Math.PI,a1=1.5*Math.PI,a2=1.92*Math.PI,R=12.5,k=4/3*Math.tan((a1-a0)/4)*R,A=[a0,a1,a2],v=[],ti=[],to=[];
 for(i=0;i<3;i++){v.push([R*Math.cos(A[i]),R*Math.sin(A[i])]);var tx=-Math.sin(A[i])*k,ty=Math.cos(A[i])*k;ti.push(i?[-tx,-ty]:[0,0]);to.push(i<2?[tx,ty]:[0,0]);}
 for(i=0;i<2;i++){var sg=i?1:-1,nm=i?"Right":"Left";
  rect(o,nm,15.5,40,7.75,{fill:"ink"});rSize(o,nm).expression=e+"[15.5,Math.max(.05,(1-c.effect('Blink')(1))*c.effect('Face')(1))*40]";
  gpos(o,nm).expression=e+"["+sg*25.5+"+c.effect('Look X')(1)*24,-6+c.effect('Look Y')(1)*20]";
  pth(q,nm,v,ti,to,false,{stroke:"ink",w:8.5});gpos(q,nm).expression=e+"["+sg*25.5+"+c.effect('Look X')(1)*24,2+c.effect('Look Y')(1)*20]";}
 opa(o).expression=e+"c.effect('Smile')(1)>.5?0:100*clamp(c.effect('Face')(1)*3,0,1)";
 opa(q).expression=e+"c.effect('Smile')(1)>.5?100*clamp(c.effect('Face')(1)*3,0,1):0";
 return {n:n,body:b,shade:g,eyes:o,smile:q,all:[b,g,o,q]};
}
function mark(l,t,s){l.property("ADBE Marker").setValueAtTime(sn(t),new MarkerValue(s));}
function burst(c,name,t,rad){
 var l=shp(c,name,960,540);pth(l,"Tick",[[0,0],[0,-.3*rad]],null,null,false,{stroke:"butter",w:7});
 root(l).addProperty("ADBE Vector Filter - Repeater");var r=root(l).property("ADBE Vector Filter - Repeater");r.property("ADBE Vector Repeater Copies").setValue(12);
 r.property("ADBE Vector Repeater Transform").property("ADBE Vector Repeater Position").setValue([0,0]);r.property("ADBE Vector Repeater Transform").property("ADBE Vector Repeater Rotation").setValue(30);
 K(gpos(l,"Tick"),[[t,[0,-rad]],[t+.5,[0,-1.75*rad],"O"]]);K(opa(l),[[t,100],[t+.5,0,"O"]]);span(l,t,t+.5);return l;
}
var FO={},F={};
// ---------- parts ----------
var WX=390,WY=130,WW=1140,WH=820,TX=1338,TY=794,TW=212,TH=116;
function row(i,l,name,sub,time,co){
 var c=comp("App row - "+name,FO.parts),y=WY+182+i*112,s;
 s=shp(c,"Divider",WX+150+(WW-206)/2,y+108);rect(s,"Line",WW-206,2,0,{fill:"f3ebe0"});
 s=shp(c,"Unread dot",WX+WW-68,y+74);ell(s,"Dot",16,16,{fill:"tomato"});
 txt(c,"Time",time,WX+WW-56,y+42,29,"m","7a6d64","r",-.02,"t"+i);
 txt(c,"Subject",sub,WX+150,y+83,32,"m","7a6d64","l",-.025,"s"+i);
 txt(c,"Sender",name,WX+150,y+42,36,"b","ink","l",-.045,"n"+i);
 s=shp(c,"Avatar",WX+88,y+48);ell(s,"Circle",72,72,{fill:co});
 txt(c,"Initial",l,WX+88,y+61,36,"b","ink","c",0);
 return c;
}
function panel(){
 var c=comp("App panel - Let Nilo handle it",FO.parts),s,i;
 s=shp(c,"Panel",WX+WW/2,WY+666);rect(s,"Box",WW-64,244,40,{fill:"cream"});
 txt(c,"Title","Let Nilo handle it",WX+78,WY+628,54,"b","ink","l",-.045,"let");
 var ch=[["Brief",WX+78,136],["Friendly",WX+228,182],["Formal",WX+424,164]];
 for(i=0;i<3;i++){
  var on=i===0?["ink","efe3d2"]:["efe3d2","ink"],tc=i===0?["ffffff","ink"]:["ink","ffffff"];
  s=shp(c,"Chip - "+ch[i][0],ch[i][1]+ch[i][2]/2,WY+706);rect(s,"Pill",ch[i][2],68,34,{fill:i===0?"ink":"efe3d2"});
  var t=txt(c,"Label - "+ch[i][0],ch[i][0],0,12,34,"s",i===0?"ffffff":"ink","c",-.03,"c"+i);var x=pos(t).value[0];par(t,s,x,12);
  if(i<2){K(fillC(s,"Pill"),[[3.36,col(on[0])],[3.45,col(on[1]),"S"]]);var f=tint(t,tc[0]);K(f.property("ADBE Fill-0002"),[[3.36,col(tc[0])],[3.45,col(tc[1]),"S"]]);}
  if(i==1)K(scl(s),[[3.29,[100,100]],[3.36,[93,93]],[3.38,[93,93]],[3.5,[100,100]]]);
 }
 var n=nul(c,"Toggle press",TX,TY);K(scl(n),[[4.25,[100,100]],[4.32,[95,95]],[4.34,[95,95]],[4.46,[100,100]]]);
 s=shp(c,"Toggle track",0,0);rect(s,"Track",TW,TH,TH/2,{fill:"d9ccba"});par(s,n,0,0);K(fillC(s,"Track"),[[4.32,col("d9ccba")],[4.44,col("go"),"S"]]);
 var sh=shp(c,"Toggle knob shadow",0,6);ell(sh,"Shadow",90,90,{fill:"3c1c0a"});opa(sh).setValue(19);
 var k=shp(c,"Toggle knob",0,0);ell(k,"Knob",90,90,{fill:"ffffff"});par(k,n,-48,0);par(sh,k,0,6);
 K(fillC(k,"Knob"),[[4.32,col("ffffff")],[4.44,col("butter"),"S"]]);SPR(pos(k),[[4.32,[-48,0]],[4.74,[48,0]]]);
 return c;
}
function appWindow(){
 var R=[["S","Sam Ortiz","Can we move Thursday?","8:41","pink"],["B","Billing","Invoice 2048 is ready","8:44","mint"],["P","Priya N.","Quick question (again)","8:52","butter"]];
 var c=comp("App window",FO.parts),s,i,l;
 s=shp(c,"Window",WX+WW/2,WY+WH/2);rect(s,"Window",WW,WH,54,{fill:"ffffff"});shadow(s,"3c1c0a",.17,46,230);shadow(s,"3c1c0a",.08,4,28);
 txt(c,"Inbox title","Inbox",WX+178,WY+116,70,"b","ink","l",-.045,"inbox");
 for(i=0;i<3;i++){var h=2.66+i*.11;l=use(c,row(i,R[i][0],R[i][1],R[i][2],R[i][3],R[i][4]));SPR(pos(l),[[h,[960,610]],[h+.6,[960,540]]]);K(opa(l),[[h,0],[h+.11,100,"L"]]);span(l,h);}
 l=use(c,panel());SPR(pos(l),[[2.98,[960,620]],[3.55,[960,540]]]);K(opa(l),[[2.98,0],[3.1,100]]);span(l,2.98);
 return c;
}
// ---------- real 3D envelopes: GLB models lit by an environment light ----------
var HERO=[[-32.263,1013.682,495.669,504,9.167,15.911,7.448],[-33.448,1015.122,491.903,504,9.341,15.604,7.338],[-34.563,1016.571,488.234,504,9.514,15.302,7.227],[-35.61,1018.024,484.667,504,9.687,15.005,7.117],[-36.589,1019.477,481.207,504,9.859,14.715,7.008],[-37.503,1020.925,477.856,504,10.03,14.431,6.9],[-38.353,1022.364,474.62,504,10.198,14.154,6.793],[-39.142,1023.789,471.5,504,10.365,13.884,6.688],[-39.864,1025.194,468.501,504,10.53,13.622,6.584],[-40.488,1026.568,465.625,504,10.692,13.367,6.483],[-40.979,1027.898,462.875,504,10.851,13.121,6.383],[-41.303,1029.171,460.252,504,11.008,12.883,6.287],[-41.426,1030.375,457.76,504,11.16,12.654,6.192],[-41.307,1031.497,455.4,504,11.309,12.434,6.101],[-40.903,1032.521,453.172,504,11.454,12.224,6.013],[-40.165,1033.434,451.08,504,11.595,12.024,5.929],[-39.04,1034.218,449.123,504,11.731,11.833,5.848],[-37.467,1034.857,447.303,504,11.862,11.653,5.77],[-35.38,1035.33,445.62,504,11.988,11.483,5.697],[-32.704,1035.62,444.075,504,12.109,11.324,5.627],[-29.36,1035.703,442.668,504,12.224,11.177,5.562],[-25.26,1035.558,441.4,504,12.334,11.04,5.502],[-20.311,1035.162,440.269,504,12.437,10.914,5.445],[-14.413,1034.489,439.277,504,12.535,10.8,5.394],[-7.465,1033.515,438.423,504,12.626,10.698,5.347],[0.639,1032.214,437.707,504,12.711,10.608,5.306],[10.002,1030.562,437.128,504,12.789,10.529,5.269],[20.724,1028.535,436.686,504,12.86,10.463,5.237],[32.896,1026.112,436.381,504,12.925,10.408,5.211],[46.597,1023.275,436.211,504,12.982,10.366,5.189],[61.883,1020.011,436.176,504,13.032,10.336,5.173],[78.788,1016.31,436.276,504,13.075,10.319,5.163],[97.313,1012.173,436.509,504,13.11,10.313,5.157],[117.424,1007.608,436.876,504,13.138,10.32,5.157],[139.044,1002.63,437.375,504,13.159,10.34,5.163],[162.053,997.267,438.005,504,13.172,10.371,5.173],[186.284,991.555,438.766,504,13.178,10.415,5.189],[211.53,985.54,439.657,504,13.176,10.471,5.211],[237.544,979.277,440.677,504,13.166,10.539,5.237],[264.053,972.828,441.826,504,13.15,10.619,5.269],[290.761,966.257,443.101,504,13.125,10.712,5.306],[420.305,908.649,398.962,452.362,13.093,10.815,5.347],[548.407,851.757,355.081,401.229,13.054,10.931,5.394],[661.975,801.984,317.133,357.027,13.008,11.058,5.446],[762.079,758.711,284.563,319.094,12.954,11.196,5.502],[849.892,721.279,256.785,286.735,12.893,11.346,5.562],[926.616,689.028,233.218,259.26,12.825,11.506,5.627],[993.423,661.326,213.312,236.017,12.751,11.677,5.697],[1051.421,637.588,196.559,216.409,12.669,11.859,5.77],[1101.634,617.285,182.508,199.902,12.581,12.051,5.848],[1144.991,599.946,170.76,186.029,12.487,12.253,5.929],[1182.329,585.158,160.972,174.384,12.386,12.464,6.013],[1214.393,572.563,152.847,164.622,12.28,12.685,6.101],[1241.844,561.85,146.136,156.45,12.167,12.915,6.193],[1265.269,552.751,140.625,149.619,12.049,13.154,6.287],[1285.184,545.036,136.136,143.921,11.925,13.402,6.384],[1302.046,538.508,132.518,139.18,11.797,13.658,6.483],[1316.257,532.997,129.643,135.248,11.663,13.921,6.584],[1328.171,528.356,127.403,132.001,11.525,14.192,6.688],[1338.101,524.46,125.708,129.333,11.382,14.47,6.793],[1346.322,521.201,124.479,127.156,11.235,14.755,6.9],[1353.075,518.486,123.65,125.395,11.084,15.046,7.008],[1358.575,516.233,123.165,123.984,10.93,15.343,7.117],[1363.01,514.372,122.974,122.868,10.772,15.646,7.227],[1366.544,512.844,123.034,122,10.611,15.954,7.338],[1369.324,511.595,123.308,121.339,10.448,16.266,7.449],[1371.48,510.579,123.762,120.85,10.282,16.583,7.559],[1373.125,509.757,124.368,120.501,10.114,16.904,7.67],[1374.362,509.093,125.099,120.265,9.944,17.228,7.78],[1375.28,508.556,125.931,120.119,9.773,17.555,7.889],[1375.962,508.119,126.842,120.039,9.601,17.885,7.997],[1376.483,507.755,127.811,120.006,9.428,18.217,8.104],[1376.92,507.439,128.816,120,9.254,18.551,8.209],[1377.35,507.146,129.833,120,9.08,18.886,8.313],[1377.795,506.868,130.855,120,8.907,19.222,8.414],[1378.255,506.606,131.88,120,8.733,19.558,8.514],[1378.73,506.361,132.908,120,8.561,19.894,8.61],[1379.218,506.132,133.935,120,8.39,20.229,8.705],[1379.72,505.922,134.962,120,8.22,20.564,8.796],[1380.234,505.729,135.986,120,8.052,20.896,8.884],[1380.76,505.554,137.006,120,7.886,21.228,8.968],[1381.297,505.398,138.02,120,7.723,21.556,9.049],[1381.845,505.261,139.027,120,7.562,21.882,9.127],[1382.401,505.142,140.025,120,7.405,22.205,9.2],[1382.966,505.042,141.013,120,7.25,22.524,9.27],[1383.538,504.961,141.99,120,7.099,22.839,9.335],[1384.116,504.899,142.953,120,6.952,23.149,9.395],[1384.699,504.855,143.903,120,6.81,23.455,9.452],[1385.286,504.829,144.836,120,6.671,23.755,9.503],[1385.876,504.822,145.753,120,6.538,24.049,9.55],[1386.467,504.832,146.651,120,6.409,24.338,9.591],[1387.059,504.859,147.529,120,6.285,24.619,9.628],[1387.649,504.903,148.387,120,6.167,24.894,9.66],[1388.238,504.963,149.222,120,6.055,25.162,9.686],[1388.823,505.039,150.035,120,5.948,25.422,9.708],[1389.403,505.13,150.823,120,5.847,25.674,9.724],[1389.977,505.235,151.587,120,5.753,25.917,9.734],[1390.544,505.354,152.324,120,5.665,26.152,9.74],[1391.103,505.486,153.035,120,5.584,26.378,9.74],[1391.652,505.631,153.718,120,5.509,26.595,9.734],[1392.19,505.787,154.372,120,5.441,26.802,9.724],[1392.715,505.954,154.997,120,5.381,27,9.708],[1393.228,506.131,155.593,120,5.327,27.187,9.686],[1393.726,506.318,156.158,120,5.28,27.364,9.66],[1394.209,506.512,156.692,120,5.241,27.53,9.628],[1394.675,506.715,157.194,120,5.209,27.685,9.591],[1395.124,506.925,157.665,120,5.185,27.83,9.549],[1395.554,507.14,158.104,120,5.168,27.963,9.503],[1395.964,507.361,158.51,120,5.159,28.085,9.451],[1396.355,507.587,158.883,120,5.157,28.195,9.395],[1396.724,507.816,159.223,120,5.163,28.293,9.334],[1397.071,508.049,159.529,120,5.176,28.38,9.269],[1397.396,508.284,159.803,120,5.196,28.455,9.2],[1397.697,508.521,160.043,120,5.225,28.517,9.126],[1397.974,508.758,160.249,120,5.26,28.568,9.049],[1398.227,508.996,160.422,120,5.303,28.606,8.968],[1398.455,509.234,160.561,120,5.353,28.632,8.883],[1398.658,509.47,160.667,120,5.41,28.646,8.795],[1398.835,509.706,160.74,120,5.475,28.647,8.704],[1398.987,509.939,160.779,120,5.546,28.636,8.61],[1399.112,510.17,160.785,120,5.624,28.613,8.513],[1399.21,510.398,160.758,120,5.709,28.577,8.414],[1399.283,510.622,160.698,120,5.8,28.529,8.312],[1399.328,510.842,160.606,120,5.898,28.469,8.209],[1399.347,511.059,160.482,120,6.001,28.397,8.103],[1399.34,511.27,160.325,120,6.111,28.313,7.997],[1399.306,511.477,160.137,120,6.226,28.218,7.888],[1399.246,511.679,159.918,120,6.347,28.11,7.779],[1399.16,511.875,159.667,120,6.473,27.991,7.669],[1399.048,512.065,159.385,120,6.605,27.86,7.559],[1398.91,512.249,159.073,120,6.741,27.718,7.448],[1398.748,512.428,158.731,120,6.881,27.565,7.337],[1398.561,512.6,158.359,120,7.026,27.401,7.227],[1398.349,512.766,157.958,120,7.175,27.227,7.117],[1398.091,512.915,157.517,119.997,7.328,27.041,7.008],[1397.647,512.987,156.972,119.974,7.483,26.841,6.899],[1396.86,512.911,156.247,119.912,7.639,26.624,6.789],[1395.56,512.61,155.265,119.787,7.794,26.384,6.679],[1393.55,511.998,153.94,119.577,7.948,26.118,6.568],[1390.602,510.971,152.17,119.252,8.096,25.822,6.454],[1386.448,509.408,149.846,118.779,8.237,25.49,6.339],[1380.776,507.172,146.845,118.117,8.367,25.115,6.22],[1373.227,504.101,143.04,117.222,8.482,24.692,6.096],[1363.392,500.019,138.305,116.044,8.577,24.213,5.968],[1350.821,494.735,132.525,114.527,8.647,23.671,5.834],[1335.025,488.05,125.614,112.614,8.685,23.059,5.694],[1315.5,479.775,117.535,110.248,8.687,22.372,5.546],[1291.755,469.748,108.321,107.377,8.645,21.604,5.39],[1263.351,457.858,98.095,103.961,8.554,20.755,5.226],[1229.957,444.078,87.084,99.979,8.408,19.827,5.054],[1191.415,428.497,75.613,95.436,8.206,18.827,4.875],[1147.806,411.336,64.087,90.37,7.947,17.768,4.692],[1099.516,392.961,52.946,84.857,7.634,16.667,4.506],[1047.268,373.864,42.603,79.009,7.274,15.549,4.32],[992.122,354.62,33.391,72.968,6.878,14.438,4.137],[935.415,335.823,25.518,66.893,6.456,13.362,3.962],[878.656,318.018,19.052,60.949,6.025,12.345,3.798],[823.377,301.64,13.934,55.287,5.597,11.409,3.646],[770.987,286.983,10.015,50.031,5.187,10.567,3.51],[722.635,274.19,7.099,45.272,4.803,9.829,3.389],[679.136,263.27,4.978,41.063,4.454,9.197,3.285],[640.941,254.134,3.463,37.422,4.144,8.667,3.196],[608.169,246.625,2.394,34.337,3.875,8.233,3.122],[580.659,240.554,1.646,31.775,3.647,7.883,3.061],[558.05,235.72,1.124,29.688,3.458,7.607,3.012],[539.854,231.93,0.761,28.019,3.303,7.395,2.973],[525.521,229.008,0.508,26.712,3.18,7.233,2.942],[514.487,226.795,0.333,25.71,3.084,7.114,2.919],[506.208,225.156,0.212,24.961,3.011,7.028,2.901],[500.185,223.975,0.129,24.417,2.958,6.968,2.888],[495.968,223.154,0.074,24.037,2.92,6.928,2.878],[493.166,222.611,0.039,23.785,2.894,6.902,2.872],[491.44,222.278,0.018,23.629,2.878,6.887,2.868],[490.499,222.096,0.006,23.545,2.869,6.879,2.866],[490.094,222.018,0.001,23.508,2.866,6.876,2.865],[490.001,222,0,23.5,2.865,6.875,2.865],[490,222,0,23.5,2.865,6.875,2.865],[490,222,0,23.5,2.865,6.875,2.865]];
function live3D(){
 var c=comp("3D envelopes (live)",FO.parts),i,l,M={},nm=["white","pink","butter","mint","tomato","step1","step2","step3","step4","step5"];c.renderer="ADBE Calder";
 for(i=0;i<nm.length;i++){M[nm[i]]=P.importFile(new ImportOptions(new File(ROOT+"models/envelope_"+nm[i]+".glb")));M[nm[i]].parentFolder=FO.foot;}
 var h=P.importFile(new ImportOptions(new File(ROOT+"models/nilo_studio_light.hdr")));h.parentFolder=FO.foot;
 var room=c.layers.add(h);room.name="Studio light image (hidden)";
 // the nine smaller ones. Position, Scale and Rotation are the resting pose: drag them freely, the motion is added on top.
 var S=[[1105,205,-260,.62,.42,"pink",0],[1745,820,-120,.86,-.35,"butter",1],[1130,905,-60,.7,.3,"mint",2],[1800,175,-420,.8,.5,"mint",0],[1500,960,-330,.72,-.6,"pink",1],[1460,95,-500,.66,-.28,"butter",2],[1890,520,-380,.74,.2,"tomato",0],[985,1010,-420,.5,-.4,"tomato",1],[1010,95,-560,.46,.7,"butter",2]];
 // flies in where the layer starts and out where it ends: drag the layer edges to retime
 var ctl=nul(c,"ENVELOPE CONTROLS",960,540);slider(ctl,"Drift %",100);
 var H="var a=inPoint,b=outPoint-.53,w=thisComp.layer('ENVELOPE CONTROLS').effect('Drift %')(1)/100,k=SEED;function E(x){return Math.pow(x,2.65)/(Math.pow(x,2.65)+Math.pow(1-x,2.65));}var n=1-Math.pow(1-clamp((time-a)/.85,0,1),4),f=E(clamp((time-b)/.65,0,1));";
 for(i=S.length-1;i>=0;i--){
  var q=S[i];l=c.layers.add(M[q[5]]);l.name="Envelope "+(i+1)+" - "+q[5];l.threeDLayer=true;l.motionBlur=true;
  var h2=H.replace("SEED",i);
  pos(l).setValue([q[0],q[1],-q[2]]);scl(l).setValue([q[3]*100,q[3]*100,q[3]*100]);rot(l).setValue(-q[4]*180/Math.PI);
  pos(l).expression=h2+"var g=Math.atan2(value[1]-500,value[0]-1400),x=value[0]+Math.cos(g)*900*(1-n),y=value[1]+Math.sin(g)*900*(1-n)+w*16*Math.sin(time*2.3+k*1.7);[x+(480-x)*f,y+("+(360+q[6]*112)+"-y)*f,value[2]+(-40-value[2])*f]";
  scl(l).expression=h2+"var z=1-.88*f;[value[0]*z,value[1]*z,value[2]*z]";
  TR(l).property("ADBE Rotate X").expression=h2+"value+radiansToDegrees(w*.3*Math.sin(time*1.9+k)+(1-n)*2)";
  TR(l).property("ADBE Rotate Y").expression=h2+"value-radiansToDegrees(w*.55*Math.sin(time*1.6+k*2.1)+(1-n)*2.6)";
  rot(l).expression=h2+"value-radiansToDegrees(w*.12*Math.sin(time*2+k)+f*1.3)";
  span(l,.56+i*.055,2.7+i*.03);
 }
 // the big one: white turns butter as it becomes the app icon. One key per frame, copied from the film.
 l=c.layers.add(M.white);l.name="Big envelope";l.threeDLayer=true;l.motionBlur=true;
 var t=[],a=[[],[],[],[],[]],j,L=KeyframeInterpolationType.LINEAR;for(i=19;i<HERO.length;i++){q=HERO[i];t.push(i/FPS);a[0].push([q[0],q[1],q[2]]);a[1].push([q[3],q[3],q[3]]);a[2].push(q[4]);a[3].push(q[5]);a[4].push(q[6]);}
 var pr=[pos(l),scl(l),TR(l).property("ADBE Rotate X"),TR(l).property("ADBE Rotate Y"),rot(l)];
 for(j=0;j<5;j++){pr[j].setValuesAtTimes(t,a[j]);for(i=1;i<=t.length;i++){if(!j)pr[j].setSpatialTangentsAtKey(i,[0,0,0],[0,0,0]);pr[j].setInterpolationTypeAtKey(i,L);}}
 span(l,19/FPS);var big=l;
 var ST=[["step1",.05],["step2",.2],["step3",.4],["step4",.6],["step5",.8],["butter",.95]],inv=function(y){var z=Math.pow(y/(1-y),1/2.65);return 2.22+.7*z/(1+z);};
 big.outPoint=sn(inv(.05));for(i=0;i<6;i++){l=c.layers.add(M[ST[i][0]]);l.name="Big envelope colour "+(i+1)+(i==5?" - butter":"");l.threeDLayer=true;l.motionBlur=true;l.setParentWithJump(big);pos(l).setValue([0,0,0]);span(l,inv(ST[i][1]),i<5?inv(ST[i+1][1]):0);}
 // same lens as the film
 var cam=c.layers.addCamera("Camera",[960,540]);cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(2540.5);TR(cam).property("ADBE Anchor Point").setValue([960,540,0]);pos(cam).setValue([960,540,-2540.5]);
 var e=c.layers.addLight("Environment light - studio",[960,540]);e.lightType=LightType.ENVIRONMENT;e.lightSource=room;room.enabled=false;
 var o=e.property("ADBE Light Options Group");o.property("ADBE Light Intensity").setValue(LIGHT.power);o.property("ADBE Casts Shadows").setValue(LIGHT.shadow?1:0);if(LIGHT.shadow){o.property("ADBE Light Shadow Darkness").setValue(LIGHT.shadow);}
 return c;
}
function sceneInbox(){
 var c=comp("01 Inbox",FO.scenes),l,s,i;
 solid(c,"Cream background","cream");
 var cam=nul(c,"CAM - zoom to the toggle",TX,TY,TX,TY);
 K(scl(cam),[[2.6,[100,100]],[3.46,[103.5,103.5]],[4.26,[145.5,145.5],"E"]]);K(pos(cam),[[3.46,[TX,TY]],[4.26,[TX+158,TY-150],"E"]]);
 var ex=nul(c,"Text exit",0,0);par(ex,cam,0,0);K(pos(ex),[[2.16,[0,0]],[2.86,[-1150,0],"E"]]);
 var T=[["Time","8:58 AM",150,318,46,"s","tomato",-.02,"start"],["Monday","Monday",138,530,212,"b","ink",-.065,"monday",.84],["again.","again.",138,735,212,"b","ink",-.065,"again",1.02]];
 for(i=0;i<3;i++){var q=T[i];l=txt(c,q[0],q[1],q[2],q[3],q[4],q[5],q[6],"l",q[7],q[8]);var x=pos(l).value[0];par(l,ex,x,q[3]);if(q[9])words(l,q[9],.032,q[4]);else K(opa(l),[[.84,0],[1,100]]);span(l,.8,2.95);}
 var wn=nul(c,"WINDOW - rise",960,540,960,540);par(wn,cam);SPR(pos(wn),[[2.3,[960,1600]],[3.15,[960,540]]]);SPR(scl(wn),[[2.3,[90,90]],[3.15,[100,100]]]);
 l=use(c,appWindow());par(l,wn,960,540);span(l,2.3);
 l=pic(c,F.glow,"Soft floor shadow",1405,815,82,17.6);tint(l,"7a3a18");par(l,cam);K(opa(l),[[.8,0],[1.25,26],[2.15,26],[2.45,0]]);span(l,.8,2.46);
 l=c.layers.add(live3D());l.name="3D envelopes (live 3D)";l.motionBlur=false;
 var mb=l.property("ADBE Effect Parade").addProperty("CC Force Motion Blur"); // 3D models have no motion blur of their own
 mb.property(1).setValue(12);try{mb.property(3).setValue(274);mb.property(4).setValue(-137);}catch(e){log("shutter "+e);}par(l,cam,960,540);span(l,19/FPS);
 // badge follows the corner of the 3D envelope, one key per frame
 var b=nul(c,"BADGE path (baked from 3D)",960,540);par(b,cam);var ts=[],pv=[],sv=[];
 for(i=0;i<D.badge.length;i++){ts.push(i/FPS);pv.push([D.badge[i][0],D.badge[i][1]]);sv.push([D.badge[i][2],D.badge[i][2]]);}
 pos(b).setValuesAtTimes(ts,pv);scl(b).setValuesAtTimes(ts,sv);
 for(i=1;i<=ts.length;i++){pos(b).setSpatialTangentsAtKey(i,[0,0,0],[0,0,0]);pos(b).setInterpolationTypeAtKey(i,KeyframeInterpolationType.LINEAR);scl(b).setInterpolationTypeAtKey(i,KeyframeInterpolationType.LINEAR);}
 s=shp(c,"Badge",0,0);ell(s,"Circle",200,200,{fill:"tomato"});par(s,b,0,0);shadow(s,"7a1c0a",.35,10,46);
 l=txt(c,"Badge number","247",0,29.5,82,"b","ffffff","c",-.05,"num");x=pos(l).value[0];par(l,b,x,29.5);
 slider(l,"Unread",0);K(sl(l,"Unread"),[[.02,0],[.86,247,"O"]]);l.property("ADBE Text Properties").property("ADBE Text Document").expression="String(Math.round(effect('Unread')(1).valueAtTime(Math.floor(Math.round(time*60)/2+.001)/30)))";
 s=shp(c,"Cursor",0,0);
 pth(s,"Arrow",[[0,0],[7,98],[13,99],[35,77],[57,119],[78,108],[54,66],[84,63],[85,57]],[[0,0],[0,0],[-3.33,2.67],[0,0],[0,0],[0,0],[0,0],[0,0],[2.67,3.33]],[[0,0],[.67,3.33],[0,0],[0,0],[0,0],[0,0],[0,0],[3.33,-.67],[0,0]],true,{fill:"ink"});
 pth(s,"Outline",[[0,0],[7,98],[13,99],[35,77],[57,119],[78,108],[54,66],[84,63],[85,57]],null,null,true,{stroke:"ffffff",w:9});
 shadow(s,"1c1714",.27,9,40);par(s,cam);
 K(pos(s),[[2.72,[1500,1240]],[3.27,[720,842],"E"],[3.5,[720,842]],[4.2,[1364,812],"E"]]);ARC(pos(s),40);
 K(scl(s),[[3.29,[72,72]],[3.36,[63,63]],[3.38,[63,63]],[3.47,[72,72]],[4.25,[72,72]],[4.32,[63,63]],[4.34,[63,63]],[4.44,[72,72]]]);
 K(rot(s),[[3.5,-2.9],[4.2,-8.6,"E"]]);K(opa(s),[[4.4,100],[4.52,0]]);span(s,2.72,4.53);
 return c;
}
function pill(i,str,w){
 var c=comp("Pill - "+str,FO.parts,700,240),t=[5.04,5.28,5.52][i],s,x0=350-w/2;
 s=shp(c,"Pill",350,120);rect(s,"Pill",w,112,56,{fill:"paper"});shadow(s,"000000",.3,18,78);
 s=shp(c,"Tick circle",x0+56,120);ell(s,"Circle",66,66,{fill:"go"});
 s=shp(c,"Tick",x0+56,121);pth(s,"Tick",[[-15.9,.7],[-5,12],[17.5,-12.1]],null,null,false,{stroke:"ffffff",w:7.8});
 vec(s,"Tick").addProperty("ADBE Vector Filter - Trim");K(vec(s,"Tick").property("ADBE Vector Filter - Trim").property("ADBE Vector Trim End"),[[t+.1,0],[t+.34,100]]);span(s,t+.1);
 txt(c,"Label",str,x0+106,136,46,"s","ink","l",-.035,"j"+i);
 return c;
}
function sceneHelper(){
 var c=comp("02 Helper and countdown",FO.scenes),l,s,i,g=D.geo,k=g.kz;
 for(i=0;i<3;i++){var a=4.4+i*.05,b=4.97+i*.035;s=shp(c,"Green flood "+(i+1),960,540);rect(s,"Flood",TW*k,TH*k,1500,{fill:["go","12704f","green"][i]});
  K(rSize(s,"Flood"),[[a,[TW*k,TH*k]],[b,[2900,2900],"E"]]);K(pos(s),[[a,g.flood],[b,[960,540],"E"]]);span(s,a);}
 l=pic(c,F.glow,"Background glow",960,540,191.4,140.6);tint(l,"1c7a58");K(opa(l),[[4.95,0],[5.4,75]]);span(l,4.95);
 var J=[["Thursday booked",432,330,-260,60,"pink",5.04,.24],["Invoice filed",1500,430,2180,180,"mint",5.28,.42],["Priya answered",520,800,-240,1180,"butter",5.52,.42]];
 for(i=0;i<3;i++){
  var q=J[i],t=q[6],n=nul(c,"JOB "+(i+1)+" - "+q[0],q[3],q[4]);
  K(pos(n),[[t-q[7],[q[3],q[4]]],[t+.02,[q[1],q[2]],"O"],[5.94,[q[1],q[2]]],[6.36,[960,540],"E"]]);
  pos(n).expression="if(time>=key(2).time)value;else{var d=length(key(1).value,key(2).value),e=clamp(length(value,key(1).value)/d,0,1);[value[0],value[1]-110*Math.sin(Math.PI*e)*(1-e)]}";
  K(scl(n),[[5.94,[100,100]],[6.36,[8,8],"E"]]);K(rot(n),[[5.94,0],[6.36,51.6,"E"]]);
  s=shp(c,"Mail "+(i+1),0,0);pth(s,"Flap",[[-49,-33],[-6,1],[6,1],[49,-33]],[[0,0],[0,0],[-4,2.67],[0,0]],[[0,0],[4,2.67],[0,0],[0,0]],false,{stroke:"ink",w:4.5,so:30});rect(s,"Paper",108,74,13,{fill:q[5]});
  par(s,n,0,0);K(scl(s),[[t-.03,[205.4,205.4]],[t+.05,[205.4,0],"I"]]);K(rot(s),[[t-q[7],28.6],[t+.02,0,"O"]]);span(s,t-q[7],t+.05);
  l=use(c,pill(i,q[0],g.jw[i]));par(l,n,0,0);K(scl(l),[[t+.05,[100,0]],[t+.13,[100,100],"O"]]);
  scl(l).expression="var u=clamp((time-inPoint)/.47,0,1),p=1-.2*Math.pow(1-u,4)*Math.cos(6.7*u);[value[0]*p,value[1]*p]";span(l,t+.05,6.36);
 }
 l=pic(c,F.mails,"247 emails (footage)",960,540,100,100);l.startTime=359/FPS;l.motionBlur=false;
 var gl=pic(c,F.glow,"Nilo glow",0,0,37,37);tint(gl,"butter");
 burst(c,"Wake-up burst",4.8,205);burst(c,"Zero burst",8.16,225);
 var N=nilo(c);par(gl,N.n,0,11);scl(gl).setValue([37,37]);K(opa(gl),[[4.8,0],[5.2,20],[6.46,20],[6.66,32],[8.11,32],[8.21,20]]);
 K(pos(N.n),[[4.42,g.knob],[5,[960,540],"E"]]);K(scl(N.n),[[4.42,[45*k,45*k]],[5,[158,158],"E"],[6,[158,158]],[6.5,[192,192],"E"]]);
 K(sl(N.n,"Look X"),[[4.74,0],[4.92,-1],[4.98,-1],[5.16,1],[5.22,1],[5.4,-1],[5.68,-1],[5.86,0]]);
 K(sl(N.n,"Look Y"),[[4.74,0],[4.92,-.7],[4.98,-.7],[5.16,-.37],[5.22,-.37],[5.4,.87],[5.68,.87],[5.86,0]]);
 K(sl(N.n,"Face"),[[4.8,0],[5,1,"O"],[6.12,1],[6.26,0]]);K(sl(N.n,"Blink"),[[4.98,0],[5.017,1],[5.034,1],[5.084,0]]);K(sl(N.n,"Smile"),[[5.6,0],[5.77,1,"H"]]);
 K(sl(N.n,"Shake"),[[6.46,0],[6.66,5],[8.11,5],[8.2,0]]);K(opa(N.shade),[[4.42,0],[5,100,"E"],[8.3,100],[8.6,0]]);
 mark(N.n,4.8,"bump");mark(N.n,5.04,"hop");mark(N.n,5.28,"hop");mark(N.n,5.52,"hop");mark(N.n,8.167,"pop");
 for(i=0;i<4;i++)span(N.all[i],4.4);span(gl,4.8);
 l=txt(c,"Unread number","247",956,578,158,"b","ink","c",-.055,"num4");slider(l,"Unread",247);K(sl(l,"Unread"),[[6.46,247],[8.16,0,"C"]]);
 l.property("ADBE Text Properties").property("ADBE Text Document").expression="String(Math.max(1,Math.ceil(effect('Unread')(1).valueAtTime(Math.floor(Math.round(time*60)/2+.001)/30))))";
 K(opa(l),[[6.2,0],[6.42,100]]);span(l,6.2,490/FPS);
 l=txt(c,"unread label","unread",960,636,38,"s","brown","c",-.02,"unread");K(opa(l),[[6.2,0],[6.42,100],[8,100],[8.14,0]]);span(l,6.2,8.15);
 return c;
}
function sceneZero(){
 var c=comp("03 Inbox zero",FO.scenes),g=D.geo,l,s,i,x;
 for(i=0;i<3;i++){var a=8.6+i*.035;s=shp(c,"Colour disc "+(i+1),960,540);ell(s,"Disc",384,384,{fill:["pink","cream","butter"][i]});K(eSize(s,"Disc"),[[a,[384,384]],[9.02+i*.03,[2480,2480],"E"]]);span(s,8.6);}
 var d=nul(c,"DIVE - through the o",g.zoX,g.zoY,g.zoX,g.zoY);slider(d,"Dive %",0);K(sl(d,"Dive %"),[[10.16,0],[10.84,100,"E"]]);K(pos(d),[[10.2,[g.zoX,g.zoY]],[10.62,[960,540]]]);
 scl(d).expression="var z=100*Math.pow(46,effect('Dive %')(1)/100);[z,z]";
 l=pic(c,F.planes,"Paper planes (footage)",960,540,100,100);l.startTime=526/FPS;par(l,d);opa(l).expression="ease(thisComp.layer('DIVE - through the o').transform.scale[0],300,900,100,0)";
 l=txt(c,"Inbox zer","Inbox zer",g.zx0,g.zBase,236,"b","ink","l",-.06,"inboxzer");par(l,d);words(l,8.72,.032,236);span(l,8.72);
 x=g.zx0+g.zPre+g.zr*2+26;s=shp(c,"Full stop",x,583.5);ell(s,"Dot",35.4,35.4,{fill:"tomato"});par(s,d);SPR(pos(s),[[9.12,[x,423.5]],[9.6,[x,583.5]]]);span(s,9.12);
 l=txt(c,"Second line","And it's only 9:01.",960,g.zBase+124,58,"s","brown","c",-.035,"end");x=pos(l).value[0];par(l,d);SPR(pos(l),[[9.24,[x,g.zBase+174]],[9.8,[x,g.zBase+124]]]);K(opa(l),[[9.24,0],[9.4,100]]);span(l,9.24);
 s=shp(c,"Window into the logo scene",g.zoX,g.zoY);ell(s,"Hole",101.5,101.5,{fill:"tomato"});par(s,d);K(opa(s),[[10.12,0],[10.3,100]]);span(s,10.12);
 s=shp(c,"Zero that becomes the o",960,540);ell(s,"Ring",70,94,{stroke:"ink",w:22});par(s,d);
 var t1=490/FPS;SPR(eSize(s,"Ring"),[[t1,[70,94]],[8.58,[93.8,126]],[8.6,[93.8,126]],[9.08,[101.5,101.5],"E"]]);
 var sw=vec(s,"Ring").property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Width");SPR(sw,[[t1,22],[8.58,29.5],[8.6,29.5],[9.08,g.zLine,"E"]]);
 K(pos(s),[[t1,[960,521]],[8.46,[960,540]],[8.6,[960,540]],[9.08,[g.zoX,g.zoY],"E"]]);ARC(pos(s),120);span(s,t1);
 return c;
}
function sceneLogo(){
 var c=comp("04 Logo",FO.scenes),g=D.geo,l,x,i;
 l=solid(c,"Tomato background","tomato");span(l,652/FPS);
 l=pic(c,F.glow,"Warm glow",960,470,214.8,148.4);tint(l,"ff8a5c");K(opa(l),[[10.86,0],[11.4,50]]);span(l,10.86);
 l=txt(c,"Nil","Nil",g.nx0,g.nBase,350,"b","paper","l",-.055,"nil");words(l,10.98,.05,350);span(l,10.98);
 var N=nilo(c);sl(N.n,"Bounce %").setValue(9);opa(N.shade).setValue(75);
 SPR(sl(N.n,"Pop in %"),[[10.46,0],[11,100]]);K(scl(N.n),[[10.9,[150,150]],[11.36,[g.nr,g.nr],"E"]]);
 K(pos(N.n),[[10.46,[1100.8,538.6]],[10.62,[960,540],"O"],[10.9,[960,540]],[11.36,[g.noX,g.noY],"E"]]);ARC(pos(N.n),150);
 K(sl(N.n,"Face"),[[10.66,0],[10.82,1,"O"]]);K(sl(N.n,"Look X"),[[10.9,0],[11.13,.7],[11.36,0],[11.38,0],[11.5,-1],[11.72,-1],[11.84,0]]);
 K(sl(N.n,"Blink"),[[11.98,0],[12.034,1],[12.05,1],[12.11,0]]);mark(N.n,11.3,"hop");for(i=0;i<4;i++)span(N.all[i],10.46);
 l=txt(c,"Tagline","The inbox that empties itself.",960,772,60,"s","paper","c",-.035,"tag");x=pos(l).value[0];SPR(pos(l),[[11.24,[x,816]],[11.8,[x,772]]]);K(opa(l),[[11.24,0],[11.44,100]]);span(l,11.24);
 return c;
}
function errors(c){
 var bad=0,walk=function(g,l){for(var i=1;i<=g.numProperties;i++){var p=g.property(i);if(p.propertyType==PropertyType.PROPERTY){try{if(p.canSetExpression&&p.expression&&p.expressionError){bad++;log("EXPR "+c.name+" / "+l.name+" / "+p.name+": "+p.expressionError);}}catch(e){}}else walk(p,l);}};
 for(var i=1;i<=c.numLayers;i++)walk(c.layer(i),c.layer(i));return bad;
}
app.beginSuppressDialogs();
try{
 var own=app.project&&app.project.file&&app.project.file.fsName==new File(ROOT+"Nilo 3D.aep").fsName&&!app.project.dirty&&REBUILD;
 if(own)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
 else if(app.project&&(app.project.numItems>0||app.project.file))throw Error("A project is already open. Nothing was changed.");
 MINE=true;app.newProject();P=app.project;P.bitsPerChannel=16;P.expressionEngine="javascript-1.0";
 FO.scenes=P.items.addFolder("Scenes");FO.parts=P.items.addFolder("Parts");FO.foot=P.items.addFolder("Footage");FO.audio=P.items.addFolder("Audio");
 F.glow=foot("footage/glow.png");F.shade=foot("footage/nilo_shading.png");F.grain=foot("footage/grain.png");
 F.mails=foot("footage/emails/emails_0359.png",true);F.planes=foot("footage/planes/planes_0526.png",true);
 log("seq "+F.mails.duration+" "+F.planes.duration);
 var S=[sceneInbox(),sceneHelper(),sceneZero(),sceneLogo()],T=[[0,5.1],[4.4,9.1],[490/FPS,10.92],[10.46,DUR]],M=comp("MAIN - Nilo",P.rootFolder),i,l;
 for(i=0;i<4;i++){l=M.layers.add(S[i]);l.name=S[i].name;span(l,T[i][0],T[i][1]);l.label=[14,9,2,1][i];}
 l=M.layers.add(F.grain);l.name="Film grain";opa(l).setValue(45);l.locked=true;
 var A=["mix","music","fx"];for(i=0;i<3;i++){l=M.layers.add(foot("audio/nilo_"+A[i]+".wav"));l.name=["Sound - full mix","Music only (muted)","Effects only (muted)"][i];l.audioEnabled=i===0;l.moveToEnd();}
 var n=0;for(i=1;i<=P.numItems;i++)if(P.item(i) instanceof CompItem)n+=errors(P.item(i));
 log("expression errors "+n);M.openInViewer();log("BUILD-OK");
}catch(e){log("BUILD-FAILED line "+e.line+": "+e.toString());}
try{if(P&&MINE){if(KEEPLOG||!/errors 0 \| BUILD-OK$/.test(LOG.join(" | "))){var f=P.items.addFolder("build log");f.comment="NILOLOG["+LOG.join(" | ")+"]";}P.save(new File(ROOT+"Nilo 3D.aep"));}}catch(e2){}
app.endSuppressDialogs(false);if(MINE&&QUIT)app.quit();
})();
