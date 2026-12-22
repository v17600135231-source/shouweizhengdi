import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {drawDigits,typeface,digitWidth} from '../mini/type.js'

test('both mini games include the same font, bitmap and license as Web',()=>{
 for(const file of ['valley.ttf','digits.png','OFL.txt']){
  const source=readFileSync('public/fonts/'+file)
  for(const platform of ['wechat','douyin']){
   assert.deepEqual(readFileSync('minigames/'+platform+'/fonts/'+file),source)
  }
 }
})

test('decimal point and percent have distinct cells and timers do not shift',()=>{
 const draw=value=>{
  const calls=[]
  const painted=drawDigits({drawImage:(...args)=>calls.push(args)},{ready:true,img:{}},value,8,32,18,'#75ebd3')
  assert.equal(painted,calls.length>0)
  return calls
 }
 assert.deepEqual(draw('1.5%').map(a=>a[1]/40),[1,12,5,13])
 assert.deepEqual(draw('11:11').map(a=>a[5]),draw('00:00').map(a=>a[5]))
 assert.deepEqual(draw('Lv.5'),[])
 assert.deepEqual(draw('1.5 秒'),[])
})

test('custom Latin font supports sync and async registration and failure fallback',async()=>{
 const native=typeface({loadFont:()=> 'Local Name'},()=>{})
 assert.match(native(12),/"Local Name","PingFang SC"/)
 let redraws=0
 const web=typeface({loadFont:async()=> 'ValleyDisplay'},()=>redraws++)
 await Promise.resolve()
 assert.match(web(14),/ValleyDisplay/)
 assert.equal(redraws,1)
 const fallback=typeface({loadFont(){throw Error('unsupported')}},()=>{})
 assert.match(fallback(14),/^400 14px "PingFang SC"/)
})

test('HUD widths follow the painted digit advances at both readout sizes',()=>{
 for(const size of [18,21]){
  for(const value of ['1.1','150.5','123456','9 / 15','01:30','3200 / 3200','24 / 24']){
   const calls=[]
   drawDigits({drawImage:(...args)=>calls.push(args)},{ready:true,img:{}},value,0,28,size,'#f6f4e7')
   const last=calls.at(-1)
   const right=last[5]+last[7]/2+16*size/60
   assert.ok(Math.abs(digitWidth(value,size)-right)<1e-6)
   assert.ok(calls.every(a=>a[6]+a[8]/2===28))
  }
 }
})
