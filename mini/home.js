import {iconPainter} from './icons.js'

// Shared landscape menu. All positions are in the 420-high logical viewport.
export const loginRect={x:18,y:369,w:140,h:40}
export function homeMenu(c,{W,edge,topWidth,section,rect,grad,font,pict,hit,stars,points,stage,library,best,seen,
 sandbox,music,sound,resume,online,login,player,actions}){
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
 if(player){
  section(4,12,6)
  c.font=font(15,600)
  let name=player.name
  if(c.measureText(name).width>140){
   const chars=Array.from(name)
   do{chars.pop();name=chars.join('')+'…'}while(chars.length&&c.measureText(name).width>140)
  }
  const width=Math.ceil(c.measureText(name).width)+43
  rect(40,16,width,34,'#648a9b99',6)
  rect(40,17,width-1,32,grad(17,32,'#183546f5','#091d2df5'),5)
  label(name,70,33,15,white,'left',600)
  c.save()
  c.beginPath();c.arc(40,33,21,0,Math.PI*2);c.clip()
  if(player.image)c.drawImage(player.image,19,12,42,42)
  else{
   c.fillStyle='#173849';c.fillRect(19,12,42,42)
   c.fillStyle=dim;c.beginPath();c.arc(40,28,7,0,Math.PI*2);c.fill()
   c.beginPath();c.arc(40,51,14,Math.PI,Math.PI*2);c.fill()
  }
  c.restore()
  circle(40,33,22,'#0a1c2b',3)
  circle(40,33,22,mint,1.5)
 }
 section(0,12,80)
 function shortcut(y,title,open){
  rect(18,y-25,62,50,'#aed9e25e',7)
  rect(19,y-24,60,48,grad(y-24,48,'#193747ef','#0a1c2be8'),6)
  label(title,49,y+11,11,white)
  hit(13,y-28,72,56,open)
 }
 shortcut(110,'敌人图鉴',actions.intel)
 pict('intel',34,101,18)
 label(seen,60,101,10,mint)
 shortcut(168,'新手教程',actions.guide)
 path(mint,1.5,39,157,49,153,59,157,49,161,39,157)
 path(mint,1.5,43,160,43,164,49,167,55,164,55,160)
 path(mint,1.4,59,157,59,164)

 const y=29,toolsX=Math.min(W-17,topWidth-7)-204
 section(1,toolsX-5,9)
 rect(toolsX-1,y-17,206,34,'#46627999',7)
 rect(toolsX,y-16,204,32,'#0b1c2cee',6)
 function tool(i,name,on,action){
  const x=toolsX+68*i,ink=on?mint:dim
  if(i)rect(x,y-7,1,14,'#324a5d',0)
  c.save();c.translate(x+18,y);c.scale(.82,.82)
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
  label(name,x+44,y,11.5,on?white:dim)
  hit(x,y-22,68,44,action)
 }
 tool(0,'鸣谢',false,actions.credits)
 tool(1,'音效',sound,actions.sound)
 tool(2,'音乐',music,actions.music)

 const statsY=389
 section(2,14,statsY-21)
 if(login){
  const {x,y,w,h}=loginRect
  rect(x,y,w,h,login.ready?'#71ead2':'#4a6578',7)
  rect(x+1,y+1,w-2,h-2,grad(y,h,login.ready?'#186e68':'#273e4b','#102d36'),6)
  label(login.unavailable?'暂不可用':login.ready?'微信登录':'登录中',x+w/2,statsY,15,white,'center',600)
  label('微信头像、昵称用于公开排名',x+w+12,statsY-8,12,white,'left')
  label(login.status||'好友榜仅展示同玩好友',x+w+12,statsY+9,11,login.status?gold:mint,'left')
 }else{
  rect(18,statsY-17,206,34,'#54748999',7)
  rect(19,statsY-16,204,32,'#0b1c2cee',6)
  pict('star',36,statsY,19)
  label(stars,51,statsY,13,gold,'left',600)
  rect(131,statsY-7,1,14,'#324a5d',0)
  pict('core',149,statsY,19)
  label(points,165,statsY,13,mint,'left',600)
  hit(132,statsY-22,96,44,actions.points)
  if(sandbox)label('测试模式  ·  无限金币',(224+edge)/2,statsY,10.5,'#e4c8a2')
 }

 const left=edge+4,gap=8,width=(W-left-16-gap)/2,height=132
 section(3,edge,79)
 function tile(col,row,key,title,desc,color,shade,open){
  const a=left+col*(width+gap),b=83+row*(height+gap),mid=a+width/2
  const primary=key==='zone',battle=row===0
  rect(a,b+2,width,height,'#061421',8)
  rect(a,b,width,height,grad(b,height,color+(primary?'c0':'76'),'#334e60'),8)
  rect(a+1,b+1,width-2,height-2,grad(b,height,shade,'#102534'),7)
  rect(a+11,b+1,20,1.5,color+'d0',1)
  for(let j=0;j<3;j++)path(color+'61',1,a+width-20+j*3,b+11,a+width-18+j*3,b+7)
  const cy=b+(battle?28:41),r=battle?22:29
  circle(mid,cy,r,color+'23')
  circle(mid,cy,r-4,color+'2c')
  for(const side of [-1,1])path(color+'77',1,mid+side*(r-2),cy,mid+side*(r+4),cy)
  if(key==='endless'){
   c.save();c.translate(mid,cy);c.scale(.64,.64)
   for(const col of ['#9aaeff','#76ecdb']){
    c.beginPath();c.moveTo(0,0);c.bezierCurveTo(30,-44,34,44,0,0)
    c.strokeStyle=col;c.lineWidth=6;c.stroke();c.scale(-1,1)
   }
   c.restore()
  }else pict(key,mid,cy,primary?35:44)
  label(title,mid,b+(battle?59:84),16,white,'center',600)
  label(desc,mid,b+(battle?113:108),11,battle?'#b9cbd6':color)
  if(battle){
   const caption=primary?(resume?'继续战役':'进入战区'):'开始挑战'
   const cy=b+88
   label(caption,mid-5,cy,13,color,'center',600)
   path(color,1.5,mid+27,cy-3.5,mid+30.5,cy,mid+27,cy+3.5)
   // Preserve the full touch target while leaving the title and icon for the map.
   if(primary)hit(a,cy-22,width,44,actions.enter)
  }
  hit(a,b,width,height,open)
 }
 tile(0,0,'zone','关卡',stage,gold,'#534439',actions.map)
 tile(1,0,'endless','无尽模式',best==null?'每 5 波迎战首领':'最高守住 '+best+' 波','#bdc9ff','#303e66',actions.endless)
 tile(0,1,'base','基地',library,mint,'#1a4851',actions.base)
 tile(1,1,'trophy','排行榜',online?'好友 / 世界 / 无尽':'关卡榜  /  无尽榜','#ffe09f','#3a4149',actions.rank)
 c.restore()
}

