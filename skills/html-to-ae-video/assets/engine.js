// Film engine. Everything here is shared by all films; scenes live in motion.js.
const Q=new URLSearchParams(location.search),BW=brief.width,BH=brief.height,W=Number(Q.get('w'))||Math.min(BW,1280),H=Math.round(W*BH/BW),SAMPLES=Number(Q.get('multi'))||1,CX=BW/2,CY=BH/2
const {sin,cos,PI,abs,min,max,floor,round,exp,sqrt}=Math,TAU=PI*2,COL=brief.colours
// ---- time curves. The same letters exist in the After Effects library, so a move written E here is E there ----
const clamp=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t,at=(t,a,b)=>clamp((t-a)/(b-a))
const S=(t,a,b)=>{const x=at(t,a,b);return x*x*(3-2*x)}                       // soft in and out: fades, colour
const E=(t,a,b)=>{const x=at(t,a,b);return x**2.65/(x**2.65+(1-x)**2.65)}     // strong in and out: camera, wipes, morphs
const O=(t,a,b)=>1-(1-at(t,a,b))**4                                           // fast then settle: things arriving
const SPR=(t,a,b)=>{const x=at(t,a,b);return 1-(1-x)**4*cos(6.7*x)}           // springy overshoot
const arc=(e,h)=>-h*sin(PI*e)                                                 // add to y so a move travels in an arc
const cvs=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a}
const frame=cvs(W,H),c=frame.getContext('2d'),out=cvs(W,H),f=out.getContext('2d',{alpha:false})
await Promise.all([400,500,600,700].map(w=>document.fonts.load(w+' 40px Film')))
let FT=0 // the frame's own time. Use it for counting numbers, so motion blur never blends two digits
const film={poses:{},layers:{},texts:{},dirty:null}
// ---- drawing ----
const col=n=>COL[n]||n
function fill(n){c.fillStyle=col(n);c.fillRect(-9,-9,BW+18,BH+18)}
function circle(x,y,r,n){if(r<=0)return;c.fillStyle=col(n);c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function box(x,y,w,h,r,n){c.fillStyle=col(n);c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);c.fill()} // x,y is the centre, as in After Effects
function shadow(alpha,drop,blur,draw){c.save();c.shadowColor=`rgba(40,20,10,${alpha})`;c.shadowOffsetY=drop*W/BW;c.shadowBlur=blur*W/BW;draw();c.restore()}
function at2(x,y,draw,{s=1,sx=s,sy=s,r=0,a=1}={}){c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(r);c.scale(sx,sy);draw();c.restore()}
const font=o=>{c.font=`${o.wt} ${o.size}px Film`;c.letterSpacing=o.ls*o.size+'px';c.textAlign=o.al}
// text('id',string,x,y,{size,wt,col,al,ls}) ; the id lets After Effects rebuild the same text at the same place
function text(id,str,x,y,{size=60,wt=600,col:n='ink',al='left',ls=-.04}={},dx=0,dy=0){
 const o={str:String(str),x,y,size,wt,col:n,al,ls};film.texts[id]??=o;c.save();font(o);c.fillStyle=col(n);c.fillText(o.str,x+dx,y+dy);c.restore()
}
// letters rise one after another (After Effects: words())
function words(id,str,x,y,o,t,t0,step=.034){
 o={size:60,wt:700,col:'ink',ls:-.06,...o,al:'left',str,x,y};film.texts[id]??=o;c.save();font(o);c.fillStyle=col(o.col)
 for(let i=0;i<str.length;i++){const h=t0+step*i;if(t<=h)continue;const m=1-SPR(t,h,h+.7);c.save();c.globalAlpha*=clamp((t-h)*12);c.translate(x+c.measureText(str.slice(0,i+1)).width-c.measureText(str[i]).width+o.size*.15*m,y+o.size*.7*m);c.rotate(m*.22);c.fillText(str[i],0,0);c.restore()}c.restore()
}
const width=(str,o)=>{c.save();font({wt:600,size:60,ls:-.04,al:'left',...o});const w=c.measureText(str).width;c.restore();return w}
// ---- 3D: the same meshes and light as the GLB files ----
let gl,cam,scene3
if(typeof MODELS!=='undefined'){gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});gl.setSize(W,H,false);cam=new T.PerspectiveCamera(24,BW/BH,1,20000);cam.position.z=CY/Math.tan(PI/15);cam.updateMatrixWorld()}
const LENS=CY/Math.tan(PI/15)
const v3=a=>new T.Vector3(...a),rgb=h=>[1,3,5].map(i=>parseInt(col(h).slice(i,i+2),16)/255),L3={direction:[-.42,.78,.62],dark:[.7,.6,.64],bright:1.04,wrap:[-.75,.72],...light}
const shades={},geos={}
for(const [n,m] of Object.entries(typeof MODELS==='undefined'?{}:MODELS)){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(m.pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(m.nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(m.uv,2));g.setIndex(m.idx);geos[n]=g
 const im=m.shade&&await new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=m.shade}),k=cvs(im?im.width:2,im?im.height:2),x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,k.width,k.height);if(im)x.drawImage(im,0,0);const t=new T.CanvasTexture(k);t.flipY=false;t.anisotropy=16;shades[n]=t}
