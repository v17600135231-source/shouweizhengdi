import {insignia} from './augmentArt.js'
import {upgrades,comboFor,combos} from './augments.js'

function plate(c,x,y,w,h,fill,stroke){
 c.beginPath();c.moveTo(x+14,y);c.lineTo(x+w-5,y);c.lineTo(x+w,y+5)
 c.lineTo(x+w,y+h-14);c.lineTo(x+w-14,y+h);c.lineTo(x+5,y+h)
 c.lineTo(x,y+h-5);c.lineTo(x,y+14);c.closePath()
 c.fillStyle=fill;c.fill()
 if(stroke){c.strokeStyle=stroke;c.lineWidth=1.3;c.stroke()}
}
function badge(c,a,x,y,paint){
 const t=a.color
 c.save();c.translate(x,y)
 const glow=c.createRadialGradient?.(0,0,4,0,0,81)
 if(glow){
  glow.addColorStop(0,t+'55');glow.addColorStop(1,t+'00')
  c.fillStyle=glow;c.fillRect(-82,-82,164,164)
 }
 for(let r=44;r<=49;r+=5){
  c.beginPath()
  for(let i=0;i<6;i++){
   const u=i*Math.PI/3
   c.lineTo(r*Math.sin(u),r*Math.cos(u))
  }
  c.closePath();c.lineWidth=1;c.strokeStyle=t+(r===44?'90':'40');c.stroke()
 }
 for(const k of [-1,1]){
  c.fillStyle=t+'70'
  for(let i=0;i<3;i++)c.fillRect(k*(54+i*6)-1,-4+i,2,8-i*2)
 }
 c.restore()
 paint(c,a,x,y,79)
}
const pale='#ecf5f6',light='#a9c5d0',gold='#ffce75'
function total(a,p,waiting){
 if(a.tier===2)return (waiting?'下一波':'本波')+a.desc.slice(3)+' '+a.value
 const n=p[a.id]
 switch(a.id){
  case 'fire':return '点燃 2 秒 · 每秒 '+8*n+' 伤害'
  case 'repair':return '基地每秒恢复 '+(p.armor?10:5)*n+' 耐久'
  case 'arc':return '电弧造成 '+35*n+'% 主炮伤害'
  case 'rocket':return '每 '+(p.loader?4:5)+' 发追击 · '+100*n+'% 伤害'
  case 'aegis':return '每波前 8 秒减伤 '+15*n+'%'
  case 'hunter':return '对首领伤害 +'+(24*n+(p.scope?10:0))+'%'
  default:return a.desc+' '+a.value.replace(/\d+/,v=>Number(v)*n)
 }
}
export function augmentView(c,W,b,text,hits,pressed,pick,close,paint=insignia,viewport={x:0,y:0,width:W,height:420}){
 const draft=b.draft,mid=W/2,p=b.perks
 const accent=draft?.boss?gold:'#77f3d6'
 const owned=upgrades.filter(a=>p[a.id])
 c.save()
 const shade=c.createLinearGradient(0,0,0,420)
 shade.addColorStop(0,'#051320e8');shade.addColorStop(.52,'#071722bd');shade.addColorStop(1,'#041421f0')
 c.fillStyle=shade;c.fillRect(-viewport.x,-viewport.y,viewport.width,viewport.height)
 const label=draft?draft.boss?'首领战利品':'战场强化':'本战区强化'
 text(label,mid,43,27,pale,'center',true)
 for(const side of [-1,1]){
  c.fillStyle=accent+'80';c.fillRect(mid+(side<0?-171:92),42,79,1)
  c.save();c.translate(mid+side*82,42);c.rotate(Math.PI/4)
  c.fillStyle=accent;c.fillRect(-3,-3,6,6);c.restore()
 }
 if(!draft){
  text('本战区有效   /   切换战区后重置',mid,73,14,light)
  const cols=3,w=Math.min(222,Math.floor((W-50)/3)),h=40
  const top=91+(6-Math.ceil(owned.length/cols))*20
  owned.forEach((a,i)=>{
   const row=Math.floor(i/cols),count=Math.min(cols,owned.length-row*cols)
   const x=mid-(w+10)*count/2+5+(i%cols)*(w+10),y=top+row*(h+3)
   plate(c,x,y,w,h,'#122d3e',a.color+'55')
   paint(c,a,x+23,y+21,36)
   text(a.name,x+47,y+13,14,pale,'left',true)
   text(a.tier===2?'单波':'Lv.'+p[a.id],x+w-12,y+13,12,a.color,'right')
   text(total(a,p,b.intermission),x+47,y+29,12,light,'left')
  })
  const links=combos.filter(([a,b])=>p[a]&&p[b]).map(link=>link[2])
  if(links.length)text('联动   '+links.join('   /   '),mid,359,13,gold)
  text('轻触返回战场',mid,390,15,accent)
  hits.push({id:'augment-back',x:-viewport.x,y:-viewport.y,w:viewport.width,h:viewport.height,action:close})
  c.restore();return
 }
 text('第 '+draft.wave+' 波完成    /    选择一项'+(draft.choices.every(a=>a.tier===1)?'稀有':'')+'强化',mid,73,14,accent)
 const w=Math.min(234,Math.floor((W-92)/3)),h=248
 draft.choices.forEach((a,i)=>{
  const id='augment-'+a.id,down=pressed===id
  const x=mid-w/2+(i-1)*(w+16),y=100+(down?2:0),cx=x+w/2,t=a.color
  const rank=(p[a.id]||0)+1
  const gradient=c.createLinearGradient(0,y,0,y+h)
  gradient.addColorStop(0,down?'#254355':'#1c394a');gradient.addColorStop(.68,'#102839');gradient.addColorStop(1,'#0b1d2b')
  plate(c,x,y+4,w,h,'#05121b')
  plate(c,x,y,w,h,gradient,down?t:t+'ac')
  c.fillStyle=t;c.fillRect(cx-23,y,46,2)
  for(let j=0;j<3;j++){
   c.fillStyle=j<rank?t:'#416070'
   c.fillRect(x+16+j*11,y+19,8,3)
  }
  text(a.tier===2?'单波':(a.tier?'稀有  ':'')+'Lv.'+rank,x+w-15,y+21,13,a.tier?gold:light,'right',true)
  badge(c,a,cx,y+76,paint)
  text(a.name,cx,y+140,21,pale,'center',true)
  text(a.id==='rocket'&&p.loader?'主炮每 4 发追加导弹':a.desc,cx,y+166,15,light)
  text(a.id==='repair'&&p.armor?'+10 耐久':a.value,cx,y+193,21,t,'center',true)
  c.fillStyle=t+'30';c.fillRect(x+18,y+212,w-36,1)
  const combo=comboFor(a.id,p)
  text(combo?'联动 · '+combo:a.tier===2?'仅下一波生效':rank>1?'升级强化':'本战区有效',cx,y+230,13,combo?gold:light)
  hits.push({id,x,y:100,w,h,action:()=>pick(a.id)})
 })
 if(owned.length){
  const step=Math.min(38,550/owned.length),left=mid-(owned.length-1)*step/2
  owned.forEach((a,i)=>paint(c,a,left+i*step,383,32))
 }else text('强化保留至本战区结束',mid,384,14,light)
 c.restore()
}
