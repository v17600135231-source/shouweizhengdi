import {obstacles} from '../battle/obstacles.js'
import {rollStep,stride} from './groundMotion.js'
import {tiles,padRadius} from './board.js'

// Only the live preview owns these poses. Formation slots remain saveable anchors.
export function beginPreview(run){
 const poses=[]
 Object.defineProperty(run,'patrolPoses',{value:poses,configurable:true})
 return poses
}
export function takePosition(run,u){
 const m=run.patrolPoses?.[u.army]
 if(!m||m.start!=null||m.tx!==u.x||m.ty!==u.y)return
 u.x=m.x;u.y=m.y;u.yaw=m.yaw;u.motionPhase=m.motionPhase
 if(m.walk){u.walk={...m.walk};u.drive=m.drive}
}

function random(p){
 p.seed=(Math.imul(p.seed,1664525)+1013904223)>>>0
 return p.seed/4294967296
}
const aspect=17/15
function clear(u,x,y,dx,dz,l2,radius){
 const rx=u.x-x,rz=(u.y-y)*aspect
 const t=Math.min(1,Math.max(0,(rx*dx+rz*dz)/l2))
 return (rx-t*dx)**2+(rz-t*dz)**2>=radius*radius-.001
}
const core={x:0,y:0}
function open(r,peers,u,dx,dz,l2){
 const radius=padRadius+u.size
 if(obstacles(r.zone).crosses(u.x,u.y*aspect,u.x+dx,u.y*aspect+dz,u.size))return false
 if(!clear(core,u.x,u.y,dx,dz,l2,radius))return false
 for(let i=0;i<r.land.length;i++)
  if(r.land[i]&&!clear(tiles[i],u.x,u.y,dx,dz,l2,radius))return false
 for(const v of peers){
  if(!v||v===u||v.flight||v.deploying)continue
  if(!clear(v,u.x,u.y,dx,dz,l2,u.size+v.size))return false
 }
 return true
}

// Choose short clear segments only when idle. No path search or frame allocations.
export function wander(r,peers,u,i,dt){
 const truck=u.size>8
 const p=u.walk??={x:u.x,y:u.y,seed:Math.imul(i+31,2654435761)^r.mission?.seed,
  wait:.04+(i*.713%1)*1.25,remaining:0}
 u.moving=false
 if((p.wait-=dt)>0)return
 if(!p.remaining){
  p.wait=.45
  for(let n=0;n<6;n++){
   const angle=random(p)*Math.PI*2,radius=(truck?32:23)*(.62+.38*random(p))
   const dx=p.x+Math.cos(angle)*radius-u.x,dz=(p.y-u.y)*aspect+Math.sin(angle)*radius
   const l2=dx*dx+dz*dz
   if(l2<100||!open(r,peers,u,dx,dz,l2))continue
   p.remaining=Math.sqrt(l2);p.dx=dx/p.remaining;p.dz=dz/p.remaining
   p.angle=Math.atan2(dz,dx);p.wait=0
   break
  }
  if(!p.remaining)return
 }
 u.yaw??=Math.atan2(u.y*aspect,u.x)
 const delta=p.angle-u.yaw,turn=Math.atan2(Math.sin(delta),Math.cos(delta))
 const limit=dt*(truck?2.1:4.8)
 u.yaw+=Math.max(-limit,Math.min(limit,turn))
 if(Math.abs(turn)>.28)return
 const step=rollStep(u,dt,p.remaining,truck?18:12,truck,turn)
 const x=u.x+p.dx*step,y=u.y+p.dz*step/aspect
 for(const v of peers){
  if(!v||v===u||v.flight||v.deploying)continue
  if((v.x-x)**2+((v.y-y)*aspect)**2<(u.size+v.size)**2){
   u.drive=0;p.remaining=0;p.wait=.5+random(p);return
  }
 }
 u.x=x;u.y=y;u.moving=true
 stride(u,step,i)
 p.remaining-=step
 if(!p.remaining)p.wait=.55+random(p)*1.65
}

// Resolve patrols after targeting. An idle unit needs no second enemy scan.
export function patrolIdle(b,dt){
 for(const u of b.units){
  if(u.flight||u.deploying||u.arriving||u.route?.length||u.focus||(u.moving&&!u.walk))continue
  if(u.offline||u.sleeping||u.lock?.hp>0||u.fired>b.visualTime-.55||
     (u.item.stationary&&!u.item.damage&&b.enemies.length)){
   u.moving=false;u.drive=u.pitchBody=u.bankBody=0
   continue
  }
  wander(b.r,b.units,u,u.army,dt)
 }
}
