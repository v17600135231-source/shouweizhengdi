export function foundry(u,time,body,kit,rigid,group,pos,lod,kick){
 const stage=u.stage||0,charge=u.charge||0
 const drop=stage===1?u.detach??1:0
 const peel=stage===2?u.detach??1:0
 const hull=group(body,0,46+Math.sin(u.phase)*u.gait*2,0)
 const turret=group(hull,10,54,0)
 rigid('foundry'+lod,hull,()=>{
  const {box,axle,rod,plate}=kit(hull)
  // Layered heavy dreadnought chassis + sloped armor glacis & rear bustle
  box(0x1b212d,0,0,0,164,44,96)
  box(0x3a4352,6,18,0,152,20,90)
  box(0x7c2b29,-8,29,0,136,18,84)
  box(0x28303e,-48,40,0,58,20,76)
  // Sloped siege prow & heavy dozer ram teeth
  box(0x475262,84,-3,0,22,34,74,0,0,-.34)
  box(0x161b24,91,-14,0,16,18,84,0,0,-.22)
  box(0x9b2d23,82,11,0,18,14,68,0,0,-.42)
  for(let i=-2;i<=2;i+=u.distant?2:1){
   box(0x737e8c,99,-21,i*16,14,10,7,0,0,-.38)
   box(0xfd8138,89,i*5.5+4,0,4,3,52)
  }
  // Armored command viewport & glowing crimson visor slit
  box(0x141923,46,36,0,28,14,56)
  box(0xff5a36,61,36,0,4,5,44)
  // Twin armored track sponsons, mudguards, reactive bricks, road wheels & rear exhaust stacks
  for(const s of [-1,1]){
   box(0x161b26,0,-21,s*53,176,46,30)
   box(0x525d6d,0,6,s*53,180,12,35)
   box(0x2d3645,0,13,s*53,164,6,30)
   // Front sloped armored fender & spotlight
   box(0xb63221,70,15,s*49,44,24,31,0,0,-.28)
   box(0x6b7684,84,18,s*49,14,12,27,0,0,-.28)
   box(0xff7844,91,15,s*49,5,6,18)
   // Side reactive armor bricks & diagonal hazard trim
   if(!u.distant){
    for(let j=-2;j<=2;j++){
     axle(0x4a5260,j*33,-20,s*69,30,6)
     if(!u.medium)axle(0xc85d2a,j*33,-20,s*72,13,5)
     box(0x667282,j*28,22,s*46,20,10,6,s*.22)
    }
    for(let j=0;j<5;j++)box(0xe8aa38,72-j*11,13,s*55,5,2,24,0,.42)
   }
   // Rear heavy exhaust smokestacks with glowing magma exhaust vents
   rod(0x2f3846,[-56,34,s*25],[-72,86,s*28],14)
   rod(0x586474,[-66,68,s*27],[-74,90,s*29],17)
   box(0xff7a34,-73,88,s*28,9,6,9)
   // Side armored close-defense sponsons
   if(!u.distant){
    box(0x3a4352,-66,24,s*48,26,18,16)
    rod(0x181d27,[-58,24,s*48],[-38,26,s*56],7)
   }
  }
  // Upper deck sensor radar mast
  if(!u.distant){
   rod(0x5d6978,[-54,48,0],[-58,76,0],5)
   box(0x7c8a99,-58,76,0,6,12,26)
   box(0x48dcff,-54,76,0,3,6,20)
  }
  // Massive heavy twin-barrel siege turret with mantlet, cooling jackets & muzzle brakes
  const gun=kit(turret)
  gun.box(0x2b3342,-4,0,0,84,34,68)
  gun.box(0x4b5668,-2,15,0,72,12,62)
  gun.box(0xb53c26,-6,22,0,58,8,54)
  gun.box(0x191f2a,36,0,0,18,28,58)
  gun.box(0x5d6978,-42,4,0,20,24,52)
  if(!u.distant){
   gun.plate(0x6c7888,-16,28,0,22,6,22)
   gun.box(0xff7c38,16,26,0,14,6,24)
   for(const s of [-1,1]){
    gun.box(0x697482,-6,3,s*36,64,22,7,s*.18)
    gun.box(0xd99832,-12,8,s*40,42,4,3,s*.18)
   }
  }
  for(const z of [-17,17]){
   gun.rod(0x181e28,[26,0,z],[88,0,z],16)
   gun.rod(0x586475,[34,0,z],[60,0,z],21)
   gun.box(0x6d7988,88,0,z,26,22,22)
   gun.box(0x1a202c,94,0,z,14,16,24)
   gun.box(0xff6945,101,0,z,3,11,11)
  }
 })
 for(const s of [-1,1]){
  if(stage<1||drop<1&&stage===1){
   const pod=group(hull,-20,38+Math.sin(time*2)*2.5-94*drop*drop,s*(66+drop*38),0,0,s*drop*1.75)
   rigid(u.distant?'factoryPodFar':'factoryPod',pod,()=>{
    const {box}=kit(pod)
    box(0x8e3126,0,0,0,90,48,36)
    box(0x252c38,0,25,0,84,7,32)
    box(0x586474,0,-22,0,82,6,32)
    box(0x151a24,45,-2,0,6,30,24)
    box(0xffaa38,48,-2,0,3,18,18)
    for(let i=-2;i<=2;i+=u.distant?2:1){
     box(0xffb43b,16*i,29,0,8,3,24)
     if(!u.distant)for(const z of [-18,18])box(0x222936,16*i,0,z,7,34,4)
    }
   })
  }
  if(stage<2||peel<1){
   kit(hull).box(0xb4bcc6,6,80+peel*24-106*peel*peel,s*(16+peel*84),58,9,28,s*peel*2,0,s*.24)
   if(!u.distant)kit(hull).box(0x505c6b,6,84+peel*24-106*peel*peel,s*(18+peel*84),44,4,16,s*peel*2,0,s*.24)
  }
  if(charge||kick)kit(turret).ball(0xff6945,104,0,s*17,11+kick*28,charge*18+7,charge*18+7)
 }
 // Pulsing exposed fusion core with containment ring
 const pulse=Math.sin(time*7)
 kit(hull).ball(stage===2?0xff6945:0x48dcff,6,78,0,32+pulse*3,stage===2?38+pulse*5:14,32+pulse*3)
 if(stage===2&&!u.distant)kit(hull).plate(0xffb84a,6,76,0,46,6,46)
 u.tip=pos.set(101,0,0).applyMatrix4(turret).toArray(u.tipBuffer??=[])
}
