const {createHash}=require('node:crypto')
const {profile,merge}=require('./scores')
exports.handle=async (cloud,env,event)=>{
 const {OPENID,APPID}=cloud.getWXContext()
 if(!OPENID||!APPID||APPID!==env.GAME_APPID)throw Error('身份或应用未验证')
 const user=createHash('sha256').update(APPID+'/'+OPENID).digest('hex').slice(0,24)
 const sandbox=env.RANK_MODE!=='production'
 const season=env.RANK_SEASON||'v2.7'
 const scope=(sandbox?'test_':'live_')+season
 const key=scope.replace('.','_')+'_'+user
 const table='valley_rank'
 if(event.action==='login')return {user,sandbox,season,...profile(event.profile)}
 if(event.season!==season||event.sandbox!==sandbox)throw Error('榜单版本不一致')
 const db=cloud.database()
 if(event.action==='sync'){
  const identity=profile(event.profile)
  return db.runTransaction(async tx=>{
   const doc=tx.collection(table).doc(key)
   let old
   try{old=(await doc.get()).data}catch(e){
    if(!/document (?:does not exist|not exists?|not found)/i.test(e.errMsg||e.message))throw e
   }
   const score=merge(old,event.score)
   if(score.world||score.endless)await doc.set({data:{scope,...identity,...score}})
   return score
  })
 }
 if(event.action!=='list'||!['world','endless'].includes(event.mode))throw Error('榜单无效')
 const mode=event.mode
 const {data}=await db.collection(table).where({scope,[mode]:db.command.gt(0)})
  .orderBy(mode,'desc').orderBy('_id','asc').limit(100).get()
 return data.map(r=>({name:r.name,avatar:r.avatar,mine:r._id===key,value:r[mode]}))
}