// One transparent atlas for the disjoint HUD regions. Avoid a second
// full-screen texture and keep hit coordinates in the logical viewport.
const boxes=[[310,52,76,120],[310,0,214,41],[0,284,532,42],[0,0,304,280],[310,180,218,56]]
export function menuCache(create,screen,icons,paintRect,gradient){
 let layer,ctx,layout,disabled=false
 function reset(){layout=null}
 function release(){
  if(layer){layer.width=layer.height=1;layer=ctx=null}
  reset()
 }
 function paint(c,data,w,edge,topWidth,density,font,music,sound,hits){
  if(disabled||!icons.ready)return false
  const d=Math.min(density,3)
  try{
   if(!layout||layout.data!==data||layout.w!==w||layout.topWidth!==topWidth||
      layout.d!==d||layout.music!==music||layout.sound!==sound){
    if(!layer){
     const canvas=create()
     if(!canvas||canvas===screen){disabled=true;return false}
     layer=canvas
    }
    const width=Math.ceil(532*d),height=Math.ceil(326*d)
    if(layer.width!==width||layer.height!==height){
     layer.width=width;layer.height=height
    }
    ctx??=layer.getContext('2d')
    if(ctx===c){disabled=true;return false}
    const regions=[],buttons=[]
    ctx.setTransform(1,0,0,1,0,0)
    ctx.clearRect(0,0,width,height)
    homeMenu(ctx,{...data,W:w,edge,topWidth,font,music,sound,pict:iconPainter(ctx,icons),
     rect:(x,y,w,h,color,r)=>paintRect(x,y,w,h,color,r,ctx),
     grad:(y,h,a,b)=>gradient(y,h,a,b,ctx),
     hit:(x,y,w,h,action)=>buttons.push({x,y,w,h,action}),
     section(i,x,y){
      const [u,v,w,h]=boxes[i]
      const sx=Math.round(u*d),sy=Math.round(v*d)
      ctx.setTransform(d,0,0,d,sx-x*d,sy-y*d)
      regions.push({sx,sy,x,y,w,h})
     }
    })
    layout={data,w,topWidth,d,music,sound,regions,buttons}
   }
   for(const r of layout.regions)c.drawImage(layer,r.sx,r.sy,r.w*d,r.h*d,r.x,r.y,r.w,r.h)
   for(const button of layout.buttons)hits.push(button)
   return true
  }catch{
   disabled=true;release();return false
  }
 }
 return {paint,reset,release}
}
