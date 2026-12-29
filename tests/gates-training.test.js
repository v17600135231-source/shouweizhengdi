import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,items,byName} from '../mini/library.js'
import {enter,battle,settle,deploy,acquire,tiles} from '../mini/campaign.js'
import {train,trainingCost} from '../mini/infantry.js'
import {perimeter,departures,travel} from '../mini/egress.js'
import {refreshGrid} from '../mini/facilities/effects.js'
import {outpost} from '../battle/defense.js'
import {map,mid} from '../battle/map.js'

function setup(sandbox=true){
 const p=fresh()
 p.sandbox=sandbox
 enter(p,0)
 return p
}
test('all infantry classes share upgrades across deployments, without stacking refreshes or modifying models',()=>{
 const troops=items.filter(t=>t.group===2)
 assert.equal(troops.length,33)
 for(const t of troops){
  const p=setup(),icon=t.icon
  assert.ok(deploy(p.run,t,null,3),t.name)
  const b=battle(p.run)
  for(let level=2;level<=5;level++){
   assert.ok(b.trainClass(t))
   assert.ok(b.units.every(u=>u.level===level))
  }
  refreshGrid(b)
  const u=b.units[0]
  assert.equal(u.item.icon,icon)
  assert.equal(u.strength,1.6)
  assert.equal(u.march,1.2*(t.pace||1))
  assert.equal(u.rate,1.24)
  assert.equal(u.reach,1.1)
  assert.equal(b.trainClass(t),false)
  assert.ok(b.reinforce(t,1))
  assert.equal(b.units.at(-1).level,5)
  assert.equal(b.trainClass(byName['坦克']),false)
  b.r.hp-=200
  b.step(1)
  b.won=true
  settle(p,b)
  assert.equal(p.run.stage,1)
  assert.equal(JSON.parse(JSON.stringify(p.run)).training[t.name],5)
 }
})
test('one charge covers every matching soldier, with atomic rejection on insufficient funds',()=>{
 const {run:r}=setup(false),t=byName['步枪兵']
 r.army=['步枪兵','步枪兵','机枪兵']
 r.cash=trainingCost(r,t)-1
 assert.equal(train(r,t),false)
 assert.equal(r.training,undefined)
 r.cash++
 const b=battle(r)
 assert.ok(b.trainClass(t))
 assert.equal(b.r.cash,0)
 assert.deepEqual(b.units.map(u=>u.level),[2,2,1])
 assert.equal(r.training,undefined)
 assert.equal(b.trainClass(t),false)
})
test('full base only exposes the outer ring and has no physical gates',()=>{
 const land=tiles.map(()=>({name:'矿场'}))
 const faces=perimeter({land})
 assert.equal(faces.filter(f=>f.exposed).length,18)
 assert.ok(faces.every(f=>!('gate' in f)))
})
test('three portals open for initial infantry, preserve motion at battle start and route around walls',()=>{
 const {run:r}=setup()
 assert.ok(acquire(r,1))
 assert.ok(deploy(r,byName['兵工厂'],1))
 assert.equal(departures(r).size,10)
 travel(r,.7)
 assert.equal(departures(r).portals.length,3)
 assert.ok(departures(r).portals.every(p=>p.age>0))
 travel(r,.25)
 const x=departures(r).get(0).x,b=battle(r)
 assert.equal(departures(b.r).get(0).x,x)
 assert.ok(b.reinforce(byName['坦克'],3))
 assert.ok(b.reinforce(byName['战斗机'],1))
 assert.equal(departures(b.r).size,13)
 const fort=outpost(map)
 fort.sites[1].owned=true
 fort.place(2,fort.sites[1],Infinity)
 for(let i=0;i<380;i++){
  travel(b.r,.05,b.units)
  for(const q of departures(b.r)?.values()??[]){
   assert.equal(fort.groundHeight(mid+q.x/.17,q.y/.15),0)
  }
 }
 assert.equal(departures(b.r),undefined)
 for(const u of b.units)if(!u.flight){
  assert.equal(u.deploying,false)
  assert.equal(u.x,b.r.formation[u.army].x)
  assert.equal(u.y,b.r.formation[u.army].y)
 }
})
test('squad population limits are atomic, including the last free slot',()=>{
 const p=setup(),r=p.run
 assert.ok(deploy(r,byName['山地步兵'],null,10))
 assert.ok(deploy(r,byName['前沿观察组'],null,3))
 assert.equal(deploy(r,byName['前沿观察组'],null,3),false)
 assert.equal(r.army.length,13)
 assert.ok(deploy(r,byName['蜂群指挥官']))
 assert.equal(deploy(r,byName['步枪兵']),false)
})
test('support upgrades scale active specialist auras and preserve damage across refresh',()=>{
 const {run:r}=setup()
 acquire(r,1);deploy(r,byName['矿场'],1)
 r.army=['侦察兵','步枪兵','通信兵','电子战兵','弹药兵','烟幕兵']
 const b=battle(r)
 b.units[1].guard=12
 b.targets[1].hp-=100
 for(const name of ['侦察兵','通信兵','电子战兵','弹药兵'])assert.ok(b.trainClass(byName[name]))
 b.step(1)
 assert.equal(b.units[1].guard,12)
 assert.equal(b.targets[1].hp,b.targets[1].max-100)
 assert.ok(Math.abs(b.support.sight-6.9)<.01)
 assert.ok(Math.abs(b.support.towerSpeed-11.5)<.01)
 assert.ok(Math.abs(b.support.delay-13.8)<.01)
 assert.ok(Math.abs(b.support.reload-13.8)<.01)
 assert.equal(b.support.cover,12)
})
test('exits follow expansion and airborne deployments launch from their own pad',()=>{
 const {run:r}=setup()
 deploy(r,byName['步枪兵'])
 const first=departures(r).get(0).portal
 acquire(r,1);deploy(r,byName['机场'],1)
 assert.notEqual(departures(r).get(0).portal,first)
 for(const name of ['战斗机','直升机'])assert.ok(deploy(r,byName[name]))
 assert.equal(departures(r).size,1)
 for(const f of Object.values(r.flights)){
  assert.equal(f.pad,1)
  assert.equal(f.x,tiles[1].x)
  assert.equal(f.y,tiles[1].y)
  assert.ok(f.height>10&&f.clearance>f.height)
 }
})
test('a new wall does not teleport units that are already outside the portal',()=>{
 const {run:r}=setup()
 deploy(r,byName['步枪兵'])
 travel(r,1)
 const q=departures(r).get(0)
 const {x,y}=q
 acquire(r,0)
 deploy(r,byName['矿场'],0)
 assert.equal(departures(r).get(0).x,x)
 assert.equal(departures(r).get(0).y,y)
})

