export function wasp(u,time,body,kit,rigid,group,pos,lod,kick,fallen){
 const p=time*5+u.phase
 const hull=group(body,0,fallen?49:(u.alt??0)+Math.sin(p)*4,0,0,u.pitch??-.1,u.bank||0)
 rigid('wasp'+lod,hull,()=>{
  const {ball,box,rod}=kit(hull)
  // Segmented armored insectoid fuselage + heavy thoracic cowling + plasma stinger
  ball(0x242836,-4,0,0,50,25,26)
  ball(0xe59021,13,2,0,28,26,30)
  box(0x475464,12,13,0,24,7,22,0,0,-.15)
  box(0x232d3d,25,3,0,11,11,22)
  for(let i=0;i<3;i++){
   box(0xffb637,-10-i*7,1,0,5,24-i*4,26-i*4)
   if(!u.distant)box(0x3b4757,-13-i*7,1,0,2,22-i*4,24-i*4)
  }
  rod(0x283242,[-22,0,0],[-44,-6,0],10,'cone')
  box(0x48dcff,-32,-3,0,10,4,5)
  for(const s of [-1,1]){
   box(0xff6945,29,4,s*6,4,7,7)
   box(0x4d5a6a,4,-3,s*14,18,7,6)
   if(!u.distant){
    rod(0x94adbe,[18,9,s*6],[30,23,s*12],2.5)
    rod(0x3b4858,[2,-6,s*9],[-10,-20,s*19],4.5)
    rod(0x637282,[-10,-20,s*19],[-21,-22,s*19],2.5)
   }
  }
 })
 const flap=Math.sin(time*41+u.phase)*.54
 for(const s of [-1,1]){
  const wing=group(hull,0,8,s*8,0,0,s*flap)
  const {box}=kit(wing)
  box(0x9ee2e9,-7,2,s*22,15,2,45,0,-s*.36)
  box(0xd48b28,1,3,s*21,4,3,48,0,-s*.36)
  if(!u.distant)box(0x5999b2,-16,0,s*15,11,2,33,0,-s*.73)
 }
 kit(hull).ball(0xffda50,26,-5,0,9,7+14*(u.charge||0),10)
 u.tip=pos.set(28,-5,0).applyMatrix4(hull).toArray(u.tipBuffer??=[])
}
