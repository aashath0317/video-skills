// EXAMPLE of a thing that opens and closes, for scenes.js: a book as a small model with a joint, seen from its lower edge and a little from above. Learn from the way it is made: the same way works for a box, a lid, a laptop, a wing. The book itself, and a book that flies, are used up: never the hero of another film.
// Rules: all pages come out of ONE point at the spine and fan out; the cover is a thin stiff board on a round spine; pages rise in a curve beside the spine; the top of the pages is visible, not only their edge.
// BOOK.PO = the poses (C closed, K a crack open, W half open, M open, F flat on the ground, U wings up, D wings down, V the letter v). BOOK.mixP(p,q,t) = between two poses. BOOK.shapes(pose) = all outlines of the right half; the left half is the same in a group with s:[-1,1].
//
// How to use it (P and G make a path and a group, see character.js):
//   var W=[[0,"C"],[21,"C"],[25,"K"],[29,"C"],[36,"W"],[40,"M"]];                                            // frame and pose
//   var poseAt=f=>{for(var i=0;i<W.length-1;i++)if(f<W[i+1][0]){var t=Math.max(0,(f-W[i][0])/(W[i+1][0]-W[i][0]));return BOOK.mixP(BOOK.PO[W[i][1]],BOOK.PO[W[i+1][1]],t*t*(3-2*t))}return BOOK.PO[W[W.length-1][1]]};
//   var F=[];for(var f=21;f<=40;f++)F.push(f);var S=F.map(f=>BOOK.shapes(poseAt(f))),d=k=>F.map((f,i)=>i<F.length-1?[f,S[i][k],"lin"]:[f,S[i][k]]);   // one key on every frame while it moves
//   order from back to front: spine | both halves: under, inside | both halves: board, end | both halves: fore, top, text1, text2, stack, l1, l2, loose | crease.   shade = the outline for a soft shadow under it
var r2=v=>Math.round(v*100)/100;
var BOOK=(()=>{
const LEN_=104,D=Math.PI/180;
// a angle of the board (90 closed, 0 flat), b how much it bends, s half the spine, T thickness of the pages of one half, k1 k2 the curve beside the spine, H how much of the top is seen, to/ti board outwards/inwards, gy height of the point where the pages meet, lf the loose page and lb how far it is off the others (0 lies on them), w width of the page block at the spine (closed: a flat back, open: one point), e how much the pages are staggered, sp round bottom of the spine
const PO={C:{a:90,b:0,s:14,T:14,k1:1,k2:1,H:12,to:6,ti:0,gy:1,lf:0,lb:0,w:14,e:0,sp:10},
 K:{a:75,b:1,s:13,T:13.5,k1:1.05,k2:1.02,H:13,to:6,ti:0,gy:2,lf:2,lb:.45,w:7,e:.4,sp:10},
 W:{a:46,b:2,s:9,T:15,k1:1.7,k2:1.3,H:19,to:6,ti:0,gy:3,lf:9,lb:1,w:1,e:1,sp:10},
 M:{a:15,b:3,s:8,T:16,k1:2.3,k2:1.6,H:27,to:6,ti:0,gy:3,lf:12,lb:1,w:0,e:1,sp:9},
 F:{a:3,b:1,s:8,T:16,k1:2.4,k2:1.7,H:29,to:6,ti:0,gy:3,lf:4,lb:1,w:0,e:1,sp:8},
 U:{a:60,b:-4,s:9,T:15,k1:1.45,k2:1.15,H:17,to:6,ti:0,gy:3,lf:4,lb:.8,w:2,e:1,sp:10},
 D:{a:-24,b:12,s:8,T:16,k1:2.1,k2:1.6,H:27,to:6,ti:0,gy:3,lf:20,lb:1,w:0,e:1,sp:9},
 V:{a:64.5,b:0,s:4,T:13,k1:.9,k2:1,H:0,to:7,ti:12,gy:17,lf:0,lb:0,w:0,e:.6,sp:9}};
const mixP=(p,q,t)=>{const o={};for(const k in p)o[k]=p[k]+(q[k]-p[k])*t;return o},n2=p=>r2(p[0])+" "+r2(p[1]),lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
const sub=(c,u0,u1)=>{const cut=(c,t)=>{const a=lerp(c[0],c[1],t),b=lerp(c[1],c[2],t),d=lerp(c[2],c[3],t),e=lerp(a,b,t),f=lerp(b,d,t),g=lerp(e,f,t);return[[c[0],a,e,g],[g,f,d,c[3]]]};return cut(cut(c,u1)[0],u0/u1)[1]};
// all outlines of the right half for one moment
const shapes=q=>{const a=q.a*D,dx=Math.cos(a),dy=-Math.sin(a),nx=-Math.sin(a),ny=-Math.cos(a),G=[0,-q.gy],
  at=(u,o,s=q.s)=>{const m=o+q.b*4*u*(1-u);return[s+LEN_*u*dx+nx*m,LEN_*u*dy+ny*m]},far=p=>[p[0]*(1-.0032*q.H),p[1]-q.H],
  line=(o,uE)=>[at(0,o),at(uE/3,o),at(uE*2/3,o),at(uE,o)],C=c=>`C${n2(c[1])} ${n2(c[2])} ${n2(c[3])}`,back=c=>`C${n2(c[2])} ${n2(c[1])} ${n2(c[0])}`,
  out=line(-q.to,1),inn=line(q.ti,1),uE=.968-.038*q.e,uB=.968,in_=p=>[Math.max(0,p[0]),p[1]],top=[G,in_(at(uE/3,q.ti+q.T*q.k1)),in_(at(uE*2/3,q.ti+q.T*q.k2)),in_(at(uE,q.ti+q.T))],low=[[q.w,-q.gy],at(uB/3,q.ti),at(uB*2/3,q.ti),at(uB,q.ti)],
  fan=t=>low.map((p,i)=>lerp(p,top[i],t)),sweep=c=>{const f=c.map(far);return`M${n2(c[0])}${C(c)}L${n2(f[3])}${back(f)}Z`};
 // the loose page: the same point at the spine, turned a little further, bent more
 const a2=(q.a+q.lf)*D,l2=u=>o=>{const m=o+q.b*1.5*4*u*(1-u);return[LEN_*u*Math.cos(a2)-Math.sin(a2)*m,-LEN_*u*Math.sin(a2)-Math.cos(a2)*m]},lo=[G,l2(.3)(q.ti+q.T*q.k1*1.12),l2(.6)(q.ti+q.T*q.k2*1.1),l2(.88)(q.ti+q.T*.98)].map((p,i)=>in_(lerp(top[i],p,q.lb)));
 const mid=v=>{const c=top.map((p,i)=>lerp(p,far(p),v));const s=sub(c,.24,.84);return`M${n2(s[0])}${C(s)}`};
 const so=at(0,-q.to),fo=[top[3],low[3]],ff=fo.map(far);
 return{under:sweep(inn),inside:`M${n2(inn[0])}${C(inn)}L${n2(low[3])}${back(low)}L${n2([0,-q.gy])}L${n2([0,q.sp*.3])}Z`,end:`M${n2(out[3])}L${n2(inn[3])}L${n2(far(inn[3]))}L${n2(far(out[3]))}Z`,crease:`M${n2(G)}L${n2(far(G))}`,board:`M${n2(out[0])}${C(out)}L${n2(inn[3])}${back(inn)}Z`,fore:`M${n2(fo[0])}L${n2(fo[1])}L${n2(ff[1])}L${n2(ff[0])}Z`,top:`M${n2(low[0])}${C(low)}L${n2(top[3])}L${n2(far(top[3]))}${back(top.map(far))}L${n2(G)}Z`,text1:mid(.36),text2:mid(.68),
  stack:`M${n2(G)}${C(top)}L${n2(low[3])}${back(low)}Z`,l1:`M${n2(fan(.3)[0])}${C(fan(.3))}`,l2:`M${n2(fan(.62)[0])}${C(fan(.62))}`,loose:sweep(lo),
  spine:`M${n2([-so[0],so[1]])}C${n2([-so[0],so[1]+q.sp])} ${n2([so[0],so[1]+q.sp])} ${n2(so)}L${n2(inn[0])}L${n2([0,-q.gy])}L${n2([-inn[0][0],inn[0][1]])}Z`,
  shade:`M${n2([0,so[1]+q.sp*.75])}C${n2(lerp([0,so[1]+q.sp*.75],out[1],.34))} ${n2(out[2])} ${n2(out[3])}L${n2(top[3])}${back(top)}Z`}};
return{PO,shapes,mixP}})();
