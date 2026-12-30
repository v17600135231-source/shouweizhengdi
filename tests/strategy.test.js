import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,byName} from '../mini/library.js'
import {enter,acquire,deploy,battle,settle,improve,minePrice,forecast} from '../mini/campaign.js'
import {chooseOrder,prepareStage,relocate,undoMove,upgradeCore,movesLeft,arsenal} from '../mini/strategy.js'
import {insideLoop,advance,issue} from '../mini/command.js'
import {padRadius} from '../mini/board.js'
import {gap,assault} from '../mini/assault.js'

function profile(...sites){
 const p=fresh()
 enter(p,0)
 const r=p.run
 r.cash=5000
 sites.forEach((name,i)=>{
  assert.ok(acquire(r,i))
  if(name)assert.ok(deploy(r,byName[name],i))
 })
 return p
}
function win(p,b=battle(p.run)){
 b.won=true
 settle(p,b)
 return p.run
}

test('a free relocation carries damage and level, undo restores the allowance across saves',()=>{
 const p=profile('矿场','兵工厂','')
 assert.ok(improve(p.run,0))
 assert.equal(relocate(p.run,0,2),false)
 const b=battle(p.run)
 b.targets[1].hp=350
 const r=win(p,b)
 assert.equal(movesLeft(r),1)
 assert.equal(relocate(r,0,1),false)
 assert.equal(relocate(r,0,3),false)
 assert.ok(relocate(r,0,2))
 assert.deepEqual(r.land[2],{id:'mine',name:'矿场',level:2,hp:350,paid:300})
 assert.equal(relocate(r,2,0),false)
 const next=battle(r)
 assert.equal(next.targets.find(t=>t.site===2).hp,350)
 assert.equal(undoMove(next.r),false)
 assert.equal(relocate(next.r,2,0),false)
 const loaded=JSON.parse(JSON.stringify(r))
 assert.ok(undoMove(loaded))
 assert.equal(loaded.land[0].hp,350)
 assert.equal(movesLeft(loaded),1)
 assert.ok(deploy(loaded,byName['矿场'],2))
 assert.ok(relocate(loaded,0,1))
 assert.equal(loaded.land[0].name,'兵工厂')
})
test('base upgrades charge once, stop at missiles and use the equipped weapon in combat',()=>{
 const p=profile(),r=p.run
 r.cash=259
 assert.equal(upgradeCore(r),false)
 r.cash=2270
 let range=143
 for(let i=1;i<arsenal.length;i++){
  assert.ok(upgradeCore(r))
  const b=battle(r)
  assert.equal(b.targets[0].max,3200)
  assert.equal(upgradeCore(b.r),false)
  const w=b.guns[0].item
  assert.equal(w.damage,arsenal[i].damage)
  assert.ok(w.range>range)
  range=w.range
  for(let j=0;j<250&&!b.shots.length;j++)b.step(.04)
  assert.ok(b.shots.some(s=>s.gun===b.guns[0]&&s.origin.every(Number.isFinite)))
 }
 assert.equal(r.cash,0)
 assert.equal(upgradeCore(r),false)
 assert.equal(win(p).tier,4)
})
test('orders offered only after stages 2 and 4, persisted, and mine discount spent once',()=>{
 const p=profile('矿场','')
 assert.equal(win(p).options,null)
 const r=win(p)
 assert.deepEqual(r.options,['subsidy','mobility','smoke'])
 const copy=JSON.parse(JSON.stringify(r))
 assert.ok(chooseOrder(copy,'mobility'))
 assert.equal(movesLeft(copy),3)
 assert.equal(chooseOrder(copy,'smoke'),false)
 const price=minePrice(r,0)
 assert.ok(chooseOrder(r,'subsidy'))
 assert.equal(minePrice(r,0),price-80)
 const before=r.cash
 assert.ok(improve(r,0))
 assert.equal(before-r.cash,price-80)
 assert.equal(r.discount,0)
 assert.equal(win(p).directive,null)
 assert.ok(win(p).options.includes('armor'))
 assert.ok(chooseOrder(p.run,'armor'))
 assert.equal(win(p),null)
})
test('trial jeep expires without removing subsequent reinforcements',()=>{
 const p=profile('兵工厂')
 win(p)
 const r=win(p)
 assert.ok(chooseOrder(r,'jeep'))
 const b=battle(r)
 assert.equal(b.units[10].item.name,'武装吉普')
 assert.ok(b.reinforce(byName['步枪兵'],3))
 assert.equal(r.army.length,10)
 assert.deepEqual(win(p,b).army,Array(13).fill('步枪兵'))
 assert.equal(p.run.formation.length,13)
})
test('smoke starts on first damage, expires after 15 seconds and cannot retrigger',()=>{
 const r=profile().run
 r.directive='smoke'
 const b=battle(r),e={x:38,y:0,k:6,hp:100,phase:0}
 const hit=time=>{
  b.time=time;e.cd=0
  const hp=b.r.hp
  assault(e,b,.04,1)
  return hp-b.r.hp
 }
 const reduced=hit(6)
 assert.equal(b.smokeUntil,21)
 assert.equal(hit(20),reduced)
 assert.ok(hit(21)>reduced)
 assert.equal(b.smokeUntil,21)
})
test('lasso and group orders steer around base and buildings to separate positions',()=>{
 const b=battle(profile('兵工厂','矿场').run)
 assert.ok(insideLoop([{x:0,y:0},{x:10,y:0},{x:10,y:10},{x:0,y:10}],4,5))
 const marks=[]
 assert.equal(issue(b,[0,1],{x:-150,y:0},null,(unit,point)=>marks.push([unit,point])),2)
 assert.equal(marks.length,2)
 for(const [unit,point] of marks)assert.equal(point,unit.route[0])
 assert.notDeepEqual(marks[0][1],marks[1][1])
 const [a,c]=b.units
 for(let i=0;i<500;i++)for(const u of [a,c]){
  advance(u,.04)
  for(const t of b.targets)assert.ok(gap(t,u)>=padRadius+7.99)
 }
 assert.equal(a.x,-150)
 assert.ok(gap(a,c)>=16)
 assert.equal(c.route.length,0)
})
test('all stages have a forecast and test jumps grant no order',()=>{
 for(let zone=0;zone<12;zone++)for(let stage=0;stage<5;stage++)assert.ok(forecast({zone,stage}).axes)
 const r=profile().run
 r.stage=4;prepareStage(r,false)
 assert.equal(r.options,null)
})

