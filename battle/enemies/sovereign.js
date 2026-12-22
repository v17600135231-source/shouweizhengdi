import {Vector3} from 'three'
import {stride} from './stride.js'
const size=new Vector3(1.95,1.95,1.95)
export function sovereign(u,time,body,kit,rigid,group,pos,lod,kick){
 const stage=u.stage||0,charge=u.charge||0
 const hull=stride(u,body.scale(size),kit,group,true,kick)
 rigid('king'+lod,hull,()=>{
  const {ball,rod,box}=kit(hull)
  ball(0x583437,-3,9,0,91,51,45)
  ball(0x2c2530,21,14,0,52,58,55)
  rod(0x392530,[-35,9,0],[-61,24,0],9)
  for(const s of [-1,1]){
   for(let j=0;j<4;j++)rod(0x843827,[24,25-j*6,s*19],[3,45-j*11,s*32],15,'cone')
   box(0xc78a42,26,7,s*25,6,15,3,0,0,.28)
  }
 })
 const head=group(hull,40,17-7*charge,0,0,.22*kick-.13*charge)
 rigid('kingHead'+lod,head,()=>{
  const {ball,rod,box}=kit(head)
  ball(0x9e4a2b,0,0,0,41,41,40)
  box(0x38202a,16,-4,0,21,16,26)
  box(0x1a1924,27,-3,0,5,8,18)
  for(const s of [-1,1]){
   box(0xff6945,14,4,s*13,9,4,7,0,0,-.36)
   rod(0xe6ba70,[-3,10,s*13],[-14,27,s*26],11)
   rod(0xffdf96,[-14,27,s*26],[2,46,s*27],12,'cone')
   rod(0xffefd4,[20,-9,s*10],[24,-26,s*11],7,'cone')
  }
 })
 const drop=stage===1?u.detach??1:0
 const peel=stage===2?u.detach??1:0
 const back=group(hull,-36*drop,-50*drop*drop,0,0,drop)
 if(stage===0||stage===1&&drop<1)rigid('kingBack'+lod,back,()=>{
  const {box,rod}=kit(back)
  for(let i=0;i<3;i++){
   box(0x444757,8-i*16,33-i*2,0,16,10,38,0,0,.14)
   rod(0xd39446,[8-i*16,36-i*2,0],[-3-i*16,55-i*3,0],11,'cone')
  }
 })
 for(const s of [-1,1]){
  if(stage<2||peel<1)kit(hull).box(0xac762f,22,24-53*peel*peel,s*(26+peel*24),29,21,6,-s*(.4+peel),0,-.22)
  if(stage===2||charge)kit(hull).box(0xff6945,22,19,s*28,21,3+5*charge,3,0,0,-.36)
 }
}
