import test from 'node:test'
import assert from 'node:assert/strict'
import {battle,enter,settle} from '../mini/campaign.js'
import {fresh,items,byName,population} from '../mini/library.js'
import {issue} from '../mini/command.js'
import {intercept,patrol} from '../mini/patrol.js'
import {assault} from '../mini/assault.js'
import {air} from '../battle/catalog.js'

function setup(...names){
 const p=fresh();p.sandbox=true;enter(p,0)
 p.run.army=names
 p.run.land[0]={name:'矿场',level:1}
 const b=battle(p.run)
 b.guns[0].cd=200
 for(const u of b.units)if(u.flight)Object.assign(u.flight,{age:2,alt:460})
 return {p,b,ops:b.ops,units:b.units}
}
const foe=(k,x=0,y=0)=>({k,x,y,d:100,hp:1000,max:1000,phase:0,assigned:0})
test('22 aviation entries have unique roles and no stale generic support traits',()=>{
 const fleet=items.filter(t=>t.group===3&&air(t.icon-5))
 assert.equal(fleet.length,22)
 assert.equal(new Set(fleet.map(t=>t.role)).size,22)
 for(const w of fleet)assert.ok(w.role&&w.info&&!w.mobility&&!w.airRate&&!w.reload,w.name)
})
test('fighter, interceptor, siege and gunship use different priority and effects',()=>{
 const {ops,units:[jet,inter,siege,heli]}=setup('战斗机','截击机','攻城蜂群','直升机')
 const tank=foe(12),light=foe(6),plane=foe(13,30),bomb={...foe(16,162),bomber:true}
 assert.equal(intercept(jet,[tank,plane],jet.item),plane)
 assert.equal(intercept(inter,[bomb,plane],inter.item),bomb)
 assert.equal(intercept(siege,[light,tank],siege.item),tank)
 ops.attack(jet,plane,100);ops.attack(inter,bomb,100);ops.attack(heli,light,10)
 assert.equal(plane.hp,870);assert.equal(bomb.hp,800);assert.ok(light.pinned>0)
 ops.attack(siege,tank,100);assert.equal(tank.hp,870)
})
test('ion chain stops after three distinct aircraft, skips ground',()=>{
 const {b,ops,units:[u]}=setup('离子截击机')
 for(const x of [0,55,110,165])b.enemies.push(foe(13,x))
 b.enemies.push(foe(12,4))
 ops.attack(u,b.enemies[0],100)
 assert.deepEqual(b.enemies.map(e=>+e.hp.toFixed(2)),[900,928,948.16,1000,1000])
})
test('fixed five-shot runs hit a line, leave side targets and aircraft untouched',()=>{
 for(const name of ['轰炸机','对地攻击机']){
  const {b,ops,units:[u]}=setup(name)
  const e=foe(6,80),side=foe(6,80,42),jet=foe(16,80)
  b.enemies.push(e,side,jet);u.x=u.y=0
  ops.attack(u,e,50)
  const points=[]
  b.intermission=2
  for(let i=0;i<5;i++){
   b.time+=.18;ops.step(.04,false);points.push(b.shots.at(-1).u)
   if(!i)assert.equal(e.hp,1000)
   b.step(.18)
  }
  b.step(.3)
  assert.equal(new Set(points).size,5)
  assert.ok(e.hp<1000);assert.equal(side.hp,1000);assert.equal(jet.hp,1000)
  assert.equal(ops.runs.active.length,0)
 }
})
test('carrier escorts and patrol mines use a bounded pool, mines damage only ground',()=>{
 const {b,ops}=setup('海上巡逻机',...Array(12).fill('空中母舰'))
 ops.step(.04,false)
 assert.equal(ops.helpers.active.length,16)
 const ground=foe(6),jet=foe(16)
 b.enemies.push(ground,jet)
 b.time=.6;ops.step(.04,false)
 assert.ok(!ops.helpers.active.some(h=>h.kind==='mine'))
 assert.ok(ground.hp<jet.hp)
 for(let i=0;i<80;i++){b.time+=.4;ops.step(.4,false)}
 assert.ok(ops.helpers.nodes.length<=16)
})
test('dive drone is consumed and indices, queued reinforcements and save slots stay consistent',()=>{
 const {b,p,units}=setup('巡飞无人机','战斗机')
 b.selected=[0,1]
 assert.ok(b.reinforce(byName.坦克))
 const target=foe(12,8);b.enemies.push(target)
 units[0].flight.alt=72
 b.step(.04)
 assert.deepEqual(b.r.army,['战斗机','坦克'])
 assert.equal(population(b.r),8)
 assert.equal(b.r.flights[0].slot,0)
 assert.equal(units[1].army,1)
 assert.deepEqual(b.selected,[0])
 assert.ok(target.hp<1000)
 b.won=true;settle(p,b)
 assert.equal(p.run.flights[0].slot,0)
 assert.ok(!p.run.army.includes('巡飞无人机'))
})
test('a missile damages only on arrival, interception prevents damage, cooldown permits next hit',()=>{
 const {b,ops,units:[u]}=setup('拦截蜂群')
 const t=b.targets[0],hp=t.hp,e={...foe(9,70),target:t,review:20,cd:0}
 assault(e,b,.04,1)
 assert.equal(ops.missiles.active.length,1);assert.equal(t.hp,hp)
 ops.step(.04,false)
 assert.equal(ops.missiles.active.length,0);assert.equal(t.hp,hp);assert.ok(u.readyAt>0)
 e.cd=0;assault(e,b,.04,1)
 ops.step(.3,false);assert.equal(t.hp,hp)
 ops.step(.3,false);assert.ok(t.hp<hp)
})
test('stealth avoids radar until exposed, jammer prevents radar and decoys draw ordinary shots',()=>{
 for(const name of ['隐形轰炸机','电子战机','诱饵机群']){
  const {b,ops,units:[u]}=setup(name)
  const e=foe(15,70)
  if(name==='诱饵机群'){
   ops.step(.04,false)
   assert.ok(ops.deflect(e,false))
   assert.ok(!ops.deflect(e,false))
  }else{
   b.enemies.push(e);ops.step(.04,false)
   assert.ok(!u.offline)
   if(name==='隐形轰炸机'){
    b.fire(u,foe(6),true);assert.equal(u.exposed,2);b.time=.4;ops.step(.04,false)
    assert.ok(u.offline)
   }else assert.ok(ops.deflect(e,true))
  }
 }
})
test('empty aircraft still return and refuel at base',()=>{
 const {ops,units:[u]}=setup('战斗机')
 u.fuel=.01;ops.step(.04,false);assert.ok(u.returning&&u.offline)
 for(let i=0;i<80&&u.returning;i++)ops.move(u,.04)
 assert.equal(u.fuel,42);assert.equal(u.flight.age,0);assert.ok(!u.offline)
})
test('designation, relay and local surveillance affect different targets',()=>{
 const {b,ops,units}=setup('侦察机','通信中继机','侦察无人机')
 const tank=foe(12,40),light=foe(6,168)
 b.enemies.push(tank,light)
 assert.ok(issue(b,[2],{x:20,y:0}))
 b.step(.04);assert.equal(b.earlyAxes,null)
 assert.ok(ops.relay(tank));assert.ok(!ops.relay(light))
 assert.ok(tank.tracked&&!light.tracked)
 ops.step(.04,true)
 ops.hit(tank,100);assert.equal(tank.hp,865)
 assert.ok(units[2].watch)
})
test('rescue, ammo supply, firefighting and nearby group repairs',()=>{
 const {b,ops,units}=setup('救援直升机','无人运输机','消防直升机','维修蜂群','步枪兵','坦克')
 const [,mine]=b.targets
 mine.hp-=150;mine.burning=5
 const [, , , ,soldier,tank]=units
 soldier.guard=0;tank.guard=10;tank.cd=4
 ops.step(.04,true)
 assert.ok(soldier.guard>=soldier.guardMax*.65)
 assert.equal(tank.cd,0);assert.equal(tank.guard,34)
 assert.ok(mine.hp>mine.max-150);assert.equal(mine.burning,0)
})
test('tilt rotor transitions to hover near an assigned target',()=>{
 const {units:[u]}=setup('倾转旋翼机')
 patrol(u.flight,13,.04,foe(6,160),null,u);assert.ok(u.tilt)
 patrol(u.flight,13,.04,foe(6,-46),null,u);assert.ok(!u.tilt)
})

