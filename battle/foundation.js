import {BufferGeometry,Float32BufferAttribute,Uint16BufferAttribute,Color,DataTexture,SRGBColorSpace,LinearFilter,NearestFilter} from 'three'

// Taur minimalist mid-slate stone-titanium citadel palette:
// serene matte monochrome gradation with zero neon noise and zero doors,
// grounding the fortress into the terrain while letting bright porcelain-white turrets pop.
const SWATCHES=[
 0x525c66, // 0: baseDark
 0x313840, // 1: groove
 0x707b86, // 2: wallLow
 0x828d98, // 3: wallMid
 0x95a0ab, // 4: wallHi
 0xb4bec8, // 5: bevel
 0x98a3ae, // 6: deck
 0x6d7883, // 7: socketRim
 0x454f59, // 8: socketPad
 0x68737e, // 9: plotSide
 0x8a95a0, // 10: plotTop
 0x727d88  // 11: plotPad
]
const C={
 baseDark:0,groove:1,wallLow:2,wallMid:3,wallHi:4,bevel:5,
 deck:6,socketRim:7,socketPad:8,plotSide:9,plotTop:10,plotPad:11
}

// 64x2 (512-byte) crisp swatch texture for indexed pedestal/plot meshes (zero vertex-color attribute).
export function citadelPalette(){
 const width=64,texels=new Uint8Array(width*2*4),tint=new Color()
 for(let i=0;i<SWATCHES.length;i++){
  tint.setHex(SWATCHES[i]).convertLinearToSRGB()
  for(const row of [0,width]){
   const n=(row+i)*4
   texels[n]=Math.round(tint.r*255)
   texels[n+1]=Math.round(tint.g*255)
   texels[n+2]=Math.round(tint.b*255)
   texels[n+3]=255
  }
 }
 const map=new DataTexture(texels,width,2)
 map.colorSpace=SRGBColorSpace
 map.magFilter=map.minFilter=NearestFilter
 map.needsUpdate=true
 return map
}

function makeBuilder(segs=24){
 const pos=[],norm=[],uv=[],idx=[]
 const uOf=slot=>(slot+.5)/64
 function pushV(x,y,z,nx,ny,nz,slot){
  const id=pos.length/3
  pos.push(x,y,z);norm.push(nx,ny,nz);uv.push(uOf(slot),.5)
  return id
 }
 function flatQuad(a,b,d,e,slot){
  const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2]
  const vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2]
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
  const nl=Math.hypot(nx,ny,nz)||1
  nx/=nl;ny/=nl;nz/=nl
  const i0=pushV(a[0],a[1],a[2],nx,ny,nz,slot)
  const i1=pushV(b[0],b[1],b[2],nx,ny,nz,slot)
  const i2=pushV(d[0],d[1],d[2],nx,ny,nz,slot)
  const i3=pushV(e[0],e[1],e[2],nx,ny,nz,slot)
  idx.push(i0,i1,i2,i0,i2,i3)
 }
 const hp=(i,r)=>[Math.sin(i*Math.PI/3)*r,Math.cos(i*Math.PI/3)*r]
 function hexBand(y0,r0,y1,r1,slot){
  for(let i=0;i<6;i++){
   const j=(i+1)%6
   const [x0,z0]=hp(i,r0),[x1,z1]=hp(j,r0),[x2,z2]=hp(j,r1),[x3,z3]=hp(i,r1)
   flatQuad([x0,y0,z0],[x1,y0,z1],[x2,y1,z2],[x3,y1,z3],slot)
  }
 }
 function hexCap(y,r,slot){
  const center=pushV(0,y,0,0,1,0,slot)
  const ring=[]
  for(let i=0;i<6;i++){
   const [x,z]=hp(i,r)
   ring.push(pushV(x,y,z,0,1,0,slot))
  }
  for(let i=0;i<6;i++)idx.push(center,ring[i],ring[(i+1)%6])
 }
 function cylDisk(y,r,slot){
  const center=pushV(0,y,0,0,1,0,slot)
  const ring=[]
  for(let i=0;i<segs;i++){
   const a=i/segs*Math.PI*2
   ring.push(pushV(Math.sin(a)*r,y,Math.cos(a)*r,0,1,0,slot))
  }
  for(let i=0;i<segs;i++)idx.push(center,ring[i],ring[(i+1)%segs])
 }
 function cylRing(y,rIn,rOut,slot){
  const inner=[],outer=[]
  for(let i=0;i<segs;i++){
   const a=i/segs*Math.PI*2,s=Math.sin(a),c=Math.cos(a)
   inner.push(pushV(s*rIn,y,c*rIn,0,1,0,slot))
   outer.push(pushV(s*rOut,y,c*rOut,0,1,0,slot))
  }
  for(let i=0;i<segs;i++){
   const j=(i+1)%segs
   idx.push(inner[i],outer[i],outer[j],inner[i],outer[j],inner[j])
  }
 }
 function finish(){
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(pos,3))
  g.setAttribute('normal',new Float32BufferAttribute(norm,3))
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setIndex(new Uint16BufferAttribute(idx,1))
  return g
 }
 return {hexBand,hexCap,cylDisk,cylRing,finish}
}

