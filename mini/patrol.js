import {air,vehicle} from '../battle/catalog.js'
import {canAttack} from './command.js'
import {ease} from './transitions.js'

const clamp=(v,limit)=>Math.max(-limit,Math.min(limit,v))

// The route stays serializable. No enemy or renderer references enter the save.
export function launch(site,height,slot,delay,bearing){
 const phase=bearing??slot*2.39996323
 const f={homeX:site.x,homeZ:site.y*17/15,height,slot,age:-delay,phase,
  x:site.x,y:site.y,alt:height,bank:0,pitch:0,leg:0}
 waypoint(f)
 f.yaw=Math.atan2(f.gz-f.homeZ,f.gx-f.homeX)
 return f
}
function waypoint(f){
 // Alternate long transects and short lateral sweeps, changing sectors each pass.
 const n=f.leg++,seed=f.slot*1.71+n*2.71
 const a=f.phase+Math.floor(n/2)*2.13+(n%2?Math.PI:0)+.48*Math.sin(seed)
 const r=128+39*Math.cos(seed*.83)
 f.gx=r*Math.cos(a)
 f.gz=r*.73*Math.sin(a)
 f.until=f.age+6+1.4*Math.sin(seed)
}

export function intercept(f,enemies,item){
 if(item&&!item.damage)return null
 let best=Infinity,target=null
 for(const e of enemies){
  if(e.hp<=0||item&&!canAttack(item,e))continue
  const dx=e.x-f.x,dz=(e.y-f.y)*17/15
  const priority=item?.role==='intercept'&&e.bomber||item?.role==='fighter'&&air(e.k)||item?.armor&&vehicle(e.k)
  const score=dx*dx+dz*dz+(e.assigned||0)*42000+(e.d||0)*75-(priority?1500000:0)
  if(score<best){best=score;target=e}
 }
 if(target)target.assigned=(target.assigned||0)+1
 return target
}

