import {gameName,gameSubtitle} from './brand.js'
// Two interlocking lines, drawn at screen resolution before the game font loads.
function title(c,edge,W){
 const d=Math.min(1.12,W/800)
 c.save()
 c.translate(edge,179)
 c.scale(d,d)
 c.transform(1,-.055,-.16,1,0,0)
 c.textBaseline='middle';c.textAlign='left';c.lineJoin='bevel'
 const ink='#0b1722'
 function line(label,x,y,size,light,mid,dark,side){
  c.font='900 '+size+'px "PingFang SC","Microsoft YaHei",sans-serif'
  const metal=c.createLinearGradient(0,y-size*.46,0,y+size*.48)
  metal.addColorStop(0,light);metal.addColorStop(.54,mid)
  metal.addColorStop(.55,dark);metal.addColorStop(1,mid)
  c.strokeStyle=ink;c.lineWidth=7
  c.strokeText(label,x+2,y+7);c.strokeText(label,x,y)
  c.fillStyle=side;c.fillText(label,x+1,y+4)
  c.lineWidth=1.2;c.strokeStyle=metal;c.strokeText(label,x,y)
  c.fillStyle=metal;c.fillText(label,x,y)
 }
 const gold='#ffbf39'
 c.fillStyle=gold
 for(let i=0;i<3;i++)c.fillRect(3+i*9,-104,5,12)
 c.font='800 12px sans-serif'
 c.fillText(gameSubtitle,38,-97)
 c.fillRect(210,-99,41,2)
 line(gameName.slice(0,-2),0,-54,63,'#fffdf1','#f6f4e5','#b2bfc7','#536175')
 line(gameName.slice(-2),0,35,108,'#fff399','#ffc239','#ee8511','#93320b')
 c.fillStyle=gold
 for(let i=0;i<3;i++)c.fillRect(222+i*10,3,6,76)
 c.fillRect(2,102,246,3)
 c.restore()
}

// Full-bleed sunset, with titles and progress inside the landscape safe area.
export function cover(c,canvas,info,art,progress,ms,error,label){
 const w=info.windowWidth||info.screenWidth,h=info.windowHeight||info.screenHeight
 const rotate=h>w,sw=Math.max(w,h),sh=Math.min(w,h)
 const safe=info.safeArea||{}
 const left=rotate?safe.top||0:safe.left||0
 const right=rotate?safe.bottom??sw:safe.right??sw
 const top=rotate?w-(safe.right??w):safe.top||0
 const bottom=rotate?w-(safe.left||0):safe.bottom??sh
 const scale=Math.min((right-left)/760,(bottom-top)/420)
 const W=Math.min(1060,(right-left)/scale),x=(right+left-W*scale)/2,y=(bottom+top-420*scale)/2
 c.save()
 c.scale(canvas.width/w,canvas.height/h)
 if(rotate){c.translate(w,0);c.rotate(Math.PI/2)}
 c.translate(x,y);c.scale(scale,scale)
 const l=-x/scale,r=(sw-x)/scale,t=-y/scale,b=(sh-y)/scale
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function text(str,x,y,size,color,align='left',weight=600){
  c.textAlign=align;c.textBaseline='middle';c.font=weight+' '+size+'px sans-serif'
  c.fillStyle=color;c.fillText(str,x,y)
 }
 const sky=c.createLinearGradient(0,0,0,365)
 for(const [p,color] of [[0,'#193451'],[.35,'#b56d62'],[.6,'#ffb259'],[1,'#0a1826']])sky.addColorStop(p,color)
 box(l,t,r-l,b-t,sky)
 const sun=W*.71
 for(const radius of [127,111,96]){
  c.beginPath();c.arc(sun,171,radius,0,Math.PI*2)
  c.fillStyle=radius===96?'#ffe4a1':'#ffdf932e';c.fill()
 }
 for(let i=0;i<3;i++){
  c.beginPath();c.moveTo(l,b)
  for(let j=l;j<r+7;j+=6)c.lineTo(j,205+i*37+23*Math.sin(j*.018+i)+9*Math.sin(j*.052)+4*Math.cos(j*.39))
  c.lineTo(r,b);c.closePath();c.fillStyle=['#a4544a','#573544','#102330'][i];c.fill()
 }
 const shade=c.createLinearGradient(0,0,W*.64,0)
 shade.addColorStop(0,'#071928f5');shade.addColorStop(1,'#07192800')
 box(l,t,r-l,b-t,shade)
 const width=Math.min(540,W*.63)
 if(art)c.drawImage(art,sun-width*.5,349-width*2/3,width,width*2/3)
 const fade=c.createLinearGradient(0,265,0,362)
 fade.addColorStop(0,'#06152200');fade.addColorStop(1,'#061522')
 box(l,265,r-l,b-265,fade)
 const edge=W*.07
 title(c,edge,W)
 const bar=W-edge*2,fill=bar*progress
 const dots='.'.repeat(1+Math.floor(ms/280)%3)
 text(error?'加载失败，点击屏幕重试':'Loading'+dots,edge,350,16,error?'#ffad86':'#fff3db')
 if(!error)text(label||(progress===1?'准备就绪':'正在加载资源'),W/2,350,13,'#cadce4','center',400)
 text(Math.floor(progress*100)+'%',W-edge,350,16,'#ffce75','right')
 box(edge-2,369,bar+4,12,'#405265')
 box(edge,371,bar,8,'#132838')
 if(fill>0){
  const light=c.createLinearGradient(edge,0,edge+fill,0)
  light.addColorStop(0,'#e47a2c');light.addColorStop(1,'#ffd66a')
  box(edge,371,fill,8,light)
  box(edge,371,fill,2,'#fff1b999')
  const sweep=ms*.38%(bar+90)-90
  for(let j=0;j<9;j++){
   const a=Math.max(0,sweep+j*9),z=Math.min(fill,sweep+j*9+6)
   if(z>a)box(edge+a,371,z-a,8,'#fff8cd55')
  }
  box(edge+fill-2,370,3,10,'#fff4cb')
 }
 c.restore()
}
