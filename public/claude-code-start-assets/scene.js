const c=document.querySelector('canvas'),g=c.getContext('2d')
let seed=360
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),w,h)}
const glow=g.createRadialGradient(136,99,12,136,99,112)
;['#ff9a4e','#c35226','#692717','#311714','#1c100e','#0d0b0a'].forEach((v,i)=>glow.addColorStop(i/5,v))
box(0,0,260,180,glow)
for(let n=0;n<104;n++){
 let x=rand()*250,y=rand()*80
 box(x,y,1,1,'rgba(255,194,137,'+rand()*.8+')')
}
function star(x,y){box(x-2,y,5,1,'#ff9957');box(x,y-2,1,5,'#ff9957');box(x,y,1,1,'#fffad6')}
star(81,43);star(192,57);star(162,23);star(45,74)
for(let y=-33;y<=33;y++){
 let r=Math.round(Math.sqrt(1089-y*y))
 if(y>5&&y%6===0)continue
 box(138-r,83+y,r*2,1,'rgb(255,'+(180-y*2)+','+(98-y)+')')
}
for(let i=0;i<50;i++){
 let x=rand()*245,y=53+rand()*43
 box(x,y,Math.floor(3+rand()*26),1,'#ff884833')
}
function ridge(points,color){
 let dy=0
 for(let x=0;x<260;x++){
 let k=1;while(points[k][0]<x)k++
 let [a,b]=points[k-1],[d,e]=points[k]
 dy=dy*.74+(rand()-.5)*3
 let y=b+(e-b)*(x-a)/(d-a)+dy
 box(x,y,1,160,color)
 }}
ridge([[0,87],[55,65],[80,84],[91,75],[126,100],[156,90],[177,76],[186,80],[206,61],[260,90]],'#8d3821')
ridge([[0,65],[38,77],[59,91],[77,85],[112,107],[156,105],[187,88],[196,93],[223,72],[260,87]],'#532118')
ridge([[0,77],[48,89],[83,103],[99,111],[160,113],[201,98],[228,86],[260,89]],'#321715')
box(0,112,260,65,'#572419')
for(let i=0;i<510;i++){
 let x=rand()*250,y=112+rand()*42
 box(x,y,Math.floor(rand()*18+2),1,Math.abs(x-132)<rand()*48?'#ff904dc9':'#bb4d2b55')
}
function pine(x,y,h,col){
 box(x,y-h,1,h,col)
 for(let i=2;i<h*.91;i++){
 let w=Math.floor((i*.22)*(1-(i%5)*.12)+rand()*1.3)
 box(x-w,y-h+i,2*w+1,1,col)
 }}
for(let i=0;i<160;i++){
 let x=rand()*260,d=Math.abs(x-135)
 if(d>58)pine(x,131-(d-55)*.3,rand()*19+4,'#201111')
}
ridge([[0,92],[55,121],[86,132],[124,138],[170,133],[208,118],[260,96]],'#1d1010')
for(let x of [32,50,61,70,194,207,220,230])pine(x,141,Math.floor(rand()*40+29),'#130d0c')
ridge([[0,118],[59,140],[88,135],[98,129],[166,129],[183,137],[210,136],[260,115]],'#100c0b')
for(let i=0;i<145;i++){
 let x=70+rand()*126,y=130+rand()*20+Math.max(0,Math.abs(x-132)-30)*.34
 box(x,y,Math.floor(rand()*6+1),1,y<133?'#c4562a':'#542317')
}
box(100,130,65,3,'#170e0c')
function crab(){
 const orange='#fa8045',dark='#25120e'
 for(let x of [0,6,28,34]){box(x,0,4,10,'#bd4b25');box(x,0,3,8,orange)}
 box(-11,-15,60,9,'#d65729');box(-11,-15,60,6,orange)
 box(-4,-30,46,31,orange);box(-4,-30,46,2,'#ffb16b');box(-4,-28,2,25,'#ff9952')
 box(-4,-3,46,4,'#dc592b');box(38,-28,4,25,'#e56733')
 for(let x of [5,26])box(x,-20,4,8,dark)
}
g.save();g.translate(108,120);crab();g.restore()
box(129,128,39,3,'#301c19');box(129,128,39,1,'#efa472')
for(let i=0;i<21;i++){
 let x=142+Math.floor((21-i)*.22)
 box(x,107+i,29,1,'#241b1b');box(x,107+i,27,1,'#49302b');box(x,107+i,1,1,'#ffb77c')
}
box(146,107,29,1,'#f78b54')
box(156,115,2,6,'#ff9155');box(154,117,6,2,'#ff9155')
