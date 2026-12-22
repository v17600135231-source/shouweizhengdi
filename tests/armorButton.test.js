import test from 'node:test'
import assert from 'node:assert/strict'
import {armorHit,drawArmorButton} from '../mini/armorButton.js'
const b={x:20,y:30,w:160,h:46,label:'开始战斗',tone:'attack'}
test('armor button keeps a stable hit box and ignores disabled and cooling states',()=>{
 assert.ok(armorHit({...b,pressed:true},20,30))
 assert.ok(!armorHit(b,180,75))
 assert.ok(!armorHit({...b,disabled:true},90,45))
 assert.ok(!armorHit({...b,cooldown:.1},90,45))
})
test('tactical press translates by 0,1 without scaling or changing the label',()=>{
 const origins=[],labels=[]
 const ctx=new Proxy({
  translate:(x,y)=>origins.push([x,y]),scale:()=>assert.fail('no scale'),
  measureText:()=>({width:72}),fillText:t=>labels.push(t),
  createLinearGradient:()=>({addColorStop(){}})
 },{get:(o,k)=>o[k]??(()=>{})})
 for(const pressed of [false,true])drawArmorButton(ctx,{...b,icon:false,pressed})
 assert.deepEqual(origins,[[20,30],[20,31]])
 assert.deepEqual(labels,[b.label,b.label])
})
