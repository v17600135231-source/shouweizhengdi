import {liveSeason,stageRules,rates} from './tuning.js'
import {prepareFall} from '../battle/fall.js'
import {freeSlots,canIssueJeep,rewardKill} from './population.js'
import {endlessWaves} from './endless.js'
import {inSector,traverseGun,armRound,landRound,splash} from './vehicleFire.js'
import {checkSniper} from './sniper.js'
import {clearSpawn} from './terrainRoute.js'
import {startIngress} from './ingress.js'
import {releaseTarget} from './engagement.js'
import {initAugments,offer,coreExtras} from './augments.js'
import {spawnGap,tallyKill,spawnAxis,waveDirections} from './battleTempo.js'
import {obstacles} from '../battle/obstacles.js'
import {region,bend} from '../battle/region.js'
import {assign,fireCost,reload,waitForOpening,stillClear,rememberScan} from './fireControl.js'
import {equipElite,affixFor,collect,payMaterials,traits} from './intel/research.js'
import {enemyTick,escort} from './hostiles.js'
import {startBoss,bossTick,bossEscort} from './boss.js'
import {invader} from '../battle/enemies/catalog.js'
import {intelSession} from './intel/catalog.js'
import {targetHeight} from './mount.js'
import {prepareShot} from './attackVisuals.js'
import {defenseCombat} from './defenses/combat.js'
import {defenseByName} from './defenses/catalog.js'
import {supportState,supportTick} from './specialists.js'
import {dispatch,departures,clearDepartures,travel,handoff,replan} from './egress.js'
import {train,growth} from './infantry.js'
import barracks from './buildings/barracks/barracks.json' with {type:'json'}
import {weaponCue} from './audio/sounds.js'
import baseConfig from './buildings/core/core.json' with {type:'json'}
import {catalog} from './facilities/catalog.js'
import {layout,placement} from './facilities/grid.js'
import {unitPrice,production,refreshGrid,tickFacilities} from './facilities/effects.js'
import {takePosition,wander,patrolIdle,patrolGrid} from './groundPatrol.js'
import {advance,pursue,rangeFactor,gunReach,canAttack} from './command.js'
import {balance,spend,refreshOrders,prepareStage,coreWeapon} from './strategy.js'
export {balance} from './strategy.js'
import {NodePool} from './nodePool.js'
import {launch,patrol,reserveIntercepts,scanIntercept} from './patrol.js'
import {removalAge} from './transitions.js'
import {trackCore} from './mount.js'
import {airOps} from './airOps.js'
import {assault,impact,prepareTargets} from './assault.js'
import {deckHeight,coreScale} from '../battle/defense.js'
import {invalidateBase,tiles,launchHeight,setHome,padRadius,outerRing} from './board.js'
export {tiles} from './board.js'
import {chapter} from '../battle/campaign.js'
import {unitStats,air,vehicle} from '../battle/catalog.js'
import {zones,rank,byName,slotsFor} from './library.js'

import {seasonFor} from '../battle/season.js'
import {recordResult,migrateCampaign} from './records.js'

