import {mid} from '../battle/map.js'
import {air,vehicle} from '../battle/catalog.js'

// Intersect the outward extension of the lane with the last rendered frustum.
// The vertical envelope covers the shadow, model, elevation and health bar.
// A point already outside a padded plane stays at its authored position.
export function entryDistance(planes,heading,d,k,bossScale=0){
 if(!planes)return d
 const dx=Math.cos(heading),dz=Math.sin(heading)
 const x=mid+dx*d/.17,z=dz*d/.17
 const high=air(k)?850:bossScale?540:vehicle(k)?310:245
 const pad=bossScale?380:air(k)?295:vehicle(k)?190:145
 let extra=Infinity
 for(const p of planes){
  const n=p.normal
  const edge=n.x*x+n.z*z+p.constant+Math.max(n.y*high,-n.y*60)+pad
  if(edge<=0)return d
  const outward=-(n.x*dx+n.z*dz)
  if(outward>0)extra=Math.min(extra,edge/outward)
 }
 return Number.isFinite(extra)?d+.17*(extra+30):d
}

// Take a snapshot at spawn. Panning later must never drag a unit with the lens.
export function startIngress(e,heading,planes){
 const d=entryDistance(planes,heading,e.d,e.k,e.bossScale)
 if(d<=e.d)return
 e.entryEnd=e.d
 e.entryX=Math.cos(heading);e.entryY=Math.sin(heading)*15/17
 e.d=d;e.x=e.entryX*d;e.y=e.entryY*d
 e.yaw=heading+Math.PI
}

// One planted half-cycle travels two leg reaches. Keep visual stride
// independent from the phase used by combat timers and formation logic.
export function advanceStride(e,distance){
 const reach=e.k===22?12*1.95:e.k===56||e.k===59||e.k===60?13:0
 if(!reach)return
 const span=2*reach*.85*.17*(e.bossScale||1)
 e.walkPhase=(e.walkPhase??e.phase)+distance*Math.PI/span
}

// The camera determines spawn distance only, never march speed.
export function advanceIngress(e,dt,speed){
 const left=e.d-e.entryEnd
 const step=Math.min(left,dt*speed)
 e.d=step>=left?e.entryEnd:e.d-step
 e.x=e.entryX*e.d;e.y=e.entryY*e.d
 advanceStride(e,step)
 e.phase+=step*(vehicle(e.k)?.45:.529)
 e.moving=step>0
 if(vehicle(e.k)&&!air(e.k))e.drive=speed
 if(e.d<=e.entryEnd)e.entryEnd=null
}
