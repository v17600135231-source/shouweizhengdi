import test from 'node:test'
import assert from 'node:assert/strict'
import {menuCache} from '../mini/home.js'
import {homeBase,homeEdge} from '../mini/homeBase.js'

test('home menu caches four regions, keeps taps in HUD space and refreshes settings and safe areas',()=>{
 let measured=0,blits=0,created=0
 const noop=()=>{}
 const context=new Proxy({measureText(){measured++;return {width:10}}},{get:(obj,k)=>obj[k]??noop})
 const layer={getContext:()=>context}
 const c={drawImage(src,x,y,w,h){
  assert.equal(src,layer)
  assert.ok(x>=0&&y>=0&&x+w<=src.width&&y+h<=src.height)
  blits++
 }}
 const cache=menuCache(()=>{created++;return layer},{},{ready:true,img:{}},noop,noop)
 const actions={enter:()=>1,map:()=>2,music:()=>3}
 const data={actions,stage:'关卡',library:'图纸',seen:'0/57',stars:'0',points:'0',sandbox:true}
 function draw(w=840,top=w,music=true,sound=true,d=2){
  const buttons=[]
  assert.ok(cache.paint(c,data,w,homeEdge(w),top,d,noop,music,sound,buttons))
  return (x,y)=>buttons.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)?.action
 }
 const tap=draw(),count=measured
 assert.ok(count>0)
 assert.equal(tap(632,170),actions.enter)
 assert.equal(tap(632,110),actions.map)
 for(let i=0;i<90;i++)assert.equal(draw()(632,170),actions.enter)
 assert.equal(measured,count)
 assert.equal(blits,91*4)
 draw(840,840,false)
 draw(840,840,false,false)
 assert.equal(measured,count*3)
 assert.equal(draw(840,730,false,false)(690,29),actions.music)
 draw(760,760,true,true,1.375)
 draw(1060,1060,true,true,3)
 assert.equal(created,1)
 cache.reset();draw()
 assert.equal(measured,count*7)
 cache.release()
 assert.equal(layer.width,1)
 assert.equal(layer.height,1)
})

test('home lens follows automatic orbit and viewport changes without zooming',()=>{
 const s=homeBase()
 const update=(t,x=240)=>{s.pose(t,x,226,516);return s.lensDirty}
 assert.ok(update(100))
 const {angle,distance}=s
 assert.equal(update(100),false)
 assert.ok(update(116))
 assert.ok(s.angle>angle)
 assert.ok(update(116,246))
 assert.equal(update(116,246),false)
 assert.equal(s.distance,distance)
})

test('WeChat profile fits the home atlas and refreshes the portrait without touching shortcuts',()=>{
 const noop=()=>{},labels=[],portrait={},regions=[]
 let portraits=0
 const ctx=new Proxy({measureText:t=>({width:Array.from(t).length*15}),fillText:t=>labels.push(t),
  drawImage(img){if(img===portrait)portraits++}},{get:(o,k)=>o[k]??noop})
 const canvas={getContext:()=>ctx}
 const cache=menuCache(()=>canvas,{},{ready:true,img:{}},noop,noop)
 const player={name:'守卫基地的指挥官🚀🚀🚀🚀🚀',image:null}
 const data={player,actions:{intel:()=>1},stage:'关卡',library:'图纸',seen:'0/57',stars:'0',points:'0'}
 const target={drawImage(src,x,y,w,h){assert.ok(x+w<=src.width&&y+h<=src.height);regions.push([x,y,w,h])}}
 function render(){
  const hits=[]
  assert.ok(cache.paint(target,data,760,homeEdge(760),650,2,noop,true,true,hits))
  assert.equal(hits.find(b=>b.x<=49&&49<b.x+b.w&&b.y<=110&&110<b.y+b.h)?.action,data.actions.intel)
 }
 render()
 assert.equal(regions.length,5)
 assert.ok(labels.includes('守卫基地的指挥官…'))
 assert.equal(portraits,0)
 player.image=portrait;cache.reset()
 render();render()
 assert.equal(portraits,1)
})
