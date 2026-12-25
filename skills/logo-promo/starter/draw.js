// Draws scenes.js in the browser, as one SVG picture. The same for every logo promo: change scenes.js, not this file. ae/scenes.jsx reads the same list for After Effects.
const CV={land:F.CURVES.LAND,launch:F.CURVES.LAUNCH,travel:F.CURVES.TRAVEL,steep:F.CURVES.STEEP,...CURVES},isT=v=>Array.isArray(v)&&Array.isArray(v[0]);
const mixd=(a,b,t)=>{const B=b.match(/-?\d*\.?\d+(?:e-?\d+)?/g);let i=0;return a.replace(/-?\d*\.?\d+(?:e-?\d+)?/g,x=>+(+x+(B[i++]-x)*t).toFixed(3))};
const val=(v,n)=>{if(!isT(v))return v;const m=v.length;if(n<=v[0][0])return v[0][1];if(n>=v[m-1][0])return v[m-1][1];let i=0;while(n>=v[i+1][0])i++;const[f,a,c]=v[i],[g,b]=v[i+1];if(c=="hold")return a;const t=CV[c]?F.bez(CV[c],(n-f)/(g-f)):(n-f)/(g-f);return typeof a=="string"?(a[0]=="#"?F.mixc(a,b,t):mixd(a,b,t)):Array.isArray(a)?a.map((x,j)=>x+(b[j]-x)*t):a+(b-a)*t};
let ID=0;const R3=x=>+(+x).toFixed(3);
const draw=(L,n)=>L.map(q=>{if(q.a!=null&&n<q.a||q.z!=null&&n>=q.z)return"";const p=val(q.p||[0,0],n),s=val(q.s??1,n),r=val(q.r??0,n),o=val(q.o??1,n),sx=Array.isArray(s)?s[0]:s,sy=Array.isArray(s)?s[1]:s;if(o<=0||!sx||!sy)return"";
 const wrap=i=>`<g transform="translate(${R3(p[0])} ${R3(p[1])}) rotate(${R3(r)}) scale(${R3(sx)} ${R3(sy)})"${o<1?` opacity="${R3(o)}"`:""}${q.b?` style="filter:blur(${q.b}px)"`:""}>${i}</g>`;
 const ink=()=>`fill="${q.f?val(q.f,n):"none"}"${q.st?` stroke="${val(q.st,n)}" stroke-width="${R3(val(q.sw||1,n))}" stroke-linecap="${q.butt?"butt":"round"}" stroke-linejoin="round"`:""}`;
 if(q.t=="g")return wrap(draw(q.k,n));
 if(q.t=="m"){const id="m"+(++ID),b=q.box||[0,0,1280,720];return wrap(`<mask id="${id}" maskUnits="userSpaceOnUse" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" style="mask-type:alpha">${draw(q.by,n)}</mask><g mask="url(#${id})">${draw(q.k,n)}</g>`)}
 if(q.t=="r"){const w=val(q.wh,n),k=Math.min(val(q.q??0,n),w[0]/2,w[1]/2);return w[0]<=0||w[1]<=0?"":wrap(`<rect x="${R3(-w[0]/2)}" y="${R3(-w[1]/2)}" width="${R3(w[0])}" height="${R3(w[1])}" rx="${R3(k)}" ${ink()}/>`)}
 if(q.t=="e"){const w=val(q.rr,n);return w[0]<=.01||w[1]<=.01?"":wrap(`<ellipse rx="${R3(w[0])}" ry="${R3(w[1])}" ${ink()}/>`)}
 if(q.t=="p"){const e=val(q.tr??1,n),b=val(q.t0??0,n);if(e<=b)return"";return wrap(`<path d="${val(q.d,n)}" fill-rule="evenodd" ${ink()}${e<1||b>0?` pathLength="1" stroke-dasharray="${R3(e-b)} 2" stroke-dashoffset="${R3(-b)}"`:""}/>`)}
 if(q.t=="x"){const ls=(q.ls??0)*q.size,W=F.textW(q.str,q.size,q.w||600,ls);return wrap(`<text x="${R3(q.al=="l"?0:q.al=="r"?-W:-W/2)}" y="${R3(q.size*FILM.font.base)}" font-family="${FILM.font.css}" font-size="${q.size}" font-weight="${q.w||600}" letter-spacing="${ls}" fill="${val(q.c,n)}">${q.str.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</text>`)}return""}).join("");
F.font=FILM.font.css;
F.film({len:LEN,font:FILM.font.css,audio:"audio/preview.wav",scenes:[{id:"promo",from:0,draw:n=>{ID=0;return`<svg width="1280" height="720" viewBox="0 0 1280 720" style="position:absolute;left:0;top:0"><rect width="1280" height="720" fill="${val(GROUND,n)}"/>${draw(K,n)}</svg>`}}]});