function model(name,colour){ // colour is one of the model's colours in models.mjs
 const m=new T.Mesh(geos[name],new T.ShaderMaterial({...(MODELS[name].doubleSided?{side:T.DoubleSide}:{}),uniforms:{two:{value:MODELS[name].doubleSided?1:0},paint:{value:v3(rgb(MODELS[name].colours[colour]||colour))},shade:{value:shades[name]},own:{value:MODELS[name].own?1:0},sun:{value:v3(L3.direction).normalize()},dark:{value:v3(L3.dark)},k:{value:v3([L3.bright,...L3.wrap])}},
 vertexShader:'varying vec3 n,e;varying vec2 q;void main(){q=uv;n=normalMatrix*normal;vec4 a=modelViewMatrix*vec4(position,1.);e=-a.xyz;gl_Position=projectionMatrix*a;}',
 fragmentShader:`varying vec3 n,e;varying vec2 q;uniform float two,own;uniform vec3 paint,sun,dark,k;uniform sampler2D shade;void main(){vec3 N=normalize(n),V=normalize(e);if(two>.5&&dot(N,V)<0.)N=-N;vec3 R=reflect(-V,N);float d=smoothstep(k.y,k.z,dot(N,sun));
 vec3 b=texture2D(shade,q).rgb,p=mix(paint*dark,paint*k.x,d)*b;p+=vec3(1.,.97,.9)*.36*pow(max(dot(R,sun),0.),30.);p+=vec3(1.,.93,.85)*.13*smoothstep(.2,.85,-R.x*sign(sun.x))*smoothstep(-.4,.5,R.y);p+=paint*mix(vec3(1.),b,own)*.2*pow(1.-max(dot(N,V),0.),2.6);gl_FragColor=vec4(p,1.);}`}));m.model=name;return m
}
// a moving part of a Blender model (own export with a pivot): it follows the parent and turns around its pivot, turn(arm,{rz:20}). After Effects: attach3d()
function attach(kid,parent){const a=MODELS[kid.model].pivot||[0,0,0],b=MODELS[parent.model].pivot||[0,0,0];kid.position.set(a[0]-b[0],a[1]-b[1],a[2]-b[2]);parent.add(kid);return kid}
function turn(m,{rx=0,ry=0,rz=0}){m.rotation.set(rx*PI/180,-ry*PI/180,-rz*PI/180)}
// pose in After Effects terms: x,y in pixels from the top left, z away from the viewer, s in %, rotations in degrees
function pose(m,{x=CX,y=CY,z=0,s=100,rx=0,ry=0,rz=0}){m.position.set(x-CX,CY-y,-z);m.scale.setScalar(max(s,.001)/100);m.rotation.set(rx*PI/180,-ry*PI/180,-rz*PI/180)}
function draw3d(items){ // [[mesh,poseObject],...]
 scene3??=new T.Scene();for(const [m] of items)if(!m.parent)scene3.add(m);for(const m of scene3.children)m.visible=false;for(const [m,p] of items){m.visible=p.s!==0;pose(m,p)}gl.render(scene3,cam);c.drawImage(gl.domElement,0,0,BW,BH)
}
// a flat card turning over (2D look): 1 to 0.03 and back to 1; swap what is on it at the middle. After Effects: flipK()
const squash=(t,a,b)=>{const m=(a+b)/2;return max(.03,t<m?1-at(t,a,m)**2:O(t,m,b))}
// words and drawings on the front of a 3D model (3D look): they turn with it. After Effects: stick3d()
// const f=faceOn(card,900,420,26); f.draw('key',x=>f.text(x,'id','Words',60,220,{size:90})) ; draw again only when the key changes
function faceOn(m,w,h,z,res=1.5){const k=cvs(round(w*res),round(h*res)),x=k.getContext('2d'),tex=new T.CanvasTexture(k);tex.anisotropy=8;tex.premultiplyAlpha=true
 const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({transparent:true,depthWrite:false,premultipliedAlpha:true,uniforms:{im:{value:tex},a:{value:1}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform sampler2D im;uniform float a;void main(){gl_FragColor=texture2D(im,q)*a;}'}))
 p.frustumCulled=false;p.position.set(0,0,z);m.add(p);let was=null
 return {mesh:p,w,h,z,draw(key,fn){if(key===was)return;was=key;x.setTransform(res,0,0,res,0,0);x.clearRect(0,0,w,h);fn(x);tex.needsUpdate=true},
  text(x,id,str,px,py,{size=60,wt=600,col:n='ink',al='left',ls=-.04}={}){const o={str:String(str),x:px,y:py,size,wt,col:n,al,ls};film.texts[id]??=o;x.font=`${wt} ${size}px Film`;x.letterSpacing=ls*size+'px';x.textAlign=al;x.fillStyle=col(n);x.fillText(o.str,px,py)}}}
// ---- frames ----
const noise=cvs(256,256);{const k=noise.getContext('2d'),d=k.getImageData(0,0,256,256);let s=77;for(let i=0;i<d.data.length;i+=4){s=s*16807%2147483647;const v=s%256;d.data.set([v,v,v,8],i)}k.putImageData(d,0,0)}
const base=()=>{c.setTransform(W/BW,0,0,W/BW,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
const sub=(t,i,n)=>n===1?t:max(0,t+.76*((i+.5)/n-.5)/brief.fps)
window.draw=(t,encode=true)=>{FT=t;const n=SAMPLES===1?1:(film.fast||[]).some(([a,b])=>t>a&&t<b)?SAMPLES*3:SAMPLES
 for(let i=0;i<n;i++){base();render(sub(t,i,n));f.globalAlpha=1/(1+i);f.drawImage(frame,0,0)}
 if(brief.grain!==0){f.globalAlpha=(brief.grain??.4);f.fillStyle=f.createPattern(noise,'repeat');f.fillRect(0,0,W,H)}
 return encode?out.toDataURL('image/jpeg',.977).split(',')[1]:out}
// transparent footage of one film.layers entry, with motion blur
film.capture=(name,t,n=10)=>{FT=t;const a=cvs(W,H),k=a.getContext('2d');k.globalCompositeOperation='lighter';k.globalAlpha=1/n;for(let i=0;i<n;i++){base();c.clearRect(0,0,BW,BH);film.layers[name](sub(t,i,n));k.drawImage(frame,0,0)}return a.toDataURL('image/png').split(',')[1]}
film.data=()=>{for(let t=0;t<brief.duration;t+=.1)window.draw(t,false);const texts={},poses={},r=v=>round(v*1e3)/1e3
 for(const [id,o] of Object.entries(film.texts)){c.save();base();font({...o,al:'left'});const m=c.measureText(o.str);texts[id]={...o,ink:{l:-m.actualBoundingBoxLeft,r:m.actualBoundingBoxRight,w:m.width}};c.restore()}
 for(const [n,fn] of Object.entries(film.poses))poses[n]=Array.from({length:round(brief.duration*brief.fps)},(_,i)=>{const p={x:CX,y:CY,z:0,s:100,rx:0,ry:0,rz:0,...fn(i/brief.fps)};return [p.x,p.y,p.z,p.s,p.rx,p.ry,p.rz].map(r)})
 return {texts,poses,values:film.values||{},pivots:Object.fromEntries(Object.entries(typeof MODELS==='undefined'?{}:MODELS).filter(x=>x[1].pivot).map(([k,m])=>[k,m.pivot])),layers:Object.keys(film.layers),lens:LENS}}
window.film=film
