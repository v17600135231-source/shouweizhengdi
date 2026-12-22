import test from 'node:test'
import assert from 'node:assert/strict'
import {air} from '../battle/catalog.js'
import {chainTarget} from '../mini/chainTargets.js'
import {ignite,tickBurns} from '../mini/burnDamage.js'
import {insigniaCache} from '../mini/augmentArt.js'
import {upgrades,outgoing,initAugments,offer} from '../mini/augments.js'
import {airOps} from '../mini/airOps.js'

test('chain target matches linear scan across grid boundaries, ties, deaths and spawns',()=>{
 const b={visualTime:1,enemies:[]}
 for(let i=0;i<128;i++)b.enemies.push({x:Math.sin(i*19)*260,y:Math.cos(i*11)*260,k:i%2?13:6,hp:i%5})
 for(let frame=0;frame<3;frame++){
  b.visualTime++;b.chainQueries=0
  for(const q of b.enemies)q.x+=26
  for(const radius of [76,78,110]){
   for(let i=0;i<b.enemies.length;i++){
    const source=b.enemies[i],first=b.enemies[i>>1],flying=radius===110
    let expected=null,best=radius**2
    for(const q of b.enemies){
     if(q===source||q===first||!q.hp||flying&&!air(q.k))continue
     const d=(q.x-source.x)**2+((q.y-source.y)*(17/15))**2
     if(d<best){expected=q;best=d}
    }
    assert.equal(chainTarget(b,source,first,radius,flying),expected)
   }
   b.enemies.push({x:0,y:0,hp:1,k:13})
  }
 }
 const src={x:110,y:-2000},a={x:112,y:-2000,hp:1},c={x:108,y:-2000,hp:1}
 b.enemies.push(a,c)
 assert.equal(chainTarget(b,src,src,78),a)
 a.hp=0
 assert.equal(chainTarget(b,src,src,78),c)
})
test('two independent burn timers pay the last fraction and refresh without duplicate registration',()=>{
 for(const dt of [1/60,.04,.033]){
  let calls=0
  const b={time:0,ops:{hit(e,d){e.hp-=d;calls++}}},e={hp:200,k:6}
  ignite(b,e,8,true);ignite(b,e,10)
  for(let i=0;i<Math.ceil(3/dt);i++){
   if(i===10){ignite(b,e,8,true);assert.equal(b.burnList.length,1)}
   b.time+=dt;tickBurns(b,dt)
  }
  assert.ok(Math.abs(e.hp-(200-16-8*(2+10*dt)))<1e-7)
  assert.ok(calls<=25)
  assert.equal(b.burnList.length,0)
 }
})
test('guardian and boss damage stays per-step, dead targets leave the burn list',()=>{
 for(const flag of ['guardian','boss','barrier']){
  const b={time:0,ops:{hit(e,d){e.hp-=d}}},e={hp:20,k:6,[flag]:1}
  ignite(b,e,10,true)
  b.time=.04;tickBurns(b,.04)
  assert.equal(e.hp,19.6)
  e.hp=0;b.time=.08;tickBurns(b,.04)
  assert.equal(b.burnList.length,0)
 }
})
test('damage cache expires with supply and never caches enemy health',()=>{
 const b={r:{perkSeed:1,perks:{execute:1,surge:1,flak:1}}}
 initAugments(b)
 const e={k:13,hp:100,max:100}
 assert.equal(outgoing(b.mods,e),1.3*1.18)
 e.hp=40
 assert.equal(outgoing(b.mods,e),1.3*1.18*1.12)
 offer(b,2,false)
 assert.equal(outgoing(b.mods,e),1.18*1.12)
})
test('arc pool frees its slot after the last visible frame',()=>{
 const b={visualTime:0},ops=airOps(b,[])
 ops.arc({bossScale:2},{})
 const node=ops.effects.active[0]
 b.visualTime=.15;ops.coast()
 assert.equal(ops.effects.active.length,0)
 ops.arc({},{})
 assert.equal(ops.effects.active[0],node)
 assert.equal(node.bossScale,undefined)
})
test('icons share one atlas, redraw on density change and never resize the main canvas',()=>{
 let scale=2,paths=0,draws=0
 const ctx=new Proxy({beginPath(){paths++}},{get:(o,k)=>o[k]??(()=>{})})
 const c={drawImage(){draws++},width:900},layer={getContext:()=>ctx}
 const draw=insigniaCache(()=>layer,c,()=>scale,upgrades.length)
 for(const a of upgrades)draw(c,a,40,40,79)
 const first=paths
 assert.ok(first>0)
 for(const a of upgrades)draw(c,a,20,20,32)
 assert.equal(paths,first)
 assert.equal(draws,upgrades.length*2)
 scale=3;draw(c,upgrades[0],40,40,79)
 assert.ok(paths>first)
 const fallback=insigniaCache(()=>c,c,()=>scale,upgrades.length)
 fallback(ctx,upgrades[0],40,40,79)
 assert.equal(c.width,900)
})
