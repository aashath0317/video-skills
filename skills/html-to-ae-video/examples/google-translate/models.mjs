// 3D objects used by the film and written as GLB for After Effects: the raised letters of the sign and the microphone.
// The slab that changes shape through the film is built in motion.js, because its size changes on every frame.
import {readFileSync} from 'node:fs'
const O=JSON.parse(readFileSync(new URL('./outlines.json',import.meta.url),'utf8')),{hypot,cos,sin,PI,min,max}=Math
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
// letters with a round edge: size in pixels, depth, edge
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
export default G=>[
 {name:'jp',tint:1,roughness:.7,colours:{ink:'#1b1c21'},geo:letters(O.jp,360,46,7)},
 {name:'en',tint:1,roughness:.7,colours:{ink:'#1b1c21'},geo:letters(O.en,330,46,7)},
 {name:'mic',colours:{white:'#ffffff'},geo:G.merge(
  G.lathe([[0,-46],[14,-45],[28,-37],[36,-22],[37,-8],[37,50],[36,64],[28,79],[14,87],[0,88]],64,60),
  G.tube([[-62,14,0],[-62,-8,0],[-54,-34,0],[-34,-56,0],[0,-66,0],[34,-56,0],[54,-34,0],[62,-8,0],[62,14,0]],9),
  G.tube([[0,-66,0],[0,-84,0],[0,-104,0]],9),G.tube([[-36,-108,0],[0,-108,0],[36,-108,0]],9))}
]
