import test from 'node:test'
import assert from 'node:assert/strict'
import {boot} from '../mini/game.js'
import {saveKey} from '../mini/testing.js'

function harness(t,seed,view={}){
 let now=1000
 t.mock.method(Date,'now',()=>now)
 const noop=()=>{},frames=[],events={},labels=[]
 const ctx=new Proxy({measureText:s=>({width:s.length*12}),fillText:s=>labels.push(s),createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
 const store=new Map()
 if(seed)store.set(saveKey,JSON.stringify(seed))
 const api={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),
  getWindowInfo:()=>({windowWidth:840,windowHeight:420,pixelRatio:1}),
  getStorageSync:k=>store.get(k),setStorageSync:(k,v)=>store.set(k,v),
  onHide:f=>events.hide=f,onShow:f=>events.show=f}
 for(const name of ['Start','Move','End','Cancel'])api['onTouch'+name]=f=>events[name]=f
 boot(api,f=>frames.push(f),()=>({draw:()=>false,pick:()=>0,screen:()=>[350,205],anchor:()=>[350,205],...view}))
 const flush=()=>{if(!frames.length)return;now+=300;labels.length=0;frames.shift()?.()}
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
 flush();touch('Start',540,150)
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
 flush();tap(540,150)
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
