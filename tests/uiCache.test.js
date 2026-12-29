import test from 'node:test'
import assert from 'node:assert/strict'
import {uiCache} from '../mini/uiCache.js'

function setup(budget){
 const copies=[],layers=[],paints=[]
 const main={drawImage:(...args)=>copies.push(args)}
 function create(){
  const ctx={save(){},restore(){},beginPath(){},rect(){},clip(){},clearRect(){},setTransform(){}}
  const surface={getContext:()=>ctx}
  layers.push(surface)
  return surface
 }
 const ui=uiCache(create,{},main,{x:0,y:0},budget)
 const draw=(key,x=0,name='cards')=>ui.draw(name,key,x,0,10,10,2,1,ctx=>paints.push(ctx===main?'direct':key))
 return {ui,draw,paints,copies,layers}
}

test('UI atlas reuses moving content, refreshes assets and tracks physical pixels',()=>{
 const {ui,draw,paints,copies,layers}=setup()
 for(let i=0;i<600;i++){
  ui.beginFrame(2)
  draw('normal',i/2)
  draw('pressed')
 }
 assert.deepEqual(paints,['normal','pressed'])
 assert.equal(copies.length,1200)
 assert.deepEqual(copies.at(-2).slice(1),[1,1,20,20,299.5,0,10,10])
 assert.equal(ui.bytes,44*22*4)
 ui.reset()
 ui.beginFrame(2);draw('normal')
 assert.equal(layers.length,1)
 assert.equal(paints.length,3)
 ui.beginFrame(3);draw('normal')
 assert.equal(layers[0].width,1)
 assert.equal(ui.bytes,64*32*4)
 ui.release('cards')
 assert.equal(ui.bytes,0)
})

test('UI budget protects active cells and falls back until memory pressure clears',()=>{
 const {ui,draw,paints,layers}=setup(24*12*4)
 ui.beginFrame(1);draw('a');draw('b');draw('c');draw('d',0,'hud')
 assert.deepEqual(paints,['a','b','direct','direct'])
 ui.beginFrame(1);draw('b');draw('c')
 assert.equal(layers.length,1)
 ui.beginFrame(1);draw('d',0,'hud')
 assert.equal(layers[0].width,1)
 ui.suspend()
 ui.beginFrame(1);draw('d',0,'hud')
 assert.equal(ui.bytes,0)
 assert.equal(paints.at(-1),'direct')
 ui.resume();draw('a')
 assert.equal(ui.bytes,1152)
 ui.beginFrame(3);draw('a')
 assert.equal(ui.bytes,0)
 assert.equal(paints.at(-1),'direct')
})

test('UI cache never resizes the main canvas or paints into a shared context',()=>{
 const ctx={setTransform:assert.fail}
 const screen={width:840,getContext:()=>ctx}
 for(const surface of [screen,{...screen},null]){
  const ui=uiCache(()=>surface,screen,ctx,{x:0,y:0})
  let calls=0
  ui.draw('header','1',0,0,8,8,1,1,c=>{assert.equal(c,ctx);calls++})
  assert.equal(calls,1)
  assert.equal(ui.bytes,0)
  if(surface)assert.equal(surface.width,840)
 }
})

test('UI cache primes offscreen cards without evicting active slots and resets selectively',()=>{
 const {ui,draw,paints,copies}=setup()
 ui.beginFrame(2)
 draw('a',0,'cards')
 draw('h',0,'header')
 assert.equal(ui.has('cards','a'),true)
 assert.equal(ui.has('cards','b'),false)
 assert.equal(ui.prime('cards','b',0,0,10,10,2,1,()=>paints.push('prime-b')),true)
 assert.equal(ui.has('cards','b'),true)
 assert.equal(copies.length,2)
 // Both slots are active/primed this frame, so priming a third must not evict them.
 assert.equal(ui.prime('cards','c',0,0,10,10,2,1,()=>paints.push('prime-c')),false)
 // Drawing the primed card hits cache immediately with zero extra paint.
 ui.beginFrame(2)
 draw('b',5,'cards')
 assert.deepEqual(paints,['a','h','prime-b'])
 assert.equal(copies.length,3)
 // Selective reset clears only cards, preserving header.
 ui.reset(['cards'])
 assert.equal(ui.has('cards','b'),false)
 assert.equal(ui.has('header','h'),true)
})
