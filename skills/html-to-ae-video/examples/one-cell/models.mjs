// Every 3D object of the film. The HTML film and the GLB files for After Effects use the same meshes. Sizes are design pixels.
import {readFileSync} from 'node:fs'
const O=JSON.parse(readFileSync(new URL('./outlines.json',import.meta.url),'utf8'))
const strong={tint:.85,roughness:.7},dark={tint:1,roughness:.9}
const rr=(w,h,r,n=10)=>{const p=[];for(const [sx,sy,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const a=(q+i/n)*Math.PI/2;p.push([sx*(w/2-r)+r*Math.cos(a),sy*(h/2-r)+r*Math.sin(a)])}return p}
export default G=>{
 const s=(name,w,h,d,r,colours,o={},e=Math.min(d/2,8))=>({name,colours,geo:G.slab(w,h,d,r,e),...o})
 const ring=(name,w,h,r,t,d,colours)=>({name,colours,...(colours.green==='#04331e'?dark:strong),geo:G.move(G.letters([rr(w+t,h+t,r+t/2),rr(w-t,h-t,Math.max(4,r-t/2))],1,d,5),0,0,-d/2)}) // a selection frame, centred
 // raised letters have no back; these turn all the way round, so a mirrored copy closes them. Centred front to back.
 const solid=(c,size,d,e)=>{const b=G.letters(c.map(q=>q.map(([x,y])=>[-x,y])),size,d/2,e),half=g=>({...g,pos:g.pos.map((v,i)=>i%3===1?v:-v),nor:g.nor.map((v,i)=>i%3===1?v:-v)});return G.merge(G.letters(c,size,d/2,e),half(b))}
 // a star: every point can be seen from the middle, so its faces are fans from the middle. The outline is evened out first.
 const fan=(c,size,d,e,N=160)=>{let q=c.map(([x,y])=>[x*size,y*size]);if(q.reduce((s,p,i)=>{const b=q[(i+1)%q.length];return s+p[0]*b[1]-b[0]*p[1]},0)<0)q.reverse()
  const L=[0];q.forEach((p,i)=>{const b=q[(i+1)%q.length];L.push(L[i]+Math.hypot(b[0]-p[0],b[1]-p[1]))});q=Array.from({length:N},(_,k)=>{const s=k/N*L.at(-1);let i=0;while(L[i+1]<s)i++;const a=q[i],b=q[(i+1)%q.length],f=(s-L[i])/(L[i+1]-L[i]||1);return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]})
  const nn=q.map((_,i)=>{const a=q[(i+N-2)%N],b=q[(i+2)%N],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/l,-(b[0]-a[0])/l]}),g={pos:[],nor:[],uv:[],idx:[]},V=(p,n)=>{g.pos.push(...p);g.nor.push(...n);g.uv.push(.5,.5);return g.pos.length/3-1},ring=(ins,z,nz,nr)=>q.map((p,i)=>V([p[0]-nn[i][0]*ins,p[1]-nn[i][1]*ins,z],[nn[i][0]*nr,nn[i][1]*nr,nz]))
  for(const s of [1,-1]){const m=V([0,0,s*d/2],[0,0,s]),r=ring(e,s*d/2,s,0);for(let i=0;i<N;i++)s>0?g.idx.push(m,r[i],r[(i+1)%N]):g.idx.push(m,r[(i+1)%N],r[i])}
  const R=[];for(let k=0;k<=5;k++){const a=k/5*Math.PI/2;R.push(ring(e*(1-Math.sin(a)),d/2-e*(1-Math.cos(a)),Math.cos(a),Math.sin(a)))}for(let k=5;k>=0;k--){const a=k/5*Math.PI/2;R.push(ring(e*(1-Math.sin(a)),-d/2+e*(1-Math.cos(a)),-Math.cos(a),Math.sin(a)))}
  for(let k=0;k<R.length-1;k++)for(let i=0;i<N;i++){const j=(i+1)%N;g.idx.push(R[k][i],R[k+1][i],R[k][j],R[k][j],R[k+1][i],R[k+1][j])}return g}
 const spark=fan(O.spark[0],200,40,6)
 const W='#ffffff',g1='#13b56b',g2='#0a7f4f'
 const puff=L=>G.merge(...L.map(([x,y,z,r])=>G.move(G.sphere(r,36),x,y,z)))
 const arcT=(r,w=13)=>G.tube(Array.from({length:13},(_,i)=>{const a=(45+90*i/12)*Math.PI/180;return [r*Math.cos(a),r*Math.sin(a),0]}),w,{seg:40,sides:16}),ends=(r,w=13)=>[45,135].map(d=>G.move(G.sphere(w,24),r*Math.cos(d*Math.PI/180),r*Math.sin(d*Math.PI/180),0))
 return [
 // the cell, and the field it rises from
 s('pad',600,340,96,54,{white:W}),ring('padframe',600,340,54,30,120,{green:g1}),s('handle',74,74,60,18,{green:g1},strong),s('caret',12,170,12,5,{ink:'#0b2a1b'},dark,4),
 {name:'fieldrow',tint:1,roughness:.85,colours:{leaf:'#0a7f48',moss:'#086a3b'},geo:G.merge(...Array.from({length:11},(_,i)=>G.move(G.slab(296,186,60,34,8),(i-5)*324,0,0)))},
 // the prompt and the sheet
 s('bar',1480,230,100,114,{white:W}),{name:'spark',colours:{sky:'#6fc0ff'},...strong,geo:spark},
 s('sheet',1000,960,46,48,{tab:'#cdeeda'}),s('head',920,92,26,24,{green:g2},strong),s('row',900,96,34,26,{white:W}),ring('rowframe',900,96,26,14,46,{green:g1,red:'#ea4335',azure:'#1a73e8',violet:'#8e44e8'}),
 // the formula
 s('block',1120,320,100,62,{white:W}),ring('blockframe',1120,320,62,26,124,{green:'#04331e'}),s('result',900,320,100,62,{white:W}),ring('resultframe',900,320,62,26,124,{green:'#04331e'}),
 s('chip',250,130,50,40,{white:W}),s('chipdark',250,130,50,40,{forest:'#04331e'},dark),...['sigma','plus','eq','pct'].map(n=>({name:n,colours:{deep:g2},...strong,geo:solid(O[n],420,84,12)})),
 // the chart: one block for each month, already at its right height
 ...[120,180,240,210,330,420].map((v,i)=>s('col'+i,164,v*1.5,120,26,{green:['#0a8f50','#0b9a55','#0ca559','#0ba057','#0db05c','#13b56b'][i]},strong)),
 s('floor',1500,64,230,26,{white:W}),
 // the team
 {name:'pointer',colours:{red:'#ea4335',azure:'#1a73e8',violet:'#8e44e8'},...strong,geo:solid([[[0,0],[0,-.86],[.2,-.68],[.33,-.98],[.47,-.92],[.345,-.63],[.62,-.6]]],170,36,8)},s('tag',230,92,36,45.9,{red:'#ea4335',azure:'#1a73e8',violet:'#8e44e8'},strong),
 // the phone, the sky
 s('phone',560,1010,64,84,{ink:'#0b2a1b'},dark,14),s('screen',526,976,20,68,{tab:'#e4f6eb'}),
 {name:'cloud1',colours:{white:W},geo:puff([[0,0,0,120],[-130,-30,20,86],[135,-24,-10,96],[60,58,-20,84],[-60,44,10,78],[230,-52,0,58],[-222,-58,0,52]])},
 {name:'cloud2',colours:{white:W},geo:puff([[0,0,0,104],[-116,-26,0,74],[112,-34,14,70],[-40,54,-10,70],[190,-54,0,44]])},
 {name:'wifi',...dark,colours:{forest:'#04331e'},geo:G.merge(arcT(150),...ends(150),arcT(100),...ends(100),arcT(50),...ends(50),G.sphere(18,32))},{name:'slash',colours:{red:'#ea4335'},...strong,geo:G.merge(G.tube([[-110,170,30],[0,60,30],[110,-50,30]],15,{seg:12}),G.move(G.sphere(15,24),-110,170,30),G.move(G.sphere(15,24),110,-50,30))},
 // the logo: an invented one. For a real brand use the outlines of its own SVG (scripts/outlines.py, G.letters)
 s('front',512,512,84,122,{green:g1},strong,9),{name:'logorows',colours:{white:W},geo:G.merge(G.move(G.slab(310,64,30,32,8),0,101,0),G.move(G.slab(310,64,30,32,8),0,0,0),G.move(G.slab(182,64,30,32,8),-64,-101,0))},{name:'logodot',colours:{sky:'#6fc0ff'},...strong,geo:G.move(G.slab(80,80,30,40,8),112,-101,0)},
 // the last cell
 s('last',1040,160,70,44,{white:W}),ring('lastframe',1040,160,44,18,86,{green:g1}),s('caret2',7,84,8,3,{ink:'#0b2a1b'},dark,2),s('mini',150,90,40,24,{white:W,green:g1,deep:g2},strong)]}
