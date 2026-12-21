import {supportState,supportTick} from './specialists.js'
import {dispatch,departures,travel,handoff,replan} from './egress.js'
import {train,growth} from './infantry.js'
import barracks from './buildings/barracks/barracks.json' with {type:'json'}
import {weaponCue} from './audio/sounds.js'
import baseConfig from './buildings/core/core.json' with {type:'json'}
import {catalog} from './facilities/catalog.js'
import {layout,placement} from './facilities/grid.js'
import {unitPrice,production,refreshGrid,tickFacilities,damageBonus} from './facilities/effects.js'
import {advance,pursue,reachOf,canAttack} from './command.js'
import {balance,spend,refreshOrders,prepareStage,coreWeapon} from './strategy.js'
export {balance} from './strategy.js'
import {NodePool} from './nodePool.js'
import {launch,patrol,intercept} from './patrol.js'
import {removalAge} from './transitions.js'
import {trackCore} from './mount.js'
import {assault,prepareTargets} from './assault.js'
import {deckHeight,directions} from '../battle/defense.js'
import {tiles,launchHeight,padRadius} from './board.js'
export {tiles} from './board.js'
import {chapter} from '../battle/campaign.js'
import {unitStats,air,vehicle} from '../battle/catalog.js'
import {zones,rank,byName,population} from './library.js'

