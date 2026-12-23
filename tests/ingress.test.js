import test from 'node:test'
import assert from 'node:assert/strict'
import {Frustum,Matrix4,Vector3} from 'three'
import {tacticalCamera} from '../battle/world.js'
import {mid} from '../battle/map.js'
import {elevation} from '../mini/fieldCamera.js'
import {assault,assaultSpeed,gap} from '../mini/assault.js'
import {bend} from '../battle/region.js'
import {entryDistance} from '../mini/ingress.js'
import {battle,enter} from '../mini/campaign.js'
import {fresh} from '../mini/library.js'
import {escort} from '../mini/hostiles.js'
import {advanceBattle} from '../mini/battleTempo.js'
const f=new Frustum(),matrix=new Matrix4()
function lens(width,angle,d,x=0,z=0){
 const camera=tacticalCamera()
 camera.resize(width,420)
 camera.view(angle,elevation(d),d,mid+x,z)
 return f.setFromProjectionMatrix(matrix.multiplyMatrices(camera.base.projectionMatrix,camera.base.matrixWorldInverse))
}
test('eight directions keep units, air silhouettes and large bosses off camera after pan, zoom and rotation',()=>{
 const v=new Vector3()
 for(const w of [760,900,1060])for(const zoom of [1500,3950,7800])
 for(const turn of [0,.79,2.3,4.7])for(const shift of [-1400,0,1400]){
  const view=lens(w,turn,zoom,shift,shift*.4)
  for(let i=0;i<8;i++)for(const [k,scale,top,radius] of [[6,0,170,80],[12,0,210,125],[16,0,700,200],[54,1.92,420,300]]){
   const a=i*Math.PI/4+.016
   const d=entryDistance(view.planes,a,201,k,scale)
   assert.ok(Number.isFinite(d)&&d>=201)
   for(const h of [0,top]){
    v.set(mid+d*Math.cos(a)/.17,h,d*Math.sin(a)/.17)
    assert.ok(view.planes.some(p=>p.distanceToPoint(v)<-radius))
   }
  }
 }
})
test('first wave is outside even at double speed and a camera change does not teleport a live unit',()=>{
 const view=lens(900,0,3950)
 const p=fresh();enter(p,0)
 const b=battle(p.run,null,null,view.planes)
 b.speed=2
 advanceBattle(b,.12)
 const e=b.enemies[0]
 assert.ok(e.d>201)
 assert.ok(!view.containsPoint(new Vector3(mid+e.x/.17,70,e.y/.15)))
 const step=assaultSpeed(e.k)*.04
 lens(760,2.4,7800,1000,1000)
 // Measure actual distance along the detour. A tangent need not shorten
 // the radial distance by a full step.
 for(let i=0;i<1500&&e.entryEnd!=null;i++){
  const x=e.x,z=e.y*17/15
  b.step(.04)
  const moved=Math.hypot(e.x-x,e.y*17/15-z)
  if(!i)assert.ok(Math.abs(moved-step)<1e-8)
  assert.ok(moved<=step+1e-8)
  assert.ok(!b.terrain.crosses(x,z,e.x,e.y*17/15,7))
 }
 assert.equal(e.entryEnd,null)
 assert.equal(e.d,201)
 assert.equal(e.target,undefined)
 b.step(.04)
 assert.ok(e.target)
})
test('existing offscreen entrances and skill summons keep their own coordinates',()=>{
 const view=lens(760,0,1500)
 assert.equal(entryDistance(view.planes,0,402,6),402)
 const p=fresh();enter(p,0)
 const b=battle(p.run,null,null,view.planes)
 escort(b,{a:0,d:140,hp:150,max:150,phase:0},17)
 assert.equal(b.enemies[0].d,201)
 assert.ok(b.enemies[0].summoned)
 assert.equal(b.enemies[0].entryEnd,undefined)
})

test('walking bosses plant feet backward and lift them forward at both scales',async()=>{
 const {stride}=await import('../battle/enemies/stride.js')
 const {advanceStride}=await import('../mini/ingress.js')
 function sample(phase){
  const feet=[]
  stride({phase,gait:1,small:true},null,()=>({rod(){},box(_,x,y){feet.push([x,y])}}),()=>{},true,0)
  return feet[0]
 }
 for(const bossScale of [1.36,1.92]){
  const e={k:22,phase:0,bossScale}
  const span=24*1.95*.85*.17*bossScale
  advanceStride(e,span)
  assert.ok(Math.abs(e.walkPhase-Math.PI)<1e-6)
  assert.equal(e.phase,0)
  assert.equal(sample(Math.PI/2)[1],4)
  assert.ok(sample(0)[0]>sample(e.walkPhase)[0])
  assert.ok(sample(1.5*Math.PI)[1]>4)
 }
})

test('spawn distance never changes march speed for infantry, tanks, aircraft or bosses',()=>{
 for(const k of [6,12,16,22])for(const d of [230,1200]){
  const e={k,d,x:d,y:0,entryX:1,entryY:0,entryEnd:201,phase:0,marchRate:k===22?.46:1,haste:1.2}
  const b={enemies:[e]}
  for(const slow of [1,.5,0,1]){
   const prev=e.d
   assault(e,b,.04,slow)
   assert.ok(Math.abs(prev-e.d-assaultSpeed(k)*e.marchRate*e.haste*slow*.04)<1e-8)
  }
 }
})

test('outer bends use the normal travel budget and preserve vehicle speed at handoff',()=>{
 for(const k of [6,12,22]){
  const a=bend(2,0,370)
  const e={k,lane:0,offset:0,d:370,x:370*Math.cos(a),y:370*Math.sin(a)*15/17,phase:0}
  const b={enemies:[e],r:{zone:2},targets:[]}
  const step=assaultSpeed(k)*.04
  for(let i=0;i<600&&e.lane!=null;i++){
   const prev={...e}
   assault(e,b,.04,1)
   assert.ok(gap(prev,e)<=step+1e-7)
   if(e.lane!=null)assert.ok(Math.abs(gap(prev,e)-step)<1e-7)
  }
  assert.equal(e.d,201)
  if(k===12)assert.equal(e.drive,assaultSpeed(k))
 }
})
