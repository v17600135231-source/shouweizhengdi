import test from 'node:test'
import assert from 'node:assert/strict'
import {boot} from '../mini/game.js'
import {saveKey} from '../mini/testing.js'

function harness(t,seed,view={},device={}){
 let now=1000
 t.mock.method(Date,'now',()=>now)
 const noop=()=>{},frames=[],events={},labels=[]
 const ctx=new Proxy({...device.context,measureText:s=>({width:s.length*12}),fillText(s,x,y){labels.push(s);device.onText?.(s,y,this.fillStyle)},createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
 const store=new Map()
 if(seed)store.set(saveKey,JSON.stringify(seed))
 const api={createLayer:device.createLayer,createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),
  getWindowInfo:()=>({windowWidth:840,windowHeight:420,pixelRatio:1,...device.window}),
  getMenuButtonBoundingClientRect:()=>device.menu,setViewport:device.setViewport,mountField:device.mountField,
  getStorageSync:k=>store.get(k),setStorageSync:(k,v)=>store.set(k,v),
  onCameraWheel:f=>events.wheel=f,onHide:f=>events.hide=f,onShow:f=>events.show=f}
 for(const name of ['Start','Move','End','Cancel'])api['onTouch'+name]=f=>events[name]=f
 boot(api,f=>frames.push(f),()=>({draw:()=>false,pick:()=>0,screen:()=>[350,205],anchor:()=>[350,205],...view}))
 const flush=()=>{
  if(!frames.length)return
  now+=device.step??300;labels.length=0
  // Callbacks already queued share this display frame. Nested requests wait for the next.
  for(const callback of frames.splice(0))callback()
 }
 const touch=(name,x,y=295)=>{
  const touches=[{clientX:x,clientY:y,identifier:1}]
  events[name]({touches,changedTouches:touches});flush()
 }
 const tap=(x,y)=>{touch('Start',x,y);touch('End',x,y)}
 return {flush,touch,tap,labels,store,events}
}

test('quantity drag previews, cancels and commits separately by category',t=>{
 const {flush,touch,tap,labels,store}=harness(t)
 const batch=()=>JSON.parse(store.get(saveKey)).batch
 flush();touch('Start',632,170);tap(696,84)
 tap(660,386)
 touch('Start',560);touch('Move',655)
 assert.ok(labels.includes('×10'))
 touch('Cancel')
 assert.ok(labels.includes('×1'))
 touch('Start',560);touch('Move',623);touch('End',623)
 assert.equal(batch()[2],5)
 tap(155,295)
 assert.ok(labels.includes('×1'))
 tap(596,295)
 assert.deepEqual(batch(),{2:5,3:3})
 touch('Start',560);touch('Move',460);touch('End',460)
 assert.deepEqual(batch(),{2:5,3:1})
})

test('zone nodes expose stages, and deployment charges only on the inline confirm button',async t=>{
 const {testMode}=await import('../mini/testing.js')
 if(!testMode)return t.skip('selecting arbitrary stages requires test mode')
 const {flush,tap,labels,store}=harness(t)
 const run=()=>JSON.parse(store.get(saveKey)).run
 flush();tap(632,110);tap(537,28);tap(254,138)
 assert.ok(labels.includes('联合基地'))
 assert.equal(store.size,0)
 tap(761,381)
 assert.equal(run().zone,11);assert.equal(run().stage,4)
 tap(350,205);tap(350,164);tap(350,205)
 assert.ok(labels.includes('Lv.5'))
 tap(218,312)
 assert.ok(labels.includes('确认建造'))
 assert.equal(run().land[0].name,'')
 tap(166,300)
 assert.ok(!labels.includes('确认建造'))
 tap(218,312);tap(218,385)
 assert.equal(run().land[0].name,'兵工厂')
 tap(660,386);tap(70,332)
 assert.ok(labels.includes('确认部署'))
 assert.equal(run().army.length,0)
 tap(158,295)
 assert.ok(!labels.includes('确认部署'))
 tap(70,332);tap(70,387)
 assert.deepEqual(run().army,['武装吉普'])
})

function playFrame(labels,tap,flush){
 if(labels.includes('战场强化')||labels.includes('首领战利品'))tap(420,215)
 else flush()
}

test('backgrounding during the last death animation resumes settlement exactly once',async t=>{
 const {fresh,byName}=await import('../mini/library.js')
 const {enter,deploy,acquire}=await import('../mini/campaign.js')
 const p=fresh()
 enter(p,0)
 p.run.cash+=300
 acquire(p.run,0);deploy(p.run,byName['兵工厂'],0)
 acquire(p.run,1);deploy(p.run,byName['哨戒炮'],1)
 const {events,labels,flush,tap,store}=harness(t,p)
 flush();tap(632,170);tap(770,386)
 for(let i=0;i<4500&&!labels.includes('胜利');i++)playFrame(labels,tap,flush)
 assert.ok(labels.includes('胜利'))
 events.hide();events.show()
 for(let i=0;i<50;i++)playFrame(labels,tap,flush)
 const saved=JSON.parse(store.get(saveKey))
 assert.equal(saved.run.stage,1)
 assert.equal(saved.points,40)
})

test('chapter navigation jumps directly to zone 150 without writing before launch',async t=>{
 const {testMode}=await import('../mini/testing.js')
 if(!testMode)return t.skip('arbitrary stages require test mode')
 const {tap,flush,labels,store}=harness(t)
 flush();tap(632,110);tap(420,30)
 assert.ok(labels.includes('章节导航'))
 tap(610,330);tap(88,257)
 assert.ok(labels.includes('终界核心'))
 assert.equal(store.size,0)
 tap(761,381)
 const r=JSON.parse(store.get(saveKey)).run
 assert.deepEqual([r.zone,r.stage,r.mission.stages[4].count],[149,4,28])
})

test('zone victory stays on the field until the player starts the next zone',async t=>{
 const {fresh}=await import('../mini/library.js')
 const {enter}=await import('../mini/campaign.js')
 const p=fresh()
 enter(p,0)
 p.run.stage=4
 // Keep this navigation fixture deterministic and defend the fleet's airport.
 p.run.perkSeed=1
 p.run.land[1]={name:'哨戒炮',level:5}
 p.run.land[5]={name:'哨戒炮',level:5}
 p.run.army=Array(10).fill('战斗机')
 p.run.land[0]={name:'机场',level:1}
 const {flush,tap,labels,store,events}=harness(t,p)
 flush();tap(632,170);tap(770,386)
 for(let i=0;i<10000&&!labels.includes('下一战区');i++)playFrame(labels,tap,flush)
 assert.ok(labels.includes('下一战区'),labels.join(' '))
 assert.equal(JSON.parse(store.get(saveKey)).run,null)
 events.hide();events.show();flush();flush()
 assert.ok(labels.includes('战区地图'),labels.join(' '))
 tap(610,365)
 const next=JSON.parse(store.get(saveKey)).run
 assert.deepEqual([next.zone,next.stage],[1,0])
})

test('second contact supersedes a pending plot tap and lifting the last finger does not build',t=>{
 const calls=[]
 const camera={stop(){},begin(...args){calls.push(['begin',...args.slice(0,4)])},
  move(...args){calls.push(['move',...args.slice(0,4)])},end(){calls.push(['end'])}}
 const {flush,tap,events}=harness(t,null,{camera,pick(){calls.push(['plot']);return 0}})
 flush();tap(632,170);tap(696,84)
 const finger=(x,id)=>({clientX:x,clientY:190,identifier:id})
 const a=finger(320,1),b=finger(490,2)
 events.Start({touches:[a]});flush()
 events.Start({touches:[a,b]});flush()
 events.Move({touches:[finger(498,2),finger(328,1)]})
 events.Move({touches:[finger(530,2),finger(360,1)]});flush()
 events.End({touches:[a],changedTouches:[b]});flush()
 events.Move({touches:[a],changedTouches:[a]});flush()
 events.End({touches:[],changedTouches:[a]});flush()
 assert.deepEqual(calls,[['begin',320,190,490,190],['move',360,190,530,190],['end']])
 tap(320,190)
 assert.deepEqual(calls.at(-1),['plot'])
})

test('draft survives backgrounding and the owned view closes without triggering another pick',async t=>{
 const {fresh,byName}=await import('../mini/library.js')
 const {enter,deploy,acquire}=await import('../mini/campaign.js')
 const p=fresh()
 enter(p,0)
 p.run.perkSeed=25
 acquire(p.run,0);deploy(p.run,byName['兵工厂'],0)
 const {events,labels,flush,tap}=harness(t,p)
 flush();tap(632,170);tap(770,386)
 for(let i=0;i<2000&&!labels.includes('战场强化');i++)flush()
 assert.ok(labels.includes('燃烧弹'))
 events.hide();events.show();flush()
 assert.ok(labels.includes('燃烧弹'))
 tap(170,210);tap(32,78)
 assert.ok(labels.includes('本战区强化'))
 assert.ok(labels.includes('Lv.1'))
 tap(420,210)
 assert.ok(!labels.includes('本战区强化'))
})

test('construction and troop trays cover the full canvas while cards avoid system insets',async t=>{
 const {fresh}=await import('../mini/library.js')
 const {enter,acquire}=await import('../mini/campaign.js')
 const p=fresh()
 enter(p,0);acquire(p.run,0)
 let viewport
 const fills=[],edges=[]
 const {flush,tap,labels}=harness(t,p,{},{
  setViewport:v=>viewport=v,
  window:{windowWidth:980,windowHeight:460,safeArea:{left:40,right:940,top:10,bottom:430}},
  menu:{left:886,right:970,bottom:42,height:32},
  context:{
   fillRect(...args){if(String(this.fillStyle).startsWith('rgba(4,14,22,'))fills.push(args)},
   arcTo(...args){if(args[4]===15)edges.push(args)}
  }
 })
 flush();tap(740,177)
 for(const [x,y,top] of [[350,205,221],[760,396,268]]){
  fills.length=edges.length=0
  tap(x,y);flush()
  const {x:left,y:up,width,height}=viewport,k=height/420
  const [a,b,w,h]=fills.at(-1)
  assert.deepEqual([a,b,w,h].map(v=>Math.round(v*k)),[-left,-up,980,460])
  assert.ok(edges.some(([x,y,,bottom])=>Math.round(left+x*k)===980&&y===top&&up+bottom*k>=460))
  assert.ok(edges.some(([x,y])=>Math.round(left+x*k)===0&&up+y*k>=460))
  assert.ok(left+15*k>=40&&left+width-15*k<=940)
  assert.ok(up+height-8*k<=430&&up+height>420)
  tap(908,top+35)
  assert.ok(labels.includes('开始第 1 关'))
  assert.ok(!labels.includes('×'))
 }
})

test('swiping build cards scrolls smoothly both ways without confirming a purchase',async t=>{
 const {fresh}=await import('../mini/library.js')
 const {enter,acquire}=await import('../mini/campaign.js')
 const p=fresh()
 p.sandbox=true;enter(p,0);acquire(p.run,0)
 const {tap,touch,flush,labels,store}=harness(t,p,{},{step:16})
 flush();tap(632,170);tap(350,205)
 for(let i=0;i<18;i++)flush()
 const page=()=>labels.findLast(s=>/^\d+ \/ \d+$/.test(s)&&!s.startsWith('0 '))
 const first=page()
 assert.match(first,/^1 \/ /)
 tap(218,312)
 assert.ok(labels.includes('确认建造'))
 touch('Start',520,385);touch('Move',340,380);touch('End',260,380)
 for(let i=0;i<25;i++)flush()
 assert.match(page(),/^2 \/ /)
 assert.equal(JSON.parse(store.get(saveKey)).run.land[0].name,'')
 touch('Start',230,312);touch('Move',680,312);touch('Cancel',680,312)
 assert.match(page(),/^2 \/ /)
 touch('Start',230,312);touch('End',400,312)
 for(let i=0;i<25;i++)flush()
 assert.equal(page(),first)
 assert.ok(!labels.includes('确认建造'))
})

test('base archive scrolls vertically without opening details and retains taps',t=>{
 const {flush,tap,touch,labels}=harness(t,null,{},{step:16})
 flush();tap(632,284)
 assert.ok(labels.includes('矿场'))
 touch('Start',350,360);touch('Move',350,120);touch('End',350,80)
 for(let i=0;i<25;i++)flush()
 assert.ok(!labels.includes('矿场'))
 touch('Start',350,80);touch('Move',350,320);touch('End',350,390)
 for(let i=0;i<25;i++)flush()
 assert.ok(labels.includes('矿场'))
 tap(350,125)
 assert.ok(labels.includes('返回图鉴')||labels.some(s=>s.includes('升级图纸')))
})

test('confirming a building fades the shade without accepting a second tap',async t=>{
 const {fresh}=await import('../mini/library.js')
 const {enter,acquire}=await import('../mini/campaign.js')
 const p=fresh()
 p.sandbox=true;enter(p,0);acquire(p.run,0)
 const shades=[]
 const {flush,tap,labels,store}=harness(t,p,{},{
  step:20,context:{fillRect(){
   const match=/^rgba\(4,14,22,([\d.]+)\)$/.exec(this.fillStyle)
   if(match)shades.push(Number(match[1]))
  }}
 })
 flush();tap(632,170);tap(350,205)
 for(let i=0;i<14;i++)flush()
 tap(70,312)
 assert.equal(shades.at(-1),.36)
 shades.length=0
 tap(70,385)
 assert.ok(JSON.parse(store.get(saveKey)).run.land[0].name)
 tap(770,386)
 for(let i=0;i<12;i++)flush()
 assert.ok(shades.length>=8&&shades.at(-1)<.03)
 assert.ok(shades.every((v,i)=>!i||v<=shades[i-1]))
 assert.ok(labels.includes('开始第 1 关'))
 assert.ok(!labels.includes('确认建造'))
})

test('tutorial exercises teach building, group orders, technology and deployment without spending',t=>{
 const {flush,tap,touch,labels,store}=harness(t)
 const saved=()=>JSON.parse(store.get(saveKey))
 const next=()=>tap(666,340)
 flush();tap(632,170)
 const initial=saved().run
 assert.ok(labels.includes('解锁与建造'))
 tap(770,386)
 assert.ok(labels.includes('点地块'))
 for(const y of [201,177,201,173,238])tap(264,y)
 assert.ok(labels.includes('矿场已建成，每秒增加 5 金'))
 next();assert.ok(labels.includes('开局布防'))
 next();assert.ok(labels.includes('移动视角'))
 next();assert.ok(labels.includes('自动作战与增援'))
 next();assert.ok(labels.includes('研发与搭配'))
 tap(264,272);assert.ok(labels.includes('悬浮侦察车'))
 tap(364,272);assert.ok(labels.includes('雷达站'))
 next();tap(181,252);tap(264,238)
 assert.ok(labels.includes('增援已到达  ·  点击人口查看扩军加成'))
 next()
 assert.ok(saved().tutorialSeen)
 assert.deepEqual(saved().run,initial)
 tap(32,28);tap(49,168)
 assert.ok(labels.includes('解锁与建造'))
 tap(697,84);tap(632,170)
 assert.ok(!labels.includes('解锁与建造'))
 tap(770,386);tap(32,28);tap(301,299)
 assert.ok(labels.includes('解锁与建造'))
 tap(697,84)
 assert.ok(labels.includes('继续战斗'))
})

test('home grid opens endless preparation and both local leaderboard tabs',t=>{
 const {flush,tap,labels}=harness(t)
 flush()
 for(const title of ['关卡','无尽模式','基地','排行榜','鸣谢','音乐','音效'])assert.ok(labels.includes(title))
 tap(730,167)
 assert.ok(labels.includes('无尽'))
 tap(30,28)
 tap(740,316)
 assert.ok(labels.includes('暂无通关记录'))
 tap(326,31)
 assert.ok(labels.includes('暂无无尽成绩'))
})

test('home audio controls stay left of the system capsule and research points open below',t=>{
 const {flush,tap,labels,store}=harness(t,null,{},{
  menu:{left:740,right:830,bottom:44,height:32}
 })
 flush()
 tap(685,30)
 assert.equal(JSON.parse(store.get(saveKey)).music,false)
 tap(603,30)
 assert.equal(JSON.parse(store.get(saveKey)).sound,false)
 tap(206,386)
 assert.ok(labels.some(s=>s.includes('用于升级基地图纸')))
})

test('batch window reaches 20 and 30 without changing vehicle quantity',t=>{
 const {flush,touch,tap,labels,store}=harness(t)
 flush();tap(632,170);tap(696,84);tap(660,386)
 touch('Start',560);touch('Move',688)
 assert.ok(labels.includes('×20'))
 touch('Move',720);touch('End',720)
 assert.deepEqual(JSON.parse(store.get(saveKey)).batch,{2:30,3:1})
})

test('plot and reinforcement drawers remember independent tabs and pages, including aircraft',async t=>{
 const {fresh}=await import('../mini/library.js')
 const {enter,acquire}=await import('../mini/campaign.js')
 const p=fresh();p.sandbox=true;enter(p,0);acquire(p.run,0)
 const {tap,flush,labels,store}=harness(t,p)
 const plot=()=>{tap(350,205);flush()}
 const recruit=()=>{tap(660,386);flush()}
 const next=y=>{tap(750,y);flush()}
 flush();tap(632,170)
 plot()
 assert.ok(labels.includes('建筑库')&&!labels.includes('兵种库'))
 next(254)
 tap(150,254);next(254);next(254)
 tap(805,254)
 recruit()
 assert.ok(labels.includes('兵种库')&&!labels.includes('建筑库'))
 next(295)
 tap(150,295);next(295);tap(322,295);next(295);next(295)
 tap(805,295)
 plot()
 assert.ok(labels.includes('3 / 5')&&!labels.includes('航空'))
 tap(54,254)
 assert.ok(labels.some(s=>s.startsWith('2 / ')))
 tap(805,254)
 recruit()
 assert.ok(labels.includes('3 / 3')&&!labels.includes('防御库'))
 tap(250,295)
 assert.ok(labels.includes('2 / 5'))
 tap(50,295)
 assert.ok(labels.includes('2 / 6'))
 tap(805,295)
 assert.deepEqual(JSON.parse(store.get(saveKey)).trayPositions.pages,[1,2,1,1,2])
})

test('confirming deployment keeps the expanded card, vehicle controls and shade in place',async t=>{
 const {fresh}=await import('../mini/library.js')
 const p=fresh();p.sandbox=true;p.tutorialSeen=true
 const shades=[]
 const {tap,flush,touch,labels,store}=harness(t,p,{},{
  context:{fillRect(){
   if(String(this.fillStyle).startsWith('rgba(4,14,22,'))shades.push(this.fillStyle)
  }}
 })
 flush();tap(632,170);tap(696,84);tap(660,386);flush()
 tap(150,295);tap(70,332)
 shades.length=0
 touch('Start',70,389);touch('Move',73,388);touch('End',73,388)
 for(let i=0;i<6;i++){
  assert.ok(labels.includes('确认部署')&&labels.includes('战车')&&labels.includes('航空'))
  flush()
 }
 assert.ok(shades.length>=5&&shades.every(s=>s==='rgba(4,14,22,0.36)'))
 assert.deepEqual(JSON.parse(store.get(saveKey)).run.army,['武装吉普'])
 tap(70,389)
 assert.deepEqual(JSON.parse(store.get(saveKey)).run.army,['武装吉普','武装吉普'])
})

test('a saved reinforcement page survives relaunch and repeated battle deployments',async t=>{
 const {fresh}=await import('../mini/library.js')
 const {enter}=await import('../mini/campaign.js')
 const p=fresh();p.sandbox=true;p.tutorialSeen=true;enter(p,0)
 p.trayPositions={tabs:[1,2],pages:[0,1,1,0,0],air:false,marked:[]}
 const {tap,flush,labels,store}=harness(t,JSON.parse(JSON.stringify(p)))
 flush();tap(632,170);tap(770,386)
 tap(795,386);flush()
 assert.ok(labels.includes('2 / 6')&&labels.includes('侦察兵'))
 assert.ok(!labels.includes('建筑库')&&!labels.includes('防御库'))
 tap(70,332)
 for(const n of [1,2]){
  tap(70,389)
  assert.ok(labels.includes('确认部署')&&labels.includes('2 / 6'))
  assert.ok(labels.includes('侦察兵 +1'))
  tap(805,295);flush()
  assert.ok(labels.includes(n+' / 28'),labels.join(' '))
  tap(795,386);flush()
  assert.ok(labels.includes('侦察兵')&&!labels.includes('确认部署'))
  tap(70,332)
 }
 assert.equal(JSON.parse(store.get(saveKey)).run.army.length,0)
})

test('endless HUD switches from boss draft to construction and resumes on demand',async t=>{
 const {fresh}=await import('../mini/library.js')
 const p=fresh();p.tutorialSeen=true;p.sandbox=true
 let active
 const {tap,flush,labels}=harness(t,p,{draw(c,w,h,r,fight){
  if(fight){
   active=fight
   for(const e of fight.enemies)fight.ops.hit(e,1e6)
   if(!fight.refit&&fight.intermission)fight.ready()
  }
  return false
 }})
 flush();tap(730,167);tap(770,386)
 for(let i=0;i<1600&&!labels.includes('继续迎战');i++){
  if(active?.draft)tap(170,210)
  else flush()
 }
 assert.ok(active.refit&&labels.includes('整备')&&labels.includes('继续迎战'))
 assert.ok(!labels.includes('提前迎战'))
 tap(350,205);tap(350,164);tap(350,205);flush()
 assert.ok(labels.includes('建筑库'))
 tap(70,290);tap(70,389);flush()
 assert.equal(active.r.land[0].name,'矿场')
 tap(770,386)
 assert.ok(active.r.inBattle&&!active.refit&&active.wave===6)
 assert.equal(active.targets[1].item.name,'矿场')
})

test('home ignores drag, pinch and wheel and deployment can be skipped',t=>{
 const poses=[]
 const {events,flush,tap,labels,store}=harness(t,null,{supportsHome:true,draw(...args){
   const cinema=args[10]
   if(cinema?.base)poses.push([cinema.angle,cinema.distance])
   return false
  }})
 flush()
 const finger=(clientX,identifier=1)=>({clientX,clientY:230,identifier})
 events.Start({touches:[finger(210)]})
 events.Move({touches:[finger(275)]});flush()
 assert.ok(poses.at(-1)[0]>poses[0][0])
 events.Start({touches:[finger(275),finger(335,2)]})
 events.Move({touches:[finger(225),finger(375,2)]});flush()

 events.End({touches:[],changedTouches:[finger(225)]})
 events.wheel(finger(225),-400);flush()
 for(const [i,[angle,distance]] of poses.entries()){
  assert.equal(distance,poses[0][1])
  assert.ok(angle>=poses[0][0]&&angle-poses[0][0]<=i*.00451)
 }
 assert.equal(store.size,0)
 tap(632,170)
 assert.ok(labels.includes('点击跳过'))
 tap(765,390)
 assert.ok(labels.includes('解锁与建造'))
 const run=JSON.parse(store.get(saveKey)).run
 assert.deepEqual(run.army,[])
 assert.equal(run.land.filter(Boolean).length,0)
})

for(const web of [false,true])for(const rotated of [false,true]){
 test('home shade reaches the physical bottom with asymmetric insets, web='+web+' rotated='+rotated,t=>{
  let viewport,shade,size
  const window=rotated?
   {windowWidth:460,windowHeight:980,safeArea:{left:34,right:456,top:40,bottom:940}}:
   {windowWidth:980,windowHeight:460,safeArea:{left:40,right:940,top:4,bottom:426}}
  const {flush}=harness(t,null,{supportsHome:true,draw(c,w,h){size=[w,h]}},{
   window,mountField:web?()=>{}:undefined,setViewport:v=>viewport=v,
   context:{fillRect(x,y,w,h){if(y===300&&x<0)shade=[x,y,w,h]}}
  })
  flush()
  const [x,y,w,h]=shade
  const scale=460/size[1]
  assert.equal(Math.round(w*scale),980)
  assert.equal(Math.round((y+h)*scale+4),460)
  if(web)assert.deepEqual(viewport,{x:rotated?460:0,y:0,width:980,height:460,rotated})
 })
}

test('cached troop cards reuse their artwork while quantity and inline actions stay live',t=>{
 const painted=[],noop=()=>{}
 const createLayer=()=>{
  const ctx=new Proxy({fillText:s=>painted.push(s),measureText:s=>({width:s.length*12}),
   createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]??noop})
  return {getContext:()=>ctx}
 }
 const {flush,touch,tap,labels}=harness(t,null,{}, {createLayer})
 flush();touch('Start',632,170);tap(696,84);tap(660,386)
 assert.ok(painted.includes('步枪兵'))
 painted.length=0
 touch('Start',560)
 assert.ok(!painted.includes('步枪兵'))
 touch('Move',623)
 assert.ok(painted.some(s=>s.includes('×5')&&s.includes('325')))
 touch('End',623)
 tap(70,332)
 assert.ok(labels.includes('确认部署'))
})

