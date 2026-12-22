import test from 'node:test'
import assert from 'node:assert/strict'
import {vehicle} from '../battle/catalog.js'
import {spacingGrid,moved,separation} from '../mini/spacing.js'
import {battle,enter} from '../mini/campaign.js'
import {departures} from '../mini/egress.js'
import {fresh,byName} from '../mini/library.js'

// Baseline scans in roster order. Tiny rounding differences in steering can
// otherwise become different target choices several seconds later.
function reference(list,e,dx,dy){
 let turn=.17
 for(const q of list){
  if(q===e||q.hp<=0)continue
  const x=q.x-e.x,y=(q.y-e.y)*17/15
  const space=e.finalBoss||q.finalBoss?(e.moving?39:42):
   vehicle(e.k)||vehicle(q.k)?(e.moving?25:27):(e.moving?14:17)
  if(x*x+y*y>=space*space)continue
  if(e.moving){
   if(x*dx+y*dy>0)turn+=x*dy-y*dx>=0?.52:-.52
  }else turn+=(x*dy-y*dx>=0?-1:1)*(space-Math.hypot(x,y))
 }
 return turn
}
test('avoidance matches ordered scan across signed cells, mask boundaries, deaths and reinforcements',()=>{
 const b={time:0,enemies:[]}
 for(const n of [1,16,31,32,33,63,64,65,96,137,42,30]){
  const list=b.enemies
  if(n<list.length)list.splice(1,list.length-n)
  while(list.length<n){
   const i=list.length
   list.push({k:i%4?6:12,hp:i%9,finalBoss:i%29===0,moving:i%2,x:i%3?i%14*12-84:672,y:i%7*17-43})
  }
  b.time++
  for(let i=n-1;i>=0;i--){
   const e=list[i],g=spacingGrid(b)
   const actual=separation(g,list,e,4,-3,vehicle(e.k),.17)
   assert.ok(Math.abs(actual-reference(list,e,4,-3))<1e-10)
   e.x+=48;e.y-=47
   moved(g,e)
  }
 }
})
test('a mixed casualty batch preserves live slots, selection order, portal queues and aircraft',()=>{
 const p=fresh();p.sandbox=true;enter(p,0)
 p.run.army=['步枪兵','战斗机','机枪兵','坦克','战斗机','狙击兵']
 p.run.bearings={0:1,2:0,3:2,5:3}
 p.run.squadIssued=true
 p.run.land[0]={name:'兵工厂',level:1}
 const b=battle(p.run)
 assert.ok(b.reinforce(byName['步枪兵'],3))
 const prior=b.units.slice(),queue=departures(b.r),exit=queue.get(8)
 assert.ok(exit)
 b.selected=[5,1,2,4,0]
 for(const i of [0,1,3])b.impact(prior[i],9999)
 b.step(.01)
 assert.deepEqual(b.selected,[2,0,1])
 assert.equal(queue.get(5),exit)
 assert.equal(queue.has(8),false)
 assert.equal(b.r.bearings[0],0)
 assert.equal(b.r.bearings[2],3)
 assert.equal(b.r.flights[1],prior[4].flight)
 assert.deepEqual(Object.keys(b.r.flights),['1'])
 for(const [j,id] of [2,4,5,6,7,8].entries()){
  assert.equal(b.units[j],prior[id])
  assert.equal(b.guns[b.targets.length+j],prior[id])
  assert.equal(b.units[j].army,j)
  assert.equal(b.r.army[j],prior[id].item.name)
 }
 assert.equal(b.fallen.length,3)
 assert.equal(b.fallen[0].target,undefined)
})
