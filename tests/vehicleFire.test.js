import test from 'node:test'
import assert from 'node:assert/strict'
import {battle,enter} from '../mini/campaign.js'
import {fresh} from '../mini/library.js'
import {inSector,traverseGun,armRound} from '../mini/vehicleFire.js'

function scenario(...army){
 const p=fresh()
 p.sandbox=true;enter(p,0)
 p.run.army=army
 p.run.mission.attack[0]=[[0],[]]
 const b=battle(p.run)
 b.guns[0].cd=999
 return b
}
test('heavy weapons deal damage once on arrival and guided rounds follow a moving target',()=>{
 for(const name of ['坦克','反坦克导弹车']){
  const b=scenario(name),u=b.units[0]
  Object.assign(u,{x:100,y:0,yaw:0,aim:0})
  const e={k:6,x:180,y:0,hp:5000,max:5000,d:180,phase:0,cd:999}
  b.enemies.push(e)
  for(let i=0;i<10&&!b.shots.length;i++)b.step(.04)
  const s=b.shots[0]
  assert.equal(s.gun,u)
  assert.equal(s.guided,name==='反坦克导弹车')
  assert.equal(s.damage,u.item.damage)
  if(s.guided)e.y+=48
  for(let i=0;i<20&&!s.arrived;i++){
   assert.equal(e.hp,5000)
   b.step(.04)
  }
  assert.ok(s.arrived)
  b.step(.04)
  assert.equal(e.hp,5000-u.item.damage)
 }
})
test('mount takes the short turn across pi, limits elevation and spreads a salvo',()=>{
 const u={x:0,y:0,aim:Math.PI-.02,weaponMode:'salvo'},e={x:-100,y:-2,k:6}
 assert.equal(traverseGun(u,e,.04),false)
 assert.ok(u.aim>Math.PI&&u.pitch<=.12)
 const offsets=new Set()
 for(let i=0;i<4;i++){
  const s={mode:'salvo',u:e.x,v:e.y}
  armRound(s,u,e,10)
  offsets.add(s.v)
 }
 assert.equal(offsets.size,4)
})
test('fixed cannon and bomb runs need a forward solution with room for releases',()=>{
 const u={x:0,y:0,item:{role:'fighter'},flight:{yaw:0}}
 assert.equal(inSector(u,{x:-100,y:0}),false)
 u.flight.yaw=Math.PI
 assert.equal(inSector(u,{x:-100,y:0}),true)
 u.item.role='carpet'
 assert.equal(inSector(u,{x:-45,y:0}),false)
})
test('late carrier and patrol plane both get slots when helper pool is saturated',()=>{
 for(const first of ['空中母舰','海上巡逻机']){
  const b=scenario(...Array(16).fill(first),first==='空中母舰'?'海上巡逻机':'空中母舰')
  for(const u of b.units)u.flight.age=2
  const late=b.units.at(-1)
  late.flight.age=0
  b.ops.step(.04,false)
  late.flight.age=2;b.time=.5
  b.ops.step(.04,false)
  assert.equal(b.ops.helpers.nodes.length,16)
  assert.ok(b.ops.helpers.active.some(h=>h.owner===late))
 }
})
