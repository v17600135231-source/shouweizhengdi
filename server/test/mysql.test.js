import {test} from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {readFile} from 'node:fs/promises'
import {database} from '../database.js'
import {createApp} from '../app.js'
import {store} from '../store.js'

test('service refuses to trust an unconfigured public ingress',()=>{
 assert.throws(()=>createApp({},{GAME_APPID:'wx-test'}))
})

test('database rejects incomplete credentials, privileged users and invalid ports',()=>{
 const env={MYSQL_HOST:'localhost',MYSQL_USER:'tester',MYSQL_PASSWORD:'unused',MYSQL_DATABASE:'game_test'}
 assert.throws(()=>database({...env,MYSQL_PASSWORD:''}),/MYSQL_PASSWORD/)
 assert.throws(()=>database({...env,MYSQL_USER:'ROOT'}),/dedicated/)
 assert.throws(()=>database({...env,MYSQL_PORT:'NaN'}),/MYSQL_PORT/)
 const config={GAME_APPID:'wx-test',WX_PRIVATE_INGRESS:'1'}
 assert.throws(()=>createApp({},{...config,RANK_MODE:'prodution'}),/RANK_MODE/)
 assert.throws(()=>createApp({},{...config,RANK_SEASON:'invalid'}),/RANK_SEASON/)
})

