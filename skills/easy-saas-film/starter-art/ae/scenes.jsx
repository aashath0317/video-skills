// Every scene of the film, once. The browser draws it through shim.js, After Effects builds it through lib.jsx + extra.jsx.
// ExtendScript rules: no let/const/arrow functions, never nest ?: without brackets.
var FILM={name:"Tween Studio"}; // an invented app: the name of the project, the video and the master comp
var TIMES={len:1365,scenes:[["sit",0],["scroll",98],["redraw",152],["meet",334],["layers",446],["between",543],["curve",722],["draw",815],["lift",908],["pin",960],["film",1014],["alive",1123],["end",1262]],voice:[6,99,153,346,447,546,608,723,816,909,1015,1124,1266]};
var BG="#080519",GL="#2f2183",VIO="#9d8cff",PALE="#d6ceff",COR="#ff5d3e",CRM="#ffd9b8",IND="#241663",SEA=["#7a62e6","#5038bd","#2f1f86"],WHT="#ffffff",DIM="#8f88b5",PAN="#1b1a24",PAN2="#24222f",LIN="#3a3749",BLU="#6fb1ff",HEAD="#4aa3ff";
function scene(name,d){return comp(name,1920,1080,d,1.5)}
function bg(X,L){solid(X,BG,"Background");var i,A=[];for(i=0;i<L.length;i++)A.push(glow(X,L[i],"Soft light "+(i+1)));return A}
function n1(v){return Math.round(v*100)/100}
function dia(r){return"M0 "+(-r)+"L"+r+" 0L0 "+r+"L"+(-r)+" 0Z"}
// the carrier: a keyframe diamond
function diamond(X,par,x,y,r,name,c){return sh(X,par,name||"Keyframe",x,y,[{d:dia(r),f:c||VIO,s:PALE,sw:r*.09,n:"Diamond"},{d:"M0 "+(-r)+"L"+r+" 0L0 0Z",f:"#ffffff",fo:.28,n:"Light side"}])}
// the app's logo, invented. For a real brand draw the outlines of its own official SVG here, unchanged
function applogo(X,par,x,y,size){var l=sh(X,par,"Logo",x,y,[{r:[-117,-117,234,234,52],f:"#4a2fd0",n:"Tile"},{d:dia(64),f:"#ffffff",n:"Diamond"},{d:dia(27),f:COR,n:"Dot"}]);sc(l,size/234*100,1);return l}
// a circle that starts on the right and runs clockwise, as a path, so a pencil can follow it
function circ(x,y,r){var k=r*.5523;return"M"+n1(x+r)+" "+n1(y)+"C"+n1(x+r)+" "+n1(y+k)+" "+n1(x+k)+" "+n1(y+r)+" "+n1(x)+" "+n1(y+r)+"C"+n1(x-k)+" "+n1(y+r)+" "+n1(x-r)+" "+n1(y+k)+" "+n1(x-r)+" "+n1(y)+"C"+n1(x-r)+" "+n1(y-k)+" "+n1(x-k)+" "+n1(y-r)+" "+n1(x)+" "+n1(y-r)+"C"+n1(x+k)+" "+n1(y-r)+" "+n1(x+r)+" "+n1(y-k)+" "+n1(x+r)+" "+n1(y)}
// words that arrive one at a time, each its own text layer. W=[[frame,"word"],..]
function words(X,par,W,o){var full="",i,ls=-.025*o.size,x,L=[];for(i=0;i<W.length;i++)full+=(i?" ":"")+W[i][1];x=o.al=="l"?o.x:o.x-tw(full,o.size,o.w||700,ls)/2;var pre="";
 for(i=0;i<W.length;i++){var l=txt(X,par,W[i][1],x+tw(pre,o.size,o.w||700,ls),o.y,o.size,{w:o.w||700,ls:ls,c:W[i][2]||o.c||WHT}),t=W[i][0],b=o.y+o.size*BS,px=x+tw(pre,o.size,o.w||700,ls);pos(l,[[t,[px,b+o.size*.32],"land"],[t+12,[px,b]]]);if(o.out)op(l,[[t-1,0,"hold"],[t,.1,"lin"],[t+5,1,"hold"],[o.out,1,"launch"],[o.out+8,0]]);else op(l,[[t-1,0,"hold"],[t,.1,"lin"],[t+5,1]]);blur(l,[[t,6,"land"],[t+8,0]]);pre+=W[i][1]+" ";L.push(l)}return L}
function pop(l,t,b){sc(l,b||100,[[t,.4,"land"],[t+10,1]]);op(l,[[t-1,0,"hold"],[t,1,"hold"],[t+1,1]])}
function cursor(X,par,K,clicks,s){var l=sh(X,par,"Cursor",0,0,[{d:"M1 1.5Q2 -1 4.5 .5L26.5 18.5Q29.5 22 25.5 22.6L14.5 24L8.5 33Q6 35.5 4.5 32Z",f:"#ffffff",s:"#17142a",sw:2}]),i,A=[];path(l,K);s=s||1.3;for(i=0;i<clicks.length;i++){A.push([clicks[i]-3,s,"glide"]);A.push([clicks[i],s*.84,"glide"]);A.push([clicks[i]+5,s,"hold"])}if(A.length)sc(l,100,A);else sc(l,100,s);return l}
CV.glide=[.55,0,.28,1];
/* ---------- the poster: one invented concert poster, drawn from the middle, wide enough to fill the frame later ---------- */
function wave(y,amp,per,a,b){var s="M"+a+" "+y,x=a,h=per/2,u=1;while(x<b){s+="C"+n1(x+h*.364)+" "+n1(y-amp*u*1.0)+" "+n1(x+h*.636)+" "+n1(y-amp*u*1.0)+" "+n1(x+h)+" "+y;x+=h;u=-u}return s+"L"+n1(x)+" 760L"+a+" 760Z"}
var BIRD="M-15 -3C-10 -11 -4 -9 0 0C4 -9 10 -11 15 -3";
function SUNP(t){return[[t,[52,46],"travel"],[t+24,[58,26],"travel"],[t+56,[232,-84]]]}
var ART={
 sky:function(X,P,t){var l=sh(X,P,"Sky",0,0,[{r:[-1000,-700,2000,1500,0],f:CRM,n:"Sky"}]);if(t!=null)kf(ip(l,"Sky","fill"),[[t,hex(CRM),"travel"],[t+50,hex("#ffe7cf")]]);return l},
 sun:function(X,P,t){if(t!=null){var i;for(i=3;i>=1;i--){var q=sh(X,P,"Sun ring "+i,52,46,[{e:[0,0,86],f:"#ffb48f",fo:.34}]);sc(q,100,[[t,1,"travel"],[t+50+i*6,1+i*.42]]);pos(q,SUNP(t));osc(q,"s",0,4,60,t+44,i);osc(q,"s",1,4,60,t+44,i)}}var l=sh(X,P,"Sun",52,46,[{e:[0,0,86],f:COR}]);if(t!=null)pos(l,SUNP(t));return l},
 birds:function(X,P,t){var B=[[-118,-12,1],[-84,-34,.8],[-62,-4,.65]],i,L=[];for(i=0;i<3;i++){var l=sh(X,P,"Bird "+(i+1),B[i][0],B[i][1],[{d:BIRD,s:IND,sw:4.5}]);sc(l,100,B[i][2]);if(t!=null){osc(l,"s",1,B[i][2]*70,9+i,t,i);path(l,[[t,B[i][0],B[i][1]],[t+24,B[i][0]+14,B[i][1]-22],[t+60,B[i][0]+96+i*26,B[i][1]-34+i*8],[t+100,B[i][0]+230+i*40,B[i][1]-92+i*22]])}L.push(l)}return L},
 title:function(X,P,t){var a=["MAKE","WAVES"],i;for(i=0;i<2;i++){var l=txt(X,P,a[i],-156,-182+i*76,80,{w:700,ls:-2.4,c:IND,n:"Poster word "+a[i]});if(t!=null)chars(l,{dy:-8,ex:"Math.sin((f-"+t+")/7-(i+"+(i*2)+")*0.75)*Math.max(0,Math.min(1,(f-"+t+")/16))"})}},
 sea1:function(X,P,t){var l=sh(X,P,"Wave back",0,0,[{d:wave(92,13,150,-1050,1300),f:SEA[0]}]);if(t!=null)path(l,[[t,0,0],[t+20,-14,-2],[t+400,-460,-2]]);return l},
 boat:function(X,P,t){var l=sh(X,P,"Boat",-78,114,[{d:"M4 -66L4 -8L46 -8C40 -34 26 -54 4 -66Z",f:"#ffffff"},{d:"M-4 -54L-4 -8L-32 -8C-26 -26 -16 -42 -4 -54Z",f:"#ffe9d6"},{d:"M-44 0L52 0L36 24L-30 24Z",f:COR}]);if(t!=null){osc(l,"r",0,5,44,t,0);osc(l,"p",1,5,44,t,1.2);path(l,[[t,-78,114],[t+24,-68,114],[t+130,40,112]])}return l},
 sea2:function(X,P,t){var l=sh(X,P,"Wave middle",0,0,[{d:wave(140,14,190,-1100,1300),f:SEA[1]}]);if(t!=null)path(l,[[t,0,0],[t+20,22,0],[t+400,620,0]]);return l},
 sea3:function(X,P,t){var l=sh(X,P,"Wave front",0,0,[{d:wave(184,12,230,-1100,1400),f:SEA[2]}]);if(t!=null)path(l,[[t,0,0],[t+20,-30,0],[t+400,-820,0]]);return l},
 foot:function(X,P){txt(X,P,"Open-air music",-156,217,17,{w:600,c:CRM});txt(X,P,"12 July",156,217,17,{w:600,c:CRM,al:"r"})}};
