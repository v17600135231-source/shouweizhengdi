// Shared landscape menu. All positions are in the 420-high logical viewport.
export function homeMenu(c,{W,edge,topWidth,viewport,rect,grad,font,pict,hit,stars,points,stage,library,best,seen,
 sandbox,music,sound,resume,actions}){
 const white='#f4f7f7',mint='#85ebdb',gold='#ffd078',dim='#b2c7d3'
 c.save()
 c.lineJoin='round';c.lineCap='round'
 // Centre the painted glyphs, including the different ascenders of CJK and digits.
 function label(value,x,y,size,color=white,align='center',weight=500){
  c.font=font(size,weight);c.textAlign=align;c.textBaseline='middle';c.fillStyle=color
  const m=c.measureText(value)
  const dy=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2
  c.fillText(value,x,y+(Number.isFinite(dy)?dy:0))
 }
 function path(color,width,...pts){
  c.beginPath();c.moveTo(pts[0],pts[1])
  for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
  c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 function circle(x,y,r,color,width=1){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 const shadow=c.createLinearGradient(0,0,edge*.54,0)
 shadow.addColorStop(0,'#061728ad');shadow.addColorStop(1,'#06172800')
 rect(-viewport.x,-viewport.y,edge*.54+viewport.x,viewport.height,shadow,0)
 label('暮谷前线',26,50,42,'#101e2a80','left',700)
 label('暮谷前线',26,47,42,'#fff5df','left',700)
 for(let j=0;j<3;j++)path(gold,3,29+j*7,88,33+j*7,79)
 label('D U S K   V A L L E Y',57,84,14,gold,'left',600)
 function shortcut(y,title,open){
  rect(24,y-19,158,38,'#a2d4df55',7)
  rect(25,y-18,156,36,'#102639f2',6)
  label(title,68,y,14,white,'left',600)
  hit(22,y-22,162,44,open)
 }
 shortcut(133,'敌人图鉴',actions.intel)
 pict('intel',46,133,25)
 label(seen,171,133,14,mint,'right')
 shortcut(179,'新手教程',actions.guide)
 path(mint,1.8,35,174,46,169,57,174,46,179,35,174)
 path(mint,1.8,39,178,39,183,46,186,53,183,53,178)
 path(mint,1.6,57,174,57,182)
 path(dim,1.6,163,175,167,179,163,183)

 const y=30,toolsX=Math.min(W-22,topWidth-8)-247
 rect(toolsX-1,y-22,248,44,'#46627999',10)
 rect(toolsX,y-21,246,42,'#0b1c2cf2',9)
 function tool(i,name,on,action){
  const x=toolsX+82*i,ink=on?mint:dim
  if(i)rect(x,y-9,1,18,'#324a5d',0)
  c.save();c.translate(x+22,y)
  if(!i){
   circle(0,0,8,dim,1.6);path(dim,2,0,-.5,0,4);path(dim,2.2,0,-4,0,-3.8)
  }else if(i===1){
   path(ink,1.7,-9,-3,-5,-3,0,-8,0,8,-5,3,-9,3,-9,-3)
   if(on)for(const r of [5,9]){
    c.beginPath();c.arc(0,0,r,-.72,.72);c.stroke()
   }
   else {path(ink,1.7,4,-3,10,3);path(ink,1.7,4,3,10,-3)}
  }else{
   path(ink,1.9,-4,5,-4,-6,7,-8,7,3)
   path(ink,1.9,-4,-3,7,-5)
   for(const a of [-6,5]){
    c.beginPath();c.arc(a,a<0?5:3,3.2,0,Math.PI*2);c.fillStyle=ink;c.fill()
   }
   if(!on)path(ink,1.9,-10,-9,10,9)
  }
  c.restore()
  label(name,x+54,y,13,on?white:dim)
  hit(x,y-24,82,48,action)
 }
 tool(0,'鸣谢',false,actions.credits)
 tool(1,'音效',sound,actions.sound)
 tool(2,'音乐',music,actions.music)

 const statsY=386
 rect(23,statsY-22,248,44,'#46627999',10)
 rect(24,statsY-21,246,42,'#0b1c2cf2',9)
 pict('star',46,statsY,23)
 label(stars,65,statsY,16,gold,'left',600)
 rect(163,statsY-9,1,18,'#324a5d',0)
 pict('core',185,statsY,23)
 label(points,204,statsY,16,mint,'left',600)
 hit(164,statsY-24,106,48,actions.points)
 if(sandbox)label('测试模式  ·  无限金币',(271+edge)/2,statsY,12,'#e4c8a2')

 const left=edge+4,gap=12,width=(W-left-22-gap)/2
 function tile(col,row,key,title,desc,color,shade,open){
  const a=left+col*(width+gap),b=59+row*177,mid=a+width/2
  const primary=key==='zone',battle=row===0
  rect(a,b+3,width,165,'#061421',11)
  rect(a,b,width,165,grad(b,165,color+(primary?'ca':'83'),'#385266'),11)
  rect(a+1,b+1,width-2,163,grad(b,165,shade,'#102534'),10)
  const cy=b+(battle?34:51)
  circle(mid,cy,battle?28:37,color+'23')
  circle(mid,cy,battle?24:32,color+'2c')
  for(const side of [-1,1]){
   const r=battle?28:37
   path(color+'77',1,mid+side*(r-3),cy,mid+side*(r+6),cy)
  }
  if(key==='endless'){
   c.save();c.translate(mid,cy);c.scale(.79,.79)
   for(const col of ['#9aaeff','#76ecdb']){
    c.beginPath();c.moveTo(0,0);c.bezierCurveTo(30,-44,34,44,0,0)
    c.strokeStyle=col;c.lineWidth=6;c.stroke();c.scale(-1,1)
   }
   c.restore()
  }else pict(key,mid,cy,primary?43:55)
  label(title,mid,b+(battle?74:105),19,white,'center',600)
  label(desc,mid,b+(battle?146:134),13,color)
  if(battle){
   const caption=primary?(resume?'继续战役':'进入战区'):'开始挑战'
   const ink=primary?'#362612':'#e6f0ff'
   rect(a+12,b+90,width-24,39,primary?grad(b+90,39,'#ffdb84','#ffb94e'):'#89a6e6',6)
   if(!primary)rect(a+13,b+91,width-26,37,grad(b+91,37,'#425e91','#334674'),5)
   label(caption,mid-7,b+109.5,15,ink,'center',600)
   path(ink,2,mid+34,b+105.5,mid+38,b+109.5,mid+34,b+113.5)
   if(primary)hit(a,b+87,width,46,actions.enter)
  }
  hit(a,b,width,165,open)
 }
 tile(0,0,'zone','关卡',stage,gold,'#534439',actions.map)
 tile(1,0,'endless','无尽模式',best==null?'每 5 波迎战首领':'最高守住 '+best+' 波','#bdc9ff','#303e66',actions.endless)
 tile(0,1,'base','基地',library,mint,'#1a4851',actions.base)
 tile(1,1,'trophy','排行榜','关卡榜  /  无尽榜','#ffe09f','#3a4149',actions.rank)
 c.restore()
}
