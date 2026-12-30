import {detour,bodyRadius} from './terrainRoute.js'
import {advanceIngress,advanceStride} from './ingress.js'
import {spacingGrid,moved,separation} from './spacing.js'
import {tankRadius,defender,disengage,setTarget,wound,crash} from './engagement.js'
import {bend} from '../battle/region.js'
import {rollStep} from './groundMotion.js'
import {reload} from './fireControl.js'
import {shockTargets,hasShock} from './boss.js'
import {invader} from '../battle/enemies/catalog.js'
import {structureHeight} from './attackVisuals.js'
import {targetHeight} from './mount.js'
import {guardHit} from './specialists.js'
import {invalidateBase,padRadius,tiles} from './board.js'
import core from './buildings/core/core.json' with {type:'json'}
import {unitStats,air,vehicle,unitSpeed} from '../battle/catalog.js'
import {facilityMax} from './strategy.js'

// Convert both axes to the same world scale before testing the hex circumcircle.
const aspect=17/15
export const gap=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*aspect)
const lastSite=Math.max(...tiles.map(t=>Math.hypot(t.x,t.y*aspect)))
export const clearance=k=>padRadius+(invader[k]?.boss?26:vehicle(k)?19:7)
export const assaultRange=(k,reach=unitStats(k)[4])=>Math.max(clearance(k)+6,Math.min(107,reach*.17+14))
export const assaultSpeed=k=>Math.min(42,13+unitSpeed(k)*.128)
export function prepareTargets(guns,r){
 const targets=guns.filter(g=>g.army==null)
 for(const g of targets){
  g.max=facilityMax(g.site==null?'主基地':g.item.name,r.land[g.site]?.level)
  g.hp=g.site==null?r.hp:r.land[g.site]?.hp??g.max
 }
 return targets
}
function obstructed(targets,x,y,radius){
 for(const t of targets){
  if(t.hp<=0)continue
  const dx=x-t.x
  if(Math.abs(dx)>=radius)continue
  const dy=(y-t.y)*aspect
  if(dx*dx+dy*dy<radius*radius)return true
 }
 return false
}
function choose(e,targets,radius,flying,large){
 let best=Infinity,pick
 const siege=e.k===9||large
 const raider=e.k===31||e.k===34||e.k===11
 // A nearest live target cannot have a closer blocker. Every bonus
 // subtracts from distance, so its raw distance bounds the winning score.
 let nearest2=Infinity
 for(const t of targets){
  if(t.hp<=0)continue
  const x=t.x-e.x,y=(t.y-e.y)*aspect
  nearest2=Math.min(nearest2,x*x+y*y)
 }
 const bound=Math.sqrt(nearest2)
 for(const t of targets){
  if(t.hp<=0)continue
  const dx=t.x-e.x,dy=(t.y-e.y)*aspect,d2=dx*dx+dy*dy,d=Math.sqrt(d2)
  const priority=!t.sleeping&&t.item.defense?.mode==='decoy'&&d<=t.item.range*t.reach?120:
   flying&&t.item.target==='空中'?48:
   siege&&t.item.group===1?35:
   e.k===11&&t.item.name==='矿场'?32:t.item.name==='维修塔'?18:0
  const focus=e.squad?.focus===t?20:0
  const support=raider&&(t.item.name==='兵工厂'||t.item.name==='机场'||t.item.name==='战车工厂')?30:0
  const score=d-priority-focus-support-25*(1-t.hp/t.max)-(e.target===t?14:0)
  if(score>=best||score>bound)continue
  if(d2===nearest2){best=score;pick=t;continue}
  // Only consider exposed buildings. A rear target cannot be fired on through a front one.
  let blocked=false
  for(const other of targets){
   if(other===t||other.hp<=0)continue
   const ox=other.x-e.x,oy=(other.y-e.y)*aspect
   if(ox*ox+oy*oy<d2&&ox*dx+oy*dy>0&&Math.abs(ox*dy-oy*dx)<radius*d){
    blocked=true;break
   }
  }
  if(!blocked){best=score;pick=t}
 }
 return pick
}
// Lock at most one building behind the visible front target. Never jump to
// a fresh target after the player has already seen the warning line.
function behind(e,t,targets){
 const x=t.x-e.x,y=(t.y-e.y)*aspect,d=Math.hypot(x,y)
 let best=85,pick=null
 for(const q of targets){
  if(q===t||q.hp<=0)continue
  const dx=q.x-t.x,dy=(q.y-t.y)*aspect
  const along=(dx*x+dy*y)/d
  if(along>0&&along<best&&Math.abs(dx*y-dy*x)<d*padRadius*.52){
   best=along;pick=q
  }
 }
 return pick
}
// Sweep the entire movement segment in world proportions, including road travel.
export function assault(e,b,dt,slow){
 if(e.k!==12||!b.units?.length)return advanceEnemy(e,b,dt,slow)
 const x=e.x,y=e.y
 advanceEnemy(e,b,dt,slow)
 const dx=e.x-x,dy=(e.y-y)*aspect,len=dx*dx+dy*dy
 if(!len)return
 for(const u of b.units){
  if(u.item.group!==2||u.flight||u.deploying||u.spent||u.hp<=0)continue
  const a=u.x-x,z=(u.y-y)*aspect
  const t=Math.max(0,Math.min(1,(a*dx+z*dy)/len))
  if((a-t*dx)**2+(z-t*dy)**2<=tankRadius**2)wound(b,u,u.hp,x,y)
 }
}

