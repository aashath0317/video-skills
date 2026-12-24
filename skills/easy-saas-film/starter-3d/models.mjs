// The 3D objects of this film. Sizes are film units (the picture is 1280 x 720), centred on 0,0,0, y up, front towards +z. Strong colours: tint .85, roughness .7. Dark ones: tint 1, roughness .9.
// An object looks rich when it has parts: a body, a second layer, raised details, round edges, something on its back and sides. Every part here is a few lines.
// Shapes: G.slab(w,h,depth,corner,edge) G.roundedBox G.lathe G.tube G.sphere G.letters G.merge G.move, see html-to-ae-video/references/glb-and-light.md
// soft paint: a gradient over the whole object, sides and back too, from one colour (top left) to another (bottom right). Colour name in scenes.js: "own"
const mixc=(a,b,k)=>[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k)),tex=f=>{const n=128,p=Buffer.alloc(n*n*3);for(let y=0;y<n;y++)for(let x=0;x<n;x++)p.set(f((x+.5)/n,(y+.5)/n),(y*n+x)*3);return p};
const wrap=g=>{const X=g.pos.filter((_,i)=>i%3==0),Y=g.pos.filter((_,i)=>i%3==1),a=X.reduce((m,v)=>Math.min(m,v),1e9),b=X.reduce((m,v)=>Math.max(m,v),-1e9),c=Y.reduce((m,v)=>Math.min(m,v),1e9),d=Y.reduce((m,v)=>Math.max(m,v),-1e9);return{...g,uv:X.flatMap((x,i)=>[.02+.96*(x-a)/(b-a),.02+.96*(d-Y[i])/(d-c)])}};
const soft=(name,geo,c1,c2,o={})=>({name,colours:{own:"#ffffff"},pixels:tex((u,v)=>mixc(c1,c2,Math.min(1,Math.max(0,.28*u+.72*v)))),geo:wrap(geo),roughness:.55,...o});
const strong={tint:.85,roughness:.62},dark={tint:1,roughness:.85},W="#ffffff",INK="#17261e",G1="#13b56b",G2="#0a7f4f",SKY="#78c9ff",LIME="#c3e65a";
export default G=>{
 const at=(g,x,y,z=0)=>G.move(g,x,y,z);
 // lying flat things are built standing up and turned with rx, so their front becomes the top
 const coin=(r,h)=>G.lathe([[0,-h/2],[r-4,-h/2],[r-1.2,-h/2+1.2],[r,-h/2+4],[r,h/2-4],[r-1.2,h/2-1.2],[r-4,h/2],[r-10,h/2],[r-12,h/2-2.6],[r-14,h/2-3],[0,h/2-3]],56);
 const keys=[];for(let j=0;j<4;j++){const n=j==3?[[46,3],[46,3],[46,3],[258,1],[46,3],[46,3],[112,3]]:Array(12).fill([46,3]);let x=-323;for(const [w] of n){keys.push(at(G.slab(w,36,12,7,4),x+w/2,118-j*43,0));x+=w+8.6}}
 return [
 // logo: a deep tile, a brighter plate on it, round raised rows, a dot
 soft("tile",G.slab(200,200,58,52,12),"#17a566","#06603c"),soft("plate",G.merge(G.slab(182,182,20,44,8),at(G.slab(182,182,20,44,8),0,0,-48)),"#3fdc93","#0ca35c"),
 {name:"marks",colours:{white:W},geo:G.merge(at(G.slab(112,25,26,12.4,9),0,38),at(G.slab(112,25,26,12.4,9),0,0),at(G.slab(66,25,26,12.4,9),-23,-38))},soft("dot",G.sphere(16,32),"#b4e4ff","#4aaef5"),
 // a flat white card that is solid: drawn cards turn into it
 {name:"card",colours:{white:W},geo:G.slab(222,150,10,20,3)},
 {name:"cell",colours:{green:G1,sky:SKY,white:W,lime:LIME},...strong,geo:G.slab(74,46,18,12,6)},
 // money: one coin is 120
 ...[["green","#63ecab","#0ca35c"],["sky","#c2e9ff","#4fb2f7"],["deep","#2aa873","#075c3a"],["lime","#ecfb9f","#a9cf3c"]].map(([n,a,b])=>({name:"coin_"+n,colours:{own:"#ffffff"},roughness:.55,geo:coin(50,17),pixels:tex((u,v)=>mixc(a,b,v<.5?.75:v<.76?.35:.62))})),{name:"tray",colours:{white:W},geo:G.slab(560,190,26,40,9)},
 // phone: frame, back panel, camera bump with three lenses, buttons, screen
 {name:"frame",colours:{ink:INK},...dark,geo:G.merge(G.slab(258,512,34,46,11),at(G.slab(8,58,12,4,3),130,90),at(G.slab(8,40,12,4,3),-130,130),at(G.slab(8,40,12,4,3),-130,76))},
 soft("backpanel",at(G.slab(240,494,8,38,3),0,0,-15),"#4fe39c","#078a52"),soft("bump",at(G.slab(104,104,18,30,7),56,178,-24),"#2fc27f","#077245"),
 {name:"lenses",colours:{ink:INK},...dark,geo:G.merge(...[[80,200],[80,156],[34,178]].map(([x,y])=>at(G.slab(34,34,14,17,4),x,y,-34)))},{name:"glint",colours:{sky:SKY},...strong,geo:G.merge(...[[80,200],[80,156],[34,178]].map(([x,y])=>at(G.sphere(6.5,18),x+4,y+4,-39)))},
 {name:"glass",colours:{white:W},geo:G.slab(236,490,6,36,2)},
 // laptop: the lid stands on its hinge (0,0), so rx opens it; the base lies, keys are real
 soft("lid",at(G.slab(800,496,16,28,6),0,254),"#f1f6f4","#b9c8c1"),{name:"bezel",colours:{ink:INK},...dark,geo:at(G.slab(784,480,6,22,2),0,254,8)},soft("badge",at(G.slab(84,84,8,22,3),0,264,-9),"#3fdc93","#0ca35c"),
 soft("base",G.slab(820,400,24,30,9),"#c2cfc8","#e2eae6"),{name:"well",colours:{grey:"#a9b8b0"},tint:.4,geo:at(G.slab(704,190,3,16,1),0,54,12)},{name:"keys",colours:{ink:INK},...dark,geo:G.merge(...keys)},{name:"pad",colours:{pale:"#cfdad4"},geo:at(G.slab(236,104,3,14,1),0,-122,12)},
 {name:"hinge",colours:{ink:INK},...dark,geo:G.merge(...[-250,250].map(x=>at(G.slab(150,18,18,9,6),x,0)))},
 ]};
