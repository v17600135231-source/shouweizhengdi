import {biped} from './biped.js'
import {stride} from './stride.js'
import {invader} from './catalog.js'

const black=0x171f2d,steel=0x49576b,red=0xb13829,amber=0xffaf32,ice=0x48dcff,ivory=0xede5c6
const sides=[-1,1]
const paints=[red,0xbd7739,0x966049,0xd95b26,0x217d89,0x385673,0x58838c,0x4093ab,
 0x875142,0x998568,0xe4a42e,0x5e684d,0x5780ae,0x809dc6,0x4465ad,0x687899,
 0xe4e0d8,0xd94140,0xed962e,0x556185,0x7751a9,0x4943a8,0x754cc7,0x8544ac,
 0xd77730,0x246d81,0xae472e,0x765441,0xb18935,0x6989b1,0x48578b,0x923936,0x6450ac,0x8a43b2]

export function expansionModel(u,time,body,kit,rigid,group,pos,lod,kick,fallen){
 const k=u.k,d=invader[k],kind=d.kind,paint=paints[k-30],light=k>=42?ice:amber
 const close=!u.distant,detail=close&&!u.medium,charge=u.charge||0
 const pulse=Math.sin(time*4+(u.phase||0)),stage=u.stage||0
 let hull,tip=44,level=16
 if(kind===1)hull=biped(u,body,kit,group,false)
 else if(k===42||k===44)hull=stride(u,body,kit,group,false,kick)
 else if(d.air)hull=group(body,0,fallen?32:(u.alt||0)+pulse*4,0,0,-.08,pulse*.13)
 else hull=group(body,-kick*4,(d.boss?48:k===53?43:27)+pulse*(u.gait||0),0)
 if(kind===1){
  tip=k===41?67:k===47?58:42;level=20
  rigid('troop'+k+lod,hull,()=>{
   const {box,ball,rod}=kit(hull)
   // At distance, merge the chest and pauldrons while preserving class gear.
   if(!close){
    box(paint,0,17,0,28,32,34)
    box(steel,0,25,0,21,14,45)
   }else{
    box(black,0,16,0,22,31,28)
    box(paint,7,20,0,16,22,31,0,0,-.18)
   }
   ball(steel,3,41,0,23,24,24)
   if(close)box(black,12,40,0,9,12,22)
   box(light,17,41,0,3,4,18)
   if(close)box(steel,-15,19,0,12,26,23)
   for(const s of sides){
    if(close)box(paint,-1,27,s*18,21,13,11)
    if(close)rod(steel,[0,22,s*18],[18,14,s*10],10)
    if(detail)box(ivory,2,34,s*18,4,2,10)
    if(k===31)rod(amber,[-20,0,s*12],[-14,49,s*12],5)
    if(k===50)box(paint,-16,25,s*18,10,42,7,0,0,.35)
    if(k===34)rod(steel,[-16,28,s*9],[-17,53,s*9],7)
    if(k===43||k===51)box(k===43?ivory:ice,6,31,s*19,18,24,6,-s*.5,0,-.35)
   }
   if(k===30||k===51){
    box(paint,26,12,-13,8,67,31,0,.17)
    box(black,30,30,-13,4,11,25)
    box(light,33,31,-13,2,3,19)
    if(close)box(steel,30,-12,-13,5,12,33)
   }
   if(k===41)box(0x71714b,-5,49,0,33,9,32,0,0,.19)
   if(k===38)box(red,9,47,0,20,5,26)
   box(black,tip/2+7,20,5,tip-12,9,9)
   if(k===41||k===47)box(k===47?ice:steel,32,28,5,23,6,6)
  })
 }else if(kind===2){
  const boat=k===35||k===36
  tip=k===39?78:54;level=k===32?53:21
  rigid('convoy'+k+lod,hull,()=>{
   const {box,axle,rod,plate}=kit(hull)
   box(black,0,0,0,92,28,52)
   box(paint,3,13,0,80,14,51)
   for(const s of sides){
    box(boat?paint:black,0,-9,s*29,106,30,16)
    if(close)box(steel,0,7,s*29,108,6,17)
    if(close&&!boat)for(let j=-1;j<=1;j++)axle(steel,j*30,-10,s*37,21,4)
    if(detail)for(let j=0;j<4;j++)box(black,26-j*9,21,s*16,4,3,12)
    box(amber,47,9,s*28,5,6,11)
    if(k===33)box(steel,52,0,s*19,10,40,41,0,-s*.34)
    if(k===36)for(let i=0;i<3;i+=close?1:2)rod(black,[i*15-23,14,s*10],[i*15-26,39,s*25],13)
    if(k===45)box(ice,12,-23,s*29,115,5,10)
    if(k===49)box(paint,0,33,s*26,53,32,9,s*.36)
   }
   if(k===39){
    box(steel,-48,19,0,38,16,46)
    if(close)for(const s of sides)axle(black,-53,-10,s*21,29,14)
   }
   if(k===32)rod(steel,[-18,12,0],[16,53,0],20)
   else if(k===35)box(steel,-13,28,0,54,24,44)
   else if(k===40){rod(black,[0,14,0],[0,49,0],6);plate(amber,0,49,0,36,9,36)}
   else if(k!==36){
    plate(paint,0,25,0,44,17,41)
    rod(steel,[11,24,0],[tip,24,0],k===39?16:9)
    if(close)box(black,tip,24,0,11,13,14)
   }
  })
  if(k===32)tip=16
  if(k===40||k===49)kit(hull).ball(light,0,48,0,16+pulse*4,19,16+pulse*4)
 }else if(d.air){
  level=0
  rigid('winged'+k+lod,hull,()=>{
   const {box,ball,rod,plate}=kit(hull)
   if(k===46||k===52){
    ball(paint,0,0,0,50,46,46)
    plate(black,0,0,0,77,9,77)
    if(k===46){box(red,0,24,0,27,4,8);box(red,0,24,0,8,4,27)}
   }else{
    ball(steel,0,0,0,90,22,25)
    ball(black,15,8,0,34,14,19)
   }
   for(const s of sides){
    if(k===37)box(paint,-9,0,s*37,31,5,67,0,s*.48)
    if(k===48)rod(amber,[18,0,s*14],[-30,0,s*15],18)
    box(paint,-15,0,s*29,48,13,14)
    if(close)box(light,-40,0,s*29,4,8,8)
    if(close)box(steel,-28,10,s*28,16,25,4,s*.35,0,.35)
   }
  })
  if(k===48||k===46)for(const s of sides)kit(hull).box(steel,-8,9,s*31,9,3,55,0,time*31)
 }else if(kind===4){
  rigid('wild'+k+lod,hull,()=>{
   const {ball,rod,box}=kit(hull)
   if(k===53){
    for(const s of sides)rod(paint,[0,0,0],[0,39*s,0],45,'cone')
    box(ice,0,0,0,36,4,36,0,.6)
   }else{
    ball(paint,-5,10,0,69,37,40)
    ball(black,28,11,0,30,29,28)
    for(const s of sides){
     box(light,41,14,7*s,5,5,8)
     if(k===42)rod(ivory,[23,16,s*11],[44,39,s*22],10,'cone')
     else for(const a of sides)rod(steel,[0,6,s*14],[a*37,-10,s*44],7)
    }
   }
  })
 }else{
  tip=88;level=23
  const beast=k===56||k===59||k===60,space=k>=62
  rigid('warlord'+k+lod,hull,()=>{
   const {box,rod,ball,plate,axle}=kit(hull)
   if(space){
    if(k===62){
     plate(paint,0,13,0,189,32,189)
     plate(black,0,12,0,201,9,201)
     for(let i=0;i<8;i+=close?1:2)box(ice,92*Math.cos(i*.7854),17,92*Math.sin(i*.7854),11,7,32,0,-i*.7854)
    }
    else box(paint,0,21,0,86,86,86,.61,.7,.56)
   }else if(beast){
    ball(paint,0,10,0,146,89,111)
    ball(steel,54,15,0,68,65,73)
    if(k===56)for(const s of sides){
     rod(black,[23,27,s*19],[36,62,s*29],9)
     ball(amber,36,62,s*29,18,18,18)
     rod(red,[53,6,s*39],[65,4,s*70],28)
    }
    if(k===59)rod(ivory,[70,22,0],[110,74,0],29,'cone')
    if(k===60)for(let i=0;i<8;i+=close?1:2){
     const z=Math.cos(i*Math.PI/4),y=Math.sin(i*Math.PI/4)
     rod(ivory,[79,14+y*29,z*29],[107,14+y*14,z*14],10,'cone')
    }
    if(k===60)for(let i=0;i<4;i+=close?1:2)plate(i%2?steel:paint,-i*24,15-i*6,0,83,46,88,0,0,.28)
   }else{
    box(black,0,-4,0,156,46,96)
    box(paint,0,20,0,144,22,99)
    for(const s of sides){
     box(k===55?paint:black,0,-22,s*53,167,45,30)
     if(close)box(steel,0,4,s*53,175,9,33)
     if(close)for(let i=-2;i<=2;i++)axle(steel,i*31,-21,s*69,23,5)
     if(detail)for(let i=0;i<5;i++)box(amber,i*12-36,10,s*51,6,3,23,0,.3)
     if(k===58)for(let i=-1;i<=1;i++){
      box(steel,40*i,48,s*31,39,40,34)
      if(close||!i)box(amber,40*i,69,s*31,26,4,20)
     }
     if(k===55)box(steel,-16,34,s*44,102,14,9)
    }
    if(k===55){
     box(steel,-47,49,0,49,44,63)
     box(black,-44,67,0,55,10,66)
     box(ice,-15,67,0,3,5,58)
     rod(steel,[-54,65,0],[-54,103,0],6)
     box(ivory,-54,102,0,13,7,36)
     for(const s of sides){
      box(steel,44,32,s*34,92,14,9)
      if(close)box(amber,44,40,s*34,71,2,5)
     }
    }
    if(k===61)for(let i=0;i<4;i++)plate(i%2?ice:steel,0,42+i*19,0,73-i*6,18,73-i*6)
    if(k===57)for(const s of sides){
     rod(steel,[-24,39,s*17],[95,72,s*17],25)
     rod(black,[89,70,s*17],[109,76,s*17],31)
     if(close)rod(amber,[109,76,s*17],[111,76.5,s*17],19)
    }
    if(k===54){
     box(steel,-36,49,0,69,38,74)
     box(black,-19,58,0,54,13,78)
     box(amber,8,58,0,3,6,69)
     for(const s of sides)rod(black,[-64,1,s*42],[-70,76,s*42],12)
    }
   }
   for(const s of sides)box(amber,77,13,s*19,8,7,19)
  })
  for(const s of sides){
   const fall=u.detach??1
   if(stage<1||stage===1&&fall<1){
    const t=stage===1?fall:0
    kit(hull).box(paint,-5,27-86*t*t,s*(60+t*34),89,30,17,s*(.25+t*2))
   }
   if(stage<2||fall<1){
    const t=stage===2?fall:0
    kit(hull).box(steel,15,46+18*t-122*t*t,s*(27+57*t),51,14,26,s*t*3,0,-.15)
   }
   if(beast)for(const a of sides){
    const gait=a*s*(u.gait||0),phase=u.phase||0
    kit(hull).rod(black,[a*34,4,s*35],[a*43+Math.cos(phase)*gait*13,-38+Math.max(0,-Math.sin(phase)*gait)*7,s*50],23)
   }
   if(k===56)kit(hull).box(red,75,10+charge*27,s*62,65,25,26,0,s*(.7-charge*.6))
   if(space)kit(hull).box(light,0,18+s*42,0,123,5,14,0,s*time*1.6)
  }
  if(k===54){
   const drill=group(hull,63+charge*8,11,0,0,0,time*8)
   rigid('bit'+lod,drill,()=>{
    const {rod,box}=kit(drill)
    rod(steel,[0,0,0],[65,0,0],62,'cone')
    for(const s of sides)box(amber,12,s*17,0,29,9,27,0,0,-s*.4)
   })
   tip=128;level=11
  }
  if(k===55||k===58){
   for(const s of sides)kit(hull).box(steel,82,1+charge*25,s*22,9,45,42,0,s*charge*.9)
  }
  if(k===63)for(const s of sides)kit(hull).box(ice,0,19,s*(54+charge*40),34,34,34,time,0,time)
  if(k===57)level=72
  kit(hull).ball(stage===2?amber:light,0,k===61?114:53,0,31,27+charge*18,31)
 }
 if(d.weapon){
  if(charge||kick)kit(hull).ball(light,tip,level,0,6+kick*14,6+charge*10,6+charge*10)
  u.tip=pos.set(tip,level,0).applyMatrix4(hull).toArray(u.tipBuffer??=[])
 }
}
