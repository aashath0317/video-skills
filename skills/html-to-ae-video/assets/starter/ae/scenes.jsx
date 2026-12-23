// The same film as After Effects layers. Layers are added bottom to top. Same times, same numbers and same curve letters as motion.js.
function cup3d(){
 var c=comp3d("Coffee cup (live 3D)"),a=glb(c,"cup","accent","Cup"),b=glb(c,"coffee","coffee","Coffee");
 bake(a,"cup",0,DUR);b.setParentWithJump(a);setPose(b,{x:0,y:0,z:0,s:100});
 var g=glb(c,"tag","accent","Tag"),w=T(c,"tag","Tag words (edit)");bake(g,"tag",0,DUR);stick3d(w,g,560,190,23);return c;
}
function opening(){
 var c=comp("01 Opening",FO.scenes),l;
 solid(c,"Paper","paper");
 T(c,"time","Time");
 l=T(c,"line1","Line 1");words(l,.35,.034,200);
 l=T(c,"line2","Line 2");words(l,.6,.034,200);
 place3d(c,cup3d(),"Coffee cup (live 3D)");
 return c;
}
function closing(){
 var c=comp("02 Closing",FO.scenes),l,p;
 l=shp(c,"Colour flood",1340,560);ell(l,"Disc",10,10,{fill:"accent"});K(eSize(l,"Disc"),[[2.7,[0,0]],[3.3,[3400,3400],"E"]]);
 l=T(c,"end","End line");p=pos(l).value;SPR(pos(l),[[3.0,[p[0],p[1]+80]],[3.55,[p[0],p[1]]]]);K(opa(l),[[3.0,0],[3.15,100]]);span(l,3.0);
 return c;
}
function BUILD(MAIN){
 use(MAIN,opening()).collapseTransformation=false;
 span(use(MAIN,closing()),2.7);
}
