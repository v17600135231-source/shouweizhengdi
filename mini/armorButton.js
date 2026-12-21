// Logical pixels. The caller owns screen scaling, pointer capture and the clock.
export const armorColors={
 attack:['#9b5c44','#4f2e22','#2a1710'],
 build:['#6b8c68','#364a34','#1c291b'],
 retreat:['#8c5e64','#483034','#24181a'],
 steel:['#7a848c','#3c444b','#1f2428'],
 confirm:['#5c7791','#2e3c4a','#171e26']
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
 const r=4
 c.beginPath()
 c.moveTo(x+(cut?10:r),y)
 c.arcTo(x+w,y,x+w,y+h,r)
 if(cut){c.lineTo(x+w,y+h-10);c.lineTo(x+w-10,y+h)}
 else c.arcTo(x+w,y+h,x,y+h,r)
 c.arcTo(x,y+h,x,y,r)
 if(cut)c.lineTo(x,y+10)
 else c.arcTo(x,y,x+w,y,r)
 c.closePath()
}
// Seeded scratches stay fixed to the plate while it moves.
function scratches(c,w,h){
 let seed=79
 const rng=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<Math.floor(w*h/96);i++){
  const x=rng()*w,y=rng()*h
  c.strokeStyle=i%3?'rgba(8,10,12,.16)':'rgba(255,250,234,.14)'
  c.lineWidth=.4+rng()*.65
  c.beginPath();c.moveTo(x,y);c.lineTo(x+1+rng()*(i%6?2:13),y-rng()*2);c.stroke()
 }
}
function icon(c,key,x,y,color){
 c.save();c.translate(x,y);c.strokeStyle=color;c.lineWidth=2.6
 c.lineJoin='miter';c.lineCap='square'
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
 const {w,h,label,tone='steel',cut=true,wear=true,border=true}=b
 const [top,low,base]=armorColors[tone]
 const cd=Math.min(1,Math.max(0,b.cooldown||0))
 const off=b.disabled||cd>0,down=!off&&(b.pressed||b.selected)
 c.save();c.translate(b.x+(down?1:0),b.y+(down?4:0))
 shape(c,down?0:2,down?1:5,w,h,cut)
 c.fillStyle=off?'#222':base;c.fill()
 shape(c,0,0,w,h,cut)
 const g=c.createLinearGradient(0,0,0,h)
 g.addColorStop(0,top);g.addColorStop(1,low)
 c.fillStyle=off?'#444648':g;c.fill()
 c.save();c.clip()
 if(down){c.fillStyle='rgba(5,9,11,.32)';c.fillRect(0,0,w,h)}
 if(!off&&wear)scratches(c,w,h)
 if(!off&&!down){
  c.fillStyle='rgba(255,255,255,.18)';c.fillRect(13,1,w*.55,1.5)
  if(border){c.lineWidth=2;c.strokeStyle='rgba(255,255,255,.2)';c.stroke()}
 }
 if(cd){
  c.fillStyle=base;c.fillRect(0,0,w*cd,h)
  c.fillStyle=top;c.fillRect(0,h-3,w*(1-cd),3)
 }
 if(!off){
  for(const [x,y] of [[8,h-8],[w-8,8]]){
   c.fillStyle='#ffffff35';c.fillRect(x-1,y,3,2)
   c.fillStyle='#10141699';c.fillRect(x-1,y-1,3,2)
  }
 }
 if(b.mark||cd){
  c.fillStyle=cd?'#b79c68':'#ecbe6b'
  c.beginPath();c.moveTo(w-16,0);c.lineTo(w,0);c.lineTo(w,16);c.fill()
 }
 const color=cd?'#e6e4dc':off?'#888':down?'#e8e8e8':'#fff'
 const symbol=b.icon===false?null:b.icon||tone
 const text=cd?label+'  '+Math.ceil(cd*(b.seconds||5))+'s':label
 const size=Math.min(b.fontSize||17,Math.floor(h*(label.length===1?.59:h<30?.5:h<40?.43:.39)))
 c.font='900 '+size+'px "PingFang SC","Microsoft YaHei",sans-serif'
 c.textBaseline='middle';c.textAlign='center'
 const width=c.measureText(text).width
 const cx=(w+(symbol?29:0))/2,cy=h/2+1
 if(symbol)icon(c,symbol,cx-width/2-20,cy-1,color)
 if(!off){c.lineWidth=1.3;c.strokeStyle='#101416ac';c.strokeText(text,cx,cy)}
 c.fillStyle=color;c.fillText(text,cx,cy)
 c.restore();c.restore()
}
