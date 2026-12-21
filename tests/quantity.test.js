import test from 'node:test'
import assert from 'node:assert/strict'
import {boot} from '../mini/game.js'
import {saveKey} from '../mini/testing.js'

function harness(t,seed){
 let now=1000
 t.mock.method(Date,'now',()=>now)
 const noop=()=>{},frames=[],events={},labels=[]
 const ctx=new Proxy({measureText:s=>({width:s.length*12}),fillText:s=>labels.push(s),createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
 const store=new Map()
 if(seed)store.set(saveKey,JSON.stringify(seed))
 const api={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),
  getWindowInfo:()=>({windowWidth:840,windowHeight:420,pixelRatio:1}),
  getStorageSync:k=>store.get(k),setStorageSync:(k,v)=>store.set(k,v),
  onHide:f=>events.hide=f,onShow:f=>events.show=f}
 for(const name of ['Start','Move','End','Cancel'])api['onTouch'+name]=f=>events[name]=f
 boot(api,f=>frames.push(f),()=>({draw:()=>false,pick:()=>0,anchor:()=>[350,205]}))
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
 flush();tap(540,94);tap(722,280)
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

test('backgrounding during the last death animation resumes settlement exactly once',async t=>{
 const {fresh,byName}=await import('../mini/library.js')
 const {enter,deploy,acquire}=await import('../mini/campaign.js')
 const p=fresh()
 enter(p,0)
 acquire(p.run,0);deploy(p.run,byName['兵工厂'],0)
 const {events,labels,flush,tap,store}=harness(t,p)
 flush();tap(540,150);tap(770,386)
 for(let i=0;i<900&&!labels.includes('胜利');i++)flush()
 assert.ok(labels.includes('胜利'))
 events.hide();events.show()
 for(let i=0;i<50;i++)flush()
 const saved=JSON.parse(store.get(saveKey))
 assert.equal(saved.run.stage,1)
 assert.equal(saved.points,40)
})
