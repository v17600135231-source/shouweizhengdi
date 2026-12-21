import {BufferGeometry,Float32BufferAttribute,Uint16BufferAttribute,Color,DataTexture,SRGBColorSpace,LinearFilter} from 'three'
import {structureBuilder} from './structureGeometry.js'

const dark=0x121f29,steel=0x42596a,edge=0x829aaa,gold=0xffb43e,cyan=0x58f3ee
const accent=[0,0x79adcc,0xffb43e,0x54dbe1,0xffb43e,0x50ffe5]
const pair=[-1,1]

// World-space facade panels face local +Z. The shutter travels along local X.
function portal(level){
 const {box,stripe,finish}=structureBuilder(),trim=accent[level]
 box(0x07141c,0,49,2,134,98,4)
 box(steel,0,2,13,154,4,28)
 // Recessed guide lights and depth bands visible behind the opening leaves.
 for(const sign of pair){
  stripe(0x163344,sign*53,48,4.6,9,88)
  stripe(cyan,sign*51,44,5,3,43)
  stripe(0x205465,sign*40,65,4.6,3,39)
 }
 stripe(0x204457,0,87,4.8,94,4)
 for(const s of pair){
  box(dark,s*70,54,5,25,108,13)
  box(steel,s*70,55,13,18,104,9)
  box(edge,s*61,48,16,4,94,6)
  stripe(trim,s*69,72,18,6,42)
  box(dark,s*72,19,17,23,36,12)
  for(let j=0;j<3;j++)stripe(gold,s*72,9+j*10,24,18,4,-s*.36)
  stripe(cyan,s*51,99,16,15,6)
  if(level>=3){
   box(edge,s*70,105,10,30,13,15)
   box(trim,s*70,113,11,26,5,14)
  }
 }
 box(dark,0,102,8,127,20,14)
 box(steel,0,111,9,119,8,13)
 for(let i=0;i<level;i++)stripe(trim,(i-(level-1)/2)*11,102,16,7,9,.32)
 if(level>=4)box(trim,0,116,9,88,3,12)
 if(level===5)for(const s of pair)box(edge,s*44,115,13,28,9,11,s*.18)
 return finish()
}
function shutter(){
 const {box,stripe,finish}=structureBuilder()
 box(0x263948,0,47,6,59,90,4)
 for(let j=0;j<5;j++){
  stripe(j%2?0x465f70:0x3c5163,0,12+17*j,9,54,14)
  stripe(edge,0,17+17*j,10,50,2)
 }
 box(dark,0,47,12,12,87,3)
 for(const s of pair)stripe(gold,0,49+s*6,14,9,8)
 return finish()
}
function belt(level){
 const {box,stripe,finish}=structureBuilder()
 for(const s of pair){
  box(0x233746,s*81,0,3,10,120,5)
  box(steel,s*76,0,5,6,119,6)
  box(0x213441,s*49,0,2,46,78,4)
  stripe(steel,s*49,0,5.8,39,71)
  if(level>=2)stripe(accent[level],s*49,23,7,34,5)
 }
 box(dark,0,0,4,48,54,6)
 for(let j=-2;j<=2;j++)stripe(edge,0,j*9,8,38,3)
 if(level>=3)for(const s of pair)box(edge,s*26,0,9,7,75,4,s*.13)
 if(level>=4)stripe(accent[level],0,-39,8,104,5)
 if(level===5)for(const s of pair)stripe(cyan,s*61,-9,9,5,40)
 return finish()
}