function artAll(X,P,t){ART.sky(X,P,t);ART.sun(X,P,t);ART.birds(X,P,t);ART.title(X,P,t);ART.sea1(X,P,t);ART.boat(X,P,t);ART.sea2(X,P,t);ART.sea3(X,P,t);ART.foot(X,P)}
var _post=null;
function poster(){if(_post)return _post;var X=pc("Poster (still)",360,480,0,2.6,1400),P=nul(X,X.r,180,240,"Middle");artAll(X,P,null);_post=X;return X}
function pshadow(X,par,w,h,k){return shadow(X,par,-w/2,-h/2,w,h,4,34,70,-6,"#000000",.55,k)}
/* where the poster is while it travels from its own picture into the phone (film frames) */
var CARRY=[[86,[384,360],1.3],[113,[640,356],.7667]];
function carry(l,off){pos(l,[[CARRY[0][0]-off,CARRY[0][1],"travel"],[CARRY[1][0]-off,CARRY[1][1]]])}
var SCN={};
/* 1. a good design that does not move */
SCN.sit=function(d){var X=scene("01 Still poster",d);bg(X,[{x:.3,y:.5,rx:.3,ry:.5,c:"#4a2f8f",a:.9},{x:.95,y:0,rx:.3,ry:.4,c:GL,a:.6}]);
 var C=nul(X,X.r,384,360,"Poster place");carry(C,0);var Q=nul(X,C,0,0,"Poster push");sc(Q,1.3*100,[[0,.93,"land"],[26,1,"lin"],[86,1.018,"travel"],[113,.7667/1.3]]);
 pshadow(X,Q,360,480,2);add(X,Q,poster(),0,0,"Poster");
 var A=words(X,X.r,[[13,"Looks"],[20,"great."]],{x:712,y:322,size:72,al:"l",out:86}),B=words(X,X.r,[[66,"Just"],[71,"sits"],[78,"there."]],{x:712,y:408,size:72,al:"l",c:DIM,out:87});return X};
/* 2. scrolled past in a feed */
SCN.scroll=function(d){var X=scene("02 Scrolled past",d),o=98,i;bg(X,[{x:.5,y:.5,rx:.26,ry:.5,c:"#3c2a86",a:.95}]);
 var R=nul(X,X.r,640,360,"CAMERA out");pos(R,[[d-13,[640,360],"launch"],[d,[640,60]]]);sc(R,100,[[0,1.2,"land"],[20,1,"lin"],[d-13,1.015,"launch"],[d,1.05]]);
 sh(X,R,"Phone",0,0,[{r:[-154,-322,308,644,46],f:"#0c0a16",s:"#4d4673",sw:3},{r:[-138,-306,276,612,32],f:"#f4f1fb"}]);
 var F=pc("Feed",276,612,0,2.4,d),L=nul(F,F.r,138,302,"Feed scroll");path(L,[[20,138,302],[33,138,-150],[40,138,-186],[43,138,-190],[52,138,-640],[60,138,-700]]);
 function post(y,h,c,name){sh(F,L,name+" picture",0,y,[{r:[-138,-h/2,276,h,0],f:c}]);sh(F,L,name+" author",-112,y-h/2-26,[{e:[0,0,14],f:"#c9c0ea"},{r:[24,-9,92,8,4],f:"#8d84b3"},{r:[24,5,58,6,3],f:"#cfc8e6"}])}
 post(0,368,CRM,"Poster post");var pi=add(F,L,poster(),0,0,"Poster in the feed");sc(pi,100/PS,.7667);op(pi,[[15,0,"hold"],[16,1,"hold"],[17,1]]);
 post(430,300,"#9fd8c8","Post 2");sh(F,L,"Post 2 plant",0,470,[{d:"M0 90C-10 20 -70 0 -84 -60C-20 -50 0 -20 0 20C0 -30 24 -70 90 -84C80 -10 20 10 0 90Z",f:"#2c7a68"},{r:[-34,80,68,30,6],f:"#e8794a"}]);
 post(810,300,"#ffd25e","Post 3");sh(F,L,"Post 3 fruit",0,820,[{e:[-36,10,52],f:"#ff8b3d"},{e:[44,24,40],f:"#ff6a4d"}]);post(1190,300,"#b7a8ff","Post 4");post(1570,300,"#ffb1a3","Post 5");
 matteRound(X,R,add(X,R,F,0,0,"Feed"));
 sh(X,R,"Camera bump",0,-286,[{r:[-38,-10,76,20,10],f:"#0c0a16"}]);
 // the travelling poster is replaced by the one in the feed when it has landed
 var C=nul(X,X.r,640,356,"Poster place");carry(C,o);var P=add(X,C,poster(),0,0,"Poster");kf(tr(P,"s"),[[86-o,[130/PS*1.018,130/PS*1.018,100],"travel"],[113-o,[76.67/PS,76.67/PS,100]]]);op(P,[[0,1,"hold"],[15.9,1,"hold"],[16,0]]);
 var T=nul(X,X.r,0,0,"Thumb place");path(T,[[2,930,820],[18,742,520],[21,738,506],[31,728,236],[38,752,330],[43,748,520],[45,744,500],[53,726,200]]);var SK="#e9a27e",SD="#d98f6c",h=sh(X,T,"Hand",0,0,[{r:[-34,300,166,900,22],f:"#6a54dd"},{r:[-42,288,182,50,18],f:"#8f7cf0"},{r:[-8,220,116,100,30],f:SK},{r:[-34,122,186,146,58],f:SK},{d:"M4 236L-44 176",s:SK,sw:48},{r:[-28,-28,56,220,28],f:SK},{r:[112,132,44,84,22],f:SD},{r:[72,118,48,96,24],f:SD},{r:[31,108,49,102,24],f:SD},{r:[-16,-19,32,36,14],f:"#f8cdb6"}]);sc(h,92,1);rot(h,-24);return X};
