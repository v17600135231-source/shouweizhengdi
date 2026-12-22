// Screen-space symbols shared by Web, WeChat and Douyin. No per-unit textures.
import {vehicle} from '../battle/catalog.js'
const arcX=Math.cos(.14),arcY=Math.sin(.14)
const ice='#8effe5',white='#f6fcff',ink='rgba(7,26,34,.76)',tau=2*Math.PI
function stroke(c,color,width=1.65){
 c.lineJoin=c.lineCap='round'
 c.strokeStyle=ink;c.lineWidth=width+1.9;c.stroke()
 c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
function line(c,x,y,a,b){c.moveTo(x,y);c.lineTo(a,b)}
function circle(c,x,y,r){c.moveTo(x+r,y);c.arc(x,y,r,0,tau)}
// Solid silhouettes remain legible at phone scale over sand and foliage.
const edge='#102833',steel='#a6c6d4',amber='#ffca58'
function plate(c,fill,border=1.45){
 if(border){
  c.lineJoin='round';c.strokeStyle=edge;c.lineWidth=border*2;c.stroke()
 }
 c.fillStyle=fill;c.fill()
}
function helmet(c){
 c.beginPath()
 line(c,-11,9,-10,5);c.lineTo(-5,2);c.lineTo(5,2);c.lineTo(10,5);c.lineTo(11,9)
 c.lineTo(5,11);c.lineTo(-5,11);c.closePath();plate(c,steel)
 c.beginPath();line(c,-6,-4,-5,2);c.lineTo(0,6);c.lineTo(5,2);c.lineTo(6,-4);c.closePath()
 plate(c,edge,1)
 c.beginPath();line(c,-4,-2,4,-2);c.lineTo(3,0);c.lineTo(-3,0);c.closePath();plate(c,ice,0)
 c.beginPath();c.arc(0,-4,7,Math.PI,tau);c.lineTo(8,-3);c.lineTo(-8,-3);c.closePath()
 plate(c,white)
 c.fillStyle=steel;c.fillRect(-1,-11,2,6)
}
export function glyph(c,key,x,y,color=white,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale);c.beginPath()
 switch(key){
 case 'augments':
  for(const y of [-5,1,7]){
   c.beginPath();line(c,-10,y,0,y-5);c.lineTo(10,y)
   if(y===-5){c.lineTo(0,y+5);c.closePath();plate(c,color)}
   else {c.beginPath();line(c,-10,y,0,y+5);c.lineTo(10,y);stroke(c,color,2)}
  }
  break
 case 'streak':
  circle(c,0,0,7)
  for(const s of [-1,1]){line(c,0,s*11,0,s*5);line(c,s*11,0,s*5,0)}
  stroke(c,color,1.7)
  c.fillStyle=color;c.fillRect(-1.5,-1.5,3,3);break
 case 'zone':
  line(c,-7,10,-7,-10);c.lineTo(9,-10);c.lineTo(6,-5);c.lineTo(9,0);c.lineTo(-5,0);c.lineTo(-5,10);c.closePath()
  plate(c,color);break
 case 'coin':
  circle(c,0,0,9);plate(c,amber)
  c.beginPath();circle(c,0,0,6.7);plate(c,'#bc7422',0)
  c.beginPath();line(c,0,-5,4,0);c.lineTo(0,5);c.lineTo(-4,0);plate(c,'#fff3af',0);break
 case 'waves':
  for(let i=0;i<2;i++){
   c.beginPath();line(c,-9,-9,0,-4);c.lineTo(9,-9);c.lineTo(9,-4)
   c.lineTo(0,1);c.lineTo(-9,-4);c.closePath()
   plate(c,i?color:white,1.25);c.translate(0,8)
  }
  break
 case 'timer':
  circle(c,0,1,8);line(c,-2,-10,2,-10);stroke(c,color,2.2)
  c.beginPath();line(c,0,-4,0,1);c.lineTo(3,3);stroke(c,white,1.8);break
 case 'locate':
  for(let i=0;i<4;i++){line(c,-5,-11,-10,-11);c.lineTo(-11,-10);c.lineTo(-11,-5);c.rotate(Math.PI/2)}
  stroke(c,white,2)
  c.beginPath();line(c,0,-7,7,-3);c.lineTo(7,4);c.lineTo(0,8);c.lineTo(-7,4);c.lineTo(-7,-3);c.closePath()
  plate(c,color);c.fillStyle=edge;c.fillRect(-2,1,4,6);break
 case 'back':line(c,-2,-7,-9,0);c.lineTo(-2,7);line(c,-9,0,9,0);stroke(c,color,2.5);break
 case 'pause':line(c,-4,-7,-4,7);line(c,4,-7,4,7);stroke(c,color,3.7);break
 case 'play':line(c,-5,-8,8,0);c.lineTo(-5,8);c.closePath();plate(c,color);break
 case 'close':line(c,-6,-6,6,6);line(c,-6,6,6,-6);stroke(c,color);break
 case 'shield':
  line(c,0,-10,8,-7);c.quadraticCurveTo(9,5,0,10);c.quadraticCurveTo(-9,5,-8,-7);c.closePath()
  plate(c,color);c.fillStyle=edge;c.fillRect(-1,-5,2,9);c.fillRect(-4,-2,8,2);break
 case 'deploy':
  c.translate(-4,1);helmet(c)
  c.beginPath();line(c,7,-5,17,-5);line(c,12,-10,12,0);stroke(c,ice,3.1);break
 case 'group':helmet(c);break
 }
 c.restore()
}
export function brackets(c,x,y,r,color=ice){
 c.save();c.translate(x,y);c.beginPath()
 for(let i=0;i<4;i++){
  line(c,-r,-r*.59,-r,-r+2);c.lineTo(-r+2,-r);c.lineTo(-r*.59,-r);c.rotate(Math.PI/2)
 }
 stroke(c,color);c.restore()
}
function footprint(c,x,y,r){
 c.save();c.translate(x,y);c.scale(1,.48)
 c.beginPath()
 for(let i=0;i<4;i++){
  c.moveTo(r*arcX,r*arcY);c.arc(0,0,r,.14,Math.PI/2-.14);c.rotate(Math.PI/2)
 }
 stroke(c,ice,2.1);c.restore()
}
export function selectedUnit(c,view,u,t){
 const [x,y,z=.48]=view.screen(u,true)
 const s=Math.max(.81,Math.min(1.65,z/.48))
 if(u.flight)brackets(c,x,y,16*s)
 else footprint(c,x,y,(vehicle(u.item.icon-5)?16:10)*s)
 const top=y-(u.flight?23:21)*s-1.4*Math.sin(t*4)
 c.beginPath();line(c,x-5,top-3,x,top);c.lineTo(x+5,top-3);c.lineTo(x,top+3);c.closePath()
 stroke(c,ice,1);c.fillStyle=ice;c.fill()
}
export function waypoint(c,view,point,age,routeUnit){
 const [x,y]=view.screen(point)
 c.save()
 if(routeUnit?.route?.[0]===point&&age<2){
  c.save();c.globalAlpha=.8*Math.min(1,(2-age)*2)
  const [sx,sy]=view.screen(routeUnit,true)
  c.beginPath();c.moveTo(sx,sy)
  for(let i=routeUnit.route.length-1;i>=0;i--){
   const [a,b]=view.screen(routeUnit.route[i]);c.lineTo(a,b)
  }
  c.setLineDash?.([3,6]);c.lineDashOffset=-age*20;stroke(c,ice,1.3);c.restore()
 }
 if(age<.76){
  c.save();c.globalAlpha=1-age/.76;footprint(c,x,y,10+age*22);c.restore()
 }
 footprint(c,x,y,10)
 const h=y-15+1.3*Math.sin(age*5)
 c.beginPath();line(c,x,h+6,x,y);stroke(c,ice,1.25)
 c.beginPath();line(c,x,h-6,x+6,h);c.lineTo(x,h+6);c.lineTo(x-6,h);c.closePath()
 c.fillStyle='#10514e';c.fill();stroke(c,ice,1.6)
 c.beginPath();circle(c,x,h,1.7);c.fillStyle=white;c.fill();c.restore()
}
export function lasso(c,path){
 c.save();c.beginPath();c.moveTo(path[0].x,path[0].y)
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i];c.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)
 }
 const end=path[path.length-1];c.lineTo(end.x,end.y)
 c.fillStyle='#56fadc22';c.fill();stroke(c,ice,1.45);c.restore()
}
export function unlockTag(c,x,y,px,py,enabled){
 const accent=enabled?'#ffe090':'#bbc6cd'
 c.save();c.translate(x,y)
 c.beginPath();line(c,0,13,px-x,py-y);stroke(c,accent,1)
 c.beginPath();circle(c,px-x,py-y,3);c.fillStyle=accent;c.fill();stroke(c,accent,1)
 c.beginPath();line(c,-32,-15,32,-15);c.lineTo(38,-9);c.lineTo(38,10);c.lineTo(33,15)
 c.lineTo(5,15);c.lineTo(0,20);c.lineTo(-5,15);c.lineTo(-33,15);c.lineTo(-38,10);c.lineTo(-38,-9);c.closePath()
 c.fillStyle='#102532f5';c.fill();c.lineWidth=1.2;c.strokeStyle=accent;c.stroke()
 c.translate(-20,0);c.beginPath();c.arc(-1,-5,4.5,Math.PI,tau);line(c,-5.5,-5,-5.5,0)
 c.strokeStyle=enabled?ice:accent;c.lineWidth=1.8;c.stroke()
 c.fillStyle=c.strokeStyle;c.fillRect(-7,-1,14,10);c.fillStyle=ink;c.fillRect(-1,2,2,5)
 c.beginPath();circle(c,0,3,1.7);c.fill()
 c.fillStyle='#ffffff38';c.fillRect(11,-8,1,16)
 c.restore()
}
