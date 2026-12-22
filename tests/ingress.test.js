import test from 'node:test'
import assert from 'node:assert/strict'
import {Frustum,Matrix4,Vector3} from 'three'
import {tacticalCamera} from '../battle/world.js'
import {mid} from '../battle/map.js'
import {elevation} from '../mini/fieldCamera.js'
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
 const before=e.d
 lens(760,2.4,7800,1000,1000)
 b.step(.04)
 assert.ok(e.d<before&&before-e.d<6)
 for(let i=0;i<160&&e.entryEnd!=null;i++)b.step(.04)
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
