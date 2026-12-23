import {padRadius} from '../mini/board.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,byName} from '../mini/library.js'
import {acquire,battle,deploy,enter,tiles,post,arrange} from '../mini/campaign.js'
import {gap} from '../mini/assault.js'
import {patrol} from '../mini/patrol.js'

function setup(){
 // Zone 16, Lv.2 HQ and three production sites provide 54 slots.
 const p=fresh();p.cleared=15;enter(p,15)
 const r=p.run
 r.tier=1
 r.cash=20000
 for(const [i,name] of ['兵工厂','战车工厂','机场'].entries()){
  assert.ok(acquire(r,i))
  assert.ok(deploy(r,byName[name],i))
 }
 return r
}
test('only supported quantities can be purchased and costs are atomic',()=>{
 for(const n of [1,3,5,10]){
  const r=setup(),item=byName['坦克']
  r.cash=n*item.cost-1
  const before=JSON.stringify(r)
  assert.equal(deploy(r,item,null,n),false)
  assert.equal(JSON.stringify(r),before)
  r.cash++
  assert.ok(deploy(r,item,null,n))
  assert.equal(r.cash,0)
  assert.equal(r.army.length,10+n)
 }
 const r=setup()
 for(const count of [0,-1,2,1.5,11,NaN,'5'])assert.equal(deploy(r,byName['步枪兵'],null,count),false)
 acquire(r,3)
 assert.equal(deploy(r,byName['矿场'],3,3),false)
 assert.equal(r.army.length,10)
})
test('combat recruits fan out, keep their posts, and never partially fill a batch',()=>{
 const r=setup(),b=battle(r)
 assert.ok(b.reinforce(byName['坦克'],10))
 const cash=b.r.cash
 assert.equal(b.reinforce(byName['步枪兵'],5),false)
 assert.equal(b.r.cash,cash)
 assert.equal(b.units.length,20)
 assert.ok(b.reinforce(byName['步枪兵'],3))
 assert.ok(b.reinforce(byName['步枪兵'],1))
 assert.equal(b.r.cash,cash-260)
 const reload=JSON.parse(JSON.stringify(b.r))
 arrange(reload)
 for(const [i,u] of b.units.entries()){
  const p=post(reload,i)
  assert.equal(gap(u,p),0)
  for(let j=0;j<i;j++)assert.ok(gap(u,b.units[j])>=p.size+post(reload,j).size)
  for(const tile of tiles.slice(0,3))assert.ok(gap(tile,u)>=padRadius+p.size)
 }
 assert.equal(r.army.length,10)
})
test('aircraft queue on the runway, take off and retain their live patrol when combat starts',()=>{
 const r=setup()
 assert.ok(deploy(r,byName['战斗机'],null,5))
 assert.ok(deploy(r,byName['直升机'],null,3))
 let previous=1
 for(let i=10;i<18;i++){
  const f=post(r,i),k=byName[r.army[i]].icon-5
  assert.ok(f.age<previous)
  previous=f.age
  assert.ok(gap(tiles[2],f)<1e-6)
  patrol(f,k,7)
  assert.ok(f.alt>f.height&&Number.isFinite(f.bank)&&Math.abs(f.bank)<.8&&gap(f,tiles[2])>20)
 }
 const b=battle(r)
 for(let i=10;i<18;i++)assert.equal(gap(post(r,i),b.units[i]),0)
 for(let n=0;n<25;n++)b.step(.04)
 for(let i=10;i<18;i++){
  const u=b.units[i]
  assert.ok(gap(post(r,i),u)>10)
  assert.equal(gap(u,u.flight),0)
  assert.ok(Number.isFinite(u.flight.yaw))
 }
})
test('combat aircraft cannot fire while queued, then shoot from their moving position',()=>{
 const b=battle(setup())
 assert.ok(b.reinforce(byName['战斗机'],3))
 let seen=false
 for(let i=0;i<400;i++){
  b.step(.03)
  for(const s of b.shots)if(s.gun?.flight&&s.life===.14){
   assert.ok(s.gun.flight.age>=1)
   assert.equal(s.alt,s.gun.flight.alt)
   assert.equal(gap(s.gun,s),0)
   seen=true
  }
 }
 assert.ok(seen)
})

test('test campaign unlocks all zones and units with zero cash while keeping stage restrictions',async()=>{
 const {items,rank,zones}=await import('../mini/library.js')
 const {balance,need,improve}=await import('../mini/campaign.js')
 for(let zone=0;zone<zones.length;zone++){
  const p=fresh();p.sandbox=true
  enter(p,zone)
  const r=p.run;r.cash=0
  assert.ok(acquire(r,0))
  for(const t of items){
   assert.ok(rank(r,t.name))
   if(t.cost)assert.equal(need(r,t,0),'')
  }
  assert.ok(deploy(r,byName['矿场'],0))
  assert.ok(improve(r,0))
  assert.ok(deploy(r,byName['空中母舰'],null,5))
  const b=battle(r)
  if(zone<5)assert.equal(b.reinforce(byName['火箭兵'],10),false)
  assert.ok(b.reinforce(byName['火箭兵'],zone<5?5:10))
  assert.equal(acquire(b.r,1),false)
  assert.equal(b.r.cash,0)
  assert.equal(balance(b.r),Infinity)
 }
})

test('test profile starts from a copy and writes to a distinct save slot',async t=>{
 const {loadProfile,normalKey,saveKey,testMode}=await import('../mini/testing.js')
 if(!testMode)return t.skip('release mode')
 const original=fresh();original.points=35
 const store=new Map([[normalKey,JSON.stringify(original)]])
 const api={getStorageSync:k=>store.get(k)}
 const p=loadProfile(api,fresh)
 assert.ok(p.sandbox)
 assert.equal(p.points,35)
 p.points=120
 store.set(saveKey,JSON.stringify(p))
 assert.deepEqual(JSON.parse(store.get(normalKey)),original)
 assert.equal(loadProfile(api,fresh).points,120)
})

test('idle patrol crosses sectors, banks both ways and stays in bounds',async()=>{
 const {launch}=await import('../mini/patrol.js')
 const tracks=new Set()
 for(const k of [13,16]){
  for(let i=0;i<10;i++){
   const f=launch({x:0,y:0},60,i,0)
   let left=false,right=false
   for(let j=0;j<3000;j++){
    patrol(f,k,.04)
    if(f.bank<-.08)left=true
    if(f.bank>.08)right=true
    assert.ok(Math.hypot(f.x,f.y*17/15)<240)
   }
   tracks.add(Math.round(f.x)+','+Math.round(f.y))
   assert.ok(f.leg>10&&left&&right)
  }
 }
 assert.equal(tracks.size,20)
})
test('aircraft split live targets and return to patrol when the lane clears',async()=>{
 const {launch,intercept}=await import('../mini/patrol.js')
 const f=launch({x:0,y:0},60,0,0)
 const a={x:168,y:10,d:170,hp:10,assigned:0},b={...a,y:50}
 assert.equal(intercept(f,[a,b]),a)
 assert.equal(intercept(f,[a,b]),b)
 a.hp=0
 assert.equal(intercept(f,[a,b]),b)
 for(let i=0;i<110;i++)patrol(f,16,.025,b)
 assert.ok(f.engaged&&gap(f,b)<80)
 b.hp=0
 assert.equal(intercept(f,[a,b]),null)
 const leg=f.leg
 patrol(f,16,.02)
 assert.ok(!f.engaged&&f.leg>leg)
})
