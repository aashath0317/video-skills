// Google Translate film with real 3D: every object is a GLB model lit by one environment light. Words are live. No picture sequences.
var F=1.5; // the "edit here" card comps are built 1.5 times larger, so text stays sharp when a card comes closer
var EX="function E(t,a,b){var x=Math.max(0,Math.min(1,(t-a)/(b-a)));var p=Math.pow(x,2.65);return p/(p+Math.pow(1-x,2.65));}function C(x){return Math.max(0,Math.min(1,x));}";
function fx(l){return l.property("ADBE Effect Parade");}
// text measured in the film (D.ft): same font, size, colour, width and place
function TX(c,id,name,k){
 var o=D.ft[id];if(!o)throw Error("No card text "+id);k=k||F;
 var l=c.layers.addText(o.str);l.name=name||o.str;var p=l.property("ADBE Text Properties").property("ADBE Text Document"),d=p.value;
 d.resetCharStyle();d.font=o.ps;d.fontSize=o.size*k;d.applyFill=true;d.applyStroke=false;d.fillColor=col(o.col);d.tracking=Math.round(o.ls*1000);
 if(!/^Inter/.test(o.ps)){try{d.autoKernType=AutoKernType.NO_AUTO_KERN;}catch(e){}}
 d.justification=o.al=="center"?ParagraphJustification.CENTER_JUSTIFY:(o.al=="right"?ParagraphJustification.RIGHT_JUSTIFY:ParagraphJustification.LEFT_JUSTIFY);p.setValue(d);
 if(p.value.font!=o.ps)log("FONT MISSING "+o.ps+", got "+p.value.font);
 anc(l).setValue([0,0]);var want=(o.ink.r-o.ink.l)*k,r=l.sourceRectAtTime(0,false);
 if(o.str.length>1){d=p.value;d.tracking=Math.round(o.ls*1000+(want-r.width)/(o.str.length-1)/(o.size*k)*1000);p.setValue(d);r=l.sourceRectAtTime(0,false);}
 if(Math.abs(r.width-want)>5*k)log("WIDTH "+id+" "+Math.round(r.width)+" vs "+Math.round(want));
 var X=(o.al=="center"?o.x-o.ink.w/2:(o.al=="right"?o.x-o.ink.w:o.x))*k+o.ink.l*k-r.left;pos(l).setValue([X,o.y*k]);return l;
}
// one text animator driven by an expression; textIndex counts letters from 1
function anim(l,name,set,ex){var an=l.property("ADBE Text Properties").property("ADBE Text Animators"),a=an.addProperty("ADBE Text Animator");a.name=name;set(an.property(name).property("ADBE Text Animator Properties"));an.property(name).property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector");an.property(name).property("ADBE Text Selectors").property(1).property("ADBE Text Expressible Amount").expression=ex;}
function rise(px){return function(q){q.addProperty("ADBE Text Position 3D").setValue([0,px,0]);};}
function hide(q){q.addProperty("ADBE Text Opacity").setValue(0);}
function bx(c,name,x,y,w,h,r,colour){var l=shp(c,name,x*F,y*F);rect(l,"Box",w*F,h*F,r*F,{fill:colour});return l;} // x,y is the centre
// ---------- card faces: open these comps to change the words ----------
function card(name,w,h){return comp(name,FO.scenes,Math.round(w*F),Math.round(h*F));}
function faceBox(){
 var c=card("EDIT Text box",1240,520),i,l,t="var t0=effect('Typing start (s)')(1),n=C((time-t0)/effect('Typing length (s)')(1))*text.sourceText.length;";
 bx(c,"Line under languages",620,119,1144,2,0,"#dfe4ec");bx(c,"English underline",D.tab[0]+D.tab[1]/2,115,D.tab[1],6,3,"#0b57d0");
 for(i=0;i<4;i++)TX(c,"tab"+i);
 l=TX(c,"typed","Typed question");slider(l,"Typing start (s)",3.5);slider(l,"Typing length (s)",1.32);
 var k=EX+t+"var i=textIndex-1,k=i<=Math.floor(n)?Math.max(0,Math.min(1,(n-i)*.8+.2)):0;";
 anim(l,"Letters drop in",rise(-46*F),k+"100*(1-k)*(1-k)");anim(l,"Letters appear",hide,k+"100*(1-k)");
 l=bx(c,"Cursor",3,240,6,96,0,"#0b57d0");pos(l).expression=EX+"var A=["+D.caret.join(",")+"];var n=C((time-3.5)/1.32)*27;[(A[Math.min(26,Math.floor(n))]+3)*"+F+",value[1]]";
 opa(l).expression="(time%.9<.55||(time<4.9&&time>3.4))?100:0";
 l=shp(c,"Microphone icon",0,0);rect(l,"Capsule",24*F,44*F,24*F,{fill:"#5f6368"});gpos(l,"Capsule").setValue([86*F,420*F]);
 var s=22*F,q=s*.5523;pth(l,"Cup",[[64*F,428*F],[86*F,450*F],[108*F,428*F]],[[0,0],[-q,0],[0,q]],[[0,q],[q,0],[0,0]],false,{stroke:"#5f6368",w:5*F});pth(l,"Stem",[[86*F,450*F],[86*F,464*F]],null,null,false,{stroke:"#5f6368",w:5*F});
 l=TX(c,"count","Letter count (automatic)");l.property("ADBE Text Properties").property("ADBE Text Document").expression=EX+"String(Math.min(27,Math.floor(C((time-3.5)/1.32)*27)))";
 return c;
}
function faceAnswer(){
 var c=card("EDIT Answer card",1240,470),l,k,s;
 TX(c,"jaLabel");bx(c,"Japanese underline",146,109,172,6,3,"#ffffff");
 l=TX(c,"ja","Japanese answer");k=EX+"var n=C((time-5.62)/.62)*text.sourceText.length,k=C(n-(textIndex-1)),e=1-Math.pow(1-k,3);100*(1-e)";
 anim(l,"Letters rise",rise(70*F),k);anim(l,"Letters appear",hide,k);
 l=TX(c,"romaji","How it sounds");K(opa(l),[[6.05,0],[6.45,100,"L"]]);
 l=shp(c,"Speaker button",1140*F,382*F);s=F;pth(l,"Wave",[[6*s+15*s*.6967,-15*s*.7174],[21*s,0],[6*s+15*s*.6967,15*s*.7174]],[[0,0],[0,-5.6*s],[0,0]],[[3.4*s,3.6*s],[0,5.6*s],[0,0]],false,{stroke:"#1a62ee",w:5*s});
 pth(l,"Speaker",[[-22*s,-9*s],[-11*s,-9*s],[4*s,-22*s],[4*s,22*s],[-11*s,9*s],[-22*s,9*s]],null,null,true,{fill:"#1a62ee"});ell(l,"Disc",96*s,96*s,{fill:"white"});K(scl(l),[[6.35,[0,0]],[6.7,[100,100],"L"]]);
 return c;
}
function faceReply(){
 var c=card("EDIT Reply bubble",1080,340),i,l,G=["#4285f4","#ea4335","#fbbc04"];
 for(i=0;i<3;i++){l=shp(c,"Waiting dot "+(i+1),(450+i*90)*F,170*F);ell(l,"Dot",44*F,44*F,{fill:G[i]});pos(l).expression="var d=Math.floor(time*9);value+[0,-"+(16*F)+"*Math.max(0,Math.sin(d/9*7-"+(i*.9)+"))]";span(l,0,9.93);}
 l=TX(c,"rja","Japanese reply");var u="var k=Math.max(0,Math.min(1,(time-9.93)/.34)),u=1-Math.pow(1-k,3);";pos(l).expression=u+"value+[0,"+(36*F)+"*(1-u)]";opa(l).expression=u+"100*u";
 l=TX(c,"ren","English reply");anim(l,"Letters appear",hide,"var e=Math.max(0,Math.min(1,(time-10.27)/.5));textIndex<=Math.round(e*text.sourceText.length)?0:100");
 return c;
}
function facePhone(){
 var c=card("EDIT Phone screen",480,980),l,i,B=[[56,250,1,1],[424,250,-1,1],[56,650,1,-1],[424,650,-1,-1]];
 for(i=0;i<4;i++){l=shp(c,"Corner "+(i+1),B[i][0]*F,B[i][1]*F);pth(l,"Corner",[[0,B[i][3]*62*F],[0,0],[B[i][2]*62*F,0]],null,null,false,{stroke:"white",w:9*F});}
 bx(c,"Label",240,130,316,68,34,"white");TX(c,"phT","Languages");
 l=shp(c,"Shutter button",240*F,836*F);ell(l,"Ring",84*F,84*F,{stroke:"#17181c",w:5*F});ell(l,"Disc",104*F,104*F,{fill:"white"});
 return c;
}
function faceOne(name,id,w,h){var c=card(name,w,h);TX(c,id);return c;}
// ---------- backgrounds ----------
function pattern(name,dir){
 var c=comp(name,FO.parts),r,k,l,p,d,g;
 for(r=-4;r<4;r++)for(k=0;k<7;k++){g=D.GL.charAt((((k*5+r*7)%12)+12)%12);l=c.layers.addText(g);l.name=g+"  row "+(r+5)+" column "+(k+1);p=l.property("ADBE Text Properties").property("ADBE Text Document");d=p.value;d.resetCharStyle();d.font="NotoSansJP-Bold";d.fontSize=250;d.applyFill=true;d.applyStroke=false;d.fillColor=[1,1,1];d.tracking=0;d.justification=ParagraphJustification.CENTER_JUSTIFY;p.setValue(d);
  anc(l).setValue([0,-95]);l.motionBlur=false;
  pos(l).expression="var x=(("+(k*360+(Math.abs(r%2)*180))+"+time*"+(78*dir)+")%2520+2520)%2520-300;[x,"+(r*330+120)+"+time*34]";rot(l).expression="(.28*Math.sin(time*.9+"+(k+r*2)+")-.12)*57.2958";}
 return c;
}
function ground(name,base,letters,alpha,pat,extra){var c=comp(name,FO.scenes),l;solid(c,"Colour",base);l=c.layers.add(pat);l.name="Letters from many languages";l.motionBlur=false;tint(l,letters);opa(l).setValue(alpha*100);if(extra){extra(c);}return c;}
function matte(M,l,m){m.moveBefore(l);l.setTrackMatte(m,TrackMatteType.ALPHA);return l;}
function irisIn(M,g,name,x,y,a,b,to){var l=use(M,g,name),m;l.collapseTransformation=false;l.motionBlur=false;m=shp(M,name+" - opening circle",x,y);ell(m,"Circle",10,10,{fill:"white"});K(eSize(m,"Circle"),[[a,[0,0]],[b,[2660,2660],"E"]]);matte(M,l,m);span(l,a,to);span(m,a,to);m.label=11;return l;}
function waveIn(M,g,name,dir,a,b,to){var l=use(M,g,name),m;l.collapseTransformation=false;l.motionBlur=false;m=shp(M,name+" - wave edge",0,0);
 // quadratic curve from the film written as a cubic
 if(dir>0){pth(m,"Wave",[[-20,3000],[-20,260],[1940,260],[1940,3000]],[[0,0],[0,0],[-653.3,-346.7],[0,0]],[[0,0],[653.3,-346.7],[0,0],[0,0]],true,{fill:"white"});K(pos(m),[[a,[0,1080]],[b,[0,-420],"E"]]);}
 else{pth(m,"Wave",[[-20,-3000],[-20,-260],[1940,-260],[1940,-3000]],[[0,0],[0,0],[-653.3,346.7],[0,0]],[[0,0],[653.3,346.7],[0,0],[0,0]],true,{fill:"white"});K(pos(m),[[a,[0,0]],[b,[0,1500],"E"]]);}
 matte(M,l,m);span(l,a,to);span(m,a,to);m.label=11;return l;}
// ---------- end ----------
function burst(){
 var c=comp("Letter burst",FO.scenes),i,b,l,p,d;
 for(i=0;i<D.burst.length;i++){b=D.burst[i];l=c.layers.addText(b.g);l.name=b.g+" "+(i+1);p=l.property("ADBE Text Properties").property("ADBE Text Document");d=p.value;d.resetCharStyle();d.font="NotoSansJP-Bold";d.fontSize=b.z;d.applyFill=true;d.applyStroke=false;d.fillColor=col(b.c);d.tracking=0;d.justification=ParagraphJustification.CENTER_JUSTIFY;p.setValue(d);anc(l).setValue([0,-.38*b.z]);l.motionBlur=true;
  var h="var d=time-17.06,q=1-Math.pow(1-Math.max(0,Math.min(1,d/"+b.d+")),4),R="+b.r+"*q*(1+.05*d),x=960+R*"+(Math.cos(b.a)*1.15)+",y=500+R*"+(Math.sin(b.a)*.78)+"+"+b.v+"*d*d;";
  pos(l).expression=h+"[x,y]";rot(l).expression="("+b.s+"*(time-17.06)+"+i+")*57.2958";opa(l).expression=h+"(Math.abs(x-960)<640&&Math.abs(y-540)<340&&d>.4)?0:100*Math.max(0,Math.min(1,d*6))";span(l,17.06);}
 return c;
}
// ---------- real 3D ----------
var SH="#08123c";
// a 3D null that carries one object's movement, copied from the film (one key per frame). Move its parent or offset it, not the keys.
function ctl3(c,name,rig){var A=D.rig[rig];if(!A)throw Error("No movement "+rig);var l=c.layers.addNull(DUR),t=[],v=[[],[],[],[],[]],i,q;l.name=name;l.source.name=name;l.source.parentFolder=FO.parts;l.label=11;l.threeDLayer=true;anc(l).setValue([0,0,0]);
 for(i=0;i<A.v.length;i++){q=A.v[i];t.push((A.first+i)/FPS);v[0].push([q[0],q[1],q[2]]);v[1].push([q[3],q[3],q[3]]);v[2].push(q[4]);v[3].push(q[5]);v[4].push(q[6]);}
 pos(l).setValuesAtTimes(t,v[0]);scl(l).setValuesAtTimes(t,v[1]);rx(l).setValuesAtTimes(t,v[2]);ry(l).setValuesAtTimes(t,v[3]);rot(l).setValuesAtTimes(t,v[4]);return l;}
function start(r){return D.rig[r].first/FPS;}
function stop(r){return (D.rig[r].first+D.rig[r].v.length)/FPS;}
// a model on its control. x right, y down, z away from the viewer
function put3(c,m,colour,name,p,x,y,z,rz,a,b){var l=glb(c,m,colour,name);l.setParentWithJump(p);setPose(l,{x:x||0,y:y||0,z:z||0,s:100,rz:rz||0});if(a!==undefined)span(l,a,b);return l;}
// size changes while the object turns into the next one
function grow(l,rig){var A=D.rig[rig],t=[],v=[],i,was="";for(i=0;i<A.s.length;i++){var k=A.s[i].join();if(k!=was||i==A.s.length-1||A.s[i+1].join()!=k){t.push((A.first+i)/FPS);v.push(A.s[i]);}was=k;}scl(l).setValuesAtTimes(t,v);return l;}
function dull(l){var g=l.property("ADBE Material Options Group");g.property("ADBE Accepts Lights").setValue(0);g.property("ADBE Casts Shadows").setValue(0);l.motionBlur=false;return l;}
// a card face (EDIT comp) as a live 3D layer in front of a model; back=true puts it on the back
function words3(c,face,name,p,z,a,b,back){var l=c.layers.add(face);l.name=name;l.threeDLayer=true;l.setParentWithJump(p);pos(l).setValue([0,0,back?z:-z]);scl(l).setValue([100/F,100/F,100/F]);if(back)ry(l).setValue(180);dull(l);if(a!==undefined)span(l,a,b);return l;}
function show(M,c,name,a,b,op){var l=place3d(M,c,name);shadow(l,SH,op,62,130);span(l,a,b);l.label=9;return l;}
function rodsOn(c,p,name,a,b){var g=c.layers.addNull(DUR),i;g.name=name;g.source.name=name;g.source.parentFolder=FO.parts;g.label=11;g.threeDLayer=true;anc(g).setValue([0,0,0]);g.setParentWithJump(p);pos(g).setValue([0,0,0]);
 for(i=-1;i<2;i+=2){put3(c,"rod","grey",name+" "+(i<0?"left":"right"),g,i*340,-988,14,0,a,b);put3(c,"bolt","grey",name+" bolt "+(i<0?"left":"right"),g,i*340,-238,0,0,a,b);}return g;}
function hangingSign(name,letters){var c=comp3d(name),p=ctl3(c,"Hanging sign - control","sign2"),a=start("sign2"),b=stop("sign2"),g;put3(c,"sign","yellow","Board",p,0,0,0,0,a,b);put3(c,letters,"ink","Raised letters",p,0,0,-40,0,a,b);g=rodsOn(c,p,"Rods",a,15.1);K(pos(g),[[14.5,[0,0,0]],[15.1,[0,-1700,0],"E"]]);return c;}
function glyph(ch,z,colour){var c=comp("EDIT Letter tile "+ch,FO.scenes,Math.round(z*F),Math.round(z*F)),l=c.layers.addText(ch),p=l.property("ADBE Text Properties").property("ADBE Text Document"),d=p.value,r;d.resetCharStyle();d.font="NotoSansJP-Bold";d.fontSize=z*.6*F;d.applyFill=true;d.applyStroke=false;d.fillColor=col(colour);d.tracking=0;d.justification=ParagraphJustification.CENTER_JUSTIFY;p.setValue(d);if(p.value.font!="NotoSansJP-Bold")log("FONT MISSING NotoSansJP-Bold");anc(l).setValue([0,0]);pos(l).setValue([z*F/2,z*F*.71]);return c;}
function BUILD(M){
 var A=pattern("Letters moving right",1),B=pattern("Letters moving left",-1),l,m,n,i,r,c,p,t,q;
 var blue=ground("Ground - blue","blue","#2a72f8",.62,A);
 l=use(M,blue,"Ground 1 - blue");l.collapseTransformation=false;l.motionBlur=false;span(l,0,3.6);
 irisIn(M,ground("Ground - light","mist","#d3e2fb",.8,B),"Ground 2 - light",960,540,2.92,3.56,7.6);
 irisIn(M,ground("Ground - night","navy","#12286a",.75,A,function(c){var w=solid(c,"Glow behind the microphone (soft mask)","#2f6bff"),k=w.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"),h=new Shape(),r=470,b=r*.5523;h.vertices=[[960,540-r],[960+r,540],[960,540+r],[960-r,540]];h.inTangents=[[-b,0],[0,-b],[b,0],[0,b]];h.outTangents=[[b,0],[0,b],[-b,0],[0,-b]];h.closed=true;k.property("ADBE Mask Shape").setValue(h);k.property("ADBE Mask Feather").setValue([860,860]);opa(w).setValue(50);}),"Ground 3 - night",960,540,6.86,7.44,9.6);
 waveIn(M,ground("Ground - sky","sky","#b6d4ff",.75,B),"Ground 4 - sky",1,8.82,9.5,11.7);
 waveIn(M,blue,"Ground 5 - blue",-1,10.94,11.62,17.5);
 // ---- small signs, start and end ----
 var S=[["Station",300,260,"white"],["North Exit",440,230,"coral"],["Ticket Counter",620,210,"green"],["Menu",500,220,"navy"]],J=[],E4=[];
 for(i=0;i<4;i++){J.push(faceOne("EDIT Sign "+S[i][0]+" - Japanese","j"+i,S[i][1],S[i][2]));E4.push(faceOne("EDIT Sign "+S[i][0]+" - English","e"+i,S[i][1],S[i][2]));}
 c=comp3d("3D Small signs, start");for(i=0;i<4;i++){q="A"+i;p=ctl3(c,S[i][0]+" - control",q);put3(c,"small"+(i+1),S[i][3],S[i][0]+" - board",p,0,0,0,0,start(q),stop(q));words3(c,J[i],S[i][0]+" - Japanese",p,24.5,start(q),stop(q));}
 show(M,c,"Small signs, start (GLB)",1.02,3.2,.2);
 // ---- letter tiles ----
 var GT=[["A","blue"],["\u6587","red"],["\u3042","yellow"],["\u042f","green"],["\u00e9","deep"],["\u99c5","coral"],["\u00f1","mint"]],C7=[],W2=[[3.2,7.16],[9.02,11.3]];
 for(i=0;i<7;i++)C7.push(glyph(GT[i][0],D.sat[i],GT[i][1]=="yellow"?"ink":"white"));
 for(r=0;r<2;r++){c=comp3d("3D Letter tiles "+(r+1));for(i=0;i<7;i++){q="S"+(r+1)+i;p=ctl3(c,"Tile "+GT[i][0]+" - control",q);l=put3(c,"tile",GT[i][1],"Tile "+GT[i][0],p,0,0,0,0,start(q),stop(q));n=D.sat[i]/1.7;scl(l).setValue([n,n,100]);words3(c,C7[i],"Letter "+GT[i][0],p,20.8,start(q),stop(q));}show(M,c,"Letter tiles "+(r+1)+" (GLB)",W2[r][0],W2[r][1],.2);}
 for(i=0;i<3;i++){l=shp(M,"Sound ring "+(i+1),960,540);ell(l,"Ring",10,10,{stroke:"#8fb6ff",w:5});var e="var e=(time*.8+"+(i/3)+")%1;";pos(l).expression="value+[12*Math.sin(time*.9),9*Math.sin(time*1.3)]";eSize(l,"Ring").expression=e+"[2*(220+640*e),2*(220+640*e)*.94]";opa(l).expression=e+"30*(1-e)*linear(time,7.12,7.5,0,1)*linear(time,8.7,9.05,1,0)";l.motionBlur=false;span(l,7.12,9.1);}
 // ---- question bubble ----
 c=comp3d("3D Question bubble");p=ctl3(c,"Question bubble - control","ask");put3(c,"question","blue","Bubble",p,0,0,0,0,start("ask"),stop("ask"));put3(c,"questiontail","blue","Bubble tail",p,-330,104,4,-51.9,start("ask"),stop("ask"));words3(c,faceOne("EDIT Question bubble","askT",900,250),"Words",p,26,start("ask"),stop("ask"));show(M,c,"Question bubble (GLB)",start("ask"),stop("ask"),.22);
 // ---- small signs that turn English: Japanese on the front, English on the back ----
 c=comp3d("3D Small signs, end");for(i=0;i<4;i++){q="G"+i;p=ctl3(c,S[i][0]+" - control",q);put3(c,"small"+(i+1),S[i][3],S[i][0]+" - board",p,0,0,0,0,start(q),stop(q));words3(c,J[i],S[i][0]+" - Japanese (front)",p,24.5,start(q),stop(q));words3(c,E4[i],S[i][0]+" - English (back)",p,24.5,start(q),stop(q),true);}
 show(M,c,"Small signs, end (GLB)",14.72,17.27,.2);
 show(M,hangingSign("3D Hanging sign, Japanese","jp"),"Hanging sign, Japanese (GLB)",11.12,14.5667,.3);
 // ---- the main object: six models, swapped while the object is seen edge-on ----
 c=comp3d("3D Main object");var NM=["exit sign","text box","answer card","microphone","reply bubble","phone"],MD=[["sign","yellow",84],["textbox","white",52],["answer","blue",52],["disc","blue",92],["bubble","white",52],["phone","ink",52]],H=[],BD=[],a,b;
 for(i=0;i<6;i++){q="h"+i;a=start(q);b=i<5?start("h"+(i+1)):stop(q);p=ctl3(c,"Main object "+(i+1)+" "+NM[i]+" - control",q);H.push(p);l=put3(c,MD[i][0],MD[i][1],"Main object "+(i+1)+" "+NM[i],p,0,0,0,0,a,b);grow(l,q);BD.push(l);}
 function front(l,k,off){pos(l).expression="[value[0],value[1],-("+(MD[k][2]/2)+"*thisComp.layer('"+BD[k].name+"').transform.scale[2]/100+("+off+"))]";return l;}
 front(put3(c,"jp","ink","Raised letters",H[0],0,0,-40,0,0,start("h1")),0,-2);p=ctl3(c,"Rods - control","rods");rodsOn(c,p,"Rods",0,3.2);
 front(words3(c,faceBox(),"Text box words",H[1],27,start("h1"),start("h2")),1,1);front(words3(c,faceAnswer(),"Answer words",H[2],27,start("h2"),start("h3")),2,1);front(words3(c,faceReply(),"Reply words",H[4],27,start("h4"),start("h5")),4,1);
 l=put3(c,"bubbletail","white","Reply bubble tail",H[4],330,158,4,-38.1,start("h4"),start("h5"));pos(l).expression="[value[0],170*thisComp.layer('"+BD[4].name+"').transform.scale[1]/100-12,value[2]]";
 // voice level drives the microphone and the bars
 n=nul(c,"Voice level",60,60);slider(n,"Level",0);var vt=[],vv=[];for(i=690;i<=915;i+=2){vt.push(i/100);vv.push(D.venv[i]);}sl(n,"Level").setValuesAtTimes(vt,vv);slider(n,"Bars out",0);SPR(sl(n,"Bars out"),[[7.12,0],[7.8,1],[8.62,1,"H"],[9.1,0,"E"]]);
 l=front(put3(c,"mic","white","Microphone",H[3],0,-6,-72,0,start("h3"),start("h4")),3,26);scl(l).setValue([128,128,128]);scl(l).expression="var s=128+5*thisComp.layer('Voice level').effect('Level')(1);[s,s,s]";
 p=ctl3(c,"Sound bars - control","bars");var BC=["blue","red","yellow","green"];
 for(i=0;i<44;i++){var x7=Math.sin((i*3)*127.1+3.7)*43758.545;x7=x7-Math.floor(x7);l=put3(c,"bar",BC[i%4],"Sound bar "+(i+1),p,0,0,0,0,7.12,9.1);
  var h="var V=thisComp.layer('Voice level'),v=V.effect('Level')(1).valueAtTime(time-"+(Math.min(i,44-i)*.013)+"),q=Math.sin(time*11+"+(i*2.6)+"),h=Math.max(0,(34+30*(.5+.5*Math.sin(time*7+"+(i*1.9)+"))+250*v*"+(.45+.55*x7)+"*(.6+.4*q*q))*V.effect('Bars out')(1)*.86),a="+(i/44*2*Math.PI)+"+time*.42;";
  pos(l).expression=h+"[(246+h/2)*Math.sin(a),-(246+h/2)*Math.cos(a),0]";scl(l).expression=h+"[100,Math.max(24,h)/90*100,100]";rot(l).expression="("+(i/44*360)+")+time*.42*57.2958";}
 show(M,c,"Main object (GLB)",0,14.5667,.27);
 // ---- through the phone the sign is English ----
 var en=hangingSign("3D Hanging sign, English","en"),lc=comp("Through the phone",FO.scenes);
 l=use(lc,ground("Ground - seen by the phone","#4c8dff","#6ba2ff",.7,A),"Lighter ground");l.collapseTransformation=false;l.motionBlur=false;l=use(lc,blue,"Blue ground");l.collapseTransformation=false;l.motionBlur=false;K(opa(l),[[14.08,0],[14.52,100,"S"]]);show(lc,en,"Hanging sign, English (GLB)",11.2,14.5667,.3);
 l=M.layers.add(lc);l.name="Through the phone: the sign in English";l.motionBlur=false;
 c=comp3d("3D Phone window");p=ctl3(c,"Phone - control","h5");var wc=card("Phone window shape",490,930);n=shp(wc,"Window",245*F,465*F);rect(n,"Window",490*F,930*F,56*F,{fill:"white"});words3(c,wc,"Window",p,27);m=place3d(M,c,"Phone window (matte)");matte(M,l,m);span(l,11.2,14.5667);span(m,11.2,14.5667);m.label=11;
 c=comp3d("3D Phone words");p=ctl3(c,"Phone - control","h5");words3(c,facePhone(),"Words and icons",p,29);l=place3d(M,c,"Phone words and icons");span(l,11.2,14.27);K(opa(l),[[13.9,100],[14.25,0,"S"]]);
 show(M,en,"Exit sign (GLB)",14.5667,17.27,.3);
 // ---- title ----
 n=nul(M,"Title control",960,600);K(scl(n),[[16.84,[100,100]],[17.2,[0,0],"E"]]);K(rot(n),[[16.84,0],[17.2,-28.65,"E"]]);
 t=[["t1","Title - Understand",15.3],["t2","Title - your",16.05],["t3","Title - world.",16.4]];for(i=0;i<3;i++){l=T(M,t[i][0],t[i][1],-960,-600);words(l,t[i][2],.03,158);l.setParentWithJump(n);span(l,15.2,17.25);}
 // ---- end card ----
 irisIn(M,ground("Ground - white","white","#e9f0fd",.9,A),"Ground 6 - white",960,520,16.93,17.42,DUR);
 l=use(M,burst(),"Letter burst");l.collapseTransformation=true;span(l,17.06);
 n=nul(M,"Logo control",960,392);SPR(scl(n),[[17.12,[0,0]],[17.9,[100,100]]]);SPR(rot(n),[[17.12,-40.1],[17.9,0]]);pos(n).expression="value+[0,8*Math.sin(time*2.2)]";
 var lf=item("ae/art/google-translate-logo.pdf"),ls=38000/lf.width;l=M.layers.add(lf);l.name="Google Translate logo (vector)";l.motionBlur=true;l.collapseTransformation=true;l.setParentWithJump(n);pos(l).setValue([0,0]);scl(l).setValue([ls,ls]);scl(l).expression="value*(1+.012*Math.sin(time*2.6))";span(l,17.12);
 l=T(M,"name","Name");words(l,17.5,.026,128);span(l,17.5);
 n=nul(M,"Address control",960,796);SPR(scl(n),[[18.05,[0,0]],[18.7,[100,100]]]);l=shp(M,"Address button",0,0);rect(l,"Button",560,92,46,{fill:"#0b57d0"});l.setParentWithJump(n);pos(l).setValue([0,0]);span(l,18.05);
 l=T(M,"url","Address");var pv=pos(l).value;l.setParentWithJump(n);pos(l).setValue([pv[0],pv[1]]);span(l,18.05);
 var mk=[[0,"New city. New language."],[3,"Type"],[5.2,"Read"],[7,"Say it"],[9.1,"Hear the answer"],[11.2,"Point your camera"],[14.55,"Understand your world"],[17.1,"End card"]];for(i=0;i<mk.length;i++)M.markerProperty.setValueAtTime(mk[i][0],new MarkerValue(mk[i][1]));
}
