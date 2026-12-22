export function tesseract(u,time,body,kit,rigid,group,pos,lod,kick,fallen){
 const core=group(body,0,fallen?49:u.alt,0,time*.63,.36,.64)
 kit(core).box(0x101426,0,0,0,48,48,48)
 for(const s of [-1,1]){
  const ring=group(core,0,0,0,time*s,.4*s+(u.charge||0)*s*.8,.33)
  rigid(s===1?'foldOuter':'foldInner',ring,()=>{
   const {box}=kit(ring),r=s===1?43:31,color=s===1?0x48dcff:0xab78ff
   for(const a of [-r,r])for(const b of [-r,r]){
    box(color,0,a,b,r*2,3,3)
    box(color,a,0,b,3,r*2,3)
    box(color,a,b,0,3,3,r*2)
   }
  })
 }
 kit(core).box(0x48dcff,0,0,0,50,3+(u.charge||0)*12,50)
 u.tip=pos.set(0,0,0).applyMatrix4(core).toArray(u.tipBuffer??=[])
}
