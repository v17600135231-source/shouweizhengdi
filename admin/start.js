import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {database} from '../server/database.js'
import {operations} from '../server/ops.js'
import {definitions,limits,validatePatch} from '../mini/tuning.js'

const demo=process.argv.includes('--demo'),port=Number(process.env.ADMIN_PORT||4938)
const token=randomBytes(32).toString('hex'),host='127.0.0.1:'+port
function sample(){
 const versions=[{version:0,settings:{}}]
 return {
  async current(_,v){return versions[v??versions.length-1]},
  async publish(_,base,settings,note){
   if(base!==versions.length-1)throw Error('版本已变化')
   versions.push({version:base+1,settings,note,stamp:new Date().toLocaleString()})
   return base+1
  },
  async summary(_,days){
   const daily=Array.from({length:days},(_,i)=>({date:new Date(Date.now()-(days-i-1)*86400000).toISOString().slice(0,10),users:140+i*5+Math.round(43*Math.sin(i*2)),logins:400+i*8}))
   return {history:versions.slice(1).reverse(),total:3218,active:days===1?140:1286,daily,
    results:Array.from({length:10},(_,i)=>({zone:Math.floor(i/5),stage:i%5,games:days*(95-i*6),wins:days*(80-i*7),gold:days*(95-i*6)*1582,kills:days*4620,seconds:days*24650,waves:days*600}))}
  }}
}
const backends=demo?[sample(),sample()]:Array(2).fill(operations(database(process.env)))
const files={'/':'index.html','/ui.js':'ui.js','/style.css':'style.css','/logo.png':'../assets/brand/logo-144.png'}
createServer(async(req,res)=>{
 function send(status,body){res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(body))}
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; style-src 'self' 'unsafe-inline'")
 if(req.headers.host!==host)return send(403,{})
 try{
  if(req.method==='GET'&&Object.hasOwn(files,req.url)){
   const file=files[req.url]
   res.setHeader('Content-Type',({'html':'text/html;charset=utf-8',js:'text/javascript',css:'text/css',png:'image/png'})[file.split('.').pop()])
   return res.end(await readFile(new URL(file,import.meta.url)))
  }
  if(req.method!=='POST'||req.url!=='/ops'||req.headers.authorization!=='Bearer '+token||req.headers.origin!=='http://'+host)return send(403,{})
  let raw=''
  req.setEncoding('utf8')
  for await(const chunk of req){raw+=chunk;if(raw.length>60000)throw Error('配置超长')}
  const {action,scope,days,base,note,settings,target}=JSON.parse(raw)
  if(![0,1].includes(scope)||![1,7,30].includes(days))throw Error('范围无效')
  const ops=backends[scope]
  if(action==='read'){
   const current=await ops.current(scope)
   return send(200,{demo,rows:definitions(),limits,...current,...await ops.summary(scope,days)})
  }
  if(!['publish','rollback'].includes(action)||!Number.isInteger(base)||typeof note!=='string'||!note.trim()||note.length>120)throw Error('请填写变更说明')
  if(action==='rollback'&&(!Number.isInteger(target)||target<0||target>=base))throw Error('回滚目标无效')
  const next=action==='rollback'?(await ops.current(scope,target)).settings:settings
  validatePatch(next)
  return send(200,{version:await ops.publish(scope,base,next,note.trim())})
 }catch(e){send(400,{error:e.code?'数据库操作失败，请检查连接或刷新版本':e.message})}
}).listen(port,'127.0.0.1',()=>console.log('http://'+host+'/#'+token))