// Look ahead along the approach to the building, not toward a previous
// blocker. A retreating defender should open the lane without pulling the boss.
function roadblock(e,b){
 if(!b.units?.length)return
 if(e.roadblockAt>b.time){
  const prev=e.roadblockPick
  if(!prev)return
  if(!prev.flight&&!prev.spent&&!prev.deploying&&prev.hp>0&&
     (prev.x-e.x)**2+((prev.y-e.y)*aspect)**2<=(20*(e.bossScale||1))**2)return prev
 }
 e.roadblockAt=b.time+.12
 const goal=e.entryEnd!=null||e.lane!=null?null:choose(e,b.targets,clearance(e.k),false,true)
 const dx=(goal?.x??0)-e.x,dy=((goal?.y??0)-e.y)*aspect,d=Math.hypot(dx,dy)
 if(!d){e.roadblockPick=null;return}
 let pick,nearest=Math.min(d,18*(e.bossScale||1))
 for(const u of b.units){
  if(u.flight||u.spent||u.deploying||u.hp<=0)continue
  const x=u.x-e.x,y=(u.y-e.y)*aspect
  const ahead=(x*dx+y*dy)/d
  if(ahead<0||ahead>=nearest||Math.abs(x*dy-y*dx)>d*(u.item.group===2?13:19))continue
  nearest=ahead;pick=u
 }
 e.roadblockPick=pick??null
 return pick
}
function advanceEnemy(e,b,dt,slow){
 const {targets,enemies,r,time}=b
 const grid=spacingGrid(b)
 const march=assaultSpeed(e.k)*(e.marchRate??1)*(e.haste||1)
 const blocker=(e.boss||invader[e.k]?.boss)&&roadblock(e,b)
 if(blocker)setTarget(e,blocker,time)
 else if(e.blocking)setTarget(e,null,time)
 if(blocker||e.blocking)e.blocking=!!blocker
 if(!blocker&&e.entryEnd!=null){
  if(!air(e.k)&&(e.bypass||e.d<=550&&!e.checkedEntry)){
   e.checkedEntry=true
   if(detour(b,e,e.entryX*e.entryEnd,e.entryY*e.entryEnd,march*slow,dt)){
    if(!e.bypass){e.d=e.entryEnd;e.entryEnd=null}
    moved(grid,e);return
   }
  }
  advanceIngress(e,dt,march*slow)
  moved(grid,e)
  return
 }
 // A squad under fire on the approach can engage an exposed forward post.
 if(!blocker&&e.lane!=null&&b.units?.length&&!(e.probeAt>time)){
  e.probeAt=time+.36+(e.phase%1)*.18
  const reach=Math.max(22,assaultRange(e.k)-padRadius)
  const post=defender(e,b,null,reach,clearance(e.k))
  if(post&&gap(e,post)<=reach){
   setTarget(e,post,time);e.review=time+.4;e.lane=null
  }
 }
 // Follow the road until contact or the construction plateau.
 if(!blocker&&e.lane!=null&&e.d>201){
  const speed=march*slow,step=speed*dt
  let d=Math.max(201,e.d-step)
  const angle=e.lane*Math.PI/4+e.offset+bend(r.zone,e.lane,d)
  let x=d*Math.cos(angle),y=d*Math.sin(angle)/aspect
  // Limit travel along the bend, including its sideways component.
  const chord=Math.hypot(x-e.x,(y-e.y)*aspect)
  if(chord>step+1e-8){
   x=e.x+(x-e.x)*step/chord
   y=e.y+(y-e.y)*step/chord
   d=Math.max(201,Math.hypot(x,y*aspect))
  }
  // Outer decks plus a vehicle's clearance can extend past the road end.
  // Hand over before crossing the hull, never push the model back next tick.
  const radius=clearance(e.k)
  if(d>=lastSite+radius||!obstructed(targets,x,y,radius)){
   const dx=x-e.x,dz=(y-e.y)*aspect
   if(dx||dz)e.yaw=Math.atan2(dz,dx)
   e.x=x;e.y=y;e.d=d;e.moving=step>0
   if(vehicle(e.k))e.drive=speed
   const travel=Math.hypot(dx,dz)
   advanceStride(e,travel)
   e.phase+=travel*(vehicle(e.k)?.45:.529)
   if(d===201)e.lane=null
   moved(grid,e)
   return
  }
  e.lane=null
 }
 // A fully built outer ring can extend into the nominal spawn circle.
 if(!blocker&&e.review==null&&Math.hypot(e.x,e.y*aspect)>=190){
  const radius=clearance(e.k)
  while(obstructed(targets,e.x,e.y,radius)){
   e.x*=1.025;e.y*=1.025
   e.d=Math.hypot(e.x,e.y)
  }
  moved(grid,e)
 }
 e.cd=(e.cd??.25)-dt
 const stats=unitStats(e.k),damage=stats[3]*(b.offense?.()??1),reach=stats[4],period=stats[5]
 const radius=clearance(e.k),flying=air(e.k),large=vehicle(e.k),truck=large&&!flying
 const buildingRange=assaultRange(e.k,reach)
 // The building stand-off includes its deck. Ground troops have smaller footprints.
 const unitRange=flying||e.k===15?buildingRange:Math.max(22,buildingRange-padRadius)
 const drop=disengage(e,b,unitRange)
 if(!blocker&&(drop||!e.target||e.target.hp<=0||time>=e.review)){
  if(drop||!e.charge||!(e.target?.hp>0)){
   const building=choose(e,targets,radius,flying,large)
   const next=defender(e,b,building,unitRange,radius)??building
   if(next&&next.army==null&&e.squad&&!(e.squad.focus?.hp>0))e.squad.focus=next
   setTarget(e,next,time)
  }
  e.review=time+.35+((e.phase||0)%1)*.22
 }
 const t=e.target
 if(!t)return
 const range=t.army==null?buildingRange:unitRange
 const dx=t.x-e.x,dy=(t.y-e.y)*aspect,d=Math.hypot(dx,dy)
 let heading=Math.atan2(dy,dx)
 const spec=invader[e.k]
 const rage=e.k===18&&e.hp<=e.max*.5||e.k===22&&e.stage===2
 e.moving=!blocker&&d>range+.01
 if(spec&&e.moving){
  e.charge=e.k===45?Math.min(.95,(e.charge||0)+dt/(1+(e.jam||0))):0
 }
 if(e.moving){
  let side=e.k===52?.55:0
  if(e.flank&&d>range+10)side+=e.flank*Math.min(.54,(d-range-10)*.012)
  side=separation(grid,enemies,e,dx,dy,large,side)
  if(b.support?.barrier&&!air(e.k)){
   for(const u of b.units)if(u.item.barrier&&!u.deploying&&(u.x-e.x)**2+(u.y-e.y)**2<95**2){
    slow*=1-b.support.barrier/100
    break
   }
  }
  const speed=slow*march*(rage?1.55:1)
  if(!flying&&(e.bypass||e.d>196||Math.abs(t.x)>196||Math.abs(t.y)>170)){
   if(e.bypassTarget!==t){e.bypass=null;e.bypassTarget=t;e.pathCheck=0}
   if(e.bypass||!(e.pathCheck>time)){
    e.pathCheck=time+.45
    const fraction=Math.max(0,1-range/d)
    if(detour(b,e,e.x+dx*fraction,e.y+dy*fraction/aspect,speed,dt)){
     moved(grid,e);return
    }
   }
  }
  const turn=Math.max(-.65,Math.min(.65,side))
  const step=truck?rollStep(e,dt,d-range,speed,true,turn*.35):Math.min(d-range,dt*speed)
  // If a neighbour blocks the direct approach, try both tangents.
  for(let attempt=0;attempt<4;attempt++){
   if(attempt===1&&!turn)continue
   const offset=attempt===0?turn:attempt===1?0:(attempt===2?1:-1)*(e.flank||1)*1.38
   const x=e.x+step*Math.cos(heading+offset),y=e.y+step*Math.sin(heading+offset)/aspect
   if(obstructed(targets,x,y,radius)||!flying&&b.terrain?.blocked(x,y*aspect,bodyRadius(e)))continue
   e.x=x;e.y=y;heading+=offset
   advanceStride(e,step)
   e.phase+=step*((e.k<11||e.k===15) ? .529 : .45)
   break
  }
  e.d=Math.hypot(e.x,e.y)
 }else{
  e.drive=0
  // Slide along the firing arc when another unit crowds this position.
  const turn=!blocker&&!e.charge&&d>.001?separation(grid,enemies,e,dx,dy,large,0):0
  if(d>.001&&!e.charge&&Math.abs(turn)>.2){
   const a=heading+Math.max(-12,Math.min(12,turn*2))*dt/d
   const x=t.x-d*Math.cos(a),y=t.y-d*Math.sin(a)/aspect
   if(!obstructed(targets,x,y,radius)&&(flying||!b.terrain?.blocked(x,y*aspect,bodyRadius(e)))){
    e.x=x;e.y=y;heading=a;e.d=Math.hypot(x,y)
   }
  }
 }
 moved(grid,e)
 if(spec&&!e.moving&&e.cd<=0){
  if(!e.charge){
   if(e.k===22||e.k===59)e.chargeStage=e.stage
   if(t.army==null&&(e.k===20||e.k===47||e.k===54))e.pierce=behind(e,t,targets)
  }
  e.charge=(e.charge||0)+dt*(e.k===20?slow:1)/(spec.windup*(1+(e.jam||0)))
 }
 if(!e.moving&&e.cd<=0&&(!spec||e.charge>=1)){
  e.charge=0
  const delayMult=Math.min(1.8,(1+(e.jam||0))*(1+(b.support?.delay||0)/100)*(b.mods?.jam??1))
  const interval=Math.max(.05,period*(rage?.76:1)-(spec?.windup||0))*delayMult
  e.cd=e.boss?interval:reload(e,interval,e.fireSlot??=e.phase??0)
  if(e.k===54&&e.hp<=e.max*.5&&!e.double){e.double=true;e.cd=.08}
  else e.double=false
  if(e.k===38&&(e.strikes||0)%3<2)e.cd=.1
  e.strikes=(e.strikes||0)+1
  e.fired=b.visualTime??time
  const force=e.k===33&&e.strikes===1?2:e.k===57?Math.min(1.8,1+.2*(e.strikes-1)):1
  // Siege damage is tuned for building durability. Mobile targets have a smaller profile.
  const mobileHit=Math.max(1,Math.round(force*damage*.35*(1-(b.support?.cover||0)/100)))
  const hit=t.army!=null?mobileHit:Math.round(force*damage*(1-(b.network?.fx.shield||0)/100)*(1-(b.support?.cover||0)/100))
  const rocket=e.k===9||e.k===15||e.bomber
  if(!b.ops?.deflect(e,rocket)){
   if(e.k===44||e.k===61)t.cd=Math.max(t.cd||0,1.1)
   if(e.k!==22&&hasShock(e))shockTargets(e,b,q=>{
    if(e.k===61)q.cd=Math.max(q.cd||0,1.1)
    else impact(b,q,Math.round(hit*.4))
    b.defense?.flash(q.x,q.y,structureHeight(b,q),66,e.k===59?'cannon':'arc')
   })
   if(e.k===48){
    for(const u of b.units||[])if(u!==t&&!u.flight&&!u.deploying&&u.hp>0&&gap(u,t)<=40)
     impact(b,u,Math.round(mobileHit*.45),false,t.x,t.y)
   }
   if(rocket&&b.ops){
    const m=b.ops.missiles.take()
    m.x=m.sx=e.x;m.y=m.sy=e.y;m.age=0;m.damage=hit;m.target=t;m.splash=e.bomber?Math.round(mobileHit*.45):0
    m.startHeight=m.height=air(e.k)?targetHeight(e.k):71
    m.endHeight=structureHeight(b,t)
    m.arc=air(e.k)?40:126
    b.play?.('rocket')
   }else if(spec&&!spec.air&&!spec.weapon&&e.k!==21){
    b.play?.(spec.sound)
    b.defense?.flash(t.x,t.y,structureHeight(b,t),e.k===18?96:46,e.k===18?'cannon':'arc')
    impact(b,t,hit,false,e.x,e.y)
    if(e.k===22&&hasShock(e))shockTargets(e,b,q=>{
     b.defense.flash(q.x,q.y,structureHeight(b,q),90,'cannon')
     impact(b,q,Math.round(hit*.45))
    })
   }else{
    const rear=e.pierce?.hp>0?e.pierce:null
    b.fire(e,rear||t,e.k===12||e.k===21||e.k===32||e.k===39||e.k===57)
    impact(b,t,hit,e.k===12||e.k===37||e.k===48,e.x,e.y)
    if(rear)impact(b,rear,Math.round(hit*.5),false,e.x,e.y)
    if(e.k===19||e.k===41||e.k===52)t.scannedUntil=time+3
   }
  }
 }
 const old=e.yaw??heading
 const delta=Math.atan2(Math.sin(heading-old),Math.cos(heading-old))
 e.yaw=old+Math.max(-dt*8,Math.min(dt*8,delta))
}