/* 3. redrawing it by hand: 24 drawings for one second */
SCN.redraw=function(d){var X=scene("03 Drawn by hand",d),i,cw=150,ch=108,gx=168,gy=126,x0=640-2.5*gx,y0=292-1.5*gy,T=[-8,50,80];for(i=3;i<24;i++)T.push(Math.round(104+(i-3)*1.25));
 bg(X,[{x:.5,y:.4,rx:.45,ry:.45,c:"#33257c",a:.9}]);function at(i){return[x0+(i%6)*gx,y0+Math.floor(i/6)*gy]}
 var SG=[];var C=nul(X,X.r,640,360,"CAMERA");kf(tr(C,"a"),[[0,[at(0)[0],at(0)[1]+30],"land"],[22,at(0),"lin"],[46,[at(0)[0]+4,at(0)[1]],"steep"],[62,at(1),"lin"],[76,[at(1)[0]+3,at(1)[1]],"steep"],[92,at(2),"lin"],[100,[at(2)[0]+2,at(2)[1]],"travel"],[132,[640,360]]]);sc(C,100,[[0,3.9,"land"],[22,4.3,"lin"],[100,4.36,"travel"],[132,1,"lin"],[d,1.02]]);
 for(i=0;i<24;i++){var p=at(i),t=T[i],u=i/23,sy=26-46*u,l=sh(X,C,"Drawing "+(i+1),p[0],p[1],[{r:[-cw/2,-ch/2,cw,ch,3],f:i%2?"#fbf6ec":"#fffaf0"},{d:circ(-26+52*u,sy,19),s:COR,sw:3,trim:1,n:"Sun line"},{d:"M-62 30C-48 18 -36 18 -22 30C-8 42 4 42 18 30C32 18 46 18 62 30",s:"#3a2796",sw:3,trim:1,n:"Sea line"}]),q=txt(X,C,String(i+1),p[0]+cw/2-7,p[1]-ch/2+11,9,{w:600,c:"#9b91b8",al:"r",n:"Number "+(i+1)});
  var a=i<3?(i?t+8:4):t,b=i<3?(i?20:38):5;kf(ip(l,"Sun line","trim"),[[a,0,"glide"],[a+b*.56,100]]);kf(ip(l,"Sea line","trim"),[[a+b*.66,0,"glide"],[a+b,100]]);if(i<3)SG.push([l,"Sun line",a,a+b*.56],[l,"Sea line",a+b*.66,a+b]);
  // all drawings fall into one keyframe
  var k=d-20+(23-i)*.2,sq=[640,300];pos(l,[[t,[p[0]+(i<3?0:10),p[1]+(i?26:0)],"land"],[t+10,p,"hold"],[k,p,"launch"],[k+15,sq]]);sc(l,100,[[t,i?1.12:1,"land"],[t+10,1,"hold"],[k,1,"launch"],[k+15,.12]]);op(l,[[t-.5,0,"hold"],[t,1,"hold"],[k+14.9,1,"hold"],[k+15,0]]);op(q,[[t+3,0,"hold"],[t+4,1,"hold"],[k,1,"lin"],[k+3,0]])}
 var pe=sh(X,C,"Pencil",0,0,[{d:"M0 0L5 -11L11 -6Z",f:"#f3d3a4"},{d:"M0 0L2 -4.4L4.4 -2.4Z",f:"#2a2340"},{d:"M5 -11L37 -50L43 -45L11 -6Z",f:"#ffb52e"},{d:"M37 -50L41 -55L47 -50L43 -45Z",f:"#ff7d6b"}]);follow(pe,SG);op(pe,[[108,1,"lin"],[115,0]]);
 words(X,X.r,[[117,"24"],[123,"drawings"],[142,"=",VIO],[147,"1",VIO],[151,"second",VIO]],{x:640,y:632,size:60,out:d-12});
 var D=diamond(X,X.r,640,300,54,"Keyframe");sc(D,100,[[d-8,.2,"launch"],[d,1.05]]);op(D,[[d-9,0,"hold"],[d-8,1,"hold"],[d,1]]);return X};
/* 4. the name */
SCN.meet=function(d){var X=scene("04 Meet Tween Studio",d),A=bg(X,[{x:.5,y:.5,rx:.34,ry:.42,c:"#4a34c4",a:.4},{x:.5,y:1.1,rx:.4,ry:.4,c:GL,a:.9}]);op(A[0],[[14,.35,"travel"],[40,1]]);
 var S=shot(X,d,{from:1,to:1.5,drift:.02,land:20}),W=tw("Tween Studio",104,700,-2.9),x1=640-(W+144)/2+59;
 var G=nul(X,S,640,300,"Logo place");pos(G,[[10,[640,300],"steep"],[30,[x1,316]]]);sc(G,100,[[0,.68,"land"],[10,.74,"steep"],[30,1]]);rot(G,[[10,45,"steep"],[32,0]]);applogo(X,G,0,0,118);
 // the keyframe turns into the logo while it travels
 var D=diamond(X,G,0,0,79,"Keyframe");rot(D,-45);op(D,[[15,1,"travel"],[25,0]]);
 var N=txt(X,S,"Tween Studio",x1+85,316,104,{w:700,ls:-2.9,c:WHT,n:"Name"});chars(N,{dy:58,fade:1,ex:"Math.pow(1-Math.max(0,Math.min(1,(f-(i<6?22+i*0.8:29+(i-6)*0.8))/13)),3)"});
 words(X,S,[[51,"The"],[55,"app"],[58,"that"],[61,"makes"],[67,"still"],[75,"things"],[86,"move."]],{x:640,y:432,size:44,w:500,c:PALE});return X};
