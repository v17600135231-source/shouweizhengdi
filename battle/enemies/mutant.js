import {biped} from './biped.js'
export function mutant(u,time,body,kit,rigid,group,pos,lod,kick){
 const torso=biped(u,body,kit,group,true)
 rigid('mutant'+lod,torso,()=>{
  const {ball,rod,box}=kit(torso)
  ball(0x773644,-3,19,0,34,49,39)
  ball(0xa88d68,15,32,0,21,24,22)
  box(0xd8ff42,25,32,0,3,5,16)
  for(const s of [-1,1]){
   ball(0x80af37,-9,32,s*12,20,21,17)
   rod(0xaddc46,[-7,31,s*10],[-18,52,s*21],11,'cone')
   if(!u.distant)for(let i=0;i<3;i++)box(0xba8669,7,20-i*6,s*13,11,3,7,0,0,-.25)
  }
 })
 const swing=(u.gait||0)*Math.cos(u.phase)*.45
 for(const s of [-1,1]){
  const arm=group(torso,4,25,s*19,0,.42+(u.charge||0)*1.4+kick*.8+s*swing)
  rigid('mutantArm'+lod,arm,()=>{
   const {rod,ball}=kit(arm)
   rod(0x803743,[0,0,0],[3,-23,0],16)
   ball(0x48313a,6,-27,0,20,27,16)
   for(const z of [-4,4])rod(0xdde89a,[9,-34,z],[21,-44,z],6,'cone')
  })
 }
}
