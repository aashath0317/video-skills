// Mesh helpers. Units are design pixels, y up, front faces +z. Each returns {pos,nor,uv,idx}.
const len=v=>Math.hypot(...v)||1
export function roundedBox(w,h,d,r,{mid=4,round=8,front}={}){ // front(p,n) may reshape points on the front face: change p and n in place; keep edges (n.z<.72) unchanged or cracks open
 const pos=[],nor=[],uv=[],idx=[],H=[w/2,h/2,d/2]
 const axis=(L,m)=>{const a=[],q=L/2;for(let i=0;i<round;i++)a.push(-q+r*i/round);for(let i=0;i<=m;i++)a.push(-q+r+(L-2*r)*i/m);for(let i=1;i<=round;i++)a.push(q-r+r*i/round);return a}
 for(const [A,B,C] of [[0,1,2],[1,2,0],[2,0,1]])for(const g of [1,-1]){
  const F=C===2&&g===1,fine=F&&front,ga=axis(H[A]*2,fine?Math.ceil(w/2.2):mid),gb=axis(H[B]*2,fine?Math.ceil(h/2.2):mid),base=pos.length/3
  for(const a of ga)for(const b of gb){const q=[0,0,0];q[A]=a;q[B]=b;q[C]=g*H[C];const inn=q.map((x,i)=>Math.max(-H[i]+r,Math.min(H[i]-r,x))),dd=q.map((x,i)=>x-inn[i]),l=len(dd),n=dd.map(x=>x/l),p=inn.map((x,i)=>x+n[i]*r)
   uv.push(...(F?[(p[0]+w/2)/w,.02+.98*(h/2-p[1])/h]:[.5,.005]));if(fine){front(p,n);const m=len(n);n.forEach((x,i)=>n[i]=x/m)}pos.push(...p);nor.push(...n)}
  const m=gb.length;for(let i=0;i<ga.length-1;i++)for(let j=0;j<m-1;j++){const k=base+i*m+j;g>0?idx.push(k,k+m,k+1,k+1,k+m,k+m+1):idx.push(k,k+1,k+m,k+1,k+m+1,k+m)}
 }
 return {pos,nor,uv,idx}
}
function grid(P,a,b,closedNormals){ // P(i,j) -> point; normals from neighbours
 const pos=[],nor=[],uv=[],idx=[]
 for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){const p=P(i,j),e=1e-3,u=P(i+e,j).map((x,k)=>x-P(i-e,j)[k]),v=P(i,j+e).map((x,k)=>x-P(i,j-e)[k]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(Math.hypot(...n)<1e-9&&closedNormals)n=closedNormals(i,j);const l=len(n);pos.push(...p);nor.push(...n.map(x=>x/l));uv.push(i/a,.02+.98*j/b)}
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){const k=i*(b+1)+j;idx.push(k,k+b+1,k+1,k+1,k+b+1,k+b+2)}
 return {pos,nor,uv,idx}
}
// smooth curve through 2D/3D points (Catmull-Rom); repeat a point three times for a hard corner
const curve=(pts,t)=>{const n=pts.length-1,x=Math.max(0,Math.min(n-1e-9,t*n)),i=Math.floor(x),f=x-i,g=k=>pts[Math.max(0,Math.min(n,k))],[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];return b.map((_,k)=>.5*(2*b[k]+(c[k]-a[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(3*b[k]-a[k]-3*c[k]+d[k])*f**3))}
// spins a profile [[radius,y],...] around the y axis: cups, bottles, coins, balls. List it from bottom to top along the outside, then down the inside.
export const lathe=(profile,seg=96,rings=120)=>grid((i,j)=>{const [r,y]=curve(profile,Math.max(0,Math.min(1,j/rings))),a=i/seg*2*Math.PI;return [Math.max(r,1e-4)*Math.sin(a),y,Math.max(r,1e-4)*Math.cos(a)]},seg,rings,(i,j)=>[0,j<rings/2?-1:1,0])
export const sphere=(r,seg=64)=>lathe(Array.from({length:25},(_,i)=>[r*Math.sin(i/24*Math.PI),-r*Math.cos(i/24*Math.PI)]),seg,48)
// round tube along 3D points: handles, wires, rings
export function tube(points,r,{seg=64,sides=20}={}){
 return grid((i,j)=>{const t=i/seg,c=curve(points,t),d=curve(points,Math.min(1,t+.004)).map((x,k)=>x-curve(points,Math.max(0,t-.004))[k]),l=len(d),T=d.map(x=>x/l),up=Math.abs(T[2])<.9?[0,0,1]:[0,1,0],X=[up[1]*T[2]-up[2]*T[1],up[2]*T[0]-up[0]*T[2],up[0]*T[1]-up[1]*T[0]],xl=len(X),A=X.map(x=>x/xl),B=[T[1]*A[2]-T[2]*A[1],T[2]*A[0]-T[0]*A[2],T[0]*A[1]-T[1]*A[0]],q=-j/sides*2*Math.PI;return c.map((x,k)=>x+r*(A[k]*Math.cos(q)+B[k]*Math.sin(q)))},seg,sides)
}
// flat-shaded triangles, for folded paper: [[a,b,c],...]
export function facets(tris){const g={pos:[],nor:[],uv:[],idx:[]};for(const [a,b,c] of tris){const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=len(n);for(const p of [a,b,c]){g.idx.push(g.idx.length);g.pos.push(...p);g.nor.push(...n.map(x=>x/l));g.uv.push(.5,.5)}}return g}
export function move(g,x=0,y=0,z=0){return {...g,pos:g.pos.map((v,i)=>v+[x,y,z][i%3])}}
export function merge(...gs){const o={pos:[],nor:[],uv:[],idx:[]};for(const g of gs){const b=o.pos.length/3;for(const k of ['pos','nor','uv'])for(const v of g[k])o[k].push(v);for(const i of g.idx)o.idx.push(i+b)}return o}
// true when triangles face the way their normals point (otherwise the model shows inside out)
export function facing(g){let ok=0,n=0;for(let t=0;t<g.idx.length;t+=3){const [a,b,c]=[0,1,2].map(k=>g.pos.slice(g.idx[t+k]*3,g.idx[t+k]*3+3)),u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),f=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(len(f)<1e-6||Math.hypot(...f)<1e-6)continue;const m=g.nor.slice(g.idx[t]*3,g.idx[t]*3+3);n++;if(f[0]*m[0]+f[1]*m[1]+f[2]*m[2]>0)ok++}return ok/n}
// Flat slab with round corners and softly bevelled edges: cards, phones, terminals, tiles. The front carries the model's image; back and sides take its colour from the image's top middle.
export function slab(w,h,d,corner,edge=Math.min(d/2,6),{seg=14,bev=6}={}){
 const pos=[],nor=[],uv=[],idx=[],n=(seg+1)*4,dir=[];for(let q=0;q<4;q++)for(let i=0;i<=seg;i++){const a=(q+i/seg)*Math.PI/2;dir.push([Math.cos(a),Math.sin(a),q])}
 const sx=[1,-1,-1,1],sy=[1,1,-1,-1],ring=(ins,z,nz,nr,front)=>{const b=pos.length/3;for(const [cx,cy,q] of dir){const r=corner-ins,x=sx[q]*(w/2-corner)+cx*r,y=sy[q]*(h/2-corner)+cy*r;pos.push(x,y,z);nor.push(cx*nr,cy*nr,nz);uv.push(...(front?[(x+w/2)/w,(h/2-y)/h]:[.5,.006]))}return b}
 const cap=(z,s,front)=>{const c=pos.length/3;pos.push(0,0,z);nor.push(0,0,s);uv.push(...(front?[.5,.5]:[.5,.006]));const b=ring(edge,z,s,0,front);for(let i=0;i<n;i++){const j=(i+1)%n;s>0?idx.push(c,b+i,b+j):idx.push(c,b+j,b+i)}}
 cap(d/2,1,true);cap(-d/2,-1,false)
 let R=[];const join=()=>{for(let k=0;k<R.length-1;k++)for(let i=0;i<n;i++){const j=(i+1)%n,a=R[k]+i,b=R[k]+j,c=R[k+1]+i,e=R[k+1]+j;idx.push(a,c,b,b,c,e)}R=[]}
 for(let k=0;k<=bev;k++){const a=k/bev*Math.PI/2;R.push(ring(edge*(1-Math.sin(a)),d/2-edge*(1-Math.cos(a)),Math.cos(a),Math.sin(a),true))}
 join() // the picture stops here, otherwise it smears across the sides
 R.push(ring(0,d/2-edge,0,1,false));for(let k=bev;k>=0;k--){const a=k/bev*Math.PI/2;R.push(ring(edge*(1-Math.sin(a)),-d/2+edge*(1-Math.cos(a)),-Math.cos(a),Math.sin(a),false))}
 join()
 return {pos,nor,uv,idx}
}

// ---- raised letters ----
const {hypot,cos,sin,PI,min,max}=Math
const area=q=>q.reduce((s,a,i)=>{const b=q[(i+1)%q.length];return s+a[0]*b[1]-b[0]*a[1]},0)/2
const inside=(p,q)=>{let k=false;for(let i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>p[1])!==(q[j][1]>p[1])&&p[0]<(q[j][0]-q[i][0])*(p[1]-q[i][1])/(q[j][1]-q[i][1])+q[i][0])k=!k;return k}
const crs=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
// ear clipping; the holes are joined to the outline first
function fill(outer,holes){let q=outer.map((p,i)=>i);const pts=[...outer]
 for(const h of holes){const base=pts.length;pts.push(...h);let best=[1e18];q.forEach((a,i)=>h.forEach((b,j)=>{const d=hypot(pts[a][0]-b[0],pts[a][1]-b[1]);if(d<best[0])best=[d,i,j]}));const [,i,j]=best;q=[...q.slice(0,i+1),...h.map((_,k)=>base+(j+k)%h.length),base+j,...q.slice(i)]}
 const tri=[];let guard=0;while(q.length>3&&guard++<9999){let cut=false;for(let i=0;i<q.length;i++){const a=q[(i+q.length-1)%q.length],b=q[i],c=q[(i+1)%q.length];if(crs(pts[a],pts[b],pts[c])<=1e-9)continue
   if(q.some(k=>{const p=pts[k];if([a,b,c].some(v=>hypot(p[0]-pts[v][0],p[1]-pts[v][1])<1e-6))return false;return crs(pts[a],pts[b],p)>=0&&crs(pts[b],pts[c],p)>=0&&crs(pts[c],pts[a],p)>=0}))continue
   tri.push([a,b,c]);q.splice(i,1);cut=true;break}if(!cut)q.splice(0,1)}
 if(q.length===3)tri.push(q);return {pts,tri}}