export function enter(p,zone,api){
 if(!Number.isInteger(zone)||zone<0||zone>=zones.length||(!p.sandbox&&zone>p.cleared)||p.run)return
 migrateCampaign(p)
 const mission=chapter(zone,liveSeason()??seasonFor(api))
 p.run={zone,mission,stage:0,hp:baseConfig.hp,cash:mission.cash,land:tiles.map(()=>null),army:[],levels:{...p.levels},cleared:p.cleared}
 p.run.buildingPack=catalog.pack
 if(p.sandbox)p.run.sandbox=true
}
export const visible=(r,i)=>r.land[i]||tiles[i].price===40||tiles[i].near.some(n=>r.land[n])
export function acquire(r,i){
 if(r.inBattle||!tiles[i]||r.land[i]||!visible(r,i)||balance(r)<tiles[i].price)return false
 spend(r,tiles[i].price)
 r.land[i]={name:'',level:1}
 invalidateBase(r)
 arrange(r)
 return true
}
const has=(r,name)=>r.land.some(s=>s?.name===name)
export const quantities=[1,3,5,10,20,30]
export const price=(r,item,count=1,network)=>count*unitPrice(item,item.group<2?{}:(network??layout(r)).fx)
export function need(r,item,i,count=1,available,network){
 if(!item||byName[item.name]!==item)return '图鉴已刷新'
 if(!quantities.includes(count)||item.group<2&&count!==1)return '数量无效'
 if(r.inBattle&&item.group<2)return '战斗中禁止建造'
 if(!rank(r,item.name))return '下次进入战区生效'
 if(!r.sandbox&&item.source&&!(network??layout(r)).active.has('lab'))return '需运行中的实验室'
 if(!r.sandbox&&item.factory&&!has(r,item.factory))return '需建'+item.factory
 if(!r.sandbox&&item.factory==='训练中心'&&!r.land.some((s,j)=>s?.name==='训练中心'&&tiles[j].near.some(n=>r.land[n]?.name==='兵工厂')))return '训练中心需紧邻兵工厂'
 if(item.group<2&&(!r.land[i]||r.land[i].name))return '请选择空地'
 if(item.group>=2&&count*slotsFor(r,item)>(available??freeSlots(r)))return '驻军空位不足'
 if(item.group<2){
  const why=placement(r,item,i)
  if(why)return why
 }
 if(balance(r)<price(r,item,count,network))return '金币不足'
 return ''
}
function addBatch(r,item,count,enemies,visibility){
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
 if(!air(item.icon-5))dispatch(r,first,0,null,null,enemies,visibility)
}
export function deploy(r,item,i,count=1,visibility){
 if(r.inBattle||!item.cost||need(r,item,i,count))return false
 spend(r,price(r,item,count))
 if(item.group<2){
  r.land[i].name=item.name
  invalidateBase(r)
  r.land[i].paid=r.sandbox?0:item.cost
  if(item.id)r.land[i].id=item.id
  r.history=[]
  const first=r.army.length
  if(item.name==='兵工厂')initialSquad(r)
  arrange(r)
  if(first<r.army.length)dispatch(r,first,.55)
 }else addBatch(r,item,count,undefined,visibility)
 refreshOrders(r)
 return true
}
export function minePrice(r,i){
 const site=r.land[i],mine=catalog.ids.get('mine')
 if(site?.name!==mine.name)return Infinity
 return Math.max(0,(mine.upgradeCosts[site.level-1]??Infinity)-(r.discount||0))
}
export function upgradePrice(r,i){
 const s=r.land[i],d=defenseByName.get(s?.name)??catalog.names.get(s?.name)
 if(!d?.upgradeCosts||!Number.isInteger(s.level)||s.level<1||s.level>=5)return Infinity
 return d.id==='mine'?minePrice(r,i):d.upgradeCosts[s.level-1]
}
export function improve(r,i){
 const s=r.land[i],fee=upgradePrice(r,i)
 if(r.inBattle||!Number.isFinite(fee)||balance(r)<fee)return false
 const d=defenseByName.get(s.name)??catalog.names.get(s.name)
 if(d.upgradeHp&&s.hp!=null)s.hp+=d.upgradeHp[s.level-1]-(d.upgradeHp[s.level-2]??d.hp)
 spend(r,fee)
 s.paid=(s.paid??0)+(r.sandbox?0:fee)
 s.level++
 invalidateBase(r)
 if(d.id==='mine')r.discount=0
 refreshOrders(r)
 return true
}
export const income=r=>r.land.reduce((v,s)=>v+production(s),baseConfig.income)
export function settle(p,b){
 if(b.r.endless||!b.won||b.lost||b.r.hp<=0||b.paid||!p.run||p.run.zone!==b.r.zone||p.run.stage!==b.r.stage)return
 if(p.run.mission?.version!==b.r.mission?.version)return
 migrateCampaign(p)
 b.r.mission=p.run.mission
 b.paid=true
 payMaterials(p,b)
 delete b.r.inBattle
 delete b.r.battleSlots
 const reward=stageRules(b.r)?.bonus??rates.bonus
 const r=b.r,key=r.zone+'-'+r.stage,stars=1+Number(r.hp>=baseConfig.hp*.7)+Number(r.hp>=baseConfig.hp*.9375)
 if(!p.stars[key])p.points+=40
 recordResult(p,key,stars,b.time)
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
  clearDepartures(r)
  prepareStage(r)
  r.cash+=reward+(b.salvage||0);r.hp=Math.min(baseConfig.hp,r.hp+baseConfig.recovery)
  p.run=r
 }
}
const forecasts=new WeakMap()
export function forecast(r){
 const data=r.mission??chapter(r.zone)
 if(!forecasts.has(data)){
  forecasts.set(data,data.stages.map((s,stage)=>{
   const last=data.attack[s.end-1][1]
   const wave=data.attack[s.end-2]?.[1]
   const unit=wave&&invader[wave[wave.length-1]]
   const affix=unit?.affixes?affixFor(unit,{zone:r.zone,stage}):null
   const warning=affix?unit.name+'  ['+traits[affix].name+']':''
   const finale=invader[last.find(k=>invader[k]?.boss)]
   return {count:s.count,warning,affix,champion:affix?unit.k:null,escort:invader[last.at(-1)]?.name,elite:finale?.name,finale:finale?.k,axes:waveDirections(data.attack[s.start])}
  }))
 }
 return forecasts.get(data)[r.stage]
}
export const waveCount=r=>forecast(r).count
export {reachOf} from './command.js'
// New and migrated stage-one saves use the same once-per-zone reward.
const squadSize=barracks.initialSquad
export function initialSquad(r){
 if(!r||r.inBattle||r.stage!==0||r.squadIssued||!has(r,'兵工厂'))return false
 r.squadIssued=true
 r.squadStart=r.army.length
 const available=freeSlots(r)
 r.squadCount=Math.max(0,Math.min(squadSize,available))
 for(let i=0;i<r.squadCount;i++)r.army.push('步枪兵')
 return true
}

