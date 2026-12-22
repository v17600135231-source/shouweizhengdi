import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh} from '../mini/library.js'
import {battle,enter,settle} from '../mini/campaign.js'
import {chooseOrder} from '../mini/strategy.js'
import {offer,chooseAugment,upgrades,coreExtras,outgoing} from '../mini/augments.js'

function profile(perks={}){
 const p=fresh()
 enter(p,0)
 Object.assign(p.run,{perkSeed:25,perks})
 return p
}
test('five stages preserve choices, freeze during draft, skip terminal reward and reset on zone change',()=>{
 const p=profile()
 for(let stage=0;stage<5;stage++){
  if(p.run.options)chooseOrder(p.run,p.run.options[0])
  const b=battle(p.run),waves=[]
  assert.deepEqual(b.perks,p.run.perks)
  for(let i=0;i<40000&&!b.won;i++){
   b.step(.04)
   for(const e of b.enemies)e.hp=0
   if(b.draft){
    const d=b.draft
    waves.push(d.wave)
    assert.equal(new Set(d.choices.map(a=>a.id)).size,3)
    assert.equal(d.boss,d.wave%5===0||d.wave===b.count)
    const snap=()=>[b.time,b.visualTime,b.intermission,b.r.cash]
    const frozen=snap()
    b.step(1)
    assert.deepEqual(snap(),frozen)
    assert.equal(b.ready(),false)
    assert.equal(chooseAugment(b,d,'invalid'),false)
    assert.ok(chooseAugment(b,d,d.choices[0].id))
    assert.equal(chooseAugment(b,d,d.choices[0].id),false)
   }
   if(b.intermission)b.ready()
  }
  assert.ok(b.won)
  const expected=Array.from({length:b.count},(_,i)=>i+1).filter(w=>w===b.count?stage<4:w%5===0||w%3===0)
  assert.deepEqual(waves,expected)
  settle(p,b)
  if(stage<4){
   p.run=JSON.parse(JSON.stringify(p.run))
   assert.deepEqual(p.run.perks,b.perks)
  }
 }
 assert.equal(p.run,null)
 enter(p,1)
 assert.equal(p.run.perks,undefined)
})
test('retry repeats the offer without carrying failed choices and capped pools use single-wave supplies',()=>{
 const p=profile(),a=battle(p.run),b=battle(p.run)
 for(const x of [a,b])offer(x,3,false)
 assert.deepEqual(a.draft,b.draft)
 chooseAugment(a,a.draft,'fire')
 assert.deepEqual(p.run.perks,{})
 const ranks=Object.fromEntries(upgrades.filter(a=>!a.tier).map(a=>[a.id,3]))
 const c=battle(profile(ranks).run)
 offer(c,3,false)
 assert.ok(c.draft.choices.every(a=>a.tier===2))
 assert.ok(chooseAugment(c,c.draft,'surge'))
 assert.equal(c.mods.power,1.3)
 offer(c,4,false)
 assert.equal(c.mods.power,1)
 assert.ok(!c.draft)
})
test('combos propagate ignition, launch a fourth-shot missile, heal and amplify boss damage',()=>{
 const b=battle(profile({fire:1,arc:1,rocket:1,loader:1,armor:1,repair:1,hunter:1,scope:1,aegis:1}).run)
 const g=b.guns[0],e={hp:1000,max:1000,k:0,x:15,y:0},q={...e,x:20}
 b.enemies.push(e,q)
 for(let i=0;i<4;i++)coreExtras(b,g,e,100,null)
 assert.equal(q.hp,860)
 assert.equal(q.emberUntil,2)
 assert.equal(e.hp,900)
 assert.equal(b.shots.length,1)
 assert.equal(b.mods.heal,10)
 assert.ok(Math.abs(outgoing(b.mods,{...e,boss:true})-1.34)<1e-6)
 const before=b.r.hp
 b.impact(b.targets[0],100)
 assert.equal(before-b.r.hp,80)
 b.waveTime=8
 b.impact(b.targets[0],100)
 assert.equal(before-b.r.hp,174)
})

