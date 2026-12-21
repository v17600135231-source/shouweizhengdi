import {padRadius} from './board.js'
import {air,vehicle} from '../battle/catalog.js'

export function insideLoop(points,x,y){
 let inside=false
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const a=points[i],b=points[j]
  if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside
 }
 return inside
}

// Path search runs on orders only. Use the same circular footprint as the formation.
const stride=10,width=51,center=25
const X=i=>(i%width-center)*stride,Z=i=>(Math.floor(i/width)-center)*stride
export function routeGrid(targets,size){
 const open=new Uint8Array(width*width),radius=padRadius+size
 for(let i=0;i<open.length;i++){
  const x=X(i),z=Z(i)
  open[i]=1
  for(const t of targets)if(t.hp>0&&(x-t.x)**2+(z-t.y*17/15)**2<(radius+1)**2){open[i]=0;break}
 }
 function clear(x,z,u,v){
  const dx=u-x,dz=v-z,d=dx*dx+dz*dz||1
  for(const t of targets)if(t.hp>0){
   const a=t.x-x,b=t.y*17/15-z,k=Math.max(0,Math.min(1,(a*dx+b*dz)/d))
   if((a-k*dx)**2+(b-k*dz)**2<radius**2-.001)return false
  }
  return true
 }
 const parent=new Int16Array(open.length),q=new Int16Array(open.length)
 return (unit,goal,places)=>{
  const x=unit.x,z=unit.y*17/15
  let start=-1,dist=Infinity
  for(let i=0;i<open.length;i++)if(open[i]){
   const d=(X(i)-x)**2+(Z(i)-z)**2
   if(d<dist&&d<=900&&clear(x,z,X(i),Z(i))){start=i;dist=d}
  }
  if(start<0)return null
  parent.fill(-1)
  parent[start]=start;q[0]=start
  let tail=1,end=-1,best=Infinity
  for(let head=0;head<tail;head++){
   const i=q[head],u=X(i),v=Z(i)
   const score=(u-goal.x)**2+(v-goal.y*17/15)**2
   if(score<best&&!places.some(p=>(u-p.x)**2+(v-p.y*17/15)**2<(size+p.size)**2)){
    end=i;best=score
    if(!score)break
   }
   for(const j of [i-1,i+1,i-width,i+width]){
    if(open[j]&&parent[j]<0&&Math.abs(X(j)-u)<=stride){
     parent[j]=i;q[tail++]=j
    }
   }
  }
  if(end<0)return null
  const route=[]
  let i=end
  while(true){
   route.push({x:X(i),y:Z(i)*15/17,size})
   if(i===start||clear(x,z,X(i),Z(i)))break
   let j=parent[i]
   while(j!==start&&clear(X(i),Z(i),X(parent[j]),Z(parent[j])))j=parent[j]
   i=j
  }
  return route
 }
}

export const reachOf=w=>w.range||(w.target==='空中'?230:143)
export const canAttack=(w,e)=>!!w.damage&&(air(e.k)?w.target!=='地面':w.target!=='空中')

// Reuse one search grid per unit size for a group, only when the target has moved.
export function pursue(b,radar){
 let groups
 for(const u of b.units){
  const e=u.focus
  if(!e)continue
  if(e.hp<=0){u.focus=null;u.route=null;continue}
  if(u.flight)continue
  if((u.x-e.x)**2+(u.y-e.y)**2<(reachOf(u.item)*radar*(u.reach||1))**2){
   u.route=null
   continue
  }
  if(b.time<u.reviewAt||u.route?.length&&(e.x-u.focusX)**2+(e.y-u.focusY)**2<24**2)continue
  u.reviewAt=b.time+.5
  groups??=new Map()
  if(!groups.has(e))groups.set(e,[])
  groups.get(e).push(u.army)
 }
 if(groups)for(const [e,ids] of groups)issue(b,ids,e,e)
}

export function issue(b,ids,goal,focus=null){
 if(!b||b.finishing||b.lost||b.won||!Number.isFinite(goal?.x)||!Number.isFinite(goal?.y))return 0
 if(focus&&(!b.enemies.includes(focus)||focus.hp<=0))return 0
 const selected=new Set(ids),plans={},places=[]
 if(focus)for(const u of b.units)if(!canAttack(u.item,focus))selected.delete(u.army)
 for(const u of b.units)if(!u.flight&&!selected.has(u.army))places.push(u.route?.[0]??u)
 let total=0
 for(const u of b.units){
  if(!selected.has(u.army)||u.deploying)continue
  const k=u.item.icon-5
  if(u.flight){
   u.focus=focus
   if(!focus){
    u.flight.gx=Math.max(-180,Math.min(180,goal.x))
    u.flight.gz=Math.max(-150,Math.min(150,goal.y*17/15))
    u.flight.until=u.flight.age+9;u.flight.engaged=false
    u.manualUntil=u.flight.age+8
   }else u.manualUntil=0
  }else{
   if(focus&&(u.x-goal.x)**2+(u.y-goal.y)**2<(reachOf(u.item)*(u.reach||1))**2){
    u.focus=focus;u.route=null;u.reviewAt=0
    places.push(u);total++;continue
   }
   const size=vehicle(k)?16:8
   const routeFor=plans[size]??=routeGrid(b.targets,size)
   const route=routeFor(u,goal,places)
   if(!route){places.push(u);continue}
   if(focus){u.focusX=goal.x;u.focusY=goal.y;u.reviewAt=b.time+.5}
   u.route=route;places.push(route[0]);u.focus=focus
  }
  total++
 }
 return total
}

export function advance(u,dt){
 u.moving=false
 const p=u.route?.[u.route.length-1]
 if(!p)return
 const dx=p.x-u.x,dz=(p.y-u.y)*17/15,d=Math.hypot(dx,dz)
 const heading=Math.atan2(dz,dx)
 const speed=vehicle(u.item.icon-5)?35:23
 const delta=heading-(u.yaw??heading)
 u.yaw=(u.yaw??heading)+Math.atan2(Math.sin(delta),Math.cos(delta))*Math.min(1,dt*11)
 const step=Math.min(d,speed*dt*(u.march||1))
 if(step>=d){u.x=p.x;u.y=p.y;u.route.pop()}
 else{u.x+=dx*step/d;u.y+=dz*step/d*15/17}
 u.moving=step>0
}