// raised letters with a round edge, from outlines.json made by scripts/outlines.py: letters(O.name, size in px, depth, edge)
export function letters(contours,size,depth,edge){
 let c=contours.map(q=>q.map(p=>[p[0]*size,p[1]*size]));const outs=c.filter(a=>!(c.filter(b=>b!==a&&inside(a[0],b)).length%2)),all=c.flat(),x=all.map(p=>p[0]),y=all.map(p=>p[1]),mx=(min(...x)+max(...x))/2,my=(min(...y)+max(...y))/2
 const g={pos:[],nor:[],uv:[],idx:[]},V=(p,n)=>{g.pos.push(...p);g.nor.push(...n);g.uv.push(.5,.5);return g.pos.length/3-1}
 for(const o of outs){const holes=c.filter(h=>h!==o&&!outs.includes(h)&&inside(h[0],o)).map(h=>area(h)>0?[...h].reverse():h),A=(area(o)<0?[...o].reverse():o)
  const shrink=(q,e)=>q.map((p,i)=>{const a=q[(i+q.length-1)%q.length],b=q[(i+1)%q.length],n=(u,v)=>{const l=hypot(v[0]-u[0],v[1]-u[1])||1;return [(v[1]-u[1])/l,-(v[0]-u[0])/l]},n1=n(a,p),n2=n(p,b),m=[n1[0]+n2[0],n1[1]+n2[1]],k=1/max(.35,(m[0]*n1[0]+m[1]*n1[1]));return [p[0]-m[0]*k*e,p[1]-m[1]*k*e]})
  const f=fill(shrink(A,edge),holes.map(h=>shrink(h,edge))),b=f.pts.map(p=>V([p[0]-mx,p[1]-my,depth],[0,0,1]));for(const t of f.tri)g.idx.push(b[t[0]],b[t[1]],b[t[2]])
  for(const q of [A,...holes]){const n=q.length,en=q.map((p,i)=>{const r=q[(i+1)%n],l=hypot(r[0]-p[0],r[1]-p[1])||1;return [(r[1]-p[1])/l,-(r[0]-p[0])/l]}),soft=(a,b)=>a[0]*b[0]+a[1]*b[1]>.8?[(a[0]+b[0])/2,(a[1]+b[1])/2]:a,B=5
   const rings=Array.from({length:B+1},(_,k)=>{const a=k/B*PI/2;return [shrink(q,edge*(1-sin(a))),depth-edge*(1-cos(a)),cos(a),sin(a)]});rings.push([q,0,0,1])
   for(let i=0;i<n;i++){const j=(i+1)%n,na=soft(en[i],en[(i+n-1)%n]),nb=soft(en[i],en[j]);let last;for(const [r,z,nz,nr] of rings){const u=[V([r[i][0]-mx,r[i][1]-my,z],[na[0]*nr,na[1]*nr,nz]),V([r[j][0]-mx,r[j][1]-my,z],[nb[0]*nr,nb[1]*nr,nz])];if(last)g.idx.push(last[0],u[0],last[1],last[1],u[0],u[1]);last=u}}}
 }
 return g
}

