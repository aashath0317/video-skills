// Shows the pictures Blender made (render3d/pass/<name>/NNNN.png) as a layer of the browser film: V("Blender film",1280,720,[640,360],[],{bl:"shot"})
const V3=(()=>{const src=(q,n)=>`render3d/pass/${q.bl}/${String(Math.floor(n)).padStart(4,"0")}.png`;
return{html:(q,n)=>`<div style="position:relative;width:${q.w}px;height:${q.h}px"><img src="${src(q,n)}" style="position:absolute;inset:0;width:100%;height:100%"></div>`,
// a frame is ready only when its picture is loaded
start(){const r=window.render;window.render=async n=>{const x=await r(n);await Promise.all([...document.images].map(i=>i.decode().catch(()=>{throw Error("missing picture "+i.src)})));return x}}}})();
