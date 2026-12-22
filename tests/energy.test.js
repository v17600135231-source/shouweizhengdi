import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {energyBatch} from '../battle/energy.js'
import {tracerBatch} from '../battle/tracers.js'
import {renderQueues} from '../mini/nodePool.js'

function setup(mode){
 const scene=new Scene(),q=renderQueues()
 const draw=energyBatch(scene)
 const s=q.shot(null,0,0,0,40,80,48,false,.03,[1,2,3])
 s.mode=mode;s.effect=mode==='arc'?4:2
 return {scene,q,s,draw,mesh:scene.children[0],geo:scene.children[0].geometry}
}

test('a beam follows the recoiling emitter without changing the simulation origin',()=>{
 const {scene,q,s,draw,geo,mesh}=setup('laser')
 s.mount={lensVisible:true,optic:[9,10,11]}
 draw(q.combat,750)
 assert.equal(scene.children.length,1)
 assert.ok(mesh.material.depthTest&&!mesh.material.depthWrite&&mesh.material.forceSinglePass)
 assert.deepEqual([...geo.attributes.fromWidth.array.slice(0,3)],[9,10,11])
 assert.deepEqual([...geo.attributes.toKind.array.slice(0,3)],[40,85,80])
 assert.deepEqual(s.origin,[1,2,3])
 const tracer=tracerBatch(scene,.85)
 tracer([s])
 assert.equal(scene.children[1].visible,false)
 s.mount.lensVisible=false
 draw(q.combat,750)
 assert.equal(geo.attributes.fromWidth.getX(0),1)
 q.begin()
 const reused=q.shot(null,0,0,0,40,80,48,false,.03,[5,6,7])
 assert.equal(reused,s)
 assert.equal(reused.mode,null)
 assert.equal(reused.mount,null)
 draw(q.combat,750)
 assert.equal(mesh.visible,false)
 assert.equal(geo.instanceCount,0)
})

test('arc ends stay anchored and crowded salvos retain every connection in a single batch',()=>{
 const {q,s,draw,geo}=setup('arc')
 draw(q.combat,700)
 const full=geo.instanceCount
 draw(q.combat,700,.64)
 assert.ok(geo.instanceCount<full)
 assert.deepEqual([...geo.attributes.toKind.array.slice(20,23)],[40,85,80])
 for(let i=1;i<108;i++)q.combat.shots.push({...s,x:i+40})
 draw(q.combat,700)
 assert.ok(geo.instanceCount<=640)
 const to=geo.attributes.toKind
 assert.equal(to.getX((108-1)*2),147)
 for(const a of [geo.attributes.fromWidth,to,geo.attributes.huePower]){
  assert.ok(a.array.every(Number.isFinite))
  assert.equal(a.updateRanges[0].count,geo.instanceCount*4)
 }
})

test('plasma follows the same parabola as the tracer and impact lights expire',()=>{
 const {q,s,draw,geo}=setup('plasma')
 s.effect=6;s.age=s.duration/2;s.arc=50
 draw(q.combat,800)
 assert.equal(geo.attributes.fromWidth.getY(0),(2+85)/2+50)
 q.begin()
 q.event(1,2,.04,65,12,false,true,'quantum')
 draw(q.combat,800)
 assert.equal(geo.instanceCount,1)
 q.combat.events[0].age=.25
 draw(q.combat,800)
 assert.equal(geo.instanceCount,0)
 q.begin()
 q.event(1,2,.04,65)
 assert.equal(q.combat.events[0].mode,null)
})

test('clip fully hidden links, keep crossing beams and edge flares',async()=>{
 const {Matrix4,Frustum}=await import('three')
 const bounds=new Frustum().setFromProjectionMatrix(new Matrix4().makeOrthographic(-100,100,100,-100,1,2000))
 const {q,s,draw,geo}=setup('laser')
 s.origin=[-1200,0,-500];s.x=1200;s.y=-500
 draw(q.combat,800,1,[],bounds)
 assert.equal(geo.instanceCount,1)
 assert.equal(geo.attributes.fromWidth.getX(0),-1200)
 assert.equal(geo.attributes.toKind.getX(0),1200)
 s.x=-1000
 draw(q.combat,800,1,[],bounds)
 assert.equal(geo.instanceCount,0)
 s.x=-110
 draw(q.combat,800,1,[],bounds)
 assert.ok(geo.attributes.toKind.getW(geo.instanceCount-1)>0)
})
