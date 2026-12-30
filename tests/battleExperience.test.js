import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {burningBatch} from '../battle/burning.js'
import {battle,enter} from '../mini/campaign.js'
import {byName,fresh} from '../mini/library.js'
import {advanceBattle,tallyKill,spawnGap} from '../mini/battleTempo.js'
import {shockTargets} from '../mini/boss.js'
import {assault} from '../mini/assault.js'
import {supportEnemy,armorHit} from '../mini/hostiles.js'

function setup(site){
 const p=fresh()
 p.sandbox=true;enter(p,0)
 if(site)p.run.land[0]={name:site,level:1}
 return battle(p.run)
}

test('double speed reproduces two normal frames including income and wave progression',()=>{
 const a=setup('矿场'),b=setup('矿场')
 b.speed=2
 for(let i=0;i<600;i++){
  const dt=[.016,.033,.055,.02][i%4]
  advanceBattle(a,dt);advanceBattle(a,dt);advanceBattle(b,dt)
 }
 assert.ok(a.wave>=2)
 for(const key of ['wave','waveTime','visualTime','time','streak','intermission'])assert.equal(a[key],b[key])
 assert.deepEqual([a.r.cash,a.r.hp],[b.r.cash,b.r.hp])
 const positions=f=>f.enemies.map(e=>[e.k,e.x,e.y,e.hp])
 assert.deepEqual(positions(a),positions(b))
 const steps=[]
 advanceBattle({speed:2,step:x=>steps.push(x)},4)
 assert.ok(steps.length===6&&steps.every(x=>x<=.04))
})

test('pairs and trios keep the mean cadence, streaks expire and exclude summons',()=>{
 for(let mode=0;mode<3;mode++){
  const gaps=Array.from({length:6},(_,i)=>spawnGap(mode,i))
  assert.ok(Math.abs(gaps.reduce((a,b)=>a+b)-3.48)<1e-6)
  if(mode)assert.equal(new Set(gaps).size,2)
 }
 const b=setup()
 for(let i=0;i<3;i++)tallyKill(b,{})
 tallyKill(b,{summoned:true});assert.equal(b.streak,3)
 b.visualTime+=2.6;tallyKill(b,{})
 assert.equal(b.streak,1);assert.equal(b.bestStreak,3)
})

test('wings diverge around the same front, cover protects only nearby followers',()=>{
 const b=setup(),squad={}
 const wings=[-1,1].map(flank=>({squad,flank,k:6,x:145,y:0,phase:1,hp:100}))
 for(const e of wings)assault(e,b,.04,1)
 assert.ok(wings[0].y*wings[1].y<0)
 assert.equal(squad.focus,b.targets[0])
 const guard={squad,k:30,x:140,y:0,d:140}
 b.enemies.push(...wings);wings[1].x=201
 supportEnemy(b,guard)
 assert.equal(armorHit(b,wings[0],100),75)
 assert.equal(armorHit(b,wings[1],100),100)
 b.time=1;assert.equal(armorHit(b,wings[0],100),100)
})

test('sweep hits only the announced forward sector, EMP stays radial',()=>{
 const target={x:60,y:0,hp:1},side={x:42,y:48,hp:1},rear={x:113,y:0,hp:1}
 const targets=[target,side,rear,{x:-9,y:0,hp:1},{x:141,y:0,hp:1}]
 function victims(k){
  const hits=[]
  shockTargets({k,x:0,y:0,target},{targets},q=>hits.push(q))
  return hits
 }
 assert.deepEqual(victims(62),[rear])
 assert.deepEqual(victims(61),[side,rear])
})

test('ground counters apply to primary target only, arc drain cannot spill into HP',()=>{
 const b=setup('电弧塔'),g=b.targets[1]
 for(const [name,k,damage] of [['火箭兵',12,130],['火箭兵',6,100],['精确射手',6,120],['防空兵',16,115]]){
  const e={k,hp:1000}
  b.ops.attack({item:byName[name]},e,100)
  assert.equal(e.hp,1000-damage)
 }
 const enemy={k:6,x:g.x-70,y:g.y,hp:1000,max:1000,barrier:200,d:110,phase:0}
 b.enemies.push(enemy)
 for(let i=0;i<40&&enemy.barrier;i++){b.time+=.04;b.defense.step(.04,1,1)}
 assert.equal(enemy.hp,944)
})

test('damage smoke shares fire batch and clears immediately on repair',()=>{
 const scene=new Scene(),batch=burningBatch(scene),mesh=scene.children[0]
 const fort={core:{x:14,y:0,lift:10}},t={hp:40,max:100}
 batch.buildings([t],fort,0,null,1);batch.finish(0)
 assert.ok(mesh.visible&&mesh.geometry.attributes.source.getW(0)<0)
 t.hp=50;batch.buildings([t],fort,1,null,1);batch.finish(1)
 assert.equal(mesh.visible,false)
})

