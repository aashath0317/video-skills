// EXAMPLE of a cartoon character for scenes.js: an animal in parts, with a face that acts. Learn from the way it is made; draw your own actor for every brand.
// Needs the helpers of tools.js. G = the ground line. Colours: BODY FAR HEAD RIM IV IV2 SNOUT SNOUT2 BLK HOOF HOOF2 DUST OR (accent) WH
var P=(n,d,f,o)=>({t:"p",n,d,f,...o}),E=(n,x,y,a,b,f,o)=>({t:"e",n,p:[x,y],rr:[a,b],f,...o}),GR=(n,k,o)=>({t:"g",n,k,...o});
// ---- the bull: looks to the right, origin on the ground between its legs, about 215 high with horns
var bodyD="M-94 -82C-100 -124 -66 -146 -30 -142C-8 -139 6 -162 44 -160C92 -157 108 -116 95 -82C84 -54 44 -46 4 -46C-44 -46 -88 -50 -94 -82Z";
var leg=(n,x,T,f,h)=>GR(n,[GR(n+" lower",[P("Shin","M0 0L0 17",null,{st:f,sw:21}),P("Hoof","M-13 15C-14 21 -16 26 -17 32L18 32C18 26 15 20 13 15Z",h)],{p:[0,27],r:T[1]}),P("Thigh","M0 -4L0 25",null,{st:f,sw:27})],{p:[x,-59],r:T[0]});
var bull=(n,T,o)=>GR(n+" - place",[E("Shadow of the bull",0,3,1,1,"#000000",{b:7,o:.55,rr:T.shade}),GR(n+" - jump",[GR(n+" - side it looks to",[GR(n+" - squash",[GR(n+" - tilt",[
 leg("Far back leg",-46,T.fb,FAR,HOOF2),leg("Far front leg",66,T.ff,FAR,HOOF2),
 GR("Tail",[P("Tail line","M0 0C-22 -4 -34 14 -26 34",null,{st:BODY,sw:8}),P("Tail hair","M-34 30C-48 42 -46 60 -30 70C-28 56 -14 50 -17 32C-22 26 -30 26 -34 30Z",OR)],{p:[-90,-112],r:T.tail}),
 GR("Body stretch",[{t:"m",n:"Body",box:[-112,-172,222,136],S:3,by:[P("Body outline",bodyD,WH)],k:[P("Body colour",bodyD,BODY),P("Light on the back","M-96 -106C-88 -136 -56 -146 -30 -141C-6 -137 10 -161 44 -160C74 -158 92 -142 98 -118",null,{st:RIM,sw:13,b:4,o:.75}),E("Belly shade",0,-44,104,17,BLK,{b:8,o:.7}),E("Shoulder light",40,-112,30,26,"#444c5b",{b:9,o:.9}),E("Hip light",-56,-104,24,22,"#3c4350",{b:9,o:.9})]}],{s:T.st}),
 leg("Near back leg",-62,T.nb,BODY,HOOF),leg("Near front leg",50,T.nf,BODY,HOOF),
 GR("Head",[
  P("Far horn","M40 -44C42 -66 58 -82 86 -84C76 -70 70 -56 64 -36Z",IV2),
  GR("Ear",[P("Ear shape","M4 0C-14 -16 -36 -14 -50 2C-36 14 -14 14 4 8Z",BODY),P("Inside of the ear","M-6 1C-16 -7 -28 -6 -38 2C-28 8 -16 8 -6 5Z",SNOUT2)],{p:[-14,-24],r:T.ear}),
  {t:"m",n:"Skull",box:[-34,-60,120,112],S:3,by:[E("Skull outline",24,-6,50,46,WH)],k:[E("Skull colour",24,-6,50,46,HEAD),P("Light on the brow","M-22 -22C-10 -48 20 -58 48 -46C62 -40 70 -28 73 -12",null,{st:RIM,sw:12,b:4,o:.7}),E("Shade under the head",18,42,50,13,BLK,{b:7,o:.6})]},
  P("Near horn","M-6 -38C-14 -66 0 -92 32 -98C22 -80 20 -64 24 -46C14 -44 2 -42 -6 -38Z",IV),P("Horn shade","M-6 -38C2 -42 14 -44 24 -46C22 -53 21 -59 21 -65C12 -58 0 -54 -9 -53Z",IV2),
  P("Hair","M4 -40C-2 -54 6 -70 20 -76C17 -68 20 -63 25 -60C28 -71 38 -78 50 -77C43 -70 43 -62 44 -57C50 -63 60 -64 68 -60C60 -55 57 -46 50 -36C44 -44 40 -46 35 -40C31 -47 25 -48 20 -40C15 -45 9 -45 4 -40Z",OR),
  GR("Eyes",[{t:"m",n:"Eyes",box:[-22,-26,66,54],S:4,by:[E("Near eye",-4,0,14.5,18,WH),E("Far eye",26,-1,12.5,17,WH)],k:[{t:"r",n:"White of the eyes",p:[10,0],wh:[66,54],f:WH},
    GR("Pupils",[E("Near pupil",-1,1,7,9,BLK),E("Near spark",1.5,-3,2.4,2.8,WH),E("Far pupil",27,1,6.4,8.6,BLK),E("Far spark",29,-3,2.2,2.6,WH)],{p:T.look}),
    GR("Lids up and down",[{t:"r",n:"Near lid",p:[-5,-14],wh:[52,44],f:"#2b313c",r:T.lidr},{t:"r",n:"Far lid",p:[29,-14],wh:[46,44],f:"#2b313c",r:T.lidr.map(k=>[k[0],-k[1],k[2]])}],{p:ys(T.lid)})]},
   GR("Near brow",[P("Brow line","M-13 0L12 0",null,{st:BLK,sw:6.5})],{p:T.brow.map(k=>[k[0],[-4,-24+k[1]],k[2]]),r:T.lidr}),GR("Far brow",[P("Brow line","M-10 0L11 0",null,{st:BLK,sw:6})],{p:T.brow.map(k=>[k[0],[27,-24+k[1]],k[2]]),r:T.lidr.map(k=>[k[0],-k[1],k[2]])})],{p:[24,-10],s:T.eyes}),
  E("Open mouth",58,45,1,1,"#5a1f1a",{rr:T.mouth}),
  {t:"m",n:"Snout",box:[22,-12,82,64],S:3,by:[E("Snout outline",62,19,37,27,WH)],k:[E("Snout colour",62,19,37,27,SNOUT),E("Light on the snout",58,2,26,8,"#fbe2c4",{b:5}),E("Snout shade",60,46,40,11,SNOUT2,{b:5})]},
  E("Near nostril",54,12,5.5,7.5,"#5b3a26",{rr:T.nose}),E("Far nostril",78,12,5,7,"#5b3a26",{rr:T.nose.map(k=>[k[0],[k[1][0]*.9,k[1][1]*.93],k[2]])}),
  P("Nose ring","M57 21C52 34 60 43 67 43C75 43 82 33 76 21",null,{st:OR,sw:5}),
  P("Smile","M36 32C46 44 58 47 66 46",null,{st:"#8a5a3a",sw:3.5,o:T.smile})],{p:[70,-120],r:T.head})],{r:T.tilt})],{s:T.sq})],{s:T.face})],{p:ys(T.y)})],{p:xs(T.x,G),...o});
