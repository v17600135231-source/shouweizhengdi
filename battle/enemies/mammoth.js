import {Vector3} from 'three'
import {stride} from './stride.js'
const scale=new Vector3(1.45,1.45,1.45)
export function mammoth(u,time,body,kit,rigid,group,pos,lod,kick){
 const hull=stride(u,body.scale(scale),kit,group,true,kick)
 rigid('mammoth'+lod,hull,()=>{
  const {box,ball,rod}=kit(hull)
  ball(0x4c4153,-6,11,0,82,60,55)
  ball(0x665262,34,15,0,44,46,44)
  box(0x98703f,0,38,0,42,11,40)
  for(const s of [-1,1]){
   ball(0x47364a,24,23,s*25,25,44,21)
   box(0x48dcff,49,20,s*13,9,4,6)
   rod(0xf8dbac,[43,6,s*14],[64,0,s*26],10)
   rod(0xffedbd,[64,0,s*26],[77,25,s*28],11,'cone')
   for(let i=0;i<3;i++)box(0x3f475c,i*15-17,23,s*25,13,23,7,-s*.35)
  }
 })
 const trunk=kit(group(hull,52,12,0,0,(u.charge||0)*.9-kick*.42))
 trunk.rod(0x736175,[0,0,0],[3,-26,0],14)
 trunk.rod(0x574556,[3,-26,0],[14,-34,0],10)
 kit(hull).ball(0x48dcff,0,44,0,16,11+(u.charge||0)*12,16)
}