test('smoke, calibration and support use the same stop distance for focus and pursuit',async()=>{
 const {issue,pursue,rangeFactor}=await import('../mini/command.js')
 const b=battle(profile({scope:1}).run)
 const u={army:0,x:65,y:0,item:{icon:11,damage:1,range:100}},e={k:6,x:169,y:0,hp:1}
 b.units.push(u);b.enemies.push(e);b.support.fog=4
 assert.equal(issue(b,[0],e,e),1)
 assert.ok(u.route?.length)
 b.support.sight=15
 pursue(b,rangeFactor(b))
 assert.equal(u.route,null)
 b.support.sight=0;b.time=1
 pursue(b,rangeFactor(b))
 assert.ok(u.route?.length)
})
test('malformed ranks cannot break picking or disappear on serialization',()=>{
 for(const bad of [42,[],{missing:3,loader:4,arc:-1,fire:'2'}]){
  const b=battle(profile(bad).run)
  offer(b,3,false)
  assert.ok(chooseAugment(b,b.draft,'fire'))
  assert.deepEqual(JSON.parse(JSON.stringify(b.r.perks)),{fire:1})
  offer(b,3,false)
  assert.equal(b.draft,null)
 }
})
test('an incoming missile uses the shield at impact, including its exact end',()=>{
 for(const [time,damage] of [[7.9,85],[7.98,100]]){
  const b=battle(profile({aegis:1}).run)
  b.waveTime=time
  const hp=b.r.hp
  Object.assign(b.ops.missiles.take(),{age:.55,sx:10,sy:0,target:b.targets[0],damage:100})
  b.step(.02)
  assert.equal(hp-b.r.hp,damage)
 }
})
test('review blocks stepping, skipping, reinforcement and upgrades even outside the UI',()=>{
 const b=battle(profile({scope:1}).run)
 b.intermission=10;b.reviewPerks=true
 b.step(.04)
 assert.equal(b.visualTime,0)
 assert.equal(b.ready(),false)
 assert.equal(b.reinforce(null),false)
 assert.equal(b.trainClass(null),false)
 b.reviewPerks=false
 assert.ok(b.ready())
})
test('a single supply survives a repeated clear notification and expires after the next wave',()=>{
 const ranks=Object.fromEntries(upgrades.filter(a=>a.tier===1).map(a=>[a.id,3]))
 const b=battle(profile(ranks).run)
 offer(b,5,true)
 assert.ok(chooseAugment(b,b.draft,'freeze'))
 offer(b,5,true)
 assert.equal(b.mods.slow,.75)
 assert.equal(b.draft,null)
 offer(b,6,false)
 assert.equal(b.mods.slow,1)
 assert.ok(b.draft.choices.every(a=>a.tier===0))
})

test('all bundled stages offer exactly one valid draft at each reward boundary',async t=>{
 const {chapter}=await import('../battle/campaign.js')
 const {zones}=await import('../battle/season.js')
 const {invader}=await import('../battle/enemies/catalog.js')
 const {initAugments}=await import('../mini/augments.js')
 let stages=0,waves=0,drafts=0,supplies=0
 for(let zone=0;zone<zones.length;zone++){
  const mission=chapter(zone)
  let perks={}
  for(const [stage,s] of mission.stages.entries()){
   stages++
   const b={count:s.count,r:{stage,perkSeed:zone,perks}}
   initAugments(b)
   for(let w=1;w<=s.count;w++){
    waves++
    const boss=mission.attack[s.start+w-1][1].some(k=>invader[k]?.boss)
    offer(b,w,boss)
    const terminal=w===s.count&&stage===mission.stages.length-1
    assert.equal(!!b.draft,!terminal&&(boss||w%3===0))
    assert.ok(!b.perks.surge&&!b.perks.freeze&&!b.perks.bunker)
    if(!b.draft)continue
    drafts++
    const {choices}=b.draft
    assert.equal(new Set(choices.map(a=>a.id)).size,3)
    assert.ok(choices.every(a=>a.tier===2||a.tier===Number(boss)&&(b.perks[a.id]||0)<3))
    const pick=choices[0]
    if(pick.tier===2)supplies++
    assert.ok(chooseAugment(b,b.draft,pick.id))
   }
   perks=JSON.parse(JSON.stringify(b.perks))
  }
 }
 assert.ok(supplies>0)
 t.diagnostic(JSON.stringify({stages,waves,drafts,supplies}))
})
