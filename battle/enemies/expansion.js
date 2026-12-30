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
    box(black,0,16,0,23,32,29)
    box(steel,4,19,0,17,24,31,0,0,-.15)
    box(paint,8,21,0,15,20,32,0,0,-.18)
   }
   ball(steel,3,42,0,24,24,24)
   if(close){
    box(black,12,41,0,10,12,22)
    box(paint,1,51,0,14,6,16,0,0,-.14)
   }
   box(light,17,41,0,3,4.5,19)
   if(close){
    box(steel,-15,19,0,13,27,24)
    box(black,-20,24,0,5,16,18)
   }
   for(const s of sides){
    if(close)box(paint,-1,28,s*19,22,14,12)
    if(close)box(steel,-1,33,s*20,16,4,9)
    if(close)rod(steel,[0,22,s*18],[18,14,s*10],10)
    if(detail)box(ivory,2,35,s*20,5,2,10)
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
   if(close)box(steel,tip/2+1,24,5,16,4,10)
   if(k===41||k===47)box(k===47?ice:steel,32,28,5,23,6,6)
  })
 }else if(kind===2){
  const boat=k===35||k===36
  tip=k===39?78:54;level=k===32?53:21
  rigid('convoy'+k+lod,hull,()=>{
   const {box,axle,rod,plate}=kit(hull)
   box(black,0,0,0,94,28,54)
   box(paint,3,14,0,82,14,52)
   if(close)box(steel,44,4,0,14,18,46,0,0,-.32)
   for(const s of sides){
    box(boat?paint:black,0,-9,s*29,108,30,17)
    if(close)box(steel,0,7,s*29,110,7,18)
    if(close&&!boat)for(let j=-1;j<=1;j++)axle(steel,j*30,-10,s*38,22,5)
    if(detail)for(let j=0;j<4;j++)box(black,26-j*9,22,s*17,4,3,12)
    box(amber,48,9,s*29,5,6,11)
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
    plate(paint,0,26,0,46,18,42)
    if(close)box(steel,-18,29,0,16,14,34)
    rod(steel,[11,25,0],[tip,25,0],k===39?16:10)
    if(close)box(black,tip,25,0,12,14,15)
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
     plate(paint,0,14,0,196,34,196)
     plate(steel,0,28,0,128,18,128)
     plate(black,0,12,0,210,10,210)
     plate(ice,0,-4,0,86,10,86)
     for(let i=0;i<8;i+=close?1:2){
      const a=i*.7854
      box(ice,96*Math.cos(a),18,96*Math.sin(a),13,8,34,0,-a)
      if(close)box(steel,66*Math.cos(a),30,66*Math.sin(a),26,8,10,0,-a)
     }
    }else{
     box(paint,0,22,0,88,88,88,.61,.7,.56)
     box(black,0,22,0,94,30,94,.61,.7,.56)
     plate(ice,0,66,0,44,14,44)
     plate(steel,0,-18,0,64,12,64)
    }
   }else if(beast){
    ball(paint,0,10,0,150,92,114)
    box(steel,8,36,0,86,24,78,0,0,-.12)
    ball(steel,56,16,0,70,68,74)
    box(black,72,12,0,26,28,46)
    for(const s of sides){
     box(red,76,22,s*19,12,6,8,0,0,-.24)
     if(close)box(black,-12,18,s*52,58,28,12,s*.24)
    }
    if(k===56){
     // Arched segmented scorpion tail & twin armored crusher claws
     rod(black,[-42,24,0],[-76,68,0],20)
     rod(paint,[-76,68,0],[-44,104,0],16)
     rod(amber,[-44,104,0],[-4,100,0],14,'cone')
     for(const s of sides){
      rod(black,[23,27,s*19],[36,64,s*29],10)
      ball(amber,36,64,s*29,19,19,19)
      rod(red,[53,6,s*39],[68,4,s*74],30)
     }
    }
    if(k===59){
     rod(steel,[62,18,0],[84,42,0],32)
     rod(ivory,[76,28,0],[118,82,0],30,'cone')
     if(close)for(const s of sides)rod(ivory,[60,12,s*24],[94,26,s*34],14,'cone')
    }
    if(k===60){
     for(let i=0;i<8;i+=close?1:2){
      const z=Math.cos(i*Math.PI/4),y=Math.sin(i*Math.PI/4)
      rod(ivory,[79,14+y*30,z*30],[112,14+y*14,z*14],11,'cone')
     }
     for(let i=0;i<4;i+=close?1:2){
      plate(i%2?steel:paint,-i*26,15-i*6,0,88,48,92,0,0,.28)
      if(close)rod(amber,[-i*26,40-i*6,0],[-i*26-10,58-i*6,0],9,'cone')
     }
    }
   }else{
    // Heavy mechanized warlord chassis with sloped armor glacis, sponsons & reactive bricks
    box(black,0,-4,0,162,48,98)
    box(paint,0,21,0,148,24,100)
    box(steel,80,-2,0,20,34,74,0,0,-.3)
    for(const s of sides){
     box(k===55?paint:black,0,-22,s*54,174,46,32)
     if(close)box(steel,0,5,s*54,180,10,35)
     if(close)for(let i=-2;i<=2;i++)axle(steel,i*32,-21,s*71,26,6)
     if(detail)for(let i=0;i<5;i++)box(amber,i*12-36,11,s*52,6,3,24,0,.3)
     if(k===58)for(let i=-1;i<=1;i++){
      box(steel,40*i,50,s*31,40,44,35)
      box(black,40*i,70,s*31,32,6,28)
      if(close||!i)box(amber,40*i,74,s*31,26,4,20)
     }
     if(k===55)box(steel,-16,35,s*46,106,15,10)
    }
    if(k===55){
     box(steel,-47,50,0,52,46,66)
     box(black,-44,69,0,58,11,68)
     box(ice,-14,69,0,4,6,60)
     rod(steel,[-54,67,0],[-54,108,0],7)
     box(ivory,-54,107,0,14,8,40)
     for(const s of sides){
      box(steel,44,33,s*35,96,15,10)
      if(close)box(amber,44,41,s*35,74,2.5,5)
     }
    }
    if(k===61){
     for(let i=0;i<4;i++)plate(i%2?ice:steel,0,42+i*19,0,76-i*6,18,76-i*6)
     if(close)for(const s of sides)box(steel,0,72,s*42,16,66,8,s*.16)
    }
    if(k===57)for(const s of sides){
     box(black,-26,38,s*19,52,28,28)
     rod(steel,[-24,40,s*18],[98,74,s*18],26)
     rod(black,[90,71,s*18],[114,78,s*18],32)
     if(close)rod(amber,[114,78,s*18],[116,78.5,s*18],20)
    }
    if(k===54){
     box(steel,-36,50,0,72,40,76)
     box(black,-18,60,0,56,14,80)
     box(amber,10,60,0,4,7,70)
     for(const s of sides)rod(black,[-64,1,s*43],[-72,82,s*43],14)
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
