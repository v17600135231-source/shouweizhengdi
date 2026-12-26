import {gameName} from './brand.js'
import {armorHit,drawArmorButton} from './armorButton.js'

const canvas=document.querySelector('canvas'),c=canvas.getContext('2d')
const W=880,H=466,white='#eeeae1',light='#acb2b4',amber='#eabe73'
const examples=[
 ['attack','开始战斗','琥珀金','出征 · 进攻'],
 ['build','建造矿场','青绿','建造 · 维修'],
 ['retreat','撤退','暗红','撤退 · 解散'],
 ['steel','战场信息','蓝灰','信息 · 设置'],
 ['confirm','确认部署','深海蓝','确认 · 部署']
]
let controls=[],hold=null,inside=false,field=false,background,loading=false,border=true,cut=true
let deadline=0,raf=0,ratio,status='按住常态按钮，松开复位'
function text(s,x,y,size,color=white,align='left',bold=false){
 c.font=(bold?'800 ':'500 ')+size+'px system-ui,sans-serif'
 c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)
}
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function sample(id,x,y,w,h,label,tone,fn,extra={}){
 const b={id,x,y,w,h,label,tone,border,cut,pressed:hold?.id===id&&inside,...extra}
 drawArmorButton(c,b)
 if(fn)controls.push({...b,fn})
}
function toggle(x,name,current,fn){
 box(x,31,13,13,'#6e797d')
 box(x+1,32,11,11,'#171e22')
 if(current)box(x+3,34,7,7,amber)
 text(name,x+21,38,14,current?white:light)
 controls.push({x:x-7,y:15,w:80,h:44,fn,id:name})
}
function frame(){
 raf=0;controls=[]
 const cd=Math.max(0,(deadline-performance.now())/5000)
 box(0,0,W,H,'#151a1d')
 for(let x=0;x<W;x+=24)box(x,0,1,H,'#ffffff04')
 for(let y=0;y<H;y+=24)box(0,y,W,1,'#ffffff04')
 if(field&&background)c.drawImage(background,0,0,W,H)
 box(0,0,W,75,'#20262a')
 box(0,74,W,1,'#424b50')
 for(let i=0;i<3;i++){
  c.fillStyle=amber;c.beginPath();const x=32+9*i
  c.moveTo(x,23);c.lineTo(x+6,23);c.lineTo(x+1,51);c.lineTo(x-5,51);c.fill()
 }
 text('战术按钮',73,36,23,white,'left',true)
 text(gameName+'    /    '+(field?'战场试用':'样式预览'),196,38,14,light)
 toggle(501,'斜切',cut,()=>cut=!cut)
 toggle(590,'描边',border,()=>border=!border)
 sample('switch',693,12,158,46,loading?'载入中':field?'返回样板':'战场试用','steel',switchView,{icon:false,disabled:loading,fontSize:16})
 if(!field){
  text('配色  /  用途',32,101,13,light)
  const columns=[226,440,654]
  ;['常态 · 可按住','按下','禁用'].forEach((s,i)=>text(s,columns[i]+92,101,14,i===0?amber:light,'center',true))
  examples.forEach(([tone,label,name,desc],i)=>{
   const y=125+i*56
   box(27,y-6,826,1,'#ffffff0d')
   text('0'+(i+1),31,y+23,13,'#869196')
   text(name,68,y+13,16,white,'left',true)
   text(desc,68,y+34,12,light)
   columns.forEach((x,j)=>sample(tone+j,x,y,184,44,label,tone,j===0?()=>status='已试按   /   '+label:null,{selected:j===1,disabled:j===2}))
  })
 }else{
  const actions=[[695,341],[347,341],[27,341],[27,94],[521,341]]
  examples.forEach(([tone,label],i)=>{
   const [x,y]=actions[i]
   sample(tone,x,y,150,46,label,tone,()=>status='仅试按   /   '+label,{mark:i===1,fontSize:16})
  })
 }
 box(0,403,W,63,'#20262a');box(0,403,W,1,'#414b51')
 text(status,31,434,14,white)
 text('冷却测试   /   5 秒',672,434,13,light,'right')
 sample('cd',693,410,158,44,'炮火支援','attack',()=>deadline=performance.now()+5000,{cooldown:cd,icon:'support',seconds:5,fontSize:15})
 if(cd)raf=requestAnimationFrame(frame)
}
async function switchView(){
 if(field){field=false;status='按住常态按钮，松开复位';return}
 if(!background){
  loading=true;redraw()
  try{
   const [{scene},{enter},{fresh}]=await Promise.all([import('./scene.js'),import('./campaign.js'),import('./library.js')])
   const p=fresh();enter(p,0)
   for(const [i,name] of ['矿场','兵工厂','哨戒炮','战车工厂','机场','防空炮'].entries())p.run.land[i]={name,level:1}
   const view=scene({createCanvas:()=>document.createElement('canvas')})
   const result=document.createElement('canvas')
   result.width=W*2;result.height=H*2
   const ctx=result.getContext('2d');ctx.scale(2,2)
   view.draw(ctx,W,H,p.run,null,-1,2)
   background=result
  }catch(err){console.error(err);status='载入失败，请检查 WebGL 2 支持';return}
  finally{loading=false;redraw()}
 }
 field=true;status='仅预览外观，不影响游戏存档';redraw()
}
function redraw(){cancelAnimationFrame(raf);frame()}
function resize(){
 const portrait=innerHeight>innerWidth
 const scale=Math.min((portrait?innerHeight:innerWidth)/W,(portrait?innerWidth:innerHeight)/H,1.5)
 ratio=Math.min(3,devicePixelRatio*scale)
 canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio)
 canvas.style.width=W*scale+'px';canvas.style.height=H*scale+'px'
 canvas.style.position='absolute';canvas.style.left='50%';canvas.style.top='50%'
 canvas.style.transform='translate(-50%,-50%) rotate('+(portrait?90:0)+'deg)'
 c.setTransform(ratio,0,0,ratio,0,0);hold=null;redraw()
}
function pos(e){
 const r=canvas.getBoundingClientRect(),a=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height
 return innerHeight>innerWidth?[b*W,(1-a)*H]:[a*W,b*H]
}
canvas.onpointerdown=e=>{
 if(hold||e.button!==0)return
 hold=controls.find(t=>armorHit(t,...pos(e)))
 if(!hold)return
 hold.pointer=e.pointerId;inside=true;canvas.setPointerCapture(e.pointerId);redraw()
}
canvas.onpointermove=e=>{
 if(!hold){canvas.style.cursor=controls.some(t=>armorHit(t,...pos(e)))?'pointer':'default';return}
 if(hold.pointer!==e.pointerId)return
 const next=armorHit(hold,...pos(e))
 if(next!==inside){inside=next;redraw()}
}
canvas.onpointerup=e=>{
 if(hold?.pointer!==e.pointerId)return
 const t=hold;hold=null
 if(armorHit(t,...pos(e)))t.fn()
 redraw()
}
canvas.onpointercancel=canvas.onlostpointercapture=e=>{
 if(hold?.pointer===e.pointerId){hold=null;redraw()}
}
window.addEventListener('resize',resize)
resize()
