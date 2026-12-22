// Logical pixels. The caller owns screen scaling, pointer capture and the clock.
const tones={
 attack:['#ffca65','#ffdf9a','#231f19'],
 build:['#174342','#5bcbb6','#bafdec'],
 retreat:['#402b33','#ad6361','#ffb7a3'],
 steel:['#122b3b','#446274','#e5f0f4'],
 confirm:['#163c50','#60aec9','#cef4ff']
}
const symbols={
 attack:[[-8,-7,-1,0,-8,7],[0,-7,7,0,0,7]],
 build:[[-8,8,2,-2],[-4,-7,0,-8,8,0,5,3,-4,-6]],
 retreat:[[8,0,-8,0,-1,-7],[-8,0,-1,7]],
 steel:[[-7,-5,7,-5],[-7,0,7,0],[-7,5,7,5]],
 confirm:[[-8,0,-2,6,8,-6]],
 support:[[-9,0,9,0],[0,-9,0,9]]
}
function shape(c,x,y,w,h,cut){
 const r=3
 c.beginPath()
 c.moveTo(x+(cut?6:r),y)
 c.arcTo(x+w,y,x+w,y+h,r)
 if(cut){c.lineTo(x+w,y+h-6);c.lineTo(x+w-6,y+h)}
 else c.arcTo(x+w,y+h,x,y+h,r)
 c.arcTo(x,y+h,x,y,r)
 if(cut)c.lineTo(x,y+6)
 else c.arcTo(x,y,x+w,y,r)
 c.closePath()
}
function icon(c,key,x,y,color){
 c.save();c.translate(x,y);c.strokeStyle=color;c.lineWidth=1.85
 c.lineJoin='miter';c.lineCap='round'
 if(key==='support'){c.beginPath();c.arc(0,0,6,0,Math.PI*2);c.stroke()}
 for(const line of symbols[key]||[]){
  c.beginPath();c.moveTo(line[0],line[1])
  for(let i=2;i<line.length;i+=2)c.lineTo(line[i],line[i+1])
  c.stroke()
 }
 c.restore()
}
export function armorHit(b,x,y){
 return !b.disabled&&!(b.cooldown>0)&&x>=b.x&&y>=b.y&&x<b.x+b.w&&y<b.y+b.h
}
export function drawArmorButton(c,b){
 const {w,h,label,tone='steel',cut=true,border=true}=b
 const [fill,line,ink]=tones[tone]||tones.steel
 const cd=Math.min(1,Math.max(0,b.cooldown||0))
 const off=b.disabled||cd>0,down=!off&&(b.pressed||b.selected)
 c.save();c.translate(b.x,b.y+(down?1:0))
 shape(c,.5,.5,w-1,h-1,cut)
 c.fillStyle=off?'#1b3240':fill;c.fill()
 if(border){c.lineWidth=1;c.strokeStyle=off?'#304653':line;c.stroke()}
 c.save();c.clip()
 if(down){c.fillStyle='#06172229';c.fillRect(0,0,w,h)}
 if(cd){
  c.fillStyle='#06172277';c.fillRect(w*(1-cd),0,w*cd,h)
  c.fillStyle=line;c.fillRect(0,h-3,w*(1-cd),3)
 }
 if(b.mark){c.fillStyle=line;c.fillRect(w-12,4,7,2)}
 const color=cd?'#f3f9ff':off?'#839eaf':ink
 const symbol=b.icon===false?null:b.icon||tone
 const text=cd?label+'  '+Math.ceil(cd*(b.seconds||5))+'s':label
 const size=Math.min(b.fontSize||17,Math.floor(h*(label.length===1?.59:h<30?.5:h<40?.43:.39)))
 c.font=b.font?b.font(size,500):'500 '+size+'px "PingFang SC","Microsoft YaHei",sans-serif'
 c.textBaseline='middle';c.textAlign='center'
 const width=symbol?c.measureText(text).width:0
 const cx=(w+(symbol?25:0))/2,cy=h/2
 if(symbol)icon(c,symbol,cx-width/2-16,cy,color)
 c.fillStyle=color;c.fillText(text,cx,cy)
 c.restore();c.restore()
}
