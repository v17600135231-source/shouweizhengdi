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
