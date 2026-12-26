import {balance,spend,facilityMax,refreshOrders} from '../strategy.js'
import {invalidateBase} from '../board.js'
import {byName,population,slotsFor} from '../library.js'
import {capacity,capacityRates} from '../population.js'
import {layout,grid} from './grid.js'

export function maintenance(r,i){
 const site=r.land[i],item=byName[site?.name]
 if(!item?.cost||item.group>1||r.inBattle)return null
 const max=facilityMax(site.name,site.level),missing=max-(site.hp??max)
 const fee=Math.max(0,Math.ceil(item.cost*missing*2/(max*5)))
 const refund=r.sandbox?0:Math.floor((site.paid??0)*3/5)
 const occupied=Object.values(r.flights||{}).some(f=>f.pad===i)
 let overPop=false
 if(capacityRates[site.name]){
  const next=r.land.slice()
  next[i]={name:'',level:1}
  const reserve=r.directive==='jeep'&&!r.inBattle?slotsFor(r,byName.武装吉普):0
  overPop=population(r)+reserve>capacity({...r,land:next})
 }
 return {max,fee,refund,occupied,overPop}
}
export function restoreSite(r,i){
 const quote=maintenance(r,i)
 if(!quote?.fee||balance(r)<quote.fee)return false
 spend(r,quote.fee)
 r.land[i].hp=quote.max
 invalidateBase(r)
 return true
}
export function removalImpact(r,i){
 const before=layout(r),next=r.land.slice()
 next[i]=null
 return [...grid(next).offline.keys()].filter(j=>!before.offline.has(j)).map(j=>next[j].name)
}
export function dismantle(r,i,expected){
 const quote=maintenance(r,i)
 if(!quote||quote.occupied||quote.overPop||r.land[i]!==expected)return false
 r.cash+=quote.refund
 r.land[i]={name:'',level:1}
 invalidateBase(r)
 r.history=[]
 refreshOrders(r)
 return true
}
