import {padRadius} from '../mini/board.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,Matrix4,Vector3} from 'three'
import {fresh,byName} from '../mini/library.js'
import {battle,enter,deploy,acquire,improve,settle} from '../mini/campaign.js'
import {map,mid} from '../battle/map.js'
import {outpost,structureScale,coreScale} from '../battle/defense.js'
import {structures} from '../battle/structures.js'
import {trackCore,targetHeight,recoil,barrelLength} from '../mini/mount.js'

test('battle reinforcements debit live cash, activate immediately and survive a win only',()=>{
 const p=fresh();enter(p,0)
 const r=p.run
 r.cash=2000
 for(const [i,name] of ['兵工厂','战车工厂','矿场'].entries()){
  acquire(r,i);deploy(r,byName[name],i)
 }
 const b=battle(r),money=r.cash
 assert.equal(acquire(b.r,3),false)
 assert.equal(improve(b.r,2),false)
 assert.equal(b.reinforce(byName['防空炮']),false)
 assert.equal(b.reinforce(byName['矿场']),false)
 assert.equal(b.reinforce(byName['战斗机']),false)
 assert.equal(b.reinforce(byName['步枪兵']),true)
 assert.equal(b.reinforce(byName['坦克']),true)
 assert.equal(b.r.cash,money-65-250)
 assert.equal(b.guns.filter(g=>g.army!=null).length,12)
 assert.equal(r.cash,money);assert.deepEqual(r.army,Array(10).fill('步枪兵'))
 b.r.land[0].name=''
 assert.equal(b.reinforce(byName['步枪兵']),false)
 b.won=true;settle(p,b)
 assert.deepEqual(p.run.army,[...r.army,'步枪兵','坦克'])
 assert.ok(!p.run.inBattle)
 assert.ok(acquire(p.run,3))
})
test('barrel transform and shot origin agree in 3D, recoil follows barrel axis',()=>{
 const scene=new Scene(),show=structures(scene),base=outpost(map)
 const g=base.core
 for(const k of [6,13,16]){
  const e={k,x:-53,y:42}
  let muzzle
  for(let i=0;i<40&&!muzzle;i++)muzzle=trackCore(g,e,g.lift,.025)
  assert.ok(muzzle)
  g.recoil=0;show(base)
  const barrel=scene.children.find(m=>m.geometry.attributes.position&&m.geometry.boundingBox?.max.x===barrelLength)
  const mesh=barrel||scene.children.find(m=>{m.geometry.computeBoundingBox();return m.geometry.boundingBox.max.x===barrelLength&&m.geometry.boundingBox.min.x>0})
  const matrix=new Matrix4()
  const tip=()=>{mesh.getMatrixAt(0,matrix);return new Vector3(barrelLength,0,0).applyMatrix4(matrix)}
  const at=tip(),dir=new Vector3(mid+e.x/.17,targetHeight(k),e.y/.15).sub(at).normalize()
  assert.ok(at.distanceTo(new Vector3(...muzzle))<.001)
  g.recoil=recoil(.03);show(base)
  assert.ok(at.sub(tip()).distanceTo(dir.multiplyScalar(12*coreScale))<.001)
  assert.equal(recoil(.18),0)
 }
})

test('building stays locked between waves, opens after the stage, then locks at next launch',()=>{
 const p=fresh()
 enter(p,0)
 const r=p.run
 r.cash=5000
 for(const [i,name] of ['矿场','兵工厂','哨戒炮'].entries()){
  assert.ok(acquire(r,i))
  assert.ok(deploy(r,byName[name],i))
 }
 assert.ok(acquire(r,3))
 function locked(run){
  assert.equal(acquire(run,4),false)
  assert.equal(deploy(run,byName['防空炮'],3),false)
  assert.equal(improve(run,0),false)
 }
 const b=battle(r)
 locked(b.r)
 for(let i=0;i<4000&&b.wave===1&&!b.lost;i++)b.step(.03)
 assert.equal(b.wave,2)
 assert.equal(b.enemies.length,0)
 locked(b.r)
 for(let i=0;i<b.count*1800&&!b.won&&!b.lost;i++)b.step(.03)
 assert.ok(b.won)
 settle(p,b)
 assert.equal(p.run.stage,1)
 assert.ok(improve(p.run,0))
 assert.ok(acquire(p.run,5))
 assert.equal(deploy(p.run,byName['兵工厂'],5),false)
 assert.ok(deploy(p.run,byName['矿场'],5))
 locked(battle(p.run).r)
})

