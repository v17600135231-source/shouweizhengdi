import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {facilityArt} from '../battle/facilityArt.js'
import {structures} from '../battle/structures.js'
import {structureBuilder} from '../battle/structureGeometry.js'
import {defenses} from '../mini/defenses/catalog.js'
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
  assert.equal(mount.instanceMatrix.array[13],Math.fround(18+160*coreScale))
  assert.equal(visible().length,tier===0?4:3)
  assert.equal(scene.children.length,visible().length)
 }
 assert.equal(bodies.size,5)
})

import {outpost,coreScale} from '../battle/defense.js'
import {map} from '../battle/map.js'
import {Matrix4,Vector3} from 'three'

test('moving armour stays inside the six shared edges at every upgrade',()=>{
 const scene=new Scene(),draw=structures(scene),fort=outpost(map)
 const core=fort.core,p=new Vector3(),matrix=new Matrix4()
 assert.equal(fort.radius,118)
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

test('rotating radar clears the roof and only the fixed stand owns the deck and lights',()=>{
 function parts(part){
  const shapes=[]
  const b=structureBuilder()
  const record=kind=>(...args)=>{shapes.push([kind,...args]);b[kind](...args)}
  facilityArt('radar',record('box'),record('tube'),part)
  const g=b.finish()
  g.computeBoundingBox()
  return {shapes,min:g.boundingBox.min.y}
 }
 const stand=parts('stand'),dish=parts('dish')
 assert.ok(dish.min>72,'rotating geometry must stay above the cabin roof')
 assert.deepEqual([...stand.shapes,...dish.shapes],parts().shapes)
})

test('all facility and weapon levels keep foundations stationary while animated',()=>{
 const scene=new Scene(),draw=structures(scene),matrix=new Matrix4(),p=new Vector3()
 const base={core:{hp:0},buildings:[],sites:[],radius:176,showTime:0}
 function check(b,expected,label){
  base.buildings=[b]
  base.showTime=0
  draw(base)
  const batches=scene.children.filter(m=>m.visible)
  const first=batches.map(m=>m.instanceMatrix.version)
  Object.assign(b,{yaw:1.2,pitch:.46,recoil:6})
  base.showTime=Math.PI/6
  draw(base)
  const moving=batches.filter((m,i)=>first[i]!==m.instanceMatrix.version)
  assert.equal(moving.length,expected,label)
  for(const m of moving){
   m.getMatrixAt(0,matrix)
   const pos=m.geometry.attributes.position
   for(let i=0;i<pos.count;i++){
    p.fromBufferAttribute(pos,i).applyMatrix4(matrix)
    assert.ok(p.y>b.lift+22,label)
   }
  }
 }
 for(let level=1;level<=5;level++){
  const unit={hp:1,lift:18,x:0,y:0,level}
  for(const [i,id] of models.entries()){
   check({...unit,kind:i<4?i+1:2,model:i<4?undefined:id},Number(id==='radar'||id==='mine'),id)
  }
  for(const defense of defenses)check({...unit,kind:5,defense},2,defense.name)
  check({...unit,kind:0,tier:level-1},level===1?2:1,'HQ '+level)
 }
})
