import * as T from 'three'
import {structureBuilder} from './structureGeometry.js'
import {upgrades} from '../mini/buildings/models.js'

// Shared industrial fittings. A stage emits only its new parts, so the
// animated assemblies and the final merged mesh use identical coordinates.
export function expansion(id,stage,{box,tube}){
 const ink=0x262c34,steel=0xd0d6dc,light=0x76818d,white=0xf2f5f8,blue=0xe8edf2
 const red=0xc8453b,green=0x5a7f74,gold=0xe89c3e,cyan=0x4bcbf0,violet=0x8c84e8
 const pair=[-1,1]
 const disk=(c,x,y,z,d,h)=>tube(c,x,y,z,d,h,d)
 function apron(c,z=82){
  box(steel,0,15,z,102,12,29)
  for(const i of pair){
   box(ink,i*42,25,z,18,15,26)
   box(c,i*42,34,z,16,4,22)
   box(light,i*18,22,z,24,3,4)
  }
 }
 // Front running lights keep stage four legible when the rear kit is occluded.
 if(stage===4)for(const s of pair){
  box(ink,s*42,42,82,12,13,13)
  box(cyan,s*42,51,82,14,6,14)
  box(light,s*42,56,82,13,4,13)
 }
 function bay(x,z,h,c,w=36,d=54){
  box(ink,x,10,z,w+6,13,d+5)
  box(c,x,h/2+10,z,w,h,d)
  box(light,x,h+11,z,w+3,5,d+3)
  box(ink,x,h+15,z,w-5,4,d-5)
  for(let i=-1;i<=1;i++)box(steel,x+i*w*.23,h+18,z,w*.14,4,d-11)
  box(ink,x,h*.66+8,z+d/2,w-4,14,5)
  box(cyan,x,h*.66+8,z+d/2+3,w-10,6,2)
 }
 function stack(x,z,h,c,w=29){
  disk(ink,x,h/2+5,z,w,h)
  for(const y of [18,h-8])disk(c,x,y,z,w+3,9)
  disk(steel,x,h+5,z,w+5,7)
  disk(c,x,h+11,z,w-6,6)
 }
 function tower(x,z,h,c){
  box(steel,x,h/2,z,19,h,21)
  box(ink,x,h,z,38,25,34)
  box(c,x,h+2,z,39,9,35)
  box(light,x,h+16,z,43,6,40)
  box(ink,x+10,h+29,z,4,24,4)
  box(red,x+10,h+43,z,7,6,7)
 }
 function array(x,y,z,c,w=62){
  box(steel,x,y/2,z,10,y,10)
  box(ink,x,y,z,w,30,10)
  for(let i=-2;i<=2;i++)box(c,x+i*w*.19,y,z+6,w*.14,22,3)
  box(light,x,y+17,z,w+3,4,13)
 }
 function gantry(z,h,c,w=84){
  for(const i of pair){
   box(steel,i*w,h/2,z,13,h,17)
   box(c,i*w,h*.65,z,16,25,19)
   box(ink,i*w,14,z,27,21,30)
  }
  box(c,0,h,z,w*2+21,17,19)
  box(ink,0,h-12,z,w*2,7,16)
  for(const i of pair)box(white,i*(w-12),h,z+10,18,6,3)
 }
 function dish(x,z,h,c,d=44){
  box(steel,x,h/2,z,11,h,11)
  tube(ink,x,h,z,d,10,d,.63)
  tube(c,x-4,h+6,z,d-3,6,d-3,.63)
  tube(light,x-10,h+15,z,5,22,5,.63)
 }
 function fin(x,z,h,c){
  const s=Math.sign(x)
  box(ink,x,13,z,34,18,31)
  box(steel,x,h/2,z,23,h,24,s*.13)
  box(c,x,h/2,z+13,9,h-12,4,s*.13)
  box(light,x-s*h*.06,h,z,30,9,29)
  box(c,x-s*h*.06,h+8,z,19,7,20)
 }
 function halo(y,c,d){
  disk(ink,0,y,0,d,11)
  disk(c,0,y+7,0,d+2,6)
  disk(steel,0,y+14,0,d-6,8)
  disk(c,0,y+22,0,d*.53,10)
 }
 upgrades[id]?.({box,tube,disk,ink,steel,light,white,blue,red,green,gold,cyan,violet,pair,apron,bay,stack,tower,array,gantry,dish,fin,halo},stage)
}


function stroke(t,a,b){
 const v=Math.max(0,Math.min(1,(t-a)/(b-a)))
 return v*v*(3-2*v)
}

// Only the added equipment moves. Keep the existing chassis stationary.
export function assembly(id,stage,material){
 const builders=new Map(),mat=material.clone()
 mat.clippingPlanes=[new T.Plane(new T.Vector3(0,1,0),0)]
 mat.clipShadows=true
 function emit(type){
  return (c,x,...rest)=>{
   const side=stage===3?Math.sign(x):0
   if(!builders.has(side))builders.set(side,structureBuilder())
   builders.get(side)[type](c,x,...rest)
  }
 }
 expansion(id,stage,{box:emit('box'),tube:emit('tube')})
 const parts=Array.from(builders,([side,builder])=>{
  const shape=builder.finish()
  shape.computeBoundingBox()
  const pivot=shape.boundingBox.getCenter(new T.Vector3())
  shape.translate(-pivot.x,-pivot.y,-pivot.z)
  return {shape,side,pivot}
 })
 const draw=(place,b,y,s=1)=>{
  const t=b.assembly
  mat.clippingPlanes[0].constant=-y-2
  const lock=stroke(t,.83,.9)-stroke(t,.9,.99)
  for(const {shape,side,pivot:p} of parts){
   const delay=side>0?.09:0
   const up=stroke(t,.04+delay,.69+delay)
   const open=1-stroke(t,.56+delay,.88+delay)
   const lift=(1-up)*(p.y*2+46)
   const x=b.x+(p.x+side*(10*open-3*lock))*s
   const z=b.y+(p.z+(stage===2?19:stage===4?-5:0)*open)*s
   const height=y+(p.y-lift+open*13-lock*3)*s
   place(shape,shape,mat,x,height,z,s,s,s,stage===5 ? .28*open : 0,-side*.26*open)
  }
 }
 return {draw,parts,mat}
}