// Normalized X/Z (<=0.999 radius stays strictly inside shared hex edges while touching edge-to-edge).
export function hexPlotGeometry(){
 const b=makeBuilder(20)
 b.hexBand(0,.999,2.2,.990,C.plotSide)
 b.hexBand(2.2,.990,3.4,.960,C.bevel)
 b.hexCap(3.4,.960,C.plotTop)
 b.cylRing(3.55,.63,.67,C.socketRim)
 b.cylDisk(3.50,.63,C.plotPad)
 return b.finish()
}

// Tall pedestal crown (origin y=0 = deck height h): recessed dark shadow undercut + overhanging beveled slab + circular socket.
export function pedestalCapGeometry(){
 const b=makeBuilder(24)
 b.hexBand(-14,.994,-12,.955,C.groove)
 b.hexBand(-12,.955,-8,.955,C.groove)
 b.hexBand(-8,.955,-5.5,.999,C.wallMid)
 b.hexBand(-5.5,.999,-2.5,.999,C.wallHi)
 b.hexBand(-2.5,.999,1.5,.968,C.bevel)
 b.hexCap(1.5,.968,C.deck)
 b.cylRing(1.78,.65,.72,C.socketRim)
 b.cylDisk(1.74,.65,C.socketPad)
 return b.finish()
}

// Low outer-ring pedestal crown (origin y=0 = deck height h): crisp 45-degree chamfer + deck + circular socket.
export function pedestalLowCapGeometry(){
 const b=makeBuilder(24)
 b.hexBand(-2.5,.999,1.5,.968,C.bevel)
 b.hexCap(1.5,.968,C.deck)
 b.cylRing(1.78,.65,.72,C.socketRim)
 b.cylDisk(1.74,.65,C.socketPad)
 return b.finish()
}

// Minimalist recessed horizontal architectural reveal seam for tall monolithic shafts.
export function pedestalGrooveGeometry(){
 const b=makeBuilder(6)
 b.hexBand(-3,.998,-1.5,.968,C.groove)
 b.hexBand(-1.5,.968,1.5,.968,C.groove)
 b.hexBand(1.5,.968,3,.998,C.bevel)
 return b.finish()
}

// Places the crisp Taur stepped cap and horizontal reveal seams on each raised pedestal.
export function foundation(place,mat){
 const cap=pedestalCapGeometry(),lowCap=pedestalLowCapGeometry(),groove=pedestalGrooveGeometry()
 return (b,h,r)=>{
  if(h>26){
   place('pedCap',cap,mat,b.x,h,b.y,r,1,r)
   const span=h-24
   const segs=Math.max(1,Math.round(span/86))
   for(let s=1;s<segs;s++){
    place('pedGroove',groove,mat,b.x,10+s/segs*span,b.y,r,1,r)
   }
  }else{
   place('pedLowCap',lowCap,mat,b.x,h,b.y,r,1,r)
  }
 }
}

// Matte Taur mid-slate stone-titanium vertical shaft gradient + top circular socket fallback (for icons).
export function deckPalette(geometry){
 const width=64,texels=new Uint8Array(width*2*4),tint=new Color(),target=new Color()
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
 row(0,[[0,SWATCHES[C.baseDark]],[7,SWATCHES[C.wallLow]],[28,SWATCHES[C.wallMid]],[58,SWATCHES[C.wallHi]],[63,SWATCHES[C.wallHi]]])
 row(width,[[0,SWATCHES[C.socketPad]],[40,SWATCHES[C.socketPad]],[42,SWATCHES[C.socketRim]],[46,SWATCHES[C.deck]],[59,SWATCHES[C.deck]],[61,SWATCHES[C.bevel]],[63,SWATCHES[C.bevel]]])
 const {uv,position,normal}=geometry.attributes
 for(let i=0;i<position.count;i++){
  const top=normal.getY(i)>.5
  const u=top?Math.hypot(position.getX(i),position.getZ(i)):position.getY(i)+.5
  uv.setXY(i,(.5+u*(width-1))/width,top?.75:.25)
 }
 const map=new DataTexture(texels,width,2)
 map.colorSpace=SRGBColorSpace
 map.magFilter=map.minFilter=LinearFilter
 map.needsUpdate=true
 return map
}
