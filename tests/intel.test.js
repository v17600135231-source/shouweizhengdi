import test from 'node:test'
import {intelligence} from '../mini/intel/view.js'
import assert from 'node:assert/strict'
import {fresh,zones,byName} from '../mini/library.js'
import {battle,enter} from '../mini/campaign.js'
import {chapter} from '../battle/campaign.js'
import {enemies,factions,identify,level,bonus,claim,discovered,intelSession} from '../mini/intel/catalog.js'

test('every campaign encounter and recommended tower resolves, no unreachable entries',()=>{
 const ids=new Set()
 zones.forEach((_,z)=>chapter(z).attack.forEach(([,army])=>army.forEach((k,i)=>{
  ids.add(identify(k,k===16&&i%2===0).id)
 })))
 assert.deepEqual(ids,new Set(enemies.map(d=>d.id)))
 assert.equal(ids.size,enemies.length)
 assert.equal(new Set(factions.map(d=>d.id)).size,12)
 for(const d of enemies)for(const name of d.counter.split(' · '))assert.equal(byName[name].group,1)
})

test('old save, death, defeat, retry and research combat multiplier',()=>{
 const p=fresh()
 enter(p,0)
 const launch=()=>{
  const b=battle(p.run,null,p)
  b.step(.04)
  return b
 }
 const b=launch(),e=b.enemies[0],row=p.intel.records.rifle
 assert.deepEqual(row,{zone:0,stage:0,seen:1,kills:0})
 assert.equal(p.run.intel,undefined)
 row.kills=99
 b.ops.hit(e,1e5);b.step(.04);b.step(.04)
 assert.equal(row.kills,100)
 for(let i=0;i<40&&!b.enemies.length;i++)b.step(.04)
 assert.equal(b.enemies[0].researchScale,1)
 b.r.hp=0;b.step(.04)
 assert.ok(b.lost)
 assert.equal(row.kills,100)
 const second=launch(),next=second.enemies[0],hp=next.hp
 second.ops.hit(next,10)
 assert.ok(Math.abs(hp-next.hp-10.3)<1e-6)
 assert.equal(row.kills,100)
})

test('research thresholds, variants, first sighting and one-time rewards survive reload',()=>{
 const p=fresh(),before=p.points
 p.sandbox=true
 assert.equal(discovered(p),0)
 assert.equal(claim(p,3),false)
 assert.equal(level(),-1)
 for(const [kills,n,v] of [[0,0,0],[9,0,0],[10,1,0],[50,2,0],[99,2,0],[100,3,3],[299,3,3],[300,4,5]]){
  assert.equal(level({kills}),n);assert.equal(bonus({kills}),v)
 }
 const s=intelSession(p,{zone:2,stage:1})
 s.encounter({k:999})
 const jet={k:16,bomber:true,hp:0}
 s.encounter(jet);s.encounter(jet);s.defeat(jet);s.defeat(jet)
 s.encounter({k:16})
 assert.equal(claim(p,3),false)
 assert.deepEqual(p.intel.records.strike,{zone:2,stage:1,seen:1,kills:1})
 assert.equal(p.intel.records.fighter.kills,0)
 const retry=intelSession(p,{zone:3,stage:0})
 for(const d of enemies)retry.encounter({k:d.k,bomber:d.bomber})
 assert.deepEqual(p.intel.records.strike,{zone:2,stage:1,seen:2,kills:1})
 assert.equal(claim(p,1),false)
 for(const n of [3,6,10])assert.ok(claim(p,n))
 const saved=JSON.parse(JSON.stringify(p))
 for(const n of [3,6,10])assert.equal(claim(saved,n),false)
 assert.equal(saved.points,before+3)
})

test('normal mode masks details until research and only saves successful claims',()=>{
 const p=fresh(),labels=[],actions={},noop=()=>{}
 let previews=0,saves=0
 const page=intelligence(p,{
  text:t=>labels.push(t),panel:noop,rect:noop,lock:noop,hit:noop,sprite:noop,toast:noop,
  button:(label,x,y,w,h,fn)=>{actions[label]=fn},
  preview:()=>{previews++;return false},save:()=>saves++
 })
 const draw=()=>{labels.length=0;page.draw(760)}
 draw()
 assert.equal(previews,0)
 assert.ok(!labels.includes('步枪兵'))
 const session=intelSession(p,{zone:0,stage:0})
 session.encounter({k:6})
 draw()
 assert.equal(previews,1)
 assert.ok(labels.includes('步枪兵'))
 assert.ok(!labels.some(t=>t.includes('基础生命')))
 p.intel.records.rifle.kills=10
 draw()
 assert.ok(labels.some(t=>t.includes('基础生命')))
 assert.ok(!labels.includes(enemies[0].counter))
 p.intel.records.rifle.kills=50
 draw()
 assert.ok(labels.includes(enemies[0].counter))
 session.encounter({k:8});session.encounter({k:9})
 actions['收集奖励']();draw()
 actions['领取奖励']();actions['领取奖励']()
 assert.equal(saves,1)
 draw()
 assert.equal(actions['已领取'],null)
})

