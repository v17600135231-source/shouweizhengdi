import test from 'node:test'
import assert from 'node:assert/strict'
import {region,bend,water} from '../battle/region.js'
import {landscape} from '../battle/landscape.js'
import {mid} from '../battle/map.js'
import {fresh} from '../mini/library.js'
import {enter,battle} from '../mini/campaign.js'
import {routeGrid} from '../mini/command.js'
import {assault} from '../mini/assault.js'

test('zone size scales area, keeps the build plateau level and all approaches on asphalt',()=>{
 assert.deepEqual([0,1,2].map(z=>region(z).screens),[1,2,4])
 for(let z=0;z<36;z++){
  const area=region(z),land=landscape(z)
  assert.ok(Math.abs((area.spawn/201)**2-area.screens)<1e-6)
  for(let x=-1060;x<=1060;x+=60)for(let y=-1060;y<=1060;y+=60){
   if(Math.hypot(x,y)<1100)assert.equal(land.height(mid+x,y),0)
  }
  assert.ok(land.geometry.index.count/3<6000)
  for(let axis=0;axis<8;axis++)for(let r=area.spawn;r>201;r-=3){
   const a=axis*Math.PI/4+bend(z,axis,r)+.016
   const x=Math.cos(a)*r/.17,y=Math.sin(a)*r/.17
   assert.ok(land.onRoad(mid+x,y,80),[z,axis,r].join('/'))
   if(area.style===3)assert.equal(water(x,y),false)
  }
  land.geometry.dispose()
 }
})
test('larger battles enter from the outer roads and resume ordinary building attacks',()=>{
 for(const z of [1,2,3,4]){
  const p=fresh();p.sandbox=true;enter(p,z)
  const b=battle(p.run)
  b.step(.04)
  const e=b.enemies[0]
  assert.ok(e.d>region(z).spawn-4)
  for(let i=0;i<900&&!e.fired;i++){
   b.time+=.04;b.visualTime=b.time
   assault(e,b,.04,1)
  }
  assert.equal(e.lane,null)
  assert.ok(e.fired>0&&e.target)
 }
})
test('large map orders can reach distant terrain and coastal orders avoid open water',()=>{
 const from={x:0,y:0}
 assert.equal(routeGrid([],8,414)(from,{x:390,y:0},[])[0].x,390)
 const plan=routeGrid([],8,414,true)
 const start={x:360,y:0}
 const path=plan(start,{x:340,y:130},[])
 assert.ok(path.length)
 let a=start
 for(const v of path.reverse()){
  for(let i=0;i<=100;i++)assert.ok(!water((a.x+(v.x-a.x)*i/100)/.17,(a.y+(v.y-a.y)*i/100)/.15))
  a=v
 }
})

test('plateau stays front-facing and level after simplifying the grid',async()=>{
 const {Mesh,Raycaster,Vector3}=await import('three')
 const {geometry}=landscape(2)
 assert.ok(geometry.index.count/3<=5072)
 const mesh=new Mesh(geometry)
 for(const x of [-875,13,875])for(const y of [-870,24,870]){
  const ray=new Raycaster(new Vector3(x,y,100),new Vector3(0,0,-1))
  assert.ok(Math.abs(ray.intersectObject(mesh)[0].distance-100)<1e-5)
 }
})
