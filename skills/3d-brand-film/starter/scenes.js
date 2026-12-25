// Words over the flight. Invented brand. Frames at 25 per second, 1280 x 720 units. The picture comes from Blender (render3d/shot.py), the words stay live text in After Effects.
var FILM={name:"Lanea",brand:"#ff5a1f",ink:"#1b2026",font:{css:"DMS,sans-serif",base:.341,ae:{400:"DMSans24pt-Regular",500:"DMSans24pt-Medium",600:"DMSans24pt-SemiBold",700:"DMSans24pt-Bold"}}};
var CUT=[0,400];
var K=(n,w,h,p,k,o)=>({t:"c",n,w,h,p,k,...o}),X=(str,x,y,z,o)=>({t:"x",n:str,str,p:[x,y],z,w:600,c:FILM.ink,al:"l",...o}),R=(n,x,y,w,h,q,f,o)=>({t:"r",n,p:[x+w/2,y+h/2],w,h,q,f,...o}),V=(n,w,h,p,k,o)=>({t:"v",n,w,h,p,k,...o});
var LOGO={w:10,h:10,k:[]};
// a title: a small quiet line and a large one. x, y = top left; from, to = frames. It rises out of a hidden edge and leaves upwards
var T=(small,big,x,y,from,to)=>[
 K(big+" (small)",560,34,[x+280,y+17],[X(small,2,17,21,{w:500,p:[[from,[2,52],"land"],[from+16,[2,17],"hold"],[to-10,[2,17],"launch"],[to,[2,-22]]]})],{clip:1,S:3,pad:0,a:from,z:to}),
 K(big,640,82,[x+320,y+76],[X(big,0,41,58,{w:700,ls:-.025,p:[[from+3,[0,122],"land"],[from+20,[0,41],"hold"],[to-8,[0,41],"launch"],[to+2,[0,-46]]]})],{clip:1,S:3,pad:0,a:from+3,z:to+2})];
var S=[{id:"flight",name:"One flight",bg:{base:"#dfe6ec",g:[]},shot:{from:1,to:1,land:1,launch:0,drift:0},k:[
 V("Blender film",1280,720,[640,360],[],{bl:"shot",S:1.5}),
 ...T("It starts with","one parcel.",770,64,36,80),
 ...T("It finds its way through","every city.",770,64,88,123),
 ...T("It crosses","any distance.",800,64,148,198),
 ...T("It comes","right on time.",70,64,231,263),
 ...T("And it stops","at your door.",70,64,264,296)]}];
S.forEach((s,i)=>{s.from=CUT[i];s.len=CUT[i+1]-CUT[i]});
