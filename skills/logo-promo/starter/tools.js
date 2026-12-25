// Helpers for scenes.js. Every one returns plain keys, so the browser and After Effects get the same movement.
// keys: [[frame, value, curve to the next key], ...]
var CURVES={flow:[.7,0,.3,1],        // one shape becomes another (the only curve for changing outlines)
 fall:[1/3,0,2/3,1/3],rise:[1/3,2/3,2/3,1],   // gravity: down, up. Move x and y in two nested groups
 sinIn:[.47,0,.745,.715],sinOut:[.39,.575,.565,1]};   // a flat thing turning
// comes in and goes a little too far once: scale or any number
var pop=(f,len,to=1,from=0,over=.13)=>[[f,from,"land"],[f+len*.6,to+(to-from)*over,"flow"],[f+len,to]];
// goes away: small breath in, then gone
var gone=(f,len,from=1)=>[[f,from,"flow"],[f+len*.35,from*1.1,"launch"],[f+len,0]];
// hits the ground on frame f: flat, tall, normal. power 1 = a ball, .4 = something stiff, .15 = metal. Its origin must be at its foot.
// Something soft stays on the ground while it is flat: let the next arc() start 2 frames after the hit
var hit=(f,power=1)=>[[f,[1,1],"land"],[f+2,[1+.32*power,1-.32*power],"flow"],[f+5,[1-.12*power,1+.15*power],"flow"],[f+10,[1,1]]];
// jumps on frame f: ducks for d frames before it, stretches while it flies
var leap=(f,d=7,power=1)=>[[f-d,[1,1],"flow"],[f-2,[1+.22*power,1-.26*power],"land"],[f+3,[1-.16*power,1+.24*power],"flow"],[f+11,[1,1]]];
// joins several key lists of one property, in time order
var then=(...L)=>{var o=[];L.forEach(k=>k.forEach(x=>{var e=o[o.length-1];if(e&&x[0]<=e[0]+.01)o[o.length-1]=[e[0],x[1],x[2]];else o.push(x)}));return o};
// height of something thrown: from y0 up by h, lands on y1. frames f to f+len
var arc=(f,len,y0,h,y1)=>{var up=Math.sqrt(h),dn=Math.sqrt(Math.max(1,h+(y1-y0))),m=f+len*up/(up+dn);return[[f,y0,"rise"],[m,y0-h,"fall"],[f+len,y1]]};
var ys=(k,x=0)=>k.map(v=>[v[0],[x,v[1]],v[2]]),xs=(k,y=0)=>k.map(v=>[v[0],[v[1],y],v[2]]);   // a number track as a position
// outlines with the same number of points, so they can change into each other: circle or oval, box, any 4 corners
var c4=(rx,ry=rx,x=0,y=0)=>{var k=.5523,a=rx*k,b=ry*k;return`M${x} ${y-ry}C${x+a} ${y-ry} ${x+rx} ${y-b} ${x+rx} ${y}C${x+rx} ${y+b} ${x+a} ${y+ry} ${x} ${y+ry}C${x-a} ${y+ry} ${x-rx} ${y+b} ${x-rx} ${y}C${x-rx} ${y-b} ${x-a} ${y-ry} ${x} ${y-ry}Z`};
var q4=(a,b,c,d)=>`M${a[0]} ${a[1]}`+[[a,b],[b,c],[c,d],[d,a]].map(([u,v])=>`C${u[0]+(v[0]-u[0])/3} ${u[1]+(v[1]-u[1])/3} ${u[0]+(v[0]-u[0])*2/3} ${u[1]+(v[1]-u[1])*2/3} ${v[0]} ${v[1]}`).join("")+"Z";
// one part of the logo at its true place. LOGO comes from logo.js (tools/logo.mjs), AT = [x of its middle, y of its middle, width on screen]
var LK=()=>AT[2]/LOGO.w,LX=x=>AT[0]+(x-LOGO.w/2)*LK(),LY=y=>AT[1]+(y-LOGO.h/2)*LK();
var part=(i,o={})=>({t:"g",n:LOGO.parts[i].n,p:[LX(LOGO.parts[i].x),LY(LOGO.parts[i].y)],s:LK(),k:[{t:"p",n:LOGO.parts[i].n+" shape",d:LOGO.parts[i].d,f:LOGO.parts[i].f}],...o});
