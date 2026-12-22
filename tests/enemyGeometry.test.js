import test from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4,Scene} from 'three'
import {workshop} from '../battle/models.js'
import {enemies} from '../mini/intel/catalog.js'

const ids=[...new Set(enemies.filter(e=>e.k<30).map(e=>e.k))].sort((a,b)=>a-b)
// Reference formation matches scripts/benchmark-enemies.mjs. Compare actual
// geometry ranges for multi-draw, never the atlas allocation capacity.
const limits=[
 [36671,41969,328],[23308,27765,328],[11250,14134,246],[9008,11667,191]
]
function inspect(scene){
 let faces=0,vertices=0,instances=0
 const matrix=new Matrix4()
 for(const mesh of scene.children)if(mesh.visible){
  if(mesh.isBatchedMesh){
   for(let i=0;i<mesh.instanceCount;i++)if(mesh.getVisibleAt(i)){
    const range=mesh.getGeometryRangeAt(mesh.getGeometryIdAt(i),{})
    faces+=range.indexCount/3
    vertices+=range.vertexCount
    instances++
    mesh.getMatrixAt(i,matrix)
    assert.ok(matrix.elements.every(Number.isFinite))
   }
  }else{
   faces+=mesh.count*mesh.geometry.index.count/3
   vertices+=mesh.count*mesh.geometry.attributes.position.count
   instances+=mesh.count
   assert.ok(mesh.instanceMatrix.array.subarray(0,16*mesh.count).every(Number.isFinite))
  }
 }
 return {faces,vertices,instances}
}
test('original enemy models preserve tips, instance reuse and per-tier geometry budgets',()=>{
 assert.equal(ids.length,22)
 const root=new Matrix4(),tips=new Map()
 for(const multi of [false,true]){
  const scene=new Scene(),draw=workshop(scene,true,multi)
  const units=ids.map(k=>({k,t:1,world:true,yaw:.57,gait:1,phase:.45,alt:300,charge:.6,stage:0}))
  function frame(tier){
   draw.begin()
   for(const u of units){
    u.medium=tier===1;u.distant=tier>=2;u.small=tier===3;u.tip=null
    draw.model(u,.4,root)
    if(!tips.has(u.k))tips.set(u.k,u.tip?.slice())
    assert.deepEqual(u.tip??undefined,tips.get(u.k))
   }
   draw.finish()
   return inspect(scene)
  }
  const baseline=limits.map(([faces,vertices,instances],tier)=>{
   const actual=frame(tier)
   assert.deepEqual([actual.faces,actual.vertices],[faces,vertices])
   assert.equal(actual.instances,instances)
   return actual
  })
  const allocated=scene.children.length
  for(const tier of [3,0,1,2,0])assert.deepEqual(frame(tier),baseline[tier])
  assert.equal(scene.children.length,allocated)
  draw.begin();draw.finish()
  assert.equal(inspect(scene).instances,0)
 }
})

test('a distant first sighting cannot downgrade a later close-up',()=>{
 const scene=new Scene(),draw=workshop(scene,true),root=new Matrix4()
 for(const tier of [3,2,1,0]){
  draw.begin()
  for(const k of ids)draw.model({k,t:1,world:true,yaw:.57,gait:1,phase:.45,alt:300,
   charge:.6,stage:0,medium:tier===1,distant:tier>=2,small:tier===3},.4,root)
  draw.finish()
  const {faces,vertices,instances}=inspect(scene)
  assert.deepEqual([faces,vertices,instances],limits[tier])
 }
})

test('mobile shadow filter preserves distinct march and armor shaders',()=>{
 const scene=new Scene(),mode={value:true},draw=workshop(scene,true,false,mode)
 draw.begin()
 draw.model({k:6,t:1,world:true,gait:1,phase:1,distant:true,small:true},0,new Matrix4())
 draw.finish()
 const programs=new Set()
 let armor=false,stride=false
 for(const {material} of scene.children){
  if(material.isMeshBasicMaterial)continue
  const shader={uniforms:{},vertexShader:'#include <color_vertex>',fragmentShader:'#include <shadowmap_pars_fragment>'}
  material.onBeforeCompile(shader)
  assert.equal(shader.uniforms.lightShadows,mode)
  const key=material.customProgramCacheKey()
  if(shader.vertexShader.includes('sideFlag'))armor=key
  if(shader.vertexShader.includes('strideAt'))stride=key
  programs.add(key)
 }
 assert.ok(armor&&stride&&armor!==stride)
 assert.ok(programs.size>=3)
})

test('expansion rigs reuse LOD batches, preserve muzzle anchors and stay inside mobile budgets',()=>{
 const extra=enemies.filter(e=>e.k>=30)
 assert.equal(extra.length,34)
 for(const multi of [false,true]){
  const scene=new Scene(),draw=workshop(scene,true,multi),root=new Matrix4()
  const tips=new Map()
  function frame(tier){
   draw.begin()
   for(const {k,weapon} of extra){
    const u={k,t:1,world:true,yaw:.57,gait:1,phase:.45,alt:300,charge:.6,stage:0,medium:tier===1,distant:tier>=2,small:tier===3}
    draw.model(u,.4,root)
    if(weapon){
     assert.ok(u.tip.every(Number.isFinite))
     if(tips.has(k))assert.deepEqual(u.tip,tips.get(k))
     tips.set(k,u.tip)
    }
   }
   draw.finish()
   return inspect(scene)
  }
  const budgets=[0,1,2,3].map(frame)
  const n=scene.children.length
  for(const i of [3,1,0,2])assert.deepEqual(frame(i),budgets[i])
  assert.equal(scene.children.length,n)
  assert.deepEqual(budgets.map(({faces,vertices,instances})=>[faces,vertices,instances]),[
   [16974,20590,248],[11793,15136,248],[6629,9212,222],[6213,8692,196]
  ])
  assert.ok(budgets[0].faces>budgets[3].faces)
 }
})
