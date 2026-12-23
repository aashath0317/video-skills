
// ==== movement of every object for the GLB version: x y z scale rx ry rz on each frame ====
film.rig=()=>{const R={},N=round(brief.duration*brief.fps),q=v=>round(v*1000)/1000,add=(n,f,p,s)=>{const r=R[n]??={first:f,v:[],s:s?[]:undefined};if(f!==r.first+r.v.length)return;r.v.push([p.x??CX,p.y??CY,p.z||0,p.s??100,p.rx||0,p.ry||0,p.rz||0].map(q));if(s)r.s.push(s.map(q))}
 const BASE=[[980,440,84],[1240,520,52],[1240,470,52],[372,372,92],[1080,340,52],[530,980,52]]
 for(let f=0;f<N;f++){const t=f/brief.fps
  if(t<=14.6){const n=phase(t),z=size(t),b=BASE[n];add('h'+n,f,film.poses.hero(t),[z[0]/b[0]*100,z[1]/b[1]*100,z[2]/b[2]*100])}
  if(t<3.2)add('rods',f,film.poses.rods(t));if(t>=11.12&&t<17.27)add('sign2',f,film.poses.sign2(t))
  if(t>=7.12&&t<9.1){const p=film.poses.hero(t);add('bars',f,{x:p.x,y:p.y,s:100,rx:-16+5.5*sin(t*1.55+1),ry:12*sin(t*1.25+.3),rz:0})}
  BARE=true;c.save();c.globalAlpha=0;const it=[];asking(t,it);if(it.length)add('ask',f,it[0][1])
  const st=[];satellites(t,st,false);for(const [m,p] of st)add((t<8?'S1':'S2')+SAT.findIndex(q=>q.m===m),f,p);c.restore();BARE=false
  if(t>=1.02&&t<3.3||t>=14.72&&t<17.27)for(const k of TILES){const {f:e,p}=tilePose(t,k);add((t<8?'A':'G')+k.i,f,{...p,s:max(p.s,.01),ry:p.ry+(e>=.5?180:0),rz:e>=.5?-p.rz:p.rz})}}
 return {rig:R,sat:SAT.map(k=>q(k.z)),lens:LENS}}
