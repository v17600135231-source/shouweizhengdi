import {population,slotsFor,byName} from './library.js'
import {capacity,battleSlots,waveSlots} from './population.js'
import {layout} from './facilities/grid.js'
import {radarOnline} from './tactical.js'
import {catalog} from './facilities/catalog.js'
import {baseVersion} from './board.js'

// Only the HUD consumes this snapshot. Commands always validate against live data.
const snapshots=new WeakMap()
export function hudStats(r){
 let state=snapshots.get(r)
 const version=baseVersion(r)
 if(!state||state.version!==version||state.land!==r.land||state.network.ids!==catalog.ids){
  state={version,land:r.land,network:layout(r),radar:radarOnline(r,null)}
  snapshots.set(r,state)
 }
 if(state.army!==r.army||state.count!==r.army.length){
  state.army=r.army;state.count=r.army.length
  state.occupied=population(r)
 }
 const extra=battleSlots(r)+waveSlots(r)
 if(state.extra!==extra||state.tier!==r.tier||state.zone!==r.zone){
  state.extra=extra;state.tier=r.tier;state.zone=r.zone
  state.limit=capacity(r)
 }
 const reserve=r.directive==='jeep'&&!r.inBattle?slotsFor(r,byName.武装吉普):0
 state.available=Math.max(0,state.limit-state.occupied-reserve)
 return state
}
