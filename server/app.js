import Koa from 'koa'
import {createHash} from 'node:crypto'

const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)
const bounded=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
function savedScore(p,season){
 const stars=p?.rankings?.[season]?.stars??{}
 const rows=p?.endlessScores?.[season]??[]
 let best=null
 for(const row of rows){
  if(!best||row.waves>best.waves||row.waves===best.waves&&row.kills>best.kills)best=row
 }
 const scores=Object.values(stars)
 return {stars:scores.reduce((total,n)=>total+n,0),stages:scores.length,
  waves:best?.waves??0,kills:best?.kills??0}
}
function validSave(raw,sandbox,season){
 if(typeof raw!=='string'||!raw.startsWith('{')||Buffer.byteLength(raw)>384*1024)return false
 let p
 try{
  p=JSON.parse(raw,(key,value)=>{
   if(['__proto__','prototype','constructor','_cloud'].includes(key))throw Error('reserved field')
   return value
  })
 }catch{return false}
 if(!object(p)||!object(p.stars)||!object(p.levels)||!bounded(p.cleared,150)||
  !Number.isFinite(p.points)||p.points<0||(!sandbox&&(p.sandbox||p.run?.sandbox)))return false
 if(!Object.entries(p.stars).every(([key,value])=>
  /^(?:0|[1-9]\d?|1[0-4]\d)-[0-4]$/.test(key)&&bounded(value,3)))return false
 if(p.run!=null&&(!object(p.run)||!Array.isArray(p.run.land)||!Array.isArray(p.run.army)||
  !bounded(p.run.zone,149)||!bounded(p.run.stage,4)||p.run.land.length!==36||
  !object(p.run.levels)||!p.run.army.every(name=>typeof name==='string'&&name.length>0)||
  !p.run.land.every(site=>site===null||object(site)&&typeof site.name==='string')))return false
 const stars=p.rankings?.[season]?.stars
 if(stars!==undefined&&(!object(stars)||!Object.entries(stars).every(([key,value])=>
  /^(?:0|[1-9]\d?|1[0-4]\d)-[0-4]$/.test(key)&&bounded(value,3)&&value>0&&value<=p.stars[key])))return false
 const records=p.endlessScores?.[season]
 if(records!==undefined&&(!Array.isArray(records)||records.length>50||
  !records.every(row=>bounded(row?.waves,99999)&&bounded(row?.kills,9999999))))return false
 return true
}
async function json(ctx){
 ctx.assert(ctx.is('application/json'),415)
 const chunks=[]
 let size=0
 for await(const chunk of ctx.req){
  size+=chunk.length
  ctx.assert(size<=800*1024,413)
  chunks.push(chunk)
 }
 let data
 try{data=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{ctx.throw(400)}
 ctx.assert(object(data),400)
 return data
}
export function createApp(repo,env){
 const sandbox=env.RANK_MODE!=='production',season=env.RANK_SEASON||'v2.7'
 if(env.RANK_MODE&&!['production','test'].includes(env.RANK_MODE))throw Error('Invalid RANK_MODE')
 if(!/^v\d{1,6}\.\d{1,6}$/.test(season))throw Error('Invalid RANK_SEASON')
 if(!env.GAME_APPID||env.WX_PRIVATE_INGRESS!=='1')throw Error('Configure GAME_APPID and private WeChat ingress first')
 const app=new Koa()
 app.use(async ctx=>{
  ctx.set('Cache-Control','no-store')
  try{
   if(ctx.path==='/health'&&ctx.method==='GET'){ctx.body={ok:true};return}
   ctx.assert(ctx.path==='/api/game'&&ctx.method==='POST',404)
   // Only trusted Cloud Hosting ingress may set these headers. Never accept identity in JSON.
   const id=ctx.get('x-wx-openid'),appId=ctx.get('x-wx-appid')
   ctx.assert(appId===env.GAME_APPID&&/^[A-Za-z0-9_-]{1,128}$/.test(id),401)
   const user=createHash('sha256').update(appId+'/'+id).digest('hex').slice(0,24)
   const scope=[Number(sandbox),user]
   const data=await json(ctx)
   if(data.action==='login'){
    const {name,avatar}=data.profile??{}
    ctx.assert(typeof name==='string'&&typeof avatar==='string'&&avatar.length<=1024&&
     /^https:\/\/(?:[\w-]+\.)*qlogo\.cn\//i.test(avatar),400)
    const clean=Array.from(name.replace(/[\x00-\x1f\u202a-\u202e\u2066-\u2069]/g,'').trim()).slice(0,24).join('')
    ctx.assert(clean,400)
    const profile={name:clean,avatar}
    const [player,config]=await Promise.all([repo.login(scope,profile),repo.current(scope[0])])
    await repo.loginMetrics(scope).catch(()=>console.warn('login metrics unavailable'))
    ctx.body={user,season,sandbox,...profile,...player,tuning:config.settings,configVersion:config.version}
    return
   }
   // Reject queued requests from another login. Only the gateway identifies the player.
   ctx.assert(data.expectedUser===user,401)
   ctx.assert(data.sandbox===sandbox&&data.season===season,409)
   if(data.action==='result'){
    const r=data.result
    ctx.assert(object(r)&&(bounded(r.zone,149)||r.zone===-1)&&bounded(r.stage,4)&&bounded(r.win,1)&&
     bounded(r.seconds,604800)&&bounded(r.gold,1000000000)&&bounded(r.kills,9999999)&&bounded(r.waves,99999),400)
    await repo.report(scope[0],r)
    ctx.body={ok:true}
   }else if(data.action==='save'){
    ctx.assert(bounded(data.revision,4294967294)&&validSave(data.payload,sandbox,season),400)
    ctx.body=await repo.save(scope,data.revision,data.payload)
   }else if(data.action==='list'){
    ctx.assert(['world','endless'].includes(data.mode),400)
    ctx.body=await repo.list(scope,season,data.mode)
   }else if(data.action==='sync'){
    const {stars,stages,waves,kills}=data.score??{}
    ctx.assert(bounded(stages,750)&&bounded(stars,2250)&&stars>=stages&&stars<=stages*3&&
     bounded(waves,99999)&&bounded(kills,9999999),400)
    const saved=await repo.read(scope)
    ctx.assert(saved,401)
    const actual=savedScore(JSON.parse(saved.payload),season)
    ctx.assert(actual.stars===stars&&actual.stages===stages&&actual.waves===waves&&actual.kills===kills,409)
    ctx.body=await repo.sync(scope,season,{world:stars*1000+stages,endless:waves*10000000+kills})
   }else ctx.throw(400)
  }catch(error){
   ctx.status=error.status||500
   ctx.body={error:ctx.status>=500?'service_unavailable':'request_rejected'}
   if(ctx.status>=500)console.error('game request failed',error.code||'internal')
  }
 })
 return app
}
