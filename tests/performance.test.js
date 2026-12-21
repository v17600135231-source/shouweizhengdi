import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Color,Frustum,InstancedMesh,Matrix4,MeshBasicMaterial,Scene} from 'three'
import {terrainVisibility,distantModel,uploadVisible} from '../battle/visibility.js'
import {qualityController,renderScale} from '../battle/performance.js'
import {workshop} from '../battle/models.js'

test('mobile resolution has a pixel budget, sheds load and recovers only after two fast windows',()=>{
 assert.equal(renderScale(3,390,844),1.65)
 assert.ok(renderScale(3,1440,1080)**2*1440*1080<=1450001)
 const quality=qualityController()
 const window=ms=>{for(let i=0;i<2400/ms;i++)quality.sample(ms)}
 window(40)
 assert.equal(quality.scale,.88)
 window(20)
 assert.equal(quality.scale,.88)
 window(20)
 assert.equal(quality.scale,1)
 for(let i=0;i<8;i++)window(48)
 assert.equal(quality.scale,.64)
 quality.reset()
 window(30)
 assert.equal(quality.scale,.64)
})

test('static scenery keeps colors aligned when panning and skips unchanged uploads',()=>{
 const batch=new InstancedMesh(new BoxGeometry(),new MeshBasicMaterial(),2)
 const cull=terrainVisibility(batch,[[new Matrix4(),new Color(0xff0000)],[new Matrix4().makeTranslation(1500,0,0),new Color(0x0000ff)]])
 function pan(x){
  const camera=new Matrix4().makeOrthographic(x-20,x+20,20,-20,-20,20)
  cull(new Frustum().setFromProjectionMatrix(camera),camera)
 }
 pan(0)
 assert.equal(batch.count,1)
 assert.equal(batch.instanceColor.array[0],1)
 const version=batch.instanceMatrix.version
 pan(0);pan(10)
 assert.equal(batch.instanceMatrix.version,version)
 pan(750)
 assert.equal(batch.visible,false)
 pan(1500)
 assert.equal(batch.visible,true)
 assert.equal(batch.instanceColor.array[2],1)
 assert.equal(batch.instanceMatrix.array[12],1500)
 assert.equal(batch.instanceMatrix.updateRanges[0].count,16)
 batch.count=0
 uploadVisible(batch)
 assert.equal(batch.visible,false)
})

test('detail switches have a dead band and preserve the animated muzzle in all modern units',()=>{
 assert.equal(distantModel(39,true),true)
 assert.equal(distantModel(39,false),false)
 assert.equal(distantModel(45,true),false)
 const batch=workshop(new Scene(),true)
 for(let k=6;k<=16;k++){
  const u={world:true,k,phase:1,alt:310,yaw:1,direction:.7,gait:.7,stance:.5}
  const render=(distant,small)=>{
   batch.begin()
   Object.assign(u,{distant,small,tip:null})
   batch.model(u,1,new Matrix4())
   batch.finish()
   return u.tip
  }
  const near=render(false,false)
  assert.ok(near?.every(Number.isFinite))
  assert.deepEqual(render(true,false),near)
  assert.deepEqual(render(true,true),near)
 }
})

test('shared WebGL and HUD pixel density scales with the screen within budget',async()=>{
 const {canvasRatio}=await import('../battle/performance.js')
 for(const [w,h,dpr] of [[844,390,2],[844,390,3],[390,844,3],[1920,1080,2]]){
  const ratio=canvasRatio(w,h,dpr)
  assert.ok(ratio<=dpr)
  assert.ok(w*h*ratio**2<=2350001)
 }
 assert.equal(canvasRatio(844,390,2),2)
 assert.ok(canvasRatio(844,390,3)>2.6)
})

test('24 detailed fighters reuse two batches and preserve the complete triangle count',()=>{
 const scene=new Scene(),models=workshop(scene,true)
 const root=new Matrix4()
 for(let frame=0;frame<3;frame++){
  models.begin()
  for(let i=0;i<24;i++)models.model({k:16,t:0,yaw:i+frame,alt:450,world:true,distant:false},frame,root)
  models.finish()
  assert.equal(scene.children.length,2)
  assert.equal(scene.children.reduce((n,m)=>n+m.count,0),48)
  assert.equal(scene.children.reduce((n,m)=>n+(m.geometry.index??m.geometry.attributes.position).count*m.count/3,0),31776)
 }
})

