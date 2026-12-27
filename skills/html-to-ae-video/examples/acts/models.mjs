// Every 3D object of the film. The HTML film and the GLB files for After Effects use the same meshes. Sizes are design pixels, y up; things that stand have their foot at y = 0.
// tint .85 = strong colour. Very dark and near-white paints get the right finish by themselves (exact:true switches that off).
const strong={tint:.85,roughness:.62}
export default G=>{
 const m=(name,geo,colours,o={})=>({name,colours,geo,...o})
 return [
 m('ring',G.turnX(G.torus(150,30),90),{red:'#d8543a',blue:'#3d6fa5'},strong), // faces the viewer
 m('ball',G.move(G.sphere(80,48),0,80,0),{red:'#d8543a',blue:'#3d6fa5',paper:'#fbf8f3',ink:'#1d2730'},strong),
 m('stand',G.puck(240,90,14),{paper:'#fbf8f3',ink:'#1d2730',blue:'#3d6fa5'},strong),
 m('dish',G.spin(G.poly([[0,0],[80,0,24],[150,120,80],[150,150,5],[136,150,5],[134,122,70],[72,16,24],[0,16]])),{paper:'#fbf8f3',red:'#d8543a'}),
 m('shade',G.puck(100,2,1),{sand:'#d9ccb8',slate:'#16212b',moss:'#6f9780',clay:'#b96f4f',mist:'#9fb4c2'},{tint:.6,roughness:.95}), // a flat dark disc under things: they stand on something
 m('card',G.slab(760,300,60,50,8),{paper:'#fbf8f3'}),
 m('bar',G.roundedBox(260,1500,150,34),{ink:'#1d2730'},strong)]}
