import {growth,trainingInfo,protection,train,trainingCost,trainingBonus,infantryLevel} from './infantry.js'
import {createMixer} from './audio/mixer.js'
import {air} from '../battle/catalog.js'
import baseConfig from './buildings/core/core.json' with {type:'json'}
import {maintenance,restoreSite,removalImpact,dismantle} from './facilities/service.js'
import {useBuildingPack} from './facilities/operations.js'
import {layout,preview,canSwap} from './facilities/grid.js'
import {catalog} from './facilities/catalog.js'
import {arsenal,movesLeft,relocate,undoMove,upgradeCore,orders,chooseOrder,prepareStage,facilityMax} from './strategy.js'
import {issue,insideLoop} from './command.js'
import {zoneMap} from './zoneMap.js'
import {loadProfile,saveKey} from './testing.js'
import {drawArmorButton,armorHit} from './armorButton.js'
import {canvasRatio} from '../battle/performance.js'
import {population,byName,items,tabs,zones,fresh,condition,rank,upgrade} from './library.js'
import {price as totalPrice,balance,quantities,initialSquad,arrange,forecast,reachOf,waveCount,tiles,visible,enter,acquire,deploy,need,improve,income,upgradePrice,battle,settle} from './campaign.js'

const money=r=>r.sandbox?'∞':r.cash
const gold='#ffcb68',mint='#75ebd3',white='#f6f4e7',muted='#a4bac8',ink='#0c1b25'
export function boot(api,frame,createScene){
 const canvas=api.createCanvas(),c=canvas.getContext('2d')
 const H=420
 let w,h,dx,dy,W,scale,rotated,density
 function resize(){
  const env=api.getWindowInfo?.()||api.getSystemInfoSync()
  const rawW=env.windowWidth||env.screenWidth,rawH=env.windowHeight||env.screenHeight
  rotated=rawH>rawW
  w=rotated?rawH:rawW;h=rotated?rawW:rawH
  const safe=env.safeArea||{}
  const left=rotated?safe.top||0:safe.left||0
  const right=w-(rotated?safe.bottom??w:safe.right??w)
  const top=rotated?rawW-(safe.right??rawW):safe.top||0
  const bottom=rotated?safe.left||0:h-(safe.bottom??h)
  const ratio=canvasRatio(rawW,rawH,env.pixelRatio)
  canvas.width=Math.round(rawW*ratio);canvas.height=Math.round(rawH*ratio)
  scale=Math.min((w-left-right)/760,(h-top-bottom)/H)
  density=ratio*scale
  W=Math.min(1060,(w-left-right)/scale)
  dx=left+(w-left-right-W*scale)/2;dy=top+(h-top-bottom-H*scale)/2
  c.imageSmoothingQuality="high"
  c.scale(ratio,ratio)
  if(rotated){c.translate(rawW,0);c.rotate(Math.PI/2)}
  c.translate(dx,dy);c.scale(scale,scale)
 }
 resize()
 const p=loadProfile(api,fresh)
 const audio=createMixer(api,p.sound!==false)
 function switchSound(){p.sound=audio.toggle();save();invalidate()}
 useBuildingPack(api,p.run)
 p.batch??={}
 for(const tab of [2,3])if(!quantities.includes(p.batch[tab]))p.batch[tab]=1
 let page='home',group=0,index=0,detail=null,select=-1,fight=null,paused=false,hidden=false
 let generation=0,hits=[],message='',dirty=true,running=false,last=0,alertTime=0
 function save(){
  try{api.setStorageSync(saveKey,JSON.stringify(p))}catch{toast('存档写入失败，请检查空间')}
 }
 if(p.run){
  const issued=initialSquad(p.run)
  arrange(p.run)
  if(issued)save()
 }
 function load(src){
  const img=api.createImage()
  const result={img,ready:false}
  img.onload=()=>{result.ready=true;invalidate()}
  img.src=api.assets?.[src]||src
  return result
 }
 const atlas=load('atlas.png'),buildings=load('facilities.png'),front=load('front.png')
 function text(value,x,y,size=14,color=white,align='center',bold=false){
  c.fillStyle=color;c.textAlign=align;c.textBaseline='middle'
  c.font=(bold?'bold ':'')+size+'px sans-serif'
  c.fillText(String(value),x,y)
 }
 function rect(x,y,w,h,color,r=10){
  c.fillStyle=color
  if(!r){c.fillRect(x,y,w,h);return}
  c.beginPath();c.moveTo(x+r,y)
  c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r)
  c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.fill()
 }
 function grad(y,h,a,b){
  const g=c.createLinearGradient(0,y,0,y+h)
  g.addColorStop(0,a);g.addColorStop(1,b);return g
 }
 function sprite(i,x,y,width){
  if(i>=30){
   const k=i-30
   if(buildings.ready)c.drawImage(buildings.img,k%8*240,Math.floor(k/8)*176,240,176,x-width/2,y-width*.367,width,width*.734)
   return
  }
  if(atlas.ready)c.drawImage(atlas.img,i%5*400,Math.floor(i/5)*296,400,296,x-width/2,y-width*.37,width,width*.74)
 }
 function hit(x,y,w,h,action){hits.push({x,y,w,h,action})}
 const accents=['#6ce6dc','#ffbd73','#a3d890','#94bbff']
 function panel(x,y,w,h,accent,shade){
  rect(x,y+3,w,h,'#06131d',11)
  rect(x,y,w,h,grad(y,h,accent+'aa','#385267'),11)
  rect(x+1,y+1,w-2,h-2,grad(y,h,shade,'#112633'),10)
  rect(x+13,y,26,3,accent,1)
 }
 function lock(x,y){
  c.lineWidth=1.8;c.strokeStyle='#b0c3cc'
  c.beginPath();c.arc(x,y,4,Math.PI,Math.PI*2);c.stroke()
  rect(x-6,y,12,9,'#b0c3cc',2)
  rect(x-1,y+3,2,4,ink,1)
 }
 let press=null
 function button(label,x,y,w,h,fn,primary=false,size=15,tone='steel'){
  if(page==='field'){
   const square=label.length===1
   const selected=drawer!=null&&tabs[drawer.tab]===label
   const bh=square?31:Math.min(h-10,primary?37:34)
   const bw=square?bh:Math.min(w-10,fn?196:246)
   const id=label+'@'+x
   drawArmorButton(c,{label,tone,x:Math.round(x+(w-bw-2)/2),y:Math.round(y+(h-bh-5)/2),
    w:bw,h:bh,pressed:press?.id===id&&press.inside,selected,disabled:!fn,
    icon:bw>=120&&!square&&!!fn?tone:false,fontSize:square?18:Math.min(size,14)})
   hits.push({x,y,w,h,id,disabled:!fn,action:fn})
   return
  }
  // Keep large touch regions while drawing compact controls.
  const height=Math.min(h-5,primary?38:34),top=y+(h-height)/2
  const width=Math.min(w-4,label==='＋'||label==='×'?height:w-4),left=x+(w-width)/2
  rect(left,top+1,width,height,primary?'#aa6f2a':'#0a1520',7)
  rect(left,top,width,height,primary?'#ffdb82':fn?'#416074':'#263e4b',7)
  rect(left+1,top+1,width-2,height-2,primary?grad(top,height,'#ffda80','#f5ad46'):grad(top,height,fn?'#243e50':'#192f3c','#162935'),6)
  text(label,x+w/2,y+h/2,Math.min(size, label.length===1?19:primary?15:14),fn?(primary?ink:white):muted,'center',true)
  if(fn)hit(x,y,w,h,fn)
 }
 function go(to){resetSelection();ordersOpen=to==='field'&&!!p.run?.options;drawer=null;focus=null;if(to==='home'||to==='zones')select=-1;page=to;detail=null;index=0;message='';invalidate()}
 function toast(s){message=s;alertTime=Date.now()+1800;invalidate()}
 function title(label,back=()=>go('home')){
  button('‹ 返回',14,9,90,44,back)
  text(label,125,31,20,white,'left',true)
  text(p.points+' 研究点',W-180,31,16,mint,'right')
 }
 function home(){
  const right=W*.56,bw=W-right-22
  rect(-dx/scale,-dy/scale,w/scale,h/scale,grad(-20,385,'#29465d','#ed995d'),0)
  c.beginPath();c.arc(right*.61,185,114,0,Math.PI*2);c.fillStyle='#ffdfa0';c.fill()
  for(let j=0;j<2;j++){
   c.beginPath();c.moveTo(-dx/scale,320)
   for(let n=0;n<=15;n++)c.lineTo(n*right/14,215+32*j+40*Math.sin(n*2+j))
   c.lineTo(right,370);c.lineTo(-dx/scale,370);c.fillStyle=j?'#384050':'#945e58';c.fill()
  }
  rect(-dx/scale,322,w/scale,h/scale,grad(322,90,'#414048',ink),0)
  const art=Math.min(right*1.06,545)
  if(front.ready)c.drawImage(front.img,(right-art)/2,351-art*.563,art,art*2/3)
  const shade=c.createLinearGradient(right-70,0,right+8,0)
  shade.addColorStop(0,'rgba(12,27,37,0)');shade.addColorStop(1,ink)
  rect(right-70,-dy/scale,w/scale,h/scale,shade,0)
  text('暮谷前线',28,48,42,white,'left',true)
  text('D U S K   V A L L E Y    /    T D',30,85,12,gold,'left',true)
  text('★  '+Object.values(p.stars).reduce((n,v)=>n+v,0)+' / 180',30,390,16,gold,'left',true)
  text('研究点   '+p.points,160,390,16,mint,'left',true)
  if(p.sandbox)text('测试模式  ·  无限金币',right-10,390,14,gold,'right',true)
  const z=p.run?.zone??Math.min(p.cleared,11)
  const total=items.filter(t=>rank(p,t.name)).length
  const records=Object.keys(p.stars).length
  text('指挥中心',right,32,20,white,'left',true)
  button(audio.enabled?'音效 开':'音效 关',W-126,5,104,44,switchSound,false,14)
  rect(right,52,bw,1,'#395361',0)
  const blocks=[
   ['关卡',zones[z]+'  ·  第 '+((p.run?.stage||0)+1)+' 关',gold,'#78502e',17,()=>go('zones')],
   ['基地','图纸入库   '+total+' / '+items.length,mint,'#235c62',0,()=>{group=0;go('library')}],
   ['排行榜','本机通关   '+records+' / 60','#97beff','#374f77',null,()=>go('rank')]
  ]
  blocks.forEach(([label,desc,col,tone,icon,open],i)=>{
   const y=[66,195,304][i],height=i===0?117:98
   panel(right,y,bw,height,col,tone)
   const x=right+21
   text(label,x,y+30,23,white,'left',true)
   text(desc,x,y+59,14,col,'left')
   if(icon!=null)sprite(icon,right+bw-81,y+height*.52,120)
   else trophy(right+bw-78,y+45)
   text('›',right+bw-22,y+height/2,30,col)
   if(!i){
    hit(right,y,bw,68,open)
    button(p.run?'继续战役':'进入战区',x,y+70,117,40,()=>{if(!p.run){useBuildingPack(api);enter(p,z)};save();go('field')},true,16)
    hit(x+117,y+68,bw-138,height-68,open)
   }else{
    rect(x,y+77,104,4,'#091a24',2)
    const progress=i===1?total/items.length:records/60
    if(progress)rect(x,y+77,104*progress,4,col,2)
    hit(right,y,bw,height,open)
   }
  })
 }
 function trophy(x,y){
  c.strokeStyle='#dc943c';c.lineWidth=5
  for(const s of [-1,1]){
   c.beginPath();c.arc(x+s*20,y-7,14,0,Math.PI*2);c.stroke()
  }
  rect(x-4,y+6,8,23,gold,3)
  rect(x-18,y+24,36,7,'#edab50',3)
  c.beginPath();c.arc(x,y-8,23,0,Math.PI)
  c.lineTo(x-23,y-22);c.lineTo(x+23,y-22)
  c.fillStyle=grad(y-22,38,'#ffed9d','#e69034');c.fill()
  rect(x-26,y-25,52,5,'#fff0ab',2)
  text('★',x,y-6,22,'#9a5521')
 }
 function leaderboard(){
  title('排行榜  /  本机通关')
  const rows=Object.entries(p.stars).map(([id,stars])=>{
   const [zone,stage]=id.split('-').map(Number)
   return {zone,stage,stars,seconds:p.times?.[id]}
  }).sort((a,b)=>b.stars-a.stars||(a.seconds??Infinity)-(b.seconds??Infinity))
  panel(16,72,220,322,'#edbc6d','#514839')
  trophy(126,147)
  text('已通关',126,215,16,muted)
  text(rows.length+' / 60',126,255,32,white,'center',true)
  text('星级优先 · 同星按用时',126,346,14,gold)
  const x=256
  ;['名次','关卡','星级','最快用时'].forEach((n,i)=>text(n,[x+32,x+114,W-215,W-84][i],85,14,muted))
  if(!rows.length)text('通关后在这里查看最佳成绩',x+(W-x)/2,216,17,mint)
  rows.slice(index*5,index*5+5).forEach((v,i)=>{
   const y=109+48*i,n=index*5+i+1
   rect(x,y,W-x-15,43,'#19303f',7)
   text(n,x+32,y+22,17,n<4?gold:white)
   text(zones[v.zone]+' · '+(v.stage+1),x+114,y+22,15)
   text('★'.repeat(v.stars),W-215,y+22,16,gold)
   text(v.seconds==null?'—':v.seconds.toFixed(1)+' 秒',W-84,y+22,15,mint)
  })
  if(rows.length>5){
   button('上一页',x,356,104,46,index?()=>index--:null)
   text((index+1)+' / '+Math.ceil(rows.length/5),(x+W)/2,379)
   button('下一页',W-119,356,104,46,(index+1)*5<rows.length?()=>index++:null)
  }
 }
 let focus=null
 function zonesView(){
  title('战区地图')
  const zone=focus??p.run?.zone??Math.min(p.cleared,zones.length-1)
  function launch(i,stage){
   if(p.run?.zone!==i){p.run=null;useBuildingPack(api);enter(p,i)}
   if(p.run.stage!==stage){p.run.stage=stage;prepareStage(p.run,false)}
   if(initialSquad(p.run))arrange(p.run)
   save();go('field')
  }
  zoneMap(c,W,p,zone,text,hit,(i,open)=>{
   if(!open)return toast('请先通关上一战区')
   focus=i
  },(i,j)=>{
   if(!p.sandbox&&p.run&&p.run.zone!==i){detail=i;return}
   launch(i,j)
  })
  if(detail!==null){
   modal(410,195)
   text('切换至'+zones[detail]+'？',W/2,155,20,gold)
   text('当前战区布防将重置，研究与星级保留',W/2,196,15)
   button('取消',W/2-170,235,156,49,()=>detail=null)
   button('确定',W/2+14,235,156,49,()=>launch(detail,0),true)
  }
 }
 function modal(width,height){
  hits=[];rect(-dx/scale,-dy/scale,w/scale,h/scale,'rgba(3,10,17,.79)',0)
  rect((W-width)/2,(H-height)/2,width,height,'#1d3747',16)
 }
 function badge(t,state,right,y){
  const level=t.group===2&&(state.army||state.run)&&rank(state,t.name)?infantryLevel(state.run??state,t):rank(state,t.name)
  if(!level){lock(right-16,y+13);return}
  const accent=accents[t.group]
  rect(right-43,y+5,38,17,'#0b2132',5)
  text('Lv.'+level,right-24,y+14,11,accent,'center',true)
 }
 function list(){
  title('基地档案')
  tabs.forEach((name,i)=>button(name,14,68+i*75,126,65,()=>{group=i;index=0},i===group,17))
  const pool=items.filter(t=>t.group===group)
  const col=(W-162)/5
  pool.slice(index*10,index*10+10).forEach((t,i)=>{
   const x=155+i%5*col,y=68+Math.floor(i/5)*150,locked=condition(p,t)
   const accent=locked?'#758b98':accents[group],mid=x+col/2-4
   panel(x,y,col-8,140,accent,locked?'#253744':['#305767','#604836','#385847','#344f73'][group])
   for(let n=1;n<=4;n++)rect(x+9,y+16*n,col-26,1,'#ffffff0a',0)
   c.globalAlpha=locked?.55:1
   sprite(t.icon,mid,y+46,Math.min(119,col-11))
   c.globalAlpha=1
   badge(t,p,x+col-8,y)
   rect(x+9,y+85,col-26,1,accent+'55',0)
   text(t.name,mid,y+102,15,locked?'#c0cfd6':white,'center',true)
   text(locked?'未解锁':t.cost?t.cost+' 金':'初始设施',mid,y+124,13,locked?muted:gold)
   hit(x,y,col-8,140,()=>{audio.play(t.facility?.sounds.select??'select');detail=t})
  })
  const pages=Math.ceil(pool.length/10)
  text('点击查看详情',78,390,14,muted)
  if(pages>1){
   const mid=(W+140)/2
   button('上一页',mid-166,367,108,45,index?()=>index--:null)
   text((index+1)+' / '+pages,mid,390)
   button('下一页',mid+58,367,108,45,index+1<pages?()=>index++:null)
  }
  if(detail)archiveCard(detail)
 }
 function archiveCard(t){
  const x=W/2,locked=condition(p,t),next=upgrade(p,t.name),accent=accents[t.group]
  modal(680,332)
  panel(x-339,45,678,329,accent,'#1f3e50')
  button('×',x+279,56,46,42,()=>detail=null)
  text(tabs[t.group]+'   /   '+(t.source?'未来科技':'现代装备'),x-313,77,15,accent,'left',true)
  panel(x-315,104,260,244,accent,['#32636d','#634a3b','#355542','#314d77'][t.group])
  for(let n=1;n<10;n++){
   rect(x-309+n*24,114,1,217,'#ffffff0b',0)
   rect(x-304,110+n*23,238,1,'#ffffff0b',0)
  }
  sprite(t.icon,x-185,211,253)
  rect(x-295,307,220,29,'#0a1b28',6)
  text(locked?'尚未解锁':t.group===2&&p.run?'当前战区    Lv.'+infantryLevel(p.run,t):'图纸等级    Lv.'+rank(p,t.name),x-185,322,14,locked?muted:accent)
  const left=x-29
  text(t.name,left,87,26,white,'left',true)
  const level=infantryLevel(p.run,t)
  const info=t.group===2?trainingInfo(t,level):t.info
  text(info,left,124,Math.min(15,337/info.length),muted,'left')
  const stats=[['部署费用',t.cost?t.cost+' 金':'初始']]
  if(t.id==='mine')stats.push(['初始产金',t.facility.effects.income+' / 秒'],['满级产金',t.facility.upgradeRates[3]+' / 秒'])
  else if(t.facility)stats.push(['建筑耐久',t.facility.hp],['建造上限',t.facility.limit+' 座'])
  else if(t.group===2)stats.push(['基础防护值',protection(t,level)],t.damage?['基础单次伤害',Number((t.damage*growth[level].strength).toFixed(2))]:['定位','支援'])
  else if(t.damage)stats.push(['单次伤害',t.damage],['作用目标',t.target||'全域'])
  else if(t.group===0)stats.push(['占用地块','1 格'],['图纸等级',locked?'未开放':'Lv.'+rank(p,t.name)])
  else stats.push(['战场定位','支援'],['图纸要求','Lv.'+(t.level||1)])
  stats.forEach(([k,v],i)=>{
   const a=left+i*116
   rect(a,151,109,68,'#0e2231',8)
   text(k,a+54,169,13,muted)
   text(v,a+54,198,18,i===0?gold:white,'center',true)
  })
  if(t.facility){
   const d=t.facility
   const bound=d.neighbor?'邻接'+catalog.ids.get(d.neighbor).name:d.requires?'需要'+catalog.ids.get(d.requires).name:d.zones?'限定战区':'自由选址'
   text((d.power>0?'供电 +'+d.power:d.power?'用电 '+(-d.power):'无需供电')+'   ·   '+bound+(t.source?'   ·   需科技实验室':''),left,244,14,muted,'left')
  }else text(t.source?t.source+'图纸 Lv.'+t.level+'  ·  战区需科技实验室':t.factory?'生产设施  /  '+t.factory:tabs[t.group]+'   ·   '+(t.group===0?'基地设施':'阵地防御'),left,244,14,muted,'left')
  text(locked?'解锁条件  ·  '+locked:next?'升级解锁  ·  '+next.reward:t.group===2?'占用 '+(t.population||1)+' 人口  ·  战区内整兵种升级至 Lv.5':'已收入基地档案',left,274,15,accent,'left',true)
  button(next?'升级图纸   ·   '+next.cost+' 研究点':'返回图鉴',left,296,340,52,()=>{
   if(!next){detail=null;return}
   if(next.blocked)return toast(next.blocked)
   upgrade(p,t.name,true);audio.play('tech');save();toast('已解锁 '+next.reward)
  },true,16)
 }
 let view,animating=false,drawer=null
 function openDrawer(tab){
  drawer={tab,start:Date.now()}
  index=0;detail=null
 }
 function tray(r){
  const progress=Math.min(1,(Date.now()-drawer.start)/245)
  const compact=drawer.tab>=2
  const height=compact?152:199
  const y=H-height*(1-Math.pow(1-progress,3))
  if(progress<1)animating=true
  hits=[]
  rect(0,0,W,H,'rgba(4,14,22,'+.36*progress+')',0)
  hit(0,0,W,y,()=>drawer=null)
  rect(0,y,W,height+16,grad(y,height,'#213e50','#091924'),15)
  rect(W/2-23,y+6,46,4,'#7396a6',2)
  const tabId=drawer.tab
  const start=tabId<2?0:2
  const count=start?(press?.id==='quantity'?quantities[press.step]:p.batch[tabId]):1
  const row=y+(compact?6:12)
  for(let i=0;i<2;i++){
   const tab=start+i
   button(tabs[tab],16+i*108,row,99,42,()=>{drawer.tab=tab;index=0;drawer.notice=null;drawer.choice=null},drawer.tab===tab,14,drawer.tab===tab?'build':'steel')
  }
  const pool=items.filter(t=>t.cost&&t.group===drawer.tab&&rank(r,t.name))
  const pages=Math.max(1,Math.ceil(pool.length/6))
  const notice=Date.now()<drawer.until?drawer.notice:null
  if(notice)animating=true
  if(start){
   const narrow=W<840
   const left=W-324
   const choice=drawer.choice
   const summary=notice||(choice?.group===2?
    totalPrice(r,choice,count)+' 金 · '+count*(choice.population||1)+' 人口 / 余额 ':
    narrow?'':fight?'战时增援  /  ':'部队部署  /  ')+money(r)+' 金'
   text(summary,(228+left)/2,row+22,Math.min(narrow?13:15,(left-235)/summary.length),notice?drawer.color:gold)
   const id='quantity',drag=press?.id===id?press:null
   const offset=drag?.offset||0
   drawArmorButton(c,{x:left+1,y:row+2,w:92,h:32,label:'',tone:'confirm',icon:false,cut:false})
   text('‹',left+14,row+19,22,count===1?muted:white)
   text('×'+count,left+47+offset,row+19,16,mint,'center',true)
   text('›',left+80,row+19,22,count===10?muted:white)
   hits.push({id,x:left,y:row,w:96,h:42,tabId})
  }else{
   const t=drawer.choice
   let label='地块 '+(select+1)+'   /   '+money(r)+' 金'
   if(t?.facility){
    const {after,stopped}=preview(r,t,select)
    label=after.offline.get(select)|| (stopped.length?'将停运 '+stopped.join('、'):t.info)
   }
   const content=notice||label
   text(content,(W+10)/2,row+22,Math.min(15,(W-458)/content.length),notice?drawer.color:gold)
  }
  button('‹',W-215,row,45,42,index?()=>{index--;drawer.choice=null;drawer.notice=null}:null,false,23)
  text((index+1)+' / '+pages,W-140,row+21)
  button('›',W-111,row,45,42,index+1<pages?()=>{index++;drawer.choice=null;drawer.notice=null}:null,false,23)
  button('×',W-57,row,44,42,()=>drawer=null,false,22)
  const col=(W-22)/Math.min(6,Math.max(1,pool.length))
  pool.slice(index*6,index*6+6).forEach((t,i)=>{
   const a=15+col*i,b=y+(compact?51:65),m=a+(col-8)/2,why=need(r,t,select,count)
   const width=col-8,h=compact?93:122,chosen=drawer.choice===t
   const price=(count>1?'×'+count+'  ·  ':'')+totalPrice(r,t,count)+' 金'
   panel(a,b,width,h,chosen?gold:why?'#829aa6':accents[t.group],chosen?'#486045':why?'#293b49':'#2b5366')
   if(chosen){
    const bottom=b+h,training=t.group===2
    if(training){
     const fee=trainingCost(r,t),max=!Number.isFinite(fee)
     const id='train:'+t.name
     drawArmorButton(c,{id,x:a+1,y:b+25,w:width-4,h:28,tone:'confirm',icon:false,fontSize:13,
      label:max?'兵种满级':'兵种升级  '+fee+'金',disabled:max||balance(r)<fee,pressed:press?.id===id&&press.inside})
     hits.push({id,x:a,y:b+24,w:width,h:32,disabled:max,action:()=>{
      if(!(fight?fight.trainClass(t):train(r,t)))return notifyOrder('金币不足或当前无法升级',false)
      if(!fight)save()
      audio.play('upgrade')
      notifyOrder(t.name+' Lv.'+infantryLevel(r,t)+'  '+trainingBonus(t),true)
     }})
    }
    text(t.name,training?m-9:m,b+(training?13:compact?30:44),training?Math.min(14,(width-63)/t.name.length):compact?14:16,white,'center',true)
    if(!training)text(price,m,bottom-46,13,why?'#ff998d':gold)
    const label=compact?'确认部署':'确认建造'
    const id='confirm:'+t.name
    const x=a+7,y=bottom-36
    drawArmorButton(c,{x,y,w:width-16,h:27,label,tone:'build',fontSize:13,icon:false,
     disabled:!!why,pressed:press?.id===id&&press.inside})
    hits.push({id,x:a,y:bottom-40,w:width,h:40,action:()=>confirmOrder(r,t,count)})
    hit(a,b,width,training?24:h-40,()=>drawer.choice=null)
    text('×',a+15,b+14,17,white)
   }else{
    sprite(t.icon,m,b+(compact?29:39),compact?75:95)
    text(t.name,m,b+(compact?61:82),compact?14:15,white,'center',true)
    text(price,m,b+(compact?80:105),compact?13:14,why?'#ff998d':gold)
    if(why)lock(a+15,b+13)
    hits.push({id:'choose:'+t.name,x:a,y:b,w:width,h,action:()=>{
     if(why&&t.group!==2)return notifyOrder(why,false)
     audio.play(t.facility?.sounds.select??'select')
     drawer.notice=null;drawer.choice=t
    }})
   }
   badge(t,r,a+width,b)
  })
 }
 function notifyOrder(value,ok){
  if(!ok)audio.play('deny')
  drawer.notice=value
  drawer.color=ok?mint:'#ff998d'
  drawer.until=Date.now()+1300
 }
 function confirmOrder(r,t,count){
  const error=need(r,t,select,count)
  if(error)return notifyOrder(error,false)
  const previous=r.army.length
  const ok=fight?fight.reinforce(t,count):deploy(r,t,select,count)
  if(!ok)return notifyOrder('当前无法部署',false)
  audio.play(t.facility?.sounds.build??(t.group<2?'build':t.group===2?'deploy':air(t.icon-5)?'takeoff':'engine'))
  if(!fight)save()
  drawer.choice=null
  if(t.group>=2)return notifyOrder(t.name+' +'+count,true)
  if(r.army.length>previous)toast('兵工厂建成  ·  '+(r.army.length-previous)+' 名步枪兵出动')
  drawer=null;select=-1
 }
 // Transparent controls stay readable on both pale roads and dark trees.
 function overlayText(value,x,y,size,color=white,align='center'){
  c.save()
  c.font='bold '+size+'px sans-serif';c.textAlign=align;c.textBaseline='middle'
  c.lineJoin='round';c.lineWidth=2.1;c.strokeStyle='rgba(12,24,31,.8)'
  c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=3;c.shadowOffsetY=1
  c.strokeText(String(value),x,y)
  c.shadowBlur=0;c.shadowOffsetY=0;c.fillStyle=color;c.fillText(String(value),x,y)
  c.restore()
 }
 function toolIcon(kind,x,y,action){
  c.save();c.translate(x,y);c.scale(.71,.71)
  c.lineJoin='round';c.lineCap='round'
  c.beginPath()
  if(kind===0||kind===1){
   if(kind===1)c.scale(-1,1)
   c.arc(0,0,10,Math.PI*1.5,Math.PI*.93)
   c.moveTo(6,-16);c.lineTo(0,-10);c.lineTo(6,-4)
  }else if(kind===4){
   c.arc(0,0,9,0,Math.PI*2)
   for(let j=0;j<4;j++){
    c.moveTo(0,-14);c.lineTo(0,-6);c.rotate(Math.PI/2)
   }
   c.moveTo(-1,0);c.lineTo(1,0)
  }else{
   c.moveTo(-10,0);c.lineTo(10,0)
   if(kind===2){c.moveTo(0,-10);c.lineTo(0,10)}
  }
  c.lineWidth=4.8;c.strokeStyle='rgba(10,24,34,.78)';c.stroke()
  c.lineWidth=2.1;c.strokeStyle=white;c.stroke()
  c.restore()
  hit(x-24,y-22,48,44,action)
 }
 function orderIcon(kind,x,y,action,cost){
  const unlock=kind==='unlock',w=unlock?78:43
  const left=x-w/2
  const down=press?.id===kind&&press.inside
  drawArmorButton(c,{x:left,y:y-19,w,h:33,label:'',icon:false,tone:unlock?'build':'confirm',
   pressed:down,disabled:!action})
  c.save()
  c.translate(x+(down?1:0)-(unlock?19:0),y+(down?4:0)-2)
  c.lineWidth=2.1;c.lineCap='round';c.lineJoin='round'
  c.fillStyle=c.strokeStyle=action?'#f8f3df':'#aaa'
  if(unlock){
   c.beginPath();c.arc(0,-4,5,Math.PI,Math.PI*2);c.stroke()
   rect(-7,-2,14,11,c.fillStyle,2)
   rect(-1,1,2,5,'#263325',1)
   text(cost,32,1,14,action?gold:muted,'center',true)
  }else{
   // Infantry helmet with brow band and cheek guards.
   c.beginPath();c.arc(0,1,9,Math.PI,Math.PI*2);c.fill()
   rect(-11,0,22,3,c.fillStyle,1)
   c.beginPath();c.moveTo(-7,4);c.lineTo(-6,7);c.lineTo(0,10)
   c.lineTo(6,7);c.lineTo(7,4);c.stroke()
   rect(-1,-9,2,7,'#30485b',1)
  }
  c.restore()
  hits.push({id:kind,x:left-3,y:y-22,w:w+6,h:44,disabled:!action,action})
 }
 let moving=-1,moveTo=-1,ordersOpen=false,removing=null
 function resetSelection(){moving=-1;moveTo=-1;select=-1;removing=null}
 function directives(r){
  modal(692,256)
  text('战区军令   /   三选一',W/2,116,21,gold,'center',true)
  text('第 '+(r.stage+1)+' 关整备   ·   选择后本次不可更换',W/2,146,13,muted)
  const tags=['经济',r.options[1]==='salvo'?'火力':'机动','防御']
  r.options.forEach((key,i)=>{
   const a=W/2-324+i*220,x=a+104,[name,info]=orders[key]
   const tint=[gold,mint,'#94bbff'][i]
   panel(a,169,208,149,tint,'#29495b')
   text(tags[i],x,190,13,tint)
   text(name,x,218,19,white,'center',true)
   text(info,x,244,13,white)
   button('选择军令',x-64,261,128,45,()=>{
    if(chooseOrder(r,key)){audio.play('radio');ordersOpen=false;save();toast(name+'  ·  '+info)}
   },true,14,'build')
  })
  button('×',W/2+284,91,48,44,()=>ordersOpen=false)
 }
 function ring(x,y,r,color){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2)
  c.strokeStyle=color;c.lineWidth=2;c.stroke()
 }
 function combatInput(){
  const selected=fight.selected??=[]
  if(!drawer&&fight.units.length){
   const path=press?.id==='command'?press.path:null
   const marked=fight.marked??=new Set()
   marked.clear()
   for(const u of fight.units){
    if(u.focus?.hp>0){
     if(marked.has(u.focus))continue
     marked.add(u.focus)
     const [a,b]=view.screen(u.focus)
     ring(a,b,14,'#ff906d')
    }else if(u.route?.length){
     const [x,y]=view.screen(u.route[0])
     ring(x,y,4,mint)
    }
   }
   for(const id of selected){
    const unit=fight.units[id]
    const [x,y]=view.screen(unit)
    ring(x,y,11,mint)
   }
   if(path?.length>1){
    c.beginPath()
    for(const p of path)c.lineTo(p.x,p.y)
    c.fillStyle='#56fadc21';c.fill();c.strokeStyle=mint;c.lineWidth=2;c.stroke()
   }
   if(selected.length){
    overlayText('已选 '+selected.length+'  ·  点地移动 / 点敌集火',W/2-30,H-34,14,mint)
    button('取消选择',W-205,H-57,110,44,()=>fight.selected=[],false,14)
   }else if(!message)overlayText('圈选部队  ·  点地移动  ·  点敌集火',W/2,H-34,14,mint)
   hits.push({id:'command',x:0,y:0,w:W,h:H})
  }
 }
 function finishCommand(path,x,y){
  if(!fight||paused||drawer||fight.finishing)return
  if(path.length>3){
   fight.selected=fight.units.filter(u=>!u.deploying&&!(u.flight?.age<0)&&insideLoop(path,...view.screen(u))).map(u=>u.army)
   if(!fight.selected.length)toast('未圈选到部队')
   return
  }
  function nearest(list){
   let best=22,found
   for(const u of list){
    if(u.deploying||u.flight?.age<0)continue
    const [a,b]=view.screen(u)
    const d=Math.hypot(a-x,b-y)
    if(d<best){best=d;found=u}
   }
   return found
  }
  const selected=fight.selected
  if(!selected.length){
   const unit=nearest(fight.units)
   if(unit)fight.selected=[unit.army]
   return
  }
  const enemy=nearest(fight.enemies)
  const n=issue(fight,selected,enemy||view.destination(x,y),enemy)
  if(n){audio.play('order');fight.selected=[];toast(n+' 个单位  ·  '+(enemy?'集中火力':'前往指定区域'))}
  else toast('当前部队无法执行此命令')
 }
 function prepareControls(r){
  const network=layout(r)
  if(r.options&&ordersOpen){directives(r);return}
  if(moving<0){
   if(r.options)button('选择军令',W-146,H-57,132,46,()=>{resetSelection();ordersOpen=true},true,15,'attack')
   else button('开始第 '+(r.stage+1)+' 关',W-146,H-57,132,46,()=>{
    resetSelection();save();fight=battle(r,audio.play);audio.play('wave');paused=false;last=Date.now()
   },true,15,'attack')
   orderIcon('garrison',W-180,H-34,()=>{resetSelection();openDrawer(2)})
   if(drawer){tray(r);return}
  }
  overlayText('首波来袭  ·  '+forecast(r).axes,W/2,70,14,gold)
  if(r.directive)overlayText(orders[r.directive][0],23,75,14,mint,'left')
  if(r.history?.length&&moving<0)button('撤回迁移',15,91,110,43,()=>{
   if(undoMove(r)){audio.play('move');resetSelection();save()}
  },false,14)
  if(moving>=0){
   const [sx,sy]=view.anchor(moving)
   const item=byName[r.land[moving].name]
   if(item.damage){
    const radius=reachOf(item)*(1+(network.fx.range||0)/100)*(1+(network.fx.towerRange||0)/100)
    view.coverage(c,moving,radius,gold)
    if(moveTo>=0)view.coverage(c,moveTo,radius,mint)
   }
   ring(sx,sy,24,gold)
   if(moveTo>=0){
    const [x,y]=view.anchor(moveTo)
    ring(x,y,25,mint)
    c.beginPath();c.moveTo(sx,sy);c.lineTo(x,y);c.lineWidth=2;c.strokeStyle=mint;c.stroke()
    button(r.land[moveTo].name?'确认交换':'确认迁移',W/2-125,H-58,138,46,()=>{
     if(relocate(r,moving,moveTo)){audio.play(item.facility?.sounds.move??'move');resetSelection();save();toast('迁移完成，剩余 '+movesLeft(r)+' 次')}
    },true,14,'build')
   }else if(!message)overlayText(r.land.some(t=>t&&!t.name)?'点选已解锁空地':'点选要交换的建筑',W/2-65,H-35,14,mint)
   button('取消',W/2+20,H-58,84,46,resetSelection,false,14)
  }else if(select===-2){
   const tier=r.tier??0,next=arsenal[tier+1]
   panel(15,142,184,131,gold,'#3a4952')
   text('主基地  Lv.'+(tier+1),107,165,16,gold,'center',true)
   text(arsenal[tier].name+(next?' → '+next.name:''),107,193,13,white)
   button(next?'升级  '+next.cost+' 金':'已满级',25,213,164,46,next&&balance(r)>=next.cost?()=>{
    if(upgradeCore(r)){audio.play(baseConfig.sounds.upgrade);save();toast('主塔已装备 '+next.name)}
   }:null,true,14,'build')
  }else if(select>=0){
   const site=r.land[select],[x,y]=view.anchor(select)
   if(!site){
    const price=tiles[select].price
    orderIcon('unlock',Math.max(63,Math.min(W-134,x)),Math.max(125,Math.min(H-129,y))-41,balance(r)<price?null:()=>{
     if(acquire(r,select)){audio.play('coin');resetSelection();save()}
    },price)
   }else if(site.name){
    const fee=upgradePrice(r,select),canUpgrade=Number.isFinite(fee)
    const max=facilityMax(site.name,site.level)
    ring(x,y,23,mint)
    const reason=network.offline.get(select)
    const d=byName[site.name].facility
    const quote=maintenance(r,select)
    const yRow=canUpgrade?287:244
    panel(15,137,176,yRow-80,reason?gold:mint,'#274b57')
    text(site.name+'  Lv.'+site.level,103,156,15,white,'center',true)
    text('耐久  '+(site.hp??max)+' / '+max,103,174,12,mint)
    text(reason||(!d?'防御在线':d.power>0?'供电 +'+d.power:d.power<0?'运行中 · 耗电 '+(-d.power):'运行中'),103,191,12,reason?gold:mint)
    if(removing===site){
     const affected=removalImpact(r,select)
     text(affected.length?'停运 '+affected.length+' 座 · 返 '+quote.refund+' 金':'拆除返还 '+quote.refund+' 金',103,222,13,gold)
     button('取消',20,yRow,75,44,()=>removing=null,false,13)
     button('确认拆除',95,yRow,90,44,()=>{
      if(dismantle(r,select,site)){audio.play(d?.sounds.destroy??'collapse');resetSelection();save();toast('已拆除，土地保留')}
     },true,13,'retreat')
    }else{
     button('迁移  ×'+movesLeft(r),21,200,164,44,movesLeft(r)?()=>{
      moving=select;moveTo=-1
     }:null,true,14,'confirm')
     if(canUpgrade){
      const bonus=d.upgradeHp?'耐久+'+(d.upgradeHp[site.level-1]-max):'产金+'+(d.upgradeRates[site.level-1]-(d.upgradeRates[site.level-2]??d.effects.income))
      button('升级 '+bonus+'  '+fee+'金',21,244,164,43,balance(r)<fee?null:()=>{if(improve(r,select)){audio.play(d?.sounds.upgrade??'upgrade');save()}},true,12,'build')
     }
     button(quote.fee?'修 '+quote.fee+' 金':'满耐久',20,yRow,92,44,quote.fee&&balance(r)>=quote.fee?()=>{
      if(restoreSite(r,select)){audio.play(d?.sounds.repair??'repair');save()}
     }:null,false,12,'build')
     button('拆除',112,yRow,74,44,()=>{
      if(quote.occupied)return toast('仍有飞机使用这座设施')
      removing=site
     },false,13,'retreat')
    }
   }
  }else if(!message)overlayText('点主塔升级  ·  点地块建造',W/2,H-33,14,mint)
  hit(0,0,W,H,(u,v)=>{
   const i=view.pick(u,v)
   if(moving>=0){
    if(i===moving){resetSelection();return}
    if(!r.land[i]||r.land[i].name&&r.land.some(s=>s&&!s.name)){toast('请点选已解锁的空地');return}
    if(!canSwap(r,moving,i)){toast('目标位置不满足供电或邻接条件');return}
    moveTo=i;return
   }
   removing=null
   select=i===-2?-2:i>=0&&visible(r,i)?i:-1
   if(select===-2)audio.play(baseConfig.sounds.select)
   else if(r.land[select]?.name)audio.play(catalog.names.get(r.land[select].name)?.sounds.select??'select')
   if(r.land[select]&&!r.land[select].name)openDrawer(0)
  })
 }
 function pauseBattle(){
  paused=!paused
  if(paused)audio.stop()
  last=Date.now()
 }
 function field(){
  const r=fight?.r||p.run
  try{
   view??=createScene(api,byName)
   animating=view.draw(c,W,H,r,fight,select,density)
  }catch(error){
   console.error(error);animating=false;fight=null
   text('三维战场加载失败，请检查 WebGL 2 支持',W/2,H/2,17,gold)
   button('返回主页',W/2-75,H/2+40,150,46,()=>{paused=false;go('home')})
   return
  }
  const energy=fight?.network??layout(r)
  if(energy.used||energy.supply!==4||energy.offline.size){
   const n=energy.offline.size
   overlayText('电力 '+energy.used+' / '+energy.supply+(n?'   停运 '+n:''),W-18,28,13,n?gold:mint,'right')
   for(const i of energy.offline.keys()){
    const [x,y]=view.anchor(i)
    overlayText('Ⅱ',x,y-17,15,gold)
   }
  }
  const waiting=!!fight?.intermission
  const remaining=waiting?Math.ceil(fight.intermission):Math.max(0,90-Math.floor(fight?.waveTime||0))
  const timer=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0')
  if(fight?.finishing)overlayText('胜利',47,28,15,mint)
  else{
   overlayText(fight?(paused?'继续':'暂停'):'‹ 主页',47,28,15)
   hit(8,6,82,52,()=>fight?pauseBattle():go('home'))
  }
  const length=Math.min(W-238,620)
  const stats=[[waiting?'关卡 · 波间休整':fight?'关卡 · 战斗中':'关卡 · 整备中',zones[r.zone]+' · '+(r.stage+1)],['金币',r.sandbox?'∞':r.cash+'  +'+(remaining&&!waiting?income(r):0)+'/秒'],['波次',(fight?.wave||0)+' / '+(fight?.count||waveCount(r))],[waiting?'下波倒计时':'产金倒计时',timer]]
  stats.forEach(([label,value],i)=>{
   const x=101+length*[0,.31,.60,.78][i]
   overlayText(label,x,17,11,'#f0f4f3','left')
   overlayText(value,x,35,15,[white,'#ffdc79',white,mint][i],'left')
  })
  for(let i=0;i<5;i++){
   toolIcon(i,W-31,116+i*44,()=>i===4?view.reset():i<2?view.rotate(i?Math.PI/4:-Math.PI/4):view.zoom(i===2?-800:800))
  }
  overlayText('基地  '+r.hp+' / '+baseConfig.hp,20,H-37,13,white,'left')
  overlayText('驻军 '+population(r)+'/24',219,H-37,13,mint,'right')
  rect(20,H-22,199,4,'#273540',2)
  rect(20,H-22,199*r.hp/baseConfig.hp,4,mint,2)
  if(fight){
   if(fight.smokeUntil>fight.time)overlayText('烟幕减伤  '+Math.ceil(fight.smokeUntil-fight.time)+' 秒',24,77,14,mint,'left')
   if(fight.finishing){
    drawer=null;detail=null
    return
   }
   if(!paused){
    orderIcon('garrison',W-45,H-36,()=>openDrawer(2))
    if(drawer)tray(r)
    else{
     if(waiting){
      overlayText('下波来袭  ·  '+fight.nextAxes,W/2,71,14,gold)
      button('提前迎战',W-150,51,128,43,()=>fight.ready(),true,14,'attack')
     }
     combatInput()
    }
   }
   if(paused){
    modal(416,182)
    text('战斗暂停',W/2-68,158,22,gold,'center',true)
    button(audio.enabled?'音效 开':'音效 关',W/2+48,136,130,46,switchSound)
    button('继续战斗',W/2-185,218,172,53,pauseBattle,true,15,'confirm')
    button('退出并重新整备',W/2+12,218,172,53,()=>{fight=null;paused=false;go('field')},false,15,'retreat')
   }
   return
  }
  prepareControls(r)
 }
 function draw(){
  hits=[]
  rect(-dx/scale,-dy/scale,w/scale,h/scale,ink,0)
  if(page==='home')home()
  else if(page==='rank')leaderboard()
  else if(page==='zones')zonesView()
  else if(page==='field')field()
  else list()
  if(message&&!drawer&&moveTo<0&&!ordersOpen&&Date.now()<alertTime){
   const y=moving>=0?107:H-33
   rect(W/2-169,y-22,338,43,'#071520')
   text(message,W/2,y,14,gold)
  }else message=''
 }
 function tick(){
  running=false
  if(hidden)return
  const now=Date.now()
  if(fight&&!paused){
   let dt=Math.min(.12,(now-last)/1000)
   last=now
   while(dt>0){fight.step(Math.min(dt,.04));dt-=.04}
   if(fight.won||fight.lost){
    const win=fight.won,points=p.points
    audio.stop();audio.play(win?'victory':'defeat')
    if(win){settle(p,fight);if(!p.run)useBuildingPack(api);save()}
    fight=null;select=-1;go(p.run?'field':'home')
    const result=p.run?'第 '+p.run.stage+' 关已通过，现可建造':'战区通关'
    toast(win?result+'  ·  研究点 +'+(p.points-points):'防守失败，已恢复战前布防')
   }
  }
  if(dirty||fight||message){dirty=false;draw()}
  if((fight&&!paused)||message||page==='field'&&animating)invalidate()
 }
 function invalidate(){
  dirty=true
  if(!running&&!hidden){running=true;const token=generation;frame(()=>{if(token===generation)tick()})}
 }
 function point(t){
  return [((rotated?t.clientY:t.clientX)-dx)/scale,((rotated?h-t.clientX:t.clientY)-dy)/scale]
 }
 function cancelPress(){
  if(press){press=null;invalidate()}
 }
 api.onWindowResize?.(()=>{press=null;resize();hits=[];invalidate()})
 api.onTouchStart(e=>{
  const t=e.touches[0]
  if(press||!t||hidden||dirty&&!fight&&!message&&!animating)return
  const [x,y]=point(t)
  const btn=hits.find(a=>x>=a.x&&x<a.x+a.w&&y>=a.y&&y<a.y+a.h)
  audio.resume()
  if(!btn)return
  if(btn.disabled){audio.play('deny');return}
  if(btn.id!=='command'&&btn.action!==switchSound)audio.play('tap')
  if(btn.id&&api.onTouchEnd){
   press={...btn,pointer:t.identifier,inside:true}
   if(btn.id==='command')press.path=[{x,y}]
   if(btn.id==='quantity'){
    press.start=x
    press.step=press.initial=quantities.indexOf(p.batch[btn.tabId])
   }
  }else{btn.action(x,y);hits=[]}
  invalidate()
 })
 function tracked(e){
  if(!press)return
  return Array.from(e.changedTouches||e.touches||[]).find(t=>t.identifier===press.pointer)
 }
 function slide(t){
  const dx=point(t)[0]-press.start
  const step=Math.round(dx/32)
  press.step=Math.max(0,Math.min(quantities.length-1,press.initial+step))
  press.offset=Math.max(-7,Math.min(7,(dx-step*32)*.45))
  if(Math.abs(dx)>6)press.dragged=true
  if(drawer)drawer.notice=null
 }
 api.onTouchMove?.(e=>{
  const t=tracked(e)
  if(!t)return
  if(press.id==='command'){
   const [x,y]=point(t),path=press.path,prev=path[path.length-1]
   if(Math.hypot(prev.x-x,prev.y-y)>4&&path.length<256)path.push({x,y})
   invalidate();return
  }
  if(press.id==='quantity'){slide(t);invalidate();return}
  const inside=armorHit(press,...point(t))
  if(press.inside!==inside){press.inside=inside;invalidate()}
 })
 api.onTouchEnd?.(e=>{
  const t=tracked(e)
  if(!t)return
  const btn=hits.find(a=>a.id===press.id)
  if(press.id==='command'){
   if(btn)finishCommand(press.path,...point(t))
   press=null
  }else if(press.id==='quantity'){
   if(btn&&drawer?.tab===press.tabId){
    slide(t)
    if(!press.dragged&&armorHit(btn,...point(t))){
     const x=point(t)[0]-btn.x
     if(x<28&&press.step>0)press.step--
     if(x>68&&press.step<quantities.length-1)press.step++
    }
    if(press.initial!==press.step)drawer.choice=null
    p.batch[press.tabId]=quantities[press.step]
    save()
   }
   press=null
  }else{
   press=null
   if(btn&&armorHit(btn,...point(t))){btn.action();hits=[]}
  }
  invalidate()
 })
 api.onTouchCancel?.(cancelPress)
 api.onHide(()=>{audio.hide();hidden=true;press=null;if(fight){paused=!fight.finishing;drawer=null;detail=null}save()})
 api.onShow(()=>{view?.invalidate?.();audio.show();hidden=false;generation++;last=Date.now();running=false;invalidate()})
 invalidate()
}