const faces=Array.from({length:6},(_,i)=>{
 const a=i*Math.PI/3
 return {x:Math.cos(a),z:Math.sin(a),yaw:Math.PI/2-a}
})
// Bake all six rails into one instance, including on enclosed buildings.
function rim(level,radius){
 const positions=[],colors=[],indices=[],color=new Color()
 const d=radius*Math.sqrt(3)/2
 for(const {x,z} of faces){
  // Baked chamfer and inset light strips. No hidden bottom or end caps.
  function strip(tint,center,width,inset,outer,y0,y1=y0){
   const start=positions.length/3
   color.setHex(tint)
   for(const s of pair){
    const u=center+s*width*.5
    for(const r of [inset,outer]){
     positions.push(x*(d-r)+z*u,r===inset?y0:y1,z*(d-r)-x*u)
     colors.push(Math.round(color.r*65535),Math.round(color.g*65535),Math.round(color.b*65535))
    }
   }
   indices.push(start,start+1,start+2,start+2,start+1,start+3)
  }
  strip(dark,0,158,18,14,1.6,5)
  strip(0x2c4353,0,158,14,5,5)
  strip(edge,0,158,5,1,5,2)
  for(const sign of pair){
   strip(edge,sign*67,18,14,5,5.8)
   if(level>=3)strip(accent[level],sign*44,19,12,6,5.8)
   if(level===5)strip(gold,sign*66,5,14,5,6.6)
  }
  for(let i=0;i<level;i++)strip(accent[level],(i-(level-1)/2)*11,8,13,6,5.8)
 }
 const geometry=new BufferGeometry()
 geometry.setAttribute('position',new Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new Uint16BufferAttribute(colors,3,true))
 geometry.setIndex(indices)
 return geometry
}
export function foundation(place,material){
 const rims=[],portals=[],panels=[],leaf=shutter()
 return (b,h,r)=>{
  if(h<8)return
  const level=b.kind===0?(b.tier??0)+1:b.level||1
  const rail=rims[level]??=rim(level,r)
  place('rim:'+level,rail,material,b.x,h,b.y)
  const distance=r*Math.sqrt(3)/2
  const height=Math.min(1,(h-5)/120)
  for(let i=0;i<6;i++){
   if(!(b.exposed&(1<<i)))continue
   const {x:dx,z:dz,yaw}=faces[i],x=b.x+dx*distance,z=b.y+dz*distance
   if(i!==b.gate){
    const panel=panels[level]??=belt(level)
    place('panel:'+level,panel,material,x,h*.5,z,1,(h-6)/120,1,yaw)
    continue
   }
   const frame=portals[level]??=portal(level)
   place('portal:'+level,frame,material,x,0,z,1,height,1,yaw)
   const open=b.door||0
   if(open<1)for(const s of pair){
    const width=1-open,offset=s*(59-29.5*width)
    place('gateLeaf',leaf,material,x+dz*offset,0,z-dx*offset,width,height,1,yaw)
   }
  }
 }
}

// A single closed hex with a two-row palette instead of three overlapping
// cylinders. Side UVs follow height, top UVs follow distance from the center.
export function deckPalette(geometry){
 const width=64,texels=new Uint8Array(width*2*4),tint=new Color()
 function row(offset,stops){
  for(let i=1;i<stops.length;i++){
   const [a,from]=stops[i-1],[b,to]=stops[i]
   for(let j=a;j<=b;j++){
    tint.setHex(from).lerp(target.setHex(to),(j-a)/(b-a)).convertLinearToSRGB()
    const n=(offset+j)*4
    texels[n]=Math.round(tint.r*255)
    texels[n+1]=Math.round(tint.g*255)
    texels[n+2]=Math.round(tint.b*255)
    texels[n+3]=255
   }
  }
 }
 const target=new Color()
 row(0,[[0,0x162632],[7,0x2a4052],[21,0x384d5e],[55,0x435c6b],[60,0x2e414f],[61,0x213442],[62,0x68b6c4],[63,0x425867]])
 row(width,[[0,0x192a35],[34,0x344653],[48,0x657e8c],[55,0x708994],[63,0x455866]])
 const {uv,position,normal}=geometry.attributes
 for(let i=0;i<position.count;i++){
  const top=normal.getY(i)>.5
  const u=top?Math.hypot(position.getX(i),position.getZ(i)):position.getY(i)+.5
  uv.setXY(i,(.5+u*(width-1))/width,top ? .75 : .25)
 }
 const map=new DataTexture(texels,width,2)
 map.colorSpace=SRGBColorSpace
 map.magFilter=map.minFilter=LinearFilter
 map.needsUpdate=true
 return map
}
