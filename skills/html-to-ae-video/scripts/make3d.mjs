// node make3d.mjs <project>   models.mjs + light.json -> models/*.glb, models/light.hdr and build/models.js (the HTML film uses the same meshes and light)
import {writeFileSync,mkdirSync,existsSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {deflateSync,crc32} from 'node:zlib'
import {project,text} from './common.mjs'
import * as G from './geometry.mjs'
const p=project(),L={direction:[-.42,.78,.62],dark:[.7,.6,.64],bright:1.04,wrap:[-.75,.72],highlight:10,roughness:.5,tint:.1,haze:.04,balance:[.972,1.036,1.05],...JSON.parse(text(join(p,'light.json')))}
if(!existsSync(join(p,'models.mjs'))){console.log('no models.mjs: this film has no 3D');process.exit(0)}
// fromBlender('robot'), the second argument of models.mjs, is a model made by blender/<any>.py with export('robot',...): same mesh and baked picture for the film and the GLB
const fromBlender=name=>{const f=join(p,'blender/out',name);if(!existsSync(f+'.json'))throw Error(`No Blender model "${name}". Run blender.mjs, or check the name in export().`);const {geo,...m}=JSON.parse(text(f+'.json'));return {...m,geo,colours:{own:'#ffffff'},pixels:readFileSync(f+'.rgb')}}
const list=(await import(pathToFileURL(join(p,'models.mjs')).href+'?'+Date.now())).default(G,fromBlender)
for(const d of ['models','build'])mkdirSync(join(p,d),{recursive:true})
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,srgb=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055
// AE's materials mirror about 4% white light, which greys dark and strong colours. Two cures: take it out of the paint (haze),
// and make the material a little metallic (tint), so reflections take the object's own colour. AE ignores KHR_materials_specular.
const clean=(v,tint)=>{const h=L.haze*(1-tint);return 255*srgb(Math.max(0,Math.min(1,(lin(v/255)-h)/(1-h))))}
function png(w,h,px){const raw=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)px.copy(raw,y*(w*3+1)+1,y*w*3,(y+1)*w*3);const ch=(t,d)=>{const b=Buffer.alloc(12+d.length);b.writeUInt32BE(d.length,0);b.write(t,4);d.copy(b,8);b.writeUInt32BE(crc32(b.subarray(4,8+d.length)),8+d.length);return b},ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=2;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',deflateSync(raw)),ch('IEND',Buffer.alloc(0))])}
const pad=(b,v=0)=>Buffer.concat([b,Buffer.alloc((4-b.length%4)%4,v)]),U=1/512,S=1024 // After Effects shows 1 m as 512 px, so 100% scale = design pixels
const paint=(shade,rgb,tint)=>{const n=shade?S:4,px=Buffer.alloc(n*n*3);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const s=shade?Math.max(0,Math.min(1,shade((x+.5)/n,(y+.5)/n))):1;for(let i=0;i<3;i++)px[(y*n+x)*3+i]=Math.round(rgb?clean(rgb[i]*s,tint):255*s)}return png(n,n,px)}
// One Blender model can hold many paints. Dark and strong paint would turn grey or milky under the white mirror light, so its pixels become metallic
// (reflections take the paint's own colour) and rough. Returns the picture for the GLB and its metal/rough picture (green rough, blue metal).
const metal=(px,tint,rough)=>{const luts=Array.from({length:33},(_,k)=>Uint8Array.from({length:256},(_,i)=>Math.round(clean(i,tint+(1-tint)*k/32)))),lv=Uint8Array.from({length:256},(_,i)=>{const x=Math.max(0,Math.min(1,(.13-lin(i/255))/.08));return Math.round(32*x*x*(3-2*x))}),lo=Uint8Array.from({length:256},(_,i)=>Math.round(32*Math.max(0,Math.min(1,(.88*(1-lin(i/255)/L.haze)-tint)/(1-tint))))),a=Buffer.alloc(px.length),q=Buffer.alloc(px.length)
 for(let i=0;i<px.length;i+=3){const k=Math.max(lv[Math.max(px[i],px[i+1],px[i+2])],lo[Math.min(px[i],px[i+1],px[i+2])]),l=luts[k],s=k/32;a[i]=l[px[i]];a[i+1]=l[px[i+1]];a[i+2]=l[px[i+2]];q[i+1]=Math.round(255*(rough+(Math.max(rough,.9)-rough)*s));q[i+2]=Math.round(255*(tint+(1-tint)*s))}return [a,q]}