test('portals share one reusable batch, split ten soldiers across sectors, and close after departure',async()=>{
 const {Scene}=await import('three')
 const {portalBatch}=await import('../battle/portals.js')
 const scene=new Scene(),render=portalBatch(scene)
 const {run:r}=setup()
 deploy(r,byName['步枪兵'],null,10)
 const active=departures(r),mesh=scene.children[0],stream=mesh.geometry.attributes.exitData
 assert.equal(scene.children.length,1)
 assert.equal(new Set([...active.values()].map(q=>q.portal)).size,3)
 travel(r,.47)
 render(active.portals)
 assert.equal(mesh.geometry.instanceCount,3)
 for(const p of active.portals)for(const q of active.portals)if(q!==p)
  assert.ok(Math.hypot(p.x-q.x,(p.y-q.y)*17/15)>80)
 assert.ok(stream.getZ(0)<0)
 for(let i=0;i<250;i++)travel(r,.04)
 render(departures(r)?.portals)
 assert.equal(mesh.visible,false)
 deploy(r,byName['坦克'],null,3)
 travel(r,.47)
 render(departures(r).portals)
 assert.equal(mesh.geometry.attributes.exitData,stream)
 assert.ok(stream.getZ(0)>0)
})

test('later reinforcements prefer visible sectors and re-light occupied gates during combat',()=>{
 const {run:r}=setup(),b=battle(r),troop=byName['步枪兵']
 const cost=(x,y)=>y>0?240:0
 assert.ok(b.reinforce(troop,1,cost))
 assert.ok(departures(b.r).get(0).y<=0)
 for(let i=0;i<100;i++)travel(b.r,.04,b.units)
 assert.equal(departures(b.r)?.portals.length??0,0)
 assert.ok(b.reinforce(troop,10,cost))
 const exits=departures(b.r)
 assert.equal(exits.portals.length,3)
 for(let i=0;i<18;i++)travel(b.r,.04,b.units)
 assert.ok(b.reinforce(troop,1,cost))
 const q=exits.get(11)
 assert.equal(exits.portals.length,3)
 assert.ok(exits.portals.includes(q.portal))
 const pulse=q.portal.pulse
 assert.equal(pulse,q.portal.age)
 assert.ok(q.portal.until>pulse-q.age)
 for(let i=0;i<200&&q.age<0;i++)travel(b.r,.04,b.units)
 assert.ok(q.age>=0)
 assert.ok(q.portal.pulse>pulse)
 assert.ok(exits.portals.includes(q.portal))
 for(let i=0;i<550;i++)travel(b.r,.04,b.units)
 assert.equal(departures(b.r),undefined)
})

