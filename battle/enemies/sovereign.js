import {Vector3} from 'three'
import {stride} from './stride.js'
const size=new Vector3(1.95,1.95,1.95)
export function sovereign(u,time,body,kit,rigid,group,pos,lod,kick){
 const stage=u.stage||0,charge=u.charge||0
 const hull=stride(u,body.scale(size),kit,group,true,kick)
 rigid('king'+lod,hull,()=>{
  const {ball,rod,box}=kit(hull)
  // Sculpted armored cyber-beast torso, ribbed chest carapace & haunches
  ball(0x4f2c31,-5,9,0,94,52,48)
  ball(0x28222e,22,15,0,58,62,60)
  box(0x3a4352,20,24,0,42,34,54,0,0,-.18)
  box(0x6e2b26,4,22,0,48,22,44,0,0,.12)
  // Articulated armored tail with spiked club mace
  rod(0x36242f,[-36,10,0],[-60,22,0],11)
  rod(0x525d6d,[-60,22,0],[-76,30,0],9)
  ball(0x2b313e,-78,31,0,16,16,16)
  for(const s of [-1,1]){
   // Layered jagged steel neck & mane blades
   for(let j=0;j<4;j++){
    rod(j%2?0x8a3425:0x576373,[25,27-j*6,s*20],[2,49-j*11,s*35],16,'cone')
   }
   // Armored flank rib plates & magma vents
   box(0x3e4858,-6,10,s*24,44,24,8,s*.24)
   box(0xd49642,27,8,s*28,8,18,4,0,0,.28)
   if(!u.distant){
    for(let i=0;i<3;i++)box(0x222834,6-i*14,12,s*27,6,18,4,0,0,.2)
    rod(0xc99649,[-76,31,s*5],[-86,39,s*12],6,'cone')
   }
  }
 })
 const head=group(hull,42,18-7*charge,0,0,.24*kick-.14*charge)
 rigid('kingHead'+lod,head,()=>{
  const {ball,rod,box}=kit(head)
  // Armored predator skull, angular brow crest & split armored jaws
  ball(0x8c3c24,0,0,0,43,42,42)
  box(0x3e4858,6,15,0,34,14,38,0,0,-.22)
  box(0x5a6778,12,20,0,22,8,28,0,0,-.28)
  box(0x301c26,18,-3,0,24,16,28)
  box(0x181824,29,-5,0,9,10,20)
  // Lower jaw plate
  box(0x3a4352,15,-14,0,22,8,22,0,0,.18)
  for(const s of [-1,1]){
   // Fierce glowing red eyes & brow guards
   box(0x1b202b,14,6,s*14,13,7,8,0,0,-.34)
   box(0xff5e36,16,5,s*16,10,4,5,0,0,-.34)
   // Curved double-segmented ivory/gold war horns
   rod(0x4c5666,[-4,11,s*14],[-16,29,s*28],13)
   rod(0xe6bc72,[-15,28,s*27],[-4,46,s*30],12)
   rod(0xfff0b8,[-4,46,s*30],[14,56,s*26],10,'cone')
   // Armored fangs & lower tusks
   rod(0xfff2d6,[22,-8,s*11],[27,-27,s*12],8,'cone')
   if(!u.distant)rod(0xe8c47a,[18,-13,s*14],[31,-8,s*18],6,'cone')
  }
 })
 const drop=stage===1?u.detach??1:0
 const peel=stage===2?u.detach??1:0
 const back=group(hull,-38*drop,-54*drop*drop,0,0,drop)
 if(stage===0||stage===1&&drop<1)rigid('kingBack'+lod,back,()=>{
  const {box,rod}=kit(back)
  for(let i=0;i<4;i++){
   box(0x485364,12-i*14,35-i*2,0,17,11,42,0,0,.16)
   box(0x28303e,12-i*14,39-i*2,0,12,4,34,0,0,.16)
   rod(0xdca048,[12-i*14,38-i*2,0],[0-i*14,60-i*3,0],12,'cone')
   if(!u.distant)for(const s of [-1,1])rod(0x6b7786,[10-i*14,35-i*2,s*16],[2-i*14,48-i*2,s*22],7,'cone')
  }
 })
 for(const s of [-1,1]){
  if(stage<2||peel<1){
   kit(hull).box(0xb57c30,22,25-56*peel*peel,s*(27+peel*26),32,23,7,-s*(.4+peel),0,-.22)
   if(!u.distant)kit(hull).box(0x4b5668,22,27-56*peel*peel,s*(30+peel*26),22,13,5,-s*(.4+peel),0,-.22)
  }
  if(stage===2||charge){
   kit(hull).box(0xff6945,22,19,s*29,24,4+6*charge,4,0,0,-.36)
   kit(hull).box(0xff9c38,2,16,s*27,20,3+4*charge,3,0,0,.12)
  }
 }
}
