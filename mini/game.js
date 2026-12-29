import {configure,rates} from './tuning.js'
import {baseTransition} from './baseTransition.js'
import {homeBase,homeEdge} from './homeBase.js'
import {capacity,freeSlots,baseSlots,buildingSlots,battleSlots,waveSlots,capacityRates} from './population.js'
import {homeMenu,menuCache,loginRect} from './home.js'
import {recordEndless} from './endless.js'
import {tutorial} from './tutorial.js'
import {fieldViewport} from './fieldViewport.js'
import {ranking,drawRanking} from './leaderboard.js'
import {insigniaCache} from './augmentArt.js'
import {chooseAugment,upgrades} from './augments.js'
import {augmentView} from './augmentView.js'
import {repairing} from './boss.js'
import {advanceBattle} from './battleTempo.js'
import {accents} from '../battle/accents.js'
import {minimap,capsuleMap} from './minimap.js'
import {typeface,drawDigits,digitWidth} from './type.js'
import {uiCache} from './uiCache.js'
import {glyph as drawGlyph,brackets,selectedUnit,waypoint,lasso,unlockTag} from './fieldMarks.js'
import {approachMask,interference,radarOnline} from './tactical.js'
import {signal} from './status.js'
import {iconPainter,attribution,categoryIcons,statIcons} from './icons.js'
import {materials} from './intel/research.js'
import {intelligence} from './intel/view.js'
import {discovered,enemies as enemyList} from './intel/catalog.js'
import {growth,trainingInfo,protection,train,trainingCost,trainingBonus,infantryLevel} from './infantry.js'
import {battleMusic} from './audio/music.js'
import {createMixer} from './audio/mixer.js'
import {air} from '../battle/catalog.js'
import baseConfig from './buildings/core/core.json' with {type:'json'}
import {maintenance,restoreSite,removalImpact,dismantle} from './facilities/service.js'
import {useBuildingPack} from './facilities/operations.js'
import {hudStats} from './hudStats.js'
import {preview,canSwap} from './facilities/grid.js'
import {catalog} from './facilities/catalog.js'
import {arsenal,movesLeft,relocate,undoMove,upgradeCore,orders,chooseOrder,prepareStage,facilityMax} from './strategy.js'
import {issue,insideLoop} from './command.js'
import {zoneMap} from './zoneMap.js'
import {loadProfile,migrateFleet,profileKey} from './testing.js'
import {drawArmorButton,armorHit} from './armorButton.js'
import {canvasRatio,frameMeter} from '../battle/performance.js'
import {towerStats} from './defenses/catalog.js'
import {regions,perRegion,stageTotal,seasonFor,seasonId} from '../battle/season.js'
import {migrateCampaign} from './records.js'
import {slotsFor,byName,items,tabs,zones,fresh,condition,rank,upgrade} from './library.js'
import {price as totalPrice,balance,quantities,initialSquad,arrange,forecast,reachOf,waveCount,tiles,visible,enter,acquire,deploy,need,improve,income,upgradePrice,battle,settle} from './campaign.js'
import {scroller,startDrag,moveDrag,endDrag,scrollTo,wheelScroll,stepScroll,pageScroll,pageFromScroll,cardAtlasGrid} from './scroll.js'
import {isDesktop,desktopBridge} from './desktop.js'

