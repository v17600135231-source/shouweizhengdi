import {replayEnd} from './defeat.js'
import {archive,rewards} from './archive.js'
import {classes,enemies,bonus,level,goals,stages,discovered} from './catalog.js'
import {blueprints} from './blueprints.js'
import {materials} from './research.js'
import {zones} from '../library.js'
import {assaultRange,assaultSpeed} from '../assault.js'
import {scroller,scrollTo,stepScroll} from '../scroll.js'

const cyan='#73e9dc',gold='#ffcd73',red='#ff9581',white='#eff7fa',dim='#a5bdce'
const groupIcons=['intel','infantry','vehicle','air','beast','boss']
const pools=classes.map((_,i)=>enemies.filter(d=>!i||d.type===i))
const tabs=['敌人图鉴','文明档案','收集奖励','科技蓝图']
const poses=['待机','移动','攻击','技能','死亡']
const basicPoses=[0,1,2,4],bossPoses=[0,1,2,3,4]
export function intelligence(p,ui){
 const {c,text,rect,panel,hit,button,sprite,lock,save,toast,icon=()=>false}=ui
 const archiveState={index:0,boss:0}
 const strip=scroller(0)
 let tab=0,group=0,index=0,yaw=.57,zoom=1,pose=0
 let started=0,playing=false,stripAnimating=false,hint=null
 function pinch(ratio){zoom=Math.min(1.6,Math.max(.8,zoom*ratio))}
 function select(n){hint=null;index=n;yaw=.57;zoom=1;pose=0}
 function rotate(dx){yaw+=dx*.016}
 function card(W){
  const list=pools[group],d=list[index],record=p.intel?.records?.[d.id]
  const thresholds=goals(d),rank=level(record),known=!!record||p.sandbox
  const left=144,right=W-299,width=right-left-10
  for(let i=0;i<classes.length;i++){
   const count=pools[i].filter(e=>p.intel?.records?.[e.id]).length
   const y=64+i*42,active=group===i
   rect(14,y,119,41,active?'#245360':'#142d3e',6)
   if(active)rect(14,y+5,3,31,cyan,1)
   const marked=icon(groupIcons[i],33,y+21,24)
   text(classes[i],marked?51:26,y+21,14,active?cyan:white,'left',true)
   text(count+'/'+pools[i].length,122,y+21,13,dim,'right')
   if(pools[i].length)hit(14,y,119,41,()=>{group=i;select(0);scrollTo(strip,0,0,true)})
  }
  panel(left,65,width,212,cyan,'#153847')
  const cx=left+width/2
  if(known){
   const elapsed=pose?(Date.now()-started)/1000:0
   if(elapsed>=(pose===4?replayEnd:3))pose=0
   const ok=ui.preview(left+3,69,width-6,204,d.k,yaw,zoom,pose,pose?elapsed:0)
   playing=ok&&pose!==0
   if(!ok)sprite(d.k,cx,172,206)
   if(d.drop)text('通关掉落  ·  '+materials[d.drop],cx,86,12,gold,'center',true)
   text('EN  /  '+String(enemies.indexOf(d)+1).padStart(2,'0'),left+12,84,12,cyan,'left',true)
   if(ok){
    button('−',right-100,69,40,42,zoom>.81?()=>zoom=Math.max(.8,zoom-.2):null)
    button('＋',right-58,69,40,42,zoom<1.59?()=>zoom=Math.min(1.6,zoom+.2):null)
    const options=d.boss?bossPoses:basicPoses
    const cell=Math.min(78,(width-8)/options.length)
    options.forEach((id,i)=>button(poses[id],cx+cell*(i-options.length/2),278,cell,42,()=>{pose=id;started=Date.now()},id===pose,13))
    ui.drag(left+3,113,width-6,159)
    text('拖转 · 双指缩放',cx,262,12,dim)
   }else text('静态示意',cx,270,13,dim)
  }else{
   lock(cx,156)
   text('首次遭遇后解密',cx,190,15,dim)
  }
  panel(right,65,285,251,red,'#273844')
  const x=right+15
  text(known?d.name:'未知目标',x,90,21,white,'left',true)
  text(record?stages[rank]:p.sandbox?'测试预览':'未发现',W-29,90,13,record?cyan:gold,'right',true)
  text(known?d.threat:'在战区遭遇后记录威胁',x,117,14,red,'left')
  text('遭遇 '+(record?.seen||0)+' 次     击杀 '+(record?.kills||0)+' 次',x,141,13,white,'left',true)
  const location=record?'初遇  '+zones[record.zone]+' · 第 '+(record.stage+1)+' 关':'尚无实战记录'
  text(hint||location,x,163,13,hint?gold:dim,'left')
  rect(x,177,255,1,'#406070',0)
  if(rank>=1||p.sandbox){
   const attributes=[
    ['health','基础生命',d.hp],['damage','伤害',d.damage],['interval','间隔',Number(d.period.toFixed(3))+'s'],
    ['range','射程',assaultRange(d.k).toFixed(1)],['speed','移速',assaultSpeed(d.k).toFixed(1)],[groupIcons[d.type],'类别',classes[d.type]]
   ]
   attributes.forEach(([key,label,value],i)=>{
    const px=x+i%3*86,py=i<3?193:216
    const marked=icon(key,px+8,py,18)
    text((marked?'':label+' ')+value,px+(marked?21:0),py,marked?14:11,i<3?white:dim,'left',true)
    if(marked)hit(px,py-11,84,22,()=>{
     const message=label+'  '+value
     hint=hint===message?null:message
    })
   })
  }else text('击杀 '+thresholds[1]+' 次解锁基础属性',x,205,13,dim,'left')
  text(known?d.tip:'遭遇后解锁应对提示',x,236,13,cyan,'left',true)
  if(rank>=2||p.sandbox){
   text(d.analysis,x,257,12,dim,'left')
   text(d.counter,x,278,13,gold,'left',true)
  }else text('击杀 '+thresholds[2]+' 次解锁推荐防御',x,264,13,dim,'left')
  const progress=rank<0?'首次遭遇解锁':rank===4?'已精通':thresholds[rank+1]+' 次击杀 → '+stages[rank+1]
  text(progress,x,300,12,dim,'left')
  text('增伤 +'+bonus(record)+'%',W-29,300,12,cyan,'right')
  const cell=(W-124)/5,maxScroll=Math.max(0,(list.length-5)*cell)
  stripAnimating=stepScroll(strip,maxScroll,Date.now())
  if(!strip.dragging&&strip.target==null&&strip.vel===0&&strip.pos>maxScroll)strip.pos=maxScroll
  const scrollX=strip.pos
  const pageStart=Math.max(0,Math.min(list.length-1,Math.round(scrollX/cell)))
  button('‹',9,335,45,62,scrollX>1?()=>{const target=Math.max(0,pageStart-5);scrollTo(strip,target*cell,maxScroll)}:null)
  button('›',W-54,335,45,62,scrollX<maxScroll-1?()=>{const target=Math.min(Math.max(0,list.length-5),pageStart+5);scrollTo(strip,target*cell,maxScroll)}:null)
  const first=Math.max(0,Math.floor(scrollX/cell))
  const last=Math.min(list.length-1,Math.ceil((scrollX+cell*5)/cell))
  if(c){c.save();c.beginPath();c.rect(62,325,W-124,86);c.clip()}
  for(let i=first;i<=last;i++){
   const item=list[i],x=62+i*cell-scrollX,mid=x+cell/2,seen=p.intel?.records?.[item.id]
   panel(x+3,327,cell-6,81,i===index?gold:'#496575',i===index?'#514532':'#203d4c')
   if(seen||p.sandbox){
    sprite(item.k,mid,354,79)
    text(item.name,mid,392,14,i===index?gold:white,'center',true)
   }else{
    lock(mid,353);text('未发现',mid,391,13,dim)
   }
   const hx=Math.max(62,x),hw=Math.min(W-62,x+cell)-hx
   if(hw>8)hit(hx,327,hw,81,()=>select(i))
  }
  if(c)c.restore()
  if(maxScroll>0)ui.scrollZone?.({left:62,right:W-62,top:325,bottom:412,axis:'x',scroll:strip,maxScroll,source:null})
 }
 function draw(W,topWidth=W){
  playing=false;stripAnimating=false
  const count=discovered(p)
  button('‹ 返回',12,9,86,44,()=>{hint=null;pose=0;ui.back()})
  text('情报中心',114,31,19,white,'left',true)
  const step=Math.min(104,(topWidth-212-152)/tabs.length)
  tabs.forEach((label,i)=>button(label,212+i*step,9,step-2,44,()=>{hint=null;pose=0;tab=i},tab===i))
  text(tab===2?p.points+' 研究点':'已发现  '+count+' / '+enemies.length,topWidth-28,31,14,cyan,'right',true)
  rect(14,57,W-28,1,'#385568',0)
  if(tab===0)card(W)
  else if(tab===1)archive(p,ui,W,archiveState)
  else if(tab===2)rewards(p,ui,W,count)
  else blueprints(p,ui,W)
 }
 return {draw,rotate,pinch,get playing(){return playing},get animating(){return stripAnimating},get defeating(){return playing&&pose===4}}
}
