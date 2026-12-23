// The After Effects version. The part above BUILD is the same for every film made of rigs and faces. Every object is a GLB model lit by one environment light; every word is a live text layer.
// Movement, words and timing come from the film (D.values), so both versions use the same numbers.
var V=D.values,F=2,FACE={};
function at0(f){return f/FPS;}
function hideShadow(l){var g=l.property("ADBE Material Options Group");g.property("ADBE Accepts Lights").setValue(0);g.property("ADBE Casts Shadows").setValue(0);l.motionBlur=false;return l;}
function keyed(p,first,vals){if(vals.length==1){p.setValue(vals[0]);return;}var t=[],i;for(i=0;i<vals.length;i++)t.push((first+i)/FPS);p.setValuesAtTimes(t,vals);}
function one(a){var r=[],i;for(i=0;i<a.length;i++)r.push(a[i][0]);return r;}
// a 3D null that carries an object's movement, one key per frame. Turns never jump: half turns simply add up
function control(c,name,rig){
 var l=c.layers.addNull(DUR),t=[],v=[[],[],[],[],[]],f,q;l.name=name;l.source.name=name;l.source.parentFolder=FO.parts;l.label=11;l.threeDLayer=true;anc(l).setValue([0,0,0]);
 for(f=0;f<rig.v.length;f++){q=rig.v[f];t.push((rig.a+f)/FPS);v[0].push([q[0],q[1],q[2]]);v[1].push([q[3],q[3],q[3]]);v[2].push(q[4]);v[3].push(q[5]);v[4].push(q[6]);}
 pos(l).setValuesAtTimes(t,v[0]);scl(l).setValuesAtTimes(t,v[1]);rx(l).setValuesAtTimes(t,v[2]);ry(l).setValuesAtTimes(t,v[3]);rot(l).setValuesAtTimes(t,v[4]);span(l,at0(rig.a),at0(rig.b));return l;
}
function pivot(l,x,y){var p=pos(l).value;anc(l).setValue([x-p[0],y-p[1]]);pos(l).setValue([x,y]);return l;}
// words that change (typing, counting): the film's own list, one entry per frame from its first change
function live(l,v){var r=[],i;for(i=0;i<v.list.length;i++)r.push('"'+v.list[i]+'"');l.property("ADBE Text Properties").property("ADBE Text Document").expression="var A=["+r.join(",")+"];A[Math.min(A.length-1,Math.max(0,Math.round(time*"+FPS+")-"+v.from+"))]";}
// ---------- card faces: open a comp named EDIT to change its words ----------
function faceComp(f){
 var c=comp("EDIT "+f.name,FO.scenes,Math.round(f.w*F),Math.round(f.h*F)),n=nul(c,"Size (do not change)",0,0),i,o,l;
 for(i=0;i<f.items.length;i++){o=f.items[i];
  if(o.k=="b"){l=shp(c,"Box "+(i+1),o.x,o.y);rect(l,"Box",o.w,o.h,o.r,{fill:o.col});}
  else{l=T(c,o.id,o.str);if(o.live){l.name=o.str+" (automatic)";live(l,o.live);l.motionBlur=false;}
   if(o.pop!==undefined){pivot(l,o.x,o.y-o.size*.35);SPR(scl(l),[[o.pop,[0,0]],[o.pop+.55,[100,100]]]);span(l,o.pop);}}
  l.setParentWithJump(n);}
 scl(n).setValue([F*100,F*100]);return c;
}
// ---------- the 3D comp ----------
function comp3(C){
 var c=comp3d("3D "+C.name),i,j,k,r,q,l,H,b,has={},m;for(i=0;i<C.rigs.length;i++)has[C.rigs[i]]=1;
 for(i=0;i<V.RIGS.length;i++){r=V.RIGS[i];if(!has[r.name])continue;H=control(c,r.name+" - control",r);
  for(j=0;j<r.kids.length;j++){q=r.kids[j];b=/^\d/.test(q.label)?q.label:r.name+" - "+q.label;m=1;
   if(q.face){if(!FACE[q.face]){for(k=0;k<V.FACES.length;k++)if(V.FACES[k].name==q.face)FACE[q.face]=faceComp(V.FACES[k]);}
    l=c.layers.add(FACE[q.face]);l.name=b+" (words)";l.threeDLayer=true;l.collapseTransformation=false;hideShadow(l);m=1/F;}
   else l=glb(c,q.m,q.colour,b);
   l.setParentWithJump(H);var S=q.ch[1],s2=[];for(k=0;k<S.length;k++)s2.push([S[k][0]*m,S[k][1]*m,S[k][2]*m]);
   keyed(pos(l),q.a,q.ch[0]);keyed(scl(l),q.a,s2);keyed(rx(l),q.a,one(q.ch[2]));keyed(ry(l),q.a,one(q.ch[3]));keyed(rot(l),q.a,one(q.ch[4]));span(l,at0(q.a),at0(q.b));}}
 return c;
}
// ---------- grounds ----------
function starPath(l,g,x,y,r){var q=r*.16,e=r*.4,s=new Shape();vec(l,g).addProperty("ADBE Vector Shape - Group");s.vertices=[[x,y-r],[x+r,y],[x,y+r],[x-r,y]];s.outTangents=[[q,r-e],[e-r,q],[-q,e-r],[r-e,-q]];s.inTangents=[[-q,r-e],[e-r,-q],[q,e-r],[r-e,q]];s.closed=true;vec(l,g).property(vec(l,g).numProperties).property("ADBE Vector Shape").setValue(s);}
function pattern(name,L){
 var c=comp("Pattern - "+name,FO.parts),n,l,g,i,j,k,s,q,o;
 for(n=0;n<L.length;n++){o=L[n];l=shp(c,"Layer "+(n+1),0,0);g=grp(l,"Shapes");
  for(i=-1;i<o.nx-1;i++)for(j=-1;j<o.ny-1;j++)for(k=0;k<o.s.length;k++){s=o.s[k];var x=s[1]+i*o.px,y=s[2]+j*o.py;
   if(s[0]=="r"){vec(l,g).addProperty("ADBE Vector Shape - Rect");q=vec(l,g).property(vec(l,g).numProperties);q.property("ADBE Vector Rect Size").setValue([s[3],s[4]]);q.property("ADBE Vector Rect Position").setValue([x,y]);q.property("ADBE Vector Rect Roundness").setValue(s[5]);}
   else starPath(l,g,x,y,s[3]);}
  paint(l,g,{fill:"white"});l.motionBlur=false;pos(l).expression="[(("+o.vx+"*time)%"+o.px+"+"+o.px+")%"+o.px+",(("+o.vy+"*time)%"+o.py+"+"+o.py+")%"+o.py+"]";}
 return c;
}
function grounds(M){
 var i,g,l,m,w,a,b,z,PT={},c,x,y,d,cw=W/V.GX,ch=H/V.GY,nm;
 for(i=0;i<V.GR.length;i++){g=V.GR[i];if(!PT[g[1]])PT[g[1]]=pattern(g[1],V.PAT[g[1]]);
  c=comp("Ground "+(i+1)+" - "+g[0],FO.scenes);solid(c,"Colour",g[0]);l=c.layers.add(PT[g[1]]);l.name="Moving pattern";l.motionBlur=false;tint(l,g[0]+"P");
  a=g[2];b=g[3];l=use(M,c,"Ground "+(i+1)+" - "+g[0]);l.collapseTransformation=false;l.motionBlur=false;span(l,a,b);w=g[4];if(!w)continue;z=a+g[5];
  m=shp(M,"Ground "+(i+1)+" - opening shape",w[0]=="c"?w[1]:0,w[0]=="c"?w[2]:0);
  if(w[0]=="c"){ell(m,"Circle",10,10,{fill:"white"});K(eSize(m,"Circle"),[[a,[0,0]],[z,[2680,2680],"E"]]);}
  else if(w[0]=="g"){for(x=0;x<V.GX;x++)for(y=0;y<V.GY;y++){d=a+.055*Math.sqrt((x-w[1])*(x-w[1])+(y-w[2])*(y-w[2]));nm="Cell "+(x+1)+"-"+(y+1);rect(m,nm,10,10,0,{fill:"white"});gpos(m,nm).setValue([(x+.5)*cw,(y+.5)*ch]);keysExact(rSize(m,nm),d,d+g[5],[cw*1.02,ch*1.02]);}}
  else if(w[1]>0){pth(m,"Wave",[[-20,3000],[-20,260],[1940,260],[1940,3000]],[[0,0],[0,0],[-653.3,-346.7],[0,0]],[[0,0],[653.3,-346.7],[0,0],[0,0]],true,{fill:"white"});K(pos(m),[[a,[0,1080]],[z,[0,-420],"E"]]);}
  else{pth(m,"Wave",[[-20,-3000],[-20,-260],[1940,-260],[1940,-3000]],[[0,0],[0,0],[-653.3,346.7],[0,0]],[[0,0],[653.3,346.7],[0,0],[0,0]],true,{fill:"white"});K(pos(m),[[a,[0,0]],[z,[0,1500],"E"]]);}
  m.moveBefore(l);l.setTrackMatte(m,TrackMatteType.ALPHA);span(m,a,b);m.label=11;}
}
// one size key pair that need not sit on whole frames, so the cells open as softly as in the film
function keysExact(p,a,b,v){p.setValuesAtTimes([a,b],[[0,0],v]);var e=new KeyframeEase(0,62.3);p.setTemporalEaseAtKey(1,[e,e],[e,e]);p.setTemporalEaseAtKey(2,[e,e],[e,e]);}
// ---------- words on the picture ----------
function title(M,w){
 var cx=w[2]+w[10]/2,cy=w[3]-w[4]*.35,n=nul(M,w[1]+" - control",cx,cy),l=T(M,w[0],w[1],-cx,-cy),out=w[9]>90?DUR:w[9]+.236;words(l,w[7],w[8],w[4]);l.setParentWithJump(n);
 if(w[9]<90)K(scl(n),[[w[9],[100,100]],[w[9]+.32,[0,0],"E"]]);span(l,w[7],out);span(n,0,out);return l;
}
function BUILD(M){
 var i,l,C;grounds(M);
 for(i=0;i<V.UNDER.length;i++)title(M,V.WORDS[V.UNDER[i]]);
 for(i=0;i<V.COMPS.length;i++){C=V.COMPS[i];l=place3d(M,comp3(C),C.name+" (GLB)");shadow(l,"#00180e",C.sh[0],C.sh[1],C.sh[2]*1.45);l.label=9;}
 for(i=0;i<V.OVER.length;i++)title(M,V.WORDS[V.OVER[i]]);
 var mk=[[0,"One cell"],[2.83,"Ask for a sheet"],[5.09,"The sheet"],[7.02,"The formula"],[9.6,"The chart"],[11.68,"The team"],[14.0,"Offline"],[16.6,"Logo"],[17.8,"Start with one cell"]];for(i=0;i<mk.length;i++)M.markerProperty.setValueAtTime(mk[i][0],new MarkerValue(mk[i][1]));
}
