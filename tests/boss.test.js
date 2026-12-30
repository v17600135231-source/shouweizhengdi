import test from 'node:test'
import assert from 'node:assert/strict'
import {battle,enter,forecast} from '../mini/campaign.js'
import {fresh} from '../mini/library.js'
import {bosses} from '../battle/enemies/catalog.js'
import {startBoss,bossTick,bossEscort,bossEscortConfig} from '../mini/boss.js'
import {chapter} from '../battle/campaign.js'
import {assault,assaultRange} from '../mini/assault.js'
import {level,bonus} from '../mini/intel/catalog.js'
import {Scene,Matrix4} from 'three'
import {workshop} from '../battle/models.js'

function arena(zone=3,stage=4){
 const p=fresh()
 p.sandbox=true;enter(p,zone-1);p.run.stage=stage
 const b=battle(p.run,null,p)
 return {p,b}
}
test('every fifth wave and finale add exactly one escorted boss across all 750 stages',()=>{
 for(let zone=0;zone<150;zone++){
  const {attack,stages}=chapter(zone)
  for(const s of stages)for(let i=1;i<=s.count;i++){
   const list=attack[s.start+i-1][1]
   const count=list.filter(k=>bosses.some(b=>b.k===k)).length
   assert.equal(count,Number(i%5===0||i===s.count))
   assert.ok(list.length>count)
  }
 }
})
test('final boss matches preview and each kill is counted once',()=>{
 for(const stage of [0,1,4]){
  const {p,b}=arena(1,stage)
  const seen=new Map()
  for(let i=0;i<b.count*1800&&!b.won;i++){
   if(b.intermission)b.ready()
   b.step(.04)
   for(const e of b.enemies){
    if(e.boss&&e.hp>0){
     assert.equal(e.finalBoss,b.wave===b.count)
     assert.equal(e.max,Math.round(e.boss.hp*(1.32+.08*stage)*(e.finalBoss?1.72:.86)))
     if(e.finalBoss){
      assert.equal(e.boss.name,forecast(p.run).elite)
      assert.ok(e.bossScale>1.8&&e.marchRate<.5)
     }
     seen.set(e.boss.id,(seen.get(e.boss.id)||0)+1)
    }
    b.ops.hit(e,1e5)
   }
  }
  assert.ok(b.won)
  assert.equal(b.boss,null)
  assert.equal([...seen.values()].reduce((a,b)=>a+b,0),Math.ceil(b.count/5))
  for(const [id,n] of seen)assert.deepEqual(p.intel.records[id],{zone:0,stage,seen:n,kills:n,boss:true})
 }
})
test('production is capped, summons give no cash or discovery and repair cannot restore parts',()=>{
 const {b,p}=arena()
 const e={k:21,hp:1000,max:1000,a:0,d:140,phase:0,x:140,y:0}
 startBoss(b,e)
 for(const t of [2,8,14]){b.time=t;bossTick(b,e,.04)}
 assert.equal(b.enemies.length,2)
 const cash=b.r.cash
 for(const dog of b.enemies)b.ops.hit(dog,10000)
 b.step(.04)
 assert.equal(p.intel.records.hound,undefined)
 assert.equal(b.r.cash,cash)
 b.ops.hit(e,350)
 assert.equal(e.stage,1)
 bossTick(b,e,1);assert.equal(e.hp,650)
 b.time+=3;bossTick(b,e,10)
 assert.equal(e.hp,700);assert.equal(e.stage,1)
 b.ops.hit(e,400)
 assert.equal(e.stage,2)
 b.time+=4;bossTick(b,e,2);assert.equal(e.hp,300)
 b.ops.hit(e,100);assert.equal(e.hp,175)
})
test('beast shock hits adjacent buildings only after its first armor breaks',()=>{
 const {b}=arena(5)
 const e={k:22,hp:1000,max:1000,x:assaultRange(22),y:0,phase:0,cd:0}
 startBoss(b,e)
 const t=b.targets[0],near={...t,x:-52},far={...t,x:-85}
 b.targets.push(near,far)
 for(let i=0;i<32;i++)assault(e,b,.04,1)
 assert.equal(near.hp,near.max)
 b.ops.hit(e,670)
 assert.equal(e.stage,2)
 e.cd=0
 for(let i=0;i<32;i++)assault(e,b,.04,1)
 assert.equal(near.hp,near.max-Math.round(Math.round(145*b.offense())*.45));assert.equal(far.hp,far.max)
})
test('boss research uses defeat milestones independently from common troops',()=>{
 for(const [rank,kills] of [0,1,3,5,10].entries()){
  const r={kills,boss:true}
  assert.equal(level(r),rank)
  assert.equal(bonus(r),[0,0,0,3,5][rank])
  assert.equal(bonus({kills}),0)
 }
})
test('boss rigs remove armor and keep transforms finite at both detail levels',()=>{
 for(const {k} of bosses)for(const distant of [false,true]){
  const scene=new Scene(),rig=workshop(scene,true)
  const frames=[0,1,2].map(stage=>{
   rig.begin()
   rig.model({k,t:1,phase:1,stage,charge:.7,gait:1,distant},1,new Matrix4())
   rig.finish()
   return scene.children.reduce((n,m)=>{
    assert.ok(m.instanceMatrix.array.subarray(0,m.count*16).every(Number.isFinite))
    return n+m.count*m.geometry.index.count/3
   },0)
  })
  assert.ok(frames[0]>frames[1]&&frames[1]>frames[2],frames.join('/'))
  assert.ok(frames[0]<12000)
 }
})
test('living bosses continuously maintain bounded summoned escorts and stop on death',()=>{
 assert.deepEqual(bossEscortConfig(0,false),{cap:5,batch:2,interval:4.2})
 assert.deepEqual(bossEscortConfig(0,true),{cap:7,batch:2,interval:4.2})
 assert.deepEqual(bossEscortConfig(10,false),{cap:8,batch:2,interval:2.8})
 assert.deepEqual(bossEscortConfig(10,true),{cap:12,batch:3,interval:2.8})
 assert.deepEqual(bossEscortConfig(40,false),{cap:12,batch:3,interval:2.2})
 assert.deepEqual(bossEscortConfig(40,true),{cap:18,batch:4,interval:2.2})
 const {b}=arena(1,4)
 const boss={k:22,hp:5000,max:5000,a:0,d:180,phase:0,x:180,y:0}
 startBoss(b,boss,true)
 b.enemies.push(boss)
 const roster=[6,8,22,10,6]
 for(let t=3;t<=35;t+=5){
  b.time=t
  bossEscort(b,boss,roster,1.2,false,9)
 }
 const mobs=b.enemies.filter(q=>!q.boss)
 assert.equal(mobs.length,7)
 assert.ok(mobs.every(q=>q.summoned&&q.hp>0&&q.k!==10))
 // Clearing minions while the boss lives refills up to the cap again.
 b.enemies.length=1
 b.time=42
 bossEscort(b,boss,roster,1.2,false,9)
 assert.equal(b.enemies.length,3)
 // Killing the boss stops further reinforcement immediately.
 boss.hp=0
 b.time=50
 bossEscort(b,boss,roster,1.2,false,9)
 assert.equal(b.enemies.length,3)
})