// ---- turned and bent shapes with clean corners (lathe() rounds every corner a little; use these for cups, dishes, stands, rings, buttons) ----
// a line through corners [x,y,radius]; the radius rounds that corner
export const poly=(P,n=8)=>{const out=[];P.forEach((p,i)=>{const [x,y,r=0]=p;if(!r||!i||i===P.length-1)return out.push([x,y]);const a=P[i-1],b=P[i+1],la=hypot(a[0]-x,a[1]-y),lb=hypot(b[0]-x,b[1]-y),q=min(r,la*.499,lb*.499),A=[x+(a[0]-x)/la*q,y+(a[1]-y)/la*q],B=[x+(b[0]-x)/lb*q,y+(b[1]-y)/lb*q];for(let k=0;k<=n;k++){const t=k/n,u=1-t;out.push([u*u*A[0]+2*u*t*x+t*t*B[0],u*u*A[1]+2*u*t*y+t*t*B[1]])}});return out.filter((p,i)=>!i||hypot(p[0]-out[i-1][0],p[1]-out[i-1][1])>.05)}
// turns a line [[radius,y],...] round the upright axis; from..to in turns leaves it cut open. Order: along the underside outwards, up the outside, then the top inwards. The other way round the surface faces inwards and is not seen
export const spin=(L,seg=72,from=0,to=1)=>{const N=L.map((p,i)=>{let x=0,y=0;for(const [a,b] of [[i-1,i],[i,i+1]])if(L[a]&&L[b]){x+=L[b][1]-L[a][1];y-=L[b][0]-L[a][0]}const l=hypot(x,y)||1;return [x/l,y/l]}),g={pos:[],nor:[],uv:[],idx:[]},m=L.length
 for(let i=0;i<=seg;i++){const a=(from+(to-from)*i/seg)*2*PI,s=sin(a),c=cos(a);L.forEach(([r,y],j)=>{g.pos.push(r*s,y,r*c);g.nor.push(N[j][0]*s,N[j][1],N[j][0]*c);g.uv.push(.5,.5)})}
 for(let i=0;i<seg;i++)for(let j=0;j<m-1;j++){const k=i*m+j;g.idx.push(k,k+m,k+1,k+1,k+m,k+m+1)}return g}
