import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4,Scene} from 'three'
import {workshop} from '../battle/models.js'
test('all 88 directional poses produce finite instance transforms during motion and firing',()=>{
 const scene=new Scene(),batch=workshop(scene)
 for(const stance of [0,.5,1]){
  batch.begin()
  for(let k=6;k<=16;k++)for(let i=0;i<8;i++){
   batch.model({k,heading:i,t:i%2,stance,phase:i,gait:1-stance,flash:.12,prone:k===7?stance:0},2,new Matrix4())
  }
  batch.finish()
  assert.ok(scene.children.length>4)
  for(const mesh of scene.children){
   assert.ok(mesh.count<=mesh.instanceMatrix.count)
   assert.ok(mesh.instanceMatrix.array.subarray(0,mesh.count*16).every(Number.isFinite))
  }
 }
})

import {tacticalCamera} from '../battle/world.js'
test('ground picking round trips across four views and portrait or landscape',()=>{
 const camera=tacticalCamera()
 for(const h of [530,965,2100]){
  camera.resize(1400,h)
  for(const [angle,tilt] of [[0,.52],[.33,.36],[-.33,.36],[0,1.06]]){
   camera.view(angle,tilt)
   for(const x of [120,1200,2280])for(const z of [-450,0,450]){
    const [a,b]=camera.project(x,z)
    const [u,v]=camera.ground(a,b)
    assert.ok(Math.hypot(u-x,v-z)<.0001)
   }
  }
 }
})
test('3D muzzle position follows animated weapon in world coordinates',()=>{
 const batch=workshop(new Scene(),true)
 for(const phase of [0,.5,1]){
  batch.begin()
  for(let k=6;k<=16;k++){
   const u={k,world:true,direction:.2,heading:0,t:0,gait:1-phase,phase,stance:phase,prone:k===6?phase:0,reload:phase,reloadTime:1}
   batch.model(u,phase,new Matrix4().makeTranslation(1200,0,0))
   assert.ok(u.tip.every(Number.isFinite))
   assert.ok(u.tip[0]>1200&&u.tip[1]>0)
  }
  batch.finish()
 }
})