test('staggered intercepts preserve reservations, react to deaths and respect manual orders',async()=>{
 const {reserveIntercepts,scanIntercept}=await import('../mini/patrol.js')
 const jets=[0,6].map(slot=>({item:byName.战斗机,flight:{age:1,slot,x:0,y:0}}))
 const a=foe(16,20),b=foe(16,30),enemies=[a,b]
 function step(t){
  reserveIntercepts(jets,enemies,t)
  for(const u of jets)scanIntercept(u,enemies,t)
 }
 step(1)
 assert.equal(jets[0].target,a);assert.equal(jets[1].target,b)
 step(1.14)
 assert.ok(jets[0].scan&&!jets[1].scan)
 assert.equal(a.assigned,1);assert.equal(b.assigned,1)
 a.hp=0;step(1.15)
 assert.equal(jets[0].target,b)
 jets[0].manualUntil=5;step(1.16)
 assert.equal(jets[0].target,null)
 jets[0].manualUntil=0;jets[0].focus=b;step(1.17)
 assert.equal(jets[0].target,b)
 jets[0].focus=null;enemies.length=0;step(1.18)
 assert.ok(jets.every(u=>!u.target))
})

test('an interceptor skips repeated empty scans until a new enemy arrives',async()=>{
 const {reserveIntercepts,scanIntercept}=await import('../mini/patrol.js')
 const u={item:byName.截击机,flight:{age:1,slot:1,x:0,y:0}}
 const foes=[foe(12,10)]
 function step(time){
  reserveIntercepts([u],foes,time)
  scanIntercept(u,foes,time)
 }
 step(1)
 assert.equal(u.target,null)
 step(1.01)
 assert.equal(u.scan,false)
 foes.push(foe(16,100))
 step(1.02)
 assert.equal(u.target,foes[1])
})

