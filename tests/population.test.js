import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,byName,population,slotsFor} from '../mini/library.js'
import {enter,battle,settle,deploy,acquire,improve} from '../mini/campaign.js'
import {upgradeCore} from '../mini/strategy.js'
import {baseSlots,buildingSlots,capacity,freeSlots,battleSlots,rewardKill} from '../mini/population.js'
import {tallyKill} from '../mini/battleTempo.js'
import {chooseAugment,upgrades} from '../mini/augments.js'

function setup(zone=0){
 const p=fresh();p.sandbox=true;enter(p,zone)
 return p
}
test('zone thresholds are one-based and facilities only contribute their best surviving level',()=>{
 assert.deepEqual([0,4,5,14,15,29,30,59,60,99,100,149].map(baseSlots),[24,24,32,32,40,40,50,50,60,60,80,80])
 const {run:r}=setup()
 assert.equal(capacity(r),28)
 assert.ok(upgradeCore(r))
 for(const [i,name] of ['兵工厂','战车工厂','机场','通信中心'].entries()){
  assert.ok(acquire(r,i)&&deploy(r,byName[name],i))
  assert.ok(improve(r,i))
 }
 assert.equal(buildingSlots(r),8+12+10)
 r.land[4]={name:'兵工厂',level:5}
 assert.equal(capacity(r),60)
 r.land[4]={name:'',level:1}
 assert.equal(capacity(r),54)
})
test('streak, commander and boss grants share a cap, only zone perks survive settlement',()=>{
 const p=setup();p.run.perkSeed=16
 const b=battle(p.run)
 const d=b.draft={choices:[upgrades.find(a=>a.id==='expand')]}
 assert.ok(chooseAugment(b,d,'expand'))
 function kill(e={}){
  tallyKill(b,e);rewardKill(b,e)
 }
 for(let i=0;i<29;i++)kill()
 kill({summoned:true})
 assert.equal(battleSlots(b.r),10)
 kill()
 assert.equal(battleSlots(b.r),12)
 b.visualTime+=4
 kill({boss:true})
 assert.equal(battleSlots(b.r),15)
 kill({boss:true,finalBoss:true})
 assert.equal(battleSlots(b.r),20)
 for(let i=0;i<10;i++)kill({boss:true})
 assert.equal(battleSlots(b.r),30)
 assert.ok(b.reinforce(byName.步枪兵,30)&&b.reinforce(byName.步枪兵,20))
 b.won=true;settle(p,b)
 assert.equal(capacity(p.run),38)
 assert.equal(population(p.run),50)
 assert.equal(freeSlots(p.run),0)
 assert.ok(!deploy(p.run,byName.步枪兵))
})
test('every fifth endless clear adds five and every tenth doubles it, independently of battle grants',()=>{
 const p=setup();p.run.endless=true
 const b=battle(p.run)
 const results=[]
 for(let i=0;i<14000&&b.clearedWaves<10;i++){
  if(b.intermission)b.ready()
  b.step(.04)
  for(const e of b.enemies)b.ops.hit(e,1e6)
  if(results.length<b.clearedWaves)results.push(capacity(b.r)-battleSlots(b.r))
 }
 assert.deepEqual(results,[28,28,28,28,33,33,33,33,33,43])
})
test('four 30-unit reinforcements fill 120 slots and overflow is atomic',()=>{
 const p=setup(100)
 p.run.tier=4;p.run.perkSeed=1;p.run.perks={expand:3}
 const b=battle(p.run)
 assert.equal(capacity(b.r),120)
 for(let i=0;i<4;i++)assert.ok(b.reinforce(byName.步枪兵,30))
 assert.equal(b.units.length,120)
 assert.equal(freeSlots(b.r),0)
 assert.ok(!b.reinforce(byName.步枪兵,1))
 assert.ok(!b.reinforce(byName.坦克,20))
 for(let i=0;i<120;i++)b.step(.04)
 assert.equal(b.units.length,120)
 assert.ok(b.units.every(u=>Number.isFinite(u.x+u.y)))
})
test('batch pricing uses actual unit weight even with infinite money',()=>{
 const weights={步枪兵:1,蜂群指挥官:2,武装吉普:2,装甲车:3,坦克:4,直升机:3,战斗机:4,倾转旋翼机:3,离子截击机:2,空中母舰:4,磁轨坦克:6,棱镜战车:6,堡垒机甲:6}
 for(const [name,n] of Object.entries(weights))assert.equal(slotsFor({sandbox:true},byName[name]),n)
 const {run:r}=setup()
 r.directive='jeep'
 assert.equal(freeSlots(r),26)
 assert.ok(deploy(r,byName.步枪兵,null,20))
 assert.equal(freeSlots(r),6)
 assert.ok(!deploy(r,byName.坦克,null,3))
 assert.equal(population(battle(r).r),22)
})
