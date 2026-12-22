import {glowColor} from './energy.js'

const dxs=new Float32Array(32),dzs=new Float32Array(32)
for(let i=0;i<32;i++){
 dxs[i]=Math.cos(i*2.4)
 dzs[i]=Math.sin(i*2.4)
}
// Append to the existing wing-trail buffer. Gameplay never depends on free FX slots.
export function fireTrails(buffer,tint,start,{shots,events},detail){
 let n=start
 for(const s of shots){
  if(!s.arc||!s.origin||s.effect>=2||s.mode==='flame'||s.mode==='bomb')continue
  const t=s.age/s.duration
  const segments=detail<.8?3:6
  if(n+2*segments>buffer.count)break
  const o=s.origin,span=Math.min(t,.19)
  const dx=s.x-o[0],dy=s.end*.85/.48-o[1],dz=s.y-o[2]
  let x,y,z
  for(let i=0;i<=segments;i++){
   const u=t-span*(1-i/segments)
   const X=o[0]+dx*u,Y=o[1]+dy*u+4*s.arc*u*(1-u),Z=o[2]+dz*u
   if(i){
    const fade=i/segments
    buffer.setXYZ(n,x,y,z);buffer.setXYZ(n+1,X,Y,Z)
    for(let j=0;j<2;j++)tint.setXYZ(n++,fade,fade*(s.hostile ? .21 : .71),fade*.19)
   }
   x=X;y=Y;z=Z
  }
 }
 for(const e of events){
  if(e.wreck||e.age<0||e.age>.28||e.mode==='repair'||e.mode==='smoke')continue
  const large=e.radius>=57,c=glowColor(e.mode)
  const f=e.age/(large ? .28 : .17)
  if(f>=1)continue
  const count=detail<.8?(large?5:2):(large?11:4)
  if(n+count*2>buffer.count)break
  const h=(e.alt||0)*1.77+6,seed=(e.x*.51+e.y*.37)|0
  for(let i=0;i<count;i++){
   const j=(i+seed)&31
   const fade=1-f*(1+(j%4)*.12)
   if(fade<=0)continue
   const r=(12+e.radius)*(.72+(j%5)*.24)
   const dx=r*dxs[j],dz=r*dzs[j],rise=.77+(j%3)*.4
   const a=Math.max(0,f-.24*fade)
   buffer.setXYZ(n,e.x+dx*a,h+r*a*(rise-a),e.y+dz*a)
   tint.setXYZ(n++,fade*(c?c[0]:1),fade*(c?c[1]:.33),fade*(c?c[2]:.025))
   buffer.setXYZ(n,e.x+dx*f,h+r*f*(rise-f),e.y+dz*f)
   tint.setXYZ(n++,fade,fade,fade*(c?1:.54))
  }
 }
 return n
}
