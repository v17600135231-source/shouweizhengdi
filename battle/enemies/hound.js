import {stride} from './stride.js'
export function hound(u,time,body,kit,rigid,group,pos,lod,kick){
 const hull=stride(u,body,kit,group,false,kick)
 rigid('hound'+lod,hull,()=>{
  const {box,rod}=kit(hull)
  // Layered cyber-steel hound chassis, angled carapace & armored haunches
  box(0x202a36,0,3,0,56,19,22)
  box(0x4b5868,3,11,0,40,8,25,0,0,-.08)
  box(0xb93d29,11,13,0,30,9,29,0,0,-.14)
  box(0x5d444e,-20,9,0,21,15,27,0,0,.22)
  // Angular armored predator head + lower jaw + glowing red visor slit
  box(0x181f2a,31,7,0,26,15,21,0,0,-.22)
  box(0x475464,34,12,0,18,6,18,0,0,-.26)
  box(0x2a3442,33,-2,0,18,6,15,0,0,.14)
  box(0xff6945,44,6,0,3,5,19)
  for(const s of [-1,1]){
   box(0xc44a30,28,15,s*9,10,17,5,0,0,.46)
   box(0x8e9ba6,35,-3,s*7,21,4,4,0,0,.16)
   box(0x3a4656,-4,5,s*13,26,11,4)
   if(!u.distant){
    rod(0x495868,[-22,12,s*9],[-37,33,s*10],3)
    rod(0x7c8a98,[-18,14,s*11],[-28,24,s*14],4)
    for(let i=0;i<4;i++)box(0x242934,3+i*5,12,s*15,2,7,1.5,0,0,.25)
   }
  }
  rod(0x4a5666,[-26,6,0],[-46,20,0],5)
  if(!u.distant)rod(0xb93d29,[-44,19,0],[-52,24,0],4,'cone')
 })
 if(u.charge)kit(hull).ball(0xff6945,45,6,0,9,6+u.charge*12,22)
}
