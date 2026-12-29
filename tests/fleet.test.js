import test from 'node:test'
import assert from 'node:assert/strict'
import {bench} from '../scripts/benchmark-fleet.mjs'
import {air} from '../battle/catalog.js'
import {fleet} from '../mini/fleet.js'
import {items,byName,fresh,rank,slotsFor,lines} from '../mini/library.js'
import {migrateFleet} from '../mini/testing.js'
import {battle,enter,deploy,need,arrange} from '../mini/campaign.js'
import {departures} from '../mini/egress.js'
import {intercept} from '../mini/patrol.js'
import {supportTick,supportState} from '../mini/specialists.js'

const vehicles=items.filter(t=>t.group===3)
const flying=t=>air(t.icon-5)
test('fleet catalog covers 28 ground and 15 air with stable old save keys',()=>{
 assert.equal(vehicles.length,43)
 assert.equal(vehicles.filter(flying).length,15)
 assert.equal(fleet.length,38)
 assert.equal(new Set(fleet.map(t=>t.hull+':'+t.payload)).size,38)
 assert.equal(new Set(fleet.map(t=>t.sheet)).size,38)
 assert.equal(byName.装甲回收车.salvage,45)
 assert.equal(byName.装甲回收车.mechanic,undefined)
 for(const name of ['武装吉普','坦克','装甲车','直升机','战斗机'])assert.ok(vehicles.includes(byName[name]))
 for(const t of fleet){
  assert.ok(t.sheet>=0&&t.sheet<49&&t.info&&t.cost>0)
  assert.ok(!t.damage||t.period>0&&t.range>0,t.name)
  assert.equal(slotsFor({},t),t.population)
  assert.equal(slotsFor({sandbox:true},t),t.population)
  const p=fresh()
  if(t.source){
   assert.equal(lines[t.source].split(' ')[t.level-2],t.name)
   p.cleared=12
   p.levels[t.source]=t.level-1
   assert.equal(rank(p,t.name),0)
   p.levels[t.source]++
  }else{
   if(t.zone)assert.equal(rank(p,t.name),0)
   p.cleared=t.zone
   enter(p,0)
   assert.equal(need(p.run,t),'需建'+t.factory)
  }
  assert.ok(rank(p,t.name),t.name)
 }
})
test('all models deploy, depart from gates or take off, and accept live reinforcement',()=>{
 for(const t of vehicles){
  const p=fresh();p.sandbox=true;enter(p,0)
  const r=p.run
  assert.ok(deploy(r,t),t.name)
  assert.equal(!!r.flights?.[0],flying(t),t.name)
  assert.equal(!!departures(r)?.has(0),!flying(t),t.name)
  const b=battle(r)
  assert.ok(b.reinforce(t,3),t.name)
  assert.equal(b.units.length,4)
  for(let j=0;j<40;j++)b.step(.04)
  for(const u of b.units){
   assert.equal(!!u.flight,flying(t))
   assert.ok(Number.isFinite(u.x+u.y+u.strength+u.rate),t.name)
  }
 }
})
test('air interceptors ignore ground targets, bombers ignore aircraft, support stays on patrol',()=>{
 const f={x:0,y:0},land={k:12,x:1,y:1,d:1,hp:10,assigned:0},jet={...land,k:16,x:60}
 assert.equal(intercept(f,[land,jet],byName.截击机),jet)
 assert.equal(intercept(f,[land,jet],byName.轰炸机),land)
 assert.equal(intercept(f,[land],byName.截击机),null)
 assert.equal(intercept(f,[jet],byName.无人运输机),null)
})
test('strongest active aura wins and cannot take effect before exit or takeoff',()=>{
 const radar={item:byName.雷达车,strength:1,deploying:true},plane={item:{hull:"drone",sight:12},strength:1,flight:{age:0}}
 const b={units:[radar,plane],support:supportState()}
 supportTick(b,false);assert.equal(b.support.sight,0)
 plane.flight.age=2;supportTick(b,false);assert.equal(b.support.sight,12)
 radar.deploying=false;supportTick(b,false);assert.equal(b.support.sight,15)
})
test('all variants cache both detail levels, stay finite and submit matching geometry',()=>{
 const totals=[]
 for(const multi of [true,false]){
  const {measure,units}=bench(multi,fleet)
  const near=measure(false),far=measure(true)
  assert.ok(far.triangles<near.triangles*.6)
  assert.ok(near.instances<=fleet.length*2.5)
  if(multi)assert.equal(near.batches,1)
  assert.equal(measure(false).allocated,far.allocated)
  assert.deepEqual(measure(true),far)
  for(const u of units)assert.ok(u.tip.every(Number.isFinite),u.spec.name)
  totals.push([near.triangles,far.triangles,near.instances])
 }
 assert.deepEqual(totals[0],totals[1])
})
test('24 identical vehicles stay within the mobile geometry and draw budgets',()=>{
 for(const name of ['截击机','火箭炮车'])for(const multi of [true,false]){
  const {measure}=bench(multi,Array(24).fill(byName[name]))
  const near=measure(false),far=measure(true)
  assert.equal(near.batches,multi?1:2)
  assert.equal(far.batches,multi||name==='截击机'?1:2)
  assert.ok(near.triangles<=25000&&far.triangles<=11000)
 }
})
test('rocket salvo hits ground four times, respects blind zone and never splashes jets',()=>{
 const p=fresh();p.sandbox=true;enter(p,0)
 p.run.army=['火箭炮车']
 const b=battle(p.run),g=b.units[0]
 b.guns[0].cd=100
 const enemy=(k,dx)=>({k,x:g.x+dx,y:g.y,hp:5000,d:1,phase:0})
 const close=enemy(12,10),target=enemy(12,-105),jet=enemy(16,-105)
 b.enemies.push(close,target,jet)
 for(let j=0;j<12;j++)b.step(.04)
 assert.equal(target.hp,5000) // Slew before launch, then wait for impact.
 for(let j=0;j<65&&target.hp>5000-4*g.item.damage;j++)b.step(.04)
 assert.equal(close.hp,5000)
 assert.equal(jet.hp,5000)
 assert.equal(target.hp,5000-4*g.item.damage)
 assert.ok(g.cd>3)
})

