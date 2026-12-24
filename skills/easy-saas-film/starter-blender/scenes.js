// One shot made in Blender, with live words on top. Invented brand. Frames at 25 per second, 1280 x 720 units.
var FILM={name:"BlenderShot",brand:"#ffc56b",ink:"#ffffff",font:{css:"DMS,sans-serif",base:.341,ae:{400:"DMSans24pt-Regular",500:"DMSans24pt-Medium",600:"DMSans24pt-SemiBold",700:"DMSans24pt-Bold"}}};
var CUT=[0,130];
var K=(n,w,h,p,k,o)=>({t:"c",n,w,h,p,k,...o}),X=(str,x,y,z,o)=>({t:"x",n:str,str,p:[x,y],z,w:600,c:"#ffffff",al:"l",...o}),R=(n,x,y,w,h,q,f,o)=>({t:"r",n,p:[x+w/2,y+h/2],w,h,q,f,...o}),V=(n,w,h,p,k,o)=>({t:"v",n,w,h,p,k,...o});
var LOGO={w:10,h:10,k:[]};
var S=[{id:"vault",name:"Every block, locked",bg:{base:"#03070d",g:[]},shot:{from:1,to:1,land:1,launch:0,drift:0},k:[
 V("Blender shot",1280,720,[640,360],[],{bl:"shot",S:1.5}),
 K("Line 1",700,100,[422,106],[X("Every block.",0,50,68,{w:600,ls:-.02,p:[[60,[0,150],"land"],[78,[0,50]]]})],{clip:1,S:3,pad:0,a:60}),
 K("Line 2",700,100,[422,184],[X("Locked.",0,50,68,{w:700,ls:-.02,c:"#ffc56b",p:[[78,[0,150],"land"],[94,[0,50]]]})],{clip:1,S:3,pad:0,a:78})]}];
S.forEach((s,i)=>{s.from=CUT[i];s.len=CUT[i+1]-CUT[i]});
