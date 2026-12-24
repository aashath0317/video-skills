// 3D views in After Effects: a comp with real GLB models, the film's lens and one matched environment light. Same numbers and curves as view3d.js. Do not change this per film.
var LENS3=1700,IT3={},FO3=null;
function item3(path){if(IT3[path])return IT3[path];var f=new File(ROOT+path);if(!f.exists)throw Error("Missing "+path+": run node make3d.mjs");if(!FO3)FO3=app.project.items.addFolder("3D models and light");var i=app.project.importFile(new ImportOptions(f));i.parentFolder=FO3;IT3[path]=i;return i}
function t3(l,n){return l.property("ADBE Transform Group").property(n)}
// one value or a track, on one property; f turns a film value into the After Effects one
function set3(p,v,f){if(isTr(v))kf(p,mapT(v,f));else p.setValue(f(v))}
function turn3(l,q){if(q.rx!=null)set3(t3(l,"ADBE Rotate X"),q.rx,function(v){return v});if(q.ry!=null)set3(t3(l,"ADBE Rotate Y"),q.ry,function(v){return v});if(q.rz!=null)set3(t3(l,"ADBE Rotate Z"),q.rz,function(v){return v})}
// giving a layer a parent makes After Effects turn and move it to stay where it was: put it exactly where it belongs instead
function in3(l,par,anchor,at,s){if(par)l.parent=par;t3(l,"ADBE Anchor Point").setValue(anchor);t3(l,"ADBE Position").setValue(at);t3(l,"ADBE Scale").setValue([s,s,s]);t3(l,"ADBE Orientation").setValue([0,0,0]);t3(l,"ADBE Rotate X").setValue(0);t3(l,"ADBE Rotate Y").setValue(0);t3(l,"ADBE Rotate Z").setValue(0);return l}
function null3(c,name,par,at){var l=c.layers.addNull(c.duration);l.name=name;l.threeDLayer=true;l.label=11;return in3(l,par,[0,0,0],at,100)}
function sizes3(q){var s=nn(q.s,1),y=q.sy;if(y==null)return{v:s,f:function(v){return[v*100,v*100,v*100]}};if(!isTr(y))return{v:s,f:function(v){return[v*100,v*100*y,v*100]}};if(isTr(s))throw Error(q.n+": give keys to s or to sy, not to both");return{v:y,f:function(v){return[s*100,s*100*Math.max(v,.0001),s*100]}}}
function view3d(q,len){var S0=nn(q.S,2.5),V=pc("3D - "+q.n,q.w,q.h,0,S0,len),c=V.c,W=c.width,H=c.height,i,o,N,g,F,Q;if(!q.bl){c.renderer="ADBE Calder";if(c.renderer!="ADBE Calder")throw Error("The Advanced 3D renderer is not available in this After Effects")}
 var h=q.bl?clip3(c,q):c.layers.add(item3("models/light.hdr"));if(!q.bl)h.name="Studio light image (hidden)";if(q.bl&&!anyFace(q))return V;var cam=c.layers.addCamera("Camera",[W/2,H/2]);cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(LENS3*S0);t3(cam,"ADBE Anchor Point").setValue([W/2,H/2,0]);t3(cam,"ADBE Position").setValue([W/2,H/2,-LENS3*S0]);
 if(!q.bl){var e=c.layers.addLight("Environment light",[W/2,H/2]);e.lightType=LightType.ENVIRONMENT;e.lightSource=h;h.enabled=false;var L=e.property("ADBE Light Options Group");L.property("ADBE Light Intensity").setValue(LIGHT.power||100);L.property("ADBE Casts Shadows").setValue(0)}
 var R=null3(c,q.n+" - TURN ALL",null,[W/2,H/2,0]);t3(R,"ADBE Scale").setValue([S0*100,S0*100,S0*100]);turn3(R,q);
 for(i=0;i<q.k.length;i++){o=q.k[i];if(q.bl&&!o.face)continue;N=null3(c,o.n+" - control",R,[0,0,0]);if(o.p)set3(t3(N,"ADBE Position"),o.p,function(v){return[v[0],v[1],v[2]||0]});var z=sizes3(o);set3(t3(N,"ADBE Scale"),z.v,z.f);turn3(N,o);
  if(!q.bl){g=c.layers.add(item3("models/"+o.m+"_"+o.c+".glb"));g.name=o.n;g.threeDLayer=true;in3(g,N,[0,0,0],[0,0,0],100);span(g,o.a==null?0:o.a,o.z==null?len:o.z,len)}
  if(o.face){F=o.face;Q=pc("EDIT "+q.n+" - "+o.n,F.w,F.h,0,S0,len);layers(Q,Q.r,F.k,0,len);if(F.q)corners3(Q,F);var l=c.layers.add(Q.c);l.name=o.n+" - words and drawings";l.threeDLayer=true;in3(l,N,[Q.c.width/2,Q.c.height/2,0],[F.x||0,F.y||0,-F.z],100/S0);var m=l.property("ADBE Material Options Group");m.property("ADBE Accepts Lights").setValue(0);m.property("ADBE Casts Shadows").setValue(0);if(q.bl)tr(l,"o").expression="// seen only from the front: a Blender clip cannot cover words that have turned away\nvar n=toWorldVec([0,0,-1]),p=toWorld(anchorPoint),c=[thisComp.width/2,thisComp.height/2,"+(-LENS3*S0)+"];dot(n,c-p)>0?value:0";span(l,o.a==null?0:o.a,o.z==null?len:o.z,len)}}
 return V}
