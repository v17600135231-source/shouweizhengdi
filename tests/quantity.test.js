import test from 'node:test'
import assert from 'node:assert/strict'
import {boot} from '../mini/game.js'
import {saveKey} from '../mini/testing.js'

function harness(t,seed,view={},device={}){
 let now=1000
 t.mock.method(Date,'now',()=>now)
 const noop=()=>{},frames=[],events={},labels=[]
 const ctx=new Proxy({...device.context,measureText:s=>({width:s.length*12}),fillText:s=>labels.push(s),createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
 const store=new Map()
 if(seed)store.set(saveKey,JSON.stringify(seed))
 const api={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),
  getWindowInfo:()=>({windowWidth:840,windowHeight:420,pixelRatio:1,...device.window}),
  getMenuButtonBoundingClientRect:()=>device.menu,setViewport:device.setViewport,
  getStorageSync:k=>store.get(k),setStorageSync:(k,v)=>store.set(k,v),
  onHide:f=>events.hide=f,onShow:f=>events.show=f}
 for(const name of ['Start','Move','End','Cancel'])api['onTouch'+name]=f=>events[name]=f
 boot(api,f=>frames.push(f),()=>({draw:()=>false,pick:()=>0,screen:()=>[350,205],anchor:()=>[350,205],...view}))
 const flush=()=>{if(!frames.length)return;now+=device.step??300;labels.length=0;frames.shift()?.()}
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
 flush();touch('Start',540,150);tap(696,84)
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
 flush();tap(540,94);tap(537,28);tap(254,138)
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
 acquire(p.run,0);deploy(p.run,byName['兵工厂'],0)
 const {events,labels,flush,tap,store}=harness(t,p)
 flush();tap(540,150);tap(770,386)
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
 flush();tap(540,94);tap(420,30)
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
 p.run.army=Array(10).fill('战斗机')
 p.run.land[0]={name:'机场',level:1}
 const {flush,tap,labels,store,events}=harness(t,p)
 flush();tap(540,150);tap(770,386)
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
 flush();tap(540,150);tap(696,84)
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
 flush();tap(540,150);tap(770,386)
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
 flush();tap(580,160)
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

test('swiping build cards pages both ways without confirming a purchase',async t=>{
 const {fresh}=await import('../mini/library.js')
 const {enter,acquire}=await import('../mini/campaign.js')
 const p=fresh()
 p.sandbox=true;enter(p,0);acquire(p.run,0)
 const {tap,touch,flush,labels,store}=harness(t,p)
 flush();tap(540,150);tap(350,205);flush()
 const page=()=>labels.findLast(s=>/^\d+ \/ \d+$/.test(s)&&!s.startsWith('0 '))
 const first=page()
 assert.match(first,/^1 \/ /)
 tap(218,312)
 assert.ok(labels.includes('确认建造'))
 touch('Start',218,385);touch('Move',120,380);touch('End',90,380);flush()
 assert.match(page(),/^2 \/ /)
 assert.equal(JSON.parse(store.get(saveKey)).run.land[0].name,'')
 touch('Start',230,312);touch('Move',400,312);touch('Cancel',400,312)
 assert.match(page(),/^2 \/ /)
 touch('Start',230,312);touch('End',400,312);flush()
 assert.equal(page(),first)
 assert.ok(!labels.includes('确认建造'))
})

test('base archive swipes without opening details and retains taps',t=>{
 const {flush,tap,touch,labels}=harness(t)
 flush();tap(540,242)
 assert.ok(labels.includes('矿场'))
 touch('Start',350,125);touch('Move',270,126);touch('End',210,126)
 assert.ok(!labels.includes('矿场'))
 touch('Start',350,125);touch('End',480,125)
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
 flush();tap(540,150);tap(350,205)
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
 flush();tap(540,150)
 const initial=saved().run
 assert.ok(labels.includes('解锁与建造'))
 tap(770,386)
 assert.ok(labels.includes('点地块'))
 for(const y of [201,177,201,173,238])tap(264,y)
 assert.ok(labels.includes('矿场已建成，每秒增加 5 金'))
 next();assert.ok(labels.includes('开局布防'))
 next();assert.ok(labels.includes('移动视角'))
 next();assert.ok(labels.includes('选兵与指挥'))
 touch('Start',145,145)
 for(const [x,y] of [[255,145],[255,246],[145,246],[145,145]])touch('Move',x,y)
 touch('End',145,145)
 assert.ok(labels.includes('点红圈内的敌方坦克'))
 tap(354,195)
 assert.ok(labels.includes('集火命令已下达'))
 next();assert.ok(labels.includes('研发与搭配'))
 tap(264,272);assert.ok(labels.includes('悬浮侦察车'))
 tap(364,272);assert.ok(labels.includes('雷达站'))
 next();tap(181,252);tap(264,238)
 assert.ok(labels.includes('增援已到达  ·  注意 24 人口上限'))
 next()
 assert.ok(saved().tutorialSeen)
 assert.deepEqual(saved().run,initial)
 tap(32,28);tap(80,178)
 assert.ok(labels.includes('解锁与建造'))
 tap(697,84);tap(540,150)
 assert.ok(!labels.includes('解锁与建造'))
 tap(770,386);tap(32,28);tap(301,299)
 assert.ok(labels.includes('解锁与建造'))
 tap(697,84)
 assert.ok(labels.includes('继续战斗'))
})
