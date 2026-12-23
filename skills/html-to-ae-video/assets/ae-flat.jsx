// Flat 2D look: helpers for vector objects made of shape and text layers. Added in front of scenes.jsx by ae-build.mjs; a scene may define its own version.
// Order inside an object: control (keys the user moves) > float (gentle movement) > flip (turning over) > shape and words.
function kid(l,p,x,y,s){l.setParentWithJump(p);pos(l).setValue([x||0,y||0]);if(s!==undefined)scl(l).setValue([s,s]);return l;}
function fx(l){return l.property("ADBE Effect Parade");}
function soft(l,op,dist,blur,c){shadow(l,c||"#101830",op,dist,blur);return l;} // soft shadow under a flat object, for example soft(l,.26,44,100)
function plate(c,name,p,w,h,r,fill){var l=shp(c,name,0,0);rect(l,"Shape",w,h,r,{fill:fill});return kid(l,p,0,0);} // r is the corner radius
function plateSize(l){return rSize(l,"Shape");}
function plateRound(l){return vec(l,"Shape").property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Roundness");}
function plateFill(l){return fillC(l,"Shape");} // colours as keys: K(plateFill(l),[[0,col("a").concat([1])],[2,col("b").concat([1]),"H"]])
function card(name,w,h){return comp(name,FO.scenes,w,h);} // a comp for the words on an object: call it "EDIT ..." so the user finds it
function onto(c,face,p,name,a,b){var l=c.layers.add(face);l.name=name;l.collapseTransformation=true;l.motionBlur=true;kid(l,p,0,0);if(a!==undefined)span(l,a,b);return l;}
function floating(l,ax,ay,i){pos(l).expression="value+["+ax+"*Math.sin(time*1.1+"+(i||0)+"),"+ay+"*Math.sin(time*1.4+"+((i||0)*1.7)+")]";return l;}
// turns a card over between a and b; swap its words and colour at the middle. More flips on the same null: pass them together, flipK(n,[[a,b],[a2,b2,"y"]])
function flipK(l,list){var k=[],i,f,m,t;for(i=0;i<list.length;i++){f=list[i];m=(f[0]+f[1])/2;t=f[2]=="y"?[100,3]:[3,100];k.push([f[0],[100,100],"H"]);k.push([m,t,"I"]);k.push([f[1],[100,100],"O"]);}K(scl(l),k);return l;}
