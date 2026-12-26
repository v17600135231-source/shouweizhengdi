import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {items,fresh,rank,upgrade,byName} from '../mini/library.js'
import {enter,acquire,deploy,improve,battle,settle,income} from '../mini/campaign.js'
import {testMode} from '../mini/testing.js'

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
test('two unsupported ground sentries cannot clear the opening stage alone',()=>{
 const p=fresh()
 enter(p,0)
 for(const [i,name] of ['矿场','哨戒炮','哨戒炮'].entries()){
  assert.ok(acquire(p.run,i));assert.ok(deploy(p.run,byName[name],i))
 }
 assert.ok(improve(p.run,0))
 const b=battle(p.run)
 for(let i=0;i<b.count*1800&&!b.won&&!b.lost;i++)b.step(.03)
 assert.ok(b.lost)
})
test('build, fight, carry across stages, no double settlement',()=>{
 const p=fresh()
 enter(p,1);assert.equal(p.run,null)
 enter(p,0)
 const r=p.run
 assert.equal(acquire(r,35),false)
 for(const [i,name] of ['矿场','兵工厂','哨戒炮'].entries()){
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
for(const [dir,id] of [['wechat','wx'],['douyin','tt']])test(dir+' native canvas boot, input, hide and save',async()=>{
 assert.equal(JSON.parse(readFileSync('minigames/'+dir+'/game.json')).deviceOrientation,'landscape')
 const code=readFileSync('minigames/'+dir+'/game.js','utf8')
 assert.doesNotMatch(code,/document\.|window\.|localStorage/)
 const labels=[],frames=[]
 let down,up,hide,show,resize,store='',portrait=false
 const noop=()=>{}
 const ctx=new Proxy({measureText:t=>({width:t.length*14}),fillText:t=>labels.push(t),createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
 const loaded=[],paths=[]
 let now=0
 const api={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({set src(path){paths.push(path);this.onload()}}),
  loadSubpackage({name,success}){loaded.push(name);success()},
  getSystemInfoSync:()=>({windowWidth:portrait?420:840,windowHeight:portrait?840:420,pixelRatio:2}),
  onWindowResize:f=>resize=f,
  getStorageSync:()=>store,setStorageSync:(_,s)=>store=s,
  onTouchStart:f=>down=f,onTouchEnd:f=>up=f,onHide:f=>hide=f,onShow:f=>show=f}
 let grant,loginStyle
 const posted=[]
 if(id==='wx')Object.assign(api,{
  getSetting:o=>o.success({authSetting:{}}),
  createUserInfoButton:({style})=>({destroy:()=>loginStyle=null,onTap:f=>{loginStyle=style;grant=f}}),
  login:o=>o.success({code:'test'}),
  getOpenDataContext:()=>({canvas:{},postMessage:m=>posted.push(m.type)}),
  cloud:{init:noop,callContainer:({data,success})=>success({statusCode:200,data:data.action==='login'?
   {...data.profile,sandbox:true,user:'test',season:'v2.7',revision:0,payload:null}:data.action==='list'?[]:data.action==='save'?{revision:data.revision+1}:{world:0}})}
 })
 const flush=()=>{now+=40;labels.length=0;frames.shift()()}
 vm.runInNewContext(code,{[id]:api,setTimeout,clearTimeout,setInterval,clearInterval,Date:class extends Date{static now(){return now}},require:path=>{
  assert.equal(path,id==='wx'?'./registry.js':'./scene.js')
  return {scene:()=>({draw:()=>false})}
 },requestAnimationFrame:f=>frames.push(f)})
 flush()
 assert.ok(labels.some(s=>s.startsWith('Loading')))
 for(let i=0;i<100&&!labels.includes('100%');i++)flush()
 assert.ok(labels.includes('100%'))
 if(id==='wx'&&!testMode){
  flush();flush()
  assert.ok(labels.includes('微信登录')&&labels.includes('排行榜'))
  assert.equal(loginStyle.left,18);assert.equal(loginStyle.top,369)
  tap(632,170)
  assert.ok(labels.includes('微信登录')&&!labels.includes('解锁与建造'))
  assert.equal(store,'')
  portrait=true;resize();flush()
  assert.equal(loginStyle.left,11);assert.equal(loginStyle.top,18)
  assert.equal(loginStyle.width,40);assert.equal(loginStyle.height,140)
  portrait=false;resize();flush()
  grant({});flush()
  assert.ok(labels.includes('未授权，请重新点击微信登录'))
  assert.equal(store,'')
  grant({userInfo:{nickName:'测试',avatarUrl:'https://wx.qlogo.cn/test'}})
  await new Promise(resolve=>setImmediate(resolve))
  assert.equal(loginStyle,null)
  flush()
  assert.ok(!labels.includes('微信登录'))
  assert.ok(labels.includes('测试'))
  assert.equal(paths.pop(),'https://wx.qlogo.cn/test')
 }else{
  flush();flush()
  if(id==='wx')assert.ok(!labels.includes('微信登录'))
 }
 assert.deepEqual(loaded,id==='wx'?['battle','army','structures','intel','sfx']:[])
 assert.equal(paths.length,9)
 for(const path of paths)assert.ok(readFileSync('minigames/'+dir+'/'+path).length)
 function tap(x,y){down({touches:[{clientX:x,clientY:y}]});flush()}
 if(id==='wx'&&!testMode){
  tap(760,286)
  await new Promise(resolve=>setImmediate(resolve));flush()
  assert.ok(['好友排行','世界排行','无尽排行'].every(s=>labels.includes(s)))
  tap(420,72)
  await new Promise(resolve=>setImmediate(resolve));flush()
  assert.deepEqual(posted,['friends','close'])
  assert.ok(labels.includes('暂无成绩，完成战斗后上榜'))
  tap(50,28)
 }
 tap(49,109);assert.ok(labels.includes('情报中心'))
 tap(352,30);assert.ok(labels.includes('现代人类军团'))
 tap(454,30);assert.ok(labels.includes('研究点 +1'))
 tap(40,30)
 for(const [i,name] of ['矿场','哨戒炮','步枪兵','武装吉普'].entries()){
  tap(632,284);tap(70,96+i*75)
  assert.ok(labels.includes(name))
  tap(40,22)
 }
 portrait=true;resize();flush()
 tap(420-284,632)
 assert.ok(labels.includes('矿场'))
 tap(420-22,40)
 portrait=false;resize();flush()
 tap(632,170);assert.ok(labels.includes('解锁与建造'))
 tap(696,84);tap(722,380)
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

for(const dir of ['wechat','douyin'])test(dir+' loads 3D module without browser globals',()=>{
 const module={exports:{}}
 vm.runInNewContext(readFileSync('minigames/'+dir+(dir==='wechat'?'/battle':'')+'/scene.js','utf8'),{module,exports:module.exports})
 assert.equal(typeof module.exports.scene,'function')
 assert.throws(()=>module.exports.scene({createCanvas:()=>({getContext:()=>null})}),/WebGL 2/)
})

import {fieldViewport} from '../mini/fieldViewport.js'
test('full screen battlefield aligns safe-area taps and overlays after resize',()=>{
 const frame={width:960,height:450,x:54,y:9}
 const calls=[]
 const c={save(){},restore(){calls.push('restore')},translate(x,y){calls.push([x,y])}}
 const view=fieldViewport({
  draw(ctx,w,h){calls.push([w,h]);return true},
  anchor:()=>[480,225,.6],screen:()=>[480,225],
  pick:(x,y)=>[x,y],destination:(x,y)=>[x,y],
  coverage(){calls.push('coverage')}
 },frame)
 assert.equal(view.draw(c,800,420),true)
 assert.deepEqual(view.anchor(0),[426,216,.6])
 assert.deepEqual(view.pick(...view.screen({})),[480,225])
 frame.x=70;frame.y=20
 assert.deepEqual(view.destination(410,205),[480,225])
 view.coverage(c,1)
 assert.deepEqual(calls,[[-54,-9],[960,450],'restore',[-70,-20],'coverage','restore'])
})

test('WeChat package progress waits for decoding and retries only the failed task',()=>{
 const root='minigames/wechat/'
 const {subpackages}=JSON.parse(readFileSync(root+'game.json'))
 const requests=[],frames=[],labels=[],images=[]
 let retry,now=0
 const ctx=new Proxy({fillText:s=>labels.push(s),createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
 const wx={
  createCanvas:()=>({getContext:()=>ctx}),
  getWindowInfo:()=>({windowWidth:844,windowHeight:390,pixelRatio:3}),
  onTouchStart:f=>retry=f,
  createImage:()=>({set src(path){images.push(path);this.onload()}}),
  loadSubpackage(req){requests.push(req);return {onProgressUpdate(f){req.report=f}}}
 }
 vm.runInNewContext(readFileSync(root+'game.js','utf8'),{wx,requestAnimationFrame:f=>frames.push(f),console:{warn(){}},Date:{now:()=>now}})
 function tick(n=1){
  while(n--){now+=40;labels.length=0;frames.shift()()}
  return parseInt(labels.find(s=>s.endsWith('%')))
 }
 const first=requests[0]
 first.report({progress:50})
 // Package weights shift as the soundtrack changes.
 const half=tick(30)
 first.report({progress:90})
 assert.ok(half>0&&tick(30)>half)
 first.success()
 const second=requests[1]
 second.fail('offline')
 const atError=tick(30)
 assert.ok(labels.some(s=>s.includes('重试')))
 retry()
 second.success()
 assert.equal(requests.length,3)
 assert.equal(requests[2].name,second.name)
 assert.ok(tick()>=atError)
 for(let i=1;i<subpackages.length;i++){
  const req=requests[i+1]
  assert.equal(req.name,subpackages[i].name)
  assert.ok(readFileSync(root+subpackages[i].root+'game.js').length)
  req.report({progress:100})
  assert.ok(tick(30)<100)
  req.success()
 }
 for(let i=0;i<40&&tick()<100;i++){}
 assert.ok(labels.includes('100%'))
 assert.equal(images.filter(path=>path.endsWith('ground.jpg')).length,1)
})
