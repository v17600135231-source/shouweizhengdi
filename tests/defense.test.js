import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {map} from '../battle/map.js'
import {outpost,deckHeight} from '../battle/defense.js'
import {structures} from '../battle/structures.js'

test('hex neighbors share two vertices and only unlocked land extends the frontier',()=>{
 const f=outpost(map)
 assert.deepEqual([1,2,3].map(r=>f.sites.filter(s=>s.ring===r).length),[6,12,18])
 assert.equal(f.sites.filter(f.available).length,6)
 for(const s of f.sites)for(const n of s.neighbors){
  const shared=s.corners.filter(([x,y])=>n.corners.some(([a,b])=>Math.hypot(x-a,y-b)<1e-6))
  assert.equal(shared.length,2)
 }
 const a=f.sites[0],b=a.neighbors.find(n=>n.ring===2)
 assert.equal(f.unlock(b,999),false)
 assert.equal(f.unlock(a,39),false)
 assert.equal(f.place(1,a,999),null)
 assert.ok(f.unlock(a,40))
 assert.equal(f.unlock(a,40),false)
 assert.ok(f.unlock(b,80))
 assert.equal(f.place(1,b,119),null)
})

test('inner decks rise with development, destruction keeps the land and resets production',()=>{
 const f=outpost(map),scene=new Scene(),render=structures(scene)
 render(f)
 const a=f.sites[0],b=a.neighbors.find(n=>n.ring===2),c=b.neighbors.find(n=>n.ring===3)
 for(const s of [a,b,c])assert.ok(f.unlock(s,s.price))
 const barracks=f.place(2,a,160),before=barracks.lift
 assert.equal(f.place(2,a,160),null)
 const factory=f.place(3,b,220),airport=f.place(4,c,260)
 render(f)
 assert.ok(f.core.lift>barracks.lift&&barracks.lift>before&&barracks.lift>factory.lift&&factory.lift>airport.lift)
 assert.equal(f.groundHeight(a.x,a.y),barracks.lift+1.5)
 assert.deepEqual([6,12,16].map(f.producer),[barracks,factory,airport])
 barracks.hp=0;f.elevate();render(f)
 assert.ok(!f.producer(6))
 assert.ok(f.place(1,a,120))
 render(f)
 const instances=()=>scene.children.reduce((n,m)=>n+m.count,0)
 assert.equal(instances(),4*2+2)
 render(outpost(map))
 assert.equal(instances(),2+2)
})

import {arsenal} from '../battle/towers.js'
import {tacticalCamera} from '../battle/world.js'
import {chapter} from '../battle/campaign.js'
import {canAttack} from '../mini/command.js'
import {byName} from '../mini/library.js'

import {unitStats as waveStats} from '../battle/catalog.js'
test('each campaign finishes on eight axes with registered units only',()=>{
 for(let i=0;i<12;i++){
  const {attack}=chapter(i)
  assert.equal(new Set(attack.at(-1)[0]).size,8)
  for(const [,army] of attack)assert.ok(army.every(k=>Number.isInteger(k)&&waveStats(k)))
 }
})
test('live defense weapons distinguish ground and airborne targets',()=>{
 for(const k of [6,10,12,13,15,16]){
  const flying=k===13||k===16
  assert.equal(canAttack(byName['哨戒炮'],{k}),!flying)
  assert.equal(canAttack(byName['防空炮'],{k}),flying)
 }
})
test('the central deck stays highest through expansion and destruction',()=>{
 const base=outpost(map)
 function check(n){
  const outer=Math.max(0,...base.buildings.filter(b=>b.hp>0).map(b=>b.ring))
  const levels=[0,1,2,3].map(r=>deckHeight(r,n,outer))
  assert.equal(levels[outer],10)
  for(let i=1;i<=outer;i++)assert.ok(levels[i-1]-levels[i]>=88)
  assert.equal(base.core.lift,levels[0])
  for(const b of base.buildings)if(b.hp>0)assert.equal(b.lift,levels[b.ring])
 }
 check(0)
 for(const site of base.sites){
  site.owned=true
  base.place(1,site,Infinity)
  check(base.buildings.length)
 }
 let left=base.buildings.length
 for(const b of base.buildings){
  b.hp=0
  base.elevate()
  check(--left)
 }
})

test('36 sites with all building types and all HQ upgrades use one extra batch only for the recoiling barrel',()=>{
 const f=outpost(map),scene=new Scene(),render=structures(scene)
 for(const [i,s] of f.sites.entries()){
  assert.ok(f.unlock(s,500));assert.ok(f.place(i%6+1,s,500))
 }
 for(let tier=0;tier<arsenal.length;tier++){
  f.core.tier=tier;render(f)
  const active=scene.children.filter(m=>m.visible)
  assert.equal(active.length,tier===0?12:11)
  for(const mesh of active){
   assert.ok(mesh.count<=mesh.instanceMatrix.count)
   assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite))
   assert.ok(mesh.instanceMatrix.array.every(Number.isFinite))
  }
 }
 const versions=scene.children.map(m=>m.instanceMatrix.version)
 render(f)
 assert.deepEqual(scene.children.map(m=>m.instanceMatrix.version),versions)
})
test('full orbit preserves tile picking at maximum distance',()=>{
 const camera=tacticalCamera(),f=outpost(map)
 camera.resize(1400,650)
 for(let i=0;i<24;i++){
  camera.view(i*Math.PI/12,.52,11000)
  for(const s of f.sites){
   const [u,v]=camera.ground(...camera.project(s.x,s.y))
   assert.ok(Math.hypot(u-s.x,v-s.y)<.0001)
  }
 }
})

import {eachBorder} from '../battle/hex.js'
test('neighboring plots share vertices and draw a selected seam once',()=>{
 const f=outpost(map)
 assert.equal(f.edges.length,132)
 const a=f.sites[0],b=a.neighbors.find(s=>s.ring===1)
 const shared=a.corners.filter(p=>b.corners.includes(p))
 assert.equal(shared.length,2)
 const lines=[]
 eachBorder(f,{plot:a,cash:960},(p,q,style)=>lines.push({p,q,style}))
 assert.equal(lines.length,30)
 assert.deepEqual(lines.filter(l=>shared.includes(l.p)&&shared.includes(l.q)).map(l=>l.style),[3])
})

test('indexed ground heights agree with the full hex scan at shared edges and animated decks',()=>{
 const f=outpost(map),r=f.radius,root=Math.sqrt(3)
 f.sites.forEach((s,i)=>{
  s.owned=i%4!==0
  if(s.owned&&i%3)f.place(1,s,Infinity).deck=100+i
 })
 function check(x,y){
  function inside(s){
   const dx=Math.abs(x-s.x)
   return dx<=r*root/2&&Math.abs(y-s.y)+dx/root<=r
  }
  const site=f.sites.find(s=>s.owned&&inside(s))
  const expected=inside(f.core)?f.core.lift+1.5:!site?0:site.unit?site.unit.deck+1.5:3.5
  assert.equal(f.groundHeight(x,y),expected)
 }
 for(const s of f.sites){
  check(s.x,s.y)
  for(const n of s.neighbors)check((s.x+n.x)/2,(s.y+n.y)/2)
 }
 for(let x=0;x<map.width;x+=23)for(let y=-1200;y<=1200;y+=19)check(x,y)
})
