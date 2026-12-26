import {impactBearing,prepareFall} from '../battle/fall.js'
import {air} from '../battle/catalog.js'

// Spatial buckets are rebuilt only on steps that actually need a decision.
// A unit can appear in just one bucket. Reuse the links on the unit itself.
export const tankRadius=10
const aspect=17/15,cellSize=144
const key=(x,y)=>(x&7)|((y&7)<<3)
const isBomber=e=>e.bomber||e.k===48
const antiAir=e=>e.k===15||e.k===37||e.k===16&&!e.bomber
const gunner=k=>k===8||k===38
const sniper=k=>k===7||k===41
const siege=k=>k===20||k===21||k===32||k===33||k===39||k===45||k===54||k===57||k===61||k===62||k===63
const raider=k=>k===11||k===31||k===34||k===50
function index(b){
 const grid=b.engagementGrid??=new Array(64)
 if(b.indexTime===b.time)return grid
 b.indexTime=b.time
 grid.fill(null)
 for(let i=b.units.length-1;i>=0;i--){
  const u=b.units[i]
  u.nearNext=null
  if(!available(u,b.time))continue
  const id=key(Math.floor(u.x/cellSize),Math.floor(u.y*aspect/cellSize))
  u.nearNext=grid[id];grid[id]=u
 }
 return grid
}
function available(u,time){
 return u.hp>0&&!u.spent&&!u.deploying&&(!u.flight||u.flight.age>=1&&
  (u.item.role!=='stealth'||u.exposed>time))
}
function crowd(b,u,infantry){
 if(u.crowdTime===b.time)return infantry?u.footCount:u.crowd
 const grid=index(b),z=u.y*aspect
 const left=Math.floor((u.x-40)/cellSize),right=Math.floor((u.x+40)/cellSize)
 const top=Math.floor((z-40)/cellSize),bottom=Math.floor((z+40)/cellSize)
 let count=0,foot=0
 for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++){
  for(let v=grid[key(i,j)];v;v=v.nearNext){
   if(v===u||v.flight||v.deploying||v.hp<=0)continue
   if((u.x-v.x)**2+((u.y-v.y)*aspect)**2<=40**2){count++;if(v.item.group===2)foot++}
  }
 }
 u.crowdTime=b.time;u.footCount=foot;u.crowd=count
 return infantry?foot:count
}
export function releaseTarget(e){
 const t=e.target
 if(t?.army!=null)t.attackers=Math.max(0,(t.attackers||0)-1)
}
export function setTarget(e,next,time){
 if(e.target===next)return
 releaseTarget(e)
 if(next?.army!=null){
  next.attackers=(next.attackers||0)+1
  if(e.target?.army==null){e.chaseX=e.x;e.chaseY=e.y;e.chaseStart=time}
 }
 e.target=next;e.charge=0;e.pierce=null
 if(e.k===57)e.strikes=0
}
export function disengage(e,b,range){
 const u=e.target
 if(u?.army==null)return false
 if(!available(u,b.time))return true
 const d2=(u.x-e.x)**2+((u.y-e.y)*aspect)**2
 if(d2<=range*range)return false
 if(u.flight||d2>(range+46)**2||b.time-e.chaseStart>3||
    (e.x-e.chaseX)**2+((e.y-e.chaseY)*aspect)**2>44**2){
  e.marchUntil=b.time+2
  return true
 }
 return false
}
export function defender(e,b,building,range,radius){
 if(!b.units?.length||e.marchUntil>b.time||siege(e.k))return
 const aa=antiAir(e),bomb=isBomber(e),ambush=raider(e.k)
 const ground=!aa&&!air(e.k)
 const bd=building?Math.sqrt((e.x-building.x)**2+((e.y-building.y)*aspect)**2):Infinity
 if(building?.item.defense?.mode==='decoy'&&!building.sleeping&&bd<=building.item.range*building.reach)return
 const limit=aa?range:Math.min(cellSize,range+(ambush?0:36))
 const grid=index(b),z=e.y*aspect
 const left=Math.floor((e.x-limit)/cellSize),right=Math.floor((e.x+limit)/cellSize)
 const top=Math.floor((z-limit)/cellSize),bottom=Math.floor((z+limit)/cellSize)
 let pick,best=Infinity
 for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++){
  for(let u=grid[key(i,j)];u;u=u.nearNext){
   if(u.hp<=0||!!u.flight!==aa)continue
   const x=u.x-e.x,y=(u.y-e.y)*aspect,d2=x*x+y*y
   if(d2>limit*limit)continue
   const d=Math.sqrt(d2),armor=u.item.group===3
   // A tank keeps rolling toward its objective when infantry stand in its tracks.
   if(e.k===12&&!armor&&building){
    const dx=building.x-e.x,dy=(building.y-e.y)*aspect
    if(dx*x+dy*y>=0&&d<=bd&&Math.abs(dx*y-dy*x)<=tankRadius*bd)continue
   }
   const retaliate=e.attacker===u&&e.attackedAt+1.5>b.visualTime
   if(ambush&&!retaliate&&d>32)continue
   if(ground&&d>bd+8&&!retaliate)continue
   let bonus=retaliate?24:0
   // Finish a nearby wounded defender. Raiders and marksmen disrupt support
   // crews instead of chasing another tank when the front line is exposed.
   if(d<=range)bonus+=Math.max(0,.6-u.hp/u.max)*26
   if((ambush||sniper(e.k))&&(u.item.medic||u.item.mechanic||u.item.boost||u.item.repair))bonus+=24
   if(gunner(e.k)&&!armor)bonus+=25+Math.min(24,crowd(b,u,true)*8)
   if(sniper(e.k))bonus+=Math.min(42,(u.item.range||0)*.12+(u.item.damage||0)*.18)
   if((e.k===9||e.k===12||e.k===35)&&armor)bonus+=42
   if(bomb){
    const n=crowd(b,u,false)
    if(!n)continue
    bonus+=Math.min(45,n*14)
   }
   const others=(u.attackers||0)-(u===e.target?1:0)
   const score=d-bonus+(u===e.target?-14:0)+Math.max(0,others)*(u.hp<u.max*.3?34:12)
   if(score>best||score===best&&u.army>=pick.army)continue
   // Don't acquire ground targets through a hex deck.
   let blocked=false
   if(ground)for(const t of b.targets){
    if(t.hp<=0)continue
    const dx=t.x-e.x,dy=(t.y-e.y)*aspect,dot=dx*x+dy*y
    if(dot>0&&dot<d2&&Math.abs(dx*y-dy*x)<radius*d){blocked=true;break}
   }
   if(!blocked){pick=u;best=score}
  }
 }
 return pick
}
export function wound(b,u,damage,x,y){
 if(u.hp<=0)return
 u.hp=Math.max(0,u.hp-Math.round(damage))
 u.hitAt=b.visualTime
 if(u.hp){
  if(u.hp<u.max*.32)u.smokeUntil=b.visualTime+3
  return
 }
 u.spent=u.offline=true
 b.ops.spent=true
 if(u.flight){
  // Queued aircraft never left the hangar.
  if(u.flight.age>=0)crash(b,u.flight,u.item)
  return
 }
 const body=b.casualties.take()
 body.ally=true;body.k=u.item.icon-5;body.x=u.x;body.y=u.y;body.age=0
 body.yaw=u.yaw??Math.atan2(u.y*aspect,u.x);body.phase=u.motionPhase??0
 prepareFall(body,u,impactBearing(u,x,y),b.visualTime)
 body.spec=u.item;body.alt=body.stage=body.bossScale=undefined
 if(u.item.group===3)b.play?.('blast')
}

export function crash(b,f,item,mini=false){
 const body=b.casualties.take()
 body.ally=true;body.k=item.icon-5;body.spec=item;body.mini=mini
 body.x=f.x;body.y=f.y;body.alt=f.alt??460;body.yaw=f.yaw;body.age=0
 body.phase=f.phase??0;body.stage=body.bossScale=undefined
 body.buckle=.5+.3*Math.sin(body.phase+f.x*.17+f.y*.13)
 body.fallTime=Math.max(.38,Math.min(1.25,Math.sqrt(body.alt/560)))
 const speed=16*(f.pace??1)*(mini?1:Math.min(1,f.age))
 body.vx=Math.cos(body.yaw)*speed;body.vy=Math.sin(body.yaw)*speed/aspect
}
