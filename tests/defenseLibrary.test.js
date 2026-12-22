import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,Matrix4} from 'three'
import {fresh,byName,items} from '../mini/library.js'
import {enter,battle,improve,deploy,acquire,upgradePrice} from '../mini/campaign.js'
import {facilityMax} from '../mini/strategy.js'
import {defenses} from '../mini/defenses/catalog.js'
import {knownCue} from '../mini/audio/sounds.js'
import {models} from '../mini/defenses/models.js'
import {mid,map} from '../battle/map.js'
import {outpost} from '../battle/defense.js'
import {structures} from '../battle/structures.js'
import {impact} from '../mini/assault.js'

function setup(name,level=1){
 const p=fresh();p.sandbox=true;enter(p,0)
 const r=p.run
 r.land[0]={name,level}
 const b=battle(r),g=b.targets[1]
 b.guns[0].cd=999
 return {b,g}
}
function foe(g,k=6,x=-88,y=0){
 return {k,x:g.x+x,y:g.y+y,hp:5000,max:5000,d:100,phase:1}
}
function shoot(b,g){
 for(let i=0;i<38&&!b.defense.rounds.active.length;i++)b.defense.step(.04,1,1)
 assert.ok(b.defense.rounds.active.length,g.item.name)
 return b.defense.rounds.active[0]
}
test('all thirty defenses build, improve to five, retain missing HP and lock during a wave',()=>{
 assert.equal(items.filter(t=>t.defense).length,30)
 assert.equal(new Set(defenses.map(d=>d.id)).size,30)
 for(const d of defenses){
  assert.ok(models[d.id]&&knownCue(d.sound))
  const p=fresh();p.sandbox=true;enter(p,0)
  const r=p.run
  assert.ok(acquire(r,0)&&deploy(r,byName[d.name],0),d.name)
  r.land[0].hp=d.hp-80
  for(let level=1;level<5;level++){
   assert.equal(upgradePrice(r,0),d.upgradeCosts[level-1])
   assert.equal(improve(battle(r).r,0),false)
   assert.ok(improve(r,0))
   assert.equal(r.land[0].hp,facilityMax(d.name,level+1)-80)
  }
  assert.equal(improve(r,0),false)
  const g=battle(r).targets[1]
  assert.ok(g.strength>1&&g.reach>1&&g.rate>1)
 }
})
test('each attack mode acquires a valid target and deals damage, rounds leave on the muzzle tangent',()=>{
 for(const d of defenses.filter(d=>d.damage)){
  const {b,g}=setup(d.name)
  const e=foe(g,d.target==='空中'?16:6,-72,18)
  b.enemies.push(e)
  const p=shoot(b,g)
  if(!p.orbital){
   const dx=mid+p.x/.17-p.origin[0],dz=p.y/.15-p.origin[2]
   assert.ok(Math.abs(Math.atan2(dz,dx)-Math.atan2(Math.sin(g.yaw),Math.cos(g.yaw)))<1e-6,d.name)
   const pitch=Math.atan2(p.end-p.origin[1]+4*p.arc,Math.hypot(dx,dz))
   assert.ok(Math.abs(pitch-g.pitch)<1e-6,d.name)
  }
  if(!p.beam){
   assert.equal(e.hp,5000)
   b.defense.advance(p.duration*.99)
   assert.equal(e.hp,5000,d.name)
  }
  b.defense.advance(p.duration)
  assert.ok(e.hp<5000,d.name)
  const hp=e.hp
  b.defense.advance(1)
  assert.equal(e.hp,hp,d.name)
 }
})
test('mortar leading, evasion, air filtering and no early detonation',()=>{
 const {b,g}=setup('迫击炮塔')
 const t=foe(g),a=foe(g,16)
 t.vx=12;b.enemies.push(t,a)
 const p=shoot(b,g)
 assert.ok(p.arc>100&&p.x>t.x&&g.pitch>.45)
 t.x+=85
 b.defense.advance(p.duration)
 assert.equal(t.hp,5000);assert.equal(a.hp,5000)
 assert.equal(b.defense.hits.active.length,1)
})
test('anti-missile defense consumes the hostile projectile, repair and shield protect the core',()=>{
 const {b,g}=setup('反导拦截塔')
 const m=b.ops.missiles.take()
 m.x=g.x-70;m.y=g.y;m.age=.1;m.target=g
 shoot(b,g)
 assert.equal(b.ops.missiles.active.length,0)
 const c=setup('维修塔')
 c.b.targets[0].hp=c.b.r.hp=2700
 shoot(c.b,c.g)
 assert.equal(c.b.r.hp,2742)
 const s=setup('能量护盾塔')
 s.b.defense.step(.04,1,1)
 const hp=s.b.r.hp
 impact(s.b,s.b.targets[0],100)
 assert.equal(hp-s.b.r.hp,78)
 s.g.sleeping=true;s.b.defense.step(.04,1,1)
 assert.equal(s.b.targets[0].ward,0)
})
test('electric chain jumps twice, never hits the same target twice',()=>{
 const {b,g}=setup('电弧塔')
 for(let i=0;i<4;i++)b.enemies.push(foe(g,6,-70,i*9))
 shoot(b,g)
 assert.equal(b.enemies.filter(e=>e.hp<5000).length,3)
 assert.equal(b.defense.rounds.active.length,3)
})
test('all tower models render five levels, share batches and keep finite transforms when switching',()=>{
 const fort=outpost(map),scene=new Scene(),draw=structures(scene),m=new Matrix4()
 for(let i=0;i<36;i++){
  const site=fort.sites[i];site.owned=true
  const unit=fort.place(5,site,Infinity)
  unit.defense=defenses[i%30]
 }
 let peak=0
 for(let level=1;level<=5;level++){
  for(const b of fort.buildings){
   b.level=level;b.pitch=.8;b.yaw=-1.5;b.recoil=8
   b.assembly=level===1?undefined:.6
  }
  draw(fort)
  let triangles=0
  for(const mesh of scene.children)if(mesh.visible){
   triangles+=mesh.count*mesh.geometry.index.count/3
   for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,m)
    assert.ok(m.elements.every(Number.isFinite))
   }
  }
  peak=Math.max(peak,triangles)
  assert.ok(scene.children.length<42)
 }
 assert.ok(peak<95000,peak)
 for(const b of fort.buildings)b.defense=defenses[0]
 draw(fort)
 assert.ok(scene.children.filter(m=>m.visible).length<10)
})

