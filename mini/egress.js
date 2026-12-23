import {obstacles} from '../battle/obstacles.js'
import {follow} from './groundMotion.js'
import {tiles,padRadius} from './board.js'
import {routeGrid,gunReach,canAttack} from './command.js'

const origin={x:0,y:0}
const directions=Array.from({length:6},(_,i)=>({x:Math.cos(i*Math.PI/3),z:Math.sin(i*Math.PI/3)}))
const centers=[origin,...tiles]
const step=padRadius*Math.sqrt(3)
const neighbors=centers.map(p=>directions.map(d=>centers.findIndex(q=>
 Math.hypot(q.x-p.x-step*d.x,(q.y-p.y)*17/15-step*d.z)<.01)))

// The facades no longer determine spawn positions.
export function perimeter(r){
 const solid=[true,...r.land.map(t=>!!t?.name)]
 const faces=[]
 for(let i=0;i<solid.length;i++)if(solid[i]){
  let exposed=0
  neighbors[i].forEach((j,k)=>{if(!solid[j])exposed|=1<<k})
  faces.push({index:i-1,exposed})
 }
 return faces
}

// Main and 3D subpackages load separate copies of this module. Keep the
// queue on their shared run, non-enumerable so saves never capture paths.
export const departures=r=>r.portalQueue
export const clearDepartures=r=>delete r.portalQueue
function attach(r,active){
 Object.defineProperty(r,'portalQueue',{value:active,configurable:true})
}
export function handoff(from,to){
 const active=departures(from)
 // A saved roster without a live preview starts at its assigned posts.
 if(!active||(!active.presented&&!from.patrolPoses))return
 attach(to,active)
 clearDepartures(from)
}
const footprint=r=>r.land.map(t=>t?'1':'0').join('')
export function replan(r){
 const active=departures(r)
 if(!active?.size)return
 const changed=active.footprint!==footprint(r)
 const pending=[],moving=new Map()
 for(const [i,q] of active){
  const goal=r.formation[i],previous=q.route[0]
  if(!changed&&goal?.x===previous.x&&goal?.y===previous.y)continue
  active.delete(i)
  if(!goal)continue
  pending.push(i)
  if(q.age>=0)moving.set(i,q)
 }
 if(changed)active.portals.length=0
 if(pending.length)dispatch(r,0,0,pending,moving)
}
// Try twelve directions beyond all occupied plots. Keep the first stride
// clear and prefer the side away from hostiles when several lanes are free.
function openPortal(portals,targets,goal,enemies,visibility){
 const bearing=Math.atan2(goal.y*17/15,goal.x)
 let best=Infinity,pick
 for(let i=0;i<12;i++){
  const yaw=bearing+i*Math.PI/6,dx=Math.cos(yaw),dz=Math.sin(yaw)
  let r=visibility?96:62
  for(const t of targets)r=Math.max(r,t.x*dx+t.y*17/15*dz+padRadius+20)
  const x=dx*r,y=dz*r*15/17
  if(portals.some(p=>Math.hypot(x-p.x,(y-p.y)*17/15)<54))continue
  let cost=Math.hypot(x-goal.x,(y-goal.y)*17/15)
  for(const e of enemies)if(e.hp>0)cost+=Math.max(0,53-Math.hypot(x-e.x,(y-e.y)*17/15))*5
  if(visibility)cost+=visibility(x,y)
  if(cost<best){pick={x,y,yaw,dx,dz,age:0,until:0,size:0};best=cost}
 }
 if(pick)portals.push(pick)
 return pick
}