// Work in circular world coordinates. The campaign stores the Z axis at 15/17.
export function arrange(r){
 const positions=[]
 const built=r.land.filter(s=>s?.name).length,outer=outerRing(r)
 const clearance=(deckHeight(0,built,outer)+265*coreScale)/.85
 let delay=0
 const pads=r.land.flatMap((tile,i)=>tile?[tiles[i]]:[])
 for(let i=0;i<r.army.length;i++){
  const item=byName[r.army[i]],k=item.icon-5
  if(air(k)){
   r.flights??={}
   if(r.flights[i]){
    r.flights[i].kind=k
    const f=r.flights[i]
    delay=Math.max(delay,.32-f.age)
    if(r.land[f.pad]?.name!==item.factory){
     const pad=r.land.findIndex(t=>t?.name===item.factory)
     if(pad!==f.pad)setHome(r,f,pad)
    }
    if(f.age<=0)f.alt=f.height=launchHeight(r,f.pad,k,built,outer)
   }
   else{
    const index=r.land.findIndex(t=>t?.name===item.factory)
    const f=launch(tiles[index]??{x:0,y:0},launchHeight(r,index,k,built,outer),i,delay,r.bearings?.[i])
    f.pad=index;f.kind=k
    r.flights[i]=f
    delay+=.32
   }
   const flight=r.flights[i]
   flight.pace=item.pace||1
   flight.turn=item.hull==='heavy'||item.hull==='carrier' ? .74:item.hull==='delta'?1.22:1
   flight.clearance=clearance
   positions.push(null)
   continue
  }
  const order=r.squadStart==null?-1:i-r.squadStart
  const count=r.squadCount??squadSize
  const starter=order>=0&&order<count
  const slot=starter?order:i-(order>=count?count:0)
  const a=starter?slot*Math.PI*2/count:(r.bearings?.[i]??(slot*2.39996323+.31))
  const size=vehicle(k)?16:8
  let radius=starter?padRadius*3.2:110
  const dx=Math.cos(a),dz=Math.sin(a)
  // Only move outward along this unit's sector when a pad or another unit occupies it.
  while(true){
   const x=radius*dx,z=radius*dz
   if(!obstacles(r.zone).blocked(x,z,size)&&!pads.some(t=>(x-t.x)**2+(z-t.y*17/15)**2<(padRadius+size)**2)&&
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
export function battle(run,play=null,profile=null,entryPlanes=null){
 if(!run||run.inBattle||run.options?.length)return null
 const r=JSON.parse(JSON.stringify(run)),data=r.mission??chapter(r.zone)
 initialSquad(r)
 arrange(r)
 handoff(run,r)
 r.inBattle=true
 r.history=[]
 const {start,end}=data.stages[r.stage]
 const endless=r.endless?endlessWaves(data):null
 const attackAt=i=>endless?endless(i).attack:data.attack[i]
 // Apply at spawn so saved missions retain their authored zone difficulty.
 const rules=stageRules(r),killGold=rules?.kill??rates.kill
 const durability=(rules?.strength??1)*data.health*(1.32+.08*r.stage)
 const offenseBase=(rules?.strength??1)*(r.endless?1.25:1.18+.05*r.stage+Math.min(r.zone,12)*.032+Math.max(0,r.zone-12)*.008)
 const guns=[],targets=[]
 function mountBuildings(){
  const weapon=r.tier?coreWeapon(r.tier):{...byName['主基地'],period:baseConfig.period}
  if(r.directive==='salvo')weapon.period=(weapon.period||.25)/1.25
  guns.length=targets.length=0
  guns.push({tier:r.tier??0,item:weapon,x:0,y:0,cd:0})
  r.land.forEach((s,i)=>{if(s?.name)guns.push({item:byName[s.name],...tiles[i],site:i,cd:0,level:s.level||1})})
  targets.push(...prepareTargets(guns,r))
 }
 const trial=r.directive==='jeep'&&canIssueJeep(r)?r.army.length:null
 if(trial!=null)addBatch(r,byName['武装吉普'],1)
 mountBuildings()
 const units=[],aircraft=[]
 function arm(item,army){
  const {x,y,size}=post(r,army)
  const unit={item,army,x,y,size,cd:0,deploying:departures(r)?.has(army)??false}
  if(r.flights?.[army]){unit.flight=r.flights[army];aircraft.push(unit)}
  if(!unit.flight&&!unit.deploying)takePosition(run,unit)
  units.push(unit)
  guns.push(unit)
 }
 r.army.forEach((name,i)=>arm(byName[name],i))
 let wave=start,spawn=0,delay=0,elapsed=0
 const plans={...profile?.intel?.plans}
 const intel=profile?intelSession(profile,run):null
 const projectiles=new NodePool(),casualties=new NodePool()
 const enemies=[],shots=projectiles.active,fallen=casualties.active
 function fire(gun,target,blast,origin,mode){
  if(gun.item?.role==='stealth')gun.exposed=b.time+2
  const shot=projectiles.take()
  const hostile=gun.k!=null
  shot.enemy=hostile?gun:null
  shot.gun=hostile?null:gun
  shot.origin=origin;shot.alt=gun.flight?.alt??gun.alt
  shot.x=gun.x;shot.y=gun.y;shot.u=target.x;shot.v=target.y
  shot.blast=blast
  prepareShot(shot,gun,target,b,mode)
  play?.(weaponCue(gun,shot.mode))
  return shot
 }
 function reinforce(item,count=1,visibility){
  if(b.refit||b.reviewPerks||b.draft||b.finishing||b.won||b.lost||item.group<2||need(r,item,null,count))return false
  spend(r,price(r,item,count))
  const first=r.army.length
  addBatch(r,item,count,enemies,visibility)
  for(let i=first;i<r.army.length;i++)arm(item,i)
  refreshGrid(b)
  return true
 }
 function trainClass(item){
  if(b.reviewPerks||b.draft||b.finishing||b.won||b.lost||!train(r,item))return false
  refreshGrid(b)
  return true
 }
 const area=region(r.zone)
 const squads=new Array(8)
 // Cache a wave only once, including when radar is temporarily disabled.
 const directions=[]
 const warningFor=i=>endless?endless(i).directions:(directions[i]??=waveDirections(data.attack[i]))
 const b={earned:0,area,terrain:obstacles(r.zone),speed:1,streak:0,bestStreak:0,streakUntil:0,openers:new Map(),support:supportState(),trainClass,play,time:0,waveTime:0,visualTime:0,intermission:0,ready,trial,fire,reinforce,r,guns,units,enemies,shots,fallen,targets,casualties,ruins:[],count:endless?Infinity:end-start,clearedWaves:0,kills:0,wave:1,offense:()=>offenseBase+(endless?.035*(b.wave-1):0),step}
 initAugments(b)
 const ops=b.ops=airOps(b,aircraft)
 let defense=b.defense=defenseCombat(b)
 b.impact=(t,damage,ignite,x,y)=>impact(b,t,damage,ignite,x,y)
 refreshGrid(b)
 // All roster-indexed state moves once per casualty batch. Buildings form
 // the fixed prefix of guns; flight and selection order must remain stable.
 const remap=[]
 function removeSpent(){
  const exits=departures(r),n=units.length,base=guns.length-n
  const start=r.squadStart,end=start+(r.squadCount??squadSize)
  let count=0,planes=0
  for(let i=0;i<n;i++){
   const u=units[i]
   if(u.spent){
    remap[i]=-1
    exits?.delete(i)
    if(b.orderMark?.unit===u)b.orderMark=null
    if(i<start)r.squadStart--
    else if(i<end)r.squadCount=(r.squadCount??squadSize)-1
    continue
   }
   remap[i]=count
   u.army=count
   if(u.flight){
    aircraft[planes++]=u
    u.flight.slot=count
   }
   if(count!==i){
    units[count]=guns[base+count]=u
    r.army[count]=r.army[i]
    r.formation[count]=r.formation[i]
    if(exits?.has(i)){exits.set(count,exits.get(i));exits.delete(i)}
    if(r.flights){
     if(u.flight)r.flights[count]=u.flight
     else delete r.flights[count]
    }
    if(r.bearings){
     if(r.bearings[i]!=null)r.bearings[count]=r.bearings[i]
     else delete r.bearings[count]
    }
   }
   count++
  }
  for(let i=count;i<n;i++){
   if(r.flights)delete r.flights[i]
   if(r.bearings)delete r.bearings[i]
  }
  units.length=r.army.length=r.formation.length=count
  invalidateBase(r)
  guns.length=base+count
  aircraft.length=planes
  if(b.trial!=null)b.trial=remap[b.trial]<0?null:remap[b.trial]
  if(b.selected){
   let kept=0
   for(const id of b.selected)if(id<n&&remap[id]>=0)b.selected[kept++]=remap[id]
   b.selected.length=kept
  }
  ops.spent=false
 }
 let bossPending=false,bossWarned=false
 function warnBoss(){
  if(!bossPending||bossWarned)return
  bossWarned=true
  play?.('warning')
 }
 function beginRefit(){
  b.refit=true
  r.inBattle=false
  r.moves=1;r.history=[]
  b.selected=[];b.orderMark=null
  for(const t of targets)if(t.site!=null&&t.hp>0)r.land[t.site].hp=t.hp
  arrange(r)
 }
 function resumeRefit(){
  b.refit=false;r.inBattle=true;r.history=[]
  arrange(r)
  mountBuildings()
  b.ruins.length=0
  projectiles.begin();casualties.begin()
  for(const u of units){
   u.focus=u.lock=u.route=u.walk=null
   u.arriving=u.fallback=false;u.braced=0
   u.deploying=departures(r)?.has(u.army)??false
   if(!u.flight&&!u.deploying){
    const pos=post(r,u.army)
    u.x=pos.x;u.y=pos.y
    takePosition(r,u)
   }
   guns.push(u)
  }
  for(let i=units.length;i<r.army.length;i++)arm(byName[r.army[i]],i)
  defense=b.defense=defenseCombat(b)
  refreshGrid(b)
 }
 function ready(){
  if(b.reviewPerks||b.draft||!b.intermission||b.lost||b.won)return false
  if(b.refit)resumeRefit()
  b.intermission=0
  if(bossPending)warnBoss()
  else play?.('wave')
  b.nextAxes=null
  return true
 }
 function moveAircraft(dt){
  if(!aircraft.length)return
  reserveIntercepts(aircraft,enemies,b.visualTime)
  for(const u of aircraft){
   if(ops.move(u,dt))continue
   u.clock=b.time
   scanIntercept(u,enemies,b.visualTime)
   const f=patrol(u.flight,u.item.icon-5,dt,u.target,aircraft,u,area.spawn+27)
   u.x=f.x;u.y=f.y
  }
 }
 function step(dt){
  if(b.refit||b.reviewPerks||b.draft||b.won||b.lost)return
  b.visualTime+=dt
  b.chainQueries=0
  defense.advance(dt)
  let impactSound=false
  for(let i=fallen.length-1;i>=0;i--){
   const body=fallen[i]
   if(body.ally&&air(body.k)){
    const travelTime=Math.min(dt,body.fallTime-body.age)
    body.x+=body.vx*travelTime;body.y+=body.vy*travelTime
    body.age+=dt
    if(body.age<body.fallTime)continue
    ops.explosion(body,body.mini?16:26,body.mini?8:18,true)
    impactSound=true
   }else if((body.age+=dt)<removalAge)continue
   casualties.release(i)
  }
  if(impactSound)play?.('blast')
  for(let i=shots.length-1;i>=0;i--){
   const s=shots[i]
   s.age+=dt;s.life-=dt
   if(s.guided&&s.victim.hp>0){s.u=s.victim.x;s.v=s.victim.y}
   if(!s.arrived&&(s.beam||s.age>=s.duration)){
    if(s.damage)landRound(b,s)
    s.arrived=true
    defense.flash(s.u,s.v,s.end,s.size,s.mode)
    if(s.blast)play?.('blast')
   }
   if(s.arrived&&s.life<=0)projectiles.release(i)
  }
  if(departures(r))travel(r,dt,units,rangeFactor(b),b.support.observer)
  if(b.finishing||b.intermission){
   let grid=b.finishing?null:patrolGrid(units)
   for(const u of units){
    if(u.focus){u.focus=null;u.route=null}
    if(u.flight||b.finishing||u.deploying||u.arriving)continue
    if(u.route?.length){grid=null;u.walk=null;advance(u,dt,b.support.mobility)}
    else wander(r,units,u,u.army,dt,grid)
   }
   moveAircraft(dt)
   ops.coast()
   if(b.intermission){
    b.intermission=Math.max(0,b.intermission-dt)
    if(b.intermission<=3)warnBoss()
    if(b.intermission<1e-8){if(!bossPending)play?.('wave');b.intermission=0;b.nextAxes=null}
    return
   }
   if(!fallen.length){
    if(!b.finalOffered){
     b.finalOffered=true
     offer(b,b.wave,b.bossCleared)
    }
    if(!b.draft)b.won=true
   }
   return
  }
  const [axes,list]=attackAt(wave)
  // Resolve missiles, burning and direct hits at the same end-of-step timestamp.
  const paidTime=Math.min(dt,Math.max(0,90-b.waveTime))
  b.waveTime+=dt
  const before=Math.floor(elapsed)
  elapsed+=dt;b.time=elapsed
  const tick=Math.floor(elapsed)>before
  tickFacilities(b,tick)
  ops.step(dt,tick)
  if(ops.spent)removeSpent()
  const preview=b.network.active.has('radar')&&(endless||wave+1<end)
  if(preview&&b.radioWave!==wave){
   b.radioWave=wave
   play?.('radar')
  }
  b.earlyAxes=preview?warningFor(wave+1):null
  if(tick)for(const t of targets)if(t.burning>b.time&&t.hp>0)impact(b,t,6)
  if(!r.hp){b.lost=true;return}
  supportTick(b)
  const fx=b.network.fx,team=b.support
  let repair=fx.heal||0,slow=1,boost=1,radar=rangeFactor(b)
  for(const g of guns){
   if(g.offline||g.deploying||g.sleeping||g.hp===0||g.flight?.age<1)continue
   const stats=growth[g.level??1]
   if(g.item.boost)boost=Math.max(boost,1+stats.boost/100)
   if(g.item.slow)slow=Math.min(slow,1-stats.slow/100)
  }
  if(b.mods){
   repair+=b.mods.heal
   slow*=b.mods.slow
  }
  if(paidTime>0){
   const beforeIncome=r.cash
   r.cash+=credit(r,paidTime,baseConfig.income)
   for(const g of targets)if(g.hp>0&&!g.sleeping&&g.item.facility?.effects.income){
    const mine=r.land[g.site]
    r.cash+=credit(mine,paidTime,production(mine))
   }
   b.earned+=r.cash-beforeIncome
  }
  if(tick&&repair>0){
   targets[0].hp=r.hp=Math.min(baseConfig.hp,r.hp+repair)
  }
  delay-=dt
  if(spawn<list.length&&delay<=0){
   const k=list[spawn],direction=spawnAxis(axes,k,spawn),a=(direction+(spawn%3-1)*.25)*Math.PI/4
   const hp=unitStats(k)[2]*durability*(endless?1+.095*wave+.0025*wave*wave:1)
   const d=area.spawn
   const axis=direction%8
   const lane=d>201&&!air(k)
   const offset=(spawn%3-1)*.016
   const heading=lane?axis*Math.PI/4+bend(r.zone,axis,d)+offset:a
   const enemy={phase:spawn*1.8,k,bomber:k===16&&spawn%2===0,hp,max:hp,a,d,x:d*Math.cos(heading),y:d*Math.sin(heading)*15/17}
   if(!spawn)squads.fill(null)
   if(!air(k)&&!invader[k]?.boss){
    let squad=squads[axis]
    if(!squad||squad.count===4)squads[axis]=squad={count:0,focus:null}
    enemy.squad=squad
    const slot=squad.count++
    // Split the two wings after leaving the approach road.
    enemy.flank=slot===1?1:slot===2?-1:0
   }
   if(lane){enemy.lane=axis;enemy.offset=offset}
   if(invader[k]?.affixes)equipElite(enemy,invader[k],r,plans)
   if(invader[k]?.boss)startBoss(b,enemy,endless?b.wave%10===0:wave===end-1)
   startIngress(enemy,heading,entryPlanes)
   clearSpawn(b,enemy)
   intel?.encounter(enemy)
   enemies.push(enemy)
   delay+=spawnGap(b.wave-1+r.stage,spawn++)
  }
  pursue(b,radar)
  for(const u of units)if(!u.flight){
   if(u.item.sniper&&!u.deploying&&u.hp>0)checkSniper(b,u,dt)
   if(u.route?.length){
    u.walk=null
    advance(u,dt,b.support.mobility)
   }else if(!u.arriving)u.moving=false
  }
  moveAircraft(dt)
  defense.step(dt,boost,radar)
  for(const g of guns){
   const w=g.item
   if(w.defense||g.offline||!w.damage||w.stationary&&g.moving&&!g.arriving||g.deploying||g.sleeping||g.hp===0||g.flight?.age<1)continue
   // Retain only the fractional step of a running unit cooldown.
   // Never bank idle time for a burst when a new target comes into view.
   const cooling=g.cd>0&&!g.opening
   g.cd-=dt
   const core=g===guns[0]
   const turret=w.group===3&&!g.flight
   if(!core&&g.cd>0){
    if(turret&&g.lock?.hp>0)traverseGun(g,g.lock,dt)
    continue
   }
   const reach=gunReach(g,radar,team.observer)
   const automatic=!g.flight&&!g.focus&&!g.target
   if(automatic&&!g.lock&&stillClear(b,g,reach))continue
   let target=automatic&&g.aimUntil>b.time&&g.aimEpoch===b.scanEpoch?g.lock:null
   if(target){
    const d=(g.x-target.x)**2+(g.y-target.y)**2
    if(target.hp<=0||d>=reach*reach||w.minRange&&d<w.minRange**2||!canAttack(w,target))target=null
   }
   if(!target){
    let best=Infinity,nearest=Infinity
    for(const e of enemies){
     if(e.hp<=0||!canAttack(w,e))continue
     const dist=(g.x-e.x)**2+(g.y-e.y)**2
     if(dist<nearest)nearest=dist
     if(w.minRange&&dist<w.minRange**2)continue
     if(w.role==='dive'&&(dist>19**2||g.flight.alt>140)||w.role==='siege'&&dist>42**2)continue
     if(dist>=reach*reach||g.flight&&!inSector(g,e))continue
     if(e===(g.focus||g.target)){target=e;break}
     const score=(e.d??0)-(e.k===40?100:0)+fireCost(g,e,dist)-(w.armor&&vehicle(e.k)||w.antiPersonnel&&!vehicle(e.k)?200:0)
     if(score<best){
      target=e;best=score
     }
    }
    assign(g,target)
    if(automatic)rememberScan(b,g,target,nearest)
   }
   if(!target)continue
   if(g.arriving)g.moving=false
   if(turret&&!traverseGun(g,target,dt))continue
   if(w.sniper){
    g.aim=g.yaw=Math.atan2((target.y-g.y)/.15,(target.x-g.x)/.17)
    if(g.route?.length||g.braced<1)continue
   }
   const origin=core?trackCore(g,target,deckHeight(0,targets.length-1-b.ruins.length,b.outerRing),dt,g.cd<=0):null
   if(g.cd>0||core&&!origin)continue
   const speed=w.group===2?team.reload:w.group<2||core?team.towerSpeed:g.flight?0:team.convoy
   const period=w.period||Math.max(.25,w.damage/75)
   if(!core&&!g.flight&&!g.focus&&waitForOpening(b,g,period,dt))continue
   if(!g.volley)g.volley=w.role==='strafe'?1:w.burst||1
   const hover=w.role==='tilt'&&!g.tilt?1.35:1
   const interval=period/(g.rate*hover*(1+speed/100))
   const gap=--g.volley>0?.11:core?interval/(b.mods?.reload??1):reload(g,interval)
   g.cd=gap+(w.group>=2&&cooling?Math.max(-gap*.5,g.cd):0)
   if(!core&&!g.flight&&!turret){
    g.aim=Math.atan2((target.y-g.y)/.15,(target.x-g.x)/.17)
    if(w.group===2){
     const height=targetHeight(target.k,target.bossScale)-50
     const span=Math.hypot((target.x-g.x)/.17,(target.y-g.y)/.15)
     g.pitch=Math.max(-.18,Math.min(1.12,Math.atan2(height,span)))
    }
    if(!g.moving&&!w.hull)g.yaw=g.aim
   }
   g.aimUntil=0
   g.fired=b.visualTime
   const damage=w.damage*boost*g.strength
   const shot=w.role!=='strafe'&&w.role!=='carpet'&&w.role!=='dive'?fire(g,target,w.blast,origin):null
   if(g.army!=null){target.attacker=g;target.attackedAt=b.visualTime}
   if(shot&&w.group===3&&armRound(shot,g,target,damage))continue
   if(ops.attack(g,target,damage))continue
   if(core&&b.mods?.hasExtras)coreExtras(b,g,target,damage,origin)
   if(w.blast)splash(b,w,target,target.x,target.y,damage)
  }
  patrolIdle(b,dt)
  if(ops.spent)removeSpent()
  for(let i=enemies.length-1;i>=0;i--){
   const e=enemies[i]
   if(e.hp<=0){
    releaseTarget(e)
    if(e.k===53&&!e.summoned)escort(b,e,17,2)
    if(e.boss){
     b.bossCleared=true
     if(e===b.boss)b.boss=enemies.find(q=>q!==e&&q.boss&&q.hp>0)??null
    }
    if(!e.summoned)b.kills++
    tallyKill(b,e)
    rewardKill(b,e)
    intel?.defeat(e)
    if(e.material)collect(b,e)
    if(!e.summoned&&(fx.salvage||team.salvage)){
     b.scrap=(b.scrap||0)+killGold*((fx.salvage||0)+team.salvage)
     b.salvage=Math.min(120,Math.floor(b.scrap/100))
    }
    if(!e.summoned){r.cash+=killGold;b.earned+=killGold}
    // Keep only render data, never the target, squad or guardian graph.
    const body=casualties.take()
    body.ally=false;body.k=e.k;body.x=e.x;body.y=e.y;body.age=0
    body.yaw=e.yaw??(e.a??0)+Math.PI;body.phase=e.walkPhase??e.phase??0;body.spec=body.alt=undefined
    body.stage=e.stage;body.bossScale=e.bossScale
    prepareFall(body,e,e.fallBearing,b.visualTime)
    enemies.splice(i,1)
   }else{
    const x=e.x,y=e.y
    if(e.regen&&b.visualTime-(e.hitAt??-10)>=2)e.hp=Math.min(e.max,e.hp+dt*e.regen)
    if(e.entryEnd==null){
     if(e.k>=30)enemyTick(b,e)
     if(e.boss){
      bossTick(b,e,dt)
      if(spawn>=list.length)bossEscort(b,e,list,durability,endless,wave,entryPlanes)
     }
    }else if(e.boss){e.dropAt+=dt;if(e.escortAt!=null)e.escortAt+=dt}
    const moveScale=Math.max(.3,slow*(1-(e.drag||0))*(e.tracked>b.time?.75:1)*(e.pinned>b.time?.65:1)*
     (air(e.k)?1-team.jamAir/100:1-(fx.slowGround||0)/100))
    assault(e,b,dt,moveScale)
    if(dt>0){e.vx=(e.x-x)/dt;e.vy=(e.y-y)/dt}
   }
  }
  if(ops.spent)removeSpent()
  if(b.gridRuins!==b.ruins.length){
   replan(r);refreshGrid(b)
   if(!b.network.active.has('radar'))b.earlyAxes=null
  }
  if(!r.hp)b.lost=true
  else if(!enemies.length&&!ops.missiles.active.length&&!ops.runs.active.length&&spawn===list.length&&!fallen.some(v=>v.ally&&air(v.k))){
   for(const s of shots)s.damage=0
   b.clearedWaves=b.wave
   if(endless)r.defended=b.wave
   if(!endless&&wave===end-1)b.finishing=true
   else{
    // Apply field repairs once before the countdown, even if it is skipped.
    for(const u of units)if(u.hp>0&&u.hp<u.max&&has(r,u.item.factory))
     u.hp=Math.min(u.max,u.hp+Math.ceil(u.max*.35))
    offer(b,b.wave,!!b.bossCleared)
    b.bossCleared=false
    if(!b.draft)play?.('alert')
    wave++;b.wave++;spawn=0;delay=0
    bossPending=attackAt(wave)[1].some(k=>invader[k]?.boss)
    bossWarned=false
    b.waveTime=0;b.intermission=12
    if(endless&&b.clearedWaves%5===0)beginRefit()
    b.earlyAxes=null;b.nextAxes=warningFor(wave)
   }
  }
 }
 return b
}