test('disabled gun pauses fire, reactivation resumes tracking and twin barrels alternate',()=>{
 const {b,g}=setup('双联机炮')
 const target=foe(g)
 b.enemies.push(target)
 g.sleeping=true
 for(let i=0;i<30;i++)b.defense.step(.04,1,1)
 assert.equal(b.defense.rounds.active.length,0)
 g.sleeping=false
 const first=shoot(b,g)
 const muzzle=first.origin.slice()
 b.defense.advance(1)
 const second=shoot(b,g)
 assert.notDeepEqual(second.origin,muzzle)
 assert.equal(g.port,0)
})
test('support zones stop as soon as the tower is destroyed',()=>{
 for(const [name,key] of [['电磁干扰塔','jam'],['重力发生器','drag']]){
  const {b,g}=setup(name)
  const e=foe(g);b.enemies.push(e)
  b.defense.step(.04,1,1)
  assert.ok(e[key]>0)
  g.hp=0
  b.defense.step(.04,1,1)
  assert.equal(e[key],0)
 }
})
test('defense simulation completes a sustained mixed raid without growing projectile storage per frame',()=>{
 const p=fresh();p.sandbox=true;enter(p,0)
 const r=p.run
 r.land=r.land.map((_,i)=>({name:defenses[i]?.name??'矿场',level:5}))
 const b=battle(r)
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12
  b.enemies.push({k:6+i%11,x:214*Math.cos(a),y:190*Math.sin(a),d:214,hp:1e7,max:1e7,phase:i})
 }
 for(let i=0;i<700;i++){
  for(const g of b.targets)g.hp=g.max
  b.step(.025)
 }
 assert.equal(b.network.offline.size,0)
 assert.ok(b.targets.filter(g=>g.item.defense&&g.fired!=null).length>=22)
 assert.ok(b.defense.rounds.nodes.length<100)
 assert.ok(b.defense.hits.nodes.length<=128)
 for(const p of b.defense.rounds.active)assert.ok(p.origin.every(Number.isFinite))
})
