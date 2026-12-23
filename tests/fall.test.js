import test from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4,Vector3} from 'three'
import {groundFall,impactBearing,prepareFall} from '../battle/fall.js'
import {fresh} from '../mini/library.js'
import {battle,enter} from '../mini/campaign.js'

test('head falls away from the fatal hit in world space, for any facing',()=>{
 const axis=new Vector3(),frame=new Matrix4()
 for(const angle of [0,Math.PI/2,Math.PI,-Math.PI/2]){
  const x=Math.cos(angle),z=Math.sin(angle)
  for(let i=0;i<16;i++){
   const u={x:0,y:0,army:i,moving:true},body={x:0,y:0,k:6,yaw:i*.62}
   prepareFall(body,u,impactBearing(u,-x,-z*15/17),1)
   for(const f of [0,.15,.5,.82,.92,1]){
    groundFall(frame,axis,body,f,.85)
    assert.ok(frame.elements.every(Number.isFinite))
    assert.ok(Math.abs(frame.determinant()-1)<1e-6)
    if(!f)assert.equal(frame.elements[5],1)
    if(f===1)assert.ok(frame.elements[4]*x+frame.elements[6]*z>.4)
   }
  }
 }
})
test('friendly and enemy fatalities capture the hit without retaining attacker references',()=>{
 const p=fresh();enter(p,0)
 p.run.army=['步枪兵']
 const b=battle(p.run),u=b.units[0]
 b.impact(u,99999,false,u.x,u.y+40)
 assert.ok(b.fallen[0].fallZ<0)
 const e={x:80,y:0,k:6,phase:.1,hp:1,max:1,yaw:Math.PI}
 b.enemies.push(e)
 b.ops.attack(b.guns[0],e,100)
 b.step(.04)
 const body=b.fallen.find(v=>!v.ally)
 assert.ok(body.fallX>0)
 assert.ok(!Object.values(body).includes(b.guns[0]))
})
test('unattributed deaths vary deterministically and overwrite recycled pose fields',()=>{
 const body={x:6,y:2,k:6,yaw:0}
 const sample=army=>{
  prepareFall(body,{army},undefined,1)
  return [body.fallX,body.fallZ,body.buckle,body.fallTime]
 }
 const a=sample(1)
 assert.notDeepEqual(a,sample(2))
 assert.deepEqual(a,sample(1))
})
