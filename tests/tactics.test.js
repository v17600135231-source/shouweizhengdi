import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,byName} from '../mini/library.js'
import {enter,battle,acquire,deploy,improve} from '../mini/campaign.js'
import {chooseAugment} from '../mini/augments.js'
import {obstacles} from '../battle/obstacles.js'
import {bend,region} from '../battle/region.js'
import {assault} from '../mini/assault.js'
import {routeGrid} from '../mini/command.js'
import {checkSniper} from '../mini/sniper.js'
import {legPose} from '../battle/march.js'
import {rig} from '../battle/rig.js'
const setup=(zone=0)=>{
 const p=fresh();p.sandbox=true;enter(p,zone)
 return p.run
}

test('endless boss clears pause the simulation, keep damage and rebuild towers before next wave',()=>{
 const r=setup()
 r.endless=true;r.perkSeed=11
 acquire(r,0);deploy(r,byName['矿场'],0)
 r.army=['步枪兵']
 const b=battle(r)
 b.impact(b.targets[1],70)
 const hp=b.targets[1].hp
 for(let i=0;i<8000&&!b.refit;i++){
  if(b.draft)chooseAugment(b,b.draft,b.draft.choices[0].id)
  if(b.intermission)b.ready()
  b.step(.04)
  for(const e of b.enemies)b.ops.hit(e,1e6)
 }
 assert.ok(b.refit&&b.draft)
 assert.equal(b.clearedWaves,5)
 assert.equal(b.ready(),false)
 const id=b.draft.choices[0].id
 assert.ok(chooseAugment(b,b.draft,id))
 const time=b.visualTime,cash=b.r.cash,kills=b.kills
 for(let i=0;i<400;i++)b.step(.04)
 assert.equal(b.visualTime,time);assert.equal(b.r.cash,cash)
 assert.ok(!b.r.inBattle)
 assert.ok(acquire(b.r,1)&&deploy(b.r,byName['哨戒炮'],1))
 assert.ok(improve(b.r,1))
 assert.ok(deploy(b.r,byName['机枪兵'],null))
 assert.ok(b.ready());assert.ok(!b.ready())
 assert.ok(b.r.inBattle&&!b.refit&&b.perks[id])
 assert.equal(b.targets[1].hp,hp)
 assert.equal(b.targets[2].level,2)
 assert.equal(b.units.length,2)
 assert.equal(b.guns.length,b.targets.length+b.units.length)
 assert.equal(b.kills,kills);assert.equal(b.wave,6)
 assert.equal(acquire(b.r,2),false)
 b.step(.04);assert.ok(b.enemies.length)
})

test('all campaign approach lanes leave clearance for both flanks and bosses',()=>{
 for(let zone=0;zone<150;zone++){
  const map=obstacles(zone)
  for(let axis=0;axis<8;axis++)for(let d=region(zone).spawn;d>201;d-=2){
   for(const offset of [-.016,.016]){
    const angle=axis*Math.PI/4+offset+bend(zone,axis,d)
    assert.equal(map.blocked(d*Math.cos(angle),d*Math.sin(angle),26),false)
   }
  }
 }
})

test('orders avoid solid scenery along every segment, including tank corner smoothing',()=>{
 const map=obstacles(2)
 const p=map.list.find(p=>Math.hypot(p.x,p.z)<340)
 for(const size of [8,16]){
  const plan=routeGrid([],size,420,false,map)
  const start={x:0,y:0}
  const path=plan(start,{x:p.x*1.18,y:p.z*1.18*15/17},[])
  assert.ok(path?.length)
  let prev=start
  for(const q of path.reverse()){
   assert.ok(!map.crosses(prev.x,prev.y*17/15,q.x,q.y*17/15,size))
   prev=q
  }
 }
})

test('attackers break off from their lane to attack a nearby forward post',()=>{
 const r=setup(2);r.army=['步枪兵']
 const b=battle(r),u=b.units[0]
 u.x=260;u.y=0
 const enemy={k:6,d:275,x:275,y:0,lane:0,offset:0,phase:0,cd:0,hp:100,max:100}
 b.enemies.push(enemy)
 assault(enemy,b,.04,1)
 assert.equal(enemy.target,u);assert.ok(u.hp<u.max)
})

test('snipers reserve separate safe positions, do not fire on the run, then kneel to fire',()=>{
 const r=setup();r.army=['狙击兵','狙击兵']
 const b=battle(r)
 Object.assign(b.units[0],{x:100,y:0})
 Object.assign(b.units[1],{x:103,y:17})
 const e={k:6,x:128,y:0,hp:1e6,max:1e6,phase:0,d:128,cd:999}
 b.enemies.push(e)
 for(const u of b.units)checkSniper(b,u,.04)
 const [a,c]=b.units.map(u=>u.route[0])
 assert.ok(Math.hypot(a.x-c.x,(a.y-c.y)*17/15)>=21)
 for(const q of [a,c])assert.ok(Math.hypot(q.x-e.x,(q.y-e.y)*17/15)>=56)
 for(let i=0;i<6;i++)b.step(.04)
 assert.ok(b.units.every(u=>u.fired==null))
 const f=battle({...setup(),army:['狙击兵']})
 Object.assign(f.units[0],{x:70,y:0})
 f.enemies.push({...e,x:250,d:250,target:null})
 for(let i=0;i<7;i++)f.step(.04)
 assert.equal(f.units[0].braced,1);assert.ok(f.units[0].fired>0)
 const {hip,brace}=rig({k:7,ready:1,kneel:1})
 const leg=legPose(1,0,0,0,hip+5,brace,1)
 assert.equal(leg.knee[1],5)
})
