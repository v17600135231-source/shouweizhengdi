import {rows} from './rows.js'

export function snapshot(p,season){
 const values=Object.values(p.rankings?.[season]?.stars??{})
 const best=p.endlessScores?.[season]?.[0]
 return {stars:values.reduce((sum,n)=>sum+n,0),stages:values.length,waves:best?.waves??0,kills:best?.kills??0}
}
export function online(wx,session,call){
 const {sandbox,season,user}=session
 const profile={name:session.name,avatar:session.avatar}
 const key='valley_'+(sandbox?'test_':'live_')+season.replace('.','_')
 let pending=Promise.resolve(),synced,friendScore=0
 function sync(p){
  const score=snapshot(p,season)
  const signature=JSON.stringify(score)
  // Serialize writes so two close settlements cannot roll the friend score back.
  pending=pending.then(async()=>{
   if(synced===signature)return true
   const result=await call({action:'sync',profile,score,season,sandbox})
   if(result.world>friendScore){
    await new Promise((resolve,reject)=>{
     const timer=setTimeout(reject,10000)
     wx.setUserCloudStorage({KVDataList:[{key,value:String(result.world)}],
      success(){clearTimeout(timer);resolve()},fail(e){clearTimeout(timer);reject(e)}})
    })
    friendScore=result.world
   }
   synced=signature
   return true
  }).catch(()=>false)
  return pending
 }
 let mode,page,records,message,context,paint,generation=0,timer,notify
 function close(){
  generation++
  clearInterval(timer);timer=null
  if(context){
   context.postMessage({type:'close'})
   context.canvas.width=context.canvas.height=1
  }
  context=paint=records=notify=null
 }
 async function open(next,p,refresh){
  close()
  const id=generation
  mode=next;page=0;notify=refresh
  records=[];message='正在同步战绩…';refresh()
  const ok=await sync(p)
  if(id!==generation)return
  try{
   if(mode==='friends'){
    context=wx.getOpenDataContext()
    context.canvas.width=1360;context.canvas.height=604
    context.postMessage({type:'friends',key})
    // The isolated context cannot signal the main context when avatars arrive.
    timer=setInterval(refresh,250)
   }else{
    message='正在读取排名…';refresh()
    const list=await call({action:'list',season,sandbox,mode})
    if(id!==generation)return
    records=list
   }
   message=ok?'':'成绩同步失败，可刷新重试'
  }catch{
   if(id!==generation)return
   context=null;message='榜单加载失败，请刷新重试'
  }
  refresh()
 }
 function turn(step){
  if(context)context.postMessage({type:'turn',step})
  else{
   const n=Math.max(1,Math.ceil(records.length/5))
   page=(page+step+n)%n
  }
  notify()
 }
 function draw(c,W,{topWidth,text,rect,grad,hit,back,p,refresh}){
  const center=W/2,left=center-340
  function button(label,x,y,w,fn,active=false){
   if(active){
    rect(x-w/2,y-18,w,36,'#204758',6)
    rect(x-w/2+14,y+16,w-28,2,'#6bead9',0)
   }
   text(label,x,y,15,active?'#81f6df':'#d8edf5','center',active)
   hit(x-w/2,y-22,w,44,fn)
  }
  button('‹ 返回',51,28,90,back)
  text('作战排行榜',116,28,19,'#fff','left',true)
  text((sandbox?'测试区  ·  ':'')+season,topWidth-105,28,13,'#f6cb81','right')
  button('刷新',topWidth-52,28,84,()=>open(mode,p,refresh))
  for(const [i,k] of ['friends','world','endless'].entries()){
   button(['好友排行','世界排行','无尽排行'][i],center+148*(i-1),72,132,()=>open(k,p,refresh),mode===k)
  }
  rect(left-10,100,700,314,grad(100,314,'#122b3e','#0a1c2c'),10)
  c.save();c.translate(left,106)
  if(context)c.drawImage(context.canvas,0,0,680,302)
  else{
   const id=generation
   paint??=rows(c,()=>wx.createImage(),()=>{if(generation===id)refresh()})
   paint(records,page,mode==='endless',records.length?'':message)
  }
  c.restore()
  const label=(context||records.length)&&message?message:Array.from(profile.name).slice(0,9).join('')
  if(topWidth>650)text(label,topWidth/2,28,12,message?'#ffbb91':'#a7c8db')
  button('‹ 上页',left+63,389,100,()=>turn(-1))
  button('下页 ›',left+617,389,100,()=>turn(1))
 }
 return {user,sandbox,season,sync,open,close,draw,get mode(){return mode}}
}