/* 5. every part becomes its own layer */
SCN.layers=function(d){var X=scene("05 Layers",d),i;bg(X,[{x:.28,y:.55,rx:.28,ry:.5,c:"#4a2f9f",a:.9},{x:1,y:.1,rx:.3,ry:.4,c:GL,a:.6}]);
 var C=nul(X,X.r,900,395,"CAMERA");tr(C,"a").setValue([900,395]);sc(C,100,[[0,.9,"land"],[24,1,"lin"],[d-17,1.02,"launch"],[d,2.6]]);
 var P=[["Title","title","#e5a13c"],["Birds","birds","#5bb6c9"],["Boat","boat","#e0574a"],["Sun","sun","#f0833a"],["Waves","sea","#6e63e0"],["Sky","sky","#c9a27e"]],t0=28;
 var S=nul(X,C,330,372,"Stack");pos(S,[[t0,[400,360],"travel"],[t0+26,[320,378]]]);
 for(i=5;i>=0;i--){var q=pc("Layer - "+P[i][0],360,480,0,2,d),M=nul(q,q.r,180,240,"Middle"),k=P[i][1];var she=sh(q,q.r,"Sheet",0,0,[{r:[1,1,358,478,0],f:"#c9beff",fo:.3,s:"#ffffff",sw:1.5,so:.6}]);op(she,[[t0,0,"lin"],[t0+18,1]]);if(k=="sea"){ART.sea1(q,M,null);ART.sea2(q,M,null);ART.sea3(q,M,null);ART.foot(q,M)}else ART[k](q,M,null);
  var lift=nul(X,S,0,0,"Lift "+P[i][0]);pos(lift,[[t0+4,[0,0],"travel"],[t0+34+(5-i),[0,(i-2.5)*72]]]);var sq=nul(X,lift,0,0,"Lay down "+P[i][0]);kf(tr(sq,"s"),[[t0,[118,118,100],"travel"],[t0+26,[84,42,100]]]);var r=add(X,sq,q,0,0,"Layer "+P[i][0]);rot(r,[[t0,0,"travel"],[t0+26,-38]])}
 // the timeline rows, in the order After Effects stacks them
 var x=640,y=170,h=76,w=530;for(i=0;i<6;i++){var t=t0+16+i*5,yy=y+i*h,g=nul(X,C,x,yy,"Row place "+P[i][0]);pos(g,[[t,[x-60,yy],"land"],[t+18,[x,yy]]]);
  var b=sh(X,g,"Row "+P[i][0],0,0,[{r:[0,0,w,h-10,10],f:PAN2,s:LIN,sw:1.5},{r:[18,21,24,24,4],f:P[i][2]},{r:[214,17,296,32,5],f:P[i][2],fo:.78}]);op(b,[[t-.5,0,"hold"],[t,.2,"lin"],[t+6,1]]);var n=txt(X,g,P[i][0],58,33,26,{w:600,c:WHT,n:"Row name "+P[i][0]});op(n,[[t+2,0,"lin"],[t+8,1]]);
  var e=wire(X,C,"Link "+P[i][0],"M550 "+n1(401+(i-2.5)*72)+"C600 "+n1(401+(i-2.5)*72)+" 590 "+(yy+33)+" "+x+" "+(yy+33),{c:P[i][2],w:2.5,t0:t-3,len:12})}
 return X};
/* 6-7. mark the start, mark the end, everything between is filled in */
SCN.between=function(d){var X=scene("06 Everything between",d),i,A=bg(X,[{x:.5,y:.2,rx:.4,ry:.4,c:"#3d2a9a",a:.8},{x:.5,y:.1,rx:.4,ry:.4,c:"#b04a35",a:0}]);op(A[1],[[122,0,"travel"],[166,.55]]);
 var S=shot(X,d,{from:.86,to:1.16,land:26,launch:14,drift:.015});
 var vx=230,vy=40,vw=820,vh=352,V=pc("Viewer",vw,vh,0,2,d),P0=[150,262],P1=[640,104],n=12,a0=126,a1=166;
 var sky=sh(V,V.r,"Sky",0,0,[{r:[0,0,vw,vh,0],f:"#6a4fc0",n:"Sky"}]);kf(ip(sky,"Sky","fill"),[[a0,hex("#6a4fc0"),"travel"],[a1,hex(CRM)]]);
 function P(u){return[P0[0]+(P1[0]-P0[0])*bz("glide",u),P0[1]+(P1[1]-P0[1])*bz("land",u)]}
 for(i=1;i<n;i++){var q=P(i/n),t=84+i*2.3,g=sh(V,V.r,"In-between "+i,q[0],q[1],[{e:[0,0,48],f:COR,fo:.16,s:"#ffd9b8",sw:2}]);sc(g,100,[[t,.7,"land"],[t+9,1]]);op(g,[[t-.5,0,"hold"],[t,1,"hold"],[a0+(a1-a0)*i/n,1,"lin"],[a0+(a1-a0)*i/n+8,0]])}
 var e1=sh(V,V.r,"End position",P1[0],P1[1],[{e:[0,0,48],f:COR,fo:.3,s:"#ffd9b8",sw:3}]);sc(e1,100,[[46,.7,"land"],[56,1]]);op(e1,[[45.5,0,"hold"],[46,1,"hold"],[a1-6,1,"lin"],[a1,0]]);
 var sx=nul(V,V.r,P0[0],0,"Sun sideways");pos(sx,[[a0,[P0[0],0],"glide"],[a1,[P1[0],0]]]);var su=sh(V,sx,"Sun",0,P0[1],[{e:[0,0,48],f:COR}]);pos(su,[[a0,[0,P0[1]],"land"],[a1,[0,P1[1]]]]);
 var s1=sh(V,V.r,"Wave back",410,168,[{d:wave(118,11,150,-600,600),f:SEA[0]}]),s2=sh(V,V.r,"Wave front",410,168,[{d:wave(146,11,200,-700,700),f:SEA[2]}]);path(s1,[[0,410,168],[d+60,350,168]]);path(s2,[[0,410,168],[d+60,480,168]]);
 shadow(X,S,vx,vy,vw,vh,6,30,60,-8,"#000000",.5,1.5);sh(X,S,"Viewer frame",vx,vy,[{r:[-2,-2,vw+4,vh+4,3],f:"#000000",s:"#4b4568",sw:2}]);add(X,S,V,vx+vw/2,vy+vh/2,"Viewer");
 // timeline
 var tx=90,ty=424,twd=1100,x0=430,x1=1110,ky=ty+182;shadow(X,S,tx,ty,twd,256,14,30,60,-8,"#000000",.5,1.5);
 sh(X,S,"Timeline panel",tx,ty,[{r:[0,0,twd,256,14],f:PAN,s:LIN,sw:1.5},{r:[0,54,twd,1.5,0],f:LIN},{r:[270,0,1.5,256,0],f:LIN},{r:[20,76,20,20,4],f:"#f0833a"},{r:[290,72,twd-310,28,5],f:"#f0833a",fo:.55},{r:[290,ky-ty-1,twd-310,2,1],f:"#4a465e"}]);
 var M=[],k;for(k=0;k<=12;k++)M.push({r:[x0-tx+(x1-x0)*k/12-1,k%6?40:30,2,k%6?12:22,0],f:"#6d6885"});sh(X,S,"Ruler",tx,ty,M);
 txt(X,S,"0s",x0,ty+18,17,{w:500,c:"#a9a3c4",al:"c"});txt(X,S,"1s",x1,ty+18,17,{w:500,c:"#a9a3c4",al:"c"});txt(X,S,"Sun",tx+54,ty+86,24,{w:600});txt(X,S,"Position",tx+76,ky,24,{w:500,c:"#d4d0e6"});
 var sw=sh(X,S,"Stopwatch",tx+50,ky+1,[{e:[0,0,10],s:BLU,sw:2.5},{d:"M0 0L0 -6M0 -14L0 -11",s:BLU,sw:2.5}]);
 var span=sh(X,S,"Filled time",x0,ky,[{r:[0,-13,x1-x0,26,13],f:VIO,fo:.3}]);kf(tr(span,"s"),[[84,[0,100,100],"glide"],[112,[100,100,100]]]);
 for(i=1;i<n;i++){var td=sh(X,S,"Frame "+i,x0+(x1-x0)*i/n,ky,[{e:[0,0,4.5],f:PALE}]);pop(td,84+i*2.3)}
 var K1=diamond(X,S,x0,ky,20,"Start keyframe"),K2=diamond(X,S,x1,ky,20,"End keyframe");pop(K1,17);pop(K2,47);
 var ph=nul(X,S,x0,0,"Playhead place");pos(ph,[[24,[x0,0],"travel"],[44,[x1,0],"hold"],[113,[x1,0],"steep"],[a0-3,[x0,0],"hold"],[a0,[x0,0],"lin"],[a1,[x1,0]]]);sh(X,ph,"Playhead",0,0,[{r:[-1.5,ty+42,3,164,0],f:HEAD},{d:"M-10 "+(ty+30)+"L10 "+(ty+30)+"L10 "+(ty+42)+"L0 "+(ty+54)+"L-10 "+(ty+42)+"Z",f:HEAD}]);
 var LB=[["Start",x0,17],["End",x1,47]];for(i=0;i<2;i++){var q2=txt(X,S,LB[i][0],LB[i][1],ky+44,24,{w:700,c:PALE,al:"c",n:"Label "+LB[i][0]});op(q2,[[LB[i][2]+1,0,"lin"],[LB[i][2]+7,1]])}
 words(X,S,[[99,"Everything"],[110,"between"]],{x:(x0+x1)/2,y:ky+44,size:26,c:WHT});
 cursor(X,S,[[0,760,760],[14,x0+2,ky+3],[22,x0+2,ky+3],[44,x1+2,ky+3],[56,x1+4,ky+6],[78,1240,800]],[17,47]);return X};
