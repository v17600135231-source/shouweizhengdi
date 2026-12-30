import {cameraBlend} from '../battle/performance.js'
import {mid} from '../battle/map.js'

const home=3950,near=1500,far=7800,rad=Math.PI/180
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
export function elevation(d){
 return d<home ? .68-(home-d)/(home-near)*(.68-25*rad) : .68+(d-home)/(far-home)*(65*rad-.68)
}

// Input updates targets only. Commit one pose per frame, including the ground
// point held under the fingers as the lens, pitch and bearing change.
export function fieldCamera(world){
 let limit=1450
 let angle=0,distance=home,x=mid,z=0,lift=0,targetLift=0,gesture=null,resetting=null
 let range=home,heading=0,vx=0,vz=0,active=false,dirty=true,drift=0
 const pin={x:0,z:0,u:0,v:0,limit}
 function setHeight(h,immediate=false){
  const next=Math.max(0,h||0)
  if(immediate){
   if(Math.abs(lift-next)>.05||Math.abs(targetLift-next)>.05)dirty=true
   lift=targetLift=next
   return
  }
  if(Math.abs(targetLift-next)>.1){targetLift=next;dirty=true}
 }
 function stop(){
  gesture=resetting=null;active=false;vx=vz=drift=0
  range=distance;heading=angle;dirty=Math.hypot(x-mid,z)>limit
 }
 function begin(ax,ay,bx,by,now){
  stop()
  const u=(ax+bx)/2,v=(ay+by)/2
  const [gx,gz]=world.ground(u,v)
  pin.x=gx;pin.z=gz
  pin.u=u;pin.v=v
  gesture={u,v,span:Math.max(12,Math.hypot(bx-ax,by-ay)),a:Math.atan2(by-ay,bx-ax),
   twist:0,rotate:false,zoom:false,pan:false,last:now,prevX:x,prevZ:z}
  active=true
 }
 function move(ax,ay,bx,by,now){
  const g=gesture
  if(!g||!active)return
  const u=(ax+bx)/2,v=(ay+by)/2,span=Math.hypot(bx-ax,by-ay)
  if(span<12)return
  const a=Math.atan2(by-ay,bx-ax)
  g.twist+=wrap(a-g.a);g.a=a
  if(Math.hypot(u-g.u,v-g.v)>4)g.pan=true
  if(Math.abs(span-g.span)>Math.max(5,g.span*.035))g.zoom=true
  if(Math.abs(g.twist)>4*rad)g.rotate=true
  if(g.pan){g.u=u;g.v=v}
  if(g.zoom){range=clamp(range*g.span/span,near,far);g.span=span}
  if(g.rotate){heading+=g.twist;g.twist=0}
  g.last=now
  dirty=g.pan||g.zoom||g.rotate
 }
 function end(now){
  active=false
  if(!gesture)return
  if(!gesture.pan||now-gesture.last>90)vx=vz=0
  else if(Math.hypot(vx,vz)>30)drift=.29
  dirty=true
 }
 function wheel(u,v,delta){
  const target=clamp(range*Math.exp(clamp(delta,-400,400)*.0016),near,far)
  begin(u-50,v,u+50,v,0)
  range=target;end(0)
 }
 function flyTo(tx,tz,target,turn,duration){
  stop()
  resetting={turn,distance,x,z,tx,tz,t:0,duration}
  range=target;dirty=true
 }
 function reset(immediate=false){
  if(!immediate)return flyTo(mid,0,home,wrap(angle),.52)
  stop()
  x=mid;z=angle=heading=0;distance=range=home;dirty=true
 }
 function focus(tx,tz,immediate=false){
  const factor=limit/Math.max(limit,Math.hypot(tx-mid,tz))
  tx=mid+(tx-mid)*factor;tz*=factor
  if(!immediate)return flyTo(tx,tz,distance,0,.22)
  stop()
  x=tx;z=tz;dirty=true
 }
 // Smooth keyboard pan/rotate/zoom in screen-aligned coordinates for PC play.
 function nudge(right,forward,turn,zoom,dt){
  if(!right&&!forward&&!turn&&!zoom)return false
  dt=clamp(dt>0?dt:1/60,.001,.065)
  stop()
  if(right||forward){
   const len=Math.hypot(right,forward)
   const rx=right/len,fz=forward/len
   const step=distance*.62*dt
   const sin=Math.sin(angle),cos=Math.cos(angle)
   let nx=x+(cos*rx-sin*fz)*step,nz=z+(-sin*rx-cos*fz)*step
   const radius=Math.hypot(nx-mid,nz)
   if(radius>limit){
    const factor=limit/radius
    nx=mid+(nx-mid)*factor;nz*=factor
   }
   x=nx;z=nz
  }
  if(turn)angle=heading=wrap(angle+turn*1.45*dt)
  if(zoom)distance=range=clamp(distance*Math.exp(zoom*1.15*dt),near,far)
  dirty=true
  return true
 }
 function update(ms,resized){
  if(!dirty&&!resized)return false
  const dt=clamp(ms>0?ms/1000:1/60,.001,.065)
  let anchor=null
  dirty=false
  if(resetting){
   const r=resetting
   r.t=Math.min(1,r.t+dt/r.duration)
   const f=(1-r.t)**3
   angle=heading-r.turn*(1-f);distance=range+(r.distance-range)*f
   x=r.tx+(r.x-r.tx)*f;z=r.tz+(r.z-r.tz)*f
   if(!f)resetting=null
   else dirty=true
  }else if(gesture){
   const g=gesture,b=cameraBlend(dt*1000*1.6)
   angle+=(heading-angle)*b;distance+=(range-distance)*b
   pin.u+=(g.u-pin.u)*b;pin.v+=(g.v-pin.v)*b
   if(Math.abs(angle-heading)<.0005&&Math.abs(distance-range)<.5&&Math.hypot(g.u-pin.u,g.v-pin.v)<.12){
    angle=heading;distance=range;pin.u=g.u;pin.v=g.v
   }else dirty=true
   if(drift>0){
    const f=Math.exp(-dt*14)
    pin.x+=vx*(1-f)/14;pin.z+=vz*(1-f)/14
    vx*=f;vz*=f;drift=Math.max(0,drift-dt)
    if(drift>0)dirty=true
   }
   anchor=pin
  }
  // Let the grip stretch slightly at the perimeter, then ease back inside.
  if(!active&&!anchor&&!resetting){
   const radius=Math.hypot(x-mid,z)
   if(radius>limit){
    const factor=(limit+(radius>limit+.5?(radius-limit)*Math.exp(-dt*20):0))/radius
    x=mid+(x-mid)*factor;z*=factor;drift=0;dirty=radius>limit+.5
   }
  }
  if(Math.abs(targetLift-lift)>.15){
   lift+=(targetLift-lift)*cameraBlend(dt*1000*1.1)
   if(Math.abs(targetLift-lift)<=.15)lift=targetLift
   else dirty=true
  }else lift=targetLift
  const pose=world.view(angle,elevation(distance),distance,x,z,anchor,lift)
  x=pose.x;z=pose.z
  if(gesture){
   const g=gesture
   if(active&&g.pan){
    vx=clamp((x-g.prevX)/dt,-3500,3500);vz=clamp((z-g.prevZ)/dt,-3500,3500)
    if(g.rotate||g.zoom)vx=vz=0
   }
   g.prevX=x;g.prevZ=z
   if(!active&&!dirty){gesture=null;dirty=Math.hypot(x-mid,z)>limit}
  }
  return dirty
 }
 function bounds(radius){pin.limit=limit=radius;dirty=true}
 return {bounds,setHeight,begin,move,end,wheel,nudge,reset,focus,stop,update,pose:()=>({x,z,y:lift,angle,distance,pitch:elevation(distance)}),get x(){return x},get z(){return z},get y(){return lift},get range(){return range},get moving(){return dirty},get touching(){return active}}
}
