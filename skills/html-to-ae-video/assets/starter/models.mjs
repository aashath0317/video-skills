// Every 3D object in the film. Used by the HTML film and written as GLB for After Effects. Sizes are design pixels, centred on 0,0,0.
export default G=>[
 {name:'cup',colours:{accent:'#ff4f2e'},
  geo:G.merge(
   G.lathe([[0,-150],[60,-150],[118,-150],[138,-138],[146,-110],[158,0],[168,110],[172,138],[168,150],[158,150],[152,138],[146,60],[132,-80],[110,-120],[0,-124]]),
   G.tube([[150,70,0],[205,92,0],[262,60,0],[266,-10,0],[215,-66,0],[146,-78,0]],19)),
 },
 {name:'tag',colours:{accent:'#ff4f2e'},geo:G.slab(560,190,44,40)}, // a card that carries live words (faceOn in the film, stick3d in After Effects)
 {name:'coffee',tint:1,roughness:.9,colours:{coffee:'#5a2f1d'},geo:G.lathe([[0,92],[80,92],[140,92],[149,94],[151,99],[147,103],[140,104],[80,104],[0,104]],96,60)}
]
