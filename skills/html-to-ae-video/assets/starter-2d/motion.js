// Flat 2D look: no models.mjs, no light.json. Times are seconds, sizes are pixels. One card arrives, turns over and becomes the next thing.
const T1=[1.5,2.2],mid1=(T1[0]+T1[1])/2,CARD={w:980,h:430,r:48}
const wob=(t,i)=>[12*sin(t*1.1+i),9*sin(t*1.4+i*1.7)]
film.fast=[[.1,.7],[1.5,2.2],[2.8,3.4]]
function cardAt(t){const [x,y]=wob(t,0),k=SPR(t,.1,.9),back=t>=mid1
 c.save();c.translate(960+x,mix(1500,540,k)+y);c.rotate(mix(-.3,0,k)+.03*sin(t*1.2));c.scale(squash(t,...T1),1)
 shadow(.26,44,100,()=>box(0,0,CARD.w,CARD.h,CARD.r,back?'accent':'sun'))
 if(!back)text('front','Flat card',0,48,{size:150,wt:700,al:'center',ls:-.05});else text('back','Same card, new job',0,34,{size:96,wt:700,col:'white',al:'center',ls:-.05})
 c.restore()}
function render(t){fill('paper');cardAt(t)
 const e=E(t,2.8,3.4);if(e>0){circle(960,540,1200*e,'accent');if(t>3.05)words('end','Everything is vector.',310,590,{size:150,col:'white'},t,3.05,.02)}}
