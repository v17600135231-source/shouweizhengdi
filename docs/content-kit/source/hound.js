import {stride} from './stride.js'
export function hound(u,time,body,kit,rigid,group,pos,lod,kick){
 const hull=stride(u,body,kit,group,false,kick)
 rigid('hound'+lod,hull,()=>{
  const {box,rod}=kit(hull)
  box(0x232d39,0,3,0,54,18,21)
  box(0xb93d29,11,10,0,34,11,28,0,0,-.12)
  box(0x66444b,-19,8,0,19,14,26,0,0,.22)
  box(0x181f2a,30,6,0,25,16,20,0,0,-.24)
  box(0xff6945,42,5,0,3,5,18)
  for(const s of [-1,1]){
   box(0xc44a30,28,13,s*8,9,16,5,0,0,.46)
   box(0x879198,34,-3,s*7,19,4,4,0,0,.16)
   if(!u.distant){
    rod(0x435161,[-22,12,s*8],[-35,31,s*9],2)
    for(let i=0;i<4;i++)box(0x242934,3+i*5,10,s*14,2,7,1,0,0,.25)
   }
  }
  rod(0x434e5c,[-25,6,0],[-43,18,0],5)
 })
 if(u.charge)kit(hull).ball(0xff6945,43,5,0,9,6+u.charge*12,22)
}
