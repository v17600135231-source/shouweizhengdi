import {mounts} from '../battle/towers.js'
import {coreScale} from '../battle/defense.js'
import {mid} from '../battle/map.js'
import {air} from '../battle/catalog.js'

export const pivotHeight=195
export const barrelLength=95
export const enemyAltitude=k=>air(k)?(k===13?490:610):0
export const targetHeight=(k,scale)=>air(k)?enemyAltitude(k)*.85*1.12:scale?66*scale:36

// Traverse the shortest arc and hold fire until the barrel points at the target.
export function trackCore(g,target,lift,dt,launch=true){
 const x=target.x/.17,z=target.y/.15
 const yaw=Math.atan2(z,x)
 const [rawH,rawL]=mounts[g.tier??0]
 const height=rawH*coreScale,length=rawL*coreScale
 const pitch=Math.atan2(targetHeight(target.k,target.bossScale)-lift-height+4*(g.item?.arc||0),Math.hypot(x,z))
 const delta=yaw-(g.yaw||0)
 const turn=Math.atan2(Math.sin(delta),Math.cos(delta))
 const rise=pitch-(g.pitch||0)
 const limit=(v,s)=>Math.max(-s*dt,Math.min(s*dt,v))
 g.yaw=(g.yaw||0)+limit(turn,6.5)
 g.pitch=(g.pitch||0)+limit(rise,4)
 if(!launch||Math.abs(turn)>6.5*dt||Math.abs(rise)>4*dt)return null
 const reach=length*Math.cos(pitch)
 return [mid+reach*Math.cos(yaw),lift+height+length*Math.sin(pitch),reach*Math.sin(yaw)]
}
export function recoil(age){
 if(age<0||age>=.17)return 0
 return 12*(age<.03?age/.03:((.17-age)/.14)**2)
}