// gallop from f to z, one round = c frames
var gal=(f,z,c,off,a=42,b=-46)=>{var U=[],L=[];for(var t=f;t<=z+.01;t+=c){U.push([t+off,a,"flow"],[t+off+c*.55,b,"flow"]);L.push([t+off,-8,"flow"],[t+off+c*.48,10,"flow"],[t+off+c*.76,86,"flow"])}return[U,L]};
var J=(...a)=>[then(...a.map(x=>x[0])),then(...a.map(x=>x[1]))];
var walk=(s)=>[[[-1,s*20,"flow"],[7,-s*22,"flow"],[15,s*18,"flow"],[23,0,"hold"]],[[-1,s>0?0:14,"flow"],[3,s>0?6:34,"flow"],[7,0,"flow"],[11,s>0?34:0,"flow"],[15,0,"flow"],[23,0,"hold"]]];
var brace=(a,b)=>[[[97,a,"land"],[111,a*.7,"flow"],[117,0,"hold"]],[[97,b,"land"],[111,b,"flow"],[117,0,"hold"]]],air=(f,z,a,b)=>[[[f,0,"land"],[(f+z)/2,a,"flow"],[z,0,"hold"]],[[f,0,"land"],[(f+z)/2,b,"flow"],[z,0,"hold"]]];
var paw=[[[34,0,"flow"],[38,44,"launch"],[42,-30,"flow"],[45,42,"launch"],[49,-30,"flow"],[53,10,"flow"]],[[34,0,"flow"],[38,70,"launch"],[42,0,"flow"],[45,70,"launch"],[49,0,"flow"],[53,0,"flow"]]];
var C=11,g=(o)=>gal(54,82,C,o),rock=(f,n,c,a)=>[].concat(...Array.from({length:n},(_,i)=>[[f+i*c,a,"flow"],[f+i*c+c*.5,-a,"flow"]])),hops=(f,n,c,h)=>[].concat(...Array.from({length:n},(_,i)=>[[f+i*c,0,"rise"],[f+i*c+c*.45,-h,"fall"],[f+i*c+c*.9,0,"hold"]]));
// ---- one performance: walks in, sees something (24), snorts (34), scrapes, runs (54 to 90), slow-motion hit (90 to 95), brakes, hops round (116 to 128), gets a fright (136), gets angry (150)
var X1=606;   // where it stands when it touches the thing
var A={x:[[-6,70,"land"],[23,252,"flow"],[42,250,"flow"],[53,222,"fall"],[90,X1,"lin"],[95,X1+13,"rise"],[114,1092,"flow"],[135,1092,"land"],[142,1116,"flow"],[156,1106]],
 y:then([[53,0,"hold"]],hops(54,3,C,17),[[90,0,"hold"],[116,0,"hold"]],arc(116,12,0,44,0),[[135,0,"hold"]],arc(136,11,0,34,0)),
 face:[[119,[1,1],"sinIn"],[122,[.12,1.04],"hold"],[123,[-.12,1.04],"sinOut"],[126,[-1,1]]],
 sq:then([[29,[1,1],"flow"],[33,[1.05,.95],"land"],[36,[.97,1.04],"flow"],[41,[1,1],"flow"],[51,[.88,1.08],"launch"],[57,[1.13,.92],"flow"],[66,[1,1],"hold"]],[[88,[1.05,.97],"land"],[91,[.84,1.13],"lin"],[95,[.82,1.15],"land"],[99,[1.1,.95],"flow"],[106,[1,1],"hold"]],leap(116,5,.7),[[127,[1,1]]],hit(128,.6),leap(136,1.5,.9).slice(1),hit(147,.7)),
 st:then([[52,[1,1],"flow"]],[0,1,2].flatMap(i=>[[54+i*C,[.95,1.05],"flow"],[54+i*C+C*.5,[1.07,.95],"flow"]]),[[90,[1,1]]]),
 tilt:then([[23,0,"flow"],[44,4,"flow"],[51,6,"launch"]],rock(54,3,C,7),[[88,5,"land"],[95,-6,"land"],[99,-16,"flow"],[108,-7,"flow"],[115,0]]),
 head:[[-1,-4,"flow"],[7,7,"flow"],[15,-5,"flow"],[23,4,"land"],[26,-12,"flow"],[31,-8,"flow"],[34,18,"land"],[37,-4,"flow"],[45,20,"flow"],[53,30,"flow"],[60,20,"flow"],[65,30,"flow"],[71,20,"flow"],[76,31,"flow"],[86,30,"launch"],[90,20,"lin"],[95,12,"land"],[99,-46,"flow"],[106,-26,"flow"],[114,-12,"flow"],[121,-20,"flow"],[127,-32,"flow"],[131,-24,"flow"],[135,8,"land"],[139,-22,"flow"],[147,6,"flow"],[151,14,"flow"],[156,8]],
 tail:[[-1,8,"flow"],[9,-14,"flow"],[19,12,"flow"],[26,30,"land"],[34,-6,"flow"],[42,18,"flow"],[50,-10,"flow"],[60,46,"flow"],[66,28,"flow"],[72,50,"flow"],[78,30,"flow"],[86,48,"flow"],[95,20,"land"],[101,72,"flow"],[114,0,"flow"],[121,40,"flow"],[129,-10,"flow"],[139,66,"land"],[149,-12,"flow"],[156,8]],
 ear:[[-1,0,"flow"],[8,-12,"flow"],[16,8,"flow"],[24,-26,"land"],[33,14,"flow"],[53,22,"flow"],[60,2,"flow"],[66,24,"flow"],[72,4,"flow"],[78,24,"flow"],[95,30,"land"],[100,-28,"flow"],[114,0,"flow"],[125,-24,"flow"],[135,0,"land"],[139,-40,"flow"],[149,16]],
 look:[[-1,[3,1],"flow"],[20,[3,1],"land"],[24,[5,0],"hold"],[94,[4,0],"land"],[99,[0,-8],"flow"],[116,[-3,-7],"flow"],[122,[5,-7],"flow"],[130,[5,-3],"flow"],[135,[4,6],"hold"],[147,[4,1]]],
 lid:[[-1,-30,"flow"],[11,-30,"launch"],[13,0,"land"],[16,-30,"flow"],[22,-30,"land"],[25,-46,"hold"],[30,-46,"flow"],[34,-15,"flow"],[86,-13,"launch"],[89,2,"hold"],[96,2,"land"],[100,-46,"hold"],[145,-46,"flow"],[150,-14]],
 lidr:[[28,0,"flow"],[34,17,"hold"],[95,17,"land"],[99,0,"hold"],[145,0,"flow"],[150,17]],brow:[[21,1,"land"],[25,-4,"hold"],[29,-4,"flow"],[34,6,"hold"],[95,6,"land"],[100,-4,"hold"],[134,-3,"land"],[138,-7,"flow"],[145,-3,"flow"],[150,6]],
 eyes:[[21,[1,1],"land"],[25,[1.16,1.2],"flow"],[31,[1,1],"hold"],[96,[1,1],"land"],[100,[1.15,1.2],"hold"],[134,[1.1,1.12],"land"],[138,[1.34,1.42],"flow"],[147,[1,1]]],
 mouth:[[98,[0,0],"land"],[102,[14,17],"flow"],[114,[10,9],"flow"],[128,[10,10],"flow"],[134,[9,9],"land"],[138,[19,25],"flow"],[147,[0,0]]],smile:[[-1,1,"hold"],[24,0,"hold"]],
 nose:[[30,[5.5,7.5],"land"],[34,[9,10],"flow"],[41,[5.5,7.5],"hold"],[95,[5.5,7.5],"hold"],[147,[5.5,7.5],"land"],[151,[9,10],"flow"],[156,[6,8]]],
 shade:[[53,[104,9],"flow"],[59,[92,7],"flow"],[90,[104,9],"hold"],[116,[104,9],"land"],[122,[66,6],"flow"],[128,[104,9],"hold"],[136,[104,9],"land"],[141,[84,7],"flow"],[147,[104,9]]],
 nb:J(walk(1),g(5),brace(34,-34),air(116,128,-26,46),air(136,147,-30,50)),fb:J(walk(-1),g(6.4),brace(40,-30),air(116,128,-16,40),air(136,147,-20,44)),
 nf:J([walk(-1)[0].concat(paw[0]),walk(-1)[1].concat(paw[1])],g(0),brace(40,2),air(116,128,28,40),air(136,147,34,30)),ff:J(walk(1),g(1.5),brace(46,0),air(116,128,20,36),air(136,147,26,24))};