export const puck=(r,h,edge=8,y=0,seg=72)=>spin(poly([[0,y],[r,y,edge],[r,y+h,edge],[0,y+h]]),seg) // a round slab, its foot at y
export const torus=(R,r,seg=100,n=30)=>spin(Array.from({length:n+1},(_,i)=>{const a=(-90+360*i/n)*PI/180;return [R+r*cos(a),r*sin(a)]}),seg) // a ring that lies flat; turnX(...,90) makes it face the viewer
const turned=(g,f)=>{const T=a=>{const o=[];for(let i=0;i<a.length;i+=3)o.push(...f(a[i],a[i+1],a[i+2]));return o};return {...g,pos:T(g.pos),nor:T(g.nor)}}
export const turnX=(g,d)=>{const s=sin(d*PI/180),c=cos(d*PI/180);return turned(g,(x,y,z)=>[x,y*c-z*s,y*s+z*c])}
export const turnY=(g,d)=>{const s=sin(d*PI/180),c=cos(d*PI/180);return turned(g,(x,y,z)=>[x*c+z*s,y,z*c-x*s])}
// moves every point with f(x,y,z) -> [x,y,z] and works the surface out again: dents, waves, sagging cloth
export const bend=(g,f)=>{const pos=[];for(let i=0;i<g.pos.length;i+=3)pos.push(...f(g.pos[i],g.pos[i+1],g.pos[i+2]));const K=i=>[0,1,2].map(k=>Math.round(pos[i*3+k]*20)).join(),M={};for(let t=0;t<g.idx.length;t+=3){const q=[0,1,2].map(k=>g.idx[t+k]),[a,b,c]=q.map(i=>pos.slice(i*3,i*3+3)),u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];for(const i of q){const o=M[K(i)]??=[0,0,0];n.forEach((x,k)=>o[k]+=x)}}
 const nor=[];for(let i=0;i<pos.length/3;i++){const o=M[K(i)]||[0,1,0],l=hypot(...o)||1;nor.push(...o.map(x=>x/l))}return {...g,pos,nor}}
