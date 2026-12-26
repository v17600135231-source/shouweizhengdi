import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,byName,population} from '../mini/library.js'
import {acquire,battle,deploy,enter,improve} from '../mini/campaign.js'
import {dismantle} from '../mini/facilities/service.js'
import {capacity,freeSlots} from '../mini/population.js'
import {hudStats} from '../mini/hudStats.js'
import {patrolGrid,wander} from '../mini/groundPatrol.js'
import {minimap} from '../mini/minimap.js'
import {mid} from '../battle/map.js'
import {fireAssignments,rememberScan,stillClear} from '../mini/fireControl.js'

test('patrol grid matches exhaustive collision tests across cell boundaries and roster changes',()=>{
 const p=fresh();enter(p,0)
 const a=Array.from({length:96},(_,i)=>({x:(i%12-6)*29,y:(Math.floor(i/12)-4)*27,
  size:i%5?8:16,flight:i%19===0,deploying:i%17===0}))
 const b=structuredClone(a)
 let crossings=0
 for(let frame=0;frame<480;frame++){
  if(frame===220){a.splice(9,6);b.splice(9,6)}
  const grid=patrolGrid(b)
  assert.ok(grid)
  for(let i=0;i<a.length;i++){
   if(a[i].flight||a[i].deploying)continue
   const old=Math.floor(a[i].x/40)
   wander(p.run,a,a[i],i,.04)
   wander(p.run,b,b[i],i,.04,grid)
   if(old!==Math.floor(a[i].x/40))crossings++
  }
 }
 assert.ok(crossings>20)
 assert.deepEqual(a,b)
})

test('staggered scans expire immediately on movement into range, new threats or range upgrades',()=>{
 const guns=[{x:0,y:0,army:0},{x:0,y:0,army:1}]
 const b={guns,enemies:[{x:110,y:0}],time:1}
 fireAssignments(b)
 for(const g of guns)rememberScan(b,g,null,110**2)
 const [g,h]=guns
 assert.notEqual(g.clearUntil,h.clearUntil)
 assert.ok(stillClear(b,g,100))
 assert.ok(!stillClear(b,g,111))
 g.x=11
 assert.ok(!stillClear(b,g,100))
 b.enemies[0].x=99;fireAssignments(b)
 assert.ok(!stillClear(b,h,100))
 rememberScan(b,h,null,150**2)
 b.enemies[0]={x:20,y:0}
 fireAssignments(b)
 assert.ok(!stillClear(b,h,100))
})

test('turrets drop cached locks when the target dies, leaves range or receives a manual override',()=>{
 const p=fresh();enter(p,0);p.run.army=['坦克']
 const b=battle(p.run),u=b.units[0]
 b.guns[0].offline=true // isolate the tank from HQ fire distribution
 Object.assign(u,{x:50,y:0,yaw:Math.PI,aim:Math.PI})
 const targets=[65,78,88].map(x=>({k:6,x,y:0,d:x,hp:9999,max:9999,phase:1,cd:999}))
 b.enemies.push(...targets)
 b.step(.01)
 assert.equal(u.lock,targets[0])
 u.cd=0;targets[0].hp=0;b.step(.01)
 assert.equal(u.lock,targets[1])
 u.cd=0;targets[1].x=500;b.step(.01)
 assert.equal(u.lock,targets[2])
 u.cd=0;targets[1].x=70;u.focus=targets[1];b.step(.01)
 assert.equal(u.lock,targets[1])
})

test('HUD follows construction, upgrades, refit rewards, recruitment and demolition without saving caches',()=>{
 const p=fresh();p.sandbox=true;enter(p,0)
 const r=p.run
 function check(){
  const before=JSON.stringify(r),stats=hudStats(r)
  assert.equal(stats.occupied,population(r))
  assert.equal(stats.limit,capacity(r))
  assert.equal(stats.available,freeSlots(r))
  assert.equal(hudStats(r),stats)
  assert.equal(JSON.stringify(r),before)
  return stats
 }
 const initial=check()
 assert.ok(acquire(r,0)&&deploy(r,byName.兵工厂,0))
 assert.notEqual(check(),initial)
 assert.ok(improve(r,0));check()
 assert.ok(deploy(r,byName.步枪兵,null,3));check()
 r.endless=true;r.defended=10;r.battleSlots=7;check()
 r.tier=1;check()
 assert.ok(acquire(r,1)&&deploy(r,byName.雷达站,1))
 assert.ok(check().radar)
 assert.ok(dismantle(r,1,r.land[1]))
 assert.equal(check().radar,false)
})

test('minimap throttles only markers while camera, roster and boss changes remain immediate',()=>{
 let now=0,projections=0,redraws=0
 const noop=()=>{}
 const ctx=()=>new Proxy({arc(){redraws++}},{get:(o,k)=>o[k]||noop})
 const screen=ctx(),map=minimap(()=>{const c=ctx();return {getContext:()=>c}},()=>now)
 const radar={revision:0,ground(){projections++;return [mid,0]},units:[{t:0,x:mid,y:0}]}
 const draw=()=>map.draw(screen,{radar},840,420)
 for(let i=0;i<60;i++){now=i*1000/60;radar.revision++;draw()}
 assert.equal(projections,240)
 assert.equal(redraws,15)
 radar.boss={};draw()
 assert.equal(redraws,16)
 radar.units.push({t:1,x:mid,y:14});draw()
 assert.equal(redraws,18)
})
