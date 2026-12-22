import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Color,Frustum,InstancedMesh,Matrix4,MeshBasicMaterial,Scene} from 'three'
import {terrainVisibility,distantModel,mediumInfantry,uploadVisible} from '../battle/visibility.js'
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
   return u.tip.slice()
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

test('24 detailed fighters reuse two batches and retain the optimized triangle count',()=>{
 const scene=new Scene(),models=workshop(scene,true)
 const root=new Matrix4()
 for(let frame=0;frame<3;frame++){
  models.begin()
  for(let i=0;i<24;i++)models.model({k:16,t:0,yaw:i+frame,alt:450,world:true,distant:false},frame,root)
  models.finish()
  assert.equal(scene.children.length,2)
  assert.equal(scene.children.reduce((n,m)=>n+m.count,0),48)
  assert.equal(scene.children.reduce((n,m)=>n+(m.geometry.index??m.geometry.attributes.position).count*m.count/3,0),21024)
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
 assert.equal(full.triangles,100110)
 assert.equal(frame(1,false,false,0).triangles,33370)
 assert.equal(frame(3,true,false,0).triangles,24942)
 assert.equal(frame(3,true,true,0).triangles,17274)
 assert.equal(frame(3,false,false,.1).triangles,101352)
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
 for(const {index,exposed} of faces){
  Object.assign(index<0?base.core:base.sites[index].unit,{exposed})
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
 assert.equal(faces.filter(f=>f.exposed).length,18)
})

test('3D tiers reduce work while the HUD retains density and logical touch coordinates',async()=>{
 const {fieldDensity,canvasRatio}=await import('../battle/performance.js')
 const width=844*420/390,height=420,density=canvasRatio(844,390,3)*390/420
 const tiers=[1,.88,.76,.64].map(q=>fieldDensity(width,height,density,q))
 assert.ok(tiers[0]<density&&tiers[0]**2*width*height<=1700001)
 assert.equal(tiers[3],1.6)
 assert.ok(tiers.every((n,i)=>!i||n<tiers[i-1]-.1))
 for(const q of [1,.88,.76,.64]){
  const close=fieldDensity(width,height,density,q,true)
  assert.ok(close>fieldDensity(width,height,density,q))
  assert.ok(close**2*width*height<=2350001)
 }
 assert.ok(fieldDensity(width,height,1,1,true)>1)
 assert.equal(fieldDensity(width,height,.93,.64),.93)
})

test('quality notices uneven pacing, disregards a single stall and recovers gradually',()=>{
 const q=qualityController()
 q.sample(720)
 for(let i=0;i<160;i++)q.sample(16)
 assert.equal(q.scale,1)
 q.reset()
 for(let i=0;i<30;i++)for(const dt of [12,12,12,12,32])q.sample(dt)
 assert.equal(q.scale,.88)
 for(let i=0;i<8;i++)q.sample(290)
 assert.equal(q.scale,.76)
 q.reset()
 assert.equal(q.sample(6000),false)
 for(let i=0;i<300;i++)q.sample(16)
 assert.equal(q.scale,.88)
})

test('camera moves the same distance per second at common refresh rates',async()=>{
 const {cameraBlend}=await import('../battle/performance.js')
 const residual=hz=>(1-cameraBlend(1000/hz))**(hz/5)
 for(const hz of [30,90,120])assert.ok(Math.abs(residual(60)-residual(hz))<1e-8)
 assert.ok(cameraBlend(2000)<.6)
})

test('opt-in meter shows P95, slow frames and excludes paused time',async()=>{
 const m=(await import('../battle/performance.js')).frameMeter()
 let t=100
 m.sample(t)
 for(let i=0;i<93;i++)m.sample(t+=16)
 for(let i=0;i<7;i++)m.sample(t+=75)
 assert.equal(m.sample(t),'50 FPS   P95 75 ms   ≥50 ms 7')
 m.reset()
 assert.equal(m.sample(t+50000),'')
})

test('mobile infantry reduce curved surfaces at mid range without changing aim or growing pools',()=>{
 assert.equal(mediumInfantry(90,true),true)
 assert.equal(mediumInfantry(90,false),false)
 assert.equal(mediumInfantry(81,false),true)
 assert.equal(mediumInfantry(99,true),false)
 const scene=new Scene(),m=workshop(scene,true),root=new Matrix4()
 const u={k:6,world:true,t:0,phase:1,yaw:.2,direction:.7,gait:.9}
 function draw(medium){
  u.medium=medium
  u.tip=null
  m.begin()
  for(let i=0;i<24;i++)m.model(u,1,root)
  m.finish()
  const active=scene.children.filter(mesh=>mesh.visible&&mesh.count)
  const triangles=active.reduce((sum,mesh)=>sum+mesh.geometry.index.count*mesh.count/3,0)
  assert.ok(u.tip.every(Number.isFinite))
  return {tip:u.tip.slice(),triangles,batches:active.length}
 }
 const near=draw(false),mid=draw(true),count=scene.children.length
 assert.deepEqual(mid.tip,near.tip)
 assert.equal(mid.batches,near.batches)
 assert.ok(mid.triangles<near.triangles*.7)
 assert.deepEqual(draw(false),near)
 assert.deepEqual(draw(true),mid)
 assert.equal(scene.children.length,count)
})

test('sustained 30 FPS lowers the first tier early without charging the same slow window twice',()=>{
 const q=qualityController()
 for(let i=0;i<29;i++)q.sample(32)
 assert.equal(q.scale,1)
 assert.ok(q.sample(32))
 for(let i=30;i<75;i++)q.sample(32)
 assert.equal(q.scale,.88)
 for(let i=0;i<300;i++)q.sample(16)
 assert.equal(q.scale,1)
})

test('fire and smoke use one record per visible burst and expire independently',async()=>{
 const {effects}=await import('../battle/effects.js')
 const scene=new Scene(),draw=effects(scene)
 const [fire,smoke]=scene.children.filter(m=>m.geometry.attributes.burst)
 const events=Array.from({length:20},(_,i)=>({x:i,y:12,alt:2,radius:30,age:.1}))
 const frame=()=>draw({events,shots:[]},[],{intersectsSphere:s=>s.center.x<15})
 frame()
 for(const {geometry:g} of [fire,smoke]){
  assert.equal(g.instanceCount,15)
  assert.equal(g.drawRange.count,72)
  assert.equal(g.attributes.burst.meshPerAttribute,1)
  assert.equal(g.attributes.burst.updateRanges[0].count,60)
  assert.equal(g.attributes.radius.updateRanges[0].count,15)
 }
 for(const e of events)e.age=.6
 frame()
 assert.ok(!fire.visible&&smoke.visible)
 events.length=0;frame()
 assert.equal(smoke.geometry.instanceCount,0)
 assert.ok(!smoke.visible)
})

test('GPU tracers freeze muzzle at launch and reuse the attribute buffers',async()=>{
 const {tracerBatch}=await import('../battle/tracers.js')
 const scene=new Scene(),draw=tracerBatch(scene,.85,1)
 const mesh=scene.children[0],{launch,destination}=mesh.geometry.attributes
 const tip=[1,2,3],u={tip,tipBuffer:tip}
 const s={u,x:8,y:10,end:48,age:.05,duration:.1,heavy:true}
 draw([s,s])
 assert.equal(mesh.geometry.instanceCount,1)
 assert.deepEqual([...launch.array],[1,2,3,.5])
 assert.deepEqual([...destination.array],[8,85,10,1])
 tip[0]=55;s.age=.1;draw([s])
 assert.deepEqual([...launch.array],[1,2,3,1])
 draw([])
 assert.equal(mesh.visible,false)
})

test('browser layer matches rotated HUD and disappears outside the field',async()=>{
 const {webLayer}=await import('../mini/webLayer.js')
 const canvas={style:{},hidden:false}
 const api=webLayer({before:c=>assert.equal(c,canvas)})
 api.setViewport({x:380,y:12,width:792,height:370,rotated:true})
 api.mountField(canvas)
 assert.match(canvas.style.cssText,/left:380px;top:12px;width:792px;height:370px;transform:rotate\(90deg\)/)
 api.showField(false);assert.ok(canvas.hidden)
 api.showField(true);assert.ok(!canvas.hidden)
 api.setViewport({x:10,y:10,width:810,height:370,rotated:false})
 assert.match(canvas.style.cssText,/rotate\(0deg\)/)
})

for(const small of [true,false])test('96 marchers preserve leg geometry and fall back to IK, tiny='+small,()=>{
 const scene=new Scene(),m=workshop(scene,true),root=new Matrix4()
 const legs=m.marchMesh(!small)
 assert.equal(legs.visible,false)
 function draw(gait){
  m.begin()
  for(let i=0;i<96;i++)m.model({k:6,world:true,distant:true,small,phase:i,t:i%2,gait},1,root)
  m.finish()
  let count=0,triangles=0
  for(const mesh of scene.children)if(mesh.visible){
   count+=mesh.count;triangles+=mesh.count*mesh.geometry.index.count/3
  }
  return {count,triangles}
 }
 const moving=draw(1)
 assert.equal(legs.count,96)
 assert.equal(legs.instanceColor.getY(1),1)
 assert.notEqual(legs.instanceColor.getX(0),legs.instanceColor.getX(1))
 const shader={uniforms:{},vertexShader:''}
 legs.material.onBeforeCompile(shader)
 const {width,height,data}=shader.uniforms.strides.value.image
 assert.equal(width,legs.geometry.attributes.position.count)
 assert.equal(height,64)
 assert.ok(data.every(n=>(n&0x7c00)!==0x7c00))
 const ik=draw(.99999)
 assert.equal(legs.visible,false)
 assert.equal(ik.triangles,moving.triangles)
 assert.equal(ik.count-moving.count,96*(small?5:11))
 assert.deepEqual(draw(1),moving)
 assert.equal(m.marchMesh(!small),legs)
})

test('session metrics survive backgrounding, exclude paused time and tolerate missing memory APIs',async()=>{
 const {frameMeter}=await import('../battle/performance.js')
 let bytes=10485760
 const m=frameMeter(()=>bytes)
 m.sample(100);m.sample(116);m.suspend()
 bytes=5242880
 m.sample(15000);m.sample(15080)
 assert.equal(m.report(),'2 帧 · P95 80 ms · JS 堆峰值 10.0 MiB')
 m.reset()
 assert.equal(m.report(),'')
 const other=frameMeter(()=>{throw Error('unavailable')})
 other.sample(1);other.sample(22)
 assert.match(other.report(),/不可用/)
})

test('GPU fallback needs sustained slow frames at minimum detail and two fast windows to recover',()=>{
 const q=qualityController()
 for(let i=0;i<24;i++)q.sample(70)
 assert.equal(q.scale,.64)
 assert.equal(q.limited,false)
 for(let i=0;i<8;i++)q.sample(70)
 assert.equal(q.limited,true)
 for(let i=0;i<150;i++)q.sample(16)
 assert.equal(q.limited,true)
 for(let i=0;i<150;i++)q.sample(16)
 assert.equal(q.limited,false)
 assert.equal(q.scale,.64)
})

test('dense explosions skip only collapsed petals and restore full geometry without new buffers',async()=>{
 const {effects}=await import('../battle/effects.js')
 const scene=new Scene(),draw=effects(scene)
 const plumes=scene.children.filter(m=>m.geometry.attributes.burst)
 const events=Array.from({length:32},(_,x)=>({x,y:0,age:.12,radius:92}))
 draw({events},[])
 const geometries=plumes.map(m=>m.geometry)
 for(const g of geometries){
  assert.equal(g.instanceCount,32)
  assert.equal(g.drawRange.count,36)
  assert.equal(Math.max(...g.index.array.slice(0,36)),23)
 }
 events.length=1
 draw({events},[])
 plumes.forEach((m,i)=>{
  assert.equal(m.geometry,geometries[i])
  assert.equal(m.geometry.instanceCount,1)
  assert.equal(m.geometry.drawRange.count,72)
 })
})

test('terrain partial transfers preserve visible transforms and colors across camera jumps',()=>{
 const items=Array.from({length:80},(_,i)=>[new Matrix4().makeTranslation(i*768,0,0),new Color(i/80,0,0)])
 const mesh=new InstancedMesh(new BoxGeometry(),new MeshBasicMaterial(),items.length)
 const update=terrainVisibility(mesh,items)
 const streams=[mesh.instanceMatrix,mesh.instanceColor],gpu=streams.map(a=>a.array.slice())
 for(const [lo,hi] of [[0,79],[1,79],[15,47],[40,60],[85,90],[2,40],[0,79]]){
  const m=new Matrix4().makeOrthographic(lo*768-25,hi*768+25,20,-20,-20,20)
  update(new Frustum().setFromProjectionMatrix(m),m)
  assert.equal(mesh.count,lo>=80?0:hi-lo+1)
  streams.forEach((attr,i)=>{
   if(lo===1)assert.equal(attr.updateRanges.reduce((n,r)=>n+r.count,0),attr.itemSize)
   for(const {start,count} of attr.updateRanges)gpu[i].set(attr.array.subarray(start,start+count),start)
   attr.clearUpdateRanges()
  })
  const ids=new Set()
  for(let j=0;j<mesh.count;j++){
   const id=gpu[0][16*j+12]/768
   assert.ok(id>=lo&&id<=hi)
   assert.equal(gpu[1][3*j],Math.fround(id/80))
   ids.add(id)
  }
  assert.equal(ids.size,mesh.count)
 }
})

test('native high density retains a sharp HUD and adaptive field budget',async()=>{
 const {canvasRatio,fieldDensity}=await import('../battle/performance.js')
 const d=canvasRatio(844,390,3,true)
 assert.equal(d,3)
 const pixels=(quality,close)=>844*390*fieldDensity(844,390,d,quality,close,true)**2
 assert.ok(pixels(1,false)>2500000&&pixels(1,false)<=2600001)
 assert.ok(pixels(1,true)>pixels(1,false)&&pixels(1,true)<=3100001)
 assert.ok(pixels(.64,false)<pixels(1,false)/2)
})
