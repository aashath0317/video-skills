// SAMPLE, invented brand "bibo" (toys), 5 s. Idea: a ball bounces along, letters pop up where it lands, and the ball stays on top of the i as its dot. Replace everything below for a new brand.
var FILM={name:"Bibo logo promo",font:{css:"FilmFont,sans-serif",base:.3638,ae:{500:"Inter-Medium",600:"Inter-SemiBold",700:"Inter-Bold"}}};
var LEN=125,GROUND="#f6f1e7",INK="#1f2a44",BALL="#ff5a36";
var AT=[640,350,500],u=LK(),G=LY(LOGO.h),r=13*u,B=k=>LX([8,124,234,92][k]);   // G = the ground, B = where the ball lands: b, b, o, i
var L=[11,25,38,54],P=k=>LOGO.parts[k];                                        // frames of the landings
// the ball: sideways evenly, up and down with gravity, squashed at its foot
var foot=then([[-2,-330,"fall"],[L[0],0,"hold"]],...[0,1,2].map(k=>arc(L[k]+2,L[k+1]-L[k]-2,0,[150,130,170][k],0)),[[L[3]+2,0,"land"],[L[3]+9,-(110-27)*u-26,"flow"],[L[3]+16,-(110-27)*u]]);
var ball={t:"g",n:"Ball - sideways",p:xs([[-2,B(0)-130,"lin"],[L[0],B(0),"hold"],...[0,1,2].flatMap(k=>[[L[k]+2,B(k),"lin"],[L[k+1],B(k+1),"hold"]])],G),k:[{t:"g",n:"Ball - up and down",p:ys(foot),k:[{t:"g",n:"Ball - squash",s:then(hit(L[0],.8),hit(L[1],.8),hit(L[2],.8),hit(L[3],1)),k:[{t:"e",n:"Ball",p:[0,-r],rr:[r,r],f:BALL}]}]}]};
// a stem pops out of the ground on frame f
var stem=(i,f)=>({t:"g",n:"Stem "+i,a:f,p:[LX(P(i).x),G],s:[[f,[1,0],"land"],[f+6,[.9,1.14],"flow"],[f+11,[1,1]]],k:[{t:"g",n:"Stem from its foot",p:[0,-(P(i).h/2)*u],s:u,k:[{t:"p",n:"Stem shape",d:P(i).d,f:P(i).f}]}]});
// a round letter runs out of its stem as a thick line: the same ring as in the logo (middle radius 26, 16 thick)
var ring=(i,f,from)=>({t:"g",n:"Ring "+i,a:f,p:[LX(P(i).x),LY(P(i).y)],r:from,s:u,k:[{t:"p",n:"Ring line",d:c4(26),st:INK,sw:16,tr:[[f,0,"flow"],[f+15,1]]}]});
var dust=(f,x)=>[[-1,38,30],[1,34,38],[1,58,18]].map(([d,w,h],i)=>({t:"g",n:"Dust "+f+" "+(i+1),a:f,z:f+16,p:[[f,[x+d*8,G-4],"lin"],[f+15,[x+d*w,G-4]]],k:[{t:"e",n:"Dot",p:ys(arc(f,15,0,h,0)),rr:[[f,[5,5],"launch"],[f+15,[0,0]]],f:BALL}]}));
var K=[{t:"g",n:"Camera",p:[[0,[600,560]],[54,[600,560],"flow"],[80,[640,G]]],s:[[0,1.55],[54,1.55,"flow"],[80,1]],k:[{t:"g",n:"Stage",p:[-640,-G],k:[
 ...L.flatMap((f,k)=>dust(f,B(k))),
 stem(0,L[0]+1),ring(1,L[0]+7,180),stem(4,L[1]+1),ring(5,L[1]+7,180),ring(6,L[2]+1,180),stem(3,L[3]+2),ball]}]}];
