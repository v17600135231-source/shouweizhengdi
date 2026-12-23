// Switch off before publishing. The normal campaign save is never written in test mode.
export const testMode=true
export const normalKey='valley.native.v1'
export const saveKey=testMode?normalKey+'.test':normalKey
export function loadProfile(api,fresh){
 let p=fresh()
 try{
  const raw=api.getStorageSync(saveKey)||(testMode&&api.getStorageSync(normalKey))
  const saved=JSON.parse(raw||'null')
  if(saved?.stars&&saved.levels)p=saved
 }catch{}
 if(testMode){
  p.sandbox=true
  if(p.run)p.run.sandbox=true
 }
 return p
}

// Legacy saves index patrols, bearings and the initial infantry by army slot.
// Rebuild those indices together, before the campaign looks up unit definitions.
const retired=new Map([['重型吊运直升机',310],['运输直升机',215],['战术运输机',300],['折跃运输机',370],['空中加油机',280],['预警机',315]])
export function migrateFleet(r){
 if(!r?.army?.some(name=>retired.has(name)))return false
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