test('retired units release slots once while retaining flight state, training cleanup and blueprint gates',()=>{
 const retired=['预警机','重型吊运直升机','运输直升机','战术运输机','折跃运输机','空中加油机','侦察无人机','电子战机','侦察机','通信中继机',
  '医疗兵','工兵','救护兵','维修兵','战地消防组','搜救组','纳米医疗兵','抢修车','轮式救护车','消防车','重型运输车','救援直升机','消防直升机','维修蜂群']
 for(const name of retired)assert.equal(byName[name],undefined)
 assert.equal(byName.航空浮台.level,4)
 assert.equal(byName.空中母舰.level,5)
 assert.equal(byName.诱饵机群.level,2)
 assert.equal(byName.拦截蜂群.level,3)
 assert.equal(byName.攻城蜂群.level,4)
 assert.equal(byName.护盾卫士.level,2)
 assert.equal(byName.重力控制兵.level,3)
 assert.equal(byName.蜂群指挥官.level,4)
 assert.equal(byName.无人运输机.zone,2)
 assert.equal(byName.倾转旋翼机.zone,1)
 const p=fresh();enter(p,0)
 const r=p.run
 r.army=['战斗机','坦克','无人运输机']
 arrange(r)
 const cash=r.cash
 r.army=[...retired,'战斗机','坦克','无人运输机','步枪兵']
 r.training={医疗兵:3,步枪兵:2}
 r.squadStart=27;r.bearings={0:1,25:0,26:1.2}
 r.flights={0:{},24:r.flights[0],26:{...r.flights[2],age:19}}
 assert.ok(migrateFleet(r))
 assert.equal(r.cash,cash+4490)
 assert.deepEqual(r.army,['战斗机','坦克','无人运输机','步枪兵'])
 assert.deepEqual(r.training,{步枪兵:2})
 assert.equal(r.squadStart,3)
 assert.deepEqual(r.bearings,{1:0,2:1.2})
 assert.equal(r.flights[2].age,19)
 assert.deepEqual(Object.values(r.flights).map(f=>f.slot),[0,2])
 assert.equal(migrateFleet(r),false)
 assert.equal(r.cash,cash+4490)
 battle(r).step(.04)
 const trainingOnly={army:['步枪兵'],training:{工兵:2,步枪兵:2}}
 assert.ok(migrateFleet(trainingOnly))
 assert.deepEqual(trainingOnly.training,{步枪兵:2})
 assert.equal(migrateFleet(trainingOnly),false)
 const sandbox={army:retired,flights:{1:{}},sandbox:true,cash:0}
 assert.ok(migrateFleet(sandbox))
 assert.deepEqual(sandbox.army,[])
 assert.equal(sandbox.flights,undefined)
 assert.equal(sandbox.cash,0)
})
