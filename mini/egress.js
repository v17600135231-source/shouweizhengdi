import {tiles,padRadius} from './board.js'
import {routeGrid} from './command.js'
import {ease} from './transitions.js'

const origin={x:0,y:0}
const point=i=>i<0?origin:tiles[i]
const directions=Array.from({length:6},(_,i)=>({x:Math.cos(i*Math.PI/3),z:Math.sin(i*Math.PI/3)}))
const centers=[origin,...tiles]
const step=padRadius*Math.sqrt(3)
const neighbors=centers.map(p=>directions.map(d=>centers.findIndex(q=>
 Math.hypot(q.x-p.x-step*d.x,(q.y-p.y)*17/15-step*d.z)<.01)))

// Flood the empty cells from the boundary. Enclosed courtyards are not exits.
export function perimeter(r){
 const solid=[true,...r.land.map(t=>!!t?.name)]
 const outside=new Set()
 for(let i=1;i<solid.length;i++)if(!solid[i]&&neighbors[i].includes(-1))outside.add(i)
 for(const i of outside)for(const j of neighbors[i])if(j>0&&!solid[j])outside.add(j)
 const faces=[]
 for(let i=0;i<solid.length;i++){
  if(!solid[i])continue
  let gate=-1,exposed=0,best=-Infinity
  const p=centers[i]
  neighbors[i].forEach((j,k)=>{
   if(j>=0&&solid[j])return
   exposed|=1<<k
   if(j>=0&&!outside.has(j))return
   const d=directions[k],score=p.x*d.x+p.y*d.z*17/15
   if(score>best){best=score;gate=k}
  })
  if(i===0)gate=solid.includes(true,1)?-1:1
  faces.push({index:i-1,gate,exposed})
 }
 return faces
}

// Transient travel is deliberately separate from saved formation destinations.
const queues=new WeakMap()
export const departures=r=>queues.get(r)
export function handoff(from,to){
 const active=queues.get(from)
 if(!active?.presented)return
 queues.set(to,active)
 queues.delete(from)
}
const footprint=r=>r.land.map(t=>t?.name?'1':'0').join('')
export function replan(r){
 const active=queues.get(r)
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
 if(pending.length)dispatch(r,0,0,pending,moving)
}
export function dispatch(r,first,delay=0,slots=null,moving=null){
 const sites=perimeter(r),targets=sites.map(s=>({...point(s.index),hp:1}))
 const lanes=sites.filter(s=>s.gate>=0),paths={}
 const active=queues.get(r)??new Map()
 active.footprint=footprint(r)
 for(let n=first;n<(slots?.length??r.army.length);n++){
  const i=slots?slots[n]:n
  const goal=r.formation[i]
  if(!goal)continue
  const {size}=goal
  const path=paths[size]??=routeGrid(targets,size)
  // Re-route units already clear of the door from their current location.
  const previous=moving?.get(i)
  if(previous){
   const reroute=path(previous,goal,[])
   if(reroute){
    reroute.unshift(goal)
    previous.route=reroute
    active.set(i,previous)
    continue
   }
  }
  let best=Infinity,pick
  for(const {index,gate} of lanes){
   const p=point(index),d=directions[gate],radius=padRadius+size+2
   const x=p.x+radius*d.x,y=p.y+radius*d.z*15/17
   const score=Math.hypot(x-goal.x,(y-goal.y)*17/15)
   if(score>=best||targets.some(t=>Math.hypot(t.x-x,(t.y-y)*17/15)<radius-1))continue
   pick={index,gate,x,y};best=score
  }
  if(!pick)continue
  const {index,gate}=pick,d=directions[gate],p=point(index)
  const route=path(pick,goal,[])??[]
  route.unshift(goal)
  route.push(pick)
  const start=step/2+1
  let wait=delay+.24
  for(const q of active.values())if(q.index===index)wait=Math.max(wait,(q.size+size+2)/51-q.age)
  active.set(i,{index,gate,age:-wait,size,route,x:p.x+d.x*start,y:p.y+d.z*start*15/17,yaw:gate*Math.PI/3})
 }
 if(active.size)queues.set(r,active)
}
export function gateOpening(r,index){
 let lift=0
 const active=queues.get(r)
 if(active)for(const q of active.values())if(q.index===index)
  lift=Math.max(lift,ease((q.age+.24)/.24)*(1-ease((q.age-.5)/.3)))
 return lift
}
export function travel(r,dt,units){
 const active=queues.get(r)
 if(!active)return false
 if(!units)active.presented=true
 for(const [i,q] of active){
  const u=units?.[i]
  if(u?.route||u?.focus){
   active.delete(i)
   if(u)u.deploying=false
   continue
  }
  q.age+=dt
  if(q.age<0)continue
  let distance=51*Math.min(dt,q.age)
  while(q.route.length&&distance>0){
   const target=q.route.at(-1),dx=target.x-q.x,dz=(target.y-q.y)*17/15
   const length=Math.hypot(dx,dz)
   if(length>.001)q.yaw=Math.atan2(dz,dx)
   if(distance>=length){
    q.x=target.x;q.y=target.y;distance-=length;q.route.pop()
   }else{
    q.x+=dx*distance/length;q.y+=dz*distance/length*15/17
    break
   }
  }
  if(u){u.x=q.x;u.y=q.y;u.yaw=q.yaw}
  if(!q.route.length){
   active.delete(i)
   if(u)u.deploying=false
  }
 }
 if(!active.size)queues.delete(r)
 return active.size>0
}
