export function wasp(u,time,body,kit,rigid,group,pos,lod,kick,fallen){
 const p=time*5+u.phase
 const hull=group(body,0,fallen?49:(u.alt??0)+Math.sin(p)*4,0,0,u.pitch??-.1,u.bank||0)
 rigid('wasp'+lod,hull,()=>{
  const {ball,box,rod}=kit(hull)
  ball(0x282432,-3,0,0,48,25,25)
  ball(0xe59021,12,1,0,26,26,29)
  box(0x2a3546,23,3,0,9,10,20)
  for(let i=0;i<3;i++)box(0xffb637,-10-i*7,1,0,4,23-i*4,25-i*4)
  rod(0x22222a,[-21,0,0],[-40,-5,0],9,'cone')
  for(const s of [-1,1]){
   box(0xff6945,27,4,s*5,3,6,6)
   if(!u.distant){
    rod(0x94adbe,[17,8,s*6],[28,21,s*11],2)
    rod(0x394455,[1,-5,s*8],[-9,-19,s*18],4)
    rod(0x394455,[-9,-19,s*18],[-19,-21,s*18],2)
   }
  }
 })
 const flap=Math.sin(time*41+u.phase)*.54
 for(const s of [-1,1]){
  const wing=group(hull,0,8,s*8,0,0,s*flap)
  const {box}=kit(wing)
  box(0x9ee2e9,-7,2,s*21,14,2,43,0,-s*.36)
  box(0xd08726,1,3,s*20,3,3,46,0,-s*.36)
  if(!u.distant)box(0x5999b2,-15,0,s*14,10,2,31,0,-s*.73)
 }
 kit(hull).ball(0xffda50,25,-5,0,8,7+14*(u.charge||0),9)
 u.tip=pos.set(27,-5,0).applyMatrix4(hull).toArray(u.tipBuffer??=[])
}
