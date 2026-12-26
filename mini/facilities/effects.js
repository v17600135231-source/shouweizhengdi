import {towerStats,restPitch} from '../defenses/catalog.js'
import {infantryLevel,growth,protection} from '../infantry.js'
import {air,vehicle} from '../../battle/catalog.js'
import {grid} from './grid.js'
import {tiles,outerRing,setHome} from '../board.js'
import {facility} from './catalog.js'

const multiplier=n=>1+(n||0)/100
export function production(site){
 const d=facility(site)
 if(d?.effects.income==null)return 0
 return d.upgradeRates?.[site.level-2]??d.effects.income
}
export function unitPrice(item,fx){
 if(item.group<2)return item.cost
 const k=item.icon-5
 const discount=item.group===2?fx.infantryDiscount:air(k)?fx.airDiscount:fx.vehicleDiscount
 return Math.ceil(item.cost*(100-(discount||0))/100)
}

function equip(g,fx){
 const k=g.item.icon-5
 const soldier=g.item.group===2,flying=air(k)&&!soldier
 const rate=soldier?fx.barracks:flying?fx.flightRate:Math.max(fx.factory||0,fx.vehicleRate||0)
 g.rate=multiplier(rate)*multiplier(k===13?fx.rotor:0)*multiplier(g.item.facilitySource==='hive'?fx.swarm:0)
 g.strength=multiplier(soldier?fx.infantry:flying?fx.flight:fx.vehicle)
 g.march=multiplier(fx.march)
 g.reach=multiplier(flying?fx.flightRange:fx.groundRange)
}
function repairNeighbor(b,source,tick){
 const fx=source.item.facility.effects
 if(!fx.repair&&!fx.nano&&!fx.rescue)return
 const index=source.site
 let target
 for(const t of b.targets){
  if(t.hp<=0||t.hp>=t.max||!(t.site==null?tiles[index].price===40:tiles[index].near.includes(t.site)))continue
  if(!target||t.hp*target.max<target.hp*t.max)target=t
 }
 if(!target)return
 let amount=tick?fx.repair||0:0
 if(fx.rescue&&b.time>=(source.rescueAt||0)){
  source.rescueAt=b.time+25
  amount=Math.max(amount,fx.rescue)
 }
 if(fx.nano&&target.hp<=target.max*.5&&source.nanoWave!==b.wave){
  source.nanoWave=b.wave
  amount=Math.max(amount,Math.round(target.max*fx.nano/100))
 }
 target.treatment=Math.max(target.treatment||0,amount)
}

// Recompute support bonuses on layout changes and deployments.
export function refreshGrid(b){
 const state=grid(b.r.land)
 b.outerRing=outerRing(b.r)
 b.network=state
 const destroyed=b.gridRuins!==undefined&&b.gridRuins!==b.ruins.length
 b.gridRuins=b.ruins.length
 const {fx,offline}=state
 b.healers=[]
 for(const g of b.targets){
  g.sleeping=offline.has(g.site)
  g.strength=1
  g.rate=multiplier(g.site==null?fx.coreRate:fx.towerRate)
  g.reach=multiplier(g.site==null?0:fx.towerRange)
  if(g.item.defense){
   const stats=towerStats(g.item.defense,g.level)
   g.rate*=stats.rate;g.strength=stats.strength;g.reach*=stats.reach
   g.pivot=stats.pivot;g.turn=stats.turn
   g.pitch??=restPitch(g.item.defense)
   g.yaw??=Math.atan2(g.y/.15,g.x/.17)
  }
  const effects=g.item.facility?.effects
  if(!g.sleeping&&g.hp>0&&(effects?.repair||effects?.rescue||effects?.nano))b.healers.push(g)
 }
 for(const u of b.units){
  if(destroyed&&u.flight?.pad>=0&&b.r.land[u.flight.pad]?.name!==u.item.factory){
   const pad=b.r.land.findIndex(t=>t?.name===u.item.factory)
   setHome(b.r,u.flight,pad)
   u.dock=0
   u.x=u.flight.x;u.y=u.flight.y
  }
  equip(u,fx)
  u.level=infantryLevel(b.r,u.item)
  const stats=growth[u.level]
  const max=protection(u.item,u.level)
  if(u.max!==max){
   u.hp=u.max?Math.max(u.hp>0?1:0,Math.round(u.hp*max/u.max)):max
   u.max=max
  }
  if(!u.flight){
   u.guard=u.guardMax?Math.min(max,Math.round(u.guard*max/u.guardMax)):max
   u.guardMax=max
  }
  u.strength*=stats.strength
  u.rate*=stats.rate
  u.march*=stats.march*(u.item.pace||1)
  u.reach*=stats.reach
 }
 return state
}
export function tickFacilities(b,tick){
 if(b.gridRuins!==b.ruins.length)refreshGrid(b)
 if(!b.healers.length)return
 for(const source of b.healers)repairNeighbor(b,source,tick)
 for(const t of b.targets)if(t.treatment){
  t.hp=Math.min(t.max,t.hp+t.treatment)
  t.treatment=0
  if(t.site==null)b.r.hp=t.hp
 }
}
export function damageBonus(fx,k){return multiplier(vehicle(k)&&!air(k)?fx.antiArmor:0)}
