import test from 'node:test'
import assert from 'node:assert/strict'
import {beginPreview,wander} from '../mini/groundPatrol.js'
import {arrange,battle,enter} from '../mini/campaign.js'
import {tiles,padRadius} from '../mini/board.js'
import {fresh} from '../mini/library.js'
import {issue} from '../mini/command.js'

function setup(){
 const p=fresh()
 enter(p,0)
 const r=p.run
 r.army=['步枪兵','坦克','狙击兵','装甲车']
 r.land[0]={name:'矿场',level:1}
 arrange(r)
 return r
}
const distance=(u,v)=>Math.hypot(u.x-v.x,(u.y-v.y)*17/15)
test('idle patrols stay local, avoid sites and neighbors, and hand off without changing saved slots',()=>{
 const r=setup(),saved=JSON.stringify(r),poses=beginPreview(r)
 for(const u of r.formation)poses.push({...u,tx:u.x,ty:u.y})
 const moved=new Set()
 for(let frame=0;frame<1200;frame++){
  for(const [i,u] of poses.entries()){
   wander(r,poses,u,i,.04)
   if(u.moving)moved.add(i)
   assert.ok(distance(u,r.formation[i])<=(u.size===8?23:32)+1e-6)
   assert.ok(distance(u,tiles[0])>=padRadius+u.size-1e-6)
   for(const v of poses)if(v!==u)assert.ok(distance(u,v)>=v.size+u.size-1e-6)
  }
 }
 assert.equal(moved.size,4)
 assert.equal(JSON.stringify(r),saved)
 const b=battle(r)
 for(const u of b.units)assert.equal(distance(u,poses[u.army]),0)
})
test('intermission patrol yields to a direct command while units out of range keep walking during a wave',()=>{
 const b=battle(setup()),u=b.units[0]
 b.intermission=12
 for(let i=0;i<90;i++)b.step(.04)
 assert.ok(distance(u,b.r.formation[0])>0)
 assert.equal(issue(b,[0],{x:170,y:0}),1)
 b.step(.04)
 assert.equal(u.walk,null)
 const idle=b.units[2],before={...idle}
 b.ready()
 for(let i=0;i<100;i++)b.step(.04)
 assert.ok(b.enemies.length>0)
 assert.ok(distance(idle,before)>3)
})

test('patrol pauses for a live target, resumes after combat, and respects emplacement bonuses',async()=>{
 const {patrolIdle}=await import('../mini/groundPatrol.js')
 const b=battle(setup()),u=b.units[0],truck=b.units[1],observer=b.units[2]
 observer.item={stationary:true,damage:0}
 const enemy={hp:20}
 b.enemies.push(enemy)
 u.lock=enemy
 const from={...u},parked={...observer},start={...truck}
 let traveled=0
 for(let i=0;i<120;i++){
  b.visualTime+=.04
  patrolIdle(b,.04)
  traveled=Math.max(traveled,distance(start,truck))
 }
 assert.equal(distance(u,from),0)
 assert.equal(distance(observer,parked),0)
 assert.ok(traveled>8)
 enemy.hp=0;u.fired=b.visualTime
 b.enemies.length=0
 for(let i=0;i<12;i++){b.visualTime+=.04;patrolIdle(b,.04)}
 assert.equal(distance(u,from),0)
 for(let i=0;i<60;i++){b.visualTime+=.04;patrolIdle(b,.04)}
 assert.ok(distance(u,from)>5)
 assert.equal(issue(b,[0],{x:175,y:0}),1)
 b.step(.04)
 assert.equal(u.walk,null)
 assert.ok(u.route.length)
})
