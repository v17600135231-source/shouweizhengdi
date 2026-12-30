import {ignite,tickBurns} from '../burnDamage.js'
import {chainTarget,nearby} from '../chainTargets.js'
import {assign,fireAssignments,fireCost,reload,waitForOpening} from '../fireControl.js'
import {air,vehicle} from '../../battle/catalog.js'
import {mid} from '../../battle/map.js'
import {deckHeight,structureScale} from '../../battle/defense.js'
import {NodePool} from '../nodePool.js'
import {targetHeight} from '../mount.js'
import {canAttack} from '../command.js'

const aspect=17/15
const center=[0,0]
function muzzle(g){
 const ports=g.item?.defense?.ports
 return ports?ports[(g.port||0)%ports.length]:center
}
const distance2=(a,b)=>(a.x-b.x)**2+((a.y-b.y)*aspect)**2
const arcs={mortar:.55,howitzer:.38,shell:.29,salvo:.25,mine:.42,missile:.13,longsam:.16,plasma:.1}
const beams=new Set(['beam','laser','particle','rail','arc','intercept','repair'])
const guided=new Set(['missile','longsam'])
const clamp=(x,s)=>Math.max(-s,Math.min(s,x))
const height=(b,g)=>deckHeight(g.price/40,b.targets.length-1-b.ruins.length,b.outerRing)+g.pivot*structureScale
const accepts=(g,e)=>e.hp>0&&canAttack(g.item,e)
function inRange(g,e,r,b){
 const d=distance2(g,e)
 return d<=r*r||d<=(r+85)**2&&b.ops.relay(e)
}

// Solve in world coordinates. The initial slope of y(t)=lerp(y0,y1,t)+
// 4*a*t*(1-t) must coincide with the recoiling barrel, even on raised decks.
export function track(g,x,y,end,deck,dt,arc=0){
 const dx=(x-g.x)/.17,dz=(y-g.y)/.15,d=Math.hypot(dx,dz)
 const [up,side]=muzzle(g)
 const forward=Math.sqrt(Math.max(0,d*d-side*side)),dy=end-deck+4*arc
 const desired=Math.atan2(dz,dx)-Math.atan2(side,forward)
 const pitch=Math.atan2(dy,forward)-Math.asin(clamp(up/(Math.hypot(forward,dy)||1),1))
 const yaw=g.yaw??Math.atan2(g.y/.15,g.x/.17)
 const delta=Math.atan2(Math.sin(desired-yaw),Math.cos(desired-yaw))
 const lift=pitch-(g.pitch??0),speed=g.turn*dt
 g.yaw=yaw+clamp(delta,speed)
 g.pitch=(g.pitch??0)+clamp(lift,speed*.85)
 return Math.abs(delta)<=speed&&Math.abs(lift)<=speed*.85
}

function acquire(b,g,r){
 const mode=g.item.defense.mode
 let pick,best=Infinity
 for(const e of b.enemies){
  if(!accepts(g,e)||!inRange(g,e,r,b))continue
  const score=(mode==='sniper'?e.hp:mode==='quantum'?-e.hp:mode==='longsam'?-e.d:e.d??0)
   +fireCost(g,e,distance2(g,e))
   -(mode==='pierce'&&vehicle(e.k)||mode==='longsam'&&e.bomber||mode==='sniper'&&!vehicle(e.k)?1e5:0)
  if(score<best){pick=e;best=score}
 }
 return pick
}

