import {online} from './online.js'
import {seasonFor,seasonId} from '../../battle/season.js'

// The native hit area exactly matches the small Canvas button inside the home HUD.
export function authenticate(wx,done,refresh,env){
 let button,style,busy=false,complete=false,cloudReady=false
 const state={status:'正在检查授权…',ready:false,place,hide}
 function remove(){button?.destroy();button=null}
 function hide(){style=null;remove()}
 function place(bounds){
  remove()
  style=bounds
  mount()
 }
 function mount(){
  if(!style||!state.ready||complete)return
  const target=button=wx.createUserInfoButton({type:'text',text:'微信登录',lang:'zh_CN',withCredentials:false,
   style:{...style,lineHeight:style.height,backgroundColor:'#00000000',color:'#00000000'}})
  target.onTap(({userInfo})=>{
   if(target!==button||busy||complete)return
   if(!userInfo)return retry('未授权，请重新点击微信登录')
   login(userInfo)
  })
 }
 function show(status,ready=false){
  remove()
  state.status=status
  state.ready=ready
  mount()
  refresh()
 }
 function retry(reason){
  if(complete)return
  busy=false;show(reason,true)
 }
 function call(data){
  return new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error('云服务超时')),15000)
   wx.cloud.callFunction({name:'valleyRank',data}).then(r=>{
    clearTimeout(timer);resolve(r.result)
   },e=>{clearTimeout(timer);reject(e)})
  })
 }
 async function login(info){
  if(busy||complete)return
  busy=true;show('正在验证微信身份…')
  try{
   if(!info?.nickName||!info.avatarUrl)return retry('未获得有效头像昵称，请检查授权')
   const {code}=await new Promise((success,fail)=>wx.login({timeout:10000,success,fail}))
   if(!code)throw Error('login')
   if(!cloudReady){
    wx.cloud.init(env?{env}:{})
    cloudReady=true
   }
   const profile={name:info.nickName,avatar:info.avatarUrl}
   const session=await call({action:'login',profile})
   if(!session?.user||typeof session.sandbox!=='boolean')throw Error('session')
   if(session.season!==seasonId(seasonFor(wx)))return retry('赛季版本不匹配，请更新游戏后重试')
   complete=true
   hide()
   done(online(wx,session,call))
  }catch(e){
   console.warn('微信登录失败',e?.errCode??'')
   retry('微信登录失败，请检查网络或云服务后重试')
  }
 }
 if(!wx.createUserInfoButton||!wx.cloud){
  state.unavailable=true
  state.status='当前微信版本不支持登录'
  return state
 }
 wx.getSetting({success({authSetting}){
  if(!authSetting?.['scope.userInfo'])return show('',true)
  wx.getUserInfo({lang:'zh_CN',withCredentials:false,success:r=>login(r.userInfo),fail:()=>retry('请再次授权')})
 },fail:()=>retry('请检查微信授权设置')})
 return state
}
