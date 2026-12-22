import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {battle,enter} from '../mini/campaign.js'
import {fresh,byName} from '../mini/library.js'
import {missileHeight,missileLife,weaponMode,shotLife} from '../mini/attackVisuals.js'
import {renderQueues} from '../mini/nodePool.js'
import {tracerBatch} from '../battle/tracers.js'
import {energyBatch} from '../battle/energy.js'
import {effects} from '../battle/effects.js'

function setup(){
 const p=fresh()
 enter(p,0)
 const b=battle(p.run)
 b.intermission=2
 return b
}

test('shared rigs keep distinct payloads and core upgrade effects',()=>{
 for(const [name,mode] of Object.entries({迫击炮兵:'mortar',火箭兵:'missile',烟幕兵:'smoke',步枪兵:'rifle',棱镜战车:'prism',离子截击机:'ion',轰炸机:'bomb'}))
  assert.equal(weaponMode({item:byName[name]}),mode)
 assert.deepEqual([0,1,2,3,4].map(tier=>weaponMode({tier})),['machine','pierce','grenade','twin','missile'])
})

test('one delayed flash per bomb, with pooled state cleared before a rifle reuses it',()=>{
 const b=setup(),hits=b.defense.hits.active
 const fire=name=>b.fire({item:byName[name],x:0,y:0},{x:80,y:5,k:6},name==='轰炸机')
 fire('轰炸机')
 const first=b.shots[0]
 first.fixed=true
 b.step(shotLife/2)
 assert.equal(hits.length,0)
 b.step(shotLife/2)
 assert.equal(hits.length,1)
 assert.equal(hits[0].mode,'bomb')
 assert.equal(b.shots.length,0)
 fire('步枪兵')
 assert.equal(b.shots[0],first)
 assert.ok(!first.fixed&&!first.arrived&&!first.arc&&!first.beam)
 b.step(.08);b.step(.08)
 assert.equal(hits.length,2)
 assert.equal(hits[1].mode,'rifle')
})

test('missile interception and impact use the rendered parabola, even across a long frame',()=>{
 const m={startHeight:70,endHeight:230,arc:115,age:0}
 assert.equal(missileHeight(m),70)
 m.age=missileLife/2
 assert.equal(missileHeight(m),265)
 m.age=missileLife+.03
 assert.equal(missileHeight(m),230)
})

test('muzzle snapshots survive unit movement and queue reuse',()=>{
 const scene=new Scene(),draw=tracerBatch(scene,.85),q=renderQueues()
 const u={tip:[8,9,10]},owner={}
 const s=q.shot(u,0,0,0,120,0,10,true,.01)
 s.owner=owner;s.hostile=true
 draw(q.combat.shots)
 u.tip[0]=99
 assert.deepEqual(owner.launch,[8,9,10])
 assert.ok(owner.fixed)
 q.begin()
 const next=q.shot(null,0,0,0,1,2,3,false,.02)
 assert.equal(next,s)
 assert.ok(!next.owner&&!next.hostile)
})

test('rocket glow sheds exhaust under load, flame produces no solid round',()=>{
 const q=renderQueues(),scene=new Scene(),lights=energyBatch(scene,8),trace=tracerBatch(scene,.85)
 const s=q.shot(null,0,30,0,200,0,48,true,.07)
 s.mode='missile';s.arc=80;s.muzzle=true
 const geo=scene.children[0].geometry
 lights(q.combat,840)
 const rich=geo.instanceCount
 lights(q.combat,840,.6)
 assert.ok(geo.instanceCount<rich)
 assert.equal(geo.attributes.fromWidth.getY(2),137.5)
 s.mode='flame'
 trace(q.combat.shots);lights(q.combat,840)
 assert.ok(!scene.children[1].visible)
 assert.equal(geo.instanceCount,8)
})

test('one visible explosion uses 48 triangles, smoke shells emit no fire',()=>{
 const scene=new Scene(),draw=effects(scene)
 const meshes=scene.children.filter(m=>m.geometry.attributes.burst)
 const e={x:1,y:2,age:.15,alt:3,radius:99,mode:'plasma'}
 draw({events:[e]},[])
 assert.equal(meshes.reduce((n,m)=>n+m.geometry.index.count*m.geometry.instanceCount/3,0),48)
 e.mode='smoke'
 draw({events:[e]},[])
 assert.ok(!meshes[0].visible&&meshes[1].visible)
})

test('wreck debris follows ground altitude, sinks and stops uploading outside view',()=>{
 const scene=new Scene(),draw=effects(scene)
 const debris=scene.children.find(m=>m.geometry.type==='BoxGeometry')
 const wreck={wreck:true,x:1,y:0,alt:88/1.77,age:.8}
 const bounds={intersectsSphere:s=>s.center.x<100}
 draw({events:[wreck]},[],bounds)
 assert.equal(debris.count,3)
 assert.equal(debris.instanceMatrix.array[13],97)
 wreck.alt=68/1.77
 draw({events:[wreck]},[],bounds)
 assert.equal(debris.instanceMatrix.array[13],77)
 wreck.x=500
 draw({events:[wreck]},[],bounds)
 assert.equal(debris.count,0)
 assert.equal(debris.visible,false)
})
