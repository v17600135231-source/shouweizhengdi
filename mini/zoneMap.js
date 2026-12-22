import {region,scenes} from '../battle/region.js'
import {zones,perRegion} from '../battle/season.js'

const sea='#102531',mint='#72e0cd',gold='#ffcd78',white='#e5eff2',muted='#8ca5b3'
function hex(c,x,y,r,fill,edge,width=1){
 c.beginPath()
 for(let i=0;i<6;i++){
  const a=(i+.5)*Math.PI/3
  c[i?'lineTo':'moveTo'](x+r*Math.cos(a),y+r*Math.sin(a))
 }
 c.closePath()
 if(fill){c.fillStyle=fill;c.fill()}
 c.strokeStyle=edge;c.lineWidth=width;c.stroke()
}

function terrain(c,w,{x=0,width=w}={}){
 c.save()
 c.beginPath();c.rect(-x,60,width,285);c.clip()
 const bg=c.createLinearGradient(0,60,w,345)
 bg.addColorStop(0,'#183741');bg.addColorStop(.55,sea);bg.addColorStop(1,'#1a323c')
 c.fillStyle=bg;c.fillRect(-x,60,width,285)
 c.lineWidth=1;c.strokeStyle='#73a7b61a'
 c.beginPath()
 for(let i=-Math.floor(x/32)*32;i<width-x;i+=32){c.moveTo(i,60);c.lineTo(i,345)}
 for(let i=60;i<345;i+=32){c.moveTo(-x,i);c.lineTo(width-x,i)}
 c.stroke()
 c.strokeStyle='#76aba91e'
 for(const [x,y,seed] of [[.14,285,1],[.54,90,4],[.92,300,7]]){
  c.beginPath()
  for(let level=1;level<13;level++){
   for(let j=0;j<=96;j++){
    const a=j*Math.PI/48
    const r=level*16*(1+.14*Math.sin(3*a+seed)+.08*Math.cos(7*a+level*.25))
    c[j?'lineTo':'moveTo'](w*x+r*Math.cos(a),y+.64*r*Math.sin(a))
   }
  }
  c.stroke()
 }
 c.restore()
}

// The directed spine is the actual zone prerequisite chain. Its five leaves
// show the selected zone's stages without changing the saved campaign.
export function zoneMap(c,w,p,focus,text,hit,choose,launch,viewport){
 terrain(c,w,viewport)
 const start=Math.floor(focus/perRegion)*perRegion
 const points=zones.slice(start,start+perRegion).map((_,i)=>{
  const row=Math.floor(i/5),col=row===1?4-i%5:i%5
  return {x:w*(.105+.1975*col),y:128+row*129+[0,10,-8,9,0][col]}
 })
 const available=i=>p.sandbox||i<=p.cleared
 c.save()
 for(let j=1;j<points.length;j++){
  const i=start+j
  const a=points[j-1],b=points[j],turn=a.x===b.x
  const done=i<=p.cleared,tint=done?mint:available(i)?'#709eac':'#456070'
  const side=a.x>w/2?1:-1
  c.beginPath();c.moveTo(a.x,a.y)
  if(turn){
   const outer=a.x+side*w*.106
   c.bezierCurveTo(outer,a.y,outer,b.y,b.x,b.y)
  }else{
   const mid=(a.x+b.x)/2
   c.bezierCurveTo(mid,a.y,mid,b.y,b.x,b.y)
  }
  c.strokeStyle='#071a23';c.lineWidth=6;c.stroke()
  c.strokeStyle=tint;c.lineWidth=2
  if(!available(i))c.setLineDash([5,5])
  c.stroke();c.setLineDash([])
  c.save()
  c.translate(turn?a.x+side*w*.106*.75:(a.x+b.x)/2,(a.y+b.y)/2)
  c.rotate(turn?Math.PI/2:b.x>a.x?0:Math.PI)
  c.beginPath();c.moveTo(-4,-5);c.lineTo(2,0);c.lineTo(-4,5)
  c.lineWidth=2.6;c.strokeStyle=available(i)?'#aed1d5':tint;c.stroke();c.restore()
 }
 points.forEach(({x,y},local)=>{
  const i=start+local
  const selected=focus===i,active=p.run?.zone===i,open=available(i)
  const tint=selected?gold:active||i<p.cleared?mint:open?'#add2dc':'#577280'
  if(selected){
   c.save();c.shadowBlur=14;c.shadowColor='#ffb74080'
   hex(c,x,y,26,'#c98a3438',gold,1.4);c.restore()
  }
  hex(c,x,y,20,selected?'#f5bd62':open?'#204451':'#142730',tint,1.6)
  text(String(i+1).padStart(2,'0'),x,y+1,15,selected?'#3c2b19':tint,'center',true)
  text(zones[i],x,y+36,15,selected?gold:open?white:muted,'center',true)
  if(active)text('◀',x+33,y+1,11,mint)
  if(!open)text('锁',x+29,y,10,muted)
  hit(x-58,y-29,116,78,()=>choose(i,open))
 })
 c.restore()
 const changing=p.run&&p.run.zone!==focus
 const stage=p.run?.zone===focus?p.run.stage:0
 const total=Array.from({length:5},(_,i)=>p.stars[focus+'-'+i]||0).reduce((a,b)=>a+b,0)
 text(zones[focus],24,368,17,white,'left',true)
 text('★ '+total+' / 15',130,368,13,gold,'left')
 text(!available(focus)?'请先通关上一战区':changing?'切换战区会重置当前布防':scenes[region(focus).style]+'   ·   '+region(focus).screens+' 屏',24,395,13,changing?gold:muted,'left')
 const step=(w-260)/5
 // Show the selected zone as a parent of five stage nodes.
 c.save()
 c.beginPath();c.moveTo(211,380);c.lineTo(220,380)
 c.bezierCurveTo(238,380,222,351,244,351)
 c.lineTo(240+step*4.5,351)
 for(let j=0;j<5;j++){
  const x=240+step*(j+.5)
  c.moveTo(x,351);c.lineTo(x,361)
 }
 c.lineWidth=1.5;c.strokeStyle='#507685';c.stroke()
 c.beginPath();c.arc(211,380,3,0,Math.PI*2);c.fillStyle=gold;c.fill()
 c.restore()
 for(let j=0;j<5;j++){
  const x=240+step*(j+.5),enabled=available(focus)&&(p.sandbox||j===stage)
  const tint=j===stage?gold:enabled?mint:muted
  hex(c,x,381,22,j===stage?'#493b27':enabled?sea:'#152633',tint,1.5)
  text(String(j+1),x,382,16,tint,'center',true)
  const stars=p.stars[focus+'-'+j]
  if(stars)text('★'.repeat(stars),x,410,10,gold)
  if(enabled)hit(x-step/2,349,step,69,()=>launch(focus,j))
 }
}
