// Scenes. Times are seconds, sizes are pixels on the brief's canvas.
const cup=model('cup','accent'),coffee=model('coffee','coffee')
film.poses.cup=t=>({x:1340,y:mix(-420,560,O(t,.15,1.0))+14*sin(t*2.4),s:mix(100,150,O(t,.15,1.0)),rx:26+4*sin(t*1.7),ry:mix(-250,28,O(t,.15,1.5))+7*sin(t*1.3),rz:-8+3*sin(t*2)})
const tag=model('tag','accent'),tagF=faceOn(tag,560,190,23)
film.poses.tag=t=>({x:430,y:mix(1300,930,O(t,.8,1.5)),s:100,rx:8+6*sin(t*1.6),ry:mix(-160,-14,O(t,.8,1.7))+12*sin(t*1.4),rz:-4+2*sin(t)})
film.fast=[[.15,.7],[2.7,3.35]]
function opening(t){
 fill('paper')
 text('time','7:02 AM',150,390,{size:46,wt:600,col:'accent',ls:-.02})
 words('line1','Coffee',140,590,{size:200},t,.35)
 words('line2','first.',140,790,{size:200},t,.6)
 tagF.draw('tag',x=>tagF.text(x,'tag','Fresh now',280,122,{size:84,wt:700,col:'white',al:'center'}))
 draw3d([[cup,film.poses.cup(t)],[coffee,film.poses.cup(t)],[tag,film.poses.tag(t)]])
}
function closing(t){
 const e=E(t,2.7,3.3);circle(1340,560,1700*e,'accent')
 if(t>3.0){const m=1-SPR(t,3.0,3.55);c.save();c.globalAlpha*=S(t,3.0,3.15);text('end','Emails can wait.',960,580,{size:150,wt:700,col:'white',al:'center',ls:-.05},0,m*80);c.restore()}
}
function render(t){opening(t);if(t>2.7)closing(t)}