test('separate scene and game bundles see one transient portal queue across battle start',async()=>{
 const scene=await import('../mini/egress.js?scene')
 const {beginPreview}=await import('../mini/groundPatrol.js?scene')
 const {run:r}=setup()
 beginPreview(r)
 assert.ok(deploy(r,byName.步枪兵,null,3))
 const queue=scene.departures(r)
 assert.equal(queue,departures(r))
 assert.equal(queue.size,3)
 assert.ok(queue.get(0).age<0)
 assert.equal(JSON.parse(JSON.stringify(r)).portalQueue,undefined)
 const b=battle(r)
 assert.equal(scene.departures(b.r),queue)
 assert.equal(scene.departures(r),undefined)
 assert.ok(b.units.every(u=>u.deploying))
 b.step(.2)
 assert.ok(queue.portals[0].age>0&&queue.get(0).age<0)
 assert.ok(b.reinforce(byName.坦克))
 assert.equal(scene.departures(b.r).get(3),departures(b.r).get(3))
})

function contact(name){
 const {run:r}=setup()
 r.mission.attack[0]=[[0],[]]
 const b=battle(r)
 b.guns[0].cd=999
 assert.ok(b.reinforce(byName[name]))
 const q=departures(b.r).get(0),u=b.units[0]
 const e={k:6,hp:50000,max:50000,cd:999,phase:0,d:175,
  x:q.x+q.portal.dx*106,y:q.y+q.portal.dz*106*15/17}
 b.enemies.push(e)
 return {b,u,e,q}
}
test('reinforcements stop, fire before reaching their post and resume when the threat leaves',()=>{
 for(const name of ['步枪兵','机枪兵','狙击兵','坦克','坦克歼击车']){
  const {b,u,e,q}=contact(name)
  for(let i=0;i<50&&!u.fired;i++){
   if(u.deploying)assert.equal(e.hp,50000)
   b.step(.04)
  }
  assert.ok(u.fired&&u.arriving&&!u.deploying,name)
  const x=u.x,y=u.y
  for(let i=0;i<5;i++)b.step(.04)
  assert.equal(u.x,x);assert.equal(u.y,y)
  assert.ok(e.hp<50000,name)
  e.x=1000
  for(let i=0;i<160&&u.arriving;i++)b.step(.04)
  assert.equal(u.arriving,false,name)
  assert.equal(q.route.length,0)
  assert.equal(u.walk?.x??u.x,b.r.formation[0].x)
  assert.equal(u.walk?.y??u.y,b.r.formation[0].y)
 }
})
test('manual movement supersedes an interrupted reinforcement route',async()=>{
 const {issue}=await import('../mini/command.js')
 const {b,u}=contact('步枪兵')
 for(let i=0;i<40&&!u.fired;i++)b.step(.04)
 assert.ok(u.arriving)
 assert.equal(issue(b,[0],{x:100,y:75}),1)
 const goal=u.route[0]
 b.step(.04)
 assert.ok(!departures(b.r)?.has(0))
 assert.equal(u.route[0],goal)
 assert.equal(u.arriving,false)
})
