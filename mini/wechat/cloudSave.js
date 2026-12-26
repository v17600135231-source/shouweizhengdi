import {profileKey} from '../testing.js'

// The game snapshot and the revision it was based on share one local write.
// Only keep a second snapshot while newer edits overlap an unconfirmed request.
export function cloudSave(wx,session,call){
 const {season,sandbox}=session
 const key=profileKey(session)
 let revision=session.revision,ack=session.payload,latest=ack
 let timer,sending,unconfirmed,blocked=false,notify,failed=false,urgent=false
 function persist(){
  const dirty=latest!==ack||!!unconfirmed
  const prior=unconfirmed&&unconfirmed!==latest?',"prior":'+unconfirmed:''
  wx.setStorageSync(key,'{"_cloud":{"revision":'+revision+',"dirty":'+dirty+prior+'},'+latest.slice(1))
 }
 function restore(report){
  notify=report
  if(ack){
   const cloud=JSON.parse(ack)
   if(!ack.startsWith('{')||!cloud?.stars||!cloud.levels||'_cloud' in cloud)throw Error('Invalid cloud save')
  }
  const raw=wx.getStorageSync(key)
  let local
  try{local=JSON.parse(raw||'null')}catch{}
  const meta=local?._cloud
  if(local?.stars&&local.levels){
   delete local._cloud
   const data=JSON.stringify(local)
   const recovered=meta?.prior&&meta.revision+1===revision&&JSON.stringify(meta.prior)===ack
   if(!ack||(meta?.dirty&&(meta.revision===revision||recovered))){
    latest=data
    if(latest!==ack)queue(latest)
    else persist()
    return
   }
   if(data!==ack&&(!meta||meta.dirty)){
    wx.setStorageSync(key+'.conflict',raw)
    notify('已载入云端进度，本机不同进度已备份')
   }
  }
  else if(raw&&ack){
   wx.setStorageSync(key+'.conflict',raw)
   notify('已备份异常本机存档并恢复云端进度')
  }
  if(ack)persist()
 }
 function schedule(){
  clearTimeout(timer)
  if(!blocked&&!sending&&(unconfirmed||latest!==ack))timer=setTimeout(flush,900)
 }
 function queue(payload){
  latest=payload
  persist()
  schedule()
 }
 async function send(){
  do{
   // Retry the identical payload after an ambiguous timeout. MySQL can recognize
   // its own committed bytes without relaxing the revision check for new edits.
   const retry=!!unconfirmed
   const payload=unconfirmed??latest
   unconfirmed=payload
   try{
    const result=await call({action:'save',expectedUser:session.user,season,sandbox,revision,payload})
    if(result.conflict){
     blocked=true;unconfirmed=null
     try{persist()}catch{}
     notify('其他设备已更新进度，本机已保存，请重新登录')
     return
    }
    if(!Number.isSafeInteger(result.revision)||result.revision<=revision)throw Error('revision')
    revision=result.revision;ack=payload;unconfirmed=null
    failed=false
   }catch(error){
    if(error?.status>=400&&error.status<500){
     unconfirmed=null
     try{persist()}catch{}
    }
    if(error?.status===401){
     blocked=true
     notify('微信身份已变化，已暂停云同步，请重新登录')
    }else if(!failed)notify('云存档暂未同步，已保存在本机')
    failed=true
    return
   }
   try{persist()}catch{notify('云端已保存，本机写入失败，请检查空间')}
   if(!urgent&&!retry)break
  }while(latest!==ack)
 }
 function flush(){
  clearTimeout(timer)
  if(sending){urgent=true;return sending}
  if(blocked||!latest||(!unconfirmed&&latest===ack))return
  urgent=false
  const atStart=latest
  sending=send().finally(()=>{
   sending=null
   // An edit made during a failed request had no opportunity to arm its own timer.
   if(!failed||latest!==atStart)schedule()
  })
  return sending
 }
 return {queue,flush,restore,get current(){return !blocked&&!unconfirmed&&latest===ack}}
}
