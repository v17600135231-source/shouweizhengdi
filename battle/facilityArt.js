import {prefabs} from '../mini/buildings/models.js'

// Shared geometry tools. Called only on the first bake of each model.
export function facilityArt(id,box,tube,part){
 const dark=0x162633,steel=0x415564,light=0x8195a1,blue=0x206c94,white=0xd1e2de
 const gold=0xffb22d,aqua=0x41ebee,red=0xce4335,green=0x4d7265,violet=0x9380ff
 const pair=[-1,1]
 const disk=(c,x,y,z,d,h)=>tube(c,x,y,z,d,h,d)
 const rim=(x,y,z,d,c)=>{
  disk(dark,x,y,z,d,10);disk(c,x,y+5,z,d+2,4);disk(steel,x,y+9,z,d-5,5)
 }
 const mast=(x,z,y,h,c)=>{
  disk(dark,x,y+6,z,22,12);disk(light,x,y+h/2,z,7,h)
  disk(c,x,y+h,z,10,9)
 }
 const cabin=(x,z,w,d,h,c)=>{
  box(dark,x,24+h/2,z,w+4,h,d+4)
  box(c,x,24+h*.35,z,w,h*.7,d+6)
  box(light,x,h+24,z,w+8,5,d+8)
  box(steel,x,h+28,z,w,4,d)
  for(const side of pair){
   box(aqua,x,h+16,z+side*(d/2+2),w-9,6,3)
   for(let i=-1;i<2;i++)box(dark,x+i*w*.25,h+16,z+side*(d/2+3),3,9,3)
   box(steel,x+side*w*.5,h*.5+24,z,6,h,d+2)
  }
 }
 const crate=(x,y,z,c)=>{
  box(c,x,y,z,37,26,30)
  for(const s of pair)box(dark,x+s*11,y,z,4,28,32)
  box(gold,x,y,z+16,9,5,2)
 }
 const cross=(x,y,z,c)=>{
  box(c,x,y,z,39,3,12);box(c,x,y,z,12,3,39)
 }
 const crane=(c,h)=>{
  for(const s of pair){
   box(c,s*53,h/2+21,-12,13,h,19)
   box(steel,s*53,31,-12,25,20,37)
  }
  box(dark,0,h+21,-12,137,17,23)
  box(c,0,h+24,1,139,9,6)
  box(light,4,h+2,-10,6,30,6)
  disk(dark,4,h-11,-10,36,12)
 }
 // The rotating antenna shares the stationary tower's deck.
 if(part!=='dish'){
  for(const [y,d,c] of [[5,184,dark],[12,176,steel],[18,164,dark]])disk(c,0,y,0,d,8)
  for(const s of pair)for(let j=-1;j<=1;j++)box(j?gold:light,j*18,22,75*s,12,3,5)
 }
 prefabs[id]({part,box,tube,dark,steel,light,blue,white,gold,aqua,red,green,violet,pair,disk,rim,mast,cabin,crate,cross,crane})
}
