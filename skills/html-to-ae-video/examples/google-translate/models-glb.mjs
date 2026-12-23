// Every object of the film as a model. The same sizes, letters and light as the approved HTML film. Written as GLB for After Effects.
import {readFileSync} from 'node:fs'
const O=JSON.parse(readFileSync(new URL('./outlines.json',import.meta.url),'utf8')),INK='#1b1c21',dark={tint:1,roughness:.9}
export default G=>{const s=(name,w,h,d,r,colours,o={})=>({name,colours,geo:G.slab(w,h,d,r,9),...o});return [
 s('sign',980,440,84,40,{yellow:'#e7ad04'},{tint:1,roughness:.95}),{name:'jp',...dark,colours:{ink:INK},geo:G.letters(O.jp,360,46,7)},{name:'en',...dark,colours:{ink:INK},geo:G.letters(O.en,330,46,7)},
 s('rod',22,1500,22,11,{grey:'#dfe3ec'}),s('bolt',62,62,26,31,{grey:'#c9ccd4'}),
 s('textbox',1240,520,52,48,{white:'#ffffff'}),s('answer',1240,470,52,48,{blue:'#2f79ff'}),s('disc',372,372,92,186,{blue:'#4285f4'}),
 {name:'mic',colours:{white:'#ffffff'},geo:G.merge(
  G.lathe([[0,-46],[14,-45],[28,-37],[36,-22],[37,-8],[37,50],[36,64],[28,79],[14,87],[0,88]],64,60),
  G.tube([[-62,14,0],[-62,-8,0],[-54,-34,0],[-34,-56,0],[0,-66,0],[34,-56,0],[54,-34,0],[62,-8,0],[62,14,0]],9),
  G.tube([[0,-66,0],[0,-84,0],[0,-104,0]],9),G.tube([[-36,-108,0],[0,-108,0],[36,-108,0]],9))},
 s('bar',24,90,24,12,{blue:'#4285f4',red:'#ea4335',yellow:'#fbbc04',green:'#34a853'}),
 s('bubble',1080,340,52,96,{white:'#ffffff'}),s('bubbletail',120,120,40,26,{white:'#ffffff'}),s('phone',530,980,52,78,{ink:INK},dark),
 s('question',900,250,50,84,{blue:'#4285f4'}),s('questiontail',110,110,38,24,{blue:'#4285f4'}),
 s('small1',300,260,46,34,{white:'#ffffff'}),s('small2',440,230,46,34,{coral:'#ff6a55'},{tint:.2}),s('small3',620,210,46,34,{green:'#22a565'},{tint:.3}),s('small4',500,220,46,34,{navy:'#0f2a78'},{tint:.8,roughness:.7}),
 s('tile',170,170,40,34,{blue:'#4285f4',red:'#ea4335',yellow:'#fbbc04',green:'#34a853',deep:'#1a62ee',coral:'#ff6a55',mint:'#22a565'})]}
