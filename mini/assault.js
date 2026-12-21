import {guardHit} from './specialists.js'
import {padRadius} from './board.js'
import core from './buildings/core/core.json' with {type:'json'}
import {unitStats,air,vehicle,unitSpeed} from '../battle/catalog.js'
import {facilityMax} from './strategy.js'

// Convert both axes to the same world scale before testing the hex circumcircle.
const aspect=17/15
export const gap=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*aspect)
export const clearance=k=>padRadius+(vehicle(k)?19:7)
export function prepareTargets(guns,r){
 const targets=guns.filter(g=>g.army==null)
 for(const g of targets){
  g.max=facilityMax(g.site==null?'主基地':g.item.name,r.land[g.site]?.level)
  g.hp=g.site==null?r.hp:r.land[g.site]?.hp??g.max
 }
 return targets
}
function choose(e,targets){
 let best=Infinity,pick
 const radius=clearance(e.k)
 for(const t of targets){
  if(t.hp<=0)continue
  const dx=t.x-e.x,dy=(t.y-e.y)*aspect,d=Math.hypot(dx,dy)
  const priority=air(e.k)&&t.item.target==='空中'?48:
   (e.k===9||vehicle(e.k))&&t.item.group===1?35:
   e.k===11&&t.item.name==='矿场'?32:t.item.name==='维修站'?18:0
  const score=d-priority-25*(1-t.hp/t.max)-(e.target===t?14:0)
  if(score>=best)continue
  // Only consider exposed buildings. A rear target cannot be fired on through a front one.
  let blocked=false
  for(const other of targets){
   if(other===t||other.hp<=0)continue
   const ox=other.x-e.x,oy=(other.y-e.y)*aspect
   const along=(ox*dx+oy*dy)/d
   if(along>0&&along<d&&Math.abs(ox*dy-oy*dx)<radius*d&&ox*ox+oy*oy<d*d){
    blocked=true;break
   }
  }
  if(!blocked){best=score;pick=t}
 }
 return pick
}
export function assault(e,b,dt,slow){
 const {targets,enemies,r,time}=b
 e.cd=(e.cd??.25)-dt
 if(!e.target||e.target.hp<=0||time>=e.review){
  e.target=choose(e,targets)
  e.review=time+.45+(e.phase%1)*.18
 }
 const t=e.target
 if(!t)return
 const dx=t.x-e.x,dy=(t.y-e.y)*aspect,d=Math.hypot(dx,dy)
 const radius=clearance(e.k),[,,,damage,reach,period]=unitStats(e.k)
 const range=Math.max(radius+6,Math.min(107,reach*.17+14))
 let heading=Math.atan2(dy,dx)
 e.moving=d>range+.01
 if(e.moving){
  let side=0
  for(const q of enemies){
   if(q===e||q.hp<=0)continue
   const x=q.x-e.x,y=(q.y-e.y)*aspect,space=vehicle(e.k)||vehicle(q.k)?25:14
   if(x*x+y*y>=space*space||x*dx+y*dy<=0)continue
   side+=x*dy-y*dx>=0?.52:-.52
  }
  const step=Math.min(d-range,dt*slow*Math.min(39,12+unitSpeed(e.k)*.12))
  const turn=Math.max(-.65,Math.min(.65,side))
  for(const offset of [turn,0]){
   const x=e.x+step*Math.cos(heading+offset),y=e.y+step*Math.sin(heading+offset)/aspect
   if(targets.some(g=>g.hp>0&&gap({x,y},g)<radius))continue
   e.x=x;e.y=y;heading+=offset;break
  }
  e.d=Math.hypot(e.x,e.y)
  e.phase+=step*.45
 }else{
  // Slide along the firing arc when another unit crowds this position.
  let turn=0
  for(const q of enemies){
   if(q===e||q.hp<=0)continue
   const x=q.x-e.x,y=(q.y-e.y)*aspect,space=vehicle(e.k)||vehicle(q.k)?27:17
   const dist=Math.hypot(x,y)
   if(dist>=space)continue
   turn+=(x*dy-y*dx>=0?-1:1)*(space-dist)
  }
  if(Math.abs(turn)>.2){
   const a=heading+Math.max(-12,Math.min(12,turn*2))*dt/d
   const x=t.x-d*Math.cos(a),y=t.y-d*Math.sin(a)/aspect
   if(!targets.some(g=>g.hp>0&&gap({x,y},g)<radius)){
    e.x=x;e.y=y;heading=a;e.d=Math.hypot(x,y)
   }
  }
 }
 if(!e.moving&&e.cd<=0){
  e.cd=period*(1+(b.support?.delay||0)/100);e.fired=b.visualTime??time
  b.fire(e,t,e.k===9||e.k===12)
  if(r.directive==='smoke'&&b.smokeUntil==null)b.smokeUntil=time+15
  const factor=time<b.smokeUntil ? .5 : r.directive==='armor' ? .8 : 1
  const hit=Math.round(damage*factor*(1-(b.network?.fx.shield||0)/100)*(1-(b.support?.cover||0)/100))
  t.hp=Math.max(0,t.hp-guardHit(b,t,hit))
  if(t.site==null){
   if(!t.hp)b.play?.(core.sounds.destroy)
   else if(r.hp>t.max*.25&&t.hp<=t.max*.25)b.play?.('alert')
   r.hp=t.hp
  }
  else if(!t.hp){
   r.land[t.site]={name:'',level:1}
   b.play?.(t.item?.facility?.sounds.destroy??'collapse')
   b.ruins.push({x:t.x,y:t.y,at:b.visualTime??time})
  }
 }
 const old=e.yaw??heading
 const delta=Math.atan2(Math.sin(heading-old),Math.cos(heading-old))
 e.yaw=old+Math.max(-dt*8,Math.min(dt*8,delta))
}
