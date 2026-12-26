import {impactBearing} from '../battle/fall.js'
import {chainTarget,nearby} from './chainTargets.js'
import {outgoing} from './augments.js'
import {armorHit} from './hostiles.js'
import {breakParts} from './boss.js'
import {air,vehicle} from '../battle/catalog.js'
import {missileHeight,missileLife} from './attackVisuals.js'
import {NodePool} from './nodePool.js'
import {damageBonus} from './facilities/effects.js'

const dist=(a,b)=>(a.x-b.x)**2+((a.y-b.y)*17/15)**2
const ground=v=>!v.flight&&!v.deploying
const ready=u=>!u.offline&&u.flight.age>=1&&!u.spent
const clampLead=n=>Math.max(-14,Math.min(14,n))
const endurance=42
const shields=96
const cell=(x,y)=>Math.floor(x/shields)+Math.floor(y/shields)*32
const flyingHelper={name:'舰载机',icon:21,group:3}

export function airOps(b,planes){
 const helpers=new NodePool(),effects=new NodePool(),missiles=new NodePool(),runs=new NodePool()
 const grid=new Map(),relays=[],decoys=[],jammers=[]
 const countermeasures=[decoys,jammers]
 const ops={arc:(e,q)=>pulse(e,'arc',q),helpers,effects,missiles,runs,step,coast,move,deflect,relay,attack,hit,explosion}
 function pulse(p,kind,to=null){
  if(effects.active.length>=56)return
  const e=effects.take()
  e.x=p.x;e.y=p.y;e.alt=p.flight?.alt??p.alt;e.k=p.k
  e.height=p.height;e.bossScale=p.bossScale;e.kind=kind;e.to=to
  e.start=b.visualTime;e.until=e.start+(kind==='arc' ? .15 : .46)
 }
 function spawn(kind,p,owner,life,index){
  const h=helpers.take()
  h.renderIndex=undefined
  h.kind=kind;h.owner=owner;h.x=p.x;h.y=p.y;h.index=index;h.start=b.time;h.launched=b.visualTime
  h.until=b.time+life;h.cd=0;h.yaw=owner.flight.yaw;h.alt=kind==='mine'?0:owner.flight.alt
  h.item=flyingHelper;h.fired=-1
  return h
 }
 function move(u,dt){
  const f=u.flight
  if(u.returning){
   f.age+=dt
   const dx=f.homeX-f.x,dz=f.homeZ-f.y*17/15,d=Math.hypot(dx,dz)
   const k=Math.min(1,dt*94/Math.max(d,1))
   if(d>1){
    const a=Math.atan2(dz,dx)-f.yaw
    f.yaw+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*5)
   }
   f.bank*=Math.exp(-dt*4);f.pitch=0
   u.x=f.x+=dx*k;u.y=f.y+=dz*k*15/17
   if(d<12){
    f.alt+=(f.height-f.alt)*Math.min(1,dt*3)
    u.dock=(u.dock||0)+dt
    if(u.dock>=3){
     u.fuel=endurance;u.dock=0;u.returning=u.offline=false
     f.age=0;f.until=0;u.manualUntil=0;f.engaged=false
    }
   }else u.dock=0
   return true
  }
  if(u.watch&&f.age>1){
   const k=Math.min(1,dt*75/Math.max(1,Math.sqrt(dist(u,u.watch))))
   f.age+=dt;f.bank*=Math.exp(-dt*4)
   u.x=f.x+=(u.watch.x-f.x)*k;u.y=f.y+=(u.watch.y-f.y)*k
   return true
  }
  return false
 }
 function hit(e,damage,drain=0,x,y){
  // An earlier hit in this substep may already have killed a burning unit.
  if(e.hp<=0)return
  if(b.mods?.hasDamage)damage*=outgoing(b.mods,e)
  const scale=(e.mark>b.time?1.35:1)*(e.breach>b.time?1.3:1)
  e.hitAt=b.visualTime
  if(e.boss&&e.stage===2)damage*=1.25
  damage=damage*scale*damageBonus(b.network.fx,e.k)*(e.researchScale??1)*(e.k===20&&e.charge>0?1.3:1)
  if(e.k>=30||e.coverUntil>b.time||e.guardedUntil>b.time)damage=armorHit(b,e,damage)
  if(e.barrier>0){
   // First-hit shields are initialized by armorHit. Extra drain never spills.
   if(drain)e.barrier=Math.max(0,e.barrier-drain)
   const absorbed=Math.min(e.barrier,damage)
   e.barrier-=absorbed;damage-=absorbed
  }
  e.hp-=damage
  if(e.hp<=0)e.fallBearing=impactBearing(e,x,y)
  if(e.boss)breakParts(b,e)
 }
 function explosion(p,r,d,crash=false){
  b.defense.flash(p.x,p.y,crash?0:36,crash?r/.17:88,'bomb')
  for(const e of nearby(b,p.x,p.y,r))if(!air(e.k)&&e.hp>0&&dist(e,p)<=r*r)hit(e,d,0,p.x,p.y)
 }
 function attack(u,e,amount,origin=u){
  const role=u.item.role
  if(!u.flight){
   if(u.item.armor&&vehicle(e.k)&&!air(e.k))amount*=1.3
   if(u.item.antiPersonnel&&!vehicle(e.k))amount*=1.2
   if(u.item.target==='空中'&&air(e.k))amount*=1.15
  }
  if(role==='carpet'||role==='strafe'){
   // Lock a single led pass. Do not chase the target between releases.
   const run=runs.take(),lead=role==='carpet'?.62:.26
   run.x=e.x+clampLead((e.vx||0)*lead)
   run.y=e.y+clampLead((e.vy||0)*lead)
   const a=Math.atan2((run.y-u.y)*17/15,run.x-u.x)
   run.dx=Math.cos(a);run.dy=Math.sin(a)*15/17
   run.u=u;run.n=0;run.next=b.time;run.damage=amount
   u.pass=a;u.passEnd=b.time+.9
   return true
  }
  if(role==='chain'){
   let prev=e,first=e
   for(let i=0;i<3;i++){
    hit(prev,amount*.72**i,0,origin.x,origin.y)
    origin=prev
    if(i===2)break
    const next=chainTarget(b,prev,first,110,true)
    if(!next)break
    pulse(prev,'arc',next);prev=next
   }
   return true
  }
  if(role==='dive'){
   b.play?.('blast')
   explosion(e,31,amount);u.spent=true;u.offline=true;ops.spent=true
   return true
  }
  if(role==='hover'&&!air(e.k)&&dist(u,e)<90**2)e.pinned=b.time+1.1
  if(role==='siege'&&vehicle(e.k))e.breach=b.time+2.5
  if(role==='fighter')amount*=air(e.k)?1.3:.78
  if(role==='intercept'&&e.bomber)amount*=2
  hit(e,amount,0,origin.x,origin.y)
  return false
 }
 function updateRuns(){
  for(let i=runs.active.length-1;i>=0;i--){
   const r=runs.active[i]
   if(r.u.spent){runs.release(i);continue}
   if(r.next>b.time)continue
   const bomb=r.u.item.role==='carpet',offset=(r.n-2)*(bomb?26:13)
   r.u.fired=b.visualTime
   const p=r.point??={}
   p.x=r.x+r.dx*offset;p.y=r.y+r.dy*offset;p.k=6
   const shot=b.fire(r.u,p,bomb)
   shot.damage=r.damage;shot.runRadius=bomb?30:19
   if(bomb){shot.duration=.28;shot.arc=0}
   r.next+=bomb?.17:.11
   if(++r.n===5)runs.release(i)
  }
 }
 function relay(e){
  for(const v of relays)if(ready(v)&&dist(v,e)<86**2)return true
  return false
 }
 function support(u,role){
  if(role==='mark'){
   let best=-Infinity,pick
   for(const e of b.enemies)if(e.hp>0){
    const score=(e.max||e.hp)+(vehicle(e.k)?140:0)-Math.sqrt(dist(e,u))*.35-(e.mark>b.time?1000:0)
    if(score>best){best=score;pick=e}
   }
   if(pick)pick.mark=b.time+2
  }else if(role==='supply'||role==='rescue'){
   if(u.readyAt>b.time)return
   const rescue=role==='rescue'
   for(let n=0;n<(rescue?1:2);n++){
    let pick
    for(const v of b.units){
     if(!ground(v))continue
     if(rescue){
      if(v.item.group===2&&v.hp>0&&Math.min(v.hp/v.max,v.guard/v.guardMax)<=.2&&(!pick||Math.min(v.hp/v.max,v.guard/v.guardMax)<Math.min(pick.hp/pick.max,pick.guard/pick.guardMax)))pick=v
     }else if(v.item.damage&&v.cd>.2&&(!pick||v.cd>pick.cd))pick=v
    }
    if(!pick)break
    if(rescue){
     pick.guard=Math.min(pick.guardMax,pick.guard+Math.ceil(pick.guardMax*.65))
     pick.hp=Math.min(pick.max,pick.hp+Math.ceil(pick.max*.65))
    }
    else pick.cd=0
    u.readyAt=b.time+(rescue?5:3);pulse(pick,'supply')
   }
  }else if(role==='fire'){
   let pick
   for(const t of b.targets){
    if(t.hp<=0)continue
    if(t.burning>b.time){pick=t;break}
    if(t.hp<t.max&&(!pick||t.hp/t.max<pick.hp/pick.max))pick=t
   }
   if(pick){pick.burning=0;restore(pick,48)}
  }else if(role==='repair'){
   let remaining=3
   for(const t of b.targets)if(t.hp>0&&t.hp<t.max&&dist(t,u)<=125**2){
    restore(t,18)
    if(!--remaining)return
   }
   for(const v of b.units)if(ground(v)&&v.hp>0&&(v.guard<v.guardMax||v.hp<v.max)&&dist(v,u)<=125**2){
    v.hp=Math.min(v.max,v.hp+24)
    v.guard=Math.min(v.guardMax,v.guard+24);pulse(v,'supply')
    if(!--remaining)break
   }
  }
 }
 function restore(t,amount){
  t.hp=Math.min(t.max,t.hp+amount)
  if(t.site==null)b.r.hp=t.hp
  pulse(t,'supply')
 }
 function updateHelpers(scan){
  for(let i=helpers.active.length-1;i>=0;i--){
   const h=helpers.active[i],age=b.time-h.start
   if(b.time>=h.until||h.kind==='wing'&&!ready(h.owner)){
    helpers.release(i);continue
   }
   if(h.kind==='mine'){
    if(scan&&age>.4&&b.enemies.some(e=>e.hp>0&&!air(e.k)&&dist(e,h)<32**2)){
     explosion(h,48,122);helpers.release(i)
    }
    continue
   }
   const a=(b.visualTime-h.launched)*1.7+Math.PI*h.index
   h.x=h.owner.x+41*Math.cos(a);h.y=h.owner.y+30*Math.sin(a)
   h.alt=h.owner.flight.alt+42;h.yaw=a+Math.PI/2
   if(h.cd>b.time||!scan)continue
   let pick,best=128**2
   for(const e of b.enemies){
    if(e.hp<=0)continue
    const d=dist(e,h)
    if(d<best){pick=e;best=d}
   }
   if(!pick)continue
   h.cd=b.time+.64;h.fired=b.visualTime
   hit(pick,24,0,h.x,h.y);b.fire(h,pick,false)
  }
 }
 function deflect(e,rocket){
  for(const list of countermeasures)for(const v of list){
   if(!ready(v)||v.readyAt>b.time||dist(e,v)>142**2||list===jammers&&!rocket)continue
   v.readyAt=b.time+(list===decoys?1.8:2.4)
   if(list===jammers)e.scrambledUntil=b.time+.6
   pulse(e,'decoy',v)
   return true
  }
  return false
 }
 function updateMissiles(dt){
  for(let i=missiles.active.length-1;i>=0;i--){
   const m=missiles.active[i]
   m.age+=dt
   const k=Math.min(1,m.age/missileLife)
   if(m.startHeight!=null)m.height=missileHeight(m)
   m.x=m.sx+(m.target.x-m.sx)*k;m.y=m.sy+(m.target.y-m.sy)*k
   let blocked=false
   if(grid.size){
    const key=cell(m.x,m.y)
    search:for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){
     const bucket=grid.get(key+y*32+x)
     if(!bucket)continue
     for(const u of bucket)if(ready(u)&&!(u.readyAt>b.time)&&dist(u,m)<shields**2){
      u.readyAt=b.time+1.2;blocked=true
      pulse(m,'arc',u);break search
     }
    }
   }
   if(blocked||k===1||m.target.hp<=0){
    b.play?.('blast')
    if(!blocked&&m.target.hp>0){
     b.impact(m.target,m.damage,true,m.sx,m.sy)
     if(m.splash)for(const u of b.units)if(u!==m.target&&ground(u)&&u.hp>0&&dist(u,m)<=40**2)
      b.impact(u,m.splash,false,m.x,m.y)
    }
    b.defense.flash(m.x,m.y,m.height??36,88,'missile')
    missiles.release(i)
   }
  }
 }
 function coast(){
  updateHelpers(false)
  expireEffects()
 }
 function expireEffects(){
  for(let i=effects.active.length-1;i>=0;i--)if(effects.active[i].until<=b.visualTime)effects.release(i)
 }
 // Share sixteen pooled helpers. Assign one escort per carrier before
 // second wings. Reserve up to four slots for each kind when both are present.
 const carriers=[],layers=[]
 let layerStart=0,wingStart=0
 function allocate(){
  if(!carriers.length&&!layers.length)return
  let mines=0
  for(const u of carriers)u.wings=0
  for(const h of helpers.active){
   if(h.kind==='mine')mines++
   else if(ready(h.owner))h.owner.wings++
  }
  const reserve=Math.min(4,carriers.length)
  while(mines>16-reserve){
   let oldest=-1
   for(let i=0;i<helpers.active.length;i++){
    const h=helpers.active[i]
    if(h.kind==='mine'&&(oldest<0||h.start<helpers.active[oldest].start))oldest=i
   }
   helpers.release(oldest);mines--
  }
  const n=layers.length
  const start=layerStart
  for(let i=0;i<n&&mines<16-reserve;i++){
   const u=layers[(start+i)%n]
   if(u.readyAt>b.time)continue
   if(helpers.active.length>=16){
    if(mines>=4)break
    let j=helpers.active.findIndex(h=>h.kind==='wing'&&h.index===1)
    if(j<0)j=helpers.active.findIndex(h=>h.kind==='wing')
    helpers.active[j].owner.wings--
    helpers.release(j)
   }
   spawn('mine',u,u,13,0);u.readyAt=b.time+4;mines++
   layerStart=(start+i+1)%n
  }
  const count=carriers.length
  if(!count)return
  const capacity=16-mines
  let excess=Math.max(0,count-capacity)
  for(let i=helpers.active.length-1;i>=0&&excess>0;i--){
   const h=helpers.active[i]
   if(h.kind==='wing'&&b.time-h.start>=8){
    if(ready(h.owner))h.owner.wings--
    helpers.release(i);excess--
   }
  }
  for(let pass=0;pass<2;pass++)for(let i=0;i<count;i++){
   const u=carriers[(wingStart+i)%count]
   if(u.wings!==pass)continue
   if(helpers.active.length>=16){
    if(pass)return
    const j=helpers.active.findIndex(h=>h.kind==='wing'&&h.index===1)
    if(j<0){wingStart=(wingStart+i)%count;return}
    if(ready(helpers.active[j].owner))helpers.active[j].owner.wings--
    helpers.release(j)
   }
   const has0=helpers.active.some(h=>h.kind==='wing'&&h.owner===u&&h.index===0)
   u.wings++
   spawn('wing',u,u,Infinity,has0?1:0)
  }
 }
 function step(dt,tick){
  const scan=b.time>=(ops.scanAt||0)
  if(scan)ops.scanAt=b.time+.32
  if(scan)carriers.length=layers.length=0
  expireEffects()
  for(const bucket of grid.values())bucket.length=0
  relays.length=decoys.length=jammers.length=0
  for(const u of planes){
   if(u.flight.age<1||u.spent)continue
   const role=u.item.role
   u.fuel??=endurance
   if(!u.returning){
    u.fuel=Math.max(0,u.fuel-dt)
    if(!u.fuel)u.returning=true
   }
   u.offline=u.returning||u.disabled>b.time
   if(!ready(u))continue
   if(role==='relay')relays.push(u)
   if(role==='jam')jammers.push(u)
   if(role==='decoy')decoys.push(u)
   if(role==='shield'){
    const key=cell(u.x,u.y)
    if(!grid.has(key))grid.set(key,[])
    grid.get(key).push(u)
   }
   if(role==='watch'&&scan)for(const e of b.enemies)if(dist(e,u)<83**2)e.tracked=b.time+.65
   if(scan&&role==='carrier')carriers.push(u)
   if(scan&&role==='mine')layers.push(u)
   if(tick)support(u,role)
   if(scan&&role==='siege'&&u.target?.hp>0&&vehicle(u.target.k)&&dist(u,u.target)<42**2)u.target.breach=b.time+.65
  }
  for(let i=helpers.active.length-1;i>=0;i--){
   const h=helpers.active[i]
   if(b.time>=h.until||h.kind==='wing'&&!ready(h.owner))helpers.release(i)
  }
  if(scan)allocate()
  if(scan)for(const e of b.enemies){
   if(e.hp<=0||e.k!==15&&e.k!==16||e.lock>b.time)continue
   if(jammers.some(v=>dist(v,e)<142**2)){
    e.scrambledUntil=b.time+.36
    continue
   }
   let pick,best=112**2
   for(const v of planes){
    if(!ready(v)||v.item.role==='stealth'&&!(v.exposed>b.time))continue
    const d=dist(v,e)
    if(d<best){best=d;pick=v}
   }
   if(pick){
    e.lock=b.time+4
    if(!deflect(e,true)){pick.disabled=b.time+1.2;pick.offline=true;pulse(e,'lock',pick)}
   }
  }
  updateMissiles(dt)
  updateRuns()
  updateHelpers(scan)
 }
 return ops
}
