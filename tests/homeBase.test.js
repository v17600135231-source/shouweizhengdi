import test from 'node:test'
import assert from 'node:assert/strict'
import {homeBase} from '../mini/homeBase.js'
import {wander} from '../mini/groundPatrol.js'
import {patrol} from '../mini/patrol.js'
import {tiles} from '../mini/board.js'
import {mid} from '../battle/map.js'
import {baseTransition} from '../mini/baseTransition.js'
import {tacticalCamera} from '../battle/world.js'
import {elevation} from '../mini/fieldCamera.js'

test('home uses a read-only layout snapshot or the six-building showcase without granting units',()=>{
 const run={army:['坦克'],tier:2,zone:4,land:tiles.map(()=>null)}
 const demo=homeBase(run)
 assert.equal(demo.base.land.filter(Boolean).length,6)
 assert.equal(run.land.filter(Boolean).length,0)
 run.land[4]={name:'矿场',level:5}
 const live=homeBase(run)
 assert.equal(live.base.zone,4)
 assert.equal(live.base.tier,2)
 assert.deepEqual(live.base.land,run.land)
 assert.equal(live.base.army.length,8)
 assert.equal(live.base.wings,undefined)
 live.base.land[4].level=1
 assert.equal(run.land[4].level,5)
 assert.deepEqual(run.army,['坦克'])
})

test('home troops move around their posts and both aircraft fly successive patrol legs',()=>{
 const {base}=homeBase()
 const peers=base.formation.filter(Boolean).map(p=>({...p}))
 assert.equal(peers.length,8)
 assert.equal(base.wings.length,2)
 assert.ok(base.wings[1].flight.age<0)
 const moving=new Set()
 for(let n=0;n<600;n++){
  for(const [i,u] of peers.entries()){
   wander(base,peers,u,i,.05)
   if(u.moving)moving.add(i)
  }
  for(const w of base.wings){
   const f=patrol(w.flight,w.item.icon-5,.05,null,base.wings,w,base.patrolBound)
   assert.ok(Number.isFinite(f.x+f.y+f.alt))
  }
 }
 assert.equal(moving.size,8)
 for(const {flight} of base.wings)assert.ok(flight.leg>1&&flight.alt>flight.height)
})

test('one continuous lens track carries an off-centre rotated base to the tactical camera',()=>{
 const h=homeBase()
 h.pose(1000,279,226,516)
 for(let n=1;n<=400;n++)h.pose(1000+n*100,279,226,516)
 const lens=tacticalCamera()
 lens.resize(840,420)
 const trip=baseTransition(h)
 const xy=()=>lens.project(mid,0,0)
 let previous,swaps=0
 for(let t=0;t<=1200;t+=16){
  const old=trip.onBase
  const done=trip.advance(1000+t,840,420)
  lens.view(trip.angle,trip.pitch,trip.distance,mid,0,trip.pin)
  const [x,y]=xy()
  if(previous){
   assert.ok(Math.abs(x-previous)<4)
   if(old!==trip.onBase)swaps++
  }else{
   assert.ok(Math.abs(x-279)<1e-5&&Math.abs(y-226)<1e-5)
  }
  previous=x
  if(done)break
 }
 assert.equal(swaps,1)
 assert.equal(trip.distance,3950)
 assert.ok(Math.abs(previous-420)<1e-6)
 assert.equal(trip.plots,1)
 assert.equal(trip.hud,1)
 assert.ok(Math.cos(trip.angle)>.999999)
})

test('return begins at the actual panned camera, never retracts saved buildings, and bounds frame stalls',()=>{
 const run=homeBase().base
 const h=homeBase(run)
 h.pose(1000,279,226,516)
 const field={x:mid+500,z:480,angle:2.9,distance:3120,pitch:elevation(3120)}
 const trip=baseTransition(h,field,true)
 trip.advance(2000,840,420)
 assert.equal(trip.pin.x,field.x)
 assert.equal(trip.pin.z,field.z)
 assert.equal(trip.distance,field.distance)
 assert.ok(Math.abs(Math.cos(trip.angle)-Math.cos(field.angle))<1e-6)
 trip.advance(9000,840,420)
 assert.ok(trip.progress>.9)
 for(let i=1;i<60;i++){
  const done=trip.advance(9000+i*16,840,420)
  assert.equal(trip.retract,0)
  if(done)break
 }
 assert.equal(trip.pin.u,279)
 assert.equal(trip.menu,1)
 assert.equal(trip.hud,0)
 assert.equal(trip.angle,h.angle)
})