test('manual patrol yields to explicit focus, rejects invalid targets and resumes after a kill',()=>{
 const r=profile('兵工厂','机场').run
 r.sandbox=true
 assert.ok(deploy(r,byName['战斗机']))
 const b=battle(r),plane=b.units.at(-1)
 b.step(.04)
 const marks=[]
 const record=(unit,point)=>marks.push(point)
 assert.equal(issue(b,[plane.army],{x:-130,y:-40},null,record),1)
 assert.deepEqual(marks,[{x:-130,y:-40}])
 b.step(.04)
 assert.equal(plane.target,null)
 const enemy=b.enemies[0]
 assert.equal(issue(b,[plane.army],enemy,enemy,record),1)
 assert.equal(marks.length,1)
 b.step(.04)
 assert.equal(plane.target,enemy)
 enemy.hp=0
 b.step(.04)
 assert.equal(plane.focus,null)
 assert.equal(issue(b,[0],enemy,enemy),0)
})
test('a full roster replaces an unselected jeep offer without rerolling other orders',()=>{
 const p=profile('兵工厂')
 win(p)
 const r=win(p)
 assert.ok(r.options.includes('jeep'))
 for(const n of [10,5,3,1])assert.ok(deploy(r,byName['步枪兵'],null,n))
 assert.deepEqual(r.options,['funds','salvo','smoke'])
 assert.equal(chooseOrder(r,'jeep'),false)
 assert.ok(chooseOrder(r,'salvo'))
 assert.ok(battle(r).guns[0].item.period<20/75)
})
test('the first five stages can be played through with live battle steps and save restores',()=>{
 let p=profile('兵工厂','矿场','机场')
 for(let i=1;i<=4;i++)assert.ok(upgradeCore(p.run))
 for(let i=0;i<5;i++){
  p=JSON.parse(JSON.stringify(p))
  if(i===2||i===4)assert.ok(chooseOrder(p.run,p.run.options[2]))
  while(deploy(p.run,byName['战斗机'],null)){}
  const b=battle(p.run)
  for(let j=0;j<b.count*1800&&!b.won&&!b.lost;j++)b.step(.04)
  assert.ok(b.won)
  settle(p,b)
 }
 assert.equal(p.run,null)
 assert.equal(p.cleared,1)
})
