export function shuttle(u,time,body,kit,rigid,group,pos,lod,kick,fallen){
 const charge=u.charge||0
 const hull=group(body,-kick*6,fallen?49:u.alt??0,0,0,u.pitch||0,u.bank||0)
 const {ball,rod}=kit(hull)
 ball(0x48dcff,8,0,0,28+24*charge,24+22*charge,24+22*charge)
 rod(0x48dcff,[-22,0,0],[-77,0,0],13,'cone')
 for(let i=0;i<3;i++){
  const rotor=group(hull,0,0,0,0,0,time*1.2+u.phase+i*2*Math.PI/3)
  const blade=group(rotor,-charge*10,21+charge*16,0,0,charge*.16)
  rigid('shuttle'+lod,blade,()=>{
   const {box,rod}=kit(blade)
   rod(0x392f57,[-46,-8,0],[12,4,0],24)
   rod(0xb9c4e1,[8,4,0],[68,-5,0],25,'cone')
   box(0x7661be,-17,14,0,60,6,16,0,0,.21)
   box(0x48dcff,-17,17,0,49,2,5,0,0,.21)
   if(!u.distant)for(const s of [-1,1]){
    box(0x17172c,-3,3,s*11,30,6,4,0,0,.2)
    box(0x48dcff,-3,3,s*13,23,2,2,0,0,.2)
   }
  })
 }
 u.tip=pos.set(23,0,0).applyMatrix4(hull).toArray(u.tipBuffer??=[])
}