import {Matrix4} from 'three'
import {defeatPose,replayEnd} from '../mini/intel/defeat.js'

test('inspection deaths finish in under a second and armour stays upright',()=>{
 const root=new Matrix4(),u={}
 assert.ok(replayEnd<1)
 assert.equal(defeatPose(root,u,.32,false,false,61),1)
 assert.ok(u.stance>0&&u.gait>0&&root.elements[1]>.95)
 for(let i=0;i<=30;i++){
  const t=i/100
  defeatPose(root,{},t,false,true,106)
  assert.ok(root.elements[0]>.99)
 }
 assert.equal(defeatPose(root,{},.31,false,true,106),0)
 assert.equal(defeatPose(root,{},.31,true,true,136),0)
 assert.ok(root.elements[13]<0)
 assert.equal(defeatPose(root,{},.52,false,false,61),0)
})

test('inspection resets death pose on tab change and replay timeout',t=>{
 const noop=()=>{},buttons={}
 t.mock.method(Date,'now',()=>1000)
 const page=intelligence({sandbox:true},{rect:noop,panel:noop,hit:noop,sprite:noop,text:noop,
  drag:noop,preview:()=>true,button:(label,x,y,w,h,action)=>buttons[label]=action})
 page.draw(760);buttons['死亡']();page.draw(760)
 assert.ok(page.defeating)
 buttons['科技蓝图']();page.draw(760);buttons['敌人图鉴']();page.draw(760)
 assert.ok(!page.playing)
 buttons['死亡']();Date.now.mock.mockImplementation(()=>1900);page.draw(760)
 assert.ok(!page.playing)
})

test('civilization gallery cycles through known bosses without revealing unencountered models',()=>{
 const p=fresh(),hits=[],buttons={},models=[],labels=[],noop=()=>{}
 const view=intelligence(p,{text:v=>labels.push(v),rect:noop,panel:noop,lock:noop,sprite:noop,
  hit:(x,y,w,h,fn)=>hits.push({x,y,w,h,fn}),preview:(x,y,w,h,k)=>{models.push(k);return true},
  button:(name,x,y,w,h,fn)=>buttons[name]=fn})
 function draw(){
  hits.length=models.length=labels.length=0
  view.draw(760)
 }
 draw();buttons['文明档案']();draw()
 assert.deepEqual(models,[])
 const bosses=enemies.filter(d=>d.faction==='modern'&&d.boss)
 const session=intelSession(p,{zone:0,stage:0})
 for(const d of bosses)session.encounter({k:d.k})
 draw()
 for(const d of bosses){
  assert.deepEqual(models,[d.k])
  assert.ok(labels.includes(d.name))
  hits.find(b=>b.x>650).fn();draw()
 }
 assert.deepEqual(models,[bosses[0].k])
 hits[1].fn();draw()
 assert.deepEqual(models,[])
 assert.ok(labels.includes('首领预告'))
})

test('collection view awards only eligible tiers once, even on repeat taps',()=>{
 const p=fresh(),buttons={},noop=()=>{}
 const page=intelligence(p,{text:noop,rect:noop,panel:noop,lock:noop,sprite:noop,hit:noop,
  toast:noop,save:noop,button:(name,x,y,w,h,fn)=>{if(name==='收集奖励')buttons.tab=fn
   if(y>280)buttons[x]={name,fn}}})
 const session=intelSession(p,{zone:0,stage:0})
 const initial=p.points
 page.draw(760);buttons.tab()
 for(let i=0;i<=10;i++){
  if(i)session.encounter({k:enemies[i-1].k,bomber:enemies[i-1].bomber})
  page.draw(760)
  for(const b of Object.values(buttons))if(b.name==='领取奖励'){b.fn();b.fn()}
  assert.equal(p.points,initial+[3,6,10].filter(n=>n<=i).length)
 }
})
