import {air,vehicle} from '../battle/catalog.js'
import {advanceStride} from './ingress.js'
import {routeGrid} from './command.js'

const aspect=17/15
export const bodyRadius=e=>e.boss?26:vehicle(e.k)?19:7
// Skill summons can land beside an outcrop. Move the spawn along its own ray.
export function clearSpawn(b,e){
 if(!b.terrain||air(e.k)||e.d<196)return
 const size=bodyRadius(e)
 const entry=e.entryEnd!=null
 // If the frustum edge falls inside a sealed pocket, find a reachable
 // spawn farther out before the unit becomes visible.
 while(e.d<=550){
  if(!b.terrain.blocked(e.x,e.y*aspect,size+1)){
   if(!entry)return
   const x=e.entryX*e.entryEnd,y=e.entryY*e.entryEnd
   if(!b.terrain.crosses(e.x,e.y*aspect,x,y*aspect,size)){
    e.checkedEntry=true
    return
   }
   const route=plan(b,e,x,y,size,true)
   if(route){
    e.bypass=route;e.checkedEntry=true
    return
   }
  }
  const scale=(e.d+12)/e.d
  e.x*=scale;e.y*=scale;e.d+=12
 }
}

// Reuse the occupancy grid and flood-fill buffers per footprint per battle.
function plan(b,e,x,y,size,exact){
 const plans=b.bypassPlans??={}
 const path=plans[size]??=routeGrid([],size,590,false,b.terrain)
 const route=path(e,{x,y},[])
 if(!route)return
 const last=route[0]
 if(!b.terrain.crosses(last.x,last.y*aspect,x,y*aspect,size))route.unshift({x,y})
 else if(exact)return
 return route
}

export function detour(b,e,x,y,speed,dt){
 const terrain=b.terrain
 if(!terrain||air(e.k))return false
 const size=bodyRadius(e)
 if(!e.bypass){
  if(!terrain.crosses(e.x,e.y*aspect,x,y*aspect,size))return false
  e.bypass=plan(b,e,x,y,size,e.entryEnd!=null)
  if(!e.bypass)return false
 }
 const q=e.bypass.at(-1),dx=q.x-e.x,dz=(q.y-e.y)*aspect
 const distance=Math.hypot(dx,dz),step=Math.min(distance,speed*dt)
 if(distance){
  e.x+=dx*step/distance;e.y+=dz*step/distance/aspect
  e.yaw=Math.atan2(dz,dx)
  advanceStride(e,step)
  e.phase+=step*(vehicle(e.k)?.45:.529)
 }
 e.moving=step>0
 e.d=Math.hypot(e.x,e.y*aspect)
 if(step>=distance){
  e.bypass.pop()
  if(!e.bypass.length)e.bypass=null
 }
 return true
}