test('multipage tray gives immediate press feedback, cancels on drag and only deploys on release',async t=>{
 const {fresh}=await import('../mini/library.js')
 const p=fresh();p.sandbox=true;p.tutorialSeen=true
 let row,run
 const {flush,touch,tap}=harness(t,p,{draw(c,w,h,r){run=r;return false}},{
  onText(label,y,color){if(label==='确认部署')row={y,color}}
 })
 flush();tap(632,170);tap(696,84);tap(660,386);tap(70,332)
 const resting=row
 assert.ok(resting)
 touch('Start',70,389)
 assert.equal(row.y,resting.y+1)
 assert.notEqual(row.color,resting.color)
 assert.equal(run.army.length,0)
 touch('Move',86,389)
 assert.deepEqual(row,resting)
 touch('End',86,389)
 assert.equal(run.army.length,0)
 touch('Start',70,389);touch('End',70,389)
 assert.equal(run.army.length,1)
 assert.deepEqual(row,resting)
})

test('the first rendered frame after a battle change copies current HUD values, including after resume',t=>{
 const visible=[],noop=()=>{}
 let battle
 const createLayer=()=>{
  const lines=[]
  const ctx=new Proxy({clearRect(){lines.length=0},fillText:s=>lines.push(s),
   measureText:s=>({width:s.length*12}),createLinearGradient:()=>({addColorStop:noop})},
   {get:(o,k)=>o[k]??noop})
  return {lines,getContext:()=>ctx}
 }
 const {flush,tap,events}=harness(t,null,{draw(c,w,h,r,f){if(f)battle=f;return false}},{
  createLayer,context:{drawImage(layer){if(layer.lines)visible.push(...layer.lines)}}
 })
 flush();tap(632,170);tap(696,84);tap(770,386)
 assert.ok(battle)
 const r=battle.r
 r.sandbox=false
 function check(cash,hp,timer,population){
  visible.length=0
  flush()
  assert.ok(visible.includes(String(cash)),visible.join(','))
  assert.ok(visible.some(s=>s.startsWith(hp+' / ')),visible.join(','))
  assert.ok(visible.includes(timer),visible.join(','))
  assert.ok(visible.some(s=>s.startsWith(population+' / ')),visible.join(','))
  assert.ok(visible.includes(battle.wave+' / '+battle.count))
 }
 r.cash=4321;r.hp=2345;battle.waveTime=10.1
 check(4321,2345,'01:20',0)
 r.sandbox=true
 tap(795,386);tap(70,332);tap(70,389)
 assert.equal(r.army.length,1)
 r.sandbox=false
 r.cash=3199;r.hp=1789;battle.wave++;battle.intermission=7.8
 check(3199,1789,'00:08',1)
 events.hide();events.show()
 r.cash=4000;r.hp=1357
 check(4000,1357,'00:08',1)
})