export function impact(b,t,hit,ignite=false,x,y){
 const {r,time}=b
 if(t.hp<=0)return
 if(t.army!=null){wound(b,t,hit,x,y);return}
 // Resolve the directive at impact. Intercepted missiles never consume smoke.
 if(hit>0&&r.directive==='smoke'&&b.smokeUntil==null)b.smokeUntil=time+15
 const factor=time<b.smokeUntil ? .5 : r.directive==='armor' ? .8 : 1
 const modArmor=b.mods?b.mods.armor*(b.waveTime<8?b.mods.aegis:1):1
 const reduction=Math.max(.35,factor*modArmor*(1-(t.ward||0)))
 if(ignite&&t.site!=null)t.burning=time+4
 t.hp=Math.max(0,t.hp-guardHit(b,t,Math.round(hit*reduction*(t.scannedUntil>time?1.15:1))))
 if(t.site==null){
  if(!t.hp)b.play?.(core.sounds.destroy)
  else if(r.hp>t.max*.25&&t.hp<=t.max*.25)b.play?.('alert')
  r.hp=t.hp
 }
 else if(!t.hp){
  if(t.item?.facility?.id==='airport'){
   for(const u of b.units)if(u.flight&&u.item.factory===t.item.name)wound(b,u,u.hp)
   const helpers=b.ops.helpers
   for(let i=helpers.active.length-1;i>=0;i--){
    const h=helpers.active[i]
    if(h.kind==='wing'&&h.owner.spent){
     crash(b,h,h.item,true)
     helpers.release(i)
    }
   }
  }
  r.land[t.site]={name:'',level:1}
  invalidateBase(r)
  b.play?.(t.item?.facility?.sounds.destroy??'collapse')
  b.ruins.push({x:t.x,y:t.y,at:b.visualTime??time})
 }
}
