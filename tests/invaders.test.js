import test from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4,Scene} from 'three'
import {workshop} from '../battle/models.js'
import {invaders} from '../battle/enemies/catalog.js'
import {chapter} from '../battle/campaign.js'
import {battle,enter,forecast} from '../mini/campaign.js'
import {fresh} from '../mini/library.js'
import {assault,impact,assaultRange} from '../mini/assault.js'
import {canAttack} from '../mini/command.js'

function arena(zone=1){
 const p=fresh()
 p.sandbox=true
 enter(p,zone-1)
 return {p,b:battle(p.run,null,p)}
}
test('new enemies first appear as forecast in live waves, then die and leave the scene',()=>{
 for(const d of invaders){
  for(let id=0;id<d.zone-1;id++)assert.ok(!chapter(id).attack.some(([,list])=>list.includes(d.k)))
  const {p,b}=arena(d.zone)
  assert.equal(forecast(p.run).escort,d.name)
  for(let i=0;i<b.count*1800&&!b.won;i++){
   if(b.intermission)b.ready()
   b.step(.04)
   for(const e of b.enemies)b.ops.hit(e,1e5)
  }
  assert.ok(b.won,d.id)
  assert.deepEqual(p.intel.records[d.id],{zone:d.zone-1,stage:0,seen:1,kills:1})
  assert.equal(b.fallen.length,0)
 }
})
function engage(k,ratio=1){
 const {b}=arena()
 const e={k,phase:0,x:assaultRange(k),y:0,hp:ratio*100,max:100,cd:0}
 b.enemies.push(e)
 const advance=()=>{b.time+=.02;assault(e,b,.02,1)}
 const strike=()=>{
  const hp=b.r.hp,start=b.time
  while(b.r.hp===hp&&b.time-start<4)advance()
  assert.ok(b.r.hp<hp)
  return b.time-start
 }
 return {b,e,advance,strike}
}
test('windup is interrupted by movement, melee never shoots, wounded boars strike faster',()=>{
 for(const k of [17,18]){
  const {e,b,advance,strike}=engage(k)
  advance();assert.ok(e.charge>0);assert.equal(b.r.hp,3200)
  e.x+=60;advance();assert.equal(e.charge,0)
  strike();assert.equal(b.shots.length,0)
  assert.ok(b.defense.hits.active.length)
 }
 const calm=engage(18),rage=engage(18,.5)
 calm.strike();rage.strike()
 assert.ok(rage.strike()<calm.strike())
})
test('aerial attacks respect targeting, scan expires, exposure bonus is temporary',()=>{
 const {b,e,strike}=engage(19)
 assert.equal(canAttack({damage:2,target:'地面'},e),false)
 strike();strike()
 const t=b.targets[0],hp=t.hp
 impact(b,t,100);assert.equal(hp-t.hp,115)
 b.time+=3.1;impact(b,t,100);assert.equal(hp-t.hp,215)
 const jet=engage(20)
 jet.b.ops.hit(jet.e,10);assert.equal(jet.e.hp,90)
 jet.advance();jet.b.ops.hit(jet.e,10);assert.equal(jet.e.hp,77)
 jet.strike();assert.equal(jet.b.shots[0].mode,'ion')
 jet.b.ops.hit(jet.e,10);assert.equal(jet.e.hp,67)
})
test('new rigs reuse batches, reduce distant geometry and stay finite during collapse',()=>{
 const scene=new Scene(),a=workshop(scene,true),root=new Matrix4()
 function render(k,distant,fallen=false){
  a.begin()
  a.model({k,t:1,phase:.8,gait:1,distant,small:distant,alt:490},.5,root,fallen)
  a.finish()
  let n=0
  for(const m of scene.children)if(m.count){
   n+=m.count*m.geometry.index.count/3
   assert.ok(m.instanceMatrix.array.subarray(0,16*m.count).every(Number.isFinite))
  }
  return n
 }
 for(const {k} of invaders){
  const close=render(k,false),far=render(k,true)
  assert.ok(close>far&&far>0&&close<1700&&far<500)
  const count=scene.children.length
  render(k,false,true);render(k,true)
  assert.equal(scene.children.length,count)
 }
})

test('shuttle locks one aligned rear building and slowing delays release',()=>{
 const {b,e}=engage(20)
 const target=b.targets[0]
 const rear={...target,x:-55},offAxis={...target,x:-42,y:30}
 b.targets.push(rear,offAxis)
 for(let i=0;i<45;i++)assault(e,b,.02,.5)
 assert.equal(e.pierce,rear)
 assert.equal(rear.hp,rear.max)
 for(let i=0;i<38;i++)assault(e,b,.02,.5)
 const hit=Math.round(72*b.offense())
 assert.equal(target.max-target.hp,hit)
 assert.equal(rear.max-rear.hp,Math.round(hit*.5))
 assert.equal(offAxis.hp,offAxis.max)
})
