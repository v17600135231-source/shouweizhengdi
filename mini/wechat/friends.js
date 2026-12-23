import {rows} from './rows.js'
export function friends(wx){
 const canvas=wx.getSharedCanvas(),c=canvas.getContext('2d')
 let token=0,list=[],page=0,message='',paint
 function draw(){
  c.setTransform(canvas.width/680,0,0,canvas.height/302,0,0)
  paint(list,page,false,message)
 }
 wx.onMessage(m=>{
  if(m.type==='close'){token++;list=[];paint=null;return}
  if(m.type==='turn'&&paint){
   const n=Math.max(1,Math.ceil(list.length/5))
   page=(page+m.step+n)%n;draw();return
  }
  if(m.type!=='friends')return
  const id=++token
  paint=rows(c,()=>wx.createImage(),()=>{if(id===token)draw()})
  list=[];page=0;message='正在读取同玩好友…';draw()
  if(!wx.getFriendCloudStorage){message='当前微信版本不支持好友榜';draw();return}
  wx.getFriendCloudStorage({keyList:[m.key],success({data}){
   if(id!==token)return
   for(const user of data||[]){
    const value=Number(user.KVDataList?.find(k=>k.key===m.key)?.value)
    if(Number.isSafeInteger(value)&&value>0&&value<=2250750)
     list.push({name:user.nickname,avatar:user.avatarUrl,value})
   }
   list.sort((a,b)=>b.value-a.value)
   message=list.length?'':'暂时没有同玩好友成绩';draw()
  },fail(){if(id===token){message='好友榜读取失败，请点击刷新';draw()}}})
 })
}
