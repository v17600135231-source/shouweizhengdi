export function foundry(u,time,body,kit,rigid,group,pos,lod,kick){
 const stage=u.stage||0,charge=u.charge||0
 const drop=stage===1?u.detach??1:0
 const peel=stage===2?u.detach??1:0
 const hull=group(body,0,45+Math.sin(u.phase)*u.gait*2,0)
 const turret=group(hull,11,48,0)
 rigid('foundry'+lod,hull,()=>{
  const {box,axle,rod}=kit(hull)
  box(0x202532,0,0,0,158,43,96)
  box(0x742f30,-7,24,0,140,23,86)
  for(const s of [-1,1]){
   box(0x181d28,0,-20,s*51,169,45,28)
   box(0x5c626b,0,5,s*51,171,12,33)
   box(0xb63221,65,16,s*46,45,22,29,0,0,-.22)
   box(0xff6945,86,15,s*46,4,6,19)
   if(!u.distant)for(let j=-2;j<=2;j++){
    axle(0x424350,j*32,-19,s*66,28,5)
    if(!u.medium)axle(0xc55b2a,j*32,-19,s*69,12,4)
   }
   if(!u.distant)for(let j=0;j<5;j++)box(0xe5a635,73-j*11,12,53*s,5,2,23,0,.42)
   rod(0x363e4b,[-56,31,21*s],[-69,76,21*s],13)
  }
  box(0x161a24,80,-2,0,9,38,64)
  for(let i=-2;i<=2;i+=u.distant?2:1)box(0xfd8138,85,i*7,0,4,3,51)
  const gun=kit(turret)
  gun.box(0x343b49,0,0,0,77,33,64)
  gun.box(0xb24027,0,17,0,59,9,57)
  for(const z of [-16,16]){
   gun.rod(0x171c25,[24,0,z],[81,0,z],16)
   gun.box(0x636371,82,0,z,25,22,21)
   gun.box(0xff6945,95,0,z,2,10,10)
  }
 })
 for(const s of [-1,1]){
  if(stage<1||drop<1&&stage===1){
   const pod=group(hull,-22,36+Math.sin(time*2)*3-90*drop*drop,s*(64+drop*36),0,0,s*drop*1.7)
   rigid(u.distant?'factoryPodFar':'factoryPod',pod,()=>{
    const {box}=kit(pod)
    box(0x913327,0,0,0,85,46,33)
    box(0x262b35,0,24,0,79,6,29)
    for(let i=-2;i<=2;i+=u.distant?2:1){
     box(0xffb03b,15*i,28,0,7,3,23)
     if(!u.distant)for(const z of [-17,17])box(0x242937,15*i,0,z,7,32,3)
    }
   })
  }
  if(stage<2||peel<1)kit(hull).box(0xaaa8a3,7,72+peel*22-100*peel*peel,s*(15+peel*82),54,8,26,s*peel*2,0,s*.24)
  if(charge||kick)kit(turret).ball(0xff6945,98,0,s*16,10+kick*28,charge*17+7,charge*17+7)
 }
 kit(hull).ball(stage===2?0xff6945:0x48dcff,7,70,0,30,stage===2?35:12,29)
 u.tip=pos.set(95,0,0).applyMatrix4(turret).toArray(u.tipBuffer??=[])
}
