// Models the Nilo envelope as real geometry and writes one GLB per paper colour. node scripts/make-glb.mjs
import {writeFileSync} from 'node:fs'
import {deflateSync,crc32} from 'node:zlib'
const W=420,H=290,D=50,R=23,U=1/512 // After Effects shows 1 m as 512 px, so 100% scale = the film's size
const COL={white:'#fffaf0',pink:'#ffb3c7',butter:'#ffcf45',mint:'#8fe3bd',tomato:'#ff4f2e'}
const A0=[255,250,240],B0=[255,207,69],GO=[.1,.3,.5,.7,.9] // in-between colours for the big envelope as it turns from white to butter
GO.forEach((g,i)=>COL['step'+(i+1)]='#'+A0.map((a,k)=>Math.round(a+(B0[k]-a)*g).toString(16).padStart(2,'0')).join(''))
// a real surface also mirrors ~4% white light, which washes colours out; take that out of the paper colour
const toLin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,toS=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055,clean=v=>255*toS(Math.max(0,Math.min(1,(toLin(v/255)-HAZE)/(1-HAZE))))
const HAZE=Number(process.argv[2]||.04)
const {exp,sqrt,abs,min,max,sign}=Math,phi=x=>{const t=1/(1+.3275911*abs(x)),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*exp(-x*x);return .5*(1+(x<0?-y:y))},ss=(a,b,x)=>{if(a>b)return 1-ss(b,a,x);x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
const M=.8,flapD=(x,y)=>(y-(-46+sqrt(x*x+700)*M))/sqrt(1+M*M)
const foldD=(x,y)=>(y-(-150+(210-abs(x))*.66))/1.2
const pos=[],nor=[],uv=[],idx=[],half=[W/2,H/2,D/2]
const axis=(L,mid)=>{const a=[],q=L/2;for(let i=0;i<8;i++)a.push(-q+R*i/8);for(let i=0;i<=mid;i++)a.push(-q+R+(L-2*R)*i/mid);for(let i=1;i<=8;i++)a.push(q-R+R*i/8);return a}
for(const [A,B,C] of [[0,1,2],[1,2,0],[2,0,1]])for(const sg of [1,-1]){
 const front=C===2&&sg===1,ga=axis(half[A]*2,front?187:3),gb=axis(half[B]*2,front?122:3),base=pos.length/3
 for(const a of ga)for(const b of gb){
  const q=[0,0,0];q[A]=a;q[B]=b;q[C]=sg*half[C]
  const inn=q.map((x,i)=>max(-half[i]+R,min(half[i]-R,x))),d=q.map((x,i)=>x-inn[i]),l=Math.hypot(...d),n=d.map(x=>x/l),p=inn.map((x,i)=>x+n[i]*R)
  if(front){
   const [x,y]=p,e=flapD(x,y),s=sqrt(x*x+700),dir=[-x/s*M,1],dl=Math.hypot(...dir),k=ss(.72,.97,n[2]),g=.85*exp(-e*e/42)*k
   const fm=ss(30,55,abs(x))*(1-ss(-9,-3,e))*k,f=foldD(x,y),h=.26*exp(-f*f/16)*fm
   p[2]+=k*9.8*phi(e/sqrt(42))-1.8*phi(f/4)*fm
   n[0]+=-dir[0]/dl*g+sign(x)*.55*h;n[1]+=-dir[1]/dl*g+.83*h
   const m=Math.hypot(...n);n.forEach((v,i)=>n[i]=v/m);uv.push((x+W/2)/W,.02+.98*(H/2-y)/H)
  }else uv.push(.5,.005)
  pos.push(p[0]*U,p[1]*U,p[2]*U);nor.push(...n)
 }
 const m=gb.length;for(let i=0;i<ga.length-1;i++)for(let j=0;j<m-1;j++){const k=base+i*m+j;sg>0?idx.push(k,k+m,k+1,k+1,k+m,k+m+1):idx.push(k,k+1,k+m,k+1,k+m+1,k+m)}
}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))
function png(w,h,px){const raw=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)px.copy(raw,y*(w*3+1)+1,y*w*3,(y+1)*w*3);const ch=(t,d)=>{const b=Buffer.alloc(12+d.length);b.writeUInt32BE(d.length,0);b.write(t,4);d.copy(b,8);b.writeUInt32BE(crc32(b.subarray(4,8+d.length)),8+d.length);return b},ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=2;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',deflateSync(raw,{level:9})),ch('IEND',Buffer.alloc(0))])}
const pad=(b,v=0)=>Buffer.concat([b,Buffer.alloc((4-b.length%4)%4,v)]),TW=1536,TH=1080
for(const [name,c] of Object.entries(COL)){
 const rgb=hex(c),px=Buffer.alloc(TW*TH*3)
 for(let y=0;y<TH;y++)for(let x=0;x<TW;x++){const v=(y+.5)/TH,X=((x+.5)/TW-.5)*W,Y=H/2-(v-.02)/.98*H,e=flapD(X,Y),ao=v<.02?1:1-.30*exp((min(e,-2)+2)/15)*ss(.6,-3,e)
  for(let i=0;i<3;i++)px[(y*TW+x)*3+i]=Math.round(clean(rgb[i]*ao))}
 const parts=[pad(Buffer.from(new Float32Array(pos).buffer)),pad(Buffer.from(new Float32Array(nor).buffer)),pad(Buffer.from(new Float32Array(uv).buffer)),pad(Buffer.from(new Uint32Array(idx).buffer)),pad(png(TW,TH,px))]
 let off=0;const bv=parts.map((b,i)=>{const r={buffer:0,byteOffset:off,byteLength:b.length,...(i<3?{target:34962}:i===3?{target:34963}:{})};off+=b.length;return r}),nV=pos.length/3
 const mm=[[1e9,1e9,1e9],[-1e9,-1e9,-1e9]];for(let i=0;i<pos.length;i++){mm[0][i%3]=min(mm[0][i%3],Math.fround(pos[i]));mm[1][i%3]=max(mm[1][i%3],Math.fround(pos[i]))}
 const js={asset:{version:'2.0',generator:'nilo-film'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:'Envelope '+name}],meshes:[{name:'Envelope',primitives:[{attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3,material:0}]}],
  materials:[{name:'Paper '+name,pbrMetallicRoughness:{baseColorTexture:{index:0},metallicFactor:0,roughnessFactor:.38}}],textures:[{source:0,sampler:0}],samplers:[{magFilter:9729,minFilter:9987,wrapS:33071,wrapT:33071}],images:[{bufferView:4,mimeType:'image/png'}],
  accessors:[{bufferView:0,componentType:5126,count:nV,type:'VEC3',min:mm[0],max:mm[1]},{bufferView:1,componentType:5126,count:nV,type:'VEC3'},{bufferView:2,componentType:5126,count:nV,type:'VEC2'},{bufferView:3,componentType:5125,count:idx.length,type:'SCALAR'}],bufferViews:bv,buffers:[{byteLength:off}]}
 const J=pad(Buffer.from(JSON.stringify(js)),32),B=Buffer.concat(parts),hd=Buffer.alloc(12);hd.write('glTF',0);hd.writeUInt32LE(2,4);hd.writeUInt32LE(28+J.length+B.length,8);const h=(l,t)=>{const b=Buffer.alloc(8);b.writeUInt32LE(l,0);b.writeUInt32LE(t,4);return b}
 writeFileSync(`after-effects/models/envelope_${name}.glb`,Buffer.concat([hd,h(J.length,0x4E4F534A),J,h(B.length,0x004E4942),B]))
}
console.log(pos.length/3,'vertices',idx.length/3,'triangles')