// round corners of a face: a shape on top that keeps only what is inside it
function corners3(Q,F){var l=sh(Q,Q.r,"Round corners",0,0,[{r:[0,0,F.w,F.h,F.q],f:"#ffffff"}]);l.blendingMode=BlendingMode.STENCIL_ALPHA}
// models have no motion blur of their own: it is added on the view, and then the soft shadow
function finish3d(l,q,S0,a,z){l.motionBlur=false;var e,i,p;if(!q.bl){e=fx(l,"CC Force Motion Blur");e.property(1).setValue(8);for(i=3;i<=4;i++){p=e.property(i);kf(p,[[a,0,"hold"],[a+2,i==3?90:-45,"hold"],[z-2,0,"hold"],[z,0]])}}
 if(q.sh){e=fx(l,"ADBE Drop Shadow");e.property(1).setValue(hex(q.sh[2]));e.property(2).setValue(q.sh[3]*255);e.property(3).setValue(180);e.property(4).setValue(q.sh[0]*S0);e.property(5).setValue(q.sh[1]*S0*1.45)}}

// a clip made in Blender: numbered pictures with see-through ground, one per frame of the film
function anyFace(q){for(var i=0;i<q.k.length;i++)if(q.k[i].face)return true;return false}
function clip3(c,q){var d=new Folder(ROOT+"render3d/pass/"+q.bl),F=d.getFiles("*.png");if(!F.length)throw Error("Missing the Blender clip "+q.bl);F.sort(function(a,b){return a.name<b.name?-1:1});var io=new ImportOptions(F[0]);io.sequence=true;io.forceAlphabetical=false;var it=app.project.importFile(io);it.name="Blender - "+q.bl;it.mainSource.conformFrameRate=25;if(!FO3)FO3=app.project.items.addFolder("Blender clips");it.parentFolder=FO3;
 if(it.mainSource.hasAlpha)it.mainSource.alphaMode=AlphaMode.STRAIGHT;var l=c.layers.add(it);l.name="Blender clip - "+q.bl;l.startTime=parseInt(F[0].name,10)/25;t3(l,"ADBE Position").setValue([c.width/2,c.height/2]);var k=c.width/it.width*100;t3(l,"ADBE Scale").setValue([k,k]);return l}
