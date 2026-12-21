import test from 'node:test'
import assert from 'node:assert/strict'
test('twin trails follow banked wingtips, fade and never jump between pooled fighters',async()=>{
 const {wingTrails}=await import('../battle/wingTrails.js')
 const {BufferAttribute}=await import('three')
 const xyz=new BufferAttribute(new Float32Array(72*3),3)
 const tint=new BufferAttribute(new Float32Array(72*3),3)
 const draw=wingTrails(xyz,tint)
 const u={k:16,x:0,y:0,yaw:0,bank:0,pitch:0,alt:400,flightKey:{}}
 assert.equal(draw([u],0,1),0)
 u.x=50;u.bank=Math.PI/6
 assert.equal(draw([u],.1,1),4)
 assert.equal(xyz.getX(0),14)
 assert.equal(xyz.getY(0)-xyz.getY(2),73)
 assert.ok(xyz.getZ(0)<0&&xyz.getZ(2)>0)
 assert.ok(tint.getZ(0)>tint.getZ(1))
 assert.equal(draw([u],.1,1),4)
 for(let j=2;j<200;j++){u.x++;assert.ok(draw([u],j*.055,1)<=72)}
 assert.ok(draw([u],11,1)>0)
 u.flightKey={}
 assert.equal(draw([u],11.1,1),0)
 u.queued=true
 assert.equal(draw([u],11.2,1),0)
 u.k=13;u.queued=false
 assert.equal(draw([u],11.3,1),0)
})
