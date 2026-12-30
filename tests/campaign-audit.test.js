import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,byName} from '../mini/library.js'
import {battle,enter,deploy,acquire,settle,tiles,improve} from '../mini/campaign.js'
import {restoreSite} from '../mini/facilities/service.js'
import {upgradeCore,chooseOrder,prepareStage,relocate,undoMove} from '../mini/strategy.js'
import {issue} from '../mini/command.js'

function setup(){
 const p=fresh()
 enter(p,0)
 const r=p.run
 acquire(r,0);deploy(r,byName['矿场'],0)
 acquire(r,1);deploy(r,byName['兵工厂'],1)
 return p
}
function untilBreak(){
 const b=battle(setup().run)
 for(let i=0;i<1200&&b.wave===1;i++)b.step(.04)
 assert.equal(b.wave,2)
 return b
}
test('intermission freezes score, smoke, mining and repairs but allows movement and reinforcement',()=>{
 const b=untilBreak()
 const {time,r}=b
 assert.equal(b.intermission,12)
 assert.ok(b.nextAxes)
 assert.ok(b.reinforce(byName['步枪兵']))
 assert.equal(acquire(r,3),false)
 const {cash,hp}=r,unit=b.units[0],x=unit.x
 assert.equal(issue(b,[0],{x:170,y:0}),1)
 for(let i=0;i<299;i++)b.step(.04)
 assert.ok(unit.x>x)
 assert.deepEqual([b.time,r.cash,r.hp,b.enemies.length],[time,cash,hp,0])
 b.step(.04)
 assert.equal(b.intermission,0)
 b.step(.04)
 assert.ok(b.enemies.length)
 assert.ok(b.time>time)
})
test('early start is idempotent and restores the full per-wave production cap',()=>{
 const b=untilBreak()
 assert.equal(b.ready(),true)
 assert.equal(b.ready(),false)
 assert.equal(b.waveTime,0)
 b.step(.04)
 assert.ok(b.enemies.length)
})
test('each mine keeps fractional production across settlement and relocation',()=>{
 const p=setup(),b=battle(p.run)
 for(let i=0;i<15;i++)b.step(.04)
 b.won=true
 settle(p,b)
 const r=JSON.parse(JSON.stringify(p.run))
 assert.ok(acquire(r,2))
 assert.ok(relocate(r,0,2))
 assert.ok(deploy(r,byName['矿场'],0))
 const n=battle(r),before=n.r.cash
 for(let i=0;i<10;i++)n.step(.04)
 assert.equal(n.r.cash-before,7)
 for(let i=0;i<15;i++)n.step(.04)
 assert.equal(n.r.cash-before,12)
})
test('focus follows an enemy that runs out of range and clears on death',()=>{
 const b=battle(setup().run)
 b.step(.04)
 const u=b.units[0],e=b.enemies[0]
 Object.assign(e,{x:u.x+60,y:u.y,hp:1e6,max:1e6})
 assert.equal(issue(b,[0],e,e),1)
 b.step(.04)
 assert.ok(!u.route?.length)
 e.x=-195
 for(let i=0;i<18;i++)b.step(.04)
 assert.ok(u.route?.length)
 e.hp=0
 b.step(.04)
 assert.equal(u.focus,null)
 assert.ok(!u.route?.length)
})
test('air units waiting to take off follow a relocated airport and its undo',()=>{
 const r=setup().run
 r.sandbox=true;r.stage=1
 acquire(r,2);acquire(r,3);deploy(r,byName['机场'],2)
 deploy(r,byName['战斗机'],null,3)
 const f=r.flights[12]
 assert.ok(relocate(r,2,3))
 assert.equal(f.x,tiles[3].x)
 assert.ok(undoMove(r))
 assert.equal(f.x,tiles[2].x)
})
test('a trial jeep never changes the next aircraft squad slot on settlement',()=>{
 const p=setup(),r=p.run
 r.sandbox=true;r.stage=2;r.land[0]=null
 prepareStage(r)
 assert.ok(chooseOrder(r,'jeep'))
 const b=battle(r)
 assert.ok(b.reinforce(byName['战斗机'],3))
 b.won=true
 settle(p,b)
 assert.deepEqual(Object.values(p.run.flights).map(f=>f.slot),[10,11,12])
})

