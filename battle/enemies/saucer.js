export function saucer(u,time,body,kit,rigid,group,pos,lod,kick,fallen){
 const disc=group(body,0,fallen?49:u.alt,0,time*.8,0,u.bank||0)
 rigid('saucer'+lod,disc,()=>{
  const {ball,tube,box}=kit(disc)
  ball(0x442f70,0,0,0,132,27,132)
  tube(0x171b35,0,0,0,119,12,119)
  ball(0x66e6eb,0,12,0,57,42,57)
  tube(0xb3b7dd,0,10,0,84,6,84)
  for(let i=0;i<10;i++){
   const a=i*Math.PI/5
   box(0x48dcff,61*Math.sin(a),0,61*Math.cos(a),15,4,8,0,a)
  }
 })
 kit(disc).ball(0x48dcff,0,-14,0,22,14+24*(u.charge||0),22)
 u.tip=pos.set(0,-24,0).applyMatrix4(disc).toArray(u.tipBuffer??=[])
}
