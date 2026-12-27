// The film in After Effects. It is a row of ACTS that lie on top of each other; each act is: grounds (the way the first one opens is the scene change), words behind, a 3D comp, words in front.
// Nothing here has to be changed for another film: movement, words and timing come from motion.js through film.values (D.values). Voice, music and effects are added by ae-build.mjs.
var V=D.values,F=2,FACE={};
function at0(f){return f/FPS;}
function keyed(p,first,vals){if(vals.length==1){p.setValue(vals[0]);return;}var t=[],i;for(i=0;i<vals.length;i++)t.push((first+i)/FPS);p.setValuesAtTimes(t,vals);}
function one(a){var r=[],i;for(i=0;i<a.length;i++)r.push(a[i][0]);return r;}
function col3(v,k){var r=[],i;for(i=0;i<v.length;i++)r.push([v[i][k],v[i][k+1],v[i][k+2]]);return r;}
function col1(v,k){var r=[],i;for(i=0;i<v.length;i++)r.push(v[i][k]);return r;}
// ---------- card faces: open a comp named EDIT to change its words ----------
function live(l,v){var r=[],i;for(i=0;i<v.list.length;i++)r.push('"'+v.list[i]+'"');l.property("ADBE Text Properties").property("ADBE Text Document").expression="var A=["+r.join(",")+"];A[Math.min(A.length-1,Math.max(0,Math.round(time*"+FPS+")-"+v.from+"))]";}
function pivot(l,x,y){var p=pos(l).value;anc(l).setValue([x-p[0],y-p[1]]);pos(l).setValue([x,y]);return l;}
function faceComp(f){
 var c=comp("EDIT "+f.name,FO.scenes,Math.round(f.w*F),Math.round(f.h*F)),n=nul(c,"Size (do not change)",0,0),i,o,l;
 for(i=0;i<f.items.length;i++){o=f.items[i];
  if(o.k=="b"){l=shp(c,"Box "+(i+1),o.x,o.y);rect(l,"Box",o.w,o.h,o.r,{fill:o.col});}
  else{l=T(c,o.id,o.str);if(o.live){l.name=o.str+" (automatic)";live(l,o.live);l.motionBlur=false;}}
  if(o.pop!==undefined&&o.pop!==null){pivot(l,o.x,o.k=="b"?o.y:o.y-o.size*.35);SPR(scl(l),[[o.pop,[0,0]],[o.pop+.55,[100,100]]]);span(l,o.pop);}
  l.setParentWithJump(n);}
 scl(n).setValue([F*100,F*100]);return c;
}
function faceLayer(c,name){var k,g,l;if(!FACE[name]){for(k=0;k<V.FACES.length;k++)if(V.FACES[k].name==name)FACE[name]=faceComp(V.FACES[k]);}
 l=c.layers.add(FACE[name]);l.threeDLayer=true;l.collapseTransformation=false;l.motionBlur=false;g=l.property("ADBE Material Options Group");g.property("ADBE Accepts Lights").setValue(0);g.property("ADBE Casts Shadows").setValue(0);return l;}