export function dispatch(r,first,delay=0,slots=null,moving=null,enemies=[],visibility=null){
 const targets=[{...origin,hp:1}]
 r.land.forEach((t,i)=>{if(t)targets.push({...tiles[i],hp:1})})
 const paths={},active=departures(r)??new Map()
 active.footprint=footprint(r)
 const portals=active.portals??=[]
 const total=(slots?.length??r.army.length)-first
 const limit=Math.min(3-portals.length,Math.ceil(total/4))
 // Pick sectors from the whole batch before assigning the nearest exit.
 if(!moving)for(let k=0;k<limit;k++){
  const goal=r.formation[first+Math.floor(k*total/limit)]
  if(goal)openPortal(portals,targets,goal,enemies,visibility)
 }
 for(let n=first;n<(slots?.length??r.army.length);n++){
  const i=slots?slots[n]:n,goal=r.formation[i]
  if(!goal)continue
  const {size}=goal,path=paths[size]??=routeGrid(targets,size,250,false,obstacles(r.zone))
  const previous=moving?.get(i)
  if(previous){
   const route=path(previous,goal,[])
   if(route){
    route.unshift(goal)
    previous.route=route;previous.clear=true
    active.set(i,previous)
    continue
   }
  }
  let portal
  if(!portals.length||moving&&portals.length<3)portal=openPortal(portals,targets,goal,enemies,visibility)
  if(!portal){
   let best=Infinity
   for(const p of portals){
    const cost=Math.hypot(p.x-goal.x,(p.y-goal.y)*17/15)+Math.max(0,p.until-p.age)*65+(visibility?visibility(p.x,p.y):0)
    if(cost<best){portal=p;best=cost}
   }
  }
  const {x,y,yaw,dx,dz}=portal
  // Fan out from a shared aperture so the first contact does not stack
  // the whole squad at the very same firing point.
  const lane=portal.lane??0
  const side=lane%2?1:-1
  const offset=side*Math.ceil(lane/2)*(size*2+2)
  portal.lane=(lane+1)%5
  const exit={x:x+dx*12-dz*offset,y:y+(dz*12+dx*offset)*15/17}
  const terrain=obstacles(r.zone)
  let route=!terrain.crosses(x,y*17/15,exit.x,exit.y*17/15,size)&&path(exit,goal,[])
  if(!route){
   exit.x=x+dx*10;exit.y=y+dz*10*15/17
   route=path(exit,goal,[])
  }
  if(!route)continue
  route.unshift(goal);route.push(exit)
  let wait=delay+.48
  for(const q of active.values())if(q.portal===portal)wait=Math.max(wait,(q.size+size+2)/(q.size>8?39:26)-q.age)
  if(!portal.size)portal.age=-delay
  // Re-energize a shared exit, even if the previous batch is still walking.
  portal.pulse=portal.age
  portal.size=Math.max(size,portal.size)
  portal.until=Math.max(portal.until,portal.age+wait+1.35)
  active.set(i,{portal,age:-wait,size,route,x,y,yaw,exit})
 }
 for(let i=portals.length-1;i>=0;i--)if(!portals[i].size)portals.splice(i,1)
 if(active.size&&!departures(r))attach(r,active)
}

// Hold the original path while the normal fire-control loop has a valid
// target. Never scan the enemy list a second time for marching reinforcements.
function engaged(u,radar,observer){
 const e=u.lock,w=u.item
 if(!(e?.hp>0)||!canAttack(w,e))return false
 const d=(u.x-e.x)**2+(u.y-e.y)**2
 return d<gunReach(u,radar,observer)**2&&(!w.minRange||d>=w.minRange**2)
}
export function travel(r,dt,units,radar=1,observer=0){
 const active=departures(r)
 if(!active)return false
 if(!units)active.presented=true
 const portals=active.portals
 for(let i=portals.length-1;i>=0;i--){
  const p=portals[i]
  p.age+=dt
  if(p.age>=p.until)portals.splice(i,1)
 }
 for(const [i,q] of active){
  const u=units?.[i]
  if(u?.route?.length||u?.focus){
   active.delete(i)
   if(u)u.arriving=u.deploying=false
   continue
  }
  if(q.age<0&&q.age+dt>=0)q.portal.pulse=q.portal.age
  q.age+=dt
  if(q.age<0){
   if(u){u.deploying=true;u.arriving=false}
   continue
  }
  if(q.clear&&u&&engaged(u,radar,observer)){
   q.moving=false;q.drive=q.pitchBody=q.bankBody=0
   q.yaw=u.yaw??q.yaw
  }else{
   follow(q,Math.min(dt,q.age),q.size>8?39:26,q.size>8,i)
  }
  // End protection shortly after crossing the plane, even on a wide fan.
  if(!q.clear&&(q.route[q.route.length-1]!==q.exit||
     (q.x-q.portal.x)**2+((q.y-q.portal.y)*17/15)**2>=16**2))q.clear=true
  if(u){
   u.x=q.x;u.y=q.y;u.yaw=q.yaw;u.motionPhase=q.motionPhase
   u.moving=q.moving;u.bankBody=q.bankBody;u.pitchBody=q.pitchBody
   u.deploying=!q.clear;u.arriving=q.clear
  }
  if(!q.route.length){
   active.delete(i)
   if(u)u.arriving=u.deploying=false
  }
 }
 if(!active.size&&!portals.length)clearDepartures(r)
 return !!departures(r)
}