/* 8. one curve: stiff turns smooth */
SCN.curve=function(d){var X=scene("07 One curve",d),i;bg(X,[{x:.25,y:.35,rx:.3,ry:.45,c:"#3d2a9a",a:.85},{x:.9,y:1,rx:.3,ry:.4,c:"#5a2a66",a:.6}]);
 var S=shot(X,d,{from:.88,to:1,land:26,launch:15,dx:[0,-420]}),gx=110,gy=64,gw=620,gh=400,a=[gx+60,gy+gh-60],b=[gx+gw-60,gy+60],w=b[0]-a[0],h=b[1]-a[1],G=[],t0=13,t1=36;
 shadow(X,S,gx,gy,gw,gh,14,30,60,-8,"#000000",.5,1.5);G.push({r:[0,0,gw,gh,14],f:PAN,s:LIN,sw:1.5});for(i=1;i<6;i++)G.push({r:[gw*i/6,14,1.2,gh-28,0],f:"#322f42"});for(i=1;i<4;i++)G.push({r:[14,gh*i/4,gw-28,1.2,0],f:"#322f42"});sh(X,S,"Graph editor",gx,gy,G);
 function cv(p,q,r,s){return"M"+a[0]+" "+a[1]+"C"+n1(a[0]+w*p)+" "+n1(a[1]+h*q)+" "+n1(a[0]+w*r)+" "+n1(a[1]+h*s)+" "+b[0]+" "+b[1]}
 var c0=[.333,.333,.667,.667],c1=[.75,.02,.14,1],h1a=[a[0]+w*c0[0],a[1]+h*c0[1]],h1b=[a[0]+w*c1[0],a[1]+h*c1[1]],h2a=[a[0]+w*c0[2],a[1]+h*c0[3]],h2b=[a[0]+w*c1[2],a[1]+h*c1[3]];
 function ln(p,q){return"M"+n1(p[0])+" "+n1(p[1])+"L"+n1(q[0])+" "+n1(q[1])}
 var H=sh(X,S,"Handles",0,0,[{d:ln(a,h1a),s:"#ffc94d",sw:2.5,n:"H1"},{d:ln(b,h2a),s:"#ffc94d",sw:2.5,n:"H2"}]);kf(ip(H,"H1","path"),[[t0,ln(a,h1a),"glide"],[t1,ln(a,h1b)]]);kf(ip(H,"H2","path"),[[t0,ln(b,h2a),"glide"],[t1,ln(b,h2b)]]);
 var L=sh(X,S,"Curve",0,0,[{d:cv(c0[0],c0[1],c0[2],c0[3]),s:VIO,sw:7,n:"Curve"}]);kf(ip(L,"Curve","path"),[[t0,cv(c0[0],c0[1],c0[2],c0[3]),"glide"],[t1,cv(c1[0],c1[1],c1[2],c1[3])]]);
 var d1=sh(X,S,"Handle dot 1",h1a[0],h1a[1],[{e:[0,0,9],f:"#ffc94d"}]),d2=sh(X,S,"Handle dot 2",h2a[0],h2a[1],[{e:[0,0,9],f:"#ffc94d"}]);pos(d1,[[t0,h1a,"glide"],[t1,h1b]]);pos(d2,[[t0,h2a,"glide"],[t1,h2b]]);
 diamond(X,S,a[0],a[1],17,"Start keyframe");diamond(X,S,b[0],b[1],17,"End keyframe");
 // the same trip below: evenly spaced, then eased
 var x0=150,x1=1130,y=590,N=14,t;sh(X,S,"Track",0,0,[{r:[x0,y-1.5,x1-x0,3,1.5],f:"#3a3459"}]);for(i=0;i<=N;i++){t=i/N;var g=sh(X,S,"Trace "+i,x0+(x1-x0)*t,y,[{e:[0,0,33],s:COR,sw:2.5,so:.55}]);op(g,[[1+t*28,0,"lin"],[4+t*28,1]]);pos(g,[[t0+9,[x0+(x1-x0)*t,y],"travel"],[54,[x0+(x1-x0)*bz("travel",t),y]]])}
 var B=sh(X,S,"Sun",x0,y,[{e:[0,0,33],f:COR}]);pos(B,[[2,[x0,y],"lin"],[30,[x1,y],"hold"],[36,[x1,y],"travel"],[50,[x0,y],"hold"],[53,[x0,y],"travel"],[82,[x1,y]]]);
 words(X,S,[[5,"Stiff"]],{x:786,y:214,size:112,al:"l",c:DIM,out:44});words(X,S,[[53,"Smooth"]],{x:786,y:214,size:112,al:"l"});
 cursor(X,S,[[0,620,560],[11,h1a[0]+2,h1a[1]+2],[14,h1a[0]+2,h1a[1]+2],[36,h1b[0]+2,h1b[1]+2],[44,h1b[0]+6,h1b[1]+8],[60,h1b[0]+190,h1b[1]+30]],[13]);return X};
