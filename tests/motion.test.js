import {test} from 'node:test'
import assert from 'node:assert/strict'
import {stepPose,strideLength} from '../battle/motion.js'
import {tacticalCamera} from '../battle/world.js'
import {map,half,mid} from '../battle/map.js'
test('stance foot stays grounded and swing moves forward',()=>{
 const pose=f=>stepPose(f*2*Math.PI)
 for(let i=0;i<54;i++){
  const a=pose(i/100),b=pose((i+1)/100)
  assert.equal(a.lift,0)
  assert.ok(Math.abs(b.x-a.x+strideLength/100)<1e-6)
 }
 assert.ok(pose(.8).x>pose(.65).x&&pose(.8).lift>5)
})
test('expanded map ground points round trip at all four angles',()=>{
 const c=tacticalCamera()
 c.resize(1400,660)
 for(const view of [[0,.52],[.33,.36],[-.33,.36],[0,1.06]]){
  c.view(...view)
  for(const x of [90,mid,map.width-90])for(const y of [-half,0,half]){
   const [a,b]=c.project(x,y),[xx,yy]=c.ground(a,b)
   assert.ok(Math.hypot(xx-x,yy-y)<.001)
   assert.ok(a>=0&&b>=0&&a<=1400&&b<=660,[...view,a,b].join(','))
  }
 }
})

import {joint} from '../battle/ik.js'
test('IK bends to either side while preserving segment length',()=>{
 for(const d of [2,7,14,23,29])for(const side of [-1,1]){
  const [x,y]=joint([0,0],[d,0],15,side)
  assert.ok(side*y>0)
  assert.ok(Math.abs(Math.hypot(x,y)-15)<.1)
  assert.ok(Math.abs(Math.hypot(d-x,y)-15)<.1)
 }
})
