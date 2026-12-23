import {obstacles} from '../battle/obstacles.js'
import {water} from '../battle/region.js'
import {follow} from './groundMotion.js'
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
export function routeGrid(targets,size,extent=250,coast=false,terrain=null){
 const stride=10,center=Math.ceil(extent/stride),width=2*center+1
 const X=i=>(i%width-center)*stride,Z=i=>(Math.floor(i/width)-center)*stride
 const open=new Uint8Array(width*width),radius=padRadius+size
 for(let i=0;i<open.length;i++){
  const x=X(i),z=Z(i)
  if(coast&&water(x/.17,z/.17))continue
  if(extent>250&&x*x+z*z>extent*extent)continue
  if(terrain?.blocked(x,z,size+1))continue
  open[i]=1
  for(const t of targets)if(t.hp>0&&(x-t.x)**2+(z-t.y*17/15)**2<(radius+1)**2){open[i]=0;break}
 }
 function clear(x,z,u,v){
  if(terrain?.crosses(x,z,u,v,size))return false
  const dx=u-x,dz=v-z,d=dx*dx+dz*dz||1
  if(coast&&Math.max(x,u)>217){
   const count=Math.ceil(Math.sqrt(d)/5)
   for(let j=1;j<count;j++)if(water((x+dx*j/count)/.17,(z+dz*j/count)/.17))return false
  }
  for(const t of targets)if(t.hp>0){
   const a=t.x-x,b=t.y*17/15-z,k=Math.max(0,Math.min(1,(a*dx+b*dz)/d))
   if((a-k*dx)**2+(b-k*dz)**2<radius**2-.001)return false
  }
  return true
 }
 const parent=new Int16Array(open.length),q=new Int16Array(open.length)
 const offsets=[-1,1,-width,width]
 return (unit,goal,places)=>{
  const x=unit.x,z=unit.y*17/15
  // Open ground is common beyond the base. Skip flood fill for a clear order.
  if(extent>250){
   const u=Math.round(goal.x/stride)*stride,v=Math.round(goal.y*17/15/stride)*stride
   if(u*u+v*v<=extent*extent&&(!coast||!water(u/.17,v/.17))&&clear(x,z,u,v)
    &&!places.some(p=>(u-p.x)**2+(v-p.y*17/15)**2<(size+p.size)**2))
    return [{x:u,y:v*15/17,size}]
  }
  // Only the 7x7 neighbourhood can satisfy the 30-unit entry radius.
  let start=-1,dist=Infinity
  const cx=center+Math.round(x/stride),cz=center+Math.round(z/stride)
  for(let row=Math.max(0,cz-3);row<=Math.min(width-1,cz+3);row++){
   for(let col=Math.max(0,cx-3);col<=Math.min(width-1,cx+3);col++){
    const i=row*width+col
    if(!open[i])continue
    const d=(X(i)-x)**2+(Z(i)-z)**2
    if(d<dist&&d<=900&&clear(x,z,X(i),Z(i))){start=i;dist=d}
   }
  }
  if(start<0)return null
  parent.fill(-1)
  parent[start]=start;q[0]=start
  const nearest=(Math.round(goal.x/stride)*stride-goal.x)**2+
   (Math.round(goal.y*17/15/stride)*stride-goal.y*17/15)**2
  let tail=1,end=-1,best=Infinity
  for(let head=0;head<tail;head++){
   const i=q[head],u=X(i),v=Z(i)
   const score=(u-goal.x)**2+(v-goal.y*17/15)**2
   if(score<best&&!places.some(p=>(u-p.x)**2+(v-p.y*17/15)**2<(size+p.size)**2)){
    end=i;best=score
    if(score<=nearest+1e-8)break
   }
   for(let k=0;k<4;k++){
    const j=i+offsets[k]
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
  if(coast||size<=8||route.length<2)return route
  // Round the safe corners once at planning time. Reject any shortcut
  // crossing a wall; narrow corridors retain their original waypoints.
  const rounded=[route[0]]
  for(let k=1;k<route.length;k++){
   const a=route[k-1],p=route[k],b=route[k+1]??unit
   const ax=a.x-p.x,az=(a.y-p.y)*17/15,bx=b.x-p.x,bz=(b.y-p.y)*17/15
   const cut=Math.min(12,.4*Math.hypot(ax,az),.4*Math.hypot(bx,bz))
   if(cut<2){rounded.push(p);continue}
   const fa=cut/Math.hypot(ax,az),fb=cut/Math.hypot(bx,bz)
   const left={x:p.x+fa*ax,y:p.y+fa*az*15/17,size}
   const right={x:p.x+fb*bx,y:p.y+fb*bz*15/17,size}
   if(!clear(left.x,left.y*17/15,right.x,right.y*17/15)){rounded.push(p);continue}
   rounded.push(left,{x:(left.x+2*p.x+right.x)/4,y:(left.y+2*p.y+right.y)/4,size},right)
  }
  return rounded
 }
}

export const reachOf=w=>w.range||(w.target==='空中'?230:143)
// Orders and automatic pursuit must stop at the same range as the gun.
export function rangeFactor(b){
 const team=b.support
 return (1+((b.network?.fx?.range||0)+(team?.sight||0)-(team?.fog||0))/100)*(b.mods?.range??1)
}
export function gunReach(u,radar,observer=0){
 return reachOf(u.item)*radar*(u.reach??1)*(u.item.blast?1+observer/100:1)
}
export const canAttack=(w,e)=>!!w.damage&&(air(e.k)?w.target!=='地面':w.target!=='空中')

// Reuse one search grid per unit size for a group, only when the target has moved.
export function pursue(b,radar){
 let groups
 for(const u of b.units){
  const e=u.focus
  if(!e)continue
  if(e.hp<=0){u.focus=null;u.route=null;continue}
  if(u.flight)continue
  if((u.x-e.x)**2+(u.y-e.y)**2<(gunReach(u,radar,b.support?.observer))**2){
   u.route=null
   continue
  }
  if(b.time<u.reviewAt||u.route?.length&&(e.x-u.focusX)**2+(e.y-u.focusY)**2<24**2)continue
  u.reviewAt=b.time+.5
  groups??=new Map()
  if(!groups.has(e))groups.set(e,[])
  groups.get(e).push(u.army)
 }
 if(groups)for(const [e,ids] of groups)issue(b,ids,e,e,null,radar)
}

export function issue(b,ids,goal,focus=null,onMove,radar){
 if(!b||b.refit||b.reviewPerks||b.draft||b.finishing||b.lost||b.won||!Number.isFinite(goal?.x)||!Number.isFinite(goal?.y))return 0
 if(focus&&(!b.enemies.includes(focus)||focus.hp<=0))return 0
 radar??=rangeFactor(b)
 const extent=b.area?.spawn??201
 const selected=new Set(ids),plans={},places=[]
 if(focus)for(const u of b.units)if(!canAttack(u.item,focus))selected.delete(u.army)
 let total=0
 for(const u of b.units)if(!u.flight&&!selected.has(u.army))places.push(u.route?.[0]??u)
 for(const u of b.units){
  if(!selected.has(u.army)||u.deploying||u.offline)continue
  u.fallback=false
  const k=u.item.icon-5
  if(u.flight){
   if(u.flight.age<0)continue
   if(u.item.role==='watch'){
    u.watch={x:Math.max(-extent,Math.min(extent,goal.x)),y:Math.max(-extent,Math.min(extent,goal.y*17/15))*15/17}
    onMove?.(u,u.watch);total++;continue
   }
   u.focus=focus
   if(!focus){
    u.flight.gx=Math.max(-extent,Math.min(extent,goal.x))
    u.flight.gz=Math.max(-extent,Math.min(extent,goal.y*17/15))
    u.flight.until=u.flight.age+9;u.flight.engaged=false
    u.manualUntil=u.flight.age+8
    onMove?.(u,{x:u.flight.gx,y:u.flight.gz*15/17})
   }else u.manualUntil=0
  }else{
   if(focus&&(u.x-goal.x)**2+(u.y-goal.y)**2<(gunReach(u,radar,b.support?.observer))**2){
    u.focus=focus;u.route=null;u.reviewAt=0
    places.push(u);total++;continue
   }
   const size=vehicle(k)?16:8
   const routeFor=plans[size]??=routeGrid(b.targets,size,Math.max(250,extent+12),b.area?.style===3,b.terrain??obstacles(b.r?.zone))
   const route=routeFor(u,goal,places)
   if(!route){places.push(u);continue}
   if(focus){u.focusX=goal.x;u.focusY=goal.y;u.reviewAt=b.time+.5}
   u.route=route;places.push(route[0]);u.focus=focus
   if(!focus)onMove?.(u,route[0])
  }
  total++
 }
 return total
}

export function advance(u,dt,mobility=0){
 const truck=vehicle(u.item.icon-5)
 follow(u,dt,(truck?35:u.fallback?33:23)*(u.march||1)*(1+mobility/100),truck,u.army)
}