test('a ground vehicle losing its last armor emits one short damage effect',async()=>{
 const {guardHit}=await import('../mini/specialists.js')
 const u={x:0,y:0,item:byName['坦克'],guard:34,guardMax:100}
 let flashes=0
 const b={units:[u],visualTime:4,defense:{flash(){flashes++}}}
 assert.equal(guardHit(b,u,100),84)
 guardHit(b,u,100)
 assert.equal(flashes,1);assert.equal(u.smokeUntil,7)
})

test('a charged boss cannot silently switch to a more attractive target',()=>{
 const b=setup('矿场'),[core,mine]=b.targets
 const e={k:57,x:-120,y:0,hp:1000,max:1000,phase:0,cd:0,review:0,target:mine,charge:.45}
 b.time=3
 core.hp=1
 assault(e,b,.04,1)
 assert.equal(e.target,mine)
 mine.hp=0
 assault(e,b,.04,1)
 assert.equal(e.target,core)
 assert.equal(e.charge,0)
})

test('first arc strike drains freshly raised shield without leaking surplus into hull',()=>{
 const b=setup('电弧塔'),g=b.targets[1]
 const enemy={k:30,x:g.x-70,y:g.y,hp:230,max:230,d:110,phase:0}
 b.enemies.push(enemy)
 for(let i=0;i<40&&!enemy.shielded;i++){b.time+=.04;b.defense.step(.04,1,1)}
 assert.equal(enemy.barrier,0)
 assert.equal(enemy.hp,70)
})

test('burning corpse cannot cost its guardian another share of damage',()=>{
 const b=setup('火焰喷射塔'),guardian={hp:200}
 const e={k:6,hp:1,guardian,guardedUntil:2,burnUntil:2,burnRate:100}
 b.enemies.push(e)
 b.ops.hit(e,100)
 assert.equal(guardian.hp,165)
 b.defense.step(.04,1,1)
 assert.equal(guardian.hp,165)
})

test('outer road hands off before a heavy unit crosses any deck, even for one tick',async()=>{
 const {clearance,gap}=await import('../mini/assault.js')
 const p=fresh();p.sandbox=true;enter(p,2)
 p.run.land=p.run.land.map(()=>({name:'矿场',level:1}))
 for(const k of [11,54]){
  const b=battle(p.run)
  const e={k,hp:1000,max:1000,d:230,x:230,y:0,phase:0,lane:0,offset:0,cd:50}
  b.enemies.push(e)
  for(let i=0;i<120&&!e.target;i++){
   b.time+=.04
   assault(e,b,.04,1)
   for(const t of b.targets)assert.ok(gap(e,t)>=clearance(k))
  }
  assert.ok(e.target)
 }
})

test('mobile artillery precharge respects jamming while still on the move',()=>{
 const b=setup(),e={k:45,x:177,y:1,hp:100,phase:0,jam:.5}
 assault(e,b,.03,1)
 assert.ok(e.moving&&Math.abs(e.charge-.02)<1e-8)
})

test('foundry retries deferred escorts after the active combat budget frees up',async()=>{
 const {bossTick,startBoss}=await import('../mini/boss.js')
 const b=setup(),e={k:21,a:0,d:200,hp:200,max:200,phase:0}
 startBoss(b,e)
 b.enemies=Array(32).fill(e);b.time=3
 bossTick(b,e,.04)
 assert.equal(e.waves,0)
 b.enemies.pop();bossTick(b,e,.04)
 assert.equal(e.waves,1)
 assert.equal(b.enemies.length,32)
})

test('forecast, radar and intermission include flanks, wrap north and never modify spawn slots',async()=>{
 const {forecast}=await import('../mini/campaign.js')
 const p=fresh();p.sandbox=true;enter(p,0)
 p.run.land[0]={name:'雷达站',level:1}
 const attack=p.run.mission.attack
 attack[0]=[[7],[31]]
 attack[1]=[[7,2],[6,37,38]]
 assert.deepEqual(forecast(p.run).axes,[0])
 const b=battle(p.run)
 b.step(.04)
 assert.deepEqual(b.earlyAxes,[7,3,0])
 assert.equal(b.enemies[0].a,7.75*Math.PI/4)
 b.enemies[0].hp=0
 b.step(.04)
 assert.deepEqual(b.nextAxes,[7,3,0])
 assert.deepEqual(b.r.mission.attack[1][0],[7,2])
})

