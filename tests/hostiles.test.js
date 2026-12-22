import test from 'node:test'
import assert from 'node:assert/strict'
import {enemies} from '../mini/intel/catalog.js'
import {invader,bosses} from '../battle/enemies/catalog.js'
import {enemyTick,armorHit} from '../mini/hostiles.js'
import {startBoss} from '../mini/boss.js'
import {fresh} from '../mini/library.js'
import {battle,enter} from '../mini/campaign.js'
import {assault,assaultRange} from '../mini/assault.js'
import {readFileSync} from 'node:fs'

test('all expansion skills reach a live target and all atlas rows are present',()=>{
 assert.equal(enemies.length,57)
 assert.equal(bosses.length,12)
 const png=readFileSync('mini/enemies.png')
 for(const d of enemies){
  assert.ok(png.readUInt32BE(20)>=png.readUInt32BE(16)*.15*(1+Math.floor((d.k-6)/5)))
  if(d.k<30)continue
  const p=fresh();enter(p,0)
  const b=battle(p.run),hp=b.r.hp
  const e={k:d.k,phase:0,a:0,x:assaultRange(d.k),y:0,hp:d.hp,max:d.hp,cd:0}
  b.enemies.push(e)
  if(d.boss)startBoss(b,e,true)
  for(let i=0;i<110;i++){
   b.time+=.04
   enemyTick(b,e)
   assault(e,b,.04,1)
  }
  assert.ok(b.r.hp<hp&&b.r.hp>0,d.name)
  assert.ok(Number.isFinite(e.yaw))
 }
})
test('escort budget, phase changes and dead guardians cannot leak into new waves',()=>{
 for(const k of [55,58]){
  const e={k,max:invader[k].hp,a:0,phase:0,d:150}
  const b={time:0,enemies:[e]}
  startBoss(b,e,true)
  for(let i=0;i<12;i++){b.time+=6;enemyTick(b,e)}
  assert.equal(e.waves,3)
  assert.equal(b.enemies.length,k===55?4:7)
  assert.ok(b.enemies.slice(1).every(q=>q.summoned&&Number.isFinite(q.x)))
  b.enemies=Array(32).fill(e);e.waves=0;enemyTick(b,e)
  assert.equal(b.enemies.length,32)
 }
 const b={time:1},guard={hp:10},e={guardedUntil:2,guardian:guard}
 assert.equal(armorHit(b,e,100),90)
 assert.equal(guard.hp,0)
 assert.equal(armorHit(b,e,100),100)
 const armor={k:43}
 assert.equal(armorHit(b,armor,500),0)
 assert.equal(armorHit(b,armor,500),500)
})
