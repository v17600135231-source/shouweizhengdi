import {accents,baseLight} from './accents.js'
import {MeshBasicMaterial,BufferGeometry,Float32BufferAttribute,Uint16BufferAttribute,Color,DataTexture,SRGBColorSpace,LinearFilter} from 'three'
import {packStructure} from './defenseGeometry.js'
import {structureBuilder} from './structureGeometry.js'

const dark=0x121f29,steel=0x42596a,edge=0x829aaa,gold=0xffb43e
const lights=[baseLight,accents[0],accents[1]].map(s=>parseInt(s.slice(1),16))
const pair=[-1,1]

function belt(level,light){
 const {box,stripe,finish}=structureBuilder()
 for(const s of pair){
  box(0x233746,s*81,0,3,10,120,5)
  box(steel,s*76,0,5,6,119,6)
  box(0x213441,s*49,0,2,46,78,4)
  stripe(steel,s*49,0,5.8,39,71)
  stripe(light,s*49,23,7,34,level>=2?7:4)
 }
 box(dark,0,0,4,48,54,6)
 for(let j=-2;j<=2;j++)stripe(edge,0,j*9,8,38,3)
 if(level>=3)for(const s of pair)box(edge,s*26,0,9,7,75,4,s*.13)
 if(level>=4)stripe(light,0,-39,8,104,5)
 if(level===5)for(const s of pair)stripe(light,s*61,-9,9,5,40)
 return packStructure(finish(),true)
}

const faces=Array.from({length:6},(_,i)=>{
 const a=i*Math.PI/3
 return {x:Math.cos(a),z:Math.sin(a),yaw:Math.PI/2-a}
})
// Bake all six rails into one instance, including on enclosed buildings.
function rim(level,radius,light){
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
  strip(light,0,116,5,1,5.8,2.8)
  strip(edge,0,158,5,1,5,2)
  for(const sign of pair){
   strip(edge,sign*67,18,14,5,5.8)
   strip(light,sign*44,level>=3?26:19,15,5,5.8)
   if(level===5)strip(gold,sign*66,5,14,5,6.6)
  }
  for(let i=0;i<level;i++)strip(light,(i-(level-1)/2)*11,8,13,6,5.8)
 }
 const geometry=new BufferGeometry()
 geometry.setAttribute('position',new Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new Uint16BufferAttribute(colors,3,true))
 geometry.setIndex(indices)
 return geometry
}
export function foundation(place,material){
 const rims=[],panels=[],lit=new MeshBasicMaterial({vertexColors:true,toneMapped:false})
 return (b,h,r,clock)=>{
  if(!b.kind)lit.color.setScalar(clock==null?1:.83+.32*Math.sin(clock*2.3))
  if(h<8)return
  const level=b.kind===0?(b.tier??0)+1:b.level||1
  const group=b.kind===0?0:b.defense||b.kind>=5?2:1
  const key=group*6+level,light=lights[group]
  const rail=rims[key]??=rim(level,r,light)
  place('rim:'+key,rail,lit,b.x,h,b.y)
  if(h<32)return
  const distance=r*Math.sqrt(3)/2
  for(let i=0;i<6;i++){
   if(!(b.exposed&(1<<i)))continue
   const {x:dx,z:dz,yaw}=faces[i]
   const panel=panels[key]??=belt(level,light)
   place('panel:'+key,panel,material,b.x+dx*distance,h*.5,b.y+dz*distance,1,(h-6)/120,1,yaw)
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
 row(0,[[0,0x162632],[7,0x2a4052],[21,0x384d5e],[55,0x435c6b],[60,0x2e414f],[61,0x213442],[62,0x4c6577],[63,0x425867]])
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
