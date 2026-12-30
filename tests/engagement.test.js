import test from 'node:test'
import assert from 'node:assert/strict'
import {battle,enter,settle} from '../mini/campaign.js'
import {fresh,byName,population} from '../mini/library.js'
import {assault} from '../mini/assault.js'
import {supportTick} from '../mini/specialists.js'
function setup(...names){
 const p=fresh();enter(p,0);p.run.army=names
 const b=battle(p.run)
 for(const [i,u] of b.units.entries()){
  u.x=132-i*4;u.y=0
  if(u.flight)u.flight.age=2
 }
 return b
}
function attack(b,k=6,x=150){
 const e={k,x,y:0,d:x,hp:500,max:500,phase:0,cd:0}
 b.enemies.push(e)
 assault(e,b,.04,1)
 return e
}
test('nearby soldier takes direct damage without damaging HQ or double charging guard',()=>{
 const b=setup('步枪兵','步枪兵'),u=b.units[0],hp=b.r.hp
 const e=attack(b)
 assert.equal(e.target,u)
 assert.equal(u.max-u.hp,Math.max(1,Math.round(12*b.offense()*.35)))
 assert.equal(u.guard,u.guardMax)
 assert.equal(b.r.hp,hp)
 assert.equal(b.shots[0].end,32)
 assert.equal(attack(b).target,b.units[1])
 b.impact(u,1000)
 assault(e,b,.04,1)
 assert.equal(e.target,b.units[1])
})
test('weapon roles distinguish armor, infantry, aircraft, snipers and siege',()=>{
 const b=setup('步枪兵','坦克','战斗机')
 assert.equal(attack(b,9).target,b.units[1])
 assert.equal(attack(b,8).target,b.units[0])
 assert.equal(attack(b,15).target,b.units[2])
 assert.equal(attack(b,16).target,b.units[2])
 assert.equal(attack(b,32).target,b.targets[0])
 const c=setup('步枪兵','狙击兵')
 assert.equal(attack(c,7).target,c.units[1])
})
test('a retreating target cannot drag attackers away indefinitely',()=>{
 const b=setup('步枪兵'),e=attack(b)
 b.units[0].x=198;b.time=4
 assault(e,b,.04,1)
 assert.equal(e.target,b.targets[0])
 assert.ok(e.marchUntil>b.time)
 assert.equal(b.units[0].attackers,0)
})
test('ground casualty releases population and keeps following flight and selection in sync',()=>{
 const b=setup('步枪兵','战斗机','坦克'),[u,plane,tank]=b.units
 const pop=population(b.r)
 b.selected=[0,1,2]
 b.impact(u,999);b.impact(u,999)
 b.step(.04)
 assert.equal(b.fallen.filter(v=>v.ally).length,1)
 assert.equal(population(b.r),pop-1)
 assert.equal(b.r.flights[0],plane.flight)
 assert.equal(plane.flight.slot,0)
 assert.equal(b.units[1],tank)
 assert.deepEqual(b.selected,[0,1])
 b.impact(plane,999);b.step(.04)
 assert.equal(b.r.flights[0],undefined)
 assert.deepEqual(b.r.army,['坦克'])
 assert.equal(b.fallen.find(v=>v.ally&&v.k===16).spec,byName['战斗机'])
})
test('support auras stay active only while alive and never revive casualties',()=>{
 const b=setup('弹药兵','步枪兵','坦克')
 const [ammo,u]=b.units
 supportTick(b)
 assert.equal(b.support.reload,12)
 b.impact(ammo,500);supportTick(b)
 assert.equal(ammo.hp,0)
 assert.equal(b.support.reload,0)
 b.impact(u,500);supportTick(b)
 assert.equal(u.hp,0)
})
test('destroyed loaner does not remove the next reinforcement on settlement',()=>{
 const p=fresh();enter(p,0)
 p.run.directive='jeep';p.run.sandbox=true
 p.run.land[0]={name:'兵工厂',level:1}
 const b=battle(p.run)
 const loan=b.units[b.trial]
 assert.ok(b.reinforce(byName['机枪兵']))
 b.impact(loan,9999);b.step(.04)
 assert.equal(b.trial,null)
 b.won=true;settle(p,b)
 assert.equal(p.run.army.at(-1),'机枪兵')
 assert.ok(!p.run.army.includes('武装吉普'))
})

test('tank tracks kill infantry on the path but spare adjacent troops and vehicles',()=>{
 const b=setup('步枪兵','步枪兵','坦克','战斗机')
 const [foot,side,truck,plane]=b.units
 for(const u of b.units)u.x=224
 side.y=14
 const e={k:12,x:240,y:0,d:240,entryEnd:201,entryX:1,entryY:0,phase:0}
 b.enemies.push(e)
 assault(e,b,2,1)
 assert.equal(foot.hp,0)
 assert.ok(foot.spent&&b.ops.spent)
 for(const u of [side,truck,plane])assert.equal(u.hp,u.max)
 assert.equal(b.fallen.length,1)
})

test('a tank continues through a rifleman instead of stopping to shoot him',()=>{
 const b=setup('步枪兵')
 const e=attack(b,12,165)
 for(let i=0;i<100&&!b.units[0].spent;i++)assault(e,b,.04,1)
 assert.equal(b.units[0].hp,0)
 assert.equal(e.target,b.targets[0])
})

test('siege boss interrupts a building attack and stops until the blocking defender dies',()=>{
 const b=setup('步枪兵','战斗机')
 const [u,jet]=b.units
 u.hp=1;jet.x=140
 const e={k:54,x:147,y:0,d:147,phase:0,hp:100,max:100,cd:.2,target:b.targets[0],review:10}
 b.enemies.push(e)
 for(let i=0;i<150&&u.hp;i++){
  b.time+=.04
  assault(e,b,.04,1)
  assert.equal(e.target,u)
  assert.equal(e.x,147)
  assert.equal(e.y,0)
 }
 assert.equal(u.hp,0)
 assault(e,b,.04,1)
 assert.ok(e.x<147)
 assert.equal(e.target,b.targets[0])
})