test('every bundled wave announces its true lanes and varies the preceding lineup',async()=>{
 const {chapter}=await import('../battle/campaign.js')
 const {waveDirections}=await import('../mini/battleTempo.js')
 for(let z=0;z<150;z++){
  const {attack,stages}=chapter(z)
  for(const {start,end} of stages){
   let previous
   for(let i=start;i<end;i++){
    const [axes,units]=attack[i]
    const expected=new Set(units.map((k,n)=>(axes[n%axes.length]+Number([31,37,38].includes(k)))%8))
    assert.deepEqual(waveDirections(attack[i]),[...expected])
    const roster=units.slice().sort().join(',')
    assert.notEqual(roster,previous)
    previous=roster
   }
  }
 }
})

test('shock cannot appear mid-windup when armor breaks',async()=>{
 const {startBoss,hasShock}=await import('../mini/boss.js')
 const {assaultRange}=await import('../mini/assault.js')
 for(const k of [22,59]){
  const b=setup(),near={...b.targets[0],site:0,price:40,x:-52}
  b.targets.push(near)
  const e={k,x:assaultRange(k),y:0,cd:0,phase:0,hp:1000,max:1000}
  startBoss(b,e)
  assault(e,b,.04,1)
  assert.ok(e.charge>0)
  b.ops.hit(e,400)
  assert.equal(e.stage,1);assert.equal(hasShock(e),false)
  for(let i=0;i<40&&!e.strikes;i++)assault(e,b,.04,1)
  assert.equal(e.strikes,1)
  assert.equal(near.hp,near.max)
  e.cd=0;assault(e,b,.04,1)
  assert.equal(hasShock(e),true)
  for(let i=0;i<40&&e.strikes===1;i++)assault(e,b,.04,1)
  assert.ok(near.hp<near.max)
 }
})

test('intercepted missiles do not consume smoke, a real impact starts it once',()=>{
 const b=setup()
 b.r.directive='smoke'
 const e={k:9,x:70,y:0,hp:100,phase:0,cd:0}
 b.time=1;assault(e,b,.04,1)
 assert.equal(b.ops.missiles.active.length,1)
 assert.equal(b.smokeUntil,undefined)
 b.ops.missiles.release(0)
 b.time=2;e.cd=0;assault(e,b,.04,1)
 const hp=b.r.hp
 b.time=2.6;b.ops.step(.6,false)
 assert.equal(b.smokeUntil,17.6)
 assert.equal(hp-b.r.hp,Math.round(Math.round(70*b.offense())*.5))
})

test('carrier waits for both escort slots and never consumes an empty launch',async()=>{
 const {enemyTick}=await import('../mini/hostiles.js')
 for(const k of [55,58]){
  const e={k,phase:1,a:0,d:160,max:1000,hp:900,waves:0,dropAt:1}
  const b={time:2,enemies:Array(k===55?32:31).fill(e)}
  enemyTick(b,e);assert.equal(e.waves,0)
  b.enemies.pop();enemyTick(b,e)
  assert.equal(e.waves,1);assert.equal(b.enemies.length,32)
  if(k===58)assert.equal(b.enemies.at(-1).a,-b.enemies.at(-2).a)
 }
})

test('first hit blocked by frost armor cannot be redirected to a guardian',()=>{
 const guardian={hp:200},e={k:43,guardian,guardedUntil:3},b={time:1}
 assert.equal(armorHit(b,e,100),0);assert.equal(guardian.hp,200)
 assert.equal(armorHit(b,e,100),65);assert.equal(guardian.hp,165)
})

test('repair indicator only runs while the foundry can regain health',async()=>{
 const {repairing,startBoss,bossTick}=await import('../mini/boss.js')
 const b=setup(),e={k:21,hp:1000,max:1000,phase:0,a:0,d:201}
 startBoss(b,e)
 b.time=10;assert.equal(repairing(b,e),false)
 b.ops.hit(e,350);assert.equal(repairing(b,e),false)
 b.time+=3;assert.equal(repairing(b,e),true)
 bossTick(b,e,4);assert.equal(repairing(b,e),false)
})

test('double speed at the final frame cannot repeat rewards, shots or settlement',async()=>{
 const {settle}=await import('../mini/campaign.js')
 const p=fresh();enter(p,0)
 const b=battle(p.run)
 b.speed=2
 for(let i=0;i<2000&&!b.won;i++){
  if(b.intermission)b.ready()
  advanceBattle(b,.12)
  for(const e of b.enemies)b.ops.hit(e,1e6)
 }
 assert.ok(b.won)
 const snapshot=[b.time,b.visualTime,b.r.cash,b.shots.length]
 advanceBattle(b,.12)
 assert.deepEqual([b.time,b.visualTime,b.r.cash,b.shots.length],snapshot)
 settle(p,b)
 const saved=JSON.stringify(p)
 settle(p,b)
 assert.equal(JSON.stringify(p),saved)
 assert.equal(p.run.stage,1)
 assert.equal(p.points,40)
})