export function enter(p,zone){
 if(!Number.isInteger(zone)||zone<0||zone>=zones.length||(!p.sandbox&&zone>p.cleared)||p.run)return
 p.run={zone,stage:0,hp:baseConfig.hp,cash:chapter(zone).cash,land:tiles.map(()=>null),army:[],levels:{...p.levels},cleared:p.cleared}
 p.run.buildingPack=catalog.pack
 if(p.sandbox)p.run.sandbox=true
}
export const visible=(r,i)=>r.land[i]||tiles[i].price===40||tiles[i].near.some(n=>r.land[n])
export function acquire(r,i){
 if(r.inBattle||!tiles[i]||r.land[i]||!visible(r,i)||balance(r)<tiles[i].price)return false
 spend(r,tiles[i].price)
 r.land[i]={name:'',level:1}
 arrange(r)
 return true
}
const has=(r,name)=>r.land.some(s=>s?.name===name)
export const quantities=[1,3,5,10]
export const price=(r,item,count=1)=>count*unitPrice(item,item.group<2?{}:layout(r).fx)
export function need(r,item,i,count=1){
 if(!item||byName[item.name]!==item)return '图鉴已刷新'
 if(!quantities.includes(count)||item.group<2&&count!==1)return '数量无效'
 if(r.inBattle&&item.group<2)return '战斗中禁止建造'
 if(!rank(r,item.name))return '下次进入战区生效'
 if(!r.sandbox&&item.source&&!layout(r).active.has('lab'))return '需运行中的实验室'
 if(!r.sandbox&&item.factory&&!has(r,item.factory))return '需建'+item.factory
 if(!r.sandbox&&item.factory==='训练中心'&&!r.land.some((s,j)=>s?.name==='训练中心'&&tiles[j].near.some(n=>r.land[n]?.name==='兵工厂')))return '训练中心需紧邻兵工厂'
 if(item.group<2&&(!r.land[i]||r.land[i].name))return '请选择空地'
 if(item.group>=2&&population(r)+count*(item.population||1)+(r.directive==='jeep'&&!r.inBattle?1:0)>24)return '驻军空位不足'
 if(!r.sandbox&&item.group<2){
  const why=placement(r,item,i)
  if(why)return why
 }
 if(balance(r)<price(r,item,count))return '金币不足'
 return ''
}
function addBatch(r,item,count){
 const first=r.army.length
 const base=first*2.39996323+.31
 for(let j=0;j<count;j++){
  r.army.push(item.name)
  if(count>1){
   r.bearings??={}
   r.bearings[first+j]=base+j*2*Math.PI/count
  }
 }
 arrange(r)
 if(!air(item.icon-5))dispatch(r,first)
}
export function deploy(r,item,i,count=1){
 if(r.inBattle||!item.cost||need(r,item,i,count))return false
 spend(r,price(r,item,count))
 if(item.group<2){
  r.land[i].name=item.name
  r.land[i].paid=r.sandbox?0:item.cost
  if(item.id)r.land[i].id=item.id
  r.history=[]
  const first=r.army.length
  if(item.name==='兵工厂')initialSquad(r)
  arrange(r)
  if(first<r.army.length)dispatch(r,first,.55)
 }else addBatch(r,item,count)
 refreshOrders(r)
 return true
}
export function minePrice(r,i){
 const site=r.land[i],mine=catalog.ids.get('mine')
 if(site?.name!==mine.name)return Infinity
 return Math.max(0,(mine.upgradeCosts[site.level-1]??Infinity)-(r.discount||0))
}
export function upgradePrice(r,i){
 const s=r.land[i],d=catalog.names.get(s?.name)
 if(!d?.upgradeCosts||!Number.isInteger(s.level)||s.level<1||s.level>=5)return Infinity
 return d.id==='mine'?minePrice(r,i):d.upgradeCosts[s.level-1]
}
export function improve(r,i){
 const s=r.land[i],fee=upgradePrice(r,i)
 if(r.inBattle||!Number.isFinite(fee)||balance(r)<fee)return false
 const d=catalog.names.get(s.name)
 if(d.upgradeHp&&s.hp!=null)s.hp+=d.upgradeHp[s.level-1]-(d.upgradeHp[s.level-2]??d.hp)
 spend(r,fee)
 s.paid=(s.paid??0)+(r.sandbox?0:fee)
 s.level++
 if(d.id==='mine')r.discount=0
 refreshOrders(r)
 return true
}
export const income=r=>r.land.reduce((v,s)=>v+production(s),baseConfig.income)
export function settle(p,b){
 if(!b.won||b.lost||b.r.hp<=0||b.paid||!p.run||p.run.zone!==b.r.zone||p.run.stage!==b.r.stage)return
 b.paid=true
 delete b.r.inBattle
 const r=b.r,key=r.zone+'-'+r.stage,stars=1+Number(r.hp>=baseConfig.hp*.7)+Number(r.hp>=baseConfig.hp*.9375)
 if(!p.stars[key])p.points+=40
 const best=p.stars[key]||0
 if(Number.isFinite(b.time)&&stars>=best){
  p.times??={}
  p.times[key]=stars>best?b.time:Math.min(p.times[key]??Infinity,b.time)
 }
 p.stars[key]=Math.max(best,stars)
 if(++r.stage===5){
  if(r.zone===p.cleared){p.points+=120;p.cleared++}
  p.run=null
 }else{
  for(const g of b.targets||[])if(g.site!=null&&g.hp>0)r.land[g.site].hp=g.hp
  if(b.trial!=null){
   r.army.splice(b.trial,1)
   for(const key of ['flights','bearings'])if(r[key]){
    for(let i=b.trial;i<r.army.length;i++){
     if(r[key][i+1]!=null)r[key][i]=r[key][i+1]
     else delete r[key][i]
    }
    delete r[key][r.army.length]
   }
   for(const [slot,f] of Object.entries(r.flights||{}))f.slot=Number(slot)
   arrange(r)
  }
  departures(r)?.clear()
  delete r.emergencyPower
  prepareStage(r)
  r.cash+=120+(b.salvage||0);r.hp=Math.min(baseConfig.hp,r.hp+baseConfig.recovery)
  p.run=r
 }
}
const forecasts=new Map()
export function forecast(r){
 if(!forecasts.has(r.zone)){
  const data=chapter(r.zone)
  forecasts.set(r.zone,data.stages.map(s=>({
   count:s.count,axes:data.attack[s.start][0].map(a=>directions[a]).join('、')
  })))
 }
 return forecasts.get(r.zone)[r.stage]
}
export const waveCount=r=>forecast(r).count
export {reachOf} from './command.js'
// New and migrated stage-one saves use the same once-per-zone reward.
const squadSize=barracks.initialSquad
export function initialSquad(r){
 if(!r||r.inBattle||r.stage!==0||r.squadIssued||!has(r,'兵工厂'))return false
 r.squadIssued=true
 r.squadStart=r.army.length
 const available=(r.directive==='jeep'?23:24)-population(r)
 for(let i=0;i<Math.min(squadSize,available);i++)r.army.push('步枪兵')
 return true
}