test('pool release retains active entries and render nodes reset state on reuse',async()=>{
 const {NodePool,renderQueues}=await import('../mini/nodePool.js')
 const p=new NodePool(),first=p.take(),second=p.take()
 p.release(0)
 assert.equal(p.active[0],second)
 assert.equal(p.take(),first)
 const q=renderQueues()
 q.begin()
 const jet=q.actor(16,0,0,0,0,0,300)
 jet.queued=true;jet.bank=.5;jet.tip=[1,2,3]
 q.shot(jet,1,2,3,4,5,6,true,0,[9,8,7])
 q.event(0,0,0,0,0,true)
 const old=q.combat.shots[0]
 q.begin()
 assert.equal(q.units.length+q.combat.shots.length+q.combat.events.length,0)
 const rifle=q.actor(6,20,30,1,0,0,0)
 assert.equal(rifle,jet);assert.ok(!rifle.queued&&!rifle.tip&&!rifle.bank)
 q.shot(null,3,2,1,0,0,0,false,0)
 assert.equal(q.combat.shots[0],old)
 assert.deepEqual(old.origin,[3,2,1])
 assert.ok(!old.muzzle&&!old.u&&!old.heavy)
 q.event(0,0,0,135)
 assert.equal(q.combat.events[0].wreck,false)
})

for(const multi of [false,true])test('mixed army preserves detail through LOD, recoil and slot reuse, multi-draw '+multi,()=>{
 const scene=new Scene(),models=workshop(scene,true,multi)
 const root=new Matrix4(),transform=new Matrix4()
 function frame(copies,distant,small,flash){
  models.begin()
  for(let k=6;k<=16;k++)for(let j=0;j<copies;j++){
   const u={k,t:j%2,world:true,distant,small,flash,alt:310,bank:.35,pitch:.2,
    phase:j,yaw:.71,direction:.3,stance:.5,gait:.85,elevation:.2}
   models.model(u,1,root.makeTranslation(k*100,0,j*150))
   assert.ok(u.tip.every(Number.isFinite))
  }
  models.finish()
  let instances=0,triangles=0
  for(const mesh of scene.children){
   if(!mesh.visible)continue
   if(mesh.isBatchedMesh){
    for(let i=0;i<mesh.instanceCount;i++)if(mesh.getVisibleAt(i)){
     mesh.getMatrixAt(i,transform)
     assert.ok(transform.elements.every(Number.isFinite))
     triangles+=mesh.getGeometryRangeAt(mesh.getGeometryIdAt(i)).count/3
     instances++
    }
   }else{
    triangles+=mesh.count*(mesh.geometry.index??mesh.geometry.attributes.position).count/3
    instances+=mesh.count
   }
  }
  return {instances,triangles}
 }
 const full=frame(3,false,false,0)
 assert.ok(full.instances<=768)
 assert.equal(full.triangles,239268)
 assert.equal(frame(1,false,false,0).triangles,79756)
 assert.equal(frame(3,true,false,0).triangles,47013)
 assert.equal(frame(3,true,true,0).triangles,31401)
 assert.equal(frame(3,false,false,.1).triangles,240648)
 assert.deepEqual(frame(0,false,false,0),{instances:0,triangles:0})
 assert.deepEqual(frame(3,false,false,0),full)
})

test('moving actors reuse tint buffers and refresh them when the team changes',()=>{
 const scene=new Scene(),models=workshop(scene,true)
 const matrix=new Matrix4()
 function frame(t,x){
  models.begin()
  for(let i=0;i<20;i++)models.model({k:16,t,world:true,alt:450,yaw:.1},1,matrix.makeTranslation(x,0,i*50))
  models.finish()
  return scene.children.map(m=>m.instanceColor.version)
 }
 const first=frame(0,0)
 assert.deepEqual(frame(0,20),first)
 const next=frame(1,30)
 assert.notDeepEqual(next,first)
 assert.deepEqual(frame(1,40),next)
})

test('full five-level base batches each surface and only updates sliding leaves',async()=>{
 const {perimeter}=await import('../mini/egress.js')
 const {structures}=await import('../battle/structures.js')
 const {outpost}=await import('../battle/defense.js')
 const {map}=await import('../battle/map.js')
 const {models}=await import('../mini/facilities/catalog.js')
 const base=outpost(map),scene=new Scene(),draw=structures(scene)
 base.core.tier=4
 base.sites.forEach((site,i)=>{
  site.owned=true
  const b=base.place(i<4?i+1:2,site,Infinity)
  b.level=5
  if(i>=4)b.model=models[i]
 })
 const faces=perimeter({land:base.sites.map(()=>({name:'occupied'}))})
 for(const {index,gate,exposed} of faces){
  Object.assign(index<0?base.core:base.sites[index].unit,{gate,exposed})
 }
 draw(base)
 const visible=scene.children.filter(m=>m.visible)
 const sum=meshes=>meshes.reduce((n,m)=>n+m.count*m.geometry.index.count/3,0)
 assert.ok(sum(visible)<=70000)
 assert.ok(sum(visible.filter(m=>m.castShadow))<=55000)
 const deck=visible.find(m=>m.material.map)
 assert.equal(deck.count,37)
 assert.equal(deck.material.map.image.data.length,512)
 const versions=()=>visible.map(m=>m.instanceMatrix.version)
 const before=versions()
 draw(base)
 assert.deepEqual(versions(),before)
 base.sites[faces.find(f=>f.gate>=0).index].unit.door=.6
 draw(base)
 assert.equal(versions().filter((v,i)=>before[i]!==v).length,1)
})
