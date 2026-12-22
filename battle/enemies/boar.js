import {stride} from './stride.js'
export function boar(u,time,body,kit,rigid,group,pos,lod,kick){
 const hull=stride(u,body,kit,group,true,kick)
 rigid('boar'+lod,hull,()=>{
  const {ball,box,rod}=kit(hull)
  ball(0x643727,-4,8,0,85,50,43)
  ball(0x40282a,34,3,0,45,42,39)
  box(0x995843,54,-4,0,18,16,23,0,0,-.25)
  for(let i=0;i<3;i++){
   box(i===1?0x9c3321:0x453e43,20-i*16,30-i*2,0,17,10,33,0,0,.16)
   for(const s of [-1,1])box(0x534d50,20-i*16,18-i*2,s*19,16,23,7,-s*.34,0,.18)
  }
  for(const s of [-1,1]){
   box(0xff6945,45,10,s*15,10,4,5,0,0,.24)
   box(0x281b23,63,-4,s*6,3,6,5)
   rod(0xf9dfb0,[42,-9,s*12],[56,-8,s*24],8)
   rod(0xffefd0,[56,-8,s*24],[66,11,s*25],9,'cone')
   if(!u.distant)for(let i=0;i<3;i++)box(0xd9a859,20-i*16,18-i*2,s*23,4,4,3)
  }
 })
 if(u.rage||u.charge)for(const s of [-1,1])kit(hull).box(0xff6945,19,21,s*24,13,4+10*(u.charge||0),4)
}