// Work in circular world coordinates. The campaign stores the Z axis at 15/17.
export function arrange(r){
 const positions=[]
 const clearance=(deckHeight(0,r.land.filter(s=>s?.name).length)+265)/.85
 let delay=0
 const pads=r.land.flatMap((tile,i)=>tile?[tiles[i]]:[])
 for(let i=0;i<r.army.length;i++){
  const item=byName[r.army[i]],k=item.icon-5
  if(air(k)){
   r.flights??={}
   if(r.flights[i]){
    r.flights[i].kind=k
    delay=Math.max(delay,.32-r.flights[i].age)
   }
   else{
    const index=r.land.findIndex(t=>t?.name===item.factory)
    const f=launch(tiles[index]??{x:0,y:0},launchHeight(r,index,k),i,delay,r.bearings?.[i])
    f.pad=index;f.kind=k
    r.flights[i]=f
    delay+=.32
   }
   const flight=r.flights[i]
   flight.clearance=clearance
   if(flight.age<=0)flight.alt=flight.height=launchHeight(r,flight.pad,k)
   positions.push(null)
   continue
  }
  const order=r.squadStart==null?-1:i-r.squadStart
  const starter=order>=0&&order<squadSize
  const slot=starter?order:i-(order>=squadSize?squadSize:0)
  const a=starter?slot*Math.PI*2/squadSize:(r.bearings?.[i]??(slot*2.39996323+.31))
  const size=vehicle(k)?16:8
  let radius=starter?padRadius*3.2:110
  const dx=Math.cos(a),dz=Math.sin(a)
  // Only move outward along this unit's sector when a pad or another unit occupies it.
  while(true){
   const x=radius*dx,z=radius*dz
   if(!pads.some(t=>(x-t.x)**2+(z-t.y*17/15)**2<(padRadius+size)**2)&&
      !positions.some(t=>t&&(x-t.x)**2+(z-t.y*17/15)**2<(size+t.size)**2)){
    positions.push({x,y:z*15/17,size})
    break
   }
   radius+=5
  }
 }
 r.formation=positions
 replan(r)
}
export function post(r,i){
 if(!r.formation?.[i]&&!r.flights?.[i])arrange(r)
 return r.flights?.[i]??r.formation[i]
}
function credit(owner,dt,rate){
 const seconds=(owner.credit||0)+dt
 const whole=Math.floor(seconds+1e-8)
 owner.credit=Math.max(0,seconds-whole)
 return whole*rate
}
export function battle(run,play=null){
 if(!run||run.inBattle||run.options?.length)return null
 const r=JSON.parse(JSON.stringify(run)),data=chapter(r.zone)
 initialSquad(r)
 arrange(r)
 handoff(run,r)
 r.inBattle=true
 r.history=[]
 const {start,end}=data.stages[r.stage]
 const weapon=r.tier?coreWeapon(r.tier):{...byName['主基地'],period:baseConfig.period}
 if(r.directive==='salvo')weapon.period=(weapon.period||.25)/1.25
 const guns=[{tier:r.tier??0,item:weapon,x:0,y:0,cd:0}]
 const trial=r.directive==='jeep'&&population(r)<24?r.army.length:null
 if(trial!=null)addBatch(r,byName['武装吉普'],1)
 r.land.forEach((s,i)=>{if(s?.name)guns.push({item:byName[s.name],...tiles[i],site:i,cd:0})})
 const targets=prepareTargets(guns,r)
 const units=[],aircraft=[]
 function arm(item,army){
  const {x,y,size}=post(r,army)
  const unit={item,army,x,y,size,cd:0,deploying:departures(r)?.has(army)??false}
  if(r.flights?.[army]){unit.flight=r.flights[army];aircraft.push(unit)}
  units.push(unit)
  guns.push(unit)
 }
 r.army.forEach((name,i)=>arm(byName[name],i))
 let wave=start,spawn=0,delay=0,elapsed=0
 const projectiles=new NodePool()
 const enemies=[],shots=projectiles.active,fallen=[]
 function fire(gun,target,blast,origin){
  play?.(weaponCue(gun))
  const shot=projectiles.take()
  const hostile=gun.k!=null
  shot.enemy=hostile?gun:null
  shot.building=hostile?target:null
  shot.gun=hostile?null:gun
  shot.origin=origin;shot.alt=gun.flight?.alt;shot.k=target.k
  shot.x=gun.x;shot.y=gun.y;shot.u=target.x;shot.v=target.y
  shot.life=.14;shot.blast=blast
 }
 function reinforce(item,count=1){
  if(b.finishing||b.won||b.lost||item.group<2||need(r,item,null,count))return false
  spend(r,price(r,item,count))
  const first=r.army.length
  addBatch(r,item,count)
  for(let i=first;i<r.army.length;i++)arm(item,i)
  refreshGrid(b)
  return true
 }
 function trainClass(item){
  if(b.finishing||b.won||b.lost||!train(r,item))return false
  refreshGrid(b)
  return true
 }
 const b={support:supportState(),trainClass,play,time:0,waveTime:0,visualTime:0,intermission:0,ready,trial,fire,reinforce,r,guns,units,enemies,shots,fallen,targets,ruins:[],count:end-start,wave:1,step}
 refreshGrid(b)
 function ready(){
  if(!b.intermission||b.lost||b.won)return false
  b.intermission=0
  play?.('wave')
  b.nextAxes=null
  return true
 }
 function moveAircraft(dt){
  if(!aircraft.length)return
  for(const e of enemies)e.assigned=0
  for(const u of aircraft){
   u.target=u.flight.age<0||u.flight.age<u.manualUntil?null:u.focus?.hp>0?u.focus:intercept(u.flight,enemies)
   const f=patrol(u.flight,u.item.icon-5,dt,u.target,aircraft)
   u.x=f.x;u.y=f.y
  }
 }
 function step(dt){
  if(b.won||b.lost)return
  for(let i=fallen.length-1;i>=0;i--)if((fallen[i].age+=dt)>=removalAge)fallen.splice(i,1)
  for(let i=shots.length-1;i>=0;i--)if((shots[i].life-=dt)<=0){
   if(shots[i].blast)play?.('blast')
   projectiles.release(i)
  }
  b.visualTime+=dt
  travel(r,dt,units)
  if(b.finishing||b.intermission){
   for(const u of units){
    if(u.focus){u.focus=null;u.route=null}
    if(!u.flight&&!b.finishing)advance(u,dt)
   }
   moveAircraft(dt)
   if(b.intermission){
    b.intermission=Math.max(0,b.intermission-dt)
    if(b.intermission<1e-8){play?.('wave');b.intermission=0;b.nextAxes=null}
    return
   }
   if(!fallen.length)b.won=true
   return
  }
  const [axes,list]=data.attack[wave]
  const before=Math.floor(elapsed)
  elapsed+=dt;b.time=elapsed
  const tick=Math.floor(elapsed)>before
  tickFacilities(b,tick)
  supportTick(b,tick)
  const fx=b.network.fx,team=b.support
  let repair=fx.heal||0,slow=1,boost=1,radar=1+((fx.range||0)+team.sight-team.fog)/100
  for(const g of guns){
   if(g.deploying||g.sleeping||g.hp===0||g.flight?.age<1)continue
   const stats=growth[g.level??1]
   if(g.item.rescue)repair+=Math.round(g.item.rescue*g.strength)
   if(g.item.heal)repair+=stats.heal
   if(g.item.boost)boost=Math.max(boost,1+stats.boost/100)
   if(g.item.slow)slow=Math.min(slow,1-stats.slow/100)
  }
  const paidTime=Math.min(dt,Math.max(0,90-b.waveTime))
  b.waveTime+=dt
  if(paidTime>0){
   r.cash+=credit(r,paidTime,baseConfig.income)
   for(const g of targets)if(g.hp>0&&!g.sleeping&&g.item.facility?.effects.income){
    const mine=r.land[g.site]
    r.cash+=credit(mine,paidTime,production(mine))
   }
  }
  if(tick){
   targets[0].hp=r.hp=Math.min(baseConfig.hp,r.hp+repair)
  }
  delay-=dt
  if(spawn<list.length&&delay<=0){
   const k=list[spawn],a=(axes[spawn%axes.length]+(spawn%3-1)*.25)*Math.PI/4
   const hp=unitStats(k)[2]*data.health
   enemies.push({phase:spawn*1.8,k,hp,max:hp,a,d:201,x:201*Math.cos(a),y:201*Math.sin(a)*15/17})
   delay=.58;spawn++
  }
  pursue(b,radar)
  for(const u of units)if(!u.flight)advance(u,dt)
  moveAircraft(dt)
  for(const g of guns){
   const w=g.item
   if(!w.damage||w.stationary&&g.moving||g.deploying||g.sleeping||g.hp===0||g.flight?.age<1)continue
   g.cd-=dt
   const core=g===guns[0]
   if(!core&&g.cd>0)continue
   let target,best=Infinity
   const reach=reachOf(w)*radar*g.reach*(w.blast?1+team.observer/100:1)
   for(const e of enemies){
    if(e.hp<=0||!canAttack(w,e))continue
    const dist=(g.x-e.x)**2+(g.y-e.y)**2
    if(w.minRange&&dist<w.minRange**2)continue
    const score=e===(g.focus||g.target)?-Infinity:e.d-(w.armor&&vehicle(e.k)||w.antiPersonnel&&!vehicle(e.k)?200:0)
    if(score<best&&dist<reach*reach){
     target=e;best=score
    }
   }
   if(!target)continue
   const origin=core?trackCore(g,target,deckHeight(0,targets.length-1-b.ruins.length),dt):null
   if(g.cd>0||core&&!origin)continue
   const speed=w.group===2?team.reload:w.group<2||core?team.towerSpeed:g.flight?0:team.convoy
   g.cd=(w.period||Math.max(.25,w.damage/75))/(g.rate*(1+speed/100))
   if(!core&&!g.flight){
    g.aim=Math.atan2((target.y-g.y)/.15,(target.x-g.x)/.17)
    if(!g.moving)g.yaw=g.aim
   }
   g.fired=b.visualTime
   fire(g,target,w.blast,origin)
   const damage=w.damage*boost*g.strength
   target.hp-=damage*damageBonus(fx,target.k)
   if(w.blast)for(const e of enemies)if(e!==target&&canAttack(w,e)&&Math.hypot(e.x-target.x,e.y-target.y)<(w.splash?w.splash*.17:35))e.hp-=damage*.6*damageBonus(fx,e.k)
  }
  for(let i=enemies.length-1;i>=0;i--){
   const e=enemies[i]
   if(e.hp<=0){
    if(fx.salvage){
     b.scrap=(b.scrap||0)+7*fx.salvage
     b.salvage=Math.min(120,Math.floor(b.scrap/100))
    }
    r.cash+=7;fallen.push({...e,age:0});enemies.splice(i,1)
   }else assault(e,b,dt,air(e.k)?slow*(1-team.jamAir/100):slow*(1-(fx.slowGround||0)/100))
  }
  if(b.gridRuins!==b.ruins.length){replan(r);refreshGrid(b)}
  if(!r.hp)b.lost=true
  else if(!enemies.length&&spawn===list.length){
   if(wave===end-1)b.finishing=true
   else{
    play?.('alert');wave++;b.wave++;spawn=0;delay=0
    b.waveTime=0;b.intermission=12
    b.nextAxes=data.attack[wave][0].map(a=>directions[a]).join('、')
   }
  }
 }
 return b
}