/* 9. words arrive, lines draw themselves */
SCN.draw=function(d){var X=scene("08 Words and lines",d);bg(X,[{x:.75,y:.6,rx:.34,ry:.5,c:"#432fb0",a:.85}]);var S=shot(X,d,{from:1,to:1,land:24,launch:15,dx:[420,-420],drift:.02});
 var W=txt(X,S,"Words arrive.",100,196,112,{w:700,ls:-3,c:WHT,n:"Words"});chars(W,{dy:-150,fade:1,ex:"Math.pow(1-Math.max(0,Math.min(1,(f-(i<5?4+i*1.1:13+(i-6)*1.3))/14)),3)"});
 var pth="M-600 560C-540 600 -480 600 -420 560C-360 520 -300 520 -240 560C-180 600 -120 600 -60 560C0 520 60 520 120 560C180 600 240 600 300 560C360 520 420 520 480 560C540 600 600 590 660 560L1130 560C1112 604 1090 632 1062 646L742 646C712 628 686 600 672 566M908 556L908 120C1010 210 1074 350 1090 510L908 510M882 510L882 190C820 290 770 400 742 510L882 510M1130 560C1180 530 1240 530 1340 566";
 var w=sh(X,S,"Line drawing",0,0,[{d:pth.substring(0,pth.indexOf("M908")),s:PALE,sw:7,trim:1,n:"Hull"},{d:"M908 556L908 120C1010 210 1074 350 1090 510L908 510",s:COR,sw:7,trim:1,n:"Sail"},{d:"M882 510L882 190C820 290 770 400 742 510L882 510",s:CRM,sw:7,trim:1,n:"Small sail"}]);
 kf(ip(w,"Hull","trim"),[[-8,30,"land"],[34,53,"lin"],[42,54,"glide"],[62,100]]);kf(ip(w,"Sail","trim"),[[60,0,"glide"],[76,100]]);kf(ip(w,"Small sail","trim"),[[67,0,"glide"],[82,100]]);
 var D=diamond(X,S,0,0,17,"Pen point");ride(D,w,"Hull");op(D,[[0,1,"hold"],[61,1,"lin"],[64,0]]);var D2=diamond(X,S,0,0,17,"Pen point 2",COR);ride(D2,w,"Sail");op(D2,[[60,0,"hold"],[61,1,"hold"],[75,1,"lin"],[78,0]]);
 words(X,S,[[44,"Lines"],[55,"draw"],[59,"themselves."]],{x:102,y:320,size:52,w:600,al:"l",c:VIO});return X};
/* 10. lift a person off the background */
function person(X,par,o){var k=o.k||0,c=o.c,it=[["Left leg","M-10 -158L-44 -84L-38 -6",34,IND],["Right leg","M12 -158L62 -104L104 -34",34,IND],["Left shoe","M-42 0L-62 2",24,VIO],["Right shoe","M106 -28L126 -36",24,VIO],["Left arm","M-26 -254L-82 -288L-70 -356",24,"#c9805c"],["Right arm","M26 -254L88 -238L124 -292",24,"#c9805c"],["Neck","M0 -286L0 -262",22,"#c9805c"],["Body","M0 -240L0 -172",76,COR],["Hair","M-8 -330C-24 -318 -30 -300 -34 -272",30,"#2b1a3d"],["Head","M4 -322L6 -316",56,"#c9805c"],["Fringe","M-18 -338C-6 -354 20 -354 30 -336",18,"#2b1a3d"]],A=[],i;for(i=0;i<it.length;i++)A.push({d:it[i][1],s:c||it[i][3],sw:it[i][2]+k,trim:o.t0==null?null:1,n:it[i][0]});var l=sh(X,par,o.name,0,0,A);if(o.t0!=null)for(i=0;i<it.length;i++)kf(ip(l,it[i][0],"trim"),[[o.t0+i*.8,0,"glide"],[o.t0+i*.8+9,100]]);return l}
SCN.lift=function(d){var X=scene("09 Lift a person off",d),i;bg(X,[{x:.5,y:.5,rx:.4,ry:.5,c:"#3b2b93",a:.8}]);var S=shot(X,d,{from:1,to:1,land:22,launch:13,dx:[420,-420],drift:.02});
 var ring=sh(X,S,"New background",640,372,[{e:[0,0,280],f:"#ffb52e"},{e:[0,0,214],f:"#ffd069"}]);sc(ring,100,[[26,.05,"land"],[44,1]]);op(ring,[[25.5,0,"hold"],[26,1,"hold"],[27,1]]);
 var B=pc("Street photo",820,520,0,1.8,d),it=[{r:[0,0,820,520,0],f:"#b9b4c9"}],hs=[[0,130,170],[180,80,120],[310,160,150],[470,60,130],[610,120,210]],r,q;for(i=0;i<5;i++){it.push({r:[hs[i][0],hs[i][1],hs[i][2],400,0],f:i%2?"#8f89a6":"#a19bb6"});for(r=0;r<4;r++)for(q=0;q<Math.floor(hs[i][2]/42);q++)it.push({r:[hs[i][0]+16+q*42,hs[i][1]+22+r*52,20,28,2],f:(i+r*2+q)%4?"#7c7694":"#d9d2c4"})}it.push({r:[0,420,820,100,0],f:"#6f6a85"},{r:[0,412,820,10,0],f:"#cbc6d8"},{r:[96,210,8,206,3],f:"#4d4863"},{e:[100,204,16],f:"#efe6cf"});sh(B,B.r,"Street",0,0,it);
 var Bl=add(X,S,B,640,360,"Street photo");kf(tr(Bl,"p"),[[24,[640,360],"launch"],[37,[640,1040]]]);
 var P=nul(X,S,632,540,"Person place");sc(P,100,[[20,1,"travel"],[38,1.36]]);pos(P,[[20,[632,540],"travel"],[38,[622,612]]]);
 var sd=person(X,P,{name:"Person shadow",k:14,c:"#1b0f3d"});blur(sd,9);pos(sd,[[20,[0,0],"travel"],[38,[16,20]]]);op(sd,[[18,0,"lin"],[30,.45]]);
 person(X,P,{name:"Cut-out edge",k:15,c:"#ffffff",t0:5});var pr=person(X,P,{name:"Person"});return X};
