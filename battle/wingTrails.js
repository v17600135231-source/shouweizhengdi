import {wingSpan,wingBack} from './fleetModels.js'
// Keep samples off the save and key them by aircraft, never by pooled render slot.
const span=.88,steps=18
export function wingTrails(buffer,tint){
 const histories=new WeakMap()
 let count=0
 function vertex(p,side,brightness){
  buffer.setXYZ(count,p.x+side*p.dx,p.h+side*p.dh,p.z+side*p.dz)
  tint.setXYZ(count++,brightness*.8,brightness*.93,brightness)
 }
 return (units,time,scale,enemyDetail)=>{
  count=0
  for(const u of units){
   if(u.k!==16||u.queued||u.crashed)continue
   const key=u.flightKey??u
   let trail=histories.get(key)
   if(!trail){
    trail={head:0,length:0,points:[]}
    histories.set(key,trail)
   }
   const points=trail.points
   if(time<trail.last||time-trail.last>span)trail.length=0
   trail.last=time
   if(!trail.length||time-trail.sample>=span/steps-1e-6){
    trail.head=(trail.head+1)%(steps+1)
    trail.sample=time
    trail.length=Math.min(steps+1,trail.length+1)
   }
   // Transform the two local wing tips through the jet's pitch, bank and yaw.
   const p=points[trail.head]??={}
   const yaw=u.yaw,bank=u.bank||0,pitch=u.pitch||0
   const c=Math.cos(yaw),s=Math.sin(yaw),cb=Math.cos(bank),sb=Math.sin(bank)
   const size=scale*(enemyDetail&&u.t?1.12:1)
   const offset=wingBack(u.spec?.hull)*size,spanWidth=wingSpan(u.spec?.hull)*size
   const back=offset*Math.cos(pitch),rise=offset*Math.sin(pitch)
   p.x=u.x+c*back-s*sb*rise
   p.z=u.y+s*back+c*sb*rise
   p.h=size*u.alt+cb*rise
   p.dx=-s*cb*spanWidth;p.dz=c*cb*spanWidth;p.dh=-sb*spanWidth
   p.time=time
   let prev=p,alpha=1
   for(let j=1;j<trail.length&&count+4<=buffer.count;j++){
    const next=points[(trail.head-j+steps+1)%(steps+1)]
    const fade=Math.max(0,1-(time-next.time)/span)
    vertex(prev,-1,alpha);vertex(next,-1,fade)
    vertex(prev,1,alpha);vertex(next,1,fade)
    if(!fade)break
    prev=next;alpha=fade
   }
  }
  return count
 }
}
