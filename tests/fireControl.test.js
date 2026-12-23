import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh} from '../mini/library.js'
import {enter,battle} from '../mini/campaign.js'
import {reload} from '../mini/fireControl.js'

function setup(n=3){
 const p=fresh();p.sandbox=true;enter(p,0)
 p.run.army=Array(10).fill('步枪兵')
 const b=battle(p.run);b.guns[0].cd=999
 for(const u of b.units)Object.assign(u,{x:50,y:0})
 for(let i=0;i<n;i++)b.enemies.push({k:6,x:75,y:(i-1)*4,d:75,hp:9999,max:9999,phase:1,cd:999})
 return b
}
function volley(b){
 const times=[]
 for(let i=0;i<11;i++){
  b.step(.02)
  times.push(b.units.filter(u=>u.fired===b.visualTime).length)
 }
 return times
}
test('ten nearby riflemen distribute automatic fire and stagger their first volley',()=>{
 const b=setup()
 const times=volley(b)
 assert.equal(times[0],1)
 assert.ok(Math.max(...times)<=3)
 assert.equal(times.reduce((a,b)=>a+b),10)
 const hits=b.enemies.slice(0,3).map(e=>(9999-e.hp)/12)
 assert.deepEqual(hits.sort(),[3,3,4])
 assert.deepEqual(volley(setup()),times)
})
test('a single threat and explicit focus still allow full concentration',()=>{
 for(const n of [1,3]){
  const b=setup(n),e=b.enemies[0]
  if(n===3)for(const u of b.units)u.focus=e
  volley(b)
  assert.equal(9999-e.hp,120)
 }
})
test('identical anti-air towers share nearby aircraft and drop destroyed targets',()=>{
 const p=fresh();p.sandbox=true;enter(p,0)
 for(let i=0;i<3;i++)p.run.land[i]={name:'激光防空塔',level:1}
 const b=battle(p.run),towers=b.targets.slice(1)
 for(let i=0;i<3;i++)b.enemies.push({k:13,x:88,y:i*3,d:88,hp:5000})
 b.defense.step(.02,1,1)
 assert.equal(new Set(towers.map(g=>g.lock)).size,3)
 const dead=towers[0].lock
 dead.hp=0
 b.defense.step(.02,1,1)
 assert.ok(towers.every(g=>g.lock?.hp>0))
})
test('paired reloads vary per unit while preserving nominal time at a fixed rate',()=>{
 for(const period of [.112,.32,2.95]){
  const g={army:1},h={army:2}
  for(let i=0;i<25;i++){
   const a=reload(g,period),b=reload(h,period)
   assert.notEqual(a,b)
   assert.ok(Math.abs(a+reload(g,period)-2*period)<1e-10)
   assert.ok(Math.abs(b+reload(h,period)-2*period)<1e-10)
  }
 }
})

test('sustained infantry fire retains fractional reload time across frame rates',()=>{
 const counts=[]
 for(const dt of [.04,1/30,1/60,1/120]){
  const p=fresh();enter(p,0)
  p.run.army=['机枪兵']
  const b=battle(p.run),u=b.units[0]
  b.guns[0].cd=999
  const enemy={k:6,x:75,y:0,d:75,hp:99999,max:99999,phase:1,cd:999}
  b.enemies.push(enemy)
  let n=0
  for(let i=0;i<Math.round(4.2/dt);i++){
   Object.assign(u,{x:50,y:0,focus:enemy})
   b.step(dt)
   if(u.fired===b.visualTime)n++
  }
  counts.push(n)
  assert.ok(Math.abs(n-4.2/u.item.period)<=1,counts.join(','))
 }
 assert.ok(Math.max(...counts)-Math.min(...counts)<=1)
})

test('every infantry weapon declares its cadence, range and target class',async()=>{
 const {items,byName}=await import('../mini/library.js')
 const {canAttack}=await import('../mini/command.js')
 for(const t of items.filter(t=>t.group===2&&t.damage)){
  assert.ok(t.period>0&&t.range>0&&['全域','地面','空中'].includes(t.target),t.name)
 }
 assert.equal(canAttack(byName['脉冲步兵'],{k:16}),true)
 assert.equal(canAttack(byName['磁轨射手'],{k:16}),false)
 assert.ok(byName['护盾卫士'].guard>byName['防爆兵'].guard)
})
