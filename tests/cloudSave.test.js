import test from 'node:test'
import assert from 'node:assert/strict'
import {cloudSave} from '../mini/wechat/cloudSave.js'
import {profileKey,loadProfile} from '../mini/testing.js'
import {fresh} from '../mini/library.js'

const payload=points=>JSON.stringify({...fresh(),points})
const session={user:'player',sandbox:false,season:'v2.7',revision:0,payload:null}
const key=profileKey(session)
function device(){
 const store=new Map()
 return {getStorageSync:k=>store.get(k),setStorageSync:(k,v)=>store.set(k,v),
  current:()=>JSON.parse(store.get(key)),profile(){return loadProfile(this,fresh,session)}}
}
test('cloud saves coalesce writes, serialize in-flight changes and separate local metadata',async()=>{
 const wx=device(),calls=[]
 let resolve
 const saves=cloudSave(wx,session,m=>{
  calls.push(m)
  return new Promise(r=>resolve=r)
 })
 saves.restore(assert.fail)
 saves.queue(payload(1));saves.queue(payload(2))
 assert.equal(calls.length,0)
 const a=saves.flush()
 saves.queue(payload(3))
 assert.equal(calls.length,1)
 assert.equal(calls[0].payload,payload(2))
 resolve({revision:1});await a
 assert.deepEqual(wx.current()._cloud,{dirty:true,revision:1})
 const b=saves.flush()
 assert.equal(calls[1].revision,1)
 assert.equal(calls[1].payload,payload(3))
 resolve({revision:2});await b
 assert.deepEqual(wx.current()._cloud,{dirty:false,revision:2})
 assert.deepEqual(wx.profile(),JSON.parse(payload(3)))
})
test('failed upload resumes on next login and a clean device restores the remote snapshot',async()=>{
 const wx=device(),messages=[]
 const remote={...session,payload:payload(4),revision:7}
 const saves=cloudSave(wx,remote,async()=>{throw Error('offline')})
 saves.restore(msg=>messages.push(msg))
 assert.equal(wx.profile().points,4)
 saves.queue(payload(5));await saves.flush()
 assert.equal(messages.length,1)
 assert.equal(wx.current()._cloud.dirty,true)
 let sent
 const reconnect=cloudSave(wx,remote,async m=>{sent=m;return {revision:8}})
 reconnect.restore(assert.fail)
 await reconnect.flush()
 assert.equal(sent.payload,payload(5))
 assert.equal(sent.revision,7)
 assert.equal(wx.current()._cloud.dirty,false)
})
test('an old device never replaces newer progress and its conflicting data is backed up',async()=>{
 const wx=device(),messages=[]
 let calls=0
 const saves=cloudSave(wx,session,async()=>{calls++;return {conflict:true}})
 saves.restore(m=>messages.push(m))
 saves.queue(payload(1));await saves.flush()
 saves.queue(payload(2));await saves.flush()
 assert.equal(calls,1)
 assert.equal(wx.profile().points,2)
 cloudSave(wx,{...session,payload:payload(10),revision:2},assert.fail).restore(m=>messages.push(m))
 assert.equal(messages.length,2)
 assert.equal(wx.profile().points,10)
 assert.equal(JSON.parse(wx.getStorageSync(key+'.conflict')).points,2)
})

test('background flush drains a newer snapshot immediately after the active request',async()=>{
 const wx=device(),calls=[]
 let respond
 const saves=cloudSave(wx,session,m=>{
  calls.push(m)
  if(calls.length===1)return new Promise(r=>respond=r)
  return {revision:2}
 })
 saves.restore(assert.fail)
 saves.queue(payload(1))
 const a=saves.flush()
 saves.queue(payload(2))
 const b=saves.flush()
 respond({revision:1})
 await Promise.all([a,b])
 assert.deepEqual(calls.map(c=>c.revision),[0,1])
 assert.equal(wx.current()._cloud.dirty,false)
})

test('lost reply followed by edits retries the uncertain commit before sending new progress',async()=>{
 const wx=device(),calls=[]
 const saves=cloudSave(wx,session,async m=>{
  calls.push(m.payload)
  if(calls.length===1)throw Error('response lost after commit')
  if(m.revision===0&&m.payload!==payload(1))return {conflict:true}
  return {revision:m.revision+1}
 })
 saves.restore(()=>{})
 saves.queue(payload(1));await saves.flush()
 saves.queue(payload(2));await saves.flush()
 assert.deepEqual(calls,[payload(1),payload(1),payload(2)])
 assert.deepEqual(wx.current()._cloud,{dirty:false,revision:2})
})

test('relaunch recognizes its own committed save without discarding newer local edits',async t=>{
 t.mock.timers.enable({apis:['setTimeout']})
 const wx=device()
 const old=cloudSave(wx,session,async()=>{throw Error('lost reply')})
 old.restore(()=>{})
 old.queue(payload(1));await old.flush()
 old.queue(payload(2))
 let sent
 const next=cloudSave(wx,{...session,revision:1,payload:payload(1)},async m=>{sent=m;return {revision:2}})
 next.restore(assert.fail)
 await next.flush()
 assert.equal(sent.payload,payload(2))
 assert.equal(wx.profile().points,2)
})

test('invalid cloud response never overwrites local progress and read errors cannot initialize an empty account',()=>{
 const wx=device()
 wx.setStorageSync(key,payload(55))
 const saves=cloudSave(wx,{...session,revision:2,payload:'{}'},assert.fail)
 assert.throws(()=>saves.restore(assert.fail),/Invalid cloud/)
 assert.equal(wx.profile().points,55)
 wx.getStorageSync=()=>{throw Error('read unavailable')}
 assert.throws(()=>wx.profile(),/read unavailable/)
})

test('edits queued during a failing upload still get a retry without a new tap',async t=>{
 t.mock.timers.enable({apis:['setTimeout']})
 const wx=device(),calls=[]
 let fail
 const saves=cloudSave(wx,session,m=>{
  calls.push(m)
  if(calls.length===1)return new Promise((_,reject)=>fail=reject)
  return {revision:m.revision+1}
 })
 saves.restore(()=>{})
 saves.queue(payload(1))
 const active=saves.flush()
 saves.queue(payload(2))
 fail(Error('connection interrupted'))
 await active
 t.mock.timers.tick(901)
 await new Promise(resolve=>setImmediate(resolve))
 assert.equal(calls.at(-1).payload,payload(2))
 assert.equal(saves.current,true)
 assert.equal(wx.profile().points,2)
})

test('a rejected account binding stops further writes until login, keeping local edits',async()=>{
 const wx=device(),notices=[]
 let attempts=0
 const saves=cloudSave(wx,session,async m=>{
  attempts++
  assert.equal(m.expectedUser,session.user)
  throw Object.assign(Error('account changed'),{status:401})
 })
 saves.restore(m=>notices.push(m))
 saves.queue(payload(1));await saves.flush()
 saves.queue(payload(2));await saves.flush()
 assert.equal(attempts,1)
 assert.equal(saves.current,false)
 assert.match(notices[0],/重新登录/)
 assert.equal(wx.profile().points,2)
})
