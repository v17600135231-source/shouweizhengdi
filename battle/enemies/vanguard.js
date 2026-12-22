import {biped} from './biped.js'
export function vanguard(u,time,body,kit,rigid,group,pos,lod,kick){
 const torso=biped(u,body,kit,group,false)
 rigid('vanguard'+lod,torso,()=>{
  const {box,ball,rod}=kit(torso)
  box(0x222c3a,0,15,0,21,33,27)
  box(0xc23b30,7,23,0,14,18,31,0,0,-.12)
  box(0x414e66,-15,20,0,12,31,28)
  ball(0x192130,4,41,0,23,23,22)
  box(0xff6945,14,41,0,5,5,18)
  for(const s of [-1,1]){
   box(0x9e3026,-2,28,s*19,21,15,13,0,0,.12)
   rod(0x202937,[0,25,19*s],[6,12,s*19],11)
   rod(0x526379,[6,12,s*19],[25,21,s*8],12)
   if(!u.distant)box(0xfabe57,0,36,s*20,13,2,4)
  }
 })
 const gun=group(torso,25-6*kick,25,0,0,.11)
 const {box,ball}=kit(gun)
 box(0x151928,0,0,0,40,14,14)
 box(0x48dcff,7,7,0,19,2,6)
 box(0x637387,21,0,0,9,17,17)
 ball(0x48dcff,26,0,0,3+kick*21,7+(u.charge||0)*7,8)
 u.tip=pos.set(28,0,0).applyMatrix4(gun).toArray(u.tipBuffer??=[])
}
