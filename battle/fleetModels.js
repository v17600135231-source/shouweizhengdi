// Local +X is forward. Rigid blocks are baked once per chassis or attachment.
// Only a turret, radar, rotor or moving leg needs a second transform.
const ink=0x101c29,steel=0x42596a,trim=0x93aeb9,blue=0x267599,armor=0x405a70,
 glass=0x0b394f,cyan=0x48dcff,amber=0xffae32,white=0xe4e7da,red=0xc14538
const sides=[-1,1]
const guns={long:[86,9],howitzer:[79,13],cannon:[44,7],twin:[50,6],mortar:[39,15],rail:[88,7]}
function cross(b,x,y,z){
 b.box(red,x,y,z,20,2,6)
 b.box(red,x,y,z,6,2,20)
}
function chassis(b,h,near){
 const crawler=h==='track',hover=h==='hover',small=h==='scout',truck=h==='truck'
 if(h==='mech'){
  b.plate(ink,0,42,0,42,18,42)
  b.plate(armor,0,61,0,60,26,70)
  b.box(glass,24,64,0,8,12,35,0,0,.24)
  b.box(cyan,29,64,0,2,3,28)
  for(const s of sides){
   b.plate(blue,0,68,36*s,50,17,24)
   b.box(amber,22,70,36*s,4,4,10)
  }
  return
 }
 const length=small?89:truck?135:118
 b.box(ink,0,17,0,length-8,14,46)
 b.plate(armor,0,28,0,length+6,19,67)
 b.box(blue,0,35,0,length-12,6,52)
 if(truck||small){
  const x=length/2-22
  b.box(steel,x,44,0,36,24,49)
  b.box(glass,x+11,49,0,18,14,50,0,0,.22)
  b.box(trim,x,57,0,35,3,52)
  b.box(ink,x+21,29,0,4,8,35)
 }else{
  b.box(glass,length*.34,37,0,15,6,32,0,0,-.14)
  b.box(steel,length*.34,40,0,4,4,33)
 }
 for(const s of sides){
  const z=s*28
  if(hover){
   b.plate(steel,0,16,z,125,21,21)
   b.box(cyan,0,13,s*38,87,5,3)
   b.box(cyan,-52,13,z,8,6,17)
  }else if(crawler){
   b.box(ink,0,12,z,110,24,17)
   b.box(steel,0,23,z,112,7,20)
   if(near)for(let j=-3;j<=3;j++)
    b.axle(steel,j*15,11,z+8*s,14,3)
  }else{
   const n=small?2:truck?3:4
   for(let i=0;i<n;i++){
    const x=(i/(n-1)-.5)*(length-34)
    b.axle(ink,x,12,z,24,13)
    if(near)b.axle(trim,x,12,z+6*s,12,3)
   }
  }
  if(h==='amphib')b.plate(blue,0,24,z,121,13,27)
  b.box(amber,length*.47,28,s*20,5,5,9)
  b.box(red,-length*.47,27,s*20,5,6,8)
  if(near){
   b.box(ink,-14,32,z,57,7,6)
   for(let j=0;j<3;j++)b.box(steel,-34+j*20,32,z+3*s,16,9,6)
   b.box(cyan,-13,32,z+7*s,9,3,1)
   for(let j=0;j<4;j++)b.box(ink,-length*.4+j*4,38,s*14,2,2,12)
  }
 }
}
function mount(b,p,near){
 const gun=guns[p]
 if(gun){
  const [length,d]=gun
  b.plate(ink,0,0,0,57,8,47)
  b.plate(steel,-4,9,0,64,17,51)
  b.plate(blue,-7,18,0,48,5,37)
  const twin=p==='twin'||p==='rail'
  for(const s of twin?sides:[0]){
   const z=s*11
   b.box(ink,length/2,12,z,length,d,d)
   b.box(p==='rail'?cyan:trim,length*.46,13,z,length*.34,d+1,d+1)
   b.box(steel,length-4,12,z,10,d+3,d+3)
  }
  if(near){
   b.box(ink,-6,23,0,16,6,18);b.box(cyan,3,24,0,3,3,12)
   b.box(amber,-23,18,12,5,5,5)
   b.box(ink,-20,29,-13,2,24,2,0,0,.15)
  }
 }else if(p==='salvo'||p==='missile'||p==='drone'){
  b.plate(steel,0,5,0,41,14,36)
  const n=p==='salvo'?6:4
  for(let i=0;i<n;i++){
   const z=(i-(n-1)/2)*10
   b.box(i%2?steel:blue,0,19,z,60,17,9,0,0,.36)
   if(p==='missile'&&near){
    b.rod(white,[26,29,z],[36,33,z],8,'cone')
    continue
   }
   b.box(ink,28,30,z,4,14,8,0,0,.36)
   if(near)b.box(amber,30,31,z,3,5,4)
  }
  if(p==='drone'){
   b.box(white,0,32,0,13,4,56,0,0,.36)
   b.box(trim,0,34,0,49,7,8,0,0,.36)
   b.box(blue,-19,32,0,10,12,4,0,0,.36)
  }
 }else if(p==='dish'||p==='jammer'||p==='sensor'){
  b.plate(ink,0,7,0,42,14,39)
  b.box(trim,0,22,0,6,27,6)
  if(p==='sensor'){
   b.box(steel,0,34,0,19,13,24);b.box(cyan,10,35,0,3,7,16)
  }else if(p==='dish'){
   b.box(steel,0,35,0,10,22,51,0,0,.3)
   for(const j of [-1,0,1])b.box(cyan,6,35+j*6,0,2,2,46,0,0,.3)
  }else for(const s of sides){
   b.box(blue,0,25,s*13,15,39,9)
   b.box(amber,0,46,s*13,11,4,8)
  }
 }else if(p==='prism'){
  b.plate(blue,0,6,0,50,13,41)
  b.ball(cyan,0,25,0,25,35,25)
  for(const s of sides)b.box(steel,0,23,s*20,14,32,7,s*.28)
 }else if(p==='bridge'){
  for(const s of sides){
   b.box(ink,0,11,s*18,116,14,23)
   b.box(trim,0,20,s*18,118,5,21)
   for(let i=-2;i<=2;i++)b.box(amber,i*23,23,s*18,5,2,21)
  }
 }else if(p==='blade'){
  b.box(amber,65,-21,0,10,34,86,0,0,-.22)
  b.box(ink,69,-34,0,12,6,88)
  for(const s of sides)b.box(trim,39,-16,s*27,55,6,5)
  b.box(blue,0,10,0,36,25,37)
 }else if(p==='crane'){
  b.box(steel,0,7,0,42,14,40)
  b.box(amber,-14,25,0,74,11,13,0,0,-.48)
  b.box(ink,-45,32,0,3,19,3);b.box(amber,-45,23,0,8,7,8)
 }else{
  const medical=p==='medical',water=p==='water'
  b.box(medical?white:water?red:steel,0,12,0,64,25,45)
  if(medical)cross(b,0,25,0)
  else if(water){
   b.box(white,0,22,0,22,8,48)
   b.box(ink,12,31,0,46,6,6)
  }else for(let j=-2;j<=2;j++)b.box(p==='barrier'?amber:trim,j*12,25,0,5,3,45)
 }
}
const spans={swept:72,delta:61,heavy:96,drone:49,carrier:87,stealth:98}
export const wingSpan=h=>spans[h]||73
export const wingBack=h=>h==='heavy'||h==='drone'?-9:h==='stealth'?-49:h==='delta'?-45:-36
function aircraft(b,h,near){
 const span=spans[h],heavy=h==='heavy',drone=h==='drone',stealth=h==='stealth'
 const color=stealth?0x24354b:drone?trim:armor
 const length=heavy?173:drone?85:stealth?110:148
 const d=heavy?32:drone?15:22
 if(h==='carrier'){
  b.plate(ink,0,0,0,176,24,78)
  b.plate(blue,0,9,0,166,14,66)
  b.box(steel,-28,21,0,45,14,34)
  b.box(cyan,-4,21,0,4,6,28)
 }else{
  b.rod(color,[-length*.41,0,0],[length*.34,0,0],d)
  b.rod(color,[length*.34,0,0],[length*.57,0,0],d,'cone')
  b.rod(steel,[-length*.4,0,0],[-length*.56,0,0],d,'cone')
  b.ball(glass,length*.24,d*.43,0,length*.29,d*.62,d*.72)
  b.box(cyan,length*.22,d*.73,0,10,2,5)
 }
 for(const s of sides){
  if(heavy||drone){
   b.box(color,0,0,s*span*.5,heavy?27:12,5,span,0,s*.17)
   b.box(blue,-length*.42,5,s*span*.18,14,4,span*.38,0,s*.27)
  }else if(h==='carrier'){
   b.box(steel,-12,0,s*50,115,13,70,0,s*.22)
   b.plate(armor,-6,6,s*64,133,16,34)
   b.box(cyan,-21,15,s*66,70,3,7)
  }else{
   const sweep=stealth?1.42:h==='delta'?1.24:1
   b.wing(color,0,0,s,sweep,span/76)
   if(!stealth)b.wing(blue,-51,3,s,.43,.56)
  }
  if(!stealth&&!drone&&!heavy)b.box(blue,-49,14,s*14,27,28,4,s*.45,0,.46)
  if(!drone){
   const z=s*(heavy?46:h==='carrier'?55:18)
   const x=heavy?0:-48
   b.rod(steel,[x-23,-6,z],[x+18,-6,z],16)
   if(near)b.rod(ink,[x-26,-6,z],[x-22,-6,z],14)
   b.box(stealth?cyan:amber,x-27,-6,z,3,5,8)
  }
  if(near){
   b.box(s>0?0x62ffbb:red,wingBack(h),2,s*(span-3),10,3,5)
   b.box(blue,-18,3,s*31,12,2,19,0,s*.41)
  }
 }
 if(heavy||drone)b.box(blue,-length*.43,d*.62,0,d,d*1.12,5,0,0,.4)
}
function rotorHull(b,h,near){
 const tilt=h==='tilt'
 b.plate(armor,0,0,0,95,31,42)
 b.ball(glass,37,4,0,38,29,38)
 b.plate(blue,0,14,0,77,12,36)
 if(!tilt){
  b.rod(steel,[-27,0,0],[-99,11,0],13,'taper')
  b.box(blue,-90,18,0,16,27,5,0,0,.2)
  b.box(amber,-93,31,0,12,4,6)
 }
 if(tilt)b.box(blue,-5,14,0,28,6,124)
 for(const s of sides){
  b.box(ink,0,-21,s*19,70,4,5)
  b.box(trim,0,-15,s*16,27,14,3,s*.3)
  if(near)for(let i=-1;i<=1;i++)b.box(glass,i*14,5,s*20,10,11,4)
  if(h==='heli')b.box(steel,0,-3,s*32,19,5,34)
  if(tilt)b.box(steel,-4,18,s*58,31,18,19)
 }
}
function stores(b,p,near){
 if(p==='radar'){
  b.box(trim,-12,19,0,8,18,7);b.tube(white,-12,30,0,52,7,52)
  b.box(blue,-12,34,0,46,2,6)
 }else if(p==='medical'||p==='water'||p==='cargo'){
  b.box(p==='medical'?white:p==='water'?red:steel,-10,-14,0,43,22,47)
  for(const s of sides){
   b.box(p==='medical'?white:p==='water'?red:trim,-9,0,s*22,40,22,5)
   if(p==='medical'){
    b.box(red,-9,0,s*25,19,5,2);b.box(red,-9,0,s*25,5,18,2)
   }else b.box(amber,-9,0,s*25,22,5,2)
  }
 }else if(p==='sensor'||p==='jammer'){
  b.ball(ink,15,-10,0,20,18,18);b.box(cyan,24,-10,0,3,7,9)
  b.box(blue,-4,12,0,24,8,8)
  if(p==='jammer')for(const s of sides)b.box(amber,-25,9,s*30,29,6,6)
 }else for(const s of sides){
  const ion=p==='ion',bomb=p==='bomb'
  const z=s*(bomb?16:34)
  b.rod(ion?blue:ink,[-24,-8,z],[16,-8,z],bomb?12:8)
  b.rod(ion?cyan:amber,[16,-8,z],[26,-8,z],8,'cone')
  if(near)b.box(trim,0,-4,z,19,8,3)
  if(near&&(p==='pods'||p==='missile'))b.rod(white,[-18,-7,z*1.4],[12,-7,z*1.4],5)
 }
}
function swarm(b,p,near){
 const stripe={medical:white,jammer:amber,ion:cyan,bomb:red}[p]
 for(const s of [-1,0,1]){
  const x=s?-20:27,z=s*36,y=s*8
  b.plate(armor,x,y,z,42,12,25)
  b.box(stripe,x,y+7,z,21,4,10)
  for(const sign of sides)b.box(blue,x-4,y,z+sign*13,24,4,11,0,sign*.35)
  if(near)b.box(cyan,x+17,y,z,5,4,9)
 }
}
export function fleetModel(u,time,body,kit,rigid,group,tip,yaw,aim,kick){
 const {hull:h,payload:p}=u.spec,near=!u.distant,lod=near?'N':'F'
 const bake=(key,m,fn)=>rigid('fleet:'+key+lod,m,()=>fn(kit(m)))
 if(u.k===13||u.k===16){
  const plane=group(body,0,u.alt??0,0,0,u.pitch||0,u.bank||0)
  if(h==='swarm')bake('swarm:'+p,plane,b=>swarm(b,p,near))
  else{
   const rotor=u.k===13
   const shell=rotor?rotorHull:aircraft
   // Near meshes share detailed parts. Distant fixed stores move with the hull.
   if(near){
    bake('air:'+h,plane,b=>shell(b,h,true))
    bake('stores:'+p,plane,b=>stores(b,p,true))
   }else bake('air:'+h+':'+p,plane,b=>{
    shell(b,h,false)
    stores(b,p,false)
   })
   if(rotor){
    const tilt=h==='tilt',r=tilt?37:76
    for(const s of tilt?sides:[1]){
     const hub=group(plane,tilt?-5:0,33,tilt?58*s:0,0,u.tilt?-1.25:0)
     const spin=group(hub,0,0,0,s*(time*29+(u.phase||0)*.1))
     bake('rotor:'+h,spin,b=>{
      b.box(ink,0,-6,0,5,14,5)
      b.box(ink,0,0,0,2*r,2,6);b.box(ink,0,0,0,6,2,2*r)
      for(const j of sides)b.box(amber,j*(r-4),0,0,8,3,6)
     })
    }
   }
  }
  u.tip=tip.set(p==='bomb'?0:30,-10,0).applyMatrix4(plane).toArray(u.tipBuffer??=[])
  return
 }
 const mech=h==='mech',hover=h==='hover'
 const base=hover?group(body,0,5+Math.sin(time*3+(u.phase||0))*2,0):body
 const fixed=!near&&!u.spec.damage&&p!=='dish'
 if(!fixed)bake('body:'+h,base,b=>chassis(b,h,near))
 if(mech)for(const s of sides){
  const swing=Math.sin(u.phase||0)*s*(u.gait||0)
  const leg=group(body,10*swing,Math.max(0,swing)*8,s*21)
  bake('leg',leg,b=>{
   b.box(ink,0,22,0,17,40,14);b.box(blue,4,17,0,23,22,19,0,0,.2)
   b.box(steel,5,4,0,35,8,20);b.box(amber,21,5,0,4,4,13)
  })
 }
 const gun=guns[p],turn=p==='dish'?time*1.3:!u.spec.damage?0:yaw-aim
 // The launcher tubes already have a baked 0.36 rad incline.
 const launcher=p==='salvo'||p==='missile'||p==='drone'
 const lift=gun?(u.elevation??.05):launcher&&u.elevation?Math.max(-.27,u.elevation-.36):0
 const m=group(base,h==='truck'?-19:0,mech?78:39,0,turn,lift)
 const weapon=gun&&kick?group(m,-kick*6,0,0):m
 if(fixed)bake('fixed:'+h+':'+p,base,b=>{
  chassis(b,h,false)
  mount(kit(weapon),p,false)
 })
 else bake('mount:'+p,weapon,b=>mount(b,p,near))
 const end=gun?gun[0]:30
 u.tip=tip.set(end,gun?12:28,0).applyMatrix4(weapon).toArray(u.tipBuffer??=[])
 if(gun&&kick>.1)kit(weapon).box(amber,end+5,12,0,kick*16,7,7)
}
