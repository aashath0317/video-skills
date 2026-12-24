// Draws scenes.js in the browser. The same for every film: do not change it per film, change scenes.js.
Object.assign(F.theme,{text:FILM.ink,brand:FILM.brand,...FILM.theme});F.font=FILM.font.css;
// ---- draws the scene description. val() reads a track the way After Effects reads its keys ----
const CV={land:F.CURVES.LAND,launch:F.CURVES.LAUNCH,travel:F.CURVES.TRAVEL,steep:F.CURVES.STEEP},isT=v=>Array.isArray(v)&&Array.isArray(v[0]);
const val=(v,n)=>{if(!isT(v))return v;const m=v.length;if(n<=v[0][0])return v[0][1];if(n>=v[m-1][0])return v[m-1][1];let i=0;while(n>=v[i+1][0])i++;const [f,a,c]=v[i],[g,b]=v[i+1];if(c=="hold")return a;const t=CV[c]?F.bez(CV[c],(n-f)/(g-f)):(n-f)/(g-f);return typeof a=="string"?F.mixc(a,b,t):Array.isArray(a)?a.map((x,j)=>x+(b[j]-x)*t):a+(b-a)*t};
const px=F.px,sh=(s)=>s?`box-shadow:0 ${s[0]}px ${s[1]}px ${s[2]}px ${F.alpha(s[3],s[4])};`:"";
const logo=z=>`<div style="width:${z}px;height:${z*LOGO.h/LOGO.w}px"><div style="position:absolute;left:0;top:0;transform:scale(${z/LOGO.w});transform-origin:0 0">${draw(LOGO.k,0)}</div></div>`;
const draw=(L,n)=>L.map(q=>{if(q.a!=null&&n<q.a||q.z!=null&&q.t!="x"&&q.t!="T"&&q.t!="logo"&&n>=q.z||q.z2!=null&&n>=q.z2)return"";
 let p=q.path?F.path(n,q.path):val(q.p||[0,0],n);const s=val(q.s??1,n),r=val(q.r??0,n),o=val(q.o??1,n),b=val(q.b??0,n);if(s<=0||o<=0)return"";
 const wrap=(inner,ax=0,ay=0)=>`<div style="position:absolute;left:0;top:0;transform:translate(${px(p[0])},${px(p[1])}) rotate(${r}deg) scale(${s}) translate(${px(-ax)},${px(-ay)});transform-origin:0 0;${o<1?`opacity:${o};`:""}${b?`filter:blur(${b}px);`:""}">${inner}</div>`;
 if(q.t=="g")return wrap(draw(q.k,n));if(q.t=="c")return wrap(`<div style="position:relative;width:${q.w}px;height:${q.h}px;${q.clip?"overflow:hidden":""}">${draw(q.k,n)}</div>`,q.w/2,q.h/2);
 if(q.t=="r")return wrap(`<div style="width:${q.w}px;height:${q.h}px;border-radius:${q.q}px;background:${q.f?F.alpha(val(q.f,n),q.fo??1):"none"};${q.st?`outline:${q.sw}px solid ${q.st};outline-offset:${-q.sw/2}px;`:""}${sh(q.sh)}"></div>`,q.w/2,q.h/2);
 if(q.t=="e")return wrap(`<svg style="position:absolute;overflow:visible" width="1" height="1"><ellipse rx="${q.rx}" ry="${q.ry}" fill="${q.f||"none"}" stroke="${q.st||"none"}" stroke-width="${q.sw||0}"/></svg>`);
 if(q.t=="p"){const t=q.tr==null?1:val(q.tr,n);if(t<=0)return"";return wrap(`<svg style="position:absolute;overflow:visible" width="1" height="1"><path d="${q.d}" fill="${q.f||"none"}" stroke="${q.st||"none"}" stroke-width="${q.sw||0}" ${q.butt?"":'stroke-linecap="round" stroke-linejoin="round"'} ${t<1?`pathLength="1" stroke-dasharray="${t} 2"`:""}/></svg>`)}
 if(q.t=="v")return wrap(V3.html(q,n),q.w/2,q.h/2);
 if(q.t=="logo"){const z=val(q.z,n);return wrap(logo(z),z/2,z*LOGO.h/LOGO.w/2)}
 if(q.t=="T")return P2(n,q);
 if(q.t=="x"){let str=q.str;if(q.vals)for(const [f,v] of q.vals)if(n>=f)str=v;const shown=q.ty?str.slice(0,Math.max(0,Math.floor((n-q.ty[0])*q.ty[1]+.001))):str;if(!shown)return"";const ls=(q.ls??-.015)*q.z,W=F.textW(str,q.z,q.w,ls),ax=q.al=="r"?W:q.al=="c"?W/2:0;return wrap(`<div style="white-space:pre;font-size:${q.z}px;font-weight:${q.w};letter-spacing:${ls}px;line-height:1.3;color:${val(q.c,n)}">${shown.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</div>`,ax,q.z*.65)}return""}).join("");
const PT=window.P2=(n,q)=>F.P.type(n,q.str,{y:q.y,size:q.z,first:q.first,t0:q.t0,rate:q.rate,weight:q.w||700,hot:q.hot||FILM.brand,color:q.c||FILM.ink});
F.film({len:CUT.at(-1),font:FILM.font.css,audio:"audio/preview.wav",scenes:S.map(s=>({id:s.id,from:s.from,draw:(n,d)=>{F.glow(s.bg.base,s.bg.g);return F.shot(n,d,draw(s.k,n),s.shot)}}))});
