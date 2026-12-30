// Local-only clients use testMode. WeChat receives its mode from the cloud.
export const testMode=false
export const normalKey='valley.native.v1'
export const saveKey=testMode?normalKey+'.test':normalKey
export const profileKey=account=>account?normalKey+(account.sandbox?'.test':'')+'.wx.'+account.user:saveKey
export function loadProfile(api,fresh,account){
 let p=fresh()
 try{
  const raw=api.getStorageSync(profileKey(account))||(!account&&testMode&&api.getStorageSync(normalKey))
  const saved=JSON.parse(raw||'null')
  if(saved?.stars&&saved.levels){delete saved._cloud;p=saved}
  else if(account&&raw)throw Error('Invalid player save')
 }catch(error){
  if(account)throw error
 }
 if(account?.sandbox??testMode){
  p.sandbox=true
  if(p.run)p.run.sandbox=true
 }else if(account){
  delete p.sandbox
  if(p.run)delete p.run.sandbox
 }
 return p
}

// Legacy saves index patrols, bearings and the initial infantry by army slot.
// Rebuild those indices together, before the campaign looks up unit definitions.
const retired=new Map([
 ['重型吊运直升机',310],['运输直升机',215],['战术运输机',300],['折跃运输机',370],['空中加油机',280],['预警机',315],
 ['侦察无人机',105],['电子战机',265],['侦察机',195],['通信中继机',210],
 ['医疗兵',90],['工兵',95],['救护兵',115],['维修兵',110],['战地消防组',75],['搜救组',85],['纳米医疗兵',170],
 ['抢修车',155],['轮式救护车',150],['消防车',145],['重型运输车',200],['救援直升机',225],['消防直升机',190],['维修蜂群',120]
])
export function migrateFleet(r){
 if(!r)return false
 let changed=false
 if(r.training)for(const name of Object.keys(r.training)){
  if(retired.has(name)){delete r.training[name];changed=true}
 }
 if(!r.army?.some(name=>retired.has(name)))return changed
 const army=[],flights={},bearings={}
 let refund=0
 for(const [i,name] of r.army.entries()){
  if(i===r.squadStart)r.squadStart=army.length
  if(retired.has(name)){
   refund+=retired.get(name)
   continue
  }
  const slot=army.push(name)-1
  if(r.flights?.[i])flights[slot]={...r.flights[i],slot}
  if(r.bearings?.[i]!=null)bearings[slot]=r.bearings[i]
 }
 r.army=army
 r.bearings=bearings
 if(Object.keys(flights).length)r.flights=flights
 else delete r.flights
 delete r.formation
 if(!r.sandbox)r.cash+=refund
 return true
}