const money=r=>r.sandbox?'∞':r.cash
const gold='#ffcb68',mint='#75ebd3',white='#f6f4e7',muted='#a4bac8',ink='#0c1b25'
export function boot(api,frame,createScene,startup){
 const canvas=startup?.canvas??api.createCanvas(),c=canvas.getContext('2d')
 const H=420,footerY=H-35
 const nativeCanvas=!api.mountField,desktop=isDesktop(api)
 const fieldRect={x:0,y:0,width:0,height:0}
 function loadScene(){
  const scene=createScene(api,byName,groundTile.ready?groundTile.img:null,true,font)
  return fieldViewport(scene,fieldRect)
 }
 let w,h,dx,dy,W,scale,rotated,density,mapPosition,topWidth
 function resize(){
  const env=api.getWindowInfo?.()||api.getSystemInfoSync()
  const rawW=env.windowWidth||env.screenWidth,rawH=env.windowHeight||env.screenHeight
  rotated=rawH>rawW
  w=rotated?rawH:rawW;h=rotated?rawW:rawH
  const safe=env.safeArea||{}
  let left=rotated?safe.top||0:safe.left||0
  let right=w-(rotated?safe.bottom??w:safe.right??w)
  // The system capsule can extend past the reported right inset.
  const menu=api.getMenuButtonBoundingClientRect?.()
  const capsule=!rotated&&menu?.left>w/2&&menu.right>menu.left&&menu.right<=w&&menu.bottom>0&&menu.bottom<h/3
  const top=rotated?rawW-(safe.right??rawW):safe.top||0
  let bottom=rotated?safe.left||0:h-(safe.bottom??h)
  const ratio=canvasRatio(rawW,rawH,env.pixelRatio,nativeCanvas,desktop)
  const width=Math.round(rawW*ratio),height=Math.round(rawH*ratio)
  // Reassigning canvas dimensions clears the displayed frame, even at the same size.
  if(canvas.width!==width||canvas.height!==height||!c.setTransform){
   canvas.width=width;canvas.height=height
  }else c.setTransform(1,0,0,1,0,0)
  // Cards already have 15 units of side padding and 8 below the last row.
  // Count part of that padding towards the inset, retaining room for gestures.
  const unit=Math.min((w-left-right)/760,(h-top-bottom)/H)
  left=Math.max(0,left-10*unit)
  right=Math.max(0,right-10*unit)
  bottom=Math.max(0,bottom-6*unit)
  scale=Math.min((w-left-right)/760,(h-top-bottom)/H)
  density=ratio*scale
  W=Math.min(1060,(w-left-right)/scale)
  dx=left+(w-left-right-W*scale)/2;dy=top+(h-top-bottom-H*scale)/2
  // The capsule only occupies the top row. Use the device inset at the bottom.
  topWidth=capsule?Math.min(W,(menu.left-6-dx)/scale):W
  mapPosition=capsule?capsuleMap(menu,dx,dy,scale):null
  fieldRect.x=dx/scale;fieldRect.y=dy/scale
  fieldRect.width=w/scale;fieldRect.height=h/scale
  api.setViewport?.(api.mountField?{x:rotated?rawW:0,y:0,width:w,height:h,rotated}:
   {x:rotated?rawW-dy:dx,y:rotated?dx:dy,width:W*scale,height:H*scale,rotated})
  c.imageSmoothingQuality="high"
  c.scale(ratio,ratio)
  if(rotated){c.translate(rawW,0);c.rotate(Math.PI/2)}
  c.translate(dx,dy);c.scale(scale,scale)
 }
 resize()
 const ui=uiCache(()=>api.createLayer?.()||api.createCanvas(),canvas,c,fieldRect)
 function glyph(key,x,y,color,scale=1){
  ui.draw('symbols',key+'|'+color+'|'+scale,x-23,y-23,46,46,3,3,
   surface=>drawGlyph(surface,key,x,y,color,scale))
 }
 function armor(b){
  const {label,tone,w,h,pressed,disabled,icon,fontSize}=b
  if(w>246||h>35||b.cooldown)return drawArmorButton(c,b)
  const key=[label,tone,w,h,pressed,disabled,icon,fontSize].join('|')
  ui.draw('buttons',key,b.x-1,b.y-1,248,38,1,3,ctx=>drawArmorButton(ctx,b))
 }
 const paintPerk=insigniaCache(()=>api.createLayer?.()||api.createCanvas(),canvas,()=>density,upgrades.length)
 const mapHUD=minimap(()=>api.createLayer?.()||api.createCanvas())
 let account,login,player,saveKey=startup?.authenticate?null:profileKey()
 let p=saveKey?loadProfile(api,fresh):fresh()
 const audio=createMixer(api,p.sound!==false)
 const music=battleMusic(api)
 p.music??=p.sound!==false
 function syncMusic(){
  if(!p.music||paused||hidden)return music.pause()
  music.play(!fight||fight.refit?'home':fight.boss?.hp>0?'boss':'battle')
 }
 function switchMusic(){p.music=!p.music;syncMusic();save();invalidate()}
 function switchSound(){p.sound=audio.toggle();save();invalidate()}
 let victory=null,endlessRun=null
 let page='home',group=0,index=0,detail=null,select=-1,fight=null,paused=false,hidden=false
 let previousStamp,frameMs
 let generation=0,hits=[],message='',dirty=true,running=false,last=0,alertTime=0
 function save(){
  if(!saveKey)return
  try{
   const raw=JSON.stringify(p)
   if(account?.saves)account.saves.queue(raw)
   else api.setStorageSync(saveKey,raw)
  }catch{toast('存档写入失败，请检查空间')}
 }
 function prepareProfile(p){
  const updated=migrateCampaign(p,api)
  useBuildingPack(api,p.run)
  p.batch??={}
  for(const tab of [2,3])if(!quantities.includes(p.batch[tab]))p.batch[tab]=1
  if(p.run){
   const migrated=migrateFleet(p.run)
   const issued=initialSquad(p.run)
   arrange(p.run)
   return issued||migrated||updated
  }
  return updated
 }
 if(saveKey&&prepareProfile(p))save()
 function load(src,resetSheets){
  if(startup?.images[src])return {img:startup.images[src],ready:true}
  const img=api.createImage()
  const result={img,ready:false}
  img.onload=()=>{result.ready=true;ui.reset(resetSheets);invalidate()}
  img.src=api.assets?.[src]||src
  return result
 }
 const cardSheets=['cards','archive']
 const icons=load('game-icons.png'),pict=iconPainter(c,icons)
 const menu=menuCache(()=>api.createLayer?.()||api.createCanvas(),canvas,icons,rect,grad)
 const font=typeface(api,()=>{menu.reset();ui.reset();invalidate()}),digits=load('fonts/digits.png',['header'])
 const atlas=load('atlas.png',cardSheets),buildings=load('facilities.png',cardSheets),front=load('front.png',[]),groundTile=load('ground.jpg',[])
 function text(value,x,y,size=14,color=white,align='center',bold=false,ctx=c){
  ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle'
  const px=size>=24?Math.round(size*.88):size>14?size-1:size
  const latin=/^[A-Za-z0-9][A-Za-z0-9. /%:+-]*$/.test(value)
  ctx.font=font(latin?Math.round(px*1.16):px,bold&&px>=18?600:bold?500:400)
  ctx.fillText(String(value),x,y)
 }
 function rect(x,y,w,h,color,r=10,ctx=c){
  ctx.fillStyle=color
  if(!r){ctx.fillRect(x,y,w,h);return}
  ctx.beginPath();ctx.moveTo(x+r,y)
  ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r)
  ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.fill()
 }
 function grad(y,h,a,b,ctx=c){
  const g=ctx.createLinearGradient(0,y,0,y+h)
  g.addColorStop(0,a);g.addColorStop(1,b);return g
 }
 let fleetSheet=load('fleet.png',cardSheets),defenseSheet=load('defenses.png',cardSheets),sky=false
 function unitSprite(t,x,y,width,ctx=c){
  if(t.defense){
   const i=t.defenseIndex
   if(defenseSheet.ready){
    ctx.drawImage(defenseSheet.img,i%8*240,Math.floor(i/8)*176,240,176,x-width/2,y-width*.367,width,width*.734)
    return
   }
  }
  if(t.sheet==null)return sprite(t.icon,x,y,width,ctx)
  if(!fleetSheet.ready)return sprite(t.icon,x,y,width,ctx)
  const h=width*152/208
  ctx.drawImage(fleetSheet.img,t.sheet%8*208,Math.floor(t.sheet/8)*152,208,152,x-width/2,y-h/2,width,h)
 }
 function fleetTabs(x,y,w,h){
  for(let i=0;i<2;i++){
   const active=(drawer?drawer.air:sky)===!!i
   button(i?'航空':'战车',x+i*w,y,w,h,()=>{
    if(drawer)setTrayTab(3,!!i)
    else{sky=!!i;index=0;scrollTo(archiveScroll,0,0,true)}
   },active,14,active?'build':'steel')
  }
 }
 const matches=t=>t.group!==3||air(t.icon-5)===sky
 function sprite(i,x,y,width,ctx=c){
  if(i>=30){
   const k=i-30
   if(buildings.ready)ctx.drawImage(buildings.img,k%8*240,Math.floor(k/8)*176,240,176,x-width/2,y-width*.367,width,width*.734)
   return
  }
  if(atlas.ready)ctx.drawImage(atlas.img,i%5*400,Math.floor(i/5)*296,400,296,x-width/2,y-width*.37,width,width*.74)
 }
 function hit(x,y,w,h,action){hits.push({x,y,w,h,action})}
 function panel(x,y,w,h,accent,shade,ctx=c){
  rect(x,y+3,w,h,'#06131d',11,ctx)
  rect(x,y,w,h,grad(y,h,accent+'aa','#385267',ctx),11,ctx)
  rect(x+1,y+1,w-2,h-2,grad(y,h,shade,'#112633',ctx),10,ctx)
  rect(x+13,y,26,3,accent,1,ctx)
 }
 function lock(x,y,ctx=c,icon=pict){
  if(icon('lock',x,y,21))return
  ctx.lineWidth=1.8;ctx.strokeStyle='#b0c3cc'
  ctx.beginPath();ctx.arc(x,y,4,Math.PI,Math.PI*2);ctx.stroke()
  rect(x-6,y,12,9,'#b0c3cc',2,ctx)
  rect(x-1,y+3,2,4,ink,1,ctx)
 }
 let press=null
 function button(label,x,y,w,h,fn,primary=false,size=15,tone='steel',symbol,flat=false){
  if(page==='field'){
   if(drawer||flat){
    const id=label+'@'+x,active=primary||press?.id===id&&press.inside
    text(label,x+w/2,y+h/2,label.length===1?21:13,!fn?muted:tone==='retreat'?'#ff9e88':active?mint:white)
    if(active&&drawer)rect(x+w*.23,y+h-5,w*.54,2,mint,1)
    hits.push({x,y,w,h,id,disabled:!fn,action:fn})
    return
   }
   const square=label.length===1
   const bh=square?31:Math.min(h-10,primary?34:31)
   const bw=square?bh:Math.min(w-10,fn?196:246)
   const id=label+'@'+x
   armor({font,label,tone,x:Math.round(x+(w-bw)/2),y:Math.round(y+(h-bh)/2),
    w:bw,h:bh,pressed:press?.id===id&&press.inside,disabled:!fn,
    icon:bw>=120&&!square&&!!fn&&tone!=='steel'?tone:false,fontSize:square?18:Math.min(size,14)})
   hits.push({x,y,w,h,id,disabled:!fn,action:fn})
   return
  }
  // Only the visual surface shrinks. Preserve the full touch target.
  const cy=y+h/2
  if(tone==='reward'){
   const done=label==='已领取'
   rect(x+4,cy-18,w-8,36,fn?gold:done?'#173f43':'#203848',6)
   text(done?'✓  '+label:label,x+w/2,cy,15,fn?'#2f2517':done?mint:muted,'center',true)
  }else if(symbol){
   if(primary){
    rect(x,cy-21,w-4,42,'#183b48',4)
    rect(x,cy-13,2.5,26,mint,1)
   }
   pict(symbol,x+24,cy,28)
   text(label,x+47,cy,15,primary?mint:'#bfd0dd','left',primary)
  }else if(primary){
   const bh=Math.min(h-7,35)
   drawArmorButton(c,{font,label,x:x+3,y:cy-bh/2,w:w-6,h:bh,tone:'attack',disabled:!fn,icon:false,fontSize:Math.min(size,15)})
  }else{
   const square=label.length===1
   if(!square&&!label.startsWith('‹'))rect(x+4,cy-15,w-8,30,fn?'#1a3444':'#132a38',4)
   text(label,x+w/2,cy,Math.min(size,square?20:14),fn?'#dceaf2':'#7992a3')
  }
  if(fn)hit(x,y,w,h,fn)
 }
 let guide=null
 function openGuide(){
  cancelPress()
  guide=tutorial({c,text,rect,panel,button,hit,unitSprite,web:!nativeCanvas||desktop,close(){
   guide=null
   p.tutorialSeen=true
   save()
  }})
  invalidate()
 }
 function enterField(){
  save();go('field')
  const r=p.run
  if(!p.tutorialSeen&&!p.cleared&&r?.zone===0&&r.stage===0&&!r.land.some(Boolean)&&!r.army.length){
   if(entry)entry.guide=true
   else openGuide()
  }
 }
 let showcase,homeData,entry,lastHome=0,homeFailed=false
 function go(to,mode='friends'){
  if(to!=='field')ui.release()
  entry=null
  if(to==='field'&&(page==='home'||page==='zones')&&view?.supportsHome&&!homeFailed){
   entry=baseTransition(page==='home'?showcase:null)
  }
  if(to==='home'){
   showcase=homeData=null;lastHome=0;homeFailed=false
   if(page==='field'&&view?.camera?.pose&&!victory){
    poseBase(homeEdge(W),Date.now())
    entry=baseTransition(showcase,view.camera.pose(),true)
    entry.run=endlessRun||p.run
   }
  }
  if(to!=='home'&&!entry)menu.release()
  animating=false
  cancelPress();resetSelection()
  if(to!=='field')endlessRun=null
  if(account){
   if(to==='rank')account.open(mode,p,invalidate)
   else if(page==='rank')account.close()
  }
  board=!account&&to==='rank'?ranking(p.rankings,seasonId(seasonFor(api))):null
  ordersOpen=to==='field'&&!endlessRun&&!!p.run?.options
  victory=drawer=focus=detail=null
  scrollTo(archiveScroll,0,0,true)
  page=to;index=0;message=''
  invalidate()
 }
 function toast(s){message=s;alertTime=Date.now()+1800;invalidate()}
 function title(label,back=()=>go('home'),right=Math.min(W-180,topWidth-28)){
  button('‹ 返回',14,9,90,44,back)
  text(label,125,31,20,white,'left',true)
  text(p.points+' 研究点',right,31,16,mint,'right')
 }
 let intel,enemySheet,previewTimer
 function enemyIcon(k,x,y,width){
  enemySheet??=load('enemies.png')
  const i=k-6
  if(enemySheet.ready){
   const w=enemySheet.img.width/5,h=w*.75
   c.drawImage(enemySheet.img,i%5*w,Math.floor(i/5)*h,w,h,x-width/2,y-width*.375,width,width*.75)
  }
 }
 function intelligencePage(){
  intel??=intelligence(p,{c,icon:pict,text,rect,panel,hit,button,sprite:enemyIcon,facility:unitSprite,lock,save,toast,back:()=>go('home'),
   drag(x,y,w,h){hits.push({id:'inspect',x,y,w,h,action:()=>{}})},
   scrollZone(zone){cardArea=zone},
   preview(x,y,w,h,k,yaw,zoom,pose,elapsed){
    try{
     view??=loadScene()
     api.showField?.(false)
     if(!view?.preview)return false
     view.preview(c,x,y,w,h,density,k,yaw,zoom,pose,elapsed)
     return true
    }catch(error){console.warn('图鉴模型预览失败',error);return false}
   }
  })
  intel.draw(W,topWidth)
  if(intel.animating)animating=true
 }
 function poseBase(edge,now){
  showcase??=homeBase(p.run)
  showcase.pose(now,edge*.541+fieldRect.x,226+fieldRect.y,edge)
 }
 function renderBase(edge){
  const now=Date.now()
  poseBase(edge,now)
  view.draw(c,W,H,showcase.base,null,-1,density,undefined,0,false,showcase)
  lastHome=now
 }
 function home(){
  const edge=homeEdge(W)
  if(!homeFailed)try{
   view??=loadScene()
   if(view?.supportsHome)renderBase(edge)
   else homeFailed=true
  }catch(e){homeFailed=true;console.warn('基地预览不可用',e)}
  if(homeFailed){
   api.showField?.(false)
   rect(-fieldRect.x,-fieldRect.y,fieldRect.width,fieldRect.height,grad(0,H,'#314a59','#0b1925'),0)
   if(front.ready)c.drawImage(front.img,0,38,edge,edge*2/3)
  }
  animating=!homeFailed
  homeOverlay(edge)
 }
 let homeGradKey='',homeTopGrad=null,homeBotGrad=null,homeSideGrad=null
 function homeOverlay(edge){
  const key=edge+'|'+fieldRect.x+'|'+fieldRect.y+'|'+fieldRect.height
  if(key!==homeGradKey){
   homeGradKey=key
   homeTopGrad=grad(0,134,'#061625ce','#06162500')
   homeBotGrad=grad(300,120,'#06162500','#061625dc')
   homeSideGrad=c.createLinearGradient(0,0,edge*.54,0)
   homeSideGrad.addColorStop(0,'#061728ad');homeSideGrad.addColorStop(1,'#06172800')
  }
  rect(-fieldRect.x,-fieldRect.y,fieldRect.width,134+fieldRect.y,homeTopGrad,0)
  rect(-fieldRect.x,300,fieldRect.width,fieldRect.height-fieldRect.y-300,homeBotGrad,0)
  rect(-fieldRect.x,-fieldRect.y,edge*.54+fieldRect.x,fieldRect.height,homeSideGrad,0)
  homeData??=menuData()
  if(!homeFailed&&menu.paint(c,homeData,W,edge,topWidth,density,font,p.music,audio.enabled,hits))return
  homeMenu(c,{...homeData,W,edge,topWidth,section:()=>{},rect,grad,font,pict,hit,music:p.music,sound:audio.enabled})
 }
 // Stars, library and season records are stable while the showcase is animating.
 function menuData(){
  const z=p.run?.zone??Math.min(p.cleared,zones.length-1)
  const stage=(p.run?.stage||0)+1
  const total=items.filter(t=>rank(p,t.name)).length
  const stars=Object.values(p.stars).reduce((n,v)=>n+v,0)
  return {
   stars:stars+' / '+stageTotal*3,points:String(p.points),stage:zones[z]+'  ·  第 '+stage+' 关',
   library:'图纸 '+total+' / '+items.length,best:p.endlessScores?.[seasonId(seasonFor(api))]?.[0]?.waves,
   seen:discovered(p)+'/'+enemyList.length,sandbox:p.sandbox,resume:!!p.run,online:!!account||!!login,login,player,
   actions:{
    intel:()=>go('intel'),guide:openGuide,credits:()=>go('credits'),sound:switchSound,music:switchMusic,
    points:()=>toast('研究点  ·  '+p.points+'  ·  用于升级基地图纸'),
    map:()=>go('zones'),endless:startEndless,base:()=>{group=0;go('library')},rank:()=>go('rank'),
    enter:()=>{
     if(!p.run){useBuildingPack(api);enter(p,z,api)}
     enterField()
    }
   }}
 }
 function startEndless(){
  const temp={...p,run:null}
  enter(temp,0,api)
  endlessRun=temp.run
  endlessRun.endless=true
  endlessRun.cash=Math.max(rates.endless,endlessRun.cash)
  go('field')
 }
 function finishEndless(){
  account?.report(fight)
  const battle=fight,score=recordEndless(p,battle)
  music.stop();audio.stop()
  if(battle.lost)audio.play('defeat')
  fight=null;paused=false;endlessRun=null
  go('field');victory={battle,score}
  save();account?.sync(p);syncMusic()
 }
 function endlessResult(){
  const {waves,kills,place}=victory.score,x=W/2
  modal(412,224)
  text('无尽模式  ·  '+(place?'本机第 '+place+' 名':'挑战结束'),x,135,19,gold,'center',true)
  text('守住 '+waves+' 波     /     击杀 '+kills,x,180,21,white,'center',true)
  text(!waves&&!kills?'本局无击杀，未上榜':'战斗用时  '+victory.score.seconds.toFixed(1)+' 秒',x,212,14,muted)
  button('主页',x-184,240,96,48,()=>go('home'))
  button('无尽榜',x-78,240,120,48,()=>{go('rank','endless');if(!account)switchBoard(true)})
  button('再来一局',x+52,240,133,48,startEndless,true)
 }
 let board
 function switchBoard(endless,id=board.current){
  board=ranking(endless?p.endlessScores??{}:p.rankings,board.current,id,endless)
  index=0
 }
 function leaderboard(){
  if(account)return account.draw(c,W,{topWidth,text,rect,grad,hit,p,refresh:invalidate,back:()=>go('home')})
  drawRanking(c,W,{topWidth,viewport:fieldRect,board,index,text,rect,grad,hits,down:press?.inside?press.id:null,
   back:()=>go('home'),play:board.endless?startEndless:()=>go('zones'),turn:i=>index=i,
   mode:switchBoard,cycle:()=>switchBoard(board.endless,board.next)})
 }
 let focus=null
 function zonesView(){
  title('战区地图',undefined,topWidth-28)
  const zone=focus??p.run?.zone??Math.min(p.cleared,zones.length-1)
  const region=Math.floor(zone/perRegion),cx=topWidth/2
  const jump=n=>{focus=p.run&&Math.floor(p.run.zone/perRegion)===n?p.run.zone:n*perRegion}
  button('‹',cx-138,9,42,41,region?()=>jump(region-1):null)
  text((region+1)+' / '+regions.length+'  '+regions[region]+' ▾',cx,31,16,gold)
  hit(cx-94,8,188,44,()=>detail='chapters')
  button('›',cx+96,9,42,41,region<regions.length-1?()=>jump(region+1):null)
  function launch(i,stage){
   if(!p.sandbox&&i>p.cleared)return
   if(p.run?.zone!==i){p.run=null;useBuildingPack(api);enter(p,i,api)}
   if(p.run.stage!==stage){p.run.stage=stage;prepareStage(p.run,false)}
   if(initialSquad(p.run))arrange(p.run)
   enterField()
  }
  zoneMap(c,W,p,zone,text,hit,(i,open)=>{
   if(!open)return toast('请先通关上一战区')
   focus=i
  },(i,j)=>{
   if(!p.sandbox&&p.run&&p.run.zone!==i){detail=i;return}
   launch(i,j)
  },fieldRect)
  if(detail==='chapters'){
   const cx=W/2
   modal(620,366)
   text('章节导航',cx-280,60,19,gold,'left',true)
   button('×',cx+245,38,44,40,()=>detail=null)
   regions.forEach((name,i)=>{
    const x=cx-288+(i%3)*195,y=91+Math.floor(i/3)*55
    const mark=(i+1)*perRegion<=p.cleared?' ✓':!p.sandbox&&i*perRegion>p.cleared?' · 锁':''
    button(String(i+1).padStart(2,'0')+'  '+name+mark,x,y,184,46,()=>{jump(i);detail=null},i===region,15)
   })
  }else if(detail!==null){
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
 function cardLevel(t,state){
  return t.group===2&&(state.army||state.run)&&rank(state,t.name)?infantryLevel(state.run??state,t):rank(state,t.name)
 }
 function badge(t,state,right,y,ctx=c,icon=pict,level=cardLevel(t,state)){
  if(!level){lock(right-16,y+13,ctx,icon);return}
  const accent=accents[t.group]
  rect(right-43,y+5,38,17,'#0b2132',5,ctx)
  text('Lv.'+level,right-24,y+14,12,accent,'center',true,ctx)
 }
 let cardArea=null
 const archiveScroll=scroller(0)
 function list(){
  title('基地档案')
  tabs.forEach((name,i)=>button(name,14,68+i*75,126,65,()=>{group=i;index=0;scrollTo(archiveScroll,0,0,true)},i===group,17,'steel',categoryIcons[i]))
  if(group===3)fleetTabs(230,9,80,44)
  const pool=items.filter(t=>t.group===group&&matches(t))
  const top=62,bottom=412,viewH=bottom-top
  const col=(W-170)/5,cardW=col-8,cardH=140,rowH=150,padTop=6,padBottom=10
  const rows=Math.ceil(pool.length/5)
  const contentH=rows?padTop+rows*rowH-10+padBottom:0
  const maxScroll=Math.max(0,contentH-viewH)
  if(stepScroll(archiveScroll,maxScroll,Date.now()))animating=true
  if(!archiveScroll.dragging&&archiveScroll.target==null&&archiveScroll.vel===0&&archiveScroll.pos>maxScroll){
   archiveScroll.pos=maxScroll
  }
  const scrollY=archiveScroll.pos
  const firstRow=Math.max(0,Math.floor((scrollY-padTop)/rowH))
  const lastRow=Math.min(rows-1,Math.floor((scrollY+viewH-padTop)/rowH))
  const grid=cardAtlasGrid(cardW+2,cardH+5,density,20)
  function paintArchiveCard(t,x,y,locked,accent,level,ctx){
   const mid=x+cardW/2,icon=ctx===c?pict:iconPainter(ctx,icons)
   panel(x,y,cardW,cardH,accent,locked?'#253744':['#305767','#604836','#385847','#344f73'][group],ctx)
   for(let n=1;n<=4;n++)rect(x+9,y+16*n,cardW-18,1,'#ffffff0a',0,ctx)
   ctx.globalAlpha=locked?.55:1
   unitSprite(t,mid,y+46,Math.min(119,col-11),ctx)
   ctx.globalAlpha=1
   badge(t,p,x+cardW,y,ctx,icon,level)
   rect(x+9,y+85,cardW-18,1,accent+'55',0,ctx)
   text(t.name,mid,y+102,Math.min(15,(col-15)/t.name.length),locked?'#c0cfd6':white,'center',true,ctx)
   const marked=(locked||t.cost)&&icon(locked?'lock':'coin',mid-20,y+124,17)
   text(locked?'未解锁':t.cost?t.cost+(marked?'':' 金'):'初始设施',mid+(marked?9:0),y+124,13,locked?muted:gold,'center',false,ctx)
  }
  c.save();c.beginPath();c.rect(147,top,W-159,viewH);c.clip()
  for(let row=firstRow;row<=lastRow;row++){
   for(let ci=0;ci<5;ci++){
    const idx=row*5+ci
    if(idx>=pool.length)break
    const t=pool[idx]
    const x=155+ci*col,y=top+padTop+row*rowH-scrollY,locked=condition(p,t)
    const accent=locked?'#758b98':accents[group],level=cardLevel(t,p)
    const key=t.name+'|'+level+'|'+!!locked
    ui.draw('archive',key,x-1,y-1,cardW+2,cardH+5,grid.cols,grid.rows,ctx=>paintArchiveCard(t,x,y,locked,accent,level,ctx))
    const hy=Math.max(top,y),hh=Math.min(bottom,y+cardH)-hy
    if(hh>8)hits.push({id:'archive:'+t.name,x,y:hy,w:cardW,h:hh,action:()=>{audio.play(t.facility?.sounds.select??'select');detail=t}})
   }
  }
  c.restore()
  // Silently pre-warm at most one offscreen card from the adjacent rows per frame.
  if(!detail&&maxScroll>0){
   let primed=false
   for(const row of [lastRow+1,firstRow-1]){
    if(primed||row<0||row>=rows)continue
    for(let ci=0;ci<5;ci++){
     const idx=row*5+ci
     if(idx>=pool.length)break
     const t=pool[idx],locked=condition(p,t),level=cardLevel(t,p)
     const key=t.name+'|'+level+'|'+!!locked
     if(ui.has('archive',key))continue
     const accent=locked?'#758b98':accents[group]
     if(ui.prime('archive',key,0,0,cardW+2,cardH+5,grid.cols,grid.rows,ctx=>paintArchiveCard(t,1,1,locked,accent,level,ctx))){
      primed=true;animating=true;break
     }
    }
   }
  }
  if(maxScroll>0){
   const trackX=W-8,trackY=top+6,trackH=viewH-12
   const ratio=Math.max(0,Math.min(1,scrollY/maxScroll))
   const over=scrollY<0?-scrollY:scrollY>maxScroll?scrollY-maxScroll:0
   const thumbH=Math.max(36,trackH*(viewH/contentH)*Math.max(.55,1-over/180))
   rect(trackX,trackY,4,trackH,'#142c3c',2)
   rect(trackX,trackY+(trackH-thumbH)*ratio,4,thumbH,accents[group]+'cc',2)
  }
  if(!detail&&maxScroll>0)cardArea={left:147,right:W,top,bottom,axis:'y',scroll:archiveScroll,maxScroll,source:null}
  text(maxScroll>0?'上下滑动 · 点击详情':'点击查看详情',78,390,13,muted)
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
  unitSprite(t,x-185,211,253)
  rect(x-295,307,220,29,'#0a1b28',6)
  text(locked?'尚未解锁':t.group===2&&p.run?'当前战区    Lv.'+infantryLevel(p.run,t):'图纸等级    Lv.'+rank(p,t.name),x-185,322,14,locked?muted:accent)
  const left=x-29
  text(t.name,left,87,26,white,'left',true)
  const level=infantryLevel(p.run,t)
  const rate=capacityRates[t.name]
  const info=t.group===2?trainingInfo(t,level)+' · '+slotsFor(p,t)+' 人口':
   rate?t.info+' · 每级 +'+rate+' 人口（同类取最高）':t.info
  text(info,left,124,Math.min(15,337/info.length),muted,'left')
  const stats=[['部署费用',t.cost?t.cost+' 金':'初始']]
  if(t.id==='mine')stats.push(['初始产金',t.facility.effects.income+' / 秒'],['满级产金',t.facility.upgradeRates[3]+' / 秒'])
  else if(t.facility)stats.push(['建筑耐久',t.facility.hp],['建造上限',t.facility.limit+' 座'])
  else if(t.group===2)stats.push(['基础防护值',protection(t,level)],t.damage?['基础单次伤害',Number((t.damage*growth[level].strength).toFixed(2))]:['定位','支援'])
  else if(t.group===3)stats.push(t.damage?['单次伤害',t.damage]:['职责','支援'],['占用人口',slotsFor(p.run??p,t)])
  else if(t.defense&&!t.damage)stats.push(['基础耐久',t.defense.hp],['定位','辅助防御'])
  else if(t.damage)stats.push(['单次伤害',t.damage],['作用目标',t.target||'全域'])
  else if(t.group===0)stats.push(['占用地块','1 格'],['图纸等级',locked?'未开放':'Lv.'+rank(p,t.name)])
  else stats.push(['战场定位','支援'],['图纸要求','Lv.'+(t.level||1)])
  stats.forEach(([k,v],i)=>{
   const a=left+i*116
   rect(a,151,109,68,'#0e2231',8)
   const marked=pict(statIcons[k]||'team',a+19,170,23)
   text(k,a+(marked?67:54),170,k.length>5?11:13,muted)
   text(v,a+54,198,18,i===0?gold:white,'center',true)
  })
  if(t.facility){
   const d=t.facility
   const bound=d.neighbor?'邻接'+catalog.ids.get(d.neighbor).name:d.requires?'需要'+catalog.ids.get(d.requires).name:d.zones?'限定战区':'自由选址'
   text(bound+(t.source?'   ·   需科技实验室':''),left,244,14,muted,'left')
  }else text(t.source?t.source+'图纸 Lv.'+t.level+'  ·  战区需科技实验室':t.factory?'生产设施  /  '+t.factory:tabs[t.group]+'   ·   '+(t.group===0?'基地设施':'阵地防御'),left,244,14,muted,'left')
  let hint='已收入基地档案'
  if(locked)hint='解锁条件  ·  '+locked
  else if(next)hint='升级解锁  ·  '+next.reward
  else if(t.defense)hint=(t.range?'范围 '+t.range:'全场')+'  ·  可升至 Lv.5'
  else if(t.group===2)hint='占用 '+(t.population||1)+' 人口  ·  战区内整兵种升级至 Lv.5'
  else if(t.group===3){
   const mode=t.role==='carpet'?'五枚连投':t.role==='mine'?'炮击 + 布雷':t.burst?t.burst+' 连发':'单发'
   hint=t.role==='dive'?'俯冲自爆  ·  距离 ≤19  ·  高度 ≤140':
    t.role==='siege'?'攻击距离 ≤42  ·  地面装甲易伤 +30%':
    t.damage?'射程 '+reachOf(t)+'  ·  '+t.target+'  ·  '+mode:
    t.role==='watch'?'选中飞机  ·  点地指定任务':'支援装备  ·  自动生效'
  }
  text(hint,left,274,Math.min(15,335/hint.length),accent,'left',true)
  button(next?'升级图纸   ·   '+next.cost+' 研究点':'返回图鉴',left,296,340,52,()=>{
   if(!next){detail=null;return}
   if(next.blocked)return toast(next.blocked)
   upgrade(p,t.name,true);audio.play('tech');save();toast('已解锁 '+next.reward)
  },true,16)
 }
 let meter=null
 const closeDuration=200
 let view,animating=false,drawer=null
 // The field trays never share the library's index or aircraft filter.
 // Each source owns two tabs, with separate positions for ground and air.
 const reinforcementHeight=152
 const positions=p.trayPositions??={tabs:[0,2],pages:[],marked:[],air:false}
 function openDrawer(start){
  const tab=positions.tabs[start/2]===start+1?start+1:start
  drawer={start:Date.now(),group:start,dirty:false}
  setTrayTab(tab)
  detail=null
 }
 function setTrayTab(tab,airborne=positions.air===true){
  const slot=tab===3&&airborne?4:tab
  const page=positions.pages[slot]
  const key=drawer.group/2
  if(positions.tabs[key]!==tab||positions.air!==airborne)drawer.dirty=true
  positions.tabs[key]=tab;positions.air=airborne
  Object.assign(drawer,{tab,air:airborne,slot,page:Number.isSafeInteger(page)&&page>0?page:0,
   pool:null,choice:null,notice:null,scroll:scroller(0),scrollReady:false,maxScroll:0,pageSpan:0})
 }
 function closeTray(){
  if(drawer.dirty)save()
  drawer=null
  resetSelection()
 }
 // Dividers and labels have no button fill. The full row accepts touch.
 function cardAction(id,x,y,w,h,label,fee,color,action){
  const down=press?.id==='card-swipe'
   ?press.btn?.id===id&&press.inside&&!press.dragged&&!!action
   :press?.id===id&&press.inside
  const cy=y+h/2+(down?1:0)
  rect(x+9,y,w-18,1,'#94c6d439',0)
  const inset=w<122?7:11
  const left=x+inset,right=x+w-inset
  const tint=down?white:action?color:muted
  if(fee==null)text(label,x+w/2,cy,12,tint)
  else{
   const tag=String(fee)
   const iconX=right-tag.length*7.3-9
   const coin=pict('coin',iconX,cy,14)
   text(label,left,cy,Math.min(12,(iconX-left-9)/label.length),tint,'left')
   text(tag+(coin?'':'金'),right,cy,12,gold,'right')
  }
  const hx=Math.max(0,x),hw=Math.min(W,x+w)-hx
  if(hw>8)hits.push({id,x:hx,y,w:hw,h,action,disabled:!action})
 }
 function turnTray(direction){
  const next=drawer.page+direction
  if(next<0||next>=drawer.pages)return
  positions.pages[drawer.slot]=drawer.page=next
  drawer.dirty=true;drawer.choice=drawer.notice=null
  scrollTo(drawer.scroll,pageScroll(next,drawer.pages,drawer.maxScroll,drawer.pageSpan),drawer.maxScroll)
 }
 let trayGradKey='',trayGrad=null
 function tray(r){
  const now=Date.now()
  const exit=drawer.closing?Math.min(1,(now-drawer.closing.at)/closeDuration):0
  const slide=exit*exit*(3-2*exit)
  const progress=Math.min(1,((drawer.closing?.at??now)-drawer.start)/245)
  if(drawer.closing)r=drawer.closing.before
  const compact=drawer.tab>=2
  const height=compact?reinforcementHeight:199
  const {x:inset,y:top,width:span,height:screenHeight}=fieldRect
  const bottom=screenHeight-top
  const open=(1-Math.pow(1-progress,3))*(1-slide)
  const y=bottom-(bottom-H+height)*open
  if(progress<1||drawer.closing)animating=true
  hits=[]
  rect(-inset,-top,span,screenHeight,'rgba(4,14,22,'+.36*progress*(1-slide)+')',0)
  hit(-inset,-top,span,y+top,closeTray)
  // Keep the lower rounded corners beyond the physical screen even mid-slide.
  const gKey=Math.round(y*2)+'|'+height
  if(gKey!==trayGradKey){trayGradKey=gKey;trayGrad=grad(y,height,'#213e50','#091924')}
  rect(-inset,y,span,bottom-y+30,trayGrad,15)
  rect(span/2-inset-23,y+6,46,4,'#7396a6',2)
  const tabId=drawer.tab
  const start=drawer.group
  const stats=hudStats(r)
  const available=start?stats.available:0
  const count=start?(press?.id==='quantity'?quantities[press.step]:p.batch[tabId]):1
  const row=y+(compact?6:12)
  for(let i=0;i<2;i++){
   const tab=start+i
   button(tabs[tab],16+i*108,row,99,42,()=>setTrayTab(tab),drawer.tab===tab,14,drawer.tab===tab?'build':'steel')
  }
  if(!drawer.pool){
   const pool=drawer.pool=items.filter(t=>t.cost&&t.group===tabId&&
    (tabId!==3||air(t.icon-5)===drawer.air)&&rank(r,t.name))
   drawer.pages=Math.max(1,Math.ceil(pool.length/6))
   drawer.page=Math.min(drawer.page,drawer.pages-1)
  }
  const {pool,pages,page:pageIndex}=drawer
  const notice=Date.now()<drawer.until?drawer.notice:null
  if(notice)animating=true
  if(start){
   const narrow=W<840
   const left=W-324
   const choice=drawer.choice
   const summary=notice||(choice?.group===2?
    totalPrice(r,choice,count,stats.network)+' 金 · '+count*slotsFor(r,choice)+' 人口 / 余额 ':
    available+' 空位  /  ')+money(r)+' 金'
   if(tabId===3){
    fleetTabs(227,row,67,42)
    const status=choice?count*slotsFor(r,choice)+' 人口':available+' 空位'
    text(status,(361+left)/2,row+21,Math.min(14,(left-365)/status.length),choice?gold:mint)
    if(notice){
     const width=Math.min(300,notice.length*14+36)
     rect((W-width)/2,y-40,width,30,'#102736ed',6)
     text(notice,W/2,y-25,13,drawer.color)
    }
   }else text(summary,(228+left)/2,row+22,Math.min(narrow?13:15,(left-235)/summary.length),notice?drawer.color:gold)
   const id='quantity',drag=press?.id===id?press:null
   const offset=drag?.offset||0
   rect(left,row+11,1,19,'#719aab77',0);rect(left+95,row+11,1,19,'#719aab77',0)
   text('‹',left+14,row+19,22,count===1?muted:white)
   text('×'+count,left+47+offset,row+19,16,mint,'center',true)
   text('›',left+80,row+19,22,count===quantities[quantities.length-1]?muted:white)
   hits.push({id,x:left,y:row,w:96,h:42,tabId})
  }else{
   const t=drawer.choice
   let label='地块 '+(select+1)+'   /   '+money(r)+' 金'
   if(t?.facility||t?.defense){
    const {after,stopped}=preview(r,t,select)
    const rate=capacityRates[t.name]
    const info=rate?t.info+' · 每级 +'+rate+' 人口':t.info
    label=after.offline.get(select)||(stopped.length?'将停运 '+stopped.join('、'):info)
   }
   const content=notice||label
   text(content,(W+10)/2,row+22,Math.min(15,(W-458)/content.length),notice?drawer.color:gold)
  }
  const cardTop=y+(compact?51:65)
  const col=(W-22)/6,pageSpan=col*6
  const maxScroll=Math.max(0,(pool.length-6)*col)
  drawer.maxScroll=maxScroll;drawer.pageSpan=pageSpan
  if(!drawer.scrollReady){
   scrollTo(drawer.scroll,pageScroll(drawer.page,pages,maxScroll,pageSpan),maxScroll,true,now)
   drawer.scrollReady=true
  }
  if(stepScroll(drawer.scroll,maxScroll,now))animating=true
  if(drawer.scroll.target==null&&(drawer.scroll.dragging||drawer.scroll.vel!==0)){
   const nextPage=pageFromScroll(drawer.scroll.pos,pages,maxScroll)
   if(nextPage!==drawer.page){
    positions.pages[drawer.slot]=drawer.page=nextPage
    drawer.dirty=true
   }
  }
  const activePage=drawer.page
  const scrollX=drawer.scroll.pos
  if(maxScroll>0)cardArea={left:0,right:W,top:cardTop,bottom:H,axis:'x',scroll:drawer.scroll,maxScroll,source:drawer}
  button('‹',W-215,row,45,42,activePage?()=>turnTray(-1):null,false,23)
  text((activePage+1)+' / '+pages,W-140,row+21)
  button('›',W-111,row,45,42,activePage+1<pages?()=>turnTray(1):null,false,23)
  button('×',W-57,row,44,42,closeTray,false,22)
  const width=col-8,h=compact?93:122
  const grid=cardAtlasGrid(width+2,h+5,density,18)
  const first=Math.max(0,Math.floor((scrollX-16)/col))
  const last=Math.min(pool.length-1,Math.ceil((scrollX+W)/col))
  function paintTrayCard(t,a,b,why,price,markedCard,level,ctx){
   const m=a+width/2,icon=ctx===c?pict:iconPainter(ctx,icons)
   panel(a,b,width,h,markedCard?gold:why?'#829aa6':accents[t.group],why?'#293b49':'#2b5366',ctx)
   unitSprite(t,m,b+(compact?29:39),compact?75:95,ctx)
   text(t.name,m,b+(compact?61:82),Math.min(compact?13:14,(width-10)/t.name.length),white,'center',false,ctx)
   const py=b+(compact?80:105),amount=price.slice(0,-2)
   const marked=icon('coin',m-6-amount.length*3.7,py,19)
   text(marked?amount:price,m+(marked?10:0),py,compact?12:13,why?'#ff998d':gold,'center',false,ctx)
   if(why)lock(a+15,b+13,ctx,icon)
   badge(t,r,a+width,b,ctx,icon,level)
  }
  c.save();c.beginPath();c.rect(0,cardTop-3,W,height);c.clip()
  for(let i=first;i<=last;i++){
   const t=pool[i]
   const a=15+col*i-scrollX,b=cardTop,m=a+width/2,why=need(r,t,select,count,available,stats.network)
   const price=(count>1?'×'+count+'  ·  ':'')+totalPrice(r,t,count,stats.network)+' 金'
   const markedCard=!drawer.choice&&positions.marked[drawer.slot]===t.name
   if(drawer.choice===t){
    panel(a,b,width,h,gold,'#284856')
    const bottom=b+h,training=t.group===2
    const head=training?25:h-39
    const hx=Math.max(0,a),hw=Math.min(W,a+width)-hx
    if(hw>8)hit(hx,b,hw,head,()=>drawer.choice=null)
    text('×',a+12,b+13,16,muted)
    if(training){
     const fee=trainingCost(r,t),max=!Number.isFinite(fee)
     text(t.name,m-9,b+13,Math.min(13,(width-62)/t.name.length),white)
     cardAction('train:'+t.name,a,b+25,width,33,max?'已满级':'升级',max?null:fee,accents[3],max?null:()=>{
      if(!(fight&&!fight.refit?fight.trainClass(t):train(r,t)))return notifyOrder('金币不足或当前无法升级',false)
      if(!fight)save()
      audio.play('upgrade')
      notifyOrder(t.name+' Lv.'+infantryLevel(r,t)+'  '+trainingBonus(t),true)
     })
    }else{
     unitSprite(t,m,b+(compact?20:33),compact?50:76)
     text(t.name,m,b+head-11,Math.min(13,(width-14)/t.name.length),white)
    }
    cardAction('confirm:'+t.name,a,bottom-(training?35:39),width,training?35:39,
     compact?'确认部署':'确认建造',totalPrice(r,t,count,stats.network),why?muted:mint,()=>confirmOrder(r,t,count))
    badge(t,r,a+width,b)
   }else{
    const level=cardLevel(t,r)
    const key=t.name+'|'+level+'|'+price+'|'+!!why+'|'+markedCard
    ui.draw('cards',key,a-1,b-1,width+2,h+5,grid.cols,grid.rows,ctx=>paintTrayCard(t,a,b,why,price,markedCard,level,ctx))
    const hx=Math.max(0,a),hw=Math.min(W,a+width)-hx
    if(hw>8)hits.push({id:'choose:'+t.name,x:hx,y:b,w:hw,h,action:()=>{
     if(why&&t.group!==2)return notifyOrder(orderError(why,t,count,available),false)
     audio.play(t.facility?.sounds.select??'select')
     positions.marked[drawer.slot]=t.name;drawer.dirty=true
     drawer.notice=null;drawer.choice=t
    }})
   }
  }
  c.restore()
  // Pre-warm at most one adjacent offscreen card per frame so swipes hit 100% cache.
  if(!drawer.closing&&maxScroll>0&&progress>=1){
   for(let d=1;d<=6;d++){
    let done=false
    for(const idx of [last+d,first-d]){
     if(idx<0||idx>=pool.length)continue
     const t=pool[idx],why=need(r,t,select,count,available,stats.network)
     const price=(count>1?'×'+count+'  ·  ':'')+totalPrice(r,t,count,stats.network)+' 金'
     const markedCard=!drawer.choice&&positions.marked[drawer.slot]===t.name
     const level=cardLevel(t,r)
     const key=t.name+'|'+level+'|'+price+'|'+!!why+'|'+markedCard
     if(ui.has('cards',key))continue
     if(ui.prime('cards',key,0,0,width+2,h+5,grid.cols,grid.rows,ctx=>paintTrayCard(t,1,1,why,price,markedCard,level,ctx))){
      animating=true;done=true;break
     }
    }
    if(done)break
   }
  }
  if(maxScroll>0){
   const trackX=15,trackW=W-30,trackY=cardTop+h+4
   const contentW=pool.length*col
   const ratio=Math.max(0,Math.min(1,scrollX/maxScroll))
   const over=scrollX<0?-scrollX:scrollX>maxScroll?scrollX-maxScroll:0
   const thumbW=Math.max(32,trackW*(pageSpan/contentW)*Math.max(.55,1-over/180))
   rect(trackX,trackY,trackW,2.5,'#142c3c',1.5)
   rect(trackX+(trackW-thumbW)*ratio,trackY,thumbW,2.5,accents[tabId]+'bb',1.5)
  }
  if(drawer.closing){hits=[];cardArea=null}
 }
 function notifyOrder(value,ok){
  if(!ok)audio.play('deny')
  drawer.notice=value
  drawer.color=ok?mint:'#ff998d'
  drawer.until=Date.now()+1300
 }
 function orderError(reason,item,count,available){
  return reason==='驻军空位不足'?'需 '+count*slotsFor(null,item)+' 人口 · 剩余 '+available:reason
 }
 function confirmOrder(r,t,count){
  const error=need(r,t,select,count)
  if(error)return notifyOrder(orderError(error,t,count,freeSlots(r)),false)
  // Freeze the offer during dismissal so the newly occupied plot doesn't
  // turn every card into a locked card for the last few frames.
  const before=t.group<2?{...r,land:r.land.slice()}:null
  if(before)before.land[select]={...r.land[select]}
  const previous=r.army.length
  const visibility=t.group>=2&&view?.portalCost?(x,y)=>view.portalCost(x,y,W,H-reinforcementHeight):null
  const ok=fight&&!fight.refit?fight.reinforce(t,count,visibility):deploy(r,t,select,count,visibility)
  if(!ok)return notifyOrder('当前无法部署',false)
  if(t.group<2){
   audio.play('build')
   const signature=t.facility?.sounds.build
   if(signature&&signature!=='build')audio.play(signature)
  }else audio.play(t.group===2?'deploy':air(t.icon-5)?'takeoff':'engine')
  if(!fight)save()
  if(t.group>=2)return notifyOrder(t.name+' +'+count,true)
  if(r.army.length>previous)toast('兵工厂建成  ·  '+(r.army.length-previous)+' 名步枪兵出动')
  drawer.closing={before,at:Date.now()}
 }
 // Transparent controls stay readable on both pale roads and dark trees.
 function paintOverlayText(ctx,label,x,y,size,color,align){
  ctx.save()
  ctx.font=font(Math.max(11,size-1),500);ctx.textAlign=align;ctx.textBaseline='middle'
  ctx.lineJoin='round';ctx.lineWidth=1.85;ctx.strokeStyle='rgba(12,24,31,.87)'
  ctx.strokeText(label,x,y)
  ctx.fillStyle=color;ctx.fillText(label,x,y)
  ctx.restore()
 }
 function overlayText(value,x,y,size,color=white,align='center',ctx=c){
  const label=String(value)
  if(align==='left'){
   ctx.save()
   if(drawDigits(ctx,digits,label,x,y,size+2,color)){ctx.restore();return}
   ctx.restore()
  }
  if(ctx!==c||!fight||fight.refit||drawer||size>19||label.length>34){
   paintOverlayText(ctx,label,x,y,size,color,align)
   return
  }
  const small=label.length<=6
  const boxW=small?90:300,boxH=28
  const ox=align==='left'?x-4:align==='right'?x-boxW+4:x-boxW/2
  const oy=y-boxH/2
  ui.draw(small?'overlay-sm':'overlay-md',label+'|'+size+'|'+color+'|'+align,ox,oy,boxW,boxH,small?4:2,4,
   surface=>paintOverlayText(surface,label,x,y,size,color,align))
 }
 function orderIcon(kind,x,y,action,cost,px,py){
  const unlock=kind==='unlock',w=unlock?82:48
  const cy=y+(press?.id===kind&&press.inside?2:0)
  if(unlock){
   unlockTag(c,x,cy,px,py,!!action)
   text(cost,x+13,cy,16,action?gold:muted,'center',true)
  }else glyph('deploy',x,cy-1,white,1.23)
  hits.push({id:kind,x:x-w/2,y:y-22,w,h:44,disabled:!action,action})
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
 function airOverlay(selected){
  const {ops,time}=fight
  if(!ops)return
  for(const h of ops.helpers.active)if(h.kind==='mine'){
   const [x,y]=view.screen(h)
   ring(x,y,4,gold)
  }
  for(const p of fight.defense?.rounds.active||[]){
   if(!p.orbital&&p.mode!=='mine')continue
   const [x,y]=view.screen(p)
   ring(x,y,p.orbital?22-16*p.age/p.duration:5,p.orbital?'#ff794d':gold)
  }
  for(const fx of ops.effects.active){
   if(fx.kind==='arc')continue
   const [x,y]=view.screen(fx)
   const tint=fx.kind==='lock'?'#ff7959':fx.kind==='supply'?mint:'#69dfff'
   if(fx.to){
    const [a,d]=view.screen(fx.to)
    c.beginPath();c.moveTo(x,y);c.lineTo((x+a)/2+3,(y+d)/2-4);c.lineTo(a,d)
    c.strokeStyle=tint;c.lineWidth=1.5;c.stroke()
   }
   ring(x,y,4+(fight.visualTime+.46-fx.until)*22,tint)
  }
  const u=fight.units[selected[0]]
  if(selected.length===1&&u?.flight){
   const cooldown=Math.max(0,Math.ceil((u.readyAt||0)-time))
   const x=W/2,y=H-70
   overlayText(u.item.name,x-20,y,13,white,'right')
   signal(c,'fuel',x,y,mint)
   overlayText(Math.ceil(u.fuel??42)+'s',x+13,y,13,mint,'left')
   if(cooldown){
    signal(c,'clock',x+63,y,gold)
    overlayText(cooldown+'s',x+76,y,13,gold,'left')
   }
   if(u.item.role==='stealth')signal(c,u.exposed>time?'seen':'hidden',x+(cooldown?120:63),y,u.exposed>time?gold:mint)
  }
 }
 function combatInput(bossBelow){
  const selected=fight.selected??=[]
  if(!drawer)airOverlay(selected)
  if(!drawer&&fight.units.length){
   const path=press?.id==='command'?press.path:null
   const mark=fight.orderMark
   if(mark){
    const age=fight.visualTime-mark.start
    if(age>2.6||fight.units[mark.unit.army]!==mark.unit)fight.orderMark=null
    else{
     c.save();c.globalAlpha=Math.min(1,(2.6-age)*3)
     waypoint(c,view,mark.point,age,mark.unit);c.restore()
    }
   }
   for(const id of selected){
    const unit=fight.units[id]
    if(unit)selectedUnit(c,view,unit)
   }
   if(path?.length>1)lasso(c,path)
   if(selected.length){
    const cx=W/2
    glyph('group',cx-115,footerY,mint,.8)
    overlayText('已选 '+selected.length,cx-98,footerY,15,mint,'left')
    overlayText('点地移动  /  点敌集火',cx+27,footerY,15)
    glyph('close',cx+121,footerY)
    hit(cx+99,footerY-22,44,44,()=>fight.selected=[])
   }else if(!message&&!bossBelow)overlayText('点选或圈选部队',W/2,footerY,15)
   hits.push({id:'command',x:0,y:0,w:W,h:H})
  }
 }
 function finishCommand(path,x,y){
  if(!fight||paused||drawer||fight.finishing)return
  if(path.length>3){
   fight.selected=fight.units.filter(u=>!u.deploying&&!(u.flight?.age<0)&&insideLoop(path,...view.screen(u))).map(u=>u.army)
   if(!fight.selected.length)toast('未圈选到部队')
   else fight.orderMark=null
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
   if(unit){fight.selected=[unit.army];fight.orderMark=null}
   return
  }
  const enemy=nearest(fight.enemies)
  const special=!enemy&&selected.some(id=>fight.units[id]?.item.role==='watch')
  const goal=enemy||view.destination(x,y)
  // Only show an accepted destination. Select the nearest formation slot.
  let mark=null,best=Infinity
  const n=issue(fight,selected,goal,enemy,(unit,point)=>{
   const d=(point.x-goal.x)**2+(point.y-goal.y)**2
   if(d<best){best=d;mark={point,unit,start:fight.visualTime}}
  })
  if(n){audio.play('order');fight.selected=[];fight.orderMark=mark}
  else if(!special)toast('当前部队无法执行此命令')
  else if(!selected.some(id=>fight.units[id]?.disabled>fight.time))toast('等待起飞')
 }
 function prepareControls(r){
  if(drawer){tray(r);return}
  const network=hudStats(r).network
  if(r.options&&ordersOpen){directives(r);return}
  if(moving<0){
   if(r.options)button('选择军令',W-146,footerY-23,132,46,()=>{resetSelection();ordersOpen=true},true,15,'attack')
   else button(fight?.refit?'继续迎战':r.endless?'开始无尽': '开始第 '+(r.stage+1)+' 关',W-146,footerY-23,132,46,()=>{
    if(fight?.refit){
     resetSelection();fight.ready();previousStamp=undefined;last=Date.now();syncMusic()
     return
    }
    if(!Number.isInteger(r.perkSeed))r.perkSeed=Math.floor(Math.random()*4294967296)
    resetSelection();meter?.reset();save();fight=battle(r,audio.play,p,view?.entryPlanes);audio.play('wave');syncMusic()
    paused=false;previousStamp=undefined;last=Date.now()
   },true,15,'attack')
   orderIcon('garrison',W-180,footerY,()=>{resetSelection();openDrawer(2)})
  }
  if(r.directive)overlayText(orders[r.directive][0],23,75,14,mint,'left')
  if(r.history?.length&&moving<0)button('撤回迁移',15,91,110,43,()=>{
   if(undoMove(r)){audio.play('move');resetSelection();if(!fight)save()}
  },false,14)
  if(moving>=0){
   const [sx,sy]=view.anchor(moving)
   const item=byName[r.land[moving].name]
   if(item.damage||item.defense?.range){
    const radius=reachOf(item)*(item.defense?towerStats(item.defense,r.land[moving].level).reach:1)*(1+(network.fx.range||0)/100)*(1+(network.fx.towerRange||0)/100)
    view.coverage(c,moving,radius,gold)
    if(moveTo>=0)view.coverage(c,moveTo,radius,mint)
   }
   brackets(c,sx,sy,24,gold)
   if(moveTo>=0){
    const [x,y]=view.anchor(moveTo)
    brackets(c,x,y,25)
    c.beginPath();c.moveTo(sx,sy);c.lineTo(x,y);c.lineWidth=2;c.strokeStyle=mint;c.stroke()
    button(r.land[moveTo].name?'确认交换':'确认迁移',W/2-125,H-58,138,46,()=>{
     if(relocate(r,moving,moveTo)){audio.play(item.facility?.sounds.move??'move');resetSelection();if(!fight)save();toast('迁移完成，剩余 '+movesLeft(r)+' 次')}
    },true,14,'build')
   }else if(!message)overlayText(r.land.some(t=>t&&!t.name)?'点选已解锁空地':'点选要交换的建筑',W/2-65,H-35,14,mint)
   button('取消',W/2+20,H-58,84,46,resetSelection,false,14)
  }else if(select===-2){
   if(view.anchor){const [x,y]=view.anchor(-2);brackets(c,x,y,32,gold)}
   const tier=r.tier??0,next=arsenal[tier+1]
   panel(15,142,184,131,gold,'#3a4952')
   text('主基地  Lv.'+(tier+1),107,165,16,gold,'center',true)
   text(arsenal[tier].name+(next?' → '+next.name:''),107,193,13,white)
   cardAction('core-up',18,211,178,46,next?'升级':'已满级',next?.cost,mint,next&&balance(r)>=next.cost?()=>{
    if(upgradeCore(r)){audio.play(baseConfig.sounds.upgrade);if(!fight)save();toast('主塔已装备 '+next.name+' · 人口上限 '+capacity(r))}
   }:null)
  }else if(select>=0){
   const site=r.land[select],[x,y,z=.49]=view.anchor(select)
   if(!site){
    if(x<0||x>W||y<0||y>H)return registerPlotTap(r)
    const price=tiles[select].price
    // Only move the price tag away from the right edge where a control overlaps it.
    const tagY=Math.max(85,Math.min(H-86,y-41))
    let tagX=Math.max(54,Math.min(W-54,x))
    for(const box of hits){
     if(box.y<tagY+26&&box.y+box.h>tagY-26&&box.x<tagX+45&&box.x+box.w>tagX-45)
      tagX=box.x>W/2?box.x-46:box.x+box.w+46
    }
    orderIcon('unlock',tagX,tagY,balance(r)<price?null:()=>{
     if(acquire(r,select)){audio.play('coin');resetSelection();if(!fight)save()}
    },price,x,y)
   }else if(site.name){
    const fee=upgradePrice(r,select),canUpgrade=Number.isFinite(fee)
    const max=facilityMax(site.name,site.level)
    brackets(c,x,y,Math.max(18,Math.min(44,z*47)))
    const reason=network.offline.get(select)
    const d=byName[site.name].facility,tower=byName[site.name].defense
    const quote=maintenance(r,select)
    const yRow=canUpgrade&&removing!==site?287:244
    panel(15,137,176,yRow-80,reason?gold:mint,'#274b57')
    text(site.name,29,157,15,white,'left',true)
    text('Lv.'+site.level,177,157,13,mint,'right',true)
    rect(29,174,148,3,'#112530',1)
    rect(29,174,148*(site.hp??max)/max,3,mint,1)
    if(!reason)text(Math.ceil(site.hp??max)+'/'+max,177,191,11,white,'right')
    text(reason||(tower?'防御在线':'运行中'),29,191,11,reason?gold:mint,'left')
    const siteButton=(label,x,y,w,h,fn,primary,size,tone)=>button(label,x,y,w,h,fn,primary,size,tone,null,true)
    if(removing===site){
     const affected=removalImpact(r,select)
     text(affected.length?'停运 '+affected.length+' 座 · 返 '+quote.refund+' 金':'拆除返还 '+quote.refund+' 金',103,222,13,gold)
     siteButton('取消',20,yRow,75,44,()=>removing=null,false,13)
     siteButton('确认拆除',95,yRow,90,44,()=>{
      if(dismantle(r,select,site)){audio.play(d?.sounds.destroy??'collapse');resetSelection();if(!fight)save();toast('已拆除，土地保留')}
     },true,13,'retreat')
    }else{
     siteButton('迁移  ×'+movesLeft(r),21,200,164,44,movesLeft(r)?()=>{
      moving=select;moveTo=-1
     }:null,true,14,'confirm')
     if(canUpgrade){
      const gain=capacityRates[site.name]?capacity(r,site)-capacity(r):0
      const bonus=gain?'人口+'+gain:tower?'至Lv.'+(site.level+1):d.upgradeHp?'耐久+'+(d.upgradeHp[site.level-1]-max):'产金+'+(d.upgradeRates[site.level-1]-(d.upgradeRates[site.level-2]??d.effects.income))
      cardAction('site-up',17,244,172,43,'升级  '+bonus,fee,mint,balance(r)<fee?null:()=>{if(improve(r,select)){audio.play(tower?'transform':d?.sounds.upgrade??'upgrade');if(!fight)save()}})
     }
     siteButton(quote.fee?'修 '+quote.fee+' 金':'满耐久',20,yRow,92,44,quote.fee&&balance(r)>=quote.fee?()=>{
      if(restoreSite(r,select)){audio.play(d?.sounds.repair??'repair');if(!fight)save()}
     }:null,false,12,'build')
     siteButton('拆除',112,yRow,74,44,()=>{
      if(quote.occupied)return toast('仍有飞机使用这座设施')
      if(quote.overPop)return toast('拆除后人口上限不足')
      removing=site
     },false,13,'retreat')
    }
   }
  }else if(!message)overlayText('点主塔升级   /   点地块建造',W/2,footerY,15,white)
  registerPlotTap(r)
 }
 function registerPlotTap(r){
  hits.push({id:'plot',x:0,y:0,w:W,h:H,action:(u,v)=>{
   const i=view.pick(u,v)
   if(moving>=0){
    if(i===moving){resetSelection();return}
    if(!r.land[i]||r.land[i].name&&r.land.some(s=>s&&!s.name)){toast('请点选已解锁的空地');return}
    if(!canSwap(r,moving,i)){toast('目标位置不满足邻接条件');return}
    moveTo=i;return
   }
   removing=null
   select=i===-2?-2:i>=0&&visible(r,i)?i:-1
   if(select===-2)audio.play(baseConfig.sounds.select)
   else if(r.land[select]?.name)audio.play(catalog.names.get(r.land[select].name)?.sounds.select??'select')
   if(r.land[select]&&!r.land[select].name)openDrawer(0)
  }})
 }
 function pauseBattle(){
  paused=!paused
  meter?.suspend()
  view?.invalidate?.()
  if(paused){music.pause();audio.stop();save()}
  else syncMusic()
  previousStamp=undefined;last=Date.now()
 }
 function zoneVictory(){
  const {battle:won,reward}=victory
  const zone=won.r.zone,next=zone+1,hasNext=next<zones.length
  const x=W/2
  panel(x-261,H-94,522,79,gold,'#254458')
  pict('trophy',x-226,H-55,42)
  text(zones[zone]+' · '+(hasNext?'战区通关':'战役通关'),x-195,H-67,16,gold,'left',true)
  text(reward,x-195,H-42,Math.min(12,205/reward.length),mint,'left')
  button('战区地图',x+21,H-78,105,47,()=>{
   go('zones');focus=hasNext?next:zone
  })
  button(hasNext?'下一战区':'重玩本区',x+128,H-78,121,47,()=>{
   useBuildingPack(api)
   enter(p,hasNext?next:zone,api)
   save();go('field')
  },true,14,'confirm')
 }
 function resumeAugments(){
  fight.reviewPerks=false
  previousStamp=undefined;last=Date.now()
  meter?.suspend();view.invalidate?.()
 }
 function finishEntry(){
  if(page!=='home')menu.release()
  const tutorial=entry?.guide
  entry=null
  if(tutorial)openGuide()
  invalidate()
 }
 function deployment(){
  const trip=entry,edge=homeEdge(W)
  const now=Date.now()
  if(trip.advance(now,fieldRect.width,fieldRect.height)){
   finishEntry()
   if(trip.returning)home()
   else field()
   return
  }
  const run=trip.run||endlessRun||p.run
  if(trip.onBase){
   showcase.time=trip.time
   view.draw(c,W,H,trip.base,null,-1,density,frameMs,0,false,trip)
   if(trip.menu>0){
    c.save();c.globalAlpha=trip.menu
    try{homeOverlay(edge)}finally{c.restore()}
   }
  }else{
   const radar=radarOnline(run,null)
   const lanes=radar&&trip.hud>0&&!ordersOpen?approachMask(forecast(run).axes):0
   view.draw(c,W,H,run,null,-1,density,frameMs,lanes,false,trip)
   if(trip.hud>0){
    c.save();c.globalAlpha=trip.hud
    try{fieldHUD(run,radar)}finally{c.restore()}
   }
  }
  // Keep the terrain visible. A soft scan follows the moving base, not the screen centre.
  const glow=1-Math.abs(trip.progress-.41)/.19
  if(trip.base&&glow>0){
   const x=trip.pin.u-fieldRect.x,y=trip.pin.v-fieldRect.y
   const radius=95+190*(trip.progress-.22)/.38
   c.save()
   c.translate(x,y);c.scale(1,.68)
   const wash=c.createRadialGradient(0,0,0,0,0,radius)
   wash.addColorStop(0,'#9cefff33');wash.addColorStop(.82,'#93edff10')
   wash.addColorStop(.96,'#95ffff88');wash.addColorStop(1,'#8beeff00')
   c.globalAlpha=glow;rect(-radius,-radius,radius*2,radius*2,wash,0)
   c.restore()
  }
  hits.length=0;cardArea=null
  if(!trip.returning&&trip.hud===0)overlayText('点击跳过',W-60,H-25,13,white)
  hit(0,0,W,H,finishEntry)
  animating=true
 }
 function field(){
  if(drawer?.closing&&Date.now()-drawer.closing.at>=closeDuration){
   drawer=null;select=-1
  }
  if(grip?.live)flushGrip()
  const r=fight?.r||victory?.battle.r||endlessRun||p.run
  const stats=hudStats(r)
  const radar=fight&&!fight.refit?radarOnline(r,fight):stats.radar
  if(!radar&&press?.id==='minimap')cancelPress()
  try{
   view??=loadScene()
   let lanes=0
   if(radar&&!drawer&&!paused&&!victory&&!ordersOpen&&!fight?.finishing){
    if(fight)lanes=approachMask(fight.intermission?fight.nextAxes:fight.earlyAxes)
    else if(moving<0&&select===-1)lanes=approachMask(forecast(r).axes)
   }
   animating=view.draw(c,W,H,r,fight?.refit?null:fight??victory?.battle,select,density,frameMs,lanes,drawer?.group===2,null,stats)
  }catch(error){
   console.error(error);music.stop();animating=false;fight=null
   rect(-dx/scale,-dy/scale,w/scale,h/scale,ink,0)
   text('三维战场加载失败',W/2,H/2-14,17,gold)
   const reason=String(error?.message||error).split('\n')[0]
   text(reason.slice(0,60),W/2,H/2+12,13,gold)
   button('返回主页',W/2-75,H/2+40,150,46,()=>{paused=false;go('home')})
   return
  }
  fieldHUD(r,radar,stats)
 }
 function fieldHUD(r,radar,stats=hudStats(r)){
  if(victory){animating=false;if(victory.score)endlessResult();else zoneVictory();return}
  if(fight?.draft||fight?.reviewPerks){
   animating=false
   const draft=fight.draft
   augmentView(c,W,fight,text,hits,press?.inside?press.id:null,id=>{
    if(chooseAugment(fight,draft,id))resumeAugments()
   },resumeAugments,paintPerk,fieldRect)
   return
  }
  for(const i of (fight&&!fight.refit?fight.network:stats.network).offline.keys()){
   const [x,y]=view.anchor(i)
   overlayText('Ⅱ',x,y-17,15,gold)
  }
  const waiting=!!fight?.intermission
  const remaining=waiting?Math.ceil(fight.intermission):Math.max(0,90-Math.floor(fight?.waveTime||0))
  const timer=fight?.refit?'整备':String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0')
  if(fight?.finishing)overlayText('胜利',47,28,15,mint)
  else{
   glyph(fight?(paused?'play':'pause'):'back',32,28,white,1.12)
   hit(6,3,54,50,()=>fight?pauseBattle():go('home'))
  }
  // Center the visible readouts on the screen. Only shift them when the
  // pause, speed or minimap controls actually encroach on the row.
  const right=mapPosition?topWidth-(fight?62:0):W-(fight?180:116)
  const zone=r.endless?'无尽':(r.zone+1)+'.'+(r.stage+1),cash=String(money(r))
  const waves=r.endless?(fight?.wave||0)+' / ∞':(fight?.wave||0)+' / '+(fight?.count||waveCount(r))
  const extra=!r.sandbox&&remaining&&!waiting&&cash.length<=6?'+'+income(r):''
  const headerKey=zone+'|'+cash+'|'+waves+'|'+timer+'|'+extra+'|'+waiting+'|'+right+'|'+r.sandbox
  ui.draw('header',headerKey,56,8,W-56,40,1,1,c=>{
   const size=21
   function width(label,px=size){
    if(digits.ready&&/^\d[\d :/.]*$/.test(label))return digitWidth(label,px)
    c.font=font(px-3,500)
    return c.measureText(label).width
   }
   c.save()
   const extraWidth=extra?6+width(extra,18):0
   const cashDigits=width(cash,r.sandbox?27:size)
   const iconSpace=26
   const zoneWidth=iconSpace+width(zone)
   const cashWidth=iconSpace+cashDigits+extraWidth
   const waveWidth=iconSpace+width(waves)
   const content=zoneWidth+cashWidth+waveWidth+iconSpace+width(timer)
   const gap=Math.max(14,Math.min(39,(right-64-content)/3))
   const group=content+3*gap,hudScale=Math.min(1,(right-64)/group)
   const center=fieldRect.width/2-fieldRect.x
   const left=Math.max(64,Math.min(center-group*hudScale/2,right-group*hudScale))
   c.translate(left,28);c.scale(hudScale,hudScale)
   function stat(key,x,value,color=white,accent=mint){
    drawGlyph(c,key,x+10,0,accent,.94)
    overlayText(value,x+iconSpace,0,value==='∞'?25:size-2,color,'left',c)
   }
   const coins=zoneWidth+gap,wave=coins+cashWidth+gap
   stat('zone',0,zone,white,waiting?gold:mint)
   stat('coin',coins,cash,'#ffdc79')
   if(extra)overlayText(extra,coins+iconSpace+cashDigits+6,0,16,mint,'left',c)
   stat('waves',wave,waves)
   stat('timer',wave+waveWidth+gap,timer,waiting?'#ffdc79':mint,waiting?gold:mint)
   c.restore()
  })
  if(!drawer&&!paused&&!ordersOpen&&!fight?.finishing){
   if(fight&&!fight.refit){
    const x=mapPosition?topWidth-30:W-149
    overlayText(fight.speed+'×',x,28,19,fight.speed===2?gold:white)
    hit(x-26,5,52,46,()=>{fight.speed=fight.speed===1?2:1})
    if(fight.hasPerks){
     glyph('augments',32,78,mint,1.2)
     hit(8,55,48,46,()=>{fight.reviewPerks=true;meter?.suspend();message='';view.camera?.stop()})
    }
    if(fight.streak>=3&&fight.streakUntil>fight.visualTime){
     const duration=(fight.streakUntil-fight.visualTime)/2.5
     glyph('streak',28,H-70,gold,.8)
     overlayText('×'+fight.streak,46,H-70,18,gold,'left')
     rect(20,H-57,60*duration,2,gold,1)
    }
   }
   const mapHit=radar&&mapHUD.draw(c,view,W,H,fieldRect,mapPosition)
   if(mapHit)hits.push(mapHit)
   const locateX=mapPosition?Math.min(W-24,mapPosition.right-48):W-45
   glyph('locate',locateX,H-103,mint,1.1)
   hit(locateX-24,H-127,48,48,()=>view.camera?.reset())
  }
  const health=r.hp/baseConfig.hp,tint=health<.25?'#ff967a':mint
  const barWidth=212
  const {occupied,limit}=stats
  ui.draw('footer',r.hp+'|'+occupied+'|'+limit,8,footerY-20,256,42,1,1,c=>{
   drawGlyph(c,'shield',29,footerY,tint,.88)
   overlayText(r.hp+' / '+baseConfig.hp,45,footerY,16,white,'left',c)
   drawGlyph(c,'group',161,footerY,mint,.8)
   overlayText(occupied+' / '+limit,178,footerY,16,occupied>=limit?gold:white,'left',c)
   rect(20,footerY+14,barWidth,4,'#172c38',2,c)
   rect(20,footerY+14,barWidth*health,3,tint,1,c)
   for(let i=1;i<5;i++)rect(20+i*barWidth/5,footerY+14,1.5,4,'#172c38',0,c)
  })
  if(!drawer&&!paused&&!ordersOpen&&moving<0)hit(147,footerY-21,110,42,()=>{
   const extra=r.endless?'  波次 +'+waveSlots(r):''
   toast('基础 '+baseSlots(r.zone)+'  建筑 +'+buildingSlots(r)+'  扩军 +'+battleSlots(r)+extra+'  上限 120')
  })
  if(fight){
   const boss=fight.boss
   const bossBelow=boss?.hp>0&&!drawer&&!message&&!fight.selected?.length&&view.screen?.(boss)?.[1]<H*.5
   if(boss&&boss.hp>0){
    const y=bossBelow?H-44:61
    // Keep the badge clear of the population readout on narrow phones.
    const x=bossBelow?Math.max(20+barWidth+40,W/2-150):W/2-150
    const life=boss.hp/boss.max
    const state=boss.charge?'蓄力 '+Math.ceil(boss.charge*100)+'%':repairing(fight,boss)?'维修中':Math.ceil(life*100)+'%'
    pict('boss',x-15,y+7,boss.finalBoss?29:21)
    overlayText((boss.finalBoss?'终局 · ':'')+boss.boss.name+'    '+boss.boss.phases[boss.stage]+'    '+state,x+150,y,15,gold)
    rect(x,y+12,300,7,'#291925',2)
    rect(x,y+12,300*life,7,boss.stage===2?'#ff4f32':'#ff9863',2)
    for(const n of [105,210])rect(x+n,y+12,2,7,'#391f23',0)
   }
   if(fight.smokeUntil>fight.time){
    signal(c,'smoke',82,77,mint)
    overlayText(Math.ceil(fight.smokeUntil-fight.time)+'s',98,77,14,mint,'left')
   }
   if(fight.finishing){
    drawer=null;detail=null
    return
   }
   if(!paused){
    if(fight.refit){prepareControls(r);return}
    interference(c,view,fight,W,H)
    if(drawer)tray(r)
    else{
     orderIcon('garrison',W-45,footerY,()=>openDrawer(2))
     if(waiting){
      button('提前迎战',W-147,mapPosition?mapPosition.bottom+8:110,128,43,()=>fight.ready(),true,14,'attack')
     }
     combatInput(bossBelow)
    }
   }
   if(meter&&!paused){
    const summary=meter.sample(Date.now())
    overlayText((summary||'采样中')+'   3D '+(view.resolution?.()||''),W/2,89,12,white)
   }
   if(paused){
    modal(416,268)
    button('新手教程',W/2-188,277,160,44,openGuide)
    if(p.sandbox)button(meter?'关闭性能监测':'开启性能监测',W/2+10,277,178,44,()=>{
     meter=meter?null:frameMeter()
    },!!meter,14)
    if(meter)text(meter.report(),W/2,198,13,mint)
    text('战斗暂停',W/2-127,158,21,gold,'center',true)
    button(p.music?'音乐 开':'音乐 关',W/2-57,136,112,46,switchMusic)
    button(audio.enabled?'音效 开':'音效 关',W/2+65,136,112,46,switchSound)
    button('继续战斗',W/2-185,218,172,53,pauseBattle,true,15,'confirm')
    button(r.endless?'结束并结算':'退出并重新整备',W/2+12,218,172,53,r.endless?finishEndless:()=>{music.stop();save();fight=null;paused=false;go('field');syncMusic()},false,15,'retreat')
   }
   return
  }
  prepareControls(r)
 }
 function draw(){
  ui.beginFrame(density)
  animating=false
  cardArea=null
  hits=[]
  api.showField?.(page==='field'||page==='home'&&!homeFailed)
  if(page!=='field'&&page!=='home')rect(-dx/scale,-dy/scale,w/scale,h/scale,ink,0)
  if(entry){
   try{deployment()}catch(error){
    console.warn('转场已跳过',error);finishEntry()
    if(page==='home')home()
    else field()
   }
  }else if(page==='home')home()
  else if(page==='credits')attribution(W,index,{topWidth,text,button,icon:pict,back:()=>go('home'),select:i=>index=i})
  else if(page==='intel')intelligencePage()
  else if(page==='rank')leaderboard()
  else if(page==='zones')zonesView()
  else if(page==='field')field()
  else list()
  if(!drawer)ui.release('cards')
  if(page!=='library')ui.release('archive')
  if(!fight||fight.refit){ui.release('overlay-sm');ui.release('overlay-md')}
  if(guide){
   hits=[];cardArea=null
   rect(-dx/scale,-dy/scale,w/scale,h/scale,'rgba(3,10,17,.78)',0)
   guide.draw(W,hits,press)
   return
  }
  if(message&&!drawer&&moveTo<0&&!ordersOpen&&Date.now()<alertTime){
   const y=moving>=0?107:fight?.selected?.length?H-112:H-33
   rect(W/2-169,y-22,338,43,'#071520')
   text(message,W/2,y,14,gold)
  }else if(!drawer?.closing)message=''
 }
 function tick(stamp){
  running=false
  if(hidden)return
  const now=Date.now()
  // Use display timestamps when available. Some mini-game RAF adapters omit them.
  const gap=stamp-previousStamp
  frameMs=gap>0&&gap<250?gap:undefined
  previousStamp=stamp
  if(fight&&!paused&&!fight.draft&&!fight.reviewPerks){
   const dt=(frameMs??(now-last))/1000
   last=now
   const refitting=fight.refit
   const boss=fight.boss
   if(!refitting)advanceBattle(fight,dt)
   if(boss!==fight.boss||refitting!==fight.refit)syncMusic()
   if(fight.draft||!refitting&&fight.refit){
    if(fight.refit)resetSelection()
    cancelPress();drawer=null;message='';detail=null
    view.camera?.stop();meter?.suspend()
   }
   if(fight.lost&&fight.r.endless)finishEndless()
   else if(fight.won||fight.lost){
    const win=fight.won,points=p.points
    const loot=Object.entries(fight.loot||{}).map(([id,n])=>materials[id]+' +'+n).join('  ')
    music.stop();audio.stop();audio.play(win?'victory':'defeat')
    account?.report(fight)
    const ended=fight
    if(win)settle(p,ended)
    save()
    if(win)account?.sync(p)
    else account?.saves.flush()
    fight=null;go('field');syncMusic()
    const reward=(loot?loot+'  ·  ':'')+'研究点 +'+(p.points-points)
    if(win&&!p.run)victory={battle:ended,reward}
    else toast(win?'第 '+p.run.stage+' 关已通过  ·  '+reward:'防守失败，已恢复战前布防')
   }
  }
  if(pc.active&&cameraReady()){
   const {right,forward,turn,zoom,active}=pc.axes()
   if(active&&view.camera.nudge?.(right,forward,turn,zoom,(frameMs??16.6)/1000))dirty=true
  }
  // Follow 60/90 Hz displays directly. On high-refresh displays divide
  // by two at rest, without the old 32 ms wall-clock rounding jitter.
  if(!entry&&page==='home'&&animating&&!guide&&frameMs<10&&now>=lastHome&&now-lastHome<11&&!message){
   invalidate();return
  }
  if(dirty||fight||message){dirty=false;draw()}
  if(guide){if(guide.animated)invalidate();return}
  if((fight&&!paused&&!fight.draft&&!fight.reviewPerks)||message||(pc.active&&cameraReady())||(page==='field'||page==='home'||page==='library'||page==='intel')&&animating)invalidate()
  else if(page==='intel'&&intel?.defeating)invalidate()
  else if(page==='intel'&&intel?.playing&&!previewTimer){
   previewTimer=setTimeout(()=>{previewTimer=null;if(page==='intel'&&intel.playing)invalidate()},42)
  }
 }
 function invalidate(){
  dirty=true
  if(!running&&!hidden){running=true;const token=generation;frame(stamp=>{if(token===generation)tick(stamp)})}
 }
 function point(t){
  return [((rotated?t.clientY:t.clientX)-dx)/scale,((rotated?h-t.clientX:t.clientY)-dy)/scale]
 }
 let grip=null
 function cancelPress(){
  if(grip){view?.camera?.stop();grip=null;invalidate()}
  if(press){
   if(press.id==='card-swipe'&&press.dragged){
    scrollTo(press.scroll,press.scroll.anchor,press.maxScroll,true)
    if(press.source&&press.source===drawer){
     const prevPage=pageFromScroll(press.scroll.pos,drawer.pages,press.maxScroll)
     positions.pages[drawer.slot]=drawer.page=prevPage
    }
   }
   press=null;invalidate()
  }
 }
 function positionLogin(){
  if(!login||hidden)return
  const {x,y,w:width,h:height}=loginRect
  const left=dx+x*scale,top=dy+y*scale
  login.place(rotated?
   {left:h-top-height*scale,top:left,width:height*scale,height:width*scale}:
   {left,top,width:width*scale,height:height*scale})
 }
 api.onWindowResize?.(()=>{
  cancelPress();pc.clear();ui.release();resize()
  if(drawer)drawer.scrollReady=false
  positionLogin();hits=[];invalidate()
 })
 function spacing(touches){
  const a=touches[0],b=touches[1]
  return Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))
 }
 // Native events can arrive several times per display frame. Keep only the
 // latest complete pair and flush the final sample before either finger lifts.
 function steer(touches,begin){
  const a=touches[0].identifier===grip.first?0:1
  const t=touches[a],s=touches[1-a]
  grip.x=(rotated?t.clientY:t.clientX)/scale
  grip.y=(rotated?h-t.clientX:t.clientY)/scale
  grip.u=(rotated?s.clientY:s.clientX)/scale
  grip.v=(rotated?h-s.clientX:s.clientY)/scale
  grip.time=Date.now()
  if(begin)view.camera.begin(grip.x,grip.y,grip.u,grip.v,grip.time)
  else grip.pending=true
  invalidate()
 }
 function flushGrip(){
  if(!grip.pending)return
  view.camera.move(grip.x,grip.y,grip.u,grip.v,grip.time)
  grip.pending=false
 }
 function cameraReady(){
  return !entry&&!guide&&page==='field'&&view?.camera&&!fight?.draft&&!fight?.reviewPerks&&!hidden&&!paused&&!drawer&&!ordersOpen&&!victory&&!fight?.finishing
 }
 function handleWheel(event,delta){
  if(hidden||login||entry||guide)return
  if(cardArea&&!grip&&!press){
   const [x,y]=point(event)
   if(x>=cardArea.left&&x<=cardArea.right&&y>=cardArea.top&&y<=cardArea.bottom){
    wheelScroll(cardArea.scroll,delta*(cardArea.axis==='x'?.85:1),cardArea.maxScroll)
    invalidate();return
   }
  }
  if(page==='intel'&&intel&&!grip&&!press){
   const [x,y]=point(event)
   const inspect=hits.find(a=>a.id==='inspect')
   if(inspect&&x>=inspect.x&&x<inspect.x+inspect.w&&y>=inspect.y&&y<inspect.y+inspect.h){
    intel.pinch(Math.exp(-Math.max(-300,Math.min(300,delta))*.0012))
    invalidate();return
   }
  }
  if(!cameraReady()||grip||press)return
  const [x,y]=point(event)
  view.camera.wheel(x+fieldRect.x,y+fieldRect.y,delta);invalidate()
 }
 function handleCancel(allowPageExit){
  if(hidden||login||entry)return
  if(guide){guide=null;p.tutorialSeen=true;save();invalidate();return}
  if(detail){detail=null;invalidate();return}
  if(fight?.reviewPerks){resumeAugments();invalidate();return}
  if(ordersOpen){ordersOpen=false;invalidate();return}
  if(drawer){closeTray();invalidate();return}
  if(moving>=0||removing){resetSelection();invalidate();return}
  if(fight?.selected?.length){fight.selected=[];invalidate();return}
  if(select!==-1){select=-1;invalidate();return}
  if(!allowPageExit)return
  if(page==='field'&&fight&&!fight.refit&&!fight.draft&&!fight.finishing&&!victory){pauseBattle();invalidate();return}
  if(page!=='home'&&page!=='field'){go('home')}
 }
 const pc=desktopBridge(api,{
  windowSize:()=>({w:rotated?h:w,h:rotated?w:h}),
  onWheel:handleWheel,
  onDragStart(touches){
   if(!cameraReady()||grip||press&&press.id!=='command'&&press.id!=='plot'&&press.id!=='minimap')return
   press=null
   grip={first:touches[0].identifier,live:true}
   steer(touches,true)
  },
  onDragMove(touches){
   if(grip?.live&&cameraReady())steer(touches,false)
  },
  onDragEnd(){
   if(!grip)return
   if(grip.live){flushGrip();view.camera.end(Date.now())}
   grip=null;invalidate()
  },
  onCancel:()=>handleCancel(false),
  onHoldStart(key){
   if(hidden||login||entry||guide)return
   if(drawer&&(key==='left'||key==='right')){
    turnTray(key==='right'?1:-1);invalidate();return
   }
   if(cameraReady()){audio.resume();invalidate()}
  },
  onKey(key){
   if(hidden||login||entry)return
   if(key==='escape'){handleCancel(true);return}
   if(guide)return
   if(key==='space'){
    if(page==='field'&&fight&&!fight.refit&&!fight.draft&&!fight.reviewPerks&&!fight.finishing&&!victory&&!drawer){
     pauseBattle();invalidate()
    }
    return
   }
   if(key==='1'||key==='2'){
    if(page==='field'&&fight&&!fight.refit&&!paused&&!fight.draft&&!fight.reviewPerks&&!fight.finishing){
     fight.speed=key==='2'?2:1;invalidate()
    }
    return
   }
   if(key==='r'||key==='h'||key==='home'){
    if(cameraReady()){view.camera.reset();invalidate()}
    return
   }
   if(key==='b'){
    if(page==='field'&&!paused&&!victory&&!ordersOpen&&!fight?.draft&&!fight?.reviewPerks&&!fight?.finishing){
     if(drawer)closeTray()
     else{resetSelection();openDrawer(2)}
     invalidate()
    }
   }
  }
 })
 api.onCameraWheel?.(handleWheel)
 api.onBlur?.(()=>pc.clear())
 api.onTouchStart(e=>{
  if(hidden)return
  if(grip){
   if(grip.live){view.camera.stop();grip.live=false}
   return
  }
  if(e.touches.length===2&&cameraReady()&&(!press||press.id==='command'||press.id==='plot'||press.id==='minimap')){
   press=null
   grip={first:e.touches[0].identifier,live:true}
   steer(e.touches,true);return
  }
  if(press?.id==='inspect'&&e.touches.length===2){press.distance=spacing(e.touches);return}
  if(e.touches.length>1)return
  const t=e.touches[0]
  if(t)pc.trackTouch(t)
  if(press||!t||hidden||!guide&&dirty&&!fight&&!message&&!animating&&!(page==='intel'&&intel?.playing))return
  const [x,y]=point(t)
  const btn=hits.find(a=>x>=a.x&&x<a.x+a.w&&y>=a.y&&y<a.y+a.h)
  if(login&&btn&&btn.action!==switchSound&&btn.action!==switchMusic){
   if(login.ready&&!login.status){
    login.status='请先点击左侧的微信登录'
    menu.reset();invalidate()
   }
   return
  }
  audio.resume()
  if(nativeCanvas&&btn?.action!==switchMusic)syncMusic()
  // Delay card actions until release, including the confirm row and card gaps.
  if(cardArea&&api.onTouchEnd&&y>=cardArea.top&&y<=cardArea.bottom&&x>=cardArea.left&&x<=cardArea.right){
   const wasCoasting=Math.abs(cardArea.scroll.vel)>80
   cardArea.scroll.vel=0;cardArea.scroll.target=null
   press={id:'card-swipe',axis:cardArea.axis,scroll:cardArea.scroll,maxScroll:cardArea.maxScroll,
    source:cardArea.source,page,pointer:t.identifier,startX:x,startY:y,btn:wasCoasting?null:btn,inside:true,dragged:false}
   if(!wasCoasting&&btn?.id&&!btn.disabled)invalidate()
   return
  }
  if(!btn)return
  if(btn.disabled){audio.play('deny');return}
  if(btn.id==='command'||btn.id==='plot')view?.camera?.stop()
  if(btn.id!=='command'&&btn.id!=='plot'&&btn.id!=='inspect'&&btn.action!==switchSound)audio.play('tap')
  if(btn.id&&api.onTouchEnd){
   press={...btn,pointer:t.identifier,inside:true}
   if(btn.id==='plot'||btn.id==='minimap'){press.start=x;press.top=y}
   if(btn.id==='minimap')mapHUD.grab(view.camera,press)
   if(btn.id==='inspect')press.start=x
   if(btn.id==='command'||btn.id==='practice')press.path=[{x,y}]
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
  if(grip){
   if(grip.live&&e.touches.length===2&&cameraReady())steer(e.touches,false)
   return
  }
  if(press?.id==='inspect'&&press.distance&&e.touches?.length===2){
   const d=spacing(e.touches)
   intel.pinch(d/press.distance);press.distance=d;invalidate();return
  }
  const t=tracked(e)
  if(!t)return
  if(press.id==='card-swipe'){
   const [x,y]=point(t),dx=x-press.startX,dy=y-press.startY
   if(!press.dragged){
    if(Math.hypot(dx,dy)>8){
     press.dragged=true
     startDrag(press.scroll,press.axis==='y'?press.startY:press.startX)
    }else{
     const inside=!!press.btn&&armorHit(press.btn,x,y)
     if(inside!==press.inside){press.inside=inside;invalidate()}
     return
    }
   }
   moveDrag(press.scroll,press.axis==='y'?dy:dx,press.axis==='y'?y:x,press.maxScroll)
   invalidate();return
  }
  if(press.id==='inspect'){
   const x=point(t)[0]
   intel.rotate(x-press.start);press.start=x;invalidate();return
  }
  if(press.id==='minimap'){
   if(cameraReady()&&mapHUD.drag(view.camera,press,...point(t)))invalidate()
   return
  }
  if(press.id==='plot'){
   const [x,y]=point(t)
   if(Math.hypot(x-press.start,y-press.top)>9)press.dragged=true
   return
  }
  if(press.id==='command'||press.id==='practice'){
   const [x,y]=point(t),path=press.path,prev=path[path.length-1]
   if(Math.hypot(prev.x-x,prev.y-y)>4&&path.length<256)path.push({x,y})
   invalidate();return
  }
  if(press.id==='quantity'){slide(t);invalidate();return}
  const inside=armorHit(press,...point(t))
  if(press.inside!==inside){press.inside=inside;invalidate()}
 })
 api.onTouchEnd?.(e=>{
  // On touch browsers, media playback becomes eligible on release.
  if(!nativeCanvas)syncMusic()
  // Quarantine the remaining finger so lifting it cannot issue an order.
  if(grip){
   if(grip.live){flushGrip();view.camera.end(Date.now())}
   grip.live=false
   if(!e.touches?.length)grip=null
   invalidate();return
  }
  if(press?.id==='inspect'&&press.distance){cancelPress();return}
  const t=tracked(e)
  if(!t)return
  if(press.id==='card-swipe'){
   const {source,page:origin,startX,startY,dragged,btn,scroll,maxScroll,axis}=press
   press=null
   const [x,y]=point(t),dx=x-startX,dy=y-startY
   const primary=axis==='y'?dy:dx,cross=axis==='y'?dx:dy
   if(dragged){
    moveDrag(scroll,primary,axis==='y'?y:x,maxScroll)
    endDrag(scroll,maxScroll)
    if(drawer&&drawer===source&&Math.abs(primary)>=48)drawer.choice=null
   }else if(page===origin&&drawer===source&&Math.abs(primary)>=24&&Math.abs(primary)>Math.abs(cross)*1.2){
    if(drawer)turnTray(primary<0?1:-1)
    else scrollTo(scroll,scroll.pos-Math.sign(primary)*260,maxScroll)
   }else if(page===origin&&drawer===source&&Math.hypot(dx,dy)<=9&&btn&&armorHit(btn,x,y)){
    audio.play('tap');btn.action(x,y)
   }
   invalidate();return
  }
  const btn=hits.find(a=>a.id===press.id)
  if(press.id==='inspect'){
   intel.rotate(point(t)[0]-press.start);press=null;invalidate();return
  }
  if(press.id==='minimap'){
   const [x,y]=point(t)
   if(btn&&cameraReady()&&!mapHUD.drag(view.camera,press,x,y)&&armorHit(btn,x,y))mapHUD.jump(view.camera,x,y)
   press=null
  }else if(press.id==='plot'){
   const [x,y]=point(t)
   if(btn&&!press.dragged&&armorHit(btn,x,y)&&Math.hypot(x-press.start,y-press.top)<=9){
    btn.action(x,y)
   }
   press=null
  }else if(press.id==='practice'){
   if(btn&&armorHit(btn,...point(t)))btn.action(press.path)
   press=null
  }else if(press.id==='command'){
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
 api.onTouchCancel?.(()=>{pc.clear();cancelPress()})
 api.onMemoryWarning?.(ui.suspend)
 api.onHide(()=>{
  pc.clear()
  ui.release()
  login?.hide()
  if(page==='rank')account?.close()
  meter?.suspend();music.pause();audio.hide();hidden=true;cancelPress()
  if(fight){paused=!fight.finishing&&!fight.draft&&!fight.reviewPerks;drawer=null;detail=null}
  save();account?.saves.flush()
 })
 api.onShow(()=>{
  ui.resume()
  if(page==='rank'&&hidden)account?.open(account.mode,p,invalidate)
  else if(hidden)account?.resume(p)
  view?.invalidate?.();audio.show();hidden=false
  if(nativeCanvas)audio.resume()
  syncMusic()
  positionLogin()
  generation++;previousStamp=undefined;last=Date.now();running=false;invalidate()
 })
 api.onAudioInterruptionEnd?.(()=>{
  if(hidden)return
  audio.show();audio.resume();syncMusic()
 })
 if(startup?.authenticate){
  const refresh=()=>{homeData=null;menu.reset();invalidate()}
  login=startup.authenticate(api,session=>{
   let notice
   session.saves.restore(reason=>{if(account===session)toast(reason);else notice=reason})
   const loaded=loadProfile(api,fresh,session)
   loaded.music=p.music===false?false:(loaded.music??loaded.sound!==false)
   if(p.sound!==undefined)loaded.sound=p.sound
   try{configure(session.tuning)}catch{configure();notice="运营配置与当前版本不兼容，使用默认数值"}
   const changed=prepareProfile(loaded)
   // Only unlock the menu after the restored data can initialize a campaign.
   p=loaded
   account=session
   login=null
   player=session.homeProfile(()=>{menu.reset();if(page==='home')invalidate()})
   saveKey=profileKey(session)
   if(audio.enabled!==(p.sound!==false))audio.toggle()
   if(changed)save()
   session.resume(p)
   hits=[];message=''
   if(p.run?.land.some(t=>t?.name))showcase=null
   syncMusic();refresh()
   if(notice)toast(notice)
  },refresh)
  positionLogin()
 }
 if(startup){
  // Paint the first home frame synchronously on handoff so WeChat/Web never swaps a blank buffer.
  dirty=false;draw()
  if(nativeCanvas&&!login){audio.resume();syncMusic()}
 }
 invalidate()
}
