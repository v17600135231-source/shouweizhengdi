import test from 'node:test'
import assert from 'node:assert/strict'
import {authenticate} from '../mini/wechat/account.js'
import {online,snapshot} from '../mini/wechat/online.js'
import {friends} from '../mini/wechat/friends.js'
import {loadProfile,profileKey,saveKey} from '../mini/testing.js'
import {handle} from '../minigames/wechat/cloudfunctions/valleyRank/handler.js'
import {defaults,seasonId} from '../battle/season.js'

const season=seasonId(defaults),profile={name:'指挥官',avatar:'https://thirdwx.qlogo.cn/a/132'}
const session={user:'user1',sandbox:true,season,...profile}
const noop=()=>{}
const next=()=>new Promise(resolve=>setImmediate(resolve))
function canvas(){
 const labels=[]
 const c=new Proxy({fillText:s=>labels.push(s),createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]??noop})
 return {width:840,height:420,getContext:()=>c,labels}
}
test('WeChat gate requires consent, platform login and cloud identity, retries after failure',async()=>{
 let tap,got,calls=0,init
 const wx={getWindowInfo:()=>({windowWidth:840,windowHeight:420}),
  getSetting:o=>o.success({authSetting:{}}),createUserInfoButton:()=>({destroy:noop,onTap:f=>tap=f}),
  login:o=>o.success({code:'private'}),cloud:{
   init:o=>init=o,callFunction:async({data})=>{
    assert.deepEqual(data,{action:'login',profile})
    if(!calls++)throw Error('offline')
    return {result:session}
   }}}
 const gate=authenticate(wx,s=>got=s,noop)
 gate.place({left:18,top:369,width:140,height:40})
 const stale=tap
 gate.hide()
 stale({userInfo:{nickName:profile.name,avatarUrl:profile.avatar}})
 assert.equal(calls,0)
 gate.place({left:18,top:369,width:140,height:40})
 tap({});await next();assert.equal(got,undefined);assert.equal(calls,0)
 const grant={userInfo:{nickName:profile.name,avatarUrl:profile.avatar,gender:1}}
 tap(grant);await next();assert.equal(got,undefined)
 tap(grant);await next();assert.equal(got.user,session.user);assert.deepEqual(init,{})
})
test('saves never cross WeChat identities, legacy saves or test and live environments',()=>{
 const live={...session,sandbox:false},fresh=()=>({stars:{},levels:{}})
 const store=new Map([[saveKey,JSON.stringify({...fresh(),points:100})],
  [profileKey(session),JSON.stringify({...fresh(),points:20})]])
 const api={getStorageSync:k=>store.get(k)}
 assert.equal(loadProfile(api,fresh,live).points,undefined)
 assert.equal(loadProfile(api,fresh,session).points,20)
 assert.equal(loadProfile(api,fresh,{...session,user:'other'}).points,undefined)
})
test('cloud trusts only context identity, isolates modes and returns only public ranking fields',async()=>{
 const env={GAME_APPID:'game',RANK_SEASON:season}
 let openid='one'
 const records=new Map()
 const db={command:{gt:n=>n},runTransaction:fn=>fn(db),collection:()=>({
  doc:id=>({get:()=>({data:records.get(id)}),set:({data})=>records.set(id,{_id:id,...data})}),
  where(filter){
   const rows=Array.from(records.values()).filter(r=>r.scope===filter.scope&&r.world>0)
   return {orderBy(){return this},limit:n=>({get:()=>({data:rows.slice(0,n)})})}
  }})}
 const cloud={getWXContext:()=>({OPENID:openid,APPID:'game'}),database:()=>db}
 const send=e=>handle(cloud,env,{season,sandbox:true,profile,...e})
 const first=await send({action:'login'})
 openid='two'
 assert.notEqual((await send({action:'login',OPENID:'one'})).user,first.user)
 const score={waves:8,kills:91,stars:6,stages:2}
 await send({action:'sync',score})
 const best=await send({action:'sync',score:{...score,waves:9,kills:1,stars:4}})
 assert.deepEqual(best,{world:6002,endless:90000001})
 assert.deepEqual(await send({action:'list',mode:'world'}),[{...profile,value:6002,mine:true}])
 await assert.rejects(send({action:'sync',score:{...score,stars:7}}))
 await assert.rejects(send({action:'sync',score,profile:{...profile,avatar:'https://example.com/track'}}))
 env.RANK_MODE='production'
 await assert.rejects(send({action:'sync',score}))
 assert.deepEqual(await send({action:'list',mode:'world',sandbox:false}),[])
 openid=''
 await assert.rejects(send({action:'login',OPENID:'fake'}))
})
test('friend data stays in the isolated canvas and callbacks after closure are ignored',()=>{
 const surface=canvas()
 let message,reply
 friends({getSharedCanvas:()=>surface,onMessage:f=>message=f,getFriendCloudStorage:o=>reply=o.success})
 message({type:'friends',key:'t'})
 const data=[4,9].map(n=>({nickname:'Player'+n,KVDataList:[{key:'t',value:String(n*1000+3)}]}))
 reply({data})
 assert.ok(surface.labels.indexOf('Player9')<surface.labels.indexOf('Player4'))
 message({type:'close'})
 const n=surface.labels.length
 reply({data});assert.equal(surface.labels.length,n)
})
test('scores sync once per revision, failed uploads retry and stale results never replace another tab',async()=>{
 const p={rankings:{[season]:{stars:{a:3,b:2}}},endlessScores:{[season]:[{waves:4,kills:90}]}}
 assert.deepEqual(snapshot(p,season),{stars:5,stages:2,waves:4,kills:90})
 let runs=0,resolve
 const writes=[]
 const api={setUserCloudStorage:o=>{writes.push(o.KVDataList);o.success()}}
 const a=online(api,session,async m=>{
  if(m.action==='sync'){
   if(!runs++)throw Error('net')
   return {world:5002}
  }
  if(m.mode==='world')return new Promise(r=>resolve=r)
  return [{name:'new',value:10000001}]
 })
 assert.equal(await a.sync(p),false)
 await Promise.all([a.sync(p),a.sync(p)])
 assert.equal(runs,2);assert.equal(writes.length,1)
 const old=a.open('world',p,noop)
 await next()
 await a.open('endless',p,noop)
 resolve([{name:'stale',value:12}]);await old
 const c=canvas()
 a.draw(c.getContext(),840,{topWidth:840,text:noop,rect:noop,grad:noop,hit:noop,p,refresh:noop})
 assert.ok(c.labels.includes('new')&&!c.labels.includes('stale'))
 a.close()
})