test('Koa and MySQL: identity, concurrency, recovery, leaderboard isolation', {skip:!process.env.LOCAL_TEST_PORT},async t=>{
 const config={MYSQL_HOST:'localhost',MYSQL_PORT:process.env.LOCAL_TEST_PORT,MYSQL_USER:'tester',
  MYSQL_CA:process.env.LOCAL_TEST_CA,MYSQL_PASSWORD:process.env.LOCAL_TEST_PASSWORD,MYSQL_DATABASE:'game_test'}
 const db=database(config)
 t.after(()=>db.end())
 const [status]=await db.query("SHOW SESSION STATUS LIKE 'Ssl_cipher'")
 assert.ok(status[0].Value)
 const untrusted=database({...config,MYSQL_CA:undefined})
 try{await assert.rejects(untrusted.query('SELECT 1'),/certificate/i)}finally{await untrusted.end()}
 const sql=await readFile(new URL('../sql/schema.sql',import.meta.url),'utf8')
 for(const s of sql.split(';'))if(s.trim())await db.query(s)
 async function server(mode){
  const app=createApp(store(db),{GAME_APPID:'wx-test',WX_PRIVATE_INGRESS:'1',RANK_MODE:mode})
  const srv=app.listen(0,'127.0.0.1')
  await once(srv,'listening')
  t.after(()=>srv.close())
  const identities=new Map()
  return async(action,params={},user='one',expected=200)=>{
   const res=await fetch('http://127.0.0.1:'+srv.address().port+'/api/game',{method:'POST',
    headers:{'Content-Type':'application/json','X-WX-APPID':'wx-test','X-WX-OPENID':user},
    body:JSON.stringify({action,expectedUser:identities.get(user),sandbox:mode!=='production',season:'v2.7',...params})})
   assert.equal(res.status,expected)
   const result=await res.json()
   if(action==='login'&&res.ok)identities.set(user,result.user)
   return result
  }
 }
 const api=await server('production'),sandbox=await server('test')
 const profile={name:'玩家🚀',avatar:'https://wx.qlogo.cn/avatar'}
 await api('login',{profile,OPENID:'two'},'',401)
 await api('login',{profile:{...profile,avatar:'http://example.net'}},'one',400)
 const ops=store(db)
 const settings={eco:{kill:15}}
 await ops.publish(0,0,settings,'test')
 await assert.rejects(ops.publish(0,0,{},'stale'))
 const first=await api('login',{profile})
 assert.deepEqual(first.tuning,settings)
 assert.deepEqual((await ops.current(1)).settings,{})
 await ops.publish(0,1,(await ops.current(0,0)).settings,'rollback')
 await api('result',{result:{zone:0,stage:0,gold:90,kills:8,seconds:30,waves:3,win:0}})
 const summary=await ops.summary(0,7)
 assert.equal(summary.active,1)
 assert.equal(+summary.results[0].gold,90)
 assert.equal(summary.history.length,2)
 assert.equal(first.revision,0)
 const other=await api('login',{profile,OPENID:'one'},'two')
 assert.notEqual(first.user,other.user)
 const save=points=>({revision:0,payload:JSON.stringify({stars:{},levels:{},points,cleared:0})})
 await api('save',{...save(99),expectedUser:first.user},'two',401)
 await api('list',{mode:'world',expectedUser:other.user},'one',401)
 await api('sync',{expectedUser:first.user},'two',401)
 const writes=await Promise.all([api('save',save(3)),api('save',save(4))])
 assert.equal(writes.filter(x=>x.conflict).length,1)
 const own=await api('login',{profile})
 assert.equal(own.revision,1)
 assert.equal((await api('save',{payload:own.payload,revision:0})).revision,1)
 assert.equal((await api('login',{profile},'two')).payload,null)
 assert.equal((await sandbox('login',{profile})).payload,null)
 await api('save',{revision:1,payload:'{}'},'one',400)
 await api('save',{...save(4),sandbox:true},'one',409)
 const score={stars:5,stages:2,waves:7,kills:50}
 await api('sync',{score:{...score,stars:999}},'one',400)
 await api('sync',{score},'one',409)
 function ranked(revision,stars,waves){
  return {revision,payload:JSON.stringify({stars,levels:{},points:0,cleared:0,
   rankings:{'v2.7':{stars}},endlessScores:{'v2.7':[{waves,kills:50}]}})}
 }
 await api('save',ranked(1,{'999-9':3},7),'one',400)
 await api('save',ranked(1,{'0-0':3,'0-1':2},7))
 await Promise.all([api('sync',{score}),api('sync',{score})])
 await api('save',ranked(2,{'0-0':1},9))
 await api('sync',{score:{...score,stars:1,stages:1,waves:9}})
 await api('save',ranked(0,{'0-0':3,'0-1':3},7),'two')
 await api('sync',{score:{...score,stars:6}},'two')
 const world=await api('list',{mode:'world'})
 assert.deepEqual(world,[{...profile,mine:false,value:6002},{...profile,mine:true,value:5002}])
 assert.deepEqual((await api('list',{mode:'endless'})).map(x=>x.value),[90000050,70000050])
 assert.deepEqual(await sandbox('list',{mode:'world'}),[])
 await api('list',{mode:'bad'},'one',400)

 // Exercise the actual client save adapter with a generated late-game mission.
 const {cloudSave}=await import('../../mini/wechat/cloudSave.js')
 const {loadProfile}=await import('../../mini/testing.js')
 const {fresh}=await import('../../mini/library.js')
 const {enter,settle}=await import('../../mini/campaign.js')
 const game=fresh()
 game.cleared=149
 enter(game,149)
 settle(game,{won:true,r:structuredClone(game.run),time:90})
 const {recordEndless}=await import('../../mini/endless.js')
 recordEndless(game,{r:{endless:true,mission:game.run.mission},time:300,clearedWaves:25,kills:555})
 const device=()=>{
  const saves=new Map()
  return {getStorageSync:k=>saves.get(k),setStorageSync:(k,v)=>saves.set(k,v)}
 }
 const call=data=>api(data.action,data,'three')
 const local=cloudSave(device(),await api('login',{profile},'three'),call)
 local.restore(assert.fail)
 local.queue(JSON.stringify(game))
 await local.flush()
 const login=await api('login',{profile},'three')
 const {online}=await import('../../mini/wechat/online.js')
 const wx={setUserCloudStorage:o=>o.success()}
 assert.equal(await online(wx,login,call,local).sync(game),true)
 const top=await api('list',{mode:'endless'},'three')
 assert.deepEqual(top[0],{...profile,mine:true,value:250000555})
 const next=device()
 cloudSave(next,login,call).restore(assert.fail)
 assert.deepEqual(loadProfile(next,fresh,login),JSON.parse(JSON.stringify(game)))
})
