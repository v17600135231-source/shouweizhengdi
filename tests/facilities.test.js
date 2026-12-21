import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene} from 'three'
import {structures} from '../battle/structures.js'
import {compileFacilities,catalog,models,normalizeSites} from '../mini/facilities/catalog.js'
import {useBuildingPack,buildingPackKey} from '../mini/facilities/operations.js'
import {grid,layout} from '../mini/facilities/grid.js'
import {refreshGrid,tickFacilities} from '../mini/facilities/effects.js'
import {items,fresh,byName,rank,installBuildings} from '../mini/library.js'
import {enter,acquire,battle,deploy,need,price,settle,tiles} from '../mini/campaign.js'
import {relocate} from '../mini/strategy.js'

function setup(){
 const p=fresh()
 p.cleared=12
 enter(p,3)
 const r=p.run
 r.cash=5e4
 for(const n of ['科技实验室','训练中心','无人机巢','战车工厂','机场'])r.levels[n]=5
 for(let i=0;i<18;i++)assert.ok(acquire(r,i))
 return r
}
const build=(r,i,name)=>assert.ok(deploy(r,byName[name],i),name+' '+need(r,byName[name],i))
const example={id:'mobileCell',name:'移动电源',model:'battery',info:'供电并提升主塔射速',cost:178,hp:816,power:3,limit:1,unlock:{clearZone:0},effects:{coreRate:10}}
const pack={version:1,revision:42,buildings:[example]}

