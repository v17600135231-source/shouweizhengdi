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
 for(let i=0;i<3;i++)box(edge+i*9,113,5,18,'#ffbe57')
 text('D U S K   V A L L E Y',edge+37,123,14,'#ffcf7c')
 text('暮谷前线',edge+2,185,64,'#081320')
 text('暮谷前线',edge,181,64,'#fff5dc')
 box(edge,234,47,3,'#ffc25c')
 text('坚守阵地   ·   迎击来敌',edge+60,235,15,'#ffdfb4')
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
