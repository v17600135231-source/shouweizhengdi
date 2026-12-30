import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {burningBatch} from '../battle/burning.js'
import {structureScale} from '../battle/defense.js'
import {impact} from '../mini/assault.js'
import {renderQueues} from '../mini/nodePool.js'
import {signal} from '../mini/status.js'

test('tank ignition follows the deck, ends on repair, expiry or demolition',()=>{
 const scene=new Scene(),fires=burningBatch(scene),mesh=scene.children[0]
 const unit={kind:4,lift:200},fort={sites:[{x:21,y:-90,unit}]}
 const b={r:{land:[{}]},time:1,ruins:[]},t={site:0,hp:150,x:0,y:0}
 const frame=(detail=1)=>{
  fires.buildings([t],fort,b.time,null,detail)
  fires.finish(b.time)
  return mesh.geometry.instanceCount
 }
 assert.equal(frame(),0)
 impact(b,t,5,true)
 assert.equal(t.burning,5)
 assert.equal(frame(),2)
 const source=mesh.geometry.attributes.source
 assert.deepEqual(Array.from(source.array.subarray(0,4)),[21-21*structureScale,200+26*structureScale,-90,74*structureScale].map(Math.fround))
 assert.equal(source.updateRanges[0].count,8)
 unit.animatedHeight=280
 assert.equal(frame(.76),1)
 assert.equal(source.getY(0),Math.fround(280+26*structureScale))
 t.burning=0
 assert.equal(frame(),0)
 impact(b,t,1,true)
 b.time=5
 assert.equal(frame(),0)
 impact(b,t,200,true)
 assert.equal(frame(),0)
 assert.equal(mesh.visible,false)
})

test('plumes share a bounded draw, clip offscreen and never transfer to a reused soldier',()=>{
 const scene=new Scene(),fires=burningBatch(scene),mesh=scene.children[0]
 const bounds={intersectsSphere:s=>s.center.x>=0}
 const source=mesh.geometry.attributes.source
 for(let i=-100;i<300;i++)fires.add(i,42,31,23,bounds)
 fires.finish(3.5)
 assert.equal(scene.children.length,1)
 assert.equal(mesh.geometry.instanceCount,source.count)
 assert.equal(source.getX(0),0)
 assert.equal(mesh.material.uniforms.clock.value,3.5)
 fires.add(35,42,31,23,bounds);fires.finish(3.5)
 assert.equal(mesh.geometry.attributes.source,source)
 assert.equal(source.getX(0),35)
 assert.equal(mesh.geometry.instanceCount,1)
 fires.finish(4)
 assert.equal(mesh.visible,false)
 const q=renderQueues(),u=q.actor(12,1,2,1,0,0,0)
 u.burning=true
 q.begin()
 assert.equal(q.actor(12,3,4,1,0,0,0),u)
 assert.equal(u.burning,false)
})

test('combat symbols use outlined shapes without text or font dependencies',()=>{
 let depth=0,strokes=0
 const ctx={save(){depth++},restore(){depth--},stroke(){strokes++},translate(){},rotate(){},beginPath(){},moveTo(){},lineTo(){},arc(){},closePath(){},bezierCurveTo(){}}
 for(const id of ['fuel','smoke','hidden','seen','clock'])signal(ctx,id,5,7,'#fff')
 assert.equal(depth,0)
 assert.equal(strokes,10)
})
