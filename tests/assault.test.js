import test from 'node:test'
import assert from 'node:assert/strict'
import {battle,enter,income} from '../mini/campaign.js'
import {fresh} from '../mini/library.js'
import {gap,clearance,assault} from '../mini/assault.js'

function setup(n){
 const p=fresh()
 enter(p,0)
 for(let i=0;i<n;i++)p.run.land[i]={name:'矿场',level:1}
 return battle(p.run)
}
test('front building blocks fire, takes weapon damage, stops production and releases target',()=>{
 const b=setup(1),[base,mine]=b.targets
 const e={k:6,hp:110,x:mine.x-60,y:mine.y,phase:0,cd:0}
 b.enemies.push(e);b.time=1
 assault(e,b,.04,1)
 assert.equal(e.target,mine)
 assert.equal(mine.hp,mine.max-Math.round(12*b.offense()))
 assert.equal(base.hp,3200)
 assert.equal(e.moving,false)
 mine.hp=1;e.cd=0;assault(e,b,.04,1)
 assert.equal(b.r.land[0].name,'')
 assert.equal(income(b.r),2)
 assault(e,b,.04,1)
 assert.equal(e.target,base)
})
test('infantry and vehicles stay outside every building on dense rings',()=>{
 for(const n of [1,6,18,36]){
  for(const k of [6,7,9,11,12,13,16,17,18,19,20,21,22]){
   const b=setup(n)
   const e={k,x:201,y:0,hp:100,phase:1}
   b.enemies=[e]
   for(let i=0;i<320;i++){
    b.time=i*.04
    assault(e,b,.04,1)
    for(const t of b.targets)if(t.hp>0)assert.ok(gap(e,t)>=clearance(k))
   }
   assert.ok(e.fired>=0)
  }
 }
})
test('air units prefer exposed antiair defenses',()=>{
 const b=setup(0)
 const aa={x:0,y:43,site:1,item:{target:'空中'},hp:900,max:900}
 b.targets.push(aa)
 const e={k:13,x:99,y:28,phase:0}
 assault(e,b,.04,1)
 assert.equal(e.target,aa)
})