// One model can come in many colours, and each paint needs its own finish: very dark paint turns grey unless it is metallic and rough, near-white paint turns grey when it is metallic. exact:true in models.mjs keeps your own tint and roughness
const finish=(c,t,r)=>{const v=c.map(x=>lin(x/255)),s=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},dark=s((.13-Math.max(...v))/.08),light=s((Math.min(...v)-.4)/.2);t+=(1-t)*dark;r+=(Math.max(r,.85)-r)*dark;return [t+(Math.min(t,L.tint)-t)*light,r]}
const js={}
for(const m of list){
 const g=m.geo,f=G.facing(g);if(f<.5){for(let i=0;i<g.idx.length;i+=3)[g.idx[i+1],g.idx[i+2]]=[g.idx[i+2],g.idx[i+1]]}
 const pos=g.pos.map(v=>v*U),parts=[new Float32Array(pos),new Float32Array(g.nor),new Float32Array(g.uv),new Uint32Array(g.idx)].map(a=>pad(Buffer.from(a.buffer)))
 const n8=m.pixels&&Math.sqrt(m.pixels.length/3),[aePix,aeMR]=m.pixels?metal(m.pixels,m.tint??L.tint,m.roughness??L.roughness):[]
 const filmImg=m.pixels?png(n8,n8,m.pixels):m.image&&readFileSync(join(p,m.image)),img=m.pixels?png(n8,n8,aePix):filmImg,mr=m.pixels&&png(n8,n8,aeMR),mime=/jpe?g$/i.test(m.image||'')?'image/jpeg':'image/png' // m.image: picture for the front, path inside the project
 for(const [cn,c] of Object.entries(m.colours)){
  const [tint,rough]=m.exact?[m.tint??L.tint,m.roughness??L.roughness]:finish(hex(c),m.tint??L.tint,m.roughness??L.roughness)
  const all=[...parts,pad(img||paint(m.shade,hex(c),tint)),...(mr?[pad(mr)]:[])];let off=0;const bv=all.map((b,i)=>{const r={buffer:0,byteOffset:off,byteLength:b.length,...(i<3?{target:34962}:i===3?{target:34963}:{})};off+=b.length;return r}),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];pos.forEach((v,i)=>{v=Math.fround(v);lo[i%3]=Math.min(lo[i%3],v);hi[i%3]=Math.max(hi[i%3],v)})
  const n=g.pos.length/3,J=pad(Buffer.from(JSON.stringify({asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:m.name}],meshes:[{name:m.name,primitives:[{attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3,material:0}]}],materials:[{name:cn,doubleSided:!!m.doubleSided,pbrMetallicRoughness:{baseColorTexture:{index:0},...(mr?{metallicRoughnessTexture:{index:1},metallicFactor:1,roughnessFactor:1}:{metallicFactor:tint,roughnessFactor:rough})}}],textures:[{source:0,sampler:0},...(mr?[{source:1,sampler:0}]:[])],samplers:[{magFilter:9729,minFilter:9987,wrapS:33071,wrapT:33071}],images:[{bufferView:4,mimeType:mime},...(mr?[{bufferView:5,mimeType:'image/png'}]:[])],accessors:[{bufferView:0,componentType:5126,count:n,type:'VEC3',min:lo,max:hi},{bufferView:1,componentType:5126,count:n,type:'VEC3'},{bufferView:2,componentType:5126,count:n,type:'VEC2'},{bufferView:3,componentType:5125,count:g.idx.length,type:'SCALAR'}],bufferViews:bv,buffers:[{byteLength:off}]})),32),B=Buffer.concat(all)
  const hd=Buffer.alloc(12);hd.write('glTF',0);hd.writeUInt32LE(2,4);hd.writeUInt32LE(28+J.length+B.length,8);const h=(l,t)=>{const b=Buffer.alloc(8);b.writeUInt32LE(l,0);b.writeUInt32LE(t,4);return b}
  writeFileSync(join(p,'models',`${m.name}_${cn}.glb`),Buffer.concat([hd,h(J.length,0x4E4F534A),J,h(B.length,0x004E4942),B]))
 }
 const r=a=>a.map(v=>Math.round(v*1e4)/1e4);js[m.name]={pos:r(g.pos),nor:r(g.nor),uv:r(g.uv),idx:g.idx,colours:m.colours,doubleSided:!!m.doubleSided,...(m.pixels?{own:true,pivot:m.pivot}:{}),shade:img?`data:${mime};base64,`+filmImg.toString('base64'):(m.shade?'data:image/png;base64,'+paint(m.shade).toString('base64'):null)}
 console.log(m.name,g.pos.length/3,'vertices, colours:',Object.keys(m.colours).join(' '))
}
writeFileSync(join(p,'build/models.js'),'const MODELS='+JSON.stringify(js))
// Environment image: solve for the sky brightness that lights a matte surface exactly like the film's shader does.
const {cos,sin,PI,acos,max,min,floor,log2,ceil}=Math,ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},dl=Math.hypot(...L.direction),D=L.direction.map(x=>x/dl)
const want=(a,k)=>(L.dark[k]+(L.bright-L.dark[k])*ss(...L.wrap,cos(a)))**2.2,B=30,N=37,band=i=>(i+.5)*PI/B,A=[],R=[],hot=i=>band(i)<.27?L.highlight:0
for(let j=0;j<N;j++){const a=j*PI/(N-1),row=[];for(let i=0;i<B;i++){const t=band(i);let s=0;for(let q=0;q<72;q++)s+=max(0,cos(a)*cos(t)+sin(a)*sin(t)*cos((q+.5)*2*PI/72));row.push(s/72*2*sin(t)*PI/B)}A.push(row)}
let worst=0
for(let k=0;k<3;k++){const y=A.map((r,j)=>max(.02,want(j*PI/(N-1),k)-r.reduce((s,v,i)=>s+v*hot(i),0)));let x=Array(B).fill(.5)
 for(let it=0;it<4000;it++){const q=A.map(r=>r.reduce((s,v,i)=>s+v*x[i],0));x=x.map((v,i)=>{let n=0,d=0;for(let j=0;j<N;j++){n+=A[j][i]*y[j];d+=A[j][i]*q[j]}return v*n/(d+1e-9)})}
 for(let it=0;it<3;it++)x=x.map((v,i)=>(x[max(0,i-1)]+2*v+x[min(B-1,i+1)])/4)
 R.push(x.map((v,i)=>v+hot(i)));A.forEach((r,j)=>{worst=max(worst,Math.abs(r.reduce((s,v,i)=>s+v*R[k][i],0)-want(j*PI/(N-1),k)))})}