// ---------- 3D: one null with a key per frame carries each object ----------
function control(c,name,rig){
 var l=c.layers.addNull(DUR);l.name=name;l.source.name=name;l.source.parentFolder=FO.parts;l.label=11;l.threeDLayer=true;anc(l).setValue([0,0,0]);
 keyed(pos(l),rig.a,col3(rig.v,0));keyed(scl(l),rig.a,col3(rig.v,3));keyed(rx(l),rig.a,col1(rig.v,6));keyed(ry(l),rig.a,col1(rig.v,7));keyed(rot(l),rig.a,col1(rig.v,8));span(l,at0(rig.a),at0(rig.b));return l;
}
function comp3(A){
 var c=comp3d("3D "+A.name),i,j,k,r,q,l,H,m,s;
 for(i=0;i<A.rigs.length;i++){r=A.rigs[i];if(r.b<=r.a)continue;H=control(c,r.name+" - control",r);
  for(j=0;j<r.kids.length;j++){q=r.kids[j];m=1;if(q.face){l=faceLayer(c,q.face);l.name=r.name+" - "+q.label+" (words)";m=1/F;}else l=glb(c,q.m,q.colour,r.name+" - "+q.label);
   l.setParentWithJump(H);s=[];for(k=0;k<q.ch[1].length;k++)s.push([q.ch[1][k][0]*m,q.ch[1][k][1]*m,q.ch[1][k][2]*m]);
   keyed(pos(l),q.a,q.ch[0]);keyed(scl(l),q.a,s);keyed(rx(l),q.a,one(q.ch[2]));keyed(ry(l),q.a,one(q.ch[3]));keyed(rot(l),q.a,one(q.ch[4]));span(l,at0(q.a),at0(q.b));}}
 return c;
}
// 3D models have no motion blur of their own: it is added on the comp. None on the first and last frame of an act, there is nothing before or after it
function stage(M,A){
 var l,m,a=1e9,b=0,j;for(j=0;j<A.rigs.length;j++)if(A.rigs[j].b>A.rigs[j].a){a=Math.min(a,A.rigs[j].a);b=Math.max(b,A.rigs[j].b);}if(b<=0)return;a=at0(a);b=at0(b);
 l=M.layers.add(comp3(A));l.name="3D "+A.name;l.motionBlur=false;l.label=9;l.property("ADBE Effect Parade").addProperty("CC Force Motion Blur").property(1).setValue(8);m=l.property("ADBE Effect Parade").property(1);
 K(m.property(3),[[a,0],[a+1/FPS,274,"H"],[b-1/FPS,0,"H"]]);K(m.property(4),[[a,0],[a+1/FPS,-137,"H"],[b-1/FPS,0,"H"]]);span(l,a,b);if(A.sh)shadow(l,A.sh[3]||"#101010",A.sh[0],A.sh[1],A.sh[2]*1.45);
}
// ---------- grounds. Their times are SECONDS; the movement of objects counts in FRAMES ----------
function pattern(c,P,colour){
 var l=shp(c,"Moving pattern",0,0),i,j,k,g,s,e,a,b,L;l.motionBlur=false;
 if(P.k=="rip"){pos(l).setValue([P.x,P.y]);L=P.gap*P.n;for(i=0;i<P.n;i++){g="Ring "+(i+1);ell(l,g,10,10,{stroke:colour,w:P.w});eSize(l,g).expression="var r=((time*"+P.v+"+"+(i*P.gap)+")%"+L+"+"+L+")%"+L+";[2*r,2*r]";}}
 else if(P.k=="rays"){pos(l).setValue([P.x,P.y]);for(i=0;i<P.n;i++){a=i/P.n*2*Math.PI;b=a+Math.PI/P.n;pth(l,"Ray "+(i+1),[[0,0],[2300*Math.cos(a),2300*Math.sin(a)],[2300*Math.cos(b),2300*Math.sin(b)]],null,null,true,{fill:colour});}rot(l).expression="time*"+P.v;}
 else{g=grp(l,"Shapes");s=P.k=="dots"?[[P.px/2,P.py/2,P.r*2,P.r*2]]:P.s;
  for(i=-1;i<=Math.ceil(W/P.px);i++)for(j=-1;j<=Math.ceil(H/P.py);j++)for(k=0;k<s.length;k++){vec(l,g).addProperty("ADBE Vector Shape - Rect");e=vec(l,g).property(vec(l,g).numProperties);e.property("ADBE Vector Rect Size").setValue([s[k][2],s[k][3]]);e.property("ADBE Vector Rect Position").setValue([i*P.px+s[k][0],j*P.py+s[k][1]]);e.property("ADBE Vector Rect Roundness").setValue(s[k][3]/2);}
  paint(l,g,{fill:colour});pos(l).expression="[(("+P.vx+"*time)%"+P.px+"+"+P.px+")%"+P.px+",(("+P.vy+"*time)%"+P.py+"+"+P.py+")%"+P.py+"]";}
 return l;
}
// one strong in-and-out move between two times that need not lie on whole frames
function exact(p,a,b,v,w){var e=new KeyframeEase(0,62.3),E=[],Z,i;p.setValuesAtTimes([a,b],[v,w]);for(i=0;i<p.keyInTemporalEase(1).length;i++)E.push(e);for(i=1;i<3;i++){p.setTemporalEaseAtKey(i,E,E);Z=[];while(Z.length<p.keyValue(i).length)Z.push(0);p.setSpatialTangentsAtKey(i,Z,Z);}}
function opening(M,G,name){
 var o=G.o,a=G.a,first=Math.ceil(G.a*FPS-.000001),m=shp(M,name,0,0),i,s,d,g,xy=[],r;m.label=11;
 if(o.k=="o"){ell(m,"Circle",10,10,{fill:"white"});s=[];for(i=0;i<o.v.length;i++){xy.push([o.v[i][0],o.v[i][1]]);r=Math.max(0,o.v[i][2]*2);s.push([r,r]);}keyed(pos(m),first,xy);keyed(eSize(m,"Circle"),first,s);}
 else if(o.k=="x"){rect(m,"Wiped",W*2.2,H*1.2,0,{fill:"white"});gpos(m,"Wiped").setValue([-W*1.1,H/2]);for(i=0;i<o.v.length;i++)xy.push([o.v[i][0],0]);keyed(pos(m),first,xy);}
 else if(o.k=="w"){s=o.up?1:-1;pth(m,"Wave",[[-20,s*H*4.3],[-20,s*220],[W+20,-s*160],[W+20,s*H*4.3]],[[0,0],[0,0],[-W*.3,s*460],[0,0]],[[0,0],[W*.3,-s*520],[0,0],[0,0]],true,{fill:"white"});exact(pos(m),a,a+o.d,[0,o.up?H:0],[0,o.up?-420:H+420]);}
 else if(o.k=="i"){for(i=0;i<V.DRIP.length;i++){d=V.DRIP[i];g="Drip "+(i+1);r=W/V.DRIP.length;rect(m,g,r*1.05,H*1.6,r*.52,{fill:"white"});exact(gpos(m,g),a+d.a,a+d.a+d.l,[d.x*W,-H*.8],[d.x*W,H*.59]);}}
 else if(o.k=="e"){pth(m,"Upper lid",[[-20,-H],[-20,-160],[W+20,-160],[W+20,-H]],[[0,0],[0,0],[-(W+40)/3,180],[0,0]],[[0,0],[(W+40)/3,180],[0,0],[0,0]],true,{fill:"white"});pth(m,"Lower lid",[[-20,H*2],[-20,H+160],[W+20,H+160],[W+20,H*2]],[[0,0],[0,0],[-(W+40)/3,-180],[0,0]],[[0,0],[(W+40)/3,-180],[0,0],[0,0]],true,{fill:"white"});
  exact(gpos(m,"Upper lid"),a,a+o.d,[0,0],[0,H*.65]);exact(gpos(m,"Lower lid"),a,a+o.d,[0,0],[0,-H*.65]);}
 return m;
}
function ground(M,G,name){
 var c=comp(name,FO.scenes),i,l,m;solid(c,"Colour",G.col);for(i=0;i<G.pat.length;i++)pattern(c,G.pat[i],G.col+"P");
 l=use(M,c,name);l.collapseTransformation=false;l.motionBlur=false;span(l,G.a,G.b);if(!G.o)return;
 m=opening(M,G,name+" - opening");m.moveBefore(l);l.setTrackMatte(m,TrackMatteType.ALPHA);span(m,G.a,G.b);
}
// ---------- words ----------
function title(M,w){
 var cx=w.x+w.w/2,cy=w.y-w.size*.35,n=nul(M,w.str+" - control",cx,cy),l=T(M,w.id,w.str,-cx,-cy),out=w.out>=DUR?DUR:w.out+.188;words(l,w.a,w.step,w.size);l.setParentWithJump(n);
 if(w.out<DUR)K(scl(n),[[w.out,[100,100]],[w.out+.3,[0,0],"E"]]);span(l,w.a,out);span(n,Math.max(0,w.a-.1),out);
}
function BUILD(M){
 var i,j,A;for(i=0;i<V.ACTS.length;i++){A=V.ACTS[i];
  for(j=0;j<A.grounds.length;j++)ground(M,A.grounds[j],"Ground "+A.name+(j?" "+(j+1):""));
  for(j=0;j<A.under.length;j++)title(M,A.under[j]);stage(M,A);for(j=0;j<A.over.length;j++)title(M,A.over[j]);
  M.markerProperty.setValueAtTime(A.a,new MarkerValue(A.name));}
}