export function defenseCombat(b){
 const towers=b.targets.filter(g=>g.item.defense)
 const rounds=new NodePool(),hits=new NodePool()
 const {enemies,ops}=b
 function flash(x,y,end,size,mode){
  if(hits.active.length>=128)return
  const e=hits.take()
  e.x=x;e.y=y;e.end=end;e.size=size;e.mode=mode;e.time=b.visualTime
 }
 function emit(g,e,x,y,end,arc,flight,damage,deck){
  const d=g.item.defense,m=d.mode
  const p=rounds.take(),o=p.origin??=[]
  const [up,side]=muzzle(g),length=d.length+(d.tipExtension||0)
  const reach=length*Math.cos(g.pitch)-up*Math.sin(g.pitch)
  o[0]=mid+g.x/.17+reach*Math.cos(g.yaw)-side*Math.sin(g.yaw)
  o[1]=deck+length*Math.sin(g.pitch)+up*Math.cos(g.pitch)
  o[2]=g.y/.15+reach*Math.sin(g.yaw)+side*Math.cos(g.yaw)
  if(d.ports)g.port=((g.port||0)+1)%d.ports.length
  p.mode=m;p.x=x;p.y=y;p.end=end;p.arc=arc;p.age=0;p.duration=flight
  p.g=g;p.target=e;p.damage=damage;p.beam=beams.has(m);p.locked=false
  p.orbital=m==='orbital'
  if(p.orbital){o[0]=mid+x/.17;o[1]=end+1300;o[2]=y/.15}
  g.fired=b.visualTime
  if(damage||m!=='arc')b.play?.(d.sound)
  return p
 }
 function strike(p){
  const {mode:m,g,damage,target:e}=p,d=g.item.defense
  if(m==='repair'||m==='intercept')return
  flash(p.x,p.y,p.end,d.radius?Math.min(170,d.radius*3.6):m==='rail'?64:29,m)
  if(d.radius&&m!=='flame')b.play?.('blast')
  if(d.radius){
   for(const t of nearby(b,p.x,p.y,d.radius)){
    if(!accepts(g,t)||air(t.k)!==air(e.k))continue
    const dist=distance2(t,p)
    if(dist>d.radius*d.radius)continue
    ops.hit(t,damage*(1-.53*dist/(d.radius*d.radius)),0,dist<1?g.x:p.x,dist<1?g.y:p.y)
    if(m==='flame'||m==='plasma'){
     ignite(b,t,damage*(m==='flame' ? .75 : .18))
    }
    if(m==='howitzer')t.pinned=b.time+1.4
   }
   return
  }
  if(e.hp<=0)return
  ops.hit(e,damage*(m==='pierce'&&vehicle(e.k)?1.5:m==='rotary'&&!vehicle(e.k)?1.25:1),m==='arc'?damage*.6:0,g.x,g.y)
  if(m==='arc'){
   let last=e
   for(let i=1;i<=2;i++){
    const next=chainTarget(b,last,e,76)
    if(!next)break
    const jump=emit(g,next,next.x,next.y,targetHeight(next.k,next.bossScale),0,.11,0,0)
    jump.origin[0]=mid+last.x/.17;jump.origin[1]=targetHeight(last.k,last.bossScale);jump.origin[2]=last.y/.15
    jump.locked=true
    ops.hit(next,damage*.68**i,0,last.x,last.y)
    flash(next.x,next.y,jump.end,32,m)
    last=next
   }
  }else if(m==='rail'){
   const ax=Math.cos(g.yaw),az=Math.sin(g.yaw)
   const length=Math.max(p.reach||g.item.range*g.reach,Math.sqrt(distance2(g,e)))
   for(const t of enemies){
    if(t===e||!accepts(g,t))continue
    const dx=t.x-g.x,dz=(t.y-g.y)*aspect,along=dx*ax+dz*az
    if(along>0&&along<=length&&Math.abs(dx*az-dz*ax)<11){
     ops.hit(t,.72*damage,0,g.x,g.y);flash(t.x,t.y,targetHeight(t.k,t.bossScale),30,m)
    }
   }
  }
 }
 function advance(dt){
  for(let i=hits.active.length-1;i>=0;i--){
   const e=hits.active[i]
   if(b.visualTime-e.time>(e.size>=57?1.3:.24))hits.release(i)
  }
  for(let i=rounds.active.length-1;i>=0;i--){
   const p=rounds.active[i]
   p.age+=dt
   if((guided.has(p.mode)||!p.beam&&!p.g.item.blast)&&p.target.hp>0){p.x=p.target.x;p.y=p.target.y}
   if(p.age<p.duration)continue
   if(p.mode==='mine'&&p.age<p.duration+7&&!enemies.some(e=>accepts(p.g,e)&&distance2(e,p)<22**2))continue
   if(!p.locked)strike(p)
   rounds.release(i)
  }
 }
 function support(g,r,dt){
  const m=g.item.defense.mode
  if(m==='repair'||m==='intercept'){
   const repair=m==='repair'
   let pick,score=Infinity,index
   const list=repair?b.targets:ops.missiles.active
   for(let i=0;i<list.length;i++){
    const t=list[i]
    if(repair&&(!t.hp||t.hp===t.max)||distance2(g,t)>r*r)continue
    const s=repair?t.hp/t.max:-t.age
    if(s<score){pick=t;score=s;index=i}
   }
   if(!pick)return
   const end=repair?(pick.site==null?deckHeight(0,b.targets.length-1-b.ruins.length,b.outerRing):deckHeight(pick.price/40,b.targets.length-1-b.ruins.length,b.outerRing))+80*structureScale:(pick.height??70)
   const deck=height(b,g)
   if(!track(g,pick.x,pick.y,end,deck,dt)||g.cd>0)return
   const p=emit(g,pick,pick.x,pick.y,end,0,.12,0,deck)
   p.locked=true;g.cd=g.item.period/g.rate
   if(repair){
    pick.hp=Math.min(pick.max,pick.hp+Math.round(42*g.strength))
    if(pick.site==null)b.r.hp=pick.hp
   }else{
    flash(pick.x,pick.y,end,65,m);ops.missiles.release(index)
   }
   return
  }
  if(m==='shield'){
   for(const t of b.targets)if(t.hp>0&&distance2(g,t)<=r*r)t.ward=Math.max(t.ward,.22+.045*(g.level-1))
  }else if(m==='jam'||m==='gravity'){
   for(const t of enemies)if(distance2(g,t)<=r*r){
    if(m==='gravity')t.drag=Math.max(t.drag,.28+.045*(g.level-1))
    else{t.jam=Math.max(t.jam,.32+.06*(g.level-1));g.jamPulse=b.time+.1}
   }
  }
 }
 function step(dt,boost,radar){
  fireAssignments(b)
  tickBurns(b,dt)
  if(!towers.length)return
  for(const t of b.targets)t.ward=0
  for(const e of enemies)e.jam=e.drag=0
  for(const g of towers){
   if(g.sleeping||g.hp<=0)continue
   const d=g.item.defense,m=d.mode,r=d.range*g.reach*radar*(d.radius?1+b.support.observer/100:1)
   g.cd-=dt
   if(!d.damage){support(g,r,dt);continue}
   let e=g.lock
   if(!e||!accepts(g,e)||!inRange(g,e,r,b)||b.time>=g.review){
    if(!e&&g.scanned===enemies.length&&b.time<g.review)continue
    e=acquire(b,g,r);assign(g,e);g.scanned=enemies.length
    g.review=b.time+.12+(g.site%6)*.013
   }
   if(!e)continue
   const high=arcs[m]||0,deck=height(b,g),end=m==='mine'?6:targetHeight(e.k,e.bossScale)
   const dist=Math.sqrt(distance2(g,e))/.17
   const duration=beams.has(m) ? .105 : m==='orbital' ? .78 : high ? Math.min(1.16,.24+dist/1950+high*.34):Math.min(.23,.04+dist/7400)
   const lead=(high&&!guided.has(m))||m==='orbital'?duration:0
   const x=e.x+(e.vx||0)*lead,y=e.y+(e.vy||0)*lead
   const arc=high?Math.max(high*Math.hypot((x-g.x)/.17,(y-g.y)/.15),(deck-end+115)/4):0
   if(!track(g,x,y,end,deck,dt,arc)||g.cd>0)continue
   if(waitForOpening(b,g,d.period,dt))continue
   const p=emit(g,e,x,y,end,arc,duration,d.damage*g.strength*boost,deck)
   p.reach=r
   if(p.beam){strike(p);p.locked=true}
   if(!g.volley)g.volley=m==='salvo'||m==='particle'?3:1
   g.cd=--g.volley>0 ? .13 : reload(g,d.period/(g.rate*(1+b.support.towerSpeed/100)))
  }
 }
 return {rounds,hits,advance,step,flash}
}
