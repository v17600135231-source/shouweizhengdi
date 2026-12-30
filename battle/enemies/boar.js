import {stride} from './stride.js'
export function boar(u,time,body,kit,rigid,group,pos,lod,kick){
 const hull=stride(u,body,kit,group,true,kick)
 rigid('boar'+lod,hull,()=>{
  const {ball,box,rod}=kit(hull)
  // Muscular armored beast torso + reinforced brow & snout plate
  ball(0x5e3426,-4,8,0,86,51,45)
  ball(0x3b2429,34,4,0,47,43,41)
  box(0x4a5666,36,19,0,28,12,34,0,0,-.24)
  box(0x9b5a44,55,-4,0,20,16,24,0,0,-.25)
  box(0x323b49,58,-11,0,16,7,20,0,0,.15)
  // Overlapping bolted dorsal steel armor plates
  for(let i=0;i<3;i++){
   box(i===1?0xa63523:0x4a525e,21-i*16,31-i*2,0,18,11,36,0,0,.16)
   box(0x282f3c,21-i*16,36-i*2,0,12,4,28,0,0,.16)
   for(const s of [-1,1])box(0x57616e,21-i*16,18-i*2,s*20,17,24,8,-s*.34,0,.18)
  }
  for(const s of [-1,1]){
   box(0x1f242f,44,11,s*15,12,6,6,0,0,.24)
   box(0xff6945,46,10,s*17,9,4,4,0,0,.24)
   box(0x281b23,64,-4,s*6,3,6,5)
   // Steel-banded curved ivory war tusks
   rod(0x5b6776,[40,-9,s*11],[48,-9,s*18],9)
   rod(0xf9dfb0,[45,-9,s*15],[58,-8,s*26],8)
   rod(0xfff1d4,[58,-8,s*26],[69,13,s*27],9,'cone')
   if(!u.distant)for(let i=0;i<3;i++)box(0xdca854,21-i*16,19-i*2,s*24,4,5,3)
  }
 })
 if(u.rage||u.charge)for(const s of [-1,1])kit(hull).box(0xff6945,19,21,s*25,14,4+10*(u.charge||0),4)
}
