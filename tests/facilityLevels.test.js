import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,Matrix4,Vector3} from 'three'
import {models,catalog,normalizeSites} from '../mini/facilities/catalog.js'
import {enter,acquire,deploy,improve,upgradePrice,battle} from '../mini/campaign.js'
import {byName,fresh} from '../mini/library.js'
import {maintenance} from '../mini/facilities/service.js'
import {structures} from '../battle/structures.js'
import {outpost} from '../battle/defense.js'
import {map} from '../battle/map.js'

test('all built-ins retain damage, paid costs and local levels through save and battle',()=>{
 for(const id of catalog.ids.keys()){
  const d=catalog.ids.get(id),p=fresh()
  enter(p,0)
  const r=p.run
  r.sandbox=true
  assert.ok(acquire(r,0)&&deploy(r,byName[d.name],0),id)
  r.sandbox=false
  const s=r.land[0]
  s.hp=d.hp-35
  r.discount=80
  for(let i=0;i<4;i++){
   const price=upgradePrice(r,0)
   assert.equal(price,d.upgradeCosts[i]-(id==='mine'&&!i?80:0))
   r.cash=price-1
   assert.equal(improve(r,0),false)
   r.cash++
   const paid=s.paid
   assert.ok(improve(r,0))
   assert.equal(s.paid,paid+price)
   assert.equal(r.cash,0)
   assert.equal(s.level,i+2)
   assert.equal(r.discount,id==='mine'?0:80)
   assert.equal(maintenance(r,0).max-s.hp,35)
   const copy=JSON.parse(JSON.stringify(r))
   normalizeSites(copy)
   const b=battle(copy),g=b.targets.find(g=>g.site===0)
   assert.equal(g.max,d.upgradeHp?.[i]??d.hp)
   assert.equal(g.hp,g.max-35)
   b.r.sandbox=true
   assert.equal(improve(b.r,0),false)
  }
  r.sandbox=true
  assert.equal(improve(r,0),false)
 }
})

test('all level meshes and moving assemblies stay in their hex, then release temporary buffers',()=>{
 const scene=new Scene(),draw=structures(scene),f=outpost(map)
 const pos=new Vector3(),matrix=new Matrix4()
 for(const [i,id] of models.entries()){
  const b=f.core={kind:i<4?i+1:2,model:i<4?undefined:id,hp:1,x:0,y:0,lift:8}
  const states=new Set()
  for(let level=1;level<=5;level++){
   b.level=level
   for(let frame=level===1?20:0;frame<=20;frame++){
    b.assembly=frame===20?undefined:frame/20
    draw(f)
    for(const m of scene.children){
     if(!m.visible||!m.geometry.attributes.color)continue
     const a=m.geometry.attributes.position
     m.getMatrixAt(0,matrix)
     for(let j=0;j<a.count;j++){
      pos.fromBufferAttribute(a,j).applyMatrix4(matrix)
      const x=Math.abs(pos.x)/Math.sqrt(3)
      if(!(Math.max(2*x,Math.abs(pos.z)+x)<=f.radius&&Number.isFinite(pos.y)))assert.fail(id+' Lv.'+level)
     }
    }
   }
   assert.equal(scene.children.length,2)
   const body=scene.children.find(m=>m.geometry.attributes.color)
   const {position}=body.geometry.attributes
   states.add(Buffer.from(position.array.buffer).toString('base64'))
   assert.equal(states.size,level,id+' '+level)
   const version=body.instanceMatrix.version
   draw(f)
   assert.equal(body.instanceMatrix.version,version)
  }
 }
})

test('identical levels batch together, survive camera culling and split only when upgraded',()=>{
 const s=new Scene(),draw=structures(s),f=outpost(map)
 for(const tile of f.sites.slice(0,3)){
  tile.owned=true
  f.place(2,tile,1000).level=3
 }
 const bodies=()=>s.children.filter(m=>m.visible&&m.geometry.attributes.color&&m.userData.owners[0])
 draw(f)
 const [body]=bodies()
 assert.equal(body.count,3)
 draw(f,{intersectsBox:()=>false})
 draw(f)
 assert.equal(body,bodies()[0])
 f.buildings[0].level=4
 draw(f)
 assert.deepEqual(bodies().map(m=>m.count).sort(),[1,2])
 for(const building of f.buildings)building.level=4
 draw(f)
 assert.equal(bodies().length,1)
 assert.equal(bodies()[0].count,3)
 assert.ok(!s.children.includes(body))
})

test('a partially assembled building keeps its parts across a camera turn and a site refresh',()=>{
 const s=new Scene(),draw=structures(s),f=outpost(map),tile=f.sites[0]
 tile.owned=true
 const b=f.place(2,tile,1000)
 Object.assign(b,{level:3,assembly:.4,assemblyKey:{}})
 draw(f)
 const meshes=[...s.children]
 const moving=meshes.filter(m=>m.material.clippingPlanes)
 assert.equal(moving.length,2)
 draw(f,{intersectsBox:()=>false})
 assert.ok(moving.every(m=>!m.visible))
 b.site={...tile}
 b.assembly=.79
 draw(f)
 assert.deepEqual(s.children.map(m=>m.id),meshes.map(m=>m.id))
 assert.ok(moving.every(m=>m.visible&&m.userData.owners[0]===b.site))
 delete b.assembly
 draw(f)
 assert.ok(moving.every(m=>!m.parent))
})

test('growing a batch preserves matrices and picking through culling and re-entry',()=>{
 const s=new Scene(),draw=structures(s),f=outpost(map)
 const bodies=()=>s.children.filter(m=>m.visible&&m.geometry.attributes.color&&m.userData.owners[0])
 const check=()=>{
  const [body]=bodies()
  assert.ok(body.count<=body.instanceMatrix.count)
  for(let i=0;i<body.count;i++){
   const site=body.userData.owners[i]
   assert.equal(body.instanceMatrix.array[16*i+12],Math.fround(site.x))
   assert.equal(body.instanceMatrix.array[16*i+14],Math.fround(site.y))
  }
 }
 for(const tile of f.sites){
  tile.owned=true
  f.place(2,tile,1000).level=5
  draw(f);check()
 }
 draw(f,{intersectsBox:box=>box.min.x>f.core.x})
 check()
 draw(f);check()
 const [body]=bodies()
 assert.equal(body.count,36)
 assert.equal(body.instanceMatrix.count,37)
})
