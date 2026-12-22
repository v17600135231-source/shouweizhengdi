import {strideLength} from '../battle/motion.js'

// Formation distances use .17 units per world unit. The actor rig is scaled .85.
const phasePerUnit=2*Math.PI/(strideLength*.85*.17)
export function rollStep(u,dt,distance,speed,vehicle,turn=0){
 if(!(speed>0)){u.drive=0;return 0}
 const acceleration=vehicle?speed*2.1:speed*6
 const brake=vehicle?speed*2.6:speed*7
 const before=u.drive||0
 const target=Math.min(speed,Math.sqrt(2*brake*distance))*(vehicle?Math.max(0,1-Math.abs(turn)/1.25):1)
 const next=before+Math.max(-brake*dt,Math.min(acceleration*dt,target-before))
 const step=Math.min(distance,(before+next)*.5*dt)
 u.drive=step>=distance?0:next
 if(vehicle){
  const blend=Math.min(1,dt*8)
  u.pitchBody=((u.pitchBody||0)*(1-blend))+blend*.027*(next-before)/Math.max(.001,acceleration*dt)
  u.bankBody=(u.bankBody||0)*(1-blend)+blend*Math.max(-.048,Math.min(.048,turn*.09))*next/speed
 }
 return step
}
export function stride(u,step,seed=0){
 u.motionPhase=(u.motionPhase??seed)+step*phasePerUnit
}

// Used for orders and portal exits. Turn while braking before tight bends.
export function follow(u,dt,speed,truck,seed){
 u.moving=false
 const route=u.route
 if(!route?.length){u.drive=u.bankBody=u.pitchBody=0;return}
 const p=route[route.length-1]
 const dx=p.x-u.x,dz=(p.y-u.y)*17/15,d=Math.hypot(dx,dz)
 if(d<1e-8){u.x=p.x;u.y=p.y;route.pop();return}
 const angle=Math.atan2(dz,dx)
 u.yaw??=angle
 const raw=angle-u.yaw,turn=Math.atan2(Math.sin(raw),Math.cos(raw))
 const limit=dt*(truck?2.65:9)
 u.yaw+=Math.max(-limit,Math.min(limit,turn))
 if(Math.abs(turn)>1.3){u.drive=0;return}
 let stopping=d
 if(route.length>1){
  const next=route[route.length-2],x=next.x-p.x,z=(next.y-p.y)*17/15
  const straight=(x*dx+z*dz)/Math.max(.001,d*Math.hypot(x,z))
  if(straight>.05)stopping+=speed*straight
 }
 const step=Math.min(d,rollStep(u,dt,stopping,speed,truck,turn))
 if(step>=d){u.x=p.x;u.y=p.y;route.pop()}
 else{u.x+=dx*step/d;u.y+=dz*step/d*15/17}
 u.moving=step>0
 stride(u,step,seed)
}
