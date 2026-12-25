// Cyber transitions on top of finished scene cuts (see references/cyber-transitions.md; switched on by ae/transitions.json): adjustment layers in the MASTER comp, only effects that After Effects brings along.
// from, at: where the zoom aims before and after the cut, as a part of width and height ([.5,.5] = middle). Aim at the object, never at an empty place.
// big: how large the new scene starts when zooming out (340). Smaller when a white screen would fill the picture and flash.
// CUTS: [{f:cut frame, kind:"lens"|"spin"|"strips", dir:"in"|"out" | "left"|"right"|"up"|"down", twist:0|1, power:1}]
function cyber(M,CUTS){var P=app.project,F=M.frameRate,W=M.width,H=M.height,HARD=BlendingMode.HARD_LIGHT,maps={},FO=P.items.addFolder("Transitions"),n=0;
 function T(f){return f/F}
 function adj(name,a,b){var l=M.layers.addSolid([1,1,1],name,W,H,1,M.duration);l.source.parentFolder=FO;l.adjustmentLayer=true;l.inPoint=T(a);l.outPoint=T(b);l.label=9;return l}
 /* adding an effect makes references to the earlier ones invalid: fetch them again by name */
 function fx(l,m,set,name){var e=l.property("ADBE Effect Parade").addProperty(m);if(name)e.name=name;for(var k in set)e.property(k).setValue(set[k]);return e}
 // two keys. fast "end": slow start, top speed at the second key. fast "start": top speed at the first key, long soft landing. fast "both": eased at both ends
 function two(p,f0,v0,f1,v1,fast,soft){p.setValueAtTime(T(f0),v0);p.setValueAtTime(T(f1),v1);var avg=(v1-v0)/T(f1-f0),z=new KeyframeEase(0,soft||60),q=new KeyframeEase(fast=="both"?0:avg*2.6,fast=="both"?45:14),a=p.nearestKeyIndex(T(f0)),b=p.nearestKeyIndex(T(f1));
  p.setTemporalEaseAtKey(a,[z],[fast=="start"?q:z]);p.setTemporalEaseAtKey(b,[fast=="end"?q:z],[z])}
 function tile(l,w,h){fx(l,"ADBE Tile",{"Output Width":w,"Output Height":h||w,"Mirror Edges":1},"Mirror edges")}
 function trans(l,sh){var e=fx(l,"ADBE Geometry2",{"Shutter Angle":sh,"Sampling":2},"Move");e.property("Use Composition\u2019s Shutter Angle").setValue(0);return e}
 function chroma(c,a,b,max,ang){var l=adj(c+" colour split",a,b),e;l.blendingMode=HARD;fx(l,"ADBE Tile",{"Output Width":105,"Mirror Edges":1});fx(l,"ADBE Tint",{"Map Black To":[1,0,0,1],"Map White To":[0,0,1,1]});e=fx(l,"ADBE Emboss",{"Contrast":80,"Direction":ang},"Colour split");return[l,e.property("Relief")]}
 function zoom(c,q){var cut=q.f,out=q.dir=="out",spin=q.kind=="spin",turns=spin||q.twist,A=cut-8,B=cut+(spin?26:30),s=q.power||1,l,e,k,p0=q.from||[.5,.5],p1=q.at||[.5,.5];p0=[p0[0]*W,p0[1]*H];p1=[p1[0]*W,p1[1]*H];function aim(e,p){e.property("Anchor Point").setValue(p);e.property("Position").setValue(p)}
  l=adj(c+" zoom before",A,cut);tile(l,out?300:160);e=trans(l,180);aim(e,p0);two(e.property("Scale Height"),A,100,cut+1,out?6:360,"end",55);if(spin||q.twist)two(e.property("Rotation"),A,0,cut+1,(spin?130:32)*(out?1:-1),"end",55);
  if(!spin){l=adj(c+" zoom blur",A,cut);e=fx(l,"ADBE Radial Blur",{"Type":2,"Antialiasing (Best Quality)":2,"Center":p0});two(e.property("Amount"),A,0,cut,10,"end",55);
   l=adj(c+" lens before",A,cut);tile(l,220);e=fx(l,"ADBE Optics Compensation",{"Reverse Lens Distortion":1,"View Center":p0});two(e.property("Field Of View (FOV)"),A,0,cut,145*s,"end",50);if(q.twist){e=fx(l,"ADBE Twirl",{"Twirl Radius":60,"Twirl Center":p0});two(e.property("Angle"),A,0,cut,-30,"end",50)}}
  l=adj(c+" zoom after",cut,B);/* a small picture that also turns needs a much taller mirror, or black corners show */ tile(l,out?160:300,out?160:(turns?440:300));e=trans(l,180);aim(e,p1);two(e.property("Scale Height"),cut,out?(q.big||340):(turns?46:34),cut+(out?20:13),100,"start",out?78:62);if(spin||q.twist)two(e.property("Rotation"),cut,(spin?-150:-55)*(out?1:-1),cut+(out?22:14),0,"start",out?78:62);
  if(!spin){var sl=fx(l,"ADBE Slider Control",{},"Shake");two(sl.property("Slider"),cut,34*s,B-2,0,"start",70);e=l.property("ADBE Effect Parade").property("Move");e.property("Position").expression='var a=effect("Shake")(1);seedRandom('+(cut%97)+',true);var w=wiggle(6,a)-value;value+w*Math.min(1,a/2)';
   l=adj(c+" lens after",cut,B);tile(l,220);e=fx(l,"ADBE Optics Compensation",{"Reverse Lens Distortion":1,"View Center":p1});two(e.property("Field Of View (FOV)"),cut,145*s,B-1,0,"start",80);if(q.twist){e=fx(l,"ADBE Twirl",{"Twirl Radius":60,"Twirl Center":p1});two(e.property("Angle"),cut,28,cut+20,0,"start",70)}}
  k=chroma(c,A,cut+18,0,90);two(k[1],A,0,cut,spin?5:8,"both");two(k[1],cut,spin?5:8,cut+17,0,"both")}
 // moving bands: grey = stays, light and dark = pushed to the two sides
 function bands(kind){if(maps[kind])return maps[kind];var R=[31,7,19,53,11,71],D=kind=="lines"?[[1,900],[1,1300]]:kind=="smear"?[[260,900],[760,700]]:[[130,1100],[420,800],[900,900]],X=P.items.addComp("Glitch "+kind,W,H,1,2,F),i,l;X.parentFolder=FO;
  for(i=0;i<D.length;i++){l=X.layers.addSolid([.5,.5,.5],"Bands "+(i+1),W,H,1);l.source.parentFolder=FO;l.blendingMode=i==0?BlendingMode.NORMAL:(kind=="smear"?BlendingMode.SCREEN:(i%2?BlendingMode.OVERLAY:BlendingMode.HARD_LIGHT));fx(l,"ADBE Fractal Noise",{"Noise Type":1,"Contrast":D[i][1],"Brightness":kind=="smear"?-420:(kind=="lines"?-10:0),"Overflow":1,"Uniform Scaling":0,"Scale Width":10000,"Scale Height":D[i][0],"Complexity":kind=="lines"?1:3});
   l.property("ADBE Effect Parade").property(1).property("Evolution").expression="Math.floor(time*12)*"+(97+R[i]*3)}
  return maps[kind]=X}
 function map(c,kind,a,b,off){var l=M.layers.add(bands(kind));l.name=c+" map "+kind;l.startTime=T(a)-off;l.inPoint=T(a);l.outPoint=T(b);l.label=9;return l}
 function strips(c,q){var cut=q.f,A=cut-11,B=cut+19,s=q.power||1,v=q.dir=="up"||q.dir=="down",g=q.dir=="left"||q.dir=="up"?-1:1,D=v?H:W,l,m,e,k,ax=v?1:0,off=(n%4)*.12;
  function slide(l,f0,d0,f1,d1,fast){tile(l,v?100:260,v?260:100);var e=trans(l,120),x=fx(l,"ADBE Slider Control",{},"Shift");two(x.property("Slider"),f0,d0,f1,d1,fast,72);e=l.property("ADBE Effect Parade").property("Move");e.property("Position").expression='var d=effect("Shift")(1);'+(v?"[value[0],value[1]+d]":"[value[0]+d,value[1]]")}
  l=adj(c+" slide before",A,cut);slide(l,A,0,cut,g*D*.62,"end");l=adj(c+" slide after",cut,B);slide(l,cut,-g*D*(q.enter||.38),cut+17,0,"start");
  m=map(c,"push",A+2,B-4,off);m.enabled=false;l=adj(c+" pushed strips",A+2,B-4);tile(l,130,110);e=fx(l,"ADBE Displacement Map",{"Displacement Map Behavior":2,"Edge Behavior":1});e.property("Displacement Map Layer").setValue(m.index);e.property("Use For Horizontal Displacement").setValue(5);e.property("Use For Vertical Displacement").setValue(11);
  k=e.property("Max Horizontal Displacement");two(k,A+2,0,cut,150*s,"both");two(k,cut,150*s,B-5,0,"both");
  m=map(c,"smear",cut-6,cut+8,off);l=adj(c+" streaks",cut-6,cut+8);fx(l,"ADBE Minimax",{"Operation":2,"Radius":Math.round(190*s),"Direction":2});l.setTrackMatte(m,TrackMatteType.LUMA);
  m=map(c,"lines",A,B-2,off);m.blendingMode=BlendingMode.OVERLAY;k=m.property("ADBE Transform Group").property("ADBE Opacity");two(k,A,0,cut,34*s,"both");two(k,cut,34*s,B-3,0,"both");
  k=chroma(c,A,B,0,90);two(k[1],A,0,cut,11*s,"both");two(k[1],cut,11*s,B-1,0,"both")}
 for(var i=0;i<CUTS.length;i++){n=i;var q=CUTS[i],c="Cut "+q.f+(q.kind=="strips"?" strips":q.kind=="spin"?" spin":" lens");(q.kind=="strips"?strips:zoom)(c,q)}
 return CUTS.length}