// AE mapping: towards the camera is u=.25, right is u=0, left is u=.5, up is the top row
const w=1024,h=512,b=Buffer.alloc(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=(x+.5)/w*2*PI,v=(y+.5)/h*PI,d=[sin(v)*cos(u),cos(v),sin(v)*sin(u)],f=min(B-1.001,max(0,acos(max(-1,min(1,d[0]*D[0]+d[1]*D[1]+d[2]*D[2])))/PI*B-.5)),i=floor(f),q=f-i,c=[0,1,2].map(k=>(R[k][i]*(1-q)+R[k][min(B-1,i+1)]*q+1.6*ss(.55,.95,d[0]*-Math.sign(D[0]||-1))*ss(-.35,.4,d[1])*[1,.93,.85][k])*L.balance[k]),m=max(...c),e=ceil(log2(m)+1e-9),s=256/2**e,o=(y*w+x)*4;for(let k=0;k<3;k++)b[o+k]=min(255,floor(c[k]*s));b[o+3]=e+128}
writeFileSync(join(p,'models/light.hdr'),Buffer.concat([Buffer.from(`#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${h} +X ${w}\n`),b]))
console.log('light.hdr written, biggest difference from the film shading:',worst.toFixed(3),worst>.15?'(high: lower "highlight" in light.json)':'')
