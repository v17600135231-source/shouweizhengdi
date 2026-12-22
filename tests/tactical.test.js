import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,Matrix4,Vector3} from 'three'
import {approachLights} from '../battle/approachLights.js'
import {mid} from '../battle/map.js'
import {approachMask,interference} from '../mini/tactical.js'
import {fresh} from '../mini/library.js'
import {enter,battle,forecast} from '../mini/campaign.js'

function instrument(){
 const points=[]
 const noop=()=>{}
 const c={save:noop,restore:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,fill:noop,
  closePath:noop,scale:noop,arc:noop,translate:(x,y)=>points.push({x,y}),rotate:a=>points.at(-1).angle=a}
 return {c,points}
}

test('eight ground lanes point at the base and reuse one depth-tested batch',()=>{
 const scene=new Scene(),draw=approachLights(scene),batch=scene.children[0]
 const fort={sites:[]},mask=approachMask([0,1,2,3,4,5,6,7,0])
 draw(mask,0,false,fort,false)
 assert.equal(batch.count,8)
 assert.equal(batch.material.depthTest,true)
 assert.equal(batch.material.depthWrite,false)
 const m=new Matrix4()
 for(let i=0;i<8;i++){
  batch.getMatrixAt(i,m)
  const from=new Vector3(-.5,0,0).applyMatrix4(m)
  const to=new Vector3(.5,0,0).applyMatrix4(m)
  assert.equal(from.y,to.y)
  assert.ok(Math.abs(from.x-mid-1250*Math.cos(i*Math.PI/4))<.001)
  assert.ok(Math.abs(from.z-1250*Math.sin(i*Math.PI/4))<.001)
  assert.ok(Math.abs(Math.hypot(to.x-mid,to.z)-420)<.001)
 }
 const version=batch.instanceMatrix.version
 draw(mask,1,true,fort,false)
 assert.equal(batch.instanceMatrix.version,version)
 assert.equal(batch.material.uniforms.clock.value,1)
 assert.equal(batch.material.uniforms.early.value,1)
 draw(approachMask(null),2,false,fort,false)
 assert.equal(batch.visible,false)
})
test('ground markers stop before buildable hexes and respond to axis changes',()=>{
 const scene=new Scene(),draw=approachLights(scene),batch=scene.children[0]
 const fort={sites:[{x:mid+600,y:0}],radius:176,available:()=>true}
 draw(1,0,false,fort,true)
 const m=new Matrix4()
 batch.getMatrixAt(0,m)
 assert.ok(new Vector3(.5,0,0).applyMatrix4(m).x>mid+776)
 draw(1,1,false,fort,false)
 batch.getMatrixAt(0,m)
 assert.ok(new Vector3(.5,0,0).applyMatrix4(m).x<mid+600)
 draw(16,2,false,fort,false)
 batch.getMatrixAt(0,m)
 assert.ok(m.elements[12]<mid)
})

test('warning arrows use actual wave axes, drop on radar lock and recover without replaying the alert',()=>{
 const p=fresh();p.sandbox=true;enter(p,0)
 p.run.army=['预警机']
 const audio=[],b=battle(p.run,k=>audio.push(k)),plane=b.units[0]
 const {attack}=p.run.mission
 assert.deepEqual(forecast(p.run).axes,attack[0][0])
 plane.flight.age=2
 b.step(.04)
 assert.deepEqual(b.earlyAxes,attack[1][0])
 b.enemies.push({k:16,x:plane.x,y:plane.y,hp:1000,max:1000,d:201,phase:0,assigned:0})
 b.ops.scanAt=0
 b.step(.04)
 assert.ok(plane.disabled>b.time)
 assert.equal(b.earlyAxes,null)
 plane.disabled=0
 b.step(.04)
 assert.deepEqual(b.earlyAxes,attack[1][0])
 assert.equal(audio.filter(x=>x==='radar').length,1)
 plane.returning=true
 b.step(.04)
 assert.equal(b.earlyAxes,null)
})

test('interference stops on expiry and caps concurrent enemy arcs',()=>{
 const {c,points}=instrument()
 const view={screen:()=>[205,180],anchor:()=>[150,200]}
 const state={units:[{flight:{age:2},disabled:1,item:{}}],targets:[{hp:10,jamPulse:1}],
  enemies:Array.from({length:60},()=>({hp:10,scrambledUntil:1})),time:0,visualTime:0}
 interference(c,view,state,800,420)
 assert.equal(points.length,26)
 points.length=0;state.time=state.visualTime=1
 interference(c,view,state,800,420)
 assert.equal(points.length,0)
})
