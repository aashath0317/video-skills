// node kit/keys.mjs   in the project folder. Takes a second; ae/make.mjs runs it by itself before it opens After Effects.
// Finds what makes After Effects drop a whole scene while the browser shows it without a complaint: two keys on one frame or in the wrong order, numbers that are not numbers,
// unknown curves, outlines with different points, and in ae/*.jsx code that is too modern for After Effects or a nested ?: without brackets.
import fs from"node:fs";import vm from"node:vm";
const SRC=[...fs.readFileSync("film.html","utf8").matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>!/^(kit|build)\//.test(f)),rd=f=>fs.readFileSync(f,"utf8"),bad=[],c={console};c.window=c;let keys=0,layers=0;
const nums=v=>typeof v==="number"?[v]:Array.isArray(v)?v.flatMap(nums):typeof v==="string"?[]:[NaN],show=K=>JSON.stringify(K.map(k=>k.map(x=>typeof x==="string"&&x.length>22?x.slice(0,22)+"...":x))).slice(0,300);
// K = [[frame, value, curve to the next key], ...]
function track(where,K,CV,text){keys+=K.length;const say=m=>bad.push(`${where} | ${m} | ${show(K)}`);
 for(let i=1;i<K.length;i++)if(!(K[i][0]>K[i-1][0]+.001)){say(K[i][0]===K[i-1][0]?`two keys on frame ${K[i][0]}`:`the key on frame ${K[i][0]} comes after the one on ${K[i-1][0]}`);break}
 if(K.some(k=>!Number.isFinite(k[0])))say("a frame is not a number");if(text)return;if(K.some(k=>nums(k[1]).some(x=>!Number.isFinite(x))))say("a value is not a number");
 if(new Set(K.map(k=>Array.isArray(k[1])?k[1].length:typeof k[1])).size>1)say("values of different kinds");if(CV)for(const k of K)if(typeof k[2]==="string"&&k[2]!=="hold"&&!CV.has(k[2])){say(`unknown curve "${k[2]}"`);break}
 if(typeof K[0][1]==="string"&&/^M/.test(K[0][1])&&new Set(K.map(k=>k[1].replace(/-?[\d.]+(e-?\d+)?/g,"").replace(/[\s,]+/g,""))).size>1)say("the outlines have different points")}
function old(f){const t=rd(f);let i=0,line=1,last="",word="";const St=[{q:0,after:false}],fault=m=>bad.push(`${f} line ${line} | ${m}`),top=()=>St[St.length-1];
 while(i<t.length){const h=t[i];if(h==="\n"){line++;i++;continue}if(/\s/.test(h)){i++;continue}if(h==="/"&&t[i+1]==="/"){while(i<t.length&&t[i]!=="\n")i++;continue}if(h==="/"&&t[i+1]==="*"){const e=t.indexOf("*/",i);line+=t.slice(i,e).split("\n").length-1;i=e+2;continue}
  if(h==='"'||h==="'"){i++;while(t[i]!==h&&i<t.length){if(t[i]==="\\")i++;i++}i++;last='"';word="";continue}if(h==="`"){fault("text in ` marks: use \" and +");i++;while(t[i]!=="`"&&i<t.length){if(t[i]==="\n")line++;i++}i++;continue}
  if(h==="/"&&(!last||/[(,=:[!&|?{};+\-*<>~^%]/.test(last)||word==="return")){i++;let k=false;while(i<t.length&&(t[i]!=="/"||k)){if(t[i]==="\\")i++;else if(t[i]==="[")k=true;else if(t[i]==="]")k=false;i++}i++;while(/[a-z]/.test(t[i]))i++;last='"';word="";continue}
  if(/[A-Za-z_$]/.test(h)){let j=i;while(/[\w$]/.test(t[j]))j++;const w=t.slice(i,j);if((w==="let"||w==="const"||w==="class")&&last!=="."&&/^\s+[\w{[]/.test(t.slice(j,j+3)))fault(`"${w}": use var and function`);word=w;last="a";i=j;continue}
  if(h==="="&&t[i+1]===">"){fault("=>: use function(){}");i+=2;last=">";continue}if(h==="."&&t.slice(i,i+3)==="..."){fault("...: not known there");i+=3;continue}if(h==="?"&&(t[i+1]==="?"||t[i+1]==="."&&!/\d/.test(t[i+2]))){fault(t.slice(i,i+2)+": not known there");i+=2;continue}
  if("([{".includes(h))St.push({q:0,after:false});else if(")]}".includes(h)){if(St.length>1)St.pop()}else if(h===","||h===";"){top().q=0;top().after=false}else if(h==="?"){if(top().q||top().after)fault("nested ?: without brackets, After Effects reads it wrongly");top().q++}else if(h===":"&&top().q){top().q--;top().after=true}
  if(h==="}"){const s=top();s.q=0;s.after=false}last=h;word="";i++}}
if(SRC.includes("ae/scenes.jsx")){ // scenes as code (style art)
 for(const f of new Set([...SRC.filter(f=>/^ae\/.*\.jsx$/.test(f)),...fs.readdirSync("ae").filter(f=>/\.jsx$/.test(f)).map(f=>"ae/"+f)]))old(f);
 // a film's own function with the name of a helper that only After Effects loads wins over that helper there, without any message, while the browser looks right
 const names=f=>[...rd(f).matchAll(/^(?:function |var )(\w+)/gm)].map(m=>m[1]),seen2=new Set([...rd("shim.js").matchAll(/\b(?:G|window)\.(\w+)=/g)].map(m=>m[1]));
 for(const h of["ae/extra.jsx","ae/main.jsx"])if(fs.existsSync(h)){const H=new Set(names(h).filter(n=>!seen2.has(n)));for(const f of SRC)if(/^ae\/.*\.jsx$/.test(f)&&f!=="ae/lib.jsx")for(const n of names(f))if(H.has(n))bad.push(`${f} | "${n}" is also the name of a helper in ${h}: call it something else`)}
 c.document={createElementNS:()=>({setAttribute(){},getTotalLength:()=>1,getPointAtLength:()=>({x:0,y:0})})};c.F={textW:(t,s)=>String(t).length*s*.6,glow(){}};vm.createContext(c);for(const f of SRC)vm.runInContext(rd(f),c,{filename:f});
 const T=vm.runInContext("TIMES",c),S=T.scenes,SCN=vm.runInContext("SCN",c),CV=new Set(Object.keys(vm.runInContext("CV",c)));track("TIMES",S.map(s=>[s[1],0]),null);
 S.forEach((s,i)=>{const d=(S[i+1]?.[1]??T.len)-s[1],seen=new Set;let X;try{X=SCN[s[0]](d)}catch(e){bad.push(`scene ${s[0]} | ${e.message}`);return}
  const go=X=>{if(!X?.L||seen.has(X))return;seen.add(X);for(const l of X.L){layers++;const P=[...Object.entries(l.P||{}),...(l.items||[]).flatMap(q=>Object.entries(q.P||{}).map(([k,p])=>[q.n+" "+k,p])),["blur",l.blur],["colour",l.fc],["words",l.str]];
   for(const[k,p]of P)if(p?.K)track(`scene ${s[0]} | ${l.name} | ${k}`,p.K,CV,k==="words");else if(p&&/^[parso]$/.test(k)&&p.v!==undefined&&nums(p.v).some(x=>!Number.isFinite(x)))bad.push(`scene ${s[0]} | ${l.name} | ${k} | not a number: ${JSON.stringify(p.v)}`);go(l.Q)}};go(X)})}
else if(SRC.includes("scenes.js")){ // scenes as data
 vm.createContext(c);for(const f of SRC)if(!/^(draw|view3d)\.js$/.test(f))vm.runInContext(rd(f),c,{filename:f});const has=x=>vm.runInContext(`typeof ${x}!=="undefined"`,c)?vm.runInContext(x,c):null,CV=new Set(["land","launch","travel","steep","lin",...Object.keys(has("CURVES")||{})]),CUT=has("CUT"),S=has("S");
 if(CUT)track("CUT",CUT.map(f=>[f,0]),null);const L=Array.isArray(S)?S:Array.isArray(has("K"))?[{id:"film",k:has("K")}]:[];
 const go=(id,A)=>{for(const q of A||[]){if(!q||typeof q!=="object")continue;layers++;for(const[k,v]of Object.entries(q)){if(!Array.isArray(v)||!v.length)continue;if(typeof v[0]==="object"&&!Array.isArray(v[0])){go(id,v);continue}if(!Array.isArray(v[0])||typeof v[0][0]!=="number"||v.some(x=>!Array.isArray(x)||x.length<2))continue;
   if(k==="path")track(`scene ${id} | ${q.n} | path`,v.map(x=>[x[0],x.slice(1)]),null);else track(`scene ${id} | ${q.n} | ${k}`,v,CV,k==="vals")}}};for(const s of L)go(s.id,s.k)}
else console.log("no scenes.js or ae/scenes.jsx in film.html: nothing checked");
if(bad.length)console.log(bad.slice(0,40).join("\n"));console.log(`${keys} keys in ${layers} layers: ${bad.length?bad.length+" faults":"no faults"}`);process.exit(bad.length?1:0);
