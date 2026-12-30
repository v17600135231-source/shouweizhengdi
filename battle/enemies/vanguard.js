import {biped} from './biped.js'
export function vanguard(u,time,body,kit,rigid,group,pos,lod,kick){
 const torso=biped(u,body,kit,group,false)
 rigid('vanguard'+lod,torso,()=>{
  const {box,ball,rod}=kit(torso)
  // Heavy exo-armored torso, sloped chest plate, reactor backpack & horned combat visor
  box(0x202a38,0,15,0,22,34,28)
  box(0x4b5868,5,21,0,16,22,30,0,0,-.12)
  box(0xc63d30,9,24,0,13,16,32,0,0,-.14)
  box(0x3f4d62,-16,21,0,14,32,29)
  box(0x253040,-21,28,0,6,18,22)
  ball(0x1b2434,4,42,0,24,24,23)
  box(0x566475,2,51,0,16,7,14,0,0,-.15)
  box(0xff6945,15,42,0,5,5,19)
  for(const s of [-1,1]){
   box(0xa63228,-2,29,s*20,23,16,14,0,0,.12)
   box(0x586678,-2,35,s*22,17,5,9,0,0,.12)
   rod(0x242e3d,[0,25,19*s],[6,12,s*19],11)
   rod(0x596a80,[6,12,s*19],[25,21,s*8],12)
   if(!u.distant){
    box(0xfabe57,0,38,s*22,13,2,4)
    rod(0x4b5868,[-16,34,s*11],[-21,50,s*12],3)
   }
  }
 })
 const gun=group(torso,25-6*kick,25,0,0,.11)
 const {box,ball}=kit(gun)
 box(0x181f2e,0,0,0,42,14,14)
 box(0x4f5e70,-4,5,0,24,6,16)
 box(0x48dcff,8,8,0,20,2.5,6)
 box(0x6c7c90,22,0,0,10,18,18)
 ball(0x48dcff,27,0,0,3+kick*21,7+(u.charge||0)*7,8)
 u.tip=pos.set(29,0,0).applyMatrix4(gun).toArray(u.tipBuffer??=[])
}
