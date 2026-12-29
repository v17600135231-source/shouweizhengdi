import test from 'node:test'
import assert from 'node:assert/strict'
import {scroller,startDrag,moveDrag,endDrag,scrollTo,wheelScroll,stepScroll,pageScroll,pageFromScroll,cardAtlasGrid} from '../mini/scroll.js'
import {boot} from '../mini/game.js'
import {fresh} from '../mini/library.js'
import {enter} from '../mini/campaign.js'
import {saveKey} from '../mini/testing.js'

test('scroller tracks 1:1 inside bounds, cushions overscroll and settles with inertia',()=>{
 const s=scroller(0)
 startDrag(s,200,1000)
 moveDrag(s,-120,80,500,1020)
 assert.equal(s.pos,120)
 assert.ok(s.vel>0)
 endDrag(s,500,1025)
 let frames=0
 let now=1025
 while(stepScroll(s,500,now+=16)&&frames<200)frames++
 assert.ok(frames>3&&frames<160)
 assert.ok(s.pos>120&&s.pos<=500)
 assert.equal(s.vel,0)

 // Pausing before lift must not fling.
 startDrag(s,100,2000)
 moveDrag(s,-60,40,500,2016)
 endDrag(s,500,2150)
 assert.equal(s.vel,0)

 // Overscroll springs back cleanly to bounds.
 scrollTo(s,0,500,true,3000)
 startDrag(s,100,3000)
 moveDrag(s,100,200,500,3016)
 assert.ok(s.pos<0&&s.pos>-40)
 endDrag(s,500,3020)
 now=3020
 for(let i=0;i<60&&stepScroll(s,500,now+=16);i++);
 assert.equal(s.pos,0)
})

test('wheelScroll and page helpers map smoothly across pages and stay within bounds',()=>{
 const s=scroller(0)
 wheelScroll(s,180,600,1000)
 let now=1000
 for(let i=0;i<80&&stepScroll(s,600,now+=16);i++);
 assert.equal(s.pos,180)
 assert.equal(pageScroll(0,5,1000,300),0)
 assert.equal(pageScroll(1,5,1000,300),300)
 assert.equal(pageScroll(4,5,1000,300),1000)
 assert.equal(pageFromScroll(0,5,1000),0)
 assert.equal(pageFromScroll(1000,5,1000),4)
})

test('cardAtlasGrid maximizes multi-page slots within texture and byte budgets',()=>{
 for(const density of [1,2,2.6,3.5]){
  const g=cardAtlasGrid(142,127,density,18,5.5*1024*1024)
  const pw=Math.ceil(142*density)+2,ph=Math.ceil(127*density)+2
  assert.ok(g.cols>=1&&g.rows>=1&&g.cols*g.rows<=18)
  assert.ok(g.cols*pw<=4096&&g.rows*ph<=4096)
  assert.ok(g.cols*rowsBytes(pw,ph,g.rows)<=5.5*1024*1024)
 }
 const mobile=cardAtlasGrid(142,127,2,18)
 assert.equal(mobile.cols*mobile.rows,18)
})
const rowsBytes=(pw,ph,rows)=>pw*ph*rows*4

function harness(t,profile){
 let now=1000
 t.mock.method(Date,'now',()=>now)
 const store=new Map(),handlers={},labels=[],queued=[]
 if(profile)store.set(saveKey,JSON.stringify(profile))
 const noop=()=>{}
 const context=()=>new Proxy({
  canvas:{width:840,height:420},
  measureText:v=>({width:String(v).length*8}),
  createLinearGradient:()=>({addColorStop:noop}),
  createRadialGradient:()=>({addColorStop:noop}),
  fillText(value){labels.push(String(value))},
  strokeText(value){labels.push(String(value))}
 },{get:(o,k)=>o[k]||noop})
 const main={width:840,height:420,getContext:()=>context()}
 const api={
  createCanvas:()=>main,
  createImage:()=>({}),
  getWindowInfo:()=>({windowWidth:840,windowHeight:420,pixelRatio:2}),
  getSystemInfoSync:()=>({windowWidth:840,windowHeight:420,pixelRatio:2}),
  getStorageSync:k=>store.get(k)??null,
  setStorageSync:(k,v)=>store.set(k,v),
  onTouchStart:fn=>handlers.Start=fn,
  onTouchMove:fn=>handlers.Move=fn,
  onTouchEnd:fn=>handlers.End=fn,
  onTouchCancel:fn=>handlers.Cancel=fn,
  onCameraWheel:fn=>handlers.Wheel=fn,
  onHide:noop,onShow:noop
 }
 const scene=()=>({
  draw:()=>false,pick:()=>0,anchor:()=>[422,195],
  camera:{stop:noop,reset:noop,wheel:noop,begin:noop,move:noop,end:noop},
  radar:{units:[],enemies:[],revision:0}
 })
 boot(api,fn=>queued.push(fn),scene)
 const flush=()=>{
  if(!queued.length)return
  now+=16;labels.length=0
  for(const cb of queued.splice(0))cb(now)
 }
 const touch=(type,x,y)=>{
  handlers[type]({touches:[{identifier:1,clientX:x,clientY:y}],changedTouches:[{identifier:1,clientX:x,clientY:y}]})
  flush()
 }
 const tap=(x,y)=>{touch('Start',x,y);touch('End',x,y)}
 t.after(()=>{queued.length=0})
 return {flush,touch,tap,labels,store,handlers}
}

test('drawer horizontal drag smoothly scrolls across cards without snapping back and syncs page',t=>{
 const p=fresh();p.sandbox=true;p.tutorialSeen=true;enter(p,0)
 const {flush,touch,tap,labels}=harness(t,p)
 flush()
 tap(632,170) // enter field
 tap(660,386) // open reinforcement drawer (infantry)
 for(let i=0;i<18;i++)flush()
 assert.ok(labels.includes('1 / 6')&&labels.includes('步枪兵'))
 touch('Start',680,340)
 touch('Move',420,340)
 touch('Move',220,340)
 touch('End',180,340)
 for(let i=0;i<25;i++)flush()
 assert.ok(labels.includes('侦察兵'))
 assert.ok(!labels.includes('1 / 6'))
})

test('archive library scrolls vertically to reveal lower rows, resets on tab change and preserves position across detail modal',t=>{
 const p=fresh();p.sandbox=true
 const {flush,touch,tap,labels}=harness(t,p)
 flush()
 // Open 基地档案 from home screen.
 tap(632,284)
 assert.ok(labels.includes('基地档案')&&labels.includes('主基地'))
 assert.ok(!labels.includes('上一页')&&!labels.includes('下一页'))
 // Switch to 兵种库 (33 units, 7 rows).
 tap(70,250)
 assert.ok(labels.includes('步枪兵'))
 assert.equal(labels.includes('蜂群指挥官'),false)
 // Drag upward to scroll down vertically.
 for(let n=0;n<4;n++){
  touch('Start',450,360)
  touch('Move',450,140)
  touch('End',450,100)
  for(let i=0;i<25;i++)flush()
 }
 assert.ok(labels.includes('蜂群指挥官'))
 assert.ok(!labels.includes('步枪兵'))
 // Open detail card for a lower-row unit and close it: scroll position must stay.
 tap(210,160)
 assert.ok(labels.includes('返回图鉴')||labels.some(s=>s.includes('升级图纸')))
 tap(700,75)
 assert.ok(!labels.includes('步枪兵'))
 // Switching category tab resets scroll to top.
 tap(70,100)
 assert.ok(labels.includes('主基地'))
})