export function patrol(f,k,dt,target=null,aircraft=null,unit=null,bound=228){
 const jet=k===16,role=unit?.item.role
 const attach=role==='siege'||role==='dive'
 if(f.leg==null){ // Previous saves have an orbital phase but no route.
  f.phase??=f.slot*2.39996323
  f.leg=0;waypoint(f)
  delete f.speed
 }
 while(dt>0){
  const step=Math.min(dt,.05)
  dt-=step
  f.age+=step
  if(f.age<=0)continue
  const t=f.age,z=f.y*17/15
  const active=target&&target.hp>0
  if(!active&&(f.engaged||t>=f.until||(f.gx-f.x)**2+(f.gz-z)**2<32**2))waypoint(f)
  f.engaged=!!active
  let gx=f.gx,gz=f.gz
  if(active){
   // Separate approach lanes and standoff distances, even against a lone target.
   const line=role==='strafe'||role==='carpet'||role==='stealth'||role==='fighter'
   const a=f.phase+f.slot*.11,offset=attach?0:line?4+f.slot%3*2:jet?27+f.slot%3*5:46+f.slot%4*7
   gx=target.x+offset*Math.cos(a)
   gz=target.y*17/15+offset*Math.sin(a)
  }
  const dx=gx-f.x,dz=gz-z,d2=dx*dx+dz*dz
  if(active&&jet&&d2<22**2&&!(f.passUntil>t))
   f.passUntil=t+(role==='carpet'?1.85:role==='strafe'?1.15:.68)+f.slot%4*.09
  // A close crossing without a firing solution needs a fresh approach.
  if(active&&jet&&!attach&&!(f.passUntil>t)&&!(unit?.passEnd>unit?.clock)){
   const along=dx*Math.cos(f.yaw)+dz*Math.sin(f.yaw)
   if(along<0&&d2<85**2)f.passUntil=t+(role==='carpet'?1.7:1.05)
  }
  const passing=active&&jet&&!attach&&f.passUntil>t
  let heading=passing?f.yaw:Math.atan2(dz,dx)
  if(aircraft&&t>1.4){
   // Anticipate nearby wingmen on the same flight level before paths cross.
   let steer=0
   const ax=Math.cos(f.yaw),az=Math.sin(f.yaw)
   for(const {flight:q} of aircraft){
    if(q===f||q.age<1||Math.abs(q.alt-f.alt)>100)continue
    const x=q.x-f.x,y=(q.y-f.y)*17/15
    const d=x*x+y*y
    if(d>45**2||ax*x+az*y<0)continue
    steer+=(ax*y-az*x>0?-1:1)*(1-d/45**2)
   }
   heading+=clamp(steer,1.2)
  }
  if(active&&!jet&&d2<24**2)heading=Math.atan2((target.y-f.y)*17/15,target.x-f.x)
  if(f.x*f.x+z*z>bound**2)heading=Math.atan2(-z,-f.x)
  if(unit?.passEnd>unit?.clock)heading=unit.pass
  const delta=heading-f.yaw
  const attackRun=active&&(role==='fighter'||role==='carpet'||role==='strafe'||role==='stealth')
  const turn=clamp(Math.atan2(Math.sin(delta),Math.cos(delta))*(attackRun?4:2.6),
   attach?4.5:jet?(attackRun?2:1.55)*(f.turn||1):1.9)
  const climb=ease(t/1.15)
  const cruise=(jet?67:37)*(f.pace||1)*(1+.08*Math.sin(t*.74+f.phase)+f.slot%5*.024)
  const approach=active&&(!jet||attach)?Math.min(1,Math.sqrt(d2)/34):1
  const tilt=role==='tilt'&&(!active||d2>60**2)
  const speed=cruise*(tilt?1.68:1)*approach*ease((t-(jet?0:.55))/1.2)*(1-.2*Math.abs(turn))
  f.yaw+=turn*step
  f.x+=Math.cos(f.yaw)*speed*step
  f.y=(z+Math.sin(f.yaw)*speed*step)*15/17
  const close=active&&attach&&d2<42**2
  const altitude=close?58:role==='strafe'&&active?Math.max(210,f.clearance||0):Math.max(jet?425:290,(f.clearance||0)+(jet?100:0))+20*(f.slot%5)+23*Math.sin(t*.92+f.phase)
  const goalAlt=f.height+(altitude-f.height)*climb
  // A target change can move the strafe setpoint hundreds of units instantly.
  // Bound vertical travel in world time, including a target lost during takeoff.
  if(role==='strafe'){
   const rate=climb<1?360:215
   f.alt+=clamp((goalAlt-f.alt)*(1-Math.exp(-7*step)),rate*step)
  }else f.alt=attach&&climb===1?f.alt+(goalAlt-f.alt)*Math.min(1,step*6):goalAlt
  if(unit)unit.tilt=tilt
  f.bank+=((jet?.45:.13)*turn*climb-f.bank)*(1-Math.exp(-4*step))
  f.pitch=(jet?.27:-.09)*Math.sin(Math.PI*climb)+.045*Math.cos(t*.92+f.phase)*climb
 }
 return f
}

// Reserve retained assignments before picking new ones, so the first aircraft
// to rescan can see targets already covered by later slots.
export function reserveIntercepts(aircraft,enemies,time){
 for(const e of enemies){e.assigned=0;e.lastSeen=time}
 for(const u of aircraft){
  const f=u.flight,e=u.target
  u.scan=false
  if(u.offline||u.returning||f.age<0||f.age<u.manualUntil||!u.item.damage){
   u.target=null;u.scanAt=0
  }else if(u.focus?.hp>0&&u.focus.lastSeen===time){
   u.target=u.focus
   u.target.assigned++
  }else if(e?.hp>0&&e.lastSeen===time&&time<u.scanAt){
   e.assigned++
  }else{
   u.target=null
   u.scan=enemies.length>0&&(!!e||u.scannedCount!==enemies.length||!(time<u.scanAt))
   if(!enemies.length)u.scannedCount=0
  }
 }
}
export function scanIntercept(u,enemies,time){
 if(!u.scan)return
 u.target=intercept(u.flight,enemies,u.item)
 u.scannedCount=enemies.length
 u.scanAt=time+.12+((u.flight.slot??0)%7)*.013
}
