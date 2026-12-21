import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {structures} from '../battle/structures.js'
import {structureBuilder} from '../battle/structureGeometry.js'
import {models} from '../mini/facilities/catalog.js'

test('sealed faces are culled but coplanar details and corners outside a drum survive',()=>{
 function count(size,y,scale){
  const b=structureBuilder()
  b.tube(0,0,0,0,10*scale,10*scale,10*scale)
  b.box(0xffffff,0,y*scale,0,size*scale,2*scale,size*scale)
  return b.finish().index.count/3
 }
 for(const [scale,faces] of [[1,32],[2,48]]){
  assert.equal(count(2,0,scale),faces)
  assert.equal(count(2,4,scale),faces+10)
  assert.equal(count(8,0,scale),faces+12)
 }
})

test('full base uses compact indexed flat geometry and stable instance buffers',()=>{
 const scene=new Scene(),draw=structures(scene)
 const [core,...buildings]=['core',...models].map((id,i)=>({
  kind:i<5?i:2,model:i<5?undefined:id,tier:0,hp:1,lift:8,x:i*240,y:0,site:{id}
 }))
 const base={core,buildings,sites:[],radius:112}
 draw(base)
 const versions=scene.children.map(m=>m.instanceMatrix.version)
 let bytes=0,triangles=0
 for(const mesh of scene.children){
  const g=mesh.geometry,{position,color}=g.attributes
  assert.ok(g.index.array instanceof Uint16Array)
  assert.ok(g.index.array.every(n=>n<position.count))
  if(color){
   assert.equal(mesh.material.flatShading,true)
   assert.equal(position.count,color.count)
   assert.equal(new Set(g.index.array).size,position.count)
  }
  for(const a of Object.values(g.attributes)){
   assert.ok(a.array.every(Number.isFinite))
   bytes+=a.array.byteLength
  }
  bytes+=g.index.array.byteLength
  triangles+=mesh.count*g.index.count/3
 }
 assert.ok(scene.children.reduce((n,m)=>n+m.instanceMatrix.array.byteLength,0)<8000)
 assert.ok(bytes<720000)
 assert.ok(triangles<35000)
 draw(base)
 assert.deepEqual(scene.children.map(m=>m.instanceMatrix.version),versions)
})

test('five core levels share a stationary mount and park moving parts after each change',()=>{
 const scene=new Scene(),draw=structures(scene)
 const core={kind:0,tier:0,hp:1,lift:18,x:0,y:0,cd:0}
 const base={core,buildings:[],sites:[],radius:130}
 const bodies=new Set()
 const visible=()=>scene.children.filter(m=>m.visible)
 for(let tier=0;tier<5;tier++){
  core.tier=tier
  if(tier){
   core.upgradeFrom=tier-1
   for(const t of [0,.18,.32,.5,.71,.82,.91,1]){
    core.upgradeProgress=t
    draw(base)
    const moving=visible().filter(m=>m.material.clippingPlanes)
    assert.ok(moving.length>0&&moving.length<=13)
    assert.ok(moving.every(m=>m.instanceMatrix.array.every(Number.isFinite)))
    if(t===.18||t===.82)assert.ok(moving.some(m=>Math.abs(m.instanceMatrix.array[1])>.1))
    if(t===.5)assert.equal(moving.length,1)
    const count=scene.children.length
    draw(base)
    assert.equal(scene.children.length,count)
   }
   core.upgradeFrom=null
  }
  draw(base)
  assert.ok(visible().every(m=>!m.material.clippingPlanes&&!m.material.transparent))
  const [body,mount]=visible().filter(m=>m.geometry.attributes.color).sort((a,b)=>a.instanceMatrix.array[13]-b.instanceMatrix.array[13])
  bodies.add(body.geometry)
  assert.equal(mount.instanceMatrix.array[13],178)
  assert.equal(visible().length,tier===0?4:3)
  assert.equal(scene.children.length,visible().length)
 }
 assert.equal(bodies.size,5)
})

import {outpost} from '../battle/defense.js'
import {map} from '../battle/map.js'
import {Matrix4,Vector3} from 'three'

test('moving armour stays inside the six shared edges at every upgrade',()=>{
 const scene=new Scene(),draw=structures(scene),fort=outpost(map)
 const core=fort.core,p=new Vector3(),matrix=new Matrix4()
 assert.equal(fort.radius,176)
 for(let tier=1;tier<=4;tier++){
  core.tier=tier
  core.upgradeFrom=tier-1
  for(let frame=0;frame<=50;frame++){
   core.upgradeProgress=frame/50
   draw(fort)
   for(const mesh of scene.children){
    if(!mesh.visible||!mesh.geometry.attributes.color)continue
    mesh.getMatrixAt(0,matrix)
    const pos=mesh.geometry.attributes.position
    for(let i=0;i<pos.count;i++){
     p.fromBufferAttribute(pos,i).applyMatrix4(matrix)
     const x=Math.abs(p.x-core.x)/Math.sqrt(3)
     if(Math.max(2*x,Math.abs(p.z)+x)>fort.radius)assert.fail('outside hex at tier '+tier+' frame '+frame)
    }
   }
  }
 }
})