test('all 36 planned entries match costs, health and power and can be built in regular mode',()=>{
 const data=JSON.parse(readFileSync('docs/game-design/buildings.json','utf8'))
 assert.equal(data.buildings.length,36)
 for(const d of data.buildings){
  const item=byName[d.name]
  assert.ok(item.facility)
  for(const key of ['id','cost','hp','limit','power','unlock'])assert.deepEqual(item.facility[key],d[key])
  const r=setup()
  if(d.era==='future'){build(r,4,'科技实验室');build(r,5,'发电站')}
  const req=item.facility.neighbor||item.facility.requires
  if(req)build(r,1,catalog.ids.get(req).name)
  if(d.id==='substation'){build(r,1,'科技实验室');build(r,2,'情报分析室')}
  const cash=r.cash
  build(r,0,d.name)
  assert.equal(cash-r.cash,d.cost)
  const b=battle(r)
  assert.equal(b.targets[1].max,d.hp)
  assert.equal(b.targets[1].sleeping,false)
  assert.equal(deploy(b.r,item,3),false)
  b.step(.04)
 }
})
test('every additional model bakes once and remains pickable across redraws',()=>{
 const scene=new Scene(),draw=structures(scene)
 const buildings=models.slice(4).map((model,i)=>({model,site:{i},x:i*20,y:0,kind:2,hp:1,lift:20}))
 const fort={buildings,sites:[],core:{x:0,y:0,lift:8,kind:0,tier:0,hp:1},radius:112}
 draw(fort)
 const total=scene.children.length
 for(let i=0;i<4;i++)draw(fort)
 assert.equal(scene.children.length,total)
 for(const b of buildings){
  const mesh=scene.children.find(m=>m.userData.owners[0]===b.site)
  assert.ok(mesh&&mesh.count===1)
  mesh.geometry.computeBoundingSphere()
  assert.ok(Number.isFinite(mesh.geometry.boundingSphere.radius))
 }
})
test('placement and migration enforce adjacency, zone restrictions and caps without spending',()=>{
 const r=setup()
 r.zone=0
 assert.match(need(r,byName['排水泵站'],0),/战区/)
 const cash=r.cash
 assert.equal(deploy(r,byName['训练中心'],0),false)
 assert.equal(r.cash,cash)
 build(r,0,'兵工厂');build(r,1,'训练中心')
 assert.equal(layout(r).fx.infantry,12)
 assert.match(need(r,byName['训练中心'],2),/上限/)
 r.stage=1
 assert.equal(relocate(r,1,tiles.findIndex((_,i)=>i>0&&!tiles[0].near.includes(i))),false)
 assert.ok(relocate(r,0,tiles.findIndex((_,i)=>i>1&&!tiles[1].near.includes(i))))
 assert.ok(layout(r).offline.has(1))
 assert.equal(layout(r).fx.infantry,undefined)
})
test('power loss disables equipment, emergency generation lasts once for 20 seconds',()=>{
 const r=setup()
 build(r,0,'科技实验室')
 assert.match(need(r,byName['超算中心'],1),/缺电/)
 build(r,2,'发电站');build(r,1,'超算中心');build(r,3,'备用机房')
 const b=battle(r)
 assert.equal(b.network.supply,10)
 b.r.land[2]={name:'',level:1};b.targets[3].hp=0;b.ruins.push({})
 refreshGrid(b)
 assert.equal(b.network.supply,8)
 assert.equal(b.backupUntil,20)
 b.time=20;tickFacilities(b,false)
 assert.equal(b.network.supply,4)
 assert.equal(b.targets[2].sleeping,true)
 assert.equal(b.network.fx.towerRate,undefined)
 refreshGrid(b)
 assert.equal(b.network.supply,4)
})
test('adjacent repair does not heal distant structures and nano repairs once per wave',()=>{
 const r=setup()
 build(r,0,'维修站');build(r,1,'矿场');build(r,5,'兵工厂')
 const b=battle(r),mine=b.targets[2],far=b.targets[3]
 far.hp=100;mine.hp=500
 tickFacilities(b,true)
 assert.equal(mine.hp,506);assert.equal(far.hp,100)
 build(r,3,'科技实验室');build(r,6,'发电站')
 const j=tiles[1].near.find(k=>!r.land[k].name)
 build(r,j,'纳米修复厂')
 const n=battle(r)
 n.targets[2].hp=200;tickFacilities(n,true)
 assert.equal(n.targets[2].hp,500)
 tickFacilities(n,false)
 assert.equal(n.targets[2].hp,500)
})
test('discounted batch price equals the actual debit both before and during battle',()=>{
 const r=setup()
 build(r,0,'兵工厂');build(r,1,'预备役营地')
 const soldier=byName['步枪兵']
 assert.equal(price(r,soldier,3),177)
 const money=r.cash
 assert.ok(deploy(r,soldier,null,3))
 assert.equal(money-r.cash,177)
 const b=battle(r)
 assert.ok(b.reinforce(soldier,3))
 assert.equal(money-b.r.cash,354)
})
test('operator content survives a JSON round trip, is pinned per run and activates without a new code branch',t=>{
 t.after(()=>installBuildings())
 const api={getStorageSync:k=>k===buildingPackKey?JSON.stringify(pack):null}
 useBuildingPack(api)
 const r=setup()
 assert.equal(rank(r,example.name),1)
 build(r,0,example.name)
 const saved=JSON.parse(JSON.stringify(r))
 installBuildings()
 assert.ok(!byName[example.name])
 useBuildingPack({},saved)
 const b=battle(saved)
 assert.equal(b.guns[0].rate,1.1)
 assert.equal(b.network.supply,7)
 assert.equal(b.targets[1].max,816)
 assert.equal(b.targets[1].item.icon,byName['蓄能站'].icon)
 b.won=true
 const p={...fresh(),run:saved}
 settle(p,b)
 assert.equal(p.run.land[0].id,example.id)
 useBuildingPack({})
 assert.equal(byName[example.name],undefined)
})
test('bad operator entries are rejected atomically, legacy name-only saves gain ids',()=>{
 const size=items.length
 for(const patch of [{name:'主基地'},{name:'战斗机'},{id:'mine'},{hp:-1},{model:'missing'},{effects:{eval:1}},{requires:'missing'},{unlock:{blueprint:'lab',level:9}},{script:'not allowed'}]){
  assert.throws(()=>installBuildings({...pack,buildings:[{...example,...patch}]}))
  assert.equal(items.length,size)
  assert.ok(!byName[example.name])
 }
 assert.throws(()=>compileFacilities({...pack,buildings:[example,example]}))
 const r={land:[{name:'矿场',hp:100,level:3},null]}
 normalizeSites(r)
 assert.deepEqual(r.land[0],{name:'矿场',id:'mine',hp:100,level:3})
 assert.equal(grid(r.land).supply,4)
})

test('repairs never inflate resale, mine rebates use actual spend and a stale removal cannot pay twice',async()=>{
 const {restoreSite,maintenance,dismantle}=await import('../mini/facilities/service.js')
 const {improve}=await import('../mini/campaign.js')
 const r=setup()
 build(r,0,'矿场')
 const mine=r.land[0]
 r.discount=80
 assert.ok(improve(r,0))
 mine.hp=600
 assert.equal(maintenance(r,0).fee,24)
 assert.ok(restoreSite(r,0))
 assert.equal(maintenance(r,0).refund,132)
 const b=battle(r)
 assert.equal(dismantle(b.r,0,b.r.land[0]),false)
 const cash=r.cash
 assert.ok(dismantle(r,0,mine))
 assert.equal(dismantle(r,0,mine),false)
 assert.equal(r.cash,cash+132)
 assert.equal(r.land[0].name,'')
})