/* 10b. a title pinned to a moving car */
SCN.pin=function(d){var X=scene("10 Pin a title",d),i,M=[];bg(X,[{x:.7,y:.65,rx:.45,ry:.35,c:"#a8463f",a:.75},{x:.2,y:0,rx:.4,ry:.4,c:GL,a:.8}]);var S=shot(X,d,{from:1,to:.84,land:22,launch:13,dx:[420,0],drift:.02});
 var h1=sh(X,S,"Hills back",0,0,[{d:"M-400 520C-200 360 -60 380 100 470C260 330 420 320 640 470C820 350 1000 340 1160 460C1300 380 1500 360 1900 520L1900 800L-400 800Z",f:"#3b2a8c"}]),h2=sh(X,S,"Hills front",0,0,[{d:"M-400 560C-100 460 100 480 300 545C520 460 760 460 960 548C1160 480 1400 470 1900 560L1900 800L-400 800Z",f:"#2a1c6b"}]);path(h1,[[-10,60,0],[d+20,-60,0]]);path(h2,[[-10,120,0],[d+20,-140,0]]);
 sh(X,S,"Road",0,0,[{r:[-400,556,2200,400,0],f:"#17112f"}]);for(i=0;i<16;i++)M.push({r:[i*190-300,626,96,9,4],f:"#6d61a8"});var rd_=sh(X,S,"Road dashes",0,0,M);pos(rd_,[[0,[100,0],"lin"],[d,[-1100,0]]]);
 var C=nul(X,S,330,566,"Car place");path(C,[[-14,250,566],[8,430,566],[30,640,566],[d+16,790,566]]);osc(C,"r",0,1.1,17,-30,0);
 sh(X,C,"Car shadow",0,46,[{e:[0,0,190,14],f:"#070312",fo:.7}]);
 sh(X,C,"Car",0,0,[{d:"M-196 12C-202 -34 -186 -52 -150 -58L-104 -66L-62 -112C-52 -122 -40 -126 -26 -126L48 -126C64 -126 76 -120 86 -108L122 -64L168 -54C194 -48 202 -30 200 12C200 20 194 24 186 24L-184 24C-192 24 -196 20 -196 12Z",f:COR},{d:"M-82 -66L-48 -104C-44 -109 -38 -111 -30 -111L-6 -111L-6 -66Z",f:"#ffe2cc"},{d:"M10 -111L46 -111C56 -111 62 -108 68 -101L98 -66L10 -66Z",f:"#ffe2cc"},{r:[172,-34,24,16,6],f:"#ffe9a8"},{r:[-198,-34,16,18,5],f:"#8c1f2a"},{r:[-190,6,384,6,3],f:"#c73d27"}]);
 for(i=0;i<2;i++){var wh=sh(X,C,"Wheel "+(i+1),i?116:-112,22,[{e:[0,0,40],f:"#120c26"},{e:[0,0,22],f:"#cfc8ea"},{d:"M-20 0L20 0M0 -20L0 20",s:"#6b619a",sw:5}]);rot(wh,[[0,0,"lin"],[d,1500]])}
 var T=nul(X,C,14,-126,"Track point"),x=sh(X,T,"Tracker",0,0,[{r:[-15,-15,30,30,0],s:"#ffffff",sw:2.5},{d:"M-6 0L6 0M0 -6L0 6",s:"#ffffff",sw:2.5}]);pop(x,2);
 wire(X,T,"Leash","M0 -16L0 -96",{c:"#ffffff",w:3,t0:6,len:8});var g=nul(X,T,0,-146,"Title place");sc(g,100,[[9,.4,"land"],[21,1]]);var c=sh(X,g,"Title card",0,0,[{r:[-150,-50,300,100,18],f:"#ffffff"}]),n=txt(X,g,"Road trip",0,0,54,{w:700,ls:-1.4,c:IND,al:"c"});op(c,[[8.5,0,"hold"],[9,1,"hold"],[10,1]]);op(n,[[8.5,0,"hold"],[9,1,"hold"],[10,1]]);return X};
/* 11. titles, ads, app demos, and this film itself inside After Effects */
SCN.film=function(d){var X=scene("11 Even this film",d),i;bg(X,[{x:.5,y:.5,rx:.5,ry:.5,c:"#1f1656",a:1}]);
 var C=nul(X,X.r,640,564,"CAMERA");tr(C,"a").setValue([640,564]);pos(C,[[60,[640,564],"steep"],[86,[640,360],"lin"],[d-13,[640,360],"launch"],[d,[640,366]]]);sc(C,100,[[60,1,"steep"],[86,.46,"lin"],[d-13,.468,"launch"],[d,.56]]);
 var x0=-700,y0=-190,w=2680,h=1508;sh(X,C,"App window",x0,y0,[{r:[0,0,w,h,20],f:"#131219",s:"#4a4663",sw:3},{r:[0,0,w,62,20],f:"#24222f"},{e:[34,31,10],f:"#ff6b5e"},{e:[66,31,10],f:"#ffc04d"},{e:[98,31,10],f:"#58c96a"},{r:[14,76,652,880,10],f:PAN},{r:[2014,76,652,880,10],f:PAN},{r:[14,970,2652,524,10],f:PAN}]);
 txt(X,C,"Tween Studio - this film",640,y0+31,26,{w:500,c:"#c9c6d6",al:"c",n:"Window name"});
 txt(X,C,"Project",x0+40,y0+112,28,{w:600,c:"#e4e1f0"});txt(X,C,"Effects & Presets",x0+2040,y0+112,28,{w:600,c:"#e4e1f0"});
 var NM=[],s=TIMES.scenes,LB={sit:"Still poster",scroll:"Scrolled past",redraw:"Drawn by hand",meet:"Meet Tween Studio",layers:"Layers",between:"Everything between",curve:"One curve",draw:"Words and lines",lift:"Lift a person off",pin:"Pin a title",film:"Even this film",alive:"Press play",end:"End card"},CO=["#e5a13c","#5bb6c9","#e0574a","#8f7cf0","#6fae5a","#f0833a"],it=[],it2=[],E=["Blur & Sharpen","Color Correction","Distort","Generate","Keying","Matte","Noise & Grain","Perspective","Simulation","Stylize","Time","Transition"];
 for(i=0;i<13;i++){var a=s[i][1],b=i<12?s[i+1][1]:TIMES.len;it.push({r:[40,170+i*58,30,30,5],f:CO[i%6]});it2.push({r:[36,1052+i*33,20,20,3],f:CO[i%6]},{r:[650+a*1.44,1048+i*33,(b-a)*1.44,27,4],f:CO[i%6],fo:.8});txt(X,C,LB[s[i][0]],x0+92,y0+185+i*58,25,{w:400,c:"#c9c6d6",n:"Project item "+(i+1)});txt(X,C,(i+1)+"  "+LB[s[i][0]],x0+76,y0+1062+i*33,21,{w:400,c:"#d8d5e6",n:"Timeline row "+(i+1)});if(i<12)txt(X,C,"\u203A  "+E[i],x0+2044,y0+185+i*58,25,{w:400,c:"#c9c6d6",n:"Effect group "+(i+1)})}
 it2.push({r:[636,970,2,524,0],f:LIN});sh(X,C,"Project icons",x0,y0,it);sh(X,C,"Timeline bars",x0,y0,it2);
 var ph=sh(X,C,"Playhead",0,0,[{r:[-2,990,4,496,0],f:HEAD},{d:"M-14 990L14 990L14 1008L0 1024L-14 1008Z",f:HEAD}]);pos(ph,[[0,[x0+650+1014*1.44,y0],"lin"],[d,[x0+650+1123*1.44,y0]]]);
 sh(X,C,"Viewer",0,0,[{r:[-1,-1,1282,722,0],f:"#150f3a"}]);
 var N=["Titles","Ads","App demos"],TT=[1,23,38],W=350,H=430;var sl=[];for(i=0;i<3;i++)sl.push({r:[61+i*404,115,350,430,4],s:"#5b4fa0",sw:2.5,dash:9});sh(X,C,"Empty slots",0,0,sl);for(i=0;i<3;i++){var cx=236+i*404,t=TT[i],Q=pc("Sample - "+N[i],W,H,0,2,d),R=Q.r,q,k;
  if(i==0){sh(Q,R,"Night",0,0,[{r:[0,0,W,H,0],f:"#0d2b33"},{e:[W/2,268,84],f:"#e9f3ea"},{d:"M0 300C60 250 110 262 170 300C230 250 290 246 350 296L350 430L0 430Z",f:"#061a20"}]);var a1=txt(Q,R,"THE LONG",W/2,86,34,{w:700,ls:7,c:"#ffffff",al:"c"});var a2=txt(Q,R,"TIDE",W/2,132,44,{w:700,ls:14,c:"#ffffff",al:"c"});chars(a1,{dy:16,fade:1,ex:"Math.pow(1-Math.max(0,Math.min(1,(f-8-i*1.2)/12)),3)"});chars(a2,{dy:16,fade:1,ex:"Math.pow(1-Math.max(0,Math.min(1,(f-18-i*1.6)/12)),3)"})}
  if(i==1){sh(Q,R,"Colour",0,0,[{r:[0,0,W,H,0],f:"#ff7a45"}]);q=sh(Q,R,"Burst",W/2,226,[{e:[0,0,132],f:"#ffc04d"}]);sc(q,100,[[t,.2,"land"],[t+20,1]]);k=nul(Q,R,W/2,226,"Can place");rot(k,[[t,-34,"land"],[t+26,-9,"lin"],[d,-4]]);sh(Q,k,"Can",0,0,[{r:[-58,-112,116,224,20],f:"#ffffff"},{r:[-58,-60,116,120,0],f:"#4b2fd0"},{r:[-46,-122,92,14,6],f:"#c9c3dd"}]);txt(Q,k,"fizz",0,-2,52,{w:700,ls:-1.5,c:"#ffffff",al:"c"});sh(Q,R,"Bubbles",0,0,[{e:[70,120,13],f:"#ffffff",fo:.8},{e:[288,150,9],f:"#ffffff",fo:.8},{e:[276,330,15],f:"#ffffff",fo:.8},{e:[62,318,8],f:"#ffffff",fo:.8}])}
  if(i==2){sh(Q,R,"Colour",0,0,[{r:[0,0,W,H,0],f:"#cfe9df"},{r:[76,46,198,430,28],f:"#16302a"},{r:[84,54,182,420,22],f:"#ffffff"},{r:[100,84,90,12,6],f:"#16302a"},{r:[100,104,56,8,4],f:"#a9c4bb"}]);var bh=[60,96,78,132,116];for(k=0;k<5;k++){q=sh(Q,R,"Bar "+(k+1),112+k*32,272,[{r:[-10,-bh[k],20,bh[k],5],f:k==3?"#12a87b":"#bfe3d6"}]);kf(tr(q,"s"),[[t+4+k*3,[100,4,100],"land"],[t+20+k*3,[100,100,100]]])}sh(Q,R,"List",0,0,[{r:[100,296,150,34,9],f:"#eef7f3"},{r:[100,338,150,34,9],f:"#eef7f3"},{r:[100,380,150,34,9],f:"#eef7f3"},{r:[112,308,60,9,4],f:"#7fa598"},{r:[112,350,76,9,4],f:"#7fa598"},{r:[112,392,50,9,4],f:"#7fa598"}])}
  var g=nul(X,C,cx,330,"Card place "+(i+1));pos(g,[[t-2,[cx+(i?70:0),330],"land"],[t+18,[cx,330]]]);sc(g,100,[[t-2,i?.86:1.08,"land"],[t+20,1]]);var ca=add(X,g,Q,0,0,"Card "+N[i]);op(ca,[[t-2.1,0,"hold"],[t-2,i?.2:1,"lin"],[t+3,1]]);words(X,C,[[t,N[i]]],{x:cx,y:616,size:46})}
 return X};
