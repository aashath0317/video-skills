// The same film as flat After Effects layers: shape and text layers only. No footage, no 3D. Same times and curve letters as motion.js.
function BUILD(M){
 var F1=card("EDIT Front of the card",980,430),F2=card("EDIT Back of the card",980,430),l,n,f;
 T(F1,"front","Front words",490,215);T(F2,"back","Back words",490,215);
 solid(M,"Paper","paper");
 n=nul(M,"Card - control",960,1500);SPR(pos(n),[[.1,[960,1500]],[.9,[960,540]]]);SPR(rot(n),[[.1,-17.2],[.9,0]]);
 f=nul(M,"Card - float",0,0);kid(f,n,0,0);floating(f,12,9);rot(f).expression="1.72*Math.sin(time*1.2)";flipK(f,[[1.5,2.2]]);
 l=soft(plate(M,"Card - shape",f,980,430,48,"sun"),.26,44,100);K(plateFill(l),[[0,col("sun").concat([1])],[1.85,col("accent").concat([1]),"H"]]);
 onto(M,F1,f,"Card - front words",0,1.85);onto(M,F2,f,"Card - back words",1.85,3.5);
 l=shp(M,"Colour flood",960,540);ell(l,"Disc",10,10,{fill:"accent"});K(eSize(l,"Disc"),[[2.8,[0,0]],[3.4,[2400,2400],"E"]]);span(l,2.8);
 l=T(M,"end","End line");words(l,3.05,.02,150);span(l,3.05);
}
