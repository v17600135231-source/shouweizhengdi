import test from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4,Scene} from 'three'
import {workshop} from '../battle/models.js'
import {bosses,deployedBosses,elites} from '../battle/enemies/catalog.js'
import {chapter} from '../battle/campaign.js'
import {fresh} from '../mini/library.js'
import {battle,enter,forecast,settle} from '../mini/campaign.js'
import {enemies,factions} from '../mini/intel/catalog.js'
import {affixFor,blocked,collect,develop,equipElite,materials,plans,traits} from '../mini/intel/research.js'

function arena(zone,stage=0){
 const p=fresh()
 p.cleared=zone-1
 enter(p,zone-1)
 p.run.stage=stage
 return {p,b:battle(p.run,null,p)}
}
test('all civilizations have a real wave, deterministic elite and first-clear loot',()=>{
 assert.deepEqual(new Set(enemies.map(e=>e.faction)),new Set(factions.map(f=>f.id)))
 for(const d of elites){
  assert.ok(materials[d.drop])
  const {p,b}=arena(d.zone)
  const warning=forecast(p.run).warning
  const key=affixFor(d,p.run)
  assert.ok(warning.includes(traits[key].name)&&warning.includes(d.name))
  let seen=0
  for(let i=0;i<b.count*1800&&!b.won;i++){
   if(b.intermission)b.ready()
   b.step(.04)
   for(const e of b.enemies){
    if(e.k===d.k&&e.hp>0){assert.equal(e.affix,key);seen++}
    b.ops.hit(e,1e6)
   }
  }
  assert.equal(seen,1)
  assert.ok(b.won)
  assert.equal(p.intel.materials,undefined)
  settle(p,b);settle(p,b)
  assert.deepEqual(p.intel.materials,{[d.drop]:1})
  assert.equal(p.intel.records[d.id].kills,1)
 }
})
test('one exclusive trait per elite and no replacement of bosses or modern tutorial',()=>{
 for(let z=0;z<12;z++){
  const {attack,stages}=chapter(z)
  for(const [stage,s] of stages.entries()){
   const ks=attack.slice(s.start,s.end).flatMap(w=>w[1])
   const ds=ks.map(k=>elites.find(d=>d.k===k)).filter(Boolean)
   assert.equal(ds.length,Number(z>=2))
   for(const d of ds){
    assert.ok(d.zone<=z+1)
    const e={max:100}
    equipElite(e,d,{zone:z,stage})
    assert.equal([e.barrier,e.haste,e.regen].filter(Boolean).length,1)
   }
  }
 }
})
test('victory required, summon and repeated collection cannot provide extra materials',()=>{
 const {p,b}=arena(3)
 const e={hp:0,material:'core'}
 collect(b,e);collect(b,e);collect(b,{hp:0,material:'core',summoned:true})
 assert.deepEqual(b.loot,{core:1})
 b.lost=true;settle(p,b)
 assert.equal(p.intel.materials,undefined)
})
test('blueprints need both lab and building levels, persist and spend once',()=>{
 for(const d of plans){
  const p=fresh()
  p.cleared=12;p.intel={materials:{[d.material]:d.cost}}
  assert.ok(!develop(p,d))
  p.levels['科技实验室']=d.level
  assert.ok(blocked(p,d).includes(d.source))
  p.levels[d.source]=d.level
  assert.ok(develop(p,d))
  assert.ok(!develop(JSON.parse(JSON.stringify(p)),d))
  assert.equal(p.intel.materials[d.material],0)
  const e={max:100}
  equipElite(e,{k:23,affixes:[d.id]},{zone:2,stage:0},p.intel.plans)
  assert.equal(e.barrier??e.haste??e.regen,{shield:15,haste:1.1,regen:2}[d.id])
 }
})
test('shield absorbs before hp, regen needs two seconds of no hits and cannot revive',()=>{
 const {b}=arena(3)
 const e={k:23,x:170,y:0,phase:0,barrier:30,hp:100,max:100}
 b.ops.hit(e,25);assert.equal(e.hp,100)
 b.ops.hit(e,15);assert.equal(e.hp,90);assert.equal(e.barrier,0)
 e.regen=4;b.enemies.push(e)
 b.step(.04);assert.equal(e.hp,90)
 b.visualTime+=2.1;b.step(.04);assert.ok(e.hp>90)
 e.hp=0;b.step(.04);assert.ok(!b.enemies.includes(e))
})
test('elite models group rigid parts, keep finite poses and reuse batches',()=>{
 for(const {k} of elites)for(const distant of [false,true]){
  const scene=new Scene(),a=workshop(scene,true)
  let batches
  for(const phase of [0,1,2]){
   a.begin()
   a.model({k,phase,gait:1,t:1,alt:600,charge:.6,distant,small:distant},.4,new Matrix4())
   a.finish()
   batches??=scene.children.length
   assert.equal(scene.children.length,batches)
   let faces=0
   for(const m of scene.children){
    faces+=m.count*m.geometry.index.count/3
    assert.ok(m.instanceMatrix.array.subarray(0,16*m.count).every(Number.isFinite))
   }
   assert.ok(faces>0&&faces<(distant?950:3000),k+' '+faces)
  }
 }
})
test('one boss can be withdrawn without remapping its neighbor',()=>{
 for(const disabled of bosses){
  const reduced=deployedBosses(bosses.map(d=>d===disabled?{...d,enabled:false}:d))
  assert.deepEqual(reduced,bosses.filter(d=>d!==disabled))
 }
})
test('equipping a blueprint mid-round only affects the next battle',()=>{
 const {p,b}=arena(3,2)
 p.intel.plans={shield:true}
 const next=battle(p.run,null,p)
 for(const [fight,ratio] of [[b,.30],[next,.15]]){
  for(let i=0;i<fight.count*600;i++){
   if(fight.intermission)fight.ready()
   fight.step(.04)
   for(const e of fight.enemies)if(!e.affix)fight.ops.hit(e,1e6)
   if(fight.enemies.some(e=>e.affix))break
  }
  const elite=fight.enemies.find(e=>e.affix)
  assert.equal(elite.affix,'shield')
  assert.equal(elite.barrierMax,elite.max*ratio)
 }
})