// ---- dust, breath, sparks, flash, shaking picture
var dust=(f,x,pw=1,side=-1)=>[[1,44,30,8],[.6,30,46,6],[1.5,70,18,5],[-.5,24,22,6]].map(([d,w,h,s],i)=>GR("Dust "+f+" "+(i+1),[E("Puff",0,0,1,1,DUST,{b:1.5,rr:[[f,[s*.6*pw,s*.6*pw],"land"],[f+7,[s*1.7*pw,s*1.7*pw],"flow"],[f+20,[0,0]]],p:ys(arc(f,20,0,h*pw,0)),o:.8})],{a:f,z:f+20,p:[[f,[x,G-5],"land"],[f+20,[x+side*d*w*pw,G-5]]]}));
var breath=(f,x,y,dir=1)=>[[44,2,10],[66,16,8],[36,26,7]].map(([w,h,s],i)=>E("Breath "+f+" "+(i+1),0,0,1,1,"#dfe4ea",{a:f+i,z:f+17,b:2.5,p:[[f+i,[x,y],"land"],[f+17,[x+dir*w,y+h]]],rr:[[f+i,[3,3],"land"],[f+17,[s*1.7,s*1.4]]],o:[[f+i,.9,"lin"],[f+17,0]]}));
var spark=(f,x,y,r=1)=>[-80,-45,-10,25,150,190,235].map((d,i)=>GR("Spark "+f+" "+(i+1),[P("Line","M"+28*r+" 0L"+(i%2?82:64)*r+" 0",null,{st:i%2?WH:OR,sw:6,t0:[[f+3,0,"land"],[f+12,1]],tr:[[f-1,0,"land"],[f+5,1]]})],{a:f,z:f+12,p:[x,y],r:d}));
var flash=(n,f,x,y)=>({t:"e",n,p:[x,y],rr:[[f,[46,46],"land"],[f+11,[140,140]]],f:OR,b:22,o:[[f,.8,"lin"],[f+11,0]],a:f,z:f+11});
var shake=(f,p)=>[[f,[0,0],"land"],[f+1,[9*p,-6*p],"flow"],[f+3,[-8*p,5*p],"flow"],[f+5,[5*p,-4*p],"flow"],[f+8,[-2*p,1*p],"flow"],[f+11,[0,0],"hold"]];
