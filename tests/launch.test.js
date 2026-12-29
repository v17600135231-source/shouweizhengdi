import test from 'node:test'
import assert from 'node:assert/strict'
import {launch} from '../mini/launch.js'
import {coverRenderer,healthNotice} from '../mini/loadingCover.js'

test('coverRenderer caches static backdrop and health gaming notice across frames and releases cleanly',()=>{
 let backdropPaints=0,blits=0
 const backdropTexts=[]
 const noop=()=>{}
 const makeCtx=isMain=>new Proxy({
  createLinearGradient(){if(!isMain)backdropPaints++;return {addColorStop:noop}},
  drawImage(){if(isMain)blits++},
  fillText(str){if(!isMain)backdropTexts.push(String(str))}
 },{get:(o,k)=>o[k]||noop})
 const main={width:840,height:420,getContext:()=>makeCtx(true)}
 let layer
 const r=coverRenderer(()=>{
  layer={width:1,height:1,getContext:()=>makeCtx(false)}
  return layer
 })
 const info={windowWidth:840,height:420,windowHeight:420,pixelRatio:2}
 const mainCtx=main.getContext()
 for(let i=0;i<10;i++)r.draw(mainCtx,main,info,{},i/10,i*16,false,'正在加载资源')
 // Backdrop gradients painted once for the entire 10-frame run; main canvas blitted 10 times.
 assert.equal(blits,10)
 const firstPaints=backdropPaints
 assert.ok(firstPaints>0)
 for(const line of healthNotice)assert.ok(backdropTexts.includes(line),`missing health notice line: ${line}`)
 r.draw(mainCtx,main,info,{},1,200,false,'准备就绪')
 assert.equal(backdropPaints,firstPaints)
 r.release()
 assert.equal(layer.width,1)
 assert.equal(layer.height,1)
})

test('launch avoids clearing canvas on same-size resize and hands off to boot without a blank frame',t=>{
 let now=1000
 t.mock.method(Date,'now',()=>now)
 const noop=()=>{}
 let widthWrites=0,heightWrites=0,homeDrawn=0,resizeHandler
 const frames=[]
 let _w=0,_h=0
 const mainCtx=new Proxy({
  measureText:s=>({width:String(s).length*8}),
  createLinearGradient:()=>({addColorStop:noop}),
  createRadialGradient:()=>({addColorStop:noop}),
  fillText(label){if(String(label).includes('进入战区')||String(label).includes('敌人图鉴'))homeDrawn++}
 },{get:(o,k)=>o[k]||noop})
 const main={
  get width(){return _w},set width(v){_w=v;widthWrites++},
  get height(){return _h},set height(v){_h=v;heightWrites++},
  getContext:()=>mainCtx
 }
 const api={
  createCanvas:()=>main,
  createLayer:()=>({width:1,height:1,getContext:()=>new Proxy({
   createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop}),
   measureText:s=>({width:String(s).length*8}),
   fillText(label){if(String(label).includes('进入战区')||String(label).includes('敌人图鉴'))homeDrawn++}
  },{get:(o,k)=>o[k]||noop})}),
  createImage(){
   const img={}
   queueMicrotask(()=>img.onload?.())
   return img
  },
  getWindowInfo:()=>({windowWidth:840,windowHeight:420,pixelRatio:2}),
  getStorageSync:()=>null,setStorageSync:noop,
  onWindowResize:fn=>resizeHandler=fn,offWindowResize:noop,
  onTouchStart:noop,offTouchStart:noop,onTouchMove:noop,onTouchEnd:noop,onTouchCancel:noop,
  onHide:noop,onShow:noop
 }
 const scene=()=>({draw:()=>{homeDrawn++;return false},pick:()=>0,anchor:()=>[420,210],
  camera:{stop:noop,reset:noop,wheel:noop,begin:noop,move:noop,end:noop},
  radar:{units:[],enemies:[],revision:0}})
 launch(api,fn=>frames.push(fn),scene,[])
 assert.equal(widthWrites,1)
 assert.equal(heightWrites,1)
 // Repeated same-size resize must NOT reassign canvas dimensions (no blank clear).
 resizeHandler()
 resizeHandler()
 assert.equal(widthWrites,1)
 assert.equal(heightWrites,1)
 // Drain microtasks (image loads) and advance loading to 100% + handoff frame.
 return Promise.resolve().then(()=>{
  for(let i=0;i<60&&frames.length&&!homeDrawn;i++){
   now+=40
   for(const cb of frames.splice(0))cb(now)
  }
  // Handoff to boot must keep exact same canvas dimensions (zero clears) and draw home immediately.
  assert.equal(widthWrites,1)
  assert.equal(heightWrites,1)
  assert.ok(homeDrawn>0)
 })
})
