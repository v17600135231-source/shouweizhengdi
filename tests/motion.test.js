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

import {follow} from '../mini/groundMotion.js'
import {rig} from '../battle/rig.js'
test('march phase follows distance across frame rates and the loaded hip dips on contact',()=>{
 for(const hz of [30,60,120]){
  const u={x:0,y:0,route:[{x:strideLength*.85*.17,y:0}]}
  for(let n=0;n<hz&&u.route.length;n++)follow(u,1/hz,23,false,0)
  assert.equal(u.route.length,0)
  assert.ok(Math.abs(u.motionPhase-2*Math.PI)<1e-6)
 }
 const hip=phase=>rig({phase,gait:1,k:6}).hip
 assert.ok(hip(Math.PI/2)-hip(0)>4)
})
test('armor accelerates, brakes and changes heading at a bounded rate',()=>{
 const u={x:0,y:0,yaw:0,route:[{x:65,y:32},{x:65,y:0}]}
 let peak=0,last=0,bank=0
 for(let n=0;n<400&&u.route.length;n++){
  const {yaw,x,y}=u
  follow(u,1/60,35,true,0)
  const step=Math.hypot(u.x-x,(u.y-y)*17/15)
  if(!n)assert.ok(step<.05)
  peak=Math.max(peak,step);last=step;bank=Math.max(bank,Math.abs(u.bankBody))
  assert.ok(Math.abs(u.yaw-yaw)<=2.65/60+1e-7)
 }
 assert.equal(u.route.length,0)
 assert.ok(peak>.5&&last<.25&&bank>0)
})

import {footBlend} from '../battle/rig.js'
import {legPose} from '../battle/march.js'
test('infantry ease into the baked walk and brace on two planted feet',()=>{
 for(const hz of [30,60,120]){
  const u={moving:true}
  assert.ok(footBlend(u,1/hz)>0&&u.strideWeight<1)
  for(let i=0;i<hz*.15;i++)footBlend(u,1/hz)
  assert.equal(u.strideWeight,1)
  u.moving=false
  for(let i=0;i<hz*.12;i++)footBlend(u,1/hz)
  assert.equal(u.strideWeight,0)
 }
 for(const k of [6,7,8,9,10,15]){
  const {hip,brace}=rig({k,ready:1})
  assert.ok(hip<rig({k,ready:0}).hip)
  const left=legPose(-1,0,0,0,hip+5,brace),right=legPose(1,0,0,0,hip+5,brace)
  assert.equal(left.foot[1],right.foot[1])
  assert.ok(left.foot[0]-right.foot[0]>=20)
 }
})