/* 12. the same poster, press play */
SCN.alive=function(d){var X=scene("12 Press play",d),t=61,A=bg(X,[{x:.5,y:.45,rx:.3,ry:.45,c:"#4a2f9f",a:.8},{x:.5,y:.45,rx:.36,ry:.5,c:"#c4553c",a:0}]);op(A[1],[[t,0,"land"],[t+30,.75,"lin"],[d-22,.75,"travel"],[d-4,0]]);
 var o0=t+22,o1=t+52,e0=d-19,W=nul(X,X.r,640,306,"Picture place");pos(W,[[0,[640,306],"hold"],[o0,[640,306],"travel"],[o1,[640,360],"hold"],[e0,[640,360],"travel"],[d,[292,389]]]);sc(W,100,[[0,1.0,"land"],[26,1.1,"lin"],[o0,1.13,"travel"],[o1,1.5]]);
 var s=pshadow(X,W,360,480,1.7);op(s,[[0,.55,"hold"],[o0,.55,"lin"],[o0+8,0]]);
 var Q=pc("Poster (alive)",1700,560,0,2.6,d),M=nul(Q,Q.r,850,280,"Middle");artAll(Q,M,t);var L=add(X,W,Q,0,0,"Poster (alive)");
 // the window the picture is seen through: poster, then the whole frame, then one keyframe
 var z=nul(X,W,0,0,"Window place"),m=sh(X,z,"Window",0,0,[{r:[-180,-240,360,480,0],f:"#ffffff",n:"Window"}]);kf(ip(m,"Window","size"),[[o0,[360,480],"travel"],[o1,[872,492],"hold"],[e0,[872,492],"travel"],[d,[54,54]]]);rot(z,[[e0,0,"travel"],[d,45]]);pos(z,[[e0,[0,0],"travel"],[d,[232,-84]]]);matte(L,m);
 var K=nul(X,X.r,640,650,"Key place");pos(K,[[6,[640,800],"land"],[26,[640,652],"hold"],[t+10,[640,652],"launch"],[t+24,[640,800]]]);sh(X,K,"Key base",0,7,[{r:[-170,-30,340,62,14],f:"#4b4275"}]);var kt=nul(X,K,0,0,"Key top");pos(kt,[[t-4,[0,0],"glide"],[t,[0,6],"hold"],[t+3,[0,6],"glide"],[t+8,[0,0]]]);var top=sh(X,kt,"Key",0,0,[{r:[-170,-32,340,60,14],f:"#efeaff",n:"Key"},{d:"M-7 -12L11 -2L-7 8Z",f:IND,n:"Play"}]);kf(ip(top,"Key","fill"),[[t-1,hex("#efeaff"),"lin"],[t,hex(VIO),"land"],[t+14,hex("#efeaff")]]);return X};
/* 13. end card */
SCN.end=function(d){var X=scene("13 End card",d),A=bg(X,[{x:.5,y:.36,rx:.32,ry:.42,c:"#4a34c4",a:.9},{x:.5,y:1.1,rx:.4,ry:.35,c:GL,a:.8}]);
 var S=shot(X,d,{from:1,launch:0,drift:.02,land:20});var G=nul(X,S,640,263,"Logo place");pos(G,[[0,[640,263],"land"],[24,[640,184]]]);sc(G,100,[[0,.65,"land"],[22,1]]);rot(G,[[1,45,"travel"],[23,0]]);applogo(X,G,0,0,126);
 var c=diamond(X,G,0,0,88,"Keyframe warm",COR);rot(c,-45);op(c,[[2,1,"travel"],[12,0]]);
 var N=txt(X,S,"Tween Studio",640,330,112,{w:700,ls:-3.1,al:"c",n:"Name"});chars(N,{dy:50,fade:1,ex:"Math.pow(1-Math.max(0,Math.min(1,(f-(i<6?2+i*0.7:9+(i-6)*0.7))/13)),3)"});
 words(X,S,[[31,"Make"],[37,"it"],[41,"move."]],{x:640,y:430,size:54,w:600,c:PALE});
 var g=nul(X,S,640,536,"Address place");pos(g,[[50,[640,560],"land"],[66,[640,536]]]);var b=sh(X,g,"Address button",0,0,[{r:[-190,-32,380,64,16],f:VIO}]),a=txt(X,g,"tweenstudio.example",0,0,25,{w:600,c:"#150f3a",al:"c"});op(b,[[49,0,"hold"],[50,.1,"lin"],[56,1]]);op(a,[[49,0,"hold"],[50,.1,"lin"],[56,1]]);
 return X};
