import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {drawDigits,typeface} from '../mini/type.js'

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