test('one level 1 and one level 3 mine plus HQ pay 1980 gold in a wave lasting over 90s',()=>{
 const p=fresh()
 enter(p,0)
 p.run.land[0]={name:'矿场',level:1}
 p.run.land[1]={name:'矿场',level:3}
 const b=battle(p.run),cash=b.r.cash
 for(let i=0;i<2400;i++){
  for(const e of b.enemies){e.hp=1e6;e.cd=200}
  b.step(.04)
  if(i===24)assert.equal(b.r.cash-cash,22)
 }
 assert.equal(b.wave,1)
 assert.equal(b.r.cash-cash,1980)
})
test('ground splash cannot damage aircraft and air-only troops cannot focus ground targets',()=>{
 const r=setup().run
 r.sandbox=true
 deploy(r,byName['火箭兵'])
 deploy(r,byName['防空兵'])
 const b=battle(r)
 b.step(.04)
 const rocket=b.units.at(-2),aa=b.units.at(-1)
 for(const g of b.guns)g.cd=5
 rocket.cd=0
 const target=b.enemies[0]
 Object.assign(target,{x:rocket.x+18,y:rocket.y,hp:500})
 const plane={...target,k:16}
 b.enemies.push(plane)
 assert.equal(issue(b,[aa.army],target,target),0)
 assert.equal(issue(b,[rocket.army],plane,plane),0)
 b.step(.04)
 assert.ok(target.hp<500)
 assert.equal(plane.hp,500)
})
test('a pending directive cannot be bypassed by calling battle directly',()=>{
 const r=setup().run
 r.stage=2;prepareStage(r)
 assert.equal(battle(r),null)
 assert.ok(chooseOrder(r,'mobility'))
 assert.ok(battle(r))
})
test('simultaneous HQ destruction cannot pay a victory or advance a stage',()=>{
 const p=setup(),b=battle(p.run)
 b.r.hp=0;b.won=true
 settle(p,b)
 assert.equal(p.points,0)
 assert.equal(p.run.stage,0)
})

test('normal economy replay covers every zone, reloading each stage without sandbox or added gold',()=>{
 let p=fresh(),waves=0
 for(let z=0;z<12;z++){
  enter(p,z)
  for(const [i,name] of ['矿场','兵工厂','机场'].entries()){
   assert.ok(acquire(p.run,i))
   assert.ok(deploy(p.run,byName[name],i))
  }
  for(let i=0;i<5;i++){
   const r=p.run
   assert.equal(r.stage,i)
   if(r.options)assert.ok(chooseOrder(r,r.options[2]))
   if(i===0)assert.ok(improve(r,0))
   for(const [slot,name] of ['矿场','兵工厂','机场'].entries()){
    if(!r.land[slot]?.name)deploy(r,byName[name],slot)
   }
   for(let s=0;s<6;s++)if(r.land[s]?.name)restoreSite(r,s)
   for(const [slot,name] of [[3,'哨戒炮'],[4,'哨戒炮'],[5,'防空炮']]){
    if(i>=1&&!r.land[slot]?.name&&(r.land[slot]||acquire(r,slot)))deploy(r,byName[name],slot)
   }
   while(upgradeCore(r)){}
   while(deploy(r,byName['战斗机'],null)){}
   for(const slot of [3,4,5])if(i>=2&&r.land[slot]?.name)improve(r,slot)
   const b=battle(r)
   let wave=b.wave
   for(let j=0;j<b.count*1800&&!b.lost&&!b.won;j++){
    b.step(.04)
    if(b.wave!==wave){
     wave=b.wave
     b.reinforce(byName['战斗机'])||b.reinforce(byName['火箭兵'])||b.reinforce(byName['步枪兵'])
    }
   }
   assert.ok(b.won,'zone '+z+' stage '+i)
   waves+=b.count
   settle(p,b)
   p=JSON.parse(JSON.stringify(p))
  }
 }
 assert.equal(waves,840)
 assert.equal(Object.keys(p.stars).length,60)
 assert.equal(p.cleared,12)
 assert.equal(p.points,3840)
})
