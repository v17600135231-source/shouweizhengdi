export function cluster(u,time,body,kit,rigid,group,pos,lod,kick,fallen){
 const root=group(body,0,fallen?49:u.alt,0,time,0,.48)
 kit(root).ball(0xff6945,0,0,0,31,31,31)
 const r=43-(u.charge||0)*18+kick*12
 const key=u.distant?'clusterFar':'cluster'
 for(let i=0;i<8;i++){
  const s=i%2?1:-1,t=i*Math.PI/4+s*time
  const cube=group(root,r*Math.cos(t),s*22,r*Math.sin(t),t,time*s,.65)
  rigid(key,cube,()=>{
   const {box}=kit(cube)
   box(0x394158,0,0,0,22,22,22)
   box(0xff6945,0,0,0,24,5,24)
   if(!u.distant)box(0xa8bcd0,0,11,0,16,3,16)
  })
 }
 u.tip=pos.set(0,0,0).applyMatrix4(root).toArray(u.tipBuffer??=[])
}
