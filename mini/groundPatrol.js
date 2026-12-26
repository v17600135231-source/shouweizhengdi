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
// Index one movement pass at a time. Hash collisions only add exact tests.
// Linked slots follow roster indices, so no position data enters saved units.
const grids=new WeakMap()
const cell=40
const bucket=(x,z)=>(x+z*31)&255
export function patrolGrid(peers){
 if(peers.length<24)return null
 let grid=grids.get(peers)
 if(!grid){
  grid={heads:new Int32Array(256),next:[],radius:0}
  grids.set(peers,grid)
 }
 const {heads,next}=grid
 heads.fill(-1)
 grid.radius=0
 for(let i=0;i<peers.length;i++){
  const u=peers[i]
  if(!u||u.flight||u.deploying)continue
  const key=bucket(Math.floor(u.x/cell),Math.floor(u.y*aspect/cell))
  next[i]=heads[key];heads[key]=i
  grid.radius=Math.max(grid.radius,u.size)
 }
 return grid
}

function relocate(grid,i,u,x,y){
 const from=bucket(Math.floor(u.x/cell),Math.floor(u.y*aspect/cell))
 const to=bucket(Math.floor(x/cell),Math.floor(y*aspect/cell))
 if(from===to)return
 const {heads,next}=grid
 if(heads[from]===i)heads[from]=next[i]
 else{
  let prev=heads[from]
  while(prev!==-1&&next[prev]!==i)prev=next[prev]
  if(prev===-1)return
  next[prev]=next[i]
 }
 next[i]=heads[to];heads[to]=i
}

function blocked(peers,grid,u,x,y,dx=0,dz=0,l2=0){
 const r=u.size+grid.radius,z=y*aspect
 const left=Math.floor((x+Math.min(0,dx)-r)/cell),right=Math.floor((x+Math.max(0,dx)+r)/cell)
 const top=Math.floor((z+Math.min(0,dz)-r)/cell),bottom=Math.floor((z+Math.max(0,dz)+r)/cell)
 for(let j=top;j<=bottom;j++)for(let k=left;k<=right;k++){
  for(let i=grid.heads[bucket(k,j)];i!==-1;i=grid.next[i]){
   const v=peers[i]
   if(v===u)continue
   const radius=u.size+v.size
   if(l2){
    if(!clear(v,x,y,dx,dz,l2,radius))return true
   }else if((v.x-x)**2+((v.y-y)*aspect)**2<radius*radius)return true
  }
 }
 return false
}
function open(r,peers,u,dx,dz,l2,grid){
 const radius=padRadius+u.size
 if(obstacles(r.zone).crosses(u.x,u.y*aspect,u.x+dx,u.y*aspect+dz,u.size))return false
 if(!clear(core,u.x,u.y,dx,dz,l2,radius))return false
 for(let i=0;i<r.land.length;i++)
  if(r.land[i]&&!clear(tiles[i],u.x,u.y,dx,dz,l2,radius))return false
 if(grid)return !blocked(peers,grid,u,u.x,u.y,dx,dz,l2)
 for(const v of peers){
  if(!v||v===u||v.flight||v.deploying)continue
  if(!clear(v,u.x,u.y,dx,dz,l2,u.size+v.size))return false
 }
 return true
}

// Choose short clear segments only when idle. No path search or frame allocations.
export function wander(r,peers,u,i,dt,grid){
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
   if(l2<100||!open(r,peers,u,dx,dz,l2,grid))continue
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
 let collision=false
 if(grid)collision=blocked(peers,grid,u,x,y)
 else for(const v of peers){
  if(!v||v===u||v.flight||v.deploying)continue
  if((v.x-x)**2+((v.y-y)*aspect)**2<(u.size+v.size)**2){collision=true;break}
 }
 if(collision){u.drive=0;p.remaining=0;p.wait=.5+random(p);return}
 if(grid)relocate(grid,i,u,x,y)
 u.x=x;u.y=y;u.moving=true
 stride(u,step,i)
 p.remaining-=step
 if(!p.remaining)p.wait=.55+random(p)*1.65
}

// Resolve patrols after targeting. An idle unit needs no second enemy scan.
export function patrolIdle(b,dt){
 let grid
 for(const u of b.units){
  if(u.flight||u.deploying||u.arriving||u.route?.length||u.focus||(u.moving&&!u.walk))continue
  if(u.offline||u.sleeping||u.lock?.hp>0||u.fired>b.visualTime-.55||
     (u.item.stationary&&!u.item.damage&&b.enemies.length)){
   u.moving=false;u.drive=u.pitchBody=u.bankBody=0
   continue
  }
  if(grid===undefined)grid=patrolGrid(b.units)
  wander(b.r,b.units,u,u.army,dt,grid)
 }
}