test('each zone grants one ten-person formation only on its first stage',()=>{
 for(const zone of [0,1]){
  const p=fresh();p.cleared=zone;enter(p,zone)
  const r=p.run
  r.cash=3000
  acquire(r,0)
  assert.ok(deploy(r,byName['兵工厂'],0))
  assert.deepEqual(r.army,Array(10).fill('步枪兵'))
  r.formation.forEach(({x,y},i)=>{
   assert.ok(Math.abs(x-padRadius*3.2*Math.cos(i*Math.PI/5))<1e-6)
   assert.ok(Math.abs(y*17/15-padRadius*3.2*Math.sin(i*Math.PI/5))<1e-6)
  })
  r.land[0].name=''
  assert.ok(deploy(r,byName['兵工厂'],0))
  for(let retry=0;retry<2;retry++)assert.equal(battle(JSON.parse(JSON.stringify(r))).units.length,10)
  const late=fresh();enter(late,0)
  late.run.stage=1
  acquire(late.run,0)
  assert.ok(deploy(late.run,byName['兵工厂'],0))
  assert.equal(late.run.army.length,0)
 }
})

test('claiming occupied land clears the pad while keeping the other sectors in place',async()=>{
 const {tiles}=await import('../mini/campaign.js')
 const p=fresh();enter(p,0)
 const r=p.run
 acquire(r,0);deploy(r,byName['兵工厂'],0)
 const before=r.formation
 const gap=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*17/15)
 const i=tiles.findIndex(t=>t.near.includes(0)&&before.some(u=>gap(t,u)<padRadius+8))
 assert.ok(i>=0&&acquire(r,i))
 assert.notDeepEqual(r.formation,before)
 r.formation.forEach((u,j)=>{
  assert.ok(gap(tiles[i],u)>=padRadius+u.size)
  if(gap(tiles[i],before[j])>=padRadius+8)assert.deepEqual(u,before[j])
 })
})

test('last casualty sinks and disappears without extending score time or paying income',async()=>{
 const {removalAge,sinkDepth}=await import('../mini/transitions.js')
 const p=fresh();enter(p,0)
 acquire(p.run,0);deploy(p.run,byName['兵工厂'],0)
 acquire(p.run,1);deploy(p.run,byName['哨戒炮'],1)
 const b=battle(p.run)
 for(let i=0;i<b.count*1800&&!b.finishing;i++)b.step(.03)
 assert.ok(b.finishing&&b.fallen.length)
 const {time}=b,cash=b.r.cash
 assert.equal(sinkDepth(1),0)
 assert.ok(sinkDepth(1.5)>0&&sinkDepth(1.5)<sinkDepth(removalAge))
 assert.equal(b.reinforce(byName['步枪兵']),false)
 for(let i=0;i<Math.ceil(removalAge/.03);i++)b.step(.03)
 assert.ok(b.won)
 assert.equal(b.fallen.length,0)
 assert.equal(b.r.cash,cash)
 assert.equal(b.time,time)
})

test('construction installs rigid modules in stages and removes temporary equipment',()=>{
 for(const kind of [1,2,3,4,5,6]){
  const scene=new Scene(),show=structures(scene),base=outpost(map)
  const site=base.sites[0];site.owned=true
  const building=base.place(kind,site,Infinity)
  if(kind>=5)building.defense=byName[kind===5?'哨戒炮':'防空炮'].defense
  function stage(progress){
   building.construction=progress;show(base)
   let parts=0
   for(const m of scene.children){
    if(!m.visible||!m.geometry.userData.ranges)continue
    const i=m.userData.owners.indexOf(site)
    if(i<0)continue
    const matrix=new Matrix4();m.getMatrixAt(i,matrix)
    const scale=new Vector3().setFromMatrixScale(matrix).divideScalar(m.geometry.userData.ranges.scale)
    assert.ok(scale.distanceTo(new Vector3(structureScale,structureScale,structureScale))<.0001)
    parts++
   }
   return parts
  }
  assert.equal(stage(0),0)
  assert.equal(stage(.22),1)
  assert.equal(stage(.48),2)
  assert.equal(stage(.76),3)
  assert.equal(stage(1),kind<5?1:3)
  assert.ok(scene.children.every(m=>!m.visible||m.geometry.userData.ranges||m.material.map))
 }
})

test('concurrent builds share a gantry batch but retain independent welding heights',()=>{
 const scene=new Scene(),draw=structures(scene),base=outpost(map)
 const sites=base.sites.slice(0,10).map((site,i)=>{
  site.owned=true
  const b=base.place(2,site,Infinity)
  b.construction=.36+i*.013
  return b
 })
 draw(base)
 const active=()=>scene.children.filter(m=>m.visible)
 const gear=active().filter(m=>m.geometry.attributes.motion)
 assert.equal(gear.length,1)
 assert.equal(gear[0].count,sites.length)
 const matrix=new Matrix4()
 sites.forEach((b,i)=>{
  gear[0].getMatrixAt(i,matrix)
  assert.ok(Math.abs(matrix.elements[5]-b.construction*structureScale)<1e-6)
 })
 const layers=active().filter(m=>m.geometry.userData.weld)
 assert.equal(layers.length,2)
 assert.ok(layers.some(({instanceColor:c})=>sites.every((_,i)=>!i||c.getX(i)>c.getX(i-1))))
 for(const b of sites)b.construction=1
 draw(base)
 assert.ok(active().every(m=>!m.geometry.userData.weld&&!m.geometry.attributes.motion))
})