test('lost airport cancels launch queue and crashes active and returning planes once',()=>{
 const p=fresh();p.sandbox=true;enter(p,0)
 p.run.land[0]={name:'机场',level:1}
 p.run.army=['战斗机','坦克','直升机','战斗机','维修蜂群']
 const b=battle(p.run),[fighter,,heli]=b.units
 Object.assign(fighter.flight,{age:4,x:124,y:45,alt:460,yaw:0})
 Object.assign(heli.flight,{age:2,x:-150,y:45,alt:260})
 fighter.returning=true;fighter.dock=1.8
 b.impact(b.targets[1],99999)
 b.impact(b.targets[1],99999)
 b.step(.04)
 assert.deepEqual(b.r.army,['坦克','维修蜂群'])
 assert.deepEqual(Object.keys(b.r.flights),['1'])
 assert.equal(b.fallen.length,2)
 const body=b.fallen.find(v=>v.spec===fighter.item)
 const x=body.x+body.vx*(body.fallTime-body.age)
 // Freeze normal attacks and enemy movement while advancing the visual clock.
 b.intermission=5
 const target=(x,k=6)=>({x,y:45,k,hp:100})
 const near=target(x+24),far=target(x+27),plane=target(x,16),escaped=target(x)
 b.enemies.push(near,far,plane,escaped)
 b.step(body.fallTime-body.age-.01)
 assert.equal(near.hp,100)
 escaped.x+=80
 b.step(.05)
 assert.deepEqual([near,far,plane,escaped].map(e=>e.hp),[82,100,100,100])
 assert.equal(b.fallen.length,0)
 b.step(.1)
 assert.equal(near.hp,82)
})

test('dense blast queries hit each local ground target once, including newly spawned enemies',()=>{
 const {b,ops}=setup('战斗机')
 for(let i=0;i<150;i++)b.enemies.push({x:i*7-500,y:i%5-1,k:i%3?6:16,hp:500})
 for(let i=0;i<12;i++){
  const p={x:i*45-245,y:-3}
  b.enemies.push({...p,hp:500,k:6})
  const expected=b.enemies.map(e=>e.hp-(!air(e.k)&&(e.x-p.x)**2+((e.y-p.y)*17/15)**2<=26**2?18:0))
  ops.explosion(p,26,18)
  assert.deepEqual(b.enemies.map(e=>e.hp),expected)
 }
 assert.ok(b.chainGrid)
})

test('airfield loss drops carrier escorts and leaves previously released mines in place',()=>{
 const p=fresh();p.sandbox=true;enter(p,0)
 p.run.land[0]={name:'机场',level:1}
 p.run.army=['空中母舰','海上巡逻机']
 const b=battle(p.run)
 for(const u of b.units)Object.assign(u.flight,{age:3,alt:480})
 b.ops.step(.04,false)
 const helpers=b.ops.helpers.active
 const mines=helpers.filter(h=>h.kind==='mine')
 const wings=helpers.length-mines.length
 assert.ok(wings&&mines.length)
 b.impact(b.targets[1],99999)
 assert.deepEqual(helpers,mines)
 assert.equal(b.fallen.filter(v=>v.mini).length,wings)
 assert.equal(b.fallen.length,wings+2)
})
