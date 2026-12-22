import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {items,fresh,rank,upgrade,byName} from '../mini/library.js'
import {enter,acquire,deploy,improve,battle,settle,income} from '../mini/campaign.js'

test('four libraries and permanent lab unlocks are locked per zone',()=>{
 const p=fresh()
 assert.equal(new Set(items.map(t=>t.name)).size,items.length)
 assert.ok(items.length>=77)
 assert.equal(rank(p,'科技实验室'),0)
 p.cleared=1;p.points=240
 enter(p,1)
 assert.ok(upgrade(p,'兵工厂',true).blocked)
 upgrade(p,'科技实验室',true);upgrade(p,'兵工厂',true)
 assert.equal(p.points,140)
 assert.equal(rank(p,'脉冲步兵'),1)
 assert.equal(rank(p.run,'脉冲步兵'),0)
 assert.ok(upgrade(p,'科技实验室',true).blocked)
 assert.equal(p.points,140)
 p.run=null;enter(p,1)
 const r=p.run
 acquire(r,0);deploy(r,byName['兵工厂'],0)
 assert.equal(deploy(r,byName['脉冲步兵']),false)
 acquire(r,1);deploy(r,byName['科技实验室'],1)
 assert.equal(deploy(r,byName['脉冲步兵']),true)
})
test('build, fight, carry across stages, no double settlement',()=>{
 const p=fresh()
 enter(p,1);assert.equal(p.run,null)
 enter(p,0)
 const r=p.run
 assert.equal(acquire(r,35),false)
 for(const [i,name] of ['矿场','哨戒炮','哨戒炮'].entries()){
  assert.ok(acquire(r,i));assert.ok(deploy(r,byName[name],i))
 }
 assert.ok(improve(r,0));assert.equal(income(r),11)
 const before=JSON.stringify(r),b=battle(r)
 for(let i=0;i<b.count*1800&&!b.won&&!b.lost;i++)b.step(.03)
 assert.equal(JSON.stringify(r),before)
 assert.ok(b.won)
 settle(p,b);settle(p,b)
 assert.equal(p.points,40);assert.equal(p.run.stage,1);assert.equal(p.run.land[0].level,2)
})
test('all zones pay first clears exactly once and cover all six blueprint lines',()=>{
 const p=fresh()
 for(let z=0;z<12;z++){
  enter(p,z)
  for(let i=0;i<5;i++)settle(p,{won:true,r:structuredClone(p.run)})
  assert.equal(p.run,null)
 }
 assert.equal(p.points,3840)
 for(const name of ['科技实验室','兵工厂','训练中心','雷达站','无人机巢','战车工厂','机场']){
  for(let i=0;i<4;i++)assert.ok(!upgrade(p,name,true).blocked)
 }
 assert.equal(p.points,160)
 for(const t of items)assert.ok(rank(p,t.name))
})
for(const [dir,id] of [['wechat','wx'],['douyin','tt']])test(dir+' native canvas boot, input, hide and save',()=>{
 assert.equal(JSON.parse(readFileSync('minigames/'+dir+'/game.json')).deviceOrientation,'landscape')
 const code=readFileSync('minigames/'+dir+'/game.js','utf8')
 assert.doesNotMatch(code,/document\.|window\.|localStorage/)
 const labels=[],frames=[]
 let down,up,hide,show,resize,store='',portrait=false
 const noop=()=>{}
 const ctx=new Proxy({measureText:t=>({width:t.length*14}),fillText:t=>labels.push(t),createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
 const api={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),
  getSystemInfoSync:()=>({windowWidth:portrait?420:840,windowHeight:portrait?840:420,pixelRatio:2}),
  onWindowResize:f=>resize=f,
  getStorageSync:()=>store,setStorageSync:(_,s)=>store=s,
  onTouchStart:f=>down=f,onTouchEnd:f=>up=f,onHide:f=>hide=f,onShow:f=>show=f}
 const flush=()=>{labels.length=0;frames.shift()()}
 vm.runInNewContext(code,{[id]:api,require:path=>{
  assert.equal(path,'./scene.js')
  return {scene:()=>({draw:()=>false})}
 },requestAnimationFrame:f=>frames.push(f)})
 flush()
 function tap(x,y){down({touches:[{clientX:x,clientY:y}]});flush()}
 tap(90,128);assert.ok(labels.includes('情报中心'))
 tap(352,30);assert.ok(labels.includes('现代人类军团'))
 tap(454,30);assert.ok(labels.includes('研究点 +1'))
 tap(40,30)
 for(const [i,name] of ['矿场','哨戒炮','步枪兵','武装吉普'].entries()){
  tap(540,242);tap(70,96+i*75)
  assert.ok(labels.includes(name))
  tap(40,22)
 }
 portrait=true;resize();flush()
 tap(420-242,540)
 assert.ok(labels.includes('矿场'))
 tap(420-22,40)
 portrait=false;resize();flush()
 tap(540,150);tap(722,380)
 assert.ok(labels.includes('开始第 1 关'))
 up({changedTouches:[{clientX:300,clientY:240}]});flush()
 assert.ok(labels.includes('开始第 1 关'))
 tap(722,380);up({changedTouches:[{clientX:722,clientY:380}]});flush()
 hide();show();flush();flush()
 assert.ok(labels.includes('退出并重新整备'))
 assert.equal(JSON.parse(store).run.stage,0)
})
test('defeat discards battle income, damage and kills',()=>{
 const p=fresh()
 enter(p,0)
 p.run.hp=1
 const before=JSON.stringify(p)
 const b=battle(p.run)
 for(let i=0;i<b.count*1800&&!b.lost;i++)b.step(.04)
 assert.equal(b.lost,true)
 settle(p,b)
 assert.equal(JSON.stringify(p),before)
})
test('recruited units retain their formation and firing positions, including after reload',async()=>{
 const {post}=await import('../mini/campaign.js')
 const p=fresh()
 enter(p,0)
 const r=p.run
 acquire(r,0)
 deploy(r,byName['兵工厂'],0)
 assert.ok(deploy(r,byName['步枪兵'],0))
 assert.equal(r.army.length,11)
 const {x,y}=post(r,10)
 const gun=battle(JSON.parse(JSON.stringify(r))).guns.find(g=>g.army===10)
 assert.equal(gun.x,x);assert.equal(gun.y,y)
})
test('fastest time only improves within the best star rating',()=>{
 const p=fresh()
 for(const [hp,time] of [[3200,45],[3200,41],[1400,18]]){
  p.run=null;enter(p,0)
  settle(p,{r:{...p.run,hp},won:true,time})
 }
 assert.equal(p.times['0-0'],41)
 assert.equal(p.stars['0-0'],3)
 assert.equal(p.points,40)
})
