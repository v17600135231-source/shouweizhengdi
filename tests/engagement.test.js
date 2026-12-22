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
 assert.equal(u.max-u.hp,4)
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
test('medical support restores wounds, never revives casualties',()=>{
 const b=setup('医疗兵','步枪兵','维修兵','坦克')
 const [,u,,v]=b.units
 b.impact(u,40);b.impact(v,50)
 supportTick(b,true)
 assert.equal(u.hp,u.max-26)
 assert.equal(v.hp,v.max-24)
 b.impact(u,500);supportTick(b,true)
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
