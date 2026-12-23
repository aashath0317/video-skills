// Google Translate, flat 2D vector version: every object is a shape layer, every word is a text layer. No footage, no 3D.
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
// ---------- flat objects ----------
var SH="#08123c";
function kid(l,p,x,y,s){l.setParentWithJump(p);pos(l).setValue([x||0,y||0]);if(s!==undefined)scl(l).setValue([s,s]);return l;}
function soft(l,op,dist,blur){shadow(l,SH,op,dist,blur);return l;}
function plate(c,name,p,w,h,r,fill){var l=shp(c,name,0,0);rect(l,"Shape",w,h,r,{fill:fill});kid(l,p,0,0);return l;}
function onto(c,face,p,name,a,b){var l=c.layers.add(face);l.name=name;l.collapseTransformation=true;l.motionBlur=true;kid(l,p,0,0,100/F);if(a!==undefined)span(l,a,b);return l;}
function rsz(l){return rSize(l,"Shape");}
function rnd2(l){return vec(l,"Shape").property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Roundness");}
// one word in the middle of a comp
function word(c,str,font,size,colour,name){var l=c.layers.addText(str),p=l.property("ADBE Text Properties").property("ADBE Text Document"),d=p.value,r;d.resetCharStyle();d.font=font;d.fontSize=size;d.applyFill=true;d.applyStroke=false;d.fillColor=col(colour);d.tracking=font=="Inter18pt-Bold"?-30:0;d.justification=ParagraphJustification.LEFT_JUSTIFY;p.setValue(d);if(p.value.font!=font)log("FONT MISSING "+font);l.name=name||str;r=l.sourceRectAtTime(0,false);anc(l).setValue([r.left+r.width/2,r.top+r.height/2]);pos(l).setValue([c.width/2,c.height/2]);return l;}
function signFace(name,str,font,size){var c=card(name,980,440);word(c,str,font,size*F,"ink",str);return c;}
var SWING="var u=time-T0;-AMT*(6.5*Math.exp(-.55*u)+1.6)*Math.sin(u*3.1+.6)";
// a hanging sign: swings from a pivot above the frame. Returns its controls.
function hanging(c,name,x,y,t0,k){
 var g={},i,l;g.pivot=nul(c,name+" - swing",x,y-760);slider(g.pivot,"Swing amount",k);rot(g.pivot).expression=SWING.replace("T0",t0).replace("AMT","effect('Swing amount')(1)");
 g.ctl=nul(c,name+" - control",0,0);kid(g.ctl,g.pivot,0,760);
 g.rods=nul(c,name+" - rods",0,0);kid(g.rods,g.ctl,0,0);
 for(i=-1;i<2;i+=2){l=shp(c,name+" - rod "+(i<0?"left":"right"),0,0);ell(l,"Bolt",62,62,{fill:"#c9ccd4"});gpos(l,"Bolt").setValue([0,-238]);rect(l,"Rod",22,1500,22,{fill:"#dfe3ec"});gpos(l,"Rod").setValue([0,-988]);kid(l,g.rods,i*340,0);g["r"+i]=l;}
 g.flip=nul(c,name+" - flip",0,0);kid(g.flip,g.ctl,0,0);g.plate=soft(plate(c,name+" - board",g.flip,980,440,40,"yellow"),.3,46,110);return g;
}
// a small sign: control (keys) > float (gentle movement, flip) > board and words
function small(c,name,i,w,h,fill,jp,en){var g={};g.ctl=nul(c,name+" - control",960,530);g.flt=nul(c,name+" - float",0,0);kid(g.flt,g.ctl,0,0);
 pos(g.flt).expression="[14*Math.sin(time*1.5+"+(i*2)+"),16*Math.sin(time*1.9+"+(i*1.7)+")]";rot(g.flt).expression="5*Math.sin(time*1.3+"+i+")";
 g.board=soft(plate(c,name+" - board",g.flt,w,h,34,fill),.22,30,70);g.jp=onto(c,jp,g.flt,name+" - Japanese");if(en)g.en=onto(c,en,g.flt,name+" - English");return g;}
function letterTile(i,glyph,colour,z){var c=comp("EDIT Letter tile "+glyph,FO.scenes,Math.round(z+20),Math.round(z+20)),l=shp(c,"Tile",(z+20)/2,(z+20)/2);rect(l,"Shape",z,z,z*.2,{fill:colour});word(c,glyph,"NotoSansJP-Bold",z*.6,colour=="#fbbc04"?"ink":"white",glyph);return c;}
function BUILD(M){
 var A=pattern("Letters moving right",1),B=pattern("Letters moving left",-1),l,n,i,g,t,m;
 var blue=ground("Ground - blue","blue","#2a72f8",.62,A);
 l=use(M,blue,"Ground 1 - blue");l.collapseTransformation=false;l.motionBlur=false;span(l,0,3.6);
 irisIn(M,ground("Ground - light","mist","#d3e2fb",.8,B),"Ground 2 - light",960,540,2.92,3.56,7.6);
 irisIn(M,ground("Ground - night","navy","#12286a",.75,A,function(c){var w=solid(c,"Glow behind the microphone (soft mask)","#2f6bff"),k=w.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"),h=new Shape(),r=470,b=r*.5523;h.vertices=[[960,540-r],[960+r,540],[960,540+r],[960-r,540]];h.inTangents=[[-b,0],[0,-b],[b,0],[0,b]];h.outTangents=[[b,0],[0,b],[-b,0],[0,-b]];h.closed=true;k.property("ADBE Mask Shape").setValue(h);k.property("ADBE Mask Feather").setValue([860,860]);opa(w).setValue(50);}),"Ground 3 - night",960,540,6.86,7.44,9.6);
 waveIn(M,ground("Ground - sky","sky","#b6d4ff",.75,B),"Ground 4 - sky",1,8.82,9.5,11.7);
 waveIn(M,blue,"Ground 5 - blue",-1,10.94,11.62,17.5);
 // ---- small signs ----
 var S=[["Station",300,260,"white",330,232,-9],["North Exit",440,230,"#ff6a55",1590,250,8],["Ticket Counter",620,210,"#22a565",400,858,6],["Menu",500,220,"#0f2a78",1545,846,-7]],J=[],E4=[],q,b0;
 for(i=0;i<4;i++){q=S[i];J.push(faceOne("EDIT Sign "+q[0]+" - Japanese","j"+i,q[1],q[2]));E4.push(faceOne("EDIT Sign "+q[0]+" - English","e"+i,q[1],q[2]));
  g=small(M,"Small sign "+(i+1),i,q[1],q[2],q[3],J[i]);b0=1.02+i*.13;SPR(pos(g.ctl),[[b0,[960,530]],[b0+.85,[q[4],q[5]]],[2.66,[q[4],q[5]],"H"],[3.2,[960+(q[4]-960)*2.5,540+(q[5]-540)*2.5],"E"]]);SPR(scl(g.ctl),[[b0,[0,0]],[b0+.85,[92,92]]]);SPR(rot(g.ctl),[[b0,q[6]-70],[b0+.85,q[6]],[2.66,q[6],"H"],[3.2,q[6]+(i%2?60:-60),"E"]]);span(g.board,b0,3.25);span(g.jp,b0,3.25);}
 // ---- first exit sign ----
 var JF=signFace("EDIT Exit sign - Japanese","\u51fa\u53e3","DelaGothicOne-Regular",360),EF=signFace("EDIT Exit sign - English","Exit","Inter18pt-Bold",330);
 g=hanging(M,"Exit sign",960,530,0,1);onto(M,JF,g.flip,"Exit sign - words",0,3.05);span(g.plate,0,3.05);span(g["r-1"],0,3.2);span(g["r1"],0,3.2);
 K(sl(g.pivot,"Swing amount"),[[2.4,1],[3.0,0,"E"]]);
 K(pos(g.ctl),[[0,[-990,1083]],[1.22,[0,760],"E"],[2.4,[0,760],"H"],[2.7,[0,768],"S"],[3.05,[0,696],"I"]]);K(scl(g.ctl),[[0,[448,448]],[1.22,[104,104],"E"],[2.4,[104,104],"H"],[3.0,[100,100],"E"]]);K(rot(g.ctl),[[0,16.6],[1.22,0,"E"]]);
 K(pos(g.rods),[[2.52,[0,0]],[3.15,[0,-1500],"E"]]);K(scl(g.flip),[[2.7,[100,100]],[3.05,[3,100],"I"]]);
 // ---- letter tiles that circle the card ----
 var GT=[["A","#4285f4"],["\u6587","#ea4335"],["\u3042","#fbbc04"],["\u042f","#34a853"],["\u00e9","#1a62ee"],["\u99c5","#ff6a55"],["\u00f1","#22a565"]],Z=[178,152,185,166,158,187,170],C7=[],run=[[3.02,6.70,7.16,0],[9.02,10.84,11.3,2.3]],r;
 for(i=0;i<7;i++)C7.push(letterTile(i,GT[i][0],GT[i][1],Z[i]));
 for(r=0;r<2;r++){n=nul(M,"Letter tiles "+(r+1)+" - control",960,540);slider(n,"Circle size",0);slider(n,"Tile size",0);t=run[r];
  SPR(sl(n,"Circle size"),[[t[0],0],[t[0]+.95,1],[t[1],1,"H"],[t[2],t[3],"E"]]);SPR(sl(n,"Tile size"),[[t[0],0],[t[0]+.95,92],[t[1],92,"H"],[t[2],r?92:0,"E"]]);
  for(i=0;i<7;i++){l=M.layers.add(C7[i]);l.name="Letter tile "+GT[i][0]+" ("+(r+1)+")";l.motionBlur=true;soft(l,.2,26,60);span(l,t[0],t[2]);
   var o="var c=thisComp.layer('"+n.name+"'),a="+(i/7*2*Math.PI)+"+time*.62,d=Math.sin(a),k=2540/(2770-d*150);";
   pos(l).expression=o+"var R=c.effect('Circle size')(1)*k;[960+880*Math.cos(a)*R,540+(410*d+70*Math.cos(a*2+"+i+"))*R]";scl(l).expression=o+"var s=c.effect('Tile size')(1)*k;[s,s]";rot(l).expression="16*Math.sin(time*1.1+"+(i*2.3)+")+"+(i%2?8:-8);}}
 // ---- microphone: rings and bars that follow the voice ----
 var vn=nul(M,"Voice level",60,60);slider(vn,"Level",0);var vt=[],vv=[];for(i=700;i<=912;i+=2){vt.push(i/100);vv.push(D.venv[i]);}sl(vn,"Level").setValuesAtTimes(vt,vv);
 for(i=0;i<3;i++){l=shp(M,"Sound ring "+(i+1),960,540);ell(l,"Ring",10,10,{stroke:"#8fb6ff",w:5});var e="var e=(time*.8+"+(i/3)+")%1;";eSize(l,"Ring").expression=e+"[2*(220+640*e),2*(220+640*e)]";opa(l).expression=e+"30*(1-e)*linear(time,7.12,7.5,0,1)*linear(time,8.7,9.05,1,0)";l.motionBlur=false;span(l,7.12,9.1);}
 l=shp(M,"Sound bars",960,540);var G=["#4285f4","#ea4335","#fbbc04","#34a853"];rot(l).expression="time*.42*57.2958";slider(l,"Bars out",0);SPR(sl(l,"Bars out"),[[7.12,0],[7.8,1],[8.62,1,"H"],[9.1,0,"E"]]);span(l,7.12,9.1);
 for(i=0;i<44;i++){n="Bar "+(i+1);rect(l,n,24,24,24,{fill:G[i%4]});root(l).property(n).property("ADBE Vector Transform Group").property("ADBE Vector Rotation").setValue(i/44*360);var x7=Math.sin((i*3)*127.1+3.7)*43758.545;x7=x7-Math.floor(x7);
  var h="var v=thisComp.layer('Voice level').effect('Level')(1).valueAtTime(time-"+(Math.min(i,44-i)*.013)+"),q=Math.sin(time*11+"+(i*2.6)+"),h=Math.max(24,(34+30*(.5+.5*Math.sin(time*7+"+(i*1.9)+"))+250*v*"+(.45+.55*x7)+"*(.6+.4*q*q))*effect('Bars out')(1)*.86);";
  rSize(l,n).expression=h+"[24*Math.min(1,effect('Bars out')(1)*3),h*Math.min(1,effect('Bars out')(1)*3)]";vec(l,n).property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Position").expression=h+"[0,-(60+186*effect('Bars out')(1)+h/2)]";}
 // ---- question bubble ----
 n=nul(M,"Question bubble - control",960,620);SPR(pos(n),[[9.12,[960,620]],[9.85,[650,300]],[10.86,[650,300],"H"],[11.4,[-250,80],"E"]]);SPR(scl(n),[[9.12,[0,0]],[9.85,[96,96]]]);K(rot(n),[[10.86,-3],[11.4,-23,"E"]]);
 m=nul(M,"Question bubble - float",0,0);kid(m,n,0,0);pos(m).expression="[10*Math.sin(time*1.2),10*Math.sin(time*1.7)]";rot(m).expression="2.6*Math.sin(time*1.4)";
 l=plate(M,"Question bubble - tail",m,116,116,24,"gblue");kid(l,m,-318,104);rot(l).setValue(45);span(l,9.12,11.4);l=soft(plate(M,"Question bubble - shape",m,900,250,84,"gblue"),.24,40,90);span(l,9.12,11.4);onto(M,faceOne("EDIT Question bubble","askT",900,250),m,"Question bubble - words",9.12,11.4);
 // ---- small signs that turn English ----
 for(i=0;i<4;i++){q=S[i];g=small(M,"Small sign "+(i+5),i,q[1],q[2],q[3],J[i],E4[i]);b0=14.72+i*.09;var f0=15.42+i*.17,f1=f0+.28,f2=f0+.56,z0=16.80+i*.03;
  SPR(pos(g.ctl),[[b0,[960,330]],[b0+.85,[q[4],q[5]]],[z0,[q[4],q[5]],"H"],[17.24,[960,500],"E"]]);SPR(scl(g.ctl),[[b0,[0,0]],[b0+.85,[88,88]],[z0,[88,88],"H"],[17.24,[0,0],"E"]]);SPR(rot(g.ctl),[[b0,q[6]-70],[b0+.85,q[6]],[z0,q[6],"H"],[17.24,q[6]+120,"E"]]);
  K(scl(g.flt),[[f0,[100,100]],[f1,[3,100],"I"],[f2,[100,100],"O"]]);span(g.board,b0,17.26);span(g.jp,b0,f1);span(g.en,f1,17.26);}
 // ---- second sign: drops in, seen through the phone, ends as Exit ----
 g=hanging(M,"Hanging sign",710,470,11.2,1.25);var hs=g;
 SPR(pos(g.pivot),[[11.12,[710,-1280]],[12.0,[710,-290]],[12.42,[710,-290],"H"],[13.18,[960,-290],"E"],[13.9,[960,-290],"H"],[14.56,[960,-240],"E"],[14.78,[960,-240],"H"],[15.42,[960,-524],"E"],[16.86,[960,-524],"H"],[17.26,[960,-260],"E"]]);
 K(sl(g.pivot,"Swing amount"),[[13.8,1.25],[14.5,0,"E"]]);K(scl(g.ctl),[[12.42,[88,88]],[13.18,[80,80],"E"],[13.86,[80,80],"H"],[14.56,[126,126],"E"],[14.78,[126,126],"H"],[15.42,[60,60],"E"],[16.86,[60,60],"H"],[17.26,[0,0],"E"]]);K(rot(g.ctl),[[14.78,0],[15.42,-2,"E"],[16.86,-2,"H"],[17.26,120,"E"]]);
 rot(g.flip).expression="time>14.8?2.2*Math.sin((time-14.8)*1.9):0";K(pos(g.rods),[[14.5,[0,0]],[15.1,[0,-1700],"E"]]);span(g["r-1"],11.12,15.1);span(g["r1"],11.12,15.1);span(g.plate,11.12,17.28);
 onto(M,JF,g.flip,"Hanging sign - Japanese",11.12,14.5667);onto(M,EF,g.flip,"Hanging sign - English",14.5667,17.28);
 // ---- the main object: one shape that becomes text box, answer card, microphone, bubble and phone ----
 var c1=nul(M,"Main object - control",960,466),f=nul(M,"Main object - flip",0,0);kid(f,c1,0,0);
 K(pos(c1),[[3.05,[960,466]],[3.4,[960,540],"O"],[4.9,[960,540],"H"],[5.24,[960,466],"I"],[5.58,[960,540],"O"],[6.72,[960,540],"H"],[7.04,[960,466],"I"],[7.36,[960,540],"O"],[8.76,[960,540],"H"],[9.09,[1035,564],"I"],[9.42,[1110,736],"O"],[10.84,[1110,736],"H"],[11.2,[1315,576],"I"],[11.56,[1520,564],"O"],[12.42,[1520,564],"H"],[13.18,[960,494],"E"]]);
 pos(c1).expression="value+[12*Math.sin(time*.9),9*Math.sin(time*1.3)]";
 K(scl(c1),[[3.3,[100,100]],[4.9,[109,109],"S"],[5.58,[101,101],"E"],[6.7,[109,109],"S"],[7.36,[100,100],"E"],[8.76,[100,100],"H"],[9.42,[92,92],"E"],[10.84,[92,92],"H"],[11.56,[88,88],"E"],[12.42,[88,88],"H"],[13.18,[102,102],"E"],[13.86,[102,102],"H"],[14.56,[560,560],"I"]]);
 K(rot(c1),[[10.84,0],[11.56,-9,"E"],[12.42,-9,"H"],[13.18,0,"E"]]);rot(c1).expression="value+3*Math.sin(time*1.25+.3)*linear(time,13.7,14.2,1,0)";
 K(scl(f),[[3.05,[3,100]],[3.4,[100,100],"O"],[4.9,[100,100],"H"],[5.24,[100,3],"I"],[5.58,[100,100],"O"],[6.72,[100,100],"H"],[7.04,[3,100],"I"],[7.36,[100,100],"O"],[8.76,[100,100],"H"],[9.09,[100,3],"I"],[9.42,[100,100],"O"],[10.84,[100,100],"H"],[11.2,[3,100],"I"],[11.56,[100,100],"O"]]);
 l=plate(M,"Main object - bubble tail",f,128,128,26,"white");kid(l,f,330,150);rot(l).setValue(45);span(l,9.09,11.2);
 l=soft(plate(M,"Main object - shape",f,1110,480,88,"white"),.27,46,110);span(l,3.05,14.5667);l.label=9;
 K(rsz(l),[[3.05,[1110,480]],[3.4,[1240,520],"O"],[4.9,[1240,520],"H"],[5.58,[1240,470],"E"],[6.72,[1240,470],"H"],[7.36,[372,372],"E"],[8.76,[372,372],"H"],[9.42,[1080,340],"E"],[10.84,[1080,340],"H"],[11.56,[530,980],"E"]]);
 K(rnd2(l),[[3.05,48],[3.4,48,"H"],[6.72,48,"H"],[7.36,186,"E"],[8.76,186,"H"],[9.42,96,"E"],[10.84,96,"H"],[11.56,78,"E"]]);
 K(fillC(l,"Shape"),[[3.05,col("white").concat([1])],[5.24,col("blue2").concat([1]),"H"],[7.04,col("gblue").concat([1]),"H"],[9.09,col("white").concat([1]),"H"],[11.2,col("ink").concat([1]),"H"]]);
 onto(M,faceBox(),f,"Main object - text box words",3.05,5.24);onto(M,faceAnswer(),f,"Main object - answer words",5.24,7.04);onto(M,faceReply(),f,"Main object - reply words",9.09,11.2);
 l=shp(M,"Main object - microphone",0,0);pth(l,"Foot",[[-36,108],[36,108]],null,null,false,{stroke:"white",w:18});pth(l,"Stem",[[0,66],[0,106]],null,null,false,{stroke:"white",w:18});pth(l,"Cup",[[-62,-14],[-62,4],[0,66],[62,4],[62,-14]],[[0,0],[0,0],[-34.2,0],[0,34.2],[0,0]],[[0,0],[0,34.2],[34.2,0],[0,0],[0,0]],false,{stroke:"white",w:18});rect(l,"Capsule",74,134,74,{fill:"white"});gpos(l,"Capsule").setValue([0,-21]);
 kid(l,f,0,-6,128);scl(l).expression="value*(1+.05*thisComp.layer('Voice level').effect('Level')(1))";span(l,7.04,9.09);
 // ---- through the phone the sign is English ----
 var lc=comp("Through the phone",FO.scenes);l=use(lc,ground("Ground - seen by the phone","#4c8dff","#6ba2ff",.7,A),"Lighter ground");l.collapseTransformation=false;l.motionBlur=false;l=use(lc,blue,"Blue ground");l.collapseTransformation=false;l.motionBlur=false;K(opa(l),[[14.08,0],[14.52,100,"S"]]);
 g=hanging(lc,"Hanging sign",710,470,11.2,1.25);var LK=[["pivot","swing"],["ctl","control"],["rods","rods"],["flip","flip"]];for(i=0;i<4;i++){var L4="comp('MAIN').layer('Hanging sign - "+LK[i][1]+"').transform.",y=g[LK[i][0]];pos(y).expression=L4+"position";scl(y).expression=L4+"scale";rot(y).expression=L4+"rotation";}
 onto(lc,EF,g.flip,"Hanging sign - English");
 l=M.layers.add(lc);l.name="Through the phone: the sign in English";l.motionBlur=false;m=plate(M,"Phone screen (window)",f,490,930,56,"white");matte(M,l,m);span(l,11.2,14.5667);span(m,11.2,14.5667);m.label=11;
 l=onto(M,facePhone(),f,"Main object - phone words and icons",11.2,14.27);K(opa(l),[[13.9,100],[14.25,0,"S"]]);
 // ---- title ----
 n=nul(M,"Title control",960,600);K(scl(n),[[16.84,[100,100]],[17.2,[0,0],"E"]]);K(rot(n),[[16.84,0],[17.2,-28.65,"E"]]);
 t=[["t1","Title - Understand",15.3],["t2","Title - your",16.05],["t3","Title - world.",16.4]];for(i=0;i<3;i++){l=T(M,t[i][0],t[i][1],-960,-600);words(l,t[i][2],.03,158);l.setParentWithJump(n);span(l,15.2,17.25);}
 // ---- end card ----
 irisIn(M,ground("Ground - white","white","#e9f0fd",.9,A),"Ground 6 - white",960,520,16.93,17.42,DUR);
 l=use(M,burst(),"Letter burst");l.collapseTransformation=true;span(l,17.06);
 n=nul(M,"Logo control",960,392);SPR(scl(n),[[17.12,[0,0]],[17.9,[100,100]]]);SPR(rot(n),[[17.12,-40.1],[17.9,0]]);pos(n).expression="value+[0,8*Math.sin(time*2.2)]";
 var lf=item("ae/art/google-translate-logo.pdf"),ls=38000/lf.width;l=M.layers.add(lf);l.name="Google Translate logo (vector)";l.motionBlur=true;l.collapseTransformation=true;kid(l,n,0,0,ls);scl(l).expression="value*(1+.012*Math.sin(time*2.6))";span(l,17.12);
 l=T(M,"name","Name");words(l,17.5,.026,128);span(l,17.5);
 n=nul(M,"Address control",960,796);SPR(scl(n),[[18.05,[0,0]],[18.7,[100,100]]]);l=shp(M,"Address button",0,0);rect(l,"Button",560,92,92,{fill:"#0b57d0"});kid(l,n,0,0);span(l,18.05);
 l=T(M,"url","Address");var pv=pos(l).value;l.setParentWithJump(n);pos(l).setValue([pv[0],pv[1]]);span(l,18.05);
 var mk=[[0,"New city. New language."],[3,"Type"],[5.2,"Read"],[7,"Say it"],[9.1,"Hear the answer"],[11.2,"Point your camera"],[14.55,"Understand your world"],[17.1,"End card"]];for(i=0;i<mk.length;i++)M.markerProperty.setValueAtTime(mk[i][0],new MarkerValue(mk[i][1]));
}
